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
      /* la peinture au travers : à peine adoucie, ses trois couleurs un rien séparées là où le verre la courbe */
      'vec3 vu(vec2 p,vec2 o,float b){vec3 c=vec3(0.);float w=0.;for(int i=0;i<13;i++){float f=float(i),a=f*2.39996,r=sqrt(f/12.)*b,g=1.-.04*f;vec2 q=p+vec2(cos(a),sin(a))*r;c+=g*vec3(tx(q+o*.84).r,tx(q+o).g,tx(q+o*1.16).b);w+=g;}return c/w;}' +
      /* 1er janvier 2027, Laura-Rachel : « tous les onglets en verre doivent être identiques, et plus élégants », carrés, sans bords arrondis : la plaque du Fil des âges (frise/verre.js, CAP), trait pour trait */
      'float omb(vec2 p,vec4 q){vec3 a=cad(p-q.xy-vec2(0.,8.*D),q.zw-vec2(7.*D,3.*D),0.),b=cad(p-q.xy-vec2(0.,1.*D),q.zw,0.);return .2*exp(-max(a.x,0.)/(8.*D))+.16*exp(-max(b.x,0.)/(.9*D));}' +
      'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 g=cad(p-C.xy,C.zw,0.);float d=g.x;vec2 n=g.yz,e=(p-C.xy)/C.zw;' +
      ' float om=omb(p,C)*smoothstep(-.5,.5,d)*(1.-smoothstep(12.*D,19.*D,d));vec4 ex=vec4(vec3(.20,.15,.10)*om,om);if(d>1.){gl_FragColor=ex;return;}' +
      ' float t=clamp(-d/(7.*D),0.,1.),m=1.-t;vec3 c=vu(C.xy+(p-C.xy)/1.02,n*m*m*15.*D,mix(2.2,.5,m)*D);' +
      /* la plaque ne blanchit que ce qui est sombre derrière le mot */
      ' float lu=dot(c,vec3(.3,.59,.11)),li=smoothstep(.84,.44,lu);c=mix(c,vec3(1.,.985,.955),(.16+.34*li+.2*smoothstep(.4,.1,lu)+.12*H)*mix(1.,.72,m));' +
      ' c*=1.-.13*exp(min(d,0.)/(2.2*D))*(.35+.65*max(n.y,0.));c=mix(c,vec3(.80,.88,.83),.38*smoothstep(-3.*D,-1.6*D,d)*smoothstep(.35,.95,n.y));' +
      ' float u=abs(e.x+e.y)*.5,f=exp(-pow((d+.6*D)/(.46*D),2.));c+=f*mix(.14+.86*u*u*u*u,1.,.75*H);' +
      ' float a=clamp(.5-d,0.,1.);gl_FragColor=vec4(clamp(c,0.,1.)*a,a)+ex*(1.-a);}';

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
