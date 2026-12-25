/* PickForMe SW v2 2026-12-25 */
const V='v2-2026-12-25';
const SHELL='pfm-shell-'+V, ASSETS='pfm-assets-'+V;
/* '/' NON e' piu' in precache: la home pubblica prezzi. */
const PRECACHE=['/offline/','/assets/rightpick.css','/assets/logo-mark-240.png','/assets/favicon-32.png','/manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(SHELL).then(c=>c.addAll(PRECACHE).catch(()=>null)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==ASSETS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* /data/ e' fuori: contiene i prezzi. */
function isAsset(u){if(/\/data\//.test(u.pathname))return false;return /\/(assets|app)\//.test(u.pathname)||/\.(?:css|png|jpg|jpeg|svg|webp|woff2?)$/.test(u.pathname);}
function isNav(req){return req.mode==='navigate'||(req.headers.get('accept')||'').includes('text/html');}
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const url=new URL(req.url); if(url.origin!==self.location.origin)return;
  if(isNav(req)){
    /* rete e basta: niente put in cache. Offline -> pagina senza prezzi. */
    e.respondWith(fetch(req).catch(()=>caches.match('/offline/').then(r=>r||new Response('<!doctype html><title>Offline</title><h1>Sei offline</h1>',{headers:{'Content-Type':'text/html; charset=utf-8'},status:503}))));
    return;
  }
  if(isAsset(url)){
    e.respondWith(caches.open(ASSETS).then(c=>c.match(req).then(hit=>{const net=fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone());return r;}).catch(()=>hit);return hit||net;})));
  }
  /* tutto il resto, /data/ compreso, non lo tocca: va in rete da solo. */
});
