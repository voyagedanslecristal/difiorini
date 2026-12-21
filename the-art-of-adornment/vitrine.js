/* La Vitrine (pied de la une) : propositions du 21 décembre 2026, à essayer. Rien ne change sans ?vi=.
   ?vi=1 la planche : comme une planche de catalogue, les bijoux posés librement, numérotés ; la légende en dessous
   ?vi=2 la vitrine de verre : les huit sur une tablette de verre, leur reflet dessous, un reflet de lumière passe sur la vitre au défilement
   ?vi=3 la ligne des titres : les huit en un seul rang ; leurs titres forment une seule ligne, l'un s'allume avec son bijou
   ?vi=4 un à un : un seul rang ; le bijou survolé grandit, ses voisins lui font place, son titre s'écrit dessous
   Styles : vitrine.css. */
(function () {
  var m = location.search.match(/[?&]vi=([1-9])/); if (!m) return;
  var V = m[1], R = document.documentElement; R.classList.add('vi', 'vi' + V);
  function q1(s, r) { return (r || document).querySelector(s); }
  function $(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function monte() {
    var v = q1('.vit'); if (!v || !v.classList.contains('up') || v.classList.contains('vi-ok')) return !!(v && v.classList.contains('vi-ok'));
    var B = $('.vt button[data-e]', v); if (!B.length) return false; v.classList.add('vi-ok');
    var I = B.map(function (b, i) { var r = q1('.up-vr', b); return { b: b, e: b.dataset.e, t: b.getAttribute('aria-label') || '', r: r ? r.textContent : '', n: i + 1 }; });
    function sur(k) { v.classList.toggle('vi-sur', !!k); I.forEach(function (x) { x.b.classList.toggle('vi-on', x.e === k); }); $('[data-vi]', v).forEach(function (p) { p.classList.toggle('vi-on', p.dataset.vi === k); }); }
    var cap = q1('.vl p.on', v), C = cap ? cap.innerHTML : '';
    if (V === '1') {
      I.forEach(function (x) { x.b.insertAdjacentHTML('afterbegin', '<span class="vi-n">' + x.n + '</span>'); });
      var lg = document.createElement('div'); lg.className = 'vi-lg';
      lg.innerHTML = '<p class="vi-pl">' + C + '</p><ol>' + I.map(function (x) { return '<li data-vi="' + x.e + '"><a href="#"><b>' + x.n + '</b><span>' + esc(x.t) + '</span><em>' + esc(x.r) + '</em></a></li>'; }).join('') + '</ol>';
      q1('.n-vw', v).after(lg);
      $('li', lg).forEach(function (li) { var x = I.filter(function (y) { return y.e === li.dataset.vi; })[0]; li.addEventListener('mouseenter', function () { sur(x.e); }); li.addEventListener('mouseleave', function () { sur(''); }); q1('a', li).addEventListener('click', function (e) { e.preventDefault(); x.b.click(); }); });
    }
    if (V === '2') {
      I.forEach(function (x) { var im = q1('img', x.b); var r = document.createElement('span'); r.className = 'vi-rf'; r.innerHTML = '<img src="' + im.getAttribute('src') + '" alt="" loading="lazy">'; q1('.m-bj', x.b).after(r); });
      v.insertAdjacentHTML('beforeend', '<span class="vi-gl" aria-hidden="true"></span>');
      var g = q1('.vi-gl', v);
      function glint() { var r = v.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight + r.height); p = Math.max(0, Math.min(1, p)); g.style.setProperty('--p', p.toFixed(4)); }
      addEventListener('scroll', glint, { passive: true }); glint();
      window.VI_GLINT = function (p) { g.style.setProperty('--p', p); };
    }
    if (V === '3') {
      var li = document.createElement('p'); li.className = 'vi-li';
      li.innerHTML = I.map(function (x) { return '<a href="#" data-vi="' + x.e + '"><b>' + x.n + '</b>' + esc(x.t) + '</a>'; }).join(' ');
      q1('.n-vw', v).after(li);
      $('a', li).forEach(function (a) { var x = I.filter(function (y) { return y.e === a.dataset.vi; })[0]; a.addEventListener('mouseenter', function () { sur(x.e); }); a.addEventListener('mouseleave', function () { sur(''); }); a.addEventListener('click', function (e) { e.preventDefault(); x.b.click(); }); });
    }
    if (V === '4') {
      var cp = document.createElement('div'); cp.className = 'vi-cp';
      cp.innerHTML = '<p class="vi-0">' + C + '</p>' + I.map(function (x) { return '<p data-vi="' + x.e + '">' + esc(x.t) + '<small>' + esc(x.r) + '</small></p>'; }).join('');
      q1('.n-vw', v).after(cp);
    }
    I.forEach(function (x) { x.b.addEventListener('mouseenter', function () { sur(x.e); }); x.b.addEventListener('mouseleave', function () { sur(''); }); x.b.addEventListener('focus', function () { sur(x.e); }); x.b.addEventListener('blur', function () { sur(''); }); });
    window.VI_SUR = sur;
    return true;
  }
  var k = 0, t = setInterval(function () { if (monte() || ++k > 400) clearInterval(t); }, 150);
})();
