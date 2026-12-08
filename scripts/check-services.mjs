/**
 * Unit checks for the logic services (no browser): saved-progress migration,
 * stats, XP levels, weekly goal, achievements, spaced repetition and
 * mistakes by topic.
 * Run: npm run check (after check-questions) or node scripts/check-services.mjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { migrate, defaultState, SCHEMA_VERSION } from '../www/assets/js/core/migrations.js';
import { localDay, addDays, weekStart, daysBetween } from '../www/assets/js/core/dates.js';
import { applyEvent, defaultStats, cefrMap, learnedChunks, currentStreak, weeklySeries, accuracyPct, lessonKey } from '../www/assets/js/services/stats.js';
import { levelInfo, xpForLevel, addXp, weeklyGoal, weeksGoalMet, personalRecords } from '../www/assets/js/services/gamification.js';
import { ACHIEVEMENTS, evaluateAchievements, newlyUnlocked } from '../www/assets/js/services/achievements.js';
import { GOALS, inferGoal, goalById } from '../www/assets/js/services/profile.js';
import { defaultSrs, addItems, review, recordMistake, chunkItem, exerciseItem, questionId, cleanQuestion, sessionQueue, priorityOf, recurringItems, retention, srsSummary, INTERVALS, MAX_BOX, MAX_EXERCISE_ITEMS } from '../www/assets/js/services/srs.js';
import { applyAnswer, weakTopics, defaultMistakes } from '../www/assets/js/services/mistakes.js';
import { TOPICS, topicLabel, topicPosition } from '../www/assets/js/services/topics.js';
import * as Placement from '../www/assets/js/services/placement.js';
import { chapterStates, nextChapter, completeChapter, storyProgress, defaultStory } from '../www/assets/js/services/story.js';
import { compareSpeech, bestComparison, isPass, troubleWords, evaluateFree, rhythm, normalizeTokens, numberWords } from '../www/assets/js/services/speech-match.js';
import { defaultSpeaking, speechXp, applyAttempt, applyXpBalance, difficultWords, speakingInsights, bandFor, areaFor, SPEECH_XP } from '../www/assets/js/services/speaking.js';
import { saveLessonProgress, getLessonResume, clearLessonResume, resumeKey, MAX_RESUME_ENTRIES, RESUME_MAX_AGE_MS } from '../www/assets/js/services/lesson-resume.js';

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; } catch (e) { console.error(`✗ ${name}\n  ${e.message}`); process.exitCode = 1; }
}

// ---------- dates ----------
test('dates: addDays / weekStart / daysBetween', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2026-03-01', -1), '2026-02-28');
  assert.equal(weekStart('2026-12-06'), '2026-11-30'); // Sunday -> Monday before
  assert.equal(weekStart('2026-11-30'), '2026-11-30');
  assert.equal(daysBetween('2026-12-01', '2026-12-05'), 4);
  assert.match(localDay(), /^\d{4}-\d{2}-\d{2}$/);
});

// ---------- migration ----------
const v1 = {
  _version: 1,
  _savedAt: 1764000000000,
  user: { domain: 'Turismo', domainId: 'travel', interactionMode: 'speaking' },
  level: 'B1', module: 2, lesson: 1,
  xp: 4200, accuracy: 80, streak: 6, lastSessionDate: '2026-12-04',
  history: [{ level: 'A2', score: 90, passed: true, date: '2026-12-01T10:00:00Z', xp: 3000 }],
  exerciseHistory: [
    { correct: true, category: 'CAT_SYNTAX_ORDER', timestamp: Date.parse('2026-12-03T12:00:00'), source: 'placement' },
    { correct: true, category: 'CAT_SYNTAX_ORDER', timestamp: Date.parse('2026-12-03T12:00:00') },
    { correct: false, category: 'CAT_TENSE_ASPECT', timestamp: Date.parse('2026-12-04T12:00:00') },
    { correct: true, category: 'CAT_TENSE_ASPECT', timestamp: Date.parse('2026-12-04T12:05:00') }
  ],
  onboardingComplete: true,
  theme: 'dark',
  audioRate: 'slow',
  someFutureField: { keep: true }
};

test('migration v1 -> v2 keeps every v1 field', () => {
  const m = migrate(v1);
  for (const k of ['user', 'level', 'module', 'lesson', 'xp', 'streak', 'history', 'exerciseHistory', 'theme', 'audioRate', 'someFutureField']) {
    assert.deepEqual(m[k], v1[k], k);
  }
  assert.equal(m._version, undefined);
  assert.equal(m._savedAt, undefined);
});

test('migration v1 -> v2 builds profile, stats and gamification', () => {
  const m = migrate(v1);
  assert.equal(m.profile.goal, 'travel');
  assert.equal(m.profile.dailyMinutes, 10);
  assert.equal(m.stats.answers, 3, 'placement answers are not counted');
  assert.equal(m.stats.correct, 2);
  // B1 module 2 lesson 1: modules 0 and 1 (3 lessons each) + lesson 0 of module 2
  assert.equal(Object.keys(m.stats.lessonsDone).length, 7);
  assert.ok(m.stats.lessonsDone['B1|2|0']);
  assert.ok(!m.stats.lessonsDone['B1|2|1']);
  assert.equal(m.stats.levelCredit.A1, 'migrated');
  assert.equal(m.stats.levelCredit.A2, 'exam');
  assert.equal(m.stats.examsPassed, 1);
  assert.equal(m.gamification.xpEarned, 4200);
  assert.equal(m.gamification.bestStreak, 6);
  assert.deepEqual(m.a11y, { contrast: 'normal', fontSize: 'normal', dyslexia: false });
});

test('migration is idempotent (v2 through again, or saved by an old APK as v1)', () => {
  const once = migrate(v1);
  const twice = migrate({ ...once, _version: 2 });
  assert.deepEqual(twice, once);
  const oldApk = migrate({ ...once, _version: 1, xp: 9999 });
  assert.deepEqual(oldApk.stats, once.stats, 'stats kept when an old APK re-saves');
  assert.equal(oldApk.gamification.xpEarned, once.gamification.xpEarned);
});

test('migration of empty / broken data gives the defaults', () => {
  assert.deepEqual(migrate(null), defaultState());
  const fresh = migrate({});
  assert.equal(fresh.onboardingComplete, false);
  assert.equal(fresh.stats.answers, 0);
  assert.equal(SCHEMA_VERSION, 3);
});

test('JSON round trip (Firestore and backup) keeps v2 data', () => {
  const m = migrate(v1);
  assert.deepEqual(migrate(JSON.parse(JSON.stringify({ ...m, _version: 2 }))), m);
});

// ---------- stats ----------
const t0 = Date.parse('2026-12-05T10:00:00');
function run(events) {
  return events.reduce((s, e) => applyEvent(s, e), defaultStats());
}

test('stats: answers, accuracy, run and per type', () => {
  const s = run([
    { type: 'lesson-start', level: 'A1', module: 0, lesson: 0, at: t0 },
    { type: 'answer', correct: true, qtype: 'mcq', ms: 8000, xp: 130, source: 'lesson', at: t0 + 60000 },
    { type: 'answer', correct: true, qtype: 'listen', ms: 9000, xp: 100, source: 'lesson', at: t0 + 120000 },
    { type: 'answer', correct: false, qtype: 'fill', ms: 9000, xp: 0, source: 'lesson', at: t0 + 180000 },
    { type: 'answer', correct: true, qtype: 'listen', ms: 9000, xp: 100, source: 'lesson', at: t0 + 200000 }
  ]);
  assert.equal(s.answers, 4);
  assert.equal(s.correct, 3);
  assert.equal(accuracyPct(s), 75);
  assert.equal(s.bestRun, 2);
  assert.equal(s.run, 1);
  assert.deepEqual(s.byType.listen, { n: 2, c: 2 });
  assert.equal(s.studySeconds, 200, 'gaps under 5 min count fully');
  const day = s.daily[localDay(new Date(t0))];
  assert.equal(day.xp, 330);
  assert.equal(day.a, 4);
});

test('stats: a long pause counts only the answer time', () => {
  const s = run([
    { type: 'answer', correct: true, qtype: 'mcq', ms: 20000, xp: 100, at: t0 },
    { type: 'answer', correct: true, qtype: 'mcq', ms: 15000, xp: 100, at: t0 + 3600000 }
  ]);
  assert.equal(s.studySeconds, 35);
});

test('stats: exam answers counted, time from the exam event', () => {
  const s = run([
    { type: 'answer', correct: true, qtype: 'mcq', xp: 0, source: 'exam', at: t0 },
    { type: 'answer', correct: false, qtype: 'mcq', xp: 0, source: 'exam', at: t0 },
    { type: 'exam', level: 'A1', score: 80, passed: true, seconds: 420, at: t0 }
  ]);
  assert.equal(s.answers, 2);
  assert.equal(s.studySeconds, 420);
  assert.equal(s.levelCredit.A1, 'exam');
  assert.equal(s.examsPassed, 1);
  const again = applyEvent(s, { type: 'exam', level: 'A1', score: 90, passed: true, seconds: 0, at: t0 });
  assert.equal(again.examsPassed, 1, 'passing the same level twice counts once');
});

test('stats: placement credits the levels below', () => {
  const s = run([{ type: 'placement', level: 'B2', at: t0 }]);
  assert.deepEqual(s.levelCredit, { A1: 'placement', A2: 'placement', B1: 'placement' });
  assert.equal(s.studySeconds, 0);
});

test('stats: lessons done, CEFR map and learned chunks', () => {
  let s = defaultStats();
  for (let m = 0; m < 5; m++) for (let l = 0; l < 3; l++) {
    s = applyEvent(s, { type: 'lesson-complete', level: 'A1', module: m, lesson: l, at: t0 });
  }
  s = applyEvent(s, { type: 'lesson-complete', level: 'A2', module: 0, lesson: 0, at: t0 });
  const map = cefrMap(s, { A1: 15, A2: 15, B1: 15, B2: 15, C1: 15, C2: 15 });
  assert.equal(map[0].pct, 90, 'all lessons without the exam = 90%');
  assert.equal(map[1].pct, 6);
  s = applyEvent(s, { type: 'exam', level: 'A1', passed: true, score: 80, at: t0 });
  assert.equal(cefrMap(s, { A1: 15 })[0].pct, 100);
  const chunks = learnedChunks(s, (level, m, l) => [{ phrase: `${level}-${m}-${l}` }, { phrase: 'Nice to meet you.' }]);
  assert.equal(chunks.length, 17, '16 distinct + 1 shared phrase');
  assert.equal(lessonKey('A1', '2', 1), 'A1|2|1');
});

test('stats: current streak expires after a missed day', () => {
  assert.equal(currentStreak(5, '2026-12-04', '2026-12-05'), 5);
  assert.equal(currentStreak(5, '2026-12-05', '2026-12-05'), 5);
  assert.equal(currentStreak(5, '2026-12-03', '2026-12-05'), 0);
  assert.equal(currentStreak(0, null, '2026-12-05'), 0);
});

test('stats: weekly series has 8 weeks, current week last', () => {
  const s = run([{ type: 'answer', correct: true, qtype: 'mcq', ms: 5000, xp: 100, at: Date.parse('2026-12-02T10:00:00') }]);
  const w = weeklySeries(s, '2026-12-05');
  assert.equal(w.length, 8);
  assert.equal(w[7].week, '2026-11-30');
  assert.equal(w[7].xp, 100);
  assert.equal(w[6].xp, 0);
});

test('stats: daily history is capped', () => {
  let s = defaultStats();
  for (let i = 0; i < 420; i++) s.daily[addDays('2025-01-01', i)] = { s: 60, a: 1, c: 1, xp: 1 };
  s = applyEvent(s, { type: 'answer', correct: true, xp: 1, at: t0 });
  assert.ok(Object.keys(s.daily).length <= 400);
  assert.ok(s.daily[localDay(new Date(t0))], 'today is kept');
});

// ---------- gamification ----------
test('XP levels', () => {
  assert.equal(xpForLevel(1), 0);
  assert.equal(xpForLevel(2), 500);
  assert.equal(levelInfo(0).level, 1);
  assert.equal(levelInfo(499).level, 1);
  assert.equal(levelInfo(500).level, 2);
  assert.equal(levelInfo(22500).level, 10);
  const li = levelInfo(1000);
  assert.equal(li.level, 2);
  assert.equal(li.pct, 50);
  assert.equal(addXp({ xpEarned: 100 }, -20).xpEarned, 100, 'penalties never lower the level');
});

test('weekly goal and weeks met', () => {
  const stats = defaultStats();
  ['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04'].forEach(d => { stats.daily[d] = { s: 700, a: 5, c: 4, xp: 400 }; });
  stats.daily['2026-12-05'] = { s: 120, a: 1, c: 1, xp: 100 };
  const w = weeklyGoal(stats, 10, '2026-12-05');
  assert.equal(w.met, 5);
  assert.equal(w.done, true);
  assert.equal(w.days.length, 7);
  assert.equal(w.days[5].today, true);
  assert.equal(weeksGoalMet(stats, 10), 1);
  assert.equal(weeksGoalMet(stats, 15), 0);
  const r = personalRecords(stats, { bestStreak: 3 }, 5);
  assert.equal(r.bestStreak, 5);
  assert.equal(r.bestDay.xp, 400);
  assert.equal(r.bestWeek.xp, 2100);
});

// ---------- achievements ----------
test('achievement catalog is well formed', () => {
  const ids = new Set();
  const rarities = new Set(['common', 'rare', 'epic', 'legendary']);
  const cats = new Set(['vocab', 'grammar', 'listening', 'habit', 'practice', 'levels', 'speaking']);
  ACHIEVEMENTS.forEach(a => {
    assert.ok(!ids.has(a.id), `id repetido ${a.id}`);
    ids.add(a.id);
    assert.ok(rarities.has(a.rarity), `${a.id} rarity`);
    assert.ok(cats.has(a.cat), `${a.id} cat`);
    assert.ok(a.goal > 0 && a.title && a.desc && a.icon, `${a.id} fields`);
  });
  cats.forEach(c => assert.ok(ACHIEVEMENTS.some(a => a.cat === c), `categoria vazia ${c}`));
  ['words-100', 'streak-7', 'master-present-perfect', 'words-advanced'].forEach(id => assert.ok(ids.has(id), id));
});

test('achievements: empty context unlocks nothing; progress grows', () => {
  const empty = { stats: defaultStats(), gam: {}, words: 0, advancedWords: 0, streakBest: 0, xpLevel: 1, weeksGoalMet: 0 };
  assert.equal(newlyUnlocked(empty).length, 0);
  const stats = defaultStats();
  stats.lessonsDone = { 'B1|0|0': 'x', 'B1|0|1': 'x', 'B1|0|2': 'x' };
  const ctx = { ...empty, stats, words: 120, streakBest: 7 };
  const fresh = newlyUnlocked(ctx).map(a => a.id);
  for (const id of ['words-10', 'words-100', 'streak-3', 'streak-7', 'master-present-perfect', 'first-lesson']) assert.ok(fresh.includes(id), id);
  assert.ok(!fresh.includes('words-300'));
  const all = evaluateAchievements(ctx, { 'words-10': '2026-12-01T00:00:00Z' });
  const w300 = all.find(a => a.id === 'words-300');
  assert.equal(w300.pct, 40);
  assert.equal(newlyUnlocked(ctx, { 'words-10': 'x' }).some(a => a.id === 'words-10'), false);
});

// ---------- v3: spaced repetition and mistakes ----------
test('migration v3 adds empty srs and mistakes, keeps existing ones', () => {
  const m = migrate(v1);
  assert.deepEqual(m.srs, defaultSrs());
  assert.deepEqual(m.mistakes, defaultMistakes());
  const withData = { ...m, srs: { items: { 'c:x': { id: 'c:x', box: 2 } }, log: {}, seeded: true }, mistakes: { topics: { 'B1.1': { n: 5, wrong: 2 } } } };
  const again = migrate(JSON.parse(JSON.stringify({ ...withData, _version: 3 })));
  assert.equal(again.srs.items['c:x'].box, 2);
  assert.equal(again.srs.seeded, true);
  assert.equal(again.mistakes.topics['B1.1'].wrong, 2);
  // An old APK (v2) re-saving keeps v3 fields it does not know.
  assert.deepEqual(migrate({ ...again, _version: 2 }), again);
});

const chunk = { phrase: 'Have you ever...?', meaning: 'Você já...?', example: 'Have you ever worked abroad?', phonetic: '/hæv ju ˈɛvər/' };
const q = { type: 'mcq', prompt: 'I ___ been there.', options: ['have', 'has'], answer: 0, topic: 'B1.1', category: 'CAT_TENSE_ASPECT', onComplete: () => {}, _source: 'x' };

test('srs: items, ids and clean questions', () => {
  const c = chunkItem(chunk, { level: 'B1', topic: 'B1.1' });
  assert.equal(c.kind, 'chunk');
  assert.equal(c.front, 'Have you ever...?');
  assert.equal(c.id, chunkItem({ phrase: ' have you EVER...? ' }).id, 'id ignores case and spaces');
  const clean = cleanQuestion(q);
  assert.equal(clean.onComplete, undefined);
  assert.equal(clean._source, undefined);
  assert.equal(exerciseItem(q).id, questionId(q));
  assert.equal(exerciseItem(q).topic, 'B1.1');
});

test('srs: intervals 1, 3, 7, 15, 30, 60 and reset on error', () => {
  assert.deepEqual(INTERVALS, [1, 3, 7, 15, 30, 60]);
  const day = '2026-12-08';
  let s = addItems(defaultSrs(), [chunkItem(chunk)], day);
  const id = Object.keys(s.items)[0];
  assert.equal(s.items[id].due, '2026-12-09');
  assert.equal(s.items[id].box, 0);
  let today = '2026-12-09';
  const dues = [];
  for (let i = 0; i < 6; i++) {
    s = review(s, id, true, today);
    dues.push(daysBetween(today, s.items[id].due));
    today = s.items[id].due;
  }
  assert.deepEqual(dues, [3, 7, 15, 30, 60, 60]);
  assert.equal(s.items[id].box, MAX_BOX);
  s = review(s, id, false, today);
  assert.equal(s.items[id].box, 0);
  assert.equal(s.items[id].due, addDays(today, 1));
  assert.equal(s.items[id].lapses, 1);
  // Adding the same item again keeps its state.
  assert.equal(addItems(s, [chunkItem(chunk)], today).items[id].reps, 7);
});

test('srs: mistakes, priority, queue, retention and summary', () => {
  const day = '2026-12-08';
  let s = recordMistake(defaultSrs(), exerciseItem(q), day);
  const id = questionId(q);
  assert.equal(s.items[id].ko, 1);
  s = recordMistake(s, exerciseItem(q), day);
  assert.equal(s.items[id].ko, 2);
  assert.equal(recurringItems(s).length, 1);
  s = addItems(s, [chunkItem(chunk)], day);
  assert.equal(sessionQueue(s, day).length, 0, 'nothing due on the day added');
  const later = '2026-12-13';
  const queue = sessionQueue(s, later);
  assert.equal(queue.length, 2);
  assert.equal(queue[0].id, id, 'repeated mistake first');
  assert.equal(priorityOf(s.items[id], later), 'alta');
  s = review(s, id, true, later);
  s = review(s, Object.keys(s.items).find(k => k !== id), false, later);
  assert.equal(retention(s, later), 50);
  assert.equal(retention(defaultSrs(), later), null);
  const sum = srsSummary(s, later);
  assert.equal(sum.total, 2);
  assert.equal(sum.due, 0);
  assert.equal(sum.tomorrow, 1);
  assert.equal(sum.reviewedToday, 2);
});

test('srs: size limits (Firestore document stays small)', () => {
  const day = '2026-12-08';
  const many = Array.from({ length: MAX_EXERCISE_ITEMS + 50 }, (_, i) => exerciseItem({ ...q, prompt: `p${i}` }));
  const s = addItems(defaultSrs(), many, day);
  assert.equal(Object.keys(s.items).length, MAX_EXERCISE_ITEMS);
  assert.ok(JSON.stringify(s).length < 200 * 1024);
});

test('mistakes: weak topics need 4 answers and 25% wrong', () => {
  let m = defaultMistakes();
  for (let i = 0; i < 3; i++) m = applyAnswer(m, { topic: 'B1.1', correct: false, day: '2026-12-08' });
  assert.equal(weakTopics(m).length, 0, 'only 3 answers');
  m = applyAnswer(m, { topic: 'B1.1', correct: true });
  for (let i = 0; i < 8; i++) m = applyAnswer(m, { topic: 'A2.5', correct: i > 1 });
  for (let i = 0; i < 8; i++) m = applyAnswer(m, { topic: 'A1.1', correct: true });
  m = applyAnswer(m, { topic: null, correct: false });
  const weak = weakTopics(m, [{ topic: 'B1.1' }, { topic: 'B1.1' }]);
  assert.deepEqual(weak.map(t => t.code), ['B1.1', 'A2.5']);
  assert.equal(weak[0].rate, 75);
  assert.equal(weak[0].recurring, 2);
  assert.equal(weak[0].label, 'Present Perfect');
  assert.equal(weak[0].last, '2026-12-08');
});

test('topics: 30 module codes with names and positions', () => {
  assert.equal(Object.keys(TOPICS).length, 30);
  assert.deepEqual(topicPosition('B1.1'), { level: 'B1', module: 0 });
  assert.deepEqual(topicPosition('C2.5'), { level: 'C2', module: 4 });
  assert.equal(topicPosition('X'), null);
  assert.equal(topicLabel('Z9.9'), 'Z9.9');
  const cur = JSON.parse(readFileSync(new URL('../www/assets/data/curriculum.json', import.meta.url), 'utf8'));
  let tagged = 0;
  Object.values(cur.domains).forEach(d => Object.values(d.core || {}).forEach(level => level.modules.forEach(m => {
    assert.ok(TOPICS[m.code], `module code ${m.code} has a topic name`);
    m.lessons.forEach(l => (l.exercises || []).forEach(ex => { assert.equal(ex.topic, m.code); tagged++; }));
  })));
  assert.ok(tagged > 1000, `exercises tagged: ${tagged}`);
});

test('stats: flashcard review counts XP and time, not exercises', () => {
  const s = applyEvent(defaultStats(), { type: 'review', id: 'c:x', correct: true, ms: 4000, xp: 10, at: t0 });
  assert.equal(s.answers, 0);
  assert.equal(s.studySeconds, 4);
  assert.equal(s.daily[localDay(new Date(t0))].xp, 10);
});

// ---------- placement (Fase 3) ----------
function simulatePlacement(trueTheta, seed) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const answers = [];
  while (!Placement.shouldStop(answers)) {
    const L = Placement.nextLevelIndex(answers);
    answers.push({ levelIndex: L, correct: rnd() < 1 / (1 + Math.exp(-(trueTheta - (L + 0.5)))) });
  }
  return Placement.placementResult(answers);
}

test('placement: 15 to 20 questions, starts at A2, adapts', () => {
  assert.equal(Placement.nextLevelIndex([]), 1, 'first question A2');
  assert.ok(Placement.nextLevelIndex([{ levelIndex: 1, correct: true }, { levelIndex: 2, correct: true }]) >= 2);
  assert.equal(Placement.nextLevelIndex([{ levelIndex: 1, correct: false }, { levelIndex: 0, correct: false }]), 0);
  assert.equal(Placement.shouldStop(Array(14).fill({ levelIndex: 2, correct: true })), false);
  assert.equal(Placement.shouldStop(Array(20).fill({ levelIndex: 5, correct: true })), true);
  for (const t of [0.3, 1.5, 2.5, 3.5, 4.5, 5.6]) {
    for (const seed of [3, 11, 29]) {
      const r = simulatePlacement(t, seed);
      assert.ok(r.answered >= 15 && r.answered <= 20, `answered ${r.answered}`);
      assert.ok(Math.abs(r.levelIndex - Math.floor(t)) <= 1, `ability ${t} placed at ${r.level}`);
    }
  }
});

test('placement: all right is C2, all wrong is A1, scores 0..100 per band', () => {
  const right = Placement.placementResult(Array.from({ length: 20 }, (_, i) => ({ levelIndex: Math.min(5, 1 + (i >> 1)), correct: true })));
  assert.equal(right.level, 'C2');
  assert.equal(right.score, 100);
  const wrong = Placement.placementResult(Array.from({ length: 15 }, () => ({ levelIndex: 0, correct: false })));
  assert.equal(wrong.level, 'A1');
  assert.equal(wrong.bands.length, 6);
  wrong.bands.forEach((b, i) => {
    assert.ok(b.score >= 0 && b.score <= 100);
    if (i) assert.ok(b.score <= wrong.bands[i - 1].score, 'harder bands score lower');
  });
  assert.equal(wrong.bands[0].asked, 15);
});

test('placement: a retake never moves the student down', () => {
  const low = { level: 'A2', levelIndex: 1 };
  const high = { level: 'C1', levelIndex: 4 };
  assert.deepEqual(Placement.placementDecision(low, { currentLevel: 'A1', fresh: true }), { action: 'place', level: 'A2' });
  assert.equal(Placement.placementDecision(low, { currentLevel: 'B1' }).action, 'keep');
  assert.equal(Placement.placementDecision(low, { currentLevel: 'B1' }).level, 'B1');
  assert.deepEqual(Placement.placementDecision(high, { currentLevel: 'B1' }), { action: 'offer', level: 'C1', current: 'B1' });
});

// ---------- Story Mode (Fase 3) ----------
test('story: chapters open by level, one after the other', () => {
  const story = { chapters: [
    { id: 'a', level: 'A1' }, { id: 'b', level: 'A1' }, { id: 'c', level: 'A2' }, { id: 'd', level: 'A2' }, { id: 'e', level: 'B1' }
  ] };
  const st = (p, lv) => chapterStates(story, p, lv).map(c => c.status).join(',');
  assert.equal(st(defaultStory(), 'A1'), 'open,locked,locked,locked,locked');
  assert.equal(st({ done: { a: '2026-12-08' } }, 'A1'), 'done,open,locked,locked,locked');
  assert.equal(st(defaultStory(), 'A2'), 'open,open,open,locked,locked', 'lower levels open, current level in order');
  assert.equal(chapterStates(story, defaultStory(), 'A1')[4].reason, 'Libera no nível B1');
  assert.equal(nextChapter(story, { done: { a: 1, b: 1 } }, 'A2').id, 'c');
  assert.equal(nextChapter(story, { done: { a: 1, b: 1 } }, 'A1'), null);
  let p = completeChapter(defaultStory(), 'a', '2026-12-08');
  p = completeChapter(p, 'a', '2026-12-09');
  assert.equal(p.done.a, '2026-12-08', 'first completion date kept');
  assert.deepEqual(storyProgress(story, p), { done: 1, total: 5, pct: 20 });
});

test('story: stories.json has 12 chapters A1-B2 with topics and vocabulary', () => {
  const data = JSON.parse(readFileSync(new URL('../www/assets/data/stories.json', import.meta.url), 'utf8'));
  const chapters = data.stories[0].chapters;
  assert.equal(chapters.length, 12);
  assert.deepEqual([...new Set(chapters.map(c => c.level))], ['A1', 'A2', 'B1', 'B2']);
  chapters.forEach(c => {
    assert.ok(TOPICS[c.topic], `${c.id}: topic ${c.topic}`);
    c.challenge.forEach(q => assert.equal(q.topic, c.topic));
    assert.ok(c.vocab.length >= 3);
  });
  // Story events give XP for the day and an achievement.
  const s = applyEvent(defaultStats(), { type: 'story-chapter', id: 'london-1', xp: 50, at: t0 });
  assert.equal(s.daily[localDay(new Date(t0))].xp, 50);
  assert.equal(s.answers, 0);
  const ach = evaluateAchievements({ stats: defaultStats(), storyDone: 1, reviewsDone: 100 });
  assert.ok(ach.find(a => a.id === 'story-1').unlocked);
  assert.ok(ach.find(a => a.id === 'reviews-100').unlocked);
});

test('migration keeps Story Mode progress and adds it when missing', () => {
  assert.deepEqual(migrate(v1).story, defaultStory());
  const m = migrate({ ...migrate(v1), story: { done: { 'london-1': '2026-12-08' } }, _version: 3 });
  assert.equal(m.story.done['london-1'], '2026-12-08');
});

// ---------- profile ----------
test('profile goals map to areas that have content', () => {
  const areas = new Set(['tech', 'business', 'travel', 'academic', 'pop']);
  assert.equal(GOALS.length, 6);
  GOALS.forEach(g => assert.ok(areas.has(g.domain), g.id));
  assert.equal(inferGoal({ domainId: 'tech', interactionMode: 'reading' }), 'tech');
  assert.equal(inferGoal({ domainId: 'pop', interactionMode: 'full' }), 'fluency');
  assert.equal(inferGoal({ domainId: 'custom', domain: 'Medicina', interactionMode: 'speaking' }), 'work');
  assert.equal(inferGoal(null), null);
  assert.equal(goalById('travel').domain, 'travel');
});

// ---------- lesson resume (lição incompleta) ----------
function fakeState(init = {}) {
  const data = { ...init };
  let writes = 0;
  return { get: k => data[k], set: (k, v) => { if (data[k] !== v) { data[k] = v; writes++; } }, data, writes: () => writes };
}

test('lesson resume: saves the next exercise and offers it back', () => {
  const s = fakeState();
  const now = 1796000000000;
  saveLessonProgress(s, { level: 'A1', module: 0, lesson: 1, index: 4, total: 10 }, now);
  assert.deepEqual(s.data.lessonResume[resumeKey('A1', 0, 1)], { index: 4, total: 10, savedAt: now });
  assert.deepEqual(getLessonResume(s, 'A1', 0, 1, 10, now + 1000), { index: 4, total: 10, savedAt: now });
  assert.equal(getLessonResume(s, 'A1', 0, 2, 10, now), null);
  // Every save writes a new object (state.set skips the same reference).
  const before = s.writes();
  saveLessonProgress(s, { level: 'A1', module: 0, lesson: 1, index: 5, total: 10 }, now);
  assert.equal(s.writes(), before + 1);
});

test('lesson resume: start, end, stale and changed lessons are not resumed', () => {
  const s = fakeState();
  const now = 1796000000000;
  saveLessonProgress(s, { level: 'A1', module: 0, lesson: 0, index: 0, total: 8 }, now);
  assert.equal(getLessonResume(s, 'A1', 0, 0, 8, now), null);
  saveLessonProgress(s, { level: 'A1', module: 0, lesson: 0, index: 3, total: 8 }, now);
  saveLessonProgress(s, { level: 'A1', module: 0, lesson: 0, index: 8, total: 8 }, now);
  assert.equal(getLessonResume(s, 'A1', 0, 0, 8, now), null, 'last exercise done clears it');
  saveLessonProgress(s, { level: 'B1', module: 2, lesson: 1, index: 6, total: 9 }, now);
  assert.equal(getLessonResume(s, 'B1', 2, 1, 5, now), null, 'lesson got shorter in an update');
  assert.equal(getLessonResume(s, 'B1', 2, 1, 9, now + RESUME_MAX_AGE_MS + 1), null, 'too old');
  clearLessonResume(s, 'B1', 2, 1);
  assert.equal(getLessonResume(s, 'B1', 2, 1, 9, now), null);
  assert.equal(getLessonResume(fakeState({ lessonResume: [1, 2] }), 'A1', 0, 0, 5), null, 'bad saved data');
});

test('lesson resume: keeps only the most recent lessons', () => {
  const s = fakeState();
  for (let i = 0; i < MAX_RESUME_ENTRIES + 3; i++) {
    saveLessonProgress(s, { level: 'A2', module: i, lesson: 0, index: 1, total: 5 }, 1000 + i);
  }
  assert.equal(Object.keys(s.data.lessonResume).length, MAX_RESUME_ENTRIES);
  assert.equal(getLessonResume(s, 'A2', 0, 0, 5, 2000), null, 'oldest dropped');
  assert.ok(getLessonResume(s, 'A2', MAX_RESUME_ENTRIES + 2, 0, 5, 2000));
});

// ---------- fala: comparação palavra por palavra ----------
test('speech-match: contractions, numbers and case do not count as errors', () => {
  assert.equal(compareSpeech("I'm waiting for access.", 'I am waiting for access').score, 100);
  assert.equal(compareSpeech('I leave at six.', 'i leave at 6').score, 100);
  assert.equal(compareSpeech("Let's grab a coffee, OK?", 'let us grab a coffee okay').score, 100);
  assert.deepEqual(numberWords(2000), ['two', 'thousand']);
  assert.deepEqual(normalizeTokens("It's Tom's book"), ['it', 'is', 'tom', 'book']);
});

test('speech-match: missed, swapped and close words', () => {
  const r = compareSpeech('I think three of them are thirsty.', 'I sink tree of them are thirsty');
  const st = Object.fromEntries(r.words.map(w => [w.tokens.join(' '), w.status]));
  assert.equal(st.think, 'swapped');
  assert.equal(r.words.find(w => w.tokens[0] === 'think').heard, 'sink');
  assert.equal(st.three, 'close');
  assert.equal(st.thirsty, 'ok');
  assert.ok(!isPass(r, ['think', 'three']), 'focus words must be exact');
  assert.deepEqual(troubleWords(r), ['think']);
  const miss = compareSpeech('Can you share your screen, please?', 'can you share your screen');
  assert.equal(miss.words.at(-1).status, 'missed');
  assert.ok(isPass(miss), '83% passes without focus words');
  assert.equal(compareSpeech('Hello there', '').score, 0);
});

test('speech-match: best alternative and free answers', () => {
  const b = bestComparison('I live near the beach.', ['I leave near the beach', 'I live near the beach']);
  assert.equal(b.score, 100);
  assert.equal(b.heard, 'I live near the beach');
  assert.ok(evaluateFree('I am working on the login page', [['working', 'today']]).ok);
  assert.ok(!evaluateFree('banana', [['working', 'today']]).ok);
  assert.ok(!evaluateFree('today', [['today']]).ok, 'one word is not an answer');
  assert.equal(rhythm(30, 15000).wpm, 120);
  assert.equal(rhythm(10, 15000).level, 'slow');
  assert.equal(rhythm(0, 1000), null);
});

// ---------- fala: XP, histórico e diagnóstico ----------
test('speaking: XP rules of the spec', () => {
  assert.equal(speechXp({ ok: true }), 100);
  assert.equal(speechXp({ ok: true, firstTry: false }), 50);
  assert.equal(speechXp({ ok: true, slow: true }), 50);
  assert.equal(speechXp({ ok: true, advanced: true }), 130);
  assert.equal(speechXp({ ok: false }), -20);
  assert.equal(speechXp({ ok: true, self: true }), SPEECH_XP.SELF_GOOD);
  assert.equal(speechXp({ ok: false, self: true }), 0);
  assert.equal(applyXpBalance(10, -20), 0, 'XP balance never below 0');
  assert.equal(applyXpBalance(100, 50), 150);
});

test('speaking: attempts, difficult words and insights', () => {
  let sp = defaultSpeaking();
  for (let i = 0; i < 3; i++) sp = applyAttempt(sp, { mode: 'phonetics', point: 'th-voiceless', text: 'I think', ok: false, xp: -20, trouble: ['think'], at: 1000 + i });
  for (let i = 0; i < 3; i++) sp = applyAttempt(sp, { mode: 'repeat', text: 'Hi', ok: true, xp: 100, id: 'tech-basic-0', score: 90, at: 2000 + i });
  for (let i = 0; i < 5; i++) sp = applyAttempt(sp, { mode: 'roleplay', text: 'Yes', ok: true, xp: 50, at: 3000 + i });
  assert.equal(sp.total.n, 11);
  assert.equal(sp.cats.phonetics.n, 6);
  assert.equal(sp.cats.oral.ok, 5);
  assert.equal(sp.xp, 550, 'only positive XP is summed');
  assert.equal(sp.done['tech-basic-0'].best, 90);
  assert.deepEqual(difficultWords(sp).map(w => w.word), ['think']);
  const ins = speakingInsights(sp, { 'th-voiceless': 'TH sem voz' });
  assert.deepEqual(ins.strengths.map(s => s.cat), ['oral']);
  assert.equal(ins.weaknesses[0].cat, 'phonetics');
  assert.equal(ins.weaknesses[0].words[0].word, 'think');
  assert.equal(ins.weaknesses[0].points[0].title, 'TH sem voz');
  assert.equal(bandFor('B2'), 'mid');
  assert.equal(areaFor('custom'), 'business');
});

test('speaking: history stays small (Firestore 1 MB)', () => {
  let sp = defaultSpeaking();
  for (let i = 0; i < 400; i++) sp = applyAttempt(sp, { mode: 'repeat', text: `w${i}`, ok: false, xp: -20, trouble: [`word${i}`], at: i });
  assert.ok(Object.keys(sp.words).length <= 150);
  assert.ok(sp.log.length <= 60);
  assert.ok(sp.words.word399, 'newest kept');
});

test('migration: speaking defaults for old progress', () => {
  const out = migrate({ _version: 1, level: 'B1', onboardingComplete: true });
  assert.deepEqual(out.speaking.total, { n: 0, ok: 0 });
  assert.equal(out.speaking.prefs.accent, 'en-US');
});

console.log(`check-services: ${passed} testes ok${process.exitCode ? ' (com falhas)' : ''}`);
