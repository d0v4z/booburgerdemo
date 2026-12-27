/* Boo Burger: language, order, menu, reservations, WhatsApp and the shout. The menu lives in data.js and /admin. */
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
  var sel = {};
  var card = function (m, c, i) { var O = opts(m), k = sel[m.id] || 0, o = O && O[k] || null, d = o && tx(o.note) || tx(m.desc); return '<article class="cd ' + (c || '') + (m.soldout ? ' so' : '') + '" data-id="' + esc(m.id) + '" style="--i:' + (i || 0) + '">' + (m.img ? '<div class="im">' + pic(m) + '</div>' : '') + '<h3>' + esc(tx(m.name)) + '</h3>' + (d ? '<p>' + esc(d) + '</p>' : '') + (O ? '<div class="ops" role="radiogroup">' + O.map(function (x, j) { return '<button type="button" role="radio" data-op="' + j + '" aria-checked="' + (j === k) + '">' + esc(tx(x)) + '</button>'; }).join('') + '</div>' : '') + '<div class="ft"><span class="pr">' + pr(o ? o.price : m.price) + '</span>' + ac(O ? m.id + '|' + k : m.id) + '</div></article>'; };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-op]'); if (!b) return; var c = b.closest('.cd'), m = item(c.dataset.id); sel[m.id] = +b.dataset.op; $$('.cd[data-id="' + m.id + '"]').forEach(function (x) { var t = document.createElement('div'); t.innerHTML = card(m, x.className.replace('cd', '').replace('so', '')); var f = t.firstChild, p = $('p', x); ['.ops', '.ft'].forEach(function (q) { $(q, x).replaceWith($(q, f)); }); var n = $('p', f); if (p) p.remove(); if (n) $('h3', x).after(n); }); var n = $('.cd[data-id="' + m.id + '"] [data-op="' + sel[m.id] + '"]'); if (n) n.focus({ preventScroll: true }); });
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

  /* the bell in the header counts the order; the dock keeps order and reserve in reach after the hero */
  var B = $('#ob'), K = $('#dock'), hero = $('#hero'), body = document.body.classList;
  function bell() { if (!B) return; var s = sum(); $('#obn').textContent = s.n || ''; B.classList.toggle('n', s.n > 0); $('#dko').href = R + (s.n ? 'order/' : 'menu/'); $('#dko').textContent = s.n ? tr('View order, ', 'شوف طلبك، ') + usd(s.t) : tr('Order now', 'اطلب هلّق'); K.classList.toggle('v', body.contains('mpage')); float(); }
  function float() { if (!B) return; var n = sum().n, f = $('#rsv'), r = f && f.getBoundingClientRect(); $('#hd').classList.toggle('on', scrollY > 30); var sm = innerWidth < 861; $('#wa').classList.toggle('away', !!hero && sm && scrollY < innerHeight * .5); K.classList.toggle('off', body.contains('opage') || body.contains('rpage') || (body.contains('mpage') && !n) || (!!hero && scrollY < innerHeight * .7) || (!!r && r.top < innerHeight - 120 && r.bottom > 160)); }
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
  function home() {
    if (!hero) return; var T = item('tray');
    if (T) { $('[data-name]').textContent = tx(T.name); $('[data-desc]').textContent = tx(T.desc); $('.price').textContent = pr(T.price); $('.tb .ac').innerHTML = ctl('tray'); } $('.tray').hidden = !T;
    var P = D.menu.filter(function (m) { return m.best && !m.hidden && m.img; }); if (P.length < 4) P = ['wings', 'swiss', 'shrimp', 'lebanese', 'nashville', 'messy', 'mix'].map(item).filter(Boolean);
    $('#rail').innerHTML = P.map(function (m, i) { return card(m, 'rv', Math.min(i, 4)); }).join('');
    var IM = { kilo: 'shrimp', burgers: 'juicy', sides: 'mix' };
    $('#ctg').innerHTML = D.cats.map(function (c) { var L = byCat(c.id), w = L.filter(function (m) { return m.img; }), g = item(IM[c.id]) || w[0]; return g && g.img ? '<a class="ct rv" href="' + R + 'menu/#' + esc(c.id) + '"><img src="' + esc(url(g.img)) + '" alt="" loading="lazy"><div><h3>' + esc(tx(c)) + '</h3><span>' + tr('from ', 'من ') + usd(Math.min.apply(0, L.map(low).filter(has))) + '</span></div></a>' : ''; }).join('');
  }
  if (!RM) $$('[data-px]').forEach(function (im) { var f = function () { var b = im.parentNode.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return; im.style.transform = 'translate3d(0,' + (-13.5 * Math.max(0, Math.min(1, (innerHeight - b.top) / (innerHeight + b.height)))).toFixed(2) + '%,0)'; }; addEventListener('scroll', f, { passive: true }); f(); });

  /* branches */
  var num = function (b) { var w = String(b.phone || '').replace(/\D/g, '').replace(/^00/, ''); return /^961/.test(w) ? w : '961' + w.replace(/^0/, ''); };
  var waLink = function (b, t) { return 'https://wa.me/' + num(b) + '?text=' + encodeURIComponent(t); };
  var hi = function (b) { return tr('Hi Boo Burger ' + tx(b.name) + '! I want to order: ', 'مرحبا بو برغر ' + tx(b.name) + '! بدّي أطلب: '); };
  function shops() {
    var L = D.info.branches || [], el = $('#brs');
    if (el) el.innerHTML = L.map(function (b) { return '<div class="bc rv"><h3>' + esc(tx(b.name)) + '</h3><p>' + (tx(b.street) !== tx(b.name) ? esc(tx(b.street)) + '. ' : '') + tr('Call ', 'اتصل ') + [b.phone, b.phone2].filter(Boolean).map(function (p) { return '<a data-call dir="ltr" href="tel:+961' + String(p).replace(/\D/g, '').replace(/^(961|0)/, '') + '">' + esc(p) + '</a>'; }).join(tr(' or ', ' أو ')) + '</p><div class="bcl"><a class="tl" data-wal target="_blank" rel="noopener" href="' + waLink(b, hi(b)) + '">WhatsApp</a><a class="tl" data-map target="_blank" rel="noopener" href="' + esc(b.map) + '">' + tr('Map', 'الخريطة') + '</a></div></div>'; }).join('');
    if ($('#wal')) $('#wal').innerHTML = '<b>' + tr('Which branch?', 'أي فرع؟') + '</b>' + L.map(function (b) { return '<a data-wal target="_blank" rel="noopener" href="' + waLink(b, hi(b)) + '">' + esc(tx(b.name)) + '</a>'; }).join('');
  }
  var W = $('#wa');
  function wopen(on) { if (!W) return; W.classList.toggle('op', on); $('#wal').inert = !on; $('#wab').setAttribute('aria-expanded', on); }
  document.addEventListener('click', function (e) {
    if (e.target.closest('#wab')) return wopen(!W.classList.contains('op')); wopen(false);
    [['[data-wal]', 'whatsapp_click'], ['[data-call]', 'call_click'], ['[data-map]', 'map_click']].forEach(function (x) { if (e.target.closest(x[0])) track(x[1]); });
  });

  /* menu: tabs, search, a photo on every dish that has one */
  var ML = $('#ml'), norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي'); }, lock = 0;
  function menu() {
    if (!ML) return; var q = norm($('#q').value.trim());
    var C = D.cats.map(function (c) { return { c: c, m: byCat(c.id).filter(function (m) { return !q || norm([m.name.en, m.name.ar, m.desc && m.desc.en, m.desc && m.desc.ar, c.en, c.ar].concat((m.opts || []).map(function (o) { return o.en + ' ' + o.ar; })).join(' ')).indexOf(q) > -1; }) }; }).filter(function (x) { return x.m.length; });
    $('#none').hidden = !!C.length; $('#tabs').hidden = !C.length;
    $('#tabs div').innerHTML = C.map(function (x, i) { return '<a href="#' + esc(x.c.id) + '" class="' + (i ? '' : 'on') + '">' + esc(tx(x.c)) + '</a>'; }).join('');
    ML.innerHTML = C.map(function (x) {
      var P = x.m.filter(function (m) { return m.img; }), N = x.m.filter(function (m) { return !m.img; }), lead = x.c.id === 'kilo' || P.length % 4 === 3;
      return '<section id="' + esc(x.c.id) + '"><h2>' + esc(tx(x.c)) + '</h2>' + (P.length ? '<div class="grid">' + P.map(function (m, i) { return card(m, 'rv' + (lead && !i && P.length > 2 ? ' big' : ''), i % 4); }).join('') + '</div>' : '') +
        (N.length ? '<div class="lst">' + N.map(function (m) { return '<div class="rw' + (m.soldout ? ' so' : '') + '"><div><h3>' + esc(tx(m.name)) + '</h3>' + (tx(m.desc) ? '<p>' + esc(tx(m.desc)) + '</p>' : '') + '</div><span class="pr">' + pr(low(m)) + '</span>' + ac(first(m)) + '</div>'; }).join('') + '</div>' : '') + '</section>';
    }).join('');
  }
  function mark(id) { $$('#tabs a').forEach(function (a) { var on = a.getAttribute('href') === '#' + id; if (on && !a.classList.contains('on')) { var p = a.parentNode; p.scrollTo({ left: a.offsetLeft - (p.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' }); } a.classList.toggle('on', on); }); }
  if (ML) {
    addEventListener('scroll', function () { if (lock > Date.now()) return; var c = null; $$('section', ML).forEach(function (s) { if (!c || s.getBoundingClientRect().top < 260) c = s.id; }); if (c) mark(c); }, { passive: true });
    $('#tabs').onclick = function (e) { var a = e.target.closest('a'); if (a) { lock = Date.now() + 1000; mark(a.getAttribute('href').slice(1)); } };
    $('#q').oninput = function () { menu(); $$('.rv', ML).forEach(function (x) { x.classList.add('in'); }); };
  }

  /* reservations: branch, day, time, guests, then WhatsApp. The night runs until 5:30, so 1 AM belongs to the evening before */
  var V = $('#rsv'), rs = { b: get('boo-br', ''), d: 0, t: '', g: 4 };
  function beirut() { var p = {}; new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Beirut', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; }); return p; }
  function night(i) { var n = beirut(), d = new Date(Date.UTC(n.year, n.month - 1, n.day - (n.hour < 6 ? 1 : 0))); d.setUTCDate(d.getUTCDate() + i); return d; }
  var LOC = function () { return ar() ? 'ar-LB-u-nu-latn' : 'en-GB'; }, fmt = function (d, o) { return new Intl.DateTimeFormat(LOC(), Object.assign({ timeZone: 'UTC' }, o)).format(d); };
  var clock = function (t) { var h = Math.floor(t) % 24, m = t % 1 ? ':30' : ':00'; return (h % 12 || 12) + m + (ar() ? (h < 6 ? ' بعد نص الليل' : h < 12 ? ' الصبح' : h < 18 ? ' العصر' : ' المسا') : h < 12 ? ' AM' : ' PM'); };
  function slots() { var a = [], n = beirut(), now = n.hour + n.minute / 60 + (n.hour < 6 ? 24 : 0); for (var t = 6; t < 30; t += .5) if (rs.d || t > now + .4) a.push(t); return a; }
  function radios(el, name, L, v) { el.innerHTML = L.map(function (x) { return '<label><input type="radio" name="' + name + '" value="' + esc(x[0]) + '"' + (String(x[0]) === String(v) ? ' checked' : '') + '><span>' + x[1] + '</span></label>'; }).join(''); }
  function mid(el) { var c = $('input:checked', el); if (c) { c = c.parentNode; el.scrollLeft += c.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - c.offsetWidth) / 2; } }
  function times() { var S = slots(); if (S.indexOf(+rs.t) < 0 || rs.t === '') rs.t = S.indexOf(20) > -1 ? 20 : S[0]; radios($('#tms'), 'rt', S.map(function (t) { return [t, clock(t)]; }), rs.t); mid($('#tms')); }
  function when() { var d = night(rs.d), late = rs.t >= 24, r = new Date(d); if (late) r.setUTCDate(r.getUTCDate() + 1); return fmt(r, { weekday: 'long', day: 'numeric', month: 'long' }) + tr(', ', '، ') + clock(rs.t) + (late ? tr(' (' + fmt(d, { weekday: 'long' }) + ' night)', ' (ليلة ' + fmt(d, { weekday: 'long' }) + ')') : ''); }
  function rsum() { var b = D.info.branches.filter(function (x) { return x.id === rs.b; })[0]; $('#gst b').textContent = rs.g; $('#gst [data-g="-1"]').disabled = rs.g < 2; $('#rsum').textContent = tr('Table for ' + rs.g, 'طاولة لـ ' + rs.g) + (b ? tr(' in ', ' ب') + tx(b.name) : '') + tr(', ', '، ') + when(); }
  function reserve() {
    if (!V) return; if (rs.d === 0 && !slots().length) rs.d = 1;
    var L = []; for (var i = 0; i < 14; i++) { var d = night(i); if (i || slots().length || rs.d) L.push([i, (i === 0 ? tr('Today', 'اليوم') : i === 1 ? tr('Tomorrow', 'بكرا') : fmt(d, { weekday: 'short' })) + '<b>' + d.getUTCDate() + '</b>' + fmt(d, { month: 'short' })]); }
    radios($('#days'), 'rd', L, rs.d); times(); rsum();
  }
  if (V) {
    var ME = get('boo-me', {}); if (ME.n) V.n.value = ME.n;
    V.onchange = function (e) { var n = e.target.name, v = e.target.value; if (n === 'rb') { rs.b = v; put('boo-br', v); $('.chs', V).classList.remove('bad'); } if (n === 'rd') { rs.d = +v; times(); } if (n === 'rt') rs.t = +v; $('#rerr').textContent = ''; rsum(); };
    $('#gst').onclick = function (e) { var b = e.target.closest('[data-g]'); if (b) { rs.g = Math.max(1, Math.min(40, rs.g + +b.dataset.g)); rsum(); } };
    V.onsubmit = function (e) {
      e.preventDefault(); var b = D.info.branches.filter(function (x) { return x.id === rs.b; })[0], n = V.n.value.trim(), o = V.o.value.trim();
      if (!b) { $('.chs', V).classList.add('bad'); $('#rerr').textContent = tr('Pick a branch first.', 'نقّي الفرع أول شي.'); return $('.chs input', V).focus(); }
      if (!n) { $('#rerr').textContent = tr('Write the name for the table.', 'اكتب اسم الحجز.'); return V.n.focus(); }
      put('boo-me', Object.assign(get('boo-me', {}), { n: n }));
      var U = waLink(b, [tr('Hi Boo Burger ' + tx(b.name) + '! I want to reserve a table.', 'مرحبا بو برغر ' + tx(b.name) + '! بدّي أحجز طاولة.'), '', when(), tr('People: ', 'عدد الأشخاص: ') + rs.g, tr('Name: ', 'الاسم: ') + n].concat(o ? [tr('Notes: ', 'ملاحظات: ') + o] : []).join('\n')), B2 = $('.btn span', V);
      track('reserve', { branch: b.id, people: rs.g }); B2.textContent = tr('Opening WhatsApp...', 'عم يفتح الواتساب...'); window.open(U, '_blank') || (location.href = U); setTimeout(function () { B2.textContent = tr('Request the table', 'اطلب الطاولة'); }, 2600);
    };
  }

  /* the order page */
  var F = $('#tick'), bSel = get('boo-br', '');
  function order() {
    if (!F) return; var s = sum(); F.hidden = !s.n; $('#emp').hidden = !!s.n; if (!s.n) return;
    $('#lines').innerHTML = lines().map(function (l) { return '<div class="ln' + (l.m.img ? '' : ' np') + '">' + (l.m.img ? '<img src="' + esc(url(l.m.img)) + '" alt="">' : '') + '<div><b class="n">' + esc(tx(l.m.name)) + '</b>' + (l.o ? '<small>' + esc(tx(l.o)) + '</small>' : '') + '</div>' + ac(l.k) + '<span class="pr">' + (has(l.price) ? usd(l.price * l.q) : pr()) + '</span></div>'; }).join('');
    var up = ['fries', 'soft', 'mix'].map(item).filter(function (m) { return m && !m.soldout && !opts(m) && !cart[m.id]; });
    $('#addm').innerHTML = up.map(function (m) { return '<button type="button" data-up="' + esc(m.id) + '">+ ' + esc(tx(m.name)) + ' ' + pr(m.price) + '</button>'; }).join('');
    $('#tot').textContent = usd(s.t); $('#lbp').textContent = lbp(s.t); mode();
  }
  function mode() { var t = F.t.value; $('#af').hidden = $('#dn').hidden = t !== 'delivery'; $('#tf').hidden = t !== 'table'; $('.cod').hidden = t === 'table'; }
  function pick() { $$('[data-brs]').forEach(function (el) { el.innerHTML = D.info.branches.map(function (b) { return '<label><input type="radio" name="' + el.dataset.brs + '" value="' + esc(b.id) + '"' + (bSel === b.id ? ' checked' : '') + '><span>' + esc(tx(b.name)) + '</span></label>'; }).join(''); }); }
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
    t.innerHTML = D.cats.map(function (c) { var L = byCat(c.id); return L.length ? '<section><h2><span>' + esc(c.en) + '</span><span lang="ar" dir="rtl">' + esc(c.ar) + '</span></h2>' + L.map(function (m) { return '<div class="ti' + (m.img ? '' : ' no') + '">' + (m.img ? pic(m) : '') + '<div><b>' + esc(m.name.en) + '</b><span class="a" lang="ar">' + esc(m.name.ar) + '</span>' + (m.desc && m.desc.en ? '<p>' + esc(m.desc.en) + '</p>' : opts(m) && tx(m.opts[0].note) ? '<p>' + esc(m.opts[0].note.en) + '</p>' : '') + (m.soldout ? '<p>Sold out · خلص</p>' : '') + '</div><span class="pr">' + (opts(m) ? m.opts.map(function (o) { return '<span>' + esc(o.en) + ' ' + usd(o.price) + '</span>'; }).join('') : has(m.price) ? usd(m.price) + '<small>' + (m.price * (+D.info.rate || 90000) / 1000 | 0).toLocaleString('en-US') + ',000 LBP</small>' : 'Ask') + '</span></div>'; }).join('') + '</section>' : ''; }).join('');
  }

  var IO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var t = e.target; (t.parentNode.id === 'rail' ? $$('#rail .cd') : [t]).forEach(function (x) { x.classList.add('in'); IO.unobserve(x); }); } }); }, { rootMargin: '0px 0px -8% 0px' });
  var VO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !RM) e.target.play().catch(function () {}); else e.target.pause(); }); }, { threshold: .15 });
  $$('[data-play]').forEach(function (v) { VO.observe(v); });
  function paint() {
    $$('[data-en]').forEach(function (e) { e.textContent = e.dataset[ar() ? 'ar' : 'en']; }); var l = $('#lang'); if (l) { l.textContent = ar() ? 'EN' : 'عربي'; l.setAttribute('aria-label', ar() ? 'English' : 'العربية'); }
    $$('[data-ig]').forEach(function (a) { a.href = 'https://www.instagram.com/' + D.info.insta + '/'; });
    $$('[data-ph-en]').forEach(function (e) { e.placeholder = e.dataset[ar() ? 'phAr' : 'phEn']; }); var seen = $$('.rv.in').length; home(); shops(); menu(); pick(); reserve(); order(); table(); bell(); if (window.LIVE && LIVE.paint) LIVE.paint();
    $$('.rv:not(.in)').forEach(function (e) { if (seen && e.getBoundingClientRect().top < innerHeight) e.classList.add('in'); else IO.observe(e); });
  }
  paint(); addEventListener('lv:data', paint);
  if (location.hash && ML) { var g = document.getElementById(location.hash.slice(1)); if (g) g.scrollIntoView({ behavior: 'instant' }); }
  if ($('#lang')) $('#lang').onclick = function () {
    var f = function () { var a = !ar(); H.lang = a ? 'ar' : 'en'; H.dir = a ? 'rtl' : 'ltr'; try { localStorage.setItem('boo-lang', H.lang); } catch (e) {} paint(); };
    if (document.startViewTransition && !RM) document.startViewTransition(f); else f();
  };
  var A = $('#drop');
  function drop(on) { if (!A) return; A.classList.toggle('op', on); $('#hd').classList.toggle('op', on); A.inert = !on; $('#more').setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; }
  if (A) { $('#more').onclick = function () { drop(!A.classList.contains('op')); }; A.onclick = function (e) { if (e.target.closest('a')) drop(false); }; addEventListener('keydown', function (e) { if (e.key === 'Escape') { drop(false); wopen(false); } }); }
  addEventListener('pageshow', function (e) { if (e.persisted) { cart = get('boo-order', {}); drop(false); paint(); } });
  var P = $('#ply'); if (P) P.onclick = function () { var v = $('#full'); $('.sth').classList.add('on'); v.controls = true; v.play(); track('watch_walk'); };
})();
