/* Bibliothèque de recherche au téléphone, versions simplifiées À L'ESSAI (demande de Laura-Rachel, 2 janvier 2027, 15 h 32).
   Adresse privée /research?simple=1 à 4 (html[data-sp], posé dans <head> sous 760 px) ; la page normale ne charge pas ce fichier.
   1 : les volets de l'ordinateur, couchés ; tout le classeur tient sur un écran, un volet s'ouvre sur place.
   2 : les sept dossiers en liste, chacun avec son bijou, sur un écran ; un nom ouvre la feuille de son dossier.
   3 : les sept bijoux en planche, sur un écran ; un bijou ouvre la feuille de son dossier.
   4 : un dossier à la fois, sous une ligne de sept noms ; on glisse de l'un à l'autre. */
(function(){
 var H=document.documentElement,V=+(H.getAttribute('data-sp')||0);if(!V)return;
 var B=document.body,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,
  K=['','magie','matieres','bestiaire','motifs','ailleurs','figures','mythes'],
  /* pigment de l'aquarelle sous chaque bijou, cadrage de l'œuvre en tête d'une feuille (% de haut en bas) */
  PIG=['','or','or','or','or','or','ard','or'],CAD=[0,52,29,2,52,60,52,31];
 var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
 /* sans cela, iOS n'applique pas :active au toucher */
 document.addEventListener('touchstart',function(){},{passive:true});
 function dire(m){if(parent!==window)parent.postMessage(m,location.origin)}

 function init(){
  var X=window.BIB,C=X.C,VOL=(window.EDITION||{}).VOL||[],ital=X.ital;
  var TITRE='<h1>Recherches <span>sur l’art</span> <span>de la parure,</span> <span>des gemmes</span> <i>au luxe</i></h1>';
  var bijou=function(i){return '<span class="sp-bj" aria-hidden="true"><span class="sp-aq" style="background-image:url(img/aq/'+PIG[i]+'_m.webp);--r:'+((i*67)%360)+'deg"></span><img alt="" decoding="async" src="img/tl/b'+i+'.webp"></span>'};
  /* les recherches d'un dossier : le titre, puis ce dont elle parle ; celle dont le texte n'est pas encore là ne s'ouvre pas */
  var liste=function(i){return '<ol class="sp-lr">'+C[i-1].r.map(function(r,k){var ok=X.lue(i,k);
   return '<li>'+(ok?'<button type="button" data-e="'+i+'-'+k+'">':'<div>')+'<b>'+r[0]+'</b><em>'+r[1]+'</em>'+(ok?'</button>':'</div>')+'</li>'}).join('')+'</ol>'};
  /* une œuvre paraît en fondu, une fois chargée */
  var charge=function(el){var u=el&&el.dataset.im;if(!u)return;el.removeAttribute('data-im');var m=new Image(),f=function(){el.style.backgroundImage='url('+u+')';el.classList.add('sp-ch')};m.onload=m.onerror=f;m.src=u};
  /* un dossier sur sa feuille : l'œuvre, le titre et le bijou, les recherches, puis la présentation du volume */
  var fiche=function(i){var c=C[i-1];return '<figure class="sp-fo"><span class="sp-fi" data-im="img/p_'+K[i]+'.webp" style="background-position:50% '+CAD[i]+'%"></span></figure><div class="sp-fh"><div><h2>'+c.t+'</h2><p>'+c.d+'</p></div>'+bijou(i)+'</div>'+liste(i)+(VOL[i]?'<p class="sp-vl">'+VOL[i].p+'</p>':'')+(c.ca?'<p class="sp-lg">'+c.ca+'</p>':'')};

  var sec=document.createElement('section');sec.id='sp';sec.className='sp'+V;sec.setAttribute('aria-label','Bibliothèque de recherche');
  var montre;/* met la page dans l'état voulu : 0 = tout le classeur, i = dossier i ouvert */

  if(V===1){
   sec.innerHTML='<div class="sp-in"><div class="sp-fe">'+TITRE+'<div class="sp-vj">'+[1,2,3,4,5,6,7].map(bijou).join('')+'</div></div>'
    +C.map(function(c,j){var i=j+1;return '<section class="sp-vo" data-i="'+i+'" style="--am:'+(c.am||'#0A0D18')+';--n:'+j+';--g:url(img/tl/g'+i+'.webp)"><span class="sp-vt" style="background-image:url(img/tl/f'+i+'.webp)"></span><span class="sp-vp" data-im="img/tl/o'+i+'.webp"></span>'
     +'<h2><button type="button" data-d="'+i+'" aria-expanded="false" aria-controls="spc'+i+'"><span>'+ital(c.t)+'</span></button></h2><div class="sp-vv" id="spc'+i+'">'+liste(i)+'</div></section>'}).join('')+'</div>';
   B.appendChild(sec);
   var vo=$$('.sp-vo',sec),inn=$('.sp-in',sec),ouvert=0;
   var mesure=function(){var h=Math.max(innerHeight,430),S=Math.round(Math.max(43,Math.min(66,h*.0925))),s=Math.round(Math.max(30,Math.min(42,h*.0535))),O=h-6*s;
    sec.classList.toggle('sp-bas',h<500);sec.classList.toggle('sp-moy',h>=500&&h<610);
    [['H',h],['S',S],['s',s],['F',h-7*S],['O',O]].forEach(function(v){inn.style.setProperty('--'+v[0],v[1]+'px')});
    /* à l'ouverture, le nom quitte sa bande et vient se poser en tête du carton */
    vo.forEach(function(o){var c=$('.sp-vv',o),t=O-c.offsetHeight;o.style.setProperty('--pt',t+'px');o.style.setProperty('--ty',(t+parseFloat(getComputedStyle(c).paddingTop)/2-S/2+2).toFixed(1)+'px')})};
   montre=function(i){ouvert=i;if(i)charge($('.sp-vp',vo[i-1]));sec.classList.toggle('sp-ou',!!i);if(sec.scrollTop)sec.scrollTop=0;
    vo.forEach(function(o,j){var x=j+1===i;o.classList.toggle('sp-on',x);
     o.style.setProperty('--y',!i?'calc(var(--F) + '+j+'*var(--S))':j<i?'calc('+j+'*var(--s))':'calc(var(--O) + '+(j-1)+'*var(--s))');
     $('h2 button',o).setAttribute('aria-expanded',x);$('.sp-vv',o).inert=!x})};
   mesure();addEventListener('resize',mesure);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mesure);
   /* un bijou à la fois sur la feuille, sur son aquarelle */
   var bjs=$$('.sp-bj',sec),n=1,tour=function(){if(ouvert||document.hidden||X.etat().lu)return;bjs[n].classList.remove('sp-vu');n=(n+1)%7;bjs[n].classList.add('sp-vu')};
   bjs[n].classList.add('sp-vu');if(!RM)setInterval(tour,4600);
   /* les peintures en couleur se chargent une à une, une fois la page affichée */
   var file=$$('.sp-vp',sec),suite=function(){var e=file.shift();if(!e)return;if(!e.dataset.im){suite();return}var m=new Image();m.onload=m.onerror=function(){setTimeout(suite,60)};m.src=e.dataset.im};setTimeout(suite,1400);
  }
  if(V===2||V===3){
   sec.innerHTML='<div class="sp-in">'+TITRE+'<ol class="sp-ps">'+C.map(function(c,j){var i=j+1;return '<li><button type="button" data-d="'+i+'">'+bijou(i)+'<b>'+c.t+'</b></button></li>'}).join('')+'</ol></div>';
   B.appendChild(sec);
   var pan=document.createElement('div');pan.id='spd';pan.inert=true;pan.innerHTML='<div class="sp-pb"><button type="button" class="sp-pr"><span aria-hidden="true">←</span> Bibliothèque</button></div><div class="sp-pc" tabindex="-1"></div>';B.appendChild(pan);
   var pc=$('.sp-pc',pan),ouv=0;
   montre=function(i){if(i===ouv)return;
    if(i){var voisin=function(v,m){return '<button type="button" data-d="'+v+'" class="'+m+'">'+C[v-1].t+'</button>'};
     pc.innerHTML='<article class="sp-ff">'+fiche(i)+'</article><nav class="sp-pv" aria-label="Dossiers voisins">'+voisin((i+5)%7+1,'sp-av')+voisin(i%7+1,'sp-su')+'</nav>';charge($('.sp-fi',pc));pc.scrollTop=0;
     requestAnimationFrame(function(){pan.classList.add('sp-on');var b=$('.sp-bj',pc);if(b)b.classList.add('sp-vu')})}
    else pan.classList.remove('sp-on');
    ouv=i;sec.inert=!!i;pan.inert=!i};
   /* les sept aquarelles gagnent le papier l'une après l'autre, une seule fois */
   $$('.sp-bj',sec).forEach(function(b,j){setTimeout(function(){b.classList.add('sp-vu')},RM?0:260+j*230)});
  }
  if(V===4){
   sec.innerHTML='<div class="sp-to" role="tablist" aria-label="Les sept dossiers">'+C.map(function(c,j){return '<button type="button" role="tab" id="spt'+(j+1)+'" aria-controls="spp'+(j+1)+'" data-d="'+(j+1)+'">'+c.s+'</button>'}).join('')+'<i aria-hidden="true"></i></div><div class="sp-tp">'+C.map(function(c,j){return '<article class="sp-ff" role="tabpanel" id="spp'+(j+1)+'" aria-labelledby="spt'+(j+1)+'">'+fiche(j+1)+'</article>'}).join('')+'</div>';
   B.appendChild(sec);
   var tp=$('.sp-tp',sec),ts=$$('.sp-to button',sec),fil=$('.sp-to i',sec),fs=$$('.sp-ff',sec),ici=0,ta=0,vise=0;
   var marque=function(i){ici=i;ts.forEach(function(t,j){var x=j===i-1;t.setAttribute('aria-selected',x);t.tabIndex=x?0:-1;fs[j].inert=!x});[i-1,i,i-2].forEach(function(j){if(fs[j])charge($('.sp-fi',fs[j]))});$('.sp-bj',fs[i-1]).classList.add('sp-vu');
    fil.style.width=ts[i-1].offsetWidth+'px';fil.style.transform='translateX('+ts[i-1].offsetLeft+'px)'};
   var place=function(){return Math.max(1,Math.min(7,Math.round(tp.scrollLeft/Math.max(1,tp.clientWidth))+1))};
   montre=function(i){i=i||1;if(i===ici)return;var doux=ici&&!RM;marque(i);vise=i;tp.scrollTo({left:(i-1)*tp.clientWidth,behavior:doux?'smooth':'auto'})};
   /* glissé au doigt : le nom suit dès que le dossier est en place */
   tp.addEventListener('scroll',function(){clearTimeout(ta);ta=setTimeout(function(){vise=0;var i=place();if(i!==ici){marque(i);history.replaceState({tl:'d',i:i},'')}},90);
    if(!vise){var q=place();ts.forEach(function(t,j){t.classList.toggle('sp-pr2',j===q-1)})}},{passive:true});
   addEventListener('resize',function(){tp.scrollLeft=(ici-1)*tp.clientWidth;marque(ici)});
   if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(ici)marque(ici)});
  }

  /* ——— l'historique : le classeur, un dossier, une recherche. Le retour du téléphone referme ce qui est ouvert. ——— */
  var et=function(){return history.state&&history.state.tl?history.state:null};
  function ouvrirDossier(i){var s=et();
   if(V===4||(s&&s.tl==='d'))history.replaceState({tl:'d',i:i},'');else history.pushState({tl:'d',i:i},'');poser()}
  function ouvrirEtude(i,k){var s=et();history.pushState({tl:'e',i:i,k:k,d:s&&s.tl==='d'?1:0},'');poser()}
  function prof(){var s=et();return !s?0:s.tl==='d'?(V===4?0:1):1+(V===4?0:s.d||0)}
  function retour(n){if(prof())history.go(-Math.min(n,prof()));else poser()}
  function poser(){var s=et(),a=X.etat();if(a.seuil)X.entrer();
   if(s&&s.tl==='e'){if(!a.lu||a.lu[0]!==s.i||a.lu[1]!==s.k)X.ouvrir(s.i,s.k)}else if(a.lu)X.fermer();
   montre(s?(s.tl==='d'||s.d||V===4?s.i:0):0);dire('bib:plie')}
  addEventListener('popstate',poser);
  document.addEventListener('click',function(e){var t=e.target;if(!t.closest||!t.closest('#sp,#spd'))return;
   if(t.closest('.sp-pr')){retour(1);return}
   var d=t.closest('[data-d]');if(d){var i=+d.dataset.d,s=et();if(V===1&&s&&s.tl==='d'&&s.i===i)retour(1);else ouvrirDossier(i);return}
   var b=t.closest('[data-e]');if(b){var q=b.dataset.e.split('-').map(Number);ouvrirEtude(q[0],q[1])}});

  /* recherche ouverte : la flèche, le fil d'Ariane et « à lire aussi » passent par l'historique */
  var RP=$('#rp');
  RP.addEventListener('click',function(e){var t=e.target;
   if(t.closest('.edx')){e.stopPropagation();e.preventDefault();retour(1);return}
   var h=t.closest('[data-h]');if(h){e.stopPropagation();retour(9);return}
   var r=t.closest('[data-r]');if(r){e.stopPropagation();var q=r.dataset.r.split('-').map(Number),s=et();history.replaceState({tl:'e',i:q[0],k:q[1],d:s?s.d:0},'');poser();var sh=$('.rpsh',RP);if(sh)sh.scrollTop=0}},true);
  new MutationObserver(function(){var x=$('.edx',RP),f=$('.edfa',RP),s=et();if(!x||x.dataset.tl)return;x.dataset.tl=1;
   x.innerHTML='<span aria-hidden="true">←</span> '+(s&&(s.d||V===4)?C[s.i-1].s:'Bibliothèque');
   if(f&&f.firstChild&&f.firstChild.nodeType===3){var b=document.createElement('button');b.type='button';b.dataset.h='0';b.textContent=f.firstChild.nodeValue;f.replaceChild(b,f.firstChild)}
  }).observe(RP,{childList:true,subtree:true});
  /* lien direct ?lire= : il pose lui-même la recherche ; on lui donne son retour */
  if(/[?&]lire=\d-\d/.test(location.search)&&!et()){var nn=0,at=setInterval(function(){var l=X.etat().lu;if(l){clearInterval(at);history.pushState({tl:'e',i:l[0],k:l[1],d:0},'');poser()}else if(++nn>60)clearInterval(at)},100)}
  /* le mot Research du menu, déjà sur la page : retour au classeur */
  addEventListener('message',function(e){if(e.origin!==location.origin||e.data!=='bib:accueil')return;if(prof())retour(9);else if(V===4)ouvrirDossier(1)});
  dire('bib:tel');poser();requestAnimationFrame(function(){requestAnimationFrame(function(){sec.classList.add('sp-ok','sp-ar');setTimeout(function(){sec.classList.remove('sp-ar')},1500)})});
 }
 var essais=0;(function pret(){if(!window.BIB){if(++essais<300)setTimeout(pret,40);return}init()})();
})();
