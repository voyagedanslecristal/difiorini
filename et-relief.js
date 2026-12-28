/* Expertise : la photo du fond en relief.
   et-prof.png = profondeur (blanc : près), et-fond.jpg = ce qu'on voit derrière les colonnes quand elles se décalent.
   Sans WebGL, la photo plate posée dessous reste en place. */
(function () {
  const VS = 'attribute vec2 a;varying vec2 p;void main(){p=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;varying vec2 p;uniform sampler2D ph,pr,fo;uniform vec4 cad;uniform vec3 dep;uniform vec4 lum;uniform float amb;
  const vec2 V=vec2(.56,.1);
  float P(vec2 u){return texture2D(pr,u).r;}
  float R(vec2 q){vec2 e=vec2(1.5/1200.,1.5/800.);return max(abs(P(q+vec2(e.x,0.))-P(q-vec2(e.x,0.))),abs(P(q+vec2(0.,e.y))-P(q-vec2(0.,e.y))));}
  vec2 S(vec2 u,float z){return V+(u-V)*(1.-dep.z*z)+dep.xy*z;}
  void main(){
    vec2 u=(p-cad.xy)/cad.zw,q=u;float z=1.,d=0.,pas=1./30.;bool ok=false;
    for(int i=0;i<30;i++){q=S(u,z);d=P(q);
      if(d>=z){if(d-z>pas+.055||R(q)>.07){}else{ok=true;break;}}
      z-=pas;}
    vec3 c;
    if(ok){float h=z,b=z+pas;for(int i=0;i<5;i++){float m=(h+b)*.5;if(P(S(u,m))>=m)h=m;else b=m;}z=h;q=S(u,h);c=texture2D(ph,q).rgb;}
    
    if(!ok){float w=texture2D(pr,S(u,.15)).g;w=texture2D(pr,S(u,w)).g;z=w;q=S(u,w);c=texture2D(fo,q).rgb;}
    vec2 e=vec2(1./600.,1./400.);vec2 n=vec2(P(q+vec2(e.x,0.))-P(q-vec2(e.x,0.)),P(q+vec2(0.,e.y))-P(q-vec2(0.,e.y)));
    vec2 l=(q-lum.xy)*vec2(1.5,1.);float r=length(l),dz=(z-lum.z)*.55;
    float b=exp(-(r*r+dz*dz)/(.085));
    float o=clamp(dot(n,normalize(l+1e-4))*7.,-.35,.45);
    float g=amb+(lum.w-amb)*b*(1.+o*smoothstep(.03,.2,r));
    vec2 w=p-.5;g*=1.-dot(w,w)*.28;
    gl_FragColor=vec4(mix(vec3(.027,.043,.094),c,clamp(g,0.,1.)),1.);
  }`;
  const LUM = [[.15, .56, .3, .86], [.42, .36, .45, .8], [.7, .48, .3, .84], [.87, .2, .04, .95]];
  const DEP = [[-.044, -.002, .06], [-.015, -.006, .09], [.018, -.01, .12], [.044, -.016, .15]];
  window.EtRelief = function (boite, src, pret) {
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
    const calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const charge = s => new Promise((o, n) => { const i = new Image(); i.onload = () => o(i); i.onerror = n; i.src = s; });
    let U = null, a = null, b = null, t0 = 0, dur = 0, raf = 0, actif = false, S = [0, 0], M = [0, 0], dernier = 0, perdu = false;
    const prog = () => {
      const sh = (t, x) => { const s = gl.createShader(t); gl.shaderSource(s, x); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }, g = gl.createProgram();
      gl.attachShader(g, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(g, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(g); gl.useProgram(g);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(g, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
      return n => gl.getUniformLocation(g, n);
    };
    const tex = (i, n) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(v => gl.texParameteri(gl.TEXTURE_2D, v[0], v[1])); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); };
    const taille = () => { const W = window.innerWidth, H = window.innerHeight, e = window.__etEch || Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1.7e6 / (W * H))); cv.width = Math.round(W * e); cv.height = Math.round(H * e); gl.viewport(0, 0, cv.width, cv.height); };
    const mel = (x, y, e) => x.map((v, i) => v + (y[i] - v) * e);
    const etat = now => { if (!a) return b; const v = Math.min(1, (now - t0) / dur), e = v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2, r = mel(a, b, e); r[6] += .075 * Math.sin(Math.PI * e); if (v >= 1) a = null; return r; };
    const dessin = now => {
      raf = 0; if (!U || !b || perdu) return; const dt = Math.min(60, now - dernier || 16); dernier = now; const f = 1 - Math.exp(-dt / 260); S[0] += (M[0] - S[0]) * f; S[1] += (M[1] - S[1]) * f;
      const r = etat(now), W = window.innerWidth, H = window.innerHeight;
      gl.uniform4f(U('cad'), r[0] / W, r[1] / H, r[2] / W, r[3] / H); gl.uniform3f(U('dep'), r[4] + S[0] * .013, r[5] + S[1] * .009, r[6]); gl.uniform4f(U('lum'), r[7], r[8], r[9], r[10]); gl.uniform1f(U('amb'), .15); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (a || Math.abs(M[0] - S[0]) + Math.abs(M[1] - S[1]) > .003) suite();
    };
    const suite = () => { if (!raf && actif) raf = requestAnimationFrame(() => dessin(performance.now())); };
    let I = null; const monte = () => { U = prog(); tex(I[0], 0); tex(I[1], 1); tex(I[2], 2); ['ph', 'pr', 'fo'].forEach((n, i) => gl.uniform1i(U(n), i)); taille(); };
    Promise.all(src.map(charge)).then(i => { I = i; monte(); boite.appendChild(cv); boite.classList.add('relief'); suite(); pret && pret(); }).catch(() => { });
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); perdu = true; boite.classList.remove('relief'); }); cv.addEventListener('webglcontextrestored', () => { perdu = false; try { monte(); boite.classList.add('relief'); suite(); } catch (e) { } });
    window.addEventListener('resize', () => { if (U) { taille(); suite(); } });
    return {
      /* cadre plat (x, y, l, h en pixels) et étape */
      vue(x, y, w, h, k, saut) { const n = [x, y, w, h, ...DEP[k], ...LUM[k]]; if (b && !saut && !calme && actif) { a = etat(performance.now()).slice(); if (a) { t0 = performance.now(); dur = 2700; } } else a = null; b = n; suite(); },
      /* à l'arrivée, on avance d'un pas dans la salle */
      entre(v) { if (v && !actif && b && !calme) { a = b.slice(); a[6] -= .15; a[4] -= .02; a[10] = .3; t0 = performance.now(); dur = 3400; } actif = v; if (v) suite(); },
      souris(x, y) { M = [x, y]; suite(); }
    };
  };
})();
