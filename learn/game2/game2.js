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
  /* harder: the wrong cars come from the same make as the right one */
  const itemHard = () => { const its = D.items.filter(i => i.cars && i.cars.length); if (its.length < 2) return null; const it = pick(its), c = pick(it.cars), good = carName(c), mine = new Set(it.cars.map(carName)), bad = mix(its.flatMap(x => x.cars).filter(x => x.ar === c.ar).map(carName).filter(n => !mine.has(n))); if (new Set(bad).size < 3) return itemQ(); return ch(`${it.k}${it.c ? ' كود ' + it.c : ''}: بيركب على أنهي ${c.ar}؟`, good, bad, `${good} من العربيات اللي بيركب عليها.`); };
  /* which one does NOT fit */
  const itemNot = () => { const its = D.items.filter(i => i.cars && new Set(i.cars.map(carName)).size >= 3); if (its.length < 2) return null; const it = pick(its), fit = mix([...new Set(it.cars.map(carName))]).slice(0, 3), mine = new Set(it.cars.map(carName)), no = mix(D.items.filter(x => x !== it).flatMap(x => x.cars.map(carName)).filter(n => !mine.has(n)))[0]; if (!no) return null; const o = mix([no, ...fit]); return { q: `${it.k}${it.c ? ' كود ' + it.c : ''}: أنهي عربية من دول مش بيركب عليها؟`, o, a: o.indexOf(no), w: `${no} مش من العربيات اللي بيركب عليها.` }; };
  /* true or false: does this item fit this car */
  const itemTF = () => { const its = D.items.filter(i => i.cars && i.cars.length); if (its.length < 2) return null; const it = pick(its), yes = Math.random() < .5, mine = new Set(it.cars.map(carName)); let c; if (yes) c = carName(pick(it.cars)); else { const bad = mix(its.flatMap(x => x.cars.map(carName)).filter(n => !mine.has(n))); if (!bad.length) return null; c = bad[0]; } const o = ['بيركب', 'مش بيركب']; return { q: `${it.k}${it.c ? ' كود ' + it.c : ''} على ${c}: بيركب ولا لأ؟`, o, a: yes ? 0 : 1, w: yes ? 'أيوه بيركب عليها.' : 'لأ، مش من العربيات اللي بيركب عليها.' }; };
  /* a code: which kind of filter is it */
  const itemKind = () => { const its = D.items.filter(i => i.c && i.k); const ks = uniq(its.map(i => i.k)); if (ks.length < 3) return null; const it = pick(its); return ch(`الكود ${it.c} فلتر إيه؟`, it.k, ks, `${it.c} هو ${it.k}.`); };
  /* a car photo: the model, the other choices are the same make and look alike */
  const mdHard = () => { const c = pick(CARS), same = CARS.filter(x => x[1] === c[1] && x !== c); if (same.length < 3) return null; const near = same.sort((a, b) => Math.abs(a[4] - c[4]) - Math.abs(b[4] - c[4])).slice(0, 5); return ch(`${c[2]} دي، موديلها إيه؟ (${yr(c[4], c[5])})`.replace(/\(.*\)/, '').trim(), nm(c), mix(near).map(nm), `دي ${c[2]} ${nm(c)} (${yr(c[4], c[5])}).`, 'p:' + c[0]); };
  /* which production years does this model cover */
  const yrQ = () => { const c = pick(CARS.filter(x => x[4] && x[5])), good = yr(c[4], c[5]), bad = [yr(c[4] + 3, c[5] + 3), yr(c[4] - 4, c[5] - 2), yr(c[4] + 6, c[5] + 5), yr(c[4] - 2, c[5] + 3)]; return ch(`${c[2]} ${nm(c)} اتصنعت في أنهي سنين؟`, good, bad, `${c[2]} ${nm(c)}: ${good}.`, 'p:' + c[0]); };
  const Q = {
    kind: () => { const k = pick(Object.keys(SETS)), S = SETS[k]; return ch('الفلتر اللي في الصورة ده إيه؟', S[3] + S[0], VS[k].map(b => SETS[b][3] + SETS[b][0]), S[2], pick(S[1])); },
    pick: () => { const k = pick(Object.keys(SETS)), S = SETS[k], good = pick(S[1]), bad = mix(VS[k]).slice(0, 3).map(b => pick(SETS[b][1])); if (bad.length < 2) { const rest = Object.keys(SETS).filter(x => x !== k && !VS[k].includes(x)); bad.push(pick(SETS[pick(rest)][1])); } return ch(`أنهي صورة فيها ${S[3]}${S[0]}؟`, good, bad, S[2], '', 1); },
    mk: () => { const c = pick(CARS); return ch('العربية دي ماركتها إيه؟', c[2], mix(MAKES).map(x => x[1]).filter(x => x !== c[2]), `دي ${c[2]} ${nm(c)}.`, 'p:' + c[0]); },
    logo: () => { const m = pick(MAKES.filter(x => x[0] !== 'dfsk')), n = LOGO[m[0]] || m[0]; return ch('العلامة دي بتاعة أنهي ماركة؟', m[1], mix(MAKES).map(x => x[1]).filter(x => x !== m[1]), `دي علامة ${m[1]}.`, 'l:' + n); },
    md: () => { const c = pick(CARS.filter(x => x[2] !== 'دي اف اس كي')), same = CARS.filter(x => x[1] === c[1] && x !== c); if (same.length < 3) return Q.mk(); return ch(`${c[2]} دي، موديلها إيه؟`, nm(c), mix(same).map(nm), `دي ${c[2]} ${nm(c)}.`, 'p:' + c[0]); },
    item: itemQ, itemHard, itemNot, itemTF, itemKind, mdHard, yrQ
  };
  /* the harder the level, the more of the hard kinds */
  const EASY = ['kind', 'kind', 'pick', 'mk', 'mk', 'logo', 'md', 'item'], MID = ['kind', 'pick', 'md', 'mdHard', 'item', 'itemHard', 'itemTF', 'itemKind', 'logo'], HARD = ['mdHard', 'mdHard', 'itemHard', 'itemHard', 'itemNot', 'itemTF', 'itemKind', 'yrQ', 'pick', 'kind'];
  const recent = [];
  const nextQ = lv => { const pool = lv < 2 ? EASY : lv < 5 ? [...EASY, ...MID] : lv < 9 ? [...MID, ...HARD] : HARD; for (let i = 0; i < 12; i++) { const q = Q[i < 8 ? pick(pool) : pick(Object.keys(Q))](); const key = q && (q.q + '|' + q.o[q.a]); if (q && q.a >= 0 && q.o.length >= 2 && !recent.includes(key)) { recent.push(key); if (recent.length > 40) recent.shift(); return q; } } return Q.kind(); };

  /* ---------- screens ---------- */
  let clock = 0, tick = 0, playing = false;
  const show = h => { clearInterval(clock); A.innerHTML = h; scrollTo(0, 0); }, on = (s, f) => A.querySelectorAll(s).forEach(b => b.onclick = e => f(b, e));
  const head = (t, back) => `<div class="top">${back ? '<button id="bk">→ رجوع</button>' : '<img src="../game/logo.png" alt="EGY FILTER">'}<b class="g">${esc(t)}</b><button id="mu" aria-label="الصوت">${mute ? '🔇' : '🔊'}</button></div>`;
  const wire = b => { on('#mu', x => { mute = !mute; x.textContent = mute ? '🔇' : '🔊'; try { localStorage.setItem('egyGameMute', mute ? '1' : ''); } catch (e) { } }); if (b) on('#bk', b); };

  const RK = KEY + '_run';
  const loadRun = () => { try { const r = JSON.parse(localStorage.getItem(RK)); return r && r.n > 0 ? r : null; } catch (e) { return null; } };
  const saveRun = r => { try { r ? localStorage.setItem(RK, JSON.stringify(r)) : localStorage.removeItem(RK); } catch (e) { } };
  let RUN = null; // the run in progress: { score, level, streak, n, right, best, wrong }

  function home() {
    playing = false; const c = cur(), r = loadRun();
    show(`${head('🏁 تحدي الفلاتر')}
    <div class="bigS"><small>سكورك الشهر ده</small><b>${fmt(c.s)}</b></div>
    <div class="stats"><div>أحسن جولة<b>${fmt(G.b)}</b></div><div>وقتك الشهر ده<b>${hm(c.t)}</b></div><div>عدد الجولات<b>${fmt(c.r)}</b></div></div>
    <div class="les"><b>إزاي بتلعب؟</b><p>اللعبة مش بتخلص. كل ما تجاوب صح المستوى بيعلى والأسئلة بتصعب والوقت بيقل. النقط بتزيد لو جاوبت أسرع، ولو جاوبت صح ورا بعض المضاعف بيزيد لحد ×5. الغلط أو الوقت يخلص بيخصم نقط ويرجّع المضاعف ×1. تقدر توقف في أي وقت وسكورك محفوظ.</p></div>
    ${r ? `<button class="gold wide" id="rs" style="min-height:64px;font-size:20px">▶️ كمّل جولتك (مستوى ${r.level}، ${fmt(r.score)} نقطة)</button><button class="wide" id="go">🔄 جولة جديدة</button>` : '<button class="gold wide" id="go" style="min-height:64px;font-size:22px">▶️ ابدأ الجولة</button>'}
    <button class="wide" id="bd">🏆 سكور وأوقات كل الموظفين</button>`);
    wire(); on('#go', () => { saveRun(null); run(); }); on('#rs', () => run(loadRun())); on('#bd', () => board('m'));
  }

  function run(resume) {
    playing = true; recent.length = 0;
    const R = RUN = resume || { score: 0, level: 1, streak: 0, n: 0, right: 0, best: 0, wrong: 0 };
    let paused = false, over = 0, left = 0, T = 1, t0 = 0, pausedAt = 0;
    const mult = () => R.streak >= 15 ? 5 : R.streak >= 10 ? 4 : R.streak >= 6 ? 3 : R.streak >= 3 ? 2 : 1;
    const timeFor = () => Math.max(5, 13 - (R.level - 1) * .6);
    const bank = () => { saveRun(R.n ? R : null); save(true); };
    // seconds played: only while the run is going, not paused and the page is in front
    clearInterval(tick); tick = setInterval(() => { if (playing && !paused && !document.hidden) { cur().t++; save(); } }, 1000);
    const pause = () => { if (paused || over || !playing) return; paused = true; pausedAt = Date.now(); bank(); const o = document.createElement('div'); o.id = 'ps'; o.innerHTML = `<div class="pbox"><h2>⏸️ وقفت</h2><p>سكورك محفوظ: <b>${fmt(R.score)}</b> · مستوى ${R.level}</p><button class="gold wide" id="pr">▶️ كمّل</button><button class="wide" id="px">🏠 اخرج وكمّل بعدين</button></div>`; document.body.appendChild(o); $('#pr').onclick = resumeIt; $('#px').onclick = () => { o.remove(); clearInterval(clock); clearInterval(tick); playing = false; bank(); home(); }; };
    const resumeIt = () => { if (!paused) return; paused = false; t0 += Date.now() - pausedAt; const o = $('#ps'); if (o) o.remove(); };
    const onVis = () => { if (document.hidden) pause(); };
    document.removeEventListener('visibilitychange', run.vis); run.vis = onVis; document.addEventListener('visibilitychange', onVis);
    const next = () => {
      if (!playing) return;
      R.level = 1 + Math.floor(R.n / 8);
      const q = nextQ(R.level); T = timeFor(); over = 0;
      const hud = `<div class="live"><button id="pz" style="min-height:44px" aria-label="وقف">⏸️</button><span class="lvl">مستوى ${R.level}</span><span class="sc2"><b id="sc">${fmt(R.score)}</b></span><span class="cmb${mult() > 1 ? '' : ' off'}">×${mult()}</span></div>`;
      const opts = q.im ? `<div class="op two">${q.o.map((p, i) => `<button class="im" data-i="${i}">${pic(p)}</button>`).join('')}</div>` : `<div class="op ${q.o.every(x => String(x).length < 16) ? 'two' : ''}">${q.o.map((x, i) => `<button data-i="${i}">${esc(x)}</button>`).join('')}</div>`;
      show(`${hud}<div class="tm" id="tm"><i></i></div>${q.p ? `<div class="pic">${pic(q.p)}</div>` : ''}<div class="q">${esc(q.q)}</div>${opts}<div id="fb"></div>`);
      on('#pz', pause);
      const fin = (good, hit) => {
        if (over || paused) return; over = 1; clearInterval(clock); beep(good ? (mult() >= 3 ? 2 : 1) : 0); R.n++;
        A.querySelectorAll('.op button').forEach((b, i) => { b.disabled = true; if (i === q.a) b.classList.add('ok'); else if (i === hit) b.classList.add('no'); else b.classList.add('dim'); });
        if (good) { R.streak++; R.right++; const gain = Math.round((100 + 100 * Math.max(0, left) / T + 10 * R.level) * mult()); R.score += gain; cur().s += gain; R.best = Math.max(R.best, R.streak); const s = $('#sc'); if (s) { s.textContent = fmt(R.score); s.classList.add('pump'); } const f = document.createElement('div'); f.className = 'fly'; f.textContent = '+' + gain; document.body.appendChild(f); setTimeout(() => f.remove(), 900); setTimeout(next, 700); }
        else { R.streak = 0; R.wrong++; const pen = Math.min(R.score, 60 * R.level); R.score -= pen; cur().s = Math.max(0, cur().s - pen); const s = $('#sc'); if (s) s.textContent = fmt(R.score); $('#fb').innerHTML = `<div class="why no"><b>${hit === -1 ? '⏰ الوقت خلص' : '❌ غلط'}${pen ? ` (−${pen})` : ''}</b>${esc(q.w || '')}</div>`; setTimeout(next, 2000); }
        saveRun(R); save();
      };
      A.querySelectorAll('.op button').forEach(b => b.onclick = () => { const i = +b.dataset.i; fin(i === q.a, i); });
      t0 = Date.now(); left = T; clock = setInterval(() => { if (paused) return; left = T - (Date.now() - t0) / 1000; const tm = $('#tm'); if (tm) { tm.firstElementChild.style.transform = `scaleX(${Math.max(0, left / T)})`; tm.classList.toggle('low', left < 3); } if (left <= 0) fin(false, -1); }, 100);
    };
    next();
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
