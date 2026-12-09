/**
 * CEW English - Tela de entrada (login) na primeira abertura.
 * Aparece antes das perguntas do onboarding e do nivelamento adaptativo:
 * o aluno entra, cria a conta ou continua sem conta (pode entrar depois no Perfil).
 */

import { state } from '../core/state.js';
import { router } from '../core/router.js';
import { CloudSync } from '../core/cloud-sync.js';
import { mountLoginForm } from './account.js';

function escapeHtml(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function goOn() {
  state.set('welcomeSeen', true);
  // Students who already use the app (no account yet) go back to studying.
  router.navigate(state.get('onboardingComplete') ? 'study' : 'onboarding');
}

export function renderWelcome(container) {
  const user = CloudSync.info().user;
  container.innerHTML = `
    <div class="welcome-page">
      <img class="welcome-logo" src="assets/icons/icon-192.png" alt="" width="88" height="88">
      <h1 class="welcome-title">Bem-vindo ao CEW English</h1>
      <p class="welcome-subtitle">Entre na sua conta para guardar seu progresso na nuvem e continuar em qualquer celular ou no site.</p>

      <section class="card welcome-card" aria-label="Entrar na conta">
        <div class="card-body" id="welcome-account">
          ${user ? `
            <p class="account-who">Conectado como <strong>${escapeHtml(user.email)}</strong></p>
            <button type="button" class="btn btn-primary btn-block" id="welcome-go">Continuar</button>
          ` : ''}
        </div>
      </section>

      ${user ? '' : `
        <div class="welcome-divider" aria-hidden="true"><span>ou</span></div>
        <button type="button" class="btn btn-ghost btn-block" id="welcome-skip">Continuar sem conta</button>
        <p class="welcome-hint">Você pode entrar depois em Perfil › Conta e nuvem.</p>
      `}
    </div>
  `;

  if (user) {
    container.querySelector('#welcome-go').addEventListener('click', goOn);
  } else {
    // Conta nova ou sem progresso salvo: segue para as perguntas.
    // Conta com progresso: cloud-sync recarrega o app com ele.
    mountLoginForm(container.querySelector('#welcome-account'), 'welcome', goOn);
    container.querySelector('#welcome-skip').addEventListener('click', goOn);
  }
}

/**
 * Router guard: the login screen comes first, once, for anyone without an
 * account on this device (app and site alike): new students before the
 * questions, and students who already study without an account the next time
 * they open the app. "Continuar sem conta" or signing in never shows it again.
 */
export async function welcomeGuard(to) {
  const done = state.get('onboardingComplete');
  const askLogin = !state.get('welcomeSeen') && !CloudSync.hasAccount();
  if (to.route === 'welcome') return askLogin || !done ? true : { redirect: 'study' };
  if (askLogin) return { redirect: 'welcome' };
  // Someone who already did the questions (or got them back from the cloud)
  // never sees the goal question again.
  if (to.route === 'onboarding' && done) return { redirect: 'study' };
  return true;
}
