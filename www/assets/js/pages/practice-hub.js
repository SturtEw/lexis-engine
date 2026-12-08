/**
 * CEW English - Praticar tab: everything outside the lesson path in one place.
 * Reviews (spaced repetition), Story Mode, weak topics and, from Phase 4,
 * listening and conversation.
 */

import { state } from '../core/state.js';
import { localDay } from '../core/dates.js';
import { loadStories } from '../core/content.js';
import { Curriculum } from '../features/curriculum.js';
import { escapeHtml } from '../features/question-kit.js';
import { reviewSnapshot, seedReviews } from '../services/learning.js';
import { nextChapter, storyProgress, defaultStory } from '../services/story.js';
import { weakTopicsHTML } from '../components/review-cards.js';

const nf = new Intl.NumberFormat('pt-BR');

function hubCard({ id, href, icon, title, text, action, accent = '' }) {
  return `
    <a class="card hub-card ${accent}" href="${href}" id="${id}">
      <span class="hub-icon" aria-hidden="true">${icon}</span>
      <span class="hub-text"><strong>${title}</strong><small>${text}</small></span>
      <span class="btn btn-primary btn-sm">${action}</span>
    </a>`;
}

export async function renderPracticeHub(container) {
  await Curriculum.load().catch(() => {});
  try { seedReviews(); } catch { /* the hub still opens */ }
  const data = await loadStories();
  if (location.hash.split('?')[0] !== '#practice-hub') return; // left while loading
  const snap = reviewSnapshot(localDay());
  const sum = snap.reviews;
  const story = data.stories[0];
  const progress = { ...defaultStory(), ...(state.get('story') || {}) };
  const sp = story ? storyProgress(story, progress) : null;
  const next = story ? nextChapter(story, progress, state.get('level') || 'A1') : null;

  container.innerHTML = `
    <div class="analytics-page practice-hub">
      <header class="analytics-header">
        <h1 class="analytics-title">Praticar</h1>
        <p class="analytics-subtitle">Revise, leia histórias e treine seus pontos fracos</p>
      </header>

      <div class="hub-grid">
        ${hubCard({
          id: 'hub-reviews', href: '#reviews', icon: '🔁',
          title: sum.due ? `Revisões: ${nf.format(sum.due)} para hoje` : 'Revisões em dia',
          text: sum.due
            ? `${sum.byPriority.alta ? `${sum.byPriority.alta} de prioridade alta · ` : ''}retenção ${sum.retention === null ? '–' : `${sum.retention}%`}`
            : `${nf.format(sum.tomorrow)} voltam amanhã · ${nf.format(sum.total)} itens`,
          action: sum.due ? 'Revisar' : 'Abrir',
          accent: sum.due ? 'hub-accent' : ''
        })}
        ${story ? hubCard({
          id: 'hub-story', href: next ? `#story?id=${next.id}` : '#story', icon: '📖',
          title: `Story Mode: ${escapeHtml(story.title)}`,
          text: next ? `${sp.done ? 'Próximo' : 'Comece'}: ${escapeHtml(next.title)} (${next.level}) · ${sp.done}/${sp.total}` : `${sp.done}/${sp.total} capítulos`,
          action: next ? (sp.done ? 'Continuar' : 'Começar') : 'Ver'
        }) : ''}
        <a class="hub-link" href="#story" id="hub-story-list">Ver todos os capítulos</a>
        ${hubCard({
          id: 'hub-speak', href: '#speak', icon: '🎙️',
          title: 'Falar e Fonética',
          text: 'Repita frases, converse em situações reais e treine os sons difíceis',
          action: 'Falar'
        })}
      </div>

      ${weakTopicsHTML(snap.weak, sum.recurring).replace(/#practice\?topic=([^"&]+)/g, '#practice?topic=$1&amp;from=hub')}
    </div>`;
}

export default { renderPracticeHub };
