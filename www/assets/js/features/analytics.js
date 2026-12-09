/**
 * Lexis Engine - Analytics Dashboard
 * Telemetry panel, strengths/weaknesses, streak, charts
 */

import { state, computed } from '../core/state.js';
import { Progression } from './progression.js';
import { CATEGORIES, canonicalCategory, categoryLabel, categoryInfo } from './diagnostics.js';
import { dashboardHTML, afterDashboard } from '../pages/dashboard.js';
import { speakingInsights } from '../services/speaking.js';
import { loadContent } from '../core/content.js';
import { escapeHtml } from './question-kit.js';

let chartInstances = {};

export async function renderAnalytics(container, params) {
  const telemetry = Progression.getTelemetry();
  const dashboard = await dashboardHTML();
  const speakingData = await loadContent('speaking', null);
  const phonTitles = Object.fromEntries((speakingData?.phonetics || []).map(p => [p.id, p.title]));
  const speech = speakingInsights(state.get('speaking'), phonTitles);
  if (location.hash.split('?')[0] !== '#analytics') return; // left the tab while loading

  container.innerHTML = `
    <div class="analytics-page">
      ${dashboard}
      <p class="analytics-subtitle">Seus pontos fortes, gargalos e evolução ao longo do tempo</p>

      <!-- Telemetry Panel -->
      <section class="telemetry-panel" aria-labelledby="telemetry-title">
        <div class="telemetry-header">
          <h2 id="telemetry-title" class="telemetry-title">Telemetria</h2>
          <span class="telemetry-status ${telemetry.engineStatus}">${formatEngineStatus(telemetry.engineStatus)}</span>
        </div>
        <div class="telemetry-grid">
          <div class="telemetry-item">
            <span class="telemetry-label">Nível Atual</span>
            <span class="telemetry-value primary">${telemetry.level}</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-label">Foco</span>
            <span class="telemetry-value" style="font-size: var(--text-base);">${telemetry.focus}</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-label">Precisão</span>
            <span class="telemetry-value accent">${telemetry.accuracy}%</span>
          </div>
          <div class="telemetry-item">
            <span class="telemetry-label">XP Total</span>
            <span class="telemetry-value primary">${telemetry.xp}</span>
          </div>
        </div>
      </section>

      <!-- Strengths -->
      <section class="strengths-section" aria-labelledby="strengths-title">
        <h2 id="strengths-title" class="section-title">
          <svg class="section-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          Pontos Fortes
        </h2>
        <div class="strengths-grid" id="strengths-grid">
          ${renderStrengths(telemetry.strengths, speech.strengths)}
        </div>
      </section>

      <!-- Weaknesses -->
      <section class="weaknesses-section" aria-labelledby="weaknesses-title">
        <h2 id="weaknesses-title" class="section-title">
          <svg class="section-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><triangle/><polyline points="9 10 9 14 15 14"/></svg>
          Gargalos / Pontos Fracos
        </h2>
        <div class="weaknesses-grid" id="weaknesses-grid">
          ${renderWeaknesses(telemetry.weaknesses, speech.weaknesses)}
        </div>
      </section>

      <!-- Diagnostic matrix -->
      <section class="matrix-section" aria-labelledby="matrix-title">
        <h2 id="matrix-title" class="section-title">
          <svg class="section-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
          Matriz de Diagnóstico
        </h2>
        <div class="matrix-grid" id="matrix-grid">
          ${renderMatrix()}
        </div>
      </section>

      <!-- Charts -->
      <section class="charts-section" aria-labelledby="charts-title">
        <h2 id="charts-title" class="section-title">
          <svg class="section-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          Evolução
        </h2>

        <div class="chart-container">
          <h3 class="chart-title">Precisão ao Longo do Tempo</h3>
          <div class="chart-wrapper">
            <canvas id="accuracy-chart" aria-label="Gráfico de linha da precisão por sessão"></canvas>
          </div>
        </div>

        <div class="chart-container">
          <h3 class="chart-title">XP por Nível</h3>
          <div class="chart-wrapper">
            <canvas id="xp-chart" aria-label="Gráfico de barras do XP acumulado por nível CEFR"></canvas>
          </div>
        </div>

        <div class="chart-container">
          <h3 class="chart-title">Distribuição de Erros</h3>
          <div class="chart-wrapper">
            <canvas id="errors-chart" aria-label="Gráfico de rosca da distribuição de erros por categoria"></canvas>
          </div>
        </div>
      </section>

      <!-- Streak -->
      <section class="streak-section" aria-labelledby="streak-title">
        <h2 id="streak-title" class="section-title">
          <svg class="section-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Sequência de Estudos
        </h2>
        <div class="streak-card" id="streak-card">
          ${renderStreakCard(telemetry.heatmap, telemetry.streak)}
        </div>
      </section>

      <!-- Empty State -->
      <div class="empty-analytics" id="empty-analytics" style="display: ${telemetry.heatmap.some(d => d.active) ? 'none' : 'block'};">
        <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        <h2 class="empty-state-title">Nenhum Dado Ainda</h2>
        <p class="empty-state-message">Complete sua primeira lição para ver diagnósticos personalizados.</p>
        <button class="btn btn-primary btn-block" onclick="window.LexisEngine.router.navigate('study')" style="max-width: 280px;">Começar a Estudar</button>
      </div>
    </div>
  `;

  // Initialize charts after render
  setTimeout(() => { initCharts(telemetry); afterDashboard(); }, 100);
}

function formatEngineStatus(status) {
  const map = {
    normal: 'Normal',
    upscale: '🚀 Aceleração Ativa',
    downscale: '🛠️ Reforço Ativo'
  };
  return map[status] || status;
}

const SPEECH_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><line x1="12" y1="18" x2="12" y2="22"/></svg>';

/** Fonética & Dicção / Conversação & Escuta (aba Falar) as strength cards. */
function speechStrengthCards(list = []) {
  return list.map(s => `
    <article class="strength-card speech-insight">
      <div class="strength-icon">${SPEECH_ICON}</div>
      <div class="strength-content">
        <h3 class="strength-title">${s.label}</h3>
        <p class="strength-desc">${s.accuracy}% das frases saíram claras em ${s.total} treinos de fala.</p>
        <span class="strength-stat">${s.accuracy}% de clareza</span>
      </div>
    </article>`).join('');
}

/** Speech bottlenecks: difficult words with "Treinar Pronúncia Deste Item". */
function speechWeaknessCards(list = []) {
  return list.map(w => `
    <article class="weakness-card speech-insight">
      <div class="weakness-icon">${SPEECH_ICON}</div>
      <div class="weakness-content">
        <h3 class="weakness-title">${w.label}</h3>
        <p class="weakness-desc">${w.misses} de ${w.total} treinos de fala não saíram claros (${w.accuracy}% de clareza).</p>
        ${w.words.length ? `<ul class="speech-trouble">${w.words.map(x => `
          <li><span lang="en"><strong>${escapeHtml(x.word)}</strong> <small>${x.miss}× não captada</small></span>
            <a class="btn btn-ghost btn-sm" href="#speak?mode=drill&word=${encodeURIComponent(x.word)}&cat=${w.cat}&from=analytics">Treinar Pronúncia Deste Item</a></li>`).join('')}</ul>` : ''}
        ${w.points.length ? `<ul class="speech-trouble">${w.points.map(p => `
          <li><span>Padrão: <strong>${escapeHtml(p.title)}</strong> <small>${p.accuracy}%</small></span>
            <a class="btn btn-ghost btn-sm" href="#speak?mode=phonetics&id=${encodeURIComponent(p.id)}">Treinar este som</a></li>`).join('')}</ul>` : ''}
        ${!w.words.length && !w.points.length ? `<a class="btn btn-ghost btn-sm" href="#speak?mode=${w.cat === 'oral' ? 'roleplay' : 'repeat'}">Treinar</a>` : ''}
      </div>
    </article>`).join('');
}

function renderStrengths(strengths, speech = []) {
  if (speech.length) return (strengths?.length ? renderStrengths(strengths) : '') + speechStrengthCards(speech);
  if (!strengths || strengths.length === 0) {
    return `
      <div class="empty-state" style="padding: var(--space-6);">
        <p class="empty-state-message">Complete mais exercícios para identificar seus pontos fortes.</p>
      </div>
    `;
  }

  const icons = {
    vocab: 'book-open', syntax: 'code', 'false-friend': 'alert-triangle',
    tense: 'clock', comprehension: 'headphones', general: 'target'
  };

  return strengths.map(s => `
    <article class="strength-card">
      <div class="strength-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      </div>
      <div class="strength-content">
        <h3 class="strength-title">${formatCategory(s.category)}</h3>
        <p class="strength-desc">Você tem ${s.accuracy}% de precisão em ${s.total} exercícios.</p>
        <span class="strength-stat">${s.accuracy}% de acerto</span>
      </div>
    </article>
  `).join('');
}

function renderWeaknesses(weaknesses, speech = []) {
  if (speech.length) {
    const base = weaknesses?.length ? renderWeaknesses(weaknesses) : '';
    return base + speechWeaknessCards(speech);
  }
  if (!weaknesses || weaknesses.length === 0) {
    return `
      <div class="empty-state" style="padding: var(--space-6);">
        <svg class="empty-state-icon" style="color: var(--color-success);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>
        <p class="empty-state-message" style="color: var(--color-success);">Nenhum gargalo detectado! Continue assim.</p>
      </div>
    `;
  }

  return weaknesses.map(w => `
    <article class="weakness-card">
      <div class="weakness-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      </div>
      <div class="weakness-content">
        <h3 class="weakness-title">${formatCategory(w.category)}</h3>
        <p class="weakness-desc">${w.count} erro(s) detectado(s) nesta categoria.${categoryInfo(w.category) ? ` ${categoryInfo(w.category).action}` : ''}</p>
        <span class="weakness-stat">${w.count} erros</span>
      </div>
      <button class="btn btn-ghost weakness-action" data-category="${w.category}" style="padding: var(--space-2) var(--space-3); font-size: var(--text-sm);">Treinar</button>
    </article>
  `).join('');
}

function renderStreakCard(heatmap, currentStreak) {
  const longestStreak = calculateLongestStreak(heatmap);

  return `
    <div class="streak-header">
      <h3 class="streak-title">Seu Streak</h3>
    </div>
    <div class="streak-main">
      <span class="streak-current">${currentStreak}</span>
      <span class="streak-label">dias</span>
    </div>
    <p class="streak-longest">Recorde: ${longestStreak} dias</p>
    <div class="streak-heatmap" role="img" aria-label="Heatmap dos últimos 30 dias de estudo">
      ${heatmap.map(day => `
        <div class="streak-day ${day.active ? 'active' : ''} ${day.today ? 'today' : ''}" title="${day.date}" aria-label="${day.date}: ${day.active ? 'Estudou' : 'Sem atividade'}"></div>
      `).join('')}
    </div>
  `;
}

function calculateLongestStreak(heatmap) {
  let maxStreak = 0;
  let current = 0;

  for (const day of heatmap) {
    if (day.active) {
      current++;
      maxStreak = Math.max(maxStreak, current);
    } else {
      current = 0;
    }
  }

  return maxStreak;
}

function formatCategory(cat) {
  return categoryLabel(cat);
}

/** The 5 categories with the student's numbers (last 100 exercises). */
function renderMatrix() {
  const history = state.get('exerciseHistory') || [];
  return Object.entries(CATEGORIES).map(([code, info]) => {
    const entries = history.filter(h => canonicalCategory(h.category) === code);
    const errors = entries.filter(h => !h.correct).length;
    const accuracy = entries.length ? Math.round(((entries.length - errors) / entries.length) * 100) : null;
    return `
      <article class="card matrix-card" data-category="${code}" style="margin-bottom: var(--space-3);">
        <div class="card-body">
          <div style="display: flex; justify-content: space-between; gap: var(--space-3); align-items: baseline;">
            <h3 style="font-family: var(--font-heading); font-size: var(--text-base); font-weight: var(--font-weight-bold); margin: 0;">${info.label}</h3>
            <span style="font-size: var(--text-sm); color: var(--color-muted-foreground); white-space: nowrap;">${accuracy === null ? 'sem dados' : `${accuracy}% · ${errors} erro(s)`}</span>
          </div>
          <p style="font-size: var(--text-sm); color: var(--color-muted-foreground); margin: var(--space-2) 0;">${info.trigger}</p>
          <div style="display: flex; justify-content: space-between; gap: var(--space-3); align-items: center;">
            <p style="font-size: var(--text-sm); margin: 0;"><strong>Ação:</strong> ${info.action}</p>
            <button class="btn btn-ghost weakness-action" data-category="${code}" style="padding: var(--space-2) var(--space-3); font-size: var(--text-sm);">Treinar</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

function initCharts(telemetry) {
  // Load Chart.js dynamically
  if (typeof Chart === 'undefined') {
    loadChartJS().then(() => drawCharts(telemetry));
  } else {
    drawCharts(telemetry);
  }
}

function loadChartJS() {
  return new Promise((resolve, reject) => {
    if (document.getElementById('chartjs-script')) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.id = 'chartjs-script';
    script.src = 'assets/vendor/chart.umd.min.js';
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function drawCharts(telemetry) {
  const history = state.get('history') || [];
  const exerciseHistory = state.get('exerciseHistory') || [];

  // Accuracy Chart
  drawAccuracyChart(history);

  // XP Chart
  drawXPChart(history);

  // Errors Distribution Chart
  drawErrorsChart(exerciseHistory);
}

function drawAccuracyChart(history) {
  const ctx = document.getElementById('accuracy-chart');
  if (!ctx) return;

  destroyChart('accuracy-chart');

  const labels = history.slice(-10).map(h => h.level);
  const data = history.slice(-10).map(h => h.score);

  if (labels.length === 0) {
    ctx.parentElement.innerHTML += '<p class="empty-state-message" style="text-align: center; padding: var(--space-8);">Faça uma prova para ver o gráfico.</p>';
    return;
  }

  chartInstances['accuracy-chart'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Score (%)',
        data,
        borderColor: '#4F46E5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.3,
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: getChartOptions('Precisão por Prova')
  });
}

function drawXPChart(history) {
  const ctx = document.getElementById('xp-chart');
  if (!ctx) return;

  destroyChart('xp-chart');

  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const xpByLevel = {};

  history.forEach(h => {
    if (!xpByLevel[h.level] || h.xp > xpByLevel[h.level]) {
      xpByLevel[h.level] = h.xp;
    }
  });

  const labels = levels.filter(l => xpByLevel[l]);
  const data = labels.map(l => xpByLevel[l]);

  if (labels.length === 0) {
    ctx.parentElement.innerHTML += '<p class="empty-state-message" style="text-align: center; padding: var(--space-8);">Complete provas para ver XP por nível.</p>';
    return;
  }

  chartInstances['xp-chart'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'XP',
        data,
        backgroundColor: 'rgba(79, 70, 229, 0.8)',
        borderColor: '#4F46E5',
        borderWidth: 1,
        borderRadius: 8
      }]
    },
    options: getChartOptions('XP Máximo por Nível')
  });
}

function drawErrorsChart(exerciseHistory) {
  const ctx = document.getElementById('errors-chart');
  if (!ctx) return;

  destroyChart('errors-chart');

  const errors = exerciseHistory.filter(r => !r.correct);
  const categoryCounts = {};

  errors.forEach(e => {
    const cat = canonicalCategory(e.category);
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  });

  const labels = Object.keys(categoryCounts).map(formatCategory);
  const data = Object.values(categoryCounts);

  if (labels.length === 0) {
    ctx.parentElement.innerHTML += '<p class="empty-state-message" style="text-align: center; padding: var(--space-8); color: var(--color-success);">Nenhum erro registrado! 🎉</p>';
    return;
  }

  const colors = [
    'rgba(220, 38, 38, 0.8)',   // error red
    'rgba(245, 158, 11, 0.8)',  // warning amber
    'rgba(59, 130, 246, 0.8)',  // info blue
    'rgba(139, 92, 246, 0.8)',  // purple
    'rgba(16, 185, 129, 0.8)'   // success green
  ];

  chartInstances['errors-chart'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: colors.slice(0, labels.length),
        borderWidth: 2,
        borderColor: getComputedStyle(document.documentElement).getPropertyValue('--color-card').trim()
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { padding: 16, font: { family: 'Comic Neue', size: 12 } } },
        tooltip: { callbacks: { label: ctx => `${ctx.label}: ${ctx.raw} erro(s)` } }
      }
    }
  });
}

function getChartOptions(title) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleFont: { family: 'Baloo 2', size: 14 },
        bodyFont: { family: 'Comic Neue', size: 13 },
        padding: 12,
        cornerRadius: 8
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { family: 'Comic Neue', size: 11 } } },
      y: {
        min: 0, max: 100,
        grid: { color: 'rgba(79, 70, 229, 0.1)' },
        ticks: { font: { family: 'Comic Neue', size: 11 }, callback: v => v + '%' }
      }
    }
  };
}

function destroyChart(id) {
  if (chartInstances[id]) {
    chartInstances[id].destroy();
    delete chartInstances[id];
  }
}

// Handle weakness training buttons
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.weakness-action');
  if (btn) {
    const category = btn.dataset.category;
    const container = btn.closest('.analytics-page')?.parentElement;
    if (!container) return;
    import('./practice.js').then(({ renderPractice }) =>
      renderPractice(container, category, () => renderAnalytics(container, {})));
  }
});

export default { renderAnalytics };