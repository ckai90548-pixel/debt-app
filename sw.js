const CACHE='debt-payoff-v1.0.0';
const ASSETS=['./','./index.html','./config.js','./engine.js','./app.js','./style.css','./manifest.webmanifest','./icons/icon-32.png','./icons/icon-48.png','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-192.png','./icons/maskable-512.png','./fonts/Inter_400Regular.ttf','./fonts/Inter_700Bold.ttf'];
// First install caches all resources. Updates activate after existing windows close.
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('debt-payoff-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')));return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
