/* Rak Baca: works offline once installed. Version follows the app's files. */
const V='rak-baca-a83d66abd0';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./fonts/fonts.css", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/favicon.png", "./vendor/jszip.min.js", "./vendor/pdf.min.js", "./vendor/pdf.worker.min.js", "./fonts/atkinson-hyperlegible-latin-400-italic.woff2", "./fonts/atkinson-hyperlegible-latin-400-normal.woff2", "./fonts/atkinson-hyperlegible-latin-700-normal.woff2", "./fonts/atkinson-hyperlegible-latin-ext-400-italic.woff2", "./fonts/atkinson-hyperlegible-latin-ext-400-normal.woff2", "./fonts/atkinson-hyperlegible-latin-ext-700-normal.woff2", "./fonts/eb-garamond-latin-ext-wght-italic.woff2", "./fonts/eb-garamond-latin-ext-wght-normal.woff2", "./fonts/eb-garamond-latin-wght-italic.woff2", "./fonts/eb-garamond-latin-wght-normal.woff2", "./fonts/literata-latin-ext-opsz-italic.woff2", "./fonts/literata-latin-ext-opsz-normal.woff2", "./fonts/literata-latin-opsz-italic.woff2", "./fonts/literata-latin-opsz-normal.woff2", "./fonts/source-serif-4-latin-ext-opsz-italic.woff2", "./fonts/source-serif-4-latin-ext-opsz-normal.woff2", "./fonts/source-serif-4-latin-opsz-italic.woff2", "./fonts/source-serif-4-latin-opsz-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rak-baca-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function page(req){
  const c=await caches.open(V);
  try{const r=await Promise.race([fetch(req,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,3500))]);if(r&&r.ok){c.put('./index.html',r.clone());return r}throw 0}
  catch(e){return (await c.match('./index.html'))||(await c.match('./'))||Response.error()}
}
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);if(u.origin!==location.origin)return;
  if(req.mode==='navigate'||u.pathname.endsWith('/index.html')){e.respondWith(page(req));return}
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(m=>m||fetch(req).then(r=>{if(r.ok){const cl=r.clone();caches.open(V).then(c=>c.put(req,cl))}return r})));
});
