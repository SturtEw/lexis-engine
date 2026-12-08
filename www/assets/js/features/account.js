/**
 * CEW English - Conta do aluno (e-mail e senha) para salvar o progresso na nuvem.
 * Usado na aba Perfil (seção "Conta e nuvem") e no onboarding ("Já tenho conta").
 */

import { CloudSync, friendlyError } from '../core/cloud-sync.js';
import { showToast, createModal } from '../ui/components.js';

function escapeHtml(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function formatTime(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  const today = new Date().toDateString() === d.toDateString();
  return today
    ? `hoje às ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
    : `em ${d.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}`;
}

function statusText(info) {
  switch (info.state) {
    case 'syncing': return 'Sincronizando…';
    case 'saving': return 'Salvando na nuvem…';
    case 'saved': return info.lastSyncAt ? `Progresso salvo na nuvem ${formatTime(info.lastSyncAt)}.` : 'Progresso salvo na nuvem.';
    case 'offline': return 'Sem internet: o progresso fica no aparelho e sobe quando a conexão voltar.';
    case 'error': return info.error || 'Não foi possível salvar na nuvem agora.';
    case 'unavailable': return 'Nuvem indisponível agora. O progresso continua salvo no aparelho.';
    default: return '';
  }
}

function formHtml(prefix) {
  return `
    <form class="account-form" id="${prefix}-form" novalidate>
      <div class="config-option">
        <label class="config-option-label" for="${prefix}-email">E-mail</label>
        <input type="email" class="form-input" id="${prefix}-email" autocomplete="email" autocapitalize="off" inputmode="email" required>
      </div>
      <div class="config-option">
        <label class="config-option-label" for="${prefix}-password">Senha</label>
        <input type="password" class="form-input" id="${prefix}-password" autocomplete="current-password" minlength="6" required>
        <p class="form-hint">Mínimo de 6 caracteres.</p>
      </div>
      <p class="account-error" id="${prefix}-error" role="alert" hidden></p>
      <div class="account-actions">
        <button type="submit" class="btn btn-primary btn-block" data-action="signin">Entrar</button>
        <button type="button" class="btn btn-secondary btn-block" data-action="signup">Criar conta</button>
        <button type="button" class="btn btn-ghost btn-block" data-action="reset">Esqueci a senha</button>
      </div>
    </form>
  `;
}

function bindForm(root, prefix, onDone) {
  const form = root.querySelector(`#${prefix}-form`);
  const email = root.querySelector(`#${prefix}-email`);
  const password = root.querySelector(`#${prefix}-password`);
  const errorEl = root.querySelector(`#${prefix}-error`);
  const buttons = [...form.querySelectorAll('button')];

  const showError = (msg) => { errorEl.textContent = msg; errorEl.hidden = !msg; };
  const busy = (on) => buttons.forEach(b => { b.disabled = on; });

  async function run(action) {
    showError('');
    if (!email.value.trim()) { showError('Digite o e-mail.'); email.focus(); return; }
    if (action !== 'reset' && password.value.length < 6) { showError('A senha precisa ter pelo menos 6 caracteres.'); password.focus(); return; }
    busy(true);
    try {
      if (action === 'reset') {
        await CloudSync.resetPassword(email.value);
        showToast('Enviamos um e-mail para você criar uma nova senha.', 'success');
      } else if (action === 'signup') {
        await CloudSync.signUp(email.value, password.value);
        showToast('Conta criada. Seu progresso agora fica salvo na nuvem.', 'success');
        onDone?.();
      } else {
        const r = await CloudSync.signIn(email.value, password.value);
        if (!r.restored) {
          showToast('Conectado. Seu progresso agora fica salvo na nuvem.', 'success');
          onDone?.();
        }
        // restored: o app recarrega com o progresso da nuvem
      }
    } catch (e) {
      console.warn('Conta:', e);
      showError(friendlyError(e));
    } finally {
      if (form.isConnected) busy(false);
    }
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); run('signin'); });
  form.querySelector('[data-action="signup"]').addEventListener('click', () => run('signup'));
  form.querySelector('[data-action="reset"]').addEventListener('click', () => run('reset'));
}

/** Perfil: seção "Conta e nuvem". Redesenha quando o estado da nuvem muda. */
export function renderAccountSection(container) {
  if (!container) return;
  let off = null;
  let lastUser;

  const draw = (info) => {
    if (!container.isConnected) { off?.(); return; }
    const uid = info.user?.uid || null;
    // Só a linha de status muda enquanto o aluno continua o mesmo (não apaga o que ele digita).
    if (uid === lastUser && container.firstElementChild) {
      const s = container.querySelector('.account-status');
      if (s) { s.textContent = statusText(info); s.className = `account-status account-status-${info.state}`; }
      return;
    }
    lastUser = uid;
    if (info.user) {
      container.innerHTML = `
        <p class="account-who">Conectado como <strong>${escapeHtml(info.user.email)}</strong></p>
        <p class="account-status account-status-${info.state}" role="status" aria-live="polite">${escapeHtml(statusText(info))}</p>
        <div class="account-actions">
          <button type="button" class="btn btn-secondary btn-block" id="account-save">Salvar agora</button>
          <button type="button" class="btn btn-ghost btn-block" id="account-signout">Sair da conta</button>
        </div>
      `;
      container.querySelector('#account-save').addEventListener('click', async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        const ok = await CloudSync.saveNow();
        btn.disabled = false;
        if (ok) showToast('Progresso salvo na nuvem.', 'success');
      });
      container.querySelector('#account-signout').addEventListener('click', async () => {
        await CloudSync.signOut();
        showToast('Você saiu da conta. O progresso continua neste aparelho.', 'info');
      });
    } else {
      container.innerHTML = `
        <p class="account-intro">Entre ou crie uma conta para guardar seu progresso na nuvem e recuperá-lo em outro celular ou no site.</p>
        <p class="account-status account-status-${info.state}" role="status" aria-live="polite">${escapeHtml(info.state === 'unavailable' ? statusText(info) : '')}</p>
        ${formHtml('account')}
      `;
      bindForm(container, 'account');
    }
  };

  off = CloudSync.onChange(draw);
  draw(CloudSync.info());
}

/** Tela de entrada (welcome.js): o mesmo formulário, direto na página. */
export function mountLoginForm(container, prefix, onDone) {
  container.innerHTML = formHtml(prefix);
  bindForm(container, prefix, onDone);
}

/** Onboarding: "Já tenho conta" abre o login num modal. */
export function openLoginModal() {
  const modal = createModal({
    title: 'Entrar na sua conta',
    content: `<p class="account-intro">Seu progresso salvo será carregado neste aparelho.</p>${formHtml('login-modal')}`,
    size: 'sm'
  });
  // Conta sem progresso na nuvem: o aluno continua o onboarding normalmente.
  bindForm(modal.element, 'login-modal', () => modal.close());
  return modal;
}
