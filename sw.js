/* La masă cu un prieten · service worker
   ------------------------------------------------------------------
   LA FIECARE ACTUALIZARE (index.html nou, poze noi sau schimbate în img/):
   mărește CACHE_VERSION de mai jos, de exemplu '2026-12-18-v1' → '2026-12-18-v2'.
   Telefoanele vor descărca noua versiune și vor afișa „Versiune nouă · Reîncarcă”.
   Progresul cursantului (localStorage „lamasa-v1”) nu e atins de cache.
   ------------------------------------------------------------------ */
const CACHE_VERSION = '2026-12-18-v1';

const SHELL = 'lamasa-shell-' + CACHE_VERSION;   // pagina, manifestul, iconițele
const IMG   = 'lamasa-img-'   + CACHE_VERSION;   // pozele din img/
const FONTS = 'lamasa-fonts-' + CACHE_VERSION;   // fonturile Google (Poppins, Fira Sans)

const SHELL_FILES = [
 './', './manifest.json',
 './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
 './icons/apple-touch-icon.png', './icons/favicon-32.png'
];
/* pozele căutate de aplicație: exact cheile normalizate din IMG_MAP (119 fișiere).
   Cele care lipsesc din img/ sunt sărite fără eroare; aplicația arată atunci ilustrația. */
const IMG_FILES = [
 "./img/hero-banner.jpg", "./img/well.jpg", "./img/i-mean.jpg", "./img/you-know.jpg",
 "./img/let-me-think.jpg", "./img/how-do-you-say.jpg", "./img/one-moment-pls.jpg", "./img/i-think-so.jpg",
 "./img/i-agree.jpg", "./img/no-problem.jpg", "./img/th.jpg", "./img/sh.jpg",
 "./img/ch.jpg", "./img/w.jpg", "./img/e-mut.jpg", "./img/7-persons.jpg",
 "./img/work.jpg", "./img/live.jpg", "./img/like.jpg", "./img/want.jpg",
 "./img/need.jpg", "./img/help.jpg", "./img/cook.jpg", "./img/play.jpg",
 "./img/learn.jpg", "./img/visit.jpg", "./img/i-me-my.jpg", "./img/you-you-your.jpg",
 "./img/he-him-his.jpg", "./img/she-her-hers.jpg", "./img/it-it-its.jpg", "./img/we-us-our.jpg",
 "./img/they-them-their.jpg", "./img/what.jpg", "./img/where.jpg", "./img/who.jpg",
 "./img/when.jpg", "./img/why.jpg", "./img/how.jpg", "./img/in.jpg",
 "./img/from.jpg", "./img/to.jpg", "./img/go.jpg", "./img/come.jpg",
 "./img/be.jpg", "./img/have.jpg", "./img/do.jpg", "./img/eat.jpg",
 "./img/drink.jpg", "./img/read.jpg", "./img/listen.jpg", "./img/sleep.jpg",
 "./img/ing-spelling.jpg", "./img/what-are-you-doing.jpg", "./img/now.jpg", "./img/right-now.jpg",
 "./img/at-the-moment.jpg", "./img/greetings.jpg", "./img/how-are-you.jpg", "./img/nice-to-meet-you.jpg",
 "./img/magic-words.jpg", "./img/jobs.jpg", "./img/workplaces.jpg", "./img/numbers.jpg",
 "./img/age.jpg", "./img/good-morning.jpg", "./img/good-afternoon.jpg", "./img/good-evening.jpg",
 "./img/good-night.jpg", "./img/hello.jpg", "./img/hi.jpg", "./img/goodbye.jpg",
 "./img/bye.jpg", "./img/see-you-tomorrow.jpg", "./img/fine-thanks-and-you.jpg", "./img/what-s-your-name.jpg",
 "./img/please.jpg", "./img/thank-you.jpg", "./img/you-re-welcome.jpg", "./img/sorry.jpg",
 "./img/excuse-me.jpg", "./img/a-teacher.jpg", "./img/a-doctor.jpg", "./img/a-nurse.jpg",
 "./img/a-driver.jpg", "./img/a-student.jpg", "./img/an-engineer.jpg", "./img/a-manager.jpg",
 "./img/a-cook.jpg", "./img/a-waiter.jpg", "./img/a-builder.jpg", "./img/a-lawyer.jpg",
 "./img/an-accountant.jpg", "./img/big-small.jpg", "./img/old-new.jpg", "./img/cheap-expensive.jpg",
 "./img/hot-cold.jpg", "./img/good-bad.jpg", "./img/easy-difficult.jpg", "./img/comparisons.jpg",
 "./img/at-on-in.jpg", "./img/ago.jpg", "./img/big.jpg", "./img/small.jpg",
 "./img/old.jpg", "./img/new.jpg", "./img/cheap.jpg", "./img/expensive.jpg",
 "./img/hot.jpg", "./img/cold.jpg", "./img/good.jpg", "./img/bad.jpg",
 "./img/easy.jpg", "./img/difficult.jpg", "./img/than.jpg", "./img/better-the-best.jpg",
 "./img/worse-the-worst.jpg", "./img/two-days-ago.jpg", "./img/a-year-ago.jpg"
];

/* răspuns curat (unele gazde, precum Cloudflare Pages, redirecționează /index.html → /) */
async function clean(res) {
 if (!res.redirected) return res;
 const body = await res.blob();
 return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

self.addEventListener('install', event => {
 event.waitUntil((async () => {
  const shell = await caches.open(SHELL);
  for (const url of SHELL_FILES) {
   const res = await fetch(url, { cache: 'reload' });
   if (!res.ok) throw new Error('Lipsește ' + url);
   await shell.put(url, await clean(res));
  }
  const img = await caches.open(IMG);
  await Promise.all(IMG_FILES.map(url =>
   fetch(url, { cache: 'reload' }).then(res => res.ok ? img.put(url, res) : null).catch(() => null)
  ));
 })());
});

self.addEventListener('activate', event => {
 event.waitUntil((async () => {
  const keep = [SHELL, IMG, FONTS];
  for (const key of await caches.keys())
   if (key.startsWith('lamasa-') && !keep.includes(key)) await caches.delete(key);
  await self.clients.claim();
 })());
});

/* „Reîncarcă” din bannerul aplicației activează versiunea nouă */
self.addEventListener('message', event => {
 if (event.data && event.data.type === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', event => {
 const req = event.request;
 if (req.method !== 'GET') return;
 const url = new URL(req.url);

 if (url.origin === self.location.origin) {
  if (req.mode === 'navigate') { event.respondWith(shellFirst(req)); return; }
  if (url.pathname.includes('/img/')) { event.respondWith(imageFirst(req)); return; }
  event.respondWith(cacheFirst(req, SHELL));
  return;
 }
 if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
  event.respondWith(staleWhileRevalidate(req, FONTS));
 }
});

/* pagina: din cache (merge și offline); rețeaua doar dacă încă nu e în cache */
async function shellFirst(req) {
 const cached = await (await caches.open(SHELL)).match('./');
 if (cached) return cached;
 try {
  const res = await fetch(req);
  if (res.ok) (await caches.open(SHELL)).put('./', await clean(res.clone()));
  return res;
 } catch (e) {
  return new Response('<h1>Offline</h1><p>Deschide aplicația o dată cu internet.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
 }
}

/* pozele: din cache; dacă lipsesc, de pe site; dacă nici acolo nu sunt, 404 → aplicația arată ilustrația */
async function imageFirst(req) {
 const cache = await caches.open(IMG);
 const cached = await cache.match(req, { ignoreSearch: true });
 if (cached) return cached;
 try {
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
 } catch (e) {
  return new Response('', { status: 404 });
 }
}

async function cacheFirst(req, name) {
 const cached = await caches.match(req, { ignoreSearch: true });
 if (cached) return cached;
 const res = await fetch(req);
 if (res.ok) (await caches.open(name)).put(req, res.clone());
 return res;
}

async function staleWhileRevalidate(req, name) {
 const cache = await caches.open(name);
 const cached = await cache.match(req);
 const fresh = fetch(req).then(res => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; }).catch(() => cached);
 return cached || fresh;
}
