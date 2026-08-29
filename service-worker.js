const VERSION='mf-v1.2.0';
const STATIC_CACHE=`${VERSION}-static`;
const RUNTIME_CACHE=`${VERSION}-runtime`;
const APP_SHELL=[
  './','./index.html','./manifest.webmanifest',
  './css/tokens.css','./css/base.css','./css/components.css','./css/responsive.css',
  './js/app.js','./js/ui.js','./js/storage.js','./js/database.js','./js/exercises.js','./js/training.js',
  './assets/icons/icon-192.png','./assets/icons/icon-512.png','./assets/icons/icon-maskable-512.png','./assets/icons/apple-touch-icon.png',
  './assets/exercises/abduccion-de-cadera.svg',
  './assets/exercises/aperturas.svg',
  './assets/exercises/buenos-dias.svg',
  './assets/exercises/cruce-de-poleas.svg',
  './assets/exercises/crunch.svg',
  './assets/exercises/curl-alterno.svg',
  './assets/exercises/curl-biceps.svg',
  './assets/exercises/curl-en-polea.svg',
  './assets/exercises/curl-femoral.svg',
  './assets/exercises/curl-martillo.svg',
  './assets/exercises/curl-predicador.svg',
  './assets/exercises/dominadas.svg',
  './assets/exercises/elevacion-de-pantorrilla.svg',
  './assets/exercises/elevacion-de-piernas.svg',
  './assets/exercises/elevacion-frontal.svg',
  './assets/exercises/elevacion-lateral.svg',
  './assets/exercises/extension-de-cuadriceps.svg',
  './assets/exercises/extension-sobre-cabeza.svg',
  './assets/exercises/extension-triceps.svg',
  './assets/exercises/face-pull.svg',
  './assets/exercises/farmer-walk.svg',
  './assets/exercises/flexiones.svg',
  './assets/exercises/fondos-para-pecho.svg',
  './assets/exercises/fondos-triceps.svg',
  './assets/exercises/hack-squat.svg',
  './assets/exercises/hip-thrust.svg',
  './assets/exercises/jalon-al-pecho.svg',
  './assets/exercises/pajaros.svg',
  './assets/exercises/pallof-press.svg',
  './assets/exercises/patada-de-gluteo.svg',
  './assets/exercises/peso-muerto-rumano.svg',
  './assets/exercises/peso-muerto.svg',
  './assets/exercises/plancha.svg',
  './assets/exercises/prensa-de-piernas.svg',
  './assets/exercises/press-banca.svg',
  './assets/exercises/press-cerrado.svg',
  './assets/exercises/press-de-pecho.svg',
  './assets/exercises/press-declinado.svg',
  './assets/exercises/press-frances.svg',
  './assets/exercises/press-hombro.svg',
  './assets/exercises/press-inclinado.svg',
  './assets/exercises/press-militar.svg',
  './assets/exercises/puente-de-gluteo.svg',
  './assets/exercises/pullover.svg',
  './assets/exercises/remo-al-menton.svg',
  './assets/exercises/remo-inclinado.svg',
  './assets/exercises/remo-sentado.svg',
  './assets/exercises/remo-unilateral.svg',
  './assets/exercises/sentadilla-frontal.svg',
  './assets/exercises/sentadilla-trasera.svg',
  './assets/exercises/split-squat-bulgaro.svg',
  './assets/exercises/woodchop.svg',
  './assets/exercises/zancadas.svg'
];
self.addEventListener('install',event=>{event.waitUntil(caches.open(STATIC_CACHE).then(c=>c.addAll(APP_SHELL)))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mf-')&&!k.startsWith(VERSION)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{
  const req=event.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==location.origin)return;
  if(req.mode==='navigate'){
    event.respondWith(fetch(req).then(r=>{const copy=r.clone();caches.open(RUNTIME_CACHE).then(c=>c.put('./index.html',copy));return r}).catch(()=>caches.match('./index.html')));return;
  }
  const isStatic=/\.(?:css|js|png|svg|webp|avif|webmanifest)$/i.test(url.pathname);
  if(isStatic){event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(r=>{if(r.ok)caches.open(RUNTIME_CACHE).then(c=>c.put(req,r.clone()));return r})));return;}
  event.respondWith(fetch(req).then(r=>{if(r.ok)caches.open(RUNTIME_CACHE).then(c=>c.put(req,r.clone()));return r}).catch(()=>caches.match(req)));
});
