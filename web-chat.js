/* EGY FILTER website chat button (v238). Added to egyfilter.com with one line in the footer code box. The chat page itself is c.html, loaded only when the customer opens it (or has a conversation from the last 14 days). */
(function () {
  if (window.__egyChat || window.top !== window) return; window.__egyChat = 1;
  /* v371: short links on our own address. /?o = the customers' order page, written into this page so the address stays ours. /?t=KEY an invoice, /?v=KEY a video, /?p#... a price list, /?s the suppliers' page */
  if (/^\/?$/.test(location.pathname)) {
    var B = 'https://hossamhammad123.github.io/rep-tracker/', Q = new URLSearchParams(location.search), k = '', c = function (v) { return String(v || '').replace(/[^A-Za-z0-9_-]/g, ''); };
    if (Q.has('t') && c(Q.get('t')).length > 15) return location.replace(B + 't.html?k=' + c(Q.get('t')) + (Q.get('pdf') === '1' ? '&pdf=1' : ''));
    if (Q.has('v') && c(Q.get('v')).length > 7) return location.replace(B + 'v.html?v=' + c(Q.get('v')));
    if (Q.has('p') && location.hash.length > 5) return location.replace(B + 'pl.html' + location.hash);
    if (Q.has('s') && !Q.get('s')) return location.replace(B + 's.html');
    if (Q.has('o')) {
      k = c(Q.get('o'));
      var cover = document.createElement('div'); cover.setAttribute('role', 'status'); cover.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#fff;color:#14305c;display:flex;align-items:center;justify-content:center;font:700 18px Cairo,Tahoma,Arial,sans-serif;direction:rtl'; cover.textContent = 'بنفتح الكتالوج...';
      document.documentElement.appendChild(cover);
      var old = function () { location.replace(B + 'o.html?k=' + (k || '4VHY7p4hVvMNHEarBaRYAt')); };
      fetch(B + 'o.html').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
        if (!/<main id="m"/.test(h) || !/<head>/.test(h)) throw 0;
        var put = function () { document.open(); document.write(h.replace('<head>', '<head><base href="' + B + '">')); document.close(); setTimeout(function () { if (!document.getElementById('m')) old(); }, 1500); };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
      }).catch(old);
      return;
    }
  }
  var src = (document.currentScript && document.currentScript.src) || 'https://hossamhammad123.github.io/rep-tracker/web-chat.js', base = src.replace(/web-chat\.js.*$/, ''), origin = new URL(base).origin;
  var get = function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, put = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var box, fr, btn, on = false;
  var css = document.createElement('style');
  css.textContent = '#egc-b{position:fixed;left:16px;bottom:84px;z-index:3;display:flex;align-items:center;gap:8px;height:48px;padding:0 16px;border:0;border-radius:24px;background:#14233c;color:#fff;font:700 15px Cairo,Tahoma,Arial,sans-serif;box-shadow:0 4px 14px #0004;cursor:pointer;transition:none!important}' +
    '#egc-b svg{width:22px;height:22px;fill:none;stroke:#e9b23c;stroke-width:2;stroke-linejoin:round}#egc-b i{display:none;position:absolute;top:-6px;right:-4px;min-width:22px;height:22px;line-height:22px;border-radius:11px;background:#d92d20;color:#fff;font-style:normal;font-size:12px;text-align:center;padding:0 5px}' +
    '#egc-w{position:fixed;left:16px;bottom:16px;width:370px;height:min(560px,calc(100vh - 32px));z-index:9999;border-radius:16px;overflow:hidden;box-shadow:0 10px 40px #0005;background:#fff;visibility:hidden;pointer-events:none}#egc-w.on{visibility:visible;pointer-events:auto}#egc-w iframe{width:100%;height:100%;border:0;display:block}' +
    '@media(max-width:767px){#egc-b{left:12px;bottom:calc(74px + env(safe-area-inset-bottom));height:44px;padding:0 14px;font-size:14px}#egc-w{left:0;right:0;top:0;bottom:0;width:100%;height:100%;height:100dvh;border-radius:0}}';
  document.head.appendChild(css);
  function page() { if (!/^\/products\/./.test(location.pathname)) return ''; var h = document.querySelector('.single-title,.single-heading,h1'), t = (h && h.textContent.trim()) || document.title; return '&g=' + encodeURIComponent(location.pathname) + '&t=' + encodeURIComponent(t.replace(/\s+/g, ' ').slice(0, 120)); }
  function load(o) { if (box) return; box = document.createElement('div'); box.id = 'egc-w'; fr = document.createElement('iframe'); fr.title = 'كلّم EGY FILTER'; fr.src = base + 'c.html#k=' + get('egcT') + '&o=' + (o ? 1 : 0) + page(); box.appendChild(fr); document.body.appendChild(box); }
  function show(v) { on = v; if (v) load(1); if (box) box.classList.toggle('on', v); btn.style.display = v ? 'none' : ''; if (fr && fr.contentWindow) fr.contentWindow.postMessage({ egyChat: 1, open: v }, origin); if (!v) btn.focus(); }
  function start() {
    btn = document.createElement('button'); btn.id = 'egc-b'; btn.type = 'button'; btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg><span>كلّمنا هنا</span><i></i>'; btn.onclick = function () { show(true); }; document.body.appendChild(btn);
    /* phones, product page: never over the order button, wherever it is on the screen (it also sticks to the bottom) */
    if (/^\/products\/./.test(location.pathname)) { var place = function () { var bar = document.querySelector('.product-details .add-to-cart-section'), b = ''; if (bar && innerWidth < 768 && !on) { var r = bar.getBoundingClientRect(), e = innerHeight - 74; if (r.height && e - 44 < r.bottom + 6 && e > r.top - 6) b = innerHeight - r.top + 8 + 'px'; } btn.style.bottom = b; };
      addEventListener('scroll', place, { passive: true }); addEventListener('resize', place); setInterval(place, 1000); }
    addEventListener('message', function (e) { if (!fr || e.source !== fr.contentWindow || e.origin !== origin || !e.data || e.data.egyChat !== 1) return; var d = e.data, i = btn.querySelector('i');
      if (d.t && /^[A-Za-z0-9]{24}$/.test(d.t)) put('egcT', d.t); if (d.t) put('egcA', Date.now()); if (d.x) show(false); if (d.ready && on) fr.contentWindow.postMessage({ egyChat: 1, open: true }, origin);
      if ('n' in d) { i.textContent = d.n || ''; i.style.display = d.n ? 'block' : 'none'; } });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && on) show(false); });
    if (get('egcT') && Date.now() - (+get('egcA') || 0) < 14 * 864e5) setTimeout(function () { load(0); }, 4000);
  }
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();
