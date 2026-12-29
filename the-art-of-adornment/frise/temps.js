/* La frise, sans cadre. Base validée : collage en ligne, paravent, nom debout, planche, parallaxe, règle vraie, échelle exacte, réticule, compteur dans le cadre. La carte graduée et ses cotes restent disponibles (« Telle que validée »). Ni trait d'or ni losange sous la souris. */
(function(){'use strict';
var cl=document.getElementById('cl'),tr=document.getElementById('tr'),vp=document.getElementById('vp');if(!cl||!tr)return;
/* nom, dates, œuvres */
var EPN=[
 ['La Préhistoire','Paléolithique moyen',[0],'Bien avant l’image et l’écriture, l’humanité perce des coquillages pour s’en parer : le premier des arts commence là.'],
 ['L’Antiquité','IIIe millénaire av. J.-C. – Ve siècle',[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],'De Ur à Rome, l’or s’allie aux pierres de couleur, et la parure accompagne les puissants jusque dans la tombe.'],
 ['Le Moyen Âge','Ve – XVe siècle',[16,17,18,19,20,21,22,23,24,25,26,27,28],'De Byzance à Bruges, le joyau porte la majesté des empereurs, puis passe à l’établi de l’orfèvre.'],
 ['La Renaissance','XVe – XVIe siècle',[29,30,31,32,33,34],'Le joyau entre dans le portrait des princes et dans le droit des royaumes, où François Ier fait de huit pierres le bien inaliénable de la Couronne.'],
 ['Le Grand Siècle','XVIIe siècle',[35,36,37,38,39,40],'La perle règne, de la cour moghole aux ateliers de Delft, tandis que la taille du diamant multiplie ses facettes.'],
 ['Les Lumières','1715 – 1789',[41,42,43,44,45,46],'La gemme quitte le cabinet de merveilles pour le laboratoire, où Lavoisier regarde le diamant disparaître dans le feu.'],
 ['Le XIXe siècle','1789 – 1914',[47,48,49,50,51,52,53,54,55,56,57,58,59],'La République disperse les diamants de la Couronne : le joyau passe des rois aux fortunes privées et aux grandes Maisons.'],
 ['L’Art déco','1910 – 1940',[60,61,62,63,64],'La ligne se tend et la prouesse technique devient un langage, tandis que les pierres des maharajas viennent se faire remonter à Paris.'],
 ['Les Trente Glorieuses','1945 – 1975',[65,66],'Une phrase de publicité fait du diamant une promesse d’éternité, et le bijou, plus léger, se porte désormais tous les jours.'],
 ['Le temps présent','depuis 1975',[67,68,69],'Les Maisons rassemblent leur propre histoire et le diamant doit prouver d’où il vient, pendant que les joyaux de la Couronne, un matin d’octobre, quittent le Louvre par une fenêtre.']];
var CAP=[["","Les coquillages de Bizmoune","reproduction, musée de la Parure, Rabat · photo Manfred Ewel, CC BY-SA 4.0"],["","Parure de tête, Ur, art sumérien","vers 2600-2500 av. J.-C."],["","Pectoral de Sithathoryunet","vers 1887-1878 av. J.-C."],["","Collier menat de Malqata","vers 1386-1347 av. J.-C."],["","Collier floral des funérailles de Toutânkhamon","vers 1328-1318 av. J.-C."],["","Amulette à tête de bélier, période koushite","vers 721-664 av. J.-C."],["","Torque en or, art celte","VIe-IVe siècle av. J.-C."],["","Couronne en or, art étrusque","IVe-IIIe siècle av. J.-C."],["","Diadème en forme de fronton, art grec","vers 330-300 av. J.-C."],["","Bracelet au nœud d’Héraclès, art grec hellénistique","IIIe-IIe siècle av. J.-C."],["","Résille d’or à médaillon, art grec ptolémaïque","vers 200-150 av. J.-C."],["","Camée au double capricorne, art romain","vers 27 av. J.-C. - 14 apr. J.-C."],["","Fibule ailée, art romain","100-200"],["","Collier d’or aux pendentifs monétaires, art romain","IIIe siècle"],["","Pendentif-amulette, sphère de cristal de roche","IVe-Ve siècle"],["","Fibule ansée, art germanique oriental","400-450"],["","Pectoral aux monnaies, art byzantin","vers 539-550"],["","Bracelet orné de pierres, art byzantin","500-700"],["","Collier de coquillages, Venado Beach","Ve-Xe siècle"],["","Broche ovale, art viking","900-1000"],["","Pendentif en croissant aux oiseaux affrontés, Égypte","XIe siècle"],["","Pendentif de tempe aux oiseaux, Rus’ de Kiev","vers 1000-1200"],["","Pendentif reliquaire de la reine Marguerite de Sicile, Angleterre","1174-1177"],["","Broche annulaire, Allemagne","vers 1340-1349"],["","Bague, Angleterre","XIVe siècle"],["Fra Filippo Lippi","Portrait de femme et d’homme à une fenêtre","vers 1440"],["Petrus Christus","Un orfèvre dans son atelier","1449"],["","Broche aux lettres formant « Amor », France","milieu du XVe siècle"],["","Bague au nom du pape Paul II","1464-1471"],["Lorenzo Lotto","Vénus et Cupidon","années 1520"],["","Les joyaux de la Couronne","1530"],["Giovanni Jacopo Caraglio","Bona Sforza, reine de Pologne, camée","vers 1530-1540"],["Hans Holbein le Jeune","Lady Lee (Margaret Wyatt)","début des années 1540"],["","Masque-pendentif de la reine mère Idia, Bénin","XVIe siècle"],["Pierre Woeiriot de Bouzey","Projet de bague-montre, Livre d’aneaux d’orfèvrerie","1561"],["","Pendentif à Neptune sur un monstre marin","début du XVIIe siècle"],["Maître P.R.K.","Modèle de pendentif au monogramme IHS","1609"],["Jean Toutin","Pendentif en forme de scarabée","1619"],["Nanha","L’Empereur Shah Jahan et son fils Dara Shikoh","vers 1620"],["Chitarman","Shah Jahan sur une terrasse, tenant un pendentif à son portrait","1627-1628"],["Johannes Vermeer","Étude de jeune femme","vers 1665-1667"],["","Joaillerie, album de modèles, planche 2","1770 ou après"],["Joseph Wright of Derby","Portrait de femme à la boucle d’oreille","1770-1772"],["","Le diamant dans le feu","1772"],["Giovanni Pichler","Jeune femme à la torche et au vase, camée","vers 1770-1790"],["Nicolas Antoine Taunay","Grand Collier en Brillants des Srs Boehmer et Bassange","vers 1785"],["Jacques Louis David","Antoine Laurent Lavoisier et son épouse","1788"],["Wetherell & Janaway","Montre","vers 1790"],["James Tassie","Le tsarévitch Paul et Maria Feodorovna","1791"],["Thomas Seir Cummings","Les Perles d’une mère","1841"],["Luigi Saulini","Parure : diadème, collier et broche","milieu du XIXe siècle"],["Jean-Auguste-Dominique Ingres","La Princesse de Broglie","1851-1853"],["Franz Xaver Winterhalter","L’Impératrice Eugénie","1854"],["Tiffany & Co.","Broche de deuil","1868"],["Eugène Fontenay","Collier","vers 1870"],["Castellani","Collier archéologique","vers 1880"],["Charles Sprague Pearce","Le Joaillier arabe","vers 1882"],["","La vente des diamants de la Couronne","1887"],["Tiffany & Co.","Ornement de corsage","1880-1895"],["Marcus & Co.","Broche","vers 1900"],["Ferdinand Hauser","Broche","vers 1912-1913"],["","La Tank","1919"],["","Les perles de culture","1924"],["","Le collier de Patiala","1928"],["","Le serti mystérieux","1933"],["","A Diamond Is Forever","1947"],["","L’Alhambra","1968"],["","La collection Cartier","1983"],["","Le processus de Kimberley","2003"],["","La galerie d’Apollon","2025"]];
var K=EPN.length,YR=[[-160000,-12000],[-3000,476],[476,1492],[1492,1600],[1600,1715],[1715,1789],[1789,1914],[1910,1940],[1945,1975],[1975,2026]],NOW=2026;
/* base validée le 16 décembre à 13 h 05 : la diagonale, ample, poussière bleue et fine, profondeur légère, l'épingle, sans ombres, sans trait, la couronne détourée, la nuit des temps */
var O={ouv:'planche',mat:'encre',fil:'vraie',fond:'diagonale',cpt:'angle',larg:'pleine',repos:'annees',tete:'duree',tic:'partout',haut:'grand',txt:'un',pous:'bleu',prof:'legere',clic:'epingle',omb:'sans',rap:'point',amp:'ample',dens:'fine',cour:'libre',
 /* les nouvelles pistes : présence du ciel, mouvement des œuvres, trait de la ligne, phrase, apparition, années au repos, compteur, cartel, souris */
 pres:'voile',mouv:'clic',lig:'fine',phr:'aupres',app:'mot',ann:'flot',cmp:'chiffres',car:'droite',sou:'fleche',
 /* validé à 18 h 06 : les bijoux dessus et leurs images dessous, la règle d'encre, le temps parcouru, les bornes des époques, les grands titres, le texte auprès de l'œuvre */
 dis:'nature',lgn:'encre',lux:'aujourdhui',dat:'bornes',per:'titres',
 /* 18 h 06 : les deux rives nommées, le temps parcouru en couleur, les images en passe-partout, l'époque qui s'éclaire au survol, les bornes en italique, les chiffres de la règle autour de la souris, le titre de l'époque ouverte en grand, le texte en plus grand */
 riv:'survol',esp:'regulier',cad:'nu',srv:'voile',coul:'passe',bst:'discretes',chf:'aucun',ttr:'grand',blk:'verre',
 /* 18 h 37 : la traversée (une longue piste parcourue en faisant défiler la page), les chapitres des époques, le jour qui se lève le long du temps */
 exp:'plein',tav:'glisse',tdir:'avant',tch:'fixe',ttx:'centre',atm:'vivant',
 /* 17 décembre : la composition étagée, les dates en traits sur la règle, les ruptures d'échelle en fondu, le mot de l'époque, le caractère des titres, l'année qui défile sous la souris, les œuvres au repos */
 cps:'etagee',rep:'traits',rup:'fondu',mot:'avec',typ:'epoque',cpr:'suit',rps:'couleur',pln:'rangs',
 /* 17 décembre, 11 h : la nuit de l'application, la fuite du temps, le relief à la souris, l'ouverture chronologique, le trait qui s'épaissit, le cartel de verre */
 fdn:'clair',prs:'fuite',rlf:'souris',ouvr:'chrono',trt:'croit',
 /* 11 h 20 : le voyage dans la profondeur */
 vue:'profondeur',zcote:'cotes',
 /* 11 h 40 : le fond du voyage, sans aplat ; le reflet ; le sol gradué */
 zfd:'ciel',zref:'reflet',zsol:'gradue',
 /* 11 h 50 : la brume des lointains, les étoiles en traits, le regard, l'œuvre en grand, les années au sol, l'horizon, le grain, le cartel mot à mot */
 zbr:'brume',zet:'traits',zreg:'souris',zgr:'grand',zan:'sol',zhor:'brume',zgrn:'grain',zmot:'mot',
 /* 12 h 10 : les distances du temps, les œuvres qui se tournent, le départ et l'arrivée, la lumière des époques, les époques au bas */
 zdist:'temps',zrot:'face',zrec:'recit',zlum:'epoques',znav:'barre',
 /* 12 h 20 : l'objet sous la main, le survol des lointains, les portes des époques, le sillage, l'arrêt sur chaque œuvre */
 zobj:'fixe',zsv:'survol',zpt:'sans',zsil:'sillage',zarr:'libre',
 /* 12 h 30 : les œuvres restent de face ; plus de traits noirs : le fil et les traits du sol en lumière */
 zfil:'sans',zlig:'sans',zsolm:'pierre',zomb:'ombre',zaur:'aura',zcam:'oeil',zfoc:'grand',ztai:'monumentale',zpos:'constellation',zseu:'brume',ztit:'carte',zyr:'sans',zstar:'etoiles',zcar2:'cote',zpas:'lent',zfocus:'seule',zplein:'plein',zera:'commun',zsoc:'sans',zsun:'sans',zan3:'grande',zcar3:'verre',zcpt:'coin',zent:'brume',zmar:'sans',zecr:'sans',ztsol:'titre',zpose:'sans',zloin:'proche',zepu:'complet',zflq:'sans',ztg:'capitales',ztsc:'complet',zan4:'encre',zkso:'ciel',zcon:'douce',zvou:'plate',zbrc:'blanche',zbar:'barre',zgrv:'presentes',zcol:'couleur',zras:'rasante',zsie:'siecles',zgrc:'sepia',zgk:'mesuree',zall:'allee',zint:'graves',zecl:'brume',zrom:'arabes',zan5:'cote',zpie:'claire',zpro:'distance',zslg:'grandes',zrfl:'net',zlw:'large',zlbd:'dates',zlcur:'annee',zlnm:'tous',zlit:'capitales',zlink:'sepia',zlgh:'fantomes',zlcu:'agrandie',zlsp:'continue',zltt:'titre',zlhv:'parcourir',zlep:'sans',zlyt:'capitales',zlfx:'fin',zlnv:'date',zlpa:'gradue',zlcn:'sans',zombl:'douce',zcarl:'interieur',zfin:'aujourdhui',zcadr:'droit',zlmg:'sans',zlpc:'epoque',zlh2:'air',zlsel:'sans',zlnum:'sans',zsnp:'epoques',zcart:'grande',zpass:'sans',zpage:'lin',zcnt:'mesure',zkt:'mesure',zcar8:'mesure',zhal:'blanc',zcf:'cormorant',zbrt:'blanche',zvmat:'nues',zpous:'perle',zfmt:'panoramique',zpol:'mate',zgf:'cormorant',zgcol:'gris',zdisp:'cormorant',zglass:'clair',zfond:'doux',zlab:'garamond',zcar9:'droit',zprop:'large',zesp:'ample',zhud:'discret',zkae:'aere',zkph:'phrase',zcara:'mesure',zvig:'grandes',zgess:'toutes',zgsz:'discrete',zciel:'dense',zseule:'seule',zcleg:'legende',zmarg:'respire',zgth:'fin',zgrefl:'sans',zgtint:'incolore',zgsh:'portee',zcartw:'mesuree',zcrt3:'romain',zcrt4:'encre',zcapp:'fondu',zcarh:'toujours',zinv:'sans',zfinb:'sans',zcpos:'milieu',zclet:'sans',zlqr:'douce',zlqt:'fumee',zlqd:'simple',zlqa:'arrondis',zlqk:'sans',zlqc:'sans',zlqdock:'dock',zlqv:'nues',zlight:'fixe',zchrom:'irise',zpill:'texte',zbtns:'boutons',zdhud:'sans',zdcap:'arrondie',zdhide:'discret',zdcur:'sans',zdmag:'sans',zgrav:'sans',zcin:'fondu',zcline:'ensemble',zdpos:'posee',zgtw:'fumee',zdband:'sans',zcau:'sans',zsocle:'sans',zralent:'regulier',zvoile:'sans',zcany:'oui',zbornes:'sans',zhov:'sans',ztitres:'capitales',zhudit:'capitales',zcpit:'romaine',zcalign:'gauche',zcomp:'tel',zbords:'haut',zlumi:'naturelle',zcink:'encre',zrubc:'rouge',zaube:'sans',zlev:'sans',zbokeh:'sans',zprev:'image'};
/* focus : l'œuvre survolée grandit ; negatif : à l'ouverture d'une époque, ses œuvres se révèlent depuis leur négatif d'argent */
var TL={pli:0,lum:0,para:1,exact:1,reticule:0,inter:0,figures:0,croix:0,voyage:1,cartel:1,echelle:1,clavier:1,loupe:0,rubrique:0,lanterne:0,legende:0,mini:0,mesure:0,point:0,focus:1,negatif:0,nuit:1,halley:0,cons:0,
 /* naviguer : les noms d'époques, les dates, le pavé tactile, les deux bouts de la ligne */
 nvepo:1,nvdat:1,nvpad:1,nvbout:1,
 /* les correspondances : l'œuvre regardée se relie, par des arcs d'argent, aux œuvres de sa rubrique */
 corr:0,
 /* 18 h 06 : voyager en glissant ; passer d'une œuvre à la suivante de la même rubrique */
 nvgl:1,nvrub:1};
var RUB=['Héritage vivant','Gemmes','Marchés','Maisons','Homo adornatus'],RUBL=RUB.map(function(r){return r.toLowerCase()});
location.search.replace(/[?&](\w+)=([\w-]+)/g,function(_,k,v){if(k in O)O[k]=v;if(k in TL)TL[k]=+v});
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function q(s){return [].slice.call(tr.querySelectorAll(s))}
function off(){var m=/translate3d\((-?[\d.]+)px/.exec(tr.style.transform||'');return m?+m[1]:0}
function cla(x){return x<0?0:x>1?1:x}
/* les nombres en toutes lettres (orthographe traditionnelle) */
var U0=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'],DZ=['','dix','vingt','trente','quarante','cinquante','soixante'];
function w99(n){if(n<17)return U0[n];if(n<20)return 'dix-'+U0[n-10];var d=Math.floor(n/10),u=n%10;if(d<7)return DZ[d]+(u===0?'':u===1?' et un':'-'+U0[u]);if(d===7)return 'soixante'+(u===1?' et onze':'-'+w99(10+u));if(d===8)return u===0?'quatre-vingts':'quatre-vingt-'+U0[u];return 'quatre-vingt-'+w99(10+u)}
function w999(n,fin){var c=Math.floor(n/100),r=n%100,s='';if(c)s=(c>1?U0[c]+' ':'')+'cent'+(c>1&&r===0&&fin?'s':'');if(r)s+=(s?' ':'')+(fin||r!==80?w99(r):'quatre-vingt');return s}
function words(n){n=Math.abs(Math.round(n));if(n===0)return 'zéro';var m=Math.floor(n/1000),r=n%1000,s='';if(m)s=(m>1?w999(m,false)+' ':'')+'mille';if(r)s+=(s?' ':'')+w999(r,true);return s}
function sm(a,b,x){x=cla((x-a)/(b-a));return x*x*(3-2*x)}
function lerp(a,b,t){return a+(b-a)*t}
var NGT=false;
function ink(a){return (NGT?'rgba(236,230,216,':'rgba(38,34,30,')+(+a).toFixed(3)+')'}
function gold(a){return 'rgba(164,130,63,'+(+a).toFixed(3)+')'}
/* la matière : la couleur des tracés */
var MATC={encre:'38,34,30',bleu:'24,50,104',or:'128,96,34',relief:'84,68,40'};
var LCO='';
function lc(a){a=+a;if(LCO)return 'rgba('+LCO+','+a.toFixed(3)+')';if(NGT)return 'rgba(236,230,216,'+Math.min(1,a*1.05).toFixed(3)+')';if(O.mat==='or')a=Math.min(1,a*1.15);return 'rgba('+(MATC[O.mat]||MATC.encre)+','+a.toFixed(3)+')'}
function nfm(v){return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f')}
function cf(v){return yfmt(v).replace(/[  ]/g,' ')}
function yfmt(v){var a=Math.abs(Math.round(v)),t=String(a);if(a>=10000)t=t.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (v<0?'− ':'')+t}
cl.classList.add('tps');
/* ZM : le grossissement de la frise (pleine largeur, ou zoom de la page qui l'accueille) ; les tracés suivent sa finesse */
var DP0=window.devicePixelRatio||1,dpr=Math.min(2,DP0),ZM=1;

/* ——— les calques. Aucun masque ni découpe CSS autour des tracés : tout fondu se fait dans le dessin lui-même. ——— */
var tf=el('div','tf'),tfa=el('div','tfa'),tfc=el('canvas','tfc'),lum=el('div','lum','<i></i>'),ste=el('canvas','ste'),lant=el('div','lant'),loupe=el('div','loupe'),cart=el('p','cart'),yc=el('div','yc','<span class="odo"></span><small></small><small class="ms"></small>'),lgd=el('div','lgd','<span>Échelle</span><i></i><b></b><em></em>');
tf.appendChild(tfa);tf.appendChild(tfc);tf.appendChild(lum);cl.insertBefore(tf,cl.firstChild);cl.insertBefore(ste,vp);
cl.appendChild(lant);cl.appendChild(loupe);cl.appendChild(cart);cl.appendChild(yc);cl.appendChild(lgd);
var lnc=el('canvas','lnc'),fx=lnc.getContext('2d'),sx=ste.getContext('2d');
var fil=el('div','tfil','<i class="tl"></i><i class="tp"></i><svg class="ta" viewBox="0 0 13 12"><path d="M2 1l9 5-9 5"/></svg><span class="tn">aujourd’hui</span>'),tp=fil.querySelector('.tp');
var gls=el('div','gls'),glc=el('div','glc','<i></i>'),ret=el('div','ret','<b></b><i></i>');
var et=el('div','et','<div class="etw"><span class="etn"></span><small class="etd"></small></div><p class="etp"></p>'),etn=et.querySelector('.etn'),etd=et.querySelector('.etd'),etp=et.querySelector('.etp');
var rd=el('div','rd','<span class="odo"></span><span class="rdl"><b></b><i></i></span>');
var SV='http://www.w3.org/2000/svg',rqf=document.createElementNS(SV,'svg'),rqp=document.createElementNS(SV,'path');rqf.setAttribute('class','rqf');rqf.setAttribute('width','1');rqf.setAttribute('height','1');rqf.appendChild(rqp);
(function(){var d='',a;for(a=0;a<360;a+=5){var r0=a%45===0?76:a%15===0?80:83,c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);d+='M'+(c*r0).toFixed(1)+' '+(s*r0).toFixed(1)+'L'+(c*88).toFixed(1)+' '+(s*88).toFixed(1)}
 loupe.innerHTML='<svg viewBox="-88 -88 176 176"><path d="'+d+'"/><path d="M-16 0H-4M4 0H16M0 -16V-4M0 4V16"/></svg><b>× 2,5</b>'})();
var E=[],T=[],C=[],IM=[],TP=[],G=[],B=[],w=[],Wc=[],Sc=[],ok=[],sp=[],lk=[],SIDE=[],EB=[],EN=[],TBd=[],eraI=[],eraM=[],SCL=[],TXS=[],TYS=[],FA=[],XD=[],XE=[],XF=[],yb=298,TB=84,HSV=476,TRW=1200,pano=false,built=false,LOW=0;

function geo(){E=q('.el');T=q('.dt');C=q('.cn');if(E.length<13||T.length<13)return false;IM=E.map(function(e){return e.querySelector('img')});
 TP=T.map(function(t){return [].slice.call(t.querySelectorAll('p,.rb'))});
 G=E.map(function(e,i){var rb=T[i].querySelector('.rb'),y=T[i].querySelector('.y');if(!T[i]._y)T[i]._y=y.textContent;return {x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight,cx:e.offsetLeft+e.offsetWidth/2,bas:e.classList.contains('bas'),dx:T[i].offsetLeft+14,nx:C[i].offsetLeft,up:T[i].classList.contains('up'),tl:T[i].offsetLeft,tt:T[i].offsetTop,th:T[i].offsetHeight,tw:T[i].offsetWidth,kind:(e.className.match(/k-(\w+)/)||['',''])[1],rb:rb?rb.textContent.trim():'',ri:RUBL.indexOf(rb?rb.textContent.trim().toLowerCase():''),yr:parseFloat(T[i]._y.replace(/[^\d−-]/g,'').replace('−','-'))}});
 var X0=EPN.map(function(e){return Math.min.apply(null,e[2].map(function(i){return G[i].x}))}),X1=EPN.map(function(e){return Math.max.apply(null,e[2].map(function(i){return G[i].x+G[i].w}))});
 WTR=null;pano=!(cl.dataset.lay==='fit'&&cl.clientWidth>900);B=[Math.max(pano?-24:4,X0[0]-8)];for(var k=1;k<K;k++)B.push((X1[k-1]+X0[k])/2);B.push(X1[K-1]+12);
 var bs=tr.querySelector('.cl-base');yb=bs?parseFloat(bs.style.top)||298:298;TB=parseFloat(getComputedStyle(cl).getPropertyValue('--TB'))||84;HSV=parseFloat(getComputedStyle(cl).getPropertyValue('--hs'))||476;cl.style.setProperty('--yb',yb+'px');TRW=tr.offsetWidth;
 w=[];for(k=0;k<K;k++)w.push(B[k+1]-B[k]);var tot=B[K]-B[0];WO=w.map(function(v,k2){var sum=0;w.forEach(function(u,m){if(m!==k2)sum+=Math.min(u*.42,40)});return tot-sum});Wc=w.slice();ok=w.map(function(){return 0});sp=ok.slice();lk=ok.slice();SIDE=ok.map(function(){return 1});SCL=G.map(function(){return 1});TXS=G.map(function(){return 0});TYS=TXS.slice();FA=TXS.slice();
 eraI=G.map(function(g,i){for(var j=0;j<K;j++)if(EPN[j][2].indexOf(i)>=0)return j;return 0});eraM=G.map(function(g,i){return EPN[eraI[i]][2].indexOf(i)});
 XF=EPN.map(function(e,k2){var P=[[YR[k2][0],B[k2]]];e[2].forEach(function(i){P.push([G[i].yr,G[i].nx])});P.push([YR[k2][1],B[k2+1]]);return mono(P)});
 /* au repos sans textes, l'année descend se poser au-dessus de son filet */
 T.forEach(function(t,i){var y=t.querySelector('.y');G[i].yd=G[i].up?Math.max(0,t.offsetHeight-y.offsetTop-y.offsetHeight-9):0;t.style.setProperty('--yd',G[i].yd+'px')});
 cl.classList.toggle('pano',pano);
 bounds();return true}
/* l'échelle vraie : par époque, une courbe monotone année → position qui passe exactement par chaque date */
function mono(P){var n=P.length,d=[],m=[],i;for(i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
 return function(t){if(t<=P[0][0])return P[0][1];if(t>=P[n-1][0])return P[n-1][1];var i=0;while(t>P[i+1][0])i++;var h=P[i+1][0]-P[i][0],s=(t-P[i][0])/h,s2=s*s,s3=s2*s;return P[i][1]*(2*s3-3*s2+1)+h*m[i]*(s3-2*s2+s)+P[i+1][1]*(-2*s3+3*s2)+h*m[i+1]*(s3-s2)}}
function bounds(){Sc=[B[0]];for(var k=0;k<K;k++)Sc.push(Sc[k]+Wc[k])}
/* le nom debout réserve sa marge dans l'époque ouverte */
function pad(j){return pano||O.fil==='regle'?0:(O.ouv==='planche'?62:46)*(ok[j]||0)}
function M(x){var j=0;for(var c=1;c<K;c++)if(x>=B[c])j=c;var p=pad(j);return Sc[j]+p+(x-B[j])*(Wc[j]-p)/w[j]}
/* l'échelle exacte : à l'ouverture, l'échelle de l'époque devient régulière */
function lin(k,y){var pl=Math.min(112,Wc[k]*.2),pr=Math.min(66,Wc[k]*.12);return Sc[k]+pl+(Wc[k]-pl-pr)*(y-YR[k][0])/(YR[k][1]-YR[k][0])}
/* 17 décembre — l'échelle vraie, dans la frise même : une seule mesure pour toute la ligne, des origines à aujourd'hui */
var VR=false,VRT=0,WTR=null;
function TRX(y){return B[0]+(B[K]-B[0])*(y-YR[0][0])/(NOW-YR[0][0])}
function trueW(){var tot=B[K]-B[0],all=NOW-YR[0][0];return YR.map(function(r,k){return tot*((k<K-1?YR[k+1][0]:NOW)-r[0])/all})}
function YE(k){return VRT>.5&&k===0?YR[1][0]:YR[k][1]}
function PX(k,xn,y){var p=pad(k),a=Sc[k]+p+(xn-B[k])*(Wc[k]-p)/w[k],t=lk[k]||0;if(t>0)a+=(lin(k,y)-a)*t;return VRT>.001?a+(TRX(y)-a)*VRT:a}
function eraAt(x){var k=0;for(var c=1;c<K;c++)if(x>=Sc[c])k=c;return k}
function yearX(x){var k=eraAt(x),a=YR[k][0],b=YE(k),f=XF[k],c;for(c=0;c<22;c++){var m=(a+b)/2;if(PX(k,f(m),m)<x)a=m;else b=m}return Math.round((a+b)/2)}
/* les graduations : chaque trait est une année vraie ; elles se subdivisent à mesure que l'époque s'ouvre */
var STP=[1,5,10,50,100,500,1000,5000,10000,50000];
function eachTick(k,dmin,fn,age){var y0=YR[k][0],y1=YE(k),f=XF[k],ppy=Wc[k]/(y1-y0),si=0,o=age?NOW:0;
 while(si<STP.length-1&&STP[si]*ppy<dmin*.45)si++;var st=STP[si],a0=age?o-y1:y0,a1=age?o-y0:y1,v=Math.ceil(a0/st)*st;
 for(;v<=a1;v+=st){var lv=si;while(lv<STP.length-1&&v%STP[lv+1]===0)lv++;var y=age?o-v:v,ya=Math.max(y0,y-st),yz=Math.min(y1,y+st),d=STP[lv]*(PX(k,f(yz),yz)-PX(k,f(ya),ya))/(yz-ya);if(d<dmin)continue;fn(PX(k,f(y),y),v,d,lv)}}
function stepOf(k,dmin){var ppy=Wc[k]/(YR[k][1]-YR[k][0]),si=0;while(si<STP.length-1&&STP[si]*ppy<dmin)si++;return si}
function stepAt(k,y){var f=XF[k],y0=YR[k][0],y1=YR[k][1],dy=(y1-y0)/60,a=Math.max(y0,y-dy),b=Math.min(y1,y+dy),pp=Math.abs(PX(k,f(b),b)-PX(k,f(a),a))/Math.max(1e-6,b-a),si=0;while(si<STP.length-1&&STP[si]*pp<2.4)si++;return STP[si]}
function dur(k){return cf(YR[k][1]-YR[k][0])+' ans'}
/* le compteur à rouleaux */
function Odo(host){var s='<span class="osg">−</span>',i;for(i=5;i>=0;i--)s+='<span class="od"><span class="odc">0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9</span></span>';host.innerHTML=s;this.d=[].slice.call(host.querySelectorAll('.od')).reverse();this.c=this.d.map(function(x){return x.firstChild});this.sg=host.firstChild;this.v=null}
Odo.prototype.set=function(v){v=Math.round(v);if(v===this.v)return;this.v=v;var a=Math.abs(v),n=String(a).length,i;this.sg.classList.toggle('on',v<0);for(i=0;i<6;i++){var on=i<n;this.d[i].classList.toggle('on',on);this.d[i].classList.toggle('sp',i===3&&n>4);if(on)this.c[i].style.transform='translateY(-'+(Math.floor(a/Math.pow(10,i))%10)+'em)'}};
var OD1=new Odo(rd.firstChild),OD2=new Odo(yc.firstChild);

function build(){if(built)return;built=true;
 EPN.forEach(function(e,q){var b=el('div','eb','<i class="eg"></i><span class="ev">'+e[0]+'</span>');tr.insertBefore(b,tr.firstChild);EB.push(b);var n=el('div','en e'+q,'<b>'+e[0]+'</b><small></small><em class="es">'+e[1]+'</em>');n.style.setProperty('--ed',(e[2][0]*300+150)+'ms');tr.appendChild(n);EN.push(n)});
 E.forEach(function(e,i){e.appendChild(el('i','fg','fig. '+(i+1)))});
 tr.appendChild(rqf);tr.appendChild(gls);tr.appendChild(lnc);tr.appendChild(fil);tr.appendChild(glc);tr.appendChild(ret);tr.appendChild(et);G.forEach(function(){var b=el('i','tb');fil.appendChild(b);TBd.push(b)})}
function layout(){var TV=cl.dataset.lay==='trav',x0=TV?24:B[0]-52,x1=TV?TRW-48:Math.min(B[K]+64,TRW-12);fil._x=x0;fil.style.left=x0+'px';fil.style.width=(x1-x0)+'px';fil.style.top=(yb+6)+'px';lnc.style.left=x0+'px';lnc.style.top=(yb+6-YC)+'px';gls.style.top=(yb+6)+'px';glc.style.top=(yb-3)+'px';
 EN.forEach(function(n,k){n.querySelector('small').textContent=dur(k);var bb=n.querySelector('b'),ws=bb.textContent.split(' '),mw=0,s2=el('span');s2.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font:'+getComputedStyle(bb).font;document.body.appendChild(s2);ws.forEach(function(x){s2.textContent=x;mw=Math.max(mw,s2.offsetWidth)});s2.remove();n._mw=mw;
  /* la pleine largeur d'un titre d'une ligne : mesurée sur le titre lui-même (capitales et espacement compris) */
  var m0=n.style.maxWidth;n.style.maxWidth='none';n._fw=n.offsetWidth;n.style.maxWidth=m0});
 fsize();ssize();place()}
/* les époques en valeur : les titres d'une ligne (grands titres, capitales, accolade) se rangent sur deux rangs pour ne pas se toucher */
function PERW(){return O.per==='titres'||O.per==='capitales'||O.per==='accolade'}
function place(){bounds();var vw=cl.clientWidth,ctr=-off()+vw/2,k,i,RW=[-1e9,-1e9];
 for(k=0;k<K;k++){var b=EB[k],n=EN[k],a=Sc[k],ww=Wc[k],o=ok[k],fo=foldOf(k);b.style.left=a.toFixed(1)+'px';b.style.width=ww.toFixed(1)+'px';b.style.setProperty('--o',o.toFixed(3));b.style.setProperty('--sp',sp[k].toFixed(3));var rg=O.per==='lumiere'&&!pano?((k%2?.22:1)*(1-.8*amp)).toFixed(3):'0';if(b._rg!==rg){b._rg=rg;b.style.setProperty('--r',rg)}
  b.style.setProperty('--nx',(fo?lerp(50,fo.side<0?38:62,fo.s):50).toFixed(1)+'%');b.style.setProperty('--sq',(fo?lerp(1,.82,fo.s):1).toFixed(3));
  var PW=PERW();n.style.maxWidth=PW?'none':Math.max(40,ww-12).toFixed(0)+'px';if(n._nr!==(ww<74)){n._nr=ww<74;n.classList.toggle('nr',n._nr)}var cx=a+ww/2;if(pano&&ww>vw*.7)cx=Math.max(a+vw*.32,Math.min(a+ww-vw*.32,ctr));
  var hw=((PW?n._fw:n._mw)||50)/2,gq=PW?16:12,rw=pano||cx-hw>=RW[0]+gq?0:cx-hw>=RW[1]+gq?1:(RW[1]<RW[0]?1:0);if(PW&&!pano&&cx-hw<RW[rw]+gq)cx=Math.min(RW[rw]+gq+hw,vw-hw-8);RW[rw]=cx+hw;if(n._rw!==rw){n._rw=rw;n.classList.toggle('r2',!!rw)}
  n.style.left=cx.toFixed(1)+'px';n.style.top=(-TB)+'px';n.style.opacity=((k===era&&!pano?1-Math.min(1,o*2.4):1-.5*amp*(pano?0:1)*(1-VRT))*(PW?sm(26,52,ww):sm((n._mw||50)-16,(n._mw||50)-2,ww))*(1-sp[k])).toFixed(3)}
 XD=G.map(function(g,i){return PX(eraI[i],g.nx,g.yr)-fil._x});XE=[];for(k=1;k<K;k++)XE.push(Sc[k]-fil._x);
 if(O.fil==='regle')for(i=0;i<TBd.length;i++)TBd[i].style.left=XD[i].toFixed(1)+'px';
 if(O.fil==='verre'){gls.style.left=Sc[0].toFixed(1)+'px';gls.style.width=(Sc[K]-Sc[0]).toFixed(1)+'px'}
 if(era>=0&&!pano){et.style.left=Sc[era].toFixed(1)+'px';et.style.width=Wc[era].toFixed(1)+'px'}
 drawLine();drawStage();rubr()}

/* ——— la scène : le papier, ses plis, la carte ——— */
var SW=0,SH=0,LDX=.6,LDY=.8,PD=34,PP=640,VX=600,VY=-60,intro=0;
function ssize(){SW=cl.clientWidth;SH=cl.clientHeight+TB;ste.width=Math.round(SW*dpr);ste.height=Math.round(SH*dpr)}
function sxh(x){return Math.round(x*dpr)/dpr+.5/dpr}
/* tracer selon la matière : à l'encre, ou gaufré dans le papier (une arête claire du côté de la lumière, une ombre de l'autre) */
function SP(c,p,a,lw){c.lineWidth=lw||.7;if(O.mat==='relief'){c.save();c.translate(-LDX*.8,-LDY*.8);c.strokeStyle='rgba(255,255,255,'+Math.min(1,a*2.8+.12).toFixed(3)+')';c.stroke(p);c.restore();c.save();c.translate(LDX*.8,LDY*.8);c.strokeStyle='rgba(84,68,40,'+Math.min(1,a*.95).toFixed(3)+')';c.stroke(p);c.restore()}else{c.strokeStyle=lc(a);c.stroke(p)}}
function FP(c,p,a){if(O.mat==='relief'){c.save();c.translate(LDX*1.1,LDY*1.1);c.fillStyle='rgba(84,68,40,'+Math.min(1,a*.55).toFixed(3)+')';c.fill(p);c.restore();c.save();c.translate(-LDX*1.1,-LDY*1.1);c.fillStyle='rgba(255,255,255,'+Math.min(1,a*1.2).toFixed(3)+')';c.fill(p);c.restore();c.fillStyle='#FAF7F0';c.fill(p)}else{c.fillStyle=lc(a);c.fill(p)}}
function TXc(a){return O.mat==='relief'?'rgba(84,68,40,'+Math.min(1,a*1.15).toFixed(3)+')':lc(a)}
function nfont(c,s){c.font='500 '+(s||7)+'px Outfit,sans-serif';if('letterSpacing' in c)c.letterSpacing='.6px'}
function ifont(c,s){c.font='italic 400 '+(s||12)+'px "EB Garamond",Georgia,serif';if('letterSpacing' in c)c.letterSpacing='0px'}
function arrowL(p,x,y,d){p.moveTo(x+d*4.2,y-2.4);p.lineTo(x,y);p.lineTo(x+d*4.2,y+2.4)}
/* le pli : une époque refermée se plie en deux, une face large qui regarde l'époque ouverte et un retour étroit dans l'ombre ; ses charnières restent au premier plan, son pli recule */
/* à l'entrée en scène, la carte arrive pliée et se déplie */
function foldOf(k){if(!TL.pli||pano)return null;var s;if(era<0){s=intro;if(s<.02)return null;return {s:s,side:k%2?1:-1,f:PP/(PP+PD*s)}}if(k!==era)SIDE[k]=k<era?-1:1;s=sp[k];if(s<.02)return null;return {s:s,side:SIDE[k],f:PP/(PP+PD*s)}}
function FG(k,ox){var fo=foldOf(k),xa=Sc[k]+ox,xb=Sc[k+1]+ox;return {fo:fo,xa:xa,xb:xb,xc:fo?xa+(xb-xa)*(fo.side<0?.76:.24):xa}}
function EY(g,x,y0,hy){var fo=g.fo;if(!fo)return y0;var t=x<=g.xc?(x-g.xa)/Math.max(1,g.xc-g.xa):(g.xb-x)/Math.max(1,g.xb-g.xc);return hy+(y0-hy)*(1+(fo.f-1)*cla(t))}
function paper(c,GS,t,bo,hy){var k,g,gr;
 for(k=0;k<K;k++){g=GS[k];var fo=g.fo;if(!fo)continue;var s=fo.s,xc=g.xc,yt=EY(g,xc,t,hy),y2=EY(g,xc,bo,hy),wa=fo.side<0?g.xa:g.xb,ra=fo.side<0?g.xb:g.xa;
  c.beginPath();c.moveTo(wa,t);c.lineTo(xc,yt);c.lineTo(xc,y2);c.lineTo(wa,bo);c.closePath();gr=c.createLinearGradient(wa,0,xc,0);gr.addColorStop(0,'rgba(255,255,255,'+(.55*s).toFixed(3)+')');gr.addColorStop(.3,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(92,74,44,'+(.085*s).toFixed(3)+')');c.fillStyle=gr;c.fill();
  c.beginPath();c.moveTo(xc,yt);c.lineTo(ra,t);c.lineTo(ra,bo);c.lineTo(xc,y2);c.closePath();gr=c.createLinearGradient(xc,0,ra,0);gr.addColorStop(0,'rgba(74,58,32,'+(.3*s).toFixed(3)+')');gr.addColorStop(1,'rgba(74,58,32,'+(.12*s).toFixed(3)+')');c.fillStyle=gr;c.fill();
  c.lineWidth=.7;c.strokeStyle='rgba(60,46,24,'+(.42*s).toFixed(3)+')';c.beginPath();c.moveTo(sxh(xc),yt);c.lineTo(sxh(xc),y2);c.stroke();
  c.strokeStyle='rgba(255,255,255,'+(.9*s).toFixed(3)+')';c.beginPath();c.moveTo(sxh(xc+fo.side),yt);c.lineTo(sxh(xc+fo.side),y2);c.stroke()}
 /* l'époque ouverte passe devant : son ombre tombe sur ses voisines */
 if(TL.pli&&!pano&&era>=0){var o=ok[era],xl=GS[era].xa,xr=GS[era].xb,w2=18;
  if(era>0&&o>.02){gr=c.createLinearGradient(xl-w2,0,xl,0);gr.addColorStop(0,'rgba(60,46,24,0)');gr.addColorStop(1,'rgba(60,46,24,'+(.2*o).toFixed(3)+')');c.fillStyle=gr;c.fillRect(xl-w2,t,w2,bo-t)}
  if(era<K-1&&o>.02){gr=c.createLinearGradient(xr,0,xr+w2,0);gr.addColorStop(0,'rgba(60,46,24,'+(.2*o).toFixed(3)+')');gr.addColorStop(1,'rgba(60,46,24,0)');c.fillStyle=gr;c.fillRect(xr,t,w2,bo-t)}}}
function loop(p,GS,t,bo,hy,d){var a=GS[0].xa-d,b=GS[K-1].xb+d,k,g;p.moveTo(a,t-d);for(k=0;k<K;k++){g=GS[k];if(g.fo)p.lineTo(g.xc,EY(g,g.xc,t,hy)-d);p.lineTo(k<K-1?g.xb:b,t-d)}p.lineTo(b,bo+d);for(k=K-1;k>=0;k--){g=GS[k];if(g.fo)p.lineTo(g.xc,EY(g,g.xc,bo,hy)+d);p.lineTo(k>0?g.xa:a,bo+d)}p.closePath()}
function caseQ(p,g,ca,cb,y0,hy,d0,d1){var xs=[ca,cb],i;if(g.fo&&g.xc>ca+.5&&g.xc<cb-.5)xs=[ca,g.xc,cb];for(i=0;i<xs.length-1;i++){var x0=xs[i],x1=xs[i+1],ya=EY(g,x0,y0,hy),y2=EY(g,x1,y0,hy);p.moveTo(x0,ya+d0);p.lineTo(x1,y2+d0);p.lineTo(x1,y2+d1);p.lineTo(x0,ya+d1);p.closePath()}}
/* la carte chronographique : chaque graduation de la règle se prolonge sur toute la hauteur. En perspective, les lignes fuient vers un point que la souris déplace. */
function chart(c,GS,ox,t,bo,hy,pv){var lab=[],k,pt=new Path2D();
 GS.forEach(function(g,k){var fl=g.fo?1-g.fo.s:1,xa=g.xa,xb=g.xb,P=[new Path2D(),new Path2D(),new Path2D()],ph=new Path2D(),y,j;
  if(fl>.03&&xb-xa>6){c.save();c.beginPath();c.rect(xa,t,xb-xa,bo-t);c.clip();
   eachTick(k,9,function(x,v,d){x+=ox;if(x<xa+2||x>xb-2)return;var gq=sm(9,120,d),p=P[gq<.3?0:gq<.7?1:2];
    if(pv){p.moveTo(VX+(x-VX)*(t-VY)/(hy-VY),t);p.lineTo(VX+(x-VX)*(bo-VY)/(hy-VY),bo)}else{var X=sxh(x);p.moveTo(X,t);p.lineTo(X,bo)}
    if(!pv){lab.push([x,v,d,xa,xb,fl]);if(TL.marges&&!g.fo){var X2=sxh(x),tl=d>60?4.5:2.6;pt.moveTo(X2,t-tl);pt.lineTo(X2,t);pt.moveTo(X2,bo);pt.lineTo(X2,bo+tl)}}});
   if(pv){for(j=-5;j<30;j++){y=VY+(hy-VY)*Math.pow(.89,j);if(y>t+3&&y<bo-3){ph.moveTo(xa,sxh(y));ph.lineTo(xb,sxh(y))}}}else for(y=t+26;y<bo-8;y+=26){ph.moveTo(xa,sxh(y));ph.lineTo(xb,sxh(y))}
   SP(c,ph,(pv?.1:.05)*fl,.6);SP(c,P[0],.065*fl,.6);SP(c,P[1],.125*fl,.6);SP(c,P[2],.21*fl,.6);c.restore()}
  /* la bordure graduée des cartes : une case pleine, une case claire, chacune vaut un pas de temps */
  var f=XF[k],st=STP[stepOf(k,13)],y0=YR[k][0],y1=YR[k][1],yy,pc=new Path2D();
  for(yy=Math.floor(y0/st)*st;yy<y1;yy+=st){if(Math.abs(Math.round(yy/st))%2)continue;var ya=Math.max(y0,yy),yz=Math.min(y1,yy+st),ca=Math.max(xa+1,PX(k,f(ya),ya)+ox),cb=Math.min(xb-1,PX(k,f(yz),yz)+ox);if(cb<=ca)continue;caseQ(pc,g,ca,cb,t,hy,-4,-.6);caseQ(pc,g,ca,cb,bo,hy,.6,4)}
  if(!TL.marges)FP(c,pc,.88)});
 if(TL.marges)SP(c,pt,.8,.7);
 var pe=new Path2D();for(k=1;k<K;k++){var X=sxh(GS[k].xa);pe.moveTo(X,t);pe.lineTo(X,bo)}SP(c,pe,.4,.7);
 var po=new Path2D();loop(po,GS,t,bo,hy,0);loop(po,GS,t,bo,hy,4.5);SP(c,po,.85,.8);
 nfont(c,6.8);c.textAlign='center';lab.forEach(function(l){var s=cf(l[1]),tw=c.measureText(s).width+10,al=sm(tw*1.1,tw*1.6,l[2])*l[5];if(al<.03||l[0]-tw/2<l[3]+2||l[0]+tw/2>l[4]-2)return;c.fillStyle=TXc(.66*al);c.fillText(s,l[0],t+13)})}
/* les cotes : chaque époque cotée comme sur un dessin technique, avec sa durée */
function cotes(c,ox){nfont(c,7.2);c.textAlign='center';var p=new Path2D(),k,L=[];for(k=0;k<K;k++){var a=Sc[k]+ox+5,b=Sc[k+1]+ox-5,y=sxh(TB-15),wd=b-a,s=dur(k),tw=c.measureText(s).width+12,m=(a+b)/2;if(wd<6)continue;
  p.moveTo(sxh(a),y-5);p.lineTo(sxh(a),y+5);p.moveTo(sxh(b),y-5);p.lineTo(sxh(b),y+5);
  if(wd>tw+24){p.moveTo(a,y);p.lineTo(m-tw/2,y);p.moveTo(m+tw/2,y);p.lineTo(b,y);arrowL(p,a+.5,y,1);arrowL(p,b-.5,y,-1);L.push([s,m,y+2.6,ok[k]])}else if(wd>16){p.moveTo(a,y);p.lineTo(b,y)}}
 SP(c,p,.6,.7);L.forEach(function(l){c.fillStyle=TXc(.66+.3*l[3]);c.fillText(l[0],l[1],l[2])})}
function croix(c,ox){var k,r,ys=[sxh(TB+24),sxh(TB+yb-178),sxh(SH-44)],p=new Path2D();for(k=0;k<=K;k++){var x=sxh(Sc[k]+ox);if(k>0&&k<K&&Math.min(Wc[k-1],Wc[k])<30&&k%2)continue;for(r=0;r<3;r++){p.moveTo(x-5,ys[r]);p.lineTo(x+5,ys[r]);p.moveTo(x,ys[r]-5);p.lineTo(x,ys[r]+5)}}
 [[16,16],[SW-16,16],[16,SH-16],[SW-16,SH-16]].forEach(function(q2){p.moveTo(q2[0]+4.5,q2[1]);p.arc(q2[0],q2[1],4.5,0,6.283);p.moveTo(q2[0]-8,sxh(q2[1]));p.lineTo(q2[0]+8,sxh(q2[1]));p.moveTo(sxh(q2[0]),q2[1]-8);p.lineTo(sxh(q2[0]),q2[1]+8)});SP(c,p,.6,.7)}
/* la comète de Halley : ses passages au périhélie, à leur année vraie, haut au-dessus de la ligne. Dessin fixe ; son nom se lit quand la souris approche de l'année. */
var HAL=[[1456,1],[1531,1],[1759,2],[1910,3],[1986,6]];
function halley(c,ox){if(!TL.halley||!SKY[O.fond])return;var y0=TB+(pano?34:20),i;
 for(i=0;i<HAL.length;i++){var yr=HAL[i][0],k=HAL[i][1],vis=1-(sp[k]||0);if(vis<.05)continue;var x=PX(k,XF[k](yr),yr)+ox,j;if(x<-60||x>SW+60)continue;
  c.save();c.translate(x,y0);c.rotate(-.62);c.lineCap='round';
  /* la chevelure : un faisceau de traits fins qui s'ouvre et s'éteint */
  for(j=-5;j<=5;j++){var a=j*.034,L=46-Math.abs(j)*4.2,g=c.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(134,102,40,'+(.62*vis*(1-Math.abs(j)*.11)).toFixed(3)+')');g.addColorStop(1,'rgba(134,102,40,0)');c.strokeStyle=g;c.lineWidth=j?.6:.9;c.beginPath();c.moveTo(1.5,0);c.lineTo(Math.cos(a)*L,Math.sin(a)*L);c.stroke()}
  c.restore();c.fillStyle='rgba(134,102,40,'+(.95*vis).toFixed(3)+')';c.beginPath();c.arc(x,y0,2.1,0,6.283);c.fill();c.fillStyle='rgba(134,102,40,'+(.16*vis).toFixed(3)+')';c.beginPath();c.arc(x,y0,5.2,0,6.283);c.fill();
  var near=pano?0:Math.max(0,1-Math.abs(mx+ox-x)/34)*Math.min(1,amp*1.6)*vis;if(near>.03){nfont(c,7);if('letterSpacing' in c)c.letterSpacing='1.5px';c.textAlign='center';c.fillStyle='rgba(38,34,30,'+(.92*near).toFixed(3)+')';c.fillText(yr+' · COMÈTE DE HALLEY',Math.max(70,Math.min(SW-70,x+16)),y0+19)}}}
/* l'accolade d'argent : sous le nom de chaque époque, un trait qui en couvre toute l'étendue */
function accolades(c,ox){var k;c.save();c.lineCap='round';c.lineJoin='round';
 for(k=0;k<K;k++){var y=(EN[k]&&EN[k]._rw?88:46)+(k===era?42*ok[k]*(EN[k]&&EN[k]._rw?0:1):0),a=Sc[k]+ox+7,b=Sc[k+1]+ox-7,al=.8*(1-(sp[k]||0))*(k===era?1:1-.6*amp);if(b-a<14||al<.04)continue;var m=(a+b)/2,p=new Path2D();
  p.moveTo(a,y+5);p.quadraticCurveTo(a,y,a+5,y);p.lineTo(m-6,y);p.quadraticCurveTo(m-1.5,y,m,y-3.5);p.quadraticCurveTo(m+1.5,y,m+6,y);p.lineTo(b-5,y);p.quadraticCurveTo(b,y,b,y+5);
  c.strokeStyle='rgba(255,255,255,'+(.35*al).toFixed(3)+')';c.lineWidth=7;c.stroke(p);c.strokeStyle='rgba(255,255,255,'+(.8*al).toFixed(3)+')';c.lineWidth=3;c.stroke(p);c.strokeStyle='rgba(88,96,108,'+al.toFixed(3)+')';c.lineWidth=.8;c.stroke(p)}
 c.restore()}
/* les correspondances : de l'œuvre regardée partent des arcs d'argent vers les œuvres de la même rubrique, où qu'elles soient dans le temps */
var CORR=-1;
function corresp(c,ox){CORR=-1;if(!TL.corr||pano||!G.length||!XD.length)return;var i=-1,a=0;
 if(O.mouv==='clic'&&pin<0){i=LIT;a=i>=0?1:0}else if(era>=0&&nearI>=0&&eraI[nearI]===era){i=nearI;a=sm(.25,.85,FA[i])*sm(.4,.9,amp)*sm(.5,.95,ok[era])}
 if(i<0||a<.03)return;CORR=i;var g=G[i],hy=TB+yb+6.5,x0=XD[i]+fil._x+ox,L=[];
 G.forEach(function(h,j){if(j===i||h.ri<0||h.ri!==g.ri)return;L.push(j)});if(!L.length)return;
 c.save();c.lineCap='round';nfont(c,6.8);if('letterSpacing' in c)c.letterSpacing='1.2px';
 L.forEach(function(j){var x1=XD[j]+fil._x+ox,d=Math.abs(x1-x0),H=Math.min(112,22+d*.22),m=(x0+x1)/2,p=new Path2D(),sg=x1>x0?1:-1;
  p.moveTo(x0,hy-3);p.bezierCurveTo(x0+sg*d*.06,hy-H*1.25,x1-sg*d*.06,hy-H*1.25,x1,hy-3);
  c.strokeStyle='rgba(255,255,255,'+(.3*a).toFixed(3)+')';c.lineWidth=7;c.stroke(p);c.strokeStyle='rgba(255,255,255,'+(.75*a).toFixed(3)+')';c.lineWidth=2.6;c.stroke(p);
  c.strokeStyle='rgba(88,96,108,'+(.5*a).toFixed(3)+')';c.lineWidth=.65;c.stroke(p);
  c.fillStyle='rgba(88,96,108,'+(.8*a).toFixed(3)+')';c.beginPath();c.arc(x1,hy-3,1.6,0,6.283);c.fill();
  var s2=cf(G[j].yr);c.textAlign='center';c.save();c.lineJoin='round';c.strokeStyle='rgba(246,243,236,'+(.85*a).toFixed(3)+')';c.lineWidth=3.2;c.strokeText(s2,x1,hy-11);c.fillStyle='rgba(56,62,72,'+(.9*a).toFixed(3)+')';c.fillText(s2,x1,hy-11);c.restore()});
 c.restore()}
function leadLit(c,ox){if(pano||LIT<0||amp>.2||!XD.length||VRT>.05)return;var i=LIT,g=G[i],x=sxh(XD[i]+fil._x+ox),ly=TB+yb+6.5,e=g.bas?g.y:g.y+g.h;if(Math.abs(e-(yb+6.5))<40)return;var p=new Path2D();
 if(g.bas){p.moveTo(x,ly+17);p.lineTo(x,TB+e-6)}else{p.moveTo(x,ly-15);p.lineTo(x,TB+e+6)}SP(c,p,.55,.7)}
function drawStage(){if(!SW||!built)return;var c=sx,ox=off(),k,GS=[],t=sxh(TB+5),bo=sxh(SH-6),hy=TB+yb+6.5;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,SW,SH);c.lineCap='butt';c.lineJoin='miter';c.setLineDash([]);
 for(k=0;k<K;k++)GS.push(FG(k,ox));
 paper(c,GS,t,bo,hy);
 /* sans cadre : ni carte ni cotes ; la carte graduée validée garde les siennes */
 if(O.fond==='chrono')chart(c,GS,ox,t,bo,hy,false);
 if(O.tete==='cotes')cotes(c,ox);if(TL.croix)croix(c,ox);halley(c,ox);if(O.per==='accolade')accolades(c,ox);corresp(c,ox);leadLit(c,ox)}

/* ——— la ligne du temps. Un canevas posé directement dans la frise, sans découpe : le dévoilement à l'entrée se fait dans le dessin. ——— */
var YC=70,FH=170,Wf=0,fdp=dpr,rev=0,SHELF=44,LOWS={verre:20,objectif:9};
function fsize(){Wf=fil.offsetWidth;fdp=Wf>2000?Math.min(dpr,1.5):dpr;lnc.width=Math.round(Wf*fdp);lnc.height=Math.round(FH*fdp);lnc.style.width=Wf+'px';lnc.style.height=FH+'px'}
function hx(x){return Math.round(x*fdp)/fdp+.5/fdp}
/* les graduations se lèvent sous la souris */
function bell(x,cur){if(cur<0)return 0;var d=(x-cur)/46;return Math.exp(-d*d)*Math.min(1,amp*1.5)}
/* « sous la souris » : les années fines n'apparaissent qu'autour d'elle */
function wbell(x,cur){if(cur<0)return 0;var d=(x-cur)/128;return Math.exp(-d*d)*Math.min(1,amp*1.5)}
function axisP(p,x1,y,gap){var a=0;XE.forEach(function(x){p.moveTo(a,y);p.lineTo(x-gap,y);a=x+gap});p.moveTo(a,y);p.lineTo(x1,y)}
/* à l'échelle vraie, tout ce qui suit la Préhistoire tient dans un trait d'or, au bout de la ligne */
function vraiFin(c,y){var X0=fil._x,a=sm(.55,1,VRT),xa=TRX(YR[1][0])-X0,xb=TRX(NOW)-X0;if(a<.02)return;c.save();c.fillStyle='rgba(164,130,63,'+a.toFixed(3)+')';c.fillRect(Math.min(xa,xb-3),y-9,Math.max(3,xb-xa),18);
 nfont(c,7.4);if('letterSpacing' in c)c.letterSpacing='1.5px';c.textAlign='right';c.fillStyle='rgba(134,102,40,'+a.toFixed(3)+')';c.fillText('1450 → '+NOW,xb+1,y-17);
 ifont(c,14);c.fillStyle=ink(.74*a);c.fillText('six époques, douze dates',xb+1,y+33);c.restore()}
/* le temps s'écoule : le trait, d'un cheveu aux origines, s'épaissit jusqu'à aujourd'hui */
function bandAxis(c,S2,y,x0,x1){var p=new Path2D(),L=Math.max(1,x1-x0),hw=function(x){return .22+.95*Math.pow(cla((x-x0)/L),1.25)};S2.forEach(function(q2){var a=q2[0],b=q2[1],n=Math.max(2,Math.ceil((b-a)/24)),j,xs=[];for(j=0;j<=n;j++)xs.push(a+(b-a)*j/n);p.moveTo(xs[0],y-hw(xs[0]));xs.forEach(function(x){p.lineTo(x,y-hw(x))});for(j=xs.length-1;j>=0;j--)p.lineTo(xs[j],y+hw(xs[j]));p.closePath()});c.fillStyle=lc(LAX*1.05);c.fill(p)}
function RGAP(){return O.rup==='blanc'?7:O.rup==='onde'?8:O.rup==='barres'?3.5:5}
function rupt(c,y){if(O.rup==='barres'){var pb=new Path2D();breaksP(pb,y,4.6);SP(c,pb,LAX,LAW);return}
 if(O.rup==='onde'){var po=new Path2D();XE.forEach(function(x){var j;po.moveTo(x-8,y);for(j=1;j<=16;j++)po.lineTo(x-8+j,y-2.7*Math.sin(j/16*6.2832))});c.save();c.lineJoin='round';SP(c,po,LAX,LAW);c.restore();return}
 if(O.rup!=='fondu')return;c.save();c.globalCompositeOperation='destination-out';XE.forEach(function(x){var g=c.createLinearGradient(x-24,0,x+24,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.3,'rgba(0,0,0,.5)');g.addColorStop(.42,'rgba(0,0,0,1)');g.addColorStop(.58,'rgba(0,0,0,1)');g.addColorStop(.7,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-24,y-2.6,48,5.2)});c.restore()}
function breaksP(p,y,h){XE.forEach(function(x){p.moveTo(x-5.2,y+h);p.lineTo(x-1.7,y-h);p.moveTo(x+1.7,y+h);p.lineTo(x+5.2,y-h)})}
function skipLow(x,tw){for(var i=0;i<XD.length;i++){if(G[i].up||Math.abs(x-XD[i])>=tw/2+3)continue;if(O.ouv==='planche'&&ok[eraI[i]]>.5)continue;return true}return false}
function rr(c,x,y,w2,h,r){c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w2-r,y);c.quadraticCurveTo(x+w2,y,x+w2,y+r);c.lineTo(x+w2,y+h-r);c.quadraticCurveTo(x+w2,y+h,x+w2-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath()}
function gbead(c,x,y,r){var g=c.createRadialGradient(x-r*.35,y-r*.42,r*.1,x,y,r);g.addColorStop(0,'#F8E7B0');g.addColorStop(.6,'#C9A24A');g.addColorStop(1,'#8A6A2B');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.283);c.fill()}
function epingle(c,x,y,r){c.fillStyle='rgba(60,46,24,.3)';c.beginPath();c.ellipse(x+LDX*2.6,y+LDY*2.6,r*1.05,r*.8,0,0,6.283);c.fill();var g=c.createRadialGradient(x-LDX*r*.45,y-LDY*r*.45,r*.1,x,y,r);g.addColorStop(0,'#FBEFC2');g.addColorStop(.55,'#C9A24A');g.addColorStop(1,'#86651F');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.283);c.fill()}
/* les dates : un point d'encre, ou une épingle d'or */
/* le trait de la ligne : affiné (graduations plus légères, points plus petits) ou comme à midi */
var LNA=1,LNW=1,LAX=.92,LAW=1,LNR=3,LNN=1;
function marks(c,y){if(!SILV()&&O.rep!=='points'&&O.mat!=='relief'&&O.mat!=='or'){var p=new Path2D(),pl=new Path2D(),any=false;
  XD.forEach(function(x,i){if(!isFinite(x))return;var on=Math.max(i===LIT&&amp<.2?1:0,era===eraI[i]&&!pano?FA[i]*sm(.3,.8,ok[era]):0),X=hx(x),d=G[i].bas?1:-1,vis=pano?1:1-(sp[eraI[i]]||0);if(vis<.1)return;
   if(O.rep==='traits'){p.moveTo(X,y-5.5);p.lineTo(X,y+8.5)}
   if(on>.04){any=true;pl.moveTo(X,y-(d<0?6+9*on:6));pl.lineTo(X,y+(d>0?9+9*on:9))}});
  if(O.rep==='traits')SP(c,p,.86,.95*LNW);if(any)SP(c,pl,1,1.35);return}
 XD.forEach(function(x,i){if(SILV()){perle(c,x,y,i);return}if(O.mat==='relief'||O.mat==='or')epingle(c,x,y,3.4);else{c.fillStyle=lc(1);c.beginPath();c.arc(x,y,LNR,0,6.283);c.fill();if(O.rap==='point'&&FA[i]>.05&&era===eraI[i]&&!pano){c.strokeStyle=lc(.85*FA[i]);c.lineWidth=.9*LNW;c.beginPath();c.arc(x,y,LNR+3.6*FA[i],0,6.283);c.stroke()}}})}
function ticks(c,y,dir,o,cur){var X0=fil._x,lab=[],k,P=[new Path2D(),new Path2D(),new Path2D()],SO=O.tic==='souris'&&!pano&&!o.col,PE=SO?[[new Path2D(),new Path2D(),new Path2D()],[new Path2D(),new Path2D(),new Path2D()]]:null;
 for(k=0;k<K;k++){var xa=Sc[k]-X0,xb=Sc[k+1]-X0;(function(k,xa,xb){eachTick(k,2.4,function(x,v,d){x-=X0;if(x<xa+2||x>xb-2)return;var bl=o.bl?bell(x,cur):0;
   if(!o.nl){var L=(o.l0||3)+(o.l1||6.5)*sm(7,70,d)+(o.bl||0)*bl,X=hx(x),ci=d<4?0:d>44?2:1,p=P[ci];if(SO&&ci<2){var ev=wbell(x,cur);p=ev<.07?null:PE[ci][ev<.34?0:ev<.68?1:2]}if(p){p.moveTo(X,y);p.lineTo(X,y+dir*L)}}
   if(o.num)lab.push([x,v,d,k,xa,xb,bl])},o.age)})(k,xa,xb)}
 if(!o.nl){if(o.col){c.lineWidth=.7;c.strokeStyle=o.col(.3);c.stroke(P[0]);c.strokeStyle=o.col(.62);c.stroke(P[1]);c.lineWidth=.95;c.strokeStyle=o.col(.95);c.stroke(P[2])}else{SP(c,P[0],.26*LNA,.7*LNW);SP(c,P[1],.56*LNA,.7*LNW);SP(c,P[2],.9*LNA,.95*LNW);if(SO)[.3,.64,1].forEach(function(m,b){SP(c,PE[0][b],.26*m,.7);SP(c,PE[1][b],.56*m,.7)})}}
 if(!o.num)return;nfont(c,o.fs||7);c.textAlign='center';
 lab.forEach(function(l){var s=cf(l[1]),tw=c.measureText(s).width+9,a=sm(tw*1.05,tw*1.5,l[2]);if(o.near){if(cur<0)return;var dn2=(l[0]-cur)/(o.near);a*=Math.exp(-dn2*dn2)*Math.min(1,amp*1.4)}if(TL.inter&&o.int&&l[3]===era)a*=1-ok[era];if(a<.03||l[0]-tw/2<l[4]+3||l[0]+tw/2>l[5]-3)return;if(o.skip&&o.skip(l[0],tw))return;if(!o.col)a*=LNN;if(a<.03)return;c.fillStyle=o.col?o.col(a*.92):TXc(a*.8);c.fillText(s,l[0],y+dir*(o.ny+(o.bl||0)*l[6]))})}
/* les intervalles : la durée entre deux dates, cotée comme sur un dessin technique */
function inter(c,y){if(!TL.inter||era<0||pano||ok[era]<.05)return;var X0=fil._x,P=[[Sc[era]-X0,YR[era][0]]],p=new Path2D(),a=ok[era],i;EPN[era][2].forEach(function(i2){P.push([XD[i2],G[i2].yr])});P.push([Sc[era+1]-X0,YR[era][1]]);nfont(c,6.8);c.textAlign='center';
 for(i=0;i<P.length-1;i++){var xa=P[i][0]+5,xb=P[i+1][0]-5,n=P[i+1][1]-P[i][1],s=cf(n)+(n>1?' ans':' an'),tw=c.measureText(s).width+10,m=(xa+xb)/2;if(xb-xa<16)continue;
  if(xb-xa>tw+14){p.moveTo(xa,y);p.lineTo(m-tw/2,y);p.moveTo(m+tw/2,y);p.lineTo(xb,y);c.fillStyle=TXc(.85*a);c.fillText(s,m,y+2.4)}else{p.moveTo(xa,y);p.lineTo(xb,y)}
  p.moveTo(xa+3.5,y-2.2);p.lineTo(xa,y);p.lineTo(xa+3.5,y+2.2);p.moveTo(xb-3.5,y-2.2);p.lineTo(xb,y);p.lineTo(xb-3.5,y+2.2)}SP(c,p,.7*a,.7)}
/* la planche : une tablette sous chaque œuvre, un trait de rappel jusqu'à sa date exacte */
function leaders(c){if(O.ouv!=='planche'||pano||O.rap==='point')return;var X0=fil._x,ys=YC-6-SHELF;
 for(var k=0;k<K;k++){var o=ok[k];if(o<.05)continue;var a=sm(.4,.95,o),p=new Path2D(),pg=null;
  EPN[k][2].forEach(function(i){var g=G[i],cx=g.cx+TXS[i]-X0,hw=g.w*SCL[i]/2,tx=XD[i],q2=FA[i]>.5&&k===era?(pg||(pg=new Path2D())):p;
   p.moveTo(cx-hw+10,hx(ys+2)-.5/fdp);p.lineTo(cx+hw-10,hx(ys+2)-.5/fdp);
   q2.moveTo(cx,ys+5);q2.lineTo(cx,ys+13);q2.lineTo(tx,YC-12);q2.lineTo(tx,YC-3)});
  SP(c,p,.5*a,.7);if(pg)SP(c,pg,.95*a,.9)}}
function cellP(p,ca,cb,T2,B2){var x;p.moveTo(ca,T2(ca));p.lineTo(cb,T2(cb));p.lineTo(cb,B2(cb));for(x=cb-5;x>ca;x-=5)p.lineTo(x,B2(x));p.lineTo(ca,B2(ca));p.closePath()}
var LINE={
 /* le chemin de fer : l'échelle graphique des cartes ; la voie se renfle sous la souris */
 fer:function(c,x1,cur){var X0=fil._x,k,pa=new Path2D(),pc=new Path2D(),pb=new Path2D(),x;axisP(pa,x1,YC+.5,3.5);breaksP(pa,YC+.5,4.6);
  for(k=0;k<K;k++){var xa=Sc[k]-X0+3.5,xb=Sc[k+1]-X0-3.5,f=XF[k],o=pano?0:ok[k],st=STP[stepOf(k,15)],st2=STP[stepOf(k,4.5)],y0=YR[k][0],y1=YR[k][1],y,a,b,ca,cb;if(xb-xa<4)continue;
   var X=function(yy){yy=Math.max(y0,Math.min(y1,yy));return PX(k,f(yy),yy)-X0},H=function(x2){return 3.6+5.5*bell(x2,cur)},T1=function(){return YC+1},B1=function(x2){return YC+1+H(x2)},T2=function(x2){return YC+1.9+H(x2)},B2=function(x2){return YC+1.9+H(x2)+2.9*o},BL=function(x2){return YC+1.5+H(x2)+3.4*o};
   a=Math.max(xa,X(y0));b=Math.min(xb,X(y1));if(b-a<2)continue;
   for(y=Math.floor(y0/st)*st;y<y1;y+=st){if(Math.abs(Math.round(y/st))%2)continue;ca=Math.max(a,X(y));cb=Math.min(b,X(y+st));if(cb>ca)cellP(pc,ca,cb,T1,B1)}
   if(o>.03&&st2<st)for(y=Math.floor(y0/st2)*st2;y<y1;y+=st2){if(!(Math.abs(Math.round(y/st2))%2))continue;ca=Math.max(a,X(y));cb=Math.min(b,X(y+st2));if(cb>ca)cellP(pc,ca,cb,T2,B2)}
   pb.moveTo(hx(a),YC+.5);pb.lineTo(hx(a),BL(a));for(x=a+5;x<b;x+=5)pb.lineTo(x,BL(x));pb.lineTo(hx(b),BL(b));pb.lineTo(hx(b),YC+.5)}
  FP(c,pc,.9);SP(c,pb,.9,.7);SP(c,pa,.92,1);
  ticks(c,YC+9,1,{num:1,ny:10.5,nl:1,skip:skipLow,int:1,bl:5.5,fs:7.2},cur);inter(c,YC+17);marks(c,YC+.5)},
 /* la règle vraie : un trait par année ; les traits se lèvent au passage de la souris */
 vraie:function(c,x1,cur){var y=YC+.5,VV=VRT>.5,gp=VV?0:RGAP(),S2=segs(0,x1,gp),x0=Sc[0]-fil._x,xe=Sc[K]-fil._x,pa=new Path2D(),nm=O.dat==='toutes'?'tous':O.chf;inkLux(c,S2,y,cur,x0,xe,0);axisP(pa,x1,y,gp);if(O.trt==='croit'&&!pano)bandAxis(c,S2,y,x0,x1);else SP(c,pa,LAX,LAW);inkLux(c,S2,y,cur,x0,xe,1);if(!VV)rupt(c,y);
  ticks(c,YC+1,1,{num:nm==='tous'||VV?1:0,ny:19.5,skip:VV?null:skipLow,int:1,bl:10,fs:7.2},cur);if(nm==='souris'&&!VV)ticks(c,YC+1,1,{num:1,nl:1,ny:19.5,int:1,bl:10,fs:7.2,near:96},cur);
  if(!VV)bornes(c,y+17.5);inter(c,YC+15.5);marks(c,y);if(VRT>.02)vraiFin(c,y)},
 /* la règle de verre : deux échelles gravées dans une réglette translucide, en haut les années, en bas les années écoulées */
 verre:function(c,x1,cur){var X0=fil._x,a=Sc[0]-X0,b=Sc[K]-X0,H=28,pa=new Path2D(),ps=new Path2D(),pm=new Path2D();pa.moveTo(0,YC+.5);pa.lineTo(a,YC+.5);pa.moveTo(b,YC+.5);pa.lineTo(x1,YC+.5);SP(c,pa,.92,1);
  XE.forEach(function(x){ps.moveTo(hx(x-1.5),YC+2);ps.lineTo(hx(x-1.5),YC+H-2);ps.moveTo(hx(x+1.5),YC+2);ps.lineTo(hx(x+1.5),YC+H-2)});SP(c,ps,.5,.7);
  pm.moveTo(a+4,hx(YC+H/2)-.5/fdp);pm.lineTo(b-4,hx(YC+H/2)-.5/fdp);SP(c,pm,.14,.6);
  ticks(c,YC+1.5,1,{num:1,ny:10.8,l0:2.2,l1:3.2,fs:6.5,bl:1.8},cur);ticks(c,YC+H-1.5,-1,{num:1,ny:6.2,l0:2.2,l1:3.2,fs:6.5,age:1,bl:1.8},cur);
  XD.forEach(function(x){c.fillStyle=O.mat==='relief'||O.mat==='or'?'#B08A3A':lc(1);c.beginPath();c.moveTo(x-3.8,YC-5.4);c.lineTo(x+3.8,YC-5.4);c.lineTo(x,YC+.7);c.closePath();c.fill()})},
 /* la bague d'objectif : ruban sombre, chiffres clairs, repères d'or aux dates, index rouge */
 objectif:function(c,x1,cur){var X0=fil._x,k,H=18,y0=YC+1,dk=O.mat==='bleu'?'18,36,80':'30,27,24',cr=function(a){return 'rgba(246,240,226,'+(+a).toFixed(3)+')'},pa=new Path2D();
  pa.moveTo(0,YC+.5);pa.lineTo(Sc[0]-X0,YC+.5);pa.moveTo(Sc[K]-X0,YC+.5);pa.lineTo(x1,YC+.5);SP(c,pa,.92,1);
  for(k=0;k<K;k++){var xa=Sc[k]-X0+1.1,xb=Sc[k+1]-X0-1.1;if(xb-xa<2)continue;c.fillStyle='rgba('+dk+',.97)';rr(c,xa,y0,xb-xa,H,1.6);c.fill();var g=c.createLinearGradient(0,y0,0,y0+H);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.28,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.2)');c.fillStyle=g;c.fill()}
  ticks(c,y0+.5,1,{num:1,ny:14.4,l0:2.4,l1:3.4,fs:6.6,col:cr,bl:2.2},cur);XD.forEach(function(x){gbead(c,x,y0+.2,2.7)});
  if(cur>=3){var al=Math.min(1,amp*1.4);c.save();c.strokeStyle='rgba(214,176,90,'+(.95*al).toFixed(2)+')';c.lineWidth=1.4;c.beginPath();c.moveTo(Sc[0]-X0,y0+.3);c.lineTo(cur,y0+.3);c.stroke();c.fillStyle='rgba(161,44,28,'+al.toFixed(2)+')';c.beginPath();c.moveTo(cur-4.4,YC-8.5);c.lineTo(cur+4.4,YC-8.5);c.lineTo(cur,YC-.8);c.closePath();c.fill();c.restore()}
  inter(c,YC+H+9)}};
/* ——— le trait d'argent (15 h 27) : une ligne de lumière. Argent poli, rai qui s'éclaire vers aujourd'hui, fuseaux par époque, ou fil double. Rien n'y bouge de soi-même : le reflet ne vit que sous la souris. ——— */
function SILV(){return O.lgn&&O.lgn!=='encre'}
var AGD='88,96,108';
/* une petite perle d'argent pour chaque date, et un anneau autour de celle qu'on regarde */
function perle(c,x,y,i){if(!isFinite(x))return;var r=O.lgn==='fuseaux'?2.1:2.3,g=c.createRadialGradient(x-r*.4,y-r*.45,r*.1,x,y,r*1.05);g.addColorStop(0,'#FFFFFF');g.addColorStop(.45,'#C3C8CF');g.addColorStop(1,'#68707C');c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(x,y,r+1.3,0,6.283);c.fill();c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.283);c.fill();
 if(FA[i]>.05&&era===eraI[i]&&!pano){c.strokeStyle='rgba('+AGD+','+(.8*FA[i]).toFixed(3)+')';c.lineWidth=.8;c.beginPath();c.arc(x,y,r+3.4*FA[i],0,6.283);c.stroke()}}
/* les segments de la ligne, interrompus aux ruptures d'échelle entre deux époques */
function segs(x0,x1,gap){var S2=[],a=x0;XE.forEach(function(x){if(x-gap>a)S2.push([a,x-gap]);a=x+gap});if(x1>a)S2.push([a,x1]);return S2}
function segP(S2,y){var p=new Path2D();S2.forEach(function(q2){p.moveTo(q2[0],y);p.lineTo(q2[1],y)});return p}
/* des reflets fixes le long du fil, comme la lumière sur un métal poli */
function sheen(c,x0,x1,dk,lt){var g=c.createLinearGradient(x0,0,x1,0),n=Math.max(3,Math.round((x1-x0)/150)),i;for(i=0;i<=n;i++){var t=i/n,v=.5+.5*Math.sin(i*2.39+.7)*Math.cos(i*1.13);g.addColorStop(t,'rgba('+Math.round(lerp(dk[0],lt[0],v))+','+Math.round(lerp(dk[1],lt[1],v))+','+Math.round(lerp(dk[2],lt[2],v))+',1)')}return g}
/* un halo blanc, doux dans la hauteur : un dégradé vertical posé sous chaque segment (sans flou de canevas, peu coûteux) */
var HSEG=null;
function halo(c,p,w,a,b){var S2=HSEG||[],y=YC+.5,hh=(w+b)/1.15;if(!S2.length)return;var g=c.createLinearGradient(0,y-hh,0,y+hh);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+Math.min(1,a).toFixed(3)+')');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;S2.forEach(function(q2){c.fillRect(q2[0],y-hh,q2[1]-q2[0],hh*2)})}
/* la lumière sous la souris : un reflet qui suit la souris, ou le temps parcouru qui s'éclaire depuis l'origine */
function luxLine(c,S2,y,cur,x0){if(cur<0||O.lux==='aucune'||pano)return;var al=Math.min(1,amp*1.4),p=segP(S2,y);c.save();
 if(O.lux==='reflet'){c.save();c.translate(cur,y);c.scale(1,.075);var gr=c.createRadialGradient(0,0,0,0,0,150);gr.addColorStop(0,'rgba(255,255,255,'+(.95*al).toFixed(3)+')');gr.addColorStop(.45,'rgba(255,255,255,'+(.5*al).toFixed(3)+')');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(-150,-150,300,300);c.restore();
  var g=c.createLinearGradient(cur-90,0,cur+90,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+al.toFixed(3)+')');g.addColorStop(1,'rgba(255,255,255,0)');c.strokeStyle=g;c.lineWidth=.9;c.translate(0,-.7);c.stroke(p)}
 else{if(O.lux==='aujourdhui'){x0=cur;cur=Sc[K]-fil._x+30}var e=Math.max(x0,cur),gv=c.createLinearGradient(0,y-7,0,y+7);gv.addColorStop(0,'rgba(255,255,255,0)');gv.addColorStop(.5,'rgba(255,255,255,'+(.9*al).toFixed(3)+')');gv.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gv;
  S2.forEach(function(q2){var a=Math.max(q2[0],x0-4),b=Math.min(q2[1],e);if(b>a)c.fillRect(a,y-7,b-a,14)});
  c.beginPath();c.rect(x0-4,y-12,Math.max(0,e-x0+4),24);c.clip();var gs=c.createLinearGradient(x0,0,e,0);gs.addColorStop(0,'rgba(255,255,255,'+(.5*al).toFixed(3)+')');gs.addColorStop(1,'rgba(255,255,255,'+al.toFixed(3)+')');c.strokeStyle=gs;c.lineWidth=.9;c.translate(0,-.7);c.stroke(p)}
 c.restore()}
/* à l'encre : sous la souris, le temps parcouru (de l'origine jusqu'à elle) ou celui qui reste jusqu'à aujourd'hui s'éclaire d'un halo blanc et son trait s'appuie */
function inkLux(c,S2,y,cur,x0,xe,pass){if(cur<0||O.lux==='aucune'||pano||O.lux==='reflet')return;var a=O.lux==='aujourdhui'?cur:x0,b=O.lux==='aujourdhui'?xe+30:cur;if(b-a<2)return;c.save();
 if(!pass){var hl=ATV()?3.2:8,gv=c.createLinearGradient(0,y-hl,0,y+hl);gv.addColorStop(0,'rgba(255,255,255,0)');gv.addColorStop(.5,'rgba(255,255,255,'+(ATV()?.6:.95)+')');gv.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gv;S2.forEach(function(q2){var u=Math.max(q2[0],a),v=Math.min(q2[1],b);if(v>u)c.fillRect(u,y-hl,v-u,hl*2)})}
 else{var p=new Path2D();S2.forEach(function(q2){var u=Math.max(q2[0],a),v=Math.min(q2[1],b);if(v>u){p.moveTo(u,y);p.lineTo(v,y)}});c.strokeStyle=lc(.92);c.lineWidth=LAW*1.25+.75;c.stroke(p)}
 c.restore()}
/* les bornes des époques : l'année d'entrée et l'année de sortie de chaque époque, aux deux bouts de son trait */
function bornes(c,y){if(O.dat!=='bornes')return;var X0=fil._x,k,it=O.bst==='italique',li=O.bst==='lisibles';if(it){c.font='italic 400 12.5px "EB Garamond",serif';y+=2}else nfont(c,li?8.2:6.6);if('letterSpacing' in c)c.letterSpacing=li?'.6px':'0px';c.fillStyle=TXc(.74);
 for(k=0;k<K;k++){var a=Sc[k]-X0+6,b=Sc[k+1]-X0-6,o=pano?0:ok[k],al=(it?.86:li?.84:.74)*(1-sp[k])*(1-.6*o);if(b-a<34||al<.05)continue;c.fillStyle=TXc(al);c.textAlign='left';c.fillText(cf(YR[k][0]),a,y);if(k<K-1&&YR[k][1]!==YR[k+1][0]){c.textAlign='right';c.fillText(cf(YR[k][1]),b,y)}}if('letterSpacing' in c)c.letterSpacing='0px'}
/* la règle d'argent : quelle que soit la forme du trait, les mêmes graduations, plus légères ; les chiffres ne paraissent qu'autour de la souris */
function silverTicks(c,y,cur){var AL=ALT(),reg=O.dat!=='toutes',near=reg?96:0;
 ticks(c,y+2,1,{num:0,l0:2.4,l1:5,bl:5},cur);
 ticks(c,AL?y-8.5:y+2,AL?-1:1,{num:1,nl:1,ny:AL?0:17.5,skip:reg?null:skipLow,int:1,bl:0,fs:7,near:near},cur);
 bornes(c,y+17);inter(c,y+15.5);marks(c,y)}
var SLINE={
 /* argent poli : un fil fin, des reflets fixes, une arête de lumière, un halo blanc */
 argent:function(c,x1,cur){var X0=fil._x,y=YC+.5,S2=segs(0,x1,3.5),p=segP(S2,y);HSEG=S2;halo(c,p,7,.9,10);
  c.save();c.translate(0,1.1);c.strokeStyle='rgba(60,70,86,.1)';c.lineWidth=2.4;c.stroke(p);c.restore();
  c.strokeStyle=sheen(c,0,x1,[98,106,119],[200,206,214]);c.lineWidth=1.55;c.stroke(p);
  c.save();c.translate(0,-.5);c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=.5;c.stroke(p);c.restore();
  breaksP(p=new Path2D(),y,3.4);SP(c,p,.55,.7);luxLine(c,S2,y,cur,Sc[0]-X0);silverTicks(c,y,cur)},
 /* le rai : la ligne s'affine vers l'origine et s'éclaire vers aujourd'hui */
 rai:function(c,x1,cur){var X0=fil._x,y=YC+.5,S2=segs(0,x1,3.5),xa=Sc[0]-X0,xb=x1;
  function band(hw0,hw1){var p=new Path2D();S2.forEach(function(q2){var a=q2[0],b=q2[1],ta=cla((a-xa)/(xb-xa)),tb=cla((b-xa)/(xb-xa)),ha=lerp(hw0,hw1,Math.pow(ta,1.6)),hb=lerp(hw0,hw1,Math.pow(tb,1.6));p.moveTo(a,y-ha);p.lineTo(b,y-hb);p.lineTo(b,y+hb);p.lineTo(a,y+ha);p.closePath()});return p}
  S2.forEach(function(q2){var a=q2[0],b=q2[1],n=Math.max(1,Math.ceil((b-a)/40)),k2;for(k2=0;k2<n;k2++){var u0=a+(b-a)*k2/n,u1=a+(b-a)*(k2+1)/n,t=Math.pow(cla(((u0+u1)/2-xa)/(xb-xa)),1.5),hh=2+9*t,g=c.createLinearGradient(0,y-hh,0,y+hh);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+(.25+.7*t).toFixed(3)+')');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(u0,y-hh,u1-u0+.6,hh*2)}});
  var gc=c.createLinearGradient(0,y-1.4,0,y+1.4);gc.addColorStop(0,'#E9ECF0');gc.addColorStop(.42,'#A4ABB5');gc.addColorStop(1,'#5F6774');c.fillStyle=gc;c.fill(band(.32,1.25));
  var gs=c.createLinearGradient(xa,0,xb,0);gs.addColorStop(0,'rgba(255,255,255,0)');gs.addColorStop(.55,'rgba(255,255,255,.55)');gs.addColorStop(1,'rgba(255,255,255,1)');c.save();c.translate(0,-.55);c.strokeStyle=gs;c.lineWidth=.45;c.stroke(segP(S2,y));c.restore();
  var pb=new Path2D();breaksP(pb,y,3.4);SP(c,pb,.5,.7);luxLine(c,S2,y,cur,xa);silverTicks(c,y,cur)},
 /* les fuseaux : chaque époque, un fuseau d'argent effilé à ses deux bouts */
 fuseaux:function(c,x1,cur){var X0=fil._x,y=YC+.5,k,S2=[],pf=new Path2D(),ph=new Path2D(),pt=new Path2D(),pe=new Path2D();
  pe.moveTo(0,y);pe.lineTo(Sc[0]-X0-4,y);pe.moveTo(Sc[K]-X0+4,y);pe.lineTo(x1,y);
  for(k=0;k<K;k++){var a=Sc[k]-X0+4,b=Sc[k+1]-X0-4,L2=b-a,j,N2=Math.max(8,Math.round(L2/6));if(L2<6)continue;S2.push([a,b]);var hm=Math.min(2.1,.9+L2/220),top=[],bot=[];
   for(j=0;j<=N2;j++){var t=j/N2,hh=.25+hm*Math.pow(Math.sin(Math.PI*t),.75);top.push([a+L2*t,y-hh]);bot.push([a+L2*t,y+hh])}
   pf.moveTo(top[0][0],top[0][1]);top.forEach(function(q2){pf.lineTo(q2[0],q2[1])});for(j=bot.length-1;j>=0;j--)pf.lineTo(bot[j][0],bot[j][1]);pf.closePath();
   pt.moveTo(top[0][0],top[0][1]+.25);top.forEach(function(q2){pt.lineTo(q2[0],q2[1]+.2)});
   ph.moveTo(a-2,y);ph.lineTo(b+2,y)}
  HSEG=S2;halo(c,ph,5,.8,8);c.strokeStyle='rgba('+AGD+',.45)';c.lineWidth=.6;c.stroke(pe);
  var g=c.createLinearGradient(0,y-2.4,0,y+2.4);g.addColorStop(0,'#F1F3F6');g.addColorStop(.45,'#A7AEB8');g.addColorStop(1,'#646C79');c.fillStyle=g;c.fill(pf);
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=.45;c.stroke(pt);luxLine(c,S2,y,cur,Sc[0]-X0);silverTicks(c,y,cur)},
 /* le fil double : deux filets d'argent et la lumière entre eux */
 double:function(c,x1,cur){var X0=fil._x,y=YC+.5,S2=segs(0,x1,4),p=segP(S2,y);HSEG=S2;halo(c,p,6.5,.9,8);
  c.strokeStyle='rgba(255,255,255,1)';c.lineWidth=2.6;c.stroke(p);
  c.strokeStyle='rgba('+AGD+',.78)';c.lineWidth=.6;c.stroke(segP(S2,y-1.9));c.stroke(segP(S2,y+1.9));
  var pc=new Path2D();S2.forEach(function(q2){pc.moveTo(hx(q2[0]),y-1.9);pc.lineTo(hx(q2[0]),y+1.9);pc.moveTo(hx(q2[1]),y-1.9);pc.lineTo(hx(q2[1]),y+1.9)});c.lineWidth=.6;c.stroke(pc);
  luxLine(c,S2,y,cur,Sc[0]-X0);silverTicks(c,y,cur)}};
function drawLine(){if(!Wf||!built)return;var s=O.fil,c=fx;c.setTransform(fdp,0,0,fdp,0,0);c.clearRect(0,0,Wf,FH);c.lineCap='butt';c.lineJoin='miter';
 var x1=Wf-3,cur=(amp>.01||(hov&&O.lux!=='aucune'))&&!pano?Math.max(Sc[0]-fil._x+2,Math.min(Sc[K]-fil._x-2,mx-fil._x)):-1;
 /* les années posées sur la ligne : au repos, les chiffres de la règle s'effacent devant elles */
 LNN=(O.lig==='fine'?.86:1)*(O.ann==='ligne'&&!pano?sm(.15,.6,amp):1);leaders(c);if(SILV()&&SLINE[O.lgn]){LCO=AGD;try{SLINE[O.lgn](c,x1,cur)}finally{LCO=''}}else if(LINE[s])LINE[s](c,x1,cur);
 /* fondu à gauche, dévoilement de gauche à droite à l'entrée en scène */
 c.globalCompositeOperation='destination-in';var g=c.createLinearGradient(0,0,Wf,0),r=Math.max(.002,Math.min(1,rev)),a0=Math.min(.5*r,46/Wf);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(a0,'#000');g.addColorStop(r,'#000');if(r<1){g.addColorStop(Math.min(1,r+.03),'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0)')}c.fillStyle=g;c.fillRect(0,0,Wf,FH);c.globalCompositeOperation='source-over'}

/* ——— le ciel. Trois toiles : la poussière, les étoiles, puis les constellations que la souris fait paraître. Elles débordent de la frise, au-dessus, au-dessous et jusqu'aux bords de la fenêtre, et se fondent dans la page. Rien n'y est animé ; seuls la souris et le défilement les font glisser, à deux vitesses. ——— */
var sk=el('div','sk'),skd=el('canvas','skd'),sks=el('canvas','sks'),skc=el('canvas','skc'),kd=skd.getContext('2d'),ks=sks.getContext('2d'),kc=skc.getContext('2d');
sk.appendChild(skd);sk.appendChild(sks);sk.appendChild(skc);cl.insertBefore(sk,cl.firstChild);
/* 17 décembre — le jour se lève sous la main. Trois voiles sous les étoiles : la nuit des temps, le jour, et la clarté qui monte à l'horizon du côté d'aujourd'hui.
   Leur dosage suit la souris le long du temps : aux origines, la nuit et tout son ciel ; vers aujourd'hui, le jour, et les étoiles s'effacent. Sans souris, la frise retrouve son aube immobile. */
var ATM=el('div','atm','<i class="an"></i><i class="aj"></i><i class="as"></i>'),ATD=-9,DAYK=[0,.2,.36,.52,.68,.84,1,1],PRV=[.92,.96,.95,.95];sk.insertBefore(ATM,sk.firstChild);
function ATV(){return O.atm==='vivant'||O.atm==='profond'}
var OPX=null;
function atmDay(){if(!ATV()||pano||!built)return -1;if(VR||VRT>.3)return 0;var xm=OPX!=null&&!hov?OPX:mx;if(!(hov||pin>=0||auto||demo||amp>.05||OPX!=null))return -1;var x=Math.max(Sc[0],Math.min(Sc[K]-.01,xm)),k=eraAt(x),u=cla((x-Sc[k])/Math.max(1,Wc[k]));return lerp(DAYK[k],DAYK[k+1],u)}
function prsSet(){var fl=O.prs!=='fuite'||pano||hov||pin>=0||!!auto||VR||VRT>.02||amp>.02||GFO>=0;if(cl._fl!==fl){cl._fl=fl;cl.classList.toggle('flat',fl)}}
function atmSet(){prsSet();var d=atmDay(),q=d<0?-1:Math.round(d*40)/40;if(q===ATD)return;ATD=q;cl.classList.toggle('atv',d>=0);var c=ATM.children;
 c[0].style.opacity=d<0?0:(1-sm(.04,.72,d)).toFixed(3);c[1].style.opacity=d<0?0:sm(.34,1,d).toFixed(3);c[2].style.opacity=d<0?0:sm(.5,1,d).toFixed(3);
 sk.style.setProperty('--so',(ATV()?(d<0?.64:lerp(.98,.14,sm(.08,.92,d))):1).toFixed(3))}
var KW=0,KH=0,KX=70,KT=240,KB=300,braf=0,bstat='',bneed=true,DGN=0,DGE='',DGI='?',DGT=0,SKP=null,CN=[],d2r=Math.PI/180,SDG=Math.sin(27.128*d2r),CDG=Math.cos(27.128*d2r);
var cdirty=false,cbest=null,clab=null,claA=0,cfg=null,cfgT=0,CR0=64,CR1=205;
function bsize(){KW=sk.clientWidth;KH=sk.clientHeight;var q=Math.min(2,dpr),nh=!!(window.matchMedia&&matchMedia('(hover: none)').matches);[skd,sks,skc].forEach(function(c,i){c._q=i===1?q:Math.min(1.5,q);var on=i<2||!nh;c.width=on?Math.round(KW*c._q):1;c.height=on?Math.round(KH*c._q):1});bstat='';cdirty=false;ATM.style.setProperty('--hz',(TB+KT+yb+6).toFixed(0)+'px')}
var bsd=7;function brn(){bsd=(bsd*16807)%2147483647;return bsd/2147483647}function bg4(){return (brn()+brn()+brn()+brn()-2)/2}
function bh2(i,j){var n=Math.sin(i*127.1+j*311.7)*43758.5453;return n-Math.floor(n)}
function bvn(x,y){var i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return bh2(i,j)*(1-u)*(1-v)+bh2(i+1,j)*u*(1-v)+bh2(i,j+1)*(1-u)*v+bh2(i+1,j+1)*u*v}
function bfbm(x,y){return .5*bvn(x,y)+.3*bvn(x*2.1+5.2,y*2.1+1.3)+.2*bvn(x*4.3+9.1,y*4.3+3.7)}
/* les tons de la poussière : quatre bleus, le grain d'or rare, l'or du cœur, puis quatre ors */
var CLS=['27,56,116','40,74,142','70,106,178','112,142,202','134,102,40','134,102,40','112,84,30','140,108,44','168,132,62','192,158,90','38,34,30','62,56,50','92,84,76','124,116,106'],
 /* la présence du ciel : opacité et taille des grains de poussière, puis des étoiles */
 PRS={voile:[.56,.86,.6,.86],peine:[.34,.76,.42,.76],midi:[1,1,1,1]},GO2='134,102,40',SKN=150000;
/* cinq dessins. Le fleuve et la voûte : le ciel vrai, déroulé, tourné d'un quart de l'un à l'autre. La diagonale : le même ciel vu de plus près, là où la voie lactée coupe l'équateur. L'anneau : le ciel entier vu depuis le pôle de la galaxie, la voie lactée en fait le tour. La spirale : une galaxie vue de trois quarts.
   ky, z : la mesure de ce matin · kb, zb : la mesure ample, qui déborde de la frise */
var SKY={fleuve:{ra:102.86,ky:.82,kb:1.62,mw:1},voute:{ra:12.86,ky:1,kb:1.62,mw:1},diagonale:{ra:281,ky:.62,kb:.62,z:2.3,zb:2.9,mw:1,l0:-66,l1:132},anneau:{an:1,mw:1,ky:1,kb:1},spirale:{ra:102.86,ky:.82,kb:1.3,sp:1}};
/* équatorial → galactique (longitude, latitude, en degrés) */
function gal(ra,de){var a=(ra-192.859)*d2r,d=de*d2r,sd=Math.sin(d),cd=Math.cos(d),sb=sd*SDG+cd*CDG*Math.cos(a),l=122.932-Math.atan2(cd*Math.sin(a),sd*CDG-cd*SDG*Math.cos(a))/d2r;return [((l%360)+360)%360,Math.asin(Math.max(-1,Math.min(1,sb)))/d2r]}
function ciel(){var D=window.CIELF,V=SKY[O.fond],big=O.amp!=='matin',cw=KW-2*KX,H0=KH-TB-KT-KB,ZZ=big?V.zb||V.z||1:V.z||1,KY=big?V.kb:V.ky,S=Math.max(cw,1040)/360*ZZ,cx=KX+cw/2,cy=big?TB+KT+H0/2:TB+KT+yb+6,i,wide=cw>=1000,dn=O.dens==='fournie'?1.9:1,two=O.pous==='deux',base=O.pous==='or'?6:O.pous==='encre'?10:0,PR=ATV()?PRV:(PRS[O.pres]||PRS.midi),GF=O.pous==='or'?.04:.03,BK={};
 /* l'anneau : le ciel vu depuis le pôle nord de la galaxie. La voie lactée y dessine un tour complet, le centre galactique en bas à gauche */
 var AA=Math.max(cw,1040)*.455,AB=big?318:236,TH0=206;
 function ring(l,b){var rho=(90-b)/90,th=(l+TH0)*d2r;return [cx+AA*rho*Math.cos(th),cy-AB*rho*Math.sin(th)]}
 SKP=V.an?function(ra,de){var g=gal(ra,de);return ring(g[0],g[1])}:function(ra,de){return [cx-((((ra-V.ra)%360)+540)%360-180)*S,cy-de*S*KY]};
 /* le ciel se fond dans la page : plein autour de la frise, il s'éteint vers le haut et vers le bas */
 function env(y){return big?sm(0,170,y)*sm(0,200,KH-y):sm(0,215,y)*sm(0,255,KH-y)}
 /* la nuit des temps : le ciel est plein du côté des origines et s'efface vers aujourd'hui */
 function nui(x){return TL.nuit?lerp(1,.1,sm(.16,.9,(x-KX)/cw)):1}
 /* ce matin, la poussière s'arrêtait avant les bords de la fenêtre ; désormais elle les passe */
 function edg(x){return !big&&wide?sm(0,.085,(x-KX)/cw)*sm(0,.085,1-(x-KX)/cw):1}
 function tone(x,u,idx){return (two?(u<sm(.2,.84,(x-KX)/cw)?6:0):base)+idx}
 /* les grains sont rangés par ton et par opacité, puis peints d'un trait : le ciel se dessine d'un coup */
 function dot(x,y,r,ci,al){al*=PR[0];if(al<.02)return;var k=ci*32+Math.min(31,Math.round(al*32)),b=BK[k]||(BK[k]=[]);b.push(x,y,r*PR[1]);DGN++}
 function flush(){for(var k in BK){var b=BK[k],a=(k&31)/32;kd.fillStyle='rgba('+CLS[k>>5]+','+a.toFixed(3)+')';for(var j=0;j<b.length;j+=3){var r=b[j+2];if(r<.7){var q=r*.886;kd.fillRect(b[j]-q,b[j+1]-q,2*q,2*q)}else{kd.beginPath();kd.arc(b[j],b[j+1],r,0,6.283);kd.fill()}}}BK={}}
 if(V.mw){bsd=7;var L0=V.l0==null?0:V.l0,L1=V.l1==null?360:V.l1,N=Math.round(SKN*dn*Math.max(cw,1040)/1200*ZZ*ZZ*(L1-L0)/360*(ZZ>1?.62:1)*(V.an?1.5:Math.max(1,KY/.82)));
  for(i=0;i<N;i++){var l=L0+brn()*(L1-L0),u1=brn(),g=bg4()*3.4,u2=brn(),u3=brn(),u4=brn(),u5=brn(),u6=brn(),ctr=Math.cos(l*d2r/2);ctr*=ctr;
   if(u1>.4+.6*ctr)continue;
   var sg=3+4.4*ctr,b=g*sg,cl2=bfbm(l/7+11.3,b/4.2+4.1),dens=sm(.26,.6,cl2),lane=b-(1.1*Math.sin(l/9)+.6*Math.sin(l/3.3+1.7)),lw=.16*sg+.5;dens*=1-.72*Math.exp(-lane*lane/(2*lw*lw));
   if(u2>dens)continue;
   var x,y;if(V.an){var pr=ring(l,b);x=pr[0];y=pr[1]}else{var lr=(122.932-l)*d2r,br=b*d2r,sb=Math.sin(br),cb=Math.cos(br),de=Math.asin(sb*SDG+cb*CDG*Math.cos(lr))/d2r,ra=192.859+Math.atan2(cb*Math.sin(lr),sb*CDG-cb*SDG*Math.cos(lr))/d2r;x=cx-((((ra-V.ra)%360)+540)%360-180)*S;y=cy-de*S*KY}
   if(y<-4||y>KH+4||x<-4||x>KW+4)continue;
   var gold=u3<GF,big2=u4<.0012,al=(big2?.85:.2+u5*.42)*(.55+.45*cl2)*edg(x)*env(y)*nui(x),ci=gold?4:tone(x,u1*7.3%1,Math.floor(Math.pow(u6,1.5)*4)),r=big2?.85+u5*.5:.22+u6*.38;if(gold&&!big2){al=Math.min(.95,al*1.35);r*=1.2}
   dot(x,y,r,ci,al);if(big2)dot(x,y,r*2.8,ci,al*.1)}flush()}
 if(V.sp){bsd=11;var R=Math.max(cw,960)*(big?.64:.53),tilt=big?.47:.36,ph=big?-.2:-.15,cp=Math.cos(ph),sp2=Math.sin(ph),gx=cx+cw*.03,gy=big?TB+KT+52:cy-122,NS=Math.round(230000*dn*Math.max(cw,960)/1200*(big?2:1)),bq=.33,r0=.05;
  for(i=0;i<NS;i++){var k1=brn(),t=Math.pow(brn(),.8),g1=bg4(),u7=brn(),u8=brn(),u9=brn(),ua=brn(),rr,th,core=k1<.05,haze=!core&&k1<.165;
   if(core){rr=R*.07*Math.abs(bg4())*2.1;th=brn()*6.283}
   else if(haze){rr=R*Math.sqrt(brn());th=brn()*6.283}
   else{var arm=k1<.6?0:1,rn=r0+(1-r0)*t,wd=big?(u9<.34?.3:.105):.075;th=arm*Math.PI+Math.log(rn/r0)/bq;rr=R*rn;rr+=g1*(rr*wd+R*.006)*1.5;th+=bg4()*.05}
   if(rr<0||rr>R*1.05)continue;
   var ex=Math.cos(th)*rr,ey=Math.sin(th)*rr*tilt,x3=gx+ex*cp-ey*sp2,y3=gy+ex*sp2+ey*cp;if(x3<-4||x3>KW+4||y3<-4||y3>KH+4)continue;
   var q2=rr/R,cl3=bfbm(ex/46+3.1,ey/22+7.7);if(!core&&u7>(big?sm(.27,.68,cl3):sm(.2,.62,cl3))*(haze?.45:1))continue;
   var al3=(core?.3+u8*.4:(haze?.1+u8*.18:.2+u8*.42)*(.55+.45*sm(.05,.3,q2)))*(1-.6*q2)*(.6+.4*cl3)*edg(x3)*env(y3)*nui(x3),gold3=core?u9<.9:u9<GF+.02;
   dot(x3,y3,(core?.24:.22)+ua*.38,gold3?(core?5:4):tone(x3,u7*5.1%1,Math.floor(Math.pow(ua,1.5)*4)),al3)}flush()}
 if(D){ks.setTransform(sks._q,0,0,sks._q,0,0);var st=D.ST;for(i=0;i<st.length;i+=3){var p2=SKP(st[i],st[i+1]),x2=p2[0],y2=p2[1],m2=st[i+2];if(y2<-4||y2>KH+4||x2<-4||x2>KW+4)continue;var rs2=Math.min(1.9,Math.max(.45,1.95-.32*m2))*PR[3],a2=Math.min(.86,Math.max(.3,.95-.12*m2))*env(y2)*nui(x2)*PR[2];if(a2<.02)continue;ks.fillStyle='rgba('+GO2+','+a2.toFixed(2)+')';ks.beginPath();ks.arc(x2,y2,rs2,0,6.283);ks.fill()}}
 consPrep(env,nui)}
function bframe(){braf=0;if(!KW)return;var m=O.fond+'|'+O.pous+'|'+O.amp+'|'+O.dens+'|'+O.pres+'|'+(TL.nuit?1:0)+'|'+(ATV()?1:0);if(bneed||bstat!==m){bstat=m;bneed=false;var t0=performance.now();kd.setTransform(1,0,0,1,0,0);kd.clearRect(0,0,skd.width,skd.height);ks.setTransform(1,0,0,1,0,0);ks.clearRect(0,0,sks.width,sks.height);kd.setTransform(skd._q,0,0,skd._q,0,0);DGN=0;DGE='';consWipe();CN=[];if(SKY[O.fond]){try{ciel()}catch(e){DGE=String(e&&e.message||e)}}DGT=performance.now()-t0}}
function bkick(){if(!braf)braf=requestAnimationFrame(bframe)}
if(window.IntersectionObserver)new IntersectionObserver(function(es){DGI=es[0].isIntersecting+' '+es[0].intersectionRatio.toFixed(2)},{threshold:[0,.02,.5]}).observe(cl);
/* ——— les constellations. Au repos, aucune. Quand la souris parcourt la frise, celles qu'elle approche se tracent en or fin, comme autour du globe ; la plus proche donne son nom. Elles s'effacent dès qu'elle s'éloigne. ——— */
var CNM={And:'Andromède',Ant:'Machine pneumatique',Aqr:'Verseau',Aql:'Aigle',Ari:'Bélier',Aur:'Cocher',Boo:'Bouvier',Cae:'Burin',Cam:'Girafe',Cnc:'Cancer',CVn:'Chiens de chasse',CMa:'Grand Chien',CMi:'Petit Chien',Cap:'Capricorne',Car:'Carène',Cas:'Cassiopée',Cen:'Centaure',Cep:'Céphée',Cet:'Baleine',Col:'Colombe',Com:'Chevelure de Bérénice',CrA:'Couronne australe',CrB:'Couronne boréale',Crv:'Corbeau',Crt:'Coupe',Cyg:'Cygne',Del:'Dauphin',Dra:'Dragon',Equ:'Petit Cheval',Eri:'Éridan',For:'Fourneau',Gem:'Gémeaux',Gru:'Grue',Her:'Hercule',Hor:'Horloge',Hya:'Hydre',Lac:'Lézard',Leo:'Lion',LMi:'Petit Lion',Lep:'Lièvre',Lib:'Balance',Lup:'Loup',Lyn:'Lynx',Lyr:'Lyre',Mic:'Microscope',Mon:'Licorne',Oph:'Ophiuchus',Ori:'Orion',Peg:'Pégase',Per:'Persée',Phe:'Phénix',Psc:'Poissons',PsA:'Poisson austral',Pup:'Poupe',Pyx:'Boussole',Sge:'Flèche',Sgr:'Sagittaire',Sco:'Scorpion',Scl:'Sculpteur',Sct:'Écu de Sobieski',Ser:'Serpent',Sex:'Sextant',Tau:'Taureau',Tri:'Triangle',UMa:'Grande Ourse',UMi:'Petite Ourse',Vel:'Voiles',Vir:'Vierge',Vul:'Petit Renard'};
function consPrep(env,nui){CN=[];var D=window.CIELF;if(!D||!SKP)return;for(var k in D.L){var segs=[],pts=[],x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;D.L[k].forEach(function(l){var cur=[],lx=null;for(var i=0;i<l.length;i+=2){var p=SKP(l[i],l[i+1]);if(lx!==null&&Math.abs(p[0]-lx)>KW*.3){if(cur.length>3)segs.push(cur);cur=[]}cur.push(p[0],p[1]);lx=p[0];pts.push(p[0],p[1]);if(p[0]<x0)x0=p[0];if(p[0]>x1)x1=p[0];if(p[1]<y0)y0=p[1];if(p[1]>y1)y1=p[1]}if(cur.length>3)segs.push(cur)});
  if(!pts.length||x1-x0>KW*.3||y1-y0>KH*.5||y1<10||y0>KH-10||x1<0||x0>KW)continue;var mx2=(x0+x1)/2,my2=(y0+y1)/2,e=env(my2)*nui(mx2);if(e<.25)continue;CN.push({k:k,n:(CNM[k]||'').toUpperCase(),s:segs,p:pts,x0:x0,x1:x1,y0:y0,y1:y1,e:e,a:0})}}
function consWipe(){CN.forEach(function(c){c.a=0});cbest=null;clab=null;claA=0;if(cdirty){kc.setTransform(1,0,0,1,0,0);kc.clearRect(0,0,skc.width,skc.height);cdirty=false}}
/* les textes et les œuvres du premier plan, en coordonnées du ciel : un nom de constellation ne passe jamais dessous */
function consFg(r,sc){var out=[];[].forEach.call(document.querySelectorAll('#tr .el,#tr .dt,#cl .en,#cl .et,#cl .yc,#cl .cart,#cl .ret b,.sec .ar,.sec h2,.evr .lb2,.thint'),function(n){var b=n.getBoundingClientRect();if(b.width<2||b.height<2)return;out.push([(b.left-r.left)/sc-5,(b.top-r.top)/sc-4,(b.right-r.left)/sc+5,(b.bottom-r.top)/sc+4])});/* la bande des œuvres et de la ligne, d'un bord à l'autre : les ombres et les rappels y passent */
 out.push([0,TB+KT+yb-(O.haut==='grand'?306:244)-PAY*1.2,KW,TB+KT+yb+44-PAY*1.2]);return out}
function consFrame(){if(!CN.length||skc.width<4)return;var on=!!TL.cons&&hov&&!pano&&GFO<0&&!!lastE&&!!CR,px=0,py=0,r=null,sc=1;
 /* la place de la toile à l'écran se déduit de celle de la frise : aucune mesure à chaque image */
 if(on){sc=ZM;r={left:CR.left-(KX-PAX*1.2)*ZM,top:CR.top-(TB+KT-PAY*1.2)*ZM};px=(lastE[0]-r.left)/sc;py=(lastE[1]-r.top)/sc}
 var ch=false,near=[],any=false;
 CN.forEach(function(c){var t=0;c.d=1e9;if(on){var dx=Math.max(c.x0-px,0,px-c.x1),dy=Math.max(c.y0-py,0,py-c.y1);if(dx<CR1&&dy<CR1){var d=1e9,p=c.p;for(var i=0;i<p.length;i+=2){var q=Math.hypot(p[i]-px,p[i+1]-py);if(q<d)d=q}t=(1-sm(CR0,CR1,d))*c.e;c.d=d;if(d<CR1*.7&&c.n)near.push(c)}}
  var na=c.a+(t-c.a)*.13;if(Math.abs(t-na)<.005)na=t;if(na!==c.a){c.a=na;ch=true}if(na>.012)any=true});
 /* le nom : celui de la figure la plus proche qui a une place libre ; il la garde tant qu'elle le reste */
 var now=performance.now();
 if(!on||!near.length){if(cbest){cbest=null;clab=null;claA=0;ch=true}}
 else if(now-cfgT>190||!cbest){cfg=consFg(r,sc);cfgT=now;near.sort(function(u,v){return u.d-v.d});
  var free=function(X,Y,w){if(!(X-w/2>8&&X+w/2<KW-8&&Y>14&&Y<KH-14))return false;for(var m=0;m<cfg.length;m++){var f=cfg[m];if(X-w/2<f[2]&&X+w/2>f[0]&&Y-6<f[3]&&Y+6>f[1])return false}return true},nb=null,nl=null;
  if(cbest&&clab&&near.indexOf(cbest)>=0&&near.indexOf(cbest)<3&&free(clab[0],clab[1],cbest.n.length*6.4+8)){nb=cbest;nl=clab}
  for(var q2=0;q2<Math.min(4,near.length)&&!nb;q2++){var c2=near[q2],w=c2.n.length*6.4+8,xm=(c2.x0+c2.x1)/2,ym=(c2.y0+c2.y1)/2,cand=[[xm,c2.y1+15],[xm,c2.y0-12],[c2.x1+12+w/2,ym],[c2.x0-12-w/2,ym],[xm,ym],[c2.x1+12+w/2,c2.y0+8],[c2.x0-12-w/2,c2.y1-8]];
   for(var j=0;j<cand.length&&!nb;j++)if(free(cand[j][0],cand[j][1],w)){nb=c2;nl=cand[j]}}
  if(nb!==cbest||!nl||!clab||Math.abs(nl[0]-clab[0])>.5||Math.abs(nl[1]-clab[1])>.5){claA=0;ch=true}cbest=nb;clab=nl}
 var lt=clab&&cbest?sm(.18,.5,cbest.a):0;if(Math.abs(lt-claA)>.004){claA+=(lt-claA)*.16;ch=true}
 if(!ch)return;
 kc.setTransform(1,0,0,1,0,0);kc.clearRect(0,0,skc.width,skc.height);cdirty=false;if(!any)return;
 kc.setTransform(skc._q,0,0,skc._q,0,0);kc.lineJoin='round';kc.lineCap='round';kc.lineWidth=.8;cdirty=true;
 CN.forEach(function(c){if(c.a<.012)return;kc.strokeStyle='rgba('+GO2+','+(c.a*.72).toFixed(3)+')';kc.beginPath();c.s.forEach(function(s){kc.moveTo(s[0],s[1]);for(var i=2;i<s.length;i+=2)kc.lineTo(s[i],s[i+1])});kc.stroke();
  kc.fillStyle='rgba('+GO2+','+(c.a*.9).toFixed(3)+')';for(var i=0;i<c.p.length;i+=2){kc.beginPath();kc.arc(c.p[i],c.p[i+1],1.25,0,6.283);kc.fill()}});
 if(clab&&cbest&&claA>.02){kc.font='500 7.5px Outfit,sans-serif';kc.textAlign='center';kc.textBaseline='middle';if('letterSpacing' in kc)kc.letterSpacing='1.5px';var lw2=cbest.n.length*6.4+10;kc.fillStyle='rgba(246,243,236,'+(claA*.78).toFixed(3)+')';kc.fillRect(clab[0]-lw2/2,clab[1]-6.5,lw2,13);kc.fillStyle='rgba(38,34,30,'+(claA*.9).toFixed(3)+')';kc.fillText(cbest.n,clab[0],clab[1]);if('letterSpacing' in kc)kc.letterSpacing='0px'}}

/* ——— l'époque s'ouvre en paravent (retenu) ——— */
var lastF=0,era=-1,amp=0,pres=false,hov=false,mx=0,my=160,raf=0,pin=-1,auto=null,demo=null,want=false,seen=true,tEra=-1,rq='',curY=0,nearI=-1,CR=null,lastE=null,FK=0,LPX=600,LPY=160,WO=[],tfT='',NG=[],HT=false,RS=1,FOC=-1,SPN=false;
/* le négatif d'argent, puis la couleur : les mêmes fonctions, dans le même ordre, pour que le passage se calcule */
var F_INK='invert(0) grayscale(1) sepia(.16) contrast(1.06) brightness(1.03)',F_NEG='invert(1) grayscale(1) sepia(0) contrast(.72) brightness(1.18)',F_COL='invert(0) grayscale(0) sepia(0) contrast(1) brightness(1)';
function targets(){var tot=B[K]-B[0];if(VR&&!pano)return WTR||(WTR=trueW());if(era<0||pano)return w;var sum=0,t=w.map(function(v,k){var u=k===era?0:Math.min(v*.42,40);sum+=u;return u});t[era]=tot-sum;return t}
function title(k){tEra=k;et.classList.remove('on');if(k<0)return;for(var q=0;q<K;q++)et.classList.toggle('e'+q,q===k);etn.textContent=EPN[k][0];etd.textContent=EPN[k][1];etp.textContent=nbsp(EPN[k][3]||'');
 /* le mot de l'époque prend la place libre à droite du titre, jusqu'au bord de la frise */
 var tw=etn.offsetWidth,lf=40+tw+40,xl=B[0],j;for(j=0;j<k;j++)xl+=Math.min(w[j]*.42,40);var av=TRW-36-(xl+lf);etp.classList.toggle('ok',av>=236);etp.style.left=lf+'px';etp.style.width=Math.max(120,Math.min(av,540)).toFixed(0)+'px';
 void et.offsetWidth;et.classList.add('on')}
function txt(n,s){if(n._t!==s){n._t=s;n.textContent=s}}
function tint(i,g){if(g===G[i]._g)return;G[i]._g=g;IM[i].style.filter=g<=.001?'':'grayscale('+(1-g).toFixed(3)+') sepia('+(.16*(1-g)).toFixed(3)+') contrast('+(1+.06*(1-g)).toFixed(3)+') brightness('+(1+.03*(1-g)).toFixed(3)+')'}
function clT(g,v){return Math.min(TRW-196-(g.dx-14),Math.max(6-(g.dx-14),v))}
function clear(){E.forEach(function(e,i){e.style.translate=e.style.scale=e.style.opacity='';T[i].style.translate=T[i].style.scale=T[i].style.opacity='';T[i].style.removeProperty('--yk');G[i]._yk=null;if(IM[i]._ng){IM[i]._ng.cancel();IM[i]._ng=null}if(T[i]._pl){T[i]._pl=0;T[i].classList.remove('pl')}C[i].style.translate=C[i].style.opacity='';IM[i].style.filter='';if(G[i]._bl){e.style.filter=''}G[i]._bl=0;G[i]._g=null;G[i]._po=null;G[i]._tx=G[i]._ty=0;G[i]._ts=G[i]._to=1;TP[i].forEach(function(n){n.style.opacity=''});FA[i]=TXS[i]=TYS[i]=0;SCL[i]=1});
 Wc=w.slice();ok=ok.map(function(){return 0});sp=ok.slice();lk=ok.slice();era=-1;amp=0;FK=0;NG=[];VRT=0;cl.classList.remove('vrai');consWipe();if(LIT<0)cart.classList.remove('on');tp.style.opacity=0;yc.style.opacity=0;lgd.classList.remove('on');rd.classList.remove('on');ret.style.opacity=0;glc.style.opacity=0;restLamp();PAX=0;skyT();title(-1);cl.classList.remove('voy');place();drawMini();restText();capUpdate();cartPos();atmSet();restYear()}
/* la planche : dans l'époque ouverte, les œuvres se rangent en colonnes égales et prennent la hauteur ; les textes passent dessous */
function plan(k){var SOLO=false,ids=EPN[k][2],n=ids.length,WF=WO[k],r=Wc[k]/WF,L=O.ttr==='grand'?40:84,R=WF-22-(O.cpt==='angle'?128:0),cw=(R-L)/n,out=[],shelf=yb-SHELF,MID=O.mouv==='midi',PLF=cl.dataset.exp==='plein'?Math.max(1,Math.min(1.5,HSV/548)):1,HM=(MID?(O.haut==='grand'?288:226):(O.haut==='grand'?236:206))*PLF,AV=(SH-TB)-10-(yb+38+LOW),sum=0,acc=0,GN=MID?(O.txt==='un'?.9:.4):.26,fw=ids.map(function(i){var v=n>1&&TL.focus?1+GN*FA[i]*FK:1;sum+=v;return v}),
  /* dessus et dessous : de part et d'autre de la ligne, une bande libre où vivent les graduations ; chaque œuvre peut déborder sur la colonne de sa voisine d'en face */
  AL=ALT(),sA=yb+6.5-22,sB=yb+6.5+(O.dat==='toutes'?30:22),HA=Math.min(HM,sA-8-(O.phr==='exergue'?30:0)),HB=Math.min(HM,HSV-sB-16-(O.phr==='legende'?66:0)),cms=fw.map(function(v){return (R-L)*v/sum}),RG=AL&&n>1&&O.pln==='rangs',CXS=[],AWS=[];
 if(RG){var sums=[0,0],accS=[0,0],asp=function(i){return G[i].w/Math.max(1,G[i].h)};ids.forEach(function(i,m){sums[G[i].bas?1:0]+=fw[m]*asp(i)});ids.forEach(function(i,m){var sd=G[i].bas?1:0,tw=(sd?R:WF-18)-L,wv=tw*fw[m]*asp(i)/sums[sd];CXS[m]=L+accS[sd]+wv/2;AWS[m]=wv;accS[sd]+=wv})}
 out.rg=RG;
 ids.forEach(function(i,m){var g=G[i],cm=cms[m],im=IM[i],nw=im&&im.naturalWidth,net=nw?1.45/(Math.max(g.w/nw,g.h/im.naturalHeight)*ZM*Math.min(2,DP0)):9,
   aw=n<2?cw*(O.pln==='rangs'?.7:.58):cm,hm=HM;
  if(RG){aw=AWS[m];hm=g.bas?HB:HA}else if(AL&&n>1){aw=cm+(m>0&&G[ids[m-1]].bas!==g.bas?cms[m-1]*.5:0)+(m<n-1&&G[ids[m+1]].bas!==g.bas?cms[m+1]*.5:0);hm=g.bas?HB:HA}else if(AL)hm=g.bas?HB:HA;
  var s=Math.max(1,Math.min(hm/g.h,(RG?aw*.86:aw-36)/g.w,MID?(HM>226?Math.min(3.6,net):3.1):Math.min(2.5*PLF,net))),cx=(SOLO=n<2&&O.phr==='sous',Sc[k])+(n<2?(SOLO?L+Math.max(g.w*s/2+10,cw*.36):L+cw/2):RG?CXS[m]:L+acc+cm/2)*r;
  /* jamais sur le nom debout de l'époque, jamais hors de l'époque */
  if(AL){var l0=Sc[k]+(L+4)*r,l1=Sc[k]+(g.bas?R+6:WF-18)*r;if(cx-g.w*s/2<l0)s=Math.max(1,Math.min(s,2*(cx-l0)/g.w));if(cx+g.w*s/2>l1)s=Math.max(1,Math.min(s,2*(l1-cx)/g.w))}
  var ts=Math.max(.78,Math.min(1.1+.14*(fw[m]-1)/.9,(cm-14)/136,AV/Math.max(60,g.th))),
   q2={cx:cx,c0:RG?cx:Sc[k]+(L+(m+.5)*cw)*r,s:s,ty:AL?(g.bas?sB-g.y:sA-(g.y+g.h)):shelf-(g.y+g.h),tx:cx-68*ts,ts:ts,tyy:AL?yb+16:yb+38+LOW};acc+=cm;
  /* une seule œuvre : elle prend la gauche, son texte vient à sa droite, en grand */
  if(SOLO){q2.ts=1.42;q2.tx=cx+(g.w*s/2+46)*r;q2.tyy=(AL&&g.bas?sB+g.h*s/2:shelf-g.h*s/2)-g.th*q2.ts/2}else if(n<2){q2.ts=AL?1:1.1;q2.tx=AL?cx-34:cx-(g.w*s/2)*r}
  if(AL&&n>1){q2.ts=1;q2.tx=cx-34}
  out.push(q2)});return out}
/* la disposition dessus et dessous est-elle en jeu ? */
function ALT(){return O.dis!=='dessus'&&!pano}
/* l'ombre portée tourne avec la lampe */
function shadow(i,sc){var g=G[i],dx=g.cx+TXS[i]-LPX,dy=g.y+g.h/2+TYS[i]-LPY,len=Math.max(50,Math.hypot(dx,dy)),m=Math.min(20,6+len/30),a=Math.round(dx/len*m/2)*2,b=Math.round(Math.max(4,dy/len*m+8)/2)*2,q=Math.round(sc*8);if(a!==g._sx||b!==g._sy||q!==g._sb){g._sx=a;g._sy=b;g._sb=q;var st=E[i].style;st.setProperty('--sx',(a/sc).toFixed(2)+'px');st.setProperty('--sy',(b/sc).toFixed(2)+'px');st.setProperty('--sb',(11/sc).toFixed(2)+'px')}}
function restLamp(){if(TL.lum&&!pano&&B.length){LPX=(B[0]+B[K])/2;LPY=yb-150;lum.style.opacity=.5;lum.firstChild.style.transform='translate3d('+(LPX+off()+30).toFixed(1)+'px,'+(LPY+TB).toFixed(1)+'px,0)'}else lum.style.opacity=0}
function frame(){raf=0;if(!G.length||!built)return;var i,k,now=performance.now(),dms=Math.min(60,Math.max(8,now-(lastF||now-16.7))),dtf=dms/16.667,ka=1-Math.pow(O.mouv==='midi'?.91:.935,dtf),kw=1-Math.pow(O.mouv==='midi'?.87:.905,dtf);lastF=now;
 if(pano){mx=-off()+SW/2;pres=true}
 if(VR&&!pano){era=-1;pres=true;demo=null;if(auto&&auto.k<0&&now-auto.t>5600){VR=false;WTR=null;vrLab();auto.k=0;auto.t=now}}else{
 if(demo){if(hov||pano||now-demo.t>demo.d){demo=null;if(!hov&&pin<0&&!auto)pres=false}else{era=demo.k;pres=true;mx=Sc[era]+Wc[era]*(.2+.6*cla((now-demo.t)/demo.d))}}
 if(auto){var ids0=EPN[auto.k]?EPN[auto.k][2]:[],D0=O.mot==='avec'?3200:1500,D1=3500,tt=now-auto.t;if(tt>=D0+D1*ids0.length){auto.k++;auto.t=now;tt=0;ids0=EPN[auto.k]?EPN[auto.k][2]:[]}
  if(auto.k>=K){voyage(false)}else{era=auto.k;pres=true;var jv=tt<D0?-1:Math.min(ids0.length-1,Math.floor((tt-D0)/D1)),xv;AFO=jv<0?-1:ids0[jv];xv=AFO<0?Sc[era]+Wc[era]*.1:PX(era,G[AFO].nx,G[AFO].yr);mx=auto.e===era?mx+(xv-mx)*.09:xv;auto.e=era}}
 else if(demo){}
 else if(pin>=0){era=pin;pres=true;if(!hov||FOC>=0)mx=FOC>=0&&eraI[FOC]===pin?PX(pin,G[FOC].nx,G[FOC].yr):Sc[pin]+Wc[pin]*.5}
 else if(pres)era=eraAt(mx);}
 amp+=((pres?1:0)-amp)*ka;VRT+=((VR&&!pano?1:0)-VRT)*kw;if(!VR&&VRT<.003)VRT=0;cl.classList.toggle('vrai',VRT>.3);
 var Wt=targets(),mov=0;for(k=0;k<K;k++){var d=w[k]+(Wt[k]-w[k])*amp-Wc[k];Wc[k]+=d*kw;mov+=Math.abs(d);ok[k]+=((k===era?amp:0)-ok[k])*kw;sp[k]=pano?0:(1-sm(.46,.8,Wc[k]/w[k]))*amp;lk[k]=TL.exact&&!pano?sm(0,1,ok[k]):0}
 bounds();if(!pano&&amp<.004&&mov<.3){lastF=0;clear();return}cl.classList.add('voy');
 if(!pano){if(amp>.2&&era!==tEra)title(era);if(amp<.12&&tEra>=0)title(-1);et.classList.toggle('pin',pin>=0)}
 var act=hov||!!auto||!!demo||(FOC>=0&&pin>=0),PL=O.ouv==='planche',PLS=[];FK+=((act?1:0)-FK)*.14;
 nearI=-1;if(era>=0&&!pano){var bd=1e9,P0=PL&&ok[era]>.5?(PLS[era]=plan(era)):null;EPN[era][2].forEach(function(i2,m2){var dd=Math.abs((P0?(P0.length<2?P0[m2].cx:P0[m2].c0):PX(era,G[i2].nx,G[i2].yr))-mx)+(P0&&P0.rg&&hov&&((my>yb+6.5)!==G[i2].bas)?1e5:0);if(dd<bd){bd=dd;nearI=i2}})}
 if(FOC>=0&&pin>=0&&eraI[FOC]===era)nearI=FOC;if(auto&&auto.k>=0)nearI=AFO>=0&&eraI[AFO]===era?AFO:-1;
 var rs=RS!==1?lerp(RS,1,sm(0,.9,amp)):1;
 /* le négatif d'argent : à l'ouverture, chaque œuvre de l'époque se révèle à son tour */
 if(TL.negatif&&!pano&&!RM)for(k=0;k<K;k++){if(ok[k]>.14&&!NG[k]&&k===era){NG[k]=1;EPN[k][2].forEach(function(i2,m2){var im=IM[i2];if(!im.animate)return;if(im._ng)im._ng.cancel();im._ng=im.animate([{filter:F_INK,opacity:1},{filter:F_NEG,opacity:.82,offset:.16},{filter:F_NEG,opacity:.9,offset:.4},{filter:F_COL,opacity:1}],{duration:1750,delay:m2*150,easing:'cubic-bezier(.4,.05,.25,1)',fill:'backwards'})})}else if(ok[k]<.06&&NG[k])NG[k]=0}
 /* la lampe suit la souris ; sans souris, elle se tient au-dessus de l'époque ouverte */
 var lpx=hov?mx:(era>=0?Sc[era]+Wc[era]*.5:mx),lpy=hov?my:yb-130;LPX+=(lpx-LPX)*.22;LPY+=(lpy-LPY)*.22;
 if(O.mat==='relief'){var ddx=(Sc[0]+Sc[K])/2-LPX,ddy=yb*.6-LPY,dl=Math.hypot(ddx,ddy),kk=sm(30,170,dl)*amp,tx2=lerp(.6,ddx/Math.max(1,dl),kk),ty2=lerp(.8,ddy/Math.max(1,dl),kk),nl=Math.hypot(tx2,ty2)||1;LDX+=(tx2/nl-LDX)*.15;LDY+=(ty2/nl-LDY)*.15}
 if(TL.lum&&!pano){lum.style.opacity=(.5+.5*amp).toFixed(3);lum.firstChild.style.transform='translate3d('+(LPX+off()+30).toFixed(1)+'px,'+(LPY+TB).toFixed(1)+'px,0)'}else lum.style.opacity=0;
 if(O.fond==='persp')VX+=((hov?mx+off():SW/2)-VX)*.1;
 for(i=0;i<G.length;i++){var g=G[i],j=eraI[i],s=Wc[j]/w[j],o=ok[j],e=E[i],t=T[i],c=C[i],n=EPN[j][2].length;
  tint(i,+(O.rps==='couleur'&&!pano&&!NOH?1:Math.max(o,j===0?VRT:0)).toFixed(2));if(pano)continue;
  var xa=PX(j,g.nx,g.yr)-g.nx,L=lk[j]||0,vis=1-sp[j],to=(1-amp*(1-o)*.48)*vis,tx=O.fil==='regle'?lerp(M(g.cx)-g.cx,xa,L):xa,ty=0,sc=(s>=1?1:Math.max(.5,Math.pow(s,.8)))*rs,ttx=clT(g,lerp(M(g.dx)-g.dx,xa,L)),tty=0,tsc=1,top=1,cop=to,po=s>=1?1:sm(.76,.97,s);
  FA[i]+=((i===nearI&&act?1:0)-FA[i])*(O.mouv==='midi'?.16:.09);
  if(PL&&o>.004){var q2=(PLS[j]||(PLS[j]=plan(j)))[eraM[i]],e2=sm(0,1,o);tx=lerp(tx,q2.cx-g.cx,e2);ty=q2.ty*e2;sc=lerp(sc,q2.s,e2);
   if(TL.para&&O.mouv==='midi')tx-=((mx-(Sc[j]+Wc[j]/2))/Math.max(1,Wc[j]))*(g.kind==='cut'?18:7)*o*FK;
   if(o>.38){if(!t._pl){t._pl=1;t.classList.add('pl')}ttx=q2.tx-(g.tl+14);tsc=q2.ts;tty=q2.tyy-g.tt-g.th*(1-tsc)/2;top=sm(.42,.9,o)*lerp(1,.66+.34*FA[i],FK)}
   else{if(t._pl){t._pl=0;t.classList.remove('pl')}top=1-sm(.06,.3,o)}
   cop=to*(1-sm(.05,.3,o));vis*=lerp(1,.84+.16*FA[i],o*FK)}
  else{if(t._pl){t._pl=0;t.classList.remove('pl')}if(s>=1)sc=(1+(.3+(n<2?.55:0))*o)*rs;tsc=1+.22*o;if(VRT>.001&&j===0)sc*=1+.4*VRT}
  TXS[i]=tx;TYS[i]=ty;SCL[i]=sc;
  e.style.translate=tx.toFixed(1)+'px '+ty.toFixed(1)+'px';e.style.scale=sc.toFixed(3);e.style.opacity=vis.toFixed(3);
  if(ANL&&G[i].rx!=null){var fr=j===era?1-sm(0,.38,o):1;ttx+=G[i].rx*fr;tty+=G[i].ry*fr}
  t.style.translate=ttx.toFixed(1)+'px '+tty.toFixed(1)+'px';t.style.scale=tsc.toFixed(3);t.style.opacity=(to*top).toFixed(3);g._tx=ttx;g._ty=tty;g._ts=tsc;g._to=to*top;
  c.style.translate=xa.toFixed(1)+'px 0';c.style.opacity=cop.toFixed(3);
  if(TL.figures)e.style.setProperty('--is',(1/sc).toFixed(3));
  if(HT){po*=sm(.2,.62,o);var yk=+(1-sm(.04,.4,o)).toFixed(2);if(yk!==g._yk){g._yk=yk;t.style.setProperty('--yk',yk)}}
  if(O.txt==='un'&&PL&&n>1&&o>.38)po*=lerp(1,sm(.12,.8,FA[i]),FK);
  if(O.phr!=='sous')po=0;
  po=+po.toFixed(2);if(po!==g._po){g._po=po;TP[i].forEach(function(nd){nd.style.opacity=po})}
  if(TL.lum&&vis>.2)shadow(i,sc);
  var bl=TL.point&&PL&&o>.5?Math.round((1-FA[i])*FK*sm(.5,1,o)*3)/4:0;if(bl!==g._bl){g._bl=bl;e.style.filter=bl?'blur('+bl+'px)':''}}
 place();
 if(!pano){var xx=Math.max(Sc[0]+2,Math.min(Sc[K]-2,mx));curY=yearX(xx);if(curY<-20000)curY=Math.round(curY/500)*500;if(FOC>=0&&pin>=0&&eraI[FOC]===era&&ok[era]>.9)curY=G[FOC].yr;if(auto&&AFO>=0&&eraI[AFO]===era&&ok[era]>.9)curY=G[AFO].yr;
  if(O.fil==='regle'){tp.style.width=Math.max(0,xx-fil._x).toFixed(1)+'px';tp.style.opacity=(amp*.9).toFixed(3)}
  var agR=NOW-curY;ret.style.left=xx.toFixed(1)+'px';ret.style.opacity=TL.reticule?amp.toFixed(3):0;txt(ret.firstChild,O.cmp==='reticule'?yfmt(curY)+' · il y a '+nfm(agR)+(agR>1?' ans':' an'):yfmt(curY));
  if(O.fil==='verre'){glc.style.left=xx.toFixed(1)+'px';glc.style.opacity=amp.toFixed(3)}
  var ek=Math.max(0,era),st=O.fil==='fer'?STP[stepOf(ek,4.5)]:stepAt(ek,curY),ag=NOW-curY,l1=(curY<0?'avant notre ère':'de notre ère')+' · il y a '+nfm(ag)+(ag>1?' ans':' an'),l2=EPN[ek][0]+', une graduation '+(st>1?'pour '+nfm(st)+' ans':'par an');
  if(O.cpt==='tete'){OD1.set(curY);rd.classList.toggle('on',amp>.25);txt(rd.lastChild.firstChild,l1);txt(rd.lastChild.lastChild,l2)}
  else if(O.cpt==='angle'){OD2.set(curY);yc.style.opacity=O.cmp==='reticule'||VRT>.02?0:amp.toFixed(3);yc.style.right=Math.max(14,SW-(Sc[K]+off())+16).toFixed(0)+'px';txt(yc.children[1],O.cmp==='lettres'?words(curY)+(curY<0?' avant notre ère':'')+'\nil y a '+words(ag)+(ag>1?' ans':' an'):l1);var ms='';if(TL.mesure&&era>=0&&ok[era]>.5){var pv=null,nv=null;EPN[era][2].forEach(function(i2){var y=G[i2].yr;if(y<=curY){if(pv==null||y>pv)pv=y}else if(nv==null||y<nv)nv=y});var a2=[];if(pv!=null)a2.push(curY===pv?'en '+cf(pv):nfm(curY-pv)+(curY-pv>1?' ans':' an')+' après '+cf(pv));if(nv!=null)a2.push(nfm(nv-curY)+(nv-curY>1?' ans':' an')+' avant '+cf(nv));ms=a2.join(' · ')}txt(yc.lastChild,ms)}
  var lo=TL.legende&&era>=0&&ok[era]>.6;lgd.classList.toggle('on',!!lo);if(lo){var ya=YR[era][0],yz=YR[era][1],ppy=(PX(era,XF[era](yz),yz)-PX(era,XF[era](ya),ya))/(yz-ya),NS=[1,2,5,10,20,50,100,1000,5000,10000,50000],N=1,qn;for(qn=0;qn<NS.length;qn++){N=NS[qn];if(N*ppy>=42)break}var wb=Math.round(N*ppy);if(lgd._w!==wb){lgd._w=wb;lgd.children[1].style.width=wb+'px'}txt(lgd.children[2],nfm(N)+(N>1?' ans':' an'));txt(lgd.children[3],EPN[era][0]);lgd.style.right=Math.max(14,SW-(Sc[K]+off())).toFixed(0)+'px'}
  drawMini();
  var pxt=TL.para&&SKY[O.fond]?-(mx/Math.max(1,SW)-.5)*(O.prof==='marquee'?84:26)*amp:0;PAX+=(pxt-PAX)*.14;if(Math.abs(PAX)<.05)PAX=0;skyT();consFrame()}
 if(hov&&FOC<0&&(TL.loupe||TL.cartel))hoverTools();else if(TL.cartel&&!pano&&(FOC>=0||!hov))cartel(FOC>=0&&pin>=0&&ok[eraI[FOC]]>.6?FOC:-1);
 capUpdate();cartPos();atmSet();restYear();
 if(!raf)raf=requestAnimationFrame(frame)}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
var PAX=0,PAY=0,RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),NOH=!!(window.matchMedia&&matchMedia('(hover: none)').matches),PT='';
/* le ciel glisse à deux vitesses : la poussière, au loin, bouge moins que les étoiles */
function skyT(){var k=PAX.toFixed(1)+'|'+PAY.toFixed(1);if(k===tfT)return;tfT=k;var z=!PAX&&!PAY;skd.style.transform=z?'':'translate3d('+(PAX*.5).toFixed(1)+'px,'+(PAY*.55).toFixed(1)+'px,0)';sks.style.transform=skc.style.transform=z?'':'translate3d('+(PAX*1.2).toFixed(1)+'px,'+(PAY*1.2).toFixed(1)+'px,0)'}
function skyScroll(){if(!TL.para||!SKY[O.fond]){if(PAY){PAY=0;skyT()}return}var r=cl.getBoundingClientRect(),vh=innerHeight||800,d=(r.top+r.height/2-vh/2)/vh,M=O.prof==='marquee'?40:22;PAY=Math.max(-M,Math.min(M,-d*M*1.55));skyT()}
addEventListener('scroll',skyScroll,{passive:true});
cl.addEventListener('pointermove',function(e){var r=CR=cl.getBoundingClientRect();ZM=r.width/Math.max(1,cl.offsetWidth);
 if(e.pointerType==='touch'||pano)return;if(SPN){SPN=false;pin=-1}hov=true;FOC=-1;cl.classList.add('hov');if(auto)voyage(false);mx=(e.clientX-r.left)/ZM-off();my=(e.clientY-r.top)/ZM;var CK=O.mouv==='clic'&&pin<0;pres=!CK;if(!CK||amp>.004||O.lux!=='aucune'||O.sou==='annee')kick();lastE=[e.clientX,e.clientY];if(O.rlf==='souris'){cl.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));cl.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))}hoverTools();if(CK)litAt(e.clientX,e.clientY);hepSet(O.cpr==='suit'&&CK&&amp<.15&&!VR?eraAt(Math.max(Sc[0]+1,Math.min(Sc[K]-1,mx))):-1);atmSet();restYear()});
cl.addEventListener('pointerleave',function(){litAt(-1);lastE=null;hov=false;cl.classList.remove('hov');hepSet(-1);atmSet();restYear();cart.classList.remove('on');loupe.classList.remove('on');if(pano)return;if(pin<0&&!auto)pres=false;kick()});
cl.addEventListener('pointerdown',function(e){PT=e.pointerType||''});
/* voyager en glissant : bouton tenu, on balaie la frise, et les époques s'ouvrent sous la main */
var DRG=null,NOCLK=false;
cl.addEventListener('pointerdown',function(e){if(!TL.nvgl||pano||VR||e.pointerType==='touch'||e.button!==0||!built)return;if(e.target.closest&&e.target.closest('.cap .cr,button,a'))return;DRG={x:e.clientX,m:false}});
addEventListener('pointermove',function(e){if(!DRG)return;if(!(e.buttons&1)){DRG=null;cl.classList.remove('drg');return}if(!DRG.m&&Math.abs(e.clientX-DRG.x)>7){DRG.m=true;cl.classList.add('drg');litAt(-1)}
 if(DRG.m){var k=eraAt(Math.max(Sc[0]+1,Math.min(Sc[K]-1,mx)));FOC=-1;SPN=false;if(pin!==k){pin=k;pres=true}kick()}});
addEventListener('pointerup',function(){if(DRG&&DRG.m){NOCLK=true;setTimeout(function(){NOCLK=false},60)}DRG=null;cl.classList.remove('drg')});
cl.addEventListener('click',function(e){if(NOCLK){NOCLK=false;return}if(VR){setVR(false);return}if(auto)return;if(navClick(e))return;
 var w=e.target.closest?e.target.closest('.el'):null;if(O.clic==='grand'&&w&&(pano||ok[eraI[+w.dataset.i]]>.6)){openGF(+w.dataset.i);return}
 if(pano||!TL.clavier)return;SPN=false;
 if(PT==='touch'){var r=CR=cl.getBoundingClientRect();ZM=r.width/Math.max(1,cl.offsetWidth);var x=(e.clientX-r.left)/ZM-off(),k=eraAt(Math.max(Sc[0]+1,Math.min(Sc[K]-1,x)));FOC=-1;if(pin===k){pin=-1;pres=false}else{pin=k;pres=true}kick();return}
 FOC=-1;if(pin>=0)pin=-1;else if(era>=0)pin=era;else if(O.mouv==='clic'){pin=LIT>=0?eraI[LIT]:eraAt(Math.max(Sc[0]+1,Math.min(Sc[K]-1,mx)));pres=true;litAt(-1)}kick()});
/* les flèches du titre passent d'une date à l'autre : l'époque s'ouvre, l'œuvre vient au premier plan */
function stepDate(d){if(pano||!built)return false;if(VR)setVR(false);if(auto)voyage(false);var b0=FOC>=0?FOC:(nearI>=0&&amp>.3?nearI:(d>0?-1:G.length));FOC=Math.max(0,Math.min(G.length-1,b0+d));pin=eraI[FOC];SPN=true;pres=true;kick();return true}
[['pv',-1],['nx',1]].forEach(function(a){var b=document.getElementById(a[0]);if(b)b.addEventListener('click',function(e){if(stepDate(a[1]))e.stopImmediatePropagation()},true)});
addEventListener('keydown',function(e){if(pano||!TL.clavier||!built||GFO>=0)return;if(e.key==='Escape'&&VR){setVR(false);return}if(e.key==='Escape'&&pin>=0){pin=-1;FOC=-1;SPN=false;if(!hov)pres=false;kick();return}if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;if(FOC>=0&&!hov){stepDate(e.key==='ArrowRight'?1:-1);e.preventDefault();return}if(pin<0&&!hov)return;var c=pin>=0?pin:Math.max(0,era);pin=Math.max(0,Math.min(K-1,c+(e.key==='ArrowRight'?1:-1)));pres=true;e.preventDefault();kick()});
function cartel(ix){cart._i=ix;if(ix<0){cart.classList.remove('on');return}var cp=CAP[ix],h=(cp[0]?'<b>'+cp[0]+'</b>':'')+cp[1]+(cp[2]?'<span>'+cp[2]+'</span>':'');if(cart._h!==h){cart._h=h;cart.innerHTML=h}cart.classList.add('on')}
function hoverTools(){if(!lastE||pano||!CR)return;var r=CR,ex=lastE[0],ey=lastE[1],ix=-1,i,lx=(ex-r.left)/ZM-off(),ly=(ey-r.top)/ZM;for(i=E.length-1;i>=0;i--){if(sp[eraI[i]]>.5)continue;var g=G[i],sc2=SCL[i]||1,cx=g.cx+(TXS[i]||0),hw=g.w*sc2/2,hh=g.h*sc2/2,cy=g.bas?g.y+(TYS[i]||0)+hh:g.y+g.h+(TYS[i]||0)-hh;if(lx>=cx-hw&&lx<=cx+hw&&ly>=cy-hh&&ly<=cy+hh){ix=i;break}}
 if(TL.cartel)cartel(ix);else cart.classList.remove('on');
 if(TL.loupe&&ix>=0){var im=IM[ix],b=im.getBoundingClientRect(),nw=im.naturalWidth||b.width,nh=im.naturalHeight||b.height,cov=getComputedStyle(im).objectFit==='cover',sc=cov?Math.max(b.width/nw,b.height/nh):Math.min(b.width/nw,b.height/nh),dw=nw*sc,dh=nh*sc,ox=(b.width-dw)/2,oy=(b.height-dh)/2,z=2.5,px=ex-b.left-ox,py=ey-b.top-oy;
  loupe.style.left=(ex-r.left)+'px';loupe.style.top=(ey-r.top)+'px';if(loupe._s!==im.currentSrc){loupe._s=im.currentSrc;loupe.style.backgroundImage='url('+im.currentSrc+')'}loupe.style.backgroundSize=(dw*z).toFixed(0)+'px '+(dh*z).toFixed(0)+'px';loupe.style.backgroundPosition=(88-px*z).toFixed(0)+'px '+(88-py*z).toFixed(0)+'px';loupe.classList.add('on')}else loupe.classList.remove('on')}
/* la cascade des échelles : toute l'histoire à l'échelle vraie, puis ses cinq derniers siècles agrandis ; la souris s'y reporte */
var mmc=null,mmx=null,MMW=0,MMH=118;
function drawMini(){if(!mmc||!TL.mini||!TL.echelle)return;var W=evr.clientWidth;if(!W)return;if(W!==MMW){MMW=W;mmc.width=Math.round(W*dpr);mmc.height=Math.round(MMH*dpr);mmc.style.height=MMH+'px'}
 var c=mmx,ya=28,yz=84,Y0=-160000,Z0=1450,XA=function(y){return 1+(W-2)*(y-Y0)/(NOW-Y0)},XB=function(y){return 1+(W-2)*(y-Z0)/(NOW-Z0)},v,k,i,p=new Path2D(),a=Math.min(1,amp*1.4),xm=XA(Z0),G1='164,130,63';
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,MMH);c.lineCap='butt';
 /* cent soixante mille ans */
 p.moveTo(1,ya+.5);p.lineTo(xm,ya+.5);for(v=-160000;v<=0;v+=10000){var X=Math.round(XA(v))+.5;p.moveTo(X,ya-(v%50000===0?6:3.5));p.lineTo(X,ya+.5)}
 /* cinq siècles */
 p.moveTo(1,yz+.5);p.lineTo(W-1,yz+.5);for(v=1450;v<=2020;v+=10){var X2=Math.round(XB(v))+.5;p.moveTo(X2,yz+.5);p.lineTo(X2,yz+(v%100===0?7:v%50===0?4.5:2.5))}
 c.strokeStyle=ink(.88);c.lineWidth=.8;c.stroke(p);
 nfont(c,7);if('letterSpacing' in c)c.letterSpacing='1.2px';c.textAlign='center';c.fillStyle=ink(.62);(W<560?[-150000,-100000]:[-150000,-100000,-50000]).forEach(function(y){c.fillText(cf(y),XA(y),ya-10)});
 for(v=1500;v<=2000;v+=100)c.fillText(String(v),XB(v),yz+19);
 c.textAlign='left';c.fillText('BIZMOUNE · − 142 000',XA(-142000)+8,ya+15);c.textAlign='right';c.fillStyle='rgba(134,102,40,.95)';c.fillText('1450 → 2026',xm-9,ya-10);
 /* les époques : un trait par époque, la Préhistoire en haut, les six autres en bas */
 for(k=0;k<K;k++){var o=ok[k]||0,y0=YR[k][0],y1=YR[k][1],xa=k?XB(y0):XA(y0),xb=k?XB(y1):XA(y1),yy=k?yz-7-(k%2?0:5):ya+5;c.fillStyle='rgba(38,34,30,'+((k?.42:.2)*(1-o)).toFixed(3)+')';c.fillRect(xa,yy,Math.max(1.5,xb-xa),k?2:1);if(o>.02){c.fillStyle='rgba('+G1+','+o.toFixed(3)+')';c.fillRect(xa,yy-.5,Math.max(1.5,xb-xa),3)}}
 if(era>=0&&ok[era]>.3){var ke=era,cx=ke?(XB(YR[ke][0])+XB(YR[ke][1]))/2:(XA(YR[0][0])+XA(YR[0][1]))/2;ifont(c,13);c.textAlign='center';c.fillStyle='rgba(134,102,40,'+sm(.3,.9,ok[ke]).toFixed(2)+')';c.fillText(EPN[ke][0],Math.max(60,Math.min(W-60,cx)),ke?yz-19:ya+21)}
 /* les treize dates */
 G.forEach(function(g){var pre=g.yr<Z0,x=pre?XA(g.yr):XB(g.yr),y=pre?ya:yz;c.fillStyle=ink(1);c.beginPath();c.arc(x,y+.5,2.3,0,6.283);c.fill()});
 /* le dernier trait d'or de la première ligne, et sa mise au grand */
 c.fillStyle='rgb('+G1+')';c.fillRect(xm,ya-7,Math.max(3,W-1-xm),14);
 c.strokeStyle='rgba('+G1+',.6)';c.lineWidth=.7;c.beginPath();c.moveTo(xm,ya+7);c.lineTo(1,yz-20);c.moveTo(W-.5,ya+7);c.lineTo(W-.5,yz-20);c.stroke();
 /* la souris */
 if(a>.02){var pre2=curY<Z0,xc=pre2?XA(curY):XB(curY),yc2=pre2?ya:yz;c.strokeStyle='rgba(161,44,28,'+a.toFixed(2)+')';c.lineWidth=1.2;c.beginPath();c.moveTo(Math.round(xc)+.5,yc2-10);c.lineTo(Math.round(xc)+.5,yc2+10);c.stroke();nfont(c,7);c.textAlign='center';c.fillStyle='rgba(161,44,28,'+a.toFixed(2)+')';c.fillText(cf(curY),Math.max(22,Math.min(W-22,xc)),yc2+(pre2?-14:31))}}
/* l'échelle vraie : un bouton fait passer toute la frise à la mesure exacte du temps, puis l'en fait revenir */
var vrb=el('button','vy vr2','L’échelle vraie');vrb.type='button';vrb.onclick=function(e){e.stopPropagation();setVR(!VR)};
var AFO=-1;function vrLab(){var on=VR&&!auto;vrb.textContent=on?'Revenir':'L’échelle vraie';vrb.setAttribute('aria-pressed',on)}
function setVR(on){on=!!on&&!pano&&built;if(on&&auto)voyage(false);VR=on;WTR=null;if(on){pin=-1;FOC=-1;SPN=false;litAt(-1);hepSet(-1)}else if(!hov||O.mouv==='clic')pres=false;vrLab();kick()}
/* le voyage : la frise se parcourt seule */
var vyb=el('button','vy','Le voyage');vyb.type='button';vyb.onclick=function(){if(ZON){zVoyage(!ZVOY);return}if(cl.dataset.lay==='trav'&&built){trvVoyage(!TVV);return}voyage(!auto)};
function voyage(on){if(on&&VR)setVR(false);AFO=-1;if(on&&!pano){pin=-1;FOC=-1;SPN=false;demo=null;litAt(-1);hepSet(-1);auto={k:-1,t:performance.now()};VR=true;WTR=null;vrLab();cl.classList.add('pro');pres=true;kick()}else{if(auto&&auto.k<0){VR=false;vrLab()}auto=null;cl.classList.remove('pro');if(!hov)pres=false;kick()}vyb.textContent=auto?'Arrêter':'Le voyage';vyb.setAttribute('aria-pressed',!!auto)}
/* les fils de rubrique */
function rubr(){if(!built)return;var on=TL.rubrique&&rq;E.forEach(function(e,i){var o=on&&G[i].rb!==rq;e.classList.toggle('rq-off',!!o);T[i].classList.toggle('rq-off',!!o);C[i].classList.toggle('rq-off',!!o)});
 [].slice.call(rqf.querySelectorAll('circle')).forEach(function(c){c.remove()});if(!on){if(rqp._d){rqp._d='';rqp.setAttribute('d','')}return}
 var P=[];G.forEach(function(g,i){if(g.rb!==rq)return;var j=eraI[i],s=sp[j]||0,top=g.y+g.h+(TYS[i]||0)-g.h*(SCL[i]||1);P.push([g.cx+(TXS[i]||0),(top-13)*(1-s)+(yb-16)*s])});P.sort(function(a,b){return a[0]-b[0]});
 var d='';P.forEach(function(p,i){if(!i)d='M'+p[0].toFixed(1)+' '+p[1].toFixed(1);else{var a=P[i-1],mxp=(a[0]+p[0])/2,top=Math.min(a[1],p[1])-26;d+=' C'+mxp.toFixed(1)+' '+top.toFixed(1)+' '+mxp.toFixed(1)+' '+top.toFixed(1)+' '+p[0].toFixed(1)+' '+p[1].toFixed(1)}var c=document.createElementNS(SV,'circle');c.setAttribute('cx',p[0].toFixed(1));c.setAttribute('cy',p[1].toFixed(1));c.setAttribute('r','2.4');rqf.appendChild(c)});rqp._d=d;rqp.setAttribute('d',d)}

/* ——— le grand format. Au clic, l'œuvre s'ouvre en grand, seule, avec son année et son texte ; on passe de l'une à l'autre par les flèches ou par la ligne des treize années. Rien n'y bouge de soi-même. ——— */
var MET=['purpose','forever','inclusion','self-purchase','icon','rarity','art-deco-india','hand','virtues','gold','archive','trust','public-luxury'],GFO=-1,gf=null,GFE={},GFB=null;
function gfBuild(){if(gf)return;
 gf=el('div','gf','<div class="gf-kw"><canvas class="gf-k"></canvas></div><div class="gf-h"><span class="gf-n"></span><button type="button" class="gf-x">Fermer</button></div><div class="gf-m"><figure class="gf-f"><img alt=""></figure><div class="gf-t"><b class="gf-y"></b><p class="gf-p"></p><span class="gf-r"></span><p class="gf-c"></p></div></div><div class="gf-l"></div><button type="button" class="gf-a gf-pv" aria-label="Œuvre précédente">←</button><button type="button" class="gf-a gf-nx" aria-label="Œuvre suivante">→</button>');
 gf.tabIndex=-1;gf.setAttribute('role','dialog');gf.setAttribute('aria-modal','true');gf.setAttribute('aria-label','L’œuvre en grand');document.body.appendChild(gf);
 ['n','x','m','y','p','r','c','l'].forEach(function(k){GFE[k]=gf.querySelector('.gf-'+k)});GFE.i=gf.querySelector('img');GFE.k=gf.querySelector('.gf-k');GFE.pv=gf.querySelector('.gf-pv');GFE.nx=gf.querySelector('.gf-nx');
 G.forEach(function(g,i){var b=el('button','',T[i]._y);b.type='button';b.onclick=function(){gfShow(i)};GFE.l.appendChild(b)});
 GFE.x.onclick=gfClose;GFE.pv.onclick=function(){gfShow(Math.max(0,GFO-1))};GFE.nx.onclick=function(){gfShow(Math.min(G.length-1,GFO+1))};
 gf.addEventListener('click',function(e){if(e.target===gf||e.target===GFE.m)gfClose()});
 GFE.i.addEventListener('load',function(){GFE.i.classList.add('ok');if(GFE.i.animate&&TL.negatif&&!RM)GFE.i.animate([{filter:F_NEG,opacity:.85},{filter:F_NEG,opacity:.9,offset:.22},{filter:F_COL,opacity:1}],{duration:1300,easing:'cubic-bezier(.4,.05,.25,1)'})})}
/* le ciel de la frise, repris derrière l'œuvre : plus large que la fenêtre, il glisse d'une date à l'autre */
function gfSky(){var c=GFE.k;if(!SKY[O.fond]||!KW||skd.width<4){c.style.display='none';c._w=0;return}c.style.display='';var vw=innerWidth,vh=innerHeight,q=Math.min(1.25,window.devicePixelRatio||1),W=Math.round(vw*1.34),cw=KW-2*KX,s=Math.max(W/cw,vh/(KH*.8)),dw=cw*s,dh=KH*s;c.width=Math.round(W*q);c.height=Math.round(vh*q);c.style.width=W+'px';c.style.height=vh+'px';var x=c.getContext('2d');x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,vh);
 /* on ne reprend que la largeur de la frise : au-delà, la toile du ciel est vide */
 [skd,sks].forEach(function(k){x.drawImage(k,KX*k._q,0,cw*k._q,KH*k._q,(W-dw)/2,(vh-dh)/2,dw,dh)});c._w=W;c._v=vw}
function gfPan(i){var c=GFE.k;if(c._w)c.style.transform='translate3d('+(-(i/(G.length-1))*(c._w-c._v)).toFixed(1)+'px,0,0)'}
function gfShow(i){if(i===GFO)return;GFO=i;gfPan(i);var cp=CAP[i],t=T[i],p=t.querySelector('p'),rb=t.querySelector('.rb'),src='a/m-'+MET[i]+'.jpg';
 GFE.n.textContent='Repères · '+(i+1)+' / '+G.length;GFE.y.textContent=t._y;GFE.p.textContent=p?p.textContent:'';GFE.r.textContent=rb?rb.textContent:'';
 GFE.c.innerHTML=(cp[0]?'<b>'+cp[0]+'</b>':'')+'<i>'+cp[1]+'</i>'+(cp[2]?'<span>'+cp[2]+'</span>':'')+'<small>The Metropolitan Museum of Art, domaine public</small>';
 GFE.i.classList.remove('ok');GFE.i.alt=cp[1];GFE.i.src=src;
 [].forEach.call(GFE.l.children,function(b,k){if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 GFE.pv.disabled=i<=0;GFE.nx.disabled=i>=G.length-1;
 /* la frise suit, derrière : à la fermeture, elle est sur la même date */
 if(!pano){FOC=i;pin=eraI[i];SPN=true;pres=true;kick()}
 [i-1,i+1].forEach(function(k){if(k>=0&&k<G.length){var im=new Image();im.src='a/m-'+MET[k]+'.jpg'}})}
function openGF(i){gfBuild();gfSky();GFE.k.style.transition='none';gfPan(i);GFE.k.offsetWidth;GFE.k.style.transition='';GFB=document.activeElement;hov=false;cl.classList.remove('hov');cart.classList.remove('on');GFO=-1;gf.classList.add('on');document.documentElement.classList.add('gfo');gfShow(i);try{gf.focus({preventScroll:true})}catch(e){}}
function gfClose(){if(!gf)return;gf.classList.remove('on');document.documentElement.classList.remove('gfo');GFO=-1;if(GFB&&GFB.focus){try{GFB.focus({preventScroll:true})}catch(e){}}}
addEventListener('keydown',function(e){if(GFO<0)return;var k=e.key;if(k==='Escape')gfClose();else if(k==='ArrowRight')gfShow(Math.min(G.length-1,GFO+1));else if(k==='ArrowLeft')gfShow(Math.max(0,GFO-1));else return;e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('resize',function(){if(GFO>=0){gfSky();gfPan(GFO)}});

/* ——— la lecture : la phrase en légende ou en exergue, le cartel à droite de l'œuvre, les années posées sur la ligne, la lumière au survol (mouvement « au clic »), la navigation et la souris. Rien n'y bouge de soi-même. ——— */
var ANL=false,LIT=-1,CAPI=-1,CAPL=0;
var cap=el('div','cap','<div class="cw"><b class="cy"></b><p class="cp"></p><i class="cc"></i><span class="cr"></span></div><div class="cw"><b class="cy"></b><p class="cp"></p><i class="cc"></i><span class="cr"></span></div>');
cap.setAttribute('aria-live','polite');cl.appendChild(cap);
function esc(s){return s.replace(/[&<>]/g,function(c){return c==='&'?'&amp;':c==='<'?'&lt;':'&gt;'})}
function nbsp(s){return s.replace(/ ([:;!?»])/g,'\u202f$1').replace(/« /g,'«\u202f').replace(/(\d) (\d)/g,'$1\u202f$2')}
/* l'œuvre lue : celle que la souris approche dans l'époque ouverte, ou celle qu'elle éclaire au repos */
function capUpdate(force){var i=-1;if(O.phr!=='sous'&&!pano&&built){if(auto)i=auto.k>=0&&AFO>=0&&era>=0&&ok[era]>.6?AFO:-1;else if(O.mouv==='clic'&&pin<0)i=LIT;else if(era>=0&&amp>.5&&ok[era]>.55)i=nearI}
 if(i===CAPI&&!force)return;CAPI=i;var ws=cap.children,a=ws[CAPL],b=ws[1-CAPL];a.classList.remove('on');if(i<0)return;
 CAPL=1-CAPL;var t=T[i],p=t.querySelector('p'),rb=t.querySelector('.rb'),tx=nbsp(p?p.textContent:'');b.classList.remove('on');
 b.querySelector('.cy').textContent=t._y;var cp=b.querySelector('.cp');
 if(O.app==='mot')cp.innerHTML=tx.split(/ (?![:;!?»])/).map(function(w,k){return '<span class="w" style="--k:'+k+'">'+esc(w)+'</span>'}).join(' ');else cp.textContent=tx;
 b.querySelector('.cr').textContent=rb?rb.textContent:'';var cp2=CAP[i]||['','',''];b.querySelector('.cc').textContent=TL.cartel?nbsp((cp2[0]?cp2[0]+', ':'')+cp2[1]+(cp2[2]?' · '+cp2[2]:'')):'';b._i=i;
 if(O.phr==='aupres'){b.style.transition='none';b._dims=(O.blk==='grand'?[288,234]:O.blk==='cartel'||O.blk==='verre'?[246,206]:[224,184]).map(function(wd){b.style.width=wd+'px';return [wd,b.offsetHeight]});b._w=null;capPlace(b);void b.offsetWidth;b.style.transition=''}void b.offsetWidth;b.classList.add('on')}
/* auprès de l'œuvre : la phrase, le cartel et la rubrique forment un seul bloc, posé à côté de l'œuvre regardée, du côté où il y a la place */
function capPlace(Lr){if(O.phr!=='aupres'||pano||!built||Lr._i==null||Lr._i<0)return;var i=Lr._i,bx=boxOf(i),g=G[i],j=eraI[i],op=era===j&&ok[j]>.45,ids=op?EPN[j][2]:G.map(function(_,q2){return q2}),ly=yb+6.5,o0=off(),lo=op?Sc[j]+o0+(et.classList.contains('on')&&O.ttr!=='grand'?66:10):10,hi=op?Math.min(Sc[j+1]+o0,SW)-10:SW-10,obs=[],cand=[],best=null,bs=1e9,gp=18,D2=Lr._dims||[[224,Lr.offsetHeight||90]];
 ids.forEach(function(q2){if(q2!==i)obs.push(boxOf(q2))});
 /* le compteur, dans l'angle en bas à droite, est un obstacle lui aussi */
 if(O.cpt==='angle'&&O.cmp!=='reticule'&&amp>.2)obs.push({l:SW-250,r:SW,t:HSV-112,b:HSV});
 /* les places possibles, pour chaque largeur : à côté de l'œuvre, de l'autre côté de la ligne, au-dessus ou au-dessous d'elle. Aucune ne sort de la frise : la place se rabat vers l'intérieur. */
 D2.forEach(function(dm,w2){var cw=dm[0],ch=dm[1],yS=g.bas?bx.t+4:bx.b-ch-2,yO=g.bas?ly-22-ch:ly+28,yV=g.bas?bx.b+14:bx.t-14-ch,mxc=(bx.l+bx.r)/2-cw/2;
  cand.push([bx.r+gp,yS,cw,ch,w2*2,0],[bx.l-gp-cw,yS,cw,ch,w2*2+1,1],[mxc,yO,cw,ch,5+w2,0],[mxc,yV,cw,ch,6+w2,0],[bx.r+gp,yO,cw,ch,7+w2,0],[bx.l-gp-cw,yO,cw,ch,7+w2,1])});
 /* l'année qui défile, en haut à droite, est un obstacle elle aussi */
 if(yr._o)obs.push({l:SW-270,r:SW,t:-20,b:96});
 cand.forEach(function(c2,n){var cw=c2[2],ch=c2[3],x0=Math.round(c2[0]),y0=Math.round(c2[1]),x=Math.max(lo,Math.min(hi-cw,x0)),y=Math.max(-TB+34,Math.min(HSV-8-ch,y0)),pen=c2[4]*90+Math.abs(x-x0)*3+Math.abs(y-y0)*3;if(y<ly+14&&y+ch>ly-12)pen+=cw*40;
  obs.concat([bx]).forEach(function(o2){var ox2=Math.max(0,Math.min(x+cw,o2.r+8)-Math.max(x,o2.l-8)),oy2=Math.max(0,Math.min(y+ch,o2.b+6)-Math.max(y,o2.t-6));pen+=ox2*oy2*3});
  if(n===Lr._n&&Lr._ni===i)pen-=160;if(pen<bs){bs=pen;best=[x,y,n,cw,c2[5]]}});
 Lr._n=best[2];Lr._ni=i;if(Lr._al!==best[4]){Lr._al=best[4];Lr.classList.toggle('al',!!best[4])}if(Lr._w!==best[3]){Lr._w=best[3];Lr.style.width=best[3]+'px'}Lr.style.left=best[0]+'px';Lr.style.top=best[1]+'px'}
function boxOf(i){var g=G[i],s=cl.classList.contains('voy')?SCL[i]:(HT?RS:1),cx=g.cx+TXS[i]+off(),hw=g.w*s/2,bot=g.y+g.h+TYS[i];if(g.bas){var tp=g.y+TYS[i];return {l:cx-hw,r:cx+hw,t:tp,b:tp+g.h*s}}return {l:cx-hw,r:cx+hw,t:bot-g.h*s,b:bot}}
function cartPos(){if(O.phr==='aupres'){var Lr=cap.children[CAPL];if(Lr.classList.contains('on'))capPlace(Lr)}var st=cart.style;if(O.car!=='droite'||pano||!cl.classList.contains('voy')){if(cart._pos){cart._pos=0;st.left=st.top=st.right=st.bottom='';cart.classList.remove('cd','cdl','cdu')}return}
 var i=cart._i;if(i==null||i<0||!cart.classList.contains('on')||!built)return;cart._pos=1;cart.classList.add('cd');
 var bx=boxOf(i),j=eraI[i],m=eraM[i],ids=EPN[j][2],nr=m<ids.length-1?boxOf(ids[m+1]).l:Sc[j+1]+off(),pl=m>0?boxOf(ids[m-1]).r:Sc[j]+off()+(et.classList.contains('on')&&O.ttr!=='grand'?62:0),cw=cart.offsetWidth||150,ch=cart.offsetHeight||40,side;
 if(nr-bx.r>=cw+18)side='r';else if(bx.l-pl>=cw+18)side='l';else side='u';
 cart.classList.toggle('cdl',side==='l');cart.classList.toggle('cdu',side==='u');
 var L=side==='r'?bx.r+12:side==='l'?bx.l-12-cw:bx.r-cw,Tp=side==='u'?bx.t-8-ch:bx.b-ch-2;
 st.bottom='auto';st.right='auto';st.left=L.toFixed(1)+'px';st.top=Tp.toFixed(1)+'px'}
/* au repos, chaque année se tient sous son point de la ligne */
function restText(){if(!built)return;var voy=cl.classList.contains('voy');T.forEach(function(t,i){var g=G[i];
  if(!ANL){if(g.rx!=null){g.rx=g.ry=null;if(!voy)t.style.translate=''}return}
  var y=t.querySelector('.y'),old=t.style.translate;t.style.translate='';var ry=y.getBoundingClientRect(),rt=tr.getBoundingClientRect(),z=ZM||1,yl=(ry.left-rt.left)/z,yt=(ry.top-rt.top)/z,X=XD[i]+fil._x-ry.width/z/2,Y=Math.round(yb+6+19+LOW);g.rx=X-yl;g.ry=Y-yt;
  t.style.translate=voy?old:g.rx.toFixed(2)+'px '+g.ry.toFixed(2)+'px'})}
/* le mouvement « au clic » : au repos, la souris éclaire l'œuvre qu'elle survole, sans rien déplacer ; le clic ouvre l'époque */
/* le temps parcouru en couleur : les œuvres dont la date est déjà passée sous la souris prennent leurs couleurs */
function pastAt(x){G.forEach(function(g,i){var on=x!=null&&XD.length&&(XD[i]+fil._x)<=x+.5;if(!!E[i]._ps!==on){E[i]._ps=on;E[i].classList.toggle('past',on)}})}
/* le survol avec son époque : la souris éclaire toute l'époque qu'elle traverse, ses œuvres passent en couleur et son titre se souligne */
var LEP=-1;
function litEra(k){if(k===LEP)return;if(LEP>=0){if(EN[LEP])EN[LEP].classList.remove('lite');EPN[LEP][2].forEach(function(q2){E[q2].classList.remove('lite')})}LEP=k;cl.classList.toggle('lep',k>=0);if(k>=0){if(EN[k])EN[k].classList.add('lite');EPN[k][2].forEach(function(q2){E[q2].classList.add('lite')})}}
var LTO=0;
function litAt(x,y,fz){var i=-1,ck=O.mouv==='clic'&&pin<0&&!pano&&built;if(x>=0&&ck){var n=document.elementFromPoint(x,y),e2=n&&n.closest?n.closest('.el,.dt'):null;if(e2&&tr.contains(e2)&&e2.dataset.i!=null)i=+e2.dataset.i;
  /* sur le texte de l'œuvre éclairée (sa rubrique se clique), l'œuvre reste éclairée ; entre l'œuvre et son texte, un court délai de grâce */
  else if(LIT>=0&&n&&n.closest&&n.closest('.cap .cw.on')){clearTimeout(LTO);LTO=0;return}
  else if(LIT>=0&&TL.nvrub&&!fz){if(!LTO)LTO=setTimeout(function(){LTO=0;if(lastE&&hov)litAt(lastE[0],lastE[1],1);else litAt(-1)},480);litEra(O.srv==='epoque'?eraAt(Math.max(Sc[0]+1,Math.min(Sc[K]-1,mx))):-1);pastAt(O.coul==='passe'?mx:null);return}}
 clearTimeout(LTO);LTO=0;
 if(i!==LIT){if(LIT>=0&&E[LIT]){E[LIT].classList.remove('lit');T[LIT].classList.remove('lit')}LIT=i;if(i>=0){E[i].classList.add('lit');T[i].classList.add('lit')}}
 litEra(O.srv==='epoque'&&ck&&x>=0?(i>=0?eraI[i]:eraAt(Math.max(Sc[0]+1,Math.min(Sc[K]-1,mx)))):-1);cl.classList.toggle('lv',O.srv==='voile'&&LIT>=0);pastAt(O.coul==='passe'&&ck&&x>=0?mx:null);
 if(TL.cartel&&ck&&x>=0)cartel(i);capUpdate();cartPos()}
/* 17 décembre — l'année qui défile : au repos, un compteur à rouleaux suit la souris le long du temps, en bas à gauche ; sur une œuvre, il s'arrête à son année */
var yr=el('div','yr','<span class="odo"></span><small></small>');cl.appendChild(yr);var OD3=new Odo(yr.firstChild);
function restYear(){var on=O.cpr==='suit'&&hov&&!pano&&built&&!auto&&(VR?VRT>.6:(pin<0&&amp<.15));if(!on){if(yr._o){yr._o=0;yr.classList.remove('on')}return}
 var x=Math.max(Sc[0]+2,Math.min(Sc[K]-2,mx)),y=LIT>=0?G[LIT].yr:yearX(x),k=LIT>=0?eraI[LIT]:eraAt(x);if(LIT<0&&y<-20000)y=Math.round(y/500)*500;var ag=NOW-y;
 OD3.set(y);txt(yr.children[1],(y<0?'avant notre ère':'de notre ère')+' · il y a '+nfm(ag)+(ag>1?' ans':' an'));if(!yr._o){yr._o=1;yr.classList.add('on')}}
var vrc=el('div','vrc','<b>À l’échelle vraie du temps</b><span>La Préhistoire occupe presque toute la ligne. Cinq siècles, de la Renaissance à aujourd’hui, tiennent dans le trait d’or, à droite.</span><small>Un clic pour revenir</small>');cl.appendChild(vrc);
function opnTick(u){if(hov||!built||pano)return;if(u<1){var x=Sc[0]+(Sc[K]-Sc[0])*u,y=yearX(x),ag;if(y<-20000)y=Math.round(y/1000)*1000;ag=NOW-y;OD3.set(y);txt(yr.children[1],(y<0?'avant notre ère':'de notre ère')+' · il y a '+nfm(ag)+(ag>1?' ans':' an'));if(!yr._o){yr._o=1;yr.classList.add('on')}}else if(yr._o){yr._o=0;yr.classList.remove('on')}atmSet()}
/* l'époque sous la souris : son nom s'affirme dans le bandeau */
var HEP=-1;function hepSet(k){if(k===HEP)return;if(HEP>=0&&EN[HEP])EN[HEP].classList.remove('hv');HEP=k;cl.classList.toggle('hep',k>=0);if(k>=0&&EN[k])EN[k].classList.add('hv')}
/* naviguer */
function goDate(i){if(pano||!built)return;if(auto)voyage(false);litAt(-1);FOC=i;pin=eraI[i];SPN=false;pres=true;kick()}
function lineXY(e){var r=cl.getBoundingClientRect(),z=r.width/Math.max(1,cl.offsetWidth);return [(e.clientX-r.left)/z-off(),(e.clientY-r.top)/z]}
function navClick(e){if(pano||!built)return false;var t=e.target;
 if(TL.nvepo){var en=t.closest&&t.closest('.en');if(en){var k=EN.indexOf(en);if(k>=0){litAt(-1);if(pin===k){pin=-1;FOC=-1;pres=hov&&O.mouv!=='clic'}else{pin=k;FOC=EPN[k][2][0];SPN=false;pres=true}kick();return true}}}
 if(TL.nvdat){var dt=t.closest&&t.closest('.dt');if(dt&&dt.dataset.i!=null&&tr.contains(dt)){goDate(+dt.dataset.i);return true}
  var p=lineXY(e);if(Math.abs(p[1]-(yb+6.5))<14)for(var i=0;i<XD.length;i++)if(Math.abs(p[0]-(XD[i]+fil._x))<10){goDate(i);return true}}
 if(TL.nvbout){var q2=lineXY(e);if(Math.abs(q2[1]-(yb+6.5))<26){if(q2[0]>Sc[K]+6){goDate(G.length-1);return true}if(q2[0]<Sc[0]-6){goDate(0);return true}}}
 return false}
addEventListener('keydown',function(e){if(!TL.nvbout||pano||!built||GFO>=0)return;if(e.key!=='Home'&&e.key!=='End')return;var a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;goDate(e.key==='Home'?0:G.length-1);SPN=true;e.preventDefault()});
/* le pavé tactile : un glissé de côté passe à la date voisine ; la molette, elle, fait toujours défiler la page */
var WACC=0,WT=0,WL=0;
cl.addEventListener('wheel',function(e){if(!TL.nvpad||pano||!built||GFO>=0)return;var dx=e.deltaX||(e.shiftKey?e.deltaY:0);if(!dx||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.2&&!e.shiftKey)return;e.preventDefault();
 var now=performance.now();if(now-WL>260||Math.sign(dx)!==Math.sign(WACC))WACC=0;WL=now;if(now-WT<420)return;WACC+=dx;if(Math.abs(WACC)>44){stepDate(WACC>0?1:-1);WACC=0;WT=now}},{passive:false});
/* la souris : la flèche, un réticule fin, ou celle de Di Fiorini (le losange d'or en négatif) */
var CUR=el('div','cur2');document.body.appendChild(CUR);
function curSet(){var m=O.sou;cl.classList.toggle('cnone',m!=='fleche'&&!pano&&!NOH);CUR.className='cur2 '+m;
 if(m==='annee')CUR.className='cur2 reticule annee';CUR.innerHTML=m==='reticule'||m==='annee'?'<svg width="23" height="31" viewBox="0 0 23 31"><path d="M11.5 1v11M11.5 19v11M6 15.5h4M13 15.5h4" stroke="#26221E" stroke-width="1" fill="none"/></svg>'+(m==='annee'?'<b class="cyr"></b>':''):m==='difiorini'?'<svg width="14" height="14" viewBox="0 0 14 14"><polygon points="7,1.5 12.5,7 7,12.5 1.5,7" fill="none" stroke="#cbb791" stroke-width="1.2" stroke-linejoin="miter" stroke-miterlimit="50"/></svg>':''}
addEventListener('pointermove',function(e){if(O.sou==='fleche'||e.pointerType==='touch'||pano){if(CUR._o){CUR._o=0;CUR.style.opacity=0}return}
 var t=e.target,inside=!!(t&&t.closest&&t.closest('#cl'));if(inside!==!!CUR._o){CUR._o=inside?1:0;CUR.style.opacity=inside?1:0}CUR.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';
 if(O.sou==='annee'&&inside&&built&&CUR.lastChild&&CUR.lastChild.className==='cyr'){var yv=yearX(Math.max(Sc[0]+2,Math.min(Sc[K]-2,mx)));yv=yv<-20000?Math.round(yv/500)*500:Math.round(yv);if(yv!==CUR._y){CUR._y=yv;CUR.lastChild.textContent=cf(yv)}}},{passive:true});
/* par les rubriques : un clic sur la rubrique du texte mène à l'œuvre suivante de la même rubrique */
cap.addEventListener('click',function(e){var cr=e.target.closest&&e.target.closest('.cr');if(!cr||!TL.nvrub||pano)return;var Lr=cr.closest('.cw');if(!Lr||Lr._i==null||Lr._i<0)return;e.stopPropagation();var i=Lr._i,r0=G[i].ri,n=G.length,j;if(r0==null||r0<0)return;for(j=1;j<n;j++){var q2=(i+j)%n;if(G[q2].ri===r0){goDate(q2);return}}});
/* les deux rives : « les bijoux » au-dessus de la ligne, « leurs images » au-dessous, en petites capitales le long du bord gauche */
var RVH=el('div','rv rvh','<span>Les bijoux</span>'),RVB=el('div','rv rvb','<span>Leurs images</span>');cl.appendChild(RVH);cl.appendChild(RVB);
/* ——— 17 décembre, 11 h 20 : le voyage dans la profondeur ———
   La frise devient un espace. Le fil du temps part de nos pieds et file vers l'horizon ; les œuvres se tiennent de part et d'autre,
   des plus anciennes au loin. On avance en faisant défiler la page : les œuvres viennent à nous, les époques s'annoncent dans la nuit,
   les étoiles filent, le jour se lève à mesure qu'on approche d'aujourd'hui. Rien ne bouge sans la main. */
function zFloorFree(){var WZ=ZIT.map(function(o){return o.z}),KZ=ZK.map(function(o){return o.z});ZCS=ZCS.filter(function(m){return !WZ.some(function(w){return m[0]>w-.95&&m[0]<w+.4})&&!KZ.some(function(k){return Math.abs(m[0]-k)<.45})});var MK=ZMS.map(function(m){return m[0]}).concat(ZCS.map(function(m){return m[0]}),KZ,WZ);ZIN=ZIN.filter(function(m){var a=m[2],b=m[3];if(b-a<.75)return false;if(ZMS.some(function(q){return q[0]>a&&q[0]<b}))return false;var bz=null,bd=-1;for(var t=0;t<=24;t++){var zc=a+.3+(b-a-.6)*t/24,dm=1e9;MK.forEach(function(k){dm=Math.min(dm,Math.abs(zc-k))});if(dm>bd){bd=dm;bz=zc}}if(bd<.38)return false;m[0]=bz;return true})}
function zYr(z){var yy=null;for(var q=0;q<ZIT.length-1;q++){if(z>=ZIT[q].z&&z<ZIT[q+1].z){var ga=G[ZIT[q].i].yr,gb=G[ZIT[q+1].i].yr;yy=ga+(gb-ga)*cla((z-ZIT[q].z)/(ZIT[q+1].z-ZIT[q].z));break}}if(yy==null)yy=z<ZIT[0].z?G[ZIT[0].i].yr:G[ZIT[ZIT.length-1].i].yr;var ay=Math.abs(yy),rr=ay>=10000?1000:1;yy=Math.round(yy/rr)*rr;return (yy<0?'−':'')+String(Math.abs(yy)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f')}
function romF(n){var r='',v=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];v.forEach(function(p){while(n>=p[0]){r+=p[1];n-=p[0]}});return r}
function frn(n){var U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'],T2=['','','vingt','trente','quarante','cinquante','soixante','soixante','quatre-vingt','quatre-vingt'];function lt100(n){if(n<17)return U[n];if(n<20)return 'dix-'+U[n-10];var t=Math.floor(n/10),u=n%10;if(t===7||t===9){var r=n-(t===7?60:80);return T2[t]+(r===11&&t===7?' et onze':'-'+lt100(r))}if(u===0)return T2[t]+(t===8?'s':'');if(u===1&&t!==8)return T2[t]+' et un';return T2[t]+'-'+U[u]}if(n<100)return lt100(n);var h=Math.floor(n/100),r=n%100,hs=(h===1?'cent':U[h]+' cent'+(r===0?'s':''));return r?hs+' '+lt100(r):hs}
function zLoupe(ev){var on=O.zlmg==='loupe'&&ev;var r=ZS.getBoundingClientRect(),mx=on?ev.clientX-r.left:0,myy=on?ev.clientY-r.top:0,near=on&&myy>ZLN[3]-130&&myy<ZLN[3]+20;ZSL.forEach(function(t){var im=t.firstChild;if(!near){if(im._lp){im._lp=0;im.style.transform=''}return}var tr=t.getBoundingClientRect(),cx=tr.left-r.left+tr.width/2,dd=Math.abs(cx-mx),sc=1+.75*Math.max(0,1-dd/110);im._lp=1;im.style.transform='scale('+sc.toFixed(3)+')'})}
/* 19 décembre : avec quarante-trois œuvres, la barre du bas ne peut plus les tenir toutes à leur date exacte sans qu'elles se recouvrent ;
   chaque œuvre y garde sa place dans l'ordre du temps, à un écart presque régulier, et les noms d'époques suivent leurs vignettes */
function zBK(){var n=ZIT.length,tot=Math.max(.001,ZMAX-ZMIN),k=ZBKC;if(k&&k.n===n&&k.a===ZMIN&&k.b===ZMAX)return k.p;var p=[[ZMIN,0]];ZIT.forEach(function(o,q){p.push([o.z,.3*(o.z-ZMIN)/tot+.7*(q+.5)/n])});p.push([ZMAX,1]);ZBKC={n:n,a:ZMIN,b:ZMAX,p:p};return p}var ZBKC=null;
function zBf(z){var p=zBK(),i;if(z<=p[0][0])return p[0][1]+(z-p[0][0])/Math.max(.001,ZMAX-ZMIN);for(i=1;i<p.length;i++)if(z<=p[i][0]){var a=p[i-1],b=p[i];return b[0]>a[0]?a[1]+(b[1]-a[1])*(z-a[0])/(b[0]-a[0]):b[1]}return 1+(z-ZMAX)/Math.max(.001,ZMAX-ZMIN)}
function zBi(f){var p=zBK(),i;for(i=1;i<p.length;i++)if(f<=p[i][1]){var a=p[i-1],b=p[i];return b[1]>a[1]?a[0]+(b[0]-a[0])*(f-a[1])/(b[1]-a[1]):b[0]}return ZMAX}
function zAtX(ev){var r=ZS.getBoundingClientRect(),x=ev.clientX-r.left;return zBi(cla((x-ZLN[0])/(ZLN[1]-ZLN[0])))}
function zTip(y,t,x,yy,ep){if(!ZSLT){ZSLT=el('div','zslt');ZS.appendChild(ZSLT)}ZSLT.innerHTML='';if(ep){var e0=el('em','');e0.textContent=ep;ZSLT.appendChild(e0)}var a=el('small',''),b=el('b','');a.textContent=y;b.textContent=t||'';ZSLT.appendChild(a);if(t)ZSLT.appendChild(b);ZSLT.style.left=x+'px';ZSLT.style.top=yy+'px';ZSLT.classList.add('on')}
var ZFV=0,ZVE=null,ZDB=null,ZDB0=-1,ZBP=null,ZBN=null,ZDK=null,ZLN=[0,1,1,0],ZCN=null,ZSLT=null,ZIN=[],ZCS=[],ZRS=null,ZVL=null,ZHV=null,ZTT=null,ZSL=[],ZAT=0,ZOX=0,ZOY=0,ZP0=null,ZP1=null,ZEL=null,ZNV=null,ZLK='',ZMS=[],ZSZ0=0,ZSZ1=1,ZSY=0,ZSYT=0,ZV=0,ZON=false,ZW=null,ZS=null,ZC=null,ZX=null,ZIT=[],ZK=[],ZHT=null,ZHY=null,ZCA=null,ZHI=null,ZOD=null,ZST=[],ZZ=0,ZT=0,ZMIN=0,ZMAX=1,ZR=0,ZDAY=null,ZSW=0,ZSWT=0,ZWW=0,ZHH=0,ZDP=1,ZNR=-1,ZEK=-1,ZUSED=false,ZVOY=0,ZVO=1;
function zWant(){return O.vue==='profondeur'&&(!!window.FRISE_SITE||!NOH&&innerWidth>900)}
/* 23 déc. : là où une copie décalée sort de la carte et manque, l'image droite la remplace (elle seulement là) : plus de tache orangée au bord */
function zLqDefs(){var plein=function(k){return '<feColorMatrix in="d'+k+'" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 30 0" result="a'+k+'"/><feComposite in="SourceGraphic" in2="a'+k+'" operator="out" result="f'+k+'"/><feMerge result="m'+k+'"><feMergeNode in="f'+k+'"/><feMergeNode in="d'+k+'"/></feMerge>'};if(document.getElementById('zlqdefs'))return;var d=document.createElement('div');d.id='zlqdefs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';var f=function(id,bf,sc,sd){return '<filter id="'+id+'" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="'+bf+'" numOctaves="2" seed="'+sd+'" result="n"/><feGaussianBlur in="n" stdDeviation="2.5" result="nb"/><feDisplacementMap in="SourceGraphic" in2="nb" scale="'+sc+'" xChannelSelector="R" yChannelSelector="G"/></filter>'};d.innerHTML='<svg width="0" height="0">'+f('zlqA','0.007 0.011',22,7)+f('zlqB','0.007 0.011',46,7)+f('zlqC','0.015 0.02',36,11)+'<filter id="zlqI" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.007 0.011" numOctaves="2" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="2.5" result="nb"/><feDisplacementMap in="SourceGraphic" in2="nb" scale="18" xChannelSelector="R" yChannelSelector="G" result="d1"/>'+plein('1')+'<feDisplacementMap in="SourceGraphic" in2="nb" scale="25" xChannelSelector="R" yChannelSelector="G" result="d2"/>'+plein('2')+'<feDisplacementMap in="SourceGraphic" in2="nb" scale="32" xChannelSelector="R" yChannelSelector="G" result="d3"/>'+plein('3')+'<feColorMatrix in="m1" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feColorMatrix in="m2" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/><feColorMatrix in="m3" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/><feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/></filter>'+'</svg>';document.body.appendChild(d)}
function zBuild(){if(ZW)return;zLqDefs();var D0=window.__D||[];
 ZW=el('div','zw');ZS=el('div','zst');ZW.appendChild(ZS);ZC=el('canvas','zcv');ZS.appendChild(ZC);ZX=ZC.getContext('2d');
 var lay=el('div','zly');ZS.appendChild(lay);
 /* le chemin : avant chaque époque, son nom ; puis ses œuvres, une à une */
 ZIT=[];ZK=[];
 /* les ordinaux en exposant : XIX<sup>e</sup>, I<sup>er</sup> */function zOrd(t){return t.replace(/(^|[^A-Za-zÀ-ÿ])([IVX]{2,}|[VX])e(?![A-Za-zÀ-ÿ])/g,'$1$2<sup>e</sup>').replace(/(^|[^A-Za-zÀ-ÿ])Ier(?![A-Za-zÀ-ÿ])/g,'$1I<sup>er</sup>')}
 EPN.forEach(function(e,k){var c=el('div','zk e'+k,'<b>'+zOrd(e[0])+'</b><small>'+zOrd(e[1])+'</small><p>'+zOrd(nbsp(e[3]||''))+'</p>');lay.appendChild(c);ZK.push({n:c,z:0,k:k});
  e[2].forEach(function(i,m){var d=D0[i]||{},f=el('figure','zi k-'+(d.k||'rect'),'<img alt="" draggable="false" src="'+FRISE_IMG(d.e)+'" data-g="a/'+d.e+'">');lay.appendChild(f);
   ZIT.push({n:f,i:i,z:0,k:k,lx:(ZIT.length%2?1:-1)*(.7+.3*((ZIT.length*.6180339+.3)%1))/* 24 décembre, Laura-Rachel : « les œuvres peuvent apparaître une fois plus à gauche, à droite, pas à la queue leu leu » : sa place de part et d'autre du chemin, de -1 (à gauche) à 1 (à droite) ; deux œuvres qui se suivent sont toujours loin l'une de l'autre */,side:(ZIT.length%2?1:-1),cut:d.k==='cut'||d.k==='grav',pl:!!d.pl,w:d.w||140,r:d.h?d.h/d.w:(d.a||1)})})});
 /* le départ et l'arrivée */
 ZP0=el('div','zk zpr','<small>Grotte de Bizmoune, Maroc</small><b>Il y a cent quarante-quatre mille ans</b><p>Des coquillages percés, portés au cou : la plus ancienne parure connue. Le voyage commence là.</p>');lay.appendChild(ZP0);
 ZP1=el('div','zk zar','<small>'+NOW+'</small><b>Aujourd’hui</b><p>Cent quarante-quatre mille ans de parure, de Bizmoune à notre temps.</p>');lay.appendChild(ZP1);
 /* la lumière de chaque époque */
 ZEL=el('div','zel');EPN.forEach(function(e,k){ZEL.appendChild(el('i','l'+k))});ZS.insertBefore(ZEL,ZS.firstChild);
 /* les époques, au bas : un clic y mène */
 ZNV=el('div','znv');EPN.forEach(function(e,k){var b=el('button','','<span>'+e[0]+'<em class="zbn">'+e[1]+'</em></span>');b.type='button';b.onclick=function(ev){ev.stopPropagation();zGo(ZK[k].z+.02)};ZNV.appendChild(b)});ZS.appendChild(ZNV);
 ZTT=el('div','ztt');ZS.appendChild(ZTT);
 ZSL=ZIT.map(function(o){var t=el('button','zsl','<img alt="" src="'+o.n.querySelector('img').getAttribute('src')+'">');t.type='button';t.onclick=function(ev){ev.stopPropagation();zGo(o.z)};t.onmouseenter=function(){if(O.zltt!=='titre')return;if(!ZSLT){ZSLT=el('div','zslt');ZS.appendChild(ZSLT)}var cp=CAP[o.i]||['','',''];ZSLT.innerHTML='';if(O.zprev==='image'){var pim=t.querySelector('img');if(pim){var pv=document.createElement('img');pv.className='zpvi';pv.alt='';pv.src=pim.getAttribute('src');ZSLT.appendChild(pv)}}var y1=el('small','',''),t1=el('b','');y1.textContent=T[o.i]._y;t1.textContent=cp[1]||'';ZSLT.appendChild(y1);ZSLT.appendChild(t1);var r=t.getBoundingClientRect(),rs=ZS.getBoundingClientRect();ZSLT.style.left=(r.left-rs.left+r.width/2)+'px';ZSLT.style.top=(r.top-rs.top-10)+'px';ZSLT.classList.add('on')};t.onmouseleave=function(){if(ZSLT)ZSLT.classList.remove('on')};ZS.appendChild(t);return t});
 zLay();
 /* le cartel, l'époque et l'année */
 ZCA=el('div','zca','<b class="zy"></b><small class="zag"></small><p class="zp"></p><i class="zc2"></i><span class="zr"></span><i class="zcau" aria-hidden="true"></i>');ZS.appendChild(ZCA);
 ZHT=el('div','zht','<b></b><small></small>');ZS.appendChild(ZHT);
 ZHY=el('div','zhy','<span class="odo"></span><small></small>');ZS.appendChild(ZHY);ZOD=new Odo(ZHY.firstChild);
 ZHI=el('p','zhi',window.FRHINT||'Glissez de côté, ou touchez la ligne du temps : vous voyagez de Bizmoune à aujourd’hui.');ZS.appendChild(ZHI);
 /* les étoiles de l'espace traversé */
 var s=97;function r(){s=s*16807%2147483647;return s/2147483647}
 ZST=[];for(var q=0;q<1100;q++){var zz=r(),gx=(r()*2-1),gy=r();ZST.push([gx*3.2,-.15-Math.pow(gy,1.3)*2.4+(r()<.18?r()*1.2:0),zz,.4+r()*1.1,.25+r()*.6,r()<.12])}
 /* on n'agit que sur le voyage : les gestes ne remontent pas à l'ancienne frise */
 ['pointerdown','click','wheel','pointermove'].forEach(function(t){ZS.addEventListener(t,function(e){e.stopPropagation()},{passive:t!=='wheel'})});
 ZS.addEventListener('pointermove',function(e){var b=ZS.getBoundingClientRect(),fi=e.target.closest&&e.target.closest('.zi'),it=fi?ZIT.filter(function(o){return o.n===fi})[0]:null;if(O.zsv!=='survol')it=null;if(it!==ZHV){ZHV=it;ZTT.classList.toggle('on',!!it&&it!==ZIT[ZNR]);if(it)ZTT.textContent=T[it.i]._y}if(it){ZTT.style.transform='translate3d('+(e.clientX-b.left+16).toFixed(0)+'px,'+(e.clientY-b.top-26).toFixed(0)+'px,0)'}
  if(O.zobj==='main'&&fi&&ZIT[ZNR]&&ZIT[ZNR].n===fi){var r2=fi.getBoundingClientRect();ZOX=((e.clientX-r2.left)/r2.width-.5);ZOY=((e.clientY-r2.top)/r2.height-.5)}else{ZOX=0;ZOY=0}ZSWT=0;/* 22 déc. : la scène ne suit plus la souris, le titre ne bouge plus dans tous les sens */ZSYT=O.zreg==='souris'?((e.clientY-b.top)/b.height-.5):0;zKick()});
 ZS.addEventListener('pointerleave',function(){ZSWT=0;ZSYT=0;ZOX=ZOY=0;ZHV=null;ZTT.classList.remove('on');zKick()});
 var gr2=el('div','zgrn');ZS.appendChild(gr2);
 ZS.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();scrollBy(0,e.deltaX*1.4*(window.__KX?window.__KX():1))}},{passive:false});
 ZS.addEventListener('click',function(e){var f=e.target.closest&&e.target.closest('.zi,.zk');if(!f)return;var it=ZIT.filter(function(o){return o.n===f})[0]||ZK.filter(function(o){return o.n===f})[0];if(!it)return;if(O.zgr==='grand'&&it.i!=null&&(ZIT[ZNR]===it||Math.abs(it.z-window.__zst().z)<.5)&&window.__grand&&window.__grand(it))return;/* oeuvre.js : l'œuvre de près */zGo(it.z)});
 cl.parentNode.insertBefore(ZW,cl.nextSibling)}
/* le chemin : à distance égale, ou à la mesure du temps écoulé (les cent quarante mille ans de la Préhistoire forment un long couloir) */
function zGap(dy){return O.zdist==='temps'?.75+.6*Math.log(1+Math.max(0,dy))/Math.LN10:1}
function zLay(){var key=O.zdist+'|'+O.zrec+'|'+O.zesp;if(key===ZLK)return;ZLK=key;var z=0,ly=null,n=0,rec=O.zrec==='recit';
 if(rec){ZP0._z=0;z=2.1}
 /* 24 déc. : sur le site, un vrai pas vide entre la dernière œuvre d'une époque et le titre de la suivante : l'une est partie quand l'autre arrive */var GE=window.FRISE_SITE?1.4:.35;
 EPN.forEach(function(e,k){if(k)z+=Math.max(GE,zGap(YR[k][0]-ly)-1);ZK[k].z=z;z+=1.25;e[2].forEach(function(i,m){if(m)z+=zGap(G[i].yr-G[ZIT[n-1].i].yr);ZIT[n].z=z;ly=G[i].yr;n++});z+=.35});
 var KZ=O.zesp==='ample'?1.45:1;if(KZ!==1){ZIT.forEach(function(o){o.z*=KZ});ZK.forEach(function(o){o.z*=KZ})}
 ZMAX=ZIT[ZIT.length-1].z;if(rec){ZP1._z=ZMAX+1.7;ZMAX=ZP1._z+.25}ZMIN=window.FRISE_SITE?-.3:-.85;ZSZ0=ZMIN-1;ZSZ1=ZMAX+16;
 /* les millénaires, gravés au sol dans le couloir de la Préhistoire */
 ZMS=[];if(O.zdist==='temps'){var a=ZIT[0].z,b=ZK[1].z,y0=G[ZIT[0].i].yr;[-120000,-100000,-80000,-60000,-40000,-20000,-10000].forEach(function(y){ZMS.push([a+(b-a-.3)*(y-y0)/(YR[1][0]-y0),y])})}ZIN=[];for(var q0=0;q0<ZIT.length-1;q0++){var g0=G[ZIT[q0+1].i].yr-G[ZIT[q0].i].yr;if(g0<50)continue;var tx0;if(g0>=1000){var k0=Math.round(g0/1000);tx0=(k0===1?'mille':frn(k0).replace(/(cent|vingt)s$/,'$1')+' mille')}else if(g0>=100){var h0=Math.round(g0/10)*10;tx0=frn(h0)}else tx0=frn(Math.round(g0/5)*5);ZIN.push([ZIT[q0].z+(ZIT[q0+1].z-ZIT[q0].z)*.5,tx0.charAt(0).toUpperCase()+tx0.slice(1)+' ans plus tard',ZIT[q0].z,ZIT[q0+1].z])}ZCS=[];for(var cy=-500;cy<=2000;cy+=100){if(!cy)continue;for(var q=0;q<ZIT.length-1;q++){var ya=G[ZIT[q].i].yr,yb=G[ZIT[q+1].i].yr;if(ya<cy&&cy<=yb){ZCS.push([ZIT[q].z+(ZIT[q+1].z-ZIT[q].z)*(cy-ya)/(yb-ya),cy]);break}}}zFloorFree();
 ZP0.style.display=ZP1.style.display=rec?'':'none';ZZ=ZT=Math.max(ZMIN,Math.min(ZMAX,ZZ));if(ZW&&ZHH)ZW.style.height=Math.round(ZHH+(ZMAX-ZMIN)*(O.zpas==='lent'?620:O.zpas==='vif'?260:400))+'px'}
/* l'avancée : le défilement de la page */
/* 23 décembre : avec l'habillage « à l'extérieur » (habillage.js, ?hb=4 à 6), le titre, l'époque, la date et la plaque de verre sortent de la scène :
   ZDEH donne la hauteur du bandeau du haut et celle du bas, la scène prend ce qui reste */
function zTop(){return window.FRISE_SITE?(window.ZDEH?window.ZDEH[0]:0):64}
function zSize(){if(!ZW)return;var PL=O.zplein==='plein';ZW.style.marginLeft=ZW.style.marginRight='';if(PL){var rr=ZW.getBoundingClientRect(),av=document.documentElement.clientWidth-(document.documentElement.classList.contains('dron')?360:0);ZW.style.marginLeft=(-rr.left+(parseFloat(getComputedStyle(ZW).marginLeft)||0)).toFixed(0)+'px';ZW.style.marginRight=(-(av-rr.right)+(parseFloat(getComputedStyle(ZW).marginRight)||0)).toFixed(0)+'px'}ZWW=ZS.clientWidth;ZHH=PL?Math.max(560,innerHeight-zTop()):Math.max(560,Math.min(940,innerHeight-zTop()-16));if(window.FRISE_SITE)ZHH=window.ZDEH?Math.max(220,innerHeight-window.ZDEH[0]-window.ZDEH[1]):Math.max(360,innerHeight);else if(O.zfmt==='panoramique')ZHH=Math.max(480,Math.min(ZHH,Math.round(ZWW/(O.zprop==='ouverte'?1.5:O.zprop==='large'?1.75:2.05))));ZS.style.height=ZHH+'px';ZDP=Math.min(2,window.devicePixelRatio||1);ZC.width=Math.round(ZWW*ZDP);ZC.height=Math.round(ZHH*ZDP);ZW.style.height=Math.round(ZHH+(ZMAX-ZMIN)*(O.zpas==='lent'?620:O.zpas==='vif'?260:400))+'px';zScroll();zRender()}
var ZRT=null,ZRK='';function zRTab(){var k=ZMIN+'|'+ZMAX+'|'+ZIT.map(function(o){return o.z.toFixed(3)}).join(',');if(k===ZRK&&ZRT)return ZRT;ZRK=k;var N=800,cz=[0],acc=0;for(var q=1;q<=N;q++){var zz=ZMIN+(ZMAX-ZMIN)*(q-.5)/N,v=1;ZIT.forEach(function(o){var e=Math.exp(-Math.pow((zz-o.z)/.3,2));v=Math.min(v,1-.66*e)});acc+=1/v;cz.push(acc)}for(q=0;q<=N;q++)cz[q]/=acc;ZRT=cz;return cz}
function zP2Z(p){if(O.zralent!=='pres')return ZMIN+p*(ZMAX-ZMIN);var t=zRTab(),N=t.length-1,lo=0,hi=N;while(hi-lo>1){var m=(lo+hi)>>1;if(t[m]<p)lo=m;else hi=m}var f=t[hi]>t[lo]?(p-t[lo])/(t[hi]-t[lo]):0;return ZMIN+(ZMAX-ZMIN)*(lo+f)/N}
function zZ2P(z){var u=cla((z-ZMIN)/(ZMAX-ZMIN));if(O.zralent!=='pres')return u;var t=zRTab(),N=t.length-1,x=u*N,i=Math.min(N-1,Math.floor(x));return t[i]+(t[i+1]-t[i])*(x-i)}
function zScroll(){if(!ZON)return;var r=ZW.getBoundingClientRect(),tot=r.height-ZHH;if(tot<=1)return;var p=cla((zTop()-r.top)/tot);ZT=zP2Z(p);if(Math.abs(ZT-ZZ)>.002&&!ZUSED&&p>0){ZUSED=true;ZHI.classList.add('off')}zKick()}
function zGo(z){if(!ZON)return;var r=ZW.getBoundingClientRect(),tot=r.height-ZHH,p=zZ2P(z);scrollTo({top:scrollY+r.top-zTop()+p*tot,behavior:'smooth'})}
addEventListener('scroll',function(){if(!ZON)return;zScroll();clearTimeout(ZAT);if(O.zarr==='oeuvre'&&!ZVOY)ZAT=setTimeout(function(){if(!ZON||ZVOY)return;var bz=null,bd=1e9;ZIT.forEach(function(o){var dd=Math.abs(o.z-ZT);if(dd<bd){bd=dd;bz=o.z}});if(O.zsnp==='epoques')ZK.forEach(function(o,k){if(!k)return;var zc=o.z-.32,dd=Math.abs(zc-ZT);if(dd<bd){bd=dd;bz=zc}});if(bz!=null&&bd>.02&&bd<.6)zGo(bz)},180)},{passive:true});
function zKick(){if(!ZR)ZR=requestAnimationFrame(zFrame)}
/* l'état du voyage, lu par les décors (decors.js) */
window.__zst=function(){return {z:ZZ,k:ZK,s:ZS,on:ZON,o:O,it:ZIT,v:ZV,cap:CAP,nr:ZNR,go:zGo,mn:ZMIN,yr:ZOD?ZOD.v:null}};
function zFrame(){ZR=0;if(!ZON)return;var dz=ZT-ZZ,ds=ZSWT-ZSW,dy=ZSYT-ZSY;ZV=Math.abs(dz)<.0015?0:dz*.14;/* 26 déc. : en plein vol, d'une époque à une autre, les œuvres et les titres ne clignotent pas au passage : seul le paysage défile, et celle où l'on arrive sort de la brume quand on ralentit */var vt=window.ZPAY&&window.ZPAY.on?1-sm(.2,.45,Math.abs(ZV)):1;ZVO+=(vt-ZVO)*(vt<ZVO?.3:.16);if(Math.abs(vt-ZVO)<.012)ZVO=vt;ZZ+=Math.abs(dz)<.0015?dz:dz*.14;ZSW+=Math.abs(ds)<.002?ds:ds*.1;ZSY+=Math.abs(dy)<.002?dy:dy*.1;zRender();if(Math.abs(ZT-ZZ)>.0005||Math.abs(ZSWT-ZSW)>.0005||Math.abs(ZSYT-ZSY)>.0005||ZVO<1)zKick();else if(ZV){ZV=0;zRender()}}
/* la projection : une profondeur d, un facteur s */
function zS(d){var k=O.zfoc==='grand'?1.05:O.zfoc==='longue'?2.8:1.7;return k/(k+d)}
var ZBG=null,ZBK='';
function zBg(W,H){var k=O.zfd+'|'+O.zpous+'|'+O.zciel+'|'+W+'|'+H;if(ZBK===k&&ZBG)return ZBG;ZBK=k;var W1=Math.round(W*1.45),cv=document.createElement('canvas'),q=Math.min(1.5,ZDP);cv.width=Math.round(W1*q);cv.height=Math.round(H*q);var x=cv.getContext('2d');x.setTransform(q,0,0,q,0,0);ZBG=cv;cv._w=W1;
 if(O.zfd==='valide'||O.zfd==='pur')return cv;var NT=O.zfd==='etoilee',s=31;function r(){s=s*16807%2147483647;return s/2147483647}function g(){return (r()+r()+r()+r()-2)/2}
 var tones=NT?['200,214,244','170,192,236','226,232,250','150,176,226']:O.zpous==='sepia'?['92,64,40','118,86,58','146,114,80','172,142,104']:O.zpous==='perle'?['92,96,104','116,120,128','144,148,156','170,174,182']:['27,56,116','40,74,142','70,106,178','112,142,202'],N=Math.round(W1*H/(O.zciel==='clairseme'?32:14)),i;
 for(i=0;i<N;i++){var u=r(),off=g()*1.25,cx=u*W1,cy=H*(.92-.84*u)+off*H*.2,cl2=bfbm(cx/110+3.1,cy/80+7.7),lane=off-(.35*Math.sin(u*9)),dn=sm(.28,.62,cl2)*(1-.6*Math.exp(-lane*lane/.08));if(r()>dn*(1-Math.min(1,Math.abs(off)*.55)))continue;
  var a=(.12+r()*.38)*(NT?.9:.75),rr=.25+Math.pow(r(),2)*.7;x.fillStyle='rgba('+tones[Math.floor(Math.pow(r(),1.4)*4)]+','+a.toFixed(3)+')';x.fillRect(cx-rr,cy-rr,rr*2,rr*2)}
 for(i=0;i<Math.round(W1*H/5200);i++){var sx=r()*W1,sy=r()*H,sr=.5+Math.pow(r(),3)*1.3;x.fillStyle=NT?'rgba(236,214,160,'+(.45+r()*.5).toFixed(2)+')':'rgba(134,102,40,'+(.3+r()*.5).toFixed(2)+')';x.beginPath();x.arc(sx,sy,sr,0,6.283);x.fill()}
 return cv}
function zYear(z){var a=null,b=null,i;for(i=0;i<ZIT.length;i++){if(ZIT[i].z<=z)a=ZIT[i];else{b=ZIT[i];break}}
 if(!a)return G[ZIT[0].i].yr;if(!b)return G[a.i].yr;var t=(z-a.z)/(b.z-a.z),y0=G[a.i].yr,y1=G[b.i].yr;
 /* entre deux époques, le temps passe au moment où l'on franchit le nom de la suivante */
 if(a.k!==b.k){var kz=ZK[b.k].z,tk=cla((z-kz+.25)/.5);return lerp(Math.min(y0,YR[b.k][0]),YR[b.k][0],cla((z-a.z)/Math.max(.01,kz-a.z)))*(1-tk)+lerp(YR[b.k][0],y1,cla((z-kz)/(b.z-kz)))*tk}return lerp(y0,y1,t)}
/* 23 décembre : avec la plaque de verre détachée (habillage.js, qui donne sa hauteur dans ZBAS), l'œuvre s'arrête au-dessus de la plaque quelle que soit la hauteur de l'écran.
   Sur un écran bas (ordinateur portable), la ligne d'arrêt passait derrière la plaque, qui cachait le pied de l'œuvre : elle remonte avec elle, et le sol, les dates gravées
   et les décors suivent, puisqu'ils lisent la même caméra. La règle reprend l'écart mesuré sur un écran de 1186 px de haut, où rien ne change */
function zCamB(c,H){var b=window.ZBAS;if(!b)return c;var l=(H-b+24)/H;return c[0]+c[1]>l?[c[0],Math.max(.14,l-c[0])]:c}
function zRender(){if(!ZON||!ZWW)return;var LBF=O.zlab==='garamond'?'"EB Garamond",serif':'Outfit,sans-serif';var W=ZWW,HT=ZHH,H=HT-(window.ZVITRE?window.ZVITRE.h:0)/* 26 déc. : sous la vitre du bas (bandeau.js), le paysage continue, mais la scène garde sa composition au-dessus d'elle */,c=ZX,VX=W*.5-ZSW*70,PET=!!window.FRISE_SITE&&W<=760,PAY=!!(window.ZPAY&&window.ZPAY.on),CAM=PET?(window.ZCAMT||[.3,.33]):zCamB(PAY?(window.ZCAMD||window.ZPAY.cam):O.zcam==='bas'?[.5,.4]:O.zcam==='haut'?[.22,.68]:[.36,.54],H),VY=H*(CAM[0]-ZSY*.07)+(O.zmar==='marche'?Math.sin(ZZ*8)*H*.007:0),CH=H*CAM[1],NG=O.zfd==='etoilee'||O.zfd==='valide',ink=NG?'236,230,216':'38,34,30',gold=NG?'214,184,120':'164,130,63',z=ZZ,i;
 c.setTransform(ZDP,0,0,ZDP,0,0);c.clearRect(0,0,W,HT);window.__zcam=CAM;
 /* 22 décembre : dans le paysage peint (decors.js), ni poussière, ni voile de pierre, ni étoiles filantes : le ciel, le lointain et le sol sont peints dessous */
 var bg=zBg(W,H),uu=cla((z-ZMIN)/(ZMAX-ZMIN));if(O.zfd!=='valide'&&!PAY)c.drawImage(bg,-uu*(bg._w-W)-ZSW*24,0,bg._w,H);if(O.zaube==='aube'){var ka=Math.pow(1-uu,1.35);if(ka>.01){var ag=c.createLinearGradient(0,0,0,VY+H*.04);ag.addColorStop(0,'rgba(34,54,108,'+(.5*ka).toFixed(3)+')');ag.addColorStop(.5,'rgba(76,100,152,'+(.24*ka).toFixed(3)+')');ag.addColorStop(.86,'rgba(232,206,176,'+(.2*ka).toFixed(3)+')');ag.addColorStop(1,'rgba(246,226,198,'+(.3*ka).toFixed(3)+')');c.fillStyle=ag;c.fillRect(0,0,W,VY+H*.04);c.globalAlpha=Math.min(1,.9*ka);c.drawImage(bg,-uu*(bg._w-W)-ZSW*24,0,bg._w,H);c.globalAlpha=1}}
 if(O.zsolm!=='ciel'&&!PAY){var EA=O.zsolm==='eau',fg=c.createLinearGradient(0,VY,0,H);var PC=EA?['236,240,244','226,232,238','196,206,216']:O.zpie==='ivoire'?['244,236,220','240,228,206','222,204,172']:O.zpie==='perle'?['238,238,238','230,231,233','204,206,210']:['240,234,224','236,230,220','214,204,188'];fg.addColorStop(0,'rgba('+PC[0]+',0)');fg.addColorStop(.12,'rgba('+PC[1]+',.55)');fg.addColorStop(1,'rgba('+PC[2]+',.62)');c.fillStyle=fg;c.fillRect(0,VY,W,H-VY);var fs2=c.createRadialGradient(VX,VY+CH*.45,0,VX,VY+CH*.45,W*.55);fs2.addColorStop(0,'rgba(251,242,224,.42)');fs2.addColorStop(1,'rgba(251,242,224,0)');c.fillStyle=fs2;c.fillRect(0,VY,W,H-VY);if(O.zpol==='polie'){var pg=c.createLinearGradient(0,VY,0,VY+H*.2);pg.addColorStop(0,'rgba(251,242,224,0)');pg.addColorStop(.12,'rgba(251,242,224,.55)');pg.addColorStop(1,'rgba(251,242,224,0)');c.fillStyle=pg;c.fillRect(0,VY,W,H*.2);var ps=c.createRadialGradient(VX,VY+H*.05,0,VX,VY+H*.05,W*.4);ps.addColorStop(0,'rgba(251,242,224,.45)');ps.addColorStop(1,'rgba(251,242,224,0)');c.save();c.translate(0,VY+H*.05);c.scale(1,.18);c.translate(0,-(VY+H*.05));c.fillStyle=ps;c.fillRect(0,VY-W*.4,W,W*.8);c.restore()}}
 if(O.zall==='allee'&&!PAY){c.save();c.translate(VX,H+H*.05);c.scale(1,(H*1.05-VY)/(W*.32));var ag0=c.createRadialGradient(0,0,0,0,0,W*.32);ag0.addColorStop(0,'rgba(251,242,224,.7)');ag0.addColorStop(.6,'rgba(251,242,224,.3)');ag0.addColorStop(1,'rgba(251,242,224,0)');c.fillStyle=ag0;c.fillRect(-W*.32,-W*.32,W*.64,W*.32);c.restore()}
 var EC=['84,110,160','196,150,92','150,166,196','206,170,110','140,150,166','232,188,120','250,244,232'],EQ=0,ET=0;ZK.forEach(function(o,k){if(z>=o.z-.6)EQ=k});var EN=ZK[EQ+1];if(EN)ET=sm(EN.z-1.1,EN.z-.6,z);
 if(O.zera==='epoque'){var c0=EC[EQ%7].split(',').map(Number),c1=EC[(EQ+(EN?1:0))%7].split(',').map(Number),cc=c0.map(function(v,q){return Math.round(v+(c1[q]-v)*ET)}).join(','),eg=c.createLinearGradient(0,0,0,H);eg.addColorStop(0,'rgba('+cc+',.2)');eg.addColorStop(VY/H,'rgba('+cc+',.06)');eg.addColorStop(Math.min(1,VY/H+.05),'rgba('+cc+',.04)');eg.addColorStop(1,'rgba('+cc+',.16)');c.fillStyle=eg;c.fillRect(0,0,W,H)}
 if(O.zvou==='voute'){var vg=c.createLinearGradient(0,0,0,VY);vg.addColorStop(0,'rgba(104,128,170,.2)');vg.addColorStop(.55,'rgba(120,142,180,.07)');vg.addColorStop(1,'rgba(120,142,180,0)');c.fillStyle=vg;c.fillRect(0,0,W,VY)}
 if(O.zgtint==='teinte'){var gtc=EC[EQ%7];if(ZS._gt!==gtc){ZS._gt=gtc;ZS.style.setProperty('--gt',gtc)}}var CSV=O.zcarh==='survol'&&!(ZNR>=0&&ZHV===ZIT[ZNR]);if(ZS._csv!==CSV){ZS._csv=CSV;ZS.classList.toggle('zcsv',CSV)}if(ZP1&&!ZP1._b){var bb=document.createElement('button');bb.className='zbk';bb.textContent='Revenir au début du voyage';bb.onclick=function(ev){ev.stopPropagation();zGo(ZMIN)};ZP1.appendChild(bb);ZP1._b=bb}if(ZP1&&ZP1._b)ZP1._b.style.display=O.zfinb==='retour'?'':'none';
 var SX=W*(.1+.4*Math.pow(cla((z-ZMIN)/(ZMAX-ZMIN)),.8)),SY=VY-H*.13;if(O.zsun==='soleil'){var sg=c.createRadialGradient(SX,SY,0,SX,SY,W*.6);sg.addColorStop(0,'rgba(255,240,214,.75)');sg.addColorStop(.3,'rgba(255,236,206,.3)');sg.addColorStop(1,'rgba(255,236,206,0)');c.fillStyle=sg;c.fillRect(0,0,W,H)}
 /* le sol gradué : des lignes de fuite et, à chaque œuvre, une ligne de temps en travers */
 if(O.zsol==='gradue'){c.lineWidth=.6;if(O.zlig==='lumiere')[-1.6,-.9,-.45,.45,.9,1.6].forEach(function(L){c.strokeStyle='rgba('+(NG?'236,230,216':'38,34,30')+','+(Math.abs(L)<.5?.05:.035)+')';c.beginPath();c.moveTo(VX,VY);c.lineTo(VX+L*W*1.1,VY+CH*1.6);c.stroke()});
  ZIT.concat(ZK).forEach(function(o){var d=o.z-z;if(d<-.2||d>4.5)return;var s=zS(d),y=VY+CH*s,a=(1-sm(2.6,4.5,d))*sm(-.2,.1,d)*(o.n.classList.contains('zk')?.9:.55);if(O.zlig==='lumiere')lightLine(VX-W*.75*s,y,VX+W*.75*s,y,a,.8)})}
 /* les étoiles filent à mesure qu'on avance */
 ZST.forEach(function(st,sq){if(PAY||O.zstar==='sans'||((O.zstar==='rares'||O.zciel==='clairseme')&&sq%3))return;var d=ZSZ0+st[2]*(ZSZ1-ZSZ0)-z;if(d<-.6||d>16)return;var s=zS(d),x=VX+st[0]*W*.5*s-ZSW*40*s,y=VY+st[1]*H*.5*s;if(x<-4||x>W+4||y<-4||y>H)return;var a=st[4]*sm(-.6,.2,d)*(1-sm(10,16,d))*(NG?1:.55);if(a<.03)return;var col='rgba('+(st[5]?ink:gold)+','+a.toFixed(3)+')';if(O.zet==='traits'&&Math.abs(ZV)>.003){var d2=d+ZV*7,s2=zS(Math.max(-.55,d2)),x2=VX+st[0]*W*.5*s2-ZSW*40*s2,y2=VY+st[1]*H*.5*s2;c.strokeStyle=col;c.lineWidth=Math.min(1.8,st[3]*Math.sqrt(s)*1.2);c.lineCap='round';c.beginPath();c.moveTo(x2,y2);c.lineTo(x,y);c.stroke()}else{c.fillStyle=col;c.beginPath();c.arc(x,y,Math.min(2.2,st[3]*Math.sqrt(s)),0,6.283);c.fill()}});
 /* l'horizon : une ligne de lumière là où le ciel rejoint le sol */
 if(O.zhor==='lumiere'){var hg=c.createLinearGradient(0,0,W,0);hg.addColorStop(0,'rgba(251,242,224,0)');hg.addColorStop(.5,'rgba(251,242,224,'+(NG?.3:.8)+')');hg.addColorStop(1,'rgba(251,242,224,0)');c.fillStyle=hg;var hv=c.createLinearGradient(0,VY-10,0,VY+10);c.save();c.globalAlpha=.9;c.fillRect(0,VY-.8,W,1.6);c.globalAlpha=.35;c.fillRect(0,VY-4,W,8);c.restore()}
 if(O.zhor==='brume'&&!PAY){var hb=c.createLinearGradient(0,VY-90,0,VY+90);hb.addColorStop(0,'rgba(251,242,224,0)');hb.addColorStop(.5,'rgba(251,242,224,'+(NG?.18:.62)+')');hb.addColorStop(1,'rgba(251,242,224,0)');c.fillStyle=hb;c.fillRect(0,VY-90,W,180)}
 /* le fil du temps : de nos pieds à l'horizon, il s'affine en s'éloignant */
 var p=new Path2D(),dmax=ZMAX-z+2;for(var t=0;t<=60;t++){var d0=-.95+t/60*(dmax+1),s0=zS(d0),s1=zS(d0+(dmax+1)/60),y0=VY+CH*s0,y1=VY+CH*s1,w0=Math.max(.25,1.5*s0),w1=Math.max(.25,1.5*s1);if(y0>H+40)continue;p.moveTo(VX-w0,y0);p.lineTo(VX-w1,y1);p.lineTo(VX+w1,y1);p.lineTo(VX+w0,y0);p.closePath()}
 var LT=O.zfil==='lumiere',HAIR=O.zfil==='cheveu',WL=O.zlig==='lumiere';
 if(LT){var pg=new Path2D();for(var t2=0;t2<=60;t2++){var e0=-.95+t2/60*(dmax+1),q0=zS(e0),q1=zS(e0+(dmax+1)/60),Y0=VY+CH*q0,Y1=VY+CH*q1,W0=Math.max(1,7*q0),W1=Math.max(1,7*q1);if(Y0>H+40)continue;pg.moveTo(VX-W0,Y0);pg.lineTo(VX-W1,Y1);pg.lineTo(VX+W1,Y1);pg.lineTo(VX+W0,Y0);pg.closePath()}
  var gw=c.createLinearGradient(0,VY,0,H);gw.addColorStop(0,'rgba(255,255,255,0)');gw.addColorStop(.3,'rgba(255,255,255,.55)');gw.addColorStop(1,'rgba(255,255,255,.85)');c.fillStyle=gw;c.fill(pg);
  var gc=c.createLinearGradient(0,VY,0,H);gc.addColorStop(0,'rgba(255,255,255,0)');gc.addColorStop(.3,'rgba(255,255,255,1)');gc.addColorStop(1,'rgba(255,255,255,1)');c.fillStyle=gc;c.fill(p);
  var gi=c.createLinearGradient(0,VY,0,H);gi.addColorStop(0,'rgba('+ink+',0)');gi.addColorStop(1,'rgba('+ink+',.1)');c.strokeStyle=gi;c.lineWidth=.5;c.beginPath();c.moveTo(VX,VY);c.lineTo(VX,H);c.stroke()}
 else if(HAIR){var gh=c.createLinearGradient(0,VY,0,H);gh.addColorStop(0,'rgba('+ink+',0)');gh.addColorStop(1,'rgba('+ink+',.3)');c.strokeStyle=gh;c.lineWidth=.6;c.beginPath();c.moveTo(VX,VY);c.lineTo(VX,H);c.stroke()}
 /* les traits clairs du sol : une lumière blanche, sans encre */
 function lightLine(x0,y0,x1,y1,a,w){c.strokeStyle='rgba(255,255,255,'+(a*.5).toFixed(3)+')';c.lineWidth=(w||1)*4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle='rgba(255,255,255,'+Math.min(1,a).toFixed(3)+')';c.lineWidth=(w||1)*1.1;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()}
 /* les années sur le fil, et le trait qui relie chaque œuvre au fil */
 c.textBaseline='middle';
 ZIT.forEach(function(o){var d=o.z-z;if(d<-.85||d>14)return;var s=zS(d),y=VY+CH*s,a=sm(-.6,-.15,d)*(1-sm(2.6,4.2,d)),tw=10+26*s;if(a<.02)return;var on=o===ZIT[ZNR];
  if(WL){lightLine(VX-tw/2,y,VX+tw/2,y,a*(on?1:.8),on?1.2:.9);var ox=o.x;if(ox!=null)lightLine(VX+(ox>VX?tw/2:-tw/2),y,ox,y,a*.6,.7)}
  if(O.zyr!=='fil')return;var fs=Math.max(7,15*s);c.font='500 '+fs.toFixed(1)+'px '+LBF;if('letterSpacing' in c)c.letterSpacing=(fs*.16).toFixed(1)+'px';c.fillStyle='rgba('+ink+','+(a*(on?1:.72)).toFixed(3)+')';c.textAlign=o.side<0?'left':'right';c.fillText(T[o.i]._y,VX+(o.side<0?tw/2+10*s:-tw/2-10*s),y-11*s)});
 var GF=O.zdisp==='caslon'?'"Libre Caslon Display",serif':O.zdisp==='garamond'?'"EB Garamond",serif':'"Cormorant Garamond",serif';
 /* 23 décembre : avec le socle (habillage.js, ZDEH), plus rien n'est posé sur le bas de la scène : ce qui est gravé dans le sol se lit jusqu'au bord, sans s'effacer.
    Au téléphone, le cartel occupe toujours le bas de la scène : rien n'y change */
 function BF(yy){return O.znav==='barre'&&(!window.ZDEH||PET)?1-sm(H-175,H-95,yy):1}
 /* 22 déc. : une date sans œuvre, dans le paysage : son année gravée dans le sol. L'image est préparée une fois (creux sombre, lèvre claire dessous), puis couchée sur le sol en vraie perspective ; le cartel, à côté, dit le reste */
 function zSol(o){var fy='300 480px '+GF,ok=!document.fonts||!document.fonts.check||document.fonts.check(fy);if(o._yc&&(o._ycf||!ok))return o._yc;var q=o._yc||document.createElement('canvas'),g=q.getContext('2d'),yt=T[o.i]._y.replace(/[  ]/g,'\u202f'),LS='letterSpacing' in g;g.font=fy;if(LS)g.letterSpacing='26px';var wy=g.measureText(yt).width-(LS?26:0);q.width=Math.ceil(wy+60);q.height=452;q._wy=wy;g=q.getContext('2d');g.textAlign='center';g.textBaseline='alphabetic';g.font=fy;if(LS)g.letterSpacing='26px';
  var NU=window.ZGRAND?ZGRAND.lum(o.z)[11]:0;/* 23 déc. : la nuit (grand.js), le creux prend l'encre du ciel et la lèvre l'or de l'horizon */[[6,NU>.8?'rgba(246,208,152,.92)':'rgba(255,250,236,.8)'],[0,NU>.8?'rgb(15,19,40)':'rgb(76,55,34)']].forEach(function(p){g.fillStyle=p[1];g.fillText(yt,q.width/2+(LS?13:0),326+p[0])});o._yc=q;o._ycf=ok;for(var m0=q,k0=0;k0<3;k0++){var m1=document.createElement('canvas');m1.width=Math.max(1,m0.width>>1);m1.height=Math.max(1,m0.height>>1);m1.getContext('2d').drawImage(m0,0,0,m1.width,m1.height);m0._p=m1;m0=m1}/* 23 déc. : trois copies, de moitié en moitié, pour que les chiffres restent entiers près de l'horizon */return q}
 var EI=O.zgrc==='sepia'?'110,80,54':ink,GK=(O.zgk==='monumentale'?1.5:1)*(O.zgsz==='discrete'?.74:1);function cis(on){if(on&&O.zgrc==='ciselee'){c.shadowColor='rgba(255,255,255,.95)';c.shadowOffsetX=1.2;c.shadowOffsetY=1.4;c.shadowBlur=0}else{c.shadowColor='rgba(0,0,0,0)';c.shadowOffsetX=0;c.shadowOffsetY=0}}cis(1);
 if(O.zan==='sol'&&O.ztsol!=='titre')ZIT.forEach(function(o){var d=o.z-z-.42;if(d<-.25||d>3.2)return;var s=zS(d),y=VY+CH*s,a=sm(-.25,.15,d)*(1-sm(1.8,3.2,d))*(NG?.22:.13)*(O.zgrv==='presentes'?2.1:1);c.save();c.globalAlpha=BF(y);c.translate(VX-ZSW*30*s,y);c.scale(s*GK,s*.3*GK);c.font='300 150px '+GF;c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba('+EI+','+a.toFixed(3)+')';c.fillText(T[o.i]._y.replace(/[  ]/g,'\u202f'),0,0);c.restore()});
 if(O.zgess!=='essentielles')ZMS.forEach(function(m){var d=m[0]-z;if(d<-.25||d>3.2)return;var s=zS(d),y=VY+CH*s,a=sm(-.25,.15,d)*(1-sm(1.8,3.2,d))*(NG?.2:.11)*(O.zgrv==='presentes'?2.1:1);c.save();c.globalAlpha=BF(y);c.translate(VX-ZSW*30*s,y);c.scale(s*GK,s*.3*GK);c.font='300 96px '+GF;c.textAlign='center';c.fillStyle='rgba('+EI+','+a.toFixed(3)+')';c.fillText(cf(m[1]).replace(/[  ]/g,'\u202f'),0,0);c.restore()});
 function rom(n){var r='',v=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];v.forEach(function(p){while(n>=p[0]){r+=p[1];n-=p[0]}});return r}
 if(O.zsie==='siecles'&&O.zgess!=='essentielles')ZCS.forEach(function(m){var d=m[0]-z;if(d<-.25||d>3.2)return;var s=zS(d),y=VY+CH*s,a=sm(-.25,.15,d)*(1-sm(1.8,3.2,d))*(NG?.24:.16)*(O.zgrv==='presentes'?1.7:1),n=m[1]>0?m[1]/100+1:-m[1]/100,R=rom(n),SU=n===1?'er':'e',TL2=' siècle'+(m[1]<0?' avant notre ère':'');c.save();c.globalAlpha=BF(y);c.translate(VX-ZSW*30*s,y);c.scale(s*GK,s*.3*GK);c.font='400 70px '+GF;if('letterSpacing' in c)c.letterSpacing='14px';var w1=c.measureText(R).width;c.font='400 36px '+GF;var w2=c.measureText(SU).width;c.font='400 46px '+GF;if('letterSpacing' in c)c.letterSpacing='9px';var w3=c.measureText(TL2.toUpperCase()).width,x0=-(w1+w2+w3)/2;c.fillStyle='rgba('+EI+','+a.toFixed(3)+')';c.textAlign='left';c.textBaseline='alphabetic';c.font='400 70px '+GF;if('letterSpacing' in c)c.letterSpacing='14px';c.fillText(R,x0,0);c.font='400 36px '+GF;if('letterSpacing' in c)c.letterSpacing='2px';c.fillText(SU,x0+w1-6,-30);c.font='400 46px '+GF;if('letterSpacing' in c)c.letterSpacing='9px';c.fillText(TL2.toUpperCase(),x0+w1+w2,0);c.restore()});
 if(O.zkso!=='ciel')ZK.forEach(function(o,k){var d=o.z-z+.05;if(d<-.25||d>3.4)return;if(o._nm==null){var bb=o.n.querySelector('b'),pp=o.n.querySelector('p');o._nm=bb?bb.textContent:'';o._ph=pp?pp.textContent:''}var s=zS(d),y=VY+CH*s,a=sm(.12,.5,d)*(1-sm(2,3.4,d))*(NG?.5:.34);if(a<.01)return;c.save();c.globalAlpha=BF(y);c.translate(VX-ZSW*30*s,y);c.scale(s*GK,s*.34*GK);c.font='400 92px '+GF;if('letterSpacing' in c)c.letterSpacing='26px';var kn=Math.min(1,(W-80)/(c.measureText(o._nm.toUpperCase()).width*s));c.scale(kn,1);c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba('+EI+','+a.toFixed(3)+')';c.fillText(o._nm.toUpperCase(),0,0);if(O.zkso==='sol'&&o._ph){c.font='italic 400 44px "EB Garamond",serif';if('letterSpacing' in c)c.letterSpacing='0px';c.fillStyle='rgba('+EI+','+(a*.9).toFixed(3)+')';var ws=o._ph.split(' '),ln='',ls=[];ws.forEach(function(w){if(c.measureText(ln+' '+w).width>1500&&ln){ls.push(ln);ln=w}else ln=ln?ln+' '+w:w});if(ln)ls.push(ln);ls.forEach(function(l,q){c.fillText(l,0,110+q*62)})}c.restore()});
 if(O.zint==='graves'&&O.zgess!=='essentielles')ZIN.forEach(function(m){var d=m[0]-z;if(d<-.25||d>3.2)return;var s=zS(d),y=VY+CH*s,a=sm(-.25,.15,d)*(1-sm(1.8,3.2,d))*(NG?.5:.7)*(1-.96*ZFV)/* ces mots se lisent en chemin, jamais derrière une œuvre qu'on regarde */;if(a<.01)return;c.save();c.globalAlpha=BF(y);c.translate(VX-ZSW*30*s,y);c.scale(s*GK,s*.34*GK);c.font='italic 400 54px "EB Garamond",serif';if(!NG){c.shadowColor='rgba(255,248,232,.8)';c.shadowOffsetY=2.4}if('letterSpacing' in c)c.letterSpacing='1px';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba('+EI+','+a.toFixed(3)+')';c.fillText(m[1],0,0);c.restore()});
 if(O.zfin==='aujourdhui'&&!window.ZGRAND/* 23 déc. : avec le grand ciel, le mot est déjà dans le ciel, on ne le grave pas une seconde fois */){var dF=ZMAX-.15-z;if(dF>-.25&&dF<3.2){var sF=zS(dF),yF=VY+CH*sF,aF=sm(-.25,.15,dF)*(1-sm(1.8,3.2,dF))*(NG?.5:.4);c.save();c.globalAlpha=BF(yF);c.translate(VX-ZSW*30*sF,yF);c.scale(sF*GK,sF*.34*GK);c.font='400 150px '+GF;if('letterSpacing' in c)c.letterSpacing='40px';var kF=Math.min(1,(W*.8)/(c.measureText('AUJOURD’HUI').width*sF*GK));c.scale(kF,1);c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba('+EI+','+aF.toFixed(3)+')';c.fillText('AUJOURD’HUI',0,0);c.restore()}}
 cis(0);
 if(O.zpt==='portes')ZK.forEach(function(o){var d=o.z-z+.15;if(d<-.6||d>5)return;var s=zS(d),y=VY+CH*s,a=sm(-.6,-.1,d)*(1-sm(3,5,d)),hx2=W*.46*s,ht=H*.62*s;[-1,1].forEach(function(sd){var gx=VX+sd*hx2-ZSW*30*s,gg=c.createLinearGradient(0,y,0,y-ht);gg.addColorStop(0,'rgba(255,255,255,'+(a*.95).toFixed(3)+')');gg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gg;c.fillRect(gx-.6*Math.max(.8,s),y-ht,1.2*Math.max(.8,s),ht);var gw=c.createLinearGradient(gx-14*s,0,gx+14*s,0);gw.addColorStop(0,'rgba(255,255,255,0)');gw.addColorStop(.5,'rgba(255,255,255,'+(a*.5).toFixed(3)+')');gw.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gw;c.fillRect(gx-14*s,y-ht*.8,28*s,ht*.8)})});
 /* les portes des époques : un trait plus large, en or, et leurs bornes */
 ZK.forEach(function(o){var d=o.z-z;if(d<-.7||d>14)return;var s=zS(d),y=VY+CH*s,a=sm(-.5,-.1,d)*(1-sm(4,6,d)),tw=60+300*s;if(a<.02||O.zlig!=='lumiere')return;lightLine(VX-tw/2,y,VX+tw/2,y,a,Math.max(.7,1.2*s))});
 var VEIL=0;if(O.zseu!=='sans')ZK.forEach(function(o,k){if(!k)return;var d=o.z-z+.1;if(d<-.5||d>4.5)return;if(O.zseu==='voile'){VEIL=Math.max(VEIL,.62*Math.exp(-d*d/.012))}else{var s=zS(d),y=VY+CH*s,a=sm(-.5,-.05,d)*(1-sm(2.8,4.5,d))*(PAY?.6:1),rx=W*1.1*s+W*.2,ry=H*.36*s+20;c.save();c.translate(VX,y);c.scale(1,ry/rx);var bg2=c.createRadialGradient(0,0,0,0,0,rx);var TB=PAY&&window.ZPAY.br?window.ZPAY.br:O.zbrt==='teintee'?EC[k%7].split(',').map(function(v){return Math.round(255-(255-v)*.26)}).join(','):'255,255,255';bg2.addColorStop(0,'rgba('+TB+','+(.9*a).toFixed(3)+')');bg2.addColorStop(.55,'rgba('+TB+','+(.45*a).toFixed(3)+')');bg2.addColorStop(1,'rgba('+TB+',0)');c.fillStyle=bg2;c.fillRect(-rx,-rx,rx*2,rx*2);c.restore();VEIL=Math.max(VEIL,.4*Math.exp(-d*d/.02))}});
 if(!ZVL){ZVL=document.createElement('i');ZVL.className='zvl';ZS.appendChild(ZVL)}if(!ZRS){ZRS=document.createElement('i');ZRS.className='zrs';ZS.appendChild(ZRS)}ZRS.style.display=O.zras==='rasante'?'block':'none';if(O.zent==='brume'&&!window.FRISE_SITE)VEIL=Math.max(VEIL,.9*(1-sm(ZMIN+.05,ZMIN+.9,z)));ZVL.style.opacity=VEIL.toFixed(3);
 /* les œuvres : debout de part et d'autre du fil, plus petites au loin ; celle qui vient à nous prend sa place en grand */
 var best=-1,bd=1e9,cen=O.zcote==='axe',NN=-1,ND=1e9;ZIT.forEach(function(o,n){var d=o.z-z;if(d>-.08&&Math.abs(d)<ND){ND=Math.abs(d);NN=n}});var CDA=0,CDD=99;ZK.forEach(function(o,k){var d=o.z-z,pz=k?ZK[k-1].z:(O.zrec==='recit'?ZP0._z:null),wt=pz==null?1:1-sm(-.42,-.12,pz-z),ca=sm(-.4,-.06,d)*(1-sm(1.7,2.7,d))*wt;if(O.zkso==='sol')ca*=.4;if(ca>CDA){CDA=ca;CDD=d}});[ZP0,ZP1].forEach(function(f){if(!f||f.style.display==='none'||f._z==null||f.style.visibility==='hidden')return;var d=f._z-z,ca=sm(-.4,-.06,f===ZP1?Math.max(d,-.05):d)*(1-sm(1.7,2.7,d));if(ca>CDA){CDA=ca;CDD=d}});var PDD=9;ZIT.forEach(function(o){var d=z-o.z;if(d>=.08&&d<PDD)PDD=d});var FOS=PDD<9?1-sm(.08,.62,PDD):0,FOC=NN>=0?1-sm(.08,O.zesp==='ample'?.8:.46,ND):0,MON=O.ztai==='monumentale';ZFV=PAY?Math.max(FOC,FOS):0;
 /* à l'essai (habillage.js, ?hb=2) : le titre de la frise gravé dans le sol au départ du voyage, couché en vraie perspective comme les dates sans œuvre */
 if(PAY&&window.ZTSOL&&window.ZTSOL.c)(function(){var T=window.ZTSOL,yc=T.c,d=T.z-z;if(d>13)return;var kz=zS(1);kz=kz/(1-kz);var dp=ZDP||1,Wg=(T.wa||Math.max(260,Math.min(T.w||900,W*(T.p||.5))))*yc.width/yc._wy,dl=T.dl||Wg*kz*(T.e||1)/(CH*(yc.width/yc.height)*1.55),dN=d,dF=dN+dl;if(dF<-kz*.7)return;
  var yF=Math.round((VY+CH*kz/(kz+dF))*dp)/dp,yN=dN>-kz*.7?VY+CH*kz/(kz+dN):H+60,as=(T.a||.9)*(1-sm(2.2,4,d));if(as<.015||yF>=H)return;var y1=Math.min(yN,H+2),tw=Math.ceil(Wg*(y1-VY)/CH*dp)+2,th=Math.ceil((y1-yF)*dp),tc=c._st2||(c._st2=document.createElement('canvas'));if(th<=0||tw<=2)return;if(tc.width<tw)tc.width=tw;if(tc.height<th)tc.height=th;var g=tc.getContext('2d');g.clearRect(0,0,tc.width,tc.height);
  for(var j=0;j<th;j++){var sr=(yF+j/dp-VY)/CH,sr2=(yF+(j+1)/dp-VY)/CH,v=(dF-(kz/sr-kz))/dl,v2=(dF-(kz/sr2-kz))/dl,sy=v*yc.height,sh=Math.min(yc.height-sy,(v2-v)*yc.height),hw=Wg*sr*dp/2;if(sh<=0||sy<0)continue;g.drawImage(yc,0,sy,yc.width,sh,tw/2-hw,j,hw*2,1)}c.save();c.globalAlpha=as;c.drawImage(tc,0,0,tw,th,VX-tw/dp/2,yF,tw/dp,th/dp);c.restore()})();
 ZIT.forEach(function(o,n){var d=o.z-z,f=o.n;if(d<-.9||d>13){if(f._v){f._v=0;f.style.visibility='hidden'}o.x=null;return}
  /* 22 déc., 10 h 47 : une fois dépassée, l'œuvre ne fonce plus sur nous en grossissant et en plongeant : elle s'efface sur place */
  var s=d<0?1+.12*Math.min(-d,.9):zS(d),bw=Math.min(W*(PET?.5:MON?.36:.27),o.w*(o.cut?2.15:1.85)*(MON?1.4:1)),bh=bw*o.r;if(bh>H*(MON?.6:.5)){bh=H*(MON?.6:.5);bw=bh/o.r}/* avec la plaque de verre, sur un écran très bas : l'œuvre tient entre le titre du ciel (ZHAUT, donné par habillage.js) et sa ligne d'arrêt */if(window.ZBAS&&(!PET||window.ZDEH)){var hm=VY+CH-(window.ZHAUT||118)-(o.cut?H*.022:0)-22;if(bh>hm&&hm>60){bh=hm;bw=bh/o.r}}/* 26 déc. : une œuvre qui s'arrête du côté de la petite vitre « Voir en immersion » (ZPLA : son bord gauche, son pied, donnés par bandeau.js) tient tout entière sous elle : rien ne passe devant un bijou */if(PAY&&window.ZPLA&&W/2+o.lx*Math.max(0,Math.min(W*(PET?.15:.2),W/2-bw/2-(PET?14:44)))+bw/2>window.ZPLA[0]){var hq=VY+CH-window.ZPLA[1]-(o.cut?H*.022:0);if(bh>hq&&hq>60){bh=hq;bw=bh/o.r}}
  var h1=(o.i*.6180339)%1,h2=(o.i*.3819+.27)%1,lat=cen?0:O.zpos==='galerie'?o.side*(W*.23+bw*.5):O.zpos==='constellation'?o.side*(W*(O.zcon==='ample'?.04+.27*h1:.07+.2*h1)+bw*.55):o.side*(W*.15+bw*.55),x=VX+lat*(O.zpro==='pres'?.6:1)*s-ZSW*30*s,flo=VY+CH*s,lift=PAY?0:(O.zpos==='constellation'?H*(O.zcon==='ample'?.34:.2)*h2*s:0)+(O.zpose==='descendent'?H*.34*sm(.3,3.6,d)*s:0),PH=O.zsoc==='socle'?H*.1*s:0,base=flo-(o.cut&&!PH?H*.022*s:0)-(cen?H*.04*s:0)-lift-PH,a=sm(-.34,-.02,d)*(O.zloin==='profond'?1-sm(7,11,d):1-sm(3.2,5,d))*(d>CDD-.25?1-(PAY?1:.93)*CDA:1);
  /* 21 décembre : l'œuvre arrive en ligne droite depuis l'horizon. Son écart à l'axe est réglé une fois pour toutes, à la taille qu'elle a quand elle est devant nous, au lieu d'être rabattu image après image contre le bord de l'écran : elle ne dévie plus en arrivant */var nrf=lift>H*.015;if(f._nrf!==nrf){f._nrf=nrf;f.classList.toggle('nrf',nrf)}var sA=zS(-.1),lA=Math.max(0,(W/2-28)/sA-bw/2),la=lat*(O.zpro==='pres'?.6:1)*(window.ZLAT||1);if(Math.abs(la)>lA)la=la<0?-lA:lA;/* 24 décembre : dans le paysage, chaque œuvre a sa place, à gauche, à droite ou près de l'axe (lx). Elle naît près du milieu, au loin, et gagne sa place d'un pas égal, à mesure qu'on avance : aucun écart soudain à l'approche */var kx=1;if(PAY){la=o.lx*Math.max(0,Math.min(W*(PET?.15:.2),W/2-bw/2-(PET?14:44)))/sA;kx=1-.5*cla(d/5)}x=VX+la*sA*kx-ZSW*30*s;/* 22 déc., 10 h 41 : l'écart à l'axe ne grandit plus avec l'œuvre : elle vient tout droit, sans écart soudain à l'approche */var ovT=-(base-bh*s)+6,ovW=bw*s-(W-56);if(ovT>0)a*=Math.max(0,1-ovT/26);if(ovW>0)a*=Math.max(0,1-ovW/30);o.x=x;o.top=base-bh*s;o.base=base;o.vw=bw*s;if(d>-.08&&Math.abs(d)<bd){bd=Math.abs(d);best=n}
  /* 22 déc. : dans le paysage, l'ombre et le titre gravé d'une œuvre s'effacent avec elle quand une autre est devant nous : plus d'ombre seule au loin */var PF=PAY&&O.zfocus==='seule'&&n!==NN;if(PF)a*=1-(O.zseule==='seule'?.97:.74)*FOC;/* 24 déc. : une seule œuvre à la fois. La suivante, de l'autre côté du chemin, ne sort de la brume qu'une fois la précédente passée, d'un pas réglé sur la distance qui les sépare */if(PAY&&O.zfocus==='seule'&&n&&d>0){var gz=Math.min(3.2,o.z-ZIT[n-1].z);a*=1-sm(Math.max(.52*gz,gz-1),.97*gz,d)}a*=ZVO;
  /* 22 déc. : dans le paysage, une date sans œuvre n'est plus une plaque de verre dressée sur le chemin : elle est inscrite dans le sol même. Elle vient de l'horizon avec la terre, à plat, et passe sous nos pas (?plaques=1 rend les plaques) */
  if(PAY&&o.pl&&window.ZPAY.sol!==0){if(f._v!==0){f._v=0;f.style.visibility='hidden'}var kz=zS(1);kz=kz/(1-kz);var dp=ZDP||1,lxp=o.lx*W*(PET?.1:.2),yc=zSol(o),Wg=Math.max(260,Math.min(660,W*.4))*yc.width/yc._wy,dl=Wg*kz/(CH*(yc.width/yc.height)*1.55),dN=d+Math.max(.17,CH*kz/Math.max(60,H-150-VY)-kz)/* sur un écran bas, la date se lit un peu plus loin, au-dessus de la barre */,dF=dN+dl,yF=Math.round((VY+CH*kz/(kz+dF))*dp)/dp,yN=dN>-kz*.7?VY+CH*kz/(kz+dN):H+60;o.vw=Wg*yc._wy/yc.width*kz/(kz+dN+dl/2);o.x=VX+lxp*kz/(kz+dN+dl/2);o.top=VY+CH*kz/(kz+dF-.28*dl);o.base=Math.min(H,dN+.27*dl>-kz*.7?VY+CH*kz/(kz+dN+.27*dl):H);/* le cartel se règle sur le corps des chiffres */var as=.86*a*(1-sm(2.2,4,d));
   if(as>.015&&yF<H){var y1=Math.min(yN,H+2),tw=Math.ceil((Wg+2*Math.abs(lxp))*(y1-VY)/CH*dp)+2,th=Math.ceil((y1-yF)*dp),tc=c._st||(c._st=document.createElement('canvas'));if(th>0&&tw>2){if(tc.width<tw)tc.width=tw;if(tc.height<th)tc.height=th;var g=tc.getContext('2d');g.clearRect(0,0,tc.width,tc.height);/* rangée par rangée, de l'horizon vers nous : chaque rangée de l'écran prend la bande du sol qu'elle voit, à la largeur que lui donne sa distance */
    var lv=yc;while(lv._p&&lv.height>th*2.6)lv=lv._p;for(var j=0;j<th;j++){var sr=(yF+j/dp-VY)/CH,sr2=(yF+(j+1)/dp-VY)/CH,v=(dF-(kz/sr-kz))/dl,v2=(dF-(kz/sr2-kz))/dl,sy=v*lv.height,sh=Math.min(lv.height-sy,(v2-v)*lv.height),hw=Wg*sr*dp/2,bf=O.znav==='barre'&&(!window.ZDEH||PET)?1-sm(H-150,H-100,yF+j/dp):1;if(sh<=0||sy<0||bf<.01)continue;g.globalAlpha=bf;g.drawImage(lv,0,sy,lv.width,sh,tw/2-hw+lxp*sr*dp,j,hw*2,1)}c.save();c.globalAlpha=as;c.drawImage(tc,0,0,tw,th,VX-tw/dp/2,yF,tw/dp,th/dp);c.restore()}}return}
  if(O.zomb==='ombre'&&a>.02){var LG=O.zombl==='longues',sw=bw*s*(LG?1.15:.62),sh=Math.max(3,bw*s*(LG?.06:.075));c.save();if(PAY){sw=bw*s*.74;sh=Math.max(3,bw*s*.085)}c.translate((LG?sw*.55:0)+x+(O.zsun==='soleil'?(x-SX)*.14*s:0),PAY?base+sh*.25:flo-(o.cut&&!PH?H*.05*s:0));c.scale(1,sh/sw);var og=c.createRadialGradient(0,0,0,0,0,sw);og.addColorStop(0,'rgba(58,46,34,'+((PAY?.5:.2)*a*(1-.6*sm(0,H*.2,lift))).toFixed(3)+')');if(PAY)og.addColorStop(.45,'rgba(58,46,34,'+(.21*a).toFixed(3)+')');og.addColorStop(1,'rgba(58,46,34,0)');c.fillStyle=og;c.fillRect(-sw,-sw,sw*2,sw*2);c.restore()}
  if(a>.02&&O.zflq==='flaque'&&n===NN&&FOC>.01){var fw=bw*s*1.1;c.save();c.translate(x,flo);c.scale(1,.16);var fq=c.createRadialGradient(0,0,0,0,0,fw);fq.addColorStop(0,'rgba(255,255,255,'+(.95*FOC*a).toFixed(3)+')');fq.addColorStop(.5,'rgba(255,253,248,'+(.5*FOC*a).toFixed(3)+')');fq.addColorStop(1,'rgba(255,253,248,0)');c.fillStyle=fq;c.fillRect(-fw,-fw,fw*2,fw*2);c.restore()}
  if(a>.02&&PH){var pw=Math.max(bw*.56,Math.min(bw*.9,150))*s,pd=PH*.22,pg2=c.createLinearGradient(0,base,0,base+PH);pg2.addColorStop(0,'rgba(255,255,255,'+(.96*a).toFixed(3)+')');pg2.addColorStop(1,'rgba(236,230,220,'+(.9*a).toFixed(3)+')');c.fillStyle='rgba(250,248,244,'+(.95*a).toFixed(3)+')';c.beginPath();c.moveTo(x-pw/2,base);c.lineTo(x+pw/2,base);c.lineTo(x+pw/2-(x-VX)*.04,base-pd);c.lineTo(x-pw/2-(x-VX)*.04,base-pd);c.closePath();c.fill();c.fillStyle=pg2;c.fillRect(x-pw/2,base,pw,PH)}
  if(a>.02&&O.zecr==='ecrin'&&n===NN&&FOC>.01){var ew=Math.max(bw*s*1.3,bw*s+80*s),eh=bh*s*1.22+40*s,ex=x-ew/2,ey=base-bh*s*.5-eh/2,rr2=10*s;c.save();c.shadowColor='rgba(80,66,50,'+(.16*FOC*a).toFixed(3)+')';c.shadowBlur=40*s;c.shadowOffsetY=16*s;c.fillStyle='rgba(255,255,255,'+(.5*FOC*a).toFixed(3)+')';c.beginPath();c.moveTo(ex+rr2,ey);c.arcTo(ex+ew,ey,ex+ew,ey+eh,rr2);c.arcTo(ex+ew,ey+eh,ex,ey+eh,rr2);c.arcTo(ex,ey+eh,ex,ey,rr2);c.arcTo(ex,ey,ex+ew,ey,rr2);c.closePath();c.fill();c.restore()}
  if(a>.02&&O.zan3==='grande'&&n===NN&&FOC>.01&&!PAY/* dans le paysage, aucune date en l'air : elle est gravée dans le sol */){var yf=Math.min(bh*s*.62,W*.16);c.save();c.font='400 '+yf.toFixed(0)+'px '+GF;if('letterSpacing' in c)c.letterSpacing='0px';c.textAlign='center';c.textBaseline='middle';var yr0=G[o.i].yr,YT=(O.zrom==='romains'&&yr0>0&&yr0<4000)?romF(yr0):T[o.i]._y.replace(/[  ]/g,'\u202f'),YX=O.zan5==='haut'?x:x-o.side*bw*s*.42,YY=O.zan5==='haut'?base-bh*s-yf*.32:base-bh*s*.55;if(O.zrom==='romains'&&yr0>0){var mw=c.measureText(YT).width;if(mw>W*.7){c.font='400 '+(yf*W*.7/mw).toFixed(0)+'px '+GF}}if(O.zan4==='relief'){c.fillStyle='rgba(255,255,255,'+(.85*FOC*a).toFixed(3)+')';c.fillText(YT,YX+yf*.012,YY+yf*.014);c.fillStyle='rgba('+ink+','+(.1*FOC*a).toFixed(3)+')';c.fillText(YT,YX-yf*.006,YY-yf*.008)}else{c.fillStyle=O.zan4==='teinte'?'rgba('+EC[EQ%7]+','+(.2*FOC*a).toFixed(3)+')':'rgba('+ink+','+(.075*FOC*a).toFixed(3)+')';c.fillText(YT,YX,YY)}c.restore()}
  if(a>.02&&O.ztsol==='titre'&&d>-.2&&d<2.6&&!(PET&&window.ZDEH)/* au téléphone, avec le socle : le cartel, juste dessous, dit déjà le nom et la date ; gravés, ils passeraient à moitié sous lui */){var cp3=CAP[o.i]||['','',''],tt=nbsp(cp3[1]||'');if(tt){var ty=flo+(o.cut&&!PH?0:6*s)+40*s;c.save();c.globalAlpha=BF(ty);c.translate(x,ty);c.scale(s*1.7,s*.42*1.7);var CPZ=O.ztg==='capitales',TA=.66*a*(1-sm(1.4,2.6,d));c.font=CPZ?'400 24px '+GF:'italic 400 30px "EB Garamond",serif';if('letterSpacing' in c)c.letterSpacing=CPZ?'5px':'0px';c.textAlign='center';c.textBaseline='middle';if(O.zgrc==='ciselee'){c.shadowColor='rgba(255,255,255,.95)';c.shadowOffsetX=1.2;c.shadowOffsetY=1.4}else if(O.zgrc==='sepia'){c.shadowColor='rgba(255,248,232,.75)';c.shadowOffsetX=0;c.shadowOffsetY=1.6}if(PAY){TA=Math.min(1,TA*1.32);c.shadowColor='rgba(255,250,236,.9)';c.shadowOffsetX=0;c.shadowOffsetY=1.5}c.fillStyle='rgba('+(PAY?'76,55,34':O.zgrc==='sepia'?'110,80,54':ink)+','+TA.toFixed(3)+')';var tt2=tt.length>46?tt.slice(0,44)+'…':tt,wm=c.measureText(CPZ?tt2.toUpperCase():tt2).width,hf=wm*s*1.7/2,kf=Math.min(1,(W-60)/(2*hf)),nx=Math.max(hf*kf+30,Math.min(W-hf*kf-30,x));c.translate((nx-x)/(s*1.7),0);c.scale(kf,1);if(O.zgsz==='discrete')c.scale(.78,.78);var DB=window.ZGRAND&&o.z>147;/* sur le sable, un creux deux fois plus franc */c.fillText(CPZ?tt2.toUpperCase():tt2,0,0);if(DB)c.fillText(CPZ?tt2.toUpperCase():tt2,0,0);if(O.zan==='sol'){var yfz=c.font;c.font='300 60px '+GF;if('letterSpacing' in c)c.letterSpacing='6px';c.fillText(T[o.i]._y.replace(/[  ]/g,'\u202f'),0,O.ztsc==='complet'?96:56);if(DB)c.fillText(T[o.i]._y.replace(/[  ]/g,'\u202f'),0,O.ztsc==='complet'?96:56);c.font=yfz}if(O.ztsc==='complet'){c.font='500 13px '+LBF;if('letterSpacing' in c)c.letterSpacing='3px';c.fillStyle='rgba('+ink+','+(TA*.85).toFixed(3)+')';c.fillText([cp3[0],cp3[2]].filter(Boolean).join('  ·  ').toUpperCase(),0,36);if(DB)c.fillText([cp3[0],cp3[2]].filter(Boolean).join('  ·  ').toUpperCase(),0,36)}c.restore()}}
  if(O.zsocle==='verre'&&a>.02&&d<6){var sw2=bw*s*1.12,sh2=Math.max(3,7*s),sy2=base+1.5*s,sg=c.createLinearGradient(0,sy2,0,sy2+sh2);sg.addColorStop(0,'rgba(255,255,255,'+(.85*a).toFixed(3)+')');sg.addColorStop(.35,'rgba(250,248,244,'+(.5*a).toFixed(3)+')');sg.addColorStop(1,'rgba(240,236,228,'+(.22*a).toFixed(3)+')');c.fillStyle=sg;var rr2=Math.min(sh2/2,6*s);c.beginPath();if(c.roundRect)c.roundRect(x-sw2/2,sy2,sw2,sh2,rr2);else c.rect(x-sw2/2,sy2,sw2,sh2);c.fill();var sgw=c.createRadialGradient(x,sy2+sh2,0,x,sy2+sh2,sw2*.6);sgw.addColorStop(0,'rgba(255,255,255,'+(.5*a).toFixed(3)+')');sgw.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=sgw;c.fillRect(x-sw2*.6,sy2+sh2*.5,sw2*1.2,sh2*3)}
  if(O.zaur==='aura'&&n===NN&&FOC>.01){var HA=O.zhal==='ample',HI=O.zhal==='ivoire'||PAY,AK=PAY?.4:1,ar=Math.max(bw,bh)*s*(HA?1.45:.95),ay=base-bh*s*.5,ag=c.createRadialGradient(x,ay,0,x,ay,ar);ag.addColorStop(0,(HI?'rgba(255,247,232,':'rgba(255,255,255,')+((HA?.8:.95)*FOC*a*AK).toFixed(3)+')');ag.addColorStop(HA?.38:.45,(HI?'rgba(252,240,220,':'rgba(255,253,248,')+((HA?.42:.6)*FOC*a*AK).toFixed(3)+')');ag.addColorStop(1,HI?'rgba(252,240,220,0)':'rgba(255,253,248,0)');c.fillStyle=ag;c.fillRect(x-ar,ay-ar,ar*2,ar*2)}
  if(O.zyr==='oeuvre'&&a>.02&&d<1.8){var fy=Math.max(7,13*s);c.font='500 '+fy.toFixed(1)+'px '+LBF;if('letterSpacing' in c)c.letterSpacing=(fy*.2).toFixed(1)+'px';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba('+ink+','+(a*.8).toFixed(3)+')';c.fillText(T[o.i]._y,x,base-bh*s-16*s);c.textBaseline='middle'}
  if(O.zfocus==='seule'&&n!==NN&&!PF)a*=1-(O.zseule==='seule'?.97:.74)*FOC;
  if(!f._v){f._v=1;f.style.visibility='visible'}if(f._w!==bw){f._w=bw;f.style.width=bw.toFixed(1)+'px';f.style.height=bh.toFixed(1)+'px'}
  var rot=O.zrot==='tourne'&&!cen?(-o.side*(14+16*sm(-.3,1.4,d))):0,own=n===ZNR&&O.zobj==='main';if(own){f._ox=(f._ox||0)+(ZOX-(f._ox||0))*.2;f._oy=(f._oy||0)+(ZOY-(f._oy||0))*.2;if(Math.abs(ZOX-f._ox)>.002||Math.abs(ZOY-f._oy)>.002)zKick()}else{f._ox=f._oy=0}var ry=rot+(own?f._ox*22:0),rx=own?-f._oy*14:0;f.style.transform='translate3d('+(x-bw/2).toFixed(1)+'px,'+(base-bh-(O.zlev==='suspendues'?30*s:0)).toFixed(1)+'px,0) scale('+(s*(O.zecl==='eclosion'?1-.22*sm(1.6,4.2,d):1)).toFixed(4)+')'+(ry||rx?' perspective(1100px) rotateY('+ry.toFixed(2)+'deg) rotateX('+rx.toFixed(2)+'deg)':'');f.style.opacity=a.toFixed(3);f.style.zIndex=String(500-Math.round(d*30));
  var far=sm(.6,4,d)*(o===ZHV?.15:1),gry=O.zcol==='eveil'?sm(.25,1.6,d)*(o===ZHV?0:1):0,BL=O.zbrc==='bleutee';if(O.zbr==='brume'&&!NG){f.style.filter=(far>.02||gry>.02)?'contrast('+(1-.5*far).toFixed(3)+') brightness('+(1+(BL?.04:.16)*far).toFixed(3)+') saturate('+(1-.65*far).toFixed(3)+')'+(gry>.02?' grayscale('+(.92*gry).toFixed(3)+')':'')+(BL&&far>.02?' sepia('+(.25*far).toFixed(3)+') hue-rotate('+(175*far).toFixed(0)+'deg)':''):'';f.style.opacity=(a*(1-.3*far)).toFixed(3)}else if(PAY){var hzj=.42*far;f.style.filter=hzj>.01?'contrast('+((1-hzj)/(1+.78*hzj)).toFixed(3)+') brightness('+(1+.78*hzj).toFixed(3)+') saturate('+(1-.3*hzj).toFixed(3)+')':''}/* au loin, l'œuvre prend la couleur de l'air, comme le paysage */else f.style.filter=far>.02?'brightness('+(1-.25*far).toFixed(3)+') saturate('+(1-.55*far).toFixed(3)+')':''});
 /* les noms des époques viennent de l'horizon */
 ZK.forEach(function(o,k){var d=o.z-z,f=o.n,pz=k?ZK[k-1].z:(O.zrec==='recit'?ZP0._z:null),wait=pz==null?1:1-sm(-.42,-.12,pz-z);if(d<-.75||d>13||wait<.01){if(f._v){f._v=0;f.style.visibility='hidden'}return}var s=zS(d),a=sm(-.4,-.06,d)*(1-sm(1.7,2.7,d))*wait*ZVO;if(!f._v){f._v=1;f.style.visibility='visible'}
  if(O.zkso==='sol')a=0;var IM2=O.ztit==='immense',PLA=PET&&window.ZPLA;/* 26 déc. : au téléphone, le titre d'une époque se tient sous la petite vitre « Voir en immersion » */if(PLA&&o._kh!==W+'|'+f.textContent.length){o._kh=W+'|'+f.textContent.length;o._oh=f.offsetHeight||1}f.style.transform='translate3d('+(VX-ZSW*30*s).toFixed(1)+'px,'+(PET?(PLA?Math.max(H*.4,PLA[1]+o._oh):H*.4):VY-H*(IM2?.06:.11)+CH*s*.15).toFixed(1)+'px,0) translate(-50%,-100%) scale('+(s*(IM2?1.45:1)*(O.zkt==='majestueux'?1.3:1)*(PET?1:Math.min(1,H/800))).toFixed(4)+')';f.style.opacity=a.toFixed(3);f.style.zIndex=String(IM2?40:490-Math.round(d*30))});
 [ZP0,ZP1].forEach(function(f){if(f.style.display==='none'||f._z==null)return;var d=f._z-z;if(d<-.4||d>2.8||(f===ZP1&&ZK[ZK.length-1].z-z>-.12)){if(f._v){f._v=0;f.style.visibility='hidden'}return}var s=zS(d),a=sm(-.4,-.06,f===ZP1?Math.max(d,-.05):d)/* 23 déc. : au bout du voyage, « Aujourd’hui » reste, il ne s'efface plus à moitié */*(1-sm(1.7,2.7,d));if(!f._v){f._v=1;f.style.visibility='visible'}
  if(!f._ow||f._oww!==W){f._ow=f.offsetWidth||1;f._oh=f.offsetHeight||1;f._oww=W}var fy=PET?(window.ZPLA?Math.max(H*.42,window.ZPLA[1]-18+f._oh*Math.min(s,.9*W/f._ow)):H*.42):VY-H*.11+CH*s*.15,sc=Math.max(.05,Math.min(s,.6*W/f._ow*(PET?1.5:1),(fy-(window.ZDEH?(window.ZHAUT||12)+10:104)/* avec le socle (ZDEH), plus de titre ni d'infos dans le ciel : le texte d'ouverture peut prendre la hauteur du ciel */)/f._oh*(PET&&!window.ZDEH?1.4:1)));
  f.style.transform='translate3d('+(VX-ZSW*30*s).toFixed(1)+'px,'+fy.toFixed(1)+'px,0) translate(-50%,-100%) scale('+sc.toFixed(4)+')';f.style.opacity=a.toFixed(3);f.style.zIndex=String(490-Math.round(d*30))});
 /* l'œuvre qui vient à nous : son cartel */
 var nr=best>=0&&bd<(O.zesp==='ample'?.8:.46)&&!(PAY&&!PET&&ZIT[best].z-z<-.03)&&!(PAY&&Math.abs(ZV)>(ZNR===best?.04:.026))?best:-1;/* le cartel s'en va avec son œuvre, avant que la suivante ne se découvre ; en plein vol, aucun cartel ne clignote : il s'écrit quand on ralentit */if(nr!==ZNR){ZNR=nr;ZCA.classList.remove('on');if(nr>=0){var o=ZIT[nr],t=T[o.i],cp=CAP[o.i]||['','',''],pp=t.querySelector('p'),rb=t.querySelector('.rb');ZCA.querySelector('.zy').textContent=t._y;var gy=G[o.i]&&G[o.i].yr,ago=gy!=null&&isFinite(gy)?Math.round(new Date().getFullYear()-gy):null;ZCA.querySelector('.zag').textContent=ago!=null&&ago>0?'il y a\u00a0'+String(ago).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f')+'\u00a0an'+(ago>1?'s':''):'';if(!ZCA._dp){var dp=document.createElement('i');dp.className='zdp';ZCA.insertBefore(dp,ZCA.firstChild);ZCA._dp=dp}if(O.zgtw==='oeuvre'){var im=o.n.querySelector('img');if(im){if(!im._ac){try{var qc=document.createElement('canvas');qc.width=qc.height=10;var qx=qc.getContext('2d');qx.drawImage(im,0,0,10,10);var qd=qx.getImageData(0,0,10,10).data,rr=0,gg=0,b3=0,nn3=0;for(var qi=0;qi<qd.length;qi+=4){if(qd[qi+3]<40)continue;rr+=qd[qi];gg+=qd[qi+1];b3+=qd[qi+2];nn3++}if(nn3)im._ac=[rr/nn3|0,gg/nn3|0,b3/nn3|0]}catch(e){}}if(im._ac)ZS.style.setProperty('--wtc','rgba('+im._ac.join(',')+',.22)')}}ZCA.dataset.n=(nr+1)+'\u2009/\u2009'+ZIT.length;var tx=nbsp(pp?pp.textContent:''),zp=ZCA.querySelector('.zp');if(O.zmot==='mot')zp.innerHTML=tx.split(/ (?![:;!?»])/).map(function(w,k){return '<span class="w" style="--k:'+k+'">'+esc(w)+'</span>'}).join(' ');else zp.textContent=tx;ZCA.querySelector('.zc2').textContent=nbsp((cp[0]?cp[0]+', ':'')+cp[1]+(cp[2]?' · '+cp[2]:'')).replace(/ (av|apr)\. J\.-C\./g,'\u00a0$1.\u00a0J.\u2060-\u2060C.')/* « av. J.-C. » tient sur une ligne */;ZCA.querySelector('.zr').textContent=rb?rb.textContent:'';void ZCA.offsetWidth;ZCA.classList.add('on')}}
 if(ZNR>=0){var o2=ZIT[ZNR],f2=o2.n,s2=zS(o2.z-z),w2=PAY&&o2.pl&&o2.vw&&window.ZPAY.sol!==0?o2.vw:f2._w*s2/* une date gravée dans le sol : son cartel se range à côté d'elle, comme à côté d'une œuvre */,cw=ZCA.offsetWidth||290,inner=cen?1:-o2.side,GP=O.zcara==='aere'?66:36,cx=PAY?(o2.x>W*.52?o2.x-w2/2-GP-cw:o2.x+w2/2+GP)/* du côté où il y a de la place */:cen?o2.x+w2/2+GP+4:(inner>0?o2.x+w2/2+GP:o2.x-w2/2-GP-cw);cx=Math.max(24,Math.min(W-cw-24,cx));var top=o2.top!=null?o2.top:VY+CH*s2-f2._w*o2.r*s2;if(O.zcarl==='libre'&&!cen){var lw=o2.x-w2/2,rw2=W-(o2.x+w2/2);cx=rw2>=lw?o2.x+w2/2+36:o2.x-w2/2-36-cw;cx=Math.max(24,Math.min(W-cw-24,cx))}if(O.zcpos==='milieu'&&o2.base!=null)top=(o2.top+o2.base)/2-ZCA.offsetHeight/2;else if(O.zcpos==='pied'&&o2.base!=null)top=o2.base-ZCA.offsetHeight;if(O.zcar2==='coin'){cx=40;top=H-ZCA.offsetHeight-96}if(O.zcar3==='page'){cx=Math.max(36,W*.05);top=H*.34;if(o2.x-w2/2<cx+ZCA.offsetWidth+30)cx=Math.min(W-ZCA.offsetWidth-36,o2.x+w2/2+40)}if(PAY&&o2.pl&&o2.vw&&window.ZPAY.sol!==0)top=Math.min(top,H-ZCA.offsetHeight-(window.ZBAS||122));/* à côté d'une date gravée, basse sur l'écran, le cartel reste au-dessus de la barre */if(PET){cx=(W-cw)/2;top=H-ZCA.offsetHeight-(window.ZBAS||104)}ZCA.style.transform='translate3d('+cx.toFixed(1)+'px,'+Math.max(96,Math.min(H-ZCA.offsetHeight-(window.ZBAS||40),top)).toFixed(1)+'px,0)'}
 /* l'époque traversée et l'année */

 var ke=0;ZK.forEach(function(o){if(z>=o.z-.3)ke=o.k});if(ke!==ZEK){ZEK=ke;[].forEach.call(ZEL.children,function(l,q){l.classList.toggle('on',q===ke)});[].forEach.call(ZNV.children,function(bb,q){bb.classList.toggle('on',q===ke)});ZHT.className='zht e'+ke;ZDB0=-1;if(O.zvoile==='voile'&&ZUSED){if(!ZVE){ZVE=document.createElement('i');ZVE.className='zve';ZS.appendChild(ZVE)}ZVE.classList.remove('on');void ZVE.offsetWidth;ZVE.classList.add('on')}ZHT.firstChild.textContent=EPN[ke][0];ZHT.lastChild.textContent=EPN[ke][1]}
 if(!ZDB){ZDB=document.createElement('i');ZDB.className='zdband';ZS.appendChild(ZDB)}if(O.zdband==='claire'&&O.zlqdock==='dock'){var bb2=ZNV.children[ZEK];if(bb2&&bb2._w){var bk=bb2.style.left+'|'+bb2._w+'|'+ZDK.style.top;if(ZDB._k!==bk){ZDB._k=bk;ZDB.style.left=(parseFloat(bb2.style.left)+4)+'px';ZDB.style.width=Math.max(20,bb2._w-8)+'px';ZDB.style.top=(parseFloat(ZDK.style.top)+10)+'px';ZDB.style.height=(parseFloat(ZDK.style.height)-20)+'px'}ZDB.style.display='block'}}else ZDB.style.display='none';
 var yv=Math.round(zYear(z));if(yv<-20000)yv=Math.round(yv/500)*500;ZOD.set(yv);var ag=NOW-yv;txt(ZHY.lastChild,(yv<0?'avant notre ère':'de notre ère')+' · il y a '+nfm(ag)+(ag>1?' ans':' an'));
 /* le jour se lève à mesure qu'on approche d'aujourd'hui */
 var u=cla((z-ZMIN)/(ZMAX-ZMIN));ZDAY=lerp(0,1,Math.pow(u,1.25));ZS.style.setProperty('--day',ZDAY.toFixed(3));
 /* au bas, le chemin parcouru, époque par époque */
 /* 21 décembre : avec les décors, la ligne du bas se dessine sur sa propre toile, au-dessus des pièces du décor */var cM=c;if(window.ZBARC)c=window.ZBARC(cM)||cM;
 var LW=O.zlw==='large',DHU=O.zdhud,BM=PET?24:DHU==='sans'?W*(LW?.1:.2):(O.zbtns==='boutons'?Math.max(100,W*.08):Math.max(40,W*.04)),mx0=BM+(DHU==='tout'?180:0),mx1=W-BM-(DHU!=='sans'?175:0),my=H-(O.zlh2==='air'?38:22)-(O.zdpos==='flottante'?34:0)-(window.FRMODE==='5'?18:0),tot=ZMAX-ZMIN,LI=O.zlink==='sepia'?'110,80,54':ink,LC=O.zlsp==='continue';ZNV.classList.toggle('tous',O.zlnm==='tous');ZNV.classList.toggle('ital',O.zlit==='italique');ZNV.classList.toggle('grad',O.zlpa==='gradue');ZLN=[mx0,mx1,tot,my];c.lineWidth=1;ZK.forEach(function(o,k){var za=k?o.z-.3:ZMIN,zb=k<ZK.length-1?ZK[k+1].z-.4:ZMAX,xa=mx0+zBf(za)*(mx1-mx0)+(LC?0:2),xb=mx0+zBf(zb)*(mx1-mx0)-(LC?0:2);if(LC){if(k)xa=mx0+zBf(o.z-.35)*(mx1-mx0);if(k<ZK.length-1)xb=mx0+zBf(ZK[k+1].z-.35)*(mx1-mx0)}if(O.zlep==='teintes'){var tg=c.createLinearGradient(xa,0,xb,0),ec=EC[k%7];tg.addColorStop(0,'rgba('+ec+',0)');tg.addColorStop(.18,'rgba('+ec+',.3)');tg.addColorStop(.82,'rgba('+ec+',.3)');tg.addColorStop(1,'rgba('+ec+',0)');c.fillStyle=tg;c.fillRect(xa,my-3,xb-xa,6)}if(O.zbar==='barre'){c.strokeStyle='rgba('+LI+',.16)';c.beginPath();c.moveTo(xa,my);c.lineTo(xb,my);c.stroke()}var bt=ZNV.children[k];if(bt&&bt._x!==Math.round(xa)+my*10000){bt._x=Math.round(xa)+my*10000;bt.style.left=xa.toFixed(0)+'px';bt.style.width=Math.max(8,xb-xa).toFixed(0)+'px';bt.style.top=(my-14)+'px';bt._w=Math.max(8,xb-xa)}if(bt){var ps=k<ZEK;if(bt._ps!==ps){bt._ps=ps;bt.classList.toggle('past',ps)}if(!bt._wr){bt._wr=1;var oc=bt.onclick;bt.onclick=function(ev){if(O.zlhv==='parcourir'){ev.stopPropagation();zGo(zAtX(ev))}else if(oc)oc.call(this,ev)};bt.addEventListener('mousemove',function(ev){if(O.zlhv!=='parcourir')return;var zz=zAtX(ev),nn=0,bd2=1e9;ZIT.forEach(function(o,q){var dd=Math.abs(o.z-zz);if(dd<bd2){bd2=dd;nn=q}});zTip(zYr(zz),(CAP[ZIT[nn].i]||['',''])[1],ev.clientX-ZS.getBoundingClientRect().left,ZLN[3]-34,O.zlpc==='epoque'?EPN[o.k][0]+'  ·  '+EPN[o.k][1]:'')});bt.addEventListener('mouseleave',function(){if(ZSLT)ZSLT.classList.remove('on')})}}if(O.zlnm==='tous'&&bt){var sp=bt.firstChild,vs=sp.offsetWidth+22<=bt._w;if(bt._vs!==vs){bt._vs=vs;bt.classList.toggle('vis',vs)}}var xf=Math.min(xb,mx0+zBf(z)*(mx1-mx0));if(xf>xa&&O.zbar==='barre'){c.strokeStyle='rgba('+LI+','+(O.zlfx==='marque'?.72:.42)+')';c.lineWidth=O.zlfx==='marque'?2.2:1.2;c.beginPath();c.moveTo(xa,my);c.lineTo(xf,my);c.stroke();c.lineWidth=1}if(O.zlsel==='souligne'&&o.k===ZEK&&O.zbar==='barre'){c.strokeStyle='rgba('+LI+',.6)';c.lineWidth=2.4;c.beginPath();c.moveTo(xa+(LC?3:0),my);c.lineTo(xb-(LC?3:0),my);c.stroke();c.lineWidth=1}});
 if(O.zlbd==='dates'||O.zlcur==='annee'||O.zlnum==='compte'){c.save();c.font='500 7.5px '+LBF;if('letterSpacing' in c)c.letterSpacing='1.6px';c.textBaseline='middle';c.fillStyle='rgba('+LI+',.62)';if(O.zlbd==='dates'){/* 22 déc. : une borne s'efface quand l'année courante passe sur elle, elles ne se chevauchent plus */var cxp=cla(zBf(z))*(mx1-mx0)+mx0,tl=T[ZIT[0].i]._y.toUpperCase(),ga0=c.globalAlpha,al0=cla((cxp-mx0-c.measureText(tl).width-26)/24),ar0=cla((mx1-c.measureText('AUJOURD’HUI').width-26-cxp)/24);c.textAlign='left';c.globalAlpha=ga0*al0;c.fillText(tl,mx0,my+15);c.textAlign='right';c.globalAlpha=ga0*ar0;c.fillText('AUJOURD’HUI',mx1,my+15);c.globalAlpha=ga0/* 22 déc. : les bornes sous les bouts du trait, dans la plaque */}if(O.zlnum==='compte'){var nv=0;ZIT.forEach(function(o){if(o.z<=z+.05)nv++});c.textAlign='left';c.fillText(nv+' / '+ZIT.length+' ŒUVRES',mx1+16,my+(O.zlbd==='dates'?14:0))}if(O.zlcur==='annee'){var ys=zYr(z),cx2=cla(zBf(z))*(mx1-mx0)+mx0;c.textAlign='center';c.font=O.zlyt==='italique'?'italic 400 14px "EB Garamond",serif':'500 9px '+LBF;if(O.zlyt==='italique'&&'letterSpacing' in c)c.letterSpacing='0px';c.fillStyle='rgba('+LI+',.9)';c.fillText(ys,cx2,my+(O.zlyt==='italique'?13:12))}c.restore()}
 var TS0=PET?22:O.zvig==='espacees'?36:O.zslg==='grandes'?48:30,VG=PET?3:O.zvig==='espacees'?20:8,XS=ZIT.map(function(o){return mx0+zBf(o.z)*(mx1-mx0)});var TSE=O.zdhud!=='sans'?Math.min(TS0,Math.floor((mx1-mx0)/XS.length)-8):window.FRISE_SITE?Math.min(TS0,Math.max(22,Math.floor((mx1-mx0)/XS.length)-6)):TS0;if(window.FRISE_SITE||O.zlnv==='espacees'||O.zvig==='espacees'||O.zdhud!=='sans'){if(XS.length>1)VG=Math.min(VG,Math.max(window.FRISE_SITE?-TSE*.3:4,(mx1-mx0-TSE)/(XS.length-1)-TSE));XS[0]=Math.max(XS[0],mx0+TSE/2);for(var q1=1;q1<XS.length;q1++)XS[q1]=Math.max(XS[q1],XS[q1-1]+TSE+VG);var L1=XS.length-1;if(XS[L1]>mx1-TSE/2){XS[L1]=mx1-TSE/2;for(q1=L1-1;q1>=0;q1--)XS[q1]=Math.min(XS[q1],XS[q1+1]-TSE-VG)}}
 if(!ZDK){ZDK=document.createElement('div');ZDK.className='zdock';ZS.appendChild(ZDK)}if(O.zlqdock==='dock'){var dkl=Math.max(66,Math.round(mx0-34-(DHU==='tout'?180:0)-0)),dkt=Math.round(my-28-TS0-20),dkk=dkl+'|'+dkt+'|'+Math.round(mx1);if(ZDK._k!==dkk){ZDK._k=dkk;ZDK.style.left=dkl+'px';ZDK.style.top=dkt+'px';ZDK.style.width=Math.min(W-66-dkl,Math.round(mx1-mx0+68+(DHU==='tout'?180:0)+(DHU!=='sans'?175:0)))+'px';/* 22 déc. : la plaque garde les flèches dans l'écran */ZDK.style.height=Math.round(TS0+20+28+30)+'px';ZS.style.setProperty('--dkl',dkl+'px');ZS.style.setProperty('--dkt',dkt+'px');ZS.style.setProperty('--dkr',Math.round(W-(mx1+34)-(DHU!=='sans'?175:0))+'px');ZS.style.setProperty('--dkh',Math.round(TS0+78)+'px')}ZDK.style.display='block'}else ZDK.style.display='none';
 if(!ZBP){var mkb=function(cl,lab,dir){var b=document.createElement('button');b.className='zdb '+cl;b.setAttribute('aria-label',lab);b.innerHTML=dir<0?'&#8249;':'&#8250;';b.onclick=function(ev){ev.stopPropagation();var zc=ZZ,tg=null;if(dir>0){for(var q=0;q<ZIT.length;q++)if(ZIT[q].z>zc+.06){tg=ZIT[q].z;break}}else{for(var q2=ZIT.length-1;q2>=0;q2--)if(ZIT[q2].z<zc-.06){tg=ZIT[q2].z;break}}if(tg!=null)zGo(tg)};ZS.appendChild(b);return b};ZBP=mkb('zdbp','Œuvre précédente',-1);ZBN=mkb('zdbn','Œuvre suivante',1)}var BTS=O.zbtns==='boutons';ZBP.style.display=ZBN.style.display=BTS?'':'none';if(BTS){var byy=Math.round((O.zlqdock==='dock'?dkt+(TS0+78)/2:my-20)-24);ZBP.style.transform='translate3d('+Math.round((O.zlqdock==='dock'?dkl:mx0)-58)+'px,'+byy+'px,0)';ZBN.style.transform='translate3d('+Math.round((O.zlqdock==='dock'?dkl+parseFloat(ZDK.style.width||0):mx1)+10)+'px,'+byy+'px,0)'}
 if(!ZCN){ZCN=el('div','zcn');ZS.appendChild(ZCN)}var CNV=false;
 ZSL.forEach(function(t,q){var o=ZIT[q],cu=O.zlcu==='agrandie'&&q===ZNR;if(t._cu!==cu){t._cu=cu;t.classList.toggle('cur',cu)}var on=O.zsil==='sillage'&&o.z<=z+.05,x=XS[q];if(t._on!==on){t._on=on;t.classList.toggle('on',on)}var tk=Math.round(x)+TS0*.001+my*10000;if(t._x!==tk){t._x=tk;var TS=PET?22:O.zvig==='espacees'?36:O.zslg==='grandes'?48:30;TS=Math.min(TS,TSE);t.style.width=t.style.height=TS+'px';t.style.transform='translate3d('+(x-TS/2).toFixed(0)+'px,'+(my-28-TS)+'px,0)'};if(cu&&O.zlcn==='titre'){CNV=true;var cpn=(CAP[o.i]||['',''])[1]||'';if(ZCN._t!==cpn){ZCN._t=cpn;ZCN.textContent=cpn}ZCN.style.transform='translate3d('+x.toFixed(0)+'px,'+(my-28-TS0*1.5-10)+'px,0) translate(-50%,-100%)'}});ZCN.classList.toggle('on',CNV);
 c.font='500 7px '+LBF;if('letterSpacing' in c)c.letterSpacing='1.6px';if(O.znav!=='barre'){c.fillStyle='rgba('+ink+',.55)';c.textAlign='left';c.fillText('BIZMOUNE',mx0,my-11);c.textAlign='right';c.fillText('AUJOURD’HUI',mx1,my-11)}c.textBaseline='alphabetic';if(O.zbokeh==='poussiere'){if(!window.ZBKP){var KP=[];var sd=7,rn=function(){sd=sd*16807%2147483647;return sd/2147483647};for(var bq=0;bq<46;bq++)KP.push([rn()*3.2,(rn()-.5)*2.2,(rn()-.5)*1.4,.6+rn()*.8]);window.ZBKP=KP}window.ZBKP.forEach(function(p){var dd=((p[0]-ZZ*1.6)%3.2+3.2)%3.2-.25;if(dd<=0)return;var ss=zS(dd),px=VX+p[1]*W*ss*1.15,py=VY+p[2]*H*ss*1.1,rr=(2+30*ss*ss)*p[3],al=.16*sm(0,.5,dd)*(1-sm(1.6,2.9,dd));if(al<.004||px<-rr||px>W+rr)return;var bgx=c.createRadialGradient(px,py,0,px,py,rr);bgx.addColorStop(0,'rgba(255,255,255,'+al.toFixed(3)+')');bgx.addColorStop(.55,'rgba(255,252,244,'+(al*.55).toFixed(3)+')');bgx.addColorStop(1,'rgba(255,252,244,0)');c.fillStyle=bgx;c.fillRect(px-rr,py-rr,rr*2,rr*2)})}}
/* le voyage : un clic fait défiler doucement toute la profondeur ; la moindre intervention l'arrête */
function zVoyage(on){cancelAnimationFrame(ZVOY);ZVOY=0;if(typeof vyb!=='undefined'){vyb.textContent=on?'Arrêter':'Le voyage';vyb.setAttribute('aria-pressed',!!on)}if(!on)return;var r0=ZW.getBoundingClientRect();if(r0.top>zTop()+2)scrollBy(0,r0.top-zTop());var last=performance.now();
 (function st(t){var dt=Math.min(64,t-last);last=t;var r=ZW.getBoundingClientRect();if(r.bottom-ZHH-zTop()<=2){zVoyage(false);return}scrollBy(0,dt*.2);ZVOY=requestAnimationFrame(st)})(last)}
['wheel','pointerdown','keydown','touchstart'].forEach(function(ev){addEventListener(ev,function(e){if(ZVOY&&!(e.target&&e.target.closest&&e.target.closest('.vy')))zVoyage(false)},{passive:true,capture:true})});
/* 21 décembre : un pas dans le temps demandé par la revue (frise qui avance seule, flèches) ; au bout, on revient au début si on le demande */
window.__fstep=function(k,loop){if(!ZON||!ZIT.length)return;var zc=ZZ,tg=null,q;if(k>0){for(q=0;q<ZIT.length;q++)if(ZIT[q].z>zc+.06){tg=ZIT[q].z;break}if(tg==null&&loop)tg=ZIT[0].z}else{for(q=ZIT.length-1;q>=0;q--)if(ZIT[q].z<zc-.06){tg=ZIT[q].z;break}}if(tg!=null)zGo(tg)};
[['pv',-1],['nx',1]].forEach(function(a){var b=document.getElementById(a[0]);if(b)b.addEventListener('click',function(e){if(!ZON)return;e.stopImmediatePropagation();var n=ZNR>=0?ZNR:(function(){var k=0;ZIT.forEach(function(o,q){if(o.z<=ZZ)k=q});return k})();zGo(ZIT[Math.max(0,Math.min(ZIT.length-1,n+a[1]))].z)},true)});
addEventListener('keydown',function(e){if(!ZON||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'))return;var r=ZW.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;e.preventDefault();e.stopImmediatePropagation();var n=ZNR>=0?ZNR:0;zGo(ZIT[Math.max(0,Math.min(ZIT.length-1,n+(e.key==='ArrowRight'?1:-1)))].z)},true);
function zApply(){var want=zWant()&&built;if(want){zBuild();if(!ZON){ZON=true;ZW.style.display='';cl.classList.add('zoff');document.documentElement.classList.add('zon')}cl.dataset.zcote=O.zcote;zLay();ZS.dataset.zlum=O.zlum;ZS.dataset.znav=O.znav;ZS.dataset.zfd=O.zfd;ZS.dataset.zref=O.zref;ZS.dataset.zgrn=O.zgrn;ZS.dataset.zmot=O.zmot;ZS.dataset.zgr=O.zgr;ZS.dataset.zsolm=O.zsolm;['zlqdock','zlight','zchrom','zpill','zdhud','zdcap','zdhide','zdcur','zdmag','zgrav','zcin','zcline','zdpos','zgtw','zdband','zcau','zsocle','zvoile','zcany','zbornes','zhov','ztitres','zhudit','zcpit','zcalign','zcomp','zbords','zlumi','zcink','zrubc','zprev'].forEach(function(k){ZS.dataset[k]=O[k]});['zlqr','zlqt','zlqd','zlqa','zlqk','zlqc','zlqv'].forEach(function(k){ZS.dataset[k]=O[k]});['zgth','zgrefl','zgtint','zgsh','zcartw','zcrt3','zcrt4','zcapp','zinv','zclet'].forEach(function(k){ZS.dataset[k]=O[k]});ZS.dataset.zhud=O.zhud;ZS.dataset.zkae=O.zkae;ZS.dataset.zkph=O.zkph;ZS.dataset.zcara=O.zcara;ZS.dataset.zcleg=O.zcleg;document.documentElement.dataset.zmarg=O.zmarg;ZS.dataset.zdisp=O.zdisp;ZS.dataset.zglass=O.zglass;ZS.dataset.zfond=O.zfond;ZS.dataset.zlab=O.zlab;ZS.dataset.zcar9=O.zcar9;ZS.dataset.zcar8=O.zcar8;ZS.dataset.zcf=O.zcf;ZS.dataset.zvmat=O.zvmat;ZS.dataset.zgcol=O.zgcol;ZS.dataset.zcart=O.zcart;ZS.dataset.zpass=O.zpass;ZS.dataset.zcnt=O.zcnt;document.documentElement.dataset.zpage=O.zpage;if(!ZS._lm){ZS._lm=1;ZS.addEventListener('mousemove',function(ev){if(O.zdmag!=='loupe'){return}var rs=ZS.getBoundingClientRect(),mx=ev.clientX-rs.left,myy=ev.clientY-rs.top,dk=ZDK&&ZDK.style.display==='block'?ZDK.getBoundingClientRect():null,inn=dk&&ev.clientY>dk.top-10&&ev.clientY<dk.bottom;ZSL.forEach(function(t){var r=t.getBoundingClientRect(),c=r.left-rs.left+r.width/2,d=Math.abs(c-mx),sc=inn?1+.5*Math.max(0,1-d/120):1;t.style.scale=sc===1?'':sc.toFixed(3)})});ZS.addEventListener('mouseleave',function(){ZSL.forEach(function(t){t.style.scale=''})})}if(!ZS._lg){ZS._lg=1;ZS.addEventListener('mousemove',function(ev){if(O.zlight!=='suit')return;[ZCA,ZDK,ZSLT].forEach(function(e){if(!e)return;var r=e.getBoundingClientRect();e.style.setProperty('--lx',(ev.clientX-r.left).toFixed(0)+'px');e.style.setProperty('--ly',(ev.clientY-r.top).toFixed(0)+'px')})});ZS.addEventListener('mouseleave',function(){[ZCA,ZDK,ZSLT].forEach(function(e){if(e){e.style.removeProperty('--lx');e.style.removeProperty('--ly')}})})}if(!ZS._lp){ZS._lp=1;ZS.addEventListener('mousemove',zLoupe);ZS.addEventListener('mouseleave',function(){zLoupe(null)})}ZS.dataset.zcadr=O.zcadr;ZS.dataset.zlgh=O.zlgh;ZS.dataset.zrfl=O.zrfl;ZS.dataset.zsoc=O.zsoc;ZS.dataset.zcar3=O.zcar3;ZS.dataset.zcpt=O.zcpt;ZS.dataset.zepu=O.zepu;ZS.dataset.ztit=O.ztit;ZS.classList.toggle('zn',O.zfd==='etoilee'||O.zfd==='valide');zSize()}else if(ZON){ZON=false;ZDAY=null;ZW.style.display='none';cl.classList.remove('zoff');document.documentElement.classList.remove('zon');zVoyage(false);dispatchEvent(new Event('resize'))}}
addEventListener('resize',function(){if(ZON)setTimeout(zSize,60)});
/* ——— 18 h 37 : la traversée ———
   La frise devient une longue piste où les œuvres se tiennent en grand. On la parcourt en faisant défiler la page (la frise reste alors
   épinglée à l'écran) ou en glissant. L'œuvre du centre prend ses couleurs et son texte ; le passé, derrière elle, garde les siennes.
   Rien ne bouge de soi-même : la piste n'avance que sous la main. */
var TVSX=0,TVW=null,TVR=0,TVI=-1,TVK=-1,TVY=null,TVT=null,TVC=[],TVD=null,TVH=false;
function trvWant(){return O.exp==='traversee'&&!NOH&&innerWidth>900}
function trvActive(){return cl.dataset.lay==='trav'&&built}
/* épingler : la frise se tient dans un fourreau aussi haut que le voyage est long */
function trvPin(on){if(on===!!TVW)return;
 /* le cadre de la page rogne sans devenir une boîte de défilement (sinon la frise ne pourrait pas s'épingler) */
 if(on){TVW=document.createElement('div');TVW.className='trvw';cl.parentNode.insertBefore(TVW,cl);TVW.appendChild(cl);cl.dataset.pin='1';TVW.parentNode.style.overflow='clip'}
 else{TVW.parentNode.style.overflow='';TVW.parentNode.insertBefore(cl,TVW);TVW.remove();TVW=null;delete cl.dataset.pin}
 zfit.k=null;zfit();trvSize()}
function trvK(){var a=window.__TW&&window.__TW();if(!TVW||!a)return 1;var tr2=Math.max(1,a[0]-a[1]);return (TVW.offsetHeight-cl.offsetHeight)/tr2}
function trvSize(){if(!TVW)return;var a=window.__TW&&window.__TW();if(!a)return;var z=ZM||1,trav=Math.max(0,a[0]-a[1]);TVW.style.height=Math.round(cl.offsetHeight+trav*.9)+'px';trvScroll()}
function trvTop(){return parseFloat(getComputedStyle(cl).top)||0}
/* le défilement de la page fait avancer la piste */
function trvScroll(){if(!TVW||!trvActive())return;var r=TVW.getBoundingClientRect(),z=ZM||1,ch=cl.offsetHeight*z,tot=r.height-ch,st=trvTop();if(tot<=1)return;var p=cla((st-r.top)/tot);if(O.tdir==='remonter')p=1-p;
 var a=window.__TW();window.__tsx(p*Math.max(0,a[0]-a[1]));trvKick()}
addEventListener('scroll',function(){if(TVW)trvScroll()},{passive:true});
/* aller à une œuvre : en mode épinglé, la page défile jusqu'à elle */
function trvGo(i){if(!trvActive())return;i=Math.max(0,Math.min(G.length-1,i));var a=window.__TW(),tw=Math.max(1,a[0]-a[1]),t=cla((G[i].cx-a[1]/2)/tw);
 if(!TVW){window.__tsx(t*tw);trvKick();return}if(O.tdir==='remonter')t=1-t;var r=TVW.getBoundingClientRect(),z=ZM||1,ch=cl.offsetHeight*z,tot=r.height-ch;window.scrollTo({top:scrollY+r.top-trvTop()+t*tot,behavior:'smooth'})}
[['pv',-1],['nx',1]].forEach(function(a){var b=document.getElementById(a[0]);if(b)b.addEventListener('click',function(e){if(!trvActive())return;e.stopImmediatePropagation();trvGo((TVI<0?0:TVI)+a[1])},true)});
addEventListener('keydown',function(e){if(!trvActive()||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'))return;var r=cl.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;e.preventDefault();trvGo((TVI<0?0:TVI)+(e.key==='ArrowRight'?1:-1))});
/* en mode épinglé, le pavé tactile et la main passent eux aussi par le défilement de la page */
vp.addEventListener('wheel',function(e){if(!TVW)return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();window.scrollBy(0,e.deltaX*trvK()*(O.tdir==='remonter'?-1:1))}},{passive:false});
vp.addEventListener('pointerdown',function(e){if(!TVW||e.button!==0||e.pointerType==='touch')return;TVD={x:e.clientX};cl.classList.add('drg')});
addEventListener('pointermove',function(e){if(!TVD)return;if(!(e.buttons&1)){TVD=null;cl.classList.remove('drg');return}var dx=e.clientX-TVD.x;TVD.x=e.clientX;window.scrollBy(0,-dx*trvK()*(O.tdir==='remonter'?-1:1))});
addEventListener('pointerup',function(){if(TVD){TVD=null;cl.classList.remove('drg')}});
cl.addEventListener('pointerenter',function(){TVH=true;cl.classList.add('thov')});cl.addEventListener('pointerleave',function(){TVH=false;cl.classList.remove('thov')});
/* les chapitres : avant chaque époque, son nom en grand, son étendue et sa durée */
function trvCards(){TVC.forEach(function(c){c.remove()});TVC=[];if(!trvActive()||O.tch!=='cartons'||!window.__TRV)return;
 window.__TRV.cards.forEach(function(x,k){var c=el('div','tvc','<span class="tvn">'+EPN[k][0]+'</span><span class="tvs">'+EPN[k][1]+'</span><span class="tvd">'+dur(k)+'</span>');c.style.left=x.toFixed(1)+'px';tr.appendChild(c);TVC.push(c)})}
/* le titre fixe, l'année du centre */
TVT=el('div','tvt','<span class="tvn"></span><span class="tvs"></span>');TVY=el('div','tvy','<b></b><small></small>');cl.appendChild(TVT);cl.appendChild(TVY);
function trvKick(){if(!TVR)TVR=requestAnimationFrame(trvTick)}
function trvTick(){TVR=0;if(!trvActive())return;var a=window.__TW(),cx=a[2]+a[1]/2,best=-1,bd=1e9,i;
 for(i=0;i<G.length;i++){var d=Math.abs(G[i].cx-cx);if(d<bd){bd=d;best=i}}
 if(best!==TVI){if(TVI>=0){E[TVI].classList.remove('ctr');T[TVI].classList.remove('ctr');C[TVI].classList.remove('ctr')}TVI=best;if(best>=0){E[best].classList.add('ctr');T[best].classList.add('ctr');C[best].classList.add('ctr')}}
 /* le passé, derrière la main, garde ses couleurs */
 for(i=0;i<G.length;i++){var ps=O.coul==='passe'&&(O.tdir==='remonter'?G[i].cx>cx+20:G[i].cx<cx-20);if(!!E[i]._ps!==ps){E[i]._ps=ps;E[i].classList.toggle('past',ps)}}
 var k=eraAt(cx);if(k!==TVK){TVK=k;TVT.classList.add('sw');setTimeout(function(){TVT.firstChild.textContent=EPN[TVK][0];TVT.children[1].textContent=EPN[TVK][1];TVT.classList.remove('sw')},260)}
 var yv=yearX(Math.max(Sc[0]+1,Math.min(Sc[K]-1,cx)));yv=yv<-20000?Math.round(yv/500)*500:Math.round(yv);if(yv!==TVY._y){TVY._y=yv;var ag=NOW-yv;TVY.firstChild.textContent=cf(yv);TVY.lastChild.textContent=(yv<0?'avant notre ère':'de notre ère')+' · il y a '+nfm(ag)+(ag>1?' ans':' an')}
 var mv=Math.abs(a[2]-TVSX)>.05;TVSX=a[2];if(mv||TVD)trvKick();else setTimeout(trvKick,180)}
/* mise en route : à chaque réglage, et après chaque remise en page */
function trvApply(){var want=trvWant();cl.classList.toggle('trv',want);trvPin(want&&O.tav==='defile');if(want){trvCards();trvSize();trvKick()}else{TVC.forEach(function(c){c.remove()});TVC=[];if(TVI>=0){E[TVI].classList.remove('ctr');T[TVI].classList.remove('ctr');C[TVI].classList.remove('ctr');TVI=-1}TVK=-1}}
var TVRZ=0;addEventListener('resize',function(){clearTimeout(TVRZ);TVRZ=setTimeout(function(){if(built)trvApply()},560)});

/* le voyage : un clic sur « Le voyage » fait défiler doucement toute la traversée ; la moindre intervention de la main l'arrête */
var TVV=0;
function trvVoyage(on){cancelAnimationFrame(TVV);TVV=0;if(typeof vyb!=='undefined'){vyb.textContent=on?'Arrêter':'Le voyage';vyb.setAttribute('aria-pressed',!!on)}if(!on)return;
 var last=performance.now();function step(t){var dt=Math.min(64,t-last);last=t;if(TVW){var r=TVW.getBoundingClientRect(),end=scrollY+r.bottom-cl.offsetHeight*(ZM||1)-trvTop();if(scrollY>=end-2){trvVoyage(false);return}window.scrollBy(0,dt*.16)}
  else{var a=window.__TW(),mx2=Math.max(0,a[0]-a[1]);if(a[2]>=mx2-2){trvVoyage(false);return}window.__sx(Math.min(mx2,a[2]+dt*.16));trvKick()}TVV=requestAnimationFrame(step)}
 if(TVW){var r0=TVW.getBoundingClientRect();if(r0.top>trvTop())window.scrollBy(0,r0.top-trvTop())}TVV=requestAnimationFrame(step)}
['wheel','pointerdown','keydown','touchstart'].forEach(function(ev){addEventListener(ev,function(e){if(TVV&&!(e.target&&e.target.closest&&e.target.closest('.vy')))trvVoyage(false)},{passive:true,capture:true})});
/* un raccourci vers le panneau, que la traversée éloigne */
(function(){var vgp=document.getElementById('vgp');if(!vgp)return;var b=el('button','tojmp','Aller au panneau ↓');b.type='button';b.onclick=function(){trvVoyage(false);var v=document.getElementById('vg');if(v)v.scrollIntoView({behavior:'smooth',block:'start'})};var t=function(){var ch=vgp.querySelector('.ch')||vgp;if(!ch.contains(b))ch.appendChild(b)};setTimeout(t,0);setTimeout(t,800)})();

/* ——— réglages ——— */
var OPT=[
 ['#','Nouveau · 18 déc., 15 h'],
 ['zaube','L’aube des âges',[
  ['sans','Une même lumière','Le ciel garde la même clarté du début à la fin du voyage.'],
  ['aube','Le jour se lève avec le temps','Aux origines, le ciel est encore celui de l’aube : un bleu plus profond au zénith, les étoiles plus visibles, une lueur dorée à l’horizon. À mesure qu’on avance vers aujourd’hui, le jour se lève et le ciel s’éclaircit, jusqu’à la pleine lumière.']]],
 ['zlev','La présence des œuvres',[
  ['sans','Posées','Les œuvres reposent sur le sol.'],
  ['suspendues','En lévitation','Les œuvres flottent un peu au-dessus du sol, leur ombre restée en dessous, comme suspendues dans une vitrine invisible.']]],
 ['zbokeh','L’air de la scène',[
  ['sans','Limpide','L’air de la scène reste limpide.'],
  ['poussiere','Une poussière de lumière','De larges points de lumière très pâles flottent dans l’air et passent près de vous quand vous avancez. Ils ne bougent qu’avec le défilement.']]],
 ['zprev','Survoler une vignette de la plaque',[
  ['sans','L’année et le titre','La bulle de verre donne l’année et le titre de l’œuvre.'],
  ['image','L’œuvre en plus','La bulle de verre montre aussi l’œuvre, au-dessus de son année et de son titre.']]]];
var TOG=[];
var BASE={dis:'nature',lgn:'encre',lux:'aujourdhui',dat:'bornes',per:'titres',phr:'aupres',pres:'voile',pous:'bleu',mouv:'clic',lig:'fine',app:'mot',ann:'flot',cmp:'chiffres',car:'droite',riv:'survol',esp:'regulier',cad:'nu',srv:'voile',coul:'passe',bst:'discretes',chf:'aucun',ttr:'grand',sou:'fleche',exp:'plein',tav:'glisse',tdir:'avant',tch:'fixe',ttx:'centre',rep:'traits',rup:'fondu',cps:'etagee',atm:'vivant',mot:'avec',typ:'epoque',cpr:'suit',rps:'couleur',pln:'rangs',fdn:'clair',prs:'fuite',rlf:'souris',ouvr:'chrono',trt:'croit',blk:'verre',vue:'profondeur',zcote:'cotes',zfd:'ciel',zref:'reflet',zsol:'gradue',zbr:'brume',zet:'traits',zreg:'souris',zan:'sol',zhor:'brume',zgr:'grand',zmot:'mot',zgrn:'grain',zdist:'temps',zrot:'face',zrec:'recit',zlum:'epoques',znav:'barre',zobj:'fixe',zsv:'survol',zpt:'sans',zsil:'sillage',zarr:'libre',zfil:'sans',zlig:'sans',zsolm:'pierre',zomb:'ombre',zaur:'aura',zcam:'oeil',zfoc:'grand',ztai:'monumentale',zpos:'constellation',zseu:'brume',ztit:'carte',zyr:'sans',zstar:'etoiles',zcar2:'cote',zpas:'lent',zfocus:'seule',zplein:'plein',zera:'commun',zsoc:'sans',zsun:'sans',zan3:'grande',zcar3:'verre',zcpt:'coin',zent:'brume',zmar:'sans',zecr:'sans',ztsol:'titre',zpose:'sans',zloin:'proche',zepu:'complet',zflq:'sans',ztg:'capitales',ztsc:'complet',zan4:'encre',zkso:'ciel',zcon:'douce',zvou:'plate',zbrc:'blanche',zbar:'barre',zgrv:'presentes',zcol:'couleur',zras:'rasante',zsie:'siecles',zgrc:'sepia',zgk:'mesuree',zall:'allee',zint:'graves',zecl:'brume',zrom:'arabes',zan5:'cote',zpie:'claire',zpro:'distance',zslg:'grandes',zrfl:'net',zlw:'large',zlbd:'dates',zlcur:'annee',zlnm:'tous',zlit:'capitales',zlink:'sepia',zlgh:'fantomes',zlcu:'agrandie',zlsp:'continue',zltt:'titre',zlhv:'parcourir',zlep:'sans',zlyt:'capitales',zlfx:'fin',zlnv:'date',zlpa:'gradue',zlcn:'sans',zombl:'douce',zcarl:'interieur',zfin:'aujourdhui',zcadr:'droit',zlmg:'sans',zlpc:'epoque',zlh2:'air',zlsel:'sans',zlnum:'sans',zsnp:'epoques',zcart:'grande',zpass:'sans',zpage:'lin',zcnt:'mesure',zkt:'mesure',zcar8:'mesure',zhal:'blanc',zcf:'cormorant',zbrt:'blanche',zvmat:'nues',zpous:'perle',zfmt:'panoramique',zpol:'mate',zgf:'cormorant',zgcol:'gris',zdisp:'cormorant',zglass:'clair',zfond:'doux',zlab:'garamond',zcar9:'droit',zprop:'large',zesp:'ample',zhud:'discret',zkae:'aere',zkph:'phrase',zcara:'mesure',zvig:'grandes',zgess:'toutes',zgsz:'discrete',zciel:'dense',zseule:'seule',zcleg:'legende',zmarg:'respire',zgth:'fin',zgrefl:'sans',zgtint:'incolore',zgsh:'portee',zcartw:'mesuree',zcrt3:'romain',zcrt4:'encre',zcapp:'fondu',zcarh:'toujours',zinv:'sans',zfinb:'sans',zcpos:'milieu',zclet:'sans',zlqr:'douce',zlqt:'fumee',zlqd:'simple',zlqa:'arrondis',zlqk:'sans',zlqc:'sans',zlqdock:'dock',zlqv:'nues',zlight:'fixe',zchrom:'irise',zpill:'texte',zbtns:'boutons',zdhud:'sans',zdcap:'arrondie',zdhide:'discret',zdcur:'sans',zdmag:'sans',zgrav:'sans',zcin:'fondu',zcline:'ensemble',zdpos:'posee',zgtw:'fumee',zdband:'sans',zcau:'sans',zsocle:'sans',zralent:'regulier',zvoile:'sans',zcany:'oui',zbornes:'sans',zhov:'sans',ztitres:'capitales',zhudit:'capitales',zcpit:'romaine',zcalign:'gauche',zcomp:'tel',zbords:'haut',zlumi:'naturelle',zcink:'encre',zrubc:'rouge',zaube:'sans',zlev:'sans',zbokeh:'sans',zprev:'image'},
 NEW=Object.assign({},BASE,{zaube:'aube',zlev:'suspendues',zbokeh:'poussiere',zprev:'image'}),
 OLD=Object.assign({},BASE);
var PRE=[['Avec les nouveautés',NEW,{nvepo:1,nvdat:1,nvpad:1,nvbout:1,corr:0,nvgl:1,nvrub:1,negatif:0,reticule:0}]];
var ALLB=[],DS={},evr=el('div','evr','<div class="lb2"><span>− 142 000 · Bizmoune</span><b>1530 → 2025</b></div><div class="ln"><i style="left:0"></i><span class="fin"></span></div><canvas class="mm"></canvas><p>À l’échelle vraie du temps, tout ce qui suit la Préhistoire tient dans le dernier trait d’or : cinq siècles sur cent quarante-quatre mille ans, un tiers de pour cent de la ligne.</p>'),rqr=el('div','rqr','<span>Suivre</span>');
['Homo adornatus','Héritage vivant','Gemmes','Maisons','Marchés'].forEach(function(n){var b=el('button','',n);b.type='button';b.onclick=function(){rq=rq===n?'':n;[].forEach.call(rqr.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',x.textContent===rq)});rubr()};rqr.appendChild(b)});
mmc=evr.querySelector('canvas');mmx=mmc.getContext('2d');
(function(){var b=el('button','evl','Voir la frise à cette échelle');b.type='button';b.onclick=function(){if(pano||!built)return;var r=cl.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight)window.scrollBy({top:r.top-150,behavior:'smooth'});setVR(true)};evr.appendChild(b)})();
/* la pleine largeur : la frise traverse la fenêtre et grandit avec elle (un simple grossissement ; la mise en page intérieure ne change pas) */
function zfit(){var pg=TVW?TVW.parentNode:cl.parentNode,wide=O.larg==='pleine';document.documentElement.classList.toggle('fw',wide);
 var W=pg.clientWidth,pad=parseFloat(getComputedStyle(pg).paddingLeft)||0,z=wide&&W>1040?Math.max(1,Math.min(1.45,W/1200)):1,key=z.toFixed(3)+'|'+pad.toFixed(1);
 if(key===zfit.k)return false;zfit.k=key;cl.style.zoom=z===1?'':z.toFixed(4);cl.style.marginLeft=cl.style.marginRight=(-pad/z).toFixed(2)+'px';ZM=z;dpr=Math.min(2.6,DP0*z);return true}
var hnt=null,COUR=false;
/* la couronne étrusque : détourée, ou montrée dans son cadre. La mise en page de base se refait avec ses nouvelles mesures. */
function cour(){var D0=window.__D,i=9,want=O.cour==='cadre';if(!D0||!E[i]||!IM[i]||COUR===want)return false;COUR=want;var d=D0[i];if(!d._o)d._o={e:d.e,k:d.k,w:d.w,a:d.a};
 if(want){d.e='r-or.jpg';d.k='rect';d.w=206;d.h=96}else{d.e=d._o.e;d.k=d._o.k;d.w=d._o.w;d.a=d._o.a;delete d.h}
 var f=E[i];f.classList.remove('k-cut','k-rect');f.classList.add('k-'+d.k);f.style.setProperty('--src','url(a/'+d.e+')');IM[i].onload=function(){IM[i].onload=null;dispatchEvent(new Event('resize'))};IM[i].src='a/'+d.e;return true}
function hint(){if(!hnt)return;var t;if(ZON){t='Faites défiler la page : vous avancez dans le temps. Les œuvres viennent à vous, les époques s’annoncent dans la nuit et le jour se lève à mesure qu’on approche d’aujourd’hui. Les deux flèches passent d’une œuvre à l’autre ; « Le voyage » fait tout le chemin. Rien ne bouge de soi-même.';if(hnt._t!==t){hnt._t=t;hnt.textContent=t}return}if(cl.dataset.lay==='trav')t=O.tav==='defile'?'Faites défiler la page : la frise avance, et l’œuvre du centre prend ses couleurs et son texte. Le pavé tactile, la main et les deux flèches la font avancer aussi. Rien ne bouge de soi-même.':'Faites glisser la frise, au pavé tactile ou à la main : l’œuvre du centre prend ses couleurs et son texte. Les deux flèches passent d’une œuvre à l’autre. Rien ne bouge de soi-même.';else if(pano)t='Faites glisser la frise : l’époque qui passe au centre prend ses couleurs.';else if(NOH)t='Touchez une époque : elle s’ouvre et garde ses couleurs. Les deux flèches, en haut à droite, passent d’une date à l’autre.';else{var nav=[];if(TL.nvepo)nav.push('un clic sur le nom d’une époque l’ouvre');if(TL.nvdat)nav.push('un clic sur une année mène à son œuvre');if(TL.nvpad)nav.push('le pavé tactile glisse d’une date à l’autre');
 if(TL.nvgl&&!NOH)nav.push('bouton tenu, un balayage fait voyager d’une époque à l’autre');if(TL.nvrub)nav.push('un clic sur la rubrique mène à l’œuvre suivante de la même rubrique');
 t=(O.mouv==='clic'?(O.srv==='epoque'?'Passez la souris : l’époque traversée s’éclaire et l’œuvre survolée livre son texte. Un clic ouvre l’époque. ':O.rps==='couleur'?'Passez la souris : l’œuvre survolée se détache des autres et sa phrase paraît. Un clic ouvre son époque. ':'Passez la souris : l’œuvre survolée prend ses couleurs et sa phrase paraît. Un clic ouvre son époque. '):'Passez la souris : l’époque s’ouvre et l’œuvre que vous approchez se met en avant. Un clic épingle l’époque. ')+(nav.length?nav.join(', ').replace(/^./,function(c){return c.toUpperCase()})+'. ':'')+'Les deux flèches, en haut à droite, passent d’une date à l’autre. « L’échelle vraie » met toute la frise à la mesure exacte du temps. Rien ne bouge de soi-même.'}
 if(hnt._t!==t){hnt._t=t;hnt.textContent=t}}
var RND='1500',DBX=null,DBR=false,DBT=0,DBS='';
function saveChoix(){if(!DBX||!DBR)return;var o={};Object.keys(BASE).forEach(function(k){o[k]=O[k]});var js=JSON.stringify(o);if(js===DBS)return;clearTimeout(DBT);DBT=setTimeout(function(){DBS=js;DBX.doc('reglages/choix').set({tour:RND,o:o,at:Date.now()}).catch(function(){})},900)}
(function(){try{if(!window.claude||!claude.use)return;claude.use('db').then(function(db){if(!db)return;DBX=db;var tm=setTimeout(function(){DBR=true},10000);db.doc('reglages/choix').get().then(function(sn){clearTimeout(tm);if(sn.exists){var d=sn.data();if(d&&d.tour===RND&&d.o){var ch=0;Object.keys(d.o).forEach(function(k){if(k in BASE&&typeof d.o[k]==='string'&&O[k]!==d.o[k]){O[k]=d.o[k];ch=1}});DBS=JSON.stringify(d.o);if(ch)apply()}}if(!sn.metadata||!sn.metadata.fromCache)DBR=true;else DBR=true}).catch(function(){clearTimeout(tm)})}).catch(function(){})}catch(e){}})();
function apply(){saveChoix();cl.dataset.fil=O.fil;cl.dataset.fond=O.fond;cl.dataset.mat=O.mat;cl.dataset.ouv=O.ouv;cl.dataset.cpt=O.cpt;cl.dataset.dt='fin';cl.dataset.tete=O.tete;cl.dataset.omb=O.omb;
 /* la lecture et le mouvement */
 NGT=O.fdn==='nuit'&&!NOH&&innerWidth>900;document.documentElement.classList.toggle('nuit',NGT);cl.dataset.fdn=NGT?'nuit':'clair';cl.dataset.prs=O.prs;cl.dataset.rlf=O.rlf;cl.dataset.ouvr=O.ouvr;if(O.rlf!=='souris'){cl.style.removeProperty('--px');cl.style.removeProperty('--py')}
 var lay2=trvWant()?'trav':'fit',rl=(cl.dataset.dis||'')!==O.dis||(cl.dataset.per||'')!==O.per||(cl.dataset.esp||'')!==O.esp||(cl.dataset.riv||'')!==O.riv||(cl.dataset.cad||'')!==O.cad||cl.dataset.lay!==lay2||(cl.dataset.exp||'')!==O.exp||(cl.dataset.tch||'')!==O.tch||(cl.dataset.cps||'')!==O.cps;cl.dataset.lay=lay2;cl.dataset.cps=O.cps;cl.dataset.mot=O.mot;cl.dataset.typ=O.typ;cl.dataset.cpr=O.cpr;cl.dataset.img=O.rps==='couleur'&&!pano&&!NOH?'col':'ink';cl.dataset.exp=O.exp;cl.dataset.tch=O.tch;cl.dataset.ttx=O.ttx;cl.dataset.atm=O.atm;cl.dataset.tdir=O.tdir;cl.dataset.dis=O.dis;cl.dataset.lgn=O.lgn;cl.dataset.lux=O.lux;cl.dataset.dat=O.dat;cl.dataset.per=O.per;cl.dataset.esp=O.esp;cl.dataset.riv=O.riv;cl.dataset.cad=O.cad;cl.dataset.srv=O.srv;cl.dataset.ttr=O.ttr;cl.dataset.blk=O.blk;cl.classList.toggle('nvrub',!!TL.nvrub);if(O.srv!=='epoque'&&typeof litEra==='function')litEra(-1);if(O.srv!=='voile')cl.classList.remove('lv');
 cl.dataset.mv=O.mouv==='midi'?'viv':'calme';cl.dataset.mouv=O.mouv;cl.dataset.phr=O.phr;cl.dataset.ann=O.ann;cl.dataset.car=O.car;cl.dataset.cmp=O.cmp;cap.dataset.app=O.app;ANL=O.ann==='ligne'&&!pano;
 var LF=O.lig==='fine';LNA=LF?.7:1;LNW=LF?.78:1;LAX=LF?.74:.92;LAW=LF?.72:1;LNR=LF?2.2:3;
 cl.classList.toggle('nvE',!!TL.nvepo&&!pano);cl.classList.toggle('nvD',!!TL.nvdat&&!pano);curSet();if(O.mouv!=='clic')litAt(-1);cl.classList.toggle('gfc',O.clic==='grand');if(SKY[O.fond])cl.dataset.sky='1';else delete cl.dataset.sky;
 var zc=zfit()||rl,mg=O.larg==='pleine'?'100':'',md=O.larg==='pleine'?'150':'';
 /* en pleine largeur, la première œuvre se tient à l'écart du bord de la fenêtre */
 if(built&&cour())zc=true;
 if((cl.dataset.mg||'')!==mg){if(mg){cl.dataset.mg=mg;cl.dataset.md=md}else{delete cl.dataset.mg;delete cl.dataset.md}zc=true}
 /* au repos, les œuvres et leurs années : avec une souris seulement (sur téléphone et sur tablette, les textes restent) */
 HT=O.repos==='annees'&&cl.dataset.lay==='fit'&&cl.clientWidth>900&&!NOH;RS=HT?1.14:1;cl.classList.toggle('ry',HT);cl.style.setProperty('--rs',RS);
 var low=LOWS[O.fil]||0,ch=low!==LOW;LOW=low;cl.style.setProperty('--low',low+'px');
 ['pli','lum','para','figures','lanterne','cartel'].forEach(function(k){cl.classList.toggle('t-'+k,!!TL[k])});
 rd.style.display=O.cpt==='tete'?'':'none';if(O.cpt!=='angle')yc.style.opacity=0;
 vyb.classList.toggle('on',!!TL.voyage&&!pano);evr.classList.toggle('on',!!TL.echelle);evr.classList.toggle('mini',!!TL.mini);if(!TL.legende)lgd.classList.remove('on');if(!TL.mesure)yc.lastChild.textContent='',yc.lastChild._t='';rqr.classList.toggle('on',!!TL.rubrique);if(!TL.voyage&&auto)voyage(false);if(!TL.clavier)pin=-1;
 if(!TL.negatif)IM.forEach(function(im){if(im&&im._ng){im._ng.cancel();im._ng=null}});
 var fin=evr.querySelector('.fin');if(fin)fin.style.width=Math.max(3,evr.clientWidth*.00344).toFixed(1)+'px';
 ALLB.forEach(function(b){b.setAttribute('aria-pressed',b._t?!!TL[b._t]:b._p?Object.keys(b._p).every(function(k){return O[k]===b._p[k]})&&Object.keys(b._q).every(function(k){return !!TL[k]===!!b._q[k]}):O[b._k]===b._v)});
 OPT.forEach(function(r){if(r[0]==='#'||r[0]==='@')return;var o=r[2].filter(function(x){return x[0]===O[r[0]]})[0];if(DS[r[0]]&&o)DS[r[0]].textContent=o[2]});
 if(built&&ch){bsize();ssize();G.forEach(function(g,i){g.tt=T[i].offsetTop})}
 hint();bkick();skyScroll();restText();capUpdate(true);cartPos();ATD=-9;atmSet();restYear();vrb.classList.toggle('on',!pano&&!NOH&&cl.dataset.lay==='fit');if(VR&&(pano||cl.dataset.lay!=='fit'))setVR(false);if(built){if(tEra>=0)title(tEra);if(amp<.01)restLamp();place();kick()}MMW=0;drawMini();
 /* la largeur a changé : la frise se remet en page */
 if(zc)dispatchEvent(new Event('resize'));if(built){trvApply();zApply();hint()}}
function ui(){var hp=document.getElementById('vgp'),hv=document.getElementById('vg'),sec=document.querySelector('.sec'),ar=sec&&sec.querySelector('.ar');if(ar){ar.insertBefore(vyb,ar.firstChild);ar.insertBefore(vrb,vyb);sec.insertBefore(rd,ar);sec.classList.add('rdh')}
 if(hp){var row=el('div','row','<span class="lb">D’un clic</span>'),ch=el('div','ch');PRE.forEach(function(p,i){var b=el('button',i===PRE.length-1?'old':'',p[0]);b._p=p[1];b._q=p[2];b.onclick=function(){Object.keys(p[1]).forEach(function(k){O[k]=p[1][k]});Object.keys(p[2]).forEach(function(k){TL[k]=p[2][k]});apply()};ALLB.push(b);ch.appendChild(b)});row.appendChild(ch);hp.appendChild(row)}
 if(hv){var TD={};function tgr(g){TD[g[0]]=1;var row2=el('div','row','<span class="lb">'+g[0]+'</span>'),ch2=el('div','ch'),ds2=el('p','ds',g[2]);g[1].forEach(function(t){var b=el('button','',t[1]);b._t=t[0];b.onclick=function(){TL[t[0]]=TL[t[0]]?0:1;ds2.textContent=t[1]+' : '+t[2];apply()};ALLB.push(b);ch2.appendChild(b)});row2.appendChild(ch2);row2.appendChild(ds2);hv.appendChild(row2)}
  OPT.forEach(function(r){if(r[0]==='#'){hv.appendChild(el('div','vh',r[1]));return}if(r[0]==='@'){TOG.forEach(function(g){if(g[0]===r[1])tgr(g)});return}var row3=el('div','row','<span class="lb">'+r[1]+'</span>'),ch3=el('div','ch'),ds=el('p','ds');r[2].forEach(function(o){var b=el('button',o[3]?'old':'',o[1]);b._k=r[0];b._v=o[0];b.onclick=function(){O[r[0]]=o[0];apply()};ALLB.push(b);ch3.appendChild(b)});row3.appendChild(ch3);row3.appendChild(ds);DS[r[0]]=ds;hv.appendChild(row3)});
  TOG.forEach(function(g){if(!TD[g[0]])tgr(g)})}
 /* le volet des réglages : fixe, sur le côté, pour voir chaque case agir en direct sans quitter la frise */
 if(hv&&hp&&innerWidth>900&&!NOH){var dr=el('aside','drw'),dh=el('div','drh','<span>Les réglages</span>'),dx=el('button','drx','Fermer'),db=el('button','drb','Les réglages');dx.type=db.type='button';
  dh.appendChild(dx);dr.appendChild(dh);dr.appendChild(hp);dr.appendChild(hv);document.body.appendChild(dr);document.body.appendChild(db);
  var tg=function(on){dr.classList.toggle('on',on);db.classList.toggle('off',on);document.documentElement.classList.toggle('dron',on);setTimeout(function(){dispatchEvent(new Event('resize'))},560)};db.onclick=function(){tg(true)};dx.onclick=function(){tg(false)};
  setTimeout(function(){var j=document.querySelector('.tojmp');if(j)j.onclick=function(){tg(true)}},900);tg(true)}}
function start(){if(!geo())return setTimeout(start,300);build();bsize();layout();
 cl.parentNode.insertBefore(rqr,cl.nextSibling);cl.parentNode.insertBefore(evr,rqr.nextSibling);hnt=el('p','thint','');cl.parentNode.insertBefore(hnt,evr.nextSibling);
 apply();if(pano)kick();
 /* l'entrée en scène : la ligne se dévoile de gauche à droite. Filet de sécurité : si l'apparition ne s'est pas déclenchée, on la force. */
 setTimeout(function(){if(!cl.classList.contains('in'))cl.classList.add('in')},2600);
 var t0=0;(function rv(now){if(cl.classList.contains('in')){if(!t0)t0=now;var CH=cl.dataset.ouvr==='chrono'&&!pano,u=cla((now-t0-350)/(CH?3900:2100));rev=CH?u:1-Math.pow(1-u,3);if(CH&&built){OPX=u<1&&!hov?Sc[0]+(Sc[K]-Sc[0])*u:null;opnTick(u)}var u2=cla((now-t0-250)/1900);intro=u2>=1?0:1-u2*u2*(3-2*u2);fil.classList.toggle('rv',rev>.9);if(!raf){place()}}else intro=1;if(rev<1||intro>0)requestAnimationFrame(rv);else if(!raf)place()})(performance.now());
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(raf){cancelAnimationFrame(raf);raf=0}if(built)clear();if(geo()){bsize();layout();apply();if(pano)kick()}},440)});
 var n=0,iv=setInterval(function(){var x=E[12]?E[12].offsetLeft:0;if(G[12]&&Math.abs(x-G[12].x)>.5&&!pres&&geo())layout();if(++n>12)clearInterval(iv)},700)}
/* le grossissement se règle avant la mise en page de la frise, à chaque changement de fenêtre */
addEventListener('resize',function(){zfit()},true);
ui();apply();
if(document.fonts&&document.fonts.load)['300 31px "Cormorant Garamond"','500 12px "Cormorant Garamond"','italic 43px Baskervville','italic 43px "Bodoni Moda"','300 32px "Josefin Sans"','400 12px "Josefin Sans"','400 38px Archivo','300 40px Outfit'].forEach(function(f){try{document.fonts.load(f)}catch(e){}});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){setTimeout(start,400)});else setTimeout(start,800);
/* diagnostic discret (Alt + Maj + D) : l'état du fond, écrit dans la ligne des crédits */
addEventListener('keydown',function(e){if(!(e.altKey&&e.shiftKey&&(e.code==='KeyD')))return;var c=document.querySelector('.cred');if(!c)return;var d=c.querySelector('.dg')||c.appendChild(el('span','dg'));d.textContent=' · fond '+O.fond+' '+KW+'×'+KH+' · toiles '+skd.width+'×'+skd.height+' et '+sks.width+'×'+sks.height+' · dpr '+dpr.toFixed(2)+' ('+DP0+') · zoom '+ZM.toFixed(3)+' · points '+DGN+' en '+Math.round(DGT)+' ms · constellations '+CN.length+' · erreur '+(DGE||'aucune')+' · observateur '+DGI+' · étoiles '+(window.CIELF?window.CIELF.ST.length/3:'absentes')});
window.__tps=function(){return {vr:VR,vrt:+VRT.toFixed(3),atd:ATD,raf:raf,O:O,TL:TL,era:era,amp:amp,Wc:Wc,w:w,B:B,Sc:Sc,pano:pano,pin:pin,auto:!!auto,demo:!!demo,curY:curY,low:LOW,rev:rev,sp:sp,zm:ZM,near:nearI,ht:HT,foc:FOC,gf:GFO,sp:SPN,hov:hov,xd:XD.map(function(v){return Math.round(v)}),fx:fil._x,ry:G.map(function(g){return g.rx==null?null:[Math.round(g.rx),Math.round(g.ry)]}),lit:LIT,capi:CAPI,cons:{n:CN.length,best:cbest&&cbest.n,lab:clab,la:+claA.toFixed(2),vis:CN.filter(function(c){return c.a>.05}).map(function(c){return c.k})}}};
})();
