/**
 * Lexis Engine - Config/Profile Tab
 * Manage domain, interaction mode, theme, backup, reset
 */

import { checkForUpdate } from './updater.js';
import { renderAccountSection } from './account.js';
import { state } from '../core/state.js';
import { Storage } from '../core/storage.js';
import { router } from '../core/router.js';
import { theme } from '../core/theme.js';
import { Progression } from './progression.js';
import { showToast, showConfirmModal } from '../ui/components.js';

const DOMAINS = [
  { id: 'tech', label: 'Tecnologia & Desenvolvimento', desc: 'Terminologia técnica, documentação, code reviews' },
  { id: 'business', label: 'Negócios & Corporativo', desc: 'Reuniões, e-mails, apresentações, negociações' },
  { id: 'travel', label: 'Turismo & Hospitalidade', desc: 'Check-in, direções, reservas, emergências' },
  { id: 'academic', label: 'Acadêmico & Pesquisa', desc: 'Papers, conferências, intercâmbio, citações' },
  { id: 'pop', label: 'Cultura Pop & Cotidiano', desc: 'Séries, games, redes sociais, conversas casuais' },
  { id: 'custom', label: 'Personalizada', desc: 'Defina sua própria área de foco' }
];

const MODES = [
  { id: 'speaking', label: 'Conversação & Fala', desc: 'Reuniões, viagens, fluência verbal' },
  { id: 'reading', label: 'Leitura Técnica', desc: 'Artigos, manuais, e-mails, documentação' },
  { id: 'writing', label: 'Escrita Profissional', desc: 'Relatórios, redações, mensagens formais' },
  { id: 'listening', label: 'Compreensão Auditiva', desc: 'Podcasts, filmes, calls internacionais' },
  { id: 'full', label: 'Formação Completa', desc: 'Equilíbrio entre todas as habilidades' }
];

export function renderConfig(container, params) {
  const user = state.get('user') || {};
  const currentTheme = theme.current;
  const audioRate = state.get('audioRate') || 'normal';
  const skipListening = state.get('skipListening') === true;

  container.innerHTML = `
    <div class="config-page">
      <header class="config-header">
        <h1 class="config-title">Perfil & Configurações</h1>
        <p class="config-subtitle">Personalize sua experiência de aprendizado</p>
      </header>

      <!-- Account / cloud -->
      <section class="config-section" aria-labelledby="account-title">
        <h2 id="account-title" class="config-section-title">Conta e nuvem</h2>
        <div class="card account-card" id="account-section"></div>
      </section>

      <!-- Profile Section -->
      <section class="config-section" aria-labelledby="profile-title">
        <h2 id="profile-title" class="config-section-title">Perfil de Aprendizado</h2>
        <form class="config-form" id="profile-form">
          <div class="config-row">
            <div class="config-option">
              <label class="config-option-label" for="domain-select">Área de Atuação</label>
              <select class="form-input config-select" id="domain-select" aria-label="Área de atuação">
                ${DOMAINS.map(d => `<option value="${d.id}" ${user.domainId === d.id ? 'selected' : ''}>${d.label}</option>`).join('')}
              </select>
            </div>
            <div class="config-option">
              <label class="config-option-label" for="mode-select">Modo de Interação</label>
              <select class="form-input config-select" id="mode-select" aria-label="Modo de interação">
                ${MODES.map(m => `<option value="${m.id}" ${user.interactionMode === m.id ? 'selected' : ''}>${m.label}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="config-option" id="custom-domain-field" style="display: ${user.domainId === 'custom' ? 'block' : 'none'};">
            <label class="config-option-label" for="custom-domain">Área Personalizada</label>
            <input type="text" class="form-input" id="custom-domain" placeholder="Ex: Medicina, Direito, Marketing..." value="${user.domain === user.domainId && user.domainId === 'custom' ? user.domain : ''}" aria-label="Área personalizada">
          </div>
          <button type="submit" class="btn btn-primary btn-block">Salvar Alterações</button>
        </form>

        <div class="config-warning" id="profile-warning" style="display: none;">
          <svg class="config-warning-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <span>Alterar área ou modo reiniciará seu progresso no nível atual (módulo e lição voltam ao início). XP e histórico são mantidos. Deseja continuar?</span>
        </div>
      </section>

      <!-- Theme Section -->
      <section class="config-section" aria-labelledby="theme-title">
        <h2 id="theme-title" class="config-section-title">Aparência</h2>
        <div class="config-form">
          <div class="config-option">
            <label class="config-option-label">Tema</label>
            <div class="tab-list" role="tablist" aria-label="Seleção de tema">
              <button class="tab-trigger" role="tab" data-theme="light" aria-selected="${currentTheme === 'light'}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
                Claro
              </button>
              <button class="tab-trigger" role="tab" data-theme="dark" aria-selected="${currentTheme === 'dark'}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                Escuro
              </button>
              <button class="tab-trigger" role="tab" data-theme="system" aria-selected="${currentTheme === 'system'}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>
                Sistema
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Áudio e acessibilidade -->
      <section class="config-section" aria-labelledby="audio-title">
        <h2 id="audio-title" class="config-section-title">Áudio e acessibilidade</h2>
        <div class="config-form">
          <div class="config-option">
            <label class="config-option-label">Velocidade da fala</label>
            <div class="tab-list" role="tablist" aria-label="Velocidade da fala">
              ${[['normal', 'Normal'], ['slow', 'Lenta'], ['slower', 'Muito lenta']].map(([v, label]) => `
              <button class="tab-trigger" role="tab" data-audio-rate="${v}" aria-selected="${audioRate === v}">${label}</button>`).join('')}
            </div>
            <p class="config-option-hint">O botão 🐢 ao lado de cada áudio sempre toca bem devagar.</p>
          </div>
          <div class="config-option">
            <label class="config-toggle">
              <input type="checkbox" id="skip-listening" ${skipListening ? 'checked' : ''}>
              <span>Pular questões de escuta</span>
            </label>
            <p class="config-option-hint">Para quem tem dificuldade de audição: lições, provas e treinos trocam cada questão de escuta por uma questão escrita com a mesma frase, sem perder pontos.</p>
          </div>
        </div>
      </section>

      <!-- Danger Zone -->
      <section class="config-section danger-zone" aria-labelledby="danger-title">
        <h2 id="danger-title" class="config-section-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Zona de Perigo
        </h2>
        <div class="danger-actions">
          <button class="danger-btn" id="export-backup">
            <div class="danger-btn-info">
              <span class="danger-btn-title">Exportar Backup (JSON)</span>
              <span class="danger-btn-desc">Baixa todo seu progresso, histórico e configurações</span>
            </div>
            <svg class="danger-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
          <button class="danger-btn" id="import-backup">
            <div class="danger-btn-info">
              <span class="danger-btn-title">Importar Backup</span>
              <span class="danger-btn-desc">Restaura progresso a partir de arquivo JSON</span>
            </div>
            <svg class="danger-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            <input type="file" id="import-file" accept=".json" style="display: none;" aria-hidden="true">
          </button>
          <button class="danger-btn" id="reset-progress" style="border-color: var(--color-error-border);">
            <div class="danger-btn-info">
              <span class="danger-btn-title" style="color: var(--color-error);">Resetar Todo Progresso</span>
              <span class="danger-btn-desc">Apaga tudo: nível, XP, histórico, streak. Irreversível.</span>
            </div>
            <svg class="danger-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      </section>

      <!-- App Info -->
      <section class="config-section" aria-labelledby="info-title">
        <h2 id="info-title" class="config-section-title">Sobre</h2>
        <div class="card" style="padding: var(--space-4);">
          <div style="display: flex; flex-direction: column; gap: var(--space-2); font-size: var(--text-sm); color: var(--color-muted-foreground);">
            <div><strong>CEW English</strong> <span id="app-version"></span></div>
            <div>Aprendizado Adaptativo de Inglês (A1–C2)</div>
            <div>CEFR Aligned • Spaced Repetition • Adaptive Difficulty</div>
            <div style="margin-top: var(--space-3); display: flex; flex-direction: column; gap: var(--space-2);">
              <button type="button" class="btn btn-secondary btn-block" id="check-update-btn">Procurar atualizações</button>
              <div id="check-update-result" role="status" aria-live="polite"></div>
            </div>
            <div style="margin-top: var(--space-2);">
              <a href="#" class="config-link">Política de Privacidade</a> •
              <a href="#" class="config-link">Termos de Uso</a> •
              <a href="#" class="config-link">GitHub</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  attachConfigListeners();
}

// Versão real: no APK o build grava version.json junto dos arquivos web.
async function showAppVersion() {
  const el = document.getElementById('app-version');
  if (!el) return;
  try {
    const res = await fetch('./version.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(String(res.status));
    const { versionName } = await res.json();
    if (versionName) el.textContent = 'v' + versionName;
  } catch {
    el.textContent = '(versão web)';
  }
}

// Procurar atualizações manualmente (APK Android)
async function onCheckUpdateClick() {
  const btn = document.getElementById('check-update-btn');
  const out = document.getElementById('check-update-result');
  if (!btn || !out) return;
  btn.disabled = true;
  const label = btn.textContent;
  btn.textContent = 'Procurando...';
  out.textContent = '';
  const r = await checkForUpdate({ manual: true });
  btn.disabled = false;
  btn.textContent = label;
  const msg = {
    latest: 'Você já está na versão mais recente.',
    update: r.latest ? `Versão ${r.latest.versionName} disponível.` : 'Versão nova disponível.',
    offline: 'Sem internet. Conecte-se e tente de novo.',
    error: 'Não foi possível verificar agora. Tente de novo mais tarde.',
    web: 'Na versão web o app se atualiza sozinho.'
  };
  out.textContent = msg[r.status] || '';
}

function attachConfigListeners() {
  showAppVersion();
  renderAccountSection(document.getElementById('account-section'));
  const updateBtn = document.getElementById('check-update-btn');
  if (updateBtn) updateBtn.addEventListener('click', onCheckUpdateClick);
  // Domain select
  const domainSelect = document.getElementById('domain-select');
  if (domainSelect) {
    domainSelect.addEventListener('change', () => {
      const customField = document.getElementById('custom-domain-field');
      customField.style.display = domainSelect.value === 'custom' ? 'block' : 'none';
    });
  }

  // Profile form submit
  const profileForm = document.getElementById('profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const newDomainId = document.getElementById('domain-select').value;
      const newMode = document.getElementById('mode-select').value;
      const customDomain = document.getElementById('custom-domain').value.trim();

      const user = state.get('user') || {};
      const domainChanged = user.domainId !== newDomainId;
      const modeChanged = user.interactionMode !== newMode;

      if (domainChanged || modeChanged) {
        const confirmed = await showConfirmModal(
          'Confirmar Alteração',
          'Alterar área ou modo reiniciará seu progresso no nível atual (módulo e lição voltam ao início). XP e histórico são mantidos. Deseja continuar?'
        );

        if (!confirmed) return;
      }

      const newUser = {
        ...user,
        domainId: newDomainId,
        domain: newDomainId === 'custom' ? customDomain : DOMAINS.find(d => d.id === newDomainId)?.label,
        interactionMode: newMode,
        updatedAt: new Date().toISOString()
      };

      state.set('user', newUser);

      if (domainChanged || modeChanged) {
        // Reset module/lesson but keep XP/history
        state.set('module', 0);
        state.set('lesson', 0);
        state.set('level', 'A1'); // Could keep current level, but safer to reset
        await Storage.save(state.snapshot());
        showToast('Perfil atualizado. Progresso reiniciado no nível atual.', 'success');
        router.navigate('study');
      } else {
        await Storage.save(state.snapshot());
        showToast('Perfil atualizado com sucesso!', 'success');
      }
    });
  }

  // Theme tabs
  // Scope to the buttons: <html> also carries data-theme and must not get a listener
  document.querySelectorAll('.tab-trigger[data-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      theme.set(btn.dataset.theme);
      document.querySelectorAll('.tab-trigger[data-theme]').forEach(b => {
        b.setAttribute('aria-selected', String(b.dataset.theme === theme.current));
      });
    });
  });

  // Velocidade da fala e pular escuta (salvos no estado: vão junto no backup e na nuvem)
  document.querySelectorAll('.tab-trigger[data-audio-rate]').forEach(btn => {
    btn.addEventListener('click', async () => {
      state.set('audioRate', btn.dataset.audioRate);
      document.querySelectorAll('.tab-trigger[data-audio-rate]').forEach(b => {
        b.setAttribute('aria-selected', String(b === btn));
      });
      try {
        const { TTS } = await import('./tts.js');
        await TTS.speak('This is how fast I will speak.');
      } catch (e) { /* sem voz: a escolha fica salva mesmo assim */ }
    });
  });
  document.getElementById('skip-listening')?.addEventListener('change', (e) => {
    state.set('skipListening', e.target.checked);
    showToast(e.target.checked
      ? 'Questões de escuta serão trocadas por questões escritas.'
      : 'Questões de escuta voltaram.', 'success');
  });

  // Export backup
  document.getElementById('export-backup').addEventListener('click', async () => {
    await Storage.downloadBackup();
    showToast('Backup exportado com sucesso!', 'success');
  });

  // Import backup
  const importBtn = document.getElementById('import-backup');
  const importFile = document.getElementById('import-file');
  if (importBtn && importFile) {
    importBtn.addEventListener('click', () => importFile.click());
    importFile.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const result = await Storage.uploadBackup(file);
      if (result.success) {
        state.hydrate(result.data);
        await Storage.save(state.snapshot());
        showToast('Backup importado com sucesso!', 'success');
        router.navigate('study');
      } else {
        showToast(`Erro ao importar: ${result.error}`, 'error');
      }
      importFile.value = '';
    });
  }

  // Reset progress
  document.getElementById('reset-progress').addEventListener('click', async () => {
    const confirmed = await showConfirmModal(
      'Resetar Todo Progresso?',
      'Isso apagará TUDO: nível, módulos, lições, XP, histórico de provas, streak, erros e configurações. Esta ação NÃO pode ser desfeita. Tem certeza absoluta?',
      'Resetar',
      'btn-destructive'
    );

    if (!confirmed) return;

    const doubleConfirmed = await showConfirmModal(
      'Última Confirmação',
      'Realmente deseja apagar todo seu progresso permanentemente?',
      'Sim, Apagar Tudo',
      'btn-destructive'
    );

    if (!doubleConfirmed) return;

    Storage.clear();
    state.reset();
    theme.set('system');
    showToast('Progresso resetado completamente.', 'success');
    router.navigate('onboarding');
  });
}

export default { renderConfig };