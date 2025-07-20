/**
 * @version v1.0.0
 * Service Worker for PWA functionality
 */
const CACHE_NAME = 'hyper-app-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  '/hyper_assets/icon-light.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  // Handle dynamic manifest requests
  if (event.request.url.includes('manifest.json') || event.request.url.includes('blob:')) {
    event.respondWith(fetch(event.request));
    return;
  }
  
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      })
  );
});

// Handle background sync for local storage persistence
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Ensure local storage data is preserved
      Promise.resolve()
    );
  }
});

// Handle PWA updates with dynamic branding
self.addEventListener('message', (event) => {
  if (event.data.action === 'UPDATE_BRANDING') {
    // Update cached branding data
    const branding = event.data.branding;
    
    // Store branding in cache for offline use
    caches.open(CACHE_NAME).then((cache) => {
      cache.put('/branding.json', new Response(JSON.stringify(branding)));
    });
  }
});