/**
 * CEW English - Conquistas: full achievement catalog, by category, with
 * rarity, icon and progress.
 */

import { Curriculum } from '../features/curriculum.js';
import { learningSnapshot, checkAchievements } from '../services/learning.js';
import { CATEGORIES, RARITY } from '../services/achievements.js';
import { achievementCard } from '../components/achievement-card.js';

let filter = 'all';

export async function renderAchievements(container) {
  await Curriculum.load().catch(() => {});
  checkAchievements({ silent: true });
  const snap = learningSnapshot();
  const all = snap.achievements;
  const unlocked = all.filter(a => a.unlocked).length;
  const byRarity = (list) => [...list].sort((a, b) =>
    (b.unlocked - a.unlocked) || (b.pct - a.pct) || (RARITY[a.rarity].order - RARITY[b.rarity].order));

  const draw = () => {
    const cats = filter === 'all' ? Object.keys(CATEGORIES) : [filter];
    container.innerHTML = `
      <div class="analytics-page achievements-page">
        <header class="analytics-header">
          <button class="btn btn-ghost btn-sm" id="ach-back">← Progresso</button>
          <h1 class="analytics-title">Conquistas</h1>
          <p class="analytics-subtitle">${unlocked} de ${all.length} desbloqueadas</p>
          <div class="progress" aria-hidden="true"><div class="progress-bar" style="width: ${Math.round((unlocked / all.length) * 100)}%"></div></div>
        </header>
        <div class="chip-row" role="tablist" aria-label="Filtrar por categoria">
          ${[['all', 'Todas'], ...Object.entries(CATEGORIES)].map(([id, label]) => `
            <button class="chip ${filter === id ? 'chip-primary' : ''}" role="tab" aria-selected="${filter === id}" data-filter="${id}">${label}</button>`).join('')}
        </div>
        ${cats.map(cat => {
          const list = byRarity(all.filter(a => a.cat === cat));
          return `
          <section class="ach-section" aria-labelledby="ach-${cat}">
            <h2 class="section-title" id="ach-${cat}">${CATEGORIES[cat]} <span class="section-count">${list.filter(a => a.unlocked).length}/${list.length}</span></h2>
            <div class="ach-grid">${list.map(a => achievementCard(a)).join('')}</div>
          </section>`;
        }).join('')}
      </div>`;
    container.querySelector('#ach-back').addEventListener('click', () => { location.hash = '#analytics'; });
    container.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => { filter = b.dataset.filter; draw(); }));
  };
  draw();
}

export default { renderAchievements };
