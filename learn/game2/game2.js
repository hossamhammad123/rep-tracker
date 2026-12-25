/* تحدي الفلاتر: an arcade run with a big score. The app around it (same origin) gives game2Data(), game2Save() and game2Board().
   Each employee keeps g2 = { b: best run ever, n: runs, m: { 'YYYY-MM': { s: score this month, b: best run, t: seconds played, r: runs } } } in his own pres document. */
(() => {
  const $ = s => document.querySelector(s), A = $('#app');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';').replace(/\b(\d{4}-\d{4})\b/g, '\u2066$1\u2069');
  const rnd = n => Math.floor(Math.random() * n), mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = rnd(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; }, pick = a => a[rnd(a.length)];
  const uniq = a => [...new Set(a)];
  const fmt = n => Math.round(+n || 0).toLocaleString('en');
  const hm = s => { s = Math.round(+s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h} س ${m} د` : m ? `${m} د` : s ? `${s} ث` : '0'; };
  let host = null; try { if (parent !== window && typeof parent.game2Data === 'function') host = parent; } catch (e) { }
  const D = (host && host.game2Data()) || { me: { id: '', name: '' }, items: [], logos: '../../logos/' };
  const KEY = 'egyGame2_' + (D.me.id || 'x');
  const mkey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  const prevKey = () => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1); return mkey(d); };
  let G = { b: 0, n: 0, m: {} };
  const merge = x => { if (!x) return; G.b = Math.max(G.b, +x.b || 0); G.n = Math.max(G.n, +x.n || 0); for (const [k, v] of Object.entries(x.m || {})) { const c = G.m[k] || (G.m[k] = { s: 0, b: 0, t: 0, r: 0 }); for (const f of ['s', 'b', 't', 'r']) c[f] = Math.max(c[f], +v[f] || 0); } };
  try { merge(JSON.parse(localStorage.getItem(KEY))); } catch (e) { }
  merge(D.g2);
  let mute = false; try { mute = localStorage.getItem('egyGameMute') === '1'; } catch (e) { }
  const cur = () => G.m[mkey()] || (G.m[mkey()] = { s: 0, b: 0, t: 0, r: 0 });
  let lastSave = 0;
  function save(force) { const now = Date.now(); if (!force && now - lastSave < 12000) return; lastSave = now; try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) { } try { host && host.game2Save({ b: G.b, n: G.n, m: { [mkey()]: { ...cur() } } }); } catch (e) { } }

  /* ---------- sound ---------- */
  let AC; const beep = ok => { if (mute) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime; (ok === 2 ? [523, 659, 784, 1046] : ok ? [660, 880] : [220, 160]).forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = ok ? 'triangle' : 'sawtooth'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .09); g.gain.exponentialRampToValueAtTime(.15, t + i * .09 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .09 + .2); o.connect(g); g.connect(AC.destination); o.start(t + i * .09); o.stop(t + i * .09 + .22); }); } catch (e) { } };

  /* ---------- questions ---------- */
  const pic = p => { if (!p) return ''; const k = p[0], v = p.slice(2); return k === 's' ? ART[v] : k === 'l' ? `<img src="${D.logos}${v}.png" alt="">` : `<img src="../game/img/${v}.webp" alt="">`; };
  const MAKES = uniq(CARS.map(c => c[1])).map(m => CARS.find(c => c[1] === m)).map(c => [c[1], c[2]]);
  const LOGO = { mercedes: 'mercedes-benz', byd: 'byd', vw: 'volkswagen', faw: 'faw' };
  const ch = (q, good, bad, w, p, im) => { const o = mix([good, ...uniq(bad).filter(x => x !== good).slice(0, 3)]); return { q, p, o, a: o.indexOf(good), w, im }; };
  const nm = c => c[3];
  const yr = (f, t) => !f ? '' : !t || t === 9999 ? `من ${f}` : f === t ? '' + f : `${f}-${t}`;
  const carName = c => `${c.ar} ${c.md}${c.f && !String(c.md).includes(c.f) ? ' ' + yr(c.f, c.t) : ''}`;
  const itemQ = () => { const its = D.items.filter(i => i.cars && i.cars.length); if (its.length < 2) return null; const it = pick(its), good = carName(pick(it.cars)), mine = new Set(it.cars.map(carName)), bad = mix(its.filter(x => x !== it).flatMap(x => x.cars.map(carName)).filter(n => !mine.has(n))); if (new Set(bad).size < 3) return null; return ch(`${it.k}${it.c ? ' كود ' + it.c : ''}: بيركب على أنهي عربية؟`, good, bad, `${good} من العربيات اللي بيركب عليها.`); };
  const Q = {
    kind: () => { const k = pick(Object.keys(SETS)), S = SETS[k]; return ch('الفلتر اللي في الصورة ده إيه؟', S[3] + S[0], VS[k].map(b => SETS[b][3] + SETS[b][0]), S[2], pick(S[1])); },
    pick: () => { const k = pick(Object.keys(SETS)), S = SETS[k], good = pick(S[1]), bad = mix(VS[k]).slice(0, 3).map(b => pick(SETS[b][1])); if (bad.length < 2) { const rest = Object.keys(SETS).filter(x => x !== k && !VS[k].includes(x)); bad.push(pick(SETS[pick(rest)][1])); } return ch(`أنهي صورة فيها ${S[3]}${S[0]}؟`, good, bad, S[2], '', 1); },
    mk: () => { const c = pick(CARS); return ch('العربية دي ماركتها إيه؟', c[2], mix(MAKES).map(x => x[1]).filter(x => x !== c[2]), `دي ${c[2]} ${nm(c)}.`, 'p:' + c[0]); },
    logo: () => { const m = pick(MAKES.filter(x => x[0] !== 'dfsk')), n = LOGO[m[0]] || m[0]; return ch('العلامة دي بتاعة أنهي ماركة؟', m[1], mix(MAKES).map(x => x[1]).filter(x => x !== m[1]), `دي علامة ${m[1]}.`, 'l:' + n); },
    md: () => { const c = pick(CARS.filter(x => x[2] !== 'دي اف اس كي')), same = CARS.filter(x => x[1] === c[1] && x !== c); if (same.length < 3) return Q.mk(); return ch(`${c[2]} دي، موديلها إيه؟`, nm(c), mix(same).map(nm), `دي ${c[2]} ${nm(c)}.`, 'p:' + c[0]); },
    item: itemQ
  };
  const nextQ = n => { const r = rnd(10); const f = r < 3 ? 'kind' : r < 4 ? 'pick' : r < 6 ? 'mk' : r < 7 ? 'logo' : r < 8 ? 'md' : 'item'; for (let i = 0; i < 6; i++) { const q = (Q[i ? pick(Object.keys(Q)) : f]() || null); if (q && q.a >= 0 && q.o.length >= 3) return q; } return Q.kind(); };

  /* ---------- screens ---------- */
  let clock = 0, tick = 0, playing = false;
  const show = h => { clearInterval(clock); A.innerHTML = h; scrollTo(0, 0); }, on = (s, f) => A.querySelectorAll(s).forEach(b => b.onclick = e => f(b, e));
  const head = (t, back) => `<div class="top">${back ? '<button id="bk">→ رجوع</button>' : '<img src="../game/logo.png" alt="EGY FILTER">'}<b class="g">${esc(t)}</b><button id="mu" aria-label="الصوت">${mute ? '🔇' : '🔊'}</button></div>`;
  const wire = b => { on('#mu', x => { mute = !mute; x.textContent = mute ? '🔇' : '🔊'; try { localStorage.setItem('egyGameMute', mute ? '1' : ''); } catch (e) { } }); if (b) on('#bk', b); };

  function home() {
    playing = false; const c = cur();
    show(`${head('🏁 تحدي الفلاتر')}
    <div class="bigS"><small>سكورك الشهر ده</small><b>${fmt(c.s)}</b></div>
    <div class="stats"><div>أحسن جولة<b>${fmt(G.b)}</b></div><div>وقتك الشهر ده<b>${hm(c.t)}</b></div><div>عدد الجولات<b>${fmt(c.r)}</b></div></div>
    <div class="les"><b>إزاي بتلعب؟</b><p>معاك 3 قلوب. كل إجابة صح بتجيب نقط، وكل ما تجاوب أسرع النقط أكتر. لو جاوبت صح ورا بعض بيزيد المضاعف لحد ×5. إجابة غلط أو الوقت يخلص: بتخسر قلب والمضاعف بيرجع ×1.</p></div>
    <button class="gold wide" id="go" style="min-height:64px;font-size:22px">▶️ ابدأ الجولة</button>
    <button class="wide" id="bd">🏆 سكور وأوقات كل الموظفين</button>`);
    wire(); on('#go', run); on('#bd', () => board('m'));
  }

  function run() {
    playing = true; let score = 0, lives = 3, streak = 0, n = 0, best = 0, right = 0;
    const mult = () => streak >= 15 ? 5 : streak >= 10 ? 4 : streak >= 6 ? 3 : streak >= 3 ? 2 : 1;
    const hearts = () => '♥'.repeat(lives) + `<s>${'♥'.repeat(3 - lives)}</s>`;
    const timeFor = () => Math.max(7, 15 - Math.floor(n / 4) * .6);
    // seconds played: count only while the page is in front
    clearInterval(tick); tick = setInterval(() => { if (playing && !document.hidden) { cur().t++; save(); } }, 1000);
    const next = () => {
      if (!playing) return;
      if (lives <= 0) return end(score, right);
      const q = nextQ(n), T = timeFor(); let left = T, over = 0;
      const hud = `<div class="live"><button id="bk" style="min-height:44px" aria-label="خروج">✕</button><span class="hr">${hearts()}</span><span class="sc2"><b id="sc">${fmt(score)}</b></span><span class="cmb${mult() > 1 ? '' : ' off'}">×${mult()}</span></div>`;
      const opts = q.im ? `<div class="op two">${q.o.map((p, i) => `<button class="im" data-i="${i}">${pic(p)}</button>`).join('')}</div>` : `<div class="op ${q.o.every(x => String(x).length < 16) ? 'two' : ''}">${q.o.map((x, i) => `<button data-i="${i}">${esc(x)}</button>`).join('')}</div>`;
      show(`${hud}<div class="tm" id="tm"><i></i></div>${q.p ? `<div class="pic">${pic(q.p)}</div>` : ''}<div class="q">${esc(q.q)}</div>${opts}<div id="fb"></div>`);
      on('#bk', () => { over = 1; clearInterval(clock); end(score, right); });
      const fin = (good, hit) => {
        if (over) return; over = 1; clearInterval(clock); beep(good ? (mult() >= 3 ? 2 : 1) : 0); n++;
        A.querySelectorAll('.op button').forEach((b, i) => { b.disabled = true; if (i === q.a) b.classList.add('ok'); else if (i === hit) b.classList.add('no'); else b.classList.add('dim'); });
        if (good) { streak++; right++; const gain = Math.round((100 + 100 * Math.max(0, left) / T) * mult()); score += gain; cur().s += gain; best = Math.max(best, streak); const s = $('#sc'); if (s) { s.textContent = fmt(score); s.classList.add('pump'); } const f = document.createElement('div'); f.className = 'fly'; f.textContent = '+' + gain; document.body.appendChild(f); setTimeout(() => f.remove(), 900); setTimeout(next, 750); }
        else { streak = 0; lives--; $('#fb').innerHTML = `<div class="why no"><b>${hit === -1 ? '⏰ الوقت خلص' : '❌ غلط'}</b>${esc(q.w || '')}</div>`; setTimeout(next, lives > 0 ? 1900 : 1400); }
        save();
      };
      A.querySelectorAll('.op button').forEach(b => b.onclick = () => { const i = +b.dataset.i; fin(i === q.a, i); });
      const t0 = Date.now(); clock = setInterval(() => { left = T - (Date.now() - t0) / 1000; const tm = $('#tm'); if (tm) { tm.firstElementChild.style.transform = `scaleX(${Math.max(0, left / T)})`; tm.classList.toggle('low', left < 4); } if (left <= 0) fin(false, -1); }, 100);
    };
    next();
    function end(s, r) { playing = false; clearInterval(tick); clearInterval(clock); finish(s, r, best); }
  }

  function finish(score, right, streakBest) {
    const c = cur();
    const rec = score > G.b; if (rec) G.b = score; if (score > c.b) c.b = score; G.n++; c.r++; save(true);
    beep(rec ? 2 : 1);
    show(`${head('🏁 خلصت الجولة')}<div class="res"><div class="bigS" style="width:100%"><small>سكور الجولة</small><b>${fmt(score)}</b></div>
      ${rec ? '<div style="font-size:22px;color:var(--gold);font-weight:800">🔥 رقم قياسي جديد ليك!</div>' : `<p class="soft">أحسن جولة ليك ${fmt(G.b)}</p>`}
      <p>إجابات صح: <b>${right}</b> · أطول سلسلة: <b>${streakBest}</b></p>
      <p class="soft">سكورك الشهر ده ${fmt(c.s)} · وقتك ${hm(c.t)}</p>
      <button class="gold wide" id="ag" style="min-height:60px;font-size:20px">🔄 جولة تانية</button><button class="wide" id="bd">🏆 الترتيب</button><button class="wide" id="hm">القائمة</button></div>`);
    wire(); on('#ag', run); on('#bd', () => board('m')); on('#hm', home);
  }

  async function board(mode) {
    mode = mode || 'm';
    show(`${head('🏆 سكور وأوقات الموظفين', 1)}<p class="soft">⏳ بيحمّل...</p>`); wire(home);
    let L = null; try { L = host && await host.game2Board(); } catch (e) { }
    if (!$('#bk') || !A.querySelector('.soft')) return;
    L = (L || []).filter(x => x.id !== D.me.id); L.push({ id: D.me.id, name: D.me.name || 'أنت', g2: G });
    const ck = mkey(), pk = prevKey();
    const val = x => { const g = x.g2 || {}, m = g.m || {}; if (mode === 'm') { const c = m[ck] || {}; return { s: +c.s || 0, b: +c.b || 0, t: +c.t || 0 }; } if (mode === 'p') { const c = m[pk] || {}; return { s: +c.s || 0, b: +c.b || 0, t: +c.t || 0 }; } let s = 0, t = 0; for (const c of Object.values(m)) { s += +c.s || 0; t += +c.t || 0; } return { s, b: +g.b || 0, t }; };
    const R = L.map(x => ({ x, v: val(x) })).sort((a, b) => b.v.s - a.v.s || b.v.t - a.v.t || (a.x.name || '').localeCompare(b.x.name || ''));
    const tot = R.reduce((a, r) => ({ s: a.s + r.v.s, t: a.t + r.v.t }), { s: 0, t: 0 });
    show(`${head('🏆 سكور وأوقات الموظفين', 1)}
      <div class="tab3"><button data-m="m" class="${mode === 'm' ? 'on' : ''}">الشهر ده</button><button data-m="p" class="${mode === 'p' ? 'on' : ''}">الشهر اللي فات</button><button data-m="a" class="${mode === 'a' ? 'on' : ''}">الكل</button></div>
      <p class="soft">السكور = مجموع نقط كل جولات الموظف في الفترة. الوقت = دقايق اللعب الفعلية (والصفحة قدامه). إجمالي الفريق: ${fmt(tot.s)} نقطة، ${hm(tot.t)}.</p>
      ${R.map((r, i) => `<div class="bd2${r.x.id === D.me.id ? ' mine' : ''}${r.v.s ? '' : ' z'}"><span class="n">${r.v.s ? (['🥇', '🥈', '🥉'][i] || i + 1) : '–'}</span><span class="g"><b>${esc(r.x.name || r.x.id)}</b><small>أحسن جولة ${fmt(r.v.b)} · وقت اللعب ${hm(r.v.t)}</small></span><b class="s">${fmt(r.v.s)}</b></div>`).join('')}`);
    wire(home); on('[data-m]', b => board(b.dataset.m));
  }

  addEventListener('pagehide', () => { try { save(true); } catch (e) { } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { try { save(true); } catch (e) { } } });
  home();
})();
