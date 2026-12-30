const VERSION = 'ed62c375436de9589b15'
const SCOPE_URL = new URL(self.registration.scope)
const CACHE_PREFIX = `pocket-shell:${encodeURIComponent(SCOPE_URL.href)}:`
const CACHE_NAME = `${CACHE_PREFIX}${VERSION}`
const INDEX_URL = new URL('./index.html', SCOPE_URL)
const SHELL_URLS = new Set([
  './index.html',
  './app.js',
  './style.css',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
].map(path => new URL(path, SCOPE_URL).href))

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME)
    const requests = Array.from(SHELL_URLS, url => new Request(url, { cache: 'reload' }))
    await cache.addAll(requests)
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    const outdated = names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
    await Promise.all(outdated.map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

function matchShell(url) {
  return caches.match(url, { cacheName: CACHE_NAME, ignoreVary: true })
}

async function checkShell() {
  try {
    const responses = await Promise.all(Array.from(SHELL_URLS, matchShell))
    return responses.every(response => Boolean(response?.ok))
  } catch {
    return false
  }
}

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    event.waitUntil(self.skipWaiting())
  }

  const channel = event.ports[0]
  if (event.data === 'CHECK_SHELL' && channel) {
    event.waitUntil(checkShell().then(ready => channel.postMessage({ ready })))
  }
})

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return

  const url = new URL(event.request.url)
  if (url.origin !== SCOPE_URL.origin) return

  const isAppNavigation = event.request.mode === 'navigate' &&
    (url.pathname === SCOPE_URL.pathname || url.pathname === INDEX_URL.pathname)
  const shellUrl = isAppNavigation ? INDEX_URL.href : url.href
  if (!SHELL_URLS.has(shellUrl)) return

  event.respondWith(matchShell(shellUrl).then(async response => {
    if (response?.ok) return response
    // частичная очистка кеша не должна блокировать запуск при наличии сети
    const cache = await caches.open(CACHE_NAME)
    const fresh = await fetch(shellUrl, {cache:'reload'})
    if (fresh.ok && !fresh.redirected) await cache.put(shellUrl, fresh.clone()).catch(() => {})
    return fresh
  }))
})
