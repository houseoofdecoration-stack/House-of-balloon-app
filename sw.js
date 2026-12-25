/* House of Balloons CRM service worker – v19: app phone ki copy se turant khule, naya version peeche se */
const C="hob-shell-5";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll([new Request("./",{cache:"reload"}),"icon-192.png"])).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
  const net=()=>fetch(r.mode==="navigate"?r.url:r,{cache:"no-cache"}).then(x=>{if(x.ok&&!x.redirected){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode==="navigate"?r.url:r,y)).catch(()=>{}))}return x});
  const old=()=>caches.match(r.url).then(m=>m||(r.mode==="navigate"?caches.match("./"):undefined));
  if(r.mode!=="navigate"){e.respondWith(net().catch(()=>old().then(m=>m||Response.error())));return}
  const n=net();e.waitUntil(n.catch(()=>{}));
  /* refresh dabaya (reload) = pehle naya, 4 sec tak na aaye to phone wali copy. Aam khulna = turant phone wali copy */
  const rel=r.cache==="no-cache"||r.cache==="reload";
  e.respondWith(old().then(m=>{if(!m)return n;if(!rel)return m;return Promise.race([n.catch(()=>m),new Promise(z=>setTimeout(()=>z(m),4000))])}))});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){try{d={body:e.data.text()}}catch(y){}}
  const o={body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:d.tag||"hob",renotify:true,requireInteraction:!!d.alarm,
    vibrate:d.alarm?[900,300,900,300,900,300,900,300,900]:[200,100,200],data:{url:d.url||"./",ack:d.ack||""}};
  if(d.ack)o.actions=[{action:"ack",title:"✓ Dekh liya"},{action:"open",title:"App kholo"}];
  e.waitUntil(self.registration.showNotification(d.title||"House of Balloons",o).then(()=>d.say?self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.forEach(c=>c.postMessage({hobsay:d.say,key:d.key||""}))):0))});
self.addEventListener("notificationclick",e=>{e.notification.close();const D=e.notification.data||{};
  if(e.action==="ack"&&D.ack){e.waitUntil(fetch(D.ack,{method:"POST"}).then(r=>r.ok?self.registration.showNotification("✓ Owner ko pata chal gaya",{body:"Aapne alarm dekh liya.",icon:"icon-192.png",tag:"hob-ack"}):null).catch(()=>{}));return}
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus" in c)return c.focus()}return self.clients.openWindow(D.url||"./")}))});
