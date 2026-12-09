/**
 * CEW English - Cloud sync (Firebase Auth e-mail/senha + Firestore)
 *
 * O progresso continua salvo primeiro no aparelho (storage.js). Com o aluno
 * conectado, cada gravação local é enviada para users/{uid} no Firestore.
 *
 * Regras de conflito:
 *  - Entrar numa conta que já tem progresso na nuvem: a nuvem vence (é o caso
 *    de quem reinstalou o app ou trocou de celular).
 *  - Criar conta: o progresso deste aparelho sobe para a nuvem.
 *  - App aberto com sessão já ativa: vence o mais recente (_savedAt / updatedAt).
 *
 * O SDK fica em assets/vendor/firebase (sem CDN) e só é carregado sob demanda,
 * então o app abre normalmente mesmo sem internet.
 */

import { Storage } from './storage.js';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyD_SgraeROq1qMVeJ_6J-fJjFvYunUjyuo',
  authDomain: 'cew-english.firebaseapp.com',
  projectId: 'cew-english',
  storageBucket: 'cew-english.firebasestorage.app',
  messagingSenderId: '789454843797'
};

const STORAGE_KEY = 'lexis:v1';
const META_KEY = 'lexis:sync';
const PUSH_DELAY_MS = 2500;
// After an answer: upload almost at once (a few answers in a row still go together).
const URGENT_PUSH_DELAY_MS = 800;
const VENDOR = '../../vendor/firebase/';

let sdk = null;
let loading = null;
let currentUser = null;
let pushTimer = null;
let started = false;
const listeners = new Set();

let status = { state: 'idle', lastSyncAt: readMeta().lastSyncAt || null, error: null };

function readMeta() {
  try { return JSON.parse(localStorage.getItem(META_KEY)) || {}; } catch { return {}; }
}
function writeMeta(patch) {
  localStorage.setItem(META_KEY, JSON.stringify({ ...readMeta(), ...patch }));
}

function setStatus(patch) {
  status = { ...status, ...patch };
  listeners.forEach(fn => { try { fn(getInfo()); } catch (e) { console.error(e); } });
}

function getInfo() {
  return { user: currentUser ? { uid: currentUser.uid, email: currentUser.email } : null, ...status };
}

async function loadSdk() {
  if (sdk) return sdk;
  if (loading) return loading;
  loading = (async () => {
    const [app, auth, fs] = await Promise.all([
      import(VENDOR + 'firebase-app.js'),
      import(VENDOR + 'firebase-auth.js'),
      import(VENDOR + 'firebase-firestore-lite.js')
    ]);
    const firebaseApp = app.initializeApp(FIREBASE_CONFIG);
    const authInstance = auth.getAuth(firebaseApp);
    authInstance.languageCode = 'pt-BR';
    const db = fs.getFirestore(firebaseApp);
    // Testes locais (scripts/e2e-cloud.mjs): emuladores do Firebase, nunca em produção.
    const emu = ['localhost', '127.0.0.1'].includes(location.hostname) && localStorage.getItem('lexis:firebase-emulator');
    if (emu) {
      auth.connectAuthEmulator(authInstance, 'http://127.0.0.1:9099', { disableWarnings: true });
      fs.connectFirestoreEmulator(db, '127.0.0.1', 8080);
    }
    sdk = { auth: authInstance, db, authFns: auth, fs };
    return sdk;
  })();
  try {
    return await loading;
  } catch (e) {
    loading = null;
    throw e;
  }
}

function localSnapshot() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; } catch { return null; }
}

/** Plain JSON only (Firestore rejects undefined) and no transient "_" keys. */
function toCloud(snapshot) {
  const clean = JSON.parse(JSON.stringify(snapshot || {}));
  Object.keys(clean).forEach(k => { if (k.startsWith('_') && k !== '_savedAt' && k !== '_version') delete clean[k]; });
  return clean;
}

function userDoc(uid) {
  return sdk.fs.doc(sdk.db, 'users', uid);
}

async function readRemote(uid) {
  const snap = await sdk.fs.getDoc(userDoc(uid));
  return snap.exists() ? snap.data() : null;
}

/** Replace local progress with the cloud copy and restart the app on it. */
function applyRemote(remote) {
  const progress = { ...remote.progress, _savedAt: remote.updatedAt || Date.now() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  writeMeta({ lastSyncAt: Date.now(), uid: currentUser?.uid, dirty: false });
  sessionStorage.setItem('lexis:sync-restored', '1');
  // replaceState, not location.hash: a hash change ran the router with the old
  // (empty) progress before the reload, which sent #study to #onboarding, and
  // the app reopened on the goal question even with the account restored.
  history.replaceState(null, '', progress.onboardingComplete ? '#study' : '#onboarding');
  location.reload();
}

async function pushNow() {
  clearTimeout(pushTimer);
  pushTimer = null;
  if (!currentUser || !sdk) return false;
  const snapshot = localSnapshot();
  if (!snapshot) return false;
  if (!navigator.onLine) { writeMeta({ dirty: true }); setStatus({ state: 'offline' }); return false; }
  setStatus({ state: 'saving', error: null });
  try {
    await sdk.fs.setDoc(userDoc(currentUser.uid), {
      progress: toCloud(snapshot),
      updatedAt: snapshot._savedAt || Date.now(),
      email: currentUser.email || null,
      app: 'cew-english'
    });
    const now = Date.now();
    writeMeta({ lastSyncAt: now, dirty: false, uid: currentUser.uid });
    setStatus({ state: 'saved', lastSyncAt: now });
    return true;
  } catch (e) {
    console.warn('Cloud save failed:', e);
    writeMeta({ dirty: true });
    setStatus({ state: 'error', error: friendlyError(e) });
    return false;
  }
}

function schedulePush(e) {
  if (!currentUser) return;
  writeMeta({ dirty: true });
  clearTimeout(pushTimer);
  pushTimer = setTimeout(pushNow, e?.detail?.urgent ? URGENT_PUSH_DELAY_MS : PUSH_DELAY_MS);
}

/** App going to the background or closing: upload what is waiting. */
function pushPending() {
  Storage.flush();
  if (currentUser && (pushTimer || readMeta().dirty)) pushNow();
}

/** Session restored on app start: newest copy wins. */
async function reconcile() {
  const remote = await readRemote(currentUser.uid);
  const local = localSnapshot();
  const meta = readMeta();
  const justRestored = sessionStorage.getItem('lexis:sync-restored');
  sessionStorage.removeItem('lexis:sync-restored');
  if (!remote?.progress) { await pushNow(); return; }
  if (justRestored) { setStatus({ state: 'saved', lastSyncAt: Date.now() }); return; }

  const localTime = local?._savedAt || 0;
  const remoteTime = remote.updatedAt || 0;
  const sameAccount = meta.uid === currentUser.uid;
  const remoteAhead = remote.progress.onboardingComplete && !local?.onboardingComplete;
  if (!sameAccount || remoteAhead || remoteTime > localTime) {
    applyRemote(remote);
  } else if (remoteTime < localTime || meta.dirty) {
    await pushNow();
  } else {
    setStatus({ state: 'saved' });
  }
}

export function friendlyError(e) {
  const code = String(e?.code || '');
  const map = {
    'auth/invalid-email': 'E-mail inválido.',
    'auth/missing-email': 'Digite o e-mail.',
    'auth/missing-password': 'Digite a senha.',
    'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
    'auth/email-already-in-use': 'Já existe uma conta com este e-mail. Use "Entrar".',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/wrong-password': 'E-mail ou senha incorretos.',
    'auth/user-not-found': 'Não existe conta com este e-mail.',
    'auth/too-many-requests': 'Muitas tentativas. Espere um pouco e tente de novo.',
    'auth/network-request-failed': 'Sem internet. Tente de novo quando estiver conectado.',
    'auth/operation-not-allowed': 'Login por e-mail ainda não está ativado no Firebase.',
    'auth/configuration-not-found': 'Login ainda não está ativado no Firebase (Authentication).',
    'permission-denied': 'A nuvem recusou a gravação (regras do Firestore).',
    'unavailable': 'Sem conexão com a nuvem agora.',
    'not-found': 'O banco de dados (Firestore) ainda não foi criado no Firebase.'
  };
  return map[code] || map[code.replace(/^firestore\//, '')] || 'Não foi possível falar com a nuvem agora.';
}

export const CloudSync = {
  /** Called once at app start. Never throws. */
  async init() {
    if (started) return;
    started = true;
    window.addEventListener('lexis:saved', schedulePush);
    window.addEventListener('online', () => { if (currentUser && readMeta().dirty) pushNow(); });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') pushPending();
    });
    window.addEventListener('pagehide', pushPending);
    // Capacitor (APK): the app went to the background.
    document.addEventListener('pause', pushPending);
    try {
      await loadSdk();
      sdk.authFns.onAuthStateChanged(sdk.auth, async (user) => {
        currentUser = user;
        setStatus({ state: user ? 'syncing' : 'idle', error: null });
        if (!user) return;
        try {
          await reconcile();
        } catch (e) {
          console.warn('Cloud sync failed:', e);
          setStatus({ state: navigator.onLine ? 'error' : 'offline', error: friendlyError(e) });
        }
      });
    } catch (e) {
      console.warn('Firebase indisponível:', e);
      setStatus({ state: 'unavailable', error: 'Não foi possível carregar a nuvem.' });
    }
  },

  info: getInfo,

  /** Signed in now, or on this device before (the Firebase session comes back async). */
  hasAccount() {
    return !!(currentUser || readMeta().uid);
  },

  onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  /** Sign in. If the account already has progress in the cloud, it replaces this device's. */
  async signIn(email, password) {
    await loadSdk();
    const cred = await sdk.authFns.signInWithEmailAndPassword(sdk.auth, email.trim(), password);
    currentUser = cred.user;
    const remote = await readRemote(cred.user.uid);
    if (remote?.progress) {
      applyRemote(remote);
      return { restored: true };
    }
    writeMeta({ uid: cred.user.uid });
    await pushNow();
    return { restored: false };
  },

  /** Create the account and upload this device's progress. */
  async signUp(email, password) {
    await loadSdk();
    const cred = await sdk.authFns.createUserWithEmailAndPassword(sdk.auth, email.trim(), password);
    currentUser = cred.user;
    writeMeta({ uid: cred.user.uid });
    await pushNow();
    return { restored: false };
  },

  async resetPassword(email) {
    await loadSdk();
    await sdk.authFns.sendPasswordResetEmail(sdk.auth, email.trim());
  },

  async signOut() {
    if (pushTimer) await pushNow();
    await loadSdk();
    await sdk.authFns.signOut(sdk.auth);
    currentUser = null;
    writeMeta({ uid: null, dirty: false });
    setStatus({ state: 'idle', error: null });
  },

  saveNow: pushNow
};

export default CloudSync;
