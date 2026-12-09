/**
 * Lexis Engine - Text-to-Speech
 *
 * No app Android (Capacitor) usa o motor de voz do próprio Android pelo plugin
 * @capacitor-community/text-to-speech: o WebView do Android não tem
 * window.speechSynthesis, por isso o áudio falhava no APK.
 * No navegador usa a Web Speech API.
 */

import { state } from '../core/state.js';

let availableVoices = [];
let preferredVoice = null;
let britishVoice = null;

const LANG = 'en-US';

/** Velocidades da fala (Perfil > Áudio). "slow" do botão tartaruga = 'slower'. */
export const SPEECH_RATES = { normal: 0.9, slow: 0.65, slower: 0.45 };

/** Velocidade escolhida no Perfil; options.slow força a mais lenta. */
export function speechRate(options = {}) {
  if (options.rate) return options.rate;
  if (options.slow) return SPEECH_RATES.slower;
  return SPEECH_RATES[state.get('audioRate')] || SPEECH_RATES.normal;
}

function nativePlugin() {
  const cap = window.Capacitor;
  if (!cap?.isNativePlatform?.()) return null;
  if (cap.Plugins?.TextToSpeech) return cap.Plugins.TextToSpeech;
  if (typeof cap.registerPlugin === 'function') return cap.registerPlugin('TextToSpeech');
  return null;
}

function hasWebSpeech() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/** Erro com código, para a tela saber o que dizer ao aluno. */
export class TTSError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code; // 'no-engine' | 'no-english-voice' | 'failed'
  }
}

export class TTS {
  static init() {
    if (!nativePlugin() && hasWebSpeech()) {
      this.loadVoices();
      speechSynthesis.onvoiceschanged = () => this.loadVoices();
    }
  }

  static loadVoices() {
    availableVoices = speechSynthesis.getVoices();
    const norm = v => v.lang.replace('_', '-');
    const en = availableVoices.filter(v => norm(v).startsWith('en'));
    // Sotaque americano primeiro (a fonética do curso é General American)
    preferredVoice =
      en.find(v => norm(v) === 'en-US' && /Google|Microsoft|Apple|Samantha/.test(v.name)) ||
      en.find(v => norm(v) === 'en-US') ||
      en.find(v => /Google|Microsoft|Apple/.test(v.name)) ||
      en[0] || null;
    britishVoice =
      en.find(v => norm(v) === 'en-GB' && /Google|Microsoft|Apple|Daniel|Kate|Serena/.test(v.name)) ||
      en.find(v => norm(v) === 'en-GB') || null;
  }

  /**
   * Accents this device can speak (Falar tab: en-US / en-GB toggle).
   * In the app the Android engine is asked; in the browser, the voice list.
   */
  static async accents() {
    const native = nativePlugin();
    if (native) {
      const out = ['en-US'];
      try {
        const r = await native.isLanguageSupported({ lang: 'en-GB' });
        if (r?.supported) out.push('en-GB');
      } catch { /* old engines: US only */ }
      return out;
    }
    if (!hasWebSpeech()) return [];
    if (!availableVoices.length) this.loadVoices();
    return britishVoice ? ['en-US', 'en-GB'] : ['en-US'];
  }

  /**
   * Texto falável: tira reticências, notas como "(= tiny)" ou "(sarcastic)",
   * e troca "/" por uma pausa. "(that)" vira "that".
   */
  static speakable(text) {
    return String(text || '')
      .replace(/\(\s*=[^)]*\)/g, ' ')
      .replace(/\((sarcastic|ironic|informal|formal|slang)\)/gi, ' ')
      .replace(/[()]/g, '')
      .replace(/\.{2,}|…/g, ' ')
      .replace(/\s*\/\s*/g, ', ')
      .replace(/\s+/g, ' ')
      .replace(/^[\s,;]+|[\s,;]+$/g, '')
      .trim();
  }

  static async speak(text, options = {}) {
    const clean = this.speakable(text);
    if (!clean) return;
    const rate = speechRate(options);

    const native = nativePlugin();
    if (native) {
      try {
        await native.stop().catch(() => {});
        await native.speak({
          text: clean,
          lang: options.lang || LANG,
          rate,
          pitch: options.pitch || 1,
          volume: options.volume || 1,
          category: 'playback',
          queueStrategy: 0
        });
        return;
      } catch (e) {
        const msg = String(e?.message || e);
        throw new TTSError(/not supported/i.test(msg) ? 'no-english-voice' : 'failed', msg);
      }
    }

    if (!hasWebSpeech()) throw new TTSError('no-engine', 'Speech Synthesis not supported');

    return new Promise((resolve, reject) => {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = options.lang || LANG;
      utterance.rate = rate;
      utterance.pitch = options.pitch || 1;
      utterance.volume = options.volume || 1;
      const voice = utterance.lang === 'en-GB' ? (britishVoice || preferredVoice) : preferredVoice;
      if (voice) utterance.voice = voice;
      utterance.onend = () => resolve();
      utterance.onerror = (e) => {
        // "interrupted"/"canceled": o aluno tocou em outro áudio, não é erro
        if (e?.error === 'interrupted' || e?.error === 'canceled') resolve();
        else reject(new TTSError('failed', e?.error || 'speech error'));
      };
      speechSynthesis.speak(utterance);
    });
  }

  /** Abre a tela do Android para instalar a voz em inglês (só no app). */
  static async openInstall() {
    const native = nativePlugin();
    if (native) await native.openInstall();
  }

  static canInstallVoice() {
    return !!nativePlugin();
  }

  static stop() {
    const native = nativePlugin();
    if (native) { native.stop().catch(() => {}); return; }
    if (hasWebSpeech()) speechSynthesis.cancel();
  }

  static getVoices() {
    return availableVoices;
  }

  static isSupported() {
    return !!nativePlugin() || hasWebSpeech();
  }

  static isSpeaking() {
    return hasWebSpeech() && speechSynthesis.speaking;
  }

  /** Mensagem para o aluno quando o áudio não toca. */
  static failureMessage(err, phonetic) {
    const ipa = phonetic ? ` Pronúncia: ${phonetic}` : '';
    if (err?.code === 'no-english-voice') {
      return `Seu celular não tem a voz em inglês instalada.${ipa}`;
    }
    return `Não foi possível tocar o áudio.${ipa}`;
  }

  /**
   * Avisa o aluno que o áudio não tocou, mostrando a fonética IPA da frase.
   * No app, sem voz em inglês, oferece abrir a instalação da voz do Android.
   */
  static async reportFailure(err, phonetic) {
    const { showToast, showConfirmModal } = await import('../ui/components.js');
    if (err?.code === 'no-english-voice' && this.canInstallVoice() && !this._installOffered) {
      this._installOffered = true;
      const ok = await showConfirmModal(
        'Voz em inglês',
        `Para ouvir a pronúncia, instale a voz em inglês (Estados Unidos) no motor de voz do Android.${phonetic ? `<br><br>Pronúncia: <strong>${phonetic}</strong>` : ''}`,
        'Instalar voz'
      );
      if (ok) this.openInstall().catch(() => {});
      return;
    }
    showToast(this.failureMessage(err, phonetic), 'warning', 6000);
  }

  /**
   * Fonética de reserva, só para frases sem IPA no currículo.
   * Devolve '' se alguma palavra não estiver no dicionário: melhor não mostrar
   * nada do que mostrar o texto em inglês entre barras como se fosse fonética.
   */
  static fallbackPhonetic(text) {
    const phoneticMap = {
      'the': 'ðə', 'a': 'ə', 'an': 'æn', 'is': 'ɪz', 'are': 'ɑr',
      'i': 'aɪ', 'am': 'æm', 'was': 'wʌz', 'were': 'wɜr',
      'have': 'hæv', 'has': 'hæz', 'had': 'hæd',
      'do': 'du', 'does': 'dʌz', 'did': 'dɪd',
      'will': 'wɪl', 'would': 'wʊd', 'can': 'kæn', 'could': 'kʊd',
      'should': 'ʃʊd', 'must': 'mʌst', 'may': 'meɪ', 'might': 'maɪt',
      'this': 'ðɪs', 'that': 'ðæt', 'these': 'ðiz', 'those': 'ðoʊz',
      'here': 'hɪr', 'there': 'ðɛr', 'where': 'wɛr', 'when': 'wɛn',
      'what': 'wʌt', 'who': 'hu', 'why': 'waɪ', 'how': 'haʊ',
      'and': 'ænd', 'or': 'ɔr', 'but': 'bʌt', 'so': 'soʊ',
      'if': 'ɪf', 'then': 'ðɛn', 'than': 'ðæn', 'because': 'bɪˈkɔz',
      'hello': 'həˈloʊ', 'hi': 'haɪ', 'bye': 'baɪ', 'goodbye': 'ɡʊdˈbaɪ',
      'thanks': 'θæŋks', 'thank': 'θæŋk', 'you': 'ju', 'please': 'pliz',
      'yes': 'jɛs', 'no': 'noʊ', 'maybe': 'ˈmeɪbi',
      'developer': 'dɪˈvɛləpər', 'engineer': 'ˌɛndʒəˈnɪr', 'code': 'koʊd',
      'bug': 'bʌɡ', 'feature': 'ˈfitʃər', 'deploy': 'dɪˈplɔɪ',
      'review': 'rɪˈvju', 'merge': 'mɜrdʒ', 'commit': 'kəˈmɪt',
      'push': 'pʊʃ', 'pull': 'pʊl', 'branch': 'bræntʃ', 'repo': 'ˈripoʊ'
    };
    const words = String(text || '').toLowerCase().replace(/[^a-z'\s]/g, ' ').split(/\s+/).filter(Boolean);
    if (!words.length || words.some(w => !phoneticMap[w])) return '';
    return `/${words.map(w => phoneticMap[w]).join(' ')}/`;
  }
}

// Auto-init
if (typeof window !== 'undefined') {
  TTS.init();
}

export default TTS;
