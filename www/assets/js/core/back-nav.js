/**
 * CEW English - Botão voltar.
 * Um só comportamento para a seta do topo (todas as telas menos o início)
 * e para o botão voltar do Android (plugin @capacitor/app).
 *
 * Volta para a tela de onde o aluno veio (abas, listas). Lições, provas e
 * nivelamento nunca são destino de "voltar": dali se volta para a tela pai.
 */

import { router } from './router.js';
import { state } from './state.js';
import { createModal, showToast } from '../ui/components.js';

const HOME = 'study';
/** Screens that are never a back target (one-off flows). */
const TRANSIENT = new Set(['lesson', 'exam', 'placement', 'onboarding', 'welcome']);
/** Where back goes when there is no earlier screen to return to. */
const PARENT = {
  exams: HOME,
  analytics: HOME,
  config: HOME,
  'practice-hub': HOME,
  speak: HOME,
  reviews: 'practice-hub',
  story: 'practice-hub',
  achievements: 'analytics',
  practice: 'analytics',
  lesson: HOME,
  exam: 'exams',
  placement: HOME
};
/** No back arrow here: these are the first screen of the app. */
const ROOTS = new Set([HOME, 'welcome']);

const MAX_STACK = 20;
let stack = []; // { route, hash } of screens visited, oldest first
let leaving = false;

function record({ route }) {
  if (!route) return;
  const hash = location.hash || `#${route}`;
  // Coming back to a screen already in the stack drops what came after it.
  const at = stack.findIndex(e => e.hash === hash);
  if (at >= 0) stack = stack.slice(0, at + 1);
  else stack.push({ route, hash });
  if (stack.length > MAX_STACK) stack = stack.slice(-MAX_STACK);
}

/** The screen back goes to from `route`, or null on the first screen. */
export function backTarget(route, history = stack) {
  if (ROOTS.has(route)) return null;
  for (let i = history.length - 1; i >= 0; i--) {
    const e = history[i];
    if (e.route === route || TRANSIENT.has(e.route)) continue;
    return e.hash;
  }
  if (route === 'onboarding') return '#welcome';
  return `#${PARENT[route] || HOME}`;
}

function confirmLeave(title, message, leaveLabel) {
  return new Promise(resolve => {
    const modal = createModal({
      title,
      size: 'sm',
      content: `<p>${message}</p>`,
      footer: `
        <button type="button" class="btn btn-secondary" data-stay>Continuar aqui</button>
        <button type="button" class="btn btn-primary" data-leave>${leaveLabel}</button>`
    });
    let answered = false;
    const done = (v) => { if (answered) return; answered = true; modal.close(); resolve(v); };
    modal.element.querySelector('[data-stay]').addEventListener('click', () => done(false));
    modal.element.querySelector('[data-leave]').addEventListener('click', () => done(true));
    // Closing with X, Esc or a tap outside means "stay".
    const watch = new MutationObserver(() => {
      if (!modal.element.isConnected) { watch.disconnect(); done(false); }
    });
    watch.observe(document.body, { childList: true });
  });
}

function go(hash) {
  // Replace: going back must not grow the browser history.
  history.replaceState(null, '', hash);
  router._handleHashChange();
}

/**
 * Goes one screen back. Returns false on the first screen (nothing to do:
 * the Android app then goes to the background).
 */
export async function goBack() {
  if (leaving) return true;
  // An open dialog closes first.
  const overlay = [...document.querySelectorAll('.modal-overlay')].pop();
  if (overlay) {
    // "Cancelar" / "Continuar aqui" / X: the dialog answers "no" and closes itself.
    const close = overlay.querySelector('#cancel-btn, [data-stay], .modal-close');
    if (close) close.click(); else overlay.remove();
    return true;
  }

  const { route } = router.getCurrentRoute();
  if (!route || ROOTS.has(route)) return false;

  if (route === 'onboarding') {
    // Steps 2-4 have their own "Voltar": go to the previous question.
    const prev = document.getElementById('prev-step');
    if (prev) { prev.click(); return true; }
  }

  if (route === 'exam' && !document.querySelector('.exam-results')) {
    leaving = true;
    const ok = await confirmLeave('Sair da prova?', 'As respostas desta tentativa não serão salvas. Você pode fazer a prova de novo depois.', 'Sair da prova');
    leaving = false;
    if (!ok) return true;
  }
  if (route === 'placement' && !/Resultado/.test(document.querySelector('.placement-title')?.textContent || '')) {
    leaving = true;
    const ok = await confirmLeave('Sair do nivelamento?', 'O teste recomeça do início quando você voltar.', 'Sair do teste');
    leaving = false;
    if (!ok) return true;
  }

  let target = backTarget(route);
  // Placement before the first lesson: back goes to the questions, not to study.
  if (route === 'placement' && !state.get('onboardingComplete')) target = '#onboarding';

  if (route === 'lesson') {
    const { currentLessonPosition } = await import('../features/lesson-engine.js');
    const pos = currentLessonPosition();
    if (pos && pos.index > 0) {
      showToast(`Progresso salvo. Você volta no exercício ${pos.index + 1} de ${pos.total}.`, 'success');
    }
  }

  go(target);
  return true;
}

function updateButton(button, route) {
  button.hidden = !route || ROOTS.has(route);
}

/** Header arrow + Android back button. Call once at app start. */
export function initBackNav() {
  const button = document.getElementById('app-back');
  router.subscribe((to) => {
    record(to);
    if (button) updateButton(button, to.route);
  });
  const { route } = router.getCurrentRoute();
  if (route) record({ route });
  if (button) {
    updateButton(button, route);
    button.addEventListener('click', () => { goBack(); });
  }

  // Android: the system back button (gesture or key) does the same.
  const cap = window.Capacitor;
  if (cap?.isNativePlatform?.()) {
    const App = cap.Plugins?.App || (typeof cap.registerPlugin === 'function' ? cap.registerPlugin('App') : null);
    App?.addListener?.('backButton', async () => {
      const handled = await goBack();
      if (!handled) App.minimizeApp?.();
    });
  }
}

export default { initBackNav, goBack, backTarget };
