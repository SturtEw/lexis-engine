/**
 * CEW English - Student profile: learning goal and daily goal.
 * The goal picks the starting area and skill (the curriculum has practice
 * lessons per area) and, in later phases, which examples, review items,
 * conversation scenarios and story chapters come first.
 * No DOM here: tested in Node by scripts/check-services.mjs.
 */

export const GOALS = [
  { id: 'travel', label: 'Inglês para viagens', icon: '✈️', desc: 'Aeroporto, hotel, restaurante, passeios', domain: 'travel', mode: 'speaking' },
  { id: 'work', label: 'Inglês para trabalho', icon: '💼', desc: 'Reuniões, e-mails, entrevistas, rotina no escritório', domain: 'business', mode: 'full' },
  { id: 'tech', label: 'Inglês para tecnologia', icon: '💻', desc: 'Documentação, code review, times internacionais', domain: 'tech', mode: 'full' },
  { id: 'business', label: 'Inglês para negócios', icon: '📈', desc: 'Negociação, apresentações, clientes', domain: 'business', mode: 'speaking' },
  { id: 'conversation', label: 'Conversação geral', icon: '💬', desc: 'Conversas do dia a dia, séries, redes sociais', domain: 'pop', mode: 'speaking' },
  { id: 'fluency', label: 'Fluência completa', icon: '🎯', desc: 'Todas as habilidades, do básico ao avançado', domain: 'pop', mode: 'full' }
];

export const DAILY_GOALS = [
  { minutes: 5, label: 'Leve', desc: '5 min por dia' },
  { minutes: 10, label: 'Regular', desc: '10 min por dia' },
  { minutes: 15, label: 'Sério', desc: '15 min por dia' },
  { minutes: 20, label: 'Intenso', desc: '20 min por dia' }
];

/** Study days per week the weekly goal asks for. */
export const WEEKLY_GOAL_DAYS = 5;

export function goalById(id) {
  return GOALS.find(g => g.id === id) || null;
}

export function goalLabel(id) {
  return goalById(id)?.label || 'Objetivo não definido';
}

/** Best goal for a profile made before goals existed (area + skill). */
export function inferGoal(user) {
  if (!user) return null;
  const domain = user.domainId || user.domain;
  if (user.interactionMode === 'full' && (domain === 'pop' || domain === 'academic')) return 'fluency';
  switch (domain) {
    case 'travel': return 'travel';
    case 'tech': return 'tech';
    case 'business': return user.interactionMode === 'speaking' ? 'business' : 'work';
    case 'pop': return 'conversation';
    case 'academic': return 'fluency';
    default: return 'work';
  }
}

export function defaultProfile(user = null) {
  return { goal: inferGoal(user), dailyMinutes: 10 };
}
