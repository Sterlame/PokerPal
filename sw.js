// Network first, so updates arrive at once. The saved copy is used when offline or very slow.
const C='poker-pal-1',SHELL=['./','manifest.webmanifest','logo.svg','icon-192.png','fonts/bowlby-one.woff2','fonts/figtree.woff2'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('poker-pal-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),saved=()=>c.match(e.request,{ignoreSearch:true});
const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
const slow=new Promise(r=>setTimeout(r,3500)).then(saved);
try{return await Promise.race([net,slow.then(r=>r||net)])}catch(x){const r=await saved();if(r)return r;throw x}})())});
