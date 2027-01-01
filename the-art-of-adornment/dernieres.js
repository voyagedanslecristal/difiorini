/* Les derniers articles (1er janvier 2027) : la bande de la une dit ce qu'elle est, sans rose saumon.
   Essais : ?dq=1 en tête de bande, 2 vient de paraître. Sans ?dq=, rien ne change. Styles : dernieres.css. */
(function () {
  var host = document.getElementById('host'), root = document.documentElement, v = new URLSearchParams(location.search).get('dq');
  if (!host || !/^[1-4]$/.test(v || '')) return;
  root.classList.add('dq', 'dq' + v);
  var ART = { fr: 'Derniers articles', en: 'Latest articles', it: 'Ultimi articoli', zh: '最新文章' }, PARU = { fr: 'Vient de paraître', en: 'Just published', it: 'Appena pubblicato', zh: '新近刊出' };
  function poser() {
    var hr = host.querySelector('.hr.hr-f'), l = hr && hr.querySelector('.hr-l'), t = hr && hr.querySelector('.hr-t'); if (!l || !t || !l.querySelector('a[data-slug]')) return;
    var lg = window.TAOA && TAOA.lang ? TAOA.lang() : 'fr', mot = (v === '2' ? PARU : ART)[lg] || ART.fr, e = hr.querySelector('.dq-e');
    if (!e) { e = document.createElement('div'); e.className = 'dq-e'; e.appendChild(document.createElement('span')); }
    if (v === '2') { root.style.setProperty('--dqm', '"' + mot + '"'); return; }
    if (e.parentNode !== l) l.appendChild(e);
    if (e.firstChild.textContent !== mot) e.firstChild.textContent = mot;
  }
  new MutationObserver(poser).observe(host, { childList: true, subtree: true }); poser();
})();
