/* La vente des abonnements. Tant que ces champs sont vides, rien ne se vend : « Votre compte » affiche « Ouverture prochaine ».
   Remplis, ils ouvrent les boutons de paiement et nomment le vendeur dans les mentions légales, les conditions de vente et la confidentialité.
   an, mois, etu : liens de paiement Stripe ; portail : lien du portail client Stripe ; retrait : service qui reçoit les rétractations et envoie l'accusé de réception. Ce sont des adresses publiques : ne jamais écrire ici de clé secrète. */
window.TAOA_VENTE = { an: '', mois: '', etu: '', portail: '', retrait: '', nom: '', adresse: '', telephone: '', siren: '', tva: '', directeur: '', mediateur: '' };
