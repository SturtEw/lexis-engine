/**
 * Lexis Engine - Text-to-Speech Wrapper
 * Web Speech API with phonetic fallback
 */

let voicesLoaded = false;
let availableVoices = [];
let preferredVoice = null;

export class TTS {
  static init() {
    if ('speechSynthesis' in window) {
      this.loadVoices();
      speechSynthesis.onvoiceschanged = () => this.loadVoices();
    }
  }

  static loadVoices() {
    availableVoices = speechSynthesis.getVoices();
    voicesLoaded = true;

    // Prefer English voices, especially US/UK
    preferredVoice = availableVoices.find(v =>
      v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Microsoft') || v.name.includes('Apple'))
    ) || availableVoices.find(v => v.lang.startsWith('en-US')) ||
    availableVoices.find(v => v.lang.startsWith('en-GB')) ||
    availableVoices.find(v => v.lang.startsWith('en'));
  }

  static speak(text, options = {}) {
    return new Promise((resolve, reject) => {
      if (!('speechSynthesis' in window)) {
        reject(new Error('Speech Synthesis not supported'));
        return;
      }

      // Cancel any ongoing speech
      speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = options.lang || 'en-US';
      utterance.rate = options.rate || 0.9;
      utterance.pitch = options.pitch || 1;
      utterance.volume = options.volume || 1;

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onend = () => resolve();
      utterance.onerror = (e) => reject(e);

      speechSynthesis.speak(utterance);
    });
  }

  static stop() {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
  }

  static getVoices() {
    return availableVoices;
  }

  static isSupported() {
    return 'speechSynthesis' in window;
  }

  static isSpeaking() {
    return 'speechSynthesis' in window && speechSynthesis.speaking;
  }

  /**
   * Generate simple phonetic guide for fallback
   */
  static fallbackPhonetic(text) {
    // Simple phonetic approximation for common words
    const phoneticMap = {
      'the': 'ðə', 'a': 'ə', 'an': 'æn', 'is': 'ɪz', 'are': 'ɑr',
      'I': 'aɪ', 'am': 'æm', 'was': 'wʌz', 'were': 'wɜr',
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
      'thanks': 'θæŋks', 'thank you': 'θæŋk ju', 'please': 'pliz',
      'yes': 'jɛs', 'no': 'noʊ', 'maybe': 'ˈmeɪbi',
      'developer': 'dɪˈvɛləpər', 'engineer': 'ɛndʒəˈnɪr', 'code': 'koʊd',
      'bug': 'bʌɡ', 'feature': 'ˈfitʃər', 'deploy': 'dɪˈplɔɪ',
      'review': 'rɪˈvju', 'merge': 'mɜrdʒ', 'commit': 'kəˈmɪt',
      'push': 'pʊʃ', 'pull': 'pʊl', 'branch': 'bræntʃ', 'repo': 'ˈripoʊ'
    };

    const words = text.toLowerCase().split(/\s+/);
    const phonetic = words.map(w => phoneticMap[w] || w).join(' ');
    return `/${phonetic}/`;
  }
}

// Auto-init
if (typeof window !== 'undefined') {
  TTS.init();
}

export default TTS;