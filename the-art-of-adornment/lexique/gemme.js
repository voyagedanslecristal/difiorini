/* The Art of Adornment · les pierres dessinées du lexique (238, 239), partagées par la page du lexique et le bandeau de la une. */
(function () {
  'use strict';
  /* une pierre dessinée : couronne à facettes dans sa teinte, et quelques éclats (238) */
  function gemme(hex, forme, w) {
    const c = hex || '#C9CED6', id = 'g' + Math.random().toString(36).slice(2, 8);
    const lum = (h, k) => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, f = x => Math.round(k > 0 ? x + (255 - x) * k : x * (1 + k)); return `rgb(${f(r)},${f(g)},${f(b)})`; };
    const f = forme || '';
    let body;
    if (/cabochon|perle|galet|bille|masse|plaque|branche|bloc|perle/.test(f)) {
      const rx = /perle|bille/.test(f) ? 40 : 46, ry = /perle|bille/.test(f) ? 40 : 34;
      body = `<ellipse cx="50" cy="50" rx="${rx}" ry="${ry}" fill="url(#${id}r)"/><ellipse cx="38" cy="36" rx="${rx * .32}" ry="${ry * .2}" fill="#fff" opacity=".55"/>`;
      return `<svg viewBox="0 0 100 100" width="${w}" height="${w}" aria-hidden="true"><defs><radialGradient id="${id}r" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="${lum(c, .45)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${lum(c, -.45)}"/></radialGradient></defs>${body}</svg>`;
    }
    const ov = /ovale|poire|coussin/.test(f), rect = /émeraude|emeraude|rectang|baguette|degr/.test(f);
    const R = (a, rx, ry) => [50 + rx * Math.cos(a), 50 + ry * Math.sin(a)];
    const rx = ov ? 46 : rect ? 46 : 46, ry = ov ? 36 : rect ? 32 : 46, n = rect ? 4 : 8;
    const out = [], inn = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2 + (rect ? Math.PI / 4 : 0); out.push(R(a, rx, ry)); inn.push(R(a + (rect ? 0 : Math.PI / n), rx * .52, ry * .52)); }
    const P = p => p.map(x => x.map(v => v.toFixed(1)).join(',')).join(' ');
    let fac = '';
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, k = i / n;
      fac += `<polygon points="${P([out[i], out[j], inn[i]])}" fill="${lum(c, (k < .5 ? .35 : -.3) * (1 - Math.abs(k - .5)))}"/>`;
      fac += `<polygon points="${P([inn[i], out[j], inn[j]])}" fill="${lum(c, (k > .3 && k < .8) ? -.25 : .2)}"/>`;
    }
    if (rect) fac = `<rect x="${50 - rx * .72}" y="${50 - ry * .72}" width="${rx * 1.44}" height="${ry * 1.44}" fill="${lum(c, -.2)}"/>` + fac;
    body = fac + `<polygon points="${P(inn)}" fill="${lum(c, .18)}" stroke="${lum(c, .5)}" stroke-width=".6"/><polygon points="${P(out)}" fill="none" stroke="${lum(c, -.35)}" stroke-width=".8"/><circle cx="34" cy="30" r="2.4" fill="#fff" opacity=".9"/><circle cx="62" cy="58" r="1.3" fill="#fff" opacity=".8"/>`;
    return `<svg viewBox="0 0 100 100" width="${w}" height="${w}" aria-hidden="true">${body}</svg>`;
  }
  /* le cristal brut (239), d'un trait */
  function brut(f, hex) {
    const c = hex || '#999', s = `fill="none" stroke="${c}" stroke-width="1.2" stroke-linejoin="round"`;
    if (/octa/.test(f)) return `<svg viewBox="0 0 60 80" width="54" height="72" aria-hidden="true"><polygon ${s} points="30,4 56,40 30,76 4,40"/><polyline ${s} points="4,40 24,46 56,40"/><polyline ${s} points="30,4 24,46 30,76"/></svg>`;
    if (/prisme|hexag|tonnelet/.test(f)) return `<svg viewBox="0 0 60 80" width="54" height="72" aria-hidden="true"><polygon ${s} points="14,10 46,10 56,18 56,64 46,72 14,72 4,64 4,18"/><polyline ${s} points="4,18 46,18 56,10"/><line ${s} x1="46" y1="18" x2="46" y2="72"/></svg>`;
    if (/tabul/.test(f)) return `<svg viewBox="0 0 70 60" width="62" height="54" aria-hidden="true"><polygon ${s} points="10,20 35,8 60,20 60,40 35,52 10,40"/><polyline ${s} points="10,20 35,32 60,20"/><line ${s} x1="35" y1="32" x2="35" y2="52"/></svg>`;
    if (/dod|cub|rhomb/.test(f)) return `<svg viewBox="0 0 70 70" width="58" height="58" aria-hidden="true"><polygon ${s} points="35,4 64,20 64,50 35,66 6,50 6,20"/><polyline ${s} points="6,20 35,34 64,20"/><line ${s} x1="35" y1="34" x2="35" y2="66"/></svg>`;
    return '';
  }
  window.TAOAGemme = { gemme: gemme, brut: brut };
})();
