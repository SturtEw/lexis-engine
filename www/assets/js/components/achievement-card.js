/**
 * CEW English - Achievement badge card (Dashboard and Conquistas page).
 */

import { RARITY, CATEGORIES } from '../services/achievements.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function achievementCard(a, { compact = false } = {}) {
  const rarity = RARITY[a.rarity]?.label || '';
  const status = a.unlocked
    ? `Desbloqueada${a.unlockedAt ? ' em ' + new Date(a.unlockedAt).toLocaleDateString('pt-BR') : ''}`
    : `${a.value} de ${a.goal}`;
  return `
    <article class="ach-card rarity-${esc(a.rarity)} ${a.unlocked ? 'unlocked' : 'locked'} ${compact ? 'compact' : ''}"
      aria-label="${esc(a.title)}, conquista ${esc(rarity.toLowerCase())}, ${a.unlocked ? 'desbloqueada' : `progresso ${a.value} de ${a.goal}`}">
      <div class="ach-icon" aria-hidden="true">${a.unlocked ? esc(a.icon) : '🔒'}</div>
      <div class="ach-body">
        <div class="ach-top">
          <h3 class="ach-title">${esc(a.title)}</h3>
          <span class="ach-rarity">${esc(rarity)}</span>
        </div>
        ${compact ? '' : `<p class="ach-desc">${esc(a.desc)}</p>`}
        <div class="progress ach-progress" aria-hidden="true"><div class="progress-bar" style="width: ${a.pct}%"></div></div>
        <p class="ach-status">${esc(status)}${compact ? '' : ` · ${esc(CATEGORIES[a.cat] || '')}`}</p>
      </div>
    </article>`;
}
