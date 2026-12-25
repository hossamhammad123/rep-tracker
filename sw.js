/* EGY FILTER: notifications while the app is closed */
const ICON='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAAAb1BMVEX////Us27GnUbKpFDDky/dxI+IkJwxQ1s7TWNteIn6+vvO0daOl6JZZ3pEU2lebID8/Pymrbbh3dW3fAS7hRKaoq0AAB0AGjsHIkJ4gpAFID7m1a4pOlICHkC0usHAiRe8wcjw6NPgy5u9jSbavYO2pLmrAAAHtklEQVR42u2aC3uiOhCGg2DRoBQFDaKUIv7/33hyIffgrXT3OfvMu91iI2C+zGQyE0QIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgf0a0YMRxLA7sd7JE6CNdPUG6xuNt6BFnm/U2z/PwqfnnJkOowGiX0jNywSrfo8Lr0j6Xb6/ydPNQQFl5JBgdjuQJ6kx/6iltHpzdrHZUJs6NWx9X2O0QRlvj/XT/SABOfAHVGeELaRWkaYy/xjZCWvKF+OcXCK9Z791TxFUN/2GnE7JllkrpS9bCz1k7JsBore9D6v1jH1qWnScgQuw2fAzawFDK/q9l/zMhl/B+indJ2zrnsyMdcYyyRt6bcjwgbPX/wN/kd2rIN8LoHRNQH/qWH+52RvfoIm+e1aSW540yrGt4o3hxZKJ3clj4fTKjk1QdadSnkMMT/S9QX1Vd2IdUj6XTmEPako/x9nt2qhTWKgMZl8h29sP6+6FE0uNlb3SG30vcQYhFTyi4+gqoD33cEcA/f/TPAm2PrTPe3jXCv/hEONF5TOdpqweCudVoALzSDmS0P1JwHtxQ1PXUU9tJ+Ihv+fgwZ2tNh/Evs2Y3yXlPU6JNpUYao0/SqhlGLfOcAOZFkWuCKypW9yOpmn25dCDH8adCL79qXxNlk2b0dYw2pNWulz3bf6YA9ddokRhEBTpc0ruMrru3w/+Di9I0F339Iq3hZKyzqo3wETk833+lw+TJa0TYUwOff+Nnr9tow43uwqzSum71Qu/fykSwWjAInxYvXPipQzSdGRiLeTH+z18efzbqGOvfhYgKdxgvzPU41vtXPlZEHOkzaxmZpEX+GKlcaGVcetoEfCLLVavJlSPSaZ29bID+enbo6Qp72E1yyHwBJzsruG85vurq9U9HMvpi9/oE7iu1FJQle1nSdGJ3J5AeZW9T5ULH02ufKwOAs+69fB8RSKOOLQVdJxYEdnRSUptaJhLFlAC8+QiTORGgNdKKNycwX8vspazrSppOnIiTJBivPmwLtNyFCn3DjITtd/zQ/aPFgbKBHH+dI75qAjut7mhKWmRkamXVDp/KLlgCWIo6YbqNOcD7i5tovTGBVVrdGQaouA/p0Gxn9raAcRLaLpQ52Z3y8I2TPluD1LwzgaUTDZYLdVVciJRUzS4j23EF+FGIJoN+EeQKcFdy7ZnvKSgtC7CU1JxdrY7ajgsR8oyAUebGKcHWR6NI3b7df64gLuXwd+z3ma2W9f0oNC2g9mrokAAqIdc5XIrxz5bVczyIlYAvBYsCbWQoOfJ/RjBZPxIQKKV5Wbyxy/ixoCBBcW/Qn6/LKLpRomhJl/v1+kR/Tvwgjifx15cpQExSex34MlmpYOkKKFgW/fMZoCuDN3IhvQ5Mfvx2DGetM4nnFqDKAnFgA8nS03spTSry+vZ+LiQFkN8WoMsZdXyQlKWyDG+mc4BC58qen8tCbD4LvOdCfBH6NsbdtAJCFyJTtl8WcL1dDZYsp94cwvROQcMK9l3484vTOM3bCQvIefRTAQW6lTyIikBaTuXUR7UrYZaUvKbfbrefkq0kVbtLvywAuUlp1YucugmsZFshYEfM/aup3M8QsAsJmC+MWtvtPKdeWzuZOh2tx43Fum2cjCG4Fybfc/d78Mxh1Erp+DZvpitXI+mSQ4lp0VDbe6C+NcaCkbe46b4U0M4URtHVrgusnFrtO7dG4rW/KIX2BjBpfWH+ajezAP7MZrC3eU+u87Rm6cF34lvHwSYf0viPLOZfB4q4dHzISoxbnVF/jluaX42xPRp6KGJ43hcKuVA7ZyphPTcbqA+xtaoRT4y0O7RsOOV8zC6Wm6g1y4tEjV9v/YYAdE7KUpbGMXtUMME4IQuENxevgjTmczO+zgP1rhmFjrOlEvjMNquHhP2ndVkd5tKMM5JNhd16Vd95TtnUq3WGAv1jAuQN56gHdFZtZDWT+6O98ZyY/tpnk+wxTwyDo7VXzJfKvb5Z/bgY/OOJZvHmlruy4rjVzY9/41sIBQL+HlOPmtyGkJtNPae63/5PjNqM9+qN5xx2s9eApy51zsXhZtXe4zmHYswmSloQFFZzebYaYrvBrijKq7nfrp6hlLF1BR7GZZ99T2k+AWKrenAFsPzaa3C1D/K7C5a2fujEG66ApBrT33I5p4Dq1nOslcgTELsCaEcpUVVG9ICdUinpvXsKAee+P7Mx6+cUcA03PxTAWDL38Wu9xcSDiYErTfg3HOYTcH5GgNMgLXWrqqWbOmgLFK6ApKdLNhuM5ZwCFlEcx1HxhAUKf3cm0BdWbQ+UaoE9AaylT6ryPKOAgW8QdfgNC0wLYNtNZeIJGJbX5S2pqgTPOQfYdzHjCM9pgUREfM+FxicSw3nWKHR+ehJPCMBPT+KKlk5dN/SzrgM0ImAnQwl4TFwFQt+kBRZFwMeZC/UYx6G490MBRaC5dOfAsIgX9MduvgUuZwsZ/3rwIsKeAPZlBxqM5kwlyqAAP5UYN4NvtoCy9C0gn76Vgy1gKLue+tuyquL5JvFysQj59tVtvvGpHrsW4Oe5C1ksz7ViM8LRIu7ZzgZ9a75ZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALzNf7iWlBlN6kWLAAAAAElFTkSuQmCC';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};
  try{ d=e.data?e.data.json():{}; }catch(x){ try{ d={t:'EGY FILTER',b:e.data.text()}; }catch(y){} }
  e.waitUntil((async()=>{
    const all=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const vis=all.filter(c=>c.url.indexOf('app.html')>=0&&c.visibilityState==='visible');
    const ios=/iPhone|iPad|iPod/.test((self.navigator&&self.navigator.userAgent)||'');
    /* a reply on the customer link chat, on the customer's phone: no notification while that link is open in front (the page rings itself); iPhone always shows one */
    if(d.k==='tchat'){
      const tk=String(d.tk||'').replace(/[^A-Za-z0-9]/g,''), mine=all.filter(c=>c.url.indexOf('t.html')>=0&&c.url.indexOf('k='+tk)>=0);
      mine.forEach(c=>c.postMessage({push:d}));
      if(!ios&&mine.some(c=>c.focused&&c.visibilityState==='visible')) return;
      await self.registration.showNotification(d.t||'EGY FILTER',{body:d.b||'',icon:ICON,dir:'rtl',lang:'ar',data:{k:'tchat',tk},tag:'tchat-'+tk,renotify:true,vibrate:[200,100,200]});
      return;
    }
    /* the customer's order link was opened again (o.html) */
    if(d.k==='olink'){
      const tk=String(d.tk||'').replace(/[^A-Za-z0-9]/g,'');
      await self.registration.showNotification(d.t||'EGY FILTER',{body:d.b||'',icon:ICON,dir:'rtl',lang:'ar',data:{k:'olink',tk},tag:'olink-'+tk,renotify:true,vibrate:[200,100,200]});
      return;
    }
    /* the supplier's page (s.html): while it is open in front it shows the line itself; iPhone always shows one */
    if(d.k==='sup'&&!d.u){
      if(!ios&&all.some(c=>c.url.indexOf('s.html')>=0&&c.focused&&c.visibilityState==='visible')) return;
      await self.registration.showNotification(d.t||'EGY FILTER',{body:d.b||'',icon:ICON,dir:'rtl',lang:'ar',data:{k:'supn',g:String(d.g||'n').slice(0,2)},tag:'sup-'+String(d.i||d.ts||''),vibrate:[200,100,200]});
      return;
    }
    /* the open page plays its own sound / shows its own line */
    vis.forEach(c=>c.postMessage({push:d}));
    /* always a system notification too, except for a chat message while the chat page itself is open and focused */
    if(!ios&&!d.f&&d.k==='chat'&&vis.some(c=>c.focused&&/#chat$/.test(c.url))) return;
    const o={body:d.b||'',icon:ICON,dir:'rtl',lang:'ar',data:d,requireInteraction:d.k==='call',vibrate:[200,100,200]};
    if(d.g){ o.tag=d.g; o.renotify=true; }
    await self.registration.showNotification(d.t||'EGY FILTER',o);
  })());
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const d=e.notification.data||{};
  /* customer link chat: bring that link to the front, or open it at the chat */
  if(d.k==='tchat'||d.k==='olink'){
    const tk=String(d.tk||'').replace(/[^A-Za-z0-9]/g,''), pg=d.k==='olink'?'o.html':'t.html';
    e.waitUntil((async()=>{
      const all=await self.clients.matchAll({type:'window',includeUncontrolled:true});
      const c=all.find(x=>x.url.indexOf(pg)>=0&&x.url.indexOf('k='+tk)>=0);
      if(c){ try{ await c.focus(); }catch(x){} return; }
      await self.clients.openWindow(pg+'?k='+tk+(d.k==='tchat'?'&c=1':''));
    })());
    return;
  }
  if(d.k==='supn'){
    e.waitUntil((async()=>{
      const all=await self.clients.matchAll({type:'window',includeUncontrolled:true}), c=all.find(x=>x.url.indexOf('s.html')>=0);
      if(c){ try{ await c.focus(); }catch(x){} c.postMessage({supGo:d.g}); return; }
      await self.clients.openWindow('s.html?g='+d.g);
    })());
    return;
  }
  /* what to open: k kind, i id, u tab, s section, g group; n marks this click so the page opens it once */
  const tgt={k:d.k||'',i:d.i||'',u:d.u||'',s:d.s||'',g:d.g||'',n:Date.now()};
  const enc=o=>{ const b=new TextEncoder().encode(JSON.stringify(o)); let s=''; b.forEach(x=>s+=String.fromCharCode(x)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
  e.waitUntil((async()=>{
    /* left for the page to pick up when it comes to the front (iPhone often delivers neither the message nor the URL) */
    try{ const c=await caches.open('egy-push'); await c.put('pending-open',new Response(JSON.stringify(tgt),{headers:{'Content-Type':'application/json'}})); }catch(x){}
    const all=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const c=all.find(x=>x.url.indexOf('app.html')>=0);
    if(c){ try{ await c.focus(); }catch(x){} c.postMessage({open:tgt,go:d.u||'home',chat:d.k==='chat'?d.g:''}); return; }
    await self.clients.openWindow('app.html?n='+enc(tgt)+(d.u?'#'+d.u:''));
  })());
});
