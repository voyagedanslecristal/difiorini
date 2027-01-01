/* Le verrou : chaque fichier en ligne est chiffré ; ici il est déchiffré avec la clé gardée sur cet appareil. */
const MIME={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json',txt:'text/plain; charset=utf-8',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',svg:'image/svg+xml',woff2:'font/woff2',woff:'font/woff',mp4:'video/mp4',webm:'video/webm',mp3:'audio/mpeg',pdf:'application/pdf',bin:'application/octet-stream',ico:'image/x-icon',xml:'application/xml',wasm:'application/wasm'};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
let cles=null;
function lire(){return new Promise((ok)=>{const r=indexedDB.open('verrou',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onerror=()=>ok(null);
  r.onsuccess=()=>{try{const q=r.result.transaction('c').objectStore('c').get('cles');q.onsuccess=()=>{r.result.close();ok(q.result||null)};q.onerror=()=>{r.result.close();ok(null)}}catch(_){r.result.close();ok(null)}}})}
self.addEventListener('message',e=>{if(e.data==='relire')e.waitUntil(lire().then(c=>{cles=c;e.ports[0]&&e.ports[0].postMessage(1)}))});
async function nom(c,p){const h=await crypto.subtle.sign('HMAC',c.nom,new TextEncoder().encode(p));return [...new Uint8Array(h)].slice(0,20).map(b=>b.toString(16).padStart(2,'0')).join('')}
async function clair(c,p,suite,cache){
  const r=await fetch('/x/'+await nom(c,p)+(suite||''),{cache:cache||'default'});
  if(!r.ok){if(r.status===404)return null;throw new Error('réseau '+r.status)}
  const b=await r.arrayBuffer();
  return crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12),additionalData:new TextEncoder().encode(p)},c.lire,b.slice(12))}
function rendre(req,p,b,statut){
  const t=MIME[p.split('.').pop().toLowerCase()]||'application/octet-stream',h={'Content-Type':t,'Accept-Ranges':'bytes','Cache-Control':'no-store'};
  const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range')||'');
  if(m&&(m[1]||m[2])&&statut===200){const n=b.byteLength;let a=m[1]?+m[1]:Math.max(0,n-+m[2]),z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
    if(a>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
    h['Content-Range']=`bytes ${a}-${z}/${n}`;h['Content-Length']=String(z-a+1);return new Response(b.slice(a,z+1),{status:206,headers:h})}
  h['Content-Length']=String(b.byteLength);return new Response(b,{status:statut,headers:h})}
async function repondre(req,u){
  if(!cles)cles=await lire();
  if(!cles)return fetch(req);
  let p;try{p=decodeURIComponent(u.pathname).slice(1)}catch(_){p=u.pathname.slice(1)}
  const nav=req.mode==='navigate'||req.destination==='iframe',c=cles,cache=nav?'no-cache':req.cache==='only-if-cached'?'default':req.cache;
  try{
    if(p===''||p.endsWith('/'))p+='index.html';
    let b=await clair(c,p,u.search,cache);
    if(b)return rendre(req,p,b,200);
    if(nav){
      if(!/\.[a-z0-9]+$/i.test(p)&&await clair(c,p+'/index.html','','no-cache'))return Response.redirect(u.pathname+'/'+u.search,301);
      b=await clair(c,'404.html','','no-cache');
      if(b)return rendre(req,'404.html',b,404);
      /* plus rien de chiffré en ligne : le site est rouvert, le verrou s'efface */
      const v=await fetch('/verrou.json',{cache:'no-store'});
      if(v.status===404)await self.registration.unregister();
      return fetch(req)}
    return new Response('',{status:404})
  }catch(err){
    /* mot de passe changé : la clé n'ouvre plus, on rend la page du verrou */
    if(err&&err.name==='OperationError'&&nav)return fetch(req);
    return nav?fetch(req):Response.error()}}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=='GET'||u.pathname==='/sw-verrou.js'||u.pathname==='/verrou.json'||u.pathname.startsWith('/x/'))return;
  if(u.searchParams.has('verrou'))return;
  e.respondWith(repondre(e.request,u))});
