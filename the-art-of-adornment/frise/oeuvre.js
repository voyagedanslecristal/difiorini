/* The Art of Adornment · Le Fil des âges : L'ŒUVRE DE PRÈS (25 décembre 2026).
   Un clic sur l'œuvre que l'on a devant soi la rapproche : le paysage se retire dans sa brume, l'œuvre vient au premier plan, entière, avec son nom et sa phrase.
   Un clic, Échap, la plaque de verre « Fermer » ou un pas de plus dans le voyage la rendent au paysage, à sa place.
   Remplace ici l'ancienne page « Repères » de temps.js (openGF), dessinée pour treize dates : elle demandait des images (a/m-*.jpg) qui ne sont pas là, et ses soixante-dix années se chevauchaient.
   temps.js appelle __grand(œuvre) ; la plaque de verre est celle de bandeau.js (.oex). */
(function () {
  'use strict';
  if (!/[?&]hb=8/.test(location.search)) return;
  var d = document, de = d.documentElement, MO = matchMedia('(prefers-reduced-motion:reduce)').matches, GAR = '"EB Garamond","Noto Serif SC",Georgia,serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif',
    MOTS = { fr: 'Fermer', en: 'Close', it: 'Chiudi', zh: '关闭' }, LG = (location.search.match(/[?&]l=(\w\w)/) || [])[1], E, B, I, X, t1, t2, t3, on = false, o = null, m0 = 0, tf = 0;
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s || '').replace(/[&<>]/g, function (c) { return c === '&' ? '&amp;' : c === '<' ? '&lt;' : '&gt;'; }); }
  /* les espaces fines du français, et les siècles : XIXe avec son e en exposant */
  function fin(s) { return esc(s).replace(/ ([:;!?»])/g, '\u202f$1').replace(/« /g, '«\u202f').replace(/\b([IVX]+)(er|e)\b/g, '$1<sup>$2</sup>'); }
  var css = el('style'); css.textContent =
    '.oe{position:fixed;left:0;right:0;top:0;z-index:1090;display:none;overflow:hidden;cursor:zoom-out;color:#2A241E;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.oe.la{display:block}.oe:focus{outline:none}' +
    '.oe-b{position:absolute;inset:0;opacity:0;transition:opacity .5s ease}.oe.on .oe-b{opacity:1}' +
    '.oe-i{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;transition:transform .75s cubic-bezier(.2,.72,.2,1),opacity .3s}.oe-i.net{transition:none}' +
    '.oe-i.cut{filter:drop-shadow(0 20px 22px rgba(52,38,16,.3))}.oe-i.rect{box-shadow:0 30px 46px -20px rgba(52,38,16,.55),0 5px 12px -2px rgba(52,38,16,.2)}' +
    '.oe-t{position:absolute;opacity:0;transform:translateY(12px);transition:opacity .3s}.oe.on .oe-t{opacity:1;transform:none;transition:opacity .5s ease .3s,transform .8s cubic-bezier(.2,.7,.2,1) .3s}.oe-t.mi{text-align:center}' +
    '.oe-t h3{margin:0;font:400 44px/1.08 ' + CAS + ';letter-spacing:.006em;text-wrap:balance}.oe-t p{margin:0}.oe-c{font:italic 400 21px/1.35 ' + GAR + ';color:#665744;margin-top:.7em!important}.oe-p{font:400 23px/1.42 ' + GAR + ';margin-top:1.15em!important;text-wrap:pretty}' +
    '.oe-t sup{font-size:.58em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;margin-left:.04em}' +
    '.zi.oe-h{opacity:0!important}html.oeo .bd-im,html.oeo button.zso{display:none!important}html.oeo .zca{opacity:0!important;transition:opacity .12s!important}' +
    /* sans le bandeau (?so=0), la plaque « Fermer » reste sobre */
    'html:not(.so) .oex{position:fixed;right:24px;top:20px;border:0;border-radius:9px;padding:14px 20px 15px;background:rgba(255,254,250,.72);font:400 19px/1 ' + CAS + ';color:#1E1711;cursor:pointer}' +
    '@media (prefers-reduced-motion:reduce){.oe-b,.oe-i,.oe-t,.oe.on .oe-t{transition:none;transform:none}.oe-i{transform-origin:0 0}}';
  d.head.appendChild(css);
  function bati() {
    E = el('div', 'oe'); B = el('div', 'oe-b'); I = el('img', 'oe-i'); I.draggable = false; I.alt = ''; X = el('div', 'oe-t', '<h3></h3><p class="oe-c"></p><p class="oe-p"></p>'); t1 = X.children[0]; t2 = X.children[1]; t3 = X.children[2];
    var b = el('button', 'oex'); b.type = 'button'; E._b = b; E.appendChild(B); E.appendChild(I); E.appendChild(X); E.appendChild(b); E.setAttribute('role', 'dialog'); E.setAttribute('aria-modal', 'true'); E.tabIndex = -1; d.body.appendChild(E); mot();
    E.addEventListener('click', function (e) { e.stopPropagation(); ferme(); });
  }
  function mot() { if (E) E._b.textContent = MOTS[LG] || MOTS.fr; }
  /* la hauteur du paysage : ce qui est au-dessus du bandeau (et de la ligne de pierres, à cheval sur les deux), ou tout l'écran en immersion */
  function haut() { var H = innerHeight; ['.dhb', '.bd-l'].forEach(function (q) { var b = d.querySelector(q), r = b && b.getBoundingClientRect(); if (r && r.height && r.top > 200) H = Math.min(H, Math.floor(r.top)); }); return H; }
  /* la place de l'œuvre et de son texte ; une pièce très longue (diadème, collier déployé) prend la largeur, son texte dessous */
  function place() {
    var W = innerWidth, H = haut(), tel = W <= 760, nw = I.naturalWidth || 900, nh = I.naturalHeight || 900, r = nw / nh, lg = !tel && r > 2.1, lim = tel ? 9 : .84, s, w, h, x, y, th, f = Math.min(1, W / 1440, H / 700);
    E.style.height = H + 'px'; X.classList.toggle('mi', lg); t1.style.fontSize = (tel ? 26 : Math.round(24 + 20 * f)) + 'px'; t2.style.fontSize = (tel ? 16.5 : Math.round(16 + 5 * f)) + 'px'; t3.style.fontSize = (tel ? 18 : Math.round(17 + 6 * f)) + 'px';
    if (tel || lg) {
      X.style.width = (tel ? W - 52 : Math.min(620, W - 120)) + 'px'; th = X.offsetHeight; var g = tel ? 20 : 40, t0 = tel ? 68 : 112, b0 = tel ? 16 : 34;
      s = Math.min((tel ? W - 56 : W * .72) / nw, Math.min(tel ? H * .66 : H * .5, H - t0 - b0 - g - th) / nh, lim); w = nw * s; h = nh * s; x = (W - w) / 2; y = t0 + Math.max(0, (H - t0 - b0 - g - th - h) * (tel ? .42 : .4));
      X.style.left = Math.round((W - X.offsetWidth) / 2) + 'px'; X.style.top = Math.round(y + h + g) + 'px';
    } else {
      X.style.width = Math.round(Math.min(470, W * .31)) + 'px'; th = X.offsetHeight; s = Math.min(W * .45 / nw, (H - Math.max(84, H * .14)) / nh, lim); w = nw * s; h = nh * s; x = W * .335 - w / 2; y = (H - h) / 2;
      X.style.left = Math.round(W * .61) + 'px'; X.style.top = Math.round(Math.max(118, (H - th) / 2)) + 'px';
    }
    I.style.width = w.toFixed(1) + 'px'; I.style.height = h.toFixed(1) + 'px'; E._f = [x, y, w];
  }
  function vers(r) { return 'translate(' + r.left.toFixed(1) + 'px,' + r.top.toFixed(1) + 'px) scale(' + (r.width / E._f[2]).toFixed(4) + ')'; }
  function chez() { return 'translate(' + E._f[0].toFixed(1) + 'px,' + E._f[1].toFixed(1) + 'px)'; }
  function ouvre(q) {
    var s = window.__zst && window.__zst(), D = (window.__D || [])[q.i], c = s && s.cap && s.cap[q.i], im = q.n && q.n.querySelector('img'), r = im && im.getBoundingClientRect(); if (!D || !c || !r || !r.width || !im.naturalWidth) return false; if (on) return true;
    if (!E) bati(); clearTimeout(tf); if (o) o.n.classList.remove('oe-h'); o = q; on = true; m0 = Math.abs(s.z - q.z);
    /* la brume laisse deviner les lointains, en haut ; en bas, elle couvre le nom gravé dans le sol : il ne se lit pas deux fois */
    var br = (window.ZPAY && window.ZPAY.br) || '236,229,214'; B.style.background = 'linear-gradient(180deg,rgba(' + br + ',.84) 0,rgba(' + br + ',.88) 36%,rgba(' + br + ',.975) 60%,rgba(' + br + ',.975) 100%)';
    t1.innerHTML = fin(c[1]); t2.innerHTML = [c[0], c[2]].filter(Boolean).map(fin).join(c[0] ? ', ' : ''); t3.innerHTML = fin(D.f); E.setAttribute('aria-label', (c[0] ? c[0] + ', ' : '') + c[1]);
    I.className = 'oe-i net ' + (q.n.classList.contains('k-rect') ? 'rect' : 'cut'); I.style.opacity = 1; I.src = im.currentSrc || im.src; E.classList.add('la');
    var pret = function () {
      if (!on || o !== q) return; place(); var r1 = im.getBoundingClientRect(); I.style.transform = vers(r1); q.n.classList.add('oe-h'); de.classList.add('oeo'); I.offsetWidth; I.classList.remove('net'); E.classList.add('on'); I.style.transform = chez();
      try { E.focus({ preventScroll: true }); } catch (e) { }
      /* au téléphone, la vignette du paysage laisse la place à l'image entière */
      var g = new Image(), u = 'a/' + D.e; if (I.src.split('/').pop() === D.e && !/\/v\//.test(I.src)) return; g.onload = function () { if (on && o === q) { I.src = u; } }; g.src = u;
    };
    if (I.decode) I.decode().then(pret, pret); else pret();
    if (s.go) s.go(q.z); suis(); return true;
  }
  /* le voyage reprend : l'œuvre s'efface, elle n'a plus à retrouver sa place */
  function suis() { if (!on) return; var e = Math.abs(window.__zst().z - o.z); if (e < m0) m0 = e; if (e > m0 + .45) { ferme(true); return; } requestAnimationFrame(suis); }
  function ferme(part) {
    if (!on) return; on = false; var q = o, im = q.n.querySelector('img'), r = im && im.getBoundingClientRect(); E.classList.remove('on'); de.classList.remove('oeo');
    if (part || !r || !r.width) { I.style.opacity = 0; q.n.classList.remove('oe-h'); } else I.style.transform = vers(r);
    clearTimeout(tf); tf = setTimeout(function () { if (on) return; q.n.classList.remove('oe-h'); E.classList.remove('la'); }, MO ? 0 : part ? 420 : 640);
  }
  window.__grand = ouvre; window.__grandOn = function () { return on; };
  addEventListener('keydown', function (e) { if (on && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); ferme(); } }, true);
  addEventListener('resize', function () { if (!on) return; I.classList.add('net'); place(); I.style.transform = chez(); I.offsetWidth; I.classList.remove('net'); });
  addEventListener('message', function (e) { var m = e.data; if (m && m.frise === 'lang' && MOTS[m.l] && e.source === window.parent) { LG = m.l; mot(); } });
})();
