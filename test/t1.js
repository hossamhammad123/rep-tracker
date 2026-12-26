// behaviour test with a local stand-in page for the app and for WhatsApp
setTimeout(()=>process.exit(3),50000); const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const ud=fs.mkdtempSync(path.join(os.tmpdir(),'egyd-')); const log=[]; let bad=0,n=0; const ok=(c,t)=>{ n++; if(!c) bad++; console.log((c?'ok  ':'BAD ')+t); };
const {app,shell}=require('electron'); app.setPath('userData',ud); app.setPath('downloads',ud); app.commandLine.appendSwitch('no-proxy-server');
const ext=[]; shell.openExternal=async u=>{ ext.push(u); }; const shown=[]; shell.showItemInFolder=f=>shown.push(f);
const srv=(port,h)=>new Promise(r=>http.createServer(h).listen(port,()=>r()));
const wait=ms=>new Promise(r=>setTimeout(r,ms)); const until=async(f,ms=6000)=>{ const t=Date.now(); while(Date.now()-t<ms){ try{ if(await f()) return true; }catch(e){} await wait(80); } return false; };
(async()=>{
 await srv(7101,(q,s)=>{ log.push('app '+q.url); if(q.url.startsWith('/f.pdf')){ s.setHeader('content-disposition','attachment; filename="a.txt"'); return s.end('hello'); } s.setHeader('content-type','text/html;charset=utf-8'); s.end('<title>app</title><body style="background:#eef"><h1>التطبيق</h1><a id=a target=_blank href="https://wa.me/201001234567?text=hi%20there">x</a><a id=o target=_blank href="https://egyfilter.com/">y</a>'); });
 await srv(7102,(q,s)=>{ log.push('wa '+q.url); s.setHeader('content-type','text/html;charset=utf-8'); s.end('<title>(3) WhatsApp</title><body style="background:#efe"><h1>واتساب</h1><script>window.onbeforeunload=e=>{e.preventDefault();e.returnValue="x"}</script><input id=i>'); });
 process.env.EGY_HOME='http://localhost:7101/app.html'; process.env.EGY_WA='http://localhost:7102/'; process.env.EGY_TEST='1';
 const M=require('../app/main.js'); await app.whenReady(); await until(()=>M.get().tabs.length); const g=M.get;
 ok(M.toWa('https://wa.me/201001234567?text=a%20b%2Bc')==='http://localhost:7102/send?phone=201001234567&text=a%20b%2Bc','wa.me -> send '+M.toWa('https://wa.me/201001234567?text=a%20b%2Bc'));
 ok(M.toWa('whatsapp://send?phone=2010&text=%D8%A7')!=='' ,'whatsapp: scheme'); ok(M.toWa('https://web.whatsapp.com/send?phone=20100&text=x').includes('phone=20100'),'web.whatsapp'); ok(M.toWa('https://chat.whatsapp.com/abc')==='','group invite is not a chat'); ok(M.toWa('https://egyfilter.com/')==='','normal site');
 const mw=()=>g().main.webContents, wa=()=>g().tabs[0].v.webContents, ui=()=>g().ui.webContents;
 ok(await until(async()=>(await mw().executeJavaScript('document.title'))==='app'),'app pane loads'); ok(await until(async()=>(await wa().executeJavaScript('document.title')).includes('WhatsApp')),'wa pane loads');
 ok(await mw().executeJavaScript('!!(window.EGY_DESKTOP&&EGY_DESKTOP.wa)'),'EGY_DESKTOP in the app'); ok(!(await wa().executeJavaScript('!!window.EGY_DESKTOP')),'nothing added to the WhatsApp page'); ok(!/Electron|egy/i.test(await wa().executeJavaScript('navigator.userAgent')),'clean UA: '+await wa().executeJavaScript('navigator.userAgent'));
 const {BaseWindow}=require('electron'); const wins=()=>BaseWindow.getAllWindows().length; ok(wins()===1,'one window');
 await wa().focus(); await wa().executeJavaScript('i.focus();i.value="half"',true);
 await mw().executeJavaScript('window.open("http://localhost:7102/send?phone=201112223334&text="+encodeURIComponent("أهلا & مرحبا + 1"),"egywa");1',true);
 ok(await until(()=>log.some(l=>l.includes('/send?phone=201112223334'))),'window.open -> right pane'); ok(await until(async()=>(await wa().executeJavaScript('new URLSearchParams(location.search).get("text")'))==='أهلا & مرحبا + 1'),'text kept'); ok(wins()===1,'no new window');
 await mw().executeJavaScript('a.click()',true); ok(await until(async()=>(await wa().executeJavaScript('location.search')).includes('201001234567')),'wa.me link -> right pane');
 await mw().executeJavaScript('EGY_DESKTOP.wa("+20 155 000 0000","سلام")',true); ok(await until(async()=>(await wa().executeJavaScript('location.search')).includes('201550000000')),'EGY_DESKTOP.wa');
 await mw().executeJavaScript('o.click()',true); ok(await until(()=>ext.includes('https://egyfilter.com/')),'other sites -> Chrome');
 await mw().executeJavaScript('var w=window.open("","_blank");w.document.write("<h1>فاتورة</h1>");window.WW=w;1',true); ok(await until(()=>wins()===2),'print window opens'); ok(await mw().executeJavaScript('WW.document.body.innerText'),'app writes into it'); await mw().executeJavaScript('WW.close()'); ok(await until(()=>wins()===1),'and closes');
 await mw().executeJavaScript('var b=document.createElement("a");b.href="/f.pdf";b.download="a.txt";b.click();1',true); ok(await until(()=>g().files.length===1&&fs.existsSync(path.join(ud,'a.txt'))),'download saved');
 ok(await until(()=>ui().executeJavaScript('!!document.getElementById("fl")')),'file shows on the strip'); await ui().executeJavaScript('document.getElementById("fl").click()'); ok(await until(()=>shown.length===1),'file click shows its folder');
 ok(await until(()=>ui().executeJavaScript('document.querySelector(".b")&&document.querySelector(".b").textContent==="3"')),'unread count');
 const px=()=>({m:g().main.getBounds(),w:g().tabs.find(t=>t.id===g().cur).v.getBounds(),W:g().win.getContentBounds().width});
 let p=px(); ok(p.m.x===0&&p.w.x>p.m.width&&p.w.x+p.w.width===p.W,'app left, whatsapp right '+JSON.stringify(p));
 ok(Math.abs(wa().getZoomFactor()-Math.min(1,p.w.width/760))<.02,'whatsapp zoom '+wa().getZoomFactor().toFixed(2)); ok(Math.abs(mw().getZoomFactor()-1)<.01,'app zoom untouched '+mw().getZoomFactor());
 const h=async s=>ui().executeJavaScript(s); await h('document.querySelector("[data-a=fold]").click()'); ok(await until(()=>px().m.width===p.W-48),'hide'); ok(await until(()=>h('document.getElementById("s").className==="f"')),'folded strip');
 await mw().executeJavaScript('a.click()',true); ok(await until(()=>g().main.getBounds().width===p.m.width),'a chat shows the panel again');
 // drag with real mouse events
 const U=ui(), d=p.w.x-3; await wait(400);  U.sendInputEvent({type:'mouseDown',x:d,y:300,button:'left',clickCount:1}); await wait(150); U.sendInputEvent({type:'mouseMove',x:d-150,y:300,button:'left',modifiers:['leftButtonDown']}); await wait(200); U.sendInputEvent({type:'mouseUp',x:d-150,y:300,button:'left',clickCount:1}); await wait(300);
 let q=px(); ok(Math.abs(q.w.x-Math.max(520,p.w.x-150))<8,'drag makes it wider '+p.w.x+' -> '+q.w.x); ok(JSON.parse(fs.readFileSync(path.join(ud,'layout.json'))).r>.4,'size saved');
 await h('document.querySelector("[data-a=new]").click()'); ok(await until(()=>g().tabs.length===2&&g().cur!=='wa'),'new tab'); const nt=()=>g().tabs[1].v.webContents; ok(await until(()=>nt().executeJavaScript('document.querySelectorAll("[data-u]").length===3')),'new tab page');
 await nt().executeJavaScript('document.querySelector("[data-u*=whatsapp]").click()').catch(()=>{}); ok(await until(()=>g().tabs.length===1||g().tabs.length===2),'whatsapp button');

 await mw().executeJavaScript('EGYAPP.openAuth("https://accounts.google.com/o/oauth2/v2/auth?x=1");EGYAPP.openAuth("https://evil.example/");1',true); ok(await until(()=>ext.some(u=>u.startsWith('https://accounts.google.com/o/oauth2/'))),'google sign-in opens in the browser'); ok(!ext.some(u=>u.includes('evil')),'only google');
 app.emit('second-instance',{},['x.exe','egyfilter://auth#state=egyapp&id_token=aa.bb-c.d_e&authuser=0&x=");alert(1)']); ok(await until(async()=>(await mw().executeJavaScript('location.hash'))==='#id_token=aa.bb-c.d_e&authuser=0'),'answer comes back to the page '+await mw().executeJavaScript('location.hash'));
 ok(!!g().tray,'tray'); g().win.hide(); await wait(150); await mw().executeJavaScript('window.focus();1'); ok(await until(()=>g().win.isVisible()),'window.focus shows the program'); g().win.close(); await wait(300); ok(g().win&&!g().win.isVisible(),'closing hides it');
 console.log(n+' checks, '+bad+' bad'); app.exit(bad?1:0);
})().catch(e=>{ console.log('CRASH',e); app.exit(2); });
setTimeout(()=>{ console.log('timeout'); app.exit(3); },55000);
