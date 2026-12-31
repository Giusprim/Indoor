// Tiene una copia della lezione con audio proprio: si apre anche senza internet
const C='lezioni-audio-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const pagina=/\/(vasco_rock|italia_mix|dance_piramide|anni80_endurance|disco_fartlek|rock_italiano|italia_oggi|rock_cinema80|estate_dance|cantautori_in_pista)\.html$/.test(u.pathname),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!pagina&&!font)return;
  const k=pagina?u.origin+u.pathname:e.request.url;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)));}return r;}).catch(()=>caches.open(C).then(x=>x.match(k)).then(r=>r||Response.error())));
});
