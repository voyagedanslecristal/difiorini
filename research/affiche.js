/* Research : l'affiche « Recherches sur l'art de la parure » — PROPOSITION du 20 décembre 2026.
   Reprise fidèle de la maquette « Atelier de l'affiche » choisie par Laura-Rachel :
   disposition Équilibre, papier K (ivoire moucheté), effet Aquarelle à 85 %, auréoles automatiques,
   pigment qui diffuse depuis le cœur du bijou, passage lent et continu d'un objet à l'autre,
   lettres crème là où le titre traverse les bijoux. Les objets et leur détourage sont les fichiers d'origine. */
(function () {
  var D = 'research/';
  var OBJ = [
    { c: 'MAG01', ch: 'Magie', t: 'Œil oudjat en or', f: 'MAG01_oeil_oudjat.png', x: 252, y: 55, w: 200, h: 150, ton: 'or', rgb: '190,141,42', s: 2.6 },
    { c: 'MAT03', ch: 'Matières', t: 'Bulla étrusque en or', f: 'MAT03_bulla_etrusque.png', x: 280, y: 224, w: 238, h: 317.33, ton: 'or', rgb: '199,144,35', s: 2.1 },
    { c: 'BES01', ch: 'Bestiaire', t: 'Bracelet serpent en or', f: 'BES01_serpent.png', x: 560, y: 401, w: 180, h: 180, ton: 'or', rgb: '184,141,55', s: 2.5 },
    { c: 'MOT01', ch: 'Motifs', t: 'Palmettes et rosette en or', f: 'MOT01_palmettes.png', x: 600, y: 72, w: 112, h: 102.19, ton: 'or', rgb: '211,159,55', s: 3 },
    { c: 'AIL02', ch: 'Ailleurs', t: 'Ornement nasal moche', f: 'AIL02_ornement_nasal_moche.png', x: 218, y: 520, w: 230, h: 137.24, ton: 'or', rgb: '184,132,59', s: 2.4 },
    { c: 'FIG02', ch: 'Figures', t: 'Cosme de Médicis en lapis-lazuli', f: 'FIG02_cosme_de_medicis.png', x: 53, y: 265, w: 155, h: 206.67, ton: 'ard', rgb: '65,111,179', s: 3 },
    { c: 'MYT02', ch: 'Mythes', t: 'Triton sur une créature marine', f: 'MYT02_triton.png', x: 494, y: 156, w: 206, h: 275.74, ton: 'or', rgb: '167,155,90', s: 1.4 }
  ];
  var TITRE = '<span class="a">Recherches</span><span class="b">sur l’art</span><span class="c">de la</span><span class="d">parure,</span><span class="e">des gemmes</span><span class="f"><i>au luxe</i></span>';

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }

  function mount(root) {
    if (!root || root.__rf) return function () {};
    root.__rf = 1;
    var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('rf');
    root.appendChild(el('div', 'rf-papier'));
    var scene = el('div', 'rf-scene'); root.appendChild(scene);
    var champ = el('div', 'rf-champ'); scene.appendChild(champ);
    var compo = el('div', 'rf-compo'); scene.appendChild(compo);
    compo.appendChild(el('div', 'rf-marque', 'Bibliothèque<span>de recherche</span>'));
    var h = el('h1', 'rf-titre', TITRE); h.setAttribute('aria-label', 'Recherches sur l’art de la parure, des gemmes au luxe'); compo.appendChild(h);
    var inc = el('div', 'rf-incruste'); inc.setAttribute('aria-hidden', 'true'); inc.appendChild(el('div', 'rf-titre', TITRE)); compo.appendChild(inc);
    compo.appendChild(el('p', 'rf-phrase', 'La recherche forme le socle de chaque projet. De cette patiente enquête naît un savoir qu’une Maison peut faire sien.'));
    var dec = el('p', 'rf-decouvrir'); dec.setAttribute('aria-live', 'polite'); compo.appendChild(dec);
    var nav = el('nav', 'rf-chapitres'); nav.setAttribute('aria-label', 'Les sept chapitres'); compo.appendChild(nav);

    var actif = -1, survol = -1, suivant = 5, minuterie = 0;
    OBJ.forEach(function (o, i) {
      var b = el('button', 'rf-objet', '<img src="' + D + o.f + '" alt="' + o.t + '" draggable="false">');
      b.type = 'button'; b.setAttribute('aria-label', o.ch + ' — ' + o.t);
      b.style.cssText = 'left:' + o.x + 'px;top:' + o.y + 'px;width:' + o.w + 'px;height:' + o.h + 'px';
      compo.insertBefore(b, inc); o.b = b;
      var a = el('div', 'rf-aura', '<img alt="" src="' + D + 'a2_' + o.ton + '.webp">');
      var l = el('div', 'rf-lavis'); champ.appendChild(l); champ.appendChild(a); o.a = a; o.l = l;
      var c = el('button', '', o.ch); c.type = 'button'; c.setAttribute('aria-label', o.ch + ' — voir ' + o.t); nav.appendChild(c); o.k = c;
      function entre(e) { if (e && e.pointerType === 'touch') return; survol = i; clearTimeout(minuterie); montrer(i); }
      function sort() { survol = -1; attendre(2600); }
      b.addEventListener('pointerenter', entre); b.addEventListener('pointerleave', sort);
      b.addEventListener('focus', entre); b.addEventListener('blur', sort);
      c.addEventListener('pointerenter', entre); c.addEventListener('pointerleave', sort);
      b.addEventListener('click', function () { montrer(i); attendre(8500); });
      c.addEventListener('click', function () { montrer(i); attendre(8500); });
    });

    function masque() {
      /* union des silhouettes, chacune posée dans sa boîte comme object-fit: contain */
      var im = [], pos = [], siz = [];
      OBJ.forEach(function (o) {
        var n = o.b.firstChild; if (!n.naturalWidth) return;
        var k = Math.min(o.w / n.naturalWidth, o.h / n.naturalHeight), w = n.naturalWidth * k, hh = n.naturalHeight * k;
        im.push('url("' + D + o.f + '")'); pos.push((o.x + (o.w - w) / 2) + 'px ' + (o.y + (o.h - hh) / 2) + 'px'); siz.push(w + 'px ' + hh + 'px');
      });
      ['', '-webkit-'].forEach(function (p) { inc.style.setProperty(p + 'mask-image', im.join(',') || 'none'); inc.style.setProperty(p + 'mask-position', pos.join(',')); inc.style.setProperty(p + 'mask-size', siz.join(',')); });
      inc.style.visibility = im.length ? 'visible' : 'hidden';
    }
    OBJ.forEach(function (o) { var n = o.b.firstChild; if (n.complete) masque(); else n.addEventListener('load', masque); });

    function placer(o) {
      var r = o.b.getBoundingClientRect(), p = scene.getBoundingClientRect();
      var t = Math.max(r.width, r.height) * o.s, cx = r.left - p.left + r.width / 2, cy = r.top - p.top + r.height / 2;
      o.a.style.setProperty('--t', t + 'px'); o.a.style.setProperty('--x', (cx - t / 2) + 'px'); o.a.style.setProperty('--y', (cy - t / 2) + 'px');
      o.l.style.background = 'radial-gradient(circle at ' + cx + 'px ' + cy + 'px,rgba(' + o.rgb + ',.09),rgba(' + o.rgb + ',.025) 38%,rgba(' + o.rgb + ',0) 72%)';
    }
    function montrer(i) {
      actif = i;
      OBJ.forEach(function (o, k) { var on = k === i; if (on) placer(o); o.b.classList.toggle('on', on); o.k.classList.toggle('on', on); o.a.classList.toggle('on', on); o.l.classList.toggle('on', on); });
      dec.innerHTML = 'Découvrir · ' + OBJ[i].ch + '<br>' + OBJ[i].t;
    }
    function cycle() { if (document.hidden || survol >= 0) return; montrer(suivant); suivant = (suivant + 1) % OBJ.length; attendre(6500); }
    function attendre(ms) { clearTimeout(minuterie); if (survol < 0) minuterie = setTimeout(cycle, ms); }

    function ajuster() {
      var nv = document.querySelector('nav.glass-nav'), top = nv ? Math.round(nv.getBoundingClientRect().bottom) : 96;
      root.style.setProperty('--rf-top', Math.max(0, top) + 'px');
      var f = Math.min((scene.clientWidth - 24) / 775, (scene.clientHeight - 32) / 808);
      compo.style.setProperty('--fit', Math.max(0.15, f));
      OBJ.forEach(placer);
    }
    var ro = new ResizeObserver(ajuster); ro.observe(root);
    if (document.fonts) document.fonts.ready.then(ajuster);
    var vis = function () { if (!document.hidden) attendre(1000); };
    document.addEventListener('visibilitychange', vis);
    ajuster();
    var go = requestAnimationFrame(function () { montrer(rm ? 6 : 5); suivant = 6; attendre(8000); });
    return function () { clearTimeout(minuterie); cancelAnimationFrame(go); ro.disconnect(); document.removeEventListener('visibilitychange', vis); root.innerHTML = ''; root.__rf = 0; };
  }
  window.DFAffiche = { mount: mount };
})();
