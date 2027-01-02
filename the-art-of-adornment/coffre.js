/* The Art of Adornment · le coffre du lecteur (2 janvier 2027).
   L'espace personnel sans compte : tout reste dans le navigateur du lecteur (localStorage), rien n'est envoyé.
   Deux pages s'en servent : les essais (garder.js) et « Votre compte » (votre-compte/espace.js).
   taoa-espace : { l: [essais à lire plus tard], p: { essai: { c: part lue, 0 à 100, i: paragraphe, d: jour de la dernière ouverture } }, k: [collections { id, n, d, l }],
                   c: [passages { t, s: essai, n: note, l: langue, d }], r: [rubriques suivies], h: historique gardé, t: taille du texte, -1, 0 ou 1,
                   n: nom indiqué par le lecteur, e: { l: lettre, f: fréquence, 0 à 2, m: mot de l'Encyclopédie, i: entretiens } }
   taoa-carnet et taoa-pierres : les mots de l'Encyclopédie et les pierres du Lexique, écrits par ces deux pages. */
(function () {
  'use strict';
  var K = 'taoa-espace', CL = { mots: 'taoa-carnet', pierres: 'taoa-pierres' };
  function brut(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function pose(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function tab(x, f) { return Array.isArray(x) ? x.filter(f) : []; }
  var SL = /^[a-z0-9-]{1,80}$/, sl = function (x) { return typeof x === 'string' && SL.test(x); }, tx = function (x, n) { return typeof x === 'string' ? x.slice(0, n) : ''; };
  /* ce qui vient du navigateur ou d'une copie est relu champ par champ : une valeur inconnue est laissée de côté */
  function net(o) {
    o = o && typeof o === 'object' ? o : {}; var p = {}, q = o.p && typeof o.p === 'object' ? o.p : {};
    Object.keys(q).forEach(function (s) { var x = q[s]; if (sl(s) && x && typeof x === 'object') p[s] = { c: Math.max(0, Math.min(100, Math.round(+x.c || 0))), i: Math.max(0, Math.floor(+x.i || 0)), d: +x.d || 0 }; });
    var ids = {};
    return { v: 1, l: tab(o.l, sl).filter(function (s, i, t) { return t.indexOf(s) === i; }), p: p,
      k: tab(o.k, function (c) { return c && typeof c === 'object' && tx(c.n, 60).trim(); }).map(function (c, i) { var id = Math.floor(+c.id) || i + 1; while (ids[id]) id++; ids[id] = 1; return { id: id, n: tx(c.n, 60).trim(), d: tx(c.d, 200), l: tab(c.l, sl) }; }),
      c: tab(o.c, function (c) { return c && typeof c === 'object' && sl(c.s) && tx(c.t, 600).trim(); }).map(function (c) { return { t: tx(c.t, 600).trim(), s: c.s, n: tx(c.n, 1000), l: /^(fr|en|it|zh)$/.test(c.l) ? c.l : 'fr', d: +c.d || 0 }; }),
      r: tab(o.r, function (x) { return /^(heritage|diamonds|markets|maisons|clients)$/.test(x); }), h: o.h === true ? true : o.h === false ? false : null, t: o.t === 1 || o.t === -1 ? o.t : 0,
      n: tx(o.n, 60).trim(), e: (function (e) { return { l: e.l === true, m: e.m === true, i: e.i === true, f: e.f === 0 || e.f === 1 ? e.f : 2 }; })(o.e && typeof o.e === 'object' ? o.e : {}) };
  }
  function lire() { var o = null; try { o = JSON.parse(brut(K) || 'null'); } catch (e) {} return net(o); }
  function dit() { dispatchEvent(new Event('taoa-coffre')); }
  /* relu juste avant d'écrire : deux onglets ouverts ne s'effacent pas l'un l'autre */
  function ecrire(f) { var o = lire(); f(o); var ok = pose(K, JSON.stringify(net(o))); if (ok) dit(); return ok; }
  /* le premier geste du lecteur ouvre aussi son historique, sauf s'il l'a refusé */
  function geste(f) { garde(); return ecrire(function (o) { if (o.h === null) o.h = true; f(o); }); }
  function garde() { try { if (window.chrome && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {} }
  function cle(k) { return (brut(CL[k]) || '').split(',').filter(sl); }
  function cleMet(k, l) { var ok = pose(CL[k], l.join(',')); if (ok) dit(); return ok; }
  addEventListener('storage', function (e) { if (!e.key || e.key === K || e.key === CL.mots || e.key === CL.pierres) dit(); });
  window.TAOA_COFFRE = {
    lire: lire, ecrire: ecrire, geste: geste, mots: cle, motsMet: cleMet,
    bascule: function (s) { var on = false, ok = geste(function (o) { var i = o.l.indexOf(s); if (i < 0) { o.l.unshift(s); on = true; } else o.l.splice(i, 1); }); return ok ? on : null; },
    nouvelle: function (n, l) { var id = 0; geste(function (o) { id = o.k.reduce(function (m, c) { return Math.max(m, c.id); }, 0) + 1; o.k.push({ id: id, n: n, d: '', l: l || [] }); }); return id; },
    copie: function () { var o = lire(); o.mots = cle('mots'); o.pierres = cle('pierres'); return JSON.stringify(o, null, 2); },
    /* une copie s'ajoute à ce qui est déjà là, sans rien effacer */
    reprendre: function (t) {
      var x; try { x = JSON.parse(t); } catch (e) { return false; } if (!x || typeof x !== 'object' || x.v !== 1) return false; var n = net(x);
      var ok = geste(function (o) {
        n.l.forEach(function (s) { if (o.l.indexOf(s) < 0) o.l.push(s); });
        Object.keys(n.p).forEach(function (s) { if (!o.p[s] || n.p[s].d > o.p[s].d) o.p[s] = n.p[s]; });
        n.c.forEach(function (c) { if (!o.c.some(function (y) { return y.s === c.s && y.t === c.t; })) o.c.push(c); });
        n.k.forEach(function (c) { var m = o.k.filter(function (y) { return y.n === c.n; })[0]; if (m) c.l.forEach(function (s) { if (m.l.indexOf(s) < 0) m.l.push(s); }); else { c.id = o.k.reduce(function (a, y) { return Math.max(a, y.id); }, 0) + 1; o.k.push(c); } });
        if (!o.n) o.n = n.n; if (!o.e.l && !o.e.m && !o.e.i) o.e = n.e;
        n.r.forEach(function (r) { if (o.r.indexOf(r) < 0) o.r.push(r); });
      });
      ['mots', 'pierres'].forEach(function (k) { var l = cle(k); tab(x[k], sl).forEach(function (s) { if (l.indexOf(s) < 0) l.push(s); }); if (l.length) ok = cleMet(k, l) && ok; });
      return ok;
    },
    effacer: function () { try { [K, CL.mots, CL.pierres].forEach(function (k) { localStorage.removeItem(k); }); sessionStorage.removeItem('taoa-reprise'); } catch (e) { return false; } dit(); return true; }
  };
})();
