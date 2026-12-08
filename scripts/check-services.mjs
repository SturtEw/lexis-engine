/**
 * Unit checks for the logic services (no browser): saved-progress migration,
 * stats, XP levels, weekly goal and achievements.
 * Run: npm run check (after check-questions) or node scripts/check-services.mjs
 */
import assert from 'node:assert/strict';
import { migrate, defaultState, SCHEMA_VERSION } from '../www/assets/js/core/migrations.js';
import { localDay, addDays, weekStart, daysBetween } from '../www/assets/js/core/dates.js';
import { applyEvent, defaultStats, cefrMap, learnedChunks, currentStreak, weeklySeries, accuracyPct, lessonKey } from '../www/assets/js/services/stats.js';
import { levelInfo, xpForLevel, addXp, weeklyGoal, weeksGoalMet, personalRecords } from '../www/assets/js/services/gamification.js';
import { ACHIEVEMENTS, evaluateAchievements, newlyUnlocked } from '../www/assets/js/services/achievements.js';
import { GOALS, inferGoal, goalById } from '../www/assets/js/services/profile.js';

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
  assert.equal(SCHEMA_VERSION, 2);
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
  const cats = new Set(['vocab', 'grammar', 'listening', 'habit', 'levels']);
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

console.log(`check-services: ${passed} testes ok${process.exitCode ? ' (com falhas)' : ''}`);
