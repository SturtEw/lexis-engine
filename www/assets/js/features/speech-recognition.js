/**
 * CEW English - Speech recognition (microphone) for the Falar tab.
 *
 * App Android (Capacitor): the WebView has no SpeechRecognition, so the
 * @capacitor-community/speech-recognition plugin uses Android's own
 * recognizer (RECORD_AUDIO permission). Site: Web Speech API
 * (SpeechRecognition / webkitSpeechRecognition).
 *
 * When neither works (no engine, permission denied, offline), the screens
 * fall back to self-assessment, so practice never gets stuck.
 */

import { TTS } from './tts.js';

/** Error codes the screens turn into friendly messages. */
export class RecognitionError extends Error {
  constructor(code, message) {
    super(message || code);
    this.code = code; // 'unavailable' | 'not-allowed' | 'no-speech' | 'network' | 'busy' | 'failed'
  }
}

export const RECOGNITION_MESSAGES = {
  unavailable: 'Este aparelho não tem reconhecimento de voz. Use a autoavaliação abaixo.',
  'not-allowed': 'O microfone não foi liberado. Libere a permissão nas configurações do aparelho ou use a autoavaliação.',
  'no-speech': 'Não ouvi nada. Fale mais perto do microfone e tente de novo.',
  network: 'O reconhecimento de voz precisa de internet. Conecte-se ou use a autoavaliação.',
  busy: 'O microfone está ocupado. Tente de novo em instantes.',
  failed: 'Não deu para reconhecer a fala. Tente de novo ou use a autoavaliação.'
};

function nativePlugin() {
  const cap = window.Capacitor;
  if (!cap?.isNativePlatform?.()) return null;
  if (cap.Plugins?.SpeechRecognition) return cap.Plugins.SpeechRecognition;
  if (typeof cap.registerPlugin === 'function') return cap.registerPlugin('SpeechRecognition');
  return null;
}

function webRecognition() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

let availability = null;
let active = null; // { stop() } of the running session

export const Recognizer = {
  /** true when the device can recognize speech (cached). */
  async isAvailable() {
    if (availability !== null) return availability;
    const native = nativePlugin();
    if (native) {
      try { availability = !!(await native.available())?.available; } catch { availability = false; }
    } else {
      availability = !!webRecognition();
    }
    return availability;
  },

  /** After the student changes a permission, or in tests. */
  reset() { availability = null; },

  isListening() { return !!active; },

  /** Stop listening now; the running listen() resolves with what was heard. */
  stop() { if (active) active.stop(); },

  /**
   * Listen once. onPartial(text) receives the text as it is recognized.
   * Resolves { transcript, alternatives[], ms } (ms = time from the first
   * word to the last one, used for the reading rhythm).
   */
  async listen({ lang = 'en-US', onPartial = () => {}, onState = () => {}, maxMs = 15000 } = {}) {
    if (active) active.stop();
    TTS.stop(); // never record the model voice
    const native = nativePlugin();
    if (native) return listenNative(native, { lang, onPartial, onState, maxMs });
    const Rec = webRecognition();
    if (!Rec) throw new RecognitionError('unavailable');
    return listenWeb(Rec, { lang, onPartial, onState, maxMs });
  }
};

function listenWeb(Rec, { lang, onPartial, onState, maxMs }) {
  return new Promise((resolve, reject) => {
    const rec = new Rec();
    rec.lang = lang;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 4;
    const finals = [];
    let interim = '';
    let alternatives = [];
    let firstAt = 0;
    let lastAt = 0;
    let error = null;
    let done = false;
    const timer = setTimeout(() => { try { rec.stop(); } catch { /* ended */ } }, maxMs);

    active = { stop: () => { try { rec.stop(); } catch { /* ended */ } } };
    rec.onstart = () => onState('listening');
    rec.onspeechstart = () => { if (!firstAt) firstAt = Date.now(); };
    rec.onresult = (e) => {
      if (!firstAt) firstAt = Date.now();
      lastAt = Date.now();
      interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) {
          finals[i] = r[0].transcript;
          alternatives = Array.from(r).map(a => a.transcript);
        } else {
          interim += r[0].transcript;
        }
      }
      onPartial(`${finals.filter(Boolean).join(' ')} ${interim}`.trim());
    };
    rec.onerror = (e) => {
      const map = { 'not-allowed': 'not-allowed', 'service-not-allowed': 'not-allowed', 'audio-capture': 'not-allowed', 'no-speech': 'no-speech', network: 'network', aborted: null };
      error = e.error in map ? map[e.error] : 'failed';
    };
    rec.onend = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      active = null;
      onState('idle');
      const transcript = `${finals.filter(Boolean).join(' ')} ${interim}`.trim();
      if (!transcript) {
        reject(new RecognitionError(error || 'no-speech'));
        return;
      }
      const alts = alternatives.length > 1 && finals.filter(Boolean).length === 1 ? alternatives : [transcript];
      resolve({ transcript, alternatives: alts, ms: firstAt ? Math.max(0, (lastAt || Date.now()) - firstAt) : 0 });
    };
    try {
      rec.start();
    } catch (e) {
      done = true;
      clearTimeout(timer);
      active = null;
      reject(new RecognitionError('busy', e.message));
    }
  });
}

/**
 * Android: partialResults mode streams the text. The plugin resolves start()
 * right away and reports the end only as listeningState "stopped" (errors
 * after that are not delivered), so the session ends on "stopped" plus a
 * short wait for the final text, on stop(), or after maxMs.
 */
async function listenNative(plugin, { lang, onPartial, onState, maxMs }) {
  let perm = await plugin.checkPermissions().catch(() => null);
  if (perm?.speechRecognition !== 'granted') {
    perm = await plugin.requestPermissions().catch(() => null);
    if (perm?.speechRecognition !== 'granted') throw new RecognitionError('not-allowed');
  }
  await plugin.removeAllListeners().catch(() => {});

  return new Promise((resolve, reject) => {
    let latest = [];
    let firstAt = 0;
    let lastAt = 0;
    let finished = false;
    let settle = null;
    const handles = [];

    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(hardStop);
      clearTimeout(settle);
      active = null;
      handles.forEach(h => { try { h?.remove?.(); } catch { /* gone */ } });
      plugin.stop().catch(() => {});
      onState('idle');
      const transcript = (latest[0] || '').trim();
      if (!transcript) reject(new RecognitionError('no-speech'));
      else resolve({ transcript, alternatives: latest.filter(Boolean), ms: firstAt ? Math.max(0, lastAt - firstAt) : 0 });
    };
    const settleSoon = (ms) => { clearTimeout(settle); settle = setTimeout(finish, ms); };
    const hardStop = setTimeout(finish, maxMs);
    // Nothing heard in 7 s: Android stops silently, so end here.
    settleSoon(7000);

    active = { stop: () => { plugin.stop().catch(() => {}); settleSoon(1200); } };

    Promise.all([
      plugin.addListener('partialResults', (data) => {
        const m = (data?.matches || []).filter(Boolean);
        if (!m.length) return;
        if (!firstAt) firstAt = Date.now();
        lastAt = Date.now();
        latest = m;
        onPartial(m[0]);
        settleSoon(2500); // still talking: wait for more
      }),
      plugin.addListener('listeningState', (data) => {
        if (data?.status === 'started' && !firstAt) firstAt = Date.now();
        if (data?.status === 'stopped') settleSoon(1500); // the final text arrives right after
      })
    ]).then(hs => {
      handles.push(...hs);
      onState('listening');
      return plugin.start({ language: lang, maxResults: 4, partialResults: true, popup: false });
    }).catch((e) => {
      if (finished) return;
      finished = true;
      clearTimeout(hardStop);
      clearTimeout(settle);
      active = null;
      onState('idle');
      const msg = String(e?.message || e);
      const code = /permission/i.test(msg) ? 'not-allowed' : /network|server/i.test(msg) ? 'network' : /busy/i.test(msg) ? 'busy' : 'failed';
      reject(new RecognitionError(code, msg));
    });
  });
}

export default Recognizer;
