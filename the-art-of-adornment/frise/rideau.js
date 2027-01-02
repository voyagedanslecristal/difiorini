/* Le Fil des âges au téléphone · l'ouverture (2 janvier 2027). Laura-Rachel : « sur téléphone, ça apparaît de façon ultra chaotique ».
   Le ciel, le texte, le bouton, les rochers, la barre arrivaient chacun à leur heure. Un voile de papier les attend : pendant ce temps l'horizon se trace, puis toute la scène se lève d'un seul mouvement.
   Le voile est blanc : la page multiplie le cadre avec son papier, le blanc y est donc le papier même. Au plus tard au bout de six secondes, il se lève quoi qu'il en soit. */
(function () {
  'use strict';
  if (window.parent === window || !matchMedia('(max-width:760px)').matches) return;
  var d = document, t0 = Date.now(), s = d.createElement('style'), v = d.createElement('div'), ok = 0;
  s.textContent = '.rid{position:fixed;inset:0;z-index:5000;background:#fff;pointer-events:none;transition:opacity 1.1s cubic-bezier(.4,0,.2,1)}.rid i{position:absolute;left:0;right:0;top:24.8%;height:1px;background:#8C7C66;transition:opacity .35s;transform:scaleX(0);animation:rid 4.5s cubic-bezier(.15,.6,.3,1) .25s forwards}@keyframes rid{to{transform:none}}.rid.va,.rid.va i{opacity:0}@media (prefers-reduced-motion:reduce){.rid i{animation-duration:.01s}}';
  v.className = 'rid'; v.setAttribute('aria-hidden', 'true'); v.innerHTML = '<i></i>'; d.head.appendChild(s); d.body.appendChild(v);
  var n = setInterval(function () {
    var t = Date.now() - t0, b = d.querySelector('.bd-im'), p = window.FRISE_PRETE && window.FRISE_PRETE() && d.documentElement.classList.contains('zon') && (!d.fonts || d.fonts.status === 'loaded') && (t > 3500 || b && b.classList.contains('ve'));
    ok = p ? ok + 1 : 0; if (ok < 9 && t < 6000) return;
    clearInterval(n); v.classList.add('va'); setTimeout(function () { v.remove(); s.remove(); }, 1300);
  }, 80);
})();
