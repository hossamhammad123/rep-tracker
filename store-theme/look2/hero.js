    var q = function (t) { return '/search?q=' + encodeURIComponent(t); };
    var L = { 'فلتر هواء': PARTS[0][2], 'فلتر زيت': PARTS[1][2], 'فلتر تكييف': PARTS[3][2], 'تيل فرامل': PARTS[4][2], 'فلتر بنزين': q('فلتر بنزين'), 'فلتر فتيس': q('فلتر فتيس') };
    var tags = function (a) { return '<div class="ef-tags">' + a.map(function (t) { return '<a href="' + L[t] + '" data-t="' + t + '">' + t + '</a>'; }).join('') + '</div>'; };
    var hero = el('<section class="ef-hero"><div class="container ef-hg"><div class="ef-ht"><h1>فلاتر عربيتك بالماركة والموديل</h1><p>دوس على ماركة عربيتك، واختار عربيتك من الصور، وهنوريك اللي يركب عليها بسعره. اطلب من الموقع وادفع لما تستلم.</p><a class="ef-gold" href="#ef-makes">اختار ماركة عربيتك</a></div><div class="ef-stage">' + tags(['فلتر هواء', 'فلتر تكييف', 'فلتر بنزين']) + SVGHERE + tags(['فلتر زيت', 'فلتر فتيس', 'تيل فرامل']) + '</div></div></section>');
    slider.before(hero);
    hero.after(secs[0]);
    var h = $('.heading-primary', secs[0]); if (h) h.textContent = 'عربيتك ماركتها إيه؟';
    secs[secs.length - 1].after(el('<section class="ef-steps"><div class="container"><h2>الطلب في 3 خطوات</h2><ol><li><b>اختار عربيتك</b>الماركة باللوجو، وبعدها عربيتك من الصور.</li><li><b>اطلب من الموقع</b>ضيف اللي محتاجه للسلة واكتب عنوانك.</li><li><b>ادفع لما تستلم</b>هنكلمك نأكد الطلب وميعاد التوصيل.</li></ol></div></section>'));
  });
  var lit = function (e) {
    var a = e.target.closest && e.target.closest('.ef-tags a'), g = $('.ef-stage .part'); if (!g) return;
    $$('[data-p]', g).forEach(function (x) { x.classList.toggle('on', !!a && x.getAttribute('data-p') === a.getAttribute('data-t')); });
    g.classList.toggle('dim', !!a);
  };
  document.addEventListener('mouseover', lit); document.addEventListener('focusin', lit);
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null, p;
    if (!t) return;
    if ((p = t.closest('.ef-stage [data-p]'))) { var a = $('.ef-tags a[data-t="' + p.getAttribute('data-p') + '"]'); if (a) location.href = a.href; }
    else if (t.closest('.ef-ts')) { e.preventDefault(); scrollTo(0, 0); $('.ef-search input').focus(); }
  });

