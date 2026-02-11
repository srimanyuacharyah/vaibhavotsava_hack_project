const CACHE_NAME = 'vaibhavotsava-cache-v2'
const PRECACHE = [
  '/index.html',
  '/src/styles.css',
  '/favicon.ico'
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE)).then(()=>self.skipWaiting())
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k=>k !== CACHE_NAME).map(k=>caches.delete(k))
    )).then(()=>self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const req = event.request
  // navigation requests -> return cached index.html (SPA fallback)
  if(req.mode === 'navigate'){
    event.respondWith(
      caches.match('/index.html').then(cached => cached || fetch('/index.html'))
    )
    return
  }

  // try cache first for static resources
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(resp => {
      // optionally cache GET requests
      if(req.method === 'GET' && resp && resp.status === 200 && resp.type !== 'opaque'){
        const copy = resp.clone()
        caches.open(CACHE_NAME).then(cache=>cache.put(req, copy))
      }
      return resp
    })).catch(()=>caches.match('/index.html'))
  )
})
