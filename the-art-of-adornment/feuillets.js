/* The Art of Adornment · les feuillets : quatre pages à part, ouvertes depuis le pied de page, qui partagent ce script et feuillets.css.
   La page est dite par <html data-pg="…"> : index (l'Index), mentions (Mentions légales), confidentialite (Confidentialité), credits (Crédits des images).
   · L'Index : « il faudrait une page INDEX accessible à partir d'un lien dans le pied de page » (Laura-Rachel, 28 décembre 2026). Tout ce que la revue range par nom, par ordre
     alphabétique : les essais (perspectives-<langue>.txt), les mots de l'Encyclopédie et les pierres du Lexique (lexique/lexique.json). Rien n'est recopié ici : un essai, un mot
     ou une pierre ajoutés à la revue entrent d'eux-mêmes dans l'Index. L'Encyclopédie et le Lexique sont écrits en français : leurs entrées le restent dans les quatre langues.
   · Les pages légales : « il faut aussi des informations légales » (29 décembre 2026). Les faits qu'elles énoncent ont été vérifiés dans le code le 29 décembre 2026 : aucun cookie,
     aucune mesure d'audience ; dans le navigateur, la langue et des réglages d'affichage ; l'hébergeur est GitHub ; des caractères viennent de Google Fonts.
     ÉDITEUR : la page Mentions légales ne nomme personne tant que Laura-Rachel n'a pas dit qui elle doit nommer (article 1-1 de la loi du 21 juin 2004).
   La langue est celle choisie sur la revue (taoa-lang). Anglais, italien et chinois : traductions de Claude, à relire. */
(function () {
  'use strict';
  var H = document.documentElement, PG = H.getAttribute('data-pg') || 'index', M = document.querySelector('main'), DOM = 'adornment.art', MAJ = { mentions: [2026, 12, 29], confidentialite: [2026, 12, 29], credits: [2026, 12, 30], ventes: [2027, 1, 1] };
  var RUB = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  var TX = {
    fr: { une: 'À la une', t: { index: 'Index', mentions: 'Mentions légales', confidentialite: 'Confidentialité', credits: 'Crédits des images' },
      ix: ['Les {e} essais, les {m} mots de l’Encyclopédie et les {p} pierres du Lexique, par ordre alphabétique.', ['Tout', 'Essais', 'Mots de l’Encyclopédie', 'Pierres'], ['essai', 'mot', 'pierre'], 'Les essais', 'L’Index n’a pas pu être chargé. Rechargez la page.'],
      rub: ['Héritage vivant', 'Gemmes', 'Marchés', 'Maisons', 'Homo adornatus'], maj: 'Dernière mise à jour : {d}',
      mentions: ['Qui publie cette revue, qui l’héberge, et ce que l’on peut en reprendre.', [
        ['Éditeur', ['<em>The Art of Adornment</em> est une revue en ligne, publiée à titre non professionnel. Comme le permet l’article 1-1 de la loi du 21 juin 2004 pour la confiance dans l’économie numérique, l’identité de son éditeur est connue de l’hébergeur du site.', 'Pour écrire à la rédaction : {ed}.']],
        ['Hébergement', ['GitHub, Inc.<br>88 Colin P. Kelly Jr. Street<br>San Francisco, CA 94107, États-Unis<br>github.com']],
        ['Droits d’auteur', ['Les textes de la revue sont protégés par le droit d’auteur et ne peuvent être reproduits sans autorisation. Les courtes citations sont libres, à condition de nommer la revue et le titre de l’essai.', 'Pour toute autre reprise : {pr}.']],
        ['Images', ['Les œuvres reproduites et leurs sources sont décrites à la page <a href="../credits/">Crédits des images</a>.']],
        ['Signaler une erreur', ['Une erreur, une attribution à corriger, un contenu à signaler : {ed}.']]]],
      confidentialite: ['Ce que le site enregistre, et ce qu’il ne fait pas.', [
        ['Ni cookie ni mesure d’audience', ['Ce site ne dépose aucun cookie, ne mesure pas son audience et ne contient ni publicité ni traceur.']],
        ['Dans votre navigateur', ['Pour votre confort, le site garde en mémoire dans votre navigateur, et nulle part ailleurs, la langue choisie et quelques réglages d’affichage. Ces informations ne sont transmises à personne ; elles s’effacent depuis les réglages de votre navigateur.']],
        ['Hébergement et services tiers', ['Les pages sont servies par GitHub Pages : comme tout hébergeur, GitHub reçoit l’adresse IP de chaque visiteur et peut la conserver dans ses journaux techniques.', 'Certains caractères typographiques sont chargés depuis Google Fonts, qui reçoit alors cette même adresse. Les liens de partage vers LinkedIn et X ne transmettent rien tant que vous ne les suivez pas.']],
        ['Vos messages', ['Si vous écrivez à la revue, votre adresse et votre message ne servent qu’à vous répondre ; ils ne sont ni cédés ni utilisés à d’autres fins.', 'Vous pouvez en demander la communication, la correction ou l’effacement à {ed} et, en cas de difficulté, saisir la CNIL (cnil.fr).']]]],
      credits: ['D’où viennent les œuvres reproduites dans la revue.', [
        ['Les œuvres', ['La plupart des œuvres reproduites appartiennent aux collections du Metropolitan Museum of Art, New York, qui les met en libre accès (programme Open Access, licence Creative Commons Zero). Les autres viennent des collections nommées dans leur légende.', 'Dans <em>Le Fil des âges</em>, sauf mention contraire, les œuvres viennent du Metropolitan Museum of Art et de la Smithsonian Institution, à Washington (Cooper Hewitt, Smithsonian American Art Museum, National Museum of Asian Art, National Museum of Natural History), qui les mettent en libre accès sous licence Creative Commons Zero.']],
        ['Les légendes', ['Chaque image porte sa légende : l’auteur, le titre, la date et la collection qui conserve l’œuvre. Sauf mention contraire dans la légende, les œuvres reproduites sont dans le domaine public.', 'Quelques photographies viennent de Wikimedia Commons, sous licence Creative Commons : leur légende nomme alors le photographe et la licence.']],
        ['Les caractères', ['La revue est composée en Libre Caslon Display, EB Garamond et Outfit, trois caractères publiés sous licence libre (SIL Open Font License).']],
        ['Corriger un crédit', ['Pour signaler une attribution inexacte ou demander le retrait d’une image : {pr}.']]]] },
    en: { une: 'Front page', t: { index: 'Index', mentions: 'Legal notice', confidentialite: 'Privacy', credits: 'Image credits' },
      ix: ['The {e} essays, the {m} words of the Encyclopaedia and the {p} stones of the Lexicon, in alphabetical order. The Encyclopaedia and the Lexicon are written in French.', ['All', 'Essays', 'Words of the Encyclopaedia', 'Stones'], ['essay', 'word', 'stone'], 'The essays', 'The Index could not be loaded. Please reload the page.'],
      rub: ['Living Heritage', 'Gems', 'Markets', 'Maisons', 'Homo adornatus'], maj: 'Last updated: {d}',
      mentions: ['Who publishes this review, who hosts it, and what may be reused.', [
        ['Publisher', ['<em>The Art of Adornment</em> is an online review, published on a non-professional basis. As permitted by article 1-1 of the French law of 21 June 2004 on confidence in the digital economy, the identity of its publisher is known to the host of the site.', 'To write to the editorial team: {ed}.']],
        ['Hosting', ['GitHub, Inc.<br>88 Colin P. Kelly Jr. Street<br>San Francisco, CA 94107, United States<br>github.com']],
        ['Copyright', ['The texts of the review are protected by copyright and may not be reproduced without permission. Short quotations are free, provided the review and the title of the essay are named.', 'For any other use: {pr}.']],
        ['Images', ['The works reproduced and their sources are described on the <a href="../credits/">Image credits</a> page.']],
        ['Reporting an error', ['An error, an attribution to correct, content to report: {ed}.']]]],
      confidentialite: ['What the site records, and what it does not do.', [
        ['No cookies, no audience measurement', ['This site sets no cookies, does not measure its audience and contains neither advertising nor trackers.']],
        ['In your browser', ['For your convenience, the site keeps in your browser, and nowhere else, the language you chose and a few display settings. This information is sent to no one; you can erase it from your browser settings.']],
        ['Hosting and third-party services', ['The pages are served by GitHub Pages: like any host, GitHub receives each visitor’s IP address and may keep it in its technical logs.', 'Some typefaces are loaded from Google Fonts, which then receives the same address. The sharing links to LinkedIn and X transmit nothing until you follow them.']],
        ['Your messages', ['If you write to the review, your address and your message are used only to answer you; they are neither passed on nor used for any other purpose.', 'You may ask to see, correct or erase them at {ed} and, if a difficulty remains, contact the French data protection authority, the CNIL (cnil.fr).']]]],
      credits: ['Where the works reproduced in the review come from.', [
        ['The works', ['Most of the works reproduced belong to the collections of The Metropolitan Museum of Art, New York, which makes them freely available (Open Access programme, Creative Commons Zero licence). The others come from the collections named in their captions.', 'In <em>The Thread of Ages</em>, unless stated otherwise, the works come from The Metropolitan Museum of Art and from the Smithsonian Institution, Washington (Cooper Hewitt, Smithsonian American Art Museum, National Museum of Asian Art, National Museum of Natural History), which make them freely available under a Creative Commons Zero licence.']],
        ['The captions', ['Each image carries its caption: the maker, the title, the date and the collection that holds the work. Unless the caption says otherwise, the works reproduced are in the public domain.', 'A few photographs come from Wikimedia Commons under a Creative Commons licence: their caption then names the photographer and the licence.']],
        ['The typefaces', ['The review is set in Libre Caslon Display, EB Garamond and Outfit, three typefaces published under a free licence (SIL Open Font License).']],
        ['Correcting a credit', ['To report an inaccurate attribution or ask for an image to be removed: {pr}.']]]] },
    it: { une: 'Prima pagina', t: { index: 'Indice', mentions: 'Note legali', confidentialite: 'Privacy', credits: 'Crediti delle immagini' },
      ix: ['I {e} saggi, le {m} voci dell’Enciclopedia e le {p} pietre del Lessico, in ordine alfabetico. L’Enciclopedia e il Lessico sono scritti in francese.', ['Tutto', 'Saggi', 'Voci dell’Enciclopedia', 'Pietre'], ['saggio', 'voce', 'pietra'], 'I saggi', 'Non è stato possibile caricare l’Indice. Ricaricate la pagina.'],
      rub: ['Patrimonio vivente', 'Gemme', 'Mercati', 'Maison', 'Homo adornatus'], maj: 'Ultimo aggiornamento: {d}',
      mentions: ['Chi pubblica questa rivista, chi la ospita e che cosa se ne può riprendere.', [
        ['Editore', ['<em>The Art of Adornment</em> è una rivista online, pubblicata a titolo non professionale. Come consente l’articolo 1-1 della legge francese del 21 giugno 2004 per la fiducia nell’economia digitale, l’identità del suo editore è nota all’hosting provider del sito.', 'Per scrivere alla redazione: {ed}.']],
        ['Hosting', ['GitHub, Inc.<br>88 Colin P. Kelly Jr. Street<br>San Francisco, CA 94107, Stati Uniti<br>github.com']],
        ['Diritto d’autore', ['I testi della rivista sono protetti dal diritto d’autore e non possono essere riprodotti senza autorizzazione. Le brevi citazioni sono libere, purché si indichino la rivista e il titolo del saggio.', 'Per ogni altro uso: {pr}.']],
        ['Immagini', ['Le opere riprodotte e le loro fonti sono descritte nella pagina <a href="../credits/">Crediti delle immagini</a>.']],
        ['Segnalare un errore', ['Un errore, un’attribuzione da correggere, un contenuto da segnalare: {ed}.']]]],
      confidentialite: ['Che cosa il sito registra, e che cosa non fa.', [
        ['Né cookie né misurazione del pubblico', ['Questo sito non installa alcun cookie, non misura il proprio pubblico e non contiene né pubblicità né tracciatori.']],
        ['Nel vostro browser', ['Per comodità di lettura, il sito conserva nel vostro browser, e in nessun altro luogo, la lingua scelta e alcune impostazioni di visualizzazione. Queste informazioni non sono trasmesse a nessuno; si cancellano dalle impostazioni del browser.']],
        ['Hosting e servizi di terzi', ['Le pagine sono servite da GitHub Pages: come ogni hosting provider, GitHub riceve l’indirizzo IP di ciascun visitatore e può conservarlo nei propri registri tecnici.', 'Alcuni caratteri tipografici sono caricati da Google Fonts, che riceve allora lo stesso indirizzo. I link di condivisione verso LinkedIn e X non trasmettono nulla finché non li seguite.']],
        ['I vostri messaggi', ['Se scrivete alla rivista, il vostro indirizzo e il vostro messaggio servono soltanto a rispondervi; non sono ceduti né utilizzati per altri fini.', 'Potete chiederne la comunicazione, la rettifica o la cancellazione a {ed} e, in caso di difficoltà, rivolgervi all’autorità francese per la protezione dei dati, la CNIL (cnil.fr).']]]],
      credits: ['Da dove provengono le opere riprodotte nella rivista.', [
        ['Le opere', ['La maggior parte delle opere riprodotte appartiene alle collezioni del Metropolitan Museum of Art di New York, che le rende liberamente accessibili (programma Open Access, licenza Creative Commons Zero). Le altre provengono dalle collezioni indicate nelle rispettive didascalie.', 'Nel <em>Filo delle età</em>, salvo diversa indicazione, le opere provengono dal Metropolitan Museum of Art e dalla Smithsonian Institution di Washington (Cooper Hewitt, Smithsonian American Art Museum, National Museum of Asian Art, National Museum of Natural History), che le rendono liberamente accessibili con licenza Creative Commons Zero.']],
        ['Le didascalie', ['Ogni immagine ha la sua didascalia: l’autore, il titolo, la data e la collezione che conserva l’opera. Salvo diversa indicazione nella didascalia, le opere riprodotte sono di pubblico dominio.', 'Alcune fotografie provengono da Wikimedia Commons, con licenza Creative Commons: la didascalia indica allora il fotografo e la licenza.']],
        ['I caratteri', ['La rivista è composta in Libre Caslon Display, EB Garamond e Outfit, tre caratteri pubblicati con licenza libera (SIL Open Font License).']],
        ['Correggere un credito', ['Per segnalare un’attribuzione inesatta o chiedere la rimozione di un’immagine: {pr}.']]]] },
    zh: { une: '头版', t: { index: '索引', mentions: '法律声明', confidentialite: '隐私', credits: '图片来源' },
      ix: ['{e} 篇文章，以及按字母顺序排列的 {m} 个百科词条与 {p} 种宝石。百科与宝石词汇以法文撰写。', ['全部', '文章', '百科词条', '宝石'], ['文章', '词条', '宝石'], '文章', '索引未能载入，请刷新页面。'],
      rub: ['活态传承', '宝石', '市场', '世家', '人与饰'], maj: '最后更新：{d}',
      mentions: ['本刊由谁出版、由谁托管，以及哪些内容可以引用。', [
        ['出版者', ['The Art of Adornment 是一份非职业性质的网络刊物。依照法国2004年6月21日《数字经济信任法》第1-1条，出版者的身份已告知本站的托管服务商。', '致信编辑部：{ed}。']],
        ['托管', ['GitHub, Inc.<br>88 Colin P. Kelly Jr. Street<br>San Francisco, CA 94107，美国<br>github.com']],
        ['著作权', ['本刊文字受著作权保护，未经许可不得转载。简短引用无需许可，但须注明本刊名称与文章标题。', '其他用途请联系：{pr}。']],
        ['图片', ['所用作品及其来源见<a href="../credits/">“图片来源”</a>页。']],
        ['报告错误', ['如有错误、署名需更正或内容需反映，请致信：{ed}。']]]],
      confidentialite: ['本站记录什么，不做什么。', [
        ['不使用 Cookie，不统计访问量', ['本站不设置任何 Cookie，不统计访问量，也不含广告或追踪器。']],
        ['在您的浏览器中', ['为方便阅读，本站仅在您的浏览器中保存所选语言和少量显示设置，不存于他处。这些信息不会传给任何人；您可在浏览器设置中清除。']],
        ['托管与第三方服务', ['网页由 GitHub Pages 提供：与所有托管服务商一样，GitHub 会接收每位访问者的 IP 地址，并可能保存在技术日志中。', '部分字体从 Google Fonts 加载，Google 因此也会接收该地址。指向 LinkedIn 和 X 的分享链接，在您点击之前不传送任何信息。']],
        ['您的来信', ['如您致信本刊，您的地址与来信内容仅用于回复，不会转交他人或另作他用。', '您可致信 {ed} 要求查阅、更正或删除；如仍有争议，可向法国数据保护机构 CNIL（cnil.fr）申诉。']]]],
      credits: ['本刊所用作品的来源。', [
        ['作品', ['本刊所用作品大多来自纽约大都会艺术博物馆的馆藏，该馆以开放获取（Open Access，CC0 许可）的方式提供。其余作品来自各图注所列的藏品机构。', '《时光之线》中的作品，除另有注明外，均来自大都会艺术博物馆与华盛顿的史密森学会（Cooper Hewitt、Smithsonian American Art Museum、National Museum of Asian Art、National Museum of Natural History），并以 CC0 许可开放获取。']],
        ['图注', ['每幅图片均有图注：作者、标题、年代与收藏机构。除图注另有说明者外，所用作品均属公有领域。', '少数照片来自维基共享资源（Wikimedia Commons），采用知识共享（Creative Commons）许可，其图注注明摄影者与许可。']],
        ['字体', ['本刊使用 Libre Caslon Display、EB Garamond 与 Outfit 三种字体，均以开放许可（SIL Open Font License）发布。']],
        ['更正署名', ['如需指出署名有误或要求撤下图片，请致信：{pr}。']]]] }
  };
  var l = '', filtre = 0, LX = null, ES = {}, tour = 0;
  try { l = localStorage.getItem('taoa-lang') || ''; } catch (e) {}
  if (!TX[l]) { l = (navigator.language || 'en').slice(0, 2).toLowerCase(); if (!TX[l]) l = 'en'; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  /* la vente (votre-compte/vente.js) : une fois le vendeur nommé, l'éditeur, la confidentialité et les conditions de vente le disent */
  var VT = window.TAOA_VENTE || {}, CV = {
    fr: { t: "Conditions de vente", p: ["Ce que comprend l’abonnement, comment il se règle et comment il prend fin.", [["Vendeur", ["{vendeur}", "Service des abonnés : {ed}."]], ["Objet", ["L’abonnement soutient la publication de <em>The Art of Adornment</em>. Il donne droit à une lettre envoyée par e-mail à chaque nouvelle parution. Les essais restent en lecture libre pour tous les lecteurs."]], ["Tarifs", ["50 € par an ou 5 € par mois. Le tarif étudiant est fixé à 25 € par an, sur présentation d’un justificatif en cours de validité. Les prix s’entendent toutes taxes comprises.", "Un changement de tarif ne s’applique qu’à l’échéance suivante, après information par e-mail."]], ["Commande et paiement", ["Le paiement s’effectue par carte bancaire sur la page sécurisée de Stripe. La revue ne reçoit ni ne conserve aucun numéro de carte. L’abonnement commence au jour du paiement, confirmé par e-mail."]], ["Durée et renouvellement", ["L’abonnement est conclu pour un mois ou pour un an, selon la formule choisie, puis renouvelé automatiquement pour la même durée.", "Pour la formule annuelle, un e-mail envoyé entre trois mois et un mois avant l’échéance rappelle la date limite et la possibilité de ne pas renouveler."]], ["Résiliation", ["L’abonnement se résilie en ligne, sans frais et à tout moment, depuis la page <a href=\"../votre-compte/\">Votre compte</a>, par le lien « Résilier votre contrat ». La résiliation prend effet au terme de la période réglée."]], ["Droit de rétractation", ["L’abonné dispose de quatorze jours à compter de la souscription pour renoncer au contrat, sans motif et sans frais, par le lien « Renoncer au contrat ici » de la page <a href=\"../votre-compte/\">Votre compte</a> ou par un message adressé à {ed}.", "Un accusé de réception est envoyé par e-mail. La somme versée est remboursée en totalité dans les quatorze jours, par le moyen de paiement utilisé.", "Modèle de déclaration : « Je renonce à mon abonnement à <em>The Art of Adornment</em>, souscrit le (date). Nom, adresse e-mail de l’abonnement, date. »"]], ["Garantie et réclamations", ["Le vendeur répond de la conformité du service dans les conditions prévues par le Code de la consommation. Toute réclamation est adressée à {ed}.", "À défaut de solution, l’abonné peut saisir gratuitement le médiateur de la consommation : {mediateur}."]], ["Données personnelles", ["Les données nécessaires à l’abonnement sont décrites à la page <a href=\"../confidentialite/\">Confidentialité</a>."]], ["Droit applicable", ["Le contrat est régi par le droit français. Le consommateur conserve la protection des dispositions impératives de son pays de résidence et peut saisir la juridiction de son domicile."]]]], ed: ["Éditeur", "<em>The Art of Adornment</em> est une revue en ligne éditée par :", "Direction de la publication : ", "Téléphone : ", "TVA : ", "Pour écrire à la rédaction : {ed}."], cf: ["Votre abonnement", ["Le paiement est assuré par Stripe, qui reçoit votre nom, votre adresse e-mail et les données de votre carte. La revue a seulement accès à votre nom, à votre adresse, à la formule choisie et aux factures.", "Ces données servent à exécuter l’abonnement, à envoyer les lettres et à tenir la comptabilité. Les factures sont conservées dix ans, comme la loi l’impose."]] },
    en: { t: "Terms of sale", p: ["What the subscription includes, how it is paid for and how it ends.", [["Seller", ["{vendeur}", "Subscriber service: {ed}."]], ["Purpose", ["The subscription supports the publication of <em>The Art of Adornment</em>. It includes a letter sent by email with each new publication. The essays remain free to read for all."]], ["Prices", ["€50 per year or €5 per month. The student rate is €25 per year, on presentation of valid proof of enrolment. Prices include all taxes.", "A change of price applies only from the next renewal, after notice by email."]], ["Order and payment", ["Payment is made by bank card on Stripe’s secure page. The review neither receives nor keeps any card number. The subscription begins on the day of payment, confirmed by email."]], ["Term and renewal", ["The subscription runs for one month or one year, according to the plan chosen, and then renews automatically for the same period.", "For the annual plan, an email sent between three months and one month before renewal states the deadline and the option not to renew."]], ["Cancellation", ["The subscription can be cancelled online, free of charge and at any time, from the <a href=\"../votre-compte/\">Your account</a> page, through the link “Cancel your contract”. Cancellation takes effect at the end of the period paid for."]], ["Right of withdrawal", ["Subscribers have fourteen days from the date of subscription to withdraw from the contract, without reason or charge, through the link “Withdraw from contract here” on the <a href=\"../votre-compte/\">Your account</a> page or by writing to {ed}.", "An acknowledgement is sent by email. The full amount is refunded within fourteen days, by the means of payment used.", "Model statement: “I withdraw from my subscription to <em>The Art of Adornment</em>, taken out on (date). Name, email address of the subscription, date.”"]], ["Guarantee and complaints", ["The seller is liable for the conformity of the service under the French Consumer Code. Complaints should be sent to {ed}.", "Failing a solution, the subscriber may refer the matter free of charge to the consumer mediator: {mediateur}."]], ["Personal data", ["The data required for the subscription are described on the <a href=\"../confidentialite/\">Privacy</a> page."]], ["Governing law", ["The contract is governed by French law. Consumers keep the protection of the mandatory provisions of their country of residence and may bring proceedings before the courts of their domicile."]]]], ed: ["Publisher", "<em>The Art of Adornment</em> is an online review published by:", "Publication director: ", "Telephone: ", "VAT: ", "To write to the editorial team: {ed}."], cf: ["Your subscription", ["Payment is handled by Stripe, which receives your name, email address and card details. The review has access only to your name, address, chosen plan and invoices.", "These data are used to provide the subscription, send the letters and keep accounts. Invoices are kept for ten years, as French law requires."]] },
    it: { t: "Condizioni di vendita", p: ["Che cosa comprende l’abbonamento, come si paga e come si conclude.", [["Venditore", ["{vendeur}", "Servizio abbonati: {ed}."]], ["Oggetto", ["L’abbonamento sostiene la pubblicazione di <em>The Art of Adornment</em>. Dà diritto a una lettera inviata per e-mail a ogni nuova pubblicazione. I saggi restano in libera lettura per tutti."]], ["Prezzi", ["50 € all’anno o 5 € al mese. La tariffa per studenti è di 25 € all’anno, su presentazione di un documento d’iscrizione valido. I prezzi si intendono comprensivi di tutte le imposte.", "Una variazione di prezzo si applica soltanto dalla scadenza successiva, previa comunicazione per e-mail."]], ["Ordine e pagamento", ["Il pagamento avviene con carta bancaria sulla pagina sicura di Stripe. La rivista non riceve né conserva alcun numero di carta. L’abbonamento decorre dal giorno del pagamento, confermato per e-mail."]], ["Durata e rinnovo", ["L’abbonamento è concluso per un mese o per un anno, secondo la formula scelta, poi rinnovato automaticamente per la stessa durata.", "Per la formula annuale, un’e-mail inviata tra tre mesi e un mese prima della scadenza ricorda il termine e la possibilità di non rinnovare."]], ["Disdetta", ["L’abbonamento si disdice online, senza spese e in qualsiasi momento, dalla pagina <a href=\"../votre-compte/\">Il tuo account</a>, con il link «Disdire il contratto». La disdetta ha effetto al termine del periodo pagato."]], ["Diritto di recesso", ["L’abbonato dispone di quattordici giorni dalla sottoscrizione per recedere dal contratto, senza motivo e senza spese, con il link «Recedere dal contratto qui» della pagina <a href=\"../votre-compte/\">Il tuo account</a> o scrivendo a {ed}.", "Una conferma di ricezione è inviata per e-mail. La somma versata è rimborsata per intero entro quattordici giorni, con il mezzo di pagamento utilizzato.", "Modello di dichiarazione: «Recedo dal mio abbonamento a <em>The Art of Adornment</em>, sottoscritto il (data). Nome, indirizzo e-mail dell’abbonamento, data.»"]], ["Garanzia e reclami", ["Il venditore risponde della conformità del servizio alle condizioni previste dal Codice del consumo francese. I reclami vanno indirizzati a {ed}.", "In mancanza di soluzione, l’abbonato può rivolgersi gratuitamente al mediatore del consumo: {mediateur}."]], ["Dati personali", ["I dati necessari all’abbonamento sono descritti nella pagina <a href=\"../confidentialite/\">Privacy</a>."]], ["Legge applicabile", ["Il contratto è regolato dal diritto francese. Il consumatore conserva la protezione delle norme imperative del proprio paese di residenza e può adire il giudice del proprio domicilio."]]]], ed: ["Editore", "<em>The Art of Adornment</em> è una rivista online edita da:", "Direttore della pubblicazione: ", "Telefono: ", "IVA: ", "Per scrivere alla redazione: {ed}."], cf: ["Il vostro abbonamento", ["Il pagamento è gestito da Stripe, che riceve il nome, l’indirizzo e-mail e i dati della carta. La rivista ha accesso soltanto al nome, all’indirizzo, alla formula scelta e alle fatture.", "Questi dati servono a fornire l’abbonamento, a inviare le lettere e a tenere la contabilità. Le fatture sono conservate dieci anni, come impone la legge francese."]] },
    zh: { t: "销售条款", p: ["订阅的内容、付款方式与终止方式。", [["销售方", ["{vendeur}", "订阅服务：{ed}。"]], ["订阅内容", ["订阅用于支持 The Art of Adornment 的出版。每有新文章发表，订阅者将收到一封电子邮件通讯。所有文章仍向全体读者免费开放。"]], ["价格", ["每年 50 欧元，或每月 5 欧元。学生价格为每年 25 欧元，须出示有效的在读证明。价格含税。", "价格如有变动，将先以电子邮件告知，并自下一次续订起适用。"]], ["订购与付款", ["以银行卡在 Stripe 的安全页面上付款。本刊不接收也不保存任何卡号。订阅自付款之日起生效，并以电子邮件确认。"]], ["期限与续订", ["订阅期限依所选方案为一个月或一年，期满后按相同期限自动续订。", "年度订阅到期前三个月至一个月之间，将以电子邮件告知截止日期及不再续订的权利。"]], ["解除", ["订阅者可随时通过<a href=\"../votre-compte/\">“我的账户”</a>页的“解除合同”链接在线免费解除订阅，于已付费期限届满时生效。"]], ["撤回权", ["订阅者可在订阅之日起十四天内撤回合同，无须说明理由，亦无须支付费用。请使用<a href=\"../votre-compte/\">“我的账户”</a>页的“在此撤回合同”链接，或致信 {ed}。", "本刊将以电子邮件确认收到，并在十四天内以原付款方式全额退款。", "声明范例：“本人撤回于（日期）对 The Art of Adornment 的订阅。姓名、订阅所用电子邮箱、日期。”"]], ["保障与投诉", ["销售方依照法国《消费法典》对服务的相符性负责。投诉请致信 {ed}。", "如未能解决，订阅者可免费向消费调解机构申诉：{mediateur}。"]], ["个人资料", ["订阅所需的资料见<a href=\"../confidentialite/\">“隐私”</a>页。"]], ["适用法律", ["本合同适用法国法律。消费者仍受其居住国强制性规定的保护，并可向其住所地法院提起诉讼。"]]]], ed: ["出版者", "The Art of Adornment 是一份网络刊物，出版者：", "出版负责人：", "电话：", "增值税号：", "致信编辑部：{ed}。"], cf: ["您的订阅", ["付款由 Stripe 处理，Stripe 会接收您的姓名、电子邮箱与银行卡资料。本刊仅可查看您的姓名、地址、所选方案与发票。", "这些资料用于提供订阅、寄送通讯与记账。依法国法律，发票须保存十年。"]] }
  };
  var LV = { fr: ['<em>The Art of Adornment</em> est une revue en ligne. L’identité et les coordonnées de son éditeur figurent à la page', '.'], en: ['<em>The Art of Adornment</em> is an online review. The identity and contact details of its publisher are given on the page', '.'], it: ['<em>The Art of Adornment</em> è una rivista online. L’identità e i recapiti dell’editore sono indicati nella pagina', '.'], zh: ['The Art of Adornment 是一份网络刊物。出版者的身份与联系方式载于', '页面。'] };
  Object.keys(CV).forEach(function (k) {
    var c = CV[k], t = TX[k], e = c.ed, id = [VT.nom, VT.adresse, VT.siren && 'Siren ' + VT.siren, VT.tva && e[4] + VT.tva, VT.telephone && e[3] + VT.telephone, VT.directeur && e[2] + VT.directeur].filter(Boolean).map(esc).join('<br>');
    t.t.ventes = c.t; t.ventes = JSON.parse(JSON.stringify(c.p).replace('{vendeur}', function () { return JSON.stringify(id).slice(1, -1); }).replace('{mediateur}', function () { return JSON.stringify(esc(VT.mediateur)).slice(1, -1); }));
    if (!VT.nom) return;
    /* l'identité du vendeur ne paraît que dans les conditions de vente ; les mentions légales renvoient à cette page */
    t.mentions[1][0] = [e[0], [LV[k][0] + ' <a href="../conditions-de-vente/">' + c.t + '</a>' + LV[k][1], e[5]]];
    t.confidentialite[1].splice(3, 0, c.cf);
  });
  function mel(n) { var a = n + '@' + DOM; return '<a href="mailto:' + a + '">' + a + '</a>'; }
  /* les espaces fines du français, comme dans le reste de la revue */
  function ty(s) { return l === 'fr' ? s.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : s; }

  /* ───────── l'Index ───────── */
  function sansAccent(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae'); }
  function slug(s) { return sansAccent(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  /* l'ordre alphabétique ignore l'article qui ouvre un titre, dans la langue de ce titre */
  var ART = { fr: /^(?:(?:les|le|la|une|un|des)\s+|l[’'])/, en: /^(?:the|an|a)\s+/, it: /^(?:(?:gli|il|lo|la|le|i|una|uno|un)\s+|(?:l|un)[’'])/ };
  function cle(n, lang) { var s = sansAccent(n).replace(/[«»"“”]/g, '').trim(), a = ART[lang]; if (a && a.test(s) && s.replace(a, '').length > 1) s = s.replace(a, ''); return s.replace(/[^a-z0-9\u3400-\u9fff ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function essais(lang) {
    if (ES[lang]) return Promise.resolve(ES[lang]);
    return fetch('../perspectives-' + lang + '.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var e = [], s = '', r = '';
      t.split('\n').forEach(function (x) { var m; if ((m = x.match(/^=== *([a-z0-9-]+)/))) { s = m[1]; r = ''; } else if (s && (m = x.match(/^rubric: *(\S+)/))) r = m[1]; else if (s && r && (m = x.match(/^title: *(.+)/))) { e.push([s, m[1].trim(), r]); s = ''; } });
      return (ES[lang] = e);
    });
  }
  function lexique() { return LX ? Promise.resolve(LX) : fetch('../lexique/lexique.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) { return (LX = d); }); }
  function entrees(E, D) {
    var t = TX[l], u = t.ix[2], o = [];
    E.forEach(function (e) { var k = cle(e[1], l), i = RUB.indexOf(e[2]); o.push({ n: e[1], t: 0, s: u[0] + ' · ' + (i < 0 ? '' : t.rub[i]), h: '../' + e[0], k: k, L: l === 'zh' ? '' : (k.charAt(0) || '').toUpperCase() }); });
    (D.mots || []).forEach(function (m) { var k = cle(m.n, 'fr'); o.push({ n: m.n, t: 1, s: u[1] + ' · ' + m.f, h: '../lexique/#mot-' + slug(m.n), k: k, L: k.charAt(0).toUpperCase(), fr: 1 }); });
    (D.registre || []).forEach(function (p) { var k = cle(p[0], 'fr'); o.push({ n: p[0], t: 2, s: u[2] + ' · ' + p[1], h: '../lexique/pierres/#pierre-' + slug(p[0]), k: k, L: k.charAt(0).toUpperCase(), fr: 1 }); });
    return o.sort(function (a, b) { return a.L === b.L ? a.k.localeCompare(b.k, 'fr') : !a.L ? -1 : !b.L ? 1 : a.L < b.L ? -1 : 1; });
  }
  function liste(o) {
    var t = TX[l], vus = {}, h = '', az = '', cur = null, A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    o.forEach(function (e) {
      if (filtre && e.t !== filtre - 1) return;
      if (e.L !== cur) { if (cur !== null) h += '</section>'; cur = e.L; vus[cur] = 1; h += '<section id="ix-' + (cur || '0') + '"><h2' + (cur ? '' : ' lang="' + H.lang + '"') + '>' + (cur || esc(t.ix[3])) + '</h2>'; }
      h += '<a class="ix-e" href="' + esc(e.h) + '"' + (e.fr && l !== 'fr' ? ' lang="fr"' : '') + '><b>' + esc(ty(e.n)) + '</b>\u2002<i>' + esc(e.s) + '</i></a>';
    });
    if (cur !== null) h += '</section>';
    A.forEach(function (c) { az += vus[c] ? '<a href="#ix-' + c + '">' + c + '</a>' : '<span aria-hidden="true">' + c + '</span>'; });
    M.querySelector('.ix-g').innerHTML = h; M.querySelector('.ix-az').innerHTML = az;
    [].forEach.call(M.querySelectorAll('.ix-f button'), function (b, i) { b.setAttribute('aria-pressed', i === filtre ? 'true' : 'false'); });
  }
  function index() {
    var t = TX[l], moi = ++tour, lang = l;
    M.innerHTML = '<section class="ix"><h1 class="ix-t">' + t.t.index + '</h1><p class="ix-i"></p>' +
      '<div class="ix-b"><div class="ix-f" role="group" aria-label="' + t.t.index + '">' + t.ix[1].map(function (x, i) { return '<button type="button" data-f="' + i + '">' + x + '</button>'; }).join('') + '</div><div class="ix-az" lang="fr"></div></div>' +
      '<div class="ix-g"></div></section>';
    Promise.all([essais(lang), lexique()]).then(function (r) {
      if (moi !== tour) return; var o = entrees(r[0], r[1]);
      M.querySelector('.ix-i').textContent = ty(t.ix[0].replace('{e}', r[0].length).replace('{m}', (r[1].mots || []).length).replace('{p}', (r[1].registre || []).length));
      M.querySelector('.ix-f').onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; filtre = +b.dataset.f; liste(o); };
      liste(o); vise();
    }).catch(function () { if (moi === tour) M.querySelector('.ix-g').innerHTML = '<p class="ix-v">' + t.ix[4] + '</p>'; });
  }

  /* ───────── les pages légales ───────── */
  function jour() { var j = MAJ[PG] || MAJ.mentions, d = new Date(Date.UTC(j[0], j[1] - 1, j[2], 12)); try { return new Intl.DateTimeFormat({ fr: 'fr-FR', en: 'en-GB', it: 'it-IT', zh: 'zh-CN' }[l], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d); } catch (e) { return j[2] + '/' + j[1] + '/' + j[0]; } }
  function legale() {
    var t = TX[l], p = t[PG];
    function txt(s) { return ty(s).replace('{ed}', mel('editorial')).replace('{pr}', mel('press')); }
    M.innerHTML = '<section class="lx"><h1 class="lx-t">' + t.t[PG] + '</h1><p class="lx-i">' + ty(p[0]) + '</p><div class="lx-s">' +
      p[1].map(function (s) { return '<div><h2>' + s[0] + '</h2><div>' + s[1].map(function (x) { return '<p>' + txt(x) + '</p>'; }).join('') + '</div></div>'; }).join('') +
      '</div><p class="lx-d">' + ty(t.maj.replace('{d}', jour())) + '</p></section>';
  }

  /* la rétractation en ligne (Code de la consommation, L. 221-21 et D. 221-5) : déclaration, relecture, « Confirmer la rétractation », accusé de réception par e-mail.
     VT.retrait : adresse du service qui reçoit la déclaration et envoie l'accusé (POST nom, email, formule, date, langue, declaration, envoi). Vide : la page n'existe pas et « Votre compte » ouvre un e-mail. */
  var RT = {
    fr: { t: 'Rétractation', i: 'Renoncer à l’abonnement dans les quatorze jours qui suivent la souscription, sans motif et sans frais.', a: 'Votre déclaration', n: 'Nom et prénom', e: 'Adresse e-mail de l’abonnement', en: 'L’accusé de réception est envoyé à cette adresse.', f: 'Formule', F: ['Annuelle, 50 €', 'Mensuelle, 5 €', 'Étudiante, 25 €'], d: 'Date de souscription (facultatif)', s: 'Continuer', b: 'Relire et confirmer', x: 'Je renonce à mon abonnement à The Art of Adornment.', c: 'Confirmer la rétractation', m: 'Modifier', w: 'Envoi en cours', o: 'Rétractation enregistrée', q: 'Déclaration envoyée le {d}. Un accusé de réception part à l’adresse {e}. La somme versée est remboursée dans les quatorze jours, par le moyen de paiement utilisé.', k: 'L’envoi n’a pas abouti. Vérifiez la connexion et recommencez, ou écrivez à {ed} : votre message a la même valeur.' },
    en: { t: 'Withdrawal', i: 'Withdraw from the subscription within fourteen days of subscribing, without reason and free of charge.', a: 'Your statement', n: 'Full name', e: 'Email address of the subscription', en: 'The acknowledgement of receipt is sent to this address.', f: 'Plan', F: ['Annual, €50', 'Monthly, €5', 'Student, €25'], d: 'Date of subscription (optional)', s: 'Continue', b: 'Review and confirm', x: 'I withdraw from my subscription to The Art of Adornment.', c: 'Confirm withdrawal', m: 'Edit', w: 'Sending', o: 'Withdrawal recorded', q: 'Statement sent on {d}. An acknowledgement of receipt is on its way to {e}. The amount paid is refunded within fourteen days, by the means of payment used.', k: 'The statement could not be sent. Check the connection and try again, or write to {ed}: your message has the same effect.' },
    it: { t: 'Recesso', i: 'Recedere dall’abbonamento entro quattordici giorni dalla sottoscrizione, senza motivazione e senza spese.', a: 'La sua dichiarazione', n: 'Nome e cognome', e: 'Indirizzo e-mail dell’abbonamento', en: 'L’avviso di ricevimento è inviato a questo indirizzo.', f: 'Formula', F: ['Annuale, 50 €', 'Mensile, 5 €', 'Studenti, 25 €'], d: 'Data di sottoscrizione (facoltativa)', s: 'Continua', b: 'Rileggere e confermare', x: 'Recedo dal mio abbonamento a The Art of Adornment.', c: 'Conferma recesso', m: 'Modifica', w: 'Invio in corso', o: 'Recesso registrato', q: 'Dichiarazione inviata il {d}. Un avviso di ricevimento è in arrivo all’indirizzo {e}. La somma versata è rimborsata entro quattordici giorni, con il mezzo di pagamento utilizzato.', k: 'L’invio non è riuscito. Verifichi la connessione e riprovi, oppure scriva a {ed}: il messaggio ha lo stesso valore.' },
    zh: { t: '撤回合同', i: '订阅后十四天内可撤回，无须说明理由，亦不收取费用。', a: '您的声明', n: '姓名', e: '订阅所用电子邮箱', en: '收讫确认将发送至此邮箱。', f: '方案', F: ['年度，50 欧元', '月度，5 欧元', '学生，25 欧元'], d: '订阅日期（选填）', s: '继续', b: '核对并确认', x: '本人撤回对 The Art of Adornment 的订阅。', c: '确认撤回', m: '修改', w: '正在发送', o: '撤回已登记', q: '声明发送时间：{d}。收讫确认将发送至 {e}。已付款项将在十四天内按原支付方式退还。', k: '发送未成功。请检查网络后重试，或致信 {ed}，效力相同。' }
  }, RD = null;
  Object.keys(RT).forEach(function (k) { TX[k].t.retrait = RT[k].t; });
  function retrait(etat) {
    var r = RT[l], D = RD || (RD = { f: 0, n: '', e: '', d: '' });
    function champ(k, lab, attr, note) { return '<label for="rt-' + k + '">' + ty(lab) + '</label><input id="rt-' + k + '" name="' + k + '" value="' + esc(D[k]) + '" ' + attr + (note ? ' aria-describedby="rt-' + k + 'n"' : '') + '>' + (note ? '<small id="rt-' + k + 'n">' + note + '</small>' : ''); }
    function quand(d) { return new Intl.DateTimeFormat({ fr: 'fr-FR', en: 'en-GB', it: 'it-IT', zh: 'zh-CN' }[l], { dateStyle: 'long', timeStyle: 'short' }).format(d); }
    var corps = etat === 2 ? '<h2 tabindex="-1">' + r.o + '</h2><div role="status"><p>' + ty(r.q).replace('{d}', quand(D.h)).replace('{e}', function () { return esc(D.e); }) + '</p></div>' :
      etat === 1 ? '<h2 tabindex="-1">' + r.b + '</h2><div><p>' + r.x + '</p><dl class="rt-r">' + [[r.n, D.n], [r.e, D.e], [r.f, r.F[D.f]], D.d && [r.d.replace(/ ?[（(].*/, ''), D.d.split('-').reverse().join('/')]].filter(Boolean).map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl><p class="rt-k" role="alert"></p><button type="button" class="rt-b" data-ok>' + r.c + '</button><button type="button" class="rt-m" data-mo>' + r.m + '</button></div>' :
      '<h2 tabindex="-1">' + r.a + '</h2><form class="rt-f">' + champ('n', r.n, 'required autocomplete="name" maxlength="120" pattern=".*\\S.*"') + champ('e', r.e, 'type="email" required autocomplete="email" maxlength="200"', r.en) + '<label for="rt-f">' + r.f + '</label><select id="rt-f" name="f">' + r.F.map(function (x, i) { return '<option value="' + i + '"' + (i === +D.f ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select>' + champ('d', r.d, 'type="date"') + '<button class="rt-b">' + r.s + '</button></form>';
    M.innerHTML = '<section class="lx"><h1 class="lx-t">' + r.t + '</h1><p class="lx-i">' + ty(r.i) + '</p><div class="lx-s"><div>' + corps + '</div></div></section>';
    var f = M.querySelector('form'), lit = function () { ['n', 'e', 'f', 'd'].forEach(function (k) { D[k] = f.elements[k].value.trim(); }); };
    D.etat = etat || 0; if (etat) M.querySelector('h2').focus({ preventScroll: true });
    if (f) { f.addEventListener('input', lit); f.addEventListener('submit', function (ev) { ev.preventDefault(); lit(); retrait(1); }); }
    if (etat !== 1) return;
    M.querySelector('[data-mo]').addEventListener('click', function () { retrait(0); M.querySelector('input').focus(); });
    M.querySelector('[data-ok]').addEventListener('click', function (ev) {
      var b = ev.currentTarget, h = new Date(); if (b.disabled) return; b.disabled = true; b.textContent = r.w;
      fetch(VT.retrait, { method: 'POST', body: new URLSearchParams({ nom: D.n, email: D.e, formule: RT.fr.F[D.f], date: D.d, langue: l, declaration: r.x, envoi: h.toISOString() }) })
        .then(function (x) { if (!x.ok) throw 0; D.h = h; retrait(2); })
        .catch(function () { b.disabled = false; b.textContent = r.c; M.querySelector('.rt-k').innerHTML = ty(r.k).replace('{ed}', mel('editorial')); });
    });
  }

  function vise() { var e = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (e) e.scrollIntoView({ block: 'start' }); }
  function page() {
    var t = TX[l]; if (!t.t[PG]) PG = 'index';
    H.lang = l === 'zh' ? 'zh-Hans' : l; document.title = t.t[PG] + ' · The Art of Adornment';
    /* la barre : la une, puis la page où l'on est, à l'encre */
    document.querySelector('.b nav').innerHTML = '<a href="../">' + t.une + '</a><a href="#" aria-current="page">' + t.t[PG] + '</a>';
    [].forEach.call(document.querySelectorAll('.lg button'), function (b) { b.setAttribute('aria-pressed', b.dataset.l === l ? 'true' : 'false'); });
    if (PG === 'index') index(); else if (PG === 'retrait') retrait(RD && RD.etat); else legale();
  }
  document.querySelector('.lg').addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b || !TX[b.dataset.l]) return; l = b.dataset.l; try { localStorage.setItem('taoa-lang', l); } catch (e) {} page(); });
  document.querySelector('.b nav').addEventListener('click', function (ev) { var a = ev.target.closest('a[aria-current]'); if (a) { ev.preventDefault(); scrollTo(0, 0); } });
  page();
})();
