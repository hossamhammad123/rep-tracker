/* The game. The app around it (same origin) gives gameData(), gameSave() and gameBoard(); opened alone it plays with the photos only. */
(() => {
  const $ = s => document.querySelector(s), A = $('#app'), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';').replace(/\b(\d{4}-\d{4})\b/g, '\u2066$1\u2069'); // a year range keeps its order inside Arabic
  const rnd = n => Math.floor(Math.random() * n), mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = rnd(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; }, pick = a => a[rnd(a.length)];
  const uniq = (a, f) => { const s = new Set(); return a.filter(x => { const k = f ? f(x) : x; return !s.has(k) && s.add(k); }); };
  let host = null; try { if (parent !== window && typeof parent.gameData === 'function') host = parent; } catch (e) { }
  const D = (host && host.gameData()) || { me: { id: '', name: '' }, items: [], logos: '../../logos/' };
  const KEY = 'egyGame1_' + (D.me.id || 'x'), NQ = 10;
  let G = { l: {} }; try { G = JSON.parse(localStorage.getItem(KEY)) || G; } catch (e) { }
  for (const [k, v] of Object.entries((D.gm && D.gm.l) || {})) if (!G.l[k] || v[0] > G.l[k][0]) G.l[k] = v;
  const total = () => Object.values(G.l).reduce((s, v) => s + (+v[0] || 0), 0), passed = id => !!G.l[id];
  let mute = false; try { mute = localStorage.getItem('egyGameMute') === '1'; } catch (e) { }

  /* ---------- pictures ---------- */
  const MARK = { air: [84, 118], oil: [100, 146], cabin: [152, 112], petrol: [292, 152] }, MN = { air: 'هواء', oil: 'زيت', cabin: 'تكييف', petrol: 'بنزين' };
  const mark = k => { const [x, y] = MARK[k], up = { air: [70, 60], oil: [36, 190], cabin: [160, 24], petrol: [296, 40] }[k]; return `<path d="M${x} ${y}L${up[0]} ${up[1]}" stroke="#F2701D" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="7" fill="#F2701D" stroke="#fff" stroke-width="2"/><rect x="${up[0] - 34}" y="${up[1] - 15}" width="68" height="26" rx="13" fill="#F2701D"/><text x="${up[0]}" y="${up[1] + 4}" text-anchor="middle" font-family="Cairo,Tahoma" font-weight="800" font-size="16" fill="#fff">${MN[k]}</text>`; };
  const pic = p => { if (!p) return ''; const [k, v] = [p[0], p.slice(2)]; return k === 's' ? ART[v] : k === 'c' ? ART.car(v === 'all' ? Object.keys(MARK).map(mark).join('') : '') : k === 'l' ? `<img src="${esc(D.logos + v)}.png" alt="">` : `<img src="img/${esc(v)}.webp" alt="">` + (k === 'x' ? '<span class="sc">🌸 معطر</span>' : ''); };
  const picBox = p => !p ? '' : Array.isArray(p) ? `<div class="pic two">${p.map(pic).join('')}</div>` : `<div class="pic">${pic(p)}</div>`;
  const stars = n => '★'.repeat(n) + `<i>${'★'.repeat(3 - n)}</i>`;

  /* ---------- cars and the company's items ---------- */
  const MAKES = uniq(CARS, c => c[1]).map(c => [c[1], c[2]]);
  const LOGO = { mercedes: 'mercedes-benz', byd: 'byd', vw: 'volkswagen', faw: 'faw' };
  const norm = s => String(s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/اوبترا|اوبتر/g, 'اوبترا').replace(/اكسينت/g, 'اكسنت').replace(/ايلنترا|الينترا/g, 'النترا').replace(/[^\u0621-\u064aa-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const yr = (f, t) => !f ? '' : !t || t === 9999 ? `من ${f}` : f === t ? '' + f : `${f}-${t}`;
  const over = (f, t, a, b) => Math.min(t || 9999, b || 9999) - Math.max(f, a);
  /* the photo of a car: the same make, a word of the model in common and years that meet */
  const photo = (mk, fam, md, f, t) => { const w = norm(fam).split(' '), full = norm(md), C = CARS.filter(c => c[1] === mk).map(c => { const m = norm(c[3]).split(' '), hit = w.filter(x => m.includes(x)).length; if (!hit) return null; const o = f ? over(f, t, c[4], c[5]) : 0; if (f && o < 0) return null; const ex = m.filter(x => x.length > 1 && full.split(' ').includes(x)).length, code = m.filter(x => /[a-z]/.test(x) && !full.includes(x)).length; return [ex * 20 - code * 8 + Math.min(o, 15), c[0]]; }).filter(Boolean).sort((a, b) => b[0] - a[0]); return C.length ? 'p:' + C[0][1] : ''; };
  const byMake = new Map();
  const ALIAS = { 'mercedes-benz': 'mercedes', volkswagen: 'vw' };
  for (const it of D.items) for (const c of it.cars) { if (!c.mk) continue; c.mk = ALIAS[c.mk] || c.mk; let M = byMake.get(c.mk); if (!M) byMake.set(c.mk, M = { mk: c.mk, ar: c.ar, logo: c.logo, items: [], F: new Map() }); if (!M.items.includes(it)) M.items.push(it); if (!c.fam) continue; let F = M.F.get(c.fam); if (!F) M.F.set(c.fam, F = { n: c.fam, v: [] }); F.v.push({ it, k: it.k, f: +c.f || 0, t: +c.t || 0, md: c.md || c.fam }); }
  const CM = [...byMake.values()].filter(M => M.F.size && M.items.length >= 2).sort((a, b) => b.items.length - a.items.length);
  const lvOf = id => LV.find(x => x.id === id) || (id.startsWith('m:') ? (M => M && { id, g: 'c', M, t: M.ar, x: `موديلات ${M.ar} وفلاترها` })(CM.find(M => 'm:' + M.mk === id)) : id === 'd1' ? { id, g: 'd', t: 'تحدي الدقيقة', gen: 'mixall' } : null);

  /* ---------- question makers: every question is {q,p,o,a,w} | {m} | {s} | {h} ---------- */
  const ch = (q, good, bad, w, p, im) => { const o = mix([good, ...uniq(bad).filter(x => x !== good).slice(0, 3)]); return { q, p, o, a: o.indexOf(good), w, im }; };
  function fix(r) {
    if (r.pick) { const k = r.pick, S = SETS[k], good = pick(S[1]), bad = mix(VS[k]).slice(0, 3).map(b => pick(SETS[b][1])); if (VS[k].length === 1) { const rest = SETS[VS[k][0]][1].filter(x => x !== bad[0]); if (rest.length) bad.push(pick(rest)); } return ch(`أنهي صورة فيها ${S[3]}${S[0]}؟`, good, bad, S[2], '', 1); }
    if (r.is) { const S = SETS[r.is]; return ch('الفلتر اللي في الصورة ده إيه؟', S[3] + S[0], VS[r.is].map(b => SETS[b][3] + SETS[b][0]), S[2], pick(S[1])); }
    if (r.o && !r.s) return ch(r.q, r.o[0], r.o.slice(1), r.w, r.p);
    if (r.s) { const o = mix(r.o.map((x, i) => [x, r.s[i]])); return { q: r.q, o: o.map(x => x[0]), s: o.map(x => !!x[1]), w: r.w }; }
    return { ...r };
  }
  const carQ = {
    logo: () => { const m = pick(MAKES.filter(x => x[0] !== 'dfsk')), n = LOGO[m[0]] || m[0]; return ch('العلامة دي بتاعة أنهي ماركة؟', m[1], mix(MAKES).map(x => x[1]).filter(x => x !== m[1]), `دي علامة ${m[1]}.`, 'l:' + n); },
    mk: () => { const c = pick(CARS); return ch('العربية دي ماركتها إيه؟', c[2], mix(MAKES).map(x => x[1]).filter(x => x !== c[2]), `دي ${c[2]} ${c[3]}.`, 'p:' + c[0]); },
    md: () => { const c = pick(CARS.filter(x => ['hyundai', 'nissan', 'toyota', 'mitsubishi', 'kia', 'chevrolet', 'renault', 'peugeot', 'skoda', 'mg', 'chery', 'haval'].includes(x[1]))), nm = x => `${x[3]} ${yr(x[4], x[5])}`, same = mix(CARS.filter(x => x[1] === c[1] && nm(x) !== nm(c) && x[3] !== c[3])), oth = mix(CARS.filter(x => x[1] !== c[1])); return ch(`${c[2]} دي، موديلها إيه؟`, nm(c), [...same, ...oth].slice(0, 3).map(nm), `دي ${c[2]} ${nm(c)}.`, 'p:' + c[0]); }
  };
  const vName = v => `${v.md}${v.f && !String(v.md).includes(v.f) ? ' ' + yr(v.f, v.t) : ''}`;
  function makeQ(M) {
    const F = [...M.F.values()], all = F.flatMap(f => f.v.map(v => ({ ...v, fam: f.n }))), R = [], other = CM.filter(x => x !== M).flatMap(x => [...x.F.keys()]), kinds = uniq(D.items.map(i => i.k)), mine = new Set(F.map(f => norm(f.n)));
    const oth = () => mix(other.filter(x => !mine.has(norm(x)))), cov = (v, y) => v.f <= y && y <= (v.t || 9999);
    /* which item for this customer's car and year: the wrong answers never cover that car and year */
    for (const v of mix(all.filter(v => v.f))) { const y = v.f + rnd(Math.min(v.t || 2026, 2026) - v.f + 1), good = `${v.k} ${vName(v)}`, bad = uniq([...mix(all.filter(x => x.k === v.k && x.fam === v.fam && x.f && !cov(x, y))), ...mix(all.filter(x => x.k === v.k && x.fam !== v.fam)), ...mix(all.filter(x => x.k !== v.k && x.fam === v.fam))].map(x => `${x.k} ${vName(x)}`)).filter(x => x !== good); if (bad.length) R.push(['year', ch(`عميل معاه ${M.ar} ${v.fam} موديل ${y} وعايز ${v.k}. تختار إيه؟`, good, bad, `سنة ${y} جوه ${yr(v.f, v.t)}، يبقى ده فلترها.`, photo(M.mk, v.fam, v.md, v.f, v.t))]); }
    for (const f of mix(F)) { const has = uniq(f.v.map(v => v.k)); if (kinds.length > 1) R.push(['kind', { q: `إيه الفلاتر اللي عندنا لـ ${M.ar} ${f.n}؟ اختار كل الصح`, o: kinds, s: kinds.map(k => has.includes(k)), w: `عندنا لـ ${f.n}: ${has.join(' و')}.` }]);
      const o = oth(); if (o.length > 2) R.push(['fam', ch(`أنهي موديل من دول بتاع ${M.ar}؟`, f.n, o.slice(0, 3), `${f.n} من ${M.ar}.`)]);
      const c = f.v.find(v => photo(M.mk, f.n, v.md, v.f, v.t) && v.f); if (c && F.length > 1) R.push(['pic', ch(`${M.ar} دي، موديلها إيه؟`, f.n, [...mix(F.filter(x => x !== f).map(x => x.n)), ...o], `دي ${M.ar} ${f.n}.`, photo(M.mk, f.n, c.md, c.f, c.t))]); }
    for (const v of mix(all.filter(v => v.it.c))) { const bad = uniq(mix(M.items.filter(i => i.c && i.c !== v.it.c)).map(i => i.c)); if (bad.length > 1) R.push(['code', ch(`كود ${v.k} ${vName(v)} كام؟`, v.it.c, bad, `الكود ${v.it.c}.`)]); }
    if (F.length > 2) R.push(['not', (() => { const o = oth()[0]; return o && ch(`أنهي موديل من دول مش بتاع ${M.ar}؟`, o, mix(F).slice(0, 3).map(f => f.n), `${o} مش ${M.ar}.`); })()]);
    const cap = { year: 5, kind: 2, fam: 2, pic: 2, code: 2, not: 1 }, n = {}, first = [], rest = []; for (const [k, q] of mix(R)) if (q) (n[k] = (n[k] || 0) + 1) <= cap[k] ? first.push(q) : rest.push(q);
    return uniq([...mix(first), ...rest], q => q.q + '|' + (q.p || '') + (q.o ? q.o[q.a] : '')).slice(0, NQ);
  }
  function questions(L) {
    if (L.M) return makeQ(L.M);
    if (L.exam) { const per = Math.ceil(L.n / L.exam.length); return mix(L.exam.flatMap(id => mix(lvOf(id).qs).slice(0, per))).slice(0, L.n).map(fix); }
    if (L.qs) { const B = mix(L.qs).slice(0, NQ); return B.map(fix); }
    const out = [], seen = new Set(); for (let g = 0; out.length < NQ && g < 400; g++) { const q = carQ[L.gen](); if (!seen.has(q.p) && q.o.length > 2) { seen.add(q.p); out.push(q); } } return out;
  }
  const simple = q => q.o && !q.s;
  const rush = () => { for (; ;) { const r = rnd(10), q = r < 3 ? carQ.mk() : r < 5 ? carQ.logo() : r < 8 || !CM.length ? fix(pick(LV.filter(l => l.qs).flatMap(l => l.qs).filter(x => !x.m && !x.s && !x.h))) : pick(makeQ(pick(CM.slice(0, 8))).filter(simple)); if (q) return q; } };

  /* ---------- sound ---------- */
  let AC; const beep = ok => { if (mute) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime; (ok === 2 ? [523, 659, 784, 1046] : ok ? [660, 990] : [220, 165]).forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; o.type = ok ? 'sine' : 'triangle'; g.gain.setValueAtTime(.12, t + i * .1); g.gain.exponentialRampToValueAtTime(.001, t + i * .1 + .2); o.connect(g).connect(AC.destination); o.start(t + i * .1); o.stop(t + i * .1 + .22); }); } catch (e) { } };

  /* ---------- screens ---------- */
  let clock = 0; const show = h => { clearInterval(clock); A.innerHTML = h; scrollTo(0, 0); }, on = (s, f) => A.querySelectorAll(s).forEach(b => b.onclick = e => f(b, e));
  const open = L => L.g === 'a' ? L.exam || L.id === 'a1' || passed('a6') || passed(LV[LV.indexOf(L) - 1].id) || passed(L.id) : passed('a6') || passed(L.id);
  const nextId = () => { const o = [...LV.filter(l => !l.exam || !passed('a6')).map(l => l.id), ...CM.map(M => 'm:' + M.mk)]; return passed('a6') ? o.find(id => !id.startsWith('a') && !passed(id)) : o.find(id => !passed(id)); };
  const head = (t, back) => `<div class="top">${back ? '<button id="bk">→ رجوع</button>' : '<img src="logo.png" alt="EGY FILTER">'}<b class="g">${esc(t)}</b><button id="mu" aria-label="الصوت">${mute ? '🔇' : '🔊'}</button></div>`;
  const wire = b => { on('#mu', x => { mute = !mute; x.textContent = mute ? '🔇' : '🔊'; try { localStorage.setItem('egyGameMute', mute ? '1' : ''); } catch (e) { } }); if (b) on('#bk', b); };
  function home() {
    const nx = nextId(), n = Object.keys(G.l).filter(lvOf).length, all = LV.length + CM.length + 1, lk = !passed('a6');
    const row = L => { const o = open(L), v = G.l[L.id], ic = L.ic; return `<button class="lv${o ? '' : ' lock'}${L.id === nx ? ' next' : ''}" data-l="${esc(L.id)}"><span class="ic${/^[psxcl]:/.test(ic) ? '' : ' e'}">${/^[psxcl]:/.test(ic) ? pic(ic) : ic}</span><span class="g"><b>${esc(L.t)}</b><span class="soft">${v ? `أحسن سكور ليك: ${v[0]}` : o ? (L.exam ? L.n + ' سؤال' : (L.cards ? 'شرح و' : '') + '10 أسئلة') : '🔒 خلص اللي قبلها الأول'}</span></span><span class="st">${v ? stars(v[1]) : ''}</span></button>`; };
    show(`${head('اتعلم العربيات والفلاتر')}
      <div class="me"><div class="g">${esc(D.me.name ? 'أهلا يا ' + D.me.name.split(' ')[0] : 'أهلا بيك')}<b>${total()} نقطة</b><span class="soft">خلصت ${n} من ${all} مرحلة</span></div><button class="gold" id="bd">🏆 الترتيب</button></div>
      ${nx ? `<button class="gold wide" id="go">${n ? 'كمّل' : 'ابدأ'}: ${esc(lvOf(nx).t)}</button>` : ''}
      <h2>1. أساسيات الفلاتر</h2>${LV.filter(l => l.g === 'a').map(row).join('')}
      <h2>2. ماركات العربيات</h2>${LV.filter(l => l.g === 'b').map(row).join('')}
      ${CM.length ? `<h2>3. موديلات كل ماركة وفلاترها عندنا</h2>${lk ? '<p class="soft">🔒 بتفتح لما تنجح في امتحان الأساسيات.</p>' : ''}<div class="mk">${CM.map(M => { const v = G.l['m:' + M.mk]; return `<button data-l="m:${esc(M.mk)}" class="${lk ? 'lock' : ''}" style="${lk ? 'opacity:.55' : ''}"><span class="lg">${M.logo ? `<img src="${esc(M.logo)}" alt="">` : esc(M.ar.slice(0, 6))}</span>${esc(M.ar)}<span class="st">${v ? stars(v[1]) : ''}</span></button>`; }).join('')}</div>` : ''}
      <h2>${CM.length ? 4 : 3}. التحدي</h2><button class="lv${lk ? ' lock' : ''}" data-l="d1"><span class="ic e">⏱️</span><span class="g"><b>تحدي الدقيقة</b><span class="soft">${G.l.d1 ? `أحسن سكور ليك: ${G.l.d1[0]}` : lk ? '🔒 بيفتح بعد امتحان الأساسيات' : 'جاوب أكتر عدد في 60 ثانية'}</span></span></button>`);
    wire(); on('#bd', board); on('#go', () => start(nx)); on('[data-l]', b => { const L = lvOf(b.dataset.l); if (open(L)) start(L.id); else { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } });
  }
  function start(id) {
    const L = lvOf(id); if (L.id === 'd1') return minute();
    if (L.M) return study(L); if (!L.cards) return intro(L);
    let i = 0; const card = () => { const c = L.cards[i], last = i === L.cards.length - 1; show(`${head(L.t, 1)}<div class="pop">${picBox(c.p)}</div><div class="les"><b>${esc(c.t)}</b><p>${esc(c.x)}</p></div><div class="dots">${L.cards.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><div class="row">${i ? '<button id="pv">السابق</button>' : ''}<button class="gold" id="nx">${last ? 'ابدأ الأسئلة' : 'التالي'}</button></div>${passed(L.id) && !last ? '<button id="sk">روح للأسئلة على طول</button>' : ''}`); wire(home); on('#nx', () => last ? play(L) : (i++, card())); on('#pv', () => { i--; card(); }); on('#sk', () => play(L)); }; card();
  }
  function intro(L) { show(`${head(L.t, 1)}<div class="res"><div style="font-size:64px;line-height:1.2">${/^[psxcl]:/.test(L.ic) ? '🚗' : L.ic}</div><h1>${esc(L.t)}</h1><p>${esc(L.x)}</p><p class="soft">كل غلطة بتاخد قلب، ولازم تجاوب 70% صح. كل ما تجاوب أسرع نقطك تزيد.</p><button class="gold wide" id="nx">ابدأ</button></div>`); wire(home); on('#nx', () => play(L)); }
  function study(L) {
    const M = L.M; show(`${head(M.ar, 1)}<p>دي موديلات ${esc(M.ar)} اللي عندنا، وفلاتر كل موديل. اقراها وبعدين جاوب.</p>${[...M.F.values()].sort((a, b) => b.v.length - a.v.length).map(f => { const v = [...f.v].sort((a, b) => (b.f || 0) - (a.f || 0)), ph = uniq(v.map(x => photo(M.mk, f.n, x.md, x.f, x.t)).filter(Boolean)).slice(0, 2), ks = uniq(v.map(x => x.k)); return `<div class="fam">${ph.length ? picBox(ph.length > 1 ? ph : ph[0]) : ''}<div class="in"><b>${esc(M.ar)} ${esc(f.n)}</b>${ks.map(k => `<div class="ch"><span><em>${esc(k)}</em></span>${uniq(v.filter(x => x.k === k), x => vName(x) + x.it.c).map(x => `<span>${esc(vName(x))}${x.it.c ? ` · <em dir="ltr">${esc(x.it.c)}</em>` : ''}</span>`).join('')}</div>`).join('')}</div></div>`; }).join('')}<button class="gold wide" id="nx" style="position:sticky;bottom:10px">ابدأ الأسئلة</button>`); wire(home); on('#nx', () => play(L));
  }

  /* one question on the screen; done(ok, share of the time left) */
  function ask(q, T, hud, done, fast) {
    let left = T, over = 0; const im = q.im, sel = new Set(), two = im || (q.o && q.o.length === 2) || (q.o && q.o.every(x => String(x).length < 16));
    const R = q.m && mix(q.m.map(x => x[1])), Lf = q.m && mix(q.m.map(x => x[0])); let cur = null, ok = 0, miss = 0;
    show(`${hud}<div class="hud"><div class="g"><i id="tm"></i></div><span id="sec">${T}</span></div>${picBox(q.p)}<div class="q pop">${esc(q.q)}</div>
      ${q.h ? `<div class="hot">${ART.car()}${mix(Object.keys(MARK)).map(k => `<button data-h="${k}" aria-label="مكان" style="left:calc(8px + (100% - 16px)*${MARK[k][0] / 420});top:calc(8px + (100% - 16px)*${MARK[k][1] / 200});${k === 'oil' ? 'margin-top:14px;margin-left:10px' : k === 'air' ? 'margin:-12px 0 0 -14px' : k === 'cabin' ? 'margin-left:12px' : ''}">؟</button>`).join('')}</div>`
        : q.m ? `<div class="op two"><div class="op">${Lf.map(x => `<button data-a="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="op">${R.map(x => `<button data-b="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`
          : `<div class="op ${two ? 'two' : 'four'}">${q.o.map((x, i) => `<button data-i="${i}" class="${im ? 'im' : ''}">${im ? pic(x) : esc(x)}</button>`).join('')}</div>${q.s ? '<button class="gold wide" id="ck" disabled>تأكيد</button>' : ''}`}<div id="fb"></div>`);
    const end = (good, txt) => { if (over) return; over = 1; clearInterval(clock); beep(good); A.querySelectorAll('.op button,.hot button,#ck').forEach(b => b.disabled = true); const sh = left / T;
      if (q.s) { on('.op button', () => { }); A.querySelectorAll('[data-i]').forEach(b => { const i = +b.dataset.i; b.classList.add(q.s[i] ? 'ok' : sel.has(i) ? 'no' : 'dim'); }); $('#ck').remove(); }
      if (simple(q)) A.querySelectorAll('[data-i]').forEach(b => { const i = +b.dataset.i; if (i === q.a) b.classList.add('ok'); else if (!b.classList.contains('no')) b.classList.add('dim'); });
      if (q.h) A.querySelectorAll('[data-h]').forEach(b => { if (b.dataset.h === q.h) { b.classList.add('ok'); b.textContent = '✓'; } });
      if (fast) return void setTimeout(() => done(good, sh), good ? 350 : 1100);
      $('#fb').innerHTML = `<div class="why ${good ? 'ok' : 'no'} pop" role="status"><b>${good ? pick(['صح ✓', 'تمام ✓', 'برافو ✓']) : txt || 'مش دي'}</b>${esc(q.w)}</div><button class="gold wide" id="cn" style="margin-top:10px">كمّل</button>`; on('#cn', () => done(good, sh)); $('#cn').focus({ preventScroll: true }); $('#cn').scrollIntoView({ block: 'nearest' }); };
    on('[data-i]', b => { const i = +b.dataset.i; if (over) return; if (q.s) { sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle('sel', sel.has(i)); $('#ck').disabled = !sel.size; return; } if (i !== q.a) b.classList.add('no'); end(i === q.a); });
    on('#ck', () => end(q.s.every((v, i) => v === sel.has(i)), 'مش كلها صح'));
    on('[data-h]', b => { if (b.dataset.h !== q.h) { b.classList.add('no'); b.textContent = '✗'; } end(b.dataset.h === q.h); });
    const tryM = () => { const a = A.querySelector('[data-a].sel'), b = A.querySelector('[data-b].sel'); if (!a || !b) return; a.classList.remove('sel'); b.classList.remove('sel'); if (q.m.some(x => x[0] === a.dataset.a && x[1] === b.dataset.b)) { a.classList.add('ok'); b.classList.add('ok'); a.disabled = b.disabled = true; if (++ok === q.m.length) end(!miss, 'وصّلتها، بس كان فيه غلطة'); } else { miss++; beep(0); a.classList.add('no'); b.classList.add('no'); setTimeout(() => { a.classList.remove('no'); b.classList.remove('no'); }, 450); } };
    on('[data-a],[data-b]', b => { const k = b.dataset.a !== undefined ? 'a' : 'b'; A.querySelectorAll(`[data-${k}]`).forEach(x => x.classList.toggle('sel', x === b)); tryM(); });
    let t0 = performance.now(); clock = setInterval(() => { const n = performance.now(), d = (n - t0) / 1000; t0 = n; if (document.hidden || d > 2) return; left = Math.max(0, left - d); const t = $('#tm'); if (t) t.style.transform = `scaleX(${left / T})`; $('#sec').textContent = Math.ceil(left); if (!left) end(false, 'الوقت خلص'); }, 200);
    return () => left;
  }
  const preload = q => { if (q) [q.p, ...(q.im ? q.o : [])].flat().forEach(p => { if (p && /^[pxl]:/.test(p)) new Image().src = p[0] === 'l' ? D.logos + p.slice(2) + '.png' : 'img/' + p.slice(2) + '.webp'; }); };
  function play(L) {
    const Q = questions(L); let i = 0, bad = 0, pts = 0; const maxBad = Math.floor(Q.length * .3), HEARTS = maxBad + 1; // passing = 70%
    const go = () => { if (bad > maxBad) return result(L, 0, pts, i, Q.length); if (i >= Q.length) return result(L, bad ? bad < 3 ? 2 : 1 : 3, pts, Q.length - bad, Q.length); preload(Q[i + 1]);
      const T = Q[i].m || Q[i].s || L.M ? 30 : 20; ask(Q[i], T, `<div class="hud"><button id="bk" style="min-height:44px">✕</button><span>${i + 1}/${Q.length}</span><span style="flex:1"></span><span>${pts} نقطة</span><span class="hr">${'♥'.repeat(HEARTS - bad)}<s>${'♥'.repeat(bad)}</s></span></div>`, (ok, sh) => { i++; if (ok) pts += 10 + Math.round(5 * sh); else bad++; go(); }); on('#bk', () => home()); }; go();
  }
  function minute() {
    show(`${head('تحدي الدقيقة', 1)}<div class="res"><div style="font-size:64px;line-height:1.2">⏱️</div><h1>60 ثانية</h1><p>كل إجابة صح بـ 10 نقط. الغلط مابيخصمش، بس بيضيّع وقتك.</p><button class="gold wide" id="nx">ابدأ</button></div>`); wire(home);
    on('#nx', () => { let left = 60, pts = 0, n = 0; const go = () => { if (left <= .5) return result(lvOf('d1'), pts >= 150 ? 3 : pts >= 80 ? 2 : pts ? 1 : 0, pts, pts / 10, n); const L0 = left, q = rush(); let rem = ask(q, Math.ceil(left), `<div class="hud"><button id="bk" style="min-height:44px">✕</button><span style="flex:1"></span><span>${pts} نقطة</span></div>`, ok => { left = Math.min(L0, rem()) - (ok ? .35 : 1.1); n++; if (ok) pts += 10; go(); }, true); on('#bk', () => home()); }; go(); });
  }
  function result(L, st, pts, good, n) {
    const old = G.l[L.id], best = st && (!old || pts > old[0]); if (st) { G.l[L.id] = [Math.max(pts, old ? old[0] : 0), Math.max(st, old ? old[1] : 0)]; save(); } if (st) beep(2); const nx = nextId();
    show(`${head(L.t)}<div class="res"><div class="stars pop">${stars(st)}</div><h1>${st ? L.id === 'd1' ? 'الوقت خلص!' : L.exam ? 'نجحت في الامتحان 🎉' : 'نجحت في المرحلة 🎉' : L.id === 'd1' ? 'الوقت خلص' : 'القلوب خلصت، جرّب تاني'}</h1><div class="big">${pts} نقطة</div><p>${st ? `${good} صح من ${n}${best && old ? '، وده أحسن سكور ليك' : ''}` : L.id === 'd1' ? '' : 'لازم 70% على الأقل عشان تنجح. راجع الشرح وارجع تاني.'}</p>
      ${st && nx && nx !== L.id ? `<button class="gold wide" id="nx">الجاية: ${esc(lvOf(nx).t)}</button>` : ''}<button class="wide ${st ? '' : 'gold'}" id="ag">${st ? 'العبها تاني' : L.cards || L.M ? 'راجع الشرح وجرّب تاني' : 'جرّب تاني'}</button><button class="wide" id="bd">🏆 الترتيب</button><button class="wide" id="hm">كل المراحل</button></div>`); wire(); on('#nx', () => start(nx)); on('#ag', () => start(L.id)); on('#hm', home); on('#bd', board);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) { } try { host && host.gameSave({ l: { ...G.l }, s: total(), t: Date.now(), p: LV.filter(l => l.g === 'a' && passed(l.id)).length }); } catch (e) { } }
  async function board() {
    show(`${head('🏆 الترتيب', 1)}<p class="soft">⏳ بيحمّل...</p>`); wire(home); let L = null; try { L = host && host.gameBoard ? await host.gameBoard() : []; } catch (e) { }
    if (!$('#bk') || !A.querySelector('.soft')) return; const me = D.me.id; L = L && L.filter(x => x.id !== me); if (L && total()) L.push({ id: me, name: D.me.name || 'أنت', s: total(), n: Object.keys(G.l).length }); if (L) L.sort((a, b) => b.s - a.s);
    show(`${head('🏆 الترتيب', 1)}${!L ? '<p>الترتيب مش راضي يفتح دلوقتي. جرّب تاني كمان شوية.</p>' : !L.length ? '<p>لسه محدش لعب. خلص أول مرحلة وابقى الأول.</p>' : L.map((x, i) => `<div class="bd${x.id === me ? ' i' : ''}"><span class="n">${['🥇', '🥈', '🥉'][i] || i + 1}</span><span class="g">${esc(x.name)}${x.id === me ? ' (أنت)' : ''}<br><span class="soft">${x.n || 0} مرحلة</span></span><b class="s">${x.s}</b></div>`).join('')}`); wire(home);
  }
  window._g = { LV, CM, lvOf, questions, rush, G, home, start, ask };
  home();
})();
