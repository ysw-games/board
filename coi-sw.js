/*
 * coi-sw.js: cross-origin isolation for static hosts that cannot set response headers
 * (GitHub Pages). Written for this project; MIT licensed like the rest of the repo.
 *
 * It re-emits every same-origin response with
 *   Cross-Origin-Opener-Policy:   same-origin
 *   Cross-Origin-Embedder-Policy: require-corp
 *   Cross-Origin-Resource-Policy: same-origin
 * so the page (and its workers) become crossOriginIsolated and SharedArrayBuffer is available.
 *
 * - Nothing is cached here: every request goes to the network (or the browser HTTP cache) as
 *   usual. The runtime's own Cache Storage asset store and Vite's hashed assets are unaffected.
 * - Cross-origin requests are not intercepted. The app loads none; under COEP require-corp a
 *   cross-origin subresource would need CORS or its own CORP header.
 * - Registered by src/coi.ts, which reloads the page once when the worker first takes control.
 */
const ISOLATION_HEADERS = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

/** Copy of `res` with the isolation headers; responses that cannot be rebuilt are returned as is. */
function isolate(res) {
  // Opaque, opaque-redirect and error responses (status 0) cannot be re-wrapped.
  if (!res || res.status === 0 || res.type === 'opaque' || res.type === 'opaqueredirect' || res.type === 'error') return res;
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(ISOLATION_HEADERS)) headers.set(k, v);
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;
  // Chrome throws on this combination when the request is re-issued from a worker.
  if (req.cache === 'only-if-cached' && req.mode !== 'same-origin') return;
  // A network failure rejects, which the page sees as a normal failed fetch.
  event.respondWith(fetch(req).then(isolate));
});
