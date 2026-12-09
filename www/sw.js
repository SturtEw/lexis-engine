const CACHE_NAME = 'lexis-engine-v34';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/css/tokens.css',
  './assets/css/global.css',
  './assets/css/components.css',
  './assets/css/pages.css',
  './assets/js/app.js',
  './assets/js/core/state.js',
  './assets/js/core/storage.js',
  './assets/js/core/cloud-sync.js',
  './assets/js/core/router.js',
  './assets/js/core/theme.js',
  './assets/js/core/a11y.js',
  './assets/js/core/dates.js',
  './assets/js/core/events.js',
  './assets/js/core/migrations.js',
  './assets/js/services/profile.js',
  './assets/js/services/stats.js',
  './assets/js/services/gamification.js',
  './assets/js/services/achievements.js',
  './assets/js/services/learning.js',
  './assets/js/services/srs.js',
  './assets/js/services/mistakes.js',
  './assets/js/services/topics.js',
  './assets/js/services/lesson-resume.js',
  './assets/js/core/back-nav.js',
  './assets/js/features/welcome.js',
  './assets/js/services/placement.js',
  './assets/js/services/story.js',
  './assets/js/core/content.js',
  './assets/js/pages/dashboard.js',
  './assets/js/pages/achievements.js',
  './assets/js/components/achievement-card.js',
  './assets/js/components/review-cards.js',
  './assets/js/pages/reviews.js',
  './assets/js/pages/story.js',
  './assets/js/pages/practice-hub.js',
  './assets/js/pages/speak.js',
  './assets/js/components/speech-drill.js',
  './assets/js/features/speech-recognition.js',
  './assets/js/services/speaking.js',
  './assets/js/services/speech-match.js',
  './assets/js/features/account.js',
  './assets/js/features/analytics.js',
  './assets/js/features/config.js',
  './assets/js/features/curriculum.js',
  './assets/js/features/diagnostics.js',
  './assets/js/features/exam.js',
  './assets/js/features/exams.js',
  './assets/js/features/exercise-engine.js',
  './assets/js/features/translation-lookup.js',
  './assets/js/features/lesson-engine.js',
  './assets/js/features/onboarding.js',
  './assets/js/features/placement.js',
  './assets/js/features/practice.js',
  './assets/js/features/progression.js',
  './assets/js/features/question-bank.js',
  './assets/js/features/question-kit.js',
  './assets/js/features/study.js',
  './assets/js/features/tts.js',
  './assets/js/features/updater.js',
  './assets/js/ui/components.js',
  './assets/js/ui/tabs.js',
  './assets/data/curriculum.json',
  './assets/data/stories.json',
  './assets/data/speaking.json',
  './assets/icons/icon-192.svg',
  './assets/icons/icon-512.svg',
  './assets/css/fonts.css',
  './assets/fonts/baloo-2-latin-400-normal.woff2',
  './assets/fonts/baloo-2-latin-500-normal.woff2',
  './assets/fonts/baloo-2-latin-600-normal.woff2',
  './assets/fonts/baloo-2-latin-700-normal.woff2',
  './assets/fonts/comic-neue-latin-300-normal.woff2',
  './assets/fonts/comic-neue-latin-400-normal.woff2',
  './assets/fonts/comic-neue-latin-700-normal.woff2',
  './assets/fonts/opendyslexic-latin-400-normal.woff2',
  './assets/fonts/opendyslexic-latin-700-normal.woff2',
  './assets/vendor/chart.umd.min.js',
  './assets/vendor/firebase/firebase-app.js',
  './assets/vendor/firebase/firebase-auth.js',
  './assets/vendor/firebase/firebase-firestore-lite.js',
  './assets/icons/icon-72.png',
  './assets/icons/icon-96.png',
  './assets/icons/icon-128.png',
  './assets/icons/icon-144.png',
  './assets/icons/icon-152.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-384.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-192.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/favicon-32.png'
];


async function installServiceWorker() {
  const cache = await caches.open(CACHE_NAME);
  // cache: 'reload' ignora o cache HTTP: os arquivos do APK têm sempre a mesma
  // data (1981), então sem isso a versão nova podia guardar arquivos velhos.
  await cache.addAll(STATIC_ASSETS.map(url => new Request(url, { cache: 'reload' })));


  return self.skipWaiting();
}

async function activateServiceWorker() {
  const cacheNames = await caches.keys();
  await Promise.all(
    cacheNames
      .filter(name => name.startsWith('lexis-engine-') && name !== CACHE_NAME)
      .map(name => caches.delete(name))
  );
  return self.clients.claim();
}

async function fetchHandler(event) {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET') {
    return fetch(request);
  }

  // version.json muda a cada build do APK: sempre da rede primeiro
  if (url.origin === location.origin && url.pathname.endsWith('/version.json')) {
    event.respondWith(networkFirstStrategy(request));
    return;
  }

  if (url.origin === location.origin) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  // Outros domínios (Firebase, API do GitHub) vão direto para a rede, sem cache:
  // respostas de login e do progresso na nuvem nunca podem vir velhas.
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);

  const fetchPromise = fetch(request, { cache: 'no-cache' }).then(networkResponse => {
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  }).catch(() => cachedResponse);

  return cachedResponse || fetchPromise;
}

async function networkFirstStrategy(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const networkResponse = await fetch(request, { cache: 'no-cache' });
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    if (request.mode === 'navigate') {
      return cache.match('./index.html');
    }
    throw error;
  }
}

self.addEventListener('install', event => {
  event.waitUntil(installServiceWorker());
});

self.addEventListener('activate', event => {
  event.waitUntil(activateServiceWorker());
});

self.addEventListener('fetch', event => {
  fetchHandler(event);
});

self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }
});