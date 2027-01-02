/* The Art of Adornment · « Voyage dans un tableau » : LE VERRE DU BOUTON « Entrer dans le tableau ».
   1er janvier 2027, 11 h 33, Laura-Rachel : « rends encore plus beau effet vitré comme pour frise et globe ». Le même verre que les boutons du Fil des âges (frise/verre.js, ZVERRE.capsule) :
   le tableau est recopié là où se tient le bouton, à peine adouci et courbé dans un biseau étroit, comme derrière une plaque de verre aux angles droits. Le tableau respire et suit la souris : le verre vit avec lui.
   TB_VERRE(bouton, toile du tableau) rend { tire, meurt } ; tableau.js appelle tire() juste après avoir peint. Sans WebGL, le verre de encart-verre.css reste. */
(function () {
  'use strict';
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}', BORD = 20,
    FS = 'precision highp float;uniform sampler2D S;uniform vec2 R;uniform vec4 C;uniform float D,H;' +
      /* un rectangle aux bouts ronds : la distance à son bord (négative dedans) et la direction du bord le plus proche */
      'vec3 cad(vec2 p,vec2 h,float r){vec2 q=abs(p)-h+r,s=vec2(p.x<0.?-1.:1.,p.y<0.?-1.:1.),m=max(q,0.);float l=length(m);return vec3(l+min(max(q.x,q.y),0.)-r,s*(l>.001?m/l:q.x>q.y?vec2(1.,0.):vec2(0.,1.)));}' +
      'vec3 tx(vec2 p){return texture2D(S,clamp(p/R,.002,.998)).rgb;}' +
      /* le verre clair du Fil des âges (frise/verre.js, CAP), trait pour trait */
    'vec3 vu(vec2 p,vec2 o,float H){vec3 c=vec3(0.);float w=0.;for(int i=0;i<14;i++){float f=float(i),a=f*2.39996,k=exp(-f/9.);vec2 q=p+vec2(cos(a),sin(a))*sqrt(f/13.)*3.1*D;c+=k*vec3(tx(q+o*.86).r,tx(q+o).g,tx(q+o*1.14).b);w+=k;}return c/w;}' +
    'float clar(vec2 p){float s=0.;for(int i=0;i<12;i++){float f=float(i)+.5,a=f*2.39996;s+=dot(tx(p+vec2(cos(a),sin(a))*sqrt(f/12.)*16.*D),vec3(.3,.59,.11));}return s/12.;}' +
    'vec3 mat(vec3 c,vec2 p,vec4 C,float M,float n){vec3 W=vec3(1.,.988,.955);vec2 h=C.zw/D,q=(p-C.xy)/D;float u=q.x/h.x*.5+.5,t=q.y+h.y,b=h.y-q.y,g=q.x+h.x,r=h.x-q.x,l=dot(c,vec3(.333)),T=max(.8,1./D);' +
    /* le fond garde ses formes et ses couleurs ; il s'éclaire d'autant plus qu'il est sombre, pour que les lettres noires se lisent */
    'float L=clar(p);c=clamp(vec3(l)+(c-l)*1.55,0.,1.);c=mix(c,W,mix(.67,.18,smoothstep(.10,.88,L))+.10*M);' +
    /* deux reflets de fenêtre en biais, nets d'un côté, fondus de l'autre */
    'float x=q.x+q.y*.55+h.x,e1=x-h.x*.52,e2=x-h.x*1.60;float s=smoothstep(0.,1.2,e1)*(1.-smoothstep(0.,h.x*.52,e1))*.27+smoothstep(0.,1.2,e2)*(1.-smoothstep(0.,h.x*.20,e2))*.18;c=mix(c,W,s);' +
    /* la tranche : lumière en haut et à gauche, un peu d'ombre verte en bas et à droite, puis le fil de lumière */
    'c=mix(c,vec3(1.),.42*exp(-t/2.6)+.26*exp(-g/2.6));c*=1.-(.16*exp(-max(b-1.,0.)/2.4)+.10*exp(-max(r-1.,0.)/2.4))*vec3(1.,.82,.90);' +
    'float e=min(min(g,r),min(t,b));return mix(c,vec3(1.),(.72+.26*exp(-pow((u-.22)/.25,2.))*step(t,b)+.2*exp(-pow((u-.72)/.2,2.))*step(b,t))*(1.-smoothstep(T-.5/D,T+.5/D,e)));}' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float d=cad(p-C.xy,C.zw,0.).x;if(d>1.){gl_FragColor=vec4(0.);return;}' +
    'vec2 q=(p-C.xy)/D,h=C.zw/D,r=max(1.-(h-abs(q))/8.,0.),o=(sign(q)*r*r*vec2(-15.,-13.)-q*.035)*D;vec3 c=mat(vu(p,o,0.),p,C,H,0.);float a=clamp(.5-d,0.,1.);gl_FragColor=vec4(clamp(c,0.,1.)*a,a);}';

  window.TB_VERRE = function (bt, src) {
    var cv = document.createElement('canvas'), gl = null, U = {}, mort = false, F = document.createElement('canvas'), f = F.getContext('2d'), h = 0, but = 0, calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
    cv.className = 'tb-vr'; cv.setAttribute('aria-hidden', 'true');
    try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false }); } catch (e) { }
    if (!gl || !f) return null;
    var pr = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (a) { var s = gl.createShader(a[0]); gl.shaderSource(s, a[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && window.console) console.warn('voyage, verre :', gl.getShaderInfoLog(s)); gl.attachShader(pr, s); });
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); var l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    ['S', 'R', 'C', 'D', 'H'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (w) { gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); }); [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function (w) { gl.texParameteri(gl.TEXTURE_2D, w, gl.LINEAR); });
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); mort = true; bt.classList.remove('vr'); });
    bt.insertBefore(cv, bt.firstChild);
    bt.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') but = 1; }); bt.addEventListener('pointerleave', function () { but = 0; });
    return {
      /* à appeler dans le même souffle que la peinture du tableau : sa toile ne se garde pas d'une image à l'autre */
      tire: function () {
        if (mort) return; var b = bt.getBoundingClientRect(), t = src.getBoundingClientRect(); if (!b.width || !t.width || !src.width) return;
        var z = b.width / bt.offsetWidth || 1, D = z * Math.min(3, devicePixelRatio || 1), P = BORD * z, w = Math.round((b.width + 2 * P) * D / z), y = Math.round((b.height + 2 * P) * D / z), E = Math.min(1, 1.5 * z / D), w1 = Math.round(w * E), y1 = Math.round(y * E), kx = src.width / t.width, ky = src.height / t.height;
        if (cv.width !== w || cv.height !== y) { cv.width = w; cv.height = y; } if (F.width !== w1 || F.height !== y1) { F.width = w1; F.height = y1; }
        f.drawImage(src, (b.left - P - t.left) * kx, (b.top - P - t.top) * ky, (b.width + 2 * P) * kx, (b.height + 2 * P) * ky, 0, 0, w1, y1);
        h += (but - h) * (calme ? 1 : .14); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, F);
        gl.viewport(0, 0, w, y); gl.uniform1i(U.S, 0); gl.uniform2f(U.R, w, y); gl.uniform4f(U.C, w / 2, y / 2, w / 2 - BORD * D, y / 2 - BORD * D, y / 2 - BORD * D); gl.uniform1f(U.D, D); gl.uniform1f(U.H, h);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); bt.classList.add('vr');
      },
      meurt: function () { mort = true; var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }
    };
  };
})();
