// ============================================
// LearnIT Service Worker
// PWA 离线缓存与性能优化
// ============================================

const CACHE_NAME = 'learnit-v1';
const RUNTIME_CACHE = 'learnit-runtime-v1';

// 需要缓存的静态资源
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/app.html',
  '/css/theme.css',
  '/css/animations.css',
  '/css/style.css',
  '/js/firebase-config.js',
  '/js/utils/storage.js',
  '/js/utils/sm2.js',
  '/js/utils/helpers.js',
  '/manifest.json'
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

// 后台同步（可选功能）
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-data') {
    event.waitUntil(syncData());
  }
});

async function syncData() {
  // 同步 IndexedDB 中的待同步数据到服务器
  console.log('[SW] 后台同步数据');
}

// 推送通知（可选功能）
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-72.png',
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
