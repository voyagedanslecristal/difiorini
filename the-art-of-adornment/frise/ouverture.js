/* 2 janvier 2027 : l'ouverture de chaque époque (nom, dates, phrase), à la même place dans le ciel, mais lisible et de la même main que les titres de la revue.
   Essai : ?oe=1 le nom en romain puis italique ; ?oe=2 le nom en capitales. Sans ?oe, rien ne change. */
(function () {
  var V = +((/[?&]oe=([12])\b/.exec(location.search + '&' + (function () { try { return parent.location.search; } catch (e) { return ''; } })()) || [])[1] || 0); if (!V) return;
  var d = document, z = 'html .zst.zst .zk.zk.ovr', ser = '"EB Garamond","Noto Serif SC",serif';
  var s = d.createElement('style');
  s.textContent =
    z + '{width:920px}' + z + ' .ovr-t{display:block;position:relative;transform-origin:50% 100%}' +
    (V === 1 ? z + ' b{font:400 74px/1.06 "Libre Caslon Display",' + ser + '!important;letter-spacing:-.005em!important;text-transform:none!important;padding:0!important;color:#171412}' + z + ' b em{font:italic 400 1.02em/1 ' + ser + '}' + z + ' b sup{font-size:.5em;top:-.62em}'
             : z + ' b{font-weight:400!important;font-size:64px!important;line-height:1.1!important;letter-spacing:.14em!important;padding-left:.14em!important;color:#171412}') +
    z + ' small{margin-top:14px;font:400 22px/1.2 ' + ser + '!important;font-variant:normal!important;text-transform:none!important;letter-spacing:.01em!important;color:#171412!important}' +
    z + ' small sup{font-size:.62em;letter-spacing:0}' +
    z + ' p{margin-top:18px;max-width:800px;font:italic 400 29px/1.34 ' + ser + ';color:#171412!important;text-wrap:balance}' +
    /* le premier texte et le dernier du voyage, de la même main ; le lieu reste au-dessus du nom */
    z + '.zpr{width:1120px}' + z + '.zpr .ovr-t{display:flex;flex-direction:column}' + z + '.zpr small{order:-1;margin:0 0 8px}' + z + '.zpr b{font-size:62px!important}' +
    'html .zst.zst.znuit .zk.zk.ovr b,html .zst.zst.znuit .zk.zk.ovr small,html .zst.zst.znuit .zk.zk.ovr p{color:#F8F1E3!important}' +
    /* derrière ces deux-là, un palais ou des clochers : la phrase tient sur une ligne, au-dessus des toits */
    '@media(min-width:1180px){' + ['.e4', '.e6'].map(function (e) { return z + e + '{width:1120px;padding-bottom:' + 38 + 'px}' + z + e + ' p{max-width:none;white-space:nowrap}'; }).join('') + z + '.e9{width:1060px}' + z + '.e9 p{max-width:1020px}}' +
    /* au téléphone, le nom et les dates restent dans le ciel, la phrase passe sur le sol, qui est calme */
    '@media(max-width:760px){' + z + ',' + z + '.zpr{width:350px;padding-bottom:64px}' + z + ' b{font-size:' + (V === 1 ? 44 : 32) + 'px!important;' + (V === 1 ? '' : 'letter-spacing:.08em!important;padding-left:.08em!important;') + 'line-height:1.08!important}' + z + '.zpr b{font-size:36px!important;text-wrap:balance}' + z + ' small{margin-top:8px;font-size:17px!important;white-space:normal}' + z + ' p{position:absolute;left:0;right:0;top:100%;margin:100px auto 0!important;max-width:336px!important;font-size:20px;line-height:1.32}' + z + '.zpr p{max-width:226px!important;font-size:19px}}';
  d.head.appendChild(s);
  /* en avançant, le texte grandit : on l'arrête avant qu'il ne passe sous les boutons ou derrière un rideau */
  function borne(f, t) {
    var m = /scale\(([\d.]+)\)/.exec(f.style.transform); if (!m) return;
    var c = Math.min(1, (innerWidth <= 760 ? 1 : .86) / +m[1]), v = c < 1 ? 'scale(' + c.toFixed(4) + ')' : ''; if (t._c !== v) t.style.transform = t._c = v;
  }
  function pret() {
    var k = d.querySelectorAll('.zst .zk:not(.ovr)'), i, b, m;
    for (i = 0; i < k.length; i++) {
      b = k[i].querySelector('b'); k[i].classList.add('ovr');
      var tx = d.createElement('div'); tx.className = 'ovr-t'; while (k[i].firstChild) tx.appendChild(k[i].firstChild); k[i].appendChild(tx);
      borne(k[i], tx); new MutationObserver(borne.bind(null, k[i], tx)).observe(k[i], { attributes: true, attributeFilter: ['style'] });
      if (V === 1 && b && (m = /^(L[’']|(?:Le|La|Les)\s+|Il y a\s+|)(.+)$/.exec(b.innerHTML.trim()))) b.innerHTML = m[1] + '<em>' + m[2] + '</em>';
    }
    return k.length;
  }
  var n = 0, t = setInterval(function () { if (pret() || ++n > 400) clearInterval(t); }, 100);
})();
