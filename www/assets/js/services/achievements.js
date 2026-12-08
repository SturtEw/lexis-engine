/**
 * CEW English - Achievement catalog.
 * Each achievement reads one number from the context and unlocks at `goal`.
 * Context (built by services/learning.js):
 *   { stats, gam, words, advancedWords, streakBest, xpLevel, cefr, weeksGoalMet,
 *     storyDone, reviewsDone, speechOk, phoneticPoints }
 * A new achievement = one entry here. No DOM: tested in Node.
 */

export const CATEGORIES = {
  vocab: 'Vocabulário',
  grammar: 'Gramática',
  listening: 'Listening',
  habit: 'Consistência',
  practice: 'Prática',
  speaking: 'Fala',
  levels: 'Níveis'
};

export const RARITY = {
  common: { label: 'Comum', order: 0 },
  rare: { label: 'Rara', order: 1 },
  epic: { label: 'Épica', order: 2 },
  legendary: { label: 'Lendária', order: 3 }
};

const lessonsInModule = (key) => (ctx) => Object.keys(ctx.stats?.lessonsDone || {}).filter(k => k.startsWith(`${key}|`)).length;
const credit = (level) => (ctx) => (ctx.stats?.levelCredit?.[level] ? 1 : 0);
const listenCorrect = (ctx) => ctx.stats?.byType?.listen?.c || 0;

/** Grammar mastery = every lesson of that module finished (3 lessons). */
const mastery = (id, title, module, rarity) => ({
  id, cat: 'grammar', rarity, icon: '📘', title, desc: `Conclua todas as lições do módulo de ${title.replace('Mestre do ', '').replace('Mestre das ', '').replace('Mestre da ', '')}.`,
  goal: 3, metric: lessonsInModule(module)
});

export const ACHIEVEMENTS = [
  // Vocabulário
  { id: 'words-10', cat: 'vocab', rarity: 'common', icon: '🌱', title: 'Primeiras palavras', desc: 'Aprenda 10 palavras e expressões.', goal: 10, metric: c => c.words },
  { id: 'words-100', cat: 'vocab', rarity: 'rare', icon: '📚', title: 'Primeiras 100 palavras', desc: 'Aprenda 100 palavras e expressões.', goal: 100, metric: c => c.words },
  { id: 'words-300', cat: 'vocab', rarity: 'epic', icon: '🧠', title: 'Vocabulário em expansão', desc: 'Aprenda 300 palavras e expressões.', goal: 300, metric: c => c.words },
  { id: 'words-advanced', cat: 'vocab', rarity: 'epic', icon: '💎', title: 'Vocabulário Avançado', desc: 'Aprenda 50 expressões de nível C1 ou C2.', goal: 50, metric: c => c.advancedWords },
  { id: 'words-600', cat: 'vocab', rarity: 'legendary', icon: '👑', title: 'Dicionário ambulante', desc: 'Aprenda 600 palavras e expressões.', goal: 600, metric: c => c.words },

  // Gramática
  mastery('master-present-simple', 'Mestre do Present Simple', 'A1|1', 'common'),
  mastery('master-present-continuous', 'Mestre do Present Continuous', 'A1|4', 'common'),
  mastery('master-simple-past', 'Mestre do Simple Past', 'A2|0', 'rare'),
  mastery('master-prepositions', 'Mestre das Preposições', 'A2|4', 'rare'),
  mastery('master-present-perfect', 'Mestre do Present Perfect', 'B1|0', 'rare'),
  mastery('master-conditionals', 'Mestre das Condicionais', 'B1|2', 'epic'),
  mastery('master-phrasal-verbs', 'Mestre dos Phrasal Verbs', 'B1|3', 'epic'),
  mastery('master-passive', 'Mestre da Voz Passiva', 'B2|0', 'epic'),
  { id: 'run-10', cat: 'grammar', rarity: 'rare', icon: '🎯', title: 'Mira certeira', desc: 'Acerte 10 exercícios seguidos.', goal: 10, metric: c => c.stats?.bestRun || 0 },
  { id: 'run-25', cat: 'grammar', rarity: 'epic', icon: '🏹', title: 'Imbatível', desc: 'Acerte 25 exercícios seguidos.', goal: 25, metric: c => c.stats?.bestRun || 0 },

  // Fala (aba Falar)
  { id: 'speech-1', cat: 'speaking', rarity: 'common', icon: '🎙️', title: 'Primeira fala', desc: 'Fale uma frase em inglês e acerte.', goal: 1, metric: c => c.speechOk || 0 },
  { id: 'speech-50', cat: 'speaking', rarity: 'rare', icon: '🗣️', title: 'Voz ativa', desc: 'Acerte 50 treinos de fala.', goal: 50, metric: c => c.speechOk || 0 },
  { id: 'phonetics-all', cat: 'speaking', rarity: 'epic', icon: '👄', title: 'Sotaque afiado', desc: 'Acerte frases de todos os 8 sons do Guia Fonético.', goal: 8, metric: c => c.phoneticPoints || 0 },

  // Listening
  { id: 'listen-10', cat: 'listening', rarity: 'common', icon: '🎧', title: 'Ouvido atento', desc: 'Acerte 10 exercícios de escuta.', goal: 10, metric: listenCorrect },
  { id: 'listen-50', cat: 'listening', rarity: 'rare', icon: '🔊', title: 'Ouvido treinado', desc: 'Acerte 50 exercícios de escuta.', goal: 50, metric: listenCorrect },
  { id: 'listen-200', cat: 'listening', rarity: 'epic', icon: '🎼', title: 'Ouvido nativo', desc: 'Acerte 200 exercícios de escuta.', goal: 200, metric: listenCorrect },

  // Consistência
  { id: 'first-lesson', cat: 'habit', rarity: 'common', icon: '🚀', title: 'Primeiro passo', desc: 'Conclua sua primeira lição.', goal: 1, metric: c => Object.keys(c.stats?.lessonsDone || {}).length },
  { id: 'streak-3', cat: 'habit', rarity: 'common', icon: '🔥', title: 'Pegando o ritmo', desc: 'Estude 3 dias seguidos.', goal: 3, metric: c => c.streakBest },
  { id: 'streak-7', cat: 'habit', rarity: 'rare', icon: '🔥', title: '7 dias seguidos', desc: 'Estude 7 dias seguidos.', goal: 7, metric: c => c.streakBest },
  { id: 'streak-30', cat: 'habit', rarity: 'epic', icon: '🌟', title: 'Mês de ouro', desc: 'Estude 30 dias seguidos.', goal: 30, metric: c => c.streakBest },
  { id: 'streak-100', cat: 'habit', rarity: 'legendary', icon: '🏆', title: '100 dias seguidos', desc: 'Estude 100 dias seguidos.', goal: 100, metric: c => c.streakBest },
  { id: 'week-goal', cat: 'habit', rarity: 'rare', icon: '📅', title: 'Semana completa', desc: 'Cumpra a meta semanal (5 dias com a meta diária).', goal: 1, metric: c => c.weeksGoalMet },
  { id: 'hours-10', cat: 'habit', rarity: 'epic', icon: '⏱️', title: '10 horas de estudo', desc: 'Some 10 horas estudando no app.', goal: 600, metric: c => Math.floor((c.stats?.studySeconds || 0) / 60) },
  { id: 'answers-500', cat: 'habit', rarity: 'rare', icon: '✍️', title: '500 exercícios', desc: 'Responda 500 exercícios.', goal: 500, metric: c => c.stats?.answers || 0 },

  // Prática (Story Mode, revisões)
  { id: 'story-1', cat: 'practice', rarity: 'common', icon: '📖', title: 'Era uma vez', desc: 'Conclua seu primeiro capítulo do Story Mode.', goal: 1, metric: c => c.storyDone || 0 },
  { id: 'story-6', cat: 'practice', rarity: 'rare', icon: '🗺️', title: 'Meio caminho', desc: 'Conclua 6 capítulos do Story Mode.', goal: 6, metric: c => c.storyDone || 0 },
  { id: 'story-12', cat: 'practice', rarity: 'epic', icon: '🇬🇧', title: 'Londres conquistada', desc: 'Conclua os 12 capítulos de "Uma brasileira em Londres".', goal: 12, metric: c => c.storyDone || 0 },
  { id: 'reviews-100', cat: 'practice', rarity: 'rare', icon: '🔁', title: 'Memória afiada', desc: 'Faça 100 revisões.', goal: 100, metric: c => c.reviewsDone || 0 },

  // Níveis
  { id: 'xp-level-5', cat: 'levels', rarity: 'rare', icon: '⭐', title: 'Nível 5', desc: 'Chegue ao nível 5 de XP.', goal: 5, metric: c => c.xpLevel },
  { id: 'xp-level-10', cat: 'levels', rarity: 'epic', icon: '🌠', title: 'Nível 10', desc: 'Chegue ao nível 10 de XP.', goal: 10, metric: c => c.xpLevel },
  { id: 'first-exam', cat: 'levels', rarity: 'rare', icon: '🎓', title: 'Aprovado!', desc: 'Passe na sua primeira prova de nível.', goal: 1, metric: c => c.stats?.examsPassed || 0 },
  { id: 'level-A1', cat: 'levels', rarity: 'common', icon: '🅰️', title: 'A1 concluído', desc: 'Conclua o nível A1 (prova ou nivelamento).', goal: 1, metric: credit('A1') },
  { id: 'level-A2', cat: 'levels', rarity: 'common', icon: '🅰️', title: 'A2 concluído', desc: 'Conclua o nível A2.', goal: 1, metric: credit('A2') },
  { id: 'level-B1', cat: 'levels', rarity: 'rare', icon: '🅱️', title: 'B1 concluído', desc: 'Conclua o nível B1.', goal: 1, metric: credit('B1') },
  { id: 'level-B2', cat: 'levels', rarity: 'rare', icon: '🅱️', title: 'B2 concluído', desc: 'Conclua o nível B2.', goal: 1, metric: credit('B2') },
  { id: 'level-C1', cat: 'levels', rarity: 'epic', icon: '©️', title: 'C1 concluído', desc: 'Conclua o nível C1.', goal: 1, metric: credit('C1') },
  { id: 'level-C2', cat: 'levels', rarity: 'legendary', icon: '🏅', title: 'C2: proficiência', desc: 'Conclua o nível C2.', goal: 1, metric: credit('C2') }
];

/** Every achievement with { value, pct, unlocked, unlockedAt }. */
export function evaluateAchievements(ctx, unlockedMap = {}) {
  return ACHIEVEMENTS.map(a => {
    let value = 0;
    try { value = Math.max(0, Number(a.metric(ctx)) || 0); } catch { value = 0; }
    const unlockedAt = unlockedMap[a.id] || null;
    const unlocked = !!unlockedAt || value >= a.goal;
    return {
      id: a.id, cat: a.cat, rarity: a.rarity, icon: a.icon, title: a.title, desc: a.desc, goal: a.goal,
      value: Math.min(value, a.goal), pct: unlocked ? 100 : Math.round((Math.min(value, a.goal) / a.goal) * 100),
      unlocked, unlockedAt
    };
  });
}

/** Ids that reached their goal but are not in unlockedMap yet. */
export function newlyUnlocked(ctx, unlockedMap = {}) {
  return evaluateAchievements(ctx, unlockedMap).filter(a => a.unlocked && !unlockedMap[a.id]);
}
