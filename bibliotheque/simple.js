/* Bibliothèque de recherche au téléphone, la page allégée À L'ESSAI (demande de Laura-Rachel, 2 janvier 2027, 15 h 32, puis « non »
   à quatre versions qui changeaient trop la page, 16 h 43). Adresse privée /research?allegee=1 ou 2 (html[data-sp], posé dans <head>
   sous 760 px) ; la page normale ne charge pas ce fichier.
   Même ouverture (le titre et les sept bijoux sur leur aquarelle), mêmes dossiers ; titres en double, compteurs, étiquettes retirés.
   1 : un dossier après l'autre, son nom et son bijou, puis sa peinture.
   2 : les sept peintures sur deux colonnes, leur nom dessous. */
(function(){
 var H=document.documentElement,V=+(H.getAttribute('data-sp')||0);if(!V)return;
 var B=document.body,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,
  /* l'œuvre de chaque dossier, en bandeau */
  BA=['','img/tl/h1','img/p_matieres','img/p_bestiaire','img/tl/h4','img/p_ailleurs','img/p_figures','img/p_mythes'],
  /* pigment sous chaque bijou ; cadrage de l'œuvre : dans la page (version 1), puis en tête de la feuille (% de haut en bas) */
  PIG=['','or','or','or','or','or','ard','or'],CAP=[0,30,18,0,35,54,46,24],CAD=[0,56,29,2,22,60,52,31],
  /* les sept bijoux autour du titre : gauche, haut, largeur, hauteur, en centièmes de la largeur du téléphone ; taille de la tache */
  JO=[0,[52.6,8.4,21.2,17.2,2.5],[33.6,57.4,31.4,37.2,2.1],[70.4,54.4,24.8,18.2,2.5],[59.4,32,13,14,3.2],[68.9,79,25.4,15.4,2.5],[5.5,65,20.8,24.8,2.9],[75.4,5,19.6,37.4,1.75]];
 var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
 /* sans cela, iOS n'applique pas :active au toucher */
 document.addEventListener('touchstart',function(){},{passive:true});
 function dire(m){if(parent!==window)parent.postMessage(m,location.origin)}
 /* la page d'aperçu montre plusieurs téléphones côte à côte, qui partageraient le même historique : chacun y tient le sien */
 var suivre,HS=/[?&]apercu=1/.test(location.search)?(function(){var p=[null],k=0;return{etat:function(){return p[k]},pushState:function(s){p=p.slice(0,++k);p.push(s)},replaceState:function(s){p[k]=s},go:function(n){k=Math.max(0,k+n);setTimeout(suivre,0)}}})():{etat:function(){return history.state},pushState:function(s){history.pushState(s,'')},replaceState:function(s){history.replaceState(s,'')},go:function(n){history.go(n)}};

 function init(){
  var X=window.BIB,C=X.C,N=C.length,VOL=(window.EDITION||{}).VOL||[];
  var aq=function(i){return 'style="background-image:url(img/aq/'+PIG[i]+'_m.webp);--r:'+((i*67)%360)+'deg"'};
  var bijou=function(i){return '<span class="sp-bj" aria-hidden="true"><span class="sp-aq" '+aq(i)+'></span><img alt="" decoding="async" src="img/tl/b'+i+'.webp"></span>'};
  /* les recherches d'un dossier : le titre, puis ce dont elle parle ; celle dont le texte n'est pas encore là ne s'ouvre pas */
  var liste=function(i){return '<ol class="sp-lr">'+C[i-1].r.map(function(r,k){var ok=X.lue(i,k);
   return '<li>'+(ok?'<button type="button" data-e="'+i+'-'+k+'">':'<div>')+'<b>'+r[0]+'</b><em>'+r[1]+'</em>'+(ok?'</button>':'</div>')+'</li>'}).join('')+'</ol>'};
  /* une œuvre paraît en fondu, une fois chargée */
  var charge=function(el){var u=el&&el.dataset.im;if(!u)return;el.removeAttribute('data-im');var m=new Image(),f=function(){el.style.backgroundImage='url('+u+')';el.classList.add('sp-ch')};m.src=u;if(m.complete&&m.naturalWidth){el.style.transition='none';f()}else m.onload=m.onerror=f};
  /* un dossier sur sa feuille : l'œuvre, le titre et le bijou, les recherches, puis la présentation du volume */
  var fiche=function(i){var c=C[i-1];return '<figure class="sp-fo"><span class="sp-fi" data-im="'+BA[i]+'.webp" style="background-position:50% '+CAD[i]+'%"></span></figure><div class="sp-fh"><div><h2>'+c.t+'</h2><p>'+c.d+'</p></div>'+bijou(i)+'</div>'+liste(i)+(VOL[i]?'<p class="sp-vl">'+VOL[i].p+'</p>':'')+(c.ca?'<p class="sp-lg">'+c.ca+'</p>':'')};

  /* ——— la page : le titre et les sept bijoux, puis les dossiers ——— */
  var sec=document.createElement('section');sec.id='sp';sec.className='sp'+V;sec.setAttribute('aria-label','Bibliothèque de recherche');
  var boite=function(j){return 'left:calc('+j[0]+'*var(--u));top:calc('+j[1]+'*var(--u));width:calc('+j[2]+'*var(--u));height:calc('+j[3]+'*var(--u))'};
  sec.innerHTML='<header class="sp-he"><h1>Recherches <span>sur l’art</span> <span>de la parure,</span> <span>des gemmes</span> <i>au luxe</i></h1>'
   +'<div class="sp-to" aria-hidden="true">'+C.map(function(c,k){var i=k+1,j=JO[i];return '<span class="sp-jt" style="'+boite(j)+';--a:calc('+(Math.max(j[2],j[3])*j[4]).toFixed(1)+'*var(--u))"><span class="sp-aq" '+aq(i)+'></span></span>'}).join('')+'</div>'
   +C.map(function(c,k){return '<button type="button" class="sp-jo" tabindex="-1" aria-hidden="true" data-d="'+(k+1)+'" style="'+boite(JO[k+1])+'"><img alt="" decoding="async" src="img/tl/b'+(k+1)+'.webp"></button>'}).join('')+'</header>'
   +'<ol class="sp-ps">'+C.map(function(c,k){var i=k+1,large=V===2&&i===N&&N%2;
    return '<li'+(large?' class="sp-la"':'')+'><button type="button" data-d="'+i+'">'+(V===1?'<span class="sp-no"><b>'+c.t+'</b>'+bijou(i)+'</span>':'')+'<span class="sp-pe"><span class="sp-pi" data-im="'+(V===1?BA[i]:'img/tl/c'+i+(large?'l':''))+'.webp"'+(V===1?' style="background-position:50% '+CAP[i]+'%"':'')+'></span></span>'+(V===2?'<b>'+c.t+'</b>':'')+'</button></li>'}).join('')+'</ol>';
  B.appendChild(sec);
  /* l'aquarelle passe d'un bijou à l'autre, comme sur l'ordinateur */
  var ts=$$('.sp-to .sp-jt',sec),ordre=[6,2,7,1,3,4,5],n=0,tour=function(){if(document.hidden||X.etat().lu||et())return;ts[ordre[n]-1].classList.remove('sp-vu');n=(n+1)%ordre.length;ts[ordre[n]-1].classList.add('sp-vu')};
  if(!RM)setInterval(tour,3400);
  /* ce qui arrive à l'écran se charge, et son aquarelle gagne le papier, une seule fois */
  var vu=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;vu.unobserve(e.target);charge($('.sp-pi',e.target));var b=$('.sp-bj',e.target);if(b)setTimeout(function(){b.classList.add('sp-vu')},RM?0:250);if(V===2)setTimeout(function(){(new Image()).src=BA[+$('[data-d]',e.target).dataset.d]+'.webp'},900)})},{root:sec,rootMargin:'0px 0px 320px'});
  $$('.sp-ps li',sec).forEach(function(l){vu.observe(l)});

  /* ——— la feuille d'un dossier s'ouvre depuis sa peinture, et s'y referme ——— */
  var pan=document.createElement('div');pan.id='spd';pan.inert=true;pan.innerHTML='<div class="sp-pb"><button type="button" class="sp-pr"><span aria-hidden="true">←</span> Bibliothèque</button></div><div class="sp-pc" tabindex="-1"></div>';B.appendChild(pan);
  var pc=$('.sp-pc',pan),ouv=0,source=function(i){var r=$('.sp-ps [data-d="'+i+'"] .sp-pe',sec).getBoundingClientRect(),h=innerHeight,w=innerWidth;
   if(r.bottom<40||r.top>h-40)return 'inset(0 0 0 '+w+'px)';return 'inset('+Math.max(0,r.top).toFixed(1)+'px '+(w-r.right).toFixed(1)+'px '+Math.max(0,h-r.bottom).toFixed(1)+'px '+r.left.toFixed(1)+'px)'};
  function montre(i){if(i===ouv)return;
   if(i){var voisin=function(v,m){return '<button type="button" data-d="'+v+'" class="'+m+'">'+C[v-1].t+'</button>'},neuf=!ouv;
    pc.innerHTML='<article class="sp-ff">'+fiche(i)+'</article><nav class="sp-pv" aria-label="Dossiers voisins">'+voisin((i+N-2)%N+1,'sp-av')+voisin(i%N+1,'sp-su')+'</nav>';charge($('.sp-fi',pc));pc.scrollTop=0;
    if(neuf){pan.classList.add('sp-pose');pan.style.clipPath=source(i);void pan.offsetWidth;pan.classList.remove('sp-pose')}
    requestAnimationFrame(function(){pan.classList.add('sp-on');pan.style.clipPath='inset(0 0 0 0)';var b=$('.sp-bj',pc);if(b)setTimeout(function(){b.classList.add('sp-vu')},RM?0:350)})}
   else{pan.style.clipPath=source(ouv);pan.classList.remove('sp-on')}
   ouv=i;sec.inert=!!i;pan.inert=!i}

  /* ——— l'historique : le classeur, un dossier, une recherche. Le retour du téléphone referme ce qui est ouvert. ——— */
  function et(){var s=HS.etat();return s&&s.tl?s:null}
  function ouvrirDossier(i){var s=et();
   if(s&&s.tl==='d')HS.replaceState({tl:'d',i:i});else HS.pushState({tl:'d',i:i});poser()}
  function ouvrirEtude(i,k){var s=et();HS.pushState({tl:'e',i:i,k:k,d:s&&s.tl==='d'?1:0});poser()}
  function prof(){var s=et();return !s?0:s.tl==='d'?1:1+(s.d||0)}
  function retour(n){if(prof())HS.go(-Math.min(n,prof()));else poser()}
  function poser(){var s=et(),a=X.etat();if(a.seuil)X.entrer();
   if(s&&s.tl==='e'){if(!a.lu||a.lu[0]!==s.i||a.lu[1]!==s.k)X.ouvrir(s.i,s.k)}else if(a.lu)X.fermer();
   montre(s?(s.tl==='d'||s.d?s.i:0):0);dire('bib:plie')}
  suivre=poser;addEventListener('popstate',poser);
  document.addEventListener('click',function(e){var t=e.target;if(!t.closest||!t.closest('#sp,#spd'))return;
   if(t.closest('.sp-pr')){retour(1);return}
   var d=t.closest('[data-d]');if(d){ouvrirDossier(+d.dataset.d);return}
   var b=t.closest('[data-e]');if(b){var q=b.dataset.e.split('-').map(Number);ouvrirEtude(q[0],q[1])}});

  /* recherche ouverte : la flèche, le fil d'Ariane et « à lire aussi » passent par l'historique */
  var RP=$('#rp');
  RP.addEventListener('click',function(e){var t=e.target;
   if(t.closest('.edx')){e.stopPropagation();e.preventDefault();retour(1);return}
   var h=t.closest('[data-h]');if(h){e.stopPropagation();retour(9);return}
   var r=t.closest('[data-r]');if(r){e.stopPropagation();var q=r.dataset.r.split('-').map(Number),s=et();HS.replaceState({tl:'e',i:q[0],k:q[1],d:s?s.d:0});poser();var sh=$('.rpsh',RP);if(sh)sh.scrollTop=0}},true);
  new MutationObserver(function(){var x=$('.edx',RP),f=$('.edfa',RP),s=et();if(!x||x.dataset.tl)return;x.dataset.tl=1;
   x.innerHTML='<span aria-hidden="true">←</span> '+(s&&s.d?C[s.i-1].s:'Bibliothèque');
   if(f&&f.firstChild&&f.firstChild.nodeType===3){var b=document.createElement('button');b.type='button';b.dataset.h='0';b.textContent=f.firstChild.nodeValue;f.replaceChild(b,f.firstChild)}
  }).observe(RP,{childList:true,subtree:true});
  /* lien direct ?lire= : il pose lui-même la recherche ; on lui donne son retour */
  if(/[?&]lire=\d-\d/.test(location.search)&&!et()){var nn=0,at=setInterval(function(){var l=X.etat().lu;if(l){clearInterval(at);HS.pushState({tl:'e',i:l[0],k:l[1],d:0});poser()}else if(++nn>60)clearInterval(at)},100)}
  /* le mot Research du menu, déjà sur la page : retour au classeur, en haut */
  addEventListener('message',function(e){if(e.origin!==location.origin||e.data!=='bib:accueil')return;if(prof())retour(9);else sec.scrollTo({top:0,behavior:RM?'auto':'smooth'})});
  dire('bib:tel');poser();requestAnimationFrame(function(){requestAnimationFrame(function(){sec.classList.add('sp-ok');ts[ordre[0]-1].classList.add('sp-vu')})});
 }
 var essais=0;(function pret(){if(!window.BIB){if(++essais<300)setTimeout(pret,40);return}init()})();
})();
