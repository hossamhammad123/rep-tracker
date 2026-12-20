/* EGY FILTER: notifications while the app is closed */
const ICON='data:image/png;base64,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';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};
  try{ d=e.data?e.data.json():{}; }catch(x){ try{ d={t:'EGY FILTER',b:e.data.text()}; }catch(y){} }
  e.waitUntil((async()=>{
    const all=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const vis=all.filter(c=>c.url.indexOf('app.html')>=0&&c.visibilityState==='visible');
    const ios=/iPhone|iPad|iPod/.test((self.navigator&&self.navigator.userAgent)||'');
    if(vis.length&&!ios&&!d.f){ vis.forEach(c=>c.postMessage({push:d})); return; }
    const o={body:d.b||'',icon:ICON,dir:'rtl',lang:'ar',data:d,requireInteraction:d.k==='call',vibrate:[200,100,200]};
    if(d.g){ o.tag=d.g; o.renotify=true; }
    await self.registration.showNotification(d.t||'EGY FILTER',o);
  })());
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const d=e.notification.data||{};
  e.waitUntil((async()=>{
    const all=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const c=all.find(x=>x.url.indexOf('app.html')>=0);
    if(c){ try{ await c.focus(); }catch(x){} c.postMessage({go:d.u||'home',chat:d.k==='chat'?d.g:''}); return; }
    await self.clients.openWindow('app.html'+(d.u?'#'+d.u:''));
  })());
});
