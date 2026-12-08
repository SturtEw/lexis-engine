/**
 * CEW English - Dashboard (top of the Progresso tab).
 * XP level, the six main numbers, daily and weekly goals, CEFR mastery map,
 * weekly evolution chart, personal records and achievements.
 * All numbers come from services/learning.js (learningSnapshot).
 */

import { Curriculum } from '../features/curriculum.js';
import { learningSnapshot, checkAchievements } from '../services/learning.js';
import { accuracyPct, formatDuration, weeklySeries, daySeconds } from '../services/stats.js';
import { goalLabel } from '../services/profile.js';
import { achievementCard } from '../components/achievement-card.js';
import { weakTopicsHTML, reviewsCardHTML } from '../components/review-cards.js';

const nf = new Intl.NumberFormat('pt-BR');
const WEEKDAYS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
const WEEKDAY_NAMES = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];

let chart = null;

function statTile(value, label, accent = '') {
  return `
    <div class="dash-tile ${accent}">
      <span class="dash-tile-value">${value}</span>
      <span class="dash-tile-label">${label}</span>
    </div>`;
}

function creditLabel(c) {
  if (c.credit === 'exam') return 'prova aprovada';
  if (c.credit === 'placement') return 'pelo nivelamento';
  if (c.credit === 'migrated') return 'concluído';
  return c.total ? `${c.done} de ${c.total} lições` : 'sem lições';
}

/** Dashboard HTML. Call afterDashboard() once it is in the page. */
export async function dashboardHTML() {
  await Curriculum.load().catch(() => {});
  checkAchievements({ silent: true });
  const snap = learningSnapshot();
  const { stats, xp, week, records, cefr, profile } = snap;
  const todayMin = Math.round(daySeconds(stats) / 60);
  const todayPct = Math.min(100, Math.round((todayMin / profile.dailyMinutes) * 100));
  const hours = stats.studySeconds / 3600;
  const unlocked = snap.achievements.filter(a => a.unlocked);
  const recent = [...unlocked].sort((a, b) => String(b.unlockedAt).localeCompare(String(a.unlockedAt))).slice(0, 3);
  // Latest one earned, then the ones closest to unlocking.
  const nextUp = snap.achievements.filter(a => !a.unlocked).sort((a, b) => b.pct - a.pct);
  const showAch = [...recent.slice(0, nextUp.length >= 2 ? 1 : 3), ...nextUp].slice(0, 3);

  return `
    <section class="dash" aria-labelledby="dash-title">
      <header class="analytics-header">
        <h1 class="analytics-title" id="dash-title">Seu Progresso</h1>
        <p class="analytics-subtitle">${goalLabel(profile.goal)} · meta de ${profile.dailyMinutes} min por dia</p>
      </header>

      <div class="card dash-level">
        <div class="dash-level-badge" aria-hidden="true">${xp.level}</div>
        <div class="dash-level-info">
          <div class="dash-level-row">
            <strong>Nível ${xp.level} · ${xp.title}</strong>
            <span>${nf.format(xp.xp)} XP</span>
          </div>
          <div class="progress" role="progressbar" aria-valuenow="${xp.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso para o nível ${xp.level + 1}">
            <div class="progress-bar" style="width: ${xp.pct}%"></div>
          </div>
          <small>Faltam ${nf.format(xp.next - xp.xp)} XP para o nível ${xp.level + 1}</small>
        </div>
      </div>

      <div class="dash-grid">
        ${statTile(nf.format(snap.words), 'Palavras e expressões', 'primary')}
        ${statTile(nf.format(stats.answers), 'Exercícios feitos')}
        ${statTile(hours >= 1 ? `${hours.toFixed(1).replace('.', ',')} h` : formatDuration(stats.studySeconds), 'Tempo de estudo')}
        ${statTile(stats.answers ? `${accuracyPct(stats)}%` : '–', 'Taxa de acerto', 'accent')}
        ${statTile(`${snap.streak} 🔥`, 'Streak atual')}
        ${statTile(`${records.bestStreak}`, 'Melhor streak')}
      </div>

      <div class="card dash-goals">
        <div class="card-body">
          <h2 class="section-title">Metas</h2>
          <div class="dash-goal">
            <div class="dash-goal-row"><span>Hoje</span><span>${todayMin} de ${profile.dailyMinutes} min</span></div>
            <div class="progress" role="progressbar" aria-valuenow="${todayPct}" aria-valuemin="0" aria-valuemax="100" aria-label="Meta de hoje">
              <div class="progress-bar ${todayPct >= 100 ? 'done' : ''}" style="width: ${todayPct}%"></div>
            </div>
          </div>
          <div class="dash-goal">
            <div class="dash-goal-row"><span>Semana</span><span>${week.met} de ${week.target} dias · ${week.minutes} min</span></div>
            <ol class="dash-week" aria-label="Dias da semana com a meta cumprida">
              ${week.days.map((d, i) => `<li class="${d.met ? 'met' : ''} ${d.today ? 'today' : ''} ${d.future ? 'future' : ''}" aria-label="${WEEKDAY_NAMES[i]}: ${d.met ? 'meta cumprida' : `${d.minutes} min`}">${WEEKDAYS[i]}</li>`).join('')}
            </ol>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-body">
          <h2 class="section-title">Mapa CEFR</h2>
          <p class="dash-hint">Domínio de cada faixa: lições concluídas; a prova aprovada (ou o nivelamento) fecha 100%.</p>
          <ul class="cefr-map">
            ${cefr.map(c => `
              <li class="cefr-row">
                <span class="cefr-level">${c.level}</span>
                <div class="progress" role="progressbar" aria-valuenow="${c.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Domínio do nível ${c.level}">
                  <div class="progress-bar ${c.pct >= 100 ? 'done' : ''}" style="width: ${c.pct}%"></div>
                </div>
                <span class="cefr-pct">${c.pct}%</span>
                <span class="cefr-note">${creditLabel(c)}</span>
              </li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="chart-container">
        <h2 class="chart-title">Evolução semanal (exercícios)</h2>
        <div class="chart-wrapper"><canvas id="weekly-chart" aria-label="Gráfico de barras dos exercícios feitos em cada uma das últimas 8 semanas"></canvas></div>
      </div>

      <div class="card">
        <div class="card-body">
          <h2 class="section-title">Recordes pessoais</h2>
          <ul class="dash-records">
            <li><span>Esta semana</span><strong>${nf.format(records.thisWeek)} XP</strong></li>
            <li><span>Melhor semana</span><strong>${nf.format(records.bestWeek.xp)} XP</strong></li>
            <li><span>Melhor dia</span><strong>${nf.format(records.bestDay.xp)} XP</strong></li>
            <li><span>Mais acertos seguidos</span><strong>${records.bestRun}</strong></li>
            <li><span>Maior sequência de dias</span><strong>${records.bestStreak}</strong></li>
          </ul>
          ${records.bestWeek.xp > 0 && records.thisWeek >= records.bestWeek.xp ? '<p class="dash-hint">🏆 Esta é sua melhor semana até agora!</p>' : ''}
        </div>
      </div>

      ${reviewsCardHTML(snap.reviews)}

      ${weakTopicsHTML(snap.weak, snap.reviews.recurring)}

      <section aria-labelledby="dash-ach-title">
        <div class="dash-section-head">
          <h2 class="section-title" id="dash-ach-title">Conquistas <span class="section-count">${unlocked.length}/${snap.achievements.length}</span></h2>
          <a href="#achievements" class="btn btn-ghost btn-sm" id="see-achievements">Ver todas</a>
        </div>
        <div class="ach-grid">${showAch.map(a => achievementCard(a, { compact: true })).join('')}</div>
      </section>

      <h2 class="dash-divider">Diagnóstico</h2>
    </section>`;
}

function loadChart() {
  if (window.Chart) return Promise.resolve();
  return new Promise((resolve, reject) => {
    let script = document.getElementById('chartjs-script');
    if (!script) {
      script = document.createElement('script');
      script.id = 'chartjs-script';
      script.src = 'assets/vendor/chart.umd.min.js';
      document.head.appendChild(script);
    }
    script.addEventListener('load', resolve, { once: true });
    script.addEventListener('error', reject, { once: true });
    setTimeout(() => (window.Chart ? resolve() : null), 0);
  });
}

/** Draw the weekly chart (call after dashboardHTML() is in the page). */
export async function afterDashboard() {
  const canvas = document.getElementById('weekly-chart');
  if (!canvas) return;
  try { await loadChart(); } catch { return; }
  if (!document.body.contains(canvas)) return;
  const snap = learningSnapshot();
  const series = weeklySeries(snap.stats);
  const css = getComputedStyle(document.documentElement);
  const color = (v) => css.getPropertyValue(v).trim();
  chart?.destroy?.();
  chart = new window.Chart(canvas, {
    type: 'bar',
    data: {
      labels: series.map(w => w.label),
      datasets: [{
        label: 'Exercícios',
        data: series.map(w => w.answers),
        backgroundColor: series.map((w, i) => (i === series.length - 1 ? color('--color-accent') : color('--color-primary'))),
        borderRadius: 6,
        maxBarThickness: 36
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? false : { duration: 500 },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => `Semana de ${items[0].label}`,
            label: (item) => `${nf.format(item.raw)} exercícios`,
            afterLabel: (item) => {
              const w = series[item.dataIndex];
              return `${w.accuracy !== null ? `${w.accuracy}% de acerto · ` : ''}${nf.format(w.xp)} XP · ${w.minutes} min`;
            }
          }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: color('--color-muted-foreground') } },
        y: { beginAtZero: true, grid: { color: color('--color-border') }, ticks: { color: color('--color-muted-foreground'), precision: 0 } }
      }
    }
  });
}
