/* The Art of Adornment · l'espace personnel des lecteurs (votre-compte/), sans compte ni serveur (2 janvier 2027).
   Données du lecteur : ../coffre.js, dans son navigateur. Essais : ../perspectives-<langue>.txt. Mots et pierres : ../lexique/lexique.json, écrits en français.
   Une vue par adresse : #accueil, #plus-tard, #collections, #collection-3, #carnet, #historique, #reglages, #recherche, #soutien, #partage-<essais>~<nom>.
   Anglais, italien et chinois : traductions de Claude, à relire. */
(function () {
  'use strict';
  const F = window.TAOA_COFFRE, H = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const main = $('main'), hors = $('#hors'), cu = $('.cu'), RK = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], MT = [25, 50, 100, 250], MAIL = 'editorial@' + 'adornment.art';
  const DON = (v => v.don && v.nom ? v.don : '')(window.TAOA_VENTE || {});
  const pl = (a, b) => n => n + ' ' + (n > 1 ? b : a);
  const TX = {
    fr: { ti: 'Votre espace', une: 'À la une', na: ['Votre espace', 'À lire plus tard', 'Collections', 'Carnet', 'Historique', 'Réglages et données'], gl: 'Lecture', rub: ['Héritage vivant', 'Gemmes', 'Marchés', 'Maisons', 'Homo adornatus'], rc: 'Rechercher', rce: 'Rechercher dans votre espace', mn: 'Menu de votre espace',
      es: pl('essai', 'essais'), pa: pl('passage', 'passages'), mi: n => n + ' min', ml: n => n + (n > 1 ? ' minutes' : ' minute') + ' de lecture', lu: n => n + ' % lu', fi: 'Terminé', re: n => 'Il reste ' + n + ' min',
      ac0: 'Vos lectures, vos collections et votre carnet, sans inscription', ac: (a, b) => a + ' à lire, ' + b + ' au carnet', rp: 'Reprendre la lecture', com: 'Commencer la lecture', po: 'Poursuivre', lir: 'Lire', rel: 'Relire', tt: 'Tout afficher', ou: 'Ouvrir le carnet',
      so: 'Soutenir la revue', sp: 'Les essais sont en accès libre. Votre versement finance la recherche, l’écriture et les droits des images.', op: 'Ouverture prochaine', sa: 'Choisir un autre montant', sm: 'Montant, en un seul versement', sl: 'Autre montant', sc: 'Continuer vers le paiement', se: 'Indiquez un montant d’au moins 5 €.', sn: 'Paiement par carte sur une page sécurisée, sans renouvellement. Aucun avantage fiscal n’est attaché à ce versement.', sw: 'Le versement sera unique, sans renouvellement. Pour être prévenu de l’ouverture :', cap: 'Petrus Christus, <i>Un orfèvre dans son atelier</i>, 1449', re2: 'Revenir à votre espace',
      v0: 'Aucun essai enregistré. « Lire plus tard », en tête de chaque essai, le range ici.', v1: 'Aucun essai dans cette vue.', dr: 'D’après vos rubriques', dr0: 'À découvrir', ch: 'Choisir les rubriques', f: ['Tous', 'À commencer', 'Commencés'], tr: 'Toutes les rubriques', o: ['Ajout récent', 'Par titre', 'Par durée'], ol: ['Rubrique', 'Classement'], sv: 'Lire plus tard', rt: 'Retirer de vos lectures',
      cs: 'Vos essais, réunis par sujet', cn: 'Créer une collection', cp: 'Nom de la collection', cc: 'Créer', c0: 'Aucune collection.', ce: 'Cette collection est vide.', ca: 'Ajouter un essai', cx: 'Prochaine lecture', ct: (a, b) => a + ' sur ' + b + (a > 1 ? ' terminés' : ' terminé'), e: 'Essais', up: 'Monter', rm: 'Retirer', ps: 'Passages gardés', pg: 'Gestion', lk: ['Partager', 'Le lien contient le nom et les titres de la collection, jamais votre carnet', 'Copier le lien'], rn: ['Nom', 'Renommer'], sx: ['Supprimer la collection', 'Les essais et votre carnet sont conservés', 'Supprimer', 'Confirmer la suppression'], pr: 'Collection partagée', pk: 'Garder cette collection', pv: 'Ce lien ne contient aucun essai de la revue.',
      ks: 'Gardé au fil de vos lectures', kt: ['Passages', 'Mots', 'Pierres'], k0: ['Aucun passage. Dans un essai, sélectionnez une phrase, puis « Garder » ou « Annoter ».', 'Aucun mot. « Garder », dans l’Encyclopédie, range un mot ici.', 'Aucune pierre. « Garder », dans le Lexique des pierres, en range une ici.'], kl: ['Ouvrir un essai', 'Ouvrir l’Encyclopédie', 'Ouvrir le Lexique des pierres'], kc: 'Copier le carnet', kn: 'Aucun résultat dans votre carnet.', na1: 'Ajouter une note', na2: 'Modifier la note', nt: 'Note', rf: 'Copier la référence', vo: 'Voir dans l’essai', en: 'Enregistrer', an: 'Annuler', ok: 'Copié', ko: 'Copie refusée par le navigateur', q: ['« ', ' », dans « ', ' », '],
      h0: 'Votre historique est vide.', h1: 'L’historique est désactivé.', hs: (a, b) => a + (a > 1 ? ' essais ouverts, ' : ' essai ouvert, ') + b + (b > 1 ? ' terminés' : ' terminé'), hv: 'Visible de vous seul.', hx: 'Effacer l’historique', au: 'Aujourd’hui', hi: 'Hier',
      r0: 'Écrivez un mot dans le champ de recherche.', r1: 'Aucun résultat.', rr: (n, x) => n + (n > 1 ? ' résultats' : ' résultat') + ' pour « ' + x + ' »', mp: 'Mots et pierres',
      g1: 'Rubriques suivies', g2: 'Confort de lecture', gt: 'Taille du texte des essais', g3: ['Petite', 'Moyenne', 'Grande'], g4: 'Vie privée', g5: ['Conserver l’historique de lecture', 'Il sert à reprendre un essai à l’endroit où vous l’avez laissé'], g6: 'Vos données', g7: 'Votre espace est gardé dans ce navigateur, sur cet appareil. Rien n’est transmis à la revue. Il disparaît si vous effacez les données du navigateur ; Safari peut aussi l’effacer après sept jours d’utilisation sans visite de la revue. Une copie permet de le conserver ou de l’ouvrir sur un autre appareil.', g8: ['Copie', 'Lectures, collections et carnet, dans un fichier', 'Télécharger'], g9: ['Reprendre une copie', 'Son contenu s’ajoute à votre espace', 'Choisir le fichier', 'Copie reprise', 'Ce fichier n’est pas une copie de votre espace'], g0: ['Effacer votre espace', 'Lectures, collections, carnet et historique, sans retour possible', 'Effacer', 'Confirmer l’effacement'], pv2: 'Confidentialité', ns: 'Votre navigateur ne permet pas d’enregistrer', no: 'Gardé dans ce navigateur.', nl: 'Vos données', er: 'Les essais n’ont pas pu être chargés. Rechargez la page.' },
    en: { ti: 'Your space', une: 'Front page', na: ['Your space', 'Read later', 'Collections', 'Notebook', 'History', 'Settings and data'], gl: 'Reading', rub: ['Living Heritage', 'Gems', 'Markets', 'Maisons', 'Homo adornatus'], rc: 'Search', rce: 'Search your space', mn: 'Your space menu',
      es: pl('essay', 'essays'), pa: pl('passage', 'passages'), mi: n => n + ' min', ml: n => n + (n > 1 ? ' minutes' : ' minute') + ' of reading', lu: n => n + '% read', fi: 'Finished', re: n => n + ' min left',
      ac0: 'Your reading, your collections and your notebook, without signing up', ac: (a, b) => a + ' to read, ' + b + ' in the notebook', rp: 'Resume reading', com: 'Start reading', po: 'Continue', lir: 'Read', rel: 'Read again', tt: 'Show all', ou: 'Open the notebook',
      so: 'Support the review', sp: 'The essays are free to read. Your contribution pays for research, writing and image rights.', op: 'Opening soon', sa: 'Choose another amount', sm: 'Amount, as a single payment', sl: 'Other amount', sc: 'Continue to payment', se: 'Enter an amount of at least €5.', sn: 'Card payment on a secure page, never renewed. This payment carries no tax benefit.', sw: 'The payment will be made once, without renewal. To be told when it opens:', cap: 'Petrus Christus, <i>A Goldsmith in his Shop</i>, 1449', re2: 'Back to your space',
      v0: 'No essay saved. “Read later”, at the head of each essay, places it here.', v1: 'No essay in this view.', dr: 'From your sections', dr0: 'To discover', ch: 'Choose sections', f: ['All', 'To start', 'Started'], tr: 'All sections', o: ['Recently added', 'By title', 'By length'], ol: ['Section', 'Order'], sv: 'Read later', rt: 'Remove from your reading',
      cs: 'Your essays, gathered by subject', cn: 'Create a collection', cp: 'Name of the collection', cc: 'Create', c0: 'No collection.', ce: 'This collection is empty.', ca: 'Add an essay', cx: 'Next to read', ct: (a, b) => a + ' of ' + b + ' finished', e: 'Essays', up: 'Move up', rm: 'Remove', ps: 'Passages kept', pg: 'Manage', lk: ['Share', 'The link holds the name and titles of the collection, never your notebook', 'Copy the link'], rn: ['Name', 'Rename'], sx: ['Delete the collection', 'The essays and your notebook are kept', 'Delete', 'Confirm deletion'], pr: 'Shared collection', pk: 'Keep this collection', pv: 'This link holds no essay from the review.',
      ks: 'Kept as you read', kt: ['Passages', 'Words', 'Stones'], k0: ['No passage. In an essay, select a sentence, then “Keep” or “Annotate”.', 'No word. “Garder”, in the Encyclopaedia, places a word here.', 'No stone. “Garder”, in the Lexicon of Stones, places one here.'], kl: ['Open an essay', 'Open the Encyclopaedia', 'Open the Lexicon of Stones'], kc: 'Copy the notebook', kn: 'Nothing found in your notebook.', na1: 'Add a note', na2: 'Edit the note', nt: 'Note', rf: 'Copy the reference', vo: 'See in the essay', en: 'Save', an: 'Cancel', ok: 'Copied', ko: 'The browser refused to copy', q: ['“', '”, in “', '”, '],
      h0: 'Your history is empty.', h1: 'History is off.', hs: (a, b) => a + (a > 1 ? ' essays opened, ' : ' essay opened, ') + b + ' finished', hv: 'Visible to you alone.', hx: 'Clear the history', au: 'Today', hi: 'Yesterday',
      r0: 'Write a word in the search field.', r1: 'Nothing found.', rr: (n, x) => n + (n > 1 ? ' results' : ' result') + ' for “' + x + '”', mp: 'Words and stones',
      g1: 'Sections followed', g2: 'Reading comfort', gt: 'Text size of the essays', g3: ['Small', 'Medium', 'Large'], g4: 'Privacy', g5: ['Keep the reading history', 'It lets you resume an essay where you left it'], g6: 'Your data', g7: 'Your space is kept in this browser, on this device. Nothing is sent to the review. It disappears if you clear the browser’s data; Safari may also erase it after seven days of use without a visit to the review. A copy lets you keep it or open it on another device.', g8: ['Copy', 'Reading, collections and notebook, in a file', 'Download'], g9: ['Restore a copy', 'Its contents are added to your space', 'Choose the file', 'Copy restored', 'This file is not a copy of your space'], g0: ['Erase your space', 'Reading, collections, notebook and history, permanently', 'Erase', 'Confirm erasure'], pv2: 'Privacy', ns: 'Your browser does not allow saving', no: 'Kept in this browser.', nl: 'Your data', er: 'The essays could not be loaded. Please reload the page.' },
    it: { ti: 'Il vostro spazio', une: 'Prima pagina', na: ['Il vostro spazio', 'Da leggere', 'Raccolte', 'Taccuino', 'Cronologia', 'Impostazioni e dati'], gl: 'Lettura', rub: ['Patrimonio vivo', 'Gemme', 'Mercati', 'Maison', 'Homo adornatus'], rc: 'Cercare', rce: 'Cercare nel vostro spazio', mn: 'Menu del vostro spazio',
      es: pl('saggio', 'saggi'), pa: pl('passo', 'passi'), mi: n => n + ' min', ml: n => n + (n > 1 ? ' minuti' : ' minuto') + ' di lettura', lu: n => n + '% letto', fi: 'Terminato', re: n => 'Ancora ' + n + ' min',
      ac0: 'Le vostre letture, le raccolte e il taccuino, senza iscrizione', ac: (a, b) => a + ' da leggere, ' + b + ' nel taccuino', rp: 'Riprendere la lettura', com: 'Cominciare la lettura', po: 'Continuare', lir: 'Leggere', rel: 'Rileggere', tt: 'Mostrare tutto', ou: 'Aprire il taccuino',
      so: 'Sostenere la rivista', sp: 'I saggi sono ad accesso libero. Il vostro versamento finanzia la ricerca, la scrittura e i diritti delle immagini.', op: 'Prossima apertura', sa: 'Scegliere un altro importo', sm: 'Importo, in un solo versamento', sl: 'Altro importo', sc: 'Continuare verso il pagamento', se: 'Indicate un importo di almeno 5 €.', sn: 'Pagamento con carta su una pagina sicura, senza rinnovo. Il versamento non dà diritto ad alcun vantaggio fiscale.', sw: 'Il versamento sarà unico, senza rinnovo. Per essere avvisati dell’apertura:', cap: 'Petrus Christus, <i>Un orefice nella sua bottega</i>, 1449', re2: 'Tornare al vostro spazio',
      v0: 'Nessun saggio salvato. «Leggere dopo», in testa a ogni saggio, lo ripone qui.', v1: 'Nessun saggio in questa vista.', dr: 'Dalle vostre rubriche', dr0: 'Da scoprire', ch: 'Scegliere le rubriche', f: ['Tutti', 'Da cominciare', 'Cominciati'], tr: 'Tutte le rubriche', o: ['Aggiunti di recente', 'Per titolo', 'Per durata'], ol: ['Rubrica', 'Ordine'], sv: 'Leggere dopo', rt: 'Togliere dalle vostre letture',
      cs: 'I vostri saggi, riuniti per tema', cn: 'Creare una raccolta', cp: 'Nome della raccolta', cc: 'Creare', c0: 'Nessuna raccolta.', ce: 'Questa raccolta è vuota.', ca: 'Aggiungere un saggio', cx: 'Prossima lettura', ct: (a, b) => a + ' su ' + b + (a > 1 ? ' terminati' : ' terminato'), e: 'Saggi', up: 'Spostare su', rm: 'Togliere', ps: 'Passi conservati', pg: 'Gestione', lk: ['Condividere', 'Il link contiene il nome e i titoli della raccolta, mai il vostro taccuino', 'Copiare il link'], rn: ['Nome', 'Rinominare'], sx: ['Eliminare la raccolta', 'I saggi e il taccuino restano', 'Eliminare', 'Confermare l’eliminazione'], pr: 'Raccolta condivisa', pk: 'Conservare questa raccolta', pv: 'Questo link non contiene alcun saggio della rivista.',
      ks: 'Conservato durante le letture', kt: ['Passi', 'Parole', 'Pietre'], k0: ['Nessun passo. In un saggio, selezionate una frase, poi «Conservare» o «Annotare».', 'Nessuna parola. «Garder», nell’Enciclopedia, ne ripone una qui.', 'Nessuna pietra. «Garder», nel Lessico delle pietre, ne ripone una qui.'], kl: ['Aprire un saggio', 'Aprire l’Enciclopedia', 'Aprire il Lessico delle pietre'], kc: 'Copiare il taccuino', kn: 'Nessun risultato nel taccuino.', na1: 'Aggiungere una nota', na2: 'Modificare la nota', nt: 'Nota', rf: 'Copiare il riferimento', vo: 'Vedere nel saggio', en: 'Salvare', an: 'Annullare', ok: 'Copiato', ko: 'Il browser ha rifiutato la copia', q: ['«', '», in «', '», '],
      h0: 'La cronologia è vuota.', h1: 'La cronologia è disattivata.', hs: (a, b) => a + (a > 1 ? ' saggi aperti, ' : ' saggio aperto, ') + b + (b > 1 ? ' terminati' : ' terminato'), hv: 'Visibile solo a voi.', hx: 'Cancellare la cronologia', au: 'Oggi', hi: 'Ieri',
      r0: 'Scrivete una parola nel campo di ricerca.', r1: 'Nessun risultato.', rr: (n, x) => n + (n > 1 ? ' risultati' : ' risultato') + ' per «' + x + '»', mp: 'Parole e pietre',
      g1: 'Rubriche seguite', g2: 'Comodità di lettura', gt: 'Dimensione del testo dei saggi', g3: ['Piccola', 'Media', 'Grande'], g4: 'Vita privata', g5: ['Conservare la cronologia di lettura', 'Permette di riprendere un saggio dove l’avete lasciato'], g6: 'I vostri dati', g7: 'Il vostro spazio è conservato in questo browser, su questo dispositivo. Nulla viene trasmesso alla rivista. Scompare se cancellate i dati del browser; anche Safari può cancellarlo dopo sette giorni di utilizzo senza una visita alla rivista. Una copia permette di conservarlo o di aprirlo su un altro dispositivo.', g8: ['Copia', 'Letture, raccolte e taccuino, in un file', 'Scaricare'], g9: ['Riprendere una copia', 'Il contenuto si aggiunge al vostro spazio', 'Scegliere il file', 'Copia ripresa', 'Questo file non è una copia del vostro spazio'], g0: ['Cancellare il vostro spazio', 'Letture, raccolte, taccuino e cronologia, in modo definitivo', 'Cancellare', 'Confermare la cancellazione'], pv2: 'Privacy', ns: 'Il browser non permette di salvare', no: 'Conservato in questo browser.', nl: 'I vostri dati', er: 'I saggi non sono stati caricati. Ricaricate la pagina.' },
    zh: { ti: '您的空间', une: '头版', na: ['您的空间', '稍后阅读', '专辑', '笔记', '阅读记录', '设置与数据'], gl: '阅读', rub: ['活态传承', '宝石', '市场', '世家', '人与饰'], rc: '搜索', rce: '在您的空间中搜索', mn: '您的空间菜单',
      es: n => n + ' 篇文章', pa: n => n + ' 段摘录', mi: n => n + ' 分钟', ml: n => '阅读约 ' + n + ' 分钟', lu: n => '已读 ' + n + '%', fi: '已读完', re: n => '还剩 ' + n + ' 分钟',
      ac0: '您的阅读、专辑与笔记，无需注册', ac: (a, b) => a + '待读，笔记中有 ' + b, rp: '继续阅读', com: '开始阅读', po: '继续', lir: '阅读', rel: '重读', tt: '查看全部', ou: '打开笔记',
      so: '支持本刊', sp: '所有文章均可免费阅读。您的款项用于研究、写作与图片版权。', op: '即将开放', sa: '选择其他金额', sm: '一次性支付的金额', sl: '其他金额', sc: '前往付款', se: '请填写至少 5 欧元的金额。', sn: '在安全页面以银行卡支付，不会自动续费。此款项不享有任何税务优惠。', sw: '仅支付一次，不会续费。如需在开放时获得通知：', cap: '彼得鲁斯·克里斯图斯，<i>《作坊中的金匠》</i>，1449', re2: '返回您的空间',
      v0: '尚未保存文章。每篇文章开头的“稍后阅读”会将其存放于此。', v1: '此处没有文章。', dr: '来自您关注的栏目', dr0: '值得一读', ch: '选择栏目', f: ['全部', '未开始', '已开始'], tr: '全部栏目', o: ['最近添加', '按标题', '按时长'], ol: ['栏目', '排序'], sv: '稍后阅读', rt: '从阅读中移除',
      cs: '按主题汇集您的文章', cn: '创建专辑', cp: '专辑名称', cc: '创建', c0: '尚无专辑。', ce: '此专辑为空。', ca: '添加文章', cx: '下一篇', ct: (a, b) => '共 ' + b + ' 篇，已读完 ' + a + ' 篇', e: '文章', up: '上移', rm: '移除', ps: '收藏的摘录', pg: '管理', lk: ['分享', '链接只包含专辑名称与文章标题，不含您的笔记', '复制链接'], rn: ['名称', '重命名'], sx: ['删除专辑', '文章与笔记将保留', '删除', '确认删除'], pr: '他人分享的专辑', pk: '保存此专辑', pv: '此链接不包含本刊文章。',
      ks: '阅读途中的收藏', kt: ['摘录', '词条', '宝石'], k0: ['尚无摘录。在文章中选中一句话，再点“收藏”或“批注”。', '尚无词条。百科中的“Garder”会将词条存放于此。', '尚无宝石。宝石词汇中的“Garder”会将其存放于此。'], kl: ['打开一篇文章', '打开百科', '打开宝石词汇'], kc: '复制笔记', kn: '笔记中没有结果。', na1: '添加批注', na2: '修改批注', nt: '批注', rf: '复制出处', vo: '在文中查看', en: '保存', an: '取消', ok: '已复制', ko: '浏览器拒绝复制', q: ['“', '”，载于“', '”，'],
      h0: '阅读记录为空。', h1: '阅读记录已关闭。', hs: (a, b) => '打开过 ' + a + ' 篇，读完 ' + b + ' 篇', hv: '仅您可见。', hx: '清除阅读记录', au: '今天', hi: '昨天',
      r0: '请在搜索栏中输入词语。', r1: '没有结果。', rr: (n, x) => '“' + x + '”：' + n + ' 个结果', mp: '词条与宝石',
      g1: '关注的栏目', g2: '阅读舒适度', gt: '文章字号', g3: ['小', '中', '大'], g4: '隐私', g5: ['保留阅读记录', '用于从上次停下的地方继续阅读'], g6: '您的数据', g7: '您的空间保存在此设备的浏览器中，不会传送给本刊。清除浏览器数据后即会消失；若连续使用 Safari 七天而未访问本刊，Safari 也可能将其清除。您可以保存一份副本，或在其他设备上打开。', g8: ['副本', '阅读、专辑与笔记，存为一个文件', '下载'], g9: ['恢复副本', '其内容将并入您的空间', '选择文件', '副本已恢复', '此文件不是您的空间副本'], g0: ['清除您的空间', '阅读、专辑、笔记与记录，无法恢复', '清除', '确认清除'], pv2: '隐私', ns: '您的浏览器不允许保存', no: '保存在此浏览器中。', nl: '您的数据', er: '文章未能载入，请刷新页面。' }
  };
  let l = '', T, A = {}, LX = null, O, h0 = '', cf = { o: 0, q: '', t: '' }, on = 0, rq = '', don = { m: 50, l: false };
  const LOC = { fr: 'fr-FR', en: 'en-GB', it: 'it-IT', zh: 'zh-CN' };

  /* ---------- outils ---------- */
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ty = t => { t = String(t).replace(/'/g, '’'); return l === 'fr' ? t.replace(/ ([:;?!»%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : t; };
  const X = t => esc(ty(t)), md = t => X(t).replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*([^*]+)\*/g, '<i>$1</i>').replace(/\b([IVX]+)e\b/g, '$1<sup>e</sup>');
  const pj = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/’/g, "'"), slug = s => pj(s).replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const copier = t => navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject();
  const adr = s => location.origin + location.pathname.replace(/votre-compte\/.*$/, '') + s;
  const ordre = () => Object.keys(A), pc = s => O.p[s] ? O.p[s].c : 0, ids = a => a.filter(s => A[s]), pas = () => ids(ordre()).filter(s => !O.l.includes(s) && !pc(s));

  /* ---------- pièces ---------- */
  const hd = (t, p) => `<div class="hd"><h1 tabindex="-1">${t}</h1>${p ? `<p>${X(p)}</p>` : ''}</div>`, b = (t, c, a = '') => `<section class="bl"><div class="tt"><h2>${t}</h2>${a}</div>${c}</section>`;
  const ln = (t, h) => `<a class="ac" href="#${h}">${t}</a>`, du = s => pc(s) === 100 ? T.fi : pc(s) ? X(T.lu(pc(s))) : T.mi(A[s].m);
  /* ?p= : l'adresse que 404.html donne à la une ; elle la remet aussitôt au propre */
  const li = (s, c, a = '') => `<a href="../?p=/${s}" data-es="${s}"${a}>${c}</a>`, im = (s, g) => `<img src="../${g ? 'grand' : 'met'}-${s}.jpg" width="1400" height="933" alt="" decoding="async"${g ? '' : ' loading="lazy"'}>`, MU = ' tabindex="-1" aria-hidden="true"';
  const av = s => pc(s) ? `<span class="av"><i style="width:${pc(s)}%"></i></span>` : '';
  const sig = o => `<svg width="13" height="17" viewBox="0 0 13 17" fill="${o ? 'currentColor' : 'none'}" stroke="currentColor" aria-hidden="true"><path d="M1 1h11v14.5L6.5 11 1 15.500z"/></svg>`;
  const sv = s => { const o = O.l.includes(s); return `<button type="button" class="sg" data-sv="${s}" aria-pressed="${o}" aria-label="${esc((o ? T.rt : T.sv) + ' : ' + A[s].n)}">${sig(o)}</button>`; };
  const ca = s => `<article class="k">${li(s, im(s) + av(s) + `<h3>${A[s].t}</h3>`)}<p>${A[s].r}<span>${du(s)}</span></p>${sv(s)}</article>`;
  const rk = s => `<div class="rk">${li(s, im(s) + `<div><h3>${A[s].t}</h3><small>${A[s].r}, ${T.mi(A[s].m)}</small></div>`)}${sv(s)}</div>`;
  const lh = (s, x = '') => `<div class="lh">${li(s, im(s) + av(s), MU)}${li(s, `<h3>${A[s].t}</h3><em>${A[s].d}</em><small>${A[s].r}<span>${du(s)}</span></small>`)}${x}</div>`;
  const une = (s, k, p, w, bt) => `<article class="une">${li(s, im(s, 1), MU)}<div><span class="ru">${k}</span><h2>${A[s].t}</h2><em>${A[s].d}</em><p>${A[s].r}<span>${p}</span></p><div class="av"><i style="width:${w}%"></i></div>${li(s, bt, ' class="bt"')}</div></article>`;
  const se = (id, o, v, lab) => `<select class="ch" id="${id}" aria-label="${lab}">${o.map(x => `<option value="${x[0]}"${x[0] === v ? ' selected' : ''}>${x[1]}</option>`).join('')}</select>`;
  const ong = (o, v) => `<div class="on">${o.map((x, i) => `<button type="button" data-on="${i}" aria-pressed="${i === v}">${x}</button>`).join('')}</div>`;
  const sw = (k, t, p, o) => `<div class="r s"><span>${t}<small>${p}</small></span><button type="button" class="sw" role="switch" data-sw="${k}" aria-checked="${!!o}" aria-label="${esc(t)}"></button></div>`;
  const r = (x, a) => `<div class="r"><span>${x[0]}</span><span>${x[1]}</span>${a}</div>`, vi = t => `<p class="vi">${X(t)}</p>`, g3 = a => a.length ? `<div class="g3">${a.map(ca).join('')}</div>` : '';
  const pq = p => `<blockquote class="pq">${X(p.t)}<cite>${A[p.s].t}</cite></blockquote>`, cv = a => `<span class="cv">${[0, 1, 2].map(i => a[i] ? im(a[i]) : '<i></i>').join('')}</span>`;
  const lg = x => `<article class="mt"><a href="${x.u}"${x.i ? '' : ' class="nu2"'}>${x.i ? `<img src="${x.i}" alt="" loading="lazy">` : ''}<div><h3 lang="fr">${esc(x.n)}</h3><small lang="fr">${esc(x.f)}</small><p lang="fr">${md(x.t)}</p></div></a><button type="button" class="ac" data-rm="${x.k}:${x.s}">${T.rm}</button></article>`;
  const mx = () => DON ? `<div class="mx">${MT.map(m => `<button type="button" data-dn="${m}">${m}\u00a0€</button>`).join('')}</div><button type="button" class="lb" data-dn="l">${T.sa}</button>` : `<span class="op">${T.op}</span>`;
  const sm = () => `<section class="ex"><img src="../grand-trust.jpg" width="1400" height="933" alt="" loading="lazy"><div><h2>${T.so}</h2><p>${T.sp}</p>${mx()}</div></section>`;
  /* les mots et les pierres gardés, dans l'ordre où ils l'ont été, le dernier d'abord */
  const lex = k => LX ? F.mots(k).map(s => LX[k][s]).filter(Boolean).reverse() : [];

  /* ---------- vues ---------- */
  const jour = d => { const n = new Date(), x = new Date(d), z = a => new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime(), e = Math.round((z(n) - z(x)) / 864e5); return e <= 0 ? T.au : e === 1 ? T.hi : new Intl.DateTimeFormat(LOC[l], Object.assign({ day: 'numeric', month: 'long' }, x.getFullYear() === n.getFullYear() ? {} : { year: 'numeric' })).format(x); };
  const hist = () => ids(Object.keys(O.p)).filter(s => O.p[s].d).sort((a, z) => O.p[z].d - O.p[a].d);
  const nomC = c => X(c.n), col = id => O.k.find(c => c.id === +id);
  const V = {
    accueil() {
      const h = hist(), s = h.find(x => pc(x) < 100) || h[0] || ids(O.l)[0] || ordre()[0], L = ids(O.l), P = O.c.filter(p => A[p.s]), c = pc(s), d = pas().filter(x => x !== s), v = d.filter(x => O.r.includes(A[x].k)), su = v.concat(d.filter(x => !v.includes(x))).slice(0, 4), pi = lex('pierres')[0] || lex('mots')[0];
      const gauche = su.length ? b(v.length ? T.dr : T.dr0, su.map(rk).join(''), ln(T.ch, 'reglages')) : '', droite = b(T.na[3], (P[0] ? pq(P[0]) : '') + (pi ? `<div class="ca">${lg(pi)}</div>` : '') || vi(T.k0[0]), ln(T.ou, 'carnet'));
      return hd(T.ti, L.length || P.length ? T.ac(T.es(L.length), T.pa(P.length)) : T.ac0) + une(s, h.length ? T.rp : T.com, c === 100 ? T.fi : c ? T.re(Math.max(1, Math.ceil(A[s].m * (100 - c) / 100))) : T.mi(A[s].m), c, c === 100 ? T.rel : c ? T.po : T.lir) + sm() +
        b(T.na[1], L.length ? `<div class="g3 g4">${L.slice(0, 4).map(ca).join('')}</div>` : vi(T.v0), L.length ? ln(T.tt, 'plus-tard') : '') + (gauche ? `<div class="d1">${gauche}${droite}</div>` : droite) + `<p class="no2">${X(T.no)} ${ln(T.nl, 'reglages')}</p>`;
    },
    'plus-tard'() { const L = ids(O.l); return hd(T.na[1], L.length ? T.es(L.length) + (l === 'zh' ? '，' : ', ') + T.ml(L.reduce((a, s) => a + A[s].m, 0)) : '') + (L.length ? `<div class="ou">${ong(T.f, cf.o)}<div class="ot">${se('fr', [['', T.tr], ...RK.map((k, i) => [k, T.rub[i]])], cf.q, T.ol[0])}${se('tr', [['', T.o[0]], ['t', T.o[1]], ['m', T.o[2]]], cf.t, T.ol[1])}</div></div>` : '') + '<div id="li"></div>'; },
    collections: () => hd(T.na[2], T.cs) + (O.k.length ? `<div class="g3 co3">${O.k.map(c => `<a class="k" href="#collection-${c.id}">${cv(ids(c.l))}<h3>${nomC(c)}</h3><p>${X(T.es(ids(c.l).length))}</p></a>`).join('')}</div>` : vi(T.c0)) + `<form class="nv" id="nc"><label for="nn">${T.cn}</label><div><input class="ch" id="nn" placeholder="${esc(T.cp)}" maxlength="60" autocomplete="off"><button class="bt">${T.cc}</button></div></form>`,
    collection(id) {
      const c = col(id); if (!c) return V.collections(); const L = ids(c.l), q = ordre().filter(s => !L.includes(s)), nx = L.find(s => pc(s) < 100) || L[0], P = O.c.filter(p => L.includes(p.s)), t = L.filter(s => pc(s) === 100).length;
      return `<a class="rt" href="#collections">← ${T.na[2]}</a>` + hd(nomC(c), L.length ? T.es(L.length) + (l === 'zh' ? '，' : ', ') + T.ml(L.reduce((a, s) => a + A[s].m, 0)) : '') + (L.length ? une(nx, T.cx, X(T.ct(t, L.length)), Math.round(L.reduce((a, s) => a + pc(s), 0) / L.length), pc(nx) === 100 ? T.rel : pc(nx) ? T.po : T.lir) : '') +
        b(T.e, (L.map((s, i) => lh(s, `<div class="ge">${i ? `<button type="button" class="ac" data-up="${s}">${T.up}</button>` : ''}<button type="button" class="ac" data-cr="${s}">${T.rm}</button></div>`)).join('') || vi(T.ce)) + (q.length ? `<div class="aj">${se('ce', [['', T.ca], ...q.map(s => [s, esc(A[s].n)])], '', T.ca)}</div>` : '')) +
        (P.length ? b(T.ps, P.map(pq).join(''), ln(T.ou, 'carnet')) : '') +
        b(T.pg, r([T.rn[0], nomC(c)], `<button type="button" class="ac" data-rn>${T.rn[1]}</button>`) + (L.length ? r(T.lk, `<button type="button" class="ac" data-cp="${esc(adr('votre-compte/#partage-' + L.join(',') + '~' + encodeURIComponent(c.n)))}">${T.lk[2]}</button>`) : '') + r(T.sx, `<button type="button" class="ac" data-2="${esc(T.sx[3])}" data-cs>${T.sx[2]}</button>`));
    },
    partage(x) {
      const i = x.indexOf('~'), L = ids((i < 0 ? x : x.slice(0, i)).split(',')); let n = ''; try { n = decodeURIComponent(i < 0 ? '' : x.slice(i + 1)).slice(0, 60); } catch (e) {} n = n.trim() || T.pr;
      return L.length ? hd(X(n), T.pr + (l === 'zh' ? '，' : ', ') + T.es(L.length)) + L.map(s => lh(s, sv(s))).join('') + `<button type="button" class="bt pk" data-pk="${esc(L.join(','))}" data-n="${esc(n)}">${T.pk}</button>` : hd(T.pr) + vi(T.pv);
    },
    carnet: () => hd(T.na[3], T.ks) + `<div class="ou">${ong([O.c.filter(p => A[p.s]).length, F.mots('mots').length, F.mots('pierres').length].map((n, i) => `${T.kt[i]} (${n})`), on)}<div class="ot"><input class="ch" type="search" id="cq" autocomplete="off" aria-label="${esc(T.rc)}" placeholder="${esc(T.rc)}"><button type="button" class="bt c" data-cp="*">${T.kc}</button></div></div><div id="li"></div>`,
    historique() { const h = hist(), j = [...new Set(h.map(s => jour(O.p[s].d)))]; return hd(T.na[4], h.length ? T.hs(h.length, h.filter(s => pc(s) === 100).length) : '') + (h.length ? j.map(d => `<section class="jr"><h2>${d}</h2><div>${h.filter(s => jour(O.p[s].d) === d).map(s => lh(s, sv(s))).join('')}</div></section>`).join('') + `<p class="no2">${X(T.hv)} <button type="button" class="ac" data-eh>${T.hx}</button></p>` : vi(O.h === false ? T.h1 : T.h0) + (O.h === false ? `<p class="no2">${ln(T.na[5], 'reglages')}</p>` : g3(pas().slice(0, 3)))); },
    recherche() {
      const q = pj(rq), f = t => pj(t).includes(q), e = q ? ordre().filter(k => f([A[k].n, A[k].d, A[k].r, A[k].x].join(' '))) : [], p = q ? O.c.filter(x => A[x.s] && f(x.t + ' ' + x.n)) : [], m = q ? [...lex('mots'), ...lex('pierres')].filter(x => f(x.n + ' ' + x.t)) : [], n = e.length + p.length + m.length;
      return hd(T.rc, q ? T.rr(n, rq) : '') + (n ? (e.length ? b(T.e, e.map(k => lh(k, sv(k))).join('')) : '') + (p.length ? b(T.kt[0], p.map(pq).join('')) : '') + (m.length ? b(T.mp, `<div class="mts">${m.map(lg).join('')}</div>`) : '') : vi(q ? T.r1 : T.r0));
    },
    reglages: () => hd(T.na[5]) + b(T.g1, `<div class="g3 rb">${RK.map((k, i) => { const s = k === 'heritage' ? 'art-deco-india' : ordre().find(x => A[x].k === k && x !== 'trust'); return `<label class="k">${s ? im(s) : ''}<span><input type="checkbox" name="ru" value="${k}"${O.r.includes(k) ? ' checked' : ''}>${T.rub[i]}</span></label>`; }).join('')}</div>`) +
      b(T.g2, `<div class="cf2"><div class="tl" role="group" aria-label="${esc(T.gt)}">${[-1, 0, 1].map((n, i) => `<button type="button" data-tl="${n}" aria-pressed="${O.t === n}">${T.g3[i]}</button>`).join('')}</div><p id="tx0" data-t="${O.t}">${A.rarity ? A.rarity.p : ''}</p></div>`) +
      b(T.g4, sw('h', T.g5[0], T.g5[1], O.h !== false)) + b(T.g6, `<p class="no">${X(T.g7)} <a class="ac" href="../confidentialite/">${T.pv2}</a></p>` + r(T.g8, `<button type="button" class="ac" data-dl>${T.g8[2]}</button>`) + r(T.g9, `<label class="ac">${T.g9[2]}<input type="file" id="fc" accept=".json,application/json"></label>`) + r(T.g0, `<button type="button" class="ac" data-2="${esc(T.g0[3])}" data-ef>${T.g0[2]}</button>`)),
    soutien: () => `<div class="sp"><figure><img src="../grand-trust.jpg" width="1400" height="933" alt=""></figure><div><h1 tabindex="-1">${T.so}</h1><p class="sl">${T.sp}</p>` + (DON ?
      `<form id="don" novalidate><fieldset class="mo"><legend>${T.sm}</legend>${MT.map(x => `<label class="ra"><input type="radio" name="mt" value="${x}"${don.m === x && !don.l ? ' checked' : ''}><b>${x}\u00a0€</b></label>`).join('')}<label class="ra au"><input type="radio" name="mt" value="l"${don.l ? ' checked' : ''}><b>${T.sl}</b><input class="ch" id="ml" type="text" inputmode="numeric" aria-label="${esc(T.sl)} (€)"><span>€</span></label></fieldset><div class="er" role="alert" hidden>${X(T.se)}</div><button class="bt gr">${T.sc}</button><p class="no2">${X(T.sn)}</p></form>` :
      `<p class="op">${T.op}</p><p class="no2">${X(T.sw)} <a class="ac" href="mailto:${MAIL}">${MAIL}</a></p>`) + `<p class="rv"><a class="ac" href="#accueil">${T.re2}</a></p><small>${T.cap}</small></div></div>`
  };
  const lit = h => { const m = h.match(/^(collection|partage)-(.+)$/); return m ? [m[1], m[2]] : [V[h] && h !== 'collection' && h !== 'partage' ? h : 'accueil', '']; };

  /* ---------- les listes filtrées ---------- */
  function liste() {
    const k = lit(h0)[0], z = $('#li'); if (!z) return;
    if (k === 'plus-tard') { const L = ids(O.l); let x = L.filter(s => (!cf.q || A[s].k === cf.q) && (!cf.o || (cf.o === 2) === !!pc(s))); if (cf.t === 't') x.sort((a, y) => A[a].n.localeCompare(A[y].n, LOC[l])); if (cf.t === 'm') x.sort((a, y) => A[a].m - A[y].m); z.innerHTML = x.length ? g3(x) : L.length ? vi(T.v1) : vi(T.v0) + g3(pas().slice(0, 3)); }
    if (k === 'carnet') {
      const q = pj($('#cq').value.trim()), f = t => pj(t).includes(q); let h = '', n = 0; $('.ou .bt').hidden = !O.c.length || on > 0; 
      if (!on) { const P = O.c.map((p, i) => ({ p, i })).filter(x => A[x.p.s]); n = P.length; [...new Set(P.map(x => x.p.s))].forEach(s => { const c = P.filter(x => x.p.s === s && f(x.p.t + ' ' + x.p.n + ' ' + A[s].n)).map(({ p, i }) => `<article class="ps"><blockquote lang="${p.l}">${X(p.t)}</blockquote>${p.n ? `<p class="nt">${X(p.n)}</p>` : ''}<div><button type="button" class="ac" data-no="${i}">${p.n ? T.na2 : T.na1}</button>${p.l === l ? `<a class="ac" href="../?p=/${s}" data-es="${s}" data-ph="${i}">${T.vo}</a>` : ''}<button type="button" class="ac" data-cp="${esc(cite(p))}">${T.rf}</button><button type="button" class="ac" data-rp="${i}">${T.rm}</button></div></article>`).join(''); if (c) h += `<section class="pg">${li(s, im(s) + `<h3>${A[s].t}</h3><small>${A[s].r}</small>`)}<div>${c}</div></section>`; }); }
      else { const x = lex(on === 1 ? 'mots' : 'pierres'); n = x.length; h = x.filter(y => f(y.n + ' ' + y.t)).map(lg).join(''); if (h) h = `<div class="mts">${h}</div>`; }
      z.innerHTML = h || (n ? vi(T.kn) : vi(T.k0[on]) + `<a class="bt c" href="../${['', 'lexique/', 'lexique/pierres/'][on]}">${T.kl[on]}</a>`);
    }
  }
  const cite = p => ty(T.q[0] + p.t + T.q[1] + A[p.s].n + T.q[2]) + 'The Art of Adornment, ' + adr(p.s);

  /* ---------- la page ---------- */
  function va(garde) {
    let h = location.hash.slice(1); try { h = h || 'accueil'; } catch (e) {} const [v, id] = lit(h), seul = v === 'soutien', avant = h0; h0 = h; O = F.lire();
    const ou = document.activeElement, cl = garde && ou && main.contains(ou) ? ['data-sv', 'data-tl', 'data-sw', 'data-up', 'data-cr'].map(a => ou.hasAttribute(a) && `[${a}="${ou.getAttribute(a)}"]`).find(Boolean) : '';
    $('#espace').hidden = seul; hors.hidden = !seul; cu.setAttribute('aria-expanded', 'false'); (seul ? hors : main).innerHTML = V[v](id); (seul ? main : hors).innerHTML = '';
    const a = v === 'collection' || v === 'partage' ? 'collections' : v; $('span', cu).textContent = v === 'recherche' ? T.rc : T.na[VU.indexOf(a)] || T.ti;
    $$('.rail li a').forEach(x => x.hash === '#' + a ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')); liste();
    const t = $(seul ? '#hors h1' : 'main h1'); document.title = (t ? t.textContent + ' · ' : '') + 'The Art of Adornment';
    if (garde) { const c = cl && $(cl, main); if (c) c.focus({ preventScroll: true }); return; } if (avant && t) t.focus({ preventScroll: true }); scrollTo(0, 0);
  }
  const VU = ['accueil', 'plus-tard', 'collections', 'carnet', 'historique', 'reglages'], re = () => va(1);
  /* un enregistrement refusé par le navigateur (fenêtre privée, mémoire pleine) se dit */
  const fait = ok => { if (ok === false || ok === null || ok === 0) { let z = $('.al'); if (!z) { z = document.createElement('p'); z.className = 'al'; z.setAttribute('role', 'alert'); document.body.append(z); } z.textContent = T.ns; clearTimeout(z._t); z._t = setTimeout(() => z.remove(), 4000); } return ok; };
  const dit = (x, t) => { const s = document.createElement('span'); s.className = 'ok'; s.setAttribute('role', 'status'); s.textContent = t; x.replaceWith(s); setTimeout(() => { if (s.isConnected) s.replaceWith(x); }, 2400); };
  function champ(w, lab, val, ok, max) { const f = document.createElement('form'); f.className = 'ed'; f.innerHTML = `<input class="ch" autocomplete="off" maxlength="${max}" aria-label="${esc(lab)}"><button class="bt">${T.en}</button><button type="button" class="bt c">${T.an}</button>`; w.replaceWith(f); const i = f.firstChild; i.value = val; i.focus(); f.lastChild.onclick = () => re(); f.onkeydown = e => { if (e.key === 'Escape') re(); }; f.onsubmit = e => { e.preventDefault(); ok(i.value.trim()); }; }
  const coll = f => { const id = +lit(h0)[1]; fait(F.geste(o => { const c = o.k.find(x => x.id === id); if (c) f(c, o); })); };
  function partir(s, i) { const z = O.p[s], x = i !== undefined ? { s, t: O.c[i].t } : z && z.c > 3 && z.c < 100 ? { s, i: z.i } : null; try { x ? sessionStorage.setItem('taoa-reprise', JSON.stringify(x)) : sessionStorage.removeItem('taoa-reprise'); } catch (e) {} }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-es]'); if (a) return partir(a.dataset.es, a.dataset.ph); const x = e.target.closest('button'); if (!x) return; const d = x.dataset;
    if (d.l && x.closest('.lg')) return langue(d.l);
    if (d['2'] && !x._2) { x._2 = 1; const t = x.textContent; x.textContent = d['2']; x.classList.add('sr'); setTimeout(() => { if (x.isConnected) { x._2 = 0; x.textContent = t; x.classList.remove('sr'); } }, 5000); return; }
    if (d.sv) fait(F.bascule(d.sv));
    else if (d.on) { if (h0 === 'plus-tard') cf.o = +d.on; else on = +d.on; $$('.on button').forEach(y => y.setAttribute('aria-pressed', y === x)); liste(); }
    else if (d.cr) coll(c => { c.l = c.l.filter(s => s !== d.cr); });
    else if (d.up) coll(c => { const i = c.l.indexOf(d.up); if (i > 0) c.l.splice(i - 1, 0, ...c.l.splice(i, 1)); });
    else if ('rn' in d) { const w = x.closest('.r'), c = col(lit(h0)[1]); champ(w, T.rn[0], c.n, v => v ? coll(k => { k.n = v; }) : re(), 60); }
    else if ('cs' in d) { const id = +lit(h0)[1]; location.hash = 'collections'; fait(F.ecrire(o => { o.k = o.k.filter(c => c.id !== id); })); }
    else if (d.pk) { const id = F.nouvelle(d.n, d.pk.split(',')); if (fait(id)) location.hash = 'collection-' + id; }
    else if (d.cp) copier(d.cp === '*' ? O.c.filter(p => A[p.s]).map(p => cite(p) + (p.n ? '\n' + p.n : '')).join('\n\n') : d.cp).then(() => dit(x, T.ok), () => dit(x, T.ko));
    else if (d.rp) { const p = O.c[+d.rp]; fait(F.ecrire(o => { o.c = o.c.filter(c => c.s !== p.s || c.t !== p.t); })); }
    else if (d.no) { const p = O.c[+d.no]; champ(x.parentElement, T.nt, p.n, v => fait(F.ecrire(o => { const c = o.c.find(c => c.s === p.s && c.t === p.t); if (c) c.n = v; })), 1000); }
    else if (d.rm) { const [k, s] = d.rm.split(':'); fait(F.motsMet(k, F.mots(k).filter(y => y !== s))); }
    else if ('eh' in d) fait(F.ecrire(o => { o.p = {}; }));
    else if (d.sw) { const o = x.getAttribute('aria-checked') !== 'true'; fait(F.ecrire(z => { z.h = o; if (!o) z.p = {}; })); }
    else if (d.tl) fait(F.ecrire(o => { o.t = +d.tl; }));
    else if (d.dn) { don = { l: d.dn === 'l', m: +d.dn || 50 }; location.hash = 'soutien'; if (don.l) setTimeout(() => $('#ml') && $('#ml').focus()); }
    else if ('dl' in d) { const u = URL.createObjectURL(new Blob([F.copie()], { type: 'application/json' })), z = document.createElement('a'); z.href = u; z.download = 'the-art-of-adornment-' + new Date().toISOString().slice(0, 10) + '.json'; z.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
    else if ('ef' in d) { location.hash = 'accueil'; fait(F.effacer()); }
  });
  document.addEventListener('change', e => {
    const t = e.target, v = t.value;
    if (t.id === 'fr') { cf.q = v; liste(); } else if (t.id === 'tr') { cf.t = v; liste(); } else if (t.id === 'ce' && v) coll(c => { if (!c.l.includes(v)) c.l.push(v); });
    else if (t.name === 'ru') fait(F.ecrire(o => { o.r = o.r.filter(x => x !== v); if (t.checked) o.r.push(v); }));
    else if (t.name === 'mt') { don.l = v === 'l'; if (don.l) $('#ml').focus(); else don.m = +v; }
    else if (t.id === 'fc' && t.files[0]) { const w = t.closest('label'); t.files[0].text().then(x => { const ok = F.reprendre(x), y = ok ? $('#fc').closest('label') : w; dit(y, ok ? T.g9[3] : T.g9[4]); t.value = ''; }); }
  });
  document.addEventListener('input', e => { if (e.target.id === 'cq') liste(); if (e.target.id === 'ml') { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 5); don.l = true; $('[name=mt][value=l]').checked = true; } });
  document.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    if (f.className === 'rq') { rq = $('#rq').value.trim(); if (h0 === 'recherche') re(); else location.hash = 'recherche'; }
    else if (f.id === 'nc') { const n = $('#nn').value.trim(); if (!n) return $('#nn').focus(); const id = F.nouvelle(n); if (fait(id)) location.hash = 'collection-' + id; }
    else if (f.id === 'don') { const m = don.l ? parseInt($('#ml').value, 10) : don.m, ok = m >= 5; $('.er', f).hidden = ok; if (!ok) return $('#ml').focus(); location.href = DON + (DON.includes('?') ? '&' : '?') + '__prefilled_amount=' + m * 100 + '&locale=' + l; }   /* montant en centimes : à vérifier avec le vrai lien avant l'ouverture */
  });
  cu.addEventListener('click', () => cu.setAttribute('aria-expanded', cu.getAttribute('aria-expanded') !== 'true'));
  addEventListener('hashchange', () => { if (location.hash.slice(1) !== h0) va(); });
  /* une case cochée reste en place : seules les vues qui en dépendent se refont ; une note en cours d'écriture n'est pas perdue */
  addEventListener('taoa-coffre', () => { if (!A || !T) return; const v = lit(h0)[0], f = $('.ed'); if (v === 'reglages' && document.activeElement && document.activeElement.name === 'ru') { O = F.lire(); return; } if (v === 'carnet' && !(f && !f.contains(document.activeElement))) { const q = $('#cq').value; re(); if (q) { $('#cq').value = q; liste(); } return; } re(); });
  addEventListener('pageshow', e => { if (e.persisted) re(); });

  /* ---------- les textes ---------- */
  function essais(t) {
    const o = {}; t.split(/^=== /m).slice(1).forEach(x => {
      const n = x.split('\n'), s = n[0].trim(), f = {}; for (const y of n.slice(1)) { const m = y.match(/^(\w+):\s*(.*)$/); if (!m) break; f[m[1]] = m[2]; }
      const c = x.split('\nrefs:')[0].split(/\n\s*\n/).slice(1).map(p => p.trim()).filter(p => p && !/^fig\w*:/.test(p)), nu = z => ty((z || '').replace(/\*/g, '')), mots = l === 'zh' ? c.join('').length / 400 : c.join(' ').split(/\s+/).length / 220;
      o[s] = { n: nu(f.title), t: md(f.title || ''), d: md(f.dek || ''), x: f.standfirst || '', k: f.rubric, r: T.rub[RK.indexOf(f.rubric)] || '', m: +(f.min || 0) || Math.max(1, Math.round(mots)), p: s === 'rarity' ? md((c[1] || '').split(/(?<=[.。])\s*/).slice(0, 2).join(l === 'zh' ? '' : ' ')) : '' };
    }); return o;
  }
  const lx = () => LX ? Promise.resolve() : Promise.all([fetch('../lexique/lexique.json').then(r => r.json()), fetch('../lexique/mots/mots.json').then(r => r.json())]).then(([d, i]) => {
    LX = { mots: {}, pierres: {} }; d.mots.forEach(m => { const s = slugM(m.n); LX.mots[s] = { k: 'mots', s, n: m.n, f: m.f, t: m.t[0], i: i[s] ? `../lexique/mots/${s}.webp` : '', u: '../lexique/#mot-' + s }; });
    d.pierres.forEach(p => { const s = slug(p.n), a = p.m.split(' · '); LX.pierres[s] = { k: 'pierres', s, n: p.n, f: a[0] + (a[2] ? ', ' + a[2] : ''), t: p.t[0], i: `../lexique/pierres/v/${s}.webp`, u: '../lexique/pierres/#pierre-' + s }; });
  }).catch(() => { LX = null; });
  const slugM = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');   /* celui de salle.js : il n'écrit pas œ en oe */
  function langue(x) {
    if (!TX[x]) x = 'en'; if (x === l) return; const z = l = x; T = TX[l]; try { if (h0) localStorage.setItem('taoa-lang', l); } catch (e) {} H.lang = l === 'zh' ? 'zh-Hans' : l;
    $('.b nav').innerHTML = `<a href="../">${T.une}</a><a href="#accueil" aria-current="page">${T.ti}</a>`; $$('.lg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    const i = $('#rq'); i.placeholder = T.rc; i.setAttribute('aria-label', T.rce); $('.rs').textContent = T.so; const n = $('.rail nav'), it = k => `<li><a href="#${VU[k]}">${T.na[k]}</a></li>`; n.setAttribute('aria-label', T.mn); n.innerHTML = `<ul>${it(0)}</ul><p class="gp">${T.gl}</p><ul>${[1, 2, 3, 4].map(it).join('')}</ul><ul class="rg">${it(5)}</ul>`;
    Promise.all([fetch('../perspectives-' + l + '.txt').then(r => { if (!r.ok) throw 0; return r.text(); }), lx()]).then(([t]) => { if (z !== l) return; A = essais(t); va(h0 ? 1 : 0); }).catch(() => { if (z === l) main.innerHTML = `<p class="vi" role="alert">${T.er}</p>`; });
  }
  let x = ''; try { x = localStorage.getItem('taoa-lang') || ''; } catch (e) {} langue(TX[x] ? x : (navigator.language || 'en').slice(0, 2).toLowerCase());
})();
