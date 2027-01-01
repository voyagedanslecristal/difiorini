/* Le ciel autour de la sphère : des couches ajoutées, le globe validé n'est pas modifié.
   Retenu le 15 décembre : étoiles vraies en or, comètes à chevelure, voie lactée en poussière fine, zodiaque nommé,
   voile de nuit, heure du lieu avec la phase de la lune, fiche sans image.
   Aperçu du 16 décembre : le ciel dépasse la scène (mx, my) pour que les étoiles et les comètes passent sur la page ; fuseaux des douze lieux ajoutés.
   Aperçu du 17 décembre (série 7) : styles de constellations (cs, cm, cn, cg), quatre dessins du soleil et de la lune (as : perle, fil, vrai, arm),
   scintillement des étoiles (tw), comètes confiées à la page (co). Sans réglage, le ciel reste celui qui est validé. */
(function(){'use strict';
var DOC=window.__GR||document;
var at=DOC.getElementById('atlas'),atl=at.querySelector('.atl'),stage=DOC.getElementById('stage'),card=DOC.getElementById('card');
var D2R=Math.PI/180,TAU=Math.PI*2,KS=1.75,DPR=Math.min(2,window.devicePixelRatio||1);
/* as : dessin des astres · pn : planètes · pl : leur place · nm : leur nom · sv : au survol */
var O={as:'val',pn:'non',pl:'tour',nm:'cap',sv:'non',cs:'val',cm:'non',cn:'oui',cg:'non',tw:'non',co:'val'},CF=window.CIEL_CONF||{},LG=CF.lang||'fr';
Object.keys(CF.o||{}).forEach(function(k){if(k in O)O[k]=CF.o[k]});
if(CF.query)location.search.replace(/[?&](\w+)=([\w-]+)/g,function(_,k,v){if(k in O)O[k]=v});
var GOLD='164,130,63',GOLD2='134,102,40',SUNC='192,154,62',INK=window.TAOA_ENCRE||'38,34,30',BLUES=['27,56,116','40,74,142','70,106,178','112,142,202'];
var TX={
 fr:{sun:'soleil',moon:'lune',kick:function(n){return 'Atlas · '+n+' lieux'},st:{jour:'il fait jour',nuit:'il fait nuit',aube:'le jour se lève',soir:'le jour tombe'},rs:['lever du soleil à ','coucher du soleil à '],sep:', ',w:'O',read:'Lire l’essai',
  ph:['nouvelle lune','premier croissant de lune','premier quartier de lune','lune gibbeuse croissante','pleine lune','lune gibbeuse décroissante','dernier quartier de lune','dernier croissant de lune'],
  zod:['Bélier','Taureau','Gémeaux','Cancer','Lion','Vierge','Balance','Scorpion','Sagittaire','Capricorne','Verseau','Poissons'],pln:['Mercure','Vénus','Mars','Jupiter','Saturne','Uranus','Neptune'],
  ui:['Lieu précédent','Lieu suivant','Approcher','Éloigner']},
 en:{sun:'sun',moon:'moon',kick:function(n){return 'Atlas · '+n+' places'},st:{jour:'it is day',nuit:'it is night',aube:'day is breaking',soir:'night is falling'},rs:['sunrise at ','sunset at '],sep:', ',w:'W',read:'Read the essay',
  ph:['new moon','waxing crescent moon','first quarter moon','waxing gibbous moon','full moon','waning gibbous moon','last quarter moon','waning crescent moon'],
  zod:['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpius','Sagittarius','Capricornus','Aquarius','Pisces'],pln:['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune'],
  ui:['Previous place','Next place','Zoom in','Zoom out']},
 it:{sun:'sole',moon:'luna',kick:function(n){return 'Atlante · '+n+' luoghi'},st:{jour:'è giorno',nuit:'è notte',aube:'spunta il giorno',soir:'cala la sera'},rs:['alba alle ','tramonto alle '],sep:', ',w:'O',read:'Leggi il saggio',
  ph:['luna nuova','luna crescente','primo quarto di luna','luna gibbosa crescente','luna piena','luna gibbosa calante','ultimo quarto di luna','luna calante'],
  zod:['Ariete','Toro','Gemelli','Cancro','Leone','Vergine','Bilancia','Scorpione','Sagittario','Capricorno','Acquario','Pesci'],pln:['Mercurio','Venere','Marte','Giove','Saturno','Urano','Nettuno'],
  ui:['Luogo precedente','Luogo successivo','Avvicina','Allontana']},
 zh:{sun:'太阳',moon:'月亮',kick:function(n){return '地图 · '+n+' 处'},st:{jour:'白昼',nuit:'夜晚',aube:'破晓',soir:'黄昏'},rs:['日出 ','日落 '],sep:'，',w:'W',read:'阅读文章',
  ph:['新月','蛾眉月','上弦月','盈凸月','满月','亏凸月','下弦月','残月'],
  zod:['白羊座','金牛座','双子座','巨蟹座','狮子座','室女座','天秤座','天蝎座','人马座','摩羯座','宝瓶座','双鱼座'],pln:['水星','金星','火星','木星','土星','天王星','海王星'],
  ui:['上一处','下一处','放大','缩小']}};
function T(){return TX[LG]||TX.fr}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function mk(id){var c=document.createElement('canvas');c.id=id;c.className='cielc';return c}
var cB=mk('ciel'),cF=mk('nuit');stage.insertBefore(cB,DOC.getElementById('gl'));stage.insertBefore(cF,DOC.getElementById('fg'));
var xB=cB.getContext('2d'),xF=cF.getContext('2d');
var foot=el('div','hlw'),hl=el('p','hl');foot.appendChild(hl);stage.appendChild(foot);
var fiche=el('div','afi');stage.appendChild(fiche);
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}function gs4(){return (rnd()+rnd()+rnd()+rnd()-2)/2}
function sm(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function h2(i,j){var n=Math.sin(i*127.1+j*311.7)*43758.5453;return n-Math.floor(n)}
function vn(x,y){var i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return h2(i,j)*(1-u)*(1-v)+h2(i+1,j)*u*(1-v)+h2(i,j+1)*(1-u)*v+h2(i+1,j+1)*u*v}
function fbm(x,y){return .5*vn(x,y)+.3*vn(x*2.1+5.2,y*2.1+1.3)+.2*vn(x*4.3+9.1,y*4.3+3.7)}

/* ——— géométrie du globe (lue dans le moteur, sans le toucher) ——— */
/* dr : ce qui sépare la scène du bord droit de l'écran (v21.js, « jusqu'au bord »), 0 si le ciel reste autour du globe ; mr : la marge droite du dessin */
function geom(){var DR=window.V21DR||0;var s=window.__state?window.__state():{lon0:12,lat0:24,zoom:1},W=stage.clientWidth,H=stage.clientHeight,R0=window.V21R?window.V21R(W,H):Math.min(W*.41,H*.385);
 return {W:W,H:H,lon0:s.lon0,l0:s.lon0*D2R,c0:Math.cos(s.lat0*D2R),s0:Math.sin(s.lat0*D2R),R0:R0,R:R0*s.zoom,cx:W*(W<600?.5:.54),cy:H*.48,sm:W<600,mx:window.V21SKY?window.V21SKY[0]:W<600?22:70,my:window.V21SKY?window.V21SKY[1]:W<600?36:64,dr:DR,mr:Math.max(window.V21SKY?window.V21SKY[0]:W<600?22:70,DR),ex:window.V21SKY?window.V21SKY[0]:0,ey:window.V21SKY?window.V21SKY[1]:0,key:[s.lon0.toFixed(2),s.lat0.toFixed(2),s.zoom.toFixed(3),W,H,DR].join('|')}}
function pj(g,lat,lon){var d=lon*D2R-g.l0,cp=Math.cos(lat*D2R),sp=Math.sin(lat*D2R),cd=Math.cos(d);return [cp*Math.sin(d),g.c0*sp-g.s0*cp*cd,g.s0*sp+g.c0*cp*cd]}

/* ——— les astres, en temps réel ——— */
var AS=null,asT=0,asN=0,BOD=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune'],PSZ=[1,1,.7,1,.82,1,.9,.62,.6];
function astro(){var A=window.Astronomy;if(!A)return null;try{var t=A.MakeTime(new Date()),gst=A.SiderealTime(t)*15,rt=A.Rotation_EQJ_EQD(t),o={gst:gst,b:{},n:++asN};
  BOD.forEach(function(n){var v=A.GeoVector(n,t,true),e=A.EquatorFromVector(A.RotateVector(rt,v)),j=A.EquatorFromVector(v),k='';try{k=A.Constellation(j.ra,j.dec).symbol}catch(x){}
   o.b[n]={ra:e.ra*15,dec:e.dec,el:A.Ecliptic(v).elon,lat:e.dec,lon:((e.ra*15-gst)%360+540)%360-180,k:k}});
  o.phase=A.MoonPhase(t);o.illum=A.Illumination('Moon',t).phase_fraction;return o}catch(e){return null}}
function rot(g){var th=(AS.gst+g.lon0)*D2R;return {c:Math.cos(th),s:Math.sin(th)}}
function tv(g,r,A,B,C,out){var sn=B*r.c-A*r.s,cs=A*r.c+B*r.s;out[0]=sn;out[1]=g.c0*C-g.s0*cs;out[2]=g.s0*C+g.c0*cs}
function sky(g,ra,dec){var r=rot(g),a=ra*D2R,cd=Math.cos(dec*D2R),o=[0,0,0];tv(g,r,cd*Math.cos(a),cd*Math.sin(a),Math.sin(dec*D2R),o);return o}

/* ——— données du ciel, mises en vecteurs une fois ——— */
var CI=window.CIEL||{L:{},C:{},ST:[]},ZID=['Ari','Tau','Gem','Cnc','Leo','Vir','Lib','Sco','Sgr','Cap','Aqr','Psc'];
function pack(a,st){var n=Math.floor(a.length/st),o=new Float32Array(n*4);for(var i=0;i<n;i++){var ra=a[i*st]*D2R,de=a[i*st+1]*D2R,cd=Math.cos(de);o[i*4]=cd*Math.cos(ra);o[i*4+1]=cd*Math.sin(ra);o[i*4+2]=Math.sin(de);o[i*4+3]=st>2?a[i*st+2]:0}return o}
var VST=pack(CI.ST,3),VL=[],VLC=[];
ZID.forEach(function(id,k){(CI.L[id]||[]).forEach(function(l){VL.push(pack(l,2));VLC.push(k)})});
/* l'éclat de chaque étoile des tracés, retrouvé dans le catalogue (pour la taille des étoiles et leurs rayons) */
var VLM=null;function vmag(){if(VLM)return VLM;VLM=VL.map(function(v){var m=[];for(var i=0;i<v.length;i+=4){var best=4.6,bd=4e-5;for(var j=0;j<VST.length;j+=4){var dx=VST[j]-v[i],dy=VST[j+1]-v[i+1],dz=VST[j+2]-v[i+2],d=dx*dx+dy*dy+dz*dz;if(d<bd){bd=d;best=VST[j+3]}}m.push(best)}return m});return VLM}
/* la souris sur la scène, et l'éclat de chaque constellation quand elles ne paraissent qu'à son approche */
var CMX=-1e4,CMY=-1e4,CMA=ZID.map(function(){return .2}),CMS=ZID.map(function(){return [0,0,0]});

/* ——— le fondu des bords : rien n'atteint les coins ——— */
var MK=document.createElement('canvas'),mkK='';
function mask(g){var WW=g.W+g.mx+g.mr,HH=g.H+2*g.my,k=WW+'x'+HH+(g.dr?'d':'');if(k===mkK)return MK;mkK=k;var w=Math.ceil(WW/4),h=Math.ceil(HH/4),m=Math.min(g.W,g.H)*(g.sm?.06:.075)/4;MK.width=w;MK.height=h;var x=MK.getContext('2d'),im=x.createImageData(w,h),d=im.data;
 for(var j=0;j<h;j++)for(var i=0;i<w;i++){var a=sm(0,m,i+.5)*(g.dr?1:sm(0,m,w-i-.5))*sm(0,m,j+.5)*sm(0,m,h-j-.5);d[(j*w+i)*4+3]=Math.round(255*a)}x.putImageData(im,0,0);return MK}

/* ——— étoiles : le ciel vrai, en or ——— */
var TT=0;
function trueStars(c,g){if(!AS)return;var r=rot(g),o=[0,0,0],kr=KS*g.R,tw=O.tw==='oui';
 var FX=g.ex?Math.max(0,Math.hypot(g.W+g.ex,g.H+g.ey)/kr-1):0;var DX=!g.ex&&g.dr?Math.max(0,Math.hypot(g.W+g.dr-g.cx,g.H*.56)/kr-1):0;   /* le ciel prolongé : au-delà du disque d'étoiles, celles de l'autre moitié du ciel, du seul côté droit */
 for(var i=0;i<VST.length;i+=4){tv(g,r,VST[i],VST[i+1],VST[i+2],o);if(o[2]>-.02){if(!FX&&!DX)continue;var hh=Math.hypot(o[0],o[1])||1e-6,rd=(1+(1-hh)*(FX||DX))/hh;o[0]*=rd;o[1]*=rd;if(!FX&&g.cx+kr*o[0]<g.W+6)continue}if(window.V21BG&&KEEP.length){var kx=g.cx+kr*o[0],ky=g.cy-kr*o[1],kz=false;for(var kn=0;kn<KEEP.length;kn++){var kk=KEEP[kn];if(kx>kk[0]-6&&kx<kk[2]+6&&ky>kk[1]&&ky<kk[3]+60)kz=true}if(kz)continue}var mg=VST[i+3],rr=Math.max(.5,2.5-.4*mg),al=Math.max(.34,1.05-.13*mg);
  if(tw&&(i>>2)%3===0)al*=.62+.38*(.5+.5*Math.sin(TT*(.7+((i*7919)%997)/997*1.6)+i));
  c.fillStyle='rgba('+GOLD2+','+Math.min(1,al).toFixed(2)+')';c.beginPath();c.arc(g.cx+kr*o[0],g.cy-kr*o[1],rr,0,TAU);c.fill()}}

/* ——— comètes à chevelure ——— */
var CM=[],lastT=0;
function orbit(g,o){var mx=Math.max(1.16,(Math.min(g.cx,g.W-g.cx)-16+g.mx)/g.R);o.rho=1.14+Math.random()*(mx-1.14);o.ey=Math.min(.66+Math.random()*.3,(Math.min(g.cy,g.H-g.cy)-10+g.my)/(o.rho*g.R));return o}
function comets(c,g,T){var dt=Math.min(.05,Math.max(0,T-lastT));lastT=T;
 if(CM.length<2&&Math.random()<dt*.34)CM.push(orbit(g,{a0:Math.random()*TAU,da:(Math.random()<.5?-1:1)*(1.15+Math.random()*.8),t:0,d:7+Math.random()*3}));
 var N=36;c.lineCap='round';
 for(var k=CM.length-1;k>=0;k--){var o=CM[k];o.t+=dt/o.d;if(o.t>=1.3){CM.splice(k,1);continue}var env=sm(0,.12,o.t)*(1-sm(.9,1.25,o.t)),P=[];
  for(var n=0;n<N;n++){var an=o.a0+o.da*(o.t-n*.0072);P.push([g.cx+g.R*o.rho*Math.cos(an),g.cy+g.R*o.rho*o.ey*Math.sin(an)])}
  for(var s=-3;s<=3;s++){for(var n2=1;n2<N;n2++){var a1=P[n2-1],b1=P[n2],dx=b1[0]-a1[0],dy=b1[1]-a1[1],dl=Math.hypot(dx,dy)||1,nx=-dy/dl,ny=dx/dl,f0=Math.pow((n2-1)/N,1.25)*s*3.1,f1=Math.pow(n2/N,1.25)*s*3.1;
    c.strokeStyle='rgba('+GOLD2+','+(env*.62*(1-n2/N)*(1-Math.abs(s)/4.6)).toFixed(3)+')';c.lineWidth=.6;c.beginPath();c.moveTo(a1[0]+nx*f0,a1[1]+ny*f0);c.lineTo(b1[0]+nx*f1,b1[1]+ny*f1);c.stroke()}}
  c.fillStyle='rgba('+GOLD2+','+env.toFixed(3)+')';c.beginPath();c.arc(P[0][0],P[0][1],2.2,0,TAU);c.fill();c.fillStyle='rgba('+GOLD+','+(env*.17).toFixed(3)+')';c.beginPath();c.arc(P[0][0],P[0][1],7.5,0,TAU);c.fill()}}

/* ——— voie lactée : poussière fine ——— */
/* 22 décembre (Laura-Rachel) : « la galaxie bleue ne doit pas dépasser » : elle reste autour du globe ; étoiles et comètes, elles, sortent du cadre */
var MWF={n:150000,r0:.22,r1:.6,a0:.2,a1:.62,sig:[5,26],gold:.025,big:.0011,rift:.72};
function axis(g){var an=-.44,ca=Math.cos(an),sa=Math.sin(an);return {ca:ca,sa:sa,Lr:Math.min((g.W-g.cx+g.dr*1.25)*.98/ca,g.cy*.98/Math.abs(sa)),Ll:Math.min(g.cx*.98/ca,(g.H-g.cy)*.98/Math.abs(sa))}}
function band(c,g,P){seed=7;var A=axis(g),k=g.sm?.62:1;
 function pos(t,o){var L=t>0?A.Lr:A.Ll,s=t*L;return [g.cx+A.ca*s-A.sa*o,g.cy+A.sa*s+A.ca*o]}
 function len(t){return t*(t>0?A.Lr:A.Ll)}
 for(var i=0;i<P.n;i++){var t=rnd()*2-1,at_=Math.abs(t),env=1-Math.pow(at_,2.3),u1=rnd(),o=gs4()*3.4,u2=rnd(),u3=rnd(),u4=rnd(),u5=rnd(),u6=rnd();if(u1>env)continue;
  var sg=(P.sig[0]+(P.sig[1]-P.sig[0])*(1-Math.pow(at_,1.5)))*k;o*=sg;var s=len(t),cl=fbm(s/85+11.3,o/34+4.1),dens=sm(.26,.6,cl);
  if(P.rift){var lane=o-(8*Math.sin(s/64)+4*Math.sin(s/23+1.7))*k,lw=.2*sg+2;dens*=1-P.rift*Math.exp(-lane*lane/(2*lw*lw))}
  if(u2>dens)continue;var p=pos(t,o),gold=u3<P.gold,big=u4<P.big,al=(big?.9:P.a0+u5*(P.a1-P.a0))*(.55+.45*cl)*(.55+.45*env),col=gold?GOLD2:BLUES[Math.floor(Math.pow(u6,1.5)*4)],r=big?.85+u5*.5:P.r0+u6*(P.r1-P.r0);if(gold&&!big){al=Math.min(.95,al*1.35);r*=1.2}
  c.fillStyle='rgba('+col+','+al.toFixed(3)+')';c.beginPath();c.arc(p[0],p[1],r,0,TAU);c.fill();if(big){c.fillStyle='rgba('+col+','+(al*.1).toFixed(3)+')';c.beginPath();c.arc(p[0],p[1],r*2.8,0,TAU);c.fill()}}}
var MWC=document.createElement('canvas'),mwK='';
function milky(c,g){var EW=g.W+2*g.ex+g.dr,EH=g.H+2*g.ey,k=EW+'|'+EH;if(k!==mwK){mwK=k;MWC.width=Math.round(EW*DPR);MWC.height=Math.round(EH*DPR);var x=MWC.getContext('2d');x.setTransform(DPR,0,0,DPR,g.ex*DPR,g.ey*DPR);x.clearRect(-g.ex,-g.ey,EW,EH);band(x,g,MWF)}c.drawImage(MWC,-g.ex,-g.ey,EW,EH)}

/* ——— constellations : le zodiaque seul, nommé ——— */
function cjk(){return LG==='zh'}
function capF(sz){return cjk()?'400 '+((sz||7)+2.5)+'px "Noto Serif SC","Songti SC",serif':'500 '+(sz||7)+'px Outfit,sans-serif'}
function caps(c,t,x,y,al,sz,a){c.font=capF(sz);c.textAlign=al||'center';c.textBaseline='middle';if('letterSpacing' in c)c.letterSpacing=cjk()?'1px':'1.5px';c.fillStyle='rgba('+INK+','+(a||.74)+')';c.fillText(cjk()?t:t.toUpperCase(),x,y);if('letterSpacing' in c)c.letterSpacing='0px'}
function capsW(c,t,sz){c.font=capF(sz);if('letterSpacing' in c)c.letterSpacing=cjk()?'1px':'1.5px';var w=c.measureText(cjk()?t:t.toUpperCase()).width;if('letterSpacing' in c)c.letterSpacing='0px';return w+2}
var ZR=[];
function consts(c,g,L){if(!AS)return;var r=rot(g),o=[0,0,0],kr=KS*g.R,S=O.cs,M=vmag(),hov=O.cm==='oui',gly=O.cg==='oui';ZR=[];
 CMS.forEach(function(q){q[0]=q[1]=q[2]=0});
 VL.forEach(function(v,n){var ci=VLC[n],a=hov?CMA[ci]:1,P=[],mm=M[n],i;
  for(i=0;i<v.length;i+=4){tv(g,r,v[i],v[i+1],v[i+2],o);if(o[2]<-.03){var X=g.cx+kr*o[0],Y=g.cy-kr*o[1];P.push([X,Y,mm[i>>2]]);CMS[ci][0]+=X;CMS[ci][1]+=Y;CMS[ci][2]++}else P.push(null)}
  if(a<.01)return;
  var sr=function(m){return S==='val'?1.4:Math.max(.55,1.95-.32*m)};
  /* le trait */
  c.save();c.lineCap='round';
  if(S==='arg'){c.strokeStyle='rgba(126,134,146,'+(.62*a).toFixed(3)+')';c.lineWidth=.55}
  else if(S==='carte'){c.strokeStyle='rgba('+GOLD2+','+(.58*a).toFixed(3)+')';c.lineWidth=.5}
  else if(S==='pt'){c.strokeStyle='rgba('+GOLD2+','+(.7*a).toFixed(3)+')';c.lineWidth=1.05;c.setLineDash([.01,3.6])}
  else{c.strokeStyle='rgba('+GOLD2+','+(.85*a).toFixed(3)+')';c.lineWidth=.85}
  c.beginPath();
  for(i=1;i<P.length;i++){var p0=P[i-1],p1=P[i];if(!p0||!p1)continue;var x0=p0[0],y0=p0[1],x1=p1[0],y1=p1[1];
   if(S==='carte'||S==='pt'){var dx=x1-x0,dy=y1-y0,dl=Math.hypot(dx,dy)||1,g0=sr(p0[2])+(S==='carte'?2.6:2.2),g1=sr(p1[2])+(S==='carte'?2.6:2.2);if(dl<=g0+g1+1)continue;x0+=dx/dl*g0;y0+=dy/dl*g0;x1-=dx/dl*g1;y1-=dy/dl*g1}
   c.moveTo(x0,y0);c.lineTo(x1,y1)}
  c.stroke();c.restore();
  /* les étoiles des tracés */
  P.forEach(function(p){if(!p)return;var m=p[2],rr=sr(m);
   if(S==='val'&&!gly){c.fillStyle='rgba('+GOLD2+','+a.toFixed(3)+')';c.beginPath();c.arc(p[0],p[1],1.4,0,TAU);c.fill();return}
   var al=Math.min(1,(1.05-.1*m))*a;c.fillStyle='rgba('+GOLD2+','+al.toFixed(3)+')';c.beginPath();c.arc(p[0],p[1],rr,0,TAU);c.fill();
   if(S==='carte'&&m<2.3){c.strokeStyle='rgba('+GOLD2+','+(.5*a).toFixed(3)+')';c.lineWidth=.45;c.beginPath();c.arc(p[0],p[1],rr+1.9,0,TAU);c.stroke()}
   if(gly&&m<3.6){var L=(3.9-m)*2.3+2.4;c.strokeStyle='rgba('+GOLD2+','+(.78*a).toFixed(3)+')';c.lineWidth=.42;c.beginPath();c.moveTo(p[0]-L,p[1]);c.lineTo(p[0]+L,p[1]);c.moveTo(p[0],p[1]-L);c.lineTo(p[0],p[1]+L);
    var l2=L*.42;c.moveTo(p[0]-l2,p[1]-l2);c.lineTo(p[0]+l2,p[1]+l2);c.moveTo(p[0]-l2,p[1]+l2);c.lineTo(p[0]+l2,p[1]-l2);c.stroke()}})});
 var D=DES[O.as]||DES.val,kk=g.sm?.82:1,BR=L.map(function(q){var rr=Math.min(D.R(q.i,kk),30*kk),ex=O.nm==='non'?3:O.nm==='cons'?30:16;return [q.x-Math.max(rr+3,34),q.y-rr-ex,q.x+Math.max(rr+3,34),q.y+rr+ex]});
 function free(X,Y,w){var mx=Math.max(X-w,Math.min(g.cx,X+w)),my=Math.max(Y-5,Math.min(g.cy,Y+5));if(Math.hypot(mx-g.cx,my-g.cy)<=g.R+5)return false;for(var n=0;n<BR.length;n++){var o=BR[n];if(X-w<o[2]&&X+w>o[0]&&Y-6<o[3]&&Y+6>o[1])return false}return true}
 ZID.forEach(function(id,k){var p=CI.C[id];if(!p)return;var v=sky(g,p[0],p[1]);if(v[2]>=-.08)return;var X=g.cx+kr*v[0],Y=g.cy-kr*v[1]+13,t=T().zod[k],w=capsW(c,t,7.5)/2,d=Math.hypot(X-g.cx,Y-g.cy)||1,ux=(X-g.cx)/d,uy=(Y-g.cy)/d;
  /* un nom ne passe ni sous le globe ni sous un astre : il glisse vers l'extérieur */
  for(var n=0;n<22&&!free(X,Y,w);n++){X+=ux*4;Y+=uy*4}
  var na=O.cm==='oui'?Math.max(0,(CMA[k]-.3)/.7):1;if(O.cn==='non'&&!(O.cm==='oui'&&na>.05))return;if(na<.03)return;
  if(X-w>8&&X+w<g.W-8&&Y>10&&Y<g.H-10&&free(X,Y,w)){if(O.cs==='carte'||O.cs==='arg'){c.font='italic 400 13px "EB Garamond",serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='rgba(86,76,66,'+(.82*na).toFixed(3)+')';c.fillText(t,X,Y)}else caps(c,t,X,Y,'center',7.5,.8*na);ZR.push([X-w-2,Y-6,X+w+2,Y+6])}})}

/* ——— soleil, lune, planètes ——— */
function disc(c,x,y,r){c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function ring(c,x,y,r){c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
function lit(c,r,f){var e=r*(1-2*f);c.arc(0,0,r,-Math.PI/2,Math.PI/2,false);c.ellipse(0,0,Math.abs(e),r,0,Math.PI/2,-Math.PI/2,e>0);c.closePath()}
function dark(c,r,f){c.beginPath();c.rect(-r-2,-r-2,2*r+4,2*r+4);lit(c,r,f);c.clip('evenodd');c.beginPath();c.arc(0,0,r,0,TAU);c.clip()}
function sunDisc(c,x,y,r,a){var gr=c.createRadialGradient(x,y,0,x,y,r*4.2);gr.addColorStop(0,'rgba(214,176,84,'+(.36*a).toFixed(3)+')');gr.addColorStop(1,'rgba(214,176,84,0)');c.fillStyle=gr;c.beginPath();c.arc(x,y,r*4.2,0,TAU);c.fill();c.fillStyle='rgba('+SUNC+','+a.toFixed(3)+')';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle='rgba('+GOLD2+','+(.6*a).toFixed(3)+')';c.lineWidth=.6;c.beginPath();c.arc(x,y,r+3.2,0,TAU);c.stroke()}
function moonDisc(c,x,y,r,a,ang){var f=AS?AS.illum:.5;c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha=a;c.fillStyle='rgba(38,34,30,.2)';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.fillStyle='#FFFDF6';c.beginPath();lit(c,r,f);c.fill();c.strokeStyle='rgba('+INK+',.62)';c.lineWidth=.65;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.restore()}
function saturn(c,x,y,r,col,lw){c.save();c.translate(x,y);c.rotate(-.42);c.strokeStyle=col;c.lineWidth=lw||.7;c.beginPath();c.ellipse(0,0,r*2.05,r*.62,0,0,TAU);c.stroke();c.restore()}
function glyph(c,ch,x,y,sz,col){c.font='300 '+sz+'px "Noto Sans Symbols",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(ch+'︎',x,y+sz*.06)}
var SPR={};
function sprite(key,S,draw){var s=SPR[key];if(s)return s;var cv=document.createElement('canvas');cv.width=cv.height=Math.ceil(S*DPR);var x=cv.getContext('2d');x.setTransform(DPR,0,0,DPR,0,0);x.translate(S/2,S/2);draw(x);return SPR[key]={c:cv,S:S}}
function blit(c,s,x,y,a,ro){c.save();c.globalAlpha=a;c.translate(x,y);if(ro)c.rotate(ro);c.drawImage(s.c,-s.S/2,-s.S/2,s.S,s.S);c.restore()}

/* les dessins : chacun sait tracer le soleil (0), la lune (1) et une planète (2 à 8) ; R donne le rayon utile, pour le nom */
var GLY='☿♀♂♃♄♅♆';
var DES={
 /* tel que validé */
 val:{R:function(i,k){return i===0?10*k:i===1?8*k:(3.2+1.6*PSZ[i])*k},
  draw:function(c,q,k){var a=q.a;if(q.i===0)sunDisc(c,q.x,q.y,(q.back?6:7.5)*k,a);else if(q.i===1)moonDisc(c,q.x,q.y,(q.back?6.4:7.6)*k,Math.max(a,.8),q.ang);
   else{var r=(1.5+1.5*PSZ[q.i])*k;c.fillStyle='rgba(214,176,84,'+(.2*a).toFixed(3)+')';disc(c,q.x,q.y,r*2.7);c.fillStyle='rgba('+GOLD2+','+(.95*a).toFixed(3)+')';disc(c,q.x,q.y,r);if(q.i===6)saturn(c,q.x,q.y,r,'rgba('+GOLD2+','+(.8*a).toFixed(2)+')',.6)}}},
 /* 1 · les rayons : la gravure d'une planche d'astronomie */
 ray:{R:function(i,k){return i===0?32*k:i===1?13*k:(4.6+2.6*PSZ[i])*k},
  draw:function(c,q,k){var a=q.a,x=q.x,y=q.y,n,r;
   if(q.i===0){r=10*k;c.fillStyle='rgba('+SUNC+','+a.toFixed(3)+')';disc(c,x,y,r);c.strokeStyle='rgba('+GOLD2+','+(.75*a).toFixed(3)+')';c.lineWidth=.65;ring(c,x,y,r+3.6*k);c.beginPath();
    for(n=0;n<32;n++){var an=n*TAU/32-Math.PI/2,L=(n%4===0?15:n%2===0?10:6)*k,r0=r+6.4*k;c.moveTo(x+r0*Math.cos(an),y+r0*Math.sin(an));c.lineTo(x+(r0+L)*Math.cos(an),y+(r0+L)*Math.sin(an))}c.strokeStyle='rgba('+GOLD2+','+(.82*a).toFixed(3)+')';c.lineWidth=.65;c.stroke()}
   else if(q.i===1){r=11.5*k;c.save();c.translate(x,y);c.rotate(q.ang);c.globalAlpha=Math.max(a,.85);c.fillStyle='#FFFDF6';disc(c,0,0,r);c.save();dark(c,r,AS.illum);c.rotate(-q.ang+.82);c.beginPath();for(var u=-r;u<=r;u+=1.8*k){c.moveTo(u,-r);c.lineTo(u,r)}c.strokeStyle='rgba('+INK+',.6)';c.lineWidth=.55;c.stroke();c.restore();
    c.strokeStyle='rgba('+INK+',.42)';c.lineWidth=.5;c.beginPath();lit(c,r,AS.illum);c.stroke();c.strokeStyle='rgba('+INK+',.85)';c.lineWidth=.8;ring(c,0,0,r);c.restore()}
   else{r=(2.6+2.6*PSZ[q.i])*k;var ik='rgba('+INK+','+(.85*a).toFixed(3)+')';c.fillStyle='rgba(255,253,246,'+a.toFixed(3)+')';disc(c,x,y,r);c.strokeStyle=ik;c.lineWidth=.75;ring(c,x,y,r);c.lineWidth=.5;c.beginPath();
    if(q.i===5){c.moveTo(x-r*.86,y-r*.36);c.lineTo(x+r*.86,y-r*.36);c.moveTo(x-r*.93,y+r*.3);c.lineTo(x+r*.93,y+r*.3)}
    else if(q.i===4){for(var w=-r;w<=r;w+=1.5*k){var hh=Math.sqrt(Math.max(0,r*r-w*w));c.moveTo(x+w,y-hh);c.lineTo(x+w,y+hh)}}
    else if(q.i===3){c.moveTo(x+r*.25,y-r*.95);c.quadraticCurveTo(x-r*.5,y,x+r*.25,y+r*.95)}
    else if(q.i===7){c.moveTo(x,y-r);c.lineTo(x,y+r)}
    else if(q.i===8){c.moveTo(x+r*.5,y);c.arc(x,y,r*.5,0,TAU)}
    c.stroke();if(q.i===2){c.fillStyle=ik;disc(c,x,y,r)}if(q.i===6)saturn(c,x,y,r,ik,.75)}}},
 /* 2 · les signes : l'astronomie écrite */
 sig:{R:function(i,k){return i===0?12.5*k:i===1?11.5*k:9*k},
  draw:function(c,q,k){var a=q.a,x=q.x,y=q.y;
   if(q.i===0){c.strokeStyle='rgba('+GOLD2+','+a.toFixed(3)+')';c.lineWidth=1.15;ring(c,x,y,8.8*k);c.fillStyle='rgba('+GOLD2+','+a.toFixed(3)+')';disc(c,x,y,1.9*k)}
   else if(q.i===1)glyph(c,AS.phase<180?'☽':'☾',x,y,23*k,'rgba('+INK+','+(.92*Math.max(a,.8)).toFixed(3)+')');
   else glyph(c,GLY[q.i-2],x,y,(q.i>6?15:17)*k,'rgba('+INK+','+(.9*a).toFixed(3)+')')}},
 /* 3 · au pointillé : de petites sphères de poussière, comme le globe */
 pt:{R:function(i,k){return i===0?20*k:i===1?13*k:(4.4+3*PSZ[i])*k},
  draw:function(c,q,k){var s;
   if(q.i===0){s=sprite('ps'+k,74*k,function(x){seed=311;var n,an,r,u;for(n=0;n<760;n++){an=rnd()*TAU;u=rnd();r=12*k*Math.pow(u,.62);x.fillStyle='rgba('+(rnd()<.4?SUNC:GOLD2)+','+(.5+.48*rnd()).toFixed(2)+')';disc(x,r*Math.cos(an),r*Math.sin(an),(.3+.32*rnd())*k)}
     for(n=0;n<560;n++){an=rnd()*TAU;u=rnd();r=(12+23*u*u)*k;x.fillStyle='rgba('+GOLD2+','+(.7*(1-u)*(1-u)+.06).toFixed(2)+')';disc(x,r*Math.cos(an),r*Math.sin(an),(.2+.3*(1-u))*k)}});blit(c,s,q.x,q.y,q.a)}
   else if(q.i===1){var f=Math.round(AS.illum*40)/40;s=sprite('pm'+k+'|'+f,30*k,function(x){seed=97;var r=11.5*k,e=r*(1-2*f),n,an;x.fillStyle='#FFFDF6';disc(x,0,0,r);
     for(n=0;n<1500;n++){an=rnd()*TAU;var rr=r*Math.sqrt(rnd()),px=rr*Math.cos(an),py=rr*Math.sin(an),xt=e*Math.sqrt(Math.max(0,1-py*py/(r*r))),z=rnd(),z2=rnd();if(px>=xt){if(z>.035)continue;x.fillStyle='rgba('+INK+',.24)';disc(x,px,py,.3*k);continue}
      var dp=Math.min(1,(xt-px)/(r*.9));if(z>.3+.7*dp)continue;x.fillStyle='rgba('+INK+','+(.42+.45*z2).toFixed(2)+')';disc(x,px,py,(.26+.2*z2)*k)}
     for(n=0;n<96;n++){an=n*TAU/96;x.fillStyle='rgba('+INK+',.55)';disc(x,r*Math.cos(an),r*Math.sin(an),.3*k)}});blit(c,s,q.x,q.y,Math.max(q.a,.85),q.ang)}
   else{var sz=PSZ[q.i];s=sprite('pp'+q.i+'|'+k,34*k,function(x){seed=41+q.i*17;var r=(2.3+3*sz)*k,n,an,N=Math.round(30+95*sz*sz);for(n=0;n<N;n++){an=rnd()*TAU;var rr=r*Math.pow(rnd(),.6);x.fillStyle='rgba('+(rnd()<.35?SUNC:GOLD2)+','+(.55+.42*rnd()).toFixed(2)+')';disc(x,rr*Math.cos(an),rr*Math.sin(an),(.28+.26*rnd())*k)}
     if(q.i===6){x.rotate(-.42);for(n=0;n<46;n++){an=n*TAU/46+.07*rnd();x.fillStyle='rgba('+GOLD2+',.8)';disc(x,r*2.1*Math.cos(an),r*.62*Math.sin(an),.28*k)}}});blit(c,s,q.x,q.y,q.a)}}},
 /* 4 · le halo : la lumière se pose sur la page */
 halo:{R:function(i,k){return i===0?13.5*k:i===1?11.5*k:(4+1.9*PSZ[i])*k},
  draw:function(c,q,k){var a=q.a,x=q.x,y=q.y,gr;
   if(q.i===0){gr=c.createRadialGradient(x,y,0,x,y,84*k);gr.addColorStop(0,'rgba(228,192,102,'+(.56*a).toFixed(3)+')');gr.addColorStop(.2,'rgba(220,182,90,'+(.24*a).toFixed(3)+')');gr.addColorStop(.52,'rgba(214,176,84,'+(.08*a).toFixed(3)+')');gr.addColorStop(1,'rgba(214,176,84,0)');c.fillStyle=gr;disc(c,x,y,84*k);
    c.fillStyle='rgba(204,165,70,'+a.toFixed(3)+')';disc(c,x,y,6.6*k);c.strokeStyle='rgba('+GOLD+','+(.42*a).toFixed(3)+')';c.lineWidth=.55;ring(c,x,y,20*k);c.strokeStyle='rgba('+GOLD+','+(.2*a).toFixed(3)+')';ring(c,x,y,37*k)}
   else if(q.i===1){gr=c.createRadialGradient(x,y,0,x,y,33*k);gr.addColorStop(0,'rgba(92,98,116,'+(.22*a).toFixed(3)+')');gr.addColorStop(1,'rgba(92,98,116,0)');c.fillStyle=gr;disc(c,x,y,33*k);moonDisc(c,x,y,9.6*k,Math.max(a,.85),q.ang)}
   else{var r=(1.2+1.7*PSZ[q.i])*k;gr=c.createRadialGradient(x,y,0,x,y,r*5.5);gr.addColorStop(0,'rgba(218,180,88,'+(.44*a).toFixed(3)+')');gr.addColorStop(1,'rgba(218,180,88,0)');c.fillStyle=gr;disc(c,x,y,r*5.5);c.fillStyle='rgba('+GOLD2+','+a.toFixed(3)+')';disc(c,x,y,r);if(q.i===6)saturn(c,x,y,r*1.15,'rgba('+GOLD2+','+(.7*a).toFixed(2)+')',.6)}}},
 /* 5 · l'instrument : des repères de visée, reliés au globe */
 ins:{R:function(i,k){return i===0?19*k:i===1?12.5*k:(5+1.8*PSZ[i])*k},
  draw:function(c,q,k,g){var a=q.a,x=q.x,y=q.y,n,r,d=Math.hypot(x-g.cx,y-g.cy)||1,ux=(x-g.cx)/d,uy=(y-g.cy)/d,r1=this.R(q.i,k)+2;
   if(d-r1>g.R+7){c.save();c.setLineDash([1,3.2]);c.strokeStyle='rgba('+INK+','+(.5*a).toFixed(3)+')';c.lineWidth=.7;c.beginPath();c.moveTo(g.cx+ux*(g.R+5),g.cy+uy*(g.R+5));c.lineTo(x-ux*r1,y-uy*r1);c.stroke();c.restore()}
   if(q.i===0){r=10.5*k;c.strokeStyle='rgba('+GOLD2+','+a.toFixed(3)+')';c.lineWidth=1.05;ring(c,x,y,r);c.fillStyle='rgba('+GOLD2+','+a.toFixed(3)+')';disc(c,x,y,1.9*k);c.lineWidth=.75;c.beginPath();for(n=0;n<8;n++){var an=n*TAU/8,L=(n%2?3:6.4)*k,r0=r+3*k;c.moveTo(x+r0*Math.cos(an),y+r0*Math.sin(an));c.lineTo(x+(r0+L)*Math.cos(an),y+(r0+L)*Math.sin(an))}c.stroke()}
   else if(q.i===1){r=10*k;c.save();c.translate(x,y);c.rotate(q.ang);c.globalAlpha=Math.max(a,.85);c.fillStyle='#FFFDF6';disc(c,0,0,r);c.save();dark(c,r,AS.illum);c.fillStyle='rgba('+INK+',.74)';c.fillRect(-r,-r,2*r,2*r);c.restore();c.strokeStyle='rgba('+INK+',.9)';c.lineWidth=.85;ring(c,0,0,r);c.beginPath();c.moveTo(r+2.6*k,0);c.lineTo(r+6.6*k,0);c.stroke();c.restore()}
   else{r=(2.6+1.7*PSZ[q.i])*k;c.fillStyle='rgba(255,253,246,'+a.toFixed(3)+')';disc(c,x,y,r);c.strokeStyle='rgba('+INK+','+(.88*a).toFixed(3)+')';c.lineWidth=.85;ring(c,x,y,r);c.fillStyle='rgba('+INK+','+(.88*a).toFixed(3)+')';disc(c,x,y,.95*k);if(q.i===6)saturn(c,x,y,r,'rgba('+INK+','+(.8*a).toFixed(2)+')',.75)}}},
 /* 6 · en aplats : deux disques francs, sans lueur */
 apl:{R:function(i,k){return i===0?18*k:i===1?13*k:(4+2.5*PSZ[i])*k},
  draw:function(c,q,k){var a=q.a,x=q.x,y=q.y,r;
   if(q.i===0){r=12.5*k;c.fillStyle='rgba(196,158,66,'+a.toFixed(3)+')';disc(c,x,y,r);c.strokeStyle='rgba('+GOLD2+','+(.7*a).toFixed(3)+')';c.lineWidth=.6;ring(c,x,y,r+4.2*k)}
   else if(q.i===1){r=11.5*k;c.save();c.translate(x,y);c.rotate(q.ang);c.globalAlpha=Math.max(a,.88);c.fillStyle='rgba(38,34,30,.86)';disc(c,0,0,r);c.fillStyle='#FFFDF6';c.beginPath();lit(c,r,AS.illum);c.fill();c.strokeStyle='rgba('+INK+',.9)';c.lineWidth=.8;ring(c,0,0,r);c.restore()}
   else{r=(1.8+2.5*PSZ[q.i])*k;var gd=q.i===3||q.i===5||q.i===6;c.fillStyle=gd?'rgba(196,158,66,'+a.toFixed(3)+')':'rgba('+INK+','+(.82*a).toFixed(3)+')';disc(c,x,y,r);if(q.i===6)saturn(c,x,y,r,'rgba('+GOLD2+','+(.9*a).toFixed(2)+')',.85)}}}};

/* série 7 · des dessins nouveaux ; chacun trace le soleil (0), la lune (1) et une planète (2 à 8) */
function moonLit(c,r,f,ang){c.save();c.rotate(ang);c.beginPath();lit(c,r,f);c.restore()}
var PCOL=['','','176,180,188','226,206,150','190,128,86','208,170,98','206,176,104','164,196,204','120,146,196'];
function sph(c,x,y,r,hi,mid,lo,a){var gr=c.createRadialGradient(x-r*.38,y-r*.42,r*.08,x,y,r);gr.addColorStop(0,hi);gr.addColorStop(.55,mid);gr.addColorStop(1,lo);c.globalAlpha=a;c.fillStyle=gr;disc(c,x,y,r);c.globalAlpha=1}
var MTX={};
function moonTex(R,k){var key=R+'|'+k;if(MTX[key])return MTX[key];var S=Math.ceil(2*R+2),cv=document.createElement('canvas'),d=Math.ceil(S*DPR);cv.width=cv.height=d;var x=cv.getContext('2d'),im=x.createImageData(d,d),D=im.data,rr=d/2-DPR;
 var MA=[[-.56,.06,.4,.34],[-.24,.42,.24,.22],[.17,.42,.14,.13],[.33,.13,.17,.15],[.67,.33,.1,.08],[.55,-.12,.13,.12],[.37,-.3,.08,.08],[-.16,-.39,.16,.12],[-.46,-.43,.09,.08],[.02,.72,.34,.06],[-.05,.05,.09,.08]];
 for(var j=0;j<d;j++)for(var i=0;i<d;i++){var u=(i+.5-d/2)/rr,v=-(j+.5-d/2)/rr,q=u*u+v*v,o=(j*d+i)*4;if(q>1){D[o+3]=0;continue}var w=Math.sqrt(1-q),n=fbm(u*5+3.1,v*5+7.7),m=0;
  for(var t=0;t<MA.length;t++){var a=MA[t],du=(u-a[0])/a[2],dv=(v-a[1])/a[3];m=Math.max(m,1-sm(.45,1.35,Math.sqrt(du*du+dv*dv)+(n-.5)*.42))}
  var b=216+22*(n-.5)-36*m,ld=.8+.2*w;b*=ld;D[o]=Math.min(255,b*1.0);D[o+1]=Math.min(255,b*.985);D[o+2]=Math.min(255,b*.95);D[o+3]=255*Math.min(1,(1-q)*60)}
 x.putImageData(im,0,0);return MTX[key]={c:cv,S:S}}
DES.perle={R:function(i,k){return i===0?11*k:i===1?10*k:(3.2+2.2*PSZ[i])*k},
 draw:function(c,q,k){var a=q.a,x=q.x,y=q.y,r,gr;
  if(q.i===0){r=8.6*k;gr=c.createRadialGradient(x,y,r*.6,x,y,r*4.6);gr.addColorStop(0,'rgba(222,186,98,'+(.3*a).toFixed(3)+')');gr.addColorStop(1,'rgba(222,186,98,0)');c.fillStyle=gr;disc(c,x,y,r*4.6);
   sph(c,x,y,r,'#F6E7B8','#CFA552','#8A6526',a);c.fillStyle='rgba(255,252,240,'+(.8*a).toFixed(3)+')';disc(c,x-r*.4,y-r*.44,r*.17)}
  else if(q.i===1){r=8*k;c.save();c.translate(x,y);c.globalAlpha=Math.max(a,.88);gr=c.createRadialGradient(0,0,r*.5,0,0,r*3.2);gr.addColorStop(0,'rgba(150,158,172,.16)');gr.addColorStop(1,'rgba(150,158,172,0)');c.fillStyle=gr;disc(c,0,0,r*3.2);
   sph(c,0,0,r,'rgba(150,158,172,.62)','rgba(118,126,140,.62)','rgba(86,92,106,.66)',1);
   c.save();moonLit(c,r,AS.illum,q.ang);c.clip();sph(c,0,0,r,'#FFFFFF','#E3E6EB','#A3AAB6',1);c.restore();
   c.fillStyle='rgba(255,255,255,.75)';disc(c,-r*.38,-r*.42,r*.14);c.restore()}
  else{r=(1.7+2*PSZ[q.i])*k;var col=PCOL[q.i];sph(c,x,y,r,'rgba(255,253,246,'+a+')','rgba('+col+','+a+')','rgba('+GOLD2+','+a+')',1);if(q.i===6)saturn(c,x,y,r,'rgba('+GOLD2+','+(.75*a).toFixed(2)+')',.55)}}};
DES.fil={R:function(i,k){return i===0?23*k:i===1?10.5*k:(3.6+1.8*PSZ[i])*k},
 draw:function(c,q,k){var a=q.a,x=q.x,y=q.y,r,n,t=performance.now()/1000;
  if(q.i===0){r=7.6*k;var gr=c.createRadialGradient(x,y,0,x,y,r*1.9);gr.addColorStop(0,'rgba(232,200,120,'+(.34*a).toFixed(3)+')');gr.addColorStop(1,'rgba(232,200,120,0)');c.fillStyle=gr;disc(c,x,y,r*1.9);
   c.strokeStyle='rgba('+GOLD2+','+(.95*a).toFixed(3)+')';c.lineWidth=.9;ring(c,x,y,r);c.fillStyle='rgba('+GOLD2+','+(.9*a).toFixed(3)+')';disc(c,x,y,1.5*k);
   var b=.86+.14*Math.sin(t*.9),rot=t*TAU/140;
   for(n=0;n<16;n++){var an=rot+n*TAU/16,L=(n%2?6.5:13)*k*(n%2?1:b),r0=r+3.4*k,ax=x+r0*Math.cos(an),ay=y+r0*Math.sin(an),bx=x+(r0+L)*Math.cos(an),by=y+(r0+L)*Math.sin(an),lg=c.createLinearGradient(ax,ay,bx,by);
    lg.addColorStop(0,'rgba('+GOLD2+','+(.9*a).toFixed(3)+')');lg.addColorStop(1,'rgba('+GOLD2+',0)');c.strokeStyle=lg;c.lineWidth=.7;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()}}
  else if(q.i===1){r=8.2*k;c.save();c.translate(x,y);c.globalAlpha=Math.max(a,.9);c.fillStyle='rgba(126,134,148,.3)';disc(c,0,0,r);c.save();moonLit(c,r,AS.illum,q.ang);c.fillStyle='rgba(255,255,255,.96)';c.fill();c.restore();
   c.strokeStyle='rgba(116,124,136,.85)';c.lineWidth=.75;ring(c,0,0,r);c.restore()}
  else{r=(1.8+1.5*PSZ[q.i])*k;var gd=q.i===3||q.i===5||q.i===6,cl=gd?GOLD2:'126,134,146';c.strokeStyle='rgba('+cl+','+(.9*a).toFixed(3)+')';c.lineWidth=.75;ring(c,x,y,r);c.fillStyle='rgba('+cl+','+(.9*a).toFixed(3)+')';disc(c,x,y,.85*k);if(q.i===6)saturn(c,x,y,r,'rgba('+cl+','+(.8*a).toFixed(2)+')',.55)}}};
DES.vrai={R:function(i,k){return i===0?13*k:i===1?12*k:(3+2*PSZ[i])*k},
 draw:function(c,q,k){var a=q.a,x=q.x,y=q.y,r,gr;
  if(q.i===0){r=8.8*k;gr=c.createRadialGradient(x,y,r*.9,x,y,r*5.2);gr.addColorStop(0,'rgba(248,214,128,'+(.5*a).toFixed(3)+')');gr.addColorStop(.25,'rgba(240,196,104,'+(.16*a).toFixed(3)+')');gr.addColorStop(1,'rgba(240,196,104,0)');c.fillStyle=gr;disc(c,x,y,r*5.2);
   gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,248,222,'+a.toFixed(3)+')');gr.addColorStop(.62,'rgba(252,226,150,'+a.toFixed(3)+')');gr.addColorStop(1,'rgba(226,160,64,'+a.toFixed(3)+')');c.fillStyle=gr;disc(c,x,y,r)}
  else if(q.i===1){r=10.4*k;var T=moonTex(r,k);c.save();c.translate(x,y);c.globalAlpha=Math.max(a,.92);c.drawImage(T.c,-T.S/2,-T.S/2,T.S,T.S);
   c.save();c.beginPath();c.rect(-r-2,-r-2,2*r+4,2*r+4);c.rotate(q.ang);c.moveTo(0,-r);lit(c,r,AS.illum);c.rotate(-q.ang);c.clip('evenodd');c.fillStyle='rgba(240,235,226,.9)';disc(c,0,0,r+.6);c.restore();
   c.strokeStyle='rgba(110,116,128,.28)';c.lineWidth=.5;ring(c,0,0,r);c.restore()}
  else{r=(1.6+2*PSZ[q.i])*k;var col=PCOL[q.i];sph(c,x,y,r,'rgba(255,250,236,'+a+')','rgba('+col+','+a+')','rgba(92,82,70,'+(.8*a)+')',1);
   if(q.i===5){c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();c.strokeStyle='rgba(150,112,70,'+(.5*a).toFixed(3)+')';c.lineWidth=.6;for(var b=-2;b<=2;b++){c.beginPath();c.moveTo(x-r,y+b*r*.32);c.lineTo(x+r,y+b*r*.32);c.stroke()}c.restore()}
   if(q.i===6)saturn(c,x,y,r,'rgba(170,140,90,'+(.8*a).toFixed(2)+')',.7)}}};
/* la sphère armillaire : un cercle gradué autour du globe, où le soleil, la lune et les planètes se posent */
var ARM=0;
function armR(g){var R=g.R*1.2,pad=g.sm?14:20;R=Math.min(R,g.cy-pad,g.H-g.cy-pad+6,g.W-g.cx-pad,g.cx-pad);return Math.max(g.R+16,R)}
DES.arm={R:function(i,k){return i===0?9*k:i===1?8.5*k:(3+1.4*PSZ[i])*k},
 pre:function(c,g,L,k){var R=armR(g),n,an;ARM=R;c.save();
  /* la ligne de l'heure et les boutons restent nets : le cercle passe derrière eux sans les toucher */
  c.beginPath();c.rect(-g.mx,-g.my,g.W+g.mx+g.mr,g.H+2*g.my);KEEP.forEach(function(q){c.rect(q[0]-4,q[1]-4,q[2]-q[0]+8,q[3]-q[1]+8)});c.clip('evenodd');
  c.strokeStyle='rgba('+GOLD2+',.55)';c.lineWidth=.55;ring(c,g.cx,g.cy,R);ring(c,g.cx,g.cy,R+5.5);
  c.beginPath();for(n=0;n<180;n++){an=n*TAU/180;var tl=n%15===0?5.5:n%5===0?3.6:1.8;c.moveTo(g.cx+R*Math.cos(an),g.cy+R*Math.sin(an));c.lineTo(g.cx+(R+tl)*Math.cos(an),g.cy+(R+tl)*Math.sin(an))}
  c.strokeStyle='rgba('+GOLD2+',.5)';c.lineWidth=.45;c.stroke();
  c.beginPath();for(n=0;n<12;n++){an=n*TAU/12;c.moveTo(g.cx+(R+5.5)*Math.cos(an),g.cy+(R+5.5)*Math.sin(an));c.lineTo(g.cx+(R+11)*Math.cos(an),g.cy+(R+11)*Math.sin(an))}c.strokeStyle='rgba('+GOLD2+',.6)';c.lineWidth=.55;c.stroke();c.restore();
  L.forEach(function(q){var th=Math.atan2(q.y-g.cy,q.x-g.cx);q.x=g.cx+(R+2.75)*Math.cos(th);q.y=g.cy+(R+2.75)*Math.sin(th);q.rho=R+2.75})},
 draw:function(c,q,k){var a=Math.max(q.a,.9),x=q.x,y=q.y,r;
  if(q.i===0){r=5.2*k;c.fillStyle='rgba(249,246,239,1)';disc(c,x,y,r+3.4*k);sph(c,x,y,r,'#F4E2AE','#CFA552','#8E6A27',a);c.strokeStyle='rgba('+GOLD2+','+(.85*a).toFixed(3)+')';c.lineWidth=.6;ring(c,x,y,r+2.6*k)}
  else if(q.i===1){r=5*k;c.fillStyle='rgba(249,246,239,1)';disc(c,x,y,r+3.4*k);c.save();c.translate(x,y);c.fillStyle='rgba(120,128,140,.5)';disc(c,0,0,r);c.save();moonLit(c,r,AS.illum,q.ang);c.clip();sph(c,0,0,r,'#FFFFFF','#E2E5EA','#A6ADB8',1);c.restore();c.restore();
   c.strokeStyle='rgba(126,134,146,'+(.85*a).toFixed(3)+')';c.lineWidth=.6;ring(c,x,y,r+2.6*k)}
  else{r=(1.5+1.1*PSZ[q.i])*k;c.fillStyle='rgba(249,246,239,1)';disc(c,x,y,r+2.2*k);c.fillStyle='rgba('+GOLD2+','+a.toFixed(3)+')';disc(c,x,y,r);if(q.i===6)saturn(c,x,y,r,'rgba('+GOLD2+','+(.8*a).toFixed(2)+')',.5)}}};

/* où se pose un astre : autour du globe, dans la direction du lieu où il passe au zénith (retenu) ; ou à sa place dans le ciel */
var KEEP=[];
function keep(){var o=[],t=stage.querySelector('.tools');if(hl.offsetWidth)o.push([foot.offsetLeft-6,foot.offsetTop+hl.offsetTop-12,foot.offsetLeft+hl.offsetWidth+14,stage.clientHeight]);if(t&&t.offsetWidth)o.push([t.offsetLeft-12,t.offsetTop-12,stage.clientWidth,stage.clientHeight]);var zb=window.V21BG==='3'&&stage.querySelector('#mp-czb');if(zb&&zb.offsetWidth){var zr=zb.getBoundingClientRect(),sr=stage.getBoundingClientRect(),zz=stage.offsetWidth?sr.width/stage.offsetWidth:1;o.push([(zr.left-sr.left)/zz-8,(zr.top-sr.top)/zz-10,(zr.right-sr.left)/zz+8,stage.clientHeight])}KEEP=o}
/* un astre ne se pose ni sur la ligne de l'heure ni sur les boutons : il remonte le long de sa direction */
function clear(g,ux,uy,rho,r){for(var n=0;n<KEEP.length;n++){var k=KEEP[n],x=g.cx+ux*rho,y=g.cy+uy*rho;if(x+r>k[0]&&x-r<k[2]&&y+r>k[1]&&uy>.05)rho=Math.max(g.R+12,Math.min(rho,(k[1]-r-g.cy)/uy))}return rho}
function lim(g,ux,uy,rho,pad){if(uy<-.01)rho=Math.min(rho,(g.cy+g.ey-pad)/-uy);if(uy>.01)rho=Math.min(rho,(g.H+g.ey-g.cy-pad)/uy);if(ux>.01)rho=Math.min(rho,(g.W+g.ex-g.cx-pad)/ux);if(ux<-.01)rho=Math.min(rho,(g.cx+g.ex-pad)/-ux);return rho}
function around(g,v,th,br){var h=Math.hypot(v[0],v[1]);if(h<.05)return null;var ux=v[0]/h,uy=-v[1]/h;if(th!=null){ux=Math.cos(th);uy=Math.sin(th)}var pad=Math.max(g.sm?13:19,Math.min(br||0,34)+3),rho=Math.max(lim(g,ux,uy,g.R*(1.16+.17*(1-Math.abs(v[2]))),pad),g.R+12);rho=clear(g,ux,uy,rho,9);
 return {x:g.cx+ux*rho,y:g.cy+uy*rho,th:Math.atan2(uy,ux),rho:rho,a:Math.min(1,(h-.05)/.2)*(v[2]<0?.62:1),back:v[2]<0}}
function skyPos(g,v){if(v[2]>-.02)return null;var h=Math.hypot(v[0],v[1]),rs=KS*h*g.R;if(rs<g.R*1.05)return null;var ux=v[0]/h,uy=-v[1]/h,x=g.cx+ux*rs,y=g.cy+uy*rs,m=g.sm?12:18,a=sm(g.R*1.05,g.R*1.14,rs)*sm(0,m,x-5+g.ex)*sm(0,m,g.W+g.ex-5-x)*sm(0,m,y-5+g.ey)*sm(0,m,g.H+g.ey-5-y);
 for(var n=0;n<KEEP.length;n++){var k=KEEP[n];if(x+9>k[0]&&x-9<k[2]&&y+9>k[1])a=0}if(a<.05)return null;
 return {x:x,y:y,th:Math.atan2(uy,ux),rho:rs,a:a,back:true,sky:true}}
/* la vue en grand (31 décembre) : la terre touche presque le haut et le bas de l'écran ; les astres se répartissent sur ses deux côtés, pas sur la frise ni sur les commandes */
function cotes(g,q){if(!window.__IMM||window.innerWidth<760)return q;var rh=g.R*1.1,s=Math.sin(q.th),c=Math.cos(q.th),b=s>0?Math.asin(Math.max(.2,Math.min(1,(g.H-(c>0?290:104)-g.cy)/rh))):Math.asin(Math.max(.2,Math.min(1,(g.cy-44)/rh))),t=Math.asin(Math.min(1,Math.abs(s)))*b/(Math.PI/2)*(s<0?-1:1);return around(g,q.v,c<0?Math.PI-t:t,0)||q}
/* trop serrés sur l'anneau, les astres s'écartent un peu ; le soleil et la lune ne bougent pas */
function fan(g,L,k){if(L.length<2)return;var D=DES[O.as]||DES.val,it,i;L.sort(function(a,b){return a.th-b.th});
 for(it=0;it<14;it++){var moved=false;for(i=0;i<L.length;i++){var a=L[i],b=L[(i+1)%L.length];if(a===b)continue;var da=b.th-a.th;if(i===L.length-1)da+=TAU;if(L.length===2&&da>Math.PI)continue;
   var rr=(a.rho+b.rho)/2,need=(Math.min(D.R(a.i,k),24*k)+Math.min(D.R(b.i,k),24*k)+11*k)/rr;if(da>=need)continue;var ex=(need-da),fa=a.i<2?0:b.i<2?1:.5,fb=1-fa;if(a.i<2&&b.i<2){fa=fb=.5}a.th-=ex*fa;b.th+=ex*fb;moved=true}if(!moved)break}
 L.forEach(function(q){if(q.i<2&&q.th0===q.th)return;var n=around(g,q.v,q.th,D.R(q.i,k));if(n){q.x=n.x;q.y=n.y;q.rho=n.rho}})}
var NOW=[];
function bodies(g){var L=[],k=g.sm?.82:1,DD=DES[O.as]||DES.val;if(!AS)return L;
 BOD.forEach(function(n,i){if(i>1&&O.pn!=='oui')return;var e=AS.b[n],v=pj(g,e.lat,e.lon),q=O.pl==='ciel'?skyPos(g,v):around(g,v,null,DD.R(i,k));if(!q)return;if(O.pl!=='ciel'){q.v=v;q=cotes(g,q)}q.i=i;q.n=n;q.v=v;q.th0=q.th;q.k=e.k;L.push(q)});
 if(O.pl!=='ciel')fan(g,L,k);
 var s=null,sv=pj(g,AS.b.Sun.lat,AS.b.Sun.lon);L.forEach(function(q){if(q.i===0)s=q});L.forEach(function(q){q.ang=q.i!==1?0:O.pl!=='ciel'&&s?Math.atan2(s.y-q.y,s.x-q.x):Math.atan2(-(sv[1]-q.v[1]),sv[0]-q.v[0])});
 L.sort(function(a,b){return a.i-b.i});return L}
function bname(q){var t=T();return q.i===0?t.sun:q.i===1?t.moon:t.pln[q.i-2]}
/* la constellation où se trouve l'astre, dite en toutes lettres */
var KFR={Ari:'dans le Bélier',Tau:'dans le Taureau',Gem:'dans les Gémeaux',Cnc:'dans le Cancer',Leo:'dans le Lion',Vir:'dans la Vierge',Lib:'dans la Balance',Sco:'dans le Scorpion',Oph:'dans Ophiuchus',Sgr:'dans le Sagittaire',Cap:'dans le Capricorne',Aqr:'dans le Verseau',Psc:'dans les Poissons',Cet:'dans la Baleine',Ori:'dans Orion',Aur:'dans le Cocher',Sex:'dans le Sextant',Crv:'dans le Corbeau',Crt:'dans la Coupe',Hya:'dans l’Hydre',Sct:'dans l’Écu',Peg:'dans Pégase',CMi:'dans le Petit Chien',Ser:'dans le Serpent'};
function inCons(q){return LG==='fr'&&KFR[q.k]||''}
function subW(c,t){c.font='italic 400 12.5px "EB Garamond",serif';return c.measureText(t).width+2}
function names(c,g,L,k){if(O.nm==='non')return;var D=DES[O.as]||DES.val,occ=ZR.concat(KEEP);L.forEach(function(q){var r=Math.min(D.R(q.i,k),14*k)+2;occ.push([q.x-r,q.y-r,q.x+r,q.y+r])});
 L.forEach(function(q){var t=bname(q),sub=window.V21BG==='3'&&window.innerWidth>=760&&q.i<2&&window.V21SK?(q.i?V21SK.moon:V21SK.sun):O.nm==='cons'?inCons(q):'',w=capsW(c,t,7),w2=sub?subW(c,sub):0,W=Math.max(w,w2),hh=sub?23:9,r=D.R(q.i,k),vy=q.y>g.cy?1:-1,vx=q.x>g.cx?1:-1;
  var dv=r+11+(hh-9)/2,dh=r+9,dd=r*.72+6,de=r*.72+5+hh/2,cand=[[q.x,q.y+vy*dv,'center'],[q.x+vx*dh,q.y,vx>0?'left':'right'],[q.x,q.y-vy*dv,'center'],[q.x-vx*dh,q.y,vx>0?'right':'left'],[q.x+vx*dd,q.y+vy*de,vx>0?'left':'right'],[q.x+vx*dd,q.y-vy*de,vx>0?'left':'right'],[q.x-vx*dd,q.y+vy*de,vx>0?'right':'left'],[q.x-vx*dd,q.y-vy*de,vx>0?'right':'left']];
  if(sub&&window.V21BG==='3'){[0,7,14,22,31,42].forEach(function(e){[vy,-vy].forEach(function(s2){[q.x,Math.max(W/2+6,Math.min(g.W-W/2-6,q.x)),q.x+vx*W*.35].forEach(function(x2){cand.push([x2,q.y+s2*(dv+e),'center'])})})})}
  for(var i=0;i<cand.length;i++){var p=cand[i],x0=p[2]==='center'?p[0]-W/2:p[2]==='left'?p[0]:p[0]-W,x1=x0+W,y0=p[1]-hh/2,y1=p[1]+hh/2;if(x0<5||x1>g.W-5||y0<5||y1>g.H-5)continue;
   var mx=Math.max(x0,Math.min(g.cx,x1)),my=Math.max(y0,Math.min(g.cy,y1));if(Math.hypot(mx-g.cx,my-g.cy)<g.R+3)continue;var ok=true;
   for(var j=0;j<occ.length;j++){var o=occ[j];if(o._q===q)continue;if(x0<o[2]&&x1>o[0]&&y0<o[3]&&y1>o[1]){var own=Math.abs((o[0]+o[2])/2-q.x)<.01&&Math.abs((o[1]+o[3])/2-q.y)<.01;if(!own){ok=false;break}}}
   if(!ok)continue;var al=q.i<2?.74:.7*Math.max(.7,q.a);caps(c,t,p[0],sub?p[1]-6.5:p[1],p[2],7,al);
   if(sub){c.font='italic 400 12.5px "EB Garamond",serif';c.textAlign=p[2];c.textBaseline='middle';c.fillStyle='rgba(86,76,66,'+Math.max(.75,q.a).toFixed(2)+')';if(window.V21BG){c.save();c.strokeStyle='rgba(245,240,230,.92)';c.lineWidth=5;c.lineJoin='round';c.strokeText(sub,p[0],p[1]+6);c.restore()}c.fillText(sub,p[0],p[1]+6)}
   occ.push([x0-2,y0-1,x1+2,y1+1]);break}})}
var PAP={ray:[10,11.5,1],sig:[0,0,0],pt:[0,0,0],halo:[6.6,9.6,0],ins:[10.5,10,1],apl:[12.5,11.5,1],perle:[8.6,8,1],fil:[7.6,8.2,1],vrai:[8.8,10.4,1],arm:[0,0,0]};
function lights(c,g,L){var k=g.sm?.82:1,D=DES[O.as]||DES.val,nw=O.as!=='val',pp=PAP[O.as];NOW=L;if(D.pre)D.pre(c,g,L,k);
 for(var i=L.length-1;i>=0;i--){var q=L[i];if(nw&&O.pl!=='ciel')q.a=Math.max(q.a,q.i<2?.92:.8);
  if(pp){var pr=q.i===0?pp[0]*k:q.i===1?pp[1]*k:0;if(pr){c.fillStyle='rgba(249,246,239,'+q.a.toFixed(2)+')';disc(c,q.x,q.y,pr+1.2)}}
  D.draw(c,q,k,g)}names(c,g,L,k)}

/* au survol d'un astre : sa fiche, avec la constellation où il se trouve et son heure au lieu choisi */
function hfmt(d,tz){try{var s=new Intl.DateTimeFormat(LG==='fr'?'fr-FR':LG==='it'?'it-IT':LG==='zh'?'zh-CN':'en-GB',{hour:LG==='fr'?'numeric':'2-digit',minute:'2-digit',hour12:false,timeZone:tz}).format(d);return LG==='fr'?s.replace(':','\u00a0h\u00a0'):s}catch(e){return ''}}
var fiK='';
function ficheShow(q){if(!q){if(fiK){fiK='';fiche.classList.remove('on')}return}var p=PL[cur()],key=q.n+'|'+p.k+'|'+LG;if(key!==fiK){fiK=key;var A=window.Astronomy,l2='',l3='';
  try{var ob=new A.Observer(p.lat,p.lon,0),now=new Date(),eq=A.Equator(q.n,now,ob,true,true),hz=A.Horizon(now,ob,eq.ra,eq.dec,'normal'),up=hz.altitude>0,ev=A.SearchRiseSet(q.n,ob,up?-1:1,now,1.6);
   l2=(inCons(q)||'').replace(/^d/,'D');l3=(up?'Au-dessus de l’horizon':'Sous l’horizon')+' à '+p.n+(ev?', '+(up?'se couche à ':'se lève à ')+hfmt(ev.date,TZ[p.k]):'')+'.'}catch(e){}
  fiche.innerHTML='<b>'+bname(q)+'</b>'+(l2?'<em>'+l2+'.</em>':'')+(l3?'<span>'+l3+'</span>':'')}
 var W=stage.clientWidth,left=q.x>W/2;fiche.style.left=left?'':Math.round(q.x+16)+'px';fiche.style.right=left?Math.round(W-q.x+16)+'px':'';fiche.style.top=Math.round(Math.max(8,Math.min(stage.clientHeight-86,q.y-22)))+'px';fiche.classList.add('on')}
stage.addEventListener('pointermove',function(e){if(O.sv!=='fiche'||e.pointerType==='touch'){ficheShow(null);return}var r=stage.getBoundingClientRect(),z=stage.offsetWidth?r.width/stage.offsetWidth:1,x=(e.clientX-r.left)/z,y=(e.clientY-r.top)/z,best=null,bd=18;
 NOW.forEach(function(q){var d=Math.hypot(q.x-x,q.y-y);if(d<bd){bd=d;best=q}});ficheShow(best)});
stage.addEventListener('pointerleave',function(){ficheShow(null)});

/* ——— jour et nuit sur la sphère : voile de nuit ——— */
var NN=112,NC=document.createElement('canvas');NC.width=NC.height=NN;var nX=NC.getContext('2d'),nI=nX.createImageData(NN,NN);
function night(c,g){if(!AS)return;var s=pj(g,AS.b.Sun.lat,AS.b.Sun.lon),hN=NN/2,d=nI.data;
 for(var j=0;j<NN;j++)for(var i=0;i<NN;i++){var u=(i+.5)/hN-1,v=1-(j+.5)/hN,rr=u*u+v*v,k=(j*NN+i)*4;if(rr>1){d[k+3]=0;continue}var w=Math.sqrt(1-rr),dt=u*s[0]+v*s[1]+w*s[2],n=1-sm(-.3,.05,dt);d[k]=26;d[k+1]=46;d[k+2]=124;d[k+3]=Math.round(255*.27*n)}
 nX.putImageData(nI,0,0);c.save();c.beginPath();c.arc(g.cx,g.cy,g.R-.8,0,TAU);c.clip();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(NC,g.cx-g.R,g.cy-g.R,2*g.R,2*g.R);c.restore()}

/* ——— l'heure du lieu ——— */
var TZ={la:'America/Los_Angeles',kc:'America/Chicago',ny:'America/New_York',co:'America/Bogota',bz:'Africa/Casablanca',lo:'Europe/London',pa:'Europe/Paris',ge:'Europe/Zurich',ki:'Africa/Johannesburg',bw:'Africa/Gaborone',su:'Europe/Moscow',pt:'Asia/Kolkata',mo:'Asia/Yangon',ar:'Australia/Perth',jp:'Asia/Tokyo',go:'Asia/Kolkata',va:'Europe/Sofia',ur:'Asia/Baghdad',lx:'Africa/Cairo',ra:'Asia/Colombo',cp:'Australia/Adelaide',lu:'Africa/Windhoek',sp:'Europe/Moscow',di:'America/Sao_Paulo',wa:'America/New_York',mi:'Asia/Yakutsk',oa:'America/Mexico_City',bl:'Africa/Johannesburg',fl:'Europe/Rome',tl:'Europe/London',de:'Asia/Kolkata',pf:'Europe/Berlin',ve:'Europe/Paris',io:'Europe/Berlin',ho:'Africa/Johannesburg',ro:'Europe/Rome',pv:'Europe/Paris',to:'Asia/Tokyo',cu:'Africa/Johannesburg',am:'Europe/Amsterdam',ph:'America/New_York',si:'America/Lima',kra:'Europe/Zagreb',avi:'Europe/Madrid',skh:'Asia/Jerusalem',taf:'Africa/Casablanca',arc:'Europe/Paris',meh:'Asia/Karachi',sar:'Asia/Kabul',lia:'Asia/Shanghai',hot:'Asia/Shanghai',tro:'Europe/Istanbul',ser:'Africa/Cairo',lah:'Africa/Cairo',dah:'Africa/Cairo',mal:'Europe/Athens',myc:'Europe/Athens',the:'Africa/Cairo',tan:'Africa/Cairo',nim:'Asia/Baghdad',cer:'Europe/Rome',sad:'Europe/Istanbul',vix:'Europe/Paris',iss:'Asia/Almaty',tol:'Europe/Kiev',ver:'Europe/Athens',ath:'Europe/Athens',wad:'Africa/Cairo',zab:'Africa/Cairo',man:'Asia/Shanghai',nic:'Asia/Tehran',ale:'Africa/Cairo',mer:'Africa/Khartoum',til:'Asia/Kabul',rpl:'Europe/Rome',gye:'Asia/Seoul',rav:'Europe/Rome',sut:'Europe/London',gua:'Europe/Madrid',sta:'Europe/London',pal:'America/Mexico_City',bet:'Europe/Dublin',nar:'Asia/Tokyo',igb:'Africa/Lagos',con:'Europe/Paris',cha:'America/Denver',ang:'Europe/Paris',sdn:'Europe/Paris',pas:'America/Bogota',map:'Africa/Johannesburg',mur:'Europe/Rome',lgh:'Europe/London',anv:'Europe/Brussels',cub:'America/Caracas',gap:'Europe/Paris',caj:'America/Lima',pne:'Europe/Paris',gnc:'Europe/Zurich',pra:'Europe/Prague',agr:'Asia/Kolkata',p68:'Europe/Paris',kum:'Africa/Accra',p17:'Europe/Paris',rei:'Europe/Paris',jai:'Asia/Kolkata',ist:'Europe/Istanbul',tsa:'Europe/Moscow',mos:'Europe/Moscow',lav:'Europe/Paris',bir:'Europe/London',p80:'Europe/Paris',hpa:'Asia/Yangon',ndm:'Europe/Paris',tdg:'Europe/Rome',grz:'Europe/Vienna',rca:'Europe/Rome',eka:'Asia/Yekaterinburg',p47:'Europe/Paris',lhr:'Asia/Karachi',whi:'Europe/London',kbh:'Africa/Johannesburg',kas:'Asia/Kolkata',nyt:'America/New_York',v93:'Europe/Paris',jag:'Africa/Johannesburg',r99:'Europe/Paris',p00:'Europe/Paris',inf:'Europe/Paris',vie:'Europe/Vienna',cop:'Europe/Copenhagen',v06:'Europe/Paris',d11:'Asia/Kolkata',chs:'Europe/London',nyk:'America/New_York',fif:'America/New_York',r17:'Europe/Paris',tlk:'Europe/London',pdj:'Europe/Paris',p25:'Europe/Paris',v28:'Europe/Paris',fsh:'Europe/Paris',v33:'Europe/Paris',luc:'Europe/Zurich',sch:'America/New_York',teh:'Asia/Tehran',v68:'Europe/Paris',jwa:'Africa/Gaborone',g87:'Europe/Zurich'};
function cur(){var li=DOC.querySelectorAll('#idx li');for(var i=0;i<li.length;i++)if(li[i].className==='on')return i;return 43}
var RS={};
function riseSet(p,day){var k=p.k+(day?'d':'n')+LG+Math.floor(Date.now()/3e5);if(k in RS)return RS[k];var out='';try{var A=window.Astronomy,t=A.SearchRiseSet('Sun',new A.Observer(p.lat,p.lon,0),day?-1:1,new Date(),1.5);if(t)out=hfmt(t.date,TZ[p.k])}catch(e){}RS[k]=out;return out}
function phaseName(){var a=AS.phase,P=T().ph;return a<7||a>353?P[0]:a<83?P[1]:a<97?P[2]:a<173?P[3]:a<187?P[4]:a<263?P[5]:a<277?P[6]:P[7]}
function local(p){var st='';if(AS){var a=p.lat*D2R,b=AS.b.Sun.lat*D2R,dl=((p.lon-AS.b.Sun.lon)%360+540)%360-180,alt=Math.asin(Math.sin(a)*Math.sin(b)+Math.cos(a)*Math.cos(b)*Math.cos(dl*D2R))/D2R;st=alt>-.83?'jour':alt>-6?(dl<0?'aube':'soir'):'nuit'}return {h:hfmt(new Date(),TZ[p.k]),st:st}}
function dot(st){return '<i class="'+(st==='jour'?'j':st==='nuit'?'n':'c')+'"></i>'}
/* 259 · l'almanach : deux colonnes séparées d'un filet d'or, le soleil et ses heures, la lune dessinée et sa phase */
var ALM={fr:['Soleil','lever','coucher','Lune'],en:['Sun','sunrise','sunset','Moon'],it:['Sole','alba','tramonto','Luna'],zh:['太阳','日出','日落','月亮']};
function sunRS(p){var k=p.k+'rs'+Math.floor(Date.now()/3e5);if(k in RS)return RS[k];var o=['',''];try{var A=window.Astronomy,ob=new A.Observer(p.lat,p.lon,0),t0=new Date(Date.now()-14*36e5),r=A.SearchRiseSet('Sun',ob,1,t0,1.5),z=r?A.SearchRiseSet('Sun',ob,-1,r.date,1.2):null;if(r)o[0]=hfmt(r.date,TZ[p.k]);if(z)o[1]=hfmt(z.date,TZ[p.k])}catch(e){}RS[k]=o;return o}
function moonSvg(){if(!AS)return '';var a=AS.phase*D2R,c=Math.cos(a),R=9,w=Math.abs(c)*R,wax=AS.phase<180,lit='#E9E1CF',dk='rgba(38,34,30,.62)';
 var d='M10 1 A9 9 0 0 '+(wax?1:0)+' 10 19 A'+w.toFixed(2)+' 9 0 0 '+((c>0)===wax?0:1)+' 10 1Z';
 return '<svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="'+dk+'"/><path d="'+d+'" fill="'+lit+'"/><circle cx="10" cy="10" r="9" fill="none" stroke="rgba(134,102,40,.7)" stroke-width=".6"/></svg>'}
function alma(p,l,t){var a=ALM[LG]||ALM.en,rs=sunRS(p);if(window.V21AL){hl.classList.add('alm');window.V21AL(hl,{n:p.n,co:coords(p),h:l.h,st:l.st,sl:t.st[l.st],a:a,rs:rs,moon:moonSvg(),ph:AS?phaseName():''});return}var h='<span class="al-h">'+dot(l.st)+'<b></b></span><span class="al-c al-s"><em>'+a[0]+'</em><span>'+a[1]+' <b>'+rs[0]+'</b></span><span>'+a[2]+' <b>'+rs[1]+'</b></span></span><i class="al-f"></i><span class="al-c al-m"><em>'+a[3]+'</em>'+moonSvg()+'<span class="al-p"></span></span>';
 hl.classList.add('alm');hl.innerHTML=h;hl.querySelector('.al-h b').textContent=p.n+' · '+l.h+' · '+t.st[l.st];if(AS)hl.querySelector('.al-p').textContent=phaseName()}
function hour(){var p=PL[cur()],l=local(p),t=T();hl.style.display=l.st?'':'none';
 if(l.st)alma(p,l,t);keep();
 var ct=nc.querySelector('.cot');if(ct&&l.st){ct.innerHTML=dot(l.st)+'<span></span>';ct.lastChild.textContent=l.h+t.sep+t.st[l.st]}}

/* les constellations à l'approche de la souris : celle qui est la plus proche s'éclaire, les autres restent devinées */
var CMK='';
function cmStep(g){var best=-1,bd=150;CMS.forEach(function(q,k){if(!q[2])return;var d=Math.hypot(q[0]/q[2]-CMX,q[1]/q[2]-CMY);if(d<bd){bd=d;best=k}});
 var ch='';CMA.forEach(function(v,k){var tgt=k===best?1:.2,nv=v+(tgt-v)*.09;if(Math.abs(tgt-nv)<.004)nv=tgt;CMA[k]=nv;ch+=Math.round(nv*60)+','});CMK=ch}
stage.addEventListener('pointermove',function(e){var r=stage.getBoundingClientRect(),z=stage.offsetWidth?r.width/stage.offsetWidth:1;CMX=(e.clientX-r.left)/z;CMY=(e.clientY-r.top)/z});
stage.addEventListener('pointerleave',function(){CMX=CMY=-1e4});

/* ——— la boucle ——— */
var SK=document.createElement('canvas'),skK='',kF='',t0=performance.now(),vis=true;
function size(c,g,big){var ex=big?g.mx+g.mr:0,ey=big?2*g.my:0,w=Math.round((g.W+ex)*DPR),h=Math.round((g.H+ey)*DPR);if(c.width!==w||c.height!==h){c.width=w;c.height=h;kF='';skK='';if(big&&c.style){c.style.left=-g.mx+'px';c.style.top=-g.my+'px';c.style.width='calc(100% + '+ex+'px)';c.style.height='calc(100% + '+ey+'px)'}}}
function frame(now){requestAnimationFrame(frame);if(!vis||!stage.isConnected)return;var g=geom();if(!g.W)return;var T_=(now-t0)/1000;if(!AS||now-asT>15000){AS=astro()||AS;asT=now;hour()}
 size(cB,g,1);size(cF,g);size(SK,g,1);var EW=g.W+g.mx+g.mr,EH=g.H+2*g.my;var c=xB,L=bodies(g);
 TT=T_;if(O.cm==='oui')cmStep(g);var k1=g.key+'|'+LG+'|'+(AS?AS.n:0)+'|'+O.as+O.pn+O.pl+O.cs+O.cm+O.cn+O.cg+O.tw+(O.tw==='oui'?Math.floor(T_*10):'')+(O.cm==='oui'?CMK:'');if(k1!==skK){skK=k1;var x=SK.getContext('2d');x.setTransform(DPR,0,0,DPR,g.mx*DPR,g.my*DPR);x.clearRect(-g.mx,-g.my,EW,EH);milky(x,g);trueStars(x,g);consts(x,g,L)}
 var k2=g.key+'|'+(AS?AS.n:0);if(k2!==kF){kF=k2;xF.setTransform(DPR,0,0,DPR,0,0);xF.clearRect(0,0,g.W,g.H);night(xF,g)}
 c.setTransform(DPR,0,0,DPR,g.mx*DPR,g.my*DPR);c.clearRect(-g.mx,-g.my,EW,EH);c.drawImage(SK,-g.mx,-g.my,EW,EH);if(O.co!=='non')comets(c,g,T_);
 c.save();c.globalCompositeOperation='destination-in';c.drawImage(mask(g),-g.mx,-g.my,EW,EH);c.restore();
 if(AS)lights(c,g,L);
 c.save();c.globalCompositeOperation='destination-out';var gg=c.createRadialGradient(g.cx,g.cy,g.R*.99,g.cx,g.cy,g.R*1.03);gg.addColorStop(0,'rgba(0,0,0,1)');gg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gg;c.beginPath();c.arc(g.cx,g.cy,g.R*1.03,0,TAU);c.fill();c.restore();if(g.dr&&window.V21BORD)window.V21BORD(cB,g,DPR)}
if(window.IntersectionObserver)new IntersectionObserver(function(en){vis=en[0].isIntersecting},{rootMargin:'200px'}).observe(stage);

/* ——— la fiche du lieu : le lieu, ses coordonnées, l'heure, le texte ; l'essai détaché, au pied de la colonne ——— */
var nc=el('div');nc.id='nc';nc.innerHTML='<p class="nk"></p><h3 class="nn"></h3><div class="nco"></div><p class="nt"></p><a class="nes" href="#atlas"></a>';card.appendChild(nc);
at.dataset.cd='c7';at.dataset.bj='b0';at.dataset.es='e3';
var baseFs='';function cps(src,dst,props){if(!src)return;var cs=getComputedStyle(src);props.forEach(function(p){dst.style[p]=cs[p]})}
function typo(){cps(DOC.querySelector('#card .kick'),nc.querySelector('.nk'),['fontFamily','fontSize','fontWeight','letterSpacing','textTransform','color']);cps(DOC.getElementById('nm'),nc.querySelector('.nn'),['fontFamily','fontWeight','letterSpacing','color','lineHeight','fontStyle']);baseFs=getComputedStyle(DOC.getElementById('nm')).fontSize;cps(DOC.getElementById('tx'),nc.querySelector('.nt'),['fontFamily','fontSize','fontWeight','color','lineHeight'])}
typo();
function p2(n){return (n<10?'0':'')+n}
function dms(v){var a=Math.abs(v),d=Math.floor(a),m=Math.floor((a-d)*60),s=Math.round(((a-d)*60-m)*60);if(s===60){s=0;m++}if(m===60){m=0;d++}return d+'° '+p2(m)+'′ '+p2(s)+'″'}
function coords(p){var la=dms(p.lat),lo=dms(p.lon);if(LG==='zh')return '<span class="cap">'+(p.lat>=0?'北纬 ':'南纬 ')+la+'<i></i>'+(p.lon>=0?'东经 ':'西经 ')+lo+'</span><span class="cot"></span>';
 return '<span class="cap">'+la+' '+(p.lat>=0?'N':'S')+'<i></i>'+lo+' '+(p.lon>=0?'E':T().w)+'</span><span class="cot"></span>'}
function fill(){var i=cur(),p=PL[i],nn=nc.querySelector('.nn'),es=nc.querySelector('.nes');
 nc.querySelector('.nk').textContent=T().kick(PL.length);
 nn.textContent=p.n;nn.style.fontSize=baseFs;var mx=nc.clientWidth-4;if(mx>60&&nn.scrollWidth>mx)nn.style.fontSize=Math.floor(parseFloat(baseFs)*mx/nn.scrollWidth)+'px';
 nc.querySelector('.nco').innerHTML=coords(p);nc.querySelector('.nt').textContent=p.t;
 es.innerHTML='<span class="k">'+T().read+'<b>→</b></span><span class="t3"></span>';es.lastChild.textContent=p.e;
 if(p.s){es.href=(CF.base||'')+'/'+p.s;es.dataset.slug=p.s}es.style.display=p.e?'':'none';hour()}
var tm=0;new MutationObserver(function(){nc.classList.add('sw');clearTimeout(tm);tm=setTimeout(function(){fill();nc.classList.remove('sw')},260)}).observe(DOC.getElementById('nm'),{childList:true,characterData:true,subtree:true});
function refresh(){kF='';skK='';fiK='';fill();keep()}
fill();addEventListener('resize',function(){setTimeout(function(){typo();fill()},200)});
if(document.fonts&&document.fonts.load)document.fonts.load('300 14px "Noto Sans Symbols"','♃').then(function(){},function(){});
window.__sky={O:O,state:function(){return {O:O,AS:AS,now:NOW,lang:LG,arm:ARM}},geom:function(){var g=geom();return {W:g.W,H:g.H,cx:g.cx,cy:g.cy,R:g.R,mx:g.mx,my:g.my,lon0:g.lon0}},set:function(k,v){if(k in O){O[k]=v;SPR={};MTX={};refresh()}},lang:function(l){if(TX[l]){LG=l;RS={};typo();refresh()}},refresh:function(){typo();refresh()}};
requestAnimationFrame(frame);setInterval(hour,20000);
})();
