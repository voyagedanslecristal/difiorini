/* La vente des abonnements. Tant que ces champs sont vides, rien ne se vend : « Votre compte » affiche « Ouverture prochaine ».
   Remplis, ils ouvrent les boutons de paiement et nomment le vendeur dans les mentions légales, les conditions de vente et la confidentialité.
   an, mois, etu : liens de paiement Stripe ; portail : lien du portail client Stripe ; retrait : service qui reçoit les rétractations et envoie l'accusé de réception. Ce sont des adresses publiques : ne jamais écrire ici de clé secrète. */
/* don : lien Stripe du versement unique, au montant choisi par le lecteur. Rempli en même temps que nom, il ouvre le soutien dans l'espace personnel (espace.js). */
window.TAOA_VENTE = { don: 'https://buy.stripe.com/5kQ7sLgs2gG7b5Ud5a6kg03', an: '', mois: '', etu: '', portail: '', retrait: '', nom: 'Laura-Rachel Dubos', adresse: '2 rue Paul Albert, 75018 Paris', telephone: '+33 6 08 27 72 27', siren: '801 275 074', tva: '', directeur: 'Laura-Rachel Dubos', mediateur: '' };
