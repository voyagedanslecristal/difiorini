/* Le pied de page de la une, détaché du reste (demande de Laura-Rachel, 22 décembre 2026). Propositions, inactives sans ?pp= :
   ?pp=n la nuit : le soir tombe sur Paris, les vraies étoiles du ciel de Paris à cette heure (catalogue de l'atlas)
   ?pp=t la taille émeraude : le pied est une pierre posée sur la page, la lumière y est suivie rayon par rayon
   Aucune image : tout est calculé (WebGL), redessiné seulement quand on descend ou que la souris bouge. Styles : pied.css.
   Les liens reprennent ceux du pied d'origine (.pv-ft) : un clic ici déclenche le clic là-bas. */
(function () {
  var M = (location.search.match(/[?&]pp=([nt])/) || [])[1]; if (!M) return;
  var root = document.documentElement, host = document.getElementById('host'), P = null, sig = '', gl, cv, st, pr, U = {}, calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  root.classList.add('pp-on', 'pp-m' + M);
  function q(s, r) { return (r || document).querySelector(s); }
  function $(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var SAV = { fr: ['Encyclopédie', 'Lexique des pierres', 'Le ciel de Paris, en ce moment'], en: ['Encyclopaedia', 'Lexicon of stones', 'The sky over Paris, right now'], it: ['Enciclopedia', 'Lessico delle pietre', 'Il cielo di Parigi, in questo momento'], zh: ['百科', '宝石词典', '此刻的巴黎夜空'] };

  function construire() {
    var ft = q('.pv-ft', host), m = q('nav .tt-m') || q('.tt-m'), s = q('nav .tt-ms') || q('.tt-ms');
    if (!ft || !m || !s || !root.classList.contains('nv-une')) { if (P) P.hidden = true; return; }
    var l = (window.TAOA && window.TAOA.lang()) || 'fr', k = l + ft.textContent; if (P && k === sig) { P.hidden = false; return; }
    sig = k;
    var tous = $('a', ft), cols = $('.pv-cap', ft).map(function (c) { return $('a', c.nextElementSibling); }), sv = SAV[l] || SAV.en, base = (window.TAOA_BASE || '') + '/lexique/';
    /* « À propos » et « Contact » sont pris en charge par apropos.js */
    function un(a, i) { var n = a === cols[1][0] ? '#a-propos' : a === cols[1][2] ? '#contact' : ''; return '<a href="' + (n || esc(a.getAttribute('href') || '#')) + '"' + (n ? '' : ' data-i="' + tous.indexOf(a) + '"') + '>' + esc(a.textContent) + '</a>'; }
    var tag = (q('.pv-ft .pv-dim', host) || { textContent: '' }).textContent.replace(/[{}]/g, '').trim(), bl = $('.pv-bl span', host).map(function (x) { return x.textContent; }), cr = (q('.cr', host) || { textContent: '' }).textContent;
    var svg = function (e, c, a) { return '<svg class="' + c + '" viewBox="' + e.getAttribute('viewBox') + '" ' + a + '>' + e.innerHTML + '</svg>'; };
    if (!P) {
      P = document.createElement('footer'); P.className = 'pp pp-' + M; P.innerHTML = '<div class="pp-sc" aria-hidden="true"><canvas class="pp-gl"></canvas><canvas class="pp-st"></canvas></div><div class="pp-in"></div>';
      host.parentNode.insertBefore(P, host.nextSibling); cv = q('.pp-gl', P); st = q('.pp-st', P); moteur();
      P.addEventListener('click', function (e) {
        var a = e.target.closest('a[data-i]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
        var L = { English: 'en', 'Français': 'fr', Italiano: 'it', '中文': 'zh' }[a.textContent], lb = L && q('nav.tb .tb-l button[data-l="' + L + '"]');
        if (lb) { e.preventDefault(); lb.click(); return; }
        var v = $('.pv-ft a', host)[+a.dataset.i]; if (v) { e.preventDefault(); v.click(); }
      });
      P.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !calme) { var r = P.getBoundingClientRect(); vis = [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; plus(); } });
    }
    P.hidden = false; P.lang = l === 'zh' ? 'zh-Hans' : l;
    q('.pp-in', P).innerHTML = '<div class="pp-lo">' + svg(s, 'pp-ms', 'aria-hidden="true"') + svg(m, 'pp-w', 'role="img" aria-label="The Art of Adornment"') + '<p class="pp-tag">' + esc(tag) + '</p></div>' +
      '<div class="pp-li"><p class="pp-r">' + cols[0].slice(0, 5).map(un).join(' ') + '</p>' +
      '<p class="pp-s"><a href="' + base + '#encyclopedie">' + sv[0] + '</a> <a href="' + base + 'pierres/">' + sv[1] + '</a> ' + un(cols[1][1]) + ' ' + un(cols[0][5]) + ' ' + un(cols[1][0]) + ' ' + un(cols[1][2]) + '</p>' +
      '<p class="pp-s pp-la">' + cols[2].map(un).join(' ') + '</p></div>' +
      '<div class="pp-b"><span>' + esc(bl[0] || '') + '</span><p>' + esc(cr) + (M === 'n' ? ' <em>' + sv[2] + '.</em>' : '') + '</p><span>' + esc(bl[1] || '') + '</span></div>';
    plus();
  }

  /* ───────── la scène ───────── */
  var VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var TETE = '#version 300 es\nprecision highp float;out vec4 o;uniform vec2 R,M;uniform float p;\n' +
    'float h2(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}' +
    'float vn(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}' +
    'float fb(vec2 v){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(v);v=v*2.03+7.1;a*=.5;}return s;}' +
    'vec3 fin(vec3 c){return c+(h2(gl_FragCoord.xy)+h2(gl_FragCoord.yx+9.)-1.)/255.;}\n';
  var FS = {
    n: 'void main(){vec2 u=gl_FragCoord.xy/R;float x=u.x-.5-M.x*.012,h=u.y;' +
      'float b=fb(vec2(x*3.2,h*26.)+3.);float t=h*(1.+x*x*1.9)*(.62+.38*p)+(b-.5)*.035*smoothstep(.34,.02,h);t=max(t,0.);' +
      'vec3 c=vec3(.98,.84,.62);c=mix(c,vec3(.86,.55,.34),smoothstep(0.,.05,t));c=mix(c,vec3(.52,.28,.30),smoothstep(.035,.115,t));c=mix(c,vec3(.27,.18,.34),smoothstep(.09,.205,t));' +
      'c=mix(c,vec3(.085,.115,.29),smoothstep(.16,.36,t));c=mix(c,vec3(.025,.045,.15),smoothstep(.30,.66,t));c=mix(c,vec3(.010,.018,.068),smoothstep(.55,1.05,t));' +
      'float nu=smoothstep(.50,.74,fb(vec2(x*2.3+1.,h*30.)))*smoothstep(.02,.06,h)*smoothstep(.22,.09,h);c=mix(c,c*vec3(.42,.36,.50),nu*.55);' +
      'o=vec4(fin(c),1.);}',
    /* taille émeraude vue de face : plans, réfraction, réflexions internes */
    t: 'uniform int N;uniform vec4 PL[60];uniform vec2 A;' +
      'vec3 env(vec3 d){float up=d.z;vec2 m=M*.35;vec3 c=vec3(.05,.075,.09)+vec3(.20,.26,.28)*smoothstep(-.3,1.,up);' +
      'c+=vec3(1.,.97,.9)*2.6*smoothstep(.16,.0,abs(d.x+.42-m.x-(p-.5)*.5))*smoothstep(.2,.5,up);' +
      'c+=vec3(.85,.95,1.)*1.7*smoothstep(.10,.0,abs(d.y-.38+m.y))*smoothstep(.2,.5,up);' +
      'c+=vec3(1.,.86,.62)*1.5*smoothstep(.09,.0,abs(d.x-.66-m.x+(p-.5)*.4))*smoothstep(.1,.5,up);return c;}' +
      'vec4 rayon(vec2 fc){vec2 v=(fc/R*2.-1.)*A;vec3 ro=vec3(v,3.),rd=normalize(vec3(M.x*.05,-M.y*.05+(1.-p)*.09,-1.));' +
      'float t0=-1e9,t1=1e9;int hi=-1;for(int i=0;i<N;i++){float dn=dot(PL[i].xyz,rd),t=(PL[i].w-dot(PL[i].xyz,ro))/dn;if(dn<0.){if(t>t0){t0=t;hi=i;}}else t1=min(t1,t);}' +
      'if(t0>t1||hi<0)return vec4(0.);' +
      'vec3 P0=ro+rd*t0,n=PL[hi].xyz;float f0=.045+.955*pow(1.-max(0.,-dot(rd,n)),5.);vec3 col=env(reflect(rd,n))*f0;' +
      'vec3 d=refract(rd,n,1./1.58),x=P0,th=vec3(1.),AB=vec3(1.30,.30,.52);' +
      'for(int b=0;b<7;b++){float t=1e9;int j=-1;for(int i=0;i<N;i++){float dn=dot(PL[i].xyz,d);if(dn>1e-5){float s=(PL[i].w-dot(PL[i].xyz,x))/dn;if(s<t&&s>-1e-4){t=s;j=i;}}}if(j<0)break;t=max(t,0.);' +
      'x+=d*t;th*=exp(-AB*t*.55);vec3 m=PL[j].xyz;vec3 ou=refract(d,-m,1.58);if(dot(ou,ou)>0.){float F=.05+.95*pow(1.-max(0.,dot(ou,m)),5.);col+=th*(1.-F)*env(vec3(ou.xy,abs(ou.z)))*.9;th*=F;}if(max(th.x,max(th.y,th.z))<.02)break;d=reflect(d,m);x+=d*1e-4;}' +
      'col+=th*vec3(.05,.16,.14);col=1.-exp(-col*1.25);' +
      /* sous la table, la lumière est retenue pour que les mots se lisent */
      'if(n.z>.999){vec2 g=abs(P0.xy)/(A-.195);float et=step(A.x,1.),bord=smoothstep(.62,1.,max(g.x,g.y))*(1.-et);col=mix(vec3(.012,.082,.072)+col*vec3(.17,.20,.20)*(1.-.62*et),col*.62,bord*.75);}' +
      'return vec4(pow(col,vec3(.9)),1.);}' +
      'void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++){vec2 k=vec2(float(i%2)*.5-.25,float(i/2)*.5-.25);k=vec2(k.x*.9-k.y*.45,k.y*.9+k.x*.45);vec4 c=rayon(gl_FragCoord.xy+k);s+=vec4(c.rgb*c.a,c.a);}if(s.a<.1){o=vec4(0.);return;}o=vec4(fin(s.rgb/s.a),s.a/4.);}'
  };
  function moteur() {
    gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: false, antialias: false, preserveDrawingBuffer: true }); if (!gl) { P.classList.add('pp-sans'); return; }
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }
    pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, TETE + FS[M])); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    ['R', 'M', 'p', 'N', 'PL', 'A'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    if (M === 'n' && !window.CIEL) { var e = document.createElement('script'); e.src = 'globe-etoiles.js?v=1'; e.onload = function () { etK = ''; plus(); }; document.head.appendChild(e); }
  }
  /* taille émeraude : trois gradins à la couronne, trois à la culasse, pans coupés ; table large pour porter le texte */
  function plansEm(a) {
    var L = [], c = Math.min(.30, a * .3), s2 = Math.SQRT1_2;
    function gradin(z0, i0, z1, i1) { /* du retrait i0 à la hauteur z0 au retrait i1 à la hauteur z1 */
      var dz = Math.abs(z1 - z0), di = i1 - i0, l = Math.hypot(dz, di), nh = dz / l, nz = di / l * (z1 > z0 ? 1 : -1);
      [[1, 0, a - i0], [-1, 0, a - i0], [0, 1, 1 - i0], [0, -1, 1 - i0]].concat([[s2, s2], [-s2, s2], [s2, -s2], [-s2, -s2]].map(function (v) { return [v[0], v[1], (a + 1 - c) * s2 - i0]; })).forEach(function (v) { L.push([v[0] * nh, v[1] * nh, nz, v[2] * nh + z0 * nz]); });
    }
    gradin(.02, 0, .10, .050); gradin(.10, .050, .16, .115); gradin(.16, .115, .195, .195); L.push([0, 0, 1, .195]);
    gradin(-.02, 0, -.30, .20); gradin(-.30, .20, -.56, .44); gradin(-.56, .44, -.80, .71);
    return L;
  }
  /* le ciel de Paris, vers le sud, à l'instant (temps sidéral) ; projection stéréographique */
  var etK = '';
  function etoiles(W, H, p) {
    if (!window.CIEL) return; var d = Math.min(2, devicePixelRatio || 1), now = window.PP_DATE ? new Date(window.PP_DATE) : new Date(), k = P.lang + W + 'x' + H + Math.floor(now / 60000); st.style.opacity = Math.min(1, Math.max(0, (p - .25) / .6)); if (k === etK) return; etK = k;
    st.width = W * d; st.height = H * d; var x = st.getContext('2d'), J = now / 864e5 + 2440587.5, lst = ((280.46062 + 360.98564737 * (J - 2451545) + 2.35) % 360) * Math.PI / 180, S = window.CIEL.ST, r = Math.PI / 180, la = 48.86 * r, a0 = 34 * r, f = Math.max(W / 2.5, H * 1.02), cy = H * .94 - 2 * f * Math.tan(a0 / 2);
    var o = P.getBoundingClientRect(), TXT = $('.pp-lo svg,.pp-tag,.pp-in a,.pp-b>*', P).map(function (e) { var b = e.getBoundingClientRect(); return [b.left - o.left - 16, b.top - o.top - 10, b.right - o.left + 16, b.bottom - o.top + 10]; }); /* aucune étoile sous un mot */
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
    for (var i = 0; i < S.length; i += 3) {
      var ha = lst - S[i] * r, de = S[i + 1] * r, m = S[i + 2], sa = Math.sin(la) * Math.sin(de) + Math.cos(la) * Math.cos(de) * Math.cos(ha), al = Math.asin(sa); if (al < .03) continue;
      var az = Math.atan2(-Math.cos(de) * Math.sin(ha), Math.sin(de) * Math.cos(la) - Math.cos(de) * Math.cos(ha) * Math.sin(la)) - Math.PI, cc = Math.sin(a0) * sa + Math.cos(a0) * Math.cos(al) * Math.cos(az), kk = 2 * f / (1 + cc);
      if (cc < -.3) continue; var X = W / 2 + kk * Math.cos(al) * Math.sin(az), Y = cy - kk * (Math.cos(a0) * sa - Math.sin(a0) * Math.cos(al) * Math.cos(az)) + 0; if (X < 12 || X > W - 12 || Y < 8 || Y > H || TXT.some(function (b) { return X > b[0] && X < b[2] && Y > b[1] && Y < b[3]; })) continue;
      var R = Math.max(.62, 2.55 - .37 * m), fa = Math.min(1, Math.max(0, (H * .84 - Y) / (H * .26))), al2 = Math.min(1, 1.22 - .115 * m) * fa, t = (i * .618) % 1, co = t < .3 ? '255,226,190' : t < .6 ? '214,228,255' : '255,250,240';
      if (m < 2.6) { var g = x.createRadialGradient(X, Y, 0, X, Y, R * 7); g.addColorStop(0, 'rgba(' + co + ',' + (.34 * al2).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + co + ',0)'); x.fillStyle = g; x.beginPath(); x.arc(X, Y, R * 7, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(' + co + ',' + al2.toFixed(3) + ')'; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill();
    }
  }
  var vis = [0, 0], cur = [0, 0], vuP = -1, tk = 0;
  function placer() {
    tk = 0; if (!P || P.hidden) return; var r = P.getBoundingClientRect(), H = innerHeight; if (r.top > H + 80 || r.bottom < 0) return;
    var p = calme ? 1 : Math.max(0, Math.min(1, (H - r.top) / Math.min(r.height, H) * 1.04)); P.style.setProperty('--p', p.toFixed(4));
    cur[0] += (vis[0] - cur[0]) * .09; cur[1] += (vis[1] - cur[1]) * .09; var b = q('.pp-sc', P).getBoundingClientRect(), W = Math.round(b.width), h = Math.round(b.height), d = Math.min(M === 't' ? 1.25 : 1.5, devicePixelRatio || 1);
    if (gl) {
      var w1 = Math.round(W * d), h1 = Math.round(h * d); if (cv.width !== w1 || cv.height !== h1) { cv.width = w1; cv.height = h1; gl.viewport(0, 0, w1, h1); }
      gl.uniform2f(U.R, w1, h1); gl.uniform2f(U.M, cur[0], cur[1]); gl.uniform1f(U.p, p);
      if (M === 't') { var a = W / h, L = plansEm(a), z = new Float32Array(240); L.forEach(function (v, i) { z.set(v, i * 4); }); gl.uniform1i(U.N, L.length); gl.uniform4fv(U.PL, z); gl.uniform2f(U.A, a, 1); }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (M === 'n') etoiles(W, h, p);
    if (Math.abs(vis[0] - cur[0]) + Math.abs(vis[1] - cur[1]) > .004) plus();
  }
  function plus() { if (!tk) tk = requestAnimationFrame(placer); }
  addEventListener('scroll', plus, { passive: true }); addEventListener('resize', plus); addEventListener('load', plus);
  var to = 0; function veille() { if (!to) to = setTimeout(function () { to = 0; construire(); }, 120); }
  new MutationObserver(veille).observe(host, { childList: true, subtree: true });
  new MutationObserver(veille).observe(root, { attributes: true, attributeFilter: ['class', 'lang'] }); veille();
})();
