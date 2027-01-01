/* La frise · le paysage de chaque époque.
   22 décembre : « les créations semblent descendre du ciel, alors qu'elles doivent vivre à l'intérieur même du paysage ».
   La scène est désormais un seul paysage peint, vu à hauteur d'yeux, avec une seule perspective pour tout :
   · au fond, une toile peinte par époque (Eugène Cicéri, peintre décorateur de l'Opéra de Paris ; Lespinasse pour Versailles),
     aquarelles du Metropolitan Museum of Art, domaine public, voilées par l'air comme un lointain ;
   · sous l'horizon, le sol : un lavis fait de vraies matières d'aquarelle, qui avance sous les pas à la mesure exacte des œuvres ;
   · de chaque côté, les maquettes découpées de Cicéri, plantées dans ce sol, immenses et lointaines : elles viennent à nous
     par les côtés et sortent par les côtés, le milieu reste libre ;
   · sur l'axe, les œuvres, posées au sol (temps.js lit window.ZPAY pour partager la caméra).
   Rien ne bouge tout seul : tout suit l'avancée dans le temps. ?decor=0 retire le paysage. */
(function () {
  'use strict';
  var Q = location.search, m = /[?&]decor=(\d)/.exec(Q); if (m && +m[1] !== 6) return;
  var PICK = (/[?&]dc=([a-e]+)/.exec(Q) || [0, ''])[1];
  var DEC = window.__DECORS || {}, FONDS = window.__FONDS || [];
  var CAM = [.5, .37], K = 1.05;                           // l'horizon et la hauteur de l'œil (parts de la hauteur de scène) ; K : la distance d'une œuvre arrivée devant nous
  var LARG = 2.8;                                          // l'écart des pièces à l'axe, en largeurs de scène : plus il est grand, plus elles sont lointaines, immenses et lentes
  var DV = 20;                                              // version des images des pièces
  window.ZPAY = { cam: CAM, on: 0, sol: /[?&]plaques=1/.test(Q) ? 0 : 1 };                       // temps.js : même caméra, œuvres posées au sol, ni poussière ni voile de pierre
  window.ZLAT = .5;
  function cla(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function sm2(x) { x = cla(x); return x * x * (3 - 2 * x); }
  var BAR = null;                                          // la ligne du bas, sur sa propre toile au-dessus du décor (temps.js l'y dessine)
  window.ZBARC = function (cM) {
    var cv = cM.canvas, S = cv.parentNode; if (!S) return null;
    if (!BAR || BAR.canvas.parentNode !== S) { var b = document.createElement('canvas'); b.className = 'zbar'; S.insertBefore(b, cv.nextSibling); BAR = b.getContext('2d'); }
    var k = BAR.canvas; if (k.width !== cv.width || k.height !== cv.height) { k.width = cv.width; k.height = cv.height; }
    BAR.setTransform(1, 0, 0, 1, 0, 0); BAR.clearRect(0, 0, k.width, k.height); BAR.setTransform(cM.getTransform()); return BAR;
  };
  var css = document.createElement('style');
  css.textContent = '.zdec6{position:absolute;inset:0;pointer-events:none;overflow:hidden}' +   // sans plan propre : pièces et œuvres se rangent ensemble selon leur profondeur
    '.zst canvas.zfd{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block}' +
    '.zst .zbar{position:absolute;inset:0;width:100%;height:100%;z-index:904;pointer-events:none}.zst[data-zlumi=ivoire] .zbar{filter:sepia(.07) saturate(1.03) brightness(1.02)}' +
    '.zst .zi img,.zst .zi.k-grav img,.zst .zi:not(.nrf) img{-webkit-box-reflect:below 0 linear-gradient(transparent,transparent)!important}' +   // pas de reflet sous les œuvres : elles sont posées dans le paysage
    /* sans WebGL : un ciel et une terre en dégradé, à la même ligne d'horizon */
    '.zst.zdc6::before{background:linear-gradient(180deg,#D3D9DE 0,#DEE1E0 22%,#E8E6DF 40%,#EFEADF 50%,var(--sol1,#E2D6BE) 56%,var(--sol2,#CDBD9C) 100%)!important}' +
    '.zst.zdc6 .zel{opacity:.45}' +
    /* l'invitation du bas : encre et halo de lin sur le sol peint ; sur un téléphone, une petite plaque de verre de lin, lisible même devant la roche */
    'html .zst.zdc6 .zhi{color:#3A322A;text-shadow:0 0 10px rgba(247,243,235,.9),0 0 26px rgba(247,243,235,.7)}' +
    '@media (max-width:760px){html .zst.zdc6 .zhi{left:28px;right:28px;transform:none;width:fit-content;max-width:330px;margin:0 auto;box-sizing:border-box;padding:11px 20px 12px;border-radius:18px;color:#2A241E;text-shadow:none;text-wrap:balance;line-height:1.34;' +
    'background:linear-gradient(160deg,rgba(251,248,242,.9),rgba(246,242,234,.8) 50%,rgba(251,248,242,.86));-webkit-backdrop-filter:blur(14px) saturate(1.05);backdrop-filter:blur(14px) saturate(1.05);box-shadow:0 0 0 .5px rgba(60,48,36,.14),0 12px 30px -18px rgba(70,54,36,.45)}}' +
    '@media (max-width:760px) and (hover:none){html .zst.zdc6 .zhi{max-width:252px}}' +
    /* la plaque de verre du bas reste claire quel que soit le paysage derrière elle */
    '.zst.zdc6 .zdock{background:linear-gradient(160deg,rgba(251,248,242,.86),rgba(246,242,234,.74) 50%,rgba(251,248,242,.82))!important;-webkit-backdrop-filter:blur(16px) saturate(1.05)!important;backdrop-filter:blur(16px) saturate(1.05)!important}' +
    /* les textes du haut, à gauche et à droite, gardent leur encre et un halo de lin : lisibles sur n'importe quelle pièce */
    'html .zst.zdc6 .zht b,html .zst.zdc6 .zht small,html .zst.zdc6 .zhy .odo,html .zst.zdc6 .zhy .odo *,html .zst.zdc6 .zhy small,html .zst.zdc6 .zhy b{color:#2A241E!important;text-shadow:0 0 3px rgba(247,243,235,.95),0 0 10px rgba(247,243,235,.92),0 0 22px rgba(247,243,235,.85),0 0 40px rgba(247,243,235,.6)!important}' +
    /* l'air du haut : les pièces immenses s'y perdent en montant, et les textes du haut se lisent sur lui, sans halo */
    '.zst .zair{position:absolute;left:0;right:0;top:0;height:13%;min-height:100px;z-index:870;pointer-events:none;background:linear-gradient(180deg,rgba(240,237,228,.94) 0,rgba(240,237,228,.8) 30%,rgba(240,237,228,.42) 62%,rgba(240,237,228,0) 100%)}' +
    'html .zst.zdc6 .zk b,html .zst.zdc6 .zk p{color:#2A241E!important;text-shadow:0 0 10px rgba(247,243,235,.9),0 0 26px rgba(247,243,235,.7)!important}' +
    /* une scène de nuit (nuit : 1 sur sa toile) : les textes posés sur le paysage passent à l'encre claire */
    'html .zst.zdc6 .zk b,html .zst.zdc6 .zk p,html .zst.zdc6 .zk small{transition:color .7s,text-shadow .7s}' +
    /* devant de vraies façades : la même encre, dans une brume un peu plus dense, pour que la phrase se lise sur les fenêtres */
    'html .zst.zdc6.zlieu .zk b,html .zst.zdc6.zlieu .zk p,html .zst.zdc6.zlieu .zk small{text-shadow:0 0 2px rgba(240,234,222,.9),0 0 9px rgba(240,234,222,.95),0 0 22px rgba(240,234,222,.9),0 0 46px rgba(240,234,222,.75)!important}html .zst.zdc6.zlieu .zk small{color:#2A241E!important}' +
    'html .zst.zdc6.znuit .zk b,html .zst.zdc6.znuit .zk p,html .zst.zdc6.znuit .zk small{color:#F8F1E3!important;text-shadow:0 0 3px rgba(24,36,64,.95),0 0 8px rgba(24,36,64,.95),0 0 16px rgba(26,39,68,.95),0 0 30px rgba(26,39,68,.9),0 0 52px rgba(26,39,68,.8)!important}' +
    /* la nuit tout à fait tombée (grand.js) : le cartel de verre d'un ordinateur prend l'encre du ciel, et ses mots deviennent clairs ; celui du téléphone reste de papier */
    '@media(min-width:761px){html .zst.zdc6 .zca,html .zst.zdc6 .zca .zp,html .zst.zdc6 .zca .zc2,html .zst.zdc6 .zca .zr{transition:opacity .45s ease,color .6s ease,background-color .6s ease,border-color .6s ease}' +
    'html .zst.zdc6.znoir .zca{background:rgba(22,30,60,.42)!important;border-color:rgba(248,226,190,.34)!important}html .zst.zdc6.znoir .zca .zp{color:#F8F1E3!important}html .zst.zdc6.znoir .zca .zc2,html .zst.zdc6.znoir .zca .zy{color:rgba(248,241,227,.8)!important}html .zst.zdc6.znoir .zca .zr{color:#EBC48E!important}' +
    /* devant une façade (lieux.js), le verre du cartel est plus laiteux : ses mots restent lisibles */
    'html .zst.zdc6.zlieu .zca{background:rgba(246,240,228,.76)!important}html .zst.zdc6.zlieu.znoir .zca{background:rgba(18,25,50,.70)!important}}' +
    '.zdec6 div{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;visibility:hidden}' +
    /* l'ombre de contact : la pièce pèse sur le sol */
    '.zdec6 i.o{position:absolute;height:8%;background:radial-gradient(closest-side,rgba(58,46,34,.3),rgba(58,46,34,.12) 55%,rgba(58,46,34,0))}' +
    '.zdec6 img{position:absolute;left:0;top:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}' +
    '.zdec6 .r img{transform:scaleX(-1)}' +
    '.zst.zpay .zrs{display:none!important}' +            // la brume du bas ne passe plus devant le paysage, jamais : elle allait et venait avec les pièces
    '.zst.zpay .zvl{display:none!important}';              // le voile blanc des seuils : c'est la brume du paysage qui fait le passage
  document.head.appendChild(css);

  /* ───────── le fond : ciel, toile peinte, sol ───────── */
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = '#extension GL_OES_standard_derivatives : enable\nprecision highp float;' +
    'uniform vec2 uR;uniform vec4 uC;uniform float uZ,uT,uM,uD;uniform sampler2D uA,uB,uG;' +
    'uniform vec4 uPA,uPB,uQA,uQB;uniform vec3 uCA,uCB,uHA,uHB,uSA,uSB,uNA,uNB;uniform vec3 uVA,uVB;uniform vec2 uE;uniform vec4 uF[4];float TE=0.,TA=0.,OM=0.,LA=0.,NF=1.;uniform sampler2D uTx;uniform vec4 uTr,uTc;uniform float uTg;uniform vec4 uTs;' +
    'uniform vec4 uW[2],uX[2],uY[2],uI[4],uN[3],uJ[2],uK[2];uniform float uV;uniform sampler2D uP,uO;' +
    'uniform sampler2D uLA,uLB;uniform vec4 uOA,uOB;uniform vec2 uGA,uGB;' +          // le ciel peint de chaque époque : le tableau, sa place, sa présence et la brume à son pied
    /* le pied des pièces plantées, uF : centre, ligne du sol, demi-largeur (son signe dit le côté de l'écran), présence. TE : la terre s'affirme autour du pied, l'air de l'horizon ne le noie plus (TA : elle y couvre aussi le pied de la toile, derrière une pièce) ; OM : l'ombre couchée sur le sol. Une présence négative : le pied d'une toile, des tours par exemple */
    'void pieds(vec2 p){for(int i=0;i<4;i++){vec4 f=uF[i];if(f.w!=0.){float k=abs(f.w),q=abs(f.z),x=(p.x-f.x)/q,y=(p.y-f.y)/uC.w,l=q/uC.w;if(x*f.z>0.)x*=.5;x=abs(x);float e=y<0.?.026:.12,o=.007+.03*l;' +
    ' float t=k*exp(-pow(x/1.6,3.))*exp(-y*y/(e*e));TE=max(TE,t);if(f.w>0.)TA=max(TA,t);y-=.003;' +
    ' OM=max(OM,k*exp(-pow(x/1.06,4.))*exp(-y*y/(o*o)));}}}' +
    /* une époque : son ciel, sa toile, son sol */
    'vec3 ep(sampler2D t,sampler2D l,vec4 O,vec2 o,vec4 P,vec4 Qp,vec3 Vv,vec3 ciel,vec3 brume,vec3 s0,vec3 s1,vec2 p,vec3 g,float gr,float E){' +
    ' float dy=p.y-uC.y,s=max(dy/uC.z,.0015);' +
    ' vec3 col=mix(ciel,brume,pow(clamp(p.y/uC.y,0.,1.),1.7));' +                           // le ciel, plus clair vers l'horizon
    ' col*=1.+(g.r-.5)*.05;' +                                                             // un rien de lavis dans le ciel : jamais un aplat
    ' if(o.x>0.){vec3 n=texture2D(l,clamp(vec2((p.x-uC.x)*O.x+O.y,O.w+min(dy,0.)*O.z),vec2(.001),vec2(.999))).rgb;' +   // le ciel peint, ses nuages ; il pâlit au ras de l'horizon
    '  col=mix(col,mix(n,brume,o.y*smoothstep(.45,1.,p.y/uC.y)),o.x);}' +
    ' if(dy>0.){float am=smoothstep(.015,.33,s),air=1.-exp(-s*20.);am=mix(am,max(am,.8),TE);air=mix(air,max(air,.94),TE);' +
    '  vec3 sol=mix(s0,s1,smoothstep(0.,1.1,s));' +
    '  sol*=1.+am*((g.r-.5)*.2+(g.b-.5)*.13)+am*(gr-.5)*.05;' +                            // grandes plages de lavis, traits de terre, grain : à peine
    '  sol*=1.+.05*exp(-pow((p.x-uC.x)/(s*uC.w*.42+uC.w*.05),2.));' +                       // l'allée : une clarté le long de l'axe
    '  sol*=1.-vec3(.4,.38,.34)*OM*(1.+(gr-.5)*.6);' +
    '  col=mix(brume,sol,air);}' +                                               // le sol se perd dans l'air, au ras de l'horizon seulement : plus près, il est ferme, et rien n'y flotte
    ' float ux=.5+(p.x-uC.x-P.w)/(2.*P.x);' +
    ' if(E>.5)ux=p.x<uC.x?min(.5,(p.x-P.w)/(2.*P.x)):max(.5,1.-(uR.x-p.x-P.w)/(2.*P.x));' +   // une toile en deux moitiés : chacune tient à son bord de l'écran, le milieu s'ouvre ou se resserre
    ' vec2 uv=vec2(ux,P.z+dy/P.y);' +
    ' vec4 t4=texture2D(t,clamp(uv,vec2(.001),vec2(.999)),-.6);vec3 tx=t4.rgb;' +   // -.6 : une grande toile réduite garde ses étoiles nettes
    ' if(Qp.y<0.){float tl=step(uR.x,760.*uD);vec2 oh=vec2(uR.x*mix(.3,.42,tl),-Qp.z*mix(max(235.*uD,.145*uR.x),.25*uR.x,tl));' +   // la nuit : les étoiles s'éteignent en arche derrière les mots
    '  tx=mix(tx,texture2D(t,clamp(uv,vec2(.001),vec2(.999)),5.).rgb,-Qp.y*(1.-smoothstep(.88,1.34,length(vec2(p.x-uC.x,dy)/oh))));}' +
    ' float a=min(Qp.x,1.)*t4.a*step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);' +          // une toile détourée (un château sans son ciel) laisse passer le ciel de la scène
    ' a*=mix(1.,smoothstep(0.,max(Qp.y,.0001),uv.x)*smoothstep(0.,max(Qp.y,.0001),1.-uv.x),step(.0001,Qp.y));' +   // une toile plus étroite que la scène se fond dans le ciel par ses côtés
    ' a*=mix(1.,smoothstep(0.,max(Qp.z,.0001),uv.y),step(.0001,Qp.z));' +                   // et par le haut
    ' a*=1.-max(smoothstep(0.,Qp.w,dy),step(0.,dy)*TA);' +                                                     // sous l'horizon, le lointain peint se perd dans le sol
    ' tx=mix(tx,brume,Vv.x+(1.-Vv.x)*Vv.y*smoothstep(-.05,.5,dy/uC.w+.05));' +             // voilée par l'air ; davantage encore vers le bas, où elle rejoint le sol
    ' tx=mix(tx,brume,Vv.z*exp(min(dy,0.)/(uC.w*.095)));' +                                  // une lueur au ras de l'horizon : la nuit, la première clarté du matin
    ' LA=Qp.x>3.5?0.:Qp.x>2.5?step(P.z-.055,uv.y):a*step(.9,t4.a);return mix(col,tx,Qp.x>1.5?min(1.,a/max(t4.a,.01)):a);}' +
    /* l'époque où l'on est, celle qui vient : hors du passage, une seule se peint */
    'vec3 ab(vec2 p,vec3 g,float gr){vec3 a=vec3(0.),b=vec3(0.);' +
    ' float la=0.,lb=0.;if(uT<1.){a=ep(uA,uLA,uOA,uGA,uPA,uQA,uVA,uCA,uHA,uSA,uNA,p,g,gr,uE.x);la=LA;}' +
    ' if(uT>0.){b=ep(uB,uLB,uOB,uGB,uPB,uQB,uVB,uCB,uHB,uSB,uNB,p,g,gr,uE.y);lb=LA;}' +
    ' vec3 c=mix(a,b,uT);if(uTc.a>0.){vec2 q=(p-uTr.xy)/uTr.zw;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&p.y<uC.y){' +   // le nom de l'époque (ouverture.js) : debout dans le ciel, derrière le paysage, qui le laisse à peine deviner
    '  c=mix(c,uTc.rgb,texture2D(uTx,q).a*uTc.a*NF*mix(1.,uTg,mix(la,lb,uT)));}}' +
    ' return c;}' +
    /* L'eau. Elle est dans le sol, à sa vraie place : une rive nette, découpée, suit le chemin et avance avec nous.
       uW : où elle commence, où elle finit (instants), de quel côté (1 à droite, -1 à gauche), l'écart de la rive à l'axe (largeurs de scène) ;
       uX : l'autre rive (0 : elle va jusqu'à l'horizon), 1 pour un bassin de pierre aux bords droits, l'ampleur des méandres, la hauteur du talus ; uY : sa couleur profonde, et la phase de ses méandres.
       uI : les caps où se tiennent les pièces plantées de ce côté : bord intérieur, instant, arrondi, demi-profondeur (signe : le côté) ; uN : ceux du chemin, où passe une œuvre : elle ne flotte jamais sur l'eau */
    'float un(float a,float b,float k){float j=max(k-abs(a-b),0.);return max(a,b)+j*j/(4.*k);}' +                // deux terres qui se rejoignent en courbe : une rive a des anses, jamais un coin
    'float terre(vec2 p,vec4 W,vec4 X,float F){float s=max((p.y-uC.y)/uC.z,.0015),x=(p.x-uC.x)/(s*uR.x)*W.z,z=uZ+1.05/s,o=1.-X.y;' +
    ' float n=.5*sin(z*1.31+x*.7+F)+.32*sin(z*2.27-x*1.3+2.3*F),m=(.6*sin(z*4.1+x*2.1+F)+.4*sin(z*7.3-x*3.+1.7*F))*smoothstep(.05,.2,s),v=X.z<0.?smoothstep(.02,.3,s):1.;' +      // des courbes franches, comme aux ciseaux : jamais un bord effrangé
    ' float l=W.w+o*v*(abs(X.z)*(sin(z*.62+F)+.5*sin(z*1.37+2.*F))+n*.05+m*.016)-x;' +
    ' for(int i=0;i<3;i++){vec4 f=uN[i];if(f.w*W.z*o>0.)l=un(l,(1.-length(vec2(max(0.,(x-f.x)/f.z),(z-f.y)/f.w)))*f.z*.8+n*.06+m*.016,.24);}' +
    ' float q=max(W.x-z,z-W.y),r=q*mix(.2,1.,X.y)+3.*max(0.,q-.55)+o*n*(X.z<0.?.07:.3),k=.45*o*step(0.,X.z)+1e-4;l=un(l,r,k);if(X.x>0.)l=max(l,x-X.x+o*(n*.2+m*.05));' +      // une rive naturelle s'arrondit en anse là où l'eau commence et finit : jamais un coin
    ' for(int i=0;i<4;i++){vec4 f=uI[i];if(f.w*W.z>0.)l=un(l,(1.-length(vec2(max(0.,(f.x-x)/f.z),(z-f.y)/f.w)))*f.z*.8+o*(n*.2+m*.07),.24*o+1e-4);}' +
    ' return l;}' +
    /* une pièce plantée au bord de l'eau s'y reflète : J, sa place à l'écran (gauche, pied, largeur, hauteur) ; K : son pied dans l'image, retournée ou non, présence, voile d'air */
    'vec4 mire(sampler2D t,vec4 J,vec4 K,vec2 p,float r){float d=p.y-J.y,u=(p.x+r*(.25+d/J.w)-J.x)/J.z,v=K.x-d/J.w;if(K.y>.5)u=1.-u;' +
    ' vec4 q=texture2D(t,clamp(vec2(u,v),vec2(.002),vec2(.998)));q.a*=step(0.,d)*step(0.,u)*step(u,1.)*step(0.,v)*K.z;return q;}' +
    'vec3 eau(vec3 c,vec2 p,float s,vec2 w,vec3 gc,float gr,vec4 W,vec4 X,vec4 Y){float dy=p.y-uC.y,lo=X.y>.5&&X.z>0.?X.z:10.,la=1.-smoothstep(lo,lo*1.6,W.x-uZ);vec3 c0=c;if(la<.004)return c;' +      // la : une eau encore lointaine sort peu à peu de la brume ; lo : à quelle distance (m, pour un bassin)
    ' float t=terre(p,W,X,Y.w),dt=max(fwidth(t),1e-5);if(t>.1+dt)return c;float e=clamp(.5-t/dt,0.,1.)*smoothstep(.008,.03,s),h=X.w*s*uC.w;' +      // loin de la rive, la terre reste telle quelle : rien à calculer
    ' float t2=terre(p-vec2(0.,h),W,X,Y.w),f=clamp(.5+t2/max(fwidth(t2),1e-5),0.,1.);' +                // la terre juste au-dessus : on voit son talus
    ' float t3=terre(p-vec2(0.,h*2.3),W,X,Y.w),f3=clamp(.5+t3/max(fwidth(t3),1e-5),0.,1.);' +
    ' float a=texture2D(uG,vec2(w.x*.23,w.y*.83-uV*.012)).r,b=texture2D(uG,vec2(w.x*.57+uV*.004,w.y*2.1+uV*.02)).b,r=(b-.5)*uC.w*(.012+.1*s);' +
    ' vec2 q=vec2(p.x+r,uC.y-dy*1.02-(a-.5)*uC.w*.05*s);' +                                             // l'eau renvoie le ciel et la toile du fond, à l'envers, brisés par les rides
    ' NF=.42;vec3 R=ab(q,gc,gr),B=mix(uHA,uHB,uT);' +
    ' vec4 m=mire(uP,uJ[0],uK[0],p,r),m2=mire(uO,uJ[1],uK[1],p,r);' +
    ' m.rgb=mix(m.rgb,B,uK[0].w);m2.rgb=mix(m2.rgb,B,uK[1].w);' +
    ' R=mix(R,m.rgb*.92,m.a*.8);R=mix(R,m2.rgb*.92,m2.a*.8);' +
    ' vec3 E=mix(R*vec3(.9,.95,.97),Y.rgb,mix(.26,.62,smoothstep(.03,.75,s)));' +
    ' E*=1.+(gc.r-.5)*.08+(a-.5)*.26;' +
    ' E=mix(E,B*1.02,.42*smoothstep(.6,.66,b)*smoothstep(.45,.6,a));E*=1.-.13*smoothstep(.36,.31,b);' +      // des traits de pinceau, clairs et foncés
    ' E*=1.-.3*f3*(1.-f)*smoothstep(.07,.2,s);' +                                                                               // l'ombre du talus sur l'eau
    ' vec3 T=c*vec3(.7,.63,.55)*(.86+.3*texture2D(uG,vec2(w.x*2.3,w.y*.4)).b);' +
    ' float air=1.-exp(-s*17.);E=mix(B,E,air);T=mix(c,T,smoothstep(.07,.2,s));' +
    ' if(X.y>.5){float k0=max(fwidth(t),1e-5),g1=clamp(.5+(.052-t)/k0,0.,1.)*(1.-e),g2=clamp(.5+(.062-t)/k0,0.,1.)*(1.-e),z0=uZ+1.05/s,jt=step(.965,fract(z0*.9))*smoothstep(.06,.2,s);' +        // un bassin : sa margelle de pierre, ses joints
    '  vec3 P=mix(vec3(.875,.85,.785),B,.25)*(.93+.16*texture2D(uG,vec2(w.x*.9,w.y*.5)).r)*(1.-.2*jt);c=mix(c,c*.7,g2*(1.-exp(-s*20.)));c=mix(c,mix(B,P,air),g1);T=P*vec3(.72,.68,.62);T=mix(B,T,air);}' +
    ' else c*=1.-(1.-e)*.15*clamp(.5+(.022-t)/max(fwidth(t),1e-5),0.,1.)*smoothstep(.07,.22,s);' +                                 // la terre mouillée au bord
    ' return mix(c0,mix(c,mix(E,T,f),e),la);}' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);' +
    ' float dy=p.y-uC.y,s=max(dy/uC.z,.0015);' +
    ' vec2 w=vec2((p.x-uC.x)/(s*uC.w),(1.05/s+uZ)*1.02);' +                                 // le sol, en hauteurs de scène : il avance avec nous
    ' vec3 g=vec3(texture2D(uG,vec2(w.x*.1,w.y*.21)).r,0.,texture2D(uG,vec2(w.y*.33,w.x*.12)+vec2(.37,.11)).b);' +   // de longues plages couchées, comme un lavis posé à plat
    ' float gr=texture2D(uG,w*1.9).g;' +
    ' vec3 gc=vec3(texture2D(uG,p/uC.w*.55+vec2(.1,.3)).r,0.,.5);' +                        // au-dessus de l'horizon, la matière est celle de la feuille
    ' g=mix(gc,g,step(0.,dy));' +
    ' if(dy>0.)pieds(p+vec2((g.r-.5)*.09,(gr-.5)*.014)*uC.w);' +                           // le bord de l'ombre suit la matière du sol
    ' vec3 c=ab(p,g,gr);' +
    /* le nom creusé dans le sol : la même perspective que lui ; on marche dessus. Le bord d'en haut est dans l'ombre, celui d'en bas prend la lumière */
    ' if(uTs.x>0.&&dy>0.){float dp=1.05/s;vec2 q=vec2(w.x/uTs.w*.5+.5,(uTs.z-dp)/(uTs.z-uTs.y));if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){' +
    '  vec2 o=vec2(.0016,.03);float t=texture2D(uTx,q).a,h=texture2D(uTx,q-o).a,b=texture2D(uTx,q+o).a;' +
    '  float cr=t*(.62+.16*(1.-h)+(gr-.5)*.12),lu=(1.-t)*texture2D(uTx,q-o*.8).a;' +
    '  c=mix(c,c*vec3(.36,.30,.25),cr*uTs.x);c=mix(c,min(c*1.22+.05,vec3(1.)),lu*.75*uTs.x);}}' +
    ' if(dy>-4.){if(uW[0].z!=0.){vec3 k=eau(c,p,s,w,gc,gr,uW[0],uX[0],uY[0]);if(dy>0.)c=k;}if(uW[1].z!=0.){vec3 k=eau(c,p,s,w,gc,gr,uW[1],uX[1],uY[1]);if(dy>0.)c=k;}}' +
    ' c=mix(c,mix(uHA,uHB,uT)*1.02,uM*(1.-.55*smoothstep(0.,.9,dy/uC.w))*mix(1.,smoothstep(-.25,.6,p.y/uC.y),max(uGA.x*(1.-uT),uGB.x*uT)));' +               // le passage d'une époque à l'autre se fait dans la brume ; en haut, un ciel peint devient l'autre sans blanchir
    ' c*=1.+(texture2D(uG,gl_FragCoord.xy/(512.*uD)).g-.5)*.07;' +                          // le grain du papier, partout
    ' gl_FragColor=vec4(c,1.);}';
  var cvs = null, gl = null, prg = null, U = {}, TX = {}, TG = null, glok = 0, dirty = 1, last = '';
  function tex(src, rep, cb) {
    var t = gl.createTexture(), im = new Image(); t._ok = 0;
    gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([232, 226, 214, 255]));
    im.onload = function () { if (im.decode) im.decode().then(pret, pret); else pret(); };   // décodée à côté : l'avancée ne marque aucun arrêt
    function pret() {
      gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      var src2 = im, mx = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 2048;
      if (im.naturalWidth > mx || im.naturalHeight > mx) { var k2 = mx / Math.max(im.naturalWidth, im.naturalHeight), c2 = document.createElement('canvas'); c2.width = Math.floor(im.naturalWidth * k2); c2.height = Math.floor(im.naturalHeight * k2); c2.getContext('2d').drawImage(im, 0, 0, c2.width, c2.height); src2 = c2; }
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src2); } catch (e) { return; }
      if (rep) {
        gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
        var an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      } else {
        var p2 = !(src2.width & (src2.width - 1)) && !(src2.height & (src2.height - 1));     // une toile aux côtés en puissances de deux se réduit sans scintiller
        if (p2) gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, p2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      }
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); t._ok = 1; dirty = 1; if (cb) cb();
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    im.src = src; return t;
  }
  function fond0(S) {
    cvs = document.createElement('canvas'); cvs.className = 'zfd'; S.insertBefore(cvs, S.firstChild);
    cvs.style.opacity = 0; S.style.backgroundColor = '#E8E2D6';   // une toile encore jamais peinte est noire (WebKit) : elle attend, sur la couleur du papier, sa première vraie image
    try { gl = cvs.getContext('webgl', { alpha: false, antialias: true, depth: true, stencil: false, powerPreference: 'default' }); } catch (e) { gl = null; }
    if (!gl) { cvs.style.display = 'none'; return; }
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { if (window.console) console.warn('frise, paysage :', gl.getShaderInfoLog(o)); return null; } return o; }
    gl.getExtension('OES_standard_derivatives');                // une rive nette à toute distance
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS); if (!v || !f) { gl = null; cvs.style.display = 'none'; return; }
    prg = gl.createProgram(); gl.attachShader(prg, v); gl.attachShader(prg, f); gl.linkProgram(prg);
    if (!gl.getProgramParameter(prg, gl.LINK_STATUS)) { gl = null; cvs.style.display = 'none'; return; }
    gl.useProgram(prg);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var l = gl.getAttribLocation(prg, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    ['uR', 'uC', 'uZ', 'uT', 'uM', 'uD', 'uA', 'uB', 'uG', 'uPA', 'uPB', 'uQA', 'uQB', 'uCA', 'uCB', 'uHA', 'uHB', 'uSA', 'uSB', 'uNA', 'uNB', 'uVA', 'uVB', 'uE', 'uF[0]', 'uW[0]', 'uX[0]', 'uY[0]', 'uI[0]', 'uN[0]', 'uJ[0]', 'uK[0]', 'uV', 'uP', 'uO', 'uLA', 'uLB', 'uOA', 'uOB', 'uGA', 'uGB', 'uTx', 'uTr', 'uTc', 'uTg', 'uTs'].forEach(function (n) { U[n] = gl.getUniformLocation(prg, n); });
    TG = tex('d/lavis.webp?v=1', 1);
    cvs.addEventListener('webglcontextlost', function (e) { e.preventDefault(); glok = 0; });
    cvs.addEventListener('webglcontextrestored', function () { location.reload(); });
    if (window.ZGRAND) ZGRAND.init(gl, VS, l); if (window.ZLIEUX) ZLIEUX.init(gl);               // grand.js : le grand ciel et le sol de sable d'après 1910
    glok = 1; S.classList.add('zpay'); window.ZPAY.on = 1;
  }
  var NUL = { f: null, a: 2, vh: .8, w: 1, cx: 0, fl: 0, ft: 0, fb: .05, v: .2, vb: .5, ciel: [214, 219, 222], brume: [240, 236, 226], sol: [[226, 216, 196], [205, 190, 160]] };
  var OUV = 0, ARC = 1;                                     // la nuit, les étoiles s'ouvrent autour des mots : le titre de l'époque, puis le dernier mot du voyage ; ARC : la hauteur de l'arche
  var PETIT = Math.min(window.innerWidth, window.innerHeight) <= 520;   // un téléphone prend les ciels légers (…-p)
  var PORT = 0;                                             // écran de téléphone tenu en hauteur : une toile peut y prendre d'autres réglages, donnés dans f.p
  function fd(k) {
    var f = FONDS[k] || NUL, q;
    if (f.p && PORT) { if (!f._p) { f._p = {}; for (q in f) if (q !== 'p' && q !== '_p') f._p[q] = f[q]; for (q in f.p) f._p[q] = f.p[q]; } f = f._p; }
    if (f.f && !TX[f.f] && gl) TX[f.f] = tex('d/' + f.f + '.webp?v=10', 0);
    if (f.n && !TX[f.n.f] && gl) TX[f.n.f] = tex('d/' + f.n.f + (PETIT ? '-p' : '') + '.webp?v=1', 0); return f;
  }
  /* window.ZNOM (ouverture.js) : cv, le nom dessiné à sa taille d'écran ; n, son numéro ; x, y, w, h en points ; c, sa couleur ; a, sa présence ; g, ce qui en reste derrière le paysage */
  var TN = null, TNn = -1;
  function nomDerriere(D) {
    gl.uniform4f(U.uTs, 0, 1, 2, 1);
    var o = window.ZNOM; if (!o || !(o.a > 0)) { gl.uniform4f(U.uTc, 0, 0, 0, 0); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, TG); gl.uniform1i(U.uTx, 7); return; }
    gl.activeTexture(gl.TEXTURE7); if (!TN) TN = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, TN); gl.uniform1i(U.uTx, 7);
    if (TNn !== o.n) { TNn = o.n; gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, o.cv);
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); }); }
    if (o.s) { gl.uniform4f(U.uTc, 0, 0, 0, 0); gl.uniform4f(U.uTs, o.a, o.s[0], o.s[1], o.s[2]); return; }
    gl.uniform4f(U.uTr, Math.round(o.x * D), Math.round(o.y * D), o.w * D, o.h * D); gl.uniform4f(U.uTc, o.c[0] / 255, o.c[1] / 255, o.c[2] / 255, o.a); gl.uniform1f(U.uTg, o.g);
  }
  function v3(u, c) { gl.uniform3f(u, c[0] / 255, c[1] / 255, c[2] / 255); }
  function pose(f, sfx, W, H, D, zoom, hy) {                    // une toile : sa taille à l'écran, sa ligne d'horizon, ses fondus
    var wb = (f.hs ? f.hs * hy / f.vh * f.a : f.w * Math.max(W, H * 1.25)) * zoom, hb = wb / f.a,   // hs : la toile est réglée sur la hauteur du ciel (part qu'elle en occupe), jamais coupée en haut
      vh = f.vm ? Math.max(f.vm, Math.min(f.vh, hy / hb + (f.hc || .02))) : f.vh;   // vm : sur un écran bas, la toile descend derrière le sol (jusqu'à cette part) plutôt que de perdre son ciel ; hc : la part vide en haut de la toile
    gl.uniform4f(U['uP' + sfx], wb / 2 * D, hb * D, vh, (f.bd ? (W - wb) / 2 : f.cx * W) * D);   // bd : le bord droit de la toile reste au bord droit de l'écran
    gl.uniform4f(U['uQ' + sfx], f.f && TX[f.f] && TX[f.f]._ok ? (f.ma || 1) : 0, f.nuit && !f.fl ? -OUV : f.fl, f.nuit && !f.fl ? -ARC : f.ft, Math.max(1, Math.min(f.fb * H, (1 - vh) * hb * .9 || 1e9) * D));   // et la toile s'est perdue dans le sol avant son bord de papier : sinon ce bord fait un trait au ras de l'horizon
    gl.uniform3f(U['uV' + sfx], f.v, f.vb, f.lu || 0);
    v3(U['uC' + sfx], f.ciel); v3(U['uH' + sfx], f.brume); v3(U['uS' + sfx], f.sol[0]); v3(U['uN' + sfx], f.sol[1]);
    return [wb, hb, vh];
  }
  /* Le ciel d'une époque : un ciel de peintre, entier, plus large que la scène et posé sur l'horizon (n : f, le fichier ; a, la largeur du tableau sur sa hauteur ; h, la part du
     tableau où tombe l'horizon ; q, de combien il est tassé ; b, la brume à son pied ; x, un décalage, en largeurs de scène). Il dérive d'un bord à l'autre, si lentement qu'on
     ne voit que des nuages qui avancent, et jamais son propre bord */
  function ciel(f, sfx, W, D, zoom, hy) {
    var n = f.n, ok = cielok(f); gl.uniform2f(U['uG' + sfx], ok, ok ? n.b : 0); if (!ok) return;
    var h = hy / n.h, w = h * n.a / n.q, k = Math.max(1, 1.22 * W / w) * zoom, t = CALME ? 0 : window.__TPS != null ? window.__TPS : performance.now() / 1000, m;
    w *= k; h *= k; m = (1 - W / w) / 2 * .9; gl.uniform4f(U['uO' + sfx], 1 / (w * D), .5 + Math.max(-m, Math.min(m, (n.x || 0) * W / w + m * Math.sin(t / 80))), 1 / (h * D), n.h);
  }
  function cielok(f) { return f.n && TX[f.n.f] && TX[f.n.f]._ok ? 1 : 0; }
  function pas(f, d, W, hy, k) {                                // pa : là où une toile pose le pied (des tours, une colonne) : du bord gauche au bord droit et hauteur, en parts de la toile
    if (!f.pa || k < .02) return;
    function X(u) { return f.mo ? (u < .5 ? u * d[0] : W - (1 - u) * d[0]) : W / 2 + (f.bd ? (W - d[0]) / 2 : f.cx * W) + (u - .5) * d[0]; }
    f.pa.forEach(function (q) {
      if (FN > 3) return; var a = X(q[0]), b = X(q[1]), j = FN++ * 4;
      FP[j] = (a + b) / 2; FP[j + 1] = hy + (q[2] - d[2]) * d[1]; FP[j + 2] = (a + b < W ? -1 : 1) * (b - a) / 2; FP[j + 3] = -k;
    });
  }
  var NUIT = false, NOIR = false, LIEU = false;
  var FP = new Float32Array(16), FN = 0;                     // les pieds des pièces plantées à cet instant (frame les relève) : le sol se peint avec eux
  /* Le grand ciel vit : il se redessine à chaque image. Sur un ordinateur trop lent, on allège le dessin d'un cran, puis d'un autre ; et si cela ne
     change rien (un téléphone en économie d'énergie n'affiche que trente images par seconde), on rend toute la finesse et on n'y touche plus */
  var ECH = 1, EC = { n: 0, t: 0, d: 0, m: 0, a: 1, fin: 0, s: 0, sm: 0 };
  function allure(mv) {                                      // mv : on avance. On ne compare que des mesures prises dans le même état, en marche ou à l'arrêt
    if (EC.fin || window.__TPS != null) return; var t = performance.now(), d = t - EC.d; EC.d = t; if (d > 180 || mv !== EC.s) { EC.s = mv; EC.n = EC.t = 0; return; }
    EC.n++; EC.t += d; if (EC.n < 45) return; var m = EC.t / EC.n; EC.n = EC.t = 0;
    if (EC.m) { if (mv !== EC.sm) return; if (m > EC.m * .9) { ECH = EC.a; EC.fin = 1; return; } EC.m = 0; }
    if (m > 25) { if (ECH < .6) { EC.fin = 1; return; } EC.m = m; EC.sm = mv; EC.a = ECH; ECH *= .75; }
  }
  /* À l'arrêt, les nuages dérivent si lentement que trente dessins par seconde suffisent. Et dès que la frise a quitté l'écran, plus rien ne se
     dessine : le reste de la revue garde toute la force de l'appareil */
  var VUE = 1, TD = 0, ZP = null, CALME = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function vit(z) {
    var mv = z !== ZP ? 1 : 0, t = performance.now(); ZP = z; if (!VUE) return; allure(mv);
    if (window.__TPS != null || !mv && !CALME && t - TD > 30) dirty = 1;
    if (mv || dirty) TD = t;
  }
  function leve() { if (cvs.style.opacity !== '') { cvs.style.transition = 'opacity .5s'; cvs.style.opacity = ''; } }   // la première vraie image est peinte : la toile paraît
  var PASSE = 2.7;                                          // le passage vers l'époque suivante : il commence quand sa dernière œuvre s'en va, il s'achève quand le titre de la suivante arrive
  var PEINT = 0;                                            // la toile vient d'être repeinte : verre.js, qui la recopie derrière les deux boutons, ne peut la lire qu'à cet instant
  function fond(S, Kk, z, W, H, cm) {
    if (!glok) return;
    var D = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(5.2e6 / (W * H))) * ECH, w = Math.round(W * D), h = Math.round(H * D);
    if (cvs.width !== w || cvs.height !== h) { cvs.width = w; cvs.height = h; dirty = 1; }
    /* l'époque où l'on est, celle qui vient, et le passage de l'une à l'autre : dans la brume, juste avant le seuil */
    var i = 0; while (i < Kk.length - 1 && z >= Kk[i + 1].z - .18 * PASSE) i++;
    var zn = Kk[i + 1] ? Kk[i + 1].z : 1e9, lg = PASSE, T = sm2((z - (zn - lg)) / (.82 * lg)), M = Math.pow(Math.sin(Math.PI * T), 1.3) * .9;
    var GR = window.ZGRAND; if (GR && i >= GR.de - 2) GR.prepare(gl, z);
    var gr = GR && GR.pret() ? (i >= GR.de ? 1 : i + 1 === GR.de ? T : 0) : 0, GL = gr > 0 ? GR.lum(z) : null; if (gr) vit(z);   // gr : la part du grand ciel ; il vit, il se redessine donc même à l'arrêt
    if (gr >= 1) M = 0;
    PORT = W < H * .82; var zq = z - Kk[Kk.length - 1].z; ARC = zq < 2.5 ? 1.5 : 1; OUV = zq < 2.5 ? sm2((zq + 1.7) / .9) * (1 - sm2((zq - .1) / 1)) : sm2((zq - 4.3) / 2.6);
    var z0 = i ? Kk[i].z : -1, z1 = Kk[i + 1] ? Kk[i + 1].z : z0 + 30, pa = cla((z - z0 + .6) / (z1 - z0)), A = fd(i), B = fd(i + 1);
    if (!gr && (EN || cielok(A) || T && cielok(B))) vit(z);  // l'eau, les nuages : le paysage se redessine même à l'arrêt
    var key = [w, h, cm[0], cm[1], z.toFixed(4), i, T.toFixed(4), A.f && TX[A.f] ? TX[A.f]._ok : 0, B.f && TX[B.f] ? TX[B.f]._ok : 0, cielok(A), cielok(B), TG._ok, gr.toFixed(4), FN, window.ZNOM ? [ZNOM.n, ZNOM.y.toFixed(1), ZNOM.a.toFixed(3), ZNOM.s ? ZNOM.s[0].toFixed(3) : 0] : 0].concat(FN ? Array.prototype.map.call(FP, function (v) { return v.toFixed(3); }) : []).join();
    if (key === last && !dirty) return; last = key; dirty = 0;
    var nu = GL ? GL[11] > .5 : ((A.nuit ? 1 - T : 0) + (B.nuit ? T : 0)) * (1 - M) > .45; if (nu !== NUIT) { NUIT = nu; S.classList.toggle('znuit', nu); }
    var no = !!GL && GL[11] > .84; if (no !== NOIR) { NOIR = no; S.classList.toggle('znoir', no); }
    var li = !!GL && !!window.ZLIEUX && ZLIEUX.ici(z); if (li !== LIEU) { LIEU = li; S.classList.toggle('zlieu', li); }
    window.ZPAY.br = [0, 1, 2].map(function (q) { return Math.round(GL ? GL[4][q] : A.brume[q] + (B.brume[q] - A.brume[q]) * T); }).join();   // temps.js : la brume des seuils, au sol, est celle du paysage
    gl.viewport(0, 0, w, h); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(prg);
    var gp = null; if (gr) { gp = new Float32Array(16); for (var gi = 0; gi < 16; gi++) gp[gi] = FP[gi] * (gi % 4 === 3 ? 1 : D); }
    if (gr >= 1 && GR.dessine(gl, { w: w, h: h, W: W, H: H, D: D, cm: cm, z: z, a: 1, m: 0, fp: gp, TG: TG })) { PEINT = 1; leve(); return; }
    if (gr) { T = 0; B = A; }
    gl.uniform2f(U.uR, w, h); gl.uniform4f(U.uC, W * .5 * D, H * cm[0] * D, H * cm[1] * D, H * D);
    gl.uniform1f(U.uZ, z); gl.uniform1f(U.uT, T); gl.uniform1f(U.uM, M); gl.uniform1f(U.uD, D);
    var hy = H * cm[0], da = pose(A, 'A', W, H, D, A.hs ? 1 : 1 + .1 * pa, hy), db = pose(B, 'B', W, H, D, 1, hy); pas(A, da, W, hy, 1 - T); pas(B, db, W, hy, T); gl.uniform2f(U.uE, A.mo ? 1 : 0, B.mo ? 1 : 0);
    ciel(A, 'A', W, D, 1 + .05 * pa, hy); ciel(B, 'B', W, D, 1, hy);
    var fp = new Float32Array(16); for (var fi = 0; fi < 16; fi++) fp[fi] = FP[fi] * (fi % 4 === 3 ? 1 : D); gl.uniform4fv(U['uF[0]'], fp);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.f && TX[A.f] ? TX[A.f] : TG); gl.uniform1i(U.uA, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.f && TX[B.f] ? TX[B.f] : TG); gl.uniform1i(U.uB, 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, TG); gl.uniform1i(U.uG, 2);
    [A, B].forEach(function (f, i) { gl.activeTexture(gl.TEXTURE5 + i); gl.bindTexture(gl.TEXTURE_2D, cielok(f) ? TX[f.n.f] : TG); gl.uniform1i(i ? U.uLB : U.uLA, 5 + i); });
    pleineau(D); nomDerriere(D);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); PEINT = 1;
    if (gr) GR.dessine(gl, { w: w, h: h, W: W, H: H, D: D, cm: cm, z: z, a: gr, m: M, fp: gp, TG: TG });   // le passage : le grand ciel se lève par-dessus la dernière toile
    if (TG._ok && (!A.f || TX[A.f]._ok)) leve();
  }

  /* ───────── l'eau ───────── */
  /* Une eau par époque (window.__EAUX, decors-liste.js) : k, l'époque (kk : la dernière qu'elle traverse, où sa couleur est devenue col2) ; ph, la phase de ses méandres ; c, son côté ; de et a, où elle commence et finit, comptés depuis le titre de l'époque ; b, l'écart de sa rive
     à l'axe en largeurs de scène (bp sur un téléphone) ; x, l'autre rive (rien : elle va jusqu'à l'horizon) ; t : 1, un bassin aux bords droits ; m, l'ampleur des méandres (moins de zéro : une rive de plus en plus calme au loin ; pour un bassin : à quelle distance il sort de la brume) ;
     h, la hauteur du talus ; col, sa couleur profonde. Les pièces plantées de son côté s'avancent dessus chacune sur son cap, et s'y reflètent. ?eau=0 la retire */
  var EAUX = /[?&]eau=0/.test(Q) ? [] : window.__EAUX || [], EN = 0, EW = new Float32Array(8), EX = new Float32Array(8), EY = new Float32Array(8), EI = new Float32Array(16), EG = new Float32Array(12), EJ = new Float32Array(8), EK = new Float32Array(8), EM = [null, null], MIR = {}, REF = [];
  function eaux(z, Kk, W, H, it) {
    EN = 0; EW.fill(0); EI.fill(0); EG.fill(0); EK.fill(0); EM[0] = EM[1] = null; var n = 0, cote = [];
    EAUX.forEach(function (e) {
      if (EN > 1 || !Kk[e.k]) return; var a = Kk[e.k].z + e.de + K, b = Kk[e.k].z + e.a + K; if (b < z + .2 || a > z + 60) return;
      var j = EN * 4; EW[j] = a; EW[j + 1] = b; EW[j + 2] = e.c; EW[j + 3] = W <= 760 ? e.bp || e.b * 1.3 : e.b; EX[j] = e.x || 0; EX[j + 1] = e.t || 0; EX[j + 2] = e.m || 0; EX[j + 3] = e.h || .03;
      var t = e.kk ? sm2((z - Kk[e.kk].z + 2.4) / 1.6) : 0; EY[j + 3] = e.ph || a;
      for (var i = 0; i < 3; i++) EY[j + i] = (e.col[i] + (t ? (e.col2[i] - e.col[i]) * t : 0)) / 255; cote.push([e.c, a, b, e.k, e.kk || e.k, e.t ? 0 : 3]); EN++;
    });
    if (!EN) return;
    /* les caps vont aux quatre pièces les plus proches devant nous : aucune ne doit marcher sur l'eau. Au bout d'un bassin, une pièce est déjà sur la terre : la margelle reste droite */
    L.filter(function (q) { var Z = q.zp + K, d = Z - z; return q.c.pi && !q.c.nage && (q.X >= 1.5 || q.c.cap) && q.c.y == null && d > -1 && d < 60 && cote.some(function (e) { return q.k >= e[3] && q.k <= e[4] && e[0] === q.c.c && Z > e[1] - 3 && Z < e[2] + e[5]; }); })
      .sort(function (a, b) { return a.zp - b.zp; }).slice(0, 4).forEach(function (q) {
      var Z = q.zp + K, j = n++ * 4; if (q.X < 1.5) { EI[j] = q.X + .04; EI[j + 1] = Z + .12; EI[j + 2] = .34; } else { EI[j] = q.X + .5; EI[j + 1] = Z + .5; EI[j + 2] = .95; } EI[j + 3] = q.c.c * (q.c.cap || 2.2);   // cap : une pièce proche, au bord de l'eau, a sa langue de terre, de cette demi-profondeur
    });
    n = 0; (it || []).forEach(function (o) {
      var Z = o.z + K, d = Z - z; if (n > 2 || o.pl || d < 0 || d > 40 || !cote.some(function (e) { return e[0] * o.lx > 0 && Z > e[1] - 2 && Z < e[2] + 2; })) return;
      var j = n++ * 4; EG[j] = .56; EG[j + 1] = Z; EG[j + 2] = .42; EG[j + 3] = (o.lx < 0 ? -1 : 1) * 1.7;
    });
    REF.sort(function (a, b) { return b.s - a.s; }); REF = REF.filter(function (r) { return cote.some(function (e) { return e[0] === r.q.c.c; }); }).slice(0, 2);
    REF.forEach(function (r, i) {
      var t = miroir(r.q.c.f), q = r.q, j = i * 4; if (!t) return; EM[i] = t;
      EJ[j] = q.X0; EJ[j + 1] = q.Y0 + q.c.pi[2] * q.Hp; EJ[j + 2] = q.Wp; EJ[j + 3] = q.Hp; EK[j] = q.c.pi[2]; EK[j + 1] = q.c.r ? 1 : 0; EK[j + 2] = r.a; EK[j + 3] = Math.min(.9, q.hz * .9 + .08);
    });
  }
  function miroir(f) {                                      // la petite image d'une pièce, pour son reflet
    if (MIR[f]) return MIR[f]; var o = IM[f]; if (!o || !o.ok || !o.im || !gl) return null;
    var c = document.createElement('canvas'), t = gl.createTexture(); c.width = c.height = 512; c.getContext('2d').drawImage(o.im, 0, 0, 512, 512);
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch (e) { return null; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    dirty = 1; return MIR[f] = t;
  }
  function pleineau(D) {
    gl.uniform4fv(U['uW[0]'], EW); if (!EN) return;
    var j = new Float32Array(8), i; for (i = 0; i < 8; i++) j[i] = EJ[i] * D;
    gl.uniform4fv(U['uX[0]'], EX); gl.uniform4fv(U['uY[0]'], EY); gl.uniform4fv(U['uI[0]'], EI); gl.uniform4fv(U['uN[0]'], EG); gl.uniform4fv(U['uJ[0]'], j); gl.uniform4fv(U['uK[0]'], EK);
    gl.uniform1f(U.uV, CALME ? 0 : window.__TPS != null ? window.__TPS : performance.now() / 1000);
    for (i = 0; i < 2; i++) { gl.activeTexture(gl.TEXTURE3 + i); gl.bindTexture(gl.TEXTURE_2D, EM[i] || TG); gl.uniform1i(i ? U.uO : U.uP, 3 + i); }
  }

  /* ───────── les pièces plantées ───────── */
  var box = null, L = [], IM = {}, H0 = 0, tone = '', mist = -1, tick = 0, RG = null, RD = null, RT = null;
  function info(f, z) {                                       // une image : sa taille et une petite carte de ses pleins et de ses tons (pour les titres)
    if (IM[f]) return IM[f];
    var o = IM[f] = { ok: 0, w: 0, h: 0, a: null, l: null }, im = new Image();
    im.onload = function () {
      o.w = im.naturalWidth; o.h = im.naturalHeight; o.ok = 1; if (EAUX.length) o.im = im;
      try {
        var c = document.createElement('canvas'), N = 32; c.width = c.height = N;
        var x = c.getContext('2d'); x.drawImage(im, 0, 0, N, N);
        var d = x.getImageData(0, 0, N, N).data, i; o.a = new Uint8Array(N * N); o.l = new Uint8Array(N * N);
        for (i = 0; i < N * N; i++) { o.a[i] = d[i * 4 + 3]; o.l[i] = (d[i * 4] * 3 + d[i * 4 + 1] * 6 + d[i * 4 + 2]) / 10; }
        if (o.cb) o.cb(o);
      } catch (e) { }
    };
    FRISE_TOUR(im, 'd/' + f + '.webp?v=' + DV, function () { return z; }); return o;
  }
  /* Une pièce : { f, c, ua, t, an, e, u, r, k, h, X }. Son « portrait » : quand son ancre est à ua (part de la largeur) de l'axe, elle a
     la hauteur t (part de la hauteur de scène). Avant, elle est plus petite et plus près de l'axe ; après, plus grande et plus loin : c'est la perspective.
     c : son côté (-1 à gauche, 1 à droite) · an : place de l'ancre dans sa largeur, depuis son bord intérieur (0,5 : son milieu)
     e : part de sa hauteur enfoncée sous la ligne du sol (son pied s'y fond) · u : sa place dans l'époque (0 au seuil, 1 à la fin)
     r : retournée · k : son côté extérieur est une coupe de feuille : elle ne paraît qu'une fois ce côté hors de l'écran
     h : part haute de l'image qui doit rester au-dessus de l'écran (une voûte, un haut de feuille coupé) · X : son écart à l'axe (LARG par défaut) */
  /* Une pièce liée à une œuvre (w : le nom de l'image de l'œuvre) la suit partout, quel que soit le nombre d'œuvres : elle a son portrait dz après elle, de son côté (cs : -1 pour l'autre côté).
     Si l'œuvre a changé de côté, ce qui borde le chemin et ce qui vole se retourne avec elle ; un monument change seulement de côté. Au bord d'une eau, une pièce proche reçoit sa langue de terre */
  /* nage : 1, ce qui est sur l'eau (un cygne, un navire) : ni langue de terre ni ombre au sol, mais son reflet */
  function lie(c, it) {
    var o = (it || []).filter(function (o) { return o.e && o.e.replace(/\.\w+$/, '') === c.w; })[0], nc; if (!o) return null;
    nc = (o.lx < 0 ? -1 : 1) * (c.cs || 1); if (nc !== c.c) { c.c = nc; if (c.pr || c.y != null) c.r = c.r ? 0 : 1; }
    return o.z + (c.dz || 0);
  }
  function build(S, Kk, it) {
    box = document.createElement('div'); box.className = 'zdec6'; S.classList.add('zdc6');
    var air = document.createElement('div'); air.className = 'zair'; S.appendChild(air);
    S.insertBefore(box, S.querySelector('.zcv') || S.querySelector('.zly') || null);   // sous le dessin de la frise : la barre des vignettes reste devant
    Object.keys(DEC).forEach(function (k) {
      k = +k; if (!Kk[k] || !DEC[k].length) return;
      var i = PICK.charCodeAt(k) - 97; if (!(i >= 0 && i < DEC[k].length)) i = 0;
      var D = DEC[k][i], z0 = Kk[k].z, z1 = k < Kk.length - 1 ? Kk[k + 1].z : z0 + 24, n = D.pl.length;
      D.pl.forEach(function (c, j) {                       // chaque pièce une seule fois : aucun doublon
        var X = c.X || LARG, ua = c.ua || .36, zw = c.w ? lie(c, it) : null, zc = zw != null ? zw : c.zc != null ? c.zc : c.zr != null ? z0 + c.zr : z0 + 2.4 + (c.u != null ? c.u : (n > 1 ? j / (n - 1) : .5)) * Math.max(0, z1 - z0 - 6.6);
        if (c.w && c.pr && !c.cap && !c.nage && EAUX.some(function (e) { var ze = Kk[e.k].z; return e.c === c.c && zc > ze + e.de - 1 && zc < ze + e.a + 1; })) c.cap = .9;
        var o = info(c.f, window.FRISE_SITE ? zc - 6 : z0 - 3);
        if (c.h) {                                         // quand le haut de l'image reste hors de l'écran, son bord intérieur est celui de ce qui reste visible
          var fn = function (o) {
            var N = 32, r0 = Math.min(N - 2, Math.floor(c.h * N)), dr = (c.c < 0) !== !!c.r, e = dr ? -1 : N, y, x;
            for (y = r0; y < N; y++) for (x = 0; x < N; x++) if (o.a[y * N + x] > 90) { if (dr) { if (x > e) e = x; } else if (x < e) e = x; }
            o.m = dr ? 1 - (e + 1) / N : e / N; if (!(o.m > 0)) o.m = 0;
          };
          if (o.a) fn(o); else o.cb = fn;
        }
        L.push({ c: c, k: k, X: X, ua: ua, an: c.an == null ? .5 : c.an, zp: zc + K * X / ua - K, hw: c.t * X / ua, z0: k || c.zr != null || c.w ? z0 : -1e9, z1: z1, lg: PASSE, el: null, on: 0, hh: -1 });   // zc : l'instant de son portrait
      });
    });
  }
  function make(q) {                                       // la pièce est posée une fois, à la taille de son image, puis seulement déplacée et agrandie
    var c = q.c, o = IM[c.f], d = document.createElement('div'), D = Math.min(window.devicePixelRatio || 1, 2), im;
    if (c.r) d.className = 'r';
    q.lw = o.w / D; q.lh = o.h / D; d.style.width = q.lw.toFixed(1) + 'px'; d.style.height = q.lh.toFixed(1) + 'px';
    if (c.o) { var sh = document.createElement('i'); sh.className = 'o'; sh.style.left = (c.o[0] * 100) + '%'; sh.style.right = ((1 - c.o[1]) * 100) + '%'; sh.style.bottom = (((c.e || 0) - .04) * 100).toFixed(1) + '%'; d.appendChild(sh); }   // l'ombre de contact, sous le pied seulement
    if (c.bat) {                                           // un papillon : la même image deux fois, chacune coupée le long du corps (bat : le haut et le bas de ce corps, en parts de l'image) ; les deux moitiés se replient ensemble, comme un papier plié
      var bx = c.bat[2] - c.bat[0], by = c.bat[3] - c.bat[1], lig = [[c.bat[0] - 4 * bx, c.bat[1] - 4 * by], [c.bat[0] + 5 * bx, c.bat[1] + 5 * by]]; q.ai = [];
      q.ax = Math.atan2(by * o.h, bx * o.w) - Math.PI / 2;
      [-1, 1].forEach(function (k) {
        var P = [[lig[0][0] - k * .002, lig[0][1]], [lig[1][0] - k * .002, lig[1][1]], [lig[1][0] + k * 9, lig[1][1]], [lig[0][0] + k * 9, lig[0][1]]], a = new Image();
        a.alt = ''; a.decoding = 'async'; a.src = 'd/' + c.f + '.webp?v=' + DV; a.style.clipPath = a.style.webkitClipPath = 'polygon(' + P.map(function (v) { return (v[0] * 100).toFixed(2) + '% ' + (v[1] * 100).toFixed(2) + '%'; }).join() + ')';
        a.style.transformOrigin = ((c.bat[0] + c.bat[2]) * 50).toFixed(2) + '% ' + ((c.bat[1] + c.bat[3]) * 50).toFixed(2) + '%'; d.appendChild(a); q.ai.push(a);
      });
    } else { im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = 'd/' + c.f + '.webp?v=' + DV; d.appendChild(im); }
    if (c.s) {                                             // son ancrage, posé devant le pied : l'ombre de contact, la terre du talus jusqu'au sol, les touffes d'herbe (image s-…, qui déborde de 10 % de chaque côté et de 9 % en bas)
      var so = new Image(); so.alt = ''; so.decoding = 'async'; so.style.cssText = 'left:-10%;top:80%;width:120%;height:29%'; so.src = 'd/s-' + c.f.slice(2) + '.webp?v=' + DV; d.appendChild(so);
    }
    box.appendChild(d); q.el = d; q.hh = -1;
  }
  function couvre(q, R) {                                  // la pièce passe-t-elle, sombre, derrière ce titre ?
    var o = IM[q.c.f]; if (!o.a || !R) return 0;
    var n = 0, s = 0, lu = 0, i, j, x, y, u, v;
    for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) {
      x = R.x + R.w * (i + .5) / 4; y = R.y + R.h * (j + .5) / 2; n++;
      u = (x - q.X0) / q.Wp; v = (y - q.Y0) / q.Hp; if (q.c.r) u = 1 - u;
      if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
      u = (u * 32 | 0) + (v * 32 | 0) * 32;
      if (o.a[u] > 128) { s++; lu += o.l[u] + (227 - o.l[u]) * q.hz; }
    }
    return s / n >= .5 ? (lu / s < 168 ? 2 : 1) : 0;         // 2 : couvert et sombre · 1 : couvert mais clair
  }
  function rect(S, sel) {
    var e = S.querySelector(sel); if (!e) return null;
    var a = e.getBoundingClientRect(), b = S.getBoundingClientRect();
    return a.width ? { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height } : null;
  }
  function titre(S, W) {                                   // le grand titre d'époque, quand il est à l'écran
    var k = S.querySelectorAll('.zk'), i, e, a, b = S.getBoundingClientRect();
    for (i = 0; i < k.length; i++) {
      e = k[i].firstElementChild || k[i]; if (+getComputedStyle(k[i]).opacity < .4) continue;
      a = e.getBoundingClientRect();
      if (a.width > 40 && a.width < W && a.right > b.left && a.left < b.right) return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
    }
    return null;
  }
  /* Ce qui vole : une altitude (y, en hauteurs de scène au-dessus de l'horizon, au moment où l'on passe dessous), un écart à l'axe (X), et sa route de côté (dx : de combien il
     s'éloigne de l'axe à chaque pas du temps). Il plane et se balance à peine ; un papillon replie ses deux ailes. Rien de tout cela quand l'appareil demande moins de mouvement */
  function vole(q, z, s, o, W, H, VX, VY) {
    var c = q.c, t = CALME ? 0 : window.__TPS != null ? window.__TPS : performance.now() / 1000, h = q.hw * H, f = q.ph || (q.ph = 1 + (q.zp * 7.31) % 6), b = c.ba == null ? 1 : c.ba;
    if (W <= 760) h = Math.min(h, (c.lp || .4) * W * o.h / o.w);
    q.Hp = h * s; q.Wp = q.Hp * o.w / o.h;
    q.X0 = VX + c.c * (c.X + (c.dx || 0) * (z - c.zc)) * W * s - q.Wp / 2 + (Math.sin(t * .43 + f) * .12 + Math.sin(t * .91 + 2 * f) * .05) * q.Wp * b;
    q.Y0 = VY - c.y * H * s - q.Hp / 2 + (Math.sin(t * .67 + 3 * f) * .09 + Math.sin(t * 1.23 + f) * .04) * q.Hp * b;
    q.ro = (c.ro || 0) + Math.sin(t * .52 + f) * 3.2 * b;
    if (c.bat) { var g = Math.sin(t * .8 + f) + .5 * Math.sin(t * 1.7 + 2 * f), v = cla(.5 + .7 * g); q.pli = CALME ? 1 : 1 - (.16 + .5 * v) * (.5 - .5 * Math.cos(t * 7.4 + f + 2.2 * Math.sin(t * .8 + f))); }   // tantôt il bat des ailes, tantôt il plane, ailes ouvertes
  }
  /* Un oiseau, un ballon, au loin : le même chemin qu'une pièce plantée, lent et par le côté, mais en l'air (y : son altitude au-dessus de l'horizon à son
     portrait, en hauteurs de scène). Il plane à peine ; m : la part du ciel dont il dispose */
  function plane(q, u, W, H, VY) {
    var c = q.c, t = CALME ? 0 : window.__TPS != null ? window.__TPS : performance.now() / 1000, f = q.ph || (q.ph = 1 + (q.zp * 7.31) % 6), b = c.ba == null ? 1 : c.ba, m = Math.min(1, VY / H / .46);
    q.X0 += q.Wp * (1 - m) / 2; q.Wp *= m; q.Hp *= m;          // sur un téléphone, le ciel est moins haut : le vol s'y règle
    q.Y0 = VY - c.y * m * H * u / q.ua - q.Hp / 2 + (Math.sin(t * .47 + 3 * f) * .05 + Math.sin(t * .93 + f) * .02) * q.Hp * b;
    q.X0 += (Math.sin(t * .31 + f) * .05 + Math.sin(t * .71 + 2 * f) * .02) * q.Wp * b;
    q.ro = Math.sin(t * .39 + f) * 1.6 * b;
  }
  /* Une pièce ne reste jamais à demi présente, comme un fantôme dans le ciel : dès qu'elle a passé son seuil, elle finit de paraître d'elle-même, en une demi-seconde,
     même si l'on s'arrête là ; et dès que son pied sort de l'écran, elle finit de s'en aller. va : son arrivée, vb : son départ, selon la place où l'on est */
  function entier(q, va, vb) {
    var t = window.__TPS != null ? window.__TPS : performance.now() / 1000, d = q.ta == null || t < q.ta ? .1 : Math.min(.1, t - q.ta), v = q.va || 0; q.ta = t;
    if (va > .04 && vb > .96) v = Math.max(va, Math.min(1, v + d / .55)); else v = Math.min(vb, Math.max(0, v - d / .4)); return q.va = v;
  }
  function frame() {
    requestAnimationFrame(frame);
    var st = window.__zst && window.__zst(); if (!st || !st.on || !st.s || !st.k || !st.k.length) return;
    var S = st.s, W = S.clientWidth, H = S.clientHeight, z = st.z;
    if (!box) { build(S, st.k, st.it); fond0(S); if (window.IntersectionObserver) new IntersectionObserver(function (e) { VUE = e[e.length - 1].isIntersecting ? 1 : 0; }).observe(S); }
    var cm = window.__zcam || CAM;
    FP.fill(0); FN = 0; REF = [];
    if (H !== H0) { L.forEach(function (q) { if (q.el) { box.removeChild(q.el); q.el = null; q.on = 0; } }); H0 = H; }
    if (!(tick++ % 20)) { RG = rect(S, '.zht'); RD = rect(S, '.zhy'); }
    if (!(tick % 3)) RT = titre(S, W);
    var vu = 0, tg = 0, td = 0, tt = 0, zg = -1e9, zd = -1e9, zt = -1e9, VX = W * .5, VY = H * cm[0], CH = H * cm[1], PET = W <= 760;
    L.forEach(function (q) {
      var c = q.c, o = IM[c.f], P = c.po, di = K + q.zp - z, show = o.ok && di > (P ? .15 : .4) && di < 60, s, u, a = 0, ep = 1, dep = 1, loin = 0;
      if (show) {
        s = K / di; u = q.X * s;                           // u : écart de son ancre à l'axe, en largeurs de scène
        q.Hp = q.hw * H * s;
        if (P) {                                           // un portique entier (voir decors-liste.js) : on passe dessous. Il a la vraie place d'un objet posé là, son pied avance avec le sol
          var s1 = K / (K + q.zp - (P.z == null ? q.zp : P.z)), h1 = Math.max(q.hw * H, .52 * W / (P.x * s1)), sh = Math.min(P.r, Math.max(0, P.m - (P.o || .44) * W / (h1 * s1)));
          q.Hp = h1 * s;
        } else if (PET) {                                         // un téléphone est étroit : une pièce trop large n'y montrait que des bouts de branches en l'air. Elle y est plus petite : on la voit entière, du pied à la cime
          if (c.g) { u -= c.du || 0; if (c.du) q.Hp *= 1.05; } else q.Hp = Math.min(q.Hp, (c.lp || .5) * W * o.h / o.w * s * q.X / q.ua);
        }
        else if (c.lg) q.Hp = Math.min(q.Hp, c.lg * W * o.h / o.w * u / q.ua);   // lg : la plus grande largeur d'un premier plan, en largeurs d'écran. Sur un écran haut, la roche de la caverne débordait tant qu'on n'en voyait que des morceaux seuls au bord
        q.Wp = q.Hp * o.w / o.h;
        var xa = VX + c.c * u * W; q.X0 = c.c < 0 ? xa + q.an * q.Wp - q.Wp : xa - q.an * q.Wp;
        if (P) q.X0 = VX + (P.a - c.c * sh) * q.Hp;   // sur un écran étroit, ses deux moitiés se rapprochent (sh)
        if (c.vo) vole(q, z, s, o, W, H, VX, VY);
        else if (c.y != null) plane(q, u, W, H, VY);
        else q.Y0 = VY + CH * (c.g || 1) * s + (c.e || 0) * q.Hp - q.Hp;   // g : une pièce de premier plan a son pied plus bas que l'écran
        if (c.g) q.Y0 = Math.max(q.Y0, 1.1 * H - q.Hp);       // et son pied toujours sous le bas de la scène : sur un téléphone, où l'horizon est haut, les rochers de la caverne flottaient au-dessus du sol
        if (c.g && c.h) q.Y0 = Math.min(q.Y0, -c.h * q.Hp);   // un premier plan garde toujours son haut au-dessus de l'écran : il n'a pas à paraître en transparence
        a = sm2((u / q.ua - .3) / .25);                    // elle sort de l'air du lointain
        var bi = c.c < 0 ? VX - (q.X0 + q.Wp * (1 - (o.m || 0))) : q.X0 + q.Wp * (o.m || 0) - VX;   // son bord intérieur (celui de ce qu'on en voit), compté depuis l'axe
        if (P) a = sm2((s - .2) / .16);
        else if (c.vo) a = sm2((s - (c.sa || .15)) / .08);
        else if (c.pr) a = sm2((s - (c.sa || .19)) / .07);                // une pièce proche, à notre échelle : elle paraît au loin, petite, puis on la croise au bord du chemin
        else if (c.bi !== 0) { loin = 1; a *= sm2((bi / W - (PET ? .13 : .15)) / .07); }     // le milieu reste libre : une pièce ne paraît qu'une fois rangée sur son côté (bi : 0 pour un premier plan déjà en place)
        ep = sm2((z - (q.z0 - 2.3)) / 1.5) * (1 - sm2((z - (q.z1 - .94 * q.lg)) / (.47 * q.lg)));   // rien d'une époque avant son seuil, rien après : le passage se fait dans la brume
        if (c.k) a *= sm2(((c.c < 0 ? -q.X0 : q.X0 + q.Wp - W) - .01 * q.Wp) / (.2 * q.Wp));    // un côté de feuille fondu reste hors de l'écran : la pièce ne paraît qu'une fois ce côté sorti
        if (c.tr) dep = 1 - sm2((u * W + c.tr * q.Wp - .49 * W) / (.11 * W));         // une ramure, une voûte ne restent pas en l'air quand leur pied est sorti de l'écran : la pièce s'en va avec lui
        if (c.h && !c.g) a *= sm2((-(q.Y0 + c.h * q.Hp)) / (.04 * H));               // une voûte, un haut coupé restent au-dessus de l'écran
        a = (loin ? entier(q, a, dep) : a * dep) * ep;
        show = a > .004 && q.X0 < W && q.X0 + q.Wp > 0 && q.Y0 < H;
      }
      if (!show) { if (q.on) { q.el.style.visibility = 'hidden'; q.on = 0; } if (!(a > 0)) q.va = 0; return; }
      if (!q.el) make(q);
      vu = 1;
      q.hz = P || c.pr || c.vo ? (c.hz || .46) * (1 - sm2((s - .15) / .4)) : c.g ? .6 * (1 - sm2((z - (q.z0 - 2.3)) / 3.4)) : (c.hz || .5) * (1 - sm2((u / q.ua - (PET ? .5 : .62)) / (PET ? .42 : .6)));   // elle sort de l'air : pâle et sans contraste quand elle paraît, elle prend ses couleurs en venant ; son contour reste net (un premier plan sort de la brume du seuil de son époque)
      q.el.style.transform = 'translate3d(' + q.X0.toFixed(2) + 'px,' + q.Y0.toFixed(2) + 'px,0) scale(' + (q.Hp / q.lh).toFixed(5) + ')' + (c.vo || c.y != null ? ' translate(' + (q.lw / 2).toFixed(1) + 'px,' + (q.lh / 2).toFixed(1) + 'px) rotate(' + q.ro.toFixed(2) + 'deg) translate(' + (-q.lw / 2).toFixed(1) + 'px,' + (-q.lh / 2).toFixed(1) + 'px)' : '');
      if (q.ai) { var ra = (q.ax * 180 / Math.PI).toFixed(2), tf = 'rotate(' + ra + 'deg) scaleX(' + q.pli.toFixed(3) + ') rotate(' + (-ra) + 'deg)'; q.ai[0].style.transform = q.ai[1].style.transform = tf; }
      q.el.style.zIndex = c.g ? 860 : Math.max(1, Math.min(860, 500 - Math.round((q.zp - z) * 30)));   // la même échelle que les œuvres : ce qui est plus près passe devant ; un premier plan (g) passe devant tout
      if (Math.abs(q.hz - q.hh) > .006) {
        q.hh = q.hz;
        q.el.style.filter = q.hz <= .004 ? '' : c.nu ? 'brightness(' + (1 - .62 * q.hz).toFixed(3) + ') saturate(' + (1 - .3 * q.hz).toFixed(3) + ')'   // la nuit, le lointain est plus sombre, pas plus pâle
          : 'contrast(' + ((1 - q.hz) / (1 + .78 * q.hz)).toFixed(3) + ') brightness(' + (1 + .78 * q.hz).toFixed(3) + ') saturate(' + (1 - .35 * q.hz).toFixed(3) + ')';
      }
      q.el.style.opacity = q.op = a.toFixed(3);
      if (EAUX.length && c.pi && c.y == null && (q.X > 1.5 || c.nage)) REF.push({ q: q, s: s, a: a });
      if (c.pi && !c.g && !c.nage && FN < 4) { var p0 = c.r ? 1 - c.pi[1] : c.pi[0], p1 = c.r ? 1 - c.pi[0] : c.pi[1], j4 = FN++ * 4; FP[j4] = q.X0 + (p0 + p1) / 2 * q.Wp; FP[j4 + 1] = q.Y0 + c.pi[2] * q.Hp; FP[j4 + 2] = c.c * (p1 - p0) / 2 * q.Wp; FP[j4 + 3] = a * (1 - .8 * q.hz); }
      if (!q.on) { q.el.style.visibility = 'visible'; q.on = 1; }
      var t;                                               // la pièce la plus proche derrière chaque titre décide de sa couleur
      if (-di > zg && (t = couvre(q, RG))) { zg = -di; tg = t; }
      if (-di > zd && (t = couvre(q, RD))) { zd = -di; td = t; }
      if (RT && -di > zt && (t = couvre(q, RT))) { zt = -di; tt = t; }
    });
    if (glok && EAUX.length) eaux(z, st.k, W, H, st.it);
    fond(S, st.k, z, W, H, cm);                              // le sol se peint après les pièces : il porte leur ombre
    if (window.ZAPRES && window.ZAPRES(PEINT ? cvs : null, L, st, W, H)) dirty = 1; PEINT = 0;
    var t = (tg === 2 ? 'g' : '') + (td === 2 ? 'd' : '') + (tt === 2 ? 't' : '');
    if (vu !== mist) { mist = vu; S.classList.toggle('zdk', !!vu); }
    if (t !== tone) { tone = t; S.classList.toggle('zdkg', t.indexOf('g') >= 0); S.classList.toggle('zdkd', t.indexOf('d') >= 0); S.classList.toggle('zdkt', t.indexOf('t') >= 0); }
  }
  requestAnimationFrame(frame);
})();
