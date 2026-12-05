/**
 * CEW English - Verificador de atualização do app Android
 *
 * Só roda dentro do APK (Capacitor). Lê a última versão publicada em
 * GitHub Releases (tag v1.0.<versionCode>) e, se for mais nova que a
 * instalada, oferece baixar o APK. O Android instala por cima, mantendo
 * o progresso, porque toda versão usa a mesma chave e o mesmo appId.
 */

import { showConfirmModal } from '../ui/components.js';

const RELEASES_API = 'https://api.github.com/repos/SturtEw/lexis-engine/releases/latest';
const APK_NAME = 'cew-english.apk';
const CHECK_EVERY_MS = 6 * 60 * 60 * 1000; // no máximo a cada 6 horas
const LAST_CHECK_KEY = 'cew_update_last_check';
const SKIPPED_KEY = 'cew_update_skipped';

function isNativeApp() {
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

function versionCodeFromTag(tag) {
  const m = /(\d+)\s*$/.exec(tag || '');
  return m ? parseInt(m[1], 10) : NaN;
}

export async function checkForUpdate({ force = false } = {}) {
  if (!isNativeApp() || !navigator.onLine) return;

  const now = Date.now();
  const last = parseInt(localStorage.getItem(LAST_CHECK_KEY) || '0', 10);
  if (!force && now - last < CHECK_EVERY_MS) return;
  localStorage.setItem(LAST_CHECK_KEY, String(now));

  try {
    const installed = await getInstalledVersionCode();
    const res = await fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) return;
    const release = await res.json();
    const latest = versionCodeFromTag(release.tag_name);
    const asset = (release.assets || []).find(a => a.name === APK_NAME) || (release.assets || []).find(a => a.name.endsWith('.apk'));
    if (!asset || !(latest > installed)) return;
    if (!force && localStorage.getItem(SKIPPED_KEY) === String(latest)) return;

    const ok = await showConfirmModal(
      'Nova versão disponível',
      `A versão ${release.tag_name.replace(/^v/, '')} do CEW English está disponível. Baixe e abra o arquivo para atualizar. Seu progresso é mantido.`,
      'Atualizar',
      'btn-primary'
    );
    if (ok) {
      // Fora do domínio do app, o Capacitor abre o link no navegador do celular, que baixa o APK.
      window.location.href = asset.browser_download_url;
    } else {
      localStorage.setItem(SKIPPED_KEY, String(latest));
    }
  } catch (e) {
    console.warn('Verificação de atualização falhou:', e);
  }
}

export default { checkForUpdate };
