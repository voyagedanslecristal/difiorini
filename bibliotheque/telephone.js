/* Bibliothèque de recherche au téléphone (23 décembre 2026) : html.tl, posé dans <head> sous 760 px.
   Sous l'accueil, sept dossiers cartonnés à onglet (choix de Laura-Rachel). Un dossier s'ouvre depuis sa place,
   à sa couleur : l'œuvre en planche, les recherches sur une feuille, les dossiers voisins en onglets au pied.
   L'aquarelle se diffuse d'un bijou à l'autre. Retour : bouton, geste ou touche du téléphone, mot Research du menu. */
(function(){
 var H=document.documentElement;if(!H.classList.contains('tl'))return;
 var B=document.body,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,
  IM=['','magie','matieres','bestiaire','motifs','ailleurs','figures','mythes'],
  NB=['','Une','Deux','Trois','Quatre','Cinq','Six','Sept'],
  /* carton (c), dos du dossier (d), encre (e), couleur des liens sur la feuille (a), cadrage de l'œuvre (p, g) */
  CO=[null,
   {c:'#D9C6A0',d:'#BAA988',e:'#2C2112',a:'#80591F',p:'50% 46%'},
   {c:'#9FB0B8',d:'#8A979C',e:'#17222A',a:'#3F6076',p:'50% 30%'},
   {c:'#B4522B',d:'#9B4826',e:'#FFF6E8',a:'#A84720',p:'50% 26%',g:'150%'},
   {c:'#5A7150',d:'#506244',e:'#F8F4E6',a:'#466238',p:'50% 27%'},
   {c:'#27458E',d:'#253D79',e:'#F2EFE6',a:'#27458E',p:'50% 40%',g:'150%'},
   {c:'#7C3527',d:'#6C2F22',e:'#F8EEE0',a:'#7C3527',p:'60% 20%'},
   {c:'#3E2C1A',d:'#382817',e:'#F1E4C6',a:'#6B4E1C',p:'40% 62%'}];
 var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
 var teinte=function(i){var k=CO[i];return '--fc:'+k.c+';--fd:'+k.d+';--fe:'+k.e+';--fa:'+k.a+';--fp:'+k.p+';--fg:'+(k.g||'cover')};
 var image=function(i){return '<span class="tim" style="background-image:url(img/t_'+IM[i]+'.webp)"></span>'};
 /* sans cela, iOS n'applique pas :active au toucher */
 document.addEventListener('touchstart',function(){},{passive:true});

 function init(){
  var X=window.BIB,C=X.C,stage=$('#stage'),hero=$('.pn.hero');

  /* ——— la pile des sept dossiers ——— */
  var sec=document.createElement('section');sec.id='tld';sec.setAttribute('aria-label','Les sept dossiers de recherche');
  sec.innerHTML='<header><h2>Sept dossiers <i>à ouvrir</i></h2><p>Trente et une recherches</p></header><div class="tll">'+C.map(function(c,j){var i=j+1;
   return '<button type="button" class="tch" data-d="'+i+'" style="--j:'+j+';'+teinte(i)+'" aria-label="Ouvrir le dossier '+c.t+', '+NB[c.r.length].toLowerCase()+' recherches"><span class="tdo"></span><span class="ton"><span>'+c.s+'</span></span><span class="tf2"></span><span class="tfe">'+image(i)+'</span><span class="tco"><b>'+c.r.map(function(r){return '<span>'+X.ital(r[0])+'</span>'}).join(' · ')+'</b></span></button>'}).join('')+'</div>';
  hero.after(sec);
  sec.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('[data-d]');if(b)ouvrirDossier(+b.dataset.d)});
  /* les feuilles sortent du dossier quand il arrive à l'écran */
  var fs=$$('.tch',sec);
  if(window.IntersectionObserver&&!RM){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px',threshold:.3});fs.forEach(function(b){io.observe(b)})}
  else fs.forEach(function(b){b.classList.add('vu')});

  /* ——— le dossier ouvert ——— */
  var pan=document.createElement('div');pan.id='tlo';pan.setAttribute('role','dialog');pan.setAttribute('aria-modal','true');pan.setAttribute('aria-hidden','true');
  pan.innerHTML='<div class="tob"><button type="button" class="tlr"><span aria-hidden="true">←</span> Tous les dossiers</button><span class="tln"></span></div><div class="tos"><div class="toc"></div></div><div class="tov"></div>';
  B.appendChild(pan);
  var toc=$('.toc',pan),tov=$('.tov',pan),tos=$('.tos',pan),ouvert=0,tf=0;
  function remplir(i){var c=C[i-1],a=(i+5)%7+1,z=i%7+1;
   pan.style.cssText=teinte(i);pan.setAttribute('aria-label','Dossier '+c.t);$('.tln',pan).textContent='Dossier '+i+' sur 7';
   toc.innerHTML='<figure class="top">'+image(i)+(c.ca?'<figcaption>'+c.ca+'</figcaption>':'')+'</figure><h2>'+X.ital(c.t)+'</h2><p class="tod">'+c.d+'</p>'
    +'<div class="tof"><p class="tok">'+NB[c.r.length]+' recherches</p><ol>'+c.r.map(function(r,k){var ok=X.lue(i,k);
      return '<li>'+(ok?'<button type="button" data-e="'+i+'-'+k+'">':'<div>')+'<b>'+X.ital(r[0])+'</b><em>'+r[1]+'</em>'+(ok?'<u>Lire</u></button>':'<u>À paraître</u></div>')+'</li>'}).join('')+'</ol></div>';
   tov.innerHTML='<button type="button" data-v="'+a+'" style="'+teinte(a)+'"><i aria-hidden="true">←</i><span>'+C[a-1].s+'</span></button><button type="button" data-v="'+z+'" style="'+teinte(z)+'"><span>'+C[z-1].s+'</span><i aria-hidden="true">→</i></button>';
   tos.scrollTop=0}
  /* la place du dossier dans la pile, s'il est à l'écran : le dossier ouvert en part et y retourne */
  function place(i){var b=fs[i-1],r=b.getBoundingClientRect(),h=innerHeight;if(r.bottom<70||r.top>h-70)return 'inset(100% 0 0 0)';
   return 'inset('+Math.max(0,Math.round(r.top+54))+'px 0 '+Math.max(0,Math.round(h-r.bottom))+'px 0)'}
  function coupe(v){pan.style.clipPath=v;pan.style.webkitClipPath=v}
  function montrer(d){if(d===ouvert)return;clearTimeout(tf);pan.classList.remove('arr','dep','sw');
   if(d&&ouvert){ouvert=d;if(RM){remplir(d);return}pan.classList.add('sw');tf=setTimeout(function(){remplir(d);void pan.offsetWidth;pan.classList.remove('sw')},230);return}
   if(d){remplir(d);ouvert=d;pan.setAttribute('aria-hidden','false');
    if(RM){pan.classList.add('on');coupe('')}
    else{pan.style.transition='none';coupe(place(d));pan.classList.add('on','arr');void pan.offsetWidth;pan.style.transition='';coupe('inset(0 0 0 0)');tf=setTimeout(function(){pan.classList.remove('arr');coupe('')},900)}
    try{$('.tlr',pan).focus({preventScroll:true})}catch(_){}}
   else{var o=ouvert;ouvert=0;pan.setAttribute('aria-hidden','true');
    if(RM){pan.classList.remove('on');return}
    coupe('inset(0 0 0 0)');void pan.offsetWidth;pan.classList.add('dep');coupe(place(o));tf=setTimeout(function(){pan.classList.remove('on','dep');coupe('')},640);
    try{fs[o-1].focus({preventScroll:true})}catch(_){}}}
  pan.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
   if(t.closest('.tlr')){retour(1);return}
   var v=t.closest('[data-v]');if(v){history.replaceState({tl:'d',i:+v.dataset.v},'');poser();return}
   var b=t.closest('[data-e]');if(b){var q=b.dataset.e.split('-').map(Number);ouvrirEtude(q[0],q[1])}});

  /* posé sur le document : il passe avant les écoutes de la version ordinateur, posées sur la scène */
  document.addEventListener('click',function(e){var t=e.target;if(!t.closest||!stage.contains(t)||t.closest('#tld'))return;
   var g=t.closest('.hero .s7o');if(g){e.stopPropagation();var o=window.S7.filter(function(o){return o.b===g})[0];ouvrirDossier(C.findIndex(function(c){return c.s===o.ch})+1);return}
   /* au seuil, toucher une œuvre entre dans son dossier */
   var p=t.closest('.col');if(p&&X.etat().seuil){e.stopPropagation();history.pushState({tl:'d',i:+p.dataset.i},'');poser();return}
   if(t.closest('.pn'))e.stopPropagation()},true);

  /* ——— l'historique : accueil, dossier, recherche. Le retour du téléphone referme ce qui est ouvert. ——— */
  var et=function(){return history.state&&history.state.tl?history.state:null};
  function ouvrirDossier(i){history.pushState({tl:'d',i:i},'');poser()}
  function ouvrirEtude(i,k){var s=et(),e={tl:'e',i:i,k:k,d:s&&s.tl==='d'?1:0};if(s&&s.tl==='e'){e.d=s.d;history.replaceState(e,'')}else history.pushState(e,'');poser()}
  function prof(){var s=et();return !s?0:s.tl==='d'?1:1+(s.d||0)}
  function retour(n){if(prof())history.go(-Math.min(n,prof()));else poser()}
  /* met la page dans l'état que dit l'historique */
  function poser(){var s=et(),a=X.etat();
   if(s&&a.seuil)X.entrer();
   if(s&&s.tl==='e'){if(!a.lu||a.lu[0]!==s.i||a.lu[1]!==s.k)X.ouvrir(s.i,s.k)}else if(a.lu)X.fermer();
   montrer(s?(s.tl==='d'||s.d?s.i:0):0);
   H.classList.toggle('tlo',!!s);plier();if(s)aqua.pause();else if(!X.etat().seuil)aqua.reprend()}
  addEventListener('popstate',poser);
  /* recherche : la flèche, le fil d'Ariane et « à lire aussi » passent par l'historique */
  var RP=$('#rp');
  RP.addEventListener('click',function(e){var t=e.target;
   if(t.closest('.edx')){e.stopPropagation();e.preventDefault();retour(1);return}
   var h=t.closest('[data-h]');if(h){e.stopPropagation();retour(9);return}
   var r=t.closest('[data-r]');if(r){e.stopPropagation();var q=r.dataset.r.split('-').map(Number),s=et();history.replaceState({tl:'e',i:q[0],k:q[1],d:s?s.d:0},'');poser();var sh=$('.rpsh',RP);if(sh)sh.scrollTop=0}},true);
  new MutationObserver(function(){var x=$('.edx',RP),f=$('.edfa',RP),s=et();if(!x||x.dataset.tl)return;x.dataset.tl=1;
   x.innerHTML='<span aria-hidden="true">←</span> '+(s&&s.d?C[s.i-1].s:'Tous les dossiers');
   if(f&&f.firstChild&&f.firstChild.nodeType===3){var b=document.createElement('button');b.type='button';b.dataset.h='0';b.textContent=f.firstChild.nodeValue;f.replaceChild(b,f.firstChild)}
  }).observe(RP,{childList:true,subtree:true});
  /* lien direct ?lire= : il pose lui-même la recherche ; on lui donne son retour */
  if(/[?&]lire=\d-\d/.test(location.search)&&!et()){var n=0,at=setInterval(function(){var l=X.etat().lu;if(l){clearInterval(at);history.pushState({tl:'e',i:l[0],k:l[1],d:0},'');X.go(0);poser()}else if(++n>60)clearInterval(at)},100)}
  /* le mot Research du menu, déjà sur la page : retour aux dossiers */
  addEventListener('message',function(e){if(e.origin!==location.origin||e.data!=='bib:accueil')return;if(prof())retour(9);else if(!X.etat().seuil)scrollTo({top:0,behavior:RM?'auto':'smooth'})});
  /* la barre du site se replie dès qu'on est entré : la page garde toute la hauteur */
  function dire(m){if(parent!==window)parent.postMessage(m,location.origin)}
  function plier(){dire(X.etat().seuil?'bib:deplie':'bib:plie')}
  dire('bib:tel');plier();

  /* ——— mesures ——— */
  function mesure(){var h=innerHeight,w=innerWidth;H.style.setProperty('--tlh',Math.round(Math.max(Math.min(300,w*.9),Math.min(w*1.0426+20,h-130)))+'px')}
  mesure();addEventListener('resize',mesure);
  var seuil=true;new MutationObserver(function(){var s=X.etat().seuil;if(s===seuil)return;seuil=s;plier();if(!s){H.classList.add('tlin','tlent');setTimeout(function(){H.classList.remove('tlent')},1300);if(!et())setTimeout(function(){if(!et())aqua.reprend()},900)}}).observe(B,{attributes:true,attributeFilter:['class']});
  if(et()){H.classList.add('tlin');poser()}
 }

 /* ——— l'aquarelle : chaque teinte gagne le papier par diffusion, avec un front irrégulier, et la suivante
    part avant que la précédente ait fini. Mêmes pigments et même intensité que sur l'ordinateur. ——— */
 var aqua=(function(){
  var PAS=1250,ECLOT=3600,TIENT=700,SECHE=3600,FORCE=.85,ORDRE=[5,6,1,0,2,4,3],N=84;
  var pg=null,bl=[],raf=0,T=0,avant=0,marche=false,vu=true,der=-1;
  var alea=function(g){return function(){g=(g*16807)%2147483647;return g/2147483647}};
  /* bruit doux : grille aléatoire lissée */
  function bruit(rnd,n){var g=[],i;for(i=0;i<(n+2)*(n+2);i++)g.push(rnd());return function(x,y){x*=n;y*=n;var a=x|0,b=y|0,u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);var q=b*(n+2)+a;return (g[q]*(1-u)+g[q+1]*u)*(1-v)+(g[q+n+2]*(1-u)+g[q+n+3]*u)*v}}
  /* l'heure à laquelle l'eau atteint chaque point du papier */
  function carte(k){var r=alea(7919*(k+3)),b1=bruit(r,3),b2=bruit(r,7),b3=bruit(r,17),A=new Float32Array(N*N),x,y;
   for(y=0;y<N;y++)for(x=0;x<N;x++){var u=(x+.5)/N,v=(y+.5)/N,d=Math.hypot(u-.5,v-.5)*2;A[y*N+x]=d*(.62+.62*b1(u,v))+.2*(b2(u,v)-.5)*Math.min(1,d*3)+.07*(b3(u,v)-.5)}
   return A}
  function init(){
   pg=document.querySelector('.hero .pg');if(!pg||bl.length)return;
   window.S7.forEach(function(o,k){var c=document.createElement('canvas');c.className='tla';c.setAttribute('aria-hidden','true');pg.insertBefore(c,o.a);
    var m=document.createElement('canvas');m.width=m.height=N;var im=o.a.querySelector('img');
    bl.push({o:o,c:c,x:c.getContext('2d'),m:m,mx:m.getContext('2d'),A:carte(k),im:im,t:-1,fini:false,d:null})});
   poseTous();new ResizeObserver(poseTous).observe(pg);
   if(window.IntersectionObserver)new IntersectionObserver(function(e){vu=e[0].isIntersecting;if(vu)lance()}).observe(pg);
   document.addEventListener('visibilitychange',lance)}
  function poseTous(){var p=pg.getBoundingClientRect(),dp=Math.min(2,devicePixelRatio||1);if(!p.width)return;
   bl.forEach(function(b){var q=b.o.b.getBoundingClientRect(),t=Math.max(q.width,q.height)*b.o.s,s=b.c.style,px=Math.round(Math.min(460,t*dp));
    s.width=s.height=t.toFixed(1)+'px';s.left=(q.left-p.left+q.width/2-t/2).toFixed(1)+'px';s.top=(q.top-p.top+q.height/2-t/2).toFixed(1)+'px';
    if(b.c.width!==px){b.c.width=b.c.height=px;b.fini=false}})}
  var lisse=function(a){a=a<0?0:a>1?1:a;return a*a*(3-2*a)};
  function peindre(b,u){var A=b.A,d=b.d||(b.d=b.mx.createImageData(N,N)),D=d.data,
    /* le front ralentit en s'étendant, comme l'eau dans la fibre */
    F=.06+1.6*Math.pow(u,.78),w=.46,tout=lisse(u*1.15),fond=.78+.22*tout,i,m,e;
   for(i=0;i<A.length;i++){m=(F-A[i])/w;m=m<0?0:m>1?1:m;m=m*m*(3-2*m);e=4*m*(1-m);m=m*fond+.16*e*(1-tout);D[i*4+3]=m>=1?255:m*255}
   b.mx.putImageData(d,0,0);var x=b.x,W=b.c.width;x.globalCompositeOperation='copy';x.imageSmoothingQuality='high';x.drawImage(b.im,0,0,W,W);x.globalCompositeOperation='destination-in';x.drawImage(b.m,0,0,W,W)}
  /* l'aquarelle a sa propre horloge : si le téléphone peine ou si la page dort, elle attend, elle ne saute jamais */
  function image(vrai){raf=0;if(!marche||document.hidden||!vu){avant=0;return}
   if(!avant||vrai-avant>=30){T+=avant?Math.min(vrai-avant,50):0;avant=vrai;var now=T;
    /* une nouvelle teinte part toutes les PAS millisecondes */
    var n=Math.floor(now/PAS);if(n>der){der=n;var b=bl[ORDRE[n%7]];b.t=now;b.fini=false}
    bl.forEach(function(b){if(b.t<0||!b.im.naturalWidth)return;var a=now-b.t,u=a/ECLOT,op;
     if(!b.fini){peindre(b,Math.min(1,u));if(u>=1)b.fini=true}
     op=FORCE*lisse(a/2000);if(a>ECLOT+TIENT)op=FORCE*(1-lisse((a-ECLOT-TIENT)/SECHE));
     if(a>ECLOT+TIENT+SECHE){op=0;b.t=-1}
     b.c.style.opacity=op.toFixed(3)})}
   raf=requestAnimationFrame(image)}
  /* le nom du bijou change une fois sur deux, pour rester lisible */
  function lance(){if(!marche||raf||document.hidden||!vu)return;raf=requestAnimationFrame(image)}
  return {reprend:function(){init();if(RM){bl.forEach(function(b,k){if(k!==5&&k!==6&&k!==0)return;var f=function(){peindre(b,1);b.c.style.opacity=FORCE};if(b.im.complete)f();else b.im.onload=f});return}
    if(marche)return;marche=true;lance()},
   pause:function(){marche=false;avant=0}}
 })();
 /* tout est défini : on attend la page de l'ordinateur (BIB) et ses sept bijoux (S7) */
 var essais=0;
 (function pret(){if(!window.BIB||!window.S7){if(++essais<300)setTimeout(pret,40);return}init()})();
})();
