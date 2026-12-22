/* Le bas de la une : quatre dessins à comparer (22 décembre 2026), voir bande.css. ?hb=s, r, q ou p ; ?hbi=0 à 3 (ou 1 à 4 pour p) tient un essai. */
(function () {
  var q = new URLSearchParams(location.search), M = q.get('hb'), host = document.getElementById('host'), root = document.documentElement;
  if (!host || !/^[srqp]$/.test(M || '')) return;
  root.classList.add('bd', 'bd-' + M);
  var tenu = q.has('hbi'), n = +(q.get('hbi') || 0), mt = 0;
  var HS = { diamonds: 206, markets: 236, maisons: 186, clients: 224 }, HR = { diamonds: 316, markets: 392, maisons: 296, clients: 392 }, PO = { diamonds: '50% 60%', markets: '50% 18%', maisons: '50% 70%', clients: '50% 22%' };
  var RB = { 'lab-grown': 'diamonds', trust: 'markets', hand: 'maisons', virtues: 'clients' };
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; }
  /* p : la une passe d'elle-même d'un essai à l'autre, par la bande « comme le menu » (bandeM, une-plus.js). La souris sur un titre prend la main. */
  var pt = 0, pl = null, pn = 0;
  function tour() {
    var hr = host.querySelector('.hr.hr-f'), l = hr && hr.querySelector('.hr-l'); if (!l) return; if (l === pl) return; pl = l; pn = 0;
    var as = l.querySelectorAll('a[data-slug]'), nav = document.querySelector('nav.tb');
    function va(i) { pn = i; if (i) as[i - 1].dispatchEvent(new Event('mouseenter')); else l.dispatchEvent(new Event('mouseleave')); }
    function suite() { clearInterval(pt); if (tenu || matchMedia('(prefers-reduced-motion:reduce)').matches) return; pt = setInterval(function () {
      if (!l.isConnected || document.hidden || innerWidth <= 900 || scrollY > 400 || l.matches(':hover') || l.contains(document.activeElement) || nav.classList.contains('lc-ouv')) return; va((pn + 1) % (as.length + 1)); }, 7000); }
    l.addEventListener('mouseleave', function (e) { if (e.isTrusted) { pn = 0; suite(); } });
    if (tenu) setTimeout(function () { va(n); }, 1200); suite();
  }
  function faire() {
    if (M === 'p') return tour();
    var hr = host.querySelector('.hr.hr-f'), l = hr && hr.querySelector('.hr-l'); if (!l) return; var as = [].slice.call(l.querySelectorAll('a[data-slug]')); if (as.length < 4) return;
    var sig = as.map(function (a) { return a.textContent; }).join('|'), x = hr.querySelector('.bd-x'); if (x && x.dataset.s === sig) return; if (x) x.remove();
    x = el('div', 'bd-x'); x.dataset.s = sig; var r = M === 's' ? x.appendChild(el('div', 'bd-r')) : x, bs = [], L = [];
    as.forEach(function (a) {
      var k = RB[a.dataset.slug] || 'clients', c = el('a'), im = el('img'), tx = el('span', M === 'r' ? 'bd-v' : 'bd-y'), cd = host.querySelector('.pv-cds a.pv-cd[data-slug="' + a.dataset.slug + '"] .pv-sf');
      im.alt = ''; im.src = M === 'q' ? 'menu-' + k + '.jpg' : 'une/bande/' + k + '.webp'; c.style.setProperty('--h', (M === 'r' ? HR : HS)[k] + 'px'); c.style.setProperty('--p', PO[k]); c.style.setProperty('--m', ({ diamonds: 72, maisons: 84 }[k] || 0) + 'px');
      tx.appendChild(el('span', 'bd-k')).textContent = a.querySelector('.hr-lk').textContent; tx.appendChild(el('span', 'bd-t')).textContent = a.querySelector('.hr-lt').textContent; if (M === 'r' && cd) tx.appendChild(el('span', 'bd-p')).textContent = cd.textContent;
      c.href = a.getAttribute('href') || '#'; c.appendChild(im); c.appendChild(tx); c.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); a.click(); }); r.appendChild(c); L.push(c);
    });
    function voir(i) { n = i; bs.forEach(function (b, j) { b.classList.toggle('on', j === i); });
      if (M === 'r') L.forEach(function (c, j) { c.classList.toggle('on', j === i); });  }
    if (M === 'r') { var o = x.appendChild(el('div', 'bd-o'));
      as.forEach(function (a, i) { var b = el('button'); b.type = 'button'; b.textContent = a.querySelector('.hr-lk').textContent; b.addEventListener('click', function (e) { e.stopPropagation(); tenu = true; voir(i); }); o.appendChild(b); bs.push(b); });
      hr.appendChild(x); setTimeout(function () { voir(n); }, 0); clearInterval(mt); mt = setInterval(function () { if (!tenu && !document.hidden && scrollY < 500 && !x.matches(':hover')) voir((n + 1) % bs.length); }, 7000);
    } else hr.appendChild(x);
    if (window.dispatchEvent) setTimeout(function () { dispatchEvent(new Event('resize')); }, 60);
  }
  new MutationObserver(faire).observe(host, { childList: true, subtree: true }); faire();
})();
