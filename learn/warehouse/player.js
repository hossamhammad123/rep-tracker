{
const $=i=>document.getElementById(i), el=(t,c,x)=>{const e=document.createElement(t); if(c)e.className=c; if(x!=null)e.textContent=x; return e;};
// Per-role texts: the manager's page sets window.CFG in its data.js; these are the rep's.
const C={key:'egyTrainRep2',name:'دليل مسئول المبيعات',groups:[[0,'يوم شغل كامل'],[8,'باقي صفحات التطبيق']],ext:'jpg',splash:{title:'يومك على التطبيق',end:'كل يوم، بالترتيب',fin:'انت جاهز'},steps:['سجّل حضورك','سجّل كل زيارة ونتيجتها','اعمل عرض السعر وتابعه','سجّل التحصيل في ساعته','سجّل انصرافك'],recap:7,
 ask:['أبعت قائمة أسعار إزاي؟','العميل رفض العرض، أعمل إيه؟','أسجّل بنزين فين؟','ليه عمولتي قليلة؟','أعدّل فاتورة؟','أطلب سلفة إزاي؟'],...window.CFG};
const KEY=C.key; let S={k:0,done:[]}; try{ S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}; }catch(e){}
const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} };
let k=Math.min(Math.max(0,S.k|0),BEATS.length-1), on=false, el0=0, last=0, muted=false, started=false;
const au=new Audio(); au.preload='auto';
const secs=b=>b.v&&!muted&&au.duration>0&&isFinite(au.duration)?au.duration+.8:read(b);
const read=b=>Math.max(6,(b.t.length+b.x.length)/13);
SECTIONS.forEach((s,i)=>{ const b=el('button','',s); b.onclick=()=>go(BEATS.findIndex(x=>x.s===i),true); $('chips').append(b); });
{ const box=$('tocl'); SECTIONS.forEach((s,i)=>{ const g=C.groups.find(x=>x[0]===i); if(g) box.append(el('h3','',g[1])); const d=el('details'), l=BEATS.filter(b=>b.s===i); d.name='toc'; d.append(el('summary','',`${i+1}. ${s} (${l.length})`)); l.forEach(b=>{ const x=el('button','',b.t); x.onclick=()=>{ $('toc').hidden=true; go(BEATS.indexOf(b),true); }; d.append(x); }); box.append(d); }); }
$('menu').onclick=()=>{ setOn(false); $('toc').hidden=false; }; $('tocx').onclick=()=>{ $('toc').hidden=true; };
const inSec=b=>BEATS.filter(x=>x.s===b.s&&(b.s>=0||x===b));
let low=false; // a ring taller than the window: show its top first, then its bottom half way through
function place(b){ const im=$('im'), ph=$('ph'), z=ph.clientWidth/480, H=ph.clientHeight, full=im.naturalHeight/im.naturalWidth*ph.clientWidth||1000*z;
 let [x,y,w,h]=BOX[b.img][b.r]; if(x<2){w+=x-2;x=2} w=Math.min(w,478-x);
 const tall=h*z>H-16, off=Math.max(0,Math.min(full-H,tall?(low?(y+h)*z-H+12:y*z-12):(y+h/2)*z-H/2)); $('pan').style.transform=`translateY(${-off}px)`;
 Object.assign($('ring').style,{left:x*z-4+'px',top:y*z-4+'px',width:w*z+8+'px',height:h*z+8+'px'}); }
function draw(){ const b=BEATS[k], L=inSec(b);
 $('where').textContent=b.s<0?C.name:`${b.s+1}. ${SECTIONS[b.s]}`;
 [...$('chips').children].forEach((c,i)=>{ c.classList.toggle('on',i===b.s); c.classList.toggle('done',S.done.includes(i)); if(i===b.s){ const p=$('chips'); p.scrollTo({left:c.offsetLeft-p.clientWidth/2+c.clientWidth/2,behavior:'smooth'}); } });
 $('bar').replaceChildren(...L.map(x=>{ const i=el('i'),f=el('b'); f.style.width=BEATS.indexOf(x)<k?'100%':'0'; i.append(f); if(x===b) i.id='cur'; return i; }));
 const sp=$('splash'); sp.hidden=!!b.img; sp.className=b.id==='end'?'end':''; $('pan').hidden=!b.img;
 if(!b.img){ const lg=el('img'); lg.src='logo.png'; lg.alt=''; const h=el('h1','',C.splash[b.id]||C.splash.title); sp.replaceChildren(lg,h);
  if(b.id==='end'){ const o=el('ol'); C.steps.forEach((t,i)=>o.append(el('li','',`${i+1}. ${t}`))); sp.append(o); } }
 else { const im=$('im'), src=`shots/${b.img}.${C.ext}`; if(im.getAttribute('src')!==src){ im.src=src; im.alt='شاشة '+b.t; im.onload=()=>place(BEATS[k].img?BEATS[k]:b); } if(im.complete&&im.naturalWidth) place(b); }
 $('cap').textContent=b.t; $('exp').textContent=b.x; $('txt').scrollTop=0; $('prev').disabled=k===0; $('next').disabled=k===BEATS.length-1;
 const n=BEATS[k+1]; if(n&&n.img){ new Image().src=`shots/${n.img}.${C.ext}`; }
 if(n&&n.v&&on&&!muted) fetch(`v/${n.id}.mp3`).catch(()=>{}); }
function sound(){ const b=BEATS[k]; au.pause(); if(b.v){ if(!au.src.endsWith('/'+b.id+'.mp3')) au.src=`v/${b.id}.mp3`; au.currentTime=0; if(on&&!muted) au.play().catch(()=>{}); } }
function btn(){ $('play').textContent=on?'إيقاف':started?(k===BEATS.length-1?'من الأول':'كمّل'):k?'كمّل':'ابدأ'; }
function setOn(v){ on=v; if(v) started=true; last=performance.now(); if(!v) au.pause(); else if(BEATS[k].v&&!muted&&au.src&&!au.ended) au.play().catch(()=>{}); btn(); }
function go(i,play){ k=Math.max(0,Math.min(BEATS.length-1,i)); el0=0; low=false; $('quiz').hidden=true; S.k=k; save(); if(play!=null) on=!!play; if(on) started=true; last=performance.now(); draw(); sound(); btn(); }
function fwd(){ const b=BEATS[k], n=BEATS[k+1]; if(!n) return setOn(false); if(b.s>=0&&n.s!==b.s){ if(QUIZ[b.s]) return quiz(b.s); if(!S.done.includes(b.s)) S.done.push(b.s); } go(k+1,on); }
function quiz(s){ setOn(false); const Q=QUIZ[s], box=$('quiz'); if(!S.done.includes(s)) S.done.push(s); save(); draw(); $('cur').firstChild.style.width='100%';
 const p=el('p','',`سؤال سريع على «${SECTIONS[s]}»`), h=el('h2','',Q.q), res=el('p'), row=el('div','row'), nx=el('button','gold',s===SECTIONS.length-1?'النهاية':s===C.recap?'الخلاصة':'القسم اللي بعده'), rv=el('button','','راجع النقطة');
 nx.onclick=()=>go(BEATS.findIndex(b=>b.s===s)+inSec(BEATS.find(b=>b.s===s)).length,true); rv.onclick=()=>go(BEATS.findIndex(b=>b.id===Q.b),true);
 const os=Q.o.map((t,i)=>{ const b=el('button','o',t); b.onclick=()=>{ os.forEach((x,j)=>{x.disabled=true; x.style.opacity=1; if(j===Q.ok)x.classList.add('good');}); if(i!==Q.ok) b.classList.add('bad'); res.textContent=(i===Q.ok?'صح! ':'مش دي. ')+Q.w; }; return b; });
 row.append(rv,nx); box.replaceChildren(p,h,...os,res,row); box.hidden=false; box.scrollTop=0; }
$('prev').onclick=()=>go(k-1,started?on:false); $('next').onclick=()=>fwd(); $('again').onclick=()=>go(k,true);
$('play').onclick=()=>{ if(!on&&k===BEATS.length-1) return go(0,true); if(!started) return go(k,true); setOn(!on); };
$('ph').onclick=()=>$('play').onclick();
$('mute').onclick=()=>{ muted=!muted; $('mute').textContent=muted?'صامت':'صوت'; if(muted) au.pause(); else if(on&&BEATS[k].v) au.play().catch(()=>{}); };
setInterval(()=>{ const t=performance.now(); if(on){ el0+=(t-last)/1000; const d=secs(BEATS[k]), c=$('cur'); if(c) c.firstChild.style.width=Math.min(100,el0/d*100)+'%'; if(!low&&el0>d/2){ low=true; if(BEATS[k].img) place(BEATS[k]); } if(el0>=d&&(au.paused||au.ended||!BEATS[k].v)) fwd(); } last=t; },100);
document.addEventListener('visibilitychange',()=>{ if(document.hidden&&on) setOn(false); });
addEventListener('resize',()=>{ if(BEATS[k].img) place(BEATS[k]); });
/* chat */
const wide=()=>matchMedia('(min-width:900px)').matches;
const chat=v=>{ if(v&&on) setOn(false); $('chat').hidden=!v; $('scrim').hidden=!v; if(v) $('q').focus(); };
$('openc').onclick=()=>chat(true); $('cx').onclick=$('scrim').onclick=()=>chat(false);
const say=(c,t)=>{ const m=el('div','m '+c,t); $('msgs').append(m); m.scrollIntoView({block:'nearest'}); return m; };
say('a',C.hello||'اسألني عن أي حاجة في شغلك على التطبيق، وهجاوبك وأفتحلك النقطة في الفيديو.');
C.ask.forEach(t=>{ const b=el('button','',t); b.onclick=()=>ask(t); $('sug').append(b); });
let busy=false;
async function ask(q){ q=q.trim(); if(!q||busy) return; busy=true; if(on) setOn(false); say('u',q); const m=say('a','بيفكر...'); let r; try{ r=await askGuide(q,BEATS[k].id); }finally{ busy=false; }
 m.textContent=r.answer; const lk=/https:\/\/github\.com\/hossamhammad123\/rep-tracker\/releases\/download\/[\w.\/-]+\.exe/.exec(r.answer); if(lk){ const a=el('a','','لينك التثبيت'); a.href=lk[0]; a.target='_blank'; a.rel='noopener'; a.style.cssText='color:inherit;font-weight:800;text-decoration:underline'; m.textContent=''; m.append(r.answer.slice(0,lk.index),a,r.answer.slice(lk.index+lk[0].length)); } r.points.forEach(id=>{ const i=BEATS.findIndex(b=>b.id===id), b=el('button','','شوفها في الفيديو: '+BEATS[i].t); b.onclick=()=>{ if(!wide()) chat(false); go(i,true); }; m.append(b); });
 if(!C.hello&&r.src==='guide'||r.cap) m.append(el('small','',r.cap?'خلصت أسئلة المساعد الذكي النهارده، والرد ده من الدليل المكتوب':'من الدليل المكتوب')); m.scrollIntoView({block:'nearest'}); }
$('f').onsubmit=e=>{ e.preventDefault(); const v=$('q').value; $('q').value=''; ask(v); };
draw(); btn();
}
