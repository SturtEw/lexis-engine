/**
 * CEW English - Compares what the student said (speech recognition text) with
 * the target sentence, word by word. No DOM: tested in Node.
 *
 * Recognizers write "I'm" or "I am", "6" or "six", "OK" or "okay": both sides
 * are normalized to the same tokens before aligning, so the student is not
 * marked wrong for the recognizer's spelling.
 */

const CONTRACTIONS = {
  "can't": ['can', 'not'], "won't": ['will', 'not'], "shan't": ['shall', 'not'],
  "ain't": ['is', 'not'], "let's": ['let', 'us'], "y'all": ['you', 'all'],
  gonna: ['going', 'to'], wanna: ['want', 'to'], gotta: ['got', 'to'], cannot: ['can', 'not']
};
const SUFFIXES = [["n't", ['not']], ["'re", ['are']], ["'ve", ['have']], ["'ll", ['will']], ["'d", ['would']], ["'m", ['am']]];
/** "it's", "he's", "that's"...: "'s" after these is "is" (else possessive, kept as the base word). */
const S_IS = new Set(['it', 'he', 'she', 'that', 'what', 'there', 'here', 'who', 'where', 'how', 'when', 'everything', 'nothing', 'something', 'everyone', 'someone']);
const SAME = { okay: 'ok', 'o.k.': 'ok', '%': 'percent', mr: 'mister', mrs: 'missus', 'e-mail': 'email' };

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** 0..999999 as words ("2000" -> ["two", "thousand"]). */
export function numberWords(n) {
  n = Math.floor(Number(n));
  if (!Number.isFinite(n) || n < 0 || n > 999999) return [String(n)];
  if (n < 20) return [ONES[n]];
  if (n < 100) return [TENS[Math.floor(n / 10)], ...(n % 10 ? [ONES[n % 10]] : [])];
  if (n < 1000) return [ONES[Math.floor(n / 100)], 'hundred', ...(n % 100 ? numberWords(n % 100) : [])];
  return [...numberWords(Math.floor(n / 1000)), 'thousand', ...(n % 1000 ? numberWords(n % 1000) : [])];
}

/** Normalized tokens of one written word. */
function wordTokens(raw) {
  let w = String(raw).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”"]/g, '');
  w = w.replace(/^[^a-z0-9%']+|[^a-z0-9%']+$/g, '').replace(/^'+|'+$/g, '');
  if (!w) return [];
  if (/^\d[\d,]*(st|nd|rd|th)?$/.test(w)) return numberWords(w.replace(/,|st|nd|rd|th/g, ''));
  if (/^\d+(\.\d+)?%$/.test(w)) return [...numberWords(parseFloat(w)), 'percent'];
  if (SAME[w]) return [SAME[w]];
  if (CONTRACTIONS[w]) return CONTRACTIONS[w];
  for (const [suf, rep] of SUFFIXES) {
    if (w.endsWith(suf) && w.length > suf.length) return [w.slice(0, -suf.length), ...rep];
  }
  if (w.endsWith("'s")) {
    const base = w.slice(0, -2);
    return S_IS.has(base) ? [base, 'is'] : [base];
  }
  return [w.replace(/'/g, '')];
}

/**
 * Display words of a sentence, each with its normalized tokens.
 * Hyphenated words are split ("binge-watching" -> binge, watching).
 */
export function tokenize(text) {
  const words = String(text || '').replace(/[—–]/g, ' ').split(/\s+/).filter(Boolean);
  const out = [];
  words.forEach(display => {
    const tokens = display.split(/-(?=[a-z])/i).flatMap(wordTokens);
    if (tokens.length) out.push({ display, tokens });
  });
  return out;
}

export const normalizeTokens = (text) => tokenize(text).flatMap(w => w.tokens);

function editDistance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

/** 2 = same word, 1 = close (the recognizer heard almost the same), 0 = different. */
function similarity(a, b) {
  if (a === b) return 2;
  if (a.length < 4 || b.length < 4) return 0;
  return editDistance(a, b) <= (Math.max(a.length, b.length) >= 7 ? 2 : 1) ? 1 : 0;
}

/**
 * Word-by-word comparison.
 * Returns { words: [{display, tokens, status: 'ok'|'close'|'missed'|'swapped', heard}],
 *           score (0-100), extra (heard words that match nothing) }.
 */
export function compareSpeech(target, heard) {
  const tw = tokenize(target);
  const T = [];
  tw.forEach((w, wi) => w.tokens.forEach(t => T.push({ t, wi })));
  const H = normalizeTokens(heard);
  const m = T.length, n = H.length;
  // Weighted LCS: exact pairs weigh 2, close pairs 1.
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const s = similarity(T[i - 1].t, H[j - 1]);
      dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1], s ? dp[i - 1][j - 1] + s : 0);
    }
  }
  const status = new Array(m).fill('missed');
  const matchH = new Array(m).fill(-1); // heard index matched to each target token
  let i = m, j = n;
  while (i > 0 && j > 0) {
    const s = similarity(T[i - 1].t, H[j - 1]);
    if (s && dp[i][j] === dp[i - 1][j - 1] + s) {
      status[i - 1] = s === 2 ? 'ok' : 'close';
      matchH[i - 1] = j - 1;
      i--; j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
    else j--;
  }
  // A missed target token with an unused heard token in the same gap = swapped.
  const usedH = new Array(n).fill(false);
  matchH.forEach(h => { if (h >= 0) usedH[h] = true; });
  let lo = 0;
  for (let k = 0; k < m; k++) {
    if (matchH[k] >= 0) { lo = matchH[k] + 1; continue; }
    let hi = n;
    for (let k2 = k + 1; k2 < m; k2++) if (matchH[k2] >= 0) { hi = matchH[k2]; break; }
    for (let x = lo; x < hi; x++) {
      if (!usedH[x]) { status[k] = 'swapped'; matchH[k] = x; usedH[x] = true; lo = x + 1; break; }
    }
  }

  const words = tw.map((w, wi) => {
    const idx = [];
    T.forEach((t, k) => { if (t.wi === wi) idx.push(k); });
    const sts = idx.map(k => status[k]);
    let st = 'ok';
    if (sts.every(s => s === 'missed')) st = 'missed';
    else if (sts.some(s => s === 'swapped')) st = 'swapped';
    else if (sts.some(s => s !== 'ok')) st = 'close';
    const heardWords = idx.filter(k => matchH[k] >= 0).map(k => H[matchH[k]]).join(' ');
    return { display: w.display, tokens: w.tokens, status: st, heard: st === 'ok' ? null : (heardWords || null) };
  });
  const points = status.reduce((p, s) => p + (s === 'ok' ? 1 : s === 'close' ? 0.6 : 0), 0);
  return {
    words,
    score: m ? Math.round((points / m) * 100) : 0,
    extra: H.filter((_, k) => !usedH[k])
  };
}

/** Best of the recognizer's alternatives (it may send up to 5 guesses). */
export function bestComparison(target, alternatives) {
  const list = (Array.isArray(alternatives) ? alternatives : [alternatives]).filter(a => a && String(a).trim());
  if (!list.length) return { ...compareSpeech(target, ''), heard: '' };
  return list
    .map(h => ({ ...compareSpeech(target, h), heard: h }))
    .reduce((best, c) => (c.score > best.score ? c : best));
}

/** Score needed to count a sentence as said well. */
export const PASS_SCORE = 80;

/**
 * Did the student say it well? Focus words (the sound being trained, in the
 * phonetics guide) must be recognized exactly: "tree" for "three" fails.
 */
export function isPass(result, focus = []) {
  if (!result || result.score < PASS_SCORE) return false;
  if (!focus.length) return true;
  const want = new Set(focus.flatMap(f => normalizeTokens(f)));
  return result.words.every(w => !w.tokens.some(t => want.has(t)) || w.status === 'ok');
}

/** Words the student missed or swapped (normalized), for "palavras difíceis". */
export function troubleWords(result) {
  return (result?.words || [])
    .filter(w => w.status === 'missed' || w.status === 'swapped')
    .map(w => w.tokens.join(' '))
    .filter(w => w.length >= 2);
}

/**
 * Free answer in the roleplay: fits the context when it has at least `need`
 * keyword groups (any word of a group) and minWords words.
 */
export function evaluateFree(text, keywordGroups = [], { need = 1, minWords = 2 } = {}) {
  const tokens = normalizeTokens(text);
  const set = new Set(tokens);
  const hits = keywordGroups.filter(g => g.some(k => normalizeTokens(k).every(t => set.has(t)))).length;
  const enough = tokens.length >= minWords;
  return { ok: enough && hits >= Math.min(need, keywordGroups.length), hits, words: tokens.length, enough };
}

/**
 * Reading rhythm from the words read and the time spoken (ms).
 * A natural read-aloud pace is about 110-170 words per minute.
 */
export function rhythm(wordCount, ms) {
  if (!wordCount || !ms || ms < 500) return null;
  const wpm = Math.round(wordCount / (ms / 60000));
  let level = 'good';
  let tip = 'Bom ritmo: contínuo e natural.';
  if (wpm < 85) { level = 'slow'; tip = 'Ritmo lento: tente ligar as palavras, sem pausar entre elas.'; }
  else if (wpm < 110) { level = 'ok'; tip = 'Quase lá: leia em blocos de sentido, não palavra por palavra.'; }
  else if (wpm > 190) { level = 'fast'; tip = 'Rápido demais: desacelere para cada palavra sair clara.'; }
  return { wpm, level, tip };
}

export default { compareSpeech, bestComparison, isPass, troubleWords, evaluateFree, rhythm, tokenize, normalizeTokens, numberWords, PASS_SCORE };
