/**
 * CEW English - Story Mode.
 * #story            chapters of the story, by level (done / open / locked)
 * #story?id=<id>    one chapter: scene (dialogue with audio and optional
 *                   translation), vocabulary + grammar point, challenge
 * Finishing a chapter: +CHAPTER_XP (first time), its vocabulary goes to the
 * reviews and the next chapter opens (services/story.js).
 */

import { state } from '../core/state.js';
import { emitLearned } from '../core/events.js';
import { loadStories } from '../core/content.js';
import { ExerciseEngine } from '../features/exercise-engine.js';
import { TTS } from '../features/tts.js';
import { escapeHtml } from '../features/question-kit.js';
import { chapterStates, nextChapter, storyProgress, defaultStory, CHAPTER_XP } from '../services/story.js';

const SPEAKER_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';

const progress = () => ({ ...defaultStory(), ...(state.get('story') || {}) });
const level = () => state.get('level') || 'A1';

export async function renderStory(container, params = {}) {
  const data = await loadStories();
  const story = data.stories[0];
  if (!story) {
    container.innerHTML = '<div class="analytics-page"><p class="empty-state-message">O Story Mode ainda não está disponível. Tente de novo com internet.</p></div>';
    return;
  }
  if (params.id) {
    const chapter = chapterStates(story, progress(), level()).find(c => c.id === params.id);
    if (chapter && chapter.status !== 'locked') return renderChapter(container, story, chapter);
  }
  renderList(container, story);
}

function renderList(container, story) {
  const chapters = chapterStates(story, progress(), level());
  const prog = storyProgress(story, progress());
  const next = nextChapter(story, progress(), level());
  const byLevel = {};
  chapters.forEach((c, i) => { (byLevel[c.level] = byLevel[c.level] || []).push({ ...c, n: i + 1 }); });

  container.innerHTML = `
    <div class="analytics-page story-page">
      <header class="analytics-header">
        <a class="btn btn-ghost btn-sm" href="#practice-hub" id="story-hub">← Praticar</a>
        <h1 class="analytics-title">${escapeHtml(story.title)}</h1>
        <p class="analytics-subtitle">${escapeHtml(story.summary)}</p>
        <div class="progress" role="progressbar" aria-valuenow="${prog.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Capítulos concluídos">
          <div class="progress-bar" style="width: ${prog.pct}%"></div>
        </div>
        <small class="dash-hint">${prog.done} de ${prog.total} capítulos</small>
      </header>
      ${next ? `<a class="btn btn-primary btn-block btn-lg" href="#story?id=${next.id}" id="story-continue">${prog.done ? 'Continuar' : 'Começar'}: ${escapeHtml(next.title)}</a>` : ''}
      ${Object.entries(byLevel).map(([lv, list]) => `
        <section class="story-level" aria-labelledby="story-${lv}">
          <h2 class="section-title" id="story-${lv}">${lv}</h2>
          <ol class="story-chapters">
            ${list.map(c => `
              <li>
                ${c.status === 'locked'
                  ? `<div class="card story-chapter locked" aria-disabled="true">`
                  : `<a class="card story-chapter ${c.status}" href="#story?id=${c.id}" data-chapter="${c.id}">`}
                  <span class="story-chapter-n" aria-hidden="true">${c.status === 'done' ? '✓' : c.status === 'locked' ? '🔒' : c.n}</span>
                  <span class="story-chapter-text">
                    <strong>${c.n}. ${escapeHtml(c.title)}</strong>
                    <small>${escapeHtml(c.status === 'locked' ? c.reason : c.summary)}</small>
                  </span>
                ${c.status === 'locked' ? '</div>' : '</a>'}
              </li>`).join('')}
          </ol>
        </section>`).join('')}
    </div>`;
}

function speakButton(text, label) {
  return `<button class="icon-btn speaker-btn story-say" data-say="${escapeHtml(text)}" aria-label="${escapeHtml(label)}">${SPEAKER_ICON}</button>`;
}

function bindSpeakers(root) {
  root.querySelectorAll('.story-say').forEach(btn => btn.addEventListener('click', async () => {
    btn.disabled = true;
    try { await TTS.speak(btn.dataset.say); } catch (e) { await TTS.reportFailure?.(e); }
    btn.disabled = false;
  }));
}

function renderChapter(container, story, chapter) {
  const all = chapterStates(story, progress(), level());
  const n = all.findIndex(c => c.id === chapter.id) + 1;
  let stopPlayback = false;

  const shell = (step, inner) => {
    TTS.stop?.();
    stopPlayback = true;
    container.innerHTML = `
      <div class="analytics-page story-page">
        <header class="analytics-header">
          <a class="btn btn-ghost btn-sm" href="#story" id="story-back">← Capítulos</a>
          <p class="story-kicker">${chapter.level} · Capítulo ${n}</p>
          <h1 class="analytics-title">${escapeHtml(chapter.title)}</h1>
          <ol class="story-steps" aria-label="Etapas do capítulo">
            ${['Cena', 'Vocabulário', 'Desafio'].map((s, i) => `<li class="${i === step ? 'current' : i < step ? 'done' : ''}" ${i === step ? 'aria-current="step"' : ''}>${s}</li>`).join('')}
          </ol>
        </header>
        <div id="story-area">${inner}</div>
      </div>`;
    stopPlayback = false;
    window.scrollTo(0, 0); // each step starts at the top
    bindSpeakers(container);
  };

  // 1. Scene
  const scene = () => {
    shell(0, `
      <p class="story-summary">${escapeHtml(chapter.summary)}</p>
      <div class="story-scene-actions">
        <button class="btn btn-outline btn-sm" id="story-play-all">▶ Ouvir a cena</button>
        <button class="btn btn-ghost btn-sm" id="story-translate" aria-pressed="false">Mostrar tradução</button>
      </div>
      <ol class="story-scene" id="story-scene">
        ${chapter.scene.map(([who, en, pt], i) => `
          <li class="story-line ${who === 'Lia' ? 'me' : ''}" data-line="${i}">
            <span class="story-who">${escapeHtml(who)}</span>
            <div class="story-bubble">
              <p lang="en">${escapeHtml(en)}</p>
              <p class="story-pt" hidden>${escapeHtml(pt)}</p>
            </div>
            ${speakButton(en, `Ouvir: ${en}`)}
          </li>`).join('')}
      </ol>
      <button class="btn btn-primary btn-block btn-lg" id="story-next">Continuar</button>`);
    const translate = container.querySelector('#story-translate');
    translate.addEventListener('click', () => {
      const on = translate.getAttribute('aria-pressed') !== 'true';
      translate.setAttribute('aria-pressed', String(on));
      translate.textContent = on ? 'Esconder tradução' : 'Mostrar tradução';
      container.querySelectorAll('.story-pt').forEach(p => { p.hidden = !on; });
    });
    const playAll = container.querySelector('#story-play-all');
    playAll.addEventListener('click', async () => {
      playAll.disabled = true;
      for (const li of container.querySelectorAll('.story-line')) {
        if (stopPlayback || !document.body.contains(li)) break;
        li.classList.add('playing');
        li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        try { await TTS.speak(chapter.scene[Number(li.dataset.line)][1]); } catch { break; }
        li.classList.remove('playing');
      }
      if (document.body.contains(playAll)) playAll.disabled = false;
    });
    container.querySelector('#story-next').addEventListener('click', vocab);
  };

  // 2. Vocabulary and grammar
  const vocab = () => {
    shell(1, `
      <section class="card story-grammar">
        <div class="card-body">
          <h2 class="section-title">Gramática: ${escapeHtml(chapter.grammar.title)}</h2>
          <p>${chapter.grammar.note}</p>
        </div>
      </section>
      <h2 class="section-title">Expressões do capítulo</h2>
      <ul class="story-vocab">
        ${chapter.vocab.map(v => `
          <li class="card story-vocab-item">
            <div>
              <strong lang="en">${escapeHtml(v.phrase)}</strong>
              <span>${escapeHtml(v.meaning)}</span>
              ${v.phonetic ? `<small class="rev-card-phonetic">${escapeHtml(v.phonetic)}</small>` : ''}
              ${v.example ? `<em lang="en">${escapeHtml(v.example)}</em>` : ''}
            </div>
            ${speakButton(v.phrase, `Ouvir: ${v.phrase}`)}
          </li>`).join('')}
      </ul>
      <p class="dash-hint">Estas expressões entram nas suas revisões quando você concluir o capítulo.</p>
      <button class="btn btn-primary btn-block btn-lg" id="story-next">Fazer o desafio</button>`);
    container.querySelector('#story-next').addEventListener('click', () => challenge(0, 0));
  };

  // 3. Challenge
  const challenge = (i, right) => {
    if (i >= chapter.challenge.length) return finish(right);
    shell(2, `<p class="practice-counter">Desafio ${i + 1} de ${chapter.challenge.length}</p><div id="story-exercise"></div>`);
    ExerciseEngine.renderExercise(chapter.challenge[i], container.querySelector('#story-exercise'),
      (ok) => challenge(i + 1, right + (ok ? 1 : 0)), { source: 'story' });
  };

  const finish = (right) => {
    const first = chapter.status !== 'done';
    const xp = first ? CHAPTER_XP : 0;
    if (xp) state.set('xp', (state.get('xp') || 0) + xp);
    emitLearned({ type: 'story-chapter', id: chapter.id, level: chapter.level, topic: chapter.topic, vocab: chapter.vocab, correct: right, total: chapter.challenge.length, xp });
    const next = nextChapter(story, progress(), level());
    shell(3, `
      <div class="lesson-complete celebrate" role="status" aria-live="polite">
        <h2 class="lesson-complete-title">Capítulo concluído!</h2>
        <p class="lesson-complete-xp">Desafio: <span>${right}/${chapter.challenge.length}</span>${xp ? ` · +${xp} XP de capítulo` : ''}</p>
        <p class="dash-hint">${chapter.vocab.length} expressões foram para as suas revisões.</p>
      </div>
      ${next ? `<a class="btn btn-primary btn-block btn-lg" href="#story?id=${next.id}" id="story-next-chapter">Próximo: ${escapeHtml(next.title)}</a>`
        : `<p class="dash-hint story-wait">${all.some(c => c.status === 'locked') ? 'Os próximos capítulos abrem quando você avançar de nível.' : 'Você chegou ao fim da história!'}</p>`}
      <a class="btn btn-ghost btn-block" href="#story" id="story-list">Ver capítulos</a>`);
  };

  scene();
}

export default { renderStory };
