/* Boo Burger: language, order, menu window, WhatsApp and the shout. The menu lives in data.js and /admin. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var H = document.documentElement, R = H.dataset.r || '', RM = matchMedia('(prefers-reduced-motion: reduce)').matches, D = window.BOO;
  var ar = function () { return H.lang === 'ar'; }, tr = function (e, a) { return ar() ? a : e; }, tx = function (o) { return (o && (ar() ? o.ar || o.en : o.en)) || ''; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var get = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var track = function (n, p) { if (window.va) window.va('event', { name: n, data: p }); };
  var has = function (n) { return n != null && n !== '' && !isNaN(n); };
  var usd = function (n) { n = Math.round(n * 100) / 100; return '\u2066$' + (n % 1 ? n.toFixed(2) : n) + '\u2069'; };
  var plain = function (v) { return String(v).replace(/[\u2066\u2069]/g, ''); };
  var pr = function (n) { return has(n) ? usd(n) : tr('Ask us', 'اسألنا'); };
  var lbp = function (n) { return '\u2066' + (Math.round(n * (+D.info.rate || 90000) / 1000) * 1000).toLocaleString('en-US') + '\u2069 ' + tr('LBP', 'ل.ل'); };
  if (window.LIVE) window.LIVE.money = usd;
  var item = function (id) { return D.menu.find(function (m) { return m.id === id && !m.hidden; }); };
  var byCat = function (c) { return D.menu.filter(function (m) { return m.cat === c && !m.hidden; }); };
  var opts = function (m) { return m.opts && m.opts.length ? m.opts : null; };
  var low = function (m) { return opts(m) ? Math.min.apply(0, m.opts.map(function (o) { return +o.price; })) : m.price; };
  var url = function (i) { return /^(https?:|data:)/.test(i) ? i : R + i; };
  var pic = function (m, eager) { return '<img src="' + esc(url(m.img)) + '" alt="' + esc(tx(m.name)) + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async">'; };

  /* the order: "id" or "id|2" (option) = quantity */
  var cart = get('boo-order', {});
  function line(k) { var a = k.split('|'), m = item(a[0]); if (!m || m.soldout) return null; var o = opts(m) ? m.opts[+a[1] || 0] : null; return { k: k, m: m, o: o, q: cart[k], price: o ? +o.price : has(m.price) ? +m.price : null }; }
  var lines = function () { return Object.keys(cart).map(line).filter(Boolean); };
  var sum = function () { var t = 0, n = 0; lines().forEach(function (l) { n += l.q; t += (l.price || 0) * l.q; }); return { t: t, n: n }; };
  function set(k, q) { if (q > 0) cart[k] = Math.min(q, 50); else delete cart[k]; put('boo-order', cart); $$('[data-ac="' + k + '"]').forEach(function (e) { e.innerHTML = ctl(k); }); bell(); }
  function ctl(k) {
    var l = line(k); if (!l) return '<span class="sold">' + tr('Sold out', 'خلص') + '</span>'; var n = esc(tx(l.m.name));
    return l.q ? '<span class="stp"><button type="button" data-d="-1" aria-label="' + tr('One less ', 'نقّص ') + n + '">−</button><b>' + l.q + '</b><button type="button" data-d="1" aria-label="' + tr('One more ', 'زيد ') + n + '">+</button></span>' : '<button type="button" class="add" data-d="1" aria-label="' + tr('Add ', 'زيد ') + n + '">' + tr('Add', 'زيد') + '</button>';
  }
  var ac = function (k) { return '<span class="ac" data-ac="' + esc(k) + '">' + ctl(k) + '</span>'; };
  var first = function (m) { return opts(m) ? m.id + '|0' : m.id; };
  function plus(k) { var l = line(k); if (!l) return; set(k, (cart[k] || 0) + 1); $('#say').textContent = tx(l.m.name) + tr(' added', ' انزاد'); track('add_to_cart', { item: l.m.name.en }); ding(); if (l.m.id === 'tray') shout(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ac] [data-d]'); if (!b) return; var h = b.closest('[data-ac]'), k = h.dataset.ac, L = b.closest('.ln');
    if (+b.dataset.d > 0) plus(k); else { set(k, (cart[k] || 0) - 1); if (L && !cart[k] && !RM) { L.classList.add('go'); return setTimeout(order, 230); } }
    if (L) order(); else { var f = $('[data-d="' + b.dataset.d + '"]', h) || $('button', h); if (f) f.focus({ preventScroll: true }); }
  });

  /* the bell: goes to the order once there is something on it */
  var B = $('#bell'), hero = $('.hero');
  function bell() { if (!B) return; var s = sum(); B.href = R + (s.n ? 'order/' : 'menu/'); $('span', B).textContent = s.n ? tr(s.n + (s.n > 1 ? ' items, ' : ' item, '), 'طلبك (' + s.n + ')، ') + usd(s.t) : tr('Order now', 'اطلب هلّق'); float(); }
  function float() { if (!B) return; var n = sum().n, p = document.body.classList; B.classList.toggle('off', p.contains('opage') || (!n && (p.contains('mpage') || !!hero && hero.getBoundingClientRect().bottom > 140))); }
  function ding() { if (!B) return; B.classList.remove('ding'); B.offsetWidth; B.classList.add('ding'); }
  addEventListener('scroll', float, { passive: true });

  /* the shout: Ibrahim's own video, with its sound, when a tray is added or an order is sent */
  var SH = $('#shout'), sT;
  function hush() { clearTimeout(sT); if (!SH || SH.hidden) return; SH.classList.add('bye'); $('video', SH).pause(); setTimeout(function () { SH.hidden = true; SH.classList.remove('bye'); }, 300); }
  function shout() { if (!SH || RM) return; var v = $('video', SH), h = $('#hvid'); if (h) h.pause(); SH.classList.remove('bye'); SH.hidden = false; v.currentTime = 0; v.play().catch(function () {}); clearTimeout(sT); sT = setTimeout(hush, 3700); }
  if (SH) { SH.onclick = hush; addEventListener('keydown', function (e) { if (e.key === 'Escape') hush(); }); }
  var hv = $('#hvid');
  if (hv) { if (RM) hv.poster = R + 'img/shout1.webp'; else hv.play().catch(function () { hv.poster = R + 'img/shout1.webp'; }); $('#snd').onclick = function () { hv.muted = false; hv.currentTime = 0; hv.play(); track('hear_shout'); }; }

  /* home */
  var WHO = [[['Just me', 'أنا وبس'], ['juicy', 'fries', 'soft']], [['Two of us', 'نحنا تنين'], ['wings1', 'lebanese']], [['The whole table', 'الطاولة كلّها'], ['tray', 'mix', 'nashville']]], who = 1;
  function eat() {
    var w = $('#wop'); if (!w) return;
    w.innerHTML = WHO.map(function (x, i) { return '<button type="button" role="radio" aria-checked="' + (i === who) + '" data-w="' + i + '">' + tr(x[0][0], x[0][1]) + '</button>'; }).join(''); plate();
  }
  function plate() {
    var L = WHO[who][1].map(item).filter(function (m) { return m && !m.soldout; }), P = L.filter(function (m) { return m.img; }), t = L.reduce(function (s, m) { return s + (+low(m) || 0); }, 0);
    $('#wt').innerHTML = '<div class="pls" style="--w:' + [58, 58, 50, 38][P.length] + '%">' + P.map(function (m, i) { return '<img src="' + esc(url(m.img)) + '" alt="" loading="lazy" style="--i:' + i + '">'; }).join('') + '</div><div class="wsm"><p>' + esc(L.map(function (m) { return tx(m.name); }).join(' + ')) + '</p><button type="button" class="btn lm" data-all><span>' + tr('Add it all, ', 'زيدهن كلهن، ') + usd(t) + '</span></button></div>';
  }
  document.addEventListener('click', function (e) {
    var w = e.target.closest('[data-w]'), a = e.target.closest('[data-all]');
    if (w) { who = +w.dataset.w; $$('[data-w]').forEach(function (b, i) { b.setAttribute('aria-checked', i === who); }); plate(); }
    if (a) { WHO[who][1].forEach(function (id) { var m = item(id); if (m && !m.soldout) set(first(m), (cart[first(m)] || 0) + 1); }); ding(); track('add_combo', { combo: WHO[who][0][0] }); if (who === 2) shout(); a.classList.add('ok'); $('span', a).textContent = tr('Added', 'انزادوا'); setTimeout(function () { if (a.isConnected) plate(); }, 1900); }
  });
  function home() {
    if (!hero) return; $$('[data-price]').forEach(function (e) { var m = item(e.dataset.price); if (m) e.textContent = pr(low(m)); });
    eat();
    $('#kg').innerHTML = ['tray', 'wings1', 'shrimp1', 'riyash'].map(item).filter(Boolean).map(function (m) { return '<article class="kt">' + (m.img ? pic(m) : '') + '<div><h3>' + esc(tx(m.name)) + '</h3>' + (tx(m.desc) ? '<p>' + esc(tx(m.desc)) + '</p>' : '') + '<div class="kf"><span class="pr">' + pr(low(m)) + '</span>' + ac(first(m)) + '</div></div></article>'; }).join('');
    var b = byCat('burgers').filter(function (m) { return m.img; }), best = b.filter(function (m) { return m.best; }); if (best.length > 2) b = best;
    $('#arches').innerHTML = b.slice(0, 8).map(function (m, i) { return '<article class="ar rv" style="--i:' + Math.min(i, 4) + '"><div class="im">' + pic(m) + '</div><h3>' + esc(tx(m.name)) + '</h3><p>' + esc(tx(m.desc)) + '</p><div class="af"><span class="pr">' + pr(low(m)) + '</span>' + ac(first(m)) + '</div></article>'; }).join('');
    var lo = Math.min.apply(0, byCat('burgers').map(low).filter(has)); $('#fa').textContent = tr('Burgers from ', 'برغر من ') + usd(lo);
  }

  /* branches */
  var num = function (b) { var w = String(b.phone || '').replace(/\D/g, '').replace(/^00/, ''); return /^961/.test(w) ? w : '961' + w.replace(/^0/, ''); };
  var waLink = function (b, t) { return 'https://wa.me/' + num(b) + '?text=' + encodeURIComponent(t); };
  var hi = function (b) { return tr('Hi Boo Burger ' + tx(b.name) + '! I want to order: ', 'مرحبا بو برغر ' + tx(b.name) + '! بدّي أطلب: '); };
  var WAI = $('#wab') ? $('#wab svg').outerHTML : '';
  function shops() {
    var L = D.info.branches || [], el = $('#brs');
    if (el) el.innerHTML = L.map(function (b) { return '<div class="bc rv"><h3>' + esc(tx(b.name)) + '</h3><p>' + (tx(b.street) !== tx(b.name) ? esc(tx(b.street)) + '. ' : '') + tr('Call ', 'اتصل ') + [b.phone, b.phone2].filter(Boolean).map(function (p) { return '<a data-call dir="ltr" href="tel:+961' + String(p).replace(/\D/g, '').replace(/^(961|0)/, '') + '">' + esc(p) + '</a>'; }).join(tr(' or ', ' أو ')) + '</p><div class="bcl"><a class="lk g" data-wal target="_blank" rel="noopener" href="' + waLink(b, hi(b)) + '">' + WAI + 'WhatsApp</a><a class="lk" data-map target="_blank" rel="noopener" href="' + esc(b.map) + '">' + tr('Map', 'الخريطة') + '</a></div></div>'; }).join('');
    if ($('#wal')) $('#wal').innerHTML = '<b>' + tr('Which branch?', 'أي فرع؟') + '</b>' + L.map(function (b) { return '<a data-wal target="_blank" rel="noopener" href="' + waLink(b, hi(b)) + '">' + esc(tx(b.name)) + '</a>'; }).join('');
  }
  var W = $('#wa');
  function wopen(on) { if (!W) return; W.classList.toggle('op', on); $('#wal').inert = !on; $('#wab').setAttribute('aria-expanded', on); }
  document.addEventListener('click', function (e) {
    if (e.target.closest('#wab')) return wopen(!W.classList.contains('op')); wopen(false);
    [['[data-wal]', 'whatsapp_click'], ['[data-call]', 'call_click'], ['[data-map]', 'map_click']].forEach(function (x) { if (e.target.closest(x[0])) track(x[1]); });
  });

  /* menu: a window that shows the dish you are reading */
  var cur = '', ML = $('#ml');
  function menu() {
    if (!ML) return; var C = D.cats.map(function (c) { return { c: c, m: byCat(c.id) }; }).filter(function (x) { return x.m.length; }); cur = '';
    $('#wph').innerHTML = '';
    $('#ixl').innerHTML = C.map(function (x) { return '<a href="#' + esc(x.c.id) + '">' + esc(tx(x.c)) + '</a>'; }).join('');
    ML.innerHTML = C.map(function (x) {
      return '<section id="' + esc(x.c.id) + '"><h2>' + esc(tx(x.c)) + '</h2>' + x.m.map(function (m) {
        var O = opts(m); return '<article class="rw' + (m.soldout ? ' so' : '') + '" data-id="' + esc(m.id) + '"><div class="t"><h3>' + esc(tx(m.name)) + '</h3>' + (tx(m.desc) ? '<p>' + esc(tx(m.desc)) + '</p>' : '') + '</div><span class="pr">' + (O ? tr('from ', 'من ') : '') + pr(low(m)) + '</span>' + (O && !m.soldout ? '<div class="ops">' + O.map(function (o, i) { return '<span class="lk">' + esc(tx(o)) + ' ' + pr(o.price) + '</span>' + ac(m.id + '|' + i); }).join('') + '</div>' : ac(first(m))) + '</article>';
      }).join('') + '</section>';
    }).join(''); look();
  }
  function frame(id) {
    var m = item(id), w = $('#wph'); if (!m || cur === id) return; cur = id;
    $$('.rw', ML).forEach(function (r) { r.classList.toggle('cur', r.dataset.id === id); });
    var k = m.img || 'np-' + id, el = $$('*', w).filter(function (x) { return x.dataset.k === k; })[0];
    if (!el) { el = document.createElement(m.img ? 'img' : 'div'); el.dataset.k = k; if (m.img) { el.src = url(m.img); el.alt = ''; } else { el.className = 'np'; el.textContent = tx(m.name); } w.appendChild(el); el.offsetWidth; }
    var on = function () { if (cur !== id) return; $$('.on', w).forEach(function (x) { if (x !== el) x.classList.remove('on'); }); el.classList.add('on'); };
    if (m.img && !el.complete) el.onload = on; else on();
    $$('#ixl a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + m.cat); }); var c = D.cats.filter(function (x) { return x.id === m.cat; })[0]; $('#ix span').textContent = tx(c);
  }
  var hov = 0;
  function look() {
    if (!ML || hov > Date.now()) return; var wide = innerWidth > 860, y = wide ? innerHeight * .42 : $('#win').getBoundingClientRect().bottom + 112, best = null, bd = 1e9;
    $$('.rw', ML).forEach(function (r) { var b = r.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - y); if (d < bd) { bd = d; best = r; } });
    if (scrollY < 40) best = $('.rw', ML); if (best) frame(best.dataset.id);
  }
  if (ML) {
    addEventListener('scroll', look, { passive: true });
    ML.addEventListener('pointerover', function (e) { var r = e.target.closest('.rw'); if (r && e.pointerType === 'mouse') { hov = Date.now() + 500; frame(r.dataset.id); } });
    var ix = function (on) { $('#win').classList.toggle('op', on); $('#ix').setAttribute('aria-expanded', on); };
    $('#ix').onclick = function () { ix(!$('#win').classList.contains('op')); };
    $('#ixl').onclick = function (e) { if (e.target.closest('a')) ix(false); };
  }

  /* the ticket */
  var F = $('#tick'), bSel = get('boo-br', '');
  function order() {
    if (!F) return; var s = sum(); F.hidden = !s.n; $('#emp').hidden = !!s.n; if (!s.n) return;
    $('#tkt').textContent = new Intl.DateTimeFormat(ar() ? 'ar-LB-u-nu-latn' : 'en-GB', { timeZone: 'Asia/Beirut', weekday: 'long', hour: 'numeric', minute: '2-digit' }).format(new Date());
    $('#lines').innerHTML = lines().map(function (l) { return '<div class="ln"><div><b class="n">' + esc(tx(l.m.name)) + '</b>' + (l.o ? '<small>' + esc(tx(l.o)) + '</small>' : '') + '</div>' + ac(l.k) + '<span class="pr">' + (has(l.price) ? usd(l.price * l.q) : pr()) + '</span></div>'; }).join('');
    var up = ['fries', 'soft', 'mix'].map(item).filter(function (m) { return m && !m.soldout && !opts(m) && !cart[m.id]; });
    $('#addm').innerHTML = up.map(function (m) { return '<button type="button" data-up="' + esc(m.id) + '">+ ' + esc(tx(m.name)) + ' ' + pr(m.price) + '</button>'; }).join('');
    $('#tot').textContent = usd(s.t); $('#lbp').textContent = lbp(s.t); mode();
  }
  function mode() { var t = F.t.value; $('#af').hidden = $('#dn').hidden = t !== 'delivery'; $('#tf').hidden = t !== 'table'; $('.cod').hidden = t === 'table'; }
  function pick() { if (F) $('#bpk').innerHTML = D.info.branches.map(function (b) { return '<label><input type="radio" name="b" value="' + esc(b.id) + '"' + (bSel === b.id ? ' checked' : '') + '><span>' + esc(tx(b.name)) + '</span></label>'; }).join(''); }
  if (F) {
    var me = get('boo-me', {}); if (me.n) F.n.value = me.n; if (me.a) F.a.value = me.a;
    F.addEventListener('change', function (e) { if (e.target.name === 'b') { bSel = e.target.value; put('boo-br', bSel); $('#bpk').classList.remove('bad'); } $('#err').textContent = ''; mode(); });
    $('#addm').onclick = function (e) { var b = e.target.closest('[data-up]'); if (b) { plus(b.dataset.up); order(); } };
    F.onsubmit = function (e) {
      e.preventDefault(); var t = F.t.value, n = F.n.value.trim(), a = F.a.value.trim(), tn = F.tn.value.trim(), er = function (m, f) { $('#err').textContent = m; f.focus(); }, b = D.info.branches.filter(function (x) { return x.id === bSel; })[0];
      if (!b) { $('#bpk').classList.add('bad'); return er(tr('Pick a branch first.', 'نقّي الفرع أول شي.'), $('#bpk input')); }
      if (!n) return er(tr('Write your name so they know whose order it is.', 'اكتب اسمك ليعرفوا الطلب لمين.'), F.n);
      if (t === 'delivery' && !a) return er(tr('Write your area and address so they can reach you.', 'اكتب منطقتك وعنوانك ليوصلولك.'), F.a);
      if (t === 'table' && !tn) return er(tr('Write your table number.', 'اكتب رقم طاولتك.'), F.tn);
      put('boo-me', { n: n, a: a }); var s = sum();
      var m = [tr('Hi Boo Burger ' + tx(b.name) + '! My order:', 'مرحبا بو برغر ' + tx(b.name) + '! طلبي:'), ''].concat(lines().map(function (l) { return l.q + ' x ' + tx(l.m.name) + (l.o ? ' (' + tx(l.o) + ')' : '') + ': ' + plain(has(l.price) ? usd(l.price * l.q) : pr()); }), ['', tr('Total: ', 'المجموع: ') + plain(usd(s.t)) + (t === 'delivery' ? tr(' + delivery', ' + التوصيل') : ''), t === 'delivery' ? tr('Deliver to: ', 'توصيل لـ: ') + a : t === 'pickup' ? tr('Pickup', 'باخدو أنا من الفرع') : tr('Table ', 'طاولة ') + tn, tr('Name: ', 'الاسم: ') + n], F.o.value.trim() ? [tr('Notes: ', 'ملاحظات: ') + F.o.value.trim()] : []).join('\n');
      track('send_order', { total: s.t, items: s.n, branch: b.id }); var U = waLink(b, m), sp = $('.send span', F); sp.textContent = tr('Opening WhatsApp...', 'عم يفتح الواتساب...'); shout();
      window.open(U, '_blank') || (location.href = U); setTimeout(function () { paint(); }, 3000);
    };
  }

  /* table menu: both languages, nothing to press */
  function table() {
    var t = $('#tbl'); if (!t) return;
    t.innerHTML = D.cats.map(function (c) { var L = byCat(c.id); return L.length ? '<section><h2><span>' + esc(c.en) + '</span><span lang="ar" dir="rtl">' + esc(c.ar) + '</span></h2>' + L.map(function (m) { return '<div class="ti' + (m.img ? '' : ' no') + '">' + (m.img ? pic(m) : '') + '<div><b>' + esc(m.name.en) + '</b><span class="a" lang="ar">' + esc(m.name.ar) + '</span>' + (m.desc && m.desc.en ? '<p>' + esc(m.desc.en) + '</p>' : '') + (m.soldout ? '<p>Sold out · خلص</p>' : '') + '</div><span class="pr">' + (opts(m) ? m.opts.map(function (o) { return esc(o.en) + ' ' + usd(o.price); }).join('<br>') : has(m.price) ? usd(m.price) + '<small>' + (m.price * (+D.info.rate || 90000) / 1000 | 0).toLocaleString('en-US') + ',000 LBP</small>' : 'Ask') + '</span></div>'; }).join('') + '</section>' : ''; }).join('');
  }

  var IO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var t = e.target; (t.parentNode.id === 'arches' ? $$('.ar') : [t]).forEach(function (x) { x.classList.add('in'); IO.unobserve(x); }); } }); }, { rootMargin: '0px 0px -8% 0px' });
  var VO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !RM) e.target.play().catch(function () {}); else e.target.pause(); }); }, { threshold: .15 });
  $$('[data-play]').forEach(function (v) { VO.observe(v); });
  function paint() {
    $$('[data-en]').forEach(function (e) { e.textContent = e.dataset[ar() ? 'ar' : 'en']; }); var l = $('#lang'); if (l) { l.textContent = ar() ? 'EN' : 'عربي'; l.setAttribute('aria-label', ar() ? 'English' : 'العربية'); }
    $$('[data-ig]').forEach(function (a) { a.href = 'https://www.instagram.com/' + D.info.insta + '/'; });
    var seen = $$('.rv.in').length; home(); shops(); menu(); pick(); order(); table(); bell(); if (window.LIVE && LIVE.paint) LIVE.paint();
    $$('.rv:not(.in)').forEach(function (e) { if (seen && e.getBoundingClientRect().top < innerHeight) e.classList.add('in'); else IO.observe(e); });
  }
  paint(); addEventListener('lv:data', paint);
  if (location.hash && ML) { var g = document.getElementById(location.hash.slice(1)); if (g) g.scrollIntoView({ behavior: 'instant' }); look(); }
  if ($('#lang')) $('#lang').onclick = function () {
    var f = function () { var a = !ar(); H.lang = a ? 'ar' : 'en'; H.dir = a ? 'rtl' : 'ltr'; try { localStorage.setItem('boo-lang', H.lang); } catch (e) {} paint(); };
    if (document.startViewTransition && !RM) document.startViewTransition(f); else f();
  };
  var A = $('#awn');
  function drop(on) { if (!A) return; A.classList.toggle('op', on); $('#drop').inert = !on; $('#more').setAttribute('aria-expanded', on); }
  if (A) { $('#more').onclick = function () { drop(!A.classList.contains('op')); }; $('#drop').onclick = function (e) { if (e.target.closest('a')) drop(false); }; addEventListener('keydown', function (e) { if (e.key === 'Escape') { drop(false); wopen(false); } }); }
  addEventListener('pageshow', function (e) { if (e.persisted) { cart = get('boo-order', {}); drop(false); paint(); } });
  var P = $('#ply'); if (P) P.onclick = function () { var v = $('#full'); $('.sth').classList.add('on'); v.controls = true; v.play(); track('watch_walk'); };
})();
