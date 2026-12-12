// 常にネットの最新版を取りにいき、つながらない時だけ保存版を使う
const C="karte-shell-v2";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("karte-shell")).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
// プッシュ通知（Firebase Cloud Messaging 経由。文面は data に title/body/url/tag で届く）
self.addEventListener("push",e=>{let j={};try{j=e.data?e.data.json():{}}catch(_){j={data:{body:e.data&&e.data.text()}}}
 const d=j.data||{},n=j.notification||{};const title=d.title||n.title||"横浜国立大学野球部";
 e.waitUntil(self.registration.showNotification(title,{body:d.body||n.body||"",tag:d.tag||"ynu",icon:"icon-192.png",badge:"icon-192.png",data:{url:d.url||"./"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||"./",self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.startsWith(self.registration.scope)&&"focus"in c){c.navigate&&u!==c.url?c.navigate(u).catch(()=>{}):0;return c.focus()}}return clients.openWindow(u)}))});
