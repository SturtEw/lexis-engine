/**
 * CEW English - Cards for reviews and weak topics, used on the Study and
 * Progresso tabs. Data: reviewSnapshot() in services/learning.js.
 */

import { escapeHtml } from '../features/question-kit.js';

const nf = new Intl.NumberFormat('pt-BR');

/** Progresso: pending reviews, retention, link to the reviews screen. */
export function reviewsCardHTML(sum) {
  if (!sum) return '';
  return `
    <div class="card rev-dash-card">
      <div class="card-body">
        <div class="dash-section-head">
          <h2 class="section-title">Revisões Pendentes</h2>
          <a href="#reviews" class="btn btn-primary btn-sm" id="dash-reviews">${sum.due ? 'Revisar' : 'Abrir'}</a>
        </div>
        <ul class="dash-records">
          <li><span>Para hoje</span><strong>${nf.format(sum.due)}</strong></li>
          <li><span>Prioridade alta</span><strong>${nf.format(sum.byPriority.alta)}</strong></li>
          <li><span>Retenção (30 dias)</span><strong>${sum.retention === null ? '–' : `${sum.retention}%`}</strong></li>
          <li><span>Itens dominados</span><strong>${nf.format(sum.mastered)} de ${nf.format(sum.total)}</strong></li>
        </ul>
      </div>
    </div>`;
}

/** Progresso: "Seus Pontos Fracos" (topics with most errors). */
export function weakTopicsHTML(weak, recurring = 0) {
  const list = weak || [];
  return `
    <section class="card weak-topics" aria-labelledby="weak-title">
      <div class="card-body">
        <h2 class="section-title" id="weak-title">Seus Pontos Fracos</h2>
        ${list.length ? `
        <ul class="weak-list">
          ${list.map(t => `
            <li class="weak-item">
              <div class="weak-info">
                <strong>${escapeHtml(t.label)}</strong>
                <small>${t.code} · errou ${t.wrong} de ${t.n} (${t.rate}%)${t.recurring ? ` · ${t.recurring} erro${t.recurring > 1 ? 's' : ''} recorrente${t.recurring > 1 ? 's' : ''}` : ''}</small>
                <div class="progress" aria-hidden="true"><div class="progress-bar weak-bar" style="width: ${t.rate}%"></div></div>
              </div>
              <a class="btn btn-outline btn-sm weak-train" href="#practice?topic=${encodeURIComponent(t.code)}" data-topic="${t.code}">Treinar</a>
            </li>`).join('')}
        </ul>` : `<p class="dash-hint">Ainda não há tópicos com erros frequentes. Eles aparecem aqui depois de algumas respostas em cada tema.</p>`}
        ${recurring ? `<a class="btn btn-ghost btn-block" href="#reviews?recurring=1">Refazer erros recorrentes (${recurring})</a>` : ''}
      </div>
    </section>`;
}

/** Study: pending reviews and the weakest topic, when there is something to do. */
export function studyReviewsHTML(sum, weak) {
  const top = (weak || [])[0];
  if (!sum?.due && !top) return '';
  return `
    <div class="study-actions">
      ${sum?.due ? `
      <a href="#reviews" class="card study-action" id="study-reviews">
        <span class="study-action-icon" aria-hidden="true">🔁</span>
        <span class="study-action-text"><strong>Revisões pendentes: ${nf.format(sum.due)}</strong><small>${sum.byPriority.alta ? `${sum.byPriority.alta} de prioridade alta · ` : ''}poucos minutos</small></span>
        <span class="btn btn-primary btn-sm">Revisar</span>
      </a>` : ''}
      ${top ? `
      <a href="#practice?topic=${encodeURIComponent(top.code)}&from=study" class="card study-action" id="study-weak">
        <span class="study-action-icon" aria-hidden="true">🎯</span>
        <span class="study-action-text"><strong>Ponto fraco: ${escapeHtml(top.label)}</strong><small>Você errou ${top.rate}% neste tema</small></span>
        <span class="btn btn-outline btn-sm">Treinar</span>
      </a>` : ''}
    </div>`;
}
