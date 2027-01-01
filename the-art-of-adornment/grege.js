/* les feuilles grèges des parties en plus, et la barre du Fil des âges, sur papier clair (1er janvier, « pas de gris derrière la frise »). Voir grege.css */
(function () {
  if (!document.documentElement.classList.contains('gr')) return;
  function pose() {
    document.querySelectorAll('.pv-ct>:is(.up-pi,.tg-at,.iv,.nv.bz-nv).gp-cq').forEach(function (e) { if (e.querySelector(':scope>.gr-f')) return; var g = document.createElement('div'); g.className = 'gr-f'; g.setAttribute('aria-hidden', 'true'); e.insertBefore(g, e.firstChild); });
    var t = document.querySelector('.pv-ct>.tf'), f = t && t.querySelector('iframe'), d; try { d = f && f.contentDocument; } catch (e) { return; }
    if (!d || !d.head) return;
    if (d.getElementById('gr-b')) return;
    /* dans la page, la barre laisse voir le papier : aucune couleur à elle sous le paysage ; en immersion elle garde la sienne (vitre.js) */
    var s = d.createElement('style'); s.id = 'gr-b';
    s.textContent = 'html.vt.lo[data-dh="8"]:not(.imm) .dhv{background:linear-gradient(180deg,rgba(241,233,218,.76),rgba(241,233,218,.94) var(--mo),transparent calc(var(--mo) + 1px))!important;box-shadow:none!important}html.vt.lo[data-dh="8"]:not(.imm) .hbk{box-shadow:none!important}html.vt.lo[data-dh="8"]:not(.imm) .dhb::before{display:none!important}html.vt.lo[data-dh="8"]:not(.imm) .dhv::after{border-bottom:0!important}@media(max-width:760px){html.vt .dhv{background:none!important;box-shadow:none!important}html.vt .dhv::after,html.vt .dhv::before,html.vt .dhv .vt-c{display:none!important}}';
    d.head.appendChild(s);
  }
  setInterval(pose, 700);
})();
