/* EGY FILTER store look. Runs before the theme's Vue app mounts, so everything added inside #app is plain HTML
   and clicks are handled on document. Remove both code boxes in YouCan to get the old look back. */
(function () {
  var TEL = '01070139489', WA = 'https://wa.me/201141127461';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (h) { var t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
  var esc = function (s) { return s.replace(/[&<>"{}]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var P = {
    air: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.500 2.500 0 1 1-2.500 2.500"/>',
    oil: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>',
    ac: '<path d="M12 2v20M4 7l16 10M20 7L4 17M12 6l-2.500-2M12 6l2.500-2M12 18l-2.500 2M12 18l2.500 2"/>',
    brk: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 5.500v1M12 17.500v1M5.500 12h1M17.500 12h1"/>',
    ins: '<rect x="7" y="3" width="10" height="18" rx="3"/><path d="M7 8h10M7 12h10M7 16h10"/>',
    home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
    car: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16"/><circle cx="7.500" cy="16.500" r="1.800"/><circle cx="16.500" cy="16.500" r="1.800"/>',
    srch: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',
    cart: '<path d="M3 4h3l2 11h10l2-8H7"/><circle cx="10" cy="19" r="1.500"/><circle cx="17" cy="19" r="1.500"/>',
    wa: '<path d="M4 20l1.300-4A8 8 0 1 1 8.300 19zM9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1 0-2-1-2-2l1-1-1-2z"/>',
    tel: '<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>'
  };
  var ic = function (k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[k] + '</svg>'; };
  var PARTS = [
    ['air', 'فلتر هواء', '/collections/fltr-hoaaa'],
    ['oil', 'فلتر زيت', '/collections/fltr-zyt'],
    ['ins', 'حشوة زيت', '/collections/hsho-z-yt'],
    ['ac', 'فلتر تكييف', '/collections/fltr-tkyyf'],
    ['brk', 'تيل فرامل', '/search?q=' + encodeURIComponent('تيل فرامل')]
  ];
  var step = function (f) { try { f(); } catch (e) { if (window.console) console.warn('ef', e); } };

  // logo, search and phone in the header
  step(function () {
    $$('.header-brand,.navigation-brand,.checkout-brand').forEach(function (b) { b.innerHTML = '<span class="ef-logo" role="img" aria-label="EGY FILTER"></span>'; });
    var hw = $('#header-wrapper .header-container');
    if (hw) hw.appendChild(el(
      '<div class="ef-sbar"><div class="container"><form class="ef-search" action="/search"><input name="q" type="search" required placeholder="ابحث باسم الصنف أو العربية" aria-label="بحث"><button type="submit" aria-label="بحث">' + ic('srch') + '</button></form><a class="ef-tel" href="tel:' + TEL + '">' + ic('tel') + '<b>' + TEL + '</b></a></div></div>'));
    var q = new URLSearchParams(location.search).get('q');
    if (q && hw) $('.ef-search input').setAttribute('value', q);
  });

  // side menu
  step(function () {
    var n = $('.navigation-list');
    if (!n) return;
    PARTS.map(function (p) { return [p[1], p[2]]; }).concat([['كل العربيات', '/#ef-makes'], ['اتصل بينا ' + TEL, 'tel:' + TEL], ['واتساب', WA]]).forEach(function (x) {
      n.appendChild(el('<li><a href="' + x[1] + '"><span>' + x[0] + '</span></a></li>'));
    });
  });

  // homepage: car picker and part types
  step(function () {
    var slider = $('.slider-container'), secs = $$('.categories-list-section');
    if (!slider || !secs[0]) return;
    secs[0].id = 'ef-makes';
    var makes = $$('.category-item', secs[0]).map(function (c) {
      var a = $('.category-title', c);
      return '<option value="' + a.getAttribute('href') + '">' + esc(a.textContent.trim()) + '</option>';
    }).join('');
    var find = el('<section class="ef-find"><div class="container"><div class="ef-fc"><h2>دوّر على فلتر عربيتك</h2><div class="ef-fr"><label><small>ماركة العربية</small><select id="ef-mk"><option value="">اختار الماركة</option>' + makes + '</select></label><label><small>الموديل</small><select id="ef-md" disabled><option value="">اختار الموديل</option></select></label><button type="button" id="ef-go">اعرض الأصناف</button></div></div></div></section>');
    var parts = el('<section class="ef-parts"><div class="container"><h2>محتاج إيه؟</h2><div class="ef-pg">' + PARTS.map(function (p) { return '<a href="' + p[2] + '"><i>' + ic(p[0]) + '</i><span>' + p[1] + '</span></a>'; }).join('') + '</div></div></section>');
    slider.after(find);
    find.after(parts);
  });
  var req = 0;
  document.addEventListener('change', function (e) {
    if (e.target.id !== 'ef-mk') return;
    var mk = e.target, md = $('#ef-md'), my = ++req;
    md.disabled = true; md.length = 1;
    md.options[0].text = mk.value ? 'لحظة...' : 'اختار الموديل';
    if (!mk.value) return;
    fetch(new URL(mk.value, location.href).pathname).then(function (r) { return r.text(); }).then(function (h) {
      if (my !== req) return;
      var d = new DOMParser().parseFromString(h, 'text/html');
      $$('.sub-categories .category-title', d).map(function (a) { return [a.textContent.trim(), a.getAttribute('href')]; })
        .sort(function (a, b) { return a[0].localeCompare(b[0], 'ar', { numeric: true }); })
        .forEach(function (m) { md.add(new Option(m[0], m[1])); });
      md.options[0].text = md.length > 1 ? 'كل الموديلات' : 'كل الأصناف';
      md.disabled = md.length < 2;
    }).catch(function () { if (my === req) md.options[0].text = 'كل الأصناف'; });
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null;
    if (!t) return;
    if (t.closest('#ef-go')) {
      var mk = $('#ef-mk'), u = $('#ef-md').value || mk.value;
      if (u) location.href = u; else mk.focus();
    } else if (t.closest('.ef-ts')) {
      e.preventDefault(); scrollTo(0, 0); $('.ef-search input').focus();
    }
  });

  // make pages: headings, and our logo where a model has no picture
  step(function () {
    var s = $('.sub-categories'), g = $('.products-grid');
    if (s) { s.before(el('<h2 class="ef-h">اختار الموديل</h2>')); if (g) g.before(el('<h2 class="ef-h">كل الأصناف</h2>')); }
    $$('.category-thumbnail img').forEach(function (i) {
      if (/product-default/.test(i.getAttribute('data-src') || i.src)) {
        i.parentNode.classList.add('ef-noimg');
        i.setAttribute('data-src', getComputedStyle(document.documentElement).getPropertyValue('--lg').replace(/^\s*url\(["']?|["']?\)\s*$/g, ''));
      }
    });
  });

  // product page: brand, car, code and OEM as a table above the full description.
  // The product is drawn by Vue, so wait for it and put ours back if it redraws.
  var product = function () {
    var d = $('.single-description'); if (!d || d.closest('.product-details').querySelector('.ef-ask')) return;
    var t = d.textContent.replace(/\s+/g, ' '), r = [], m;
    if ((m = t.match(/ماركة (.{2,40}?) مناسب/))) r.push(['الماركة', m[1]]);
    if ((m = t.match(/لسيارة ([^.]{2,60})\./))) r.push(['العربية', m[1]]);
    if ((m = t.match(/كود[^:.]{0,20}: ?([\w-]+)/))) r.push(['الكود', m[1]]);
    if ((m = t.match(/OEM[^:.]{0,20}: ?([\w\-\/,، ]{4,80})/))) r.push(['رقم OEM', m[1].trim()]);
    if (r.length > 1) d.before(el('<table class="ef-spec"><tbody>' + r.map(function (x) { return '<tr><th>' + x[0] + '</th><td><bdi>' + esc(x[1]) + '</bdi></td></tr>'; }).join('') + '</tbody></table>'));
    var w = d.closest('.product-details'), name = ($('.single-title', w) || {}).textContent || document.title;
    w.appendChild(el('<a class="ef-ask" target="_blank" rel="noopener" href="' + WA + '?text=' + encodeURIComponent('عايز أسأل عن: ' + name.trim() + '\n' + location.origin + location.pathname) + '">' + ic('wa') + ' اسأل عن الصنف واتساب</a>'));
  };
  if (/^\/products\//.test(location.pathname)) window.addEventListener('load', function () {
    var n = 0, iv = setInterval(function () { step(product); if (++n > 40) clearInterval(iv); }, 250);
  });

  // footer and phone bottom bar
  step(function () {
    var f = $('footer.footer .container');
    if (f) f.innerHTML = '<div class="ef-ft"><span class="ef-logo" role="img" aria-label="EGY FILTER"></span><p>فلاتر موثوقة من مصدر مضمون<br>البيع بالجملة فقط</p><p class="ef-fb"><a href="tel:' + TEL + '">' + ic('tel') + ' ' + TEL + '</a><a href="' + WA + '" target="_blank" rel="noopener">' + ic('wa') + ' واتساب</a></p></div>';
    var p = location.pathname, on = p === '/' ? 0 : /^\/(collections|products)/.test(p) ? 1 : p === '/search' ? 2 : p === '/cart' ? 3 : -1;
    if (/^\/checkout/.test(p)) document.documentElement.classList.add('ef-co');
    else document.body.appendChild(el('<nav class="ef-tab" aria-label="روابط سريعة">' + [['home', 'الرئيسية', '/'], ['car', 'العربيات', '/#ef-makes'], ['srch', 'بحث', '/search', 'ef-ts'], ['cart', 'السلة', '/cart'], ['wa', 'واتساب', WA]].map(function (x, i) {
      return '<a class="' + (x[3] || '') + (i === on ? ' on' : '') + '" href="' + x[2] + '">' + ic(x[0]) + x[1] + '</a>';
    }).join('') + '</nav>'));
    document.body.appendChild(el('<a class="ef-wa" aria-label="واتساب" target="_blank" rel="noopener" href="' + WA + '">' + ic('wa') + '</a>'));
  });
  if (location.hash === '#ef-makes') window.addEventListener('load', function () { setTimeout(function () { var s = $('#ef-makes'); if (s) s.scrollIntoView(); }, 300); });
})();
