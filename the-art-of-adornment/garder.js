/* The Art of Adornment · dans les essais, les gestes de l'espace personnel (2 janvier 2027) : « Lire plus tard », « Collection », et, sur une phrase choisie, garder, annoter, citer.
   Tout est écrit par coffre.js dans le navigateur du lecteur ; la page qui les réunit est votre-compte/. Feuille : garder.css. */
(function () {
  'use strict';
  var B = window.TAOA, F = window.TAOA_COFFRE; if (!B || !F || !B.host) return;
  var host = B.host, root = document.documentElement, R = window.TAOA_BASE || '', ar = null, slug = '', mn = null, tq = 0, vu = 0;
  var TX = {
    fr: { s: 'Lire plus tard', o: 'Enregistré', c: 'Collection', cl: 'Ajouter à une collection', n: 'Nouvelle collection', k: 'Créer', g: 'Garder', a: 'Annoter', ca: 'Carte', ci: 'Citer', no: 'Votre note', en: 'Enregistrer', gd: 'Gardé au carnet', cp: 'Référence copiée', ko: 'Votre navigateur ne permet pas d’enregistrer', kc: 'Copie refusée par le navigateur', s1: 'Soutenir cet essai', s2: 'Sa lecture est libre. Votre versement soutient la revue qui le publie.', s3: 'Ouverture prochaine', s4: 'Découvrir le soutien', s5: 'Choisir un autre montant', v: 'Votre espace', q: ['« ', ' », dans « ', ' », '] },
    en: { s: 'Read later', o: 'Saved', c: 'Collection', cl: 'Add to a collection', n: 'New collection', k: 'Create', g: 'Keep', a: 'Annotate', ca: 'Card', ci: 'Cite', no: 'Your note', en: 'Save', gd: 'Kept in the notebook', cp: 'Reference copied', ko: 'Your browser does not allow saving', kc: 'The browser refused to copy', s1: 'Support this essay', s2: 'It is free to read. Your contribution supports the review that publishes it.', s3: 'Opening soon', s4: 'See how to support', s5: 'Choose another amount', v: 'Your space', q: ['“', '”, in “', '”, '] },
    it: { s: 'Leggere dopo', o: 'Salvato', c: 'Raccolta', cl: 'Aggiungere a una raccolta', n: 'Nuova raccolta', k: 'Creare', g: 'Conservare', a: 'Annotare', ca: 'Cartolina', ci: 'Citare', no: 'La vostra nota', en: 'Salvare', gd: 'Conservato nel taccuino', cp: 'Riferimento copiato', ko: 'Il browser non permette di salvare', kc: 'Il browser ha rifiutato la copia', s1: 'Sostenere questo saggio', s2: 'La lettura è libera. Il vostro versamento sostiene la rivista che lo pubblica.', s3: 'Prossima apertura', s4: 'Scoprire il sostegno', s5: 'Scegliere un altro importo', v: 'Il vostro spazio', q: ['«', '», in «', '», '] },
    zh: { s: '稍后阅读', o: '已保存', c: '专辑', cl: '加入专辑', n: '新专辑', k: '创建', g: '收藏', a: '批注', ca: '卡片', ci: '引用', no: '您的批注', en: '保存', gd: '已存入笔记', cp: '已复制出处', ko: '您的浏览器不允许保存', kc: '浏览器拒绝复制', s1: '支持这篇文章', s2: '本文可免费阅读。您的款项将用于支持出版本文的刊物。', s3: '即将开放', s4: '了解如何支持', s5: '选择其他金额', v: '您的空间', q: ['“', '”，载于“', '”，'] }
  };
  function L() { return B.lang(); }
  function t() { return TX[L()] || TX.en; }
  function el(n, c, x) { var e = document.createElement(n); if (c) e.className = c; if (x != null) e.textContent = x; if (n === 'button') e.type = 'button'; return e; }
  function q(s, r) { return (r || document).querySelector(s); }
  function $(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  var SVG = '<svg width="9" height="12" viewBox="0 0 9 12" fill="none" stroke="currentColor" aria-hidden="true"><path d="M.5.5h8v10.700L4.500 8 .5 11.200z"/></svg>';
  function titre() { var d = q('.lc-bd b') || q('.pv-at', ar); return d ? d.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function copier(x) { return navigator.clipboard ? navigator.clipboard.writeText(x) : Promise.reject(); }

  /* ---------- lire plus tard ---------- */
  function signet(c) { var b = el('button', 'gd-s ' + c); b.innerHTML = SVG + '<i></i>'; b.addEventListener('click', function () { if (F.bascule(slug) === null) dire(b, t().ko); }); return b; }
  function etat() {
    var on = F.lire().l.indexOf(slug) >= 0, u = t();
    $('.gd-s').forEach(function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); q('i', b).textContent = on ? u.o : u.s; b.setAttribute('aria-label', on ? u.o : u.s); });
    $('.gd-c').forEach(function (b) { b.textContent = u.c; b.setAttribute('aria-label', u.cl); });
  }
  function dire(b, m) { bulle(b.getBoundingClientRect(), m); }

  /* ---------- les collections ---------- */
  function fermer(f) { if (!mn) return; var b = mn._b; mn.remove(); mn = null; b.setAttribute('aria-expanded', 'false'); if (f) b.focus(); }
  function menu(b) {
    if (mn) { fermer(); return; } var u = t(); mn = el('div', 'gd-m'); mn._b = b; mn.setAttribute('role', 'group'); mn.setAttribute('aria-label', u.cl); b.setAttribute('aria-expanded', 'true');
    function liste() {
      mn.textContent = ''; F.lire().k.forEach(function (c) {
        var l = el('label'), i = el('input'); i.type = 'checkbox'; i.checked = c.l.indexOf(slug) >= 0; l.appendChild(i); l.appendChild(el('span', '', c.n)); mn.appendChild(l);
        i.addEventListener('change', function () { if (!F.geste(function (o) { var k = o.k.filter(function (x) { return x.id === c.id; })[0]; if (!k) return; k.l = k.l.filter(function (s) { return s !== slug; }); if (i.checked) k.l.push(slug); })) { i.checked = !i.checked; dire(i, u.ko); } });
      });
      var f = el('form'), n = el('input'), k = el('button', '', u.k); n.type = 'text'; n.maxLength = 60; n.placeholder = u.n; n.setAttribute('aria-label', u.n); k.type = 'submit'; f.appendChild(n); f.appendChild(k); mn.appendChild(f);
      f.addEventListener('submit', function (e) { e.preventDefault(); var v = n.value.trim(); if (!v) return n.focus(); F.nouvelle(v, [slug]); liste(); q('input[type=text]', mn).focus(); });
    }
    liste(); document.body.appendChild(mn); var r = b.getBoundingClientRect(), w = mn.offsetWidth; mn.style.left = Math.max(12, Math.min(root.clientWidth - w - 12, r.right - w)) + 'px'; mn.style.top = r.bottom + scrollY + 10 + 'px'; q('input', mn).focus({ preventScroll: true });
  }
  document.addEventListener('pointerdown', function (e) { if (mn && !mn.contains(e.target) && !mn._b.contains(e.target)) fermer(); if (gp.classList.contains('ed') && !gp.contains(e.target)) range(); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (mn) fermer(true); else if (gp.classList.contains('ed')) range(); });

  /* ---------- une phrase choisie ---------- */
  var gp = el('div', 'gd-p'), ph = '', tm = 0; gp.hidden = true; gp.setAttribute('role', 'toolbar'); document.body.appendChild(gp);
  function range() { gp.hidden = true; gp.classList.remove('ed'); gp.textContent = ''; }
  function choix() { var s = getSelection(); if (!s.rangeCount) return ''; var f = s.getRangeAt(0).cloneContents(); $('.lc-ap,.lc-n,.lc-an,.xg,figure', f).forEach(function (x) { x.remove(); }); return f.textContent.replace(/\u00ad/g, '').replace(/[ \n\t]+/g, ' ').trim(); }
  function placer(r) { gp.hidden = false; var w = gp.offsetWidth; gp.style.left = Math.max(12, Math.min(root.clientWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px'; gp.style.top = r.bottom + scrollY + 14 + 'px'; }
  function bulle(r, m) { clearTimeout(tm); range(); var s = el('span', '', m); s.setAttribute('role', 'status'); gp.appendChild(s); placer(r); tm = setTimeout(function () { tm = 0; range(); }, 1700); }
  function garder(n) { var p = { t: ph, s: slug, n: n, l: L(), d: Date.now() }; return F.geste(function (o) { var d = o.c.filter(function (c) { return c.s === p.s && c.t === p.t; })[0]; if (d) { if (n) d.n = n; } else o.c.unshift(p); }); }
  document.addEventListener('selectionchange', function () {
    if (!ar || tm || gp.classList.contains('ed')) return; var s = getSelection(), a = s.anchorNode, n = a && (a.nodeType === 1 ? a : a.parentElement), x = s.isCollapsed ? '' : choix();
    if (x.length < (L() === 'zh' ? 5 : 12) || x.length > 600 || !n || !n.closest('.pv-tx,.lc-pb')) return range();
    ph = x; var u = t(), r = s.getRangeAt(0).getBoundingClientRect(); gp.textContent = '';
    [['g', u.g], ['a', u.a], ['c', u.ca], ['r', u.ci]].forEach(function (k) { if (k[0] === 'c' && (x.length > 280 || !q('.lc-bc'))) return; var b = el('button', '', k[1]); b.dataset.g = k[0]; gp.appendChild(b); }); placer(r);
  });
  gp.addEventListener('pointerdown', function (e) { if (!gp.classList.contains('ed')) e.preventDefault(); });
  gp.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !b.dataset.g) return; var u = t(), s = getSelection(), r = s.rangeCount ? s.getRangeAt(0).getBoundingClientRect() : gp.getBoundingClientRect(), g = b.dataset.g;
    if (g === 'c') { range(); return q('.lc-bc').click(); }
    if (g === 'r') return void copier(u.q[0] + ph + u.q[1] + titre() + u.q[2] + 'The Art of Adornment, ' + location.origin + R + '/' + slug).then(function () { bulle(r, u.cp); }, function () { bulle(r, u.kc); });
    if (g === 'g') { var ok = garder(''); s.removeAllRanges(); bulle(r, ok ? u.gd : u.ko); return surligner(); }
    gp.textContent = ''; gp.classList.add('ed'); var f = el('form'), i = el('textarea'), k = el('button', '', u.en); i.rows = 2; i.maxLength = 1000; i.placeholder = u.no; i.setAttribute('aria-label', u.no); k.type = 'submit'; f.appendChild(i); f.appendChild(k); gp.appendChild(f); placer(r);
    var d = F.lire().c.filter(function (c) { return c.s === slug && c.t === ph; })[0]; if (d) i.value = d.n; s.removeAllRanges(); i.focus({ preventScroll: true });
    f.addEventListener('submit', function (z) { z.preventDefault(); var o = garder(i.value.trim()); bulle(r, o ? u.gd : u.ko); surligner(); });
  });

  /* ---------- les passages gardés, teintés dans le texte ----------
     le texte n'est pas touché : le navigateur teinte des plages (CSS Custom Highlight) ; s'il ne sait pas, rien ne change */
  function plan() {
    var z = '', P = []; $('.lc-pb,.pv-tx', ar.parentNode).forEach(function (c) {
      var w = document.createTreeWalker(c, 4, { acceptNode: function (n) { return n.parentElement.closest('.lc-ap,.lc-n,.lc-an,.xg,figure') ? 2 : 1; } }), n;
      while ((n = w.nextNode())) for (var i = 0; i < n.data.length; i++) if (!/[\s\u00ad]/.test(n.data[i])) { z += n.data[i]; P.push([n, i]); }
    }); return { z: z, P: P };
  }
  function plage(m, x) { x = x.replace(/[\s\u00ad]+/g, ''); var i = m.z.indexOf(x); if (i < 0 || !x) return null; var r = document.createRange(), a = m.P[i], b = m.P[i + x.length - 1]; r.setStart(a[0], a[1]); r.setEnd(b[0], b[1] + 1); return r; }
  function surligner() {
    if (!window.Highlight || !window.CSS || !CSS.highlights) return; var l = ar ? F.lire().c.filter(function (c) { return c.s === slug && c.l === L(); }) : []; if (!l.length) return CSS.highlights.delete('gd');
    var m = plan(), h = new Highlight(); l.forEach(function (c) { var r = plage(m, c.t); if (r) h.add(r); }); CSS.highlights.set('gd', h);
  }

  /* ---------- où en est la lecture ---------- */
  function paras() { return [].filter.call((q('.pv-tx', ar) || ar).children, function (p) { return p.tagName === 'P'; }); }
  function noter() {
    tq = 0; if (!ar || !document.contains(ar) || scrollY < 200) return; var l = parseFloat(root.style.getPropertyValue('--lc-l')) || 0, c = l >= .97 ? 100 : Math.round(l * 100), i = 0, o = F.lire(); if (!o.h) return;
    paras().forEach(function (p, n) { if (p.getBoundingClientRect().top < innerHeight * .4) i = n; }); var z = o.p[slug]; if (z && z.c >= c && z.i === i) return;
    F.ecrire(function (o) { var z = o.p[slug] || { c: 0 }; o.p[slug] = { c: Math.max(z.c, c), i: i, d: Date.now() }; });
  }
  addEventListener('scroll', function () { if (ar && !tq) tq = setTimeout(noter, 900); }, { passive: true });
  addEventListener('pagehide', noter);
  /* venu de son espace, le lecteur retrouve l'endroit où il s'était arrêté, ou le passage qu'il a gardé */
  function reprise() {
    var x = null; try { x = JSON.parse(sessionStorage.getItem('taoa-reprise') || 'null'); sessionStorage.removeItem('taoa-reprise'); } catch (e) {} if (!x || x.s !== slug) return; var fini = false;
    function stop() { fini = true; } ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (k) { addEventListener(k, stop, { once: true, passive: true }); });
    function va() { if (fini || !ar) return; var g = x.t ? plage(plan(), x.t) : null, p = g || (x.t ? null : paras()[x.i]); if (!p) return; var n = q('nav.tb'), y = p.getBoundingClientRect().top + scrollY - (n ? n.offsetHeight : 90) - 60; if (Math.abs(y - scrollY) > 4) scrollTo({ top: y, behavior: 'instant' }); }
    [500, 1100, 2000].forEach(function (d) { setTimeout(va, d); });
  }

  /* ---------- le soutien, entre les références et « Ensuite » ----------
     les montants n'apparaissent que si vente.js donne le lien de paiement et le nom de l'éditeur ; d'ici là, « Ouverture prochaine » */
  function soutien() {
    /* « Attendre l'ouverture du paiement », choix du 2 janvier 2027 : rien ne paraît avant */
    if (!(window.TAOA_VENTE || {}).don || !window.TAOA_VENTE.nom) return;
    var su = q('.lc-su', ar.parentNode), x = q('.gd-f', ar.parentNode); if (!su) return; if (x && x.dataset.k === slug + L()) return; if (x) x.remove();
    var u = t(), W = window.TAOA_VENTE || {}, ou = W.don && W.nom, f = el('aside', 'gd-f'), i = el('img'), d = el('div'), h = R + '/votre-compte/#soutien-'; f.dataset.k = slug + L(); f.setAttribute('aria-label', u.s1);
    i.src = R + '/grand-trust.jpg'; i.width = 2290; i.height = 1526; i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; d.appendChild(el('h2', '', u.s1)); d.appendChild(el('p', '', u.s2));
    function lien(c, x, v) { var a = el('a', c, x); a.href = h + v + slug; return a; }
    if (ou) { var m = el('div', 'gd-mt'); [25, 50, 100, 250].forEach(function (n) { m.appendChild(lien('', n + '\u00a0€', n + '-')); }); d.appendChild(m); d.appendChild(lien('gd-au', u.s5, '0-')); }
    else { d.appendChild(el('span', '', u.s3)); d.appendChild(lien('gd-bt', u.s4, '')); }
    f.appendChild(i); f.appendChild(d); su.parentNode.insertBefore(f, su);
  }

  /* ---------- la pose, à chaque essai ouvert ---------- */
  function poser() {
    var a = q('.pv-ar', host), m = location.pathname.slice(R.length).match(/^\/([a-z0-9-]+)\/?$/); if (!a || !m || !q('.pv-tx', a)) { if (ar) { ar = null; slug = ''; root.classList.remove('gd'); fermer(); range(); $('.gd-b,.gd-f').forEach(function (x) { x.remove(); }); surligner(); } return; }
    var so = q('.lc-so', a), bd = q('.lc-bd>div'); if (!so) return;
    var neuf = a !== ar; if (neuf) { ar = a; slug = m[1]; fermer(); range(); root.classList.add('gd'); }
    if (!q('.gd-o', a)) { var o = el('span', 'gd-o'), c = el('button', 'gd-c'); c.setAttribute('aria-expanded', 'false'); c.addEventListener('click', function () { menu(c); }); o.appendChild(signet('')); o.appendChild(c); var bk = q('.pv-bk', a), ap = innerWidth <= 760 && bk ? bk : so; ap.parentNode.insertBefore(o, ap.nextSibling); neuf = true; }
    if (bd && !q('.gd-b', bd)) bd.appendChild(signet('gd-b'));
    soutien(); if (!neuf) return; etat(); taille(); setTimeout(surligner, 300);
    if (vu !== slug) { vu = slug; reprise(); if (F.lire().h) F.ecrire(function (o) { var z = o.p[slug] || { c: 0, i: 0 }; z.d = Date.now(); o.p[slug] = z; }); }
  }
  function taille() { var x = F.lire().t, k = x > 0 ? 'g' : x < 0 ? 'p' : ''; if ((root.dataset.gdT || '') === k) return; if (k) root.dataset.gdT = k; else delete root.dataset.gdT; dispatchEvent(new Event('resize')); }
  var rq = 0; new MutationObserver(function () { if (!rq) rq = requestAnimationFrame(function () { rq = 0; poser(); }); }).observe(host, { childList: true, subtree: true });
  addEventListener('taoa-coffre', function () { if (!ar) return; etat(); surligner(); });
  poser();
})();
