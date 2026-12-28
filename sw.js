/* 화면 틀을 기기에 넣어 두어 인터넷 없이도 열리게 한다. 이름의 끝은 obuild.py가 내용에 맞춰 바꾼다. */
const C='frame-31d2ec41f9', F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.indexOf('frame-')===0&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  e.respondWith(caches.open(C).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(x=>x||fetch(r))); });
