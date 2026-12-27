/* Accueil de la Bibliothèque : essais d'une aquarelle renforcée (27 décembre 2026). Rien n'est actif sans ?aq= dans l'adresse.
   1 : la tache d'aujourd'hui, avec plus de pigment ; 2 : un lavis qui a séché, au bord cerné ; 3 : deux pigments mouillés qui se rejoignent.
   Les bijoux, le titre et le papier ne changent pas. Les taches sont des images peintes d'avance (img/aq/) : le cœur d'abord, puis le bord ;
   seuls l'opacité et l'échelle bougent, ni masque animé ni flou. À charger avant telephone.js. */
(function(){
 var v=new URLSearchParams(location.search).get('aq');if(!/^[123]$/.test(v||''))return;
 var H=document.documentElement,tl=H.classList.contains('tl');
 /* dans l'ordre des sept bijoux de l'accueil : nom, puis taille de la tache par rapport à celle d'aujourd'hui */
 var N=[['oudjat',1.1],['bulla',1.12],['serpent',1.15],['palmettes',1.15],['nasal',1.15],['cosme',1.04],['triton',1.6]];
 var F=function(i,s){return 'img/aq/'+v+'_'+N[i][0]+s+'.webp'};
 H.setAttribute('data-aq',v);
 var st=document.createElement('style');
 st.textContent='html[data-aq]:not(.tl) .hero .s7a{width:calc(var(--t)*var(--k));height:calc(var(--t)*var(--k));left:calc(var(--x) - var(--t)*(var(--k) - 1)/2);top:calc(var(--y) - var(--t)*(var(--k) - 1)/2);opacity:1;scale:none;-webkit-mask-image:none;mask-image:none;transition:none}'
  +'html[data-aq]:not(.tl) .hero .s7a img{filter:none;opacity:0;scale:.9;transition:opacity 1.7s ease,scale 2.6s cubic-bezier(.16,.8,.2,1)}'
  +'html[data-aq]:not(.tl) .hero .s7a.on img{opacity:1;scale:1}'
  +'html[data-aq]:not(.tl) .hero .s7a.on img+img{transition-duration:2.4s,3.2s;transition-delay:.55s,.3s}'
  +'html[data-aq] .hero .s7l{display:none}'
  +'@media (prefers-reduced-motion:reduce){html[data-aq] .hero .s7a img{transition:none!important}}';
 document.head.appendChild(st);
 var n=0;(function pret(){
  var A=document.querySelectorAll('.hero .s7a');if(A.length<7){if(++n<400)setTimeout(pret,25);return}
  /* chaque tache est insérée devant la précédente : l'ordre de la page est l'inverse de celui des bijoux */
  [].forEach.call(A,function(a,j){var i=6-j,m=a.querySelector('img');a.style.setProperty('--k',N[i][1]);
   if(tl){m.src=F(i,'_m');if(window.S7)S7[i].s*=N[i][1];return}
   m.src=F(i,'_c');var b=new Image();b.alt='';b.src=F(i,'_b');a.appendChild(b)});
  if(tl)dossiers()})();
 /* téléphone : le bijou de chaque dossier est posé sur la même aquarelle */
 function dossiers(){var T=document.querySelectorAll('.tch .taq');if(!T.length){if(++n<400)setTimeout(dossiers,50);return}
  [].forEach.call(T,function(t){var im=t.parentNode.querySelector('img'),s=im?im.getAttribute('src'):'',i=['MAG01','MAT03','BES01','MOT01','AIL02','FIG02','MYT02'].findIndex(function(p){return s.indexOf(p)>=0});
   if(i>=0)t.style.backgroundImage='url('+F(i,'_m')+')'})}
})();
