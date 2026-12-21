/* La frise · le titre dans la scène (proposition du 21 décembre, ?ti=3 ; sans ce paramètre, rien ne change).
   « LA FRISE » se tient à l'horizon, en grand, quand la frise arrive à l'écran : ses lettres se lèvent une à une.
   Dès qu'on commence le voyage, le titre vient à nous, grandit, et l'on passe au travers. */
(function () {
  'use strict';
  if (!/[?&]ti=3/.test(location.search)) return;
  var NOM = { fr: 'La frise', en: 'Timeline', it: 'La linea del tempo', zh: '\u5e74\u8868' };
  var css = document.createElement('style');
  css.textContent = '.zti{position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;pointer-events:none;display:flex;align-items:center;justify-content:center}' +
    '.zti b{display:block;margin-top:4vh;font:400 12.6vw/1 "Libre Caslon Display","Noto Serif SC",serif;letter-spacing:.07em;text-transform:uppercase;color:#9C7C46;white-space:nowrap;transform-origin:50% 58%;will-change:transform,opacity}' +
    '.zti i{display:inline-block;font-style:normal;opacity:0;transform-origin:50% 80%}.zti i.e{width:.3em}' +
    '.zti.on i{animation:zti 1.9s cubic-bezier(.12,.72,.16,1) calc(.15s + var(--i)*.13s) both}' +
    '@keyframes zti{0%{opacity:0;transform:translateY(.2em) scale(.5);color:#E9DEC8}30%{opacity:.8}100%{opacity:1;transform:none;color:#9C7C46}}' +
    '@media (max-width:760px){.zti b{font-size:15vw}}';
  document.head.appendChild(css);
  var box = null, b = null, k0 = '';
  function build(S) {
    box = document.createElement('div'); box.className = 'zti'; b = document.createElement('b'); box.appendChild(b);
    var l = (/[?&]l=(\w+)/.exec(location.search) || [])[1] || document.documentElement.lang || 'fr', t = NOM[l.slice(0, 2)] || NOM.fr, i, n = 0, h = '';
    for (i = 0; i < t.length; i++) h += t[i] === ' ' ? '<i class="e"> </i>' : '<i style="--i:' + (n++) + '">' + t[i] + '</i>';
    b.innerHTML = h; S.insertBefore(box, S.querySelector('.zcv') || null);
  }
  addEventListener('message', function (e) { var d = e.data; if (d && d.frise === 'vue' && box) box.classList.toggle('on', !!d.on); });
  function frame() {
    requestAnimationFrame(frame);
    var st = window.__zst && window.__zst(); if (!st || !st.on || !st.s) return;
    if (!box) build(st.s);
    var u = Math.max(0, Math.min(1, (st.z + .3) / 2.3)), s = 1 / (1 - .82 * u), o = u < .3 ? 1 : Math.max(0, 1 - (u - .3) / .6), k = s.toFixed(4) + '|' + o.toFixed(3);
    if (k === k0) return; k0 = k;
    b.style.transform = u > 0 ? 'scale(' + s.toFixed(4) + ')' : ''; b.style.opacity = o.toFixed(3); box.style.visibility = o > 0 ? 'visible' : 'hidden';
  }
  requestAnimationFrame(frame);
})();
