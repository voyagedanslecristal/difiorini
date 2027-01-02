/* LES TABLEAUX DE LA UNE EN RELIEF, 30 décembre 2026.
   (Laura-Rachel : « les différents éléments sont découpés et bougent les uns sur les autres, mais très subtilement, comme dans Voyage dans un tableau ».)
   Trois plans par tableau : la figure principale, qui ne bouge jamais (le nom de la rubrique et les filets restent calés sur elle), le fond qui glisse derrière, le premier plan qui glisse devant, à l'inverse.
   une-<clé>-plans.webp : le détourage (rouge : la figure ; vert : le premier plan) ; une-<clé>-fond.webp : la peinture refaite derrière les contours (en haut derrière tout, en bas derrière le premier plan).
   Pour ajouter un tableau : ces deux images (outils dans les fichiers du projet, une-relief/), puis sa ligne dans T. f et n : de combien bougent le fond et le premier plan en quelques points [x, y, part], en part de l'image ; 0 = immobile, là où les choses se touchent.
   Sans WebGL 2, ou si une image manque, le tableau reste tel quel. */
(function () {
  'use strict';
  var T = {
    'couronne': { f: [0.1, 0.1, 1, 0.5, 0.05, 1, 0.9, 0.1, 1, 0.9, 0.5, 0.9, 0.1, 0.5, 0.7, 0.7, 0.4, 0.9, 0.45, 0.9, 0, 0.25, 0.99, 0, 0.25, 1.2, 0, 0.02, 0.85, 0.3, 0.8, 0.95, -0.4, 0.62, 0.8, 0.2] },
    'couronne-tel': { f: [0.14, 0.23, 1, 0.69, 0.21, 1, 1.25, 0.23, 1, 1.25, 0.46, 0.9, 0.14, 0.46, 0.7, 0.97, 0.4, 0.9, 0.63, 0.68, 0, 0.35, 0.73, 0, 0.35, 0.85, 0, 0.03, 0.65, 0.3, 1.11, 0.71, -0.4, 0.86, 0.62, 0.2] },
    'instruments': { f: [0.5, 0.1, 1, 0.5, 0.9, 1] },
    'instruments-tel': { f: [0.3, 0.05, 1, 0.3, 0.47, 1] },
    'balance': { f: [0.05, 0.1, 1, 0.3, 0.05, 0.7, 0.7, 0.1, 0.8, 0.9, 0.15, 1, 0.49, 0.35, 0, 0.17, 0.45, 0, 0.33, 0.72, 0, 0.46, 0.58, 0, 0.42, 0.5, 0, 0.24, 0.58, 0, 0.42, 0.15, 0.2, 0.85, 0.5, 0.4, 0.08, 0.7, -0.3, 0.62, 0.75, -0.5, 0.85, 0.85, -0.8, 0.2, 0.95, -1, 0.5, 0.95, -1] },
    'balance-tel': { f: [-0.19, 0.23, 1, 0.23, 0.19, 0.7, 0.88, 0.23, 0.8, 1.22, 0.27, 1, 0.54, 0.41, 0, 0.01, 0.49, 0, 0.27, 0.69, 0, 0.49, 0.58, 0, 0.42, 0.53, 0, 0.13, 0.58, 0, 0.42, 0.27, 0.2, 1.13, 0.53, 0.4, -0.14, 0.67, -0.3, 0.75, 0.71, -0.5, 1.13, 0.78, -0.8, 0.06, 0.86, -1, 0.55, 0.86, -1] },
    'artisan': { f: [0.1, 0.1, 1, 0.05, 0.5, 0.9, 0.32, 0.12, 0, 0.36, 0.3, 0.1, 0.76, 0.38, 0, 0.8, 0.52, 0, 0.55, 0.1, 0.4, 0.6, 0.35, 0.3, 0.65, 0.15, 0.4, 0.95, 0.2, 1, 0.95, 0.8, 0.8, 0.2, 0.85, -0.5, 0.4, 0.62, 0, 0.44, 0.9, 0] },
    'artisan-tel': { f: [-0.31, 0.32, 1, -0.39, 0.59, 0.9, 0.05, 0.34, 0, 0.11, 0.46, 0.1, 0.76, 0.51, 0, 0.82, 0.6, 0, 0.42, 0.32, 0.4, 0.5, 0.49, 0.3, 0.58, 0.36, 0.4, 1.06, 0.39, 1, 1.06, 0.79, 0.8, -0.15, 0.82, -0.5, 0.18, 0.67, 0, 0.24, 0.85, 0] },
    'bagues': { f: [0.13, 0.35, 0, 0.9, 0.6, 0, 0.83, 0.48, 0, 0.43, 0.6, 0, 0.35, 0.8, 0, 0.5, 0.1, 1, 0.1, 0.1, 0.7, 0.9, 0.1, 0.7, 0.55, 0.35, 0.6, 0.1, 0.9, -0.4, 0.7, 0.95, -0.6, 0.5, 0.78, 0, 0.23, 0.78, 0, 0.62, 0.78, 0] },
    'bagues-tel': { f: [-0.05, 0.53, 0, 1.18, 0.71, 0, 1.07, 0.62, 0, 0.43, 0.71, 0, 0.3, 0.85, 0, 0.54, 0.35, 1, -0.1, 0.35, 0.7, 1.18, 0.35, 0.7, 0.62, 0.53, 0.6, -0.1, 0.92, -0.4, 0.86, 0.96, -0.6, 0.54, 0.83, 0, 0.11, 0.83, 0, 0.73, 0.83, 0] }
  };
  /* le cadrage des images d'ordinateur par rapport à leur détourage : échelle, décalage x et y, hauteur, en part de la largeur ; vide : le même */
  var C = {};
  var AMP = +(/[?&]rel=([\d.]+)/.exec(location.search) || [0, 1])[1], V = '?v=2', dernier = null, cadre = 0, lent = 0, avant = 0, fin = 1, vx = 0, vy = 0, sx = 0, sy = 0, grand = matchMedia('(min-width:1100px),(min-width:1020px) and (orientation:landscape)');
  var VS = '#version 300 es\nin vec2 a;out vec2 p;void main(){p=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',
    /* toutes les lectures donnent leur niveau de détail (l) : sans cela, la puce de l'iPhone le devine mal dans les branches et sème des pointillés autour des figures (30 décembre 2026) */
    FS = '#version 300 es\nprecision highp float;in vec2 p;out vec4 o;uniform sampler2D I,M,B,G;uniform vec4 r,c;uniform vec2 d,l;uniform float h,k;' +
      /* q : le point, x et y en part de la largeur de l'image affichée ; m() passe au cadrage du détourage */
      'vec2 m(vec2 q){return (q-c.yz)/c.x/vec2(1.,c.w);}vec3 im(vec2 q){return textureLod(I,q/vec2(1.,h),l.x).rgb;}vec3 fo(vec2 u,float e){u=clamp(u,.002,.998);return textureLod(B,vec2(u.x,(u.y+e)*k),0.).rgb;}' +
      'void main(){vec2 q=r.xy+p*r.zw,u=m(q),g=textureLod(G,u,0.).rg,a=q-d*g.x,b=q+d*g.y,ua=m(a),ub=m(b);' +
      'vec2 t=textureLod(M,ua,3.).rg,v=textureLod(M,u,3.).rg;float f=smoothstep(.015,.16,max(t.x,t.y)),e=smoothstep(.015,.16,v.y);' +
      'vec3 z=f>0.?mix(im(a),fo(ua,0.),f):im(a);float s=textureLod(M,u,l.y).r;if(s>0.)z=mix(z,e>0.?mix(im(q),fo(u,1.),e):im(q),s);' +
      'float n=textureLod(M,ub,l.y).g;if(n>0.)z=mix(z,im(b),n);o=vec4(z,1.);}';
  function cle(s) { return (s.split('/').pop() || '').split('.')[0]; }
  function nom(s) { return cle(s).replace(/^une-|-m$/g, ''); }
  function charge(s) { return new Promise(function (ok, non) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = non; i.src = s; }); }
  /* Un seul moteur WebGL, jamais posé dans la page : Safari montre noire une toile WebGL qu'on déplace d'un tableau à l'autre (30 décembre 2026, « sur mobile je vois rien »).
     Chaque tableau reçoit une toile ordinaire, transparente tant que rien n'y est peint, où l'image calculée est recopiée ; si elle est noire, on l'efface et la peinture dessous reste visible. */
  var E = null, tm = document.createElement('canvas'), tx = null; tm.width = tm.height = 48;
  function moteur() {
    var cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true }), e = { cv: cv, gl: gl, u: {} }; if (!gl) throw 0;
    var P = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(P, s); });
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw gl.getProgramInfoLog(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    ['I', 'M', 'B', 'G', 'r', 'c', 'd', 'l', 'h', 'k'].forEach(function (n) { e.u[n] = gl.getUniformLocation(P, n); }); [0, 1, 2, 3].forEach(function (i) { gl.uniform1i(e.u['IMBG'[i]], i); });
    cv.addEventListener('webglcontextlost', function () { eteins(); });
    return e;
  }
  /* plus de relief : les tableaux redeviennent des images */
  function eteins() { mort = true; S.forEach(function (t) { t.pret = false; t.cv.remove(); }); S = []; }
  function Toile() {
    if (!E) E = moteur(); var cv = document.createElement('canvas'), gl = E.gl, t = this;
    cv.className = 'hr-pl'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;z-index:1;left:0;top:0;width:100%;height:100%;pointer-events:none;visibility:hidden;max-width:none';
    t.x = [0, 1, 2, 3].map(function (i) { var x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (w) { gl.texParameteri(gl.TEXTURE_2D, w, i ? gl.CLAMP_TO_EDGE : gl.MIRRORED_REPEAT); }); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, i < 2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); return x; });
    t.cv = cv; t.c2 = cv.getContext('2d'); t.cle = ''; t.hote = null; t.im = null; t.a = 0; t.pret = false; t.n = 0;
  }
  Toile.prototype.lie = function () { var gl = E.gl; this.x.forEach(function (x, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); }); };
  Toile.prototype.libre = function () { return !this.hote || !this.hote.isConnected; };
  Toile.prototype.prepare = function (s) {
    var t = this, k = cle(s), n = nom(s), L = T[n]; if (t.cle === k) return t.job; if (!L) return Promise.reject();
    t.cle = k; t.pret = false; t.hote = t.im = null; t.cv.remove(); t.cv.style.visibility = 'hidden';
    return t.job = Promise.all([charge(s), charge('une-' + n + '-plans.webp' + V), charge('une-' + n + '-fond.webp' + V)]).then(function (l) {
      if (t.cle !== k || mort) throw 0; var gl = E.gl; t.lie();
      l.forEach(function (i, j) { gl.activeTexture(gl.TEXTURE0 + j); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); if (j < 2) gl.generateMipmap(gl.TEXTURE_2D); });
      gl.activeTexture(gl.TEXTURE3); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, 40, 40, 0, gl.RG, gl.FLOAT, champ(L));
      var h = l[0].naturalHeight / l[0].naturalWidth, c = /-m$/.test(k) || !C[n] ? [1, 0, 0, h] : C[n]; t.nat = l[0].naturalWidth; t.h = h;
      t.c = c; t.k = L.n ? .5 : 1; t.n = 0; t.pret = !gl.getError();
      if (!t.pret) throw 0;
    }).catch(function (e) { if (t.cle === k) t.cle = ''; throw e; });
  };
  /* les quelques points de T deviennent une nappe continue */
  function champ(L) {
    var N = 40, o = new Float32Array(N * N * 2);
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) [L.f, L.n || [0, 0, 0]].forEach(function (q, e) { var s = 0, w = 0; for (var k = 0; k < q.length; k += 3) { var x = (i + .5) / N - q[k], y = (j + .5) / N - q[k + 1], v = 1 / Math.pow(x * x + y * y + .002, 1.6); s += v * q[k + 2]; w += v; } o[(j * N + i) * 2 + e] = s / w; });
    return o;
  }
  Toile.prototype.pose = function (d, im, a) { this.hote = d; this.im = im; this.a = a; this.age = 0; this.n = 0; d.insertBefore(this.cv, d.firstChild); tourne(); };
  Toile.prototype.dessine = function (x, y, dt) {
    var t = this, gl = E.gl, u = E.u, d = t.hote, W = d.clientWidth, H = d.clientHeight, s = t.im.style, l = parseFloat(s.left), o = parseFloat(s.top), w = parseFloat(s.width); if (!W || !w) return;
    var z = Math.min((devicePixelRatio || 1) * d.getBoundingClientRect().width / W, t.nat / w, 2.5) * fin, cw = Math.round(W * z), ch = Math.round(H * z); if (E.cv.width !== cw || E.cv.height !== ch) { E.cv.width = cw; E.cv.height = ch; } if (t.cv.width !== cw || t.cv.height !== ch) { t.cv.width = cw; t.cv.height = ch; }
    t.a = Math.min(1, t.a + dt / 1.6); t.age += dt;
    /* le regard traverse le tableau pendant qu'il est là : d'un bord à l'autre en cinq secondes et demie, puis il revient */
    x = Math.max(-1.25, Math.min(1.25, x - Math.cos(Math.PI * t.age / 5.5))); var e = t.a * t.a * (3 - 2 * t.a), A = Math.min((grand.matches ? 17 * W / 1440 : 13) / w, .026) * AMP * e, c = t.c;
    t.lie(); gl.viewport(0, 0, cw, ch); gl.uniform4f(u.c, c[0], c[1], c[2], c[3]); gl.uniform1f(u.h, t.h); gl.uniform1f(u.k, t.k); gl.uniform4f(u.r, -l / w, -o / w, W / w, H / w); gl.uniform2f(u.d, x * A, y * A); gl.uniform2f(u.l, Math.max(0, Math.log2(t.nat / (w * z)) - .5), Math.max(0, Math.log2(1700 / (w * z * c[0])) - .5)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    /* l'image calculée est-elle bien là ? contrôlée avant d'être montrée, puis de temps en temps */
    if (t.n < 6 || t.n % 20 === 0) if (!juste(t, l, o, w, W, H)) { t.cv.style.visibility = 'hidden'; t.faux = (t.faux || 0) + 1; t.n = 0; if (t.faux > 12) eteins(); return; } else t.faux = 0; t.n++;
    t.c2.drawImage(E.cv, 0, 0); s = t.cv.style; if (s.visibility) s.visibility = '';
  };
  /* l'image calculée, réduite à 6 × 6 points, doit ressembler à la peinture qu'elle remplace : ni noire, ni aux couleurs du détourage */
  function petit(src, a) { tx = tx || tm.getContext('2d', { willReadFrequently: true }); tx.clearRect(0, 0, 48, 48); tx.drawImage.apply(tx, [src].concat(a || [], [0, 0, 48, 48])); var q = tx.getImageData(0, 0, 48, 48).data, o = new Float32Array(108), i; for (i = 0; i < 9216; i++) if (i % 4 < 3) o[(((i >> 2) / 384 | 0) * 6 + (((i >> 2) % 48) >> 3)) * 3 + i % 4] += q[i] / 64; return o; }
  function juste(t, l, o, w, W, H) {
    var g = t.nat / w, k = [l, o, w, W, H].join(), q, s = 0, i; if (t.vk !== k) { t.vk = k; t.vrai = petit(t.im, [-l * g, -o * g, W * g, H * g]); }
    q = petit(E.cv); for (i = 0; i < 108; i++) s += Math.abs(q[i] - t.vrai[i]); return s / 108 < 20;
  }
  var S = [], mort = false;
  function toile(k) {   /* la toile qui porte déjà ce tableau, sinon une toile libre */
    var i, t; if (mort) return null; for (i = 0; i < S.length; i++) if (S[i].cle === k && S[i].libre()) return S[i]; for (i = 0; i < S.length; i++) if (S[i].libre()) return S[i];
    if (S.length < 2 && !mort) try { t = new Toile(); S.push(t); return t; } catch (e) { mort = true; } return null;
  }
  function porte(d) { return S.some(function (t) { return t.hote === d; }); }
  /* un tableau entre en scène : en relief tout de suite s'il était prêt, sinon le relief vient doucement */
  function arrive(e) {
    var d = e.detail.hote, im = e.detail.image, k = cle(im.src); if (!d || porte(d)) return; var t = toile(k); if (!t) return;
    if (t.cle === k && t.pret) { t.pose(d, im, 1); return; }
    if (e.type !== 'une-posee') return; t.prepare(im.src).then(function () { if (d.isConnected && !porte(d) && t.libre()) t.pose(d, im, 0); }).catch(function () {});
  }
  function bientot(e) { dernier = e.detail.src; setTimeout(function () { var t = dernier === e.detail.src && scrollY < innerHeight && toile(cle(dernier)); if (t) t.prepare(dernier).catch(function () {}); }, grand.matches ? 2600 : 1100); }
  function tourne() { if (!cadre) { avant = 0; cadre = requestAnimationFrame(pas); } }
  function pas(m) {
    cadre = 0; var v = S.filter(function (t) { return t.pret && t.hote && t.hote.isConnected; }); if (!v.length || document.hidden || scrollY > innerHeight * 1.1) return;
    var dt = avant ? Math.min(.1, (m - avant) / 1000) : 0; if (avant) { lent = lent * .95 + (m - avant) * .05; if (lent > 30 && fin === 1) { fin = .7; lent = 0; } } avant = m;
    /* une respiration lente, comme un regard qui se déplace ; sur ordinateur, la souris s'y ajoute */
    sx += (vx - sx) * Math.min(1, dt * 2); sy += (vy - sy) * Math.min(1, dt * 2); var x = sx, y = Math.sin(m / 1000 * .53 + 1) * .35 + sy;
    v.forEach(function (t) { t.dessine(x, y, dt); }); cadre = requestAnimationFrame(pas);
  }
  addEventListener('une-arrive', arrive); addEventListener('une-posee', arrive); addEventListener('une-bientot', bientot);
  addEventListener('scroll', function () { if (S.length && scrollY <= innerHeight) tourne(); }, { passive: true }); document.addEventListener('visibilitychange', function () { if (!document.hidden) tourne(); });
  addEventListener('mousemove', function (e) { if (grand.matches) { vx = (e.clientX / innerWidth - .5) * 1.2; vy = (e.clientY / innerHeight - .5) * .5; } }, { passive: true });
})();
