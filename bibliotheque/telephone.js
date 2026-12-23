/* Bibliothèque de recherche au téléphone (23 décembre 2026).
   html.tl : posé dans <head> sous 760 px. data-tl : la mise en page des sept dossiers
     1 les chemises à onglet ; 2 les volets couchés ; 3 le sommaire qui se déplie sur place.
   Trois choses : l'aquarelle qui se diffuse d'un bijou à l'autre, les dossiers sous l'accueil,
   et le retour (bouton, geste ou touche retour du téléphone, mot Research du menu). */
(function(){
 var H=document.documentElement;if(!H.classList.contains('tl'))return;
 var V=H.getAttribute('data-tl'),B=document.body,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,
  IM=['','magie','matieres','bestiaire','motifs','ailleurs','figures','mythes'],
  NB=['','une','deux','trois','quatre','cinq','six','sept'];
 var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
 var essais=0;
 (function pret(){if(!window.BIB||!window.S7){if(++essais<300)setTimeout(pret,40);return}init()})();

 function init(){
  var X=window.BIB,C=X.C,stage=$('#stage'),hero=$('.pn.hero'),cols=$$('.pn.col');

  /* ——— les dossiers ——— */
  var sec=document.createElement('section');sec.id='tld';sec.setAttribute('aria-label','Les sept dossiers de recherche');
  var li=function(i,r,k){var ok=X.lue(i,k);return '<li>'+(ok?'<button type="button" data-e="'+i+'-'+k+'">':'<div>')+'<b>'+X.ital(r[0])+'</b><em>'+r[1]+'</em>'+(ok?'<u>Lire</u></button>':'<u>À paraître</u></div>')+'</li>'};
  sec.innerHTML='<header><h2>Sept dossiers <i>à ouvrir</i></h2><p>Trente et une recherches</p></header><div class="tll">'+C.map(function(c,j){
   var i=j+1,n=NB[c.r.length]+' recherches',im='<span class="tim" style="background-image:url(img/t_'+IM[i]+'.webp)"></span>';
   if(V==='1')return '<button type="button" class="tch" data-d="'+i+'" style="--j:'+j+'"><span class="tfe">'+im+'</span><span class="ton">'+c.s+'</span><span class="tco"><b>'+c.r.map(function(r){return X.ital(r[0])}).join(', ')+'</b></span></button>';
   if(V==='2')return '<button type="button" class="tvo" data-d="'+i+'" style="--j:'+j+'">'+im+'<span class="tno"><b>'+c.s+'</b><em>'+n+'</em></span></button>';
   return '<article class="tso" data-i="'+i+'"><button type="button" class="tsb" data-p="'+i+'" aria-expanded="false" aria-controls="tl'+i+'">'+im+'<span class="tst"><b>'+X.ital(c.t)+'</b><em>'+c.d+'</em><u>'+n+'</u></span></button><div class="tsl" id="tl'+i+'"><div><ol>'+c.r.map(function(r,k){return li(i,r,k)}).join('')+'</ol></div></div></article>'}).join('')+'</div>';
  hero.after(sec);
  /* le clic ne remonte pas jusqu'aux volets de l'ordinateur */
  sec.addEventListener('click',function(e){e.stopPropagation();
   var b=e.target.closest('button');if(!b)return;
   if(b.dataset.d)ouvrirDossier(+b.dataset.d);
   else if(b.dataset.e){var q=b.dataset.e.split('-').map(Number);ouvrirEtude(q[0],q[1])}
   else if(b.dataset.p)deplier(+b.dataset.p)});
  function deplier(i,force){$$('.tso',sec).forEach(function(a){var on=+a.dataset.i===i&&(force||!a.classList.contains('on'));a.classList.toggle('on',on);$('.tsb',a).setAttribute('aria-expanded',on)});
   var a=$('.tso[data-i="'+i+'"]',sec);if(a.classList.contains('on'))setTimeout(function(){var r=a.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)a.scrollIntoView({block:r.height>innerHeight?'start':'nearest',behavior:RM?'auto':'smooth'})},RM?0:460)}

  /* ——— dossier ouvert : barre du haut, dossiers voisins en bas ——— */
  var bar=document.createElement('div');bar.id='tlb';bar.innerHTML='<button type="button" class="tlr"><span aria-hidden="true">←</span> Tous les dossiers</button><span class="tln"></span>';B.appendChild(bar);
  $('.tlr',bar).addEventListener('click',function(){retour(1)});
  cols.forEach(function(p,j){var i=j+1,a=(j+6)%7+1,z=(j+1)%7+1,f=document.createElement('div');f.className='tlv';
   f.innerHTML='<button type="button" data-v="'+a+'"><i aria-hidden="true">←</i>'+C[a-1].s+'</button><button type="button" data-v="'+z+'">'+C[z-1].s+'<i aria-hidden="true">→</i></button>';$('.bk',p).appendChild(f)});
  /* posé sur le document : il passe avant les écoutes de la version ordinateur, posées sur la scène */
  document.addEventListener('click',function(e){var t=e.target;if(!t.closest||!stage.contains(t)||t.closest('#tld'))return;
   var v=t.closest('[data-v]');if(v){e.stopPropagation();history.replaceState({tl:'d',i:+v.dataset.v},'');poser();return}
   var l=t.closest('.rs li');if(l&&t.closest('.col')){e.stopPropagation();var p=t.closest('.col'),k=[].indexOf.call(l.parentNode.children,l);if(X.lue(+p.dataset.i,k))ouvrirEtude(+p.dataset.i,k);return}
   var g=t.closest('.hero .s7o');if(g){e.stopPropagation();var o=window.S7.filter(function(o){return o.b===g})[0],i=C.findIndex(function(c){return c.s===o.ch})+1;ouvrirDossier(i);return}
   if(t.closest('.pn'))e.stopPropagation()},true);

  /* ——— l'historique : accueil, dossier, étude. Le retour du téléphone referme ce qui est ouvert. ——— */
  var et=function(){return history.state&&history.state.tl?history.state:null};
  function ouvrirDossier(i){if(V==='3'){deplier(i,true);return}history.pushState({tl:'d',i:i},'');poser()}
  function ouvrirEtude(i,k){var s=et(),e={tl:'e',i:i,k:k,d:s&&s.tl==='d'?1:0};if(s&&s.tl==='e'){e.d=s.d;history.replaceState(e,'')}else history.pushState(e,'');poser()}
  function prof(){var s=et();return !s?0:s.tl==='d'?1:1+(s.d||0)}
  function retour(n){if(prof())history.go(-Math.min(n,prof()));else poser()}
  /* met la page dans l'état que dit l'historique */
  function poser(){var s=et(),a=X.etat();
   if(s&&a.seuil)X.entrer();
   if(s&&s.tl==='e'){if(s.d&&a.act!==s.i)X.go(s.i);if(!a.lu||a.lu[0]!==s.i||a.lu[1]!==s.k)X.ouvrir(s.i,s.k)}
   else{if(a.lu)X.fermer();var w=s?s.i:0;if(a.act!==w)X.go(w)}
   var n=X.etat().act;
   cols.forEach(function(p,j){p.classList.toggle('av',j+1<n);p.classList.toggle('ap',j+1>n)});
   H.classList.toggle('tlo',!!s&&!X.etat().seuil);H.classList.toggle('tldo',n>0);
   $('.tln',bar).textContent=n?C[n-1].s:'';
   plier();if(n===0&&!s)aqua.reprend();else aqua.pause()}
  addEventListener('popstate',poser);
  /* étude : la flèche, le fil d'Ariane et « à lire aussi » passent par l'historique */
  var RP=$('#rp');
  RP.addEventListener('click',function(e){var t=e.target;
   if(t.closest('.edx')){e.stopPropagation();e.preventDefault();retour(1);return}
   var h=t.closest('[data-h]');if(h){e.stopPropagation();retour(h.dataset.h==='0'?9:1);return}
   var r=t.closest('[data-r]');if(r){e.stopPropagation();var q=r.dataset.r.split('-').map(Number),s=et();history.replaceState({tl:'e',i:q[0],k:q[1],d:s?s.d:0},'');poser();var sh=$('.rpsh',RP);if(sh)sh.scrollTop=0}},true);
  new MutationObserver(function(){var x=$('.edx',RP),f=$('.edfa',RP),s=et();if(!x||x.dataset.tl)return;x.dataset.tl=1;
   var d=s&&s.d;x.innerHTML='<span aria-hidden="true">←</span> '+(d?C[s.i-1].s:'Tous les dossiers');
   if(f&&f.firstChild&&f.firstChild.nodeType===3){var b=document.createElement('button');b.type='button';b.dataset.h='0';b.textContent=f.firstChild.nodeValue;f.replaceChild(b,f.firstChild)}
  }).observe(RP,{childList:true,subtree:true});
  /* lien direct ?lire= : il pose lui-même l'étude ; on lui donne son retour */
  if(/[?&]lire=\d-\d/.test(location.search)&&!et()){var n=0,at=setInterval(function(){var l=X.etat().lu;if(l){clearInterval(at);history.pushState({tl:'e',i:l[0],k:l[1],d:0},'');X.go(0);poser()}else if(++n>60)clearInterval(at)},100)}
  /* le mot Research du menu, déjà sur la page : retour aux dossiers */
  addEventListener('message',function(e){if(e.origin!==location.origin||e.data!=='bib:accueil')return;if(prof())retour(9);else if(!X.etat().seuil)scrollTo({top:0,behavior:RM?'auto':'smooth'})});
  /* la barre du site se replie dès qu'on est entré : la page garde toute la hauteur */
  function dire(m){if(parent!==window)parent.postMessage(m,location.origin)}
  function plier(){dire(X.etat().seuil?'bib:deplie':'bib:plie')}
  dire('bib:tel');plier();

  /* ——— mesures ——— */
  function mesure(){var h=innerHeight,w=innerWidth;H.style.setProperty('--tlh',Math.round(Math.max(Math.min(300,w*.9),Math.min(w*1.0426+20,h-(V==='3'?120:130))))+'px')}
  mesure();addEventListener('resize',mesure);
  var seuil=true;new MutationObserver(function(){var s=X.etat().seuil;if(s===seuil)return;seuil=s;plier();if(!s){H.classList.add('tlin','tlent');setTimeout(function(){H.classList.remove('tlent')},1300);if(!et())setTimeout(aqua.reprend,900)}}).observe(B,{attributes:true,attributeFilter:['class']});
  if(et()){poser();if(et().tl==='d'||et().tl==='e')H.classList.add('tlin')}

  /* ——— les dossiers suivent l'aquarelle : le bijou qui se teinte éveille son dossier ——— */
  function eveil(i){$$('.tll>*',sec).forEach(function(b,j){b.classList.toggle('ev',j===i-1)})}
  if(V==='2')eveil(3);
  window.TLeveil=eveil;
 }

 /* ——— l'aquarelle : chaque teinte gagne le papier par diffusion, avec un front irrégulier, et la suivante
    part avant que la précédente ait fini. Mêmes pigments et même intensité que sur l'ordinateur. ——— */
 var aqua=(function(){
  var PAS=1250,ECLOT=3600,TIENT=700,SECHE=3600,FORCE=.85,ORDRE=[5,6,1,0,2,4,3],N=84;
  var pg=null,bl=[],raf=0,t0=0,ret=0,marche=false,vu=true,der=-1,vieux=0;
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
  function image(now){raf=0;if(!marche||document.hidden||!vu){ret=now;return}
   if(ret){var saut=now-ret;if(saut>120){t0+=saut;bl.forEach(function(b){if(b.t>=0)b.t+=saut})}ret=0}
   if(now-vieux>=30){vieux=now;
    /* une nouvelle teinte part toutes les PAS millisecondes */
    var n=Math.floor((now-t0)/PAS);if(n>der){der=n;var b=bl[ORDRE[n%7]];b.t=now;b.fini=false;legende(n)}
    bl.forEach(function(b){if(b.t<0||!b.im.naturalWidth)return;var a=now-b.t,u=a/ECLOT,op;
     if(!b.fini){peindre(b,Math.min(1,u));if(u>=1)b.fini=true}
     op=FORCE*lisse(a/2000);if(a>ECLOT+TIENT)op=FORCE*(1-lisse((a-ECLOT-TIENT)/SECHE));
     if(a>ECLOT+TIENT+SECHE){op=0;b.t=-1}
     b.c.style.opacity=op.toFixed(3)})}
   raf=requestAnimationFrame(image)}
  /* le nom du bijou change une fois sur deux, pour rester lisible */
  function legende(n){var i=ORDRE[n%7],o=window.S7[i];if(n%2===0&&window.TLeveil&&document.documentElement.dataset.tl==='2'&&scrollY<innerHeight*.5)window.TLeveil(i+1)}
  function lance(){if(!marche||raf||document.hidden||!vu)return;if(!ret)ret=performance.now();raf=requestAnimationFrame(image)}
  return {reprend:function(){init();if(RM){bl.forEach(function(b,k){if(k!==5&&k!==6&&k!==0)return;var f=function(){peindre(b,1);b.c.style.opacity=FORCE};if(b.im.complete)f();else b.im.onload=f});return}
    if(marche)return;marche=true;if(!t0){t0=performance.now();ret=0;raf=requestAnimationFrame(image)}else lance()},
   pause:function(){if(marche&&!ret)ret=performance.now();marche=false}}
 })();
})();
