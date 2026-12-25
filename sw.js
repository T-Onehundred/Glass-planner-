/* Keeps the whole planner on the phone, so it opens with no signal.
   Change VERSION here and in js/mine.js together: that is what tells phones there is a new one. */
const VERSION='1.0.2',CACHE='glass-planner-'+VERSION;
const FILES=['./','index.html','manifest.webmanifest','css/planner.css','fonts/fraunces.woff2','fonts/fraunces-italic.woff2','fonts/figtree.woff2','js/icons.js','js/spring.js','js/map.js','js/glass.js','js/app.js','js/screens.js','js/mine.js','js/start.js','img/icon-180.png','img/icon-192.png','img/icon-512.png','img/icon-mask-512.png'];
const fill=()=>caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))));
self.addEventListener('install',e=>e.waitUntil(fill()));
/* the new version waits until you tap Update, so nothing changes under your thumb */
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('glass-planner-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  /* another app on the same address can clear this one's files, so top them up if they've gone */
  if(r.mode==='navigate'){const here=new URL('./',location).pathname;if(![here,here+'index.html'].includes(new URL(r.url).pathname))return;const had=caches.open(CACHE).then(c=>c.match('index.html'));e.waitUntil(had.then(h=>h||fill().catch(()=>{})));e.respondWith(had.then(h=>h||fetch(r)));return}
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
