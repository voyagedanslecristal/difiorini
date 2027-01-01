/* The Art of Adornment · « Voyage dans un tableau » : LE VERRE DU BOUTON « Entrer dans le tableau ».
   1er janvier 2027, 11 h 33, Laura-Rachel : « rends encore plus beau effet vitré comme pour frise et globe ». Le même verre que les boutons du Fil des âges (frise/verre.js, ZVERRE.capsule) :
   le tableau est recopié là où se tient le bouton, puis agrandi un peu et courbé au bord, comme dans une lame de cristal aux arêtes polies. Le tableau respire et suit la souris : le verre vit avec lui.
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
      'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),L=normalize(vec2(-.45,-.9));vec3 g=cad(p-C.xy,C.zw,C.w);float d=g.x;vec2 n=g.yz;' +
      ' float t=clamp(-d/(13.*D),0.,1.),m=1.-t,ha=max(dot(n,L),0.),ba=max(dot(n,-L),0.);' +
      /* son ombre : claire au milieu, plus dense sous son bord */
      ' vec3 s=cad(p-C.xy-vec2(0.,6.*D),C.zw-vec2(4.*D,2.*D),C.w-2.*D);float om=(.34*exp(-max(s.x,0.)/(7.*D))+.3*exp(-pow(max(d,0.)/(1.5*D),1.2)))*smoothstep(-1.,1.,d)*(1.-smoothstep(9.*D,18.*D,d));vec4 ex=vec4(vec3(.05,.03,.02)*om,om);' +
      ' if(d>1.){gl_FragColor=ex;return;}' +
      ' vec3 c=vu(C.xy+(p-C.xy)/1.08,n*m*m*30.*D*min(1.,pow(C.w/(28.*D),3.)),mix(2.6,.5,m)*D);' +
      /* derrière les mots, la peinture baisse un peu la voix : l'ivoire s'y lit toujours ; au bord, elle garde tout son éclat */
      ' float lu=dot(c,vec3(.3,.59,.11)),z=smoothstep(.15,.95,t);c*=1.-z*(.24+.36*smoothstep(.22,.75,lu))*(1.-.22*H);c=mix(c,vec3(1.,.985,.95),.05+.05*H);' +
      ' c*=1.-vec3(.30,.27,.27)*exp(min(d,0.)/(3.6*D))*(.35+.65*ba);' +
      /* la tranche du verre, au bas : elle verdit un peu */
      ' c=mix(c,vec3(.78,.88,.82),.4*smoothstep(-4.6*D,-2.4*D,d)*smoothstep(.35,.95,n.y));' +
      /* l'arête polie : vive en haut à gauche, plus douce en bas à droite, presque éteinte entre les deux */
      ' float f=exp(-pow((d+.9*D)/(.58*D),2.));c+=f*(1.05*pow(ha,1.3)+.72*pow(ba,2.)+.2+.2*H);' +
      ' c+=(.10+.05*H)*pow(m,2.5)*(.3+.7*ha);' +
      /* la lumière vient d'en haut, égale d'un bout à l'autre */
      ' c+=(.085+.05*H)*(1.-smoothstep(-1.,.25,(p.y-C.y)/C.w))*vec3(1.,.97,.9);' +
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
