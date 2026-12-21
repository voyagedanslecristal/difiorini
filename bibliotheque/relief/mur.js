/* Mur en bas-relief : le relief affleure sous le curseur, puis se résorbe dans la matière.
 * Moteur repris de « La parure sous le plâtre », rendu réutilisable : un moteur par toile.
 * window.Mur(canvas, options) rend un objet { load, useImage, move, up, leave, start, stop, replay, mat, resize }
 * ou null si le navigateur n'a pas WebGL 2. */
(function () {
'use strict';
const NPTS = 96;
const WAY0 = [[1280,760],[1700,1050],[1285,1330],[880,1080],[540,1290],[400,735],[350,315],[1010,165],[1280,300],[1850,170],[2150,300],[2180,740],[2226,1262],[1690,1300]];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const VS = `#version 300 es
in vec2 aPos; void main(){ gl_Position=vec4(aPos,0.,1.); }`;

const NOISE = `
float hash(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
vec2 hash2(vec2 p){ vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); p3+=dot(p3,p3.yzx+33.33); return fract((p3.xx+p3.yz)*p3.zy); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+vec2(17.3,9.1); a*=.5; } return s; }`;

/* matière du mur : ondulations de la taloche (R, V), marbrure (B), fissures et piqûres (A) */
const FS_MATA = `#version 300 es
precision highp float;
uniform vec2 uSize,uWall; out vec4 o;
${NOISE}
float wallH(vec2 P){ return 2.4*fbm(P/310.)+.6*fbm(P/70.+7.3)+.10*fbm(P/11.+3.1); }
float vborder(vec2 x){ vec2 n=floor(x),f=fract(x); vec2 mg=vec2(0.),mr=vec2(0.); float md=8.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)); vec2 r=g+hash2(n+g)-f; float d=dot(r,r); if(d<md){md=d;mr=r;mg=g;} }
  md=8.;
  for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ vec2 g=mg+vec2(float(i),float(j)); vec2 r=g+hash2(n+g)-f; if(dot(mr-r,mr-r)>1e-5) md=min(md,dot(.5*(mr+r),normalize(r-mr))); }
  return md; }
void main(){
  vec2 P=gl_FragCoord.xy/uSize*uWall; float d=1.5;
  float gx=(wallH(P+vec2(d,0.))-wallH(P-vec2(d,0.)))/(2.*d);
  float gy=(wallH(P+vec2(0.,d))-wallH(P-vec2(0.,d)))/(2.*d);
  float alb=.5+(fbm(P/560.+31.7)-.5)*1.5+(fbm(P/95.+11.)-.5)*.45;
  vec2 q=P/620.+vec2(fbm(P/260.+2.),fbm(P/260.+9.))*.55;
  float bd=vborder(q)*620.;
  float keep=smoothstep(.57,.70,fbm(P/420.+57.));
  float crack=(1.-smoothstep(.3,1.5,bd))*keep;
  vec2 c=floor(P/46.); vec2 pp=(c+.15+.7*hash2(c+3.))*46.; float pr=mix(.7,1.8,hash(c+9.));
  float pit=step(.945,hash(c+21.))*(1.-smoothstep(pr-.8,pr+.6,length(P-pp)));
  o=vec4(.5+gx*6.,.5+gy*6.,clamp(alb,0.,1.),clamp(crack*.24+pit*.30,0.,1.));
}`;

/* bruits lents qui donnent au bord du relief son allure de matière coulée */
const FS_MATB = `#version 300 es
precision highp float;
uniform vec2 uSize,uWall; out vec4 o;
${NOISE}
void main(){ vec2 P=gl_FragCoord.xy/uSize*uWall;
  o=vec4(fbm(P/330.+3.7),fbm(P/105.+21.3),fbm(P/400.+41.),fbm(P/400.+77.)); }`;

/* le masque : où, et depuis combien de temps, le curseur est passé */
const FS_MASK = `#version 300 es
precision highp float;
uniform vec4 uPts[${NPTS}]; uniform int uCount; uniform float uTime,uRadius,uRise,uHold,uLife,uWave,uSpeed,uKeep,uDecay; uniform vec2 uSize,uWall; uniform vec4 uIntro; uniform sampler2D uPrev;
out vec4 o;
float life(float a){ return smoothstep(0.,uRise,a)*(1.-smoothstep(uHold,uLife,a)); }
void main(){
  vec2 P=gl_FragCoord.xy/uSize*uWall; float m=0.,fr=0.;
  for(int i=0;i<uCount;i++){
    vec4 a=uPts[i]; float d,born; bool lie=mod(a.w,2.)>.5;
    if(i>0&&lie){ vec4 b=uPts[i-1]; vec2 pa=P-b.xy,ba=a.xy-b.xy; float t=clamp(dot(pa,ba)/max(dot(ba,ba),1e-3),0.,1.); d=length(pa-ba*t); born=mix(b.z,a.z,t); }
    else { d=length(P-a.xy); born=a.z; }
    float f=1.-smoothstep(.30,1.,d/uRadius); float age=uTime-born;
    if(uWave>.5){ float rr=age*uSpeed; float ring=1.-smoothstep(0.,uRadius*.38,abs(d-rr)); float fade=1.-smoothstep(uRadius*.5,uRadius*2.5,rr); m=max(m,ring*fade*smoothstep(0.,.1,age)); }
    else m=max(m,f*life(age));
    if(a.w<1.5) fr=max(fr,f*(1.-smoothstep(.1,1.4,age)));
  }
  float di=length(P-uIntro.xy)/max(uIntro.z,1.); m=max(m,uIntro.w*(1.-smoothstep(.5,1.,di)));
  if(uKeep>.5) m=max(m,texture(uPrev,gl_FragCoord.xy/uSize).r*uDecay);
  o=vec4(m,fr,0.,1.);
}`;

/* le mur éclairé */
const FS_MAIN = `#version 300 es
precision highp float;
uniform sampler2D uT1,uT2,uMatA,uMatB,uMask;
uniform vec2 uRes,uWall,uFocus,uMaskSize;
uniform float uScale,uTime,uAll,uMelt,uHmax,uSkin,uGA,uSign,uRake,uRakeR,uRakeMin;
uniform vec2 uG,uCur;
uniform vec3 uAlbedo,uCool,uSpecCol;
uniform float uFloor,uHi,uSpec,uShin,uIri,uVig,uCav;
out vec4 o;
const vec3 L=vec3(-.5600,-.6200,.5500)/1.0003;
const vec3 F=vec3(.4200,.4800,.7700)/.9997;
float hash(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
vec4 cubic(float v){ vec4 n=vec4(1.,2.,3.,4.)-v; vec4 s=n*n*n; float x=s.x,y=s.y-4.*s.x,z=s.z-4.*s.y+6.*s.x; return vec4(x,y,z,6.-x-y-z)/6.; }
vec4 bicubic(sampler2D t,vec2 uv,vec2 size){
  vec2 st=uv*size-.5; vec2 f=fract(st); st-=f;
  vec4 xc=cubic(f.x),yc=cubic(f.y); vec4 c=st.xxyy+vec2(-.5,1.5).xyxy;
  vec4 s=vec4(xc.xz+xc.yw,yc.xz+yc.yw); vec4 off=(c+vec4(xc.yw,yc.yw)/s)/size.xxyy;
  float sx=s.x/(s.x+s.y),sy=s.z/(s.z+s.w);
  return mix(mix(texture(t,off.yw),texture(t,off.xw),sx),mix(texture(t,off.yz),texture(t,off.xz),sx),sy);
}
void main(){
  vec2 sp=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec2 P=(sp-.5*uRes)/uScale+uFocus; vec2 uv=P/uWall;
  vec4 mB=texture(uMatB,uv);
  float flow=texture(uMatB,uv*1.7+vec2(uTime*.006,-uTime*.004)).g;
  float nzv=mB.r*.62+flow*.38;
  vec4 mk=bicubic(uMask,uv+(mB.ba-.5)*.02,uMaskSize);
  float m=max(mk.r,uAll);
  float reg=step(uG.x,sp.x)*step(uG.y,sp.y), keep=uGA<0.?1.-reg:1.;
  if(uGA>0.) m=max(m,uGA*reg); else m*=keep;
  float e=smoothstep(.22,.78,m+(nzv-.5)*.60);
  vec3 Lk=L; float rk=0.;
  if(uRake>.5){
    vec2 dv=uCur-P; float dist=length(dv);
    rk=(1.-smoothstep(.2*uRakeR,uRakeR,dist))*keep;
    e=mix(uRakeMin,1.,rk)*keep;
    Lk=normalize(mix(vec3(0.,0.,1.),normalize(vec3(dv/max(dist,1.)*.88,.48)),rk));
  }
  vec3 t1=texture(uT1,uv).rgb; vec3 t2=texture(uT2,uv).rgb;
  vec2 nxy=t1.rg*2.-1.; float nzz=sqrt(max(1.-dot(nxy,nxy),.02));
  vec2 gh=-nxy/nzz; float h=t1.b*uHmax;
  vec2 ge=vec2(dFdx(e),-dFdy(e))*uScale;
  vec4 mA=texture(uMatA,uv);
  vec2 gw=(mA.rg-.5)*.27*uSkin;
  vec2 gr=(vec2(hash(gl_FragCoord.xy),hash(gl_FragCoord.xy+vec2(37.,17.)))-.5)*.045;
  vec2 g=uSign*(e*gh+uMelt*h*ge)+gw+gr;
  vec3 n=normalize(vec3(-g,1.));
  float sh=(uRake>.5||uSign<0.)?1.:mix(1.,t2.r,e),ao=mix(1.,t2.g,uRake>.5?e*rk:e);
  const float wrap=.30; float dif0=(Lk.z+wrap)/(1.+wrap);
  float dif=clamp((dot(n,Lk)+wrap)/(1.+wrap),0.,1.);
  float key=dif/dif0*sh;
  float fl=(.5+.5*dot(n,F))/(.5+.5*F.z)*ao;
  float s=.62*key+.38*fl;
  float f=s<1.?mix(uFloor,1.,pow(max(s,0.),.85)):1.+(s-1.)*uHi;
  vec3 col=uAlbedo*f*mix(uCool,vec3(1.),smoothstep(.45,1.,s));
  vec3 Hv=normalize(Lk+vec3(0.,0.,1.));
  col+=uSpecCol*pow(max(dot(n,Hv),0.),uShin)*uSpec*sh*(.35+.65*e);
  col*=mix(1.,.966+.068*mA.b,uSkin);
  col*=1.-mA.a*uCav*(1.-.85*e);
  float fr=mk.g*e*smoothstep(.4,5.,h*e);
  vec3 ir=.5+.5*cos(6.2831*(vec3(.02,.36,.68)+.05*h+.35*n.x-.25*n.y+.03*uTime));
  col*=mix(vec3(1.),.92+.18*ir,fr*uIri);
  vec2 vq=(sp/uRes-.5)*vec2(1.1,1.); col*=1.-uVig*smoothstep(.40,1.10,length(vq)*1.5);
  col+=(hash(gl_FragCoord.xy+.5)-.5)/255.;
  o=vec4(col,1.);
}`;

/* une image devient relief : hauteur d'après la luminance, contraste local */
const FS_H = `#version 300 es
precision highp float;
uniform sampler2D uImg; uniform vec2 uSize; uniform float uInv,uGain; out vec4 o;
float lum(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
void main(){ vec2 px=1./uSize; vec2 uv=gl_FragCoord.xy/uSize;
  float s=0.,w=0.;
  for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ float k=exp(-float(i*i+j*j)/3.); s+=k*lum(texture(uImg,uv+vec2(float(i),float(j))*px).rgb); w+=k; }
  float l=s/w, big=lum(textureLod(uImg,uv,4.6).rgb);
  float d=(l-big)*uGain; d=mix(d,-d,uInv);
  float h=clamp(.5+d,0.,1.);
  o=vec4(h,h,h,1.); }`;

/* normales et hauteur (mode 0), ombre portée et occlusion (mode 1) */
const FS_NA = `#version 300 es
precision highp float;
uniform sampler2D uH; uniform vec2 uSize; uniform float uHm,uMode; out vec4 o;
float H(vec2 uv){ return texture(uH,uv).r; }
void main(){ vec2 px=1./uSize; vec2 uv=gl_FragCoord.xy/uSize; float h=H(uv);
  if(uMode<.5){
    float dx=(H(uv+vec2(px.x,0.))-H(uv-vec2(px.x,0.)))*.5*uHm;
    float dy=(H(uv+vec2(0.,px.y))-H(uv-vec2(0.,px.y)))*.5*uHm;
    vec3 n=normalize(vec3(-dx,-dy,1.));
    o=vec4(n.xy*.5+.5,h,1.);
  } else {
    vec2 Lxy=normalize(vec2(-.56,-.62)); float tanE=.55/length(vec2(-.56,-.62)); float sh=1.;
    for(int i=1;i<=22;i++){ float s=float(i)*1.6; float hr=h*uHm+s*tanE; float hi=H(uv+Lxy*px*s)*uHm; sh=min(sh,1.-clamp((hi-hr)*.30,0.,.85)); }
    float a=0.; for(int i=0;i<8;i++){ float ang=6.2831*float(i)/8.; a+=H(uv+vec2(cos(ang),sin(ang))*px*7.); } a/=8.;
    float ao=1.-clamp((a-h)*uHm*.05,0.,.4);
    o=vec4(sh,ao,0.,1.);
  }
}`;

window.Mur = function (canvas, opt) {
  opt = opt || {};
  const gl = canvas.getContext('webgl2', { antialias:false, alpha:false, powerPreference:'high-performance' });
  if (!gl) return null;

  function program(fsSrc) {
    const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fsSrc));
    gl.bindAttribLocation(p, 0, 'aPos'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, ''); u[name] = gl.getUniformLocation(p, name); }
    return { p, u };
  }
  let pMain, pMask, pMatA, pMatB, pH, pNA;
  try { pMain = program(FS_MAIN); pMask = program(FS_MASK); pMatA = program(FS_MATA); pMatB = program(FS_MATB); pH = program(FS_H); pNA = program(FS_NA); }
  catch (err) { console.error(err); return null; }

  const vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
  const floatOK = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));

  function target2D(w, h, float, wrap) {
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    if (float) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { tex, fbo, w, h, ok };
  }
  const drop = t => { if (!t) return; gl.deleteFramebuffer(t.fbo); gl.deleteTexture(t.tex); };
  function bake(prog, tgt, set) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, tgt.fbo); gl.viewport(0, 0, tgt.w, tgt.h); gl.useProgram(prog.p);
    gl.uniform2f(prog.u.uSize, tgt.w, tgt.h); if (prog.u.uWall) gl.uniform2f(prog.u.uWall, W, H);
    if (set) set(prog.u);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  /* état */
  let W = 2560, H = 1600, hmax = 32, tex1 = null, tex2 = null, matA = null, matB = null, mask = null, key = '';
  const cache = new Map();
  const clone = o => JSON.parse(JSON.stringify(o));
  const cur = clone(opt.mat || { albedo:[.93,.9,.84], cool:[.96,.97,1], floor:.6, hi:.24, spec:0, shin:24, specCol:[1,1,1], iri:.34, vig:0, cav:.3, skin:.8 });
  let target = clone(cur);
  const P = { rise:.38, hold:2.0, life:4.4, ghost:true, rad:1, dur:1, fy:.5, fx:.5, style:'aff', anchor:null };
  const STY = {
    aff:     { rise:.38, hold:2.0, life:4.4, rad:1 },
    long:    { rise:.5,  hold:6.5, life:10.5, rad:.8 },
    halo:    { rise:.22, hold:.3,  life:1.0, rad:1.2 },
    onde:    { rise:.1,  hold:0,   life:3.0, rad:1, wave:1 },
    creux:   { rise:.38, hold:2.0, life:4.4, rad:1, sign:-1 },
    fouille: { rise:.3,  hold:1.6, life:3.2, rad:.9, keep:1 },
    rasante: { rise:.3,  hold:2.0, life:4.4, rad:1, rake:1 }
  };
  const S = () => { const b = STY[P.style] || STY.aff; return { rise:b.rise, hold:b.hold * P.dur, life:Math.max(b.life * P.dur, b.rise + .2), rad:b.rad * P.rad, wave:b.wave || 0, sign:b.sign || 1, keep:b.keep || 0, rake:b.rake || 0 }; };
  let st = S();
  let dpr = 1, scale = 1, radius = 300, view = { x0:0, y0:0, x1:W, y1:H }, zoneW = null, focus = [W / 2, H / 2], path = null;
  let curW = [W / 2, H / 2], curT = [W / 2, H / 2], maskB = null, flip = false, accReset = true;
  const pts = [], buf = new Float32Array(NPTS * 4);
  let t0 = performance.now(), prev = 0, raf = 0, running = false, shown = false, clean = false;
  let lastUser = -1e9, everUsed = false, inside = false, down = false, ux = 0, uy = 0, lastAddT = -1e9, stroke = false;
  let ghostS = 0, ghostStroke = false, gx0 = 0, gy0 = 0, introC = [W / 2, H / 2], introOn = true;
  const clock = () => (performance.now() - t0) / 1000;

  function walls() {                                  /* la matière du mur, pour la taille du relief en cours */
    drop(matA); drop(matB);
    const small = Math.max(screen.width, screen.height) * Math.min(devicePixelRatio || 1, 2) < 1700;
    const k = Math.min(1, (small ? 1280 : 2048) / W);
    matA = target2D(Math.round(W * k), Math.round(H * k), false, gl.CLAMP_TO_EDGE);
    matB = target2D(640, Math.round(640 * H / W), false, gl.MIRRORED_REPEAT);
    bake(pMatA, matA); bake(pMatB, matB);
    drop(mask);
    const mw = 384, mh = Math.max(64, Math.round(384 * H / W));
    drop(maskB);
    mask = floatOK ? target2D(mw, mh, true, gl.CLAMP_TO_EDGE) : null;
    if (!mask || !mask.ok) mask = target2D(mw, mh, false, gl.CLAMP_TO_EDGE);
    maskB = floatOK ? target2D(mw, mh, true, gl.CLAMP_TO_EDGE) : null;
    if (!maskB || !maskB.ok) maskB = target2D(mw, mh, false, gl.CLAMP_TO_EDGE);
    accReset = true;
  }

  async function image(url) {
    try {
      const r = await fetch(url); if (!r.ok) throw new Error(url);
      const b = await r.blob();
      try { return await createImageBitmap(b, { premultiplyAlpha:'none', colorSpaceConversion:'none' }); }
      catch { return await createImageBitmap(b); }
    } catch {
      return await new Promise((ok, ko) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ko(new Error(url)); im.src = url; });
    }
  }
  function upload(src, mip) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, src);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function use(entry) {
    tex1 = entry.t1; tex2 = entry.t2; hmax = entry.hm;
    const sized = entry.w !== W || entry.h !== H || !matA;
    W = entry.w; H = entry.h;
    if (sized) walls();
    resize();
  }

  /* un relief sculpté : normales et hauteur, ombre et occlusion, déjà calculées */
  async function load(nhUrl, oaUrl, hm) {
    const k = nhUrl + '|' + oaUrl;
    if (!cache.has(k)) {
      const [a, b] = await Promise.all([image(nhUrl), image(oaUrl)]);
      cache.set(k, { t1:upload(a, true), t2:upload(b, false), w:a.width, h:a.height, hm:hm || 32 });
    }
    key = k; use(cache.get(k));
  }

  /* une image : le navigateur la convertit en relief */
  async function useImage(url, o) {
    o = o || {};
    const k = url + '|' + (o.inv || 0) + '|' + (o.gain || 2.4);
    if (!cache.has(k)) {
      const src = await image(url);
      const sc = Math.min(1, 1600 / Math.max(src.width, src.height));
      const w = Math.round(src.width * sc), h = Math.round(src.height * sc);
      const img = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, img);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const th = target2D(w, h, false, gl.CLAMP_TO_EDGE), t1 = target2D(w, h, false, gl.CLAMP_TO_EDGE), t2 = target2D(w, h, false, gl.CLAMP_TO_EDGE);
      const hm = o.hm || 18;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, img);
      bake(pH, th, u => { gl.uniform1i(u.uImg, 0); gl.uniform1f(u.uInv, o.inv ? 1 : 0); gl.uniform1f(u.uGain, o.gain || 2.4); });
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, th.tex);
      bake(pNA, t1, u => { gl.uniform1i(u.uH, 0); gl.uniform1f(u.uHm, hm); gl.uniform1f(u.uMode, 0); });
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, th.tex);
      bake(pNA, t2, u => { gl.uniform1i(u.uH, 0); gl.uniform1f(u.uHm, hm); gl.uniform1f(u.uMode, 1); });
      gl.deleteTexture(img); drop(th);
      gl.bindTexture(gl.TEXTURE_2D, t1.tex); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      cache.set(k, { t1:t1.tex, t2:t2.tex, w, h, hm });
    }
    key = k; use(cache.get(k));
  }

  /* cadrage : le relief couvre toujours la toile */
  function resize() {
    const cw = Math.max(1, canvas.clientWidth), ch = Math.max(1, canvas.clientHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    dpr = Math.min(dpr, Math.sqrt(4.6e6 / (cw * ch)));
    const w = Math.round(cw * dpr), h = Math.round(ch * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    scale = Math.max(w / W, h / H);
    radius = Math.min(Math.max(0.30 * Math.min(cw, ch), 130), 420) * st.rad * dpr / scale;
    const hw = w / scale / 2, hh = h / scale / 2;
    focus = [hw + (W - 2 * hw) * P.fx, hh + (H - 2 * hh) * P.fy];
    if (P.anchor && opt.zone) { const z = opt.zone(); if (z) {           /* le motif se place au centre de l'accueil quand le cadrage le permet */
      const zx = (z[0] + z[2]) / 2 * dpr, zy = (z[1] + z[3]) / 2 * dpr;
      focus = [Math.min(Math.max(P.anchor[0] - (zx - w / 2) / scale, hw), W - hw), Math.min(Math.max(P.anchor[1] - (zy - h / 2) / scale, hh), H - hh)]; } }
    view = { x0:focus[0] - hw, y0:focus[1] - hh, x1:focus[0] + hw, y1:focus[1] + hh };
    zoneW = null;
    if (opt.zone) { const z = opt.zone(); if (z) { const a = toWall(z[0], z[1]), b = toWall(z[2], z[3]);
      zoneW = { x0:Math.max(view.x0, a[0]), y0:Math.max(view.y0, a[1]), x1:Math.min(view.x1, b[0]), y1:Math.min(view.y1, b[1]) };
      if (zoneW.x1 - zoneW.x0 < 40 || zoneW.y1 - zoneW.y0 < 40) zoneW = null; } }
    path = buildPath();
    clean = false;
    if (!running && tex1) draw(clock(), [0, 0, 1, 0], reduce ? 1 : 0);
  }
  const toWall = (cx, cy) => [(cx * dpr - canvas.width / 2) / scale + focus[0], (cy * dpr - canvas.height / 2) / scale + focus[1]];

  /* la trace */
  function addPoint(x, y, t, linked, quiet) {
    if (pts.length >= NPTS) { pts.shift(); if (pts.length) pts[0].w -= pts[0].w % 2; }
    pts.push({ x, y, t, w:(linked && pts.length ? 1 : 0) + (quiet ? 2 : 0) });
  }
  function prune(now) { while (pts.length && now - pts[0].t > st.life + .1) { pts.shift(); if (pts.length) pts[0].w -= pts[0].w % 2; } }
  function move(cx, cy, start) {
    if (!tex1) return;
    const t = clock(); const [x, y] = toWall(cx, cy);
    curT = [x, y]; lastUser = t; inside = true; everUsed = true; ghostStroke = false;
    if (st.rake) return;
    const far = Math.hypot(x - ux, y - uy) > radius * (st.wave ? .85 : 1 / 7);
    if (start || !stroke || far) { addPoint(x, y, t, !st.wave && stroke && !start && t - lastAddT < 0.7, false); ux = x; uy = y; lastAddT = t; stroke = true; }
    lastUser = t; inside = true; ghostStroke = false; everUsed = true;
  }
  const up = () => { down = false; stroke = false; };
  const leave = () => { inside = false; stroke = false; };

  /* le promeneur : quand personne ne touche au mur, une main invisible le parcourt */
  function buildPath() {
    const Z = zoneW || view;
    const mx = Math.min(radius * 0.35, (Z.x1 - Z.x0) * 0.18), my = Math.min(radius * 0.35, (Z.y1 - Z.y0) * 0.18);
    const Wp = WAY0.map(([x, y]) => [Z.x0 + mx + (x - 350) / (2226 - 350) * (Z.x1 - Z.x0 - 2 * mx), Z.y0 + my + (y - 165) / (1330 - 165) * (Z.y1 - Z.y0 - 2 * my)]);
    const n = Wp.length, xs = [], ys = [], ss = [0];
    for (let i = 0; i < n; i++) {
      const p0 = Wp[(i + n - 1) % n], p1 = Wp[i], p2 = Wp[(i + 1) % n], p3 = Wp[(i + 2) % n];
      for (let j = 0; j < 24; j++) { const t = j / 24, t2 = t * t, t3 = t2 * t;
        xs.push(0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3));
        ys.push(0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)); }
    }
    xs.push(xs[0]); ys.push(ys[0]);
    for (let i = 1; i < xs.length; i++) ss.push(ss[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]));
    return { xs, ys, ss, len:ss[ss.length - 1] };
  }
  function pathAt(s) {
    const { xs, ys, ss, len } = path; s = ((s % len) + len) % len;
    let lo = 0, hi = ss.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (ss[mid] <= s) lo = mid; else hi = mid; }
    const t = (s - ss[lo]) / Math.max(ss[hi] - ss[lo], 1e-6);
    return [xs[lo] + (xs[hi] - xs[lo]) * t, ys[lo] + (ys[hi] - ys[lo]) * t];
  }
  function introAt(t) {                                /* le relief affleure d'abord là où l'on entre, puis le cercle s'élargit et s'éteint */
    if (!introOn) return [0, 0, 1, 0];
    const span = Math.min(view.x1 - view.x0, view.y1 - view.y0);
    const k = Math.min(t / 3.4, 1), ease = 1 - Math.pow(1 - k, 3);
    const r = Math.max(span * (0.20 + 0.27 * ease), 120 * W / 2560);
    const fade = t < 4.4 ? 1 : Math.max(0, 1 - (t - 4.4) / 3.2);
    return [introC[0], introC[1], r, fade * fade * (3 - 2 * fade)];
  }

  let glassNow = [1e9, 1e9, 0], dtNow = 1 / 60;
  function draw(t, intro, all) {
    if (!tex1 || !mask) return;
    let n = 0; for (const p of pts) { buf[n * 4] = p.x; buf[n * 4 + 1] = p.y; buf[n * 4 + 2] = p.t; buf[n * 4 + 3] = p.w; n++; }
    let tgt = mask, prevT = maskB;
    if (st.keep) { flip = !flip; tgt = flip ? maskB : mask; prevT = flip ? mask : maskB; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, tgt.fbo); gl.viewport(0, 0, tgt.w, tgt.h); gl.useProgram(pMask.p);
    gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, prevT.tex); gl.uniform1i(pMask.u.uPrev, 5);
    gl.uniform1f(pMask.u.uKeep, st.keep && !accReset ? 1 : 0); gl.uniform1f(pMask.u.uDecay, Math.exp(-dtNow / (45 * P.dur)));
    gl.uniform1f(pMask.u.uWave, st.wave); gl.uniform1f(pMask.u.uSpeed, radius * .95);
    accReset = false;
    gl.uniform4fv(pMask.u.uPts, buf); gl.uniform1i(pMask.u.uCount, n); gl.uniform1f(pMask.u.uTime, t); gl.uniform1f(pMask.u.uRadius, radius);
    gl.uniform1f(pMask.u.uRise, st.rise); gl.uniform1f(pMask.u.uHold, st.hold); gl.uniform1f(pMask.u.uLife, st.life);
    gl.uniform2f(pMask.u.uSize, mask.w, mask.h); gl.uniform2f(pMask.u.uWall, W, H); gl.uniform4fv(pMask.u.uIntro, intro);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(pMain.p);
    const u = pMain.u; const bind = (unit, tex, loc) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(loc, unit); };
    bind(0, tex1, u.uT1); bind(1, tex2, u.uT2); bind(2, matA.tex, u.uMatA); bind(3, matB.tex, u.uMatB); bind(4, tgt.tex, u.uMask);
    gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform2f(u.uWall, W, H); gl.uniform2f(u.uFocus, focus[0], focus[1]);
    gl.uniform2f(u.uMaskSize, mask.w, mask.h); gl.uniform1f(u.uScale, scale); gl.uniform1f(u.uTime, t); gl.uniform1f(u.uAll, all); gl.uniform1f(u.uMelt, 0.85);
    gl.uniform1f(u.uHmax, hmax); gl.uniform1f(u.uSkin, cur.skin);
    gl.uniform2f(u.uG, glassNow[0] * dpr, glassNow[1] * dpr); gl.uniform1f(u.uGA, glassNow[2]);
    gl.uniform1f(u.uSign, st.sign); gl.uniform1f(u.uRake, st.rake); gl.uniform2f(u.uCur, curW[0], curW[1]);
    gl.uniform1f(u.uRakeR, radius * 1.55); gl.uniform1f(u.uRakeMin, .14);
    gl.uniform3fv(u.uAlbedo, cur.albedo); gl.uniform3fv(u.uCool, cur.cool); gl.uniform3fv(u.uSpecCol, cur.specCol);
    gl.uniform1f(u.uFloor, cur.floor); gl.uniform1f(u.uHi, cur.hi); gl.uniform1f(u.uSpec, cur.spec); gl.uniform1f(u.uShin, cur.shin);
    gl.uniform1f(u.uIri, cur.iri); gl.uniform1f(u.uVig, cur.vig); gl.uniform1f(u.uCav, cur.cav);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!shown) { shown = true; canvas.classList.add('on'); }
  }

  function step() {
    const t = clock(), dt = Math.min(Math.max(t - prev, 0), 0.1); prev = t; dtNow = dt;
    const k = 1 - Math.exp(-dt * 3.2);                /* glissement d'une matière à l'autre */
    for (const kk in target) { const a = cur[kk], b = target[kk];
      if (Array.isArray(a)) for (let i = 0; i < a.length; i++) a[i] += (b[i] - a[i]) * k; else cur[kk] = a + (b - a) * k; }
    if (!reduce) {
      const idle = t - lastUser;
      if (!st.rake && !st.wave && inside && idle < 6 && t - lastAddT > 0.8) { addPoint(ux, uy, t, true, true); lastAddT = t; }   /* le curseur immobile garde sa fenêtre ouverte */
      if (P.ghost && (!everUsed || idle > 7)) {
        ghostS += dt * 360 * (W / 2560) * Math.min(Math.max(t - 1.6, 0), 1) * (st.rake ? .7 : 1);
        const [x, y] = pathAt(ghostS);
        if (st.rake) curT = [x, y];
        else if (!ghostStroke || Math.hypot(x - gx0, y - gy0) > radius * (st.wave ? .85 : 1 / 7)) { addPoint(x, y, t, !st.wave && ghostStroke, false); gx0 = x; gy0 = y; ghostStroke = true; stroke = false; }
      }
    }
    prune(t);
    let moving = false;
    for (const kk in target) { const a = cur[kk], b = target[kk];
      if (Array.isArray(a)) { for (let i = 0; i < a.length; i++) if (Math.abs(b[i] - a[i]) > 2e-3) moving = true; }
      else if (Math.abs(b - a) > 2e-3) moving = true; }
    const intro = reduce ? [0, 0, 1, 0] : introAt(t);
    const g = opt.glass ? opt.glass() : null, gn = g ? [g[0], g[1], g[2]] : [1e9, 1e9, 0];
    const gch = Math.abs(gn[0] - glassNow[0]) > .3 || Math.abs(gn[1] - glassNow[1]) > .3 || gn[2] !== glassNow[2];
    glassNow = gn;
    let lit = false;
    if (st.rake) { const k = 1 - Math.exp(-dt * 7); const nx = curW[0] + (curT[0] - curW[0]) * k, ny = curW[1] + (curT[1] - curW[1]) * k;
      lit = Math.hypot(nx - curW[0], ny - curW[1]) > .2; curW = [nx, ny]; }
    const need = pts.length > 0 || (!st.rake && intro[3] > 0) || moving || gch || lit || (st.keep && !clean);
    if (need || !clean) { draw(t, intro, reduce ? 1 : 0); clean = !need; }
  }
  function frame() { if (!running) { raf = 0; return; } step(); raf = requestAnimationFrame(frame); }
  function start() { if (running || !tex1) return; running = true; prev = clock(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  function replay(cx, cy) {                             /* nouvelle entrée : la trace s'efface, l'affleurement repart */
    pts.length = 0; ghostS = 0; ghostStroke = false; stroke = false; everUsed = false; lastUser = -1e9; lastAddT = -1e9; accReset = true;
    t0 = performance.now(); prev = 0; introOn = true; shown = false; canvas.classList.remove('on');
    introC = P.anchor ? P.anchor.slice() : (cx === undefined) ? [focus[0], focus[1]] : toWall(cx, cy); clean = false; curW = introC.slice(); curT = introC.slice();
  }
  function mat(m, now) { target = clone(m); if (now) Object.assign(cur, clone(m)); clean = false; if (!running && tex1) draw(clock(), [0, 0, 1, 0], reduce ? 1 : 0); }
  function set(o) {
    const was = P.ghost, sty = P.style; Object.assign(P, o); st = S();
    if (o.ghost && !was) { ghostStroke = false; }
    if (o.style !== undefined && o.style !== sty) { pts.length = 0; stroke = false; ghostStroke = false; accReset = true; clean = false; }
    if (o.rad !== undefined || o.fy !== undefined || o.fx !== undefined || o.style !== undefined || o.anchor !== undefined) resize();
  }

  canvas.addEventListener('webglcontextlost', ev => { ev.preventDefault(); stop(); canvas.classList.remove('on'); if (opt.onLost) opt.onLost(); });
  return { load, useImage, move, up, leave, start, stop, replay, mat, set, resize, get ready() { return !!tex1; }, get key() { return key; }, down:(v) => { down = v; } };
};
})();
