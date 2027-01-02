mods=open('/tmp/pf/mods.json').read()
H=r'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<title>اعرف قطعة غيارك</title>
<meta name="claude:search" content="Arabic spare parts finder for the Mercedes C-Class W204: pick a model, or type a chassis number or a part number, and see each part's picture, its place in the car on a labelled drawing, the Mercedes number and equivalent brands. White page with navy and gold, made for phones. Also known as an online parts catalogue or part number lookup.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;700&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light;--navy:#10264c;--gold:#efb62f;--dg:#8a5f05;--mut:#56617a;--line:#d9dee8;--soft:#f4f6fa}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:84px}
body{margin:0;background:#fff;color:var(--navy);font:16px/1.6 Alexandria,Tahoma,sans-serif;color-scheme:light;overflow-x:clip}
button,input{font:inherit;color:inherit}button{cursor:pointer}
img{display:block;max-width:100%}
h1,h2,h3,p,ul{margin:0;padding:0}ul{list-style:none}
bdi{white-space:nowrap}
:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.w{max-width:1160px;margin:0 auto;padding:0 16px}
.top{border-bottom:1px solid var(--line)}.top .w{display:flex;align-items:center;justify-content:space-between;gap:12px;height:64px}
.top img{height:38px;width:auto}.top button{background:none;border:0;padding:10px 0;font-weight:700;min-height:44px}
.hero{display:grid;grid-template-columns:1fr 1.1fr;align-items:center;gap:12px}
.hero h1{font-size:clamp(32px,5vw,52px);line-height:1.2;font-weight:700}
.hero p{margin-top:12px;max-width:34ch;color:var(--mut);font-size:17px}
.hero img{width:100%;margin-block:10px}
.band{background:var(--navy);color:#fff;padding:22px 0}
.find{position:relative}
.find label{display:block;font-weight:700;margin-bottom:8px}
.find input{width:100%;height:56px;border:2px solid transparent;border-radius:10px;background:#fff;color:var(--navy);padding:0 16px;font-size:18px}
.find input::placeholder{color:#6a7488;font-size:16px}
.find input:focus{outline:0;border-color:var(--gold)}
.try{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:10px;font-size:15px}
.try button{background:none;border:0;color:#fff;text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:5px;min-height:44px;padding:0 2px}
.sec{padding-block:30px 8px}h2{font-size:24px;line-height:1.35}
.cars{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin:16px 0 30px}
.car{text-align:start;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:block;width:100%}
.car:hover,.tile:hover,.row:hover{border-color:var(--gold)}
.car img{width:100%;aspect-ratio:2/1;object-fit:contain}
.car b{display:block;font-size:19px;margin-top:6px}.car span{display:block;color:var(--mut);font-size:14px}
.bar{position:sticky;top:0;z-index:5;background:#fff;border-bottom:3px solid var(--gold)}
.bar .w{display:flex;align-items:center;gap:12px;height:72px}.bar img{width:96px}
.bar div div{flex:1}.bar b{display:block;font-size:18px;line-height:1.3}.bar span{font-size:13px;color:var(--mut)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:8px 20px;border-radius:10px;border:1px solid var(--navy);background:#fff;color:var(--navy);font-weight:700;text-decoration:none}
.bar .btn{min-height:44px;padding:4px 14px;font-size:14px;flex:none}
.btn.go{background:var(--gold);border-color:var(--gold)}
.sys{margin:26px 0 0}.sys h2{font-size:20px;margin-bottom:12px}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:12px}
.tile{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;justify-content:space-between}
.tile img,.tile i{height:84px;width:100%;object-fit:contain}.tile i{display:grid;place-items:center}
.tile b{font-size:15px;line-height:1.45}.tile span{font-size:13px;color:var(--mut)}
.back{background:none;border:0;padding:0;min-height:48px;font-weight:700;color:var(--dg);text-align:start}
.dw{margin:14px 0 22px}.dw h3{font-size:16px;margin-bottom:6px}
.dw .sc{overflow-x:auto;border:1px solid var(--line);border-radius:12px;padding:8px;background:#fff}
.dr{display:block;width:100%;min-width:720px;max-width:940px;margin:0 auto;height:auto}.dr .k{font-family:Alexandria;font-weight:700;fill:#10264c;text-anchor:middle}.dr .n{font-family:Alexandria;font-weight:500;fill:#10264c;text-anchor:middle}
.dr[viewBox^="0 0 480"],.dr[viewBox^="0 8 500"]{min-width:0;max-width:560px;margin:0 auto}
.dr .hit{cursor:pointer}.dr .me{fill:#efb62f!important}
.acl{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;padding:8px}.acl i{display:inline-block;width:28px;height:9px;border-radius:5px;margin-inline-end:6px}.acl{position:sticky;inset-inline-start:0;max-width:min(940px,calc(100vw - 50px));margin:0 auto}
.hint{font-size:14px;color:var(--mut);margin:6px 0 0}.wide{display:none}
.rows{display:grid;gap:10px;margin:14px 0 34px;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr))}
.row{display:grid;grid-template-columns:92px 1fr;gap:14px;align-items:center;text-align:start;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 12px;width:100%}
.row img{width:92px;height:76px;object-fit:contain}.row i{width:92px;height:76px;display:grid;place-items:center}
.row b{display:block;line-height:1.45}.row em{font-style:normal;font-weight:700;color:var(--dg);display:block}.row span{display:block;font-size:14px;color:var(--mut);line-height:1.5}
.nop{background:var(--soft);border-radius:8px;color:var(--mut);font-size:13px;font-style:normal;text-align:center;line-height:1.4}
.part{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:start;margin:6px 0 20px}
.ph{border:1px solid var(--line);border-radius:14px;padding:18px;display:grid;place-items:center;height:360px}.ph img{max-height:322px;max-width:100%;width:auto;object-fit:contain}.ph .nop{width:100%;height:100%;display:grid;place-items:center;font-size:16px}
.part h2{font-size:28px}.part .sp{color:var(--mut);margin-top:4px}
.num{margin-top:16px}.num>span{font-size:14px;color:var(--mut)}
.num div{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px}.num strong{font-size:clamp(23px,4vw,30px);line-height:1.5}.num button{min-height:44px;padding:4px 14px}
.chk{margin-top:12px;border:1px solid var(--gold);border-radius:10px;padding:10px 14px;font-size:15px}
.act{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.act p{width:100%;font-size:14px;color:var(--mut)}
.alt{width:100%;border-collapse:collapse;margin:10px 0 0}.alt td{border-bottom:1px solid var(--line);padding:9px 4px}.alt td:last-child{text-align:end;font-weight:700}
.two{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-bottom:26px}.two h3{font-size:18px}
.fit li{border-bottom:1px solid var(--line);padding:9px 4px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.fit span{color:var(--mut);font-size:14px}
.msg{border:1px solid var(--line);border-radius:12px;padding:18px;margin:16px 0 30px}.msg p+p{margin-top:6px;color:var(--mut)}
footer{border-top:1px solid var(--line);margin-top:30px;padding:20px 0 40px;font-size:14px;color:var(--mut)}footer p+p{margin-top:4px}
@media(max-width:760px){.hero{grid-template-columns:1fr;padding-top:18px}.hero img{margin:0}.part,.two{grid-template-columns:1fr;gap:18px}.ph{height:280px}.ph img{max-height:242px}.wide{display:block}
.cars{grid-template-columns:1fr;gap:10px}.car{display:grid;grid-template-columns:112px 1fr;gap:0 14px;align-items:center}.car img{width:112px;grid-row:1/4}.car b{margin:0;font-size:17px}
.tiles{grid-template-columns:1fr 1fr}.bar img{width:72px}.bar .eng{display:none}.bar b{font-size:16px}.bar .w{gap:10px}}
@media(prefers-reduced-motion:no-preference){.car,.tile,.row{transition:border-color .15s}}
</style></head><body>
<header class="top"><div class="w"><img src="logo.png" alt="EGY FILTER"><button id="home">كل العربيات</button></div></header>
<main id="app"><div class="w sec"><h1>اعرف قطعة غيارك</h1><p>بنحمّل القطع…</p></div></main>
<footer><div class="w"><p>نسخة تجربة على مرسيدس C-Class W204 بنزين بس.</p><p>قبل الطلب طابق رقم القطعة بالرقم المكتوب على القديمة أو برقم الشاسيه.</p></div></footer>
<script>
{
const MODELS=__MODS__;
const SYSTEMS=[['الصيانة',['الفلاتر','الزيوت والسوائل','البوجيهات والمباين','السير والشدّاد والكاتينة']],['الفرامل',['الفرامل','الكاليبرات والماستر والباكم']],['العفشة والدركسيون',['المقصات','المساعدين والبطاحات','السوست وطلمبة الباور','الدركسيون والبارات وتيش الميزان','البلي والكبالن والكردان','القواعد والجلب والكاوتش']],['الموتور',['الجوانات','الأويل سيل','الحساسات','الرشاشات والهوا','بلوف الموتور وخراطيم الهوا','طلمبة الزيت وبكرة الكرنك وتروس الكامات','الموتور من جوّه']],['التكييف والتبريد',['التكييف','مواسير التكييف','هوا التكييف والدفاية','التبريد','دورة المياه والخراطيم']],['البنزين والشكمان والفتيس',['البنزين','الشكمان','الدبرياج والفتيس']],['الكهربا والنور',['اللمبات','الكهربا','الكونتاكت والمفاتيح والمسّاحات','المسّاحات']],['البودي',['الكشافات والمرايات','الأبواب والكبوت والشنطة']]];
const GROUPS=SYSTEMS.flatMap(s=>s[1]);
const WA='201141127461',app=document.getElementById('app');
let PARTS=[],draws={},query='';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// latin numbers and codes keep their own direction inside Arabic text
const mix=s=>esc(s).replace(/(?:&#\d+;)|[A-Za-z0-9][A-Za-z0-9.,\/×\- ]*[A-Za-z0-9]|[A-Za-z0-9]/g,m=>m[0]=='&'?m:'<bdi dir="ltr">'+m+'</bdi>');
const ltr=s=>'<bdi dir="ltr">'+esc(s)+'</bdi>';
const code=s=>String(s).toUpperCase().replace(/[^A-Z0-9]/g,'');
const ar=s=>String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/هواء/g,'هوا').replace(/كهرباء/g,'كهربا');
const digits=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const model=n=>MODELS.find(m=>m.n==n);
const key=p=>`data-k="${GROUPS.indexOf(p.g)}:${p.im}"`;
const pic=p=>p.im?`<img ${key(p)} alt="${esc(p.n)}">`:`<i class="nop">من غير صورة</i>`;
const row=(p,n)=>`<button class="row" data-go="m${n}-p${p.i}">${pic(p)}<div><b>${mix(p.n)}</b>${p.o.length?`<em>${ltr(p.o[0])}${p.o.length>1?' <small>و'+(p.o.length-1)+' كمان</small>':''}</em>`:''}${p.s?`<span>${mix(p.s)}</span>`:''}</div></button>`;
const carCard=m=>`<button class="car" data-go="m${m.n}"><img data-k="c:${m.n}" alt=""><b>${ltr(m.t)}</b><span>${ltr(m.y)}</span><span>شاسيه ${ltr(m.ch.join(' / '))}، موتور ${ltr(m.e)}</span></button>`;
const go=h=>{location.hash=h};
// pictures sit in one file per section (img/<section>.json, name to data: URI) and load when they come into view
const packs={},pack=k=>packs[k]??=fetch(`img/${k}.json`).then(r=>r.json()).catch(()=>{delete packs[k];return{}});
const show=async e=>{const[k,f]=e.dataset.k.split(':'),u=(await pack(k))[f];if(!u)return;if(e.tagName=='image')e.setAttribute('href',u);else e.src=u};
const eye=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){eye.unobserve(x.target);show(x.target)}}),{rootMargin:'300px'});
new MutationObserver(()=>app.querySelectorAll('[data-k]:not([data-on])').forEach(e=>{e.dataset.on=1;eye.observe(e)})).observe(app,{childList:true,subtree:true});
const searchBox=(n,lab,ph)=>`<div class="find"><label for="q">${lab}</label><input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="${ph}" value="${esc(query)}"></div>`;

// what did the person type: a chassis number, a part number or a name
function understand(raw){
  const t=digits(raw).trim(),c=code(t);
  if(!t)return{kind:'none'};
  if(/^[A-HJ-NPR-Z0-9]{17}$/.test(c)&&/[A-Z]{2}/.test(c.slice(0,3)))return{kind:'vin',body:c.slice(3,9)};
  if(/^204\.?\d{3}$/.test(t.replace(/\s/g,'')))return{kind:'vin',body:c};
  if(/[A-Za-z]{2}\w(\d{6})\w{1,7}$/.test(c)&&c.length>=10&&/^W/.test(c)&&c.slice(3,6)=='204')return{kind:'vin',body:c.slice(3,9)};
  if(c.length>=4&&/\d{3}/.test(c)&&!/[\u0600-\u06FF]/.test(t))return{kind:'num',c};
  return{kind:'name',t:ar(t)};
}
function byNumber(c,list){
  return list.map(p=>{let s=0;
    for(const o of p.o){const k=code(o);if(k==c||k=='A'+c)s=3;else if(c.length>=5&&k.includes(c))s=Math.max(s,2)}
    for(const[b,x]of p.a){const k=code(x);if(k==c||code(b+x)==c)s=Math.max(s,3);else if(c.length>=5&&k.includes(c))s=Math.max(s,1)}
    return[s,p]}).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
function byName(t,list){
  const ws=t.split(/\s+/).map(w=>w.replace(/^ال/,'')).filter(Boolean);
  return list.map(p=>{const n=ar(p.n),all=n+' '+ar(p.g+' '+p.s);if(!ws.every(w=>all.includes(w)))return[0,p];return[ws.every(w=>n.includes(w))?2:1,p]}).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
const many=(k,one,two,few)=>k==1?one:k==2?two:k<=10?k+' '+few:k+' '+one;
function results(n){
  const u=understand(query);if(u.kind=='none')return'';
  if(u.kind=='vin'){
    const b=u.body,f=b.slice(0,3)+'.'+b.slice(3),ms=MODELS.filter(m=>m.ch.includes(f));
    if(ms.length)return`<h2>الشاسيه ${ltr(f)}: ${ms.length>1?'اختار حسب سنة عربيتك':'دي عربيتك'}</h2><div class="cars">${ms.map(carCard).join('')}</div>`;
    return`<div class="msg"><p><b>${b.startsWith('204')?'الشاسيه '+ltr(f)+' مش من الموديلات اللي في التجربة.':'الرقم ده مش لعربية C-Class W204.'}</b></p><p>التجربة فيها 15 موديل بنزين سيدان. اختار عربيتك من القايمة لو موجودة.</p></div>`;
  }
  const list=n?PARTS.filter(p=>p.w.includes(n)):PARTS;
  let r=u.kind=='num'?byNumber(u.c,list):byName(u.t,list),note='';
  if(!r.length&&n&&u.kind=='num'&&(r=byNumber(u.c,PARTS)).length)note=`<div class="msg"><p><b>الرقم ده مش لعربيتك ${ltr(model(n).t)}.</b></p><p>لقيناه في موديلات تانية من الـ${ltr('W204')}:</p></div>`;
  if(!r.length)return`<div class="msg"><p><b>مالقيناش «${esc(query)}».</b></p><p>جرّب اسم أقصر زي «تيل» أو «حساس»، أو اكتب رقم القطعة من غير مسافات.</p></div>`;
  const shown=r.slice(0,40);
  return`${note}<h2>${(r.length==1?'قطعة واحدة':many(r.length,'قطعة','قطعتين','قطع'))}${n&&!note?' لعربيتك':''}</h2>${r.length>40?'<p class="hint">دي أول 40. زوّد كلمة عشان تقرّب النتيجة.</p>':''}${!n&&u.kind=='name'?'<p class="hint">اختار عربيتك الأول عشان يظهرلك رقمها هي بس.</p>':''}<div class="rows">${shown.map(p=>{const k=n&&p.w.includes(n)?n:p.w[0];return n&&!note?row(p,k):row(p,k).replace(/<\/div><\/button>$/,`<span>لـ ${p.w.length==15?'كل موديلات W204':p.w.slice(0,3).map(i=>ltr(model(i).t)).join('، ')+(p.w.length>3?' و'+(p.w.length-3)+' كمان':'')}</span></div></button>`)}).join('')}</div>`;
}
function listen(n,rest){
  const q=document.getElementById('q'),out=document.getElementById('res'),other=document.getElementById('rest');
  const f=()=>{query=q.value;out.innerHTML=results(n);other.hidden=!!out.innerHTML};
  q.addEventListener('input',f);q.addEventListener('keydown',e=>{if(e.key=='Enter'){q.blur();if(out.innerHTML)out.scrollIntoView({block:'start'})}});
  f();return f;
}
function home(){
  app.innerHTML=`<div class="w hero"><div><h1>اعرف قطعة غيارك</h1><p>اختار عربيتك تشوف كل قطعة بصورتها ومكانها ورقمها.</p></div><img data-k="c:6" alt="مرسيدس C-Class W204"></div>
  <div class="band"><div class="w">${searchBox(0,'عندك رقم؟','رقم الشاسيه أو رقم القطعة أو اسمها')}<div class="try"><span style="line-height:44px">جرّب:</span>${['204.049','A271 016 03 20','HU 514 y','تيل الفرامل'].map(x=>`<button data-q="${x}">${mix(x)}</button>`).join('')}</div></div></div>
  <div class="w sec"><div id="res"></div><div id="rest"><h2>اختار عربيتك</h2><div class="cars">${MODELS.map(carCard).join('')}</div></div></div>`;
  listen(0);
}
const bar=m=>`<div class="bar"><div class="w"><img data-k="c:${m.n}" alt=""><div><b>${ltr(m.t)}</b><span>${ltr(m.y)}</span> <span class="eng">${ltr(m.e)}</span></div><button class="btn" data-go="top">غيّر العربية</button></div></div>`;
function carPage(n){
  const m=model(n),mine=PARTS.filter(p=>p.w.includes(n));
  app.innerHTML=bar(m)+`<div class="band"><div class="w">${searchBox(n,'دوّر في قطع عربيتك','مثال: طرمبة المياه')}</div></div><div class="w"><div class="sec" style="padding-block:0"><div id="res" style="padding-top:20px"></div></div><div id="rest">${SYSTEMS.map(([s,gs])=>{const t=gs.map(g=>[g,mine.filter(p=>p.g==g)]).filter(x=>x[1].length);return t.length?`<section class="sys"><h2>${s}</h2><div class="tiles">${t.map(([g,ps])=>{const im=ps.find(p=>p.im);return`<button class="tile" data-go="m${n}-g${GROUPS.indexOf(g)}">${im?`<img data-k="t:${GROUPS.indexOf(g)}" alt="">`:`<i class="nop">${ltr(ps.map(p=>p.s.match(/\d+W-\d+/)).find(Boolean)?.[0]||'')}</i>`}<b>${mix(g)}</b><span>${g=='الزيوت والسوائل'?many(ps.length,'نوع','نوعين','أنواع'):many(ps.length,'قطعة','قطعتين','قطع')}</span></button>`}).join('')}</div></section>`:''}).join('')}</div></div>`;
  listen(n);
}
async function loadDraws(n){if(!draws[n])draws[n]=await(await fetch(`data/m${n}.json`)).json();return draws[n]}
const inDraw=(d,p)=>{const t=code(d.h.replace(/<(?!text|\/text)[^>]+>/g,''));return p.o.some(o=>t.includes(code(o)))};
const drawHTML=d=>`<div class="dw"><h3>${mix(d.t)}</h3><div class="sc" tabindex="0" role="group" aria-label="${esc(d.t)}">${d.h.replace(/href="(d\/[^"]+)"/g,(x,f)=>`data-k="${GROUPS.indexOf(d.g[0])}:${f}"`)}</div></div>`;
// every code on a drawing opens its part; the open part's own code turns gold
function wire(n,me){
  const mine=PARTS.filter(p=>p.w.includes(n));
  app.querySelectorAll('.dr text.k').forEach(t=>{
    const c=code(t.textContent);if(c.length<5)return;
    const p=mine.find(p=>p.o.some(o=>code(o)==c))||mine.find(p=>p.a.some(([b,x])=>code(b+x)==c||code(x)==c));if(!p)return;
    const box=t.previousElementSibling,nm=t.nextElementSibling,els=[t];if(box?.tagName=='rect')els.push(box);if(nm?.classList.contains('n'))els.push(nm);
    if(me&&(p.i==me.i||me.o.some(o=>code(o)==c))){if(els[1]?.tagName=='rect'){els[1].classList.add('me');const s=t.closest('.sc');requestAnimationFrame(()=>{const a=els[1].getBoundingClientRect(),b=s.getBoundingClientRect();if(s.scrollWidth>s.clientWidth)s.scrollLeft+=a.left+a.width/2-b.left-b.width/2})}return}
    els.forEach(e=>{e.classList.add('hit');e.addEventListener('click',()=>go(`m${n}-p${p.i}`))});
    t.setAttribute('tabindex','0');t.setAttribute('role','link');t.addEventListener('keydown',e=>{if(e.key=='Enter')go(`m${n}-p${p.i}`)});
  });
  if(!me)app.querySelectorAll('.sc').forEach(s=>{if(s.scrollWidth>s.clientWidth)s.scrollLeft=-(s.scrollWidth-s.clientWidth)/2});
}
async function groupPage(n,gi){
  const m=model(n),g=GROUPS[gi],ps=PARTS.filter(p=>p.g==g&&p.w.includes(n));
  app.innerHTML=bar(m)+`<div class="w"><button class="back" data-go="m${n}">كل أقسام العربية</button><h2>${mix(g)}</h2><div id="dr"></div><div class="rows">${ps.map(p=>row(p,n)).join('')}</div></div>`;
  const here=location.hash;try{
    const ds=(await loadDraws(n)).filter(d=>d.g.includes(g)).sort((a,b)=>a.g.indexOf(g)-b.g.indexOf(g));if(location.hash!=here)return;
    if(ds.length){document.getElementById('dr').innerHTML='<p class="hint">دوس على أي رقم في الرسمة يفتحلك القطعة.</p><p class="hint wide">اسحب الرسمة يمين وشمال تشوفها كلها.</p>'+ds.map(drawHTML).join('');wire(n)}
  }catch(e){document.getElementById('dr').innerHTML='<p class="hint">الرسمة ماتحمّلتش. القطع كلها تحت.</p>'}
}
async function partPage(n,i){
  const m=model(n),p=PARTS[i];if(!p)return home();if(!p.w.includes(n))return location.replace(`#m${p.w[0]}-p${i}`);
  const ask=`السلام عليكم، عايز أسأل عن ${p.n}${p.o.length?'، رقم '+p.o.join(' / '):''}، لعربية مرسيدس C-Class W204 ${m.t} (${m.y})`;
  app.innerHTML=bar(m)+`<div class="w"><button class="back" data-go="m${n}-g${GROUPS.indexOf(p.g)}">${mix(p.g)}</button><div class="part"><div class="ph">${p.im?`<img ${key(p)} alt="${esc(p.n)}">`:'<div class="nop">لسه مافيش صورة للقطعة دي</div>'}</div><div><h2>${mix(p.n)}</h2>${p.s?`<p class="sp">${mix(p.s)}</p>`:''}
  ${p.o.length?`<div class="num"><span>رقم مرسيدس</span>${p.o.map(o=>`<div><strong>${ltr(o)}</strong><button class="btn" data-copy="${esc(o)}">انسخ الرقم</button></div>`).join('')}</div>`:p.g=='الزيوت والسوائل'?'':'<div class="chk">لسه مالقيناش رقم مرسيدس للقطعة دي. ابعتلنا رقم الشاسيه ونأكدهولك.</div>'}
  ${p.c?'<div class="chk"><b>للتأكيد:</b> قارن الرقم بالمكتوب على القطعة القديمة أو برقم الشاسيه قبل ما تشتري.</div>':''}
  <div class="act">${p.shop?`<p><b style="font-size:20px;color:var(--navy)">متوفر عندنا: ${p.shop[1]} جنيه</b>، ماركة ${ltr(p.shop[2])}</p><a class="btn go" href="${p.shop[0]}" target="_blank" rel="noopener">اطلبه من الموقع</a>`:''}<a class="btn ${p.shop?'':'go'}" href="https://wa.me/${WA}?text=${encodeURIComponent(ask)}" target="_blank" rel="noopener">اسأل عن القطعة واتساب</a><p>أو كلّمنا على ${ltr('01141127461')}</p></div></div></div>
  <div id="dr"></div><div class="two">${p.a.length?`<div><h3>${p.g=='الزيوت والسوائل'?'أنواع مناسبة':'البدايل'}</h3><table class="alt">${p.a.map(([b,x])=>`<tr><td>${ltr(b)}</td><td>${ltr(x)}</td></tr>`).join('')}</table></div>`:''}<div><h3>بتركب على</h3><ul class="fit">${p.w.map(k=>model(k)).map(k=>`<li><b>${ltr(k.t)}</b><span>${ltr(k.y)}</span></li>`).join('')}</ul></div></div></div>`;
  const here=location.hash;if(p.o.length)try{const ds=(await loadDraws(n)).filter(d=>inDraw(d,p));if(location.hash!=here||!ds.length)return;document.getElementById('dr').innerHTML='<h3 style="font-size:18px">مكانها في العربية</h3>'+ds.slice(0,2).map(drawHTML).join('');wire(n,p)}catch(e){}
}
let last='';
function route(){
  const h=decodeURIComponent(location.hash.slice(1)),a=h.match(/^m(\d+)(?:-([gp])(\d+))?$/);
  const back=a&&!a[2]&&last.startsWith(h+'-');if(!back)query=a&&a[2]?query:'';last=h;
  if(!a||!model(+a[1]))home();else if(!a[2])carPage(+a[1]);else if(a[2]=='g'&&GROUPS[a[3]])groupPage(+a[1],+a[3]);else partPage(+a[1],+a[3]);
  scrollTo(0,0);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-go],[data-q],[data-copy]');if(!b)return;
  if(b.dataset.go)go(b.dataset.go);
  else if(b.dataset.q){const q=document.getElementById('q');q.value=b.dataset.q;q.dispatchEvent(new Event('input'));document.getElementById('res').scrollIntoView({block:'start',behavior:'smooth'})}
  else navigator.clipboard.writeText(b.dataset.copy).then(()=>{b.textContent='اتنسخ'},()=>{b.textContent='انسخه بإيدك'}).then(()=>setTimeout(()=>{b.textContent='انسخ الرقم'},1800));
});
document.getElementById('home').addEventListener('click',()=>go('top'));
addEventListener('hashchange',route);
fetch('data/parts.json').then(r=>r.json()).then(d=>{PARTS=d;route()}).catch(()=>{app.innerHTML='<div class="w"><div class="msg"><p><b>القطع ماتحمّلتش.</b></p><p>اقفل الصفحة وافتحها تاني.</p></div></div>'});
}
</script></body></html>'''
open('/tmp/pf/site/index.html','w').write(H.replace('__MODS__',mods))
