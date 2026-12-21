/* The Art of Adornment · la frise : l'apparition du titre « LA FRISE » (propositions du 21 décembre, ?tfr=1 à 3 ; sans ?tfr=, rien ne change).
   1 · du fond du temps : le titre, en grand au milieu de la feuille, arrive lettre après lettre depuis le point de fuite, comme les œuvres de la frise
   2 · la ligne du temps : une règle graduée se trace d'un bord à l'autre de la feuille, les lettres se lèvent de la ligne à son passage
   3 · dans la frise : plus de bandeau au-dessus ; le titre se tient dans la scène, à l'horizon, et l'on passe au travers en commençant le voyage (frise/titre.js) */
(function () {
  'use strict';
  var m = /[?&]tfr=([1-3])/.exec(location.search); if (!m) return;
  var TI = m[1], H = document.documentElement; H.classList.add('tfr' + TI);
  var B = window.TAOA, host = B && B.host; if (!host) return;
  var DT = { fr: 'De \u2212142\u202f000 \u00e0 nos jours', en: 'From 142,000 BC to the present day', it: 'Dal \u2212142\u202f000 a oggi', zh: '\u81ea\u516c\u5143\u524d142000\u5e74\u81f3\u4eca' };
  var P = 'html.nv-on #host .tf>.pv-sec', css = document.createElement('style');
  css.textContent =
    '.tfr-l{display:inline-block;will-change:transform,opacity}.tfr-e{display:inline-block;width:.3em}' +
    /* 1 · du fond du temps */
    'html.tfr1.nv-on #host .tf>.pv-sec{text-align:center}' +
    'html.tfr1.nv-on #host .tf>.pv-sec .pv-sl{font-size:calc(150*var(--ub,1px))!important;letter-spacing:.07em!important;margin:0 0 14px;white-space:nowrap;line-height:.94!important}' +
    'html.tfr1 .tf .tfr-l{opacity:0;transform-origin:50% 72%}' +
    'html.tfr1 .tf .tfr-on .tfr-l{animation:ti1 1.9s cubic-bezier(.12,.72,.16,1) calc(var(--i)*.13s) both}' +
    '@keyframes ti1{0%{opacity:0;transform:translate(var(--dx,0px),.26em) scale(.03);color:#E9DEC8}22%{opacity:.75}100%{opacity:1;transform:none;color:#9C7C46}}' +
    /* 2 · la ligne du temps */
    'html.tfr2.nv-on #host .tf>.pv-sec{position:relative;padding-bottom:22px}' +
    'html.tfr2.nv-on #host .tf>.pv-sec .pv-sl{margin:0!important;line-height:1!important;white-space:nowrap}' +
    'html.tfr2 .tf .tfr-w{display:inline-block;overflow:hidden;vertical-align:bottom;padding-top:.12em;margin-bottom:-.02em}' +
    'html.tfr2 .tf .tfr-l{transform:translateY(112%)}' +
    'html.tfr2 .tf .tfr-on .tfr-l{animation:ti2 1.15s cubic-bezier(.2,.75,.2,1) calc(.1s + var(--i)*.1s) both}' +
    '@keyframes ti2{0%{transform:translateY(112%)}100%{transform:none}}' +
    'html.tfr2 .tf .tfr-rg{position:absolute;left:0;right:0;bottom:4px;height:11px;display:block;width:100%;-webkit-clip-path:inset(-2px 100% -2px 0);clip-path:inset(-2px 100% -2px 0)}' +
    'html.tfr2 .tf .tfr-on .tfr-rg{animation:ti2r 2.6s cubic-bezier(.3,.05,.2,1) both}' +
    '@keyframes ti2r{0%{-webkit-clip-path:inset(-2px 100% -2px 0);clip-path:inset(-2px 100% -2px 0)}100%{-webkit-clip-path:inset(-2px 0 -2px 0);clip-path:inset(-2px 0 -2px 0)}}' +
    'html.tfr2 .tf .tfr-dt{position:absolute;right:0;bottom:25px;margin:0;font:500 calc(10.5*var(--ub,1px))/1 Outfit,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#6A6056;opacity:0;white-space:nowrap}' +
    'html.tfr2 .tf .tfr-on .tfr-dt{animation:ti2d 1.1s ease 1.9s both}@keyframes ti2d{0%{opacity:0;transform:translateX(-14px)}100%{opacity:1;transform:none}}' +
    /* 3 · dans la frise : le bandeau du titre s'efface, le titre vit dans la scène */
    'html.tfr3.nv-on #host .tf>.pv-sec{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0!important;padding:0!important}' +
    '@media (prefers-reduced-motion:reduce){html[class*=tfr] .tf .tfr-l,html[class*=tfr] .tf .tfr-rg,html[class*=tfr] .tf .tfr-dt{animation:none!important;opacity:1!important;transform:none!important;clip-path:none!important;-webkit-clip-path:none!important}}';
  document.head.appendChild(css);
  function regle() {                                       // la règle graduée : un trait, soixante graduations, une plus haute toutes les six
    var s = '<svg class="tfr-rg" viewBox="0 0 600 11" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10.5H600', i;
    for (i = 0; i <= 60; i++) s += 'M' + (i * 10 || .5) + ' 10.5V' + (i % 6 ? 6.5 : 1.5);
    return s + '" fill="none" stroke="#9C7C46" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>';
  }
  function prep() {
    var sec = host.querySelector('.tf > .pv-sec'), sl = sec && sec.querySelector('.pv-sl'); if (!sl) return null;
    if (TI === '3') return sec;
    if (!sl.querySelector('.tfr-l')) {
      var t = sl.textContent, i, n = 0, h = ''; sl.setAttribute('aria-label', t);
      for (i = 0; i < t.length; i++) {
        if (t[i] === ' ') { h += '<span class="tfr-e"> </span>'; continue; }
        var l = '<span class="tfr-l" style="--i:' + (n++) + '">' + t[i] + '</span>';
        h += TI === '2' ? '<span class="tfr-w">' + l + '</span>' : l;
      }
      sl.innerHTML = h; sec.classList.remove('tfr-on'); sec._dx = 0;
      var o = sec.querySelector('.tfr-rg'); if (o) o.remove(); o = sec.querySelector('.tfr-dt'); if (o) o.remove();
      if (TI === '2') { sec.insertAdjacentHTML('beforeend', regle()); var p = document.createElement('p'); p.className = 'tfr-dt'; p.textContent = DT[B.lang ? B.lang() : 'en'] || DT.en; sec.appendChild(p); }
    }
    if (TI === '1' && !sec._dx && sl.offsetWidth) {         // chaque lettre part du même point de fuite, au milieu du titre
      var r = sl.getBoundingClientRect(), z = r.width / sl.offsetWidth || 1, c = r.left + r.width / 2;
      Array.prototype.forEach.call(sl.querySelectorAll('.tfr-l'), function (e) { var q = e.getBoundingClientRect(); e.style.setProperty('--dx', ((c - q.left - q.width / 2) / z).toFixed(1) + 'px'); });
      sec._dx = 1;
    }
    return sec;
  }
  var raf = 0, vue = false;
  function pas() {
    raf = 0; var sec = prep(); if (!sec) return;
    if (TI === '3') {                                      // la scène est prévenue quand on la voit : le titre s'y lève
      var f = host.querySelector('.tf .tf-fr'); if (!f || !f.contentWindow) return; var q = f.getBoundingClientRect(), v = q.top < innerHeight * .72 && q.bottom > 0;
      if (v !== vue) { vue = v; f.contentWindow.postMessage({ frise: 'vue', on: v }, '*'); } return;
    }
    var r = sec.getBoundingClientRect();
    if (r.top < innerHeight * .86 && r.bottom > 0) sec.classList.add('tfr-on');
    else if (r.top > innerHeight + 40) sec.classList.remove('tfr-on');   // repassé sous l'écran : il se rejouera
  }
  function tick() { if (!raf) raf = requestAnimationFrame(pas); }
  new MutationObserver(tick).observe(host, { childList: true, subtree: true });
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', function () { var s = host.querySelector('.tf > .pv-sec'); if (s) s._dx = 0; tick(); });
  addEventListener('message', function (e) { if (e.data && e.data.frise === 'size') { vue = false; tick(); } });
  tick();
})();
