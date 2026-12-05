/**
 * CEW English - Verificador de atualização do app Android
 *
 * Só roda dentro do APK (Capacitor). Lê a última versão publicada em
 * GitHub Releases (tag v1.0.<versionCode>) e, se for mais nova que a
 * instalada, oferece baixar o APK. O Android instala por cima, mantendo
 * o progresso, porque toda versão usa a mesma chave e o mesmo appId.
 *
 * Automático: ao abrir o app e ao voltar para ele (no máximo a cada 15 min).
 * Manual: botão "Procurar atualizações" em Perfil > Sobre.
 */

import { showConfirmModal } from '../ui/components.js';

const RELEASES_API = 'https://api.github.com/repos/SturtEw/lexis-engine/releases/latest';
const APK_NAME = 'cew-english.apk';
const AUTO_CHECK_EVERY_MS = 15 * 60 * 1000;
const LAST_CHECK_KEY = 'cew_update_last_check';
const SKIPPED_KEY = 'cew_update_skipped';

let checking = null;

export function isNativeApp() {
  const cap = window.Capacitor;
  return !!(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
}

async function getInstalledVersionCode() {
  // O build do APK grava version.json junto dos arquivos web (tarefa writeVersionJson do Gradle).
  const res = await fetch('./version.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('version.json ausente');
  const info = await res.json();
  return parseInt(info.versionCode, 10);
}

// "v1.0.10" -> 10. Compara números, nunca texto ("1.0.10" > "1.0.9").
export function versionCodeFromTag(tag) {
  const m = /(\d+)\s*$/.exec(tag || '');
  return m ? parseInt(m[1], 10) : NaN;
}

async function fetchLatestRelease() {
  const res = await fetch(RELEASES_API, {
    cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (!res.ok) throw new Error('GitHub respondeu ' + res.status);
  const release = await res.json();
  const assets = release.assets || [];
  const asset = assets.find(a => a.name === APK_NAME) || assets.find(a => a.name.endsWith('.apk'));
  return {
    tag: release.tag_name,
    versionName: String(release.tag_name || '').replace(/^v/, ''),
    versionCode: versionCodeFromTag(release.tag_name),
    url: asset ? asset.browser_download_url : null
  };
}

/**
 * Verifica se há versão nova.
 * Retorna { status: 'update' | 'latest' | 'offline' | 'error' | 'web', installed, latest, error }
 * manual=true ignora o intervalo e a versão "agora não".
 */
export async function checkForUpdate({ manual = false } = {}) {
  if (!isNativeApp()) return { status: 'web' };
  if (!navigator.onLine) return { status: 'offline' };

  if (!manual) {
    const last = parseInt(localStorage.getItem(LAST_CHECK_KEY) || '0', 10);
    if (Date.now() - last < AUTO_CHECK_EVERY_MS) return { status: 'skipped' };
  }
  if (checking) return checking;

  checking = (async () => {
    try {
      const [installed, latest] = await Promise.all([getInstalledVersionCode(), fetchLatestRelease()]);
      localStorage.setItem(LAST_CHECK_KEY, String(Date.now()));

      if (!latest.url || !(latest.versionCode > installed)) {
        return { status: 'latest', installed, latest };
      }
      if (!manual && localStorage.getItem(SKIPPED_KEY) === String(latest.versionCode)) {
        return { status: 'update', installed, latest, silenced: true };
      }

      const ok = await showConfirmModal(
        'Nova versão disponível',
        `A versão ${latest.versionName} do CEW English está disponível. Toque em Atualizar, espere o download terminar e abra o arquivo para instalar. Seu progresso é mantido.`,
        'Atualizar',
        'btn-primary'
      );
      if (ok) {
        openDownload(latest.url);
      } else {
        localStorage.setItem(SKIPPED_KEY, String(latest.versionCode));
      }
      return { status: 'update', installed, latest };
    } catch (e) {
      console.warn('Verificação de atualização falhou:', e);
      return { status: navigator.onLine ? 'error' : 'offline', error: e };
    } finally {
      checking = null;
    }
  })();
  return checking;
}

function openDownload(url) {
  // Fora do domínio do app, o Capacitor abre o link no navegador do celular, que baixa o APK.
  window.location.href = url;
}

export function initAutoUpdateCheck() {
  if (!isNativeApp()) return;
  setTimeout(() => checkForUpdate(), 3000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForUpdate();
  });
}

export default { checkForUpdate, initAutoUpdateCheck, isNativeApp, versionCodeFromTag };
