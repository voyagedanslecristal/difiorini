/* Les grandes parties de la une (Héritage, Gemmes, Marchés, Maisons, Homo adornatus) : propositions pour les distinguer.
   ?pt=1 les salles (chaque partie a la couleur de mur de sa pierre, la page change de salle en défilant)
   ?pt=2 la lumière de la pierre (la lumière passe à travers la pierre de la partie et danse sur le Lin)
   ?pt=3 le projecteur (entre deux parties la salle s'éteint, un faisceau trouve le titre, puis la lumière revient)
   ?pt=4 l'écrin (un velours de la couleur de la pierre s'ouvre sur le grand titre)
   Styles : parties.css. Rien ne change sans ?pt=. */
(function () {
  var PA = (location.search.match(/[?&]pt=([1-4])/) || [])[1] || ''; if (!PA) return;
  var H = document.documentElement; H.classList.add('gp', 'gp' + PA);
  var LIN = [239, 229, 211], INK = [38, 34, 30];
  /* pierre de chaque partie : [mur (salles), lumière (pierre), velours (écrin)] */
  var P = {
    heritage: { mur: [58, 38, 24], lu: [214, 128, 20], ve: [92, 52, 22] },
    diamonds: { mur: [14, 52, 40], lu: [6, 128, 74], ve: [10, 70, 48] },
    markets: { mur: [70, 16, 24], lu: [150, 8, 30], ve: [98, 10, 26] },
    maisons: { mur: [18, 34, 74], lu: [24, 70, 200], ve: [20, 38, 100] },
    clients: { mur: [46, 28, 58], lu: [150, 80, 200], ve: [66, 34, 92] }
  };
  function $(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function mix(a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); }
  function rgb(c, a) { return a == null ? 'rgb(' + c.join(',') + ')' : 'rgba(' + c.join(',') + ',' + a + ')'; }
  function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

  /* les parties : du grand titre d'une rubrique jusqu'au titre suivant ; la dernière s'arrête avant la Vitrine */
  var parts = [];
  function mesure() {
    var rks = $('.pv-ct > .pv-rs'), ct = document.querySelector('.pv-ct'); if (!rks.length) return; var y = scrollY;
    var fin = null; if (ct) { var k = Array.prototype.slice.call(ct.children), last = rks[rks.length - 1], i = k.indexOf(last) + 1; for (; i < k.length; i++) if (k[i].querySelector('.vit') || k[i].classList.contains('pv-ft')) { fin = k[i]; break; } }
    parts = rks.map(function (r, i) { var rk = r.querySelector('.n-rk'), b = r.getBoundingClientRect(), nx = rks[i + 1] || fin;
      return { k: rk && rk.dataset.r, el: r, rk: rk, y0: b.top + y, y1: nx ? nx.getBoundingClientRect().top + y : b.bottom + y }; });
  }

  /* une couche fixe derrière la page */
  var fond = document.createElement('div'); fond.className = 'gp-fond'; fond.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(fond, document.body.firstChild);

  /* poids de chaque partie au centre de l'écran (fondu sur ~0,45 écran autour des seuils) */
  function poids() {
    var c = scrollY + innerHeight * 0.5, f = innerHeight * 0.45, w = [];
    parts.forEach(function (p) { var a = ease((c - p.y0 + f * 0.5) / f), b = 1 - ease((c - p.y1 + f * 0.5) / f); w.push(Math.max(0, Math.min(a, b))); });
    return w;
  }

  /* ?pt=1 les salles */
  function salles() {
    var w = poids(), bg = LIN, s = 0; parts.forEach(function (p, i) { if (w[i] > 0 && P[p.k]) { bg = mix(bg, P[p.k].mur, w[i]); s = Math.max(s, w[i]); } });
    fond.style.background = rgb(bg); H.style.setProperty('--gp-fg', rgb(mix(INK, [236, 226, 206], ease((s - 0.25) / 0.5))));
    H.style.setProperty('--gp-s', s.toFixed(3)); H.classList.toggle('gp-nuit', s > 0.5);
  }

  /* ?pt=2 la lumière de la pierre : caustiques (WebGL), teintes de la pierre, un peu de feu (dispersion) */
  var gl, prog, cv, t0 = performance.now(), uT, uC, uR, vis = 0, tint = [1, 1, 1];
  function lumiere() {
    cv = document.createElement('canvas'); cv.className = 'gp-cv'; fond.appendChild(cv);
    gl = cv.getContext('webgl', { premultipliedAlpha: false, alpha: true }); if (!gl) return;
    var vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var fs = 'precision mediump float;uniform float t;uniform vec3 col;uniform vec2 res;' +
      'float ca(vec2 uv,float tm){vec2 p=mod(uv*6.2831853,6.2831853)-250.;vec2 i=p;float c=1.,inten=.005;' +
      'for(int n=0;n<5;n++){float k=tm*(1.-(3.5/float(n+1)));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/inten),p.y/(cos(i.y+k)/inten)));}' +
      'c/=5.;c=1.17-pow(c,1.4);return pow(abs(c),9.);}' +
      'void main(){vec2 q=gl_FragCoord.xy/res;vec2 uv=vec2(q.x*res.x/res.y,q.y)*1.05;float tm=t*.32+23.;' +
      'float r=ca(uv+vec2(.004,0.),tm),g=ca(uv,tm),b=ca(uv-vec2(.004,0.),tm);float v=(r+g+b)/3.;' +
      'vec2 d=(q-vec2(.5,.48))*vec2(1.,1.25);float m=smoothstep(.78,.12,length(d));' +
      'vec3 fire=vec3(r,g,b)-v;vec3 c=col+fire*.8;float a=clamp(smoothstep(.2,.7,v)+length(fire)*1.1,0.,1.)*m;' +
      'gl_FragColor=vec4(clamp(c/max(a,.001),0.,1.),a);}';
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog); gl.useProgram(prog);
    var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var lp = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    uT = gl.getUniformLocation(prog, 't'); uC = gl.getUniformLocation(prog, 'col'); uR = gl.getUniformLocation(prog, 'res');
    function taille() { var k = 1; cv.width = Math.round(innerWidth * k); cv.height = Math.round(innerHeight * k); gl.viewport(0, 0, cv.width, cv.height); }
    taille(); addEventListener('resize', taille);
    function pas() {
      var w = parts.map(function (p) { if (!p.rk) return 0; var b = p.rk.getBoundingClientRect(), m = (b.top + b.height / 2) / innerHeight - 0.5; return ease(1 - Math.abs(m) / 0.75); }), s = 0, c = [0, 0, 0], n = 0; parts.forEach(function (p, i) { if (w[i] > 0 && P[p.k]) { s = Math.max(s, w[i]); var l = P[p.k].lu; c = [c[0] + l[0] * w[i], c[1] + l[1] * w[i], c[2] + l[2] * w[i]]; n += w[i]; } });
      if (n) tint = c.map(function (x) { return x / n / 255; });
      cv.style.opacity = (s * 0.6).toFixed(3);
      if (s > 0.01) { var tt = (window.GP_T != null ? window.GP_T : (performance.now() - t0) / 1000); gl.uniform1f(uT, tt); gl.uniform3f(uC, tint[0], tint[1], tint[2]); gl.uniform2f(uR, cv.width, cv.height); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      if (!window.GP_STOP) requestAnimationFrame(pas);
    }
    window.GP_PAS = pas; requestAnimationFrame(pas);
  }

  /* ?pt=3 le projecteur : un voile fixe au-dessus de la page, ouvert sur le titre qui arrive */
  var voile;
  function projecteur() {
    var vh = innerHeight, best = 0, X = 50, Y = 50, R = 30;
    parts.forEach(function (p) { var mj = p.rk && p.rk.querySelector('.mj'); if (!mj) return; var b = mj.getBoundingClientRect(), cy = b.top + b.height / 2;
      /* la nuit tombe quand le titre entre par le bas, la plus profonde quand il est aux deux tiers, la lumière revient quand il monte au tiers */
      var u = (cy - vh * 0.30) / (vh * 0.75), d = u < 0 ? 0 : u > 1 ? 0 : Math.sin(Math.PI * Math.pow(u, 0.8)); if (d > best) { best = d; X = (b.left + b.width / 2) / innerWidth * 100; Y = cy / vh * 100; R = Math.max(18, 62 - 44 * d); } });
    voile.style.setProperty('--x', X.toFixed(1) + '%'); voile.style.setProperty('--y', Y.toFixed(1) + '%'); voile.style.setProperty('--r', R.toFixed(1) + 'vw');
    voile.style.opacity = (best * 0.94).toFixed(3); H.style.setProperty('--gp-s', best.toFixed(3));
  }

  /* ?pt=4 l'écrin : deux battants de velours sur le grand titre, qui s'écartent en défilant */
  function ecrins() {
    parts.forEach(function (p) { var rk = p.rk; if (!rk || rk.querySelector('.gp-ec') || !P[p.k]) return; var hd = rk.querySelector('.n-hd'); if (!hd) return;
      var v = P[p.k].ve, e = document.createElement('div'); e.className = 'gp-ec'; e.setAttribute('aria-hidden', 'true');
      e.style.setProperty('--ve', rgb(v)); e.style.setProperty('--ve2', rgb(mix(v, [0, 0, 0], 0.55))); e.style.setProperty('--ve3', rgb(mix(v, [255, 230, 190], 0.22)));
      e.innerHTML = '<i class="h"></i><i class="b"></i>'; rk.appendChild(e); });
    var vh = innerHeight; parts.forEach(function (p) { var e = p.rk && p.rk.querySelector('.gp-ec'), mj = p.rk && p.rk.querySelector('.mj'); if (!e || !mj) return;
      var rb = p.rk.getBoundingClientRect(), b = mj.getBoundingClientRect(); e.style.top = (b.top - rb.top - b.height * 0.08) + 'px'; e.style.height = (b.height * 1.16) + 'px';
      var o = ease((vh * 0.92 - (b.top + b.height / 2)) / (vh * 0.42)); e.style.setProperty('--o', o.toFixed(3)); });
  }

  var tk = 0;
  function tout() { tk = 0; mesure(); if (PA === '1') salles(); else if (PA === '3') projecteur(); else if (PA === '4') ecrins(); }
  function demande() { if (!tk) tk = requestAnimationFrame(tout); }
  if (PA === '2') lumiere();
  if (PA === '3') { voile = document.createElement('div'); voile.className = 'gp-voile'; voile.setAttribute('aria-hidden', 'true'); document.body.appendChild(voile); }
  addEventListener('scroll', demande, { passive: true }); addEventListener('resize', demande);
  new MutationObserver(demande).observe(document.body, { childList: true, subtree: true });
  setInterval(demande, 1500); window.GP_TOUT = tout; demande();
})();
