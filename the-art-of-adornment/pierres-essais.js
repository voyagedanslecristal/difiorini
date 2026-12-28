/* Encart du lexique des pierres sur la page principale : trois essais du 28 décembre 2026, sans effet sans le paramètre.
   ?ec=1 la lumière de la pierre, ?ec=2 le collier, ?ec=3 la ronde des cinquante-sept. Se pose sur la scène de pierres.js. Styles : pierres-essais.css. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]ec=([123])/) || [])[1]; if (!V) return;
  var H = document.documentElement; H.classList.add('ec', 'ec-' + V); window.LP_ZO = 1.42;
  /* la ronde : toutes les pierres, par couleur, du rouge au noir */
  if (V === '3') window.LP_RANG = ['Grenat', 'Escarboucle', 'Rubis', 'Spinelle', 'Rubellite', 'Rhodolite', 'Tourmaline', 'Rhodochrosite', 'Morganite', 'Kunzite', 'Corail', 'Jaspe', 'Saphir padparadscha', 'Cornaline', 'Spessartite', 'Ambre', 'Topaze', 'Citrine', 'Héliodore', 'Œil-de-tigre', 'Œil-de-chat', 'Péridot', 'Sphène', 'Démantoïde', 'Tsavorite', 'Émeraude', 'Malachite', 'Chrysoprase', 'Jade', 'Héliotrope', 'Alexandrite', 'Tourmaline Paraíba', 'Turquoise', 'Aigue-marine', 'Zircon', 'Saphir', 'Lapis-lazuli', 'Tanzanite', 'Iolite', 'Améthyste', 'Labradorite', 'Calcédoine', 'Pierre de lune', 'Opale', 'Diamant', 'Cristal de roche', 'Perle', 'Nacre', 'Ivoire', 'Marcassite', 'Agate', 'Sardoine', 'Écaille', 'Onyx', 'Hématite', 'Obsidienne', 'Jais'];
  function monter() {
    var rg = document.querySelector('.up-pi .up-rg.lp-rg'); if (!rg || rg.dataset.ec || !rg.querySelector('.lp-ec')) return; rg.dataset.ec = V;
    var ec = rg.querySelector('.lp-ec'), sn = rg.querySelector('.lp-sn'), gn = rg.querySelector('.lp-gn'), li = [].slice.call(ec.children), N = li.length;
    var to = rg.parentNode.querySelector('.up-to'); if (to && /^fr/.test(H.lang || 'fr')) to.innerHTML = 'Entrer dans le lexique, 57 pierres →';
    if (V === '3' && /^fr/.test(H.lang || 'fr')) rg.parentNode.querySelector('.lp-ss').textContent = 'Les cinquante-sept pierres de la parure, par couleur';
    var cur = function () { return Math.max(0, li.findIndex(function (l) { return l.firstChild.classList.contains('on'); })); };
    if (V === '2') {
      var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ec-fil'); svg.setAttribute('aria-hidden', 'true'); ec.parentNode.insertBefore(svg, ec);
      var pos = cur(), but = pos, tm = 0, geo = null;
      var mesure = function () {
        var W = ec.clientWidth, tel = innerWidth < 761, f = tel ? { n: 3.6, h: 96, t: 58, u: 30 } : { n: 6.35, h: 268, t: 84, u: 46 };
        /* la courbe d'un collier posé : une demi-ellipse adoucie, parcourue à pas régulier */
        var pts = [], L = 0, px, py; for (var k = 0; k <= 400; k++) { var a = k / 400, x = a * W / 2, y = f.h * (1 - Math.pow(a, 2.1)); if (k) L += Math.hypot(x - px, y - py); pts.push([L, x, y]); px = x; py = y; }
        geo = { W: W, f: f, L: L, pts: pts }; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (f.h + 20)); svg.style.height = f.h + 20 + 'px';
      };
      var point = function (d) { var s = Math.min(1, Math.abs(d) / geo.f.n) * geo.L, p = geo.pts, a = 0, b = 400; while (b - a > 1) { var m = (a + b) >> 1; if (p[m][0] < s) a = m; else b = m; } var q = p[a], r = p[b], u = (s - q[0]) / ((r[0] - q[0]) || 1), sg = d < 0 ? -1 : 1; var dx = (r[1] - q[1]) || 1, dy = r[2] - q[2], l = Math.hypot(dx, dy); return { x: geo.W / 2 + sg * (q[1] + (r[1] - q[1]) * u), y: q[2] + (r[2] - q[2]) * u, nx: -sg * dy / l, ny: dx / l }; };
      var ecart = function (i, p) { var d = ((i - p) % N + N) % N; return d > N / 2 ? d - N : d; };
      var dessiner = function () {
        var f = geo.f, e = '';
        for (var g = -Math.floor(f.n * 5); g <= f.n * 5; g++) { var d = g / 5 - (pos % 1 + 1) % 1; if (Math.abs(d) > f.n - .05) continue; var p = point(d), gr = g % 5 === 0, l = gr ? 9 : 4.5; e += 'M' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + 'l' + (p.nx * l).toFixed(1) + ' ' + (p.ny * l).toFixed(1); }
        var c = ''; for (var k = -60; k <= 60; k++) { var q = point(k / 60 * f.n); c += (c ? 'L' : 'M') + q.x.toFixed(1) + ' ' + q.y.toFixed(1); }
        svg.innerHTML = '<path d="' + c + '"/><path d="' + e + '"/>';
        li.forEach(function (n, i) { var d = ecart(i, pos), a = Math.abs(d), vis = a < f.n, p = point(d), t = f.u + (f.t - f.u) * Math.max(0, 1 - (a - 1) / (f.n - 1.4)); t = Math.min(f.t, t);
          n.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; n.style.setProperty('--t', t.toFixed(1) + 'px'); n.style.setProperty('--nx', p.nx.toFixed(3)); n.style.setProperty('--ny', p.ny.toFixed(3));
          var o = vis ? Math.min(1, a / .55) * Math.min(1, (f.n - a) * 1.6) : 0; n.classList.toggle('g', d < -.2); n.style.opacity = o.toFixed(2); n.style.pointerEvents = o < .5 ? 'none' : ''; });
      };
      var aller = function () { var c = cur(), d = ecart(c, but); if (!d) return; but += d; var dep = pos, t0 = performance.now(), id = ++tm, D = matchMedia('(prefers-reduced-motion:reduce)').matches || window.LP_CLOCK != null ? 1 : 1100;
        var pas = function (t) { if (id !== tm) return; var u = Math.max(0, Math.min(1, (t - t0) / D)); u = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; pos = dep + (but - dep) * u; dessiner(); if (u < 1) requestAnimationFrame(pas); }; if (D === 1) { pos = but; dessiner(); } else requestAnimationFrame(pas); };
      mesure(); dessiner(); new MutationObserver(aller).observe(gn, { childList: true, characterData: true, subtree: true });
      new ResizeObserver(function () { mesure(); dessiner(); }).observe(ec);
    }
    if (V === '3') {
      li.forEach(function (l, i) { var a = (i + .5) / N * 2 * Math.PI - Math.PI / 2; l.style.setProperty('--x', Math.cos(a).toFixed(4)); l.style.setProperty('--y', Math.sin(a).toFixed(4)); l.style.setProperty('--r', i === N - 1 ? .415 : i % 2 ? .372 : .457); l.firstChild.title = l.querySelector('b').textContent; });
      /* le doigt suit la ronde */
      var suit = false, vise = function (e) { var r = ec.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, i = Math.floor(((Math.atan2(y, x) + Math.PI / 2) / (2 * Math.PI) + 1) % 1 * N); if (i !== cur()) window.LP_SEL(i); };
      ec.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') return; suit = true; e.stopImmediatePropagation(); vise(e); }, true);
      ec.addEventListener('pointermove', function (e) { if (suit) vise(e); });
      ['pointerup', 'pointercancel'].forEach(function (n) { ec.addEventListener(n, function () { suit = false; }); });
      setTimeout(function () { window.LP_SEL && window.LP_SEL(25); }, 0);
    }
  }
  new MutationObserver(monter).observe(H, { childList: true, subtree: true }); monter();
})();
