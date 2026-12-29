---
layout: compress

# Chirpy v2.2
# https://github.com/cotes2020/jekyll-theme-chirpy
# © 2020 Cotes Chung
# MIT Licensed
---

self.importScripts('{{ "/assets/js/data/cache-list.js" | relative_url }}');

const cacheName = 'chirpy-{{ "now" | date: "%Y%m%d.%H%M" }}';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(include)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith('chirpy-') && key !== cacheName).map((key) => caches.delete(key))
  )).then(() => self.clients.claim()));
});

async function fetchAndCache(request, cache) {
  const response = await fetch(request);
  if (response.ok && response.type === 'basic' && response.status !== 206) {
    await cache.put(request, response.clone()).catch(() => {});
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin ||
      request.headers.has('Range')) {
    return;
  }

  event.respondWith(caches.open(cacheName).then(async (cache) => {
    if (request.mode === 'navigate') {
      try {
        return await fetchAndCache(request, cache);
      } catch (error) {
        const cached = await cache.match(request);
        if (cached) return cached;
        throw error;
      }
    }

    return (await cache.match(request)) || fetchAndCache(request, cache);
  }));
});
