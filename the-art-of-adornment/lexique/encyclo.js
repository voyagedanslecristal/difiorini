/* The Art of Adornment · Encyclopédie : quatre propositions de mise en scène (21 décembre 2026).
   Inactives sans ?en= ; ?en=a la planche, b la constellation, c le dictionnaire à onglets, d la page de mots.
   Chaque mot illustré porte un objet réel du Metropolitan Museum of Art (domaine public), détouré : mots/<mot>.webp, notices dans mots/mots.json. */
(function () {
  'use strict';
  const V = (new URLSearchParams(location.search).get('en') || '').toLowerCase();
  window.TAOAPlanche = { planche: (k) => planche(k), has: (k) => ['table', 'couronne', 'rondiste', 'culasse', 'colette', 'taille-brillant', 'taille-a-degres'].includes(k) };
  if (!/^[abcd]$/.test(V)) return;
  document.documentElement.classList.add('en', 'en-' + V);

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const slug = s => plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  /* les mots de la taille : une planche gravée de la pierre, la partie nommée en or */
  function planche(k) {
    const S = 'fill="none" stroke="#26221E" stroke-width=".7" stroke-linejoin="round"', G = 'fill="rgba(183,155,110,.38)" stroke="#9C7C46" stroke-width="1.1"';
    const tx = (x, y, t, on, a) => `<text x="${x}" y="${y}" text-anchor="${a || 'start'}" font-family="EB Garamond,serif" font-style="italic" font-size="10" fill="${on ? '#A12C1C' : '#62584E'}">${t}</text>`;
    if (k === 'taille-brillant' || k === 'taille-a-degres') {
      let b = '';
      if (k === 'taille-brillant') {
        const P = (r, n, o) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + (o || 0); return [120 + r * Math.cos(a), 95 + r * Math.sin(a)]; });
        const g = P(78, 16), t = P(40, 8, Math.PI / 8), st = P(56, 8);
        b += `<circle cx="120" cy="95" r="78" ${G}/><polygon points="${t.map(p => p.join(',')).join(' ')}" fill="#F3EBDC" ${S.replace('fill="none" ', '')}/>`;
        t.forEach((p, i) => { const q = t[(i + 1) % 8], m = st[(i + 1) % 8]; b += `<polyline points="${p.join(',')} ${m.join(',')} ${q.join(',')}" ${S}/>`; b += `<polyline points="${m.join(',')} ${g[2 * ((i + 1) % 8)].join(',')}" ${S}/><polyline points="${p.join(',')} ${g[(2 * i + 1) % 16].join(',')} ${m.join(',')}" ${S}/>`; });
        b += tx(120, 186, 'cinquante-sept facettes vues par la table', 1, 'middle');
      } else {
        const R = (w, h, c) => `M${120 - w + c},${95 - h} H${120 + w - c} L${120 + w},${95 - h + c} V${95 + h - c} L${120 + w - c},${95 + h} H${120 - w + c} L${120 - w},${95 + h - c} V${95 - h + c} Z`;
        b += `<path d="${R(92, 66, 20)}" ${G}/><path d="${R(74, 50, 15)}" ${S}/><path d="${R(56, 35, 10)}" ${S}/><path d="${R(40, 22, 6)}" fill="#F3EBDC" ${S.replace('fill="none" ', '')}/>`;
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, c]) => { b += `<line x1="${120 + a * 82}" y1="${95 + c * 56}" x2="${120 + a * 37}" y2="${95 + c * 19}" ${S}/>`; });
        b += tx(120, 186, 'les gradins autour de la table', 1, 'middle');
      }
      return `<svg class="en-sv" viewBox="0 0 240 190" width="480" height="380" aria-hidden="true">${b}</svg>`;
    }
    const on = n => n === k;
    let b = '';
    if (on('couronne')) b += `<polygon points="20,70 76,40 164,40 220,70" ${G}/>`;
    if (on('culasse')) b += `<polygon points="20,75 220,75 120,168" ${G}/>`;
    if (on('rondiste')) b += `<rect x="20" y="70" width="200" height="5" ${G}/>`;
    b += `<polygon points="20,70 76,40 164,40 220,70 220,75 120,168 20,75" ${S}/><line x1="20" y1="70" x2="220" y2="70" ${S}/><line x1="20" y1="75" x2="220" y2="75" ${S}/>`;
    { const zz = []; for (let i = 0; i < 9; i++) { zz.push((20 + i * 25) + ',70'); if (i < 8) zz.push((76 + i * 88 / 7).toFixed(1) + ',40'); } b += `<polyline points="${zz.join(' ')}" ${S}/>`; }
    [45, 70, 95, 145, 170, 195].forEach(x => { b += `<line x1="${x}" y1="75" x2="120" y2="168" ${S}/>`; });
    if (on('table')) b += `<line x1="76" y1="40" x2="164" y2="40" stroke="#9C7C46" stroke-width="3.2"/>`;
    if (on('colette')) b += `<circle cx="120" cy="167" r="4" ${G}/>`;
    b += `<line x1="164" y1="40" x2="196" y2="22" stroke="#62584E" stroke-width=".4"/>${tx(199, 24, 'table', on('table'))}`;
    b += `<line x1="192" y1="56" x2="214" y2="44" stroke="#62584E" stroke-width=".4"/>${tx(236, 40, 'couronne', on('couronne'), 'end')}`;
    b += `<line x1="20" y1="72.5" x2="6" y2="88" stroke="#62584E" stroke-width=".4"/>${tx(4, 98, 'rondiste', on('rondiste'))}`;
    b += `<line x1="180" y1="110" x2="208" y2="122" stroke="#62584E" stroke-width=".4"/>${tx(204, 133, 'culasse', on('culasse'))}`;
    b += `<line x1="124" y1="168" x2="150" y2="178" stroke="#62584E" stroke-width=".4"/>${tx(152, 182, 'colette', on('colette'))}`;
    return `<svg class="en-sv" viewBox="0 0 240 190" width="480" height="380" aria-hidden="true">${b}</svg>`;
  }
  const PLANCHE = new Set(['table', 'couronne', 'rondiste', 'culasse', 'colette', 'taille-brillant', 'taille-a-degres']);
  const FAM = ['Les notions', 'Les formes', 'Les matières', 'Les techniques', 'La taille', 'Styles et époques'];

  Promise.all([fetch('lexique.json').then(r => r.json()), fetch('mots/mots.json').then(r => r.json())]).then(([D, IM]) => {
    const mots = D.mots.slice().sort((a, b) => a.n.localeCompare(b.n, 'fr'));
    const by = {}; mots.forEach((m, i) => { m.s = slug(m.n); m.i = i; m.im = IM[m.s] || null; by[m.s] = m; });
    const pid = new Set(D.pierres.map(p => slug(p.n)));
    /* les renvois vers d'autres mots, pour la constellation et les liens */
    mots.forEach(m => {
      m.r = [];
      (m.v || '').replace(/(Voir aussi|Dans l’encyclopédie)\s*:\s*([^.]*)/g, (a, l, list) => { list.split(/,\s*/).forEach(w => { const k = slug(w); if (by[k] && k !== m.s && !m.r.includes(k)) m.r.push(k); }); });
    });
    mots.forEach(m => m.r.forEach(k => { if (!by[k].r.includes(m.s)) by[k].r.push(m.s); }));
    const liens = s => esc(s).replace(/(Voir aussi|Pierres|Dans l’encyclopédie|Sur l’atlas)\s*:\s*([^.]*)/g, (all, lab, list) => '<span class="en-lb">' + lab + '</span> ' + list.split(/,\s*/).map(w => { const k = slug(w.replace(/&[^;]+;/g, '')); return lab === 'Pierres' && pid.has(k) ? `<a href="#pierre-${k}">${w}</a>` : by[k] ? `<a href="#mot-${k}" data-mot="${k}">${w}</a>` : w; }).join(', '));
    const img = (m, cls) => PLANCHE.has(m.s) && !m.im ? `<span class="en-gv ${cls || ''}">${planche(m.s)}</span>` : m.im ? `<img class="${cls || ''}" src="mots/${m.s}.webp" width="${m.im.w}" height="${m.im.h}" alt="${esc(m.im.t)}" loading="lazy" decoding="async">` : `<span class="en-md ${cls || ''}"><span>${esc(m.n[0])}</span></span>`;
    const cred = m => m.im ? `<p class="en-cr"><a href="${esc(m.im.u)}" target="_blank" rel="noopener">${esc(m.im.t)}</a>${m.im.c ? ', ' + esc(m.im.c) : ''}${m.im.d ? ', ' + esc(m.im.d) : ''} · The Metropolitan Museum of Art, domaine public</p>` : '';
    const corps = m => `${m.e ? `<p class="en-et">${esc(m.e)}</p>` : ''}${m.t.map((p, i) => `<p class="en-tx${i ? '' : ' en-p1'}">${esc(p)}</p>`).join('')}${m.v ? `<p class="en-va">${liens(m.v)}</p>` : ''}${cred(m)}`;
    /* le mot du jour, pris parmi les mots illustrés */
    const ill = mots.filter(m => m.im), d = new Date(), jq = new URLSearchParams(location.search).get('jour'), jour = by[jq] || ill[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % ill.length];

    const sec = document.getElementById('encyclopedie');
    const root = el('div', 'en-root');
    root.appendChild(el('header', 'en-hd', `<p class="en-k">Encyclopédie · ${mots.length} notices</p><h2>Les mots de la <i>parure</i></h2>`));
    sec.appendChild(root);
    const go = k => { if (by[k]) show(by[k], true); };
    root.addEventListener('click', e => { const a = e.target.closest('a[data-mot]'); if (a) { e.preventDefault(); go(a.dataset.mot); } });
    let show = () => {}, openF = () => {};

    /* ---------- A : la planche ---------- */
    if (V === 'a') {
      const tabs = el('nav', 'en-tabs'); root.appendChild(tabs);
      const wrap = el('div', 'en-pw'); root.appendChild(wrap);
      const pl = el('div', 'en-pl'); wrap.appendChild(pl);
      const ca = el('aside', 'en-ca'); wrap.appendChild(ca);
      let fam = -1;
      function plate(f) {
        fam = f; tabs.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === f));
        const L = mots.filter(m => m.f === FAM[f]);
        pl.innerHTML = `<div class="en-pt"><span>Planche ${ROMAN[f]}</span><span>${esc(FAM[f])}</span><span>The Art of Adornment</span></div><div class="en-fg"></div><div class="en-gw" aria-hidden="true"></div><div class="en-pb"><span>Fig. 1 à ${L.length}</span><span>Joaillerie, ${esc(FAM[f].toLowerCase())}</span></div>`;
        const fg = pl.querySelector('.en-fg');
        L.forEach((m, i) => {
          const r = m.im ? m.im.w / m.im.h : 1, h = Math.round(Math.max(120, Math.min(210, 170 / Math.sqrt(Math.max(.35, r)))));
          const b = el('button', 'en-f', `${img(m)}<span class="en-n">${i + 1}</span><span class="en-l">${esc(m.n)}</span>`);
          b.style.setProperty('--h', h + 'px'); b.style.setProperty('--d', (i * 55) + 'ms'); b.dataset.mot = m.s;
          b.addEventListener('mouseenter', () => { pl.classList.add('hv'); b.classList.add('on'); pl.querySelector('.en-gw').textContent = m.n; });
          b.addEventListener('mouseleave', () => { pl.classList.remove('hv'); b.classList.remove('on'); });
          b.addEventListener('click', () => show(m));
          fg.appendChild(b);
        });
        requestAnimationFrame(() => pl.classList.add('in'));
      }
      FAM.forEach((f, i) => { const b = el('button', '', `<i>Pl. ${ROMAN[i]}</i>${esc(f)}`); b.addEventListener('click', () => { pl.classList.remove('in'); setTimeout(() => plate(i), 220); }); tabs.appendChild(b); });
      show = (m, nav) => {
        const f = FAM.indexOf(m.f); if (nav && f !== fam) plate(f);
        pl.querySelectorAll('.en-f').forEach(b => b.classList.toggle('sel', b.dataset.mot === m.s));
        ca.innerHTML = `<div class="en-ci">${m === jour && !nav ? '<p class="en-k">Le mot du jour</p>' : `<p class="en-k">Planche ${ROMAN[FAM.indexOf(m.f)]} · ${esc(m.f)}</p>`}<h3>${esc(m.n)}</h3>${corps(m)}</div>`;
        ca.classList.remove('fl'); void ca.offsetWidth; ca.classList.add('fl');
      };
      plate(FAM.indexOf(jour.f)); show(jour);
    }

    /* ---------- B : la constellation ---------- */
    if (V === 'b') {
      const st = el('div', 'en-cs'); root.appendChild(st);
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'en-th'); st.appendChild(svg);
      const leg = el('div', 'en-lg', FAM.map((f, i) => `<button data-f="${i}">${esc(f)}</button>`).join('')); root.insertBefore(leg, st);
      const W = 1200, H = 860;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio', 'none');
      /* disposition : chaque famille autour de son ancre, puis quelques passes de ressorts sur les renvois */
      const anc = FAM.map((f, i) => { const a = -Math.PI / 2 + i / FAM.length * Math.PI * 2; return [W / 2 + Math.cos(a) * 380, H / 2 + Math.sin(a) * 290]; });
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      mots.forEach(m => { const a = anc[FAM.indexOf(m.f)]; m.x = a[0] + (rnd() - .5) * 160; m.y = a[1] + (rnd() - .5) * 140; });
      for (let it = 0; it < 380; it++) {
        const k = 1 - it / 380;
        mots.forEach(m => { let fx = 0, fy = 0; const a = anc[FAM.indexOf(m.f)]; fx += (a[0] - m.x) * .012; fy += (a[1] - m.y) * .012;
          m.r.forEach(s => { const o = by[s]; fx += (o.x - m.x) * .004; fy += (o.y - m.y) * .004; });
          mots.forEach(o => { if (o === m) return; const dx = m.x - o.x, dy = (m.y - o.y) * 1.3, d2 = dx * dx + dy * dy + 1; if (d2 < 140 * 140) { const f = 900 / d2; fx += dx * f; fy += dy * f; } });
          m.x += Math.max(-12, Math.min(12, fx)) * k; m.y += Math.max(-12, Math.min(12, fy)) * k;
          m.x = Math.max(70, Math.min(W - 70, m.x)); m.y = Math.max(60, Math.min(H - 70, m.y)); });
      }
      const ed = []; mots.forEach(m => m.r.forEach(s => { if (m.s < s) ed.push([m, by[s]]); }));
      svg.innerHTML = ed.map(([a, b]) => { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - Math.abs(a.x - b.x) * .12; return `<path data-a="${a.s}" data-b="${b.s}" d="M${a.x.toFixed(1)},${a.y.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}"/>`; }).join('');
      mots.forEach((m, i) => {
        const n = el('button', 'en-nd', `<span class="en-ni">${img(m)}</span><span class="en-l">${esc(m.n)}</span>`);
        n.style.left = (m.x / W * 100) + '%'; n.style.top = (m.y / H * 100) + '%'; n.style.setProperty('--f', FAM.indexOf(m.f)); n.style.setProperty('--dl', (-(i * 0.73) % 9).toFixed(2) + 's');
        n.dataset.mot = m.s; m.nd = n;
        n.addEventListener('mouseenter', () => lit(m)); n.addEventListener('mouseleave', () => lit(null)); n.addEventListener('focus', () => lit(m));
        n.addEventListener('click', () => show(m));
        st.appendChild(n);
      });
      function lit(m) {
        st.classList.toggle('hv', !!m);
        mots.forEach(o => o.nd.classList.toggle('on', !!m && (o === m || m.r.includes(o.s))));
        svg.querySelectorAll('path').forEach(p => p.classList.toggle('on', !!m && (p.dataset.a === m.s || p.dataset.b === m.s)));
      }
      leg.querySelectorAll('button').forEach(b => { b.addEventListener('mouseenter', () => { st.classList.add('hv'); mots.forEach(o => o.nd.classList.toggle('on', FAM.indexOf(o.f) === +b.dataset.f)); }); b.addEventListener('mouseleave', () => lit(null)); });
      fiche(root); show = m => openF(m);
      const j = el('p', 'en-jr', `<span class="en-k">Le mot du jour</span> <a href="#mot-${jour.s}" data-mot="${jour.s}">${esc(jour.n)}</a> · <i>survolez un mot : ses renvois s’allument ; cliquez pour lire sa notice.</i>`); root.insertBefore(j, leg);
    }

    /* ---------- C : le dictionnaire à onglets ---------- */
    if (V === 'c') {
      const bk = el('div', 'en-bk', `<div class="en-pg en-gl"></div><div class="en-pg en-dr"></div><nav class="en-ix"></nav>`); root.appendChild(bk);
      const strip = el('div', 'en-st'); root.appendChild(strip);
      const gl = bk.querySelector('.en-gl'), dr = bk.querySelector('.en-dr'), ix = bk.querySelector('.en-ix');
      const lets = [...new Set(mots.map(m => plain(m.n)[0].toUpperCase()))];
      ix.innerHTML = lets.map(l => `<button data-l="${l}">${l}</button>`).join('');
      ix.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(mots.find(m => plain(m.n)[0].toUpperCase() === b.dataset.l), true); });
      strip.innerHTML = mots.map(m => `<button data-mot="${m.s}" title="${esc(m.n)}">${img(m)}</button>`).join('');
      strip.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(by[b.dataset.mot], true); });
      const nav = el('div', 'en-ar', '<button class="pv" aria-label="Mot précédent">‹</button><span></span><button class="nx" aria-label="Mot suivant">›</button>'); root.insertBefore(nav, strip);
      let cur = jour;
      nav.querySelector('.pv').addEventListener('click', () => show(mots[(cur.i + mots.length - 1) % mots.length], true, -1));
      nav.querySelector('.nx').addEventListener('click', () => show(mots[(cur.i + 1) % mots.length], true, 1));
      document.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.key === 'ArrowRight') nav.querySelector('.nx').click(); if (e.key === 'ArrowLeft') nav.querySelector('.pv').click(); });
      show = (m, nv, dir) => {
        dir = dir || (m.i >= cur.i ? 1 : -1); cur = m;
        const L = plain(m.n)[0].toUpperCase();
        ix.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === L));
        strip.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.mot === m.s));
        const sb = strip.querySelector('.on'); if (sb) strip.scrollTo({ left: sb.offsetLeft - strip.clientWidth / 2 + sb.offsetWidth / 2, behavior: nv ? 'smooth' : 'auto' });
        nav.querySelector('span').textContent = (m.i + 1) + ' / ' + mots.length;
        const t = m.t[0], lt = t[0];
        bk.classList.remove('tn', 'tp'); void bk.offsetWidth; bk.classList.add(dir > 0 ? 'tn' : 'tp');
        setTimeout(() => {
          gl.innerHTML = `<p class="en-rt">${esc(L)}</p><figure>${img(m, 'en-big')}</figure>${cred(m)}`;
          dr.innerHTML = `<p class="en-rt en-rr">${esc(m.f)}</p><h3>${esc(m.n)}</h3>${m.e ? `<p class="en-et">${esc(m.e)}</p>` : ''}<p class="en-tx en-p1"><span class="en-lt">${esc(lt)}</span>${esc(t.slice(1))}</p>${m.t.slice(1).map(p => `<p class="en-tx">${esc(p)}</p>`).join('')}${m.v ? `<p class="en-va">${liens(m.v)}</p>` : ''}${m === jour ? '<p class="en-k en-jx">Le mot du jour</p>' : ''}`;
        }, nv ? 260 : 0);
      };
      show(jour);
    }

    /* ---------- D : la page de mots ---------- */
    if (V === 'd') {
      const pg = el('div', 'en-wl'); root.appendChild(pg);
      const fl = el('div', 'en-fl', '<span class="en-fi"></span><span class="en-fd"></span>'); document.body.appendChild(fl);
      pg.innerHTML = mots.map((m, i) => `<a href="#mot-${m.s}" data-w="${m.s}" style="--f:${FAM.indexOf(m.f)}"${m === jour ? ' class="jr"' : ''}>${esc(m.n)}</a>${i < mots.length - 1 ? '<span class="en-sp">·</span>' : ''}`).join(' ');
      const fi = fl.querySelector('.en-fi'), fd = fl.querySelector('.en-fd');
      let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
      const loop = () => { x += (tx - x) * .16; y += (ty - y) * .16; fl.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; raf = Math.abs(tx - x) + Math.abs(ty - y) > .3 ? requestAnimationFrame(loop) : 0; };
      pg.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
      pg.querySelectorAll('a').forEach(a => {
        const m = by[a.dataset.w];
        a.addEventListener('mouseenter', e => { pg.classList.add('hv'); a.classList.add('on'); fi.innerHTML = img(m); fd.innerHTML = `<b>${esc(m.f)}</b>${esc(m.t[0].split(/(?<=[.;])\s/)[0])}`; fl.classList.add('vi'); if (!x) { x = tx = e.clientX; y = ty = e.clientY; } });
        a.addEventListener('mouseleave', () => { pg.classList.remove('hv'); a.classList.remove('on'); fl.classList.remove('vi'); });
        a.addEventListener('click', e => { e.preventDefault(); fl.classList.remove('vi'); show(m); });
      });
      const lg = el('p', 'en-jr', `<span class="en-k">Le mot du jour</span> <a href="#mot-${jour.s}" data-mot="${jour.s}">${esc(jour.n)}</a> · <i>survolez un mot pour voir son objet ; cliquez pour lire sa notice.</i>`); root.insertBefore(lg, pg);
      fiche(root); show = m => openF(m);
    }

    /* la fiche ouverte (b et d) : l'objet en grand, la notice en regard */
    function fiche(r) {
      const ov = el('div', 'en-ov', '<div class="en-ob"><button class="en-x" aria-label="Fermer">×</button><figure></figure><div class="en-ot"></div></div>'); document.body.appendChild(ov);
      const close = () => ov.classList.remove('op');
      ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('.en-x')) close(); const a = e.target.closest('a[data-mot]'); if (a) { e.preventDefault(); openF(by[a.dataset.mot]); } });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
      openF = m => {
        ov.querySelector('figure').innerHTML = img(m, 'en-big');
        ov.querySelector('.en-ot').innerHTML = `<p class="en-k">${esc(m.f)}${m === jour ? ' · le mot du jour' : ''}</p><h3>${esc(m.n)}</h3>${corps(m)}`;
        ov.classList.remove('op'); void ov.offsetWidth; ov.classList.add('op');
      };
      window.EN_OPEN = k => openF(by[k]);
    }
    window.EN_SHOW = k => show(by[k], true);
    document.documentElement.classList.add('en-ok');
  });
})();
