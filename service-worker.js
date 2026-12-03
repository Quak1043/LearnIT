// ============================================
// LearnIT Service Worker
// PWA 离线缓存与性能优化
// ============================================

// 改版本号 = 逼老客户端重新预缓存，新增/改动的脚本才不会继续用旧的
const CACHE_NAME = 'learnit-v8';
const RUNTIME_CACHE = 'learnit-runtime-v8';

// 需要缓存的静态资源
// 预缓存清单必须覆盖 app.html 真正引用的每个脚本和样式表，
// 否则断网时这些资源没人缓存，页面直接白屏。
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/app.html',
  '/offline.html',
  '/manifest.json',
  '/favicon.svg',
  '/css/animations.css',
  '/css/polish.css',
  '/css/style.css',
  '/css/theme.css',
  '/js/firebase-config.js',
  '/js/auth.js',
  '/js/utils/storage.js',
  '/js/utils/sm2.js',
  '/js/utils/helpers.js',
  '/js/utils/adaptive.js',
  '/js/utils/theme.js',
  '/js/data/grammar-data.js',
  '/js/data/reading-data.js',
  '/js/data/listening-data.js',
  '/js/data/vocabulary.js',
  '/js/data/glossary-data.js',
  '/js/data/conjugation-data.js',
  '/js/data/prepositions-data.js',
  '/js/data/culture-data.js',
  '/js/data/exam-tips-data.js',
  '/js/tolci/data/tolci-math-data.js',
  '/js/tolci/data/tolci-logic-data.js',
  '/js/tolci/data/tolci-physics-data.js',
  '/js/tolci/data/tolci-chemistry-data.js',
  '/js/tolci/data/tolci-reading-data.js',
  '/js/tolci/data/tolci-vocab-data.js',
  '/js/modules/quiz-engine.js',
  '/js/modules/home.js',
  '/js/modules/grammar.js',
  '/js/modules/reading.js',
  '/js/modules/listening.js',
  '/js/modules/writing.js',
  '/js/modules/speaking.js',
  '/js/modules/flashcards.js',
  '/js/modules/mock-exam.js',
  '/js/modules/mistakes.js',
  '/js/modules/progress.js',
  '/js/modules/daily-tasks.js',
  '/js/modules/dictation.js',
  '/js/modules/conjugation.js',
  '/js/modules/prepositions.js',
  '/js/modules/culture.js',
  '/js/modules/exam-tips.js',
  '/js/modules/settings.js',
  '/js/tolci/tolci-home.js',
  '/js/tolci/tolci-practice.js',
  '/js/tolci/tolci-mockexam.js',
  '/js/tolci/tolci-vocab.js',
  '/js/tolci/tolci-progress.js',
  '/js/tolci/tolci-tasks.js',
  '/js/tolci/tolci-context-menu.js',
  '/js/tolci/tolci-mistakes.js',
  '/js/app.js'
];

// 安装事件 - 缓存核心资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] 缓存核心资源');
        return cache.addAll(PRECACHE_URLS);
      })
      .then(() => self.skipWaiting())
  );
});

// 激活事件 - 清理旧缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME && name !== RUNTIME_CACHE)
          .map((name) => {
            console.log('[SW] 删除旧缓存:', name);
            return caches.delete(name);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// 请求拦截 - 缓存策略
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 跳过跨域请求
  if (url.origin !== location.origin) {
    // 允许 CDN 资源
    if (url.hostname.includes('cdn.jsdelivr.net') || 
        url.hostname.includes('gstatic.com') ||
        url.hostname.includes('googleapis.com') ||
        url.hostname.includes('fonts.googleapis.com')) {
      event.respondWith(
        caches.match(request).then((cached) => {
          const fetched = fetch(request).then((response) => {
            const clone = response.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone));
            return response;
          });
          return cached || fetched;
        })
      );
      return;
    }
    return;
  }

  // 非 GET 请求（如 /api/ai 的 POST）不缓存、不拦截，直接透传给网络
  if (request.method !== 'GET') {
    return;
  }

  // 区分缓存策略
  if (request.method === 'GET') {
    // 页面和关键资源 - Network First
    if (request.destination === 'document' || 
        request.destination === 'script' ||
        request.destination === 'style') {
      event.respondWith(networkFirst(request));
      return;
    }

    // 图片和字体 - Cache First
    if (request.destination === 'image' || 
        request.destination === 'font') {
      event.respondWith(cacheFirst(request));
      return;
    }

    // API 请求 - Network Only（保持实时性）
    if (url.pathname.includes('/api/')) {
      return;
    }
  }

  // 默认：网络优先
  event.respondWith(networkFirst(request));
});

// 缓存优先策略
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }
  try {
    const response = await fetch(request);
    if (response.ok) {
      const clone = response.clone();
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, clone);
    }
    return response;
  } catch (error) {
    console.log('[SW] 网络请求失败:', error);
    return new Response('离线状态', { status: 503 });
  }
}

// 网络优先策略
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const clone = response.clone();
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, clone);
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) {
      return cached;
    }
    // 返回离线页面
    return caches.match('/offline.html').then((offlinePage) => {
      return offlinePage || new Response('离线状态', { 
        status: 503,
        statusText: 'Service Unavailable'
      });
    });
  }
}

// 推送通知（可选功能）
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: '/icons/icon.svg',
      badge: '/icons/icon.svg',
      vibrate: [100, 50, 100],
      data: {
        url: data.url || '/'
      }
    };
    event.waitUntil(
      self.registration.showNotification(data.title, options)
    );
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data.url)
  );
});
