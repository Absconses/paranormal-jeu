/* ---------- story data : Nessie, le faux monstre du Loch Ness ---------- */
const JOBS={
  scientifique:{n:'Scientifique',look:'pj_sci',base:{cool:0,charmeur:-1,coriace:1,fute:3},
    meth:'Tu proposes des protocoles pour tester les hypothèses : on ne change qu’une chose à la fois, et on observe ce qui se passe.',
    know:['extraordinaire','echelle','pareidolie','charge'],
    talents:{secours:['Premiers secours','Une fois par enquête, tu regagnes 1 Point de Vie (bouton dans ta fiche).'],
      chimiste:['Petit chimiste','Ton kit portatif de chimie identifie une substance : une action en plus sur certains lieux.'],
      systemique:['Vision systémique','Une fois par enquête, tu fais le point : résumé des faits et piste à creuser (bouton dans ta fiche).']}},
  psychologue:{n:'Psychologue',look:'pj_psy',base:{cool:3,charmeur:1,coriace:-1,fute:0},
    meth:'Tu aides ton interlocuteur à exprimer comment il en est venu à croire, sans chercher à rien lui prouver.',
    know:['suggestion','temoignage','boomerang','interet'],
    talents:{empathique:['Empathique','En discutant calmement avec quelqu’un, tu cernes son état d’esprit : un sujet en plus dans les dialogues.'],
      apaisant:['Apaisant','Une fois par enquête, tu retrouves ton calme et regagnes 1 Point de Raison (bouton dans ta fiche).'],
      confident:['Confident','Tu sais tirer les vers du nez : +1 à tous tes tests pour convaincre quelqu’un de parler ou d’aider.']}},
  journaliste:{n:'Journaliste',look:'pj_jou',base:{cool:1,charmeur:1,coriace:0,fute:1},
    meth:'Ta déontologie t’interdit de rapporter un fait que tu sais faux ou que tu n’as pas vérifié. Tu remontes à la source, et tu protèges tes sources.',
    know:['source','recoupement','conditionnel','protection'],
    talents:{photographe:['Photographe de presse','Tu es avantagé·e pour repérer un détail caché ou un trucage sur une image.'],
      polyglotte:['Polyglotte','Tu lis couramment plusieurs langues : certaines étiquettes n’ont pas de secret pour toi.'],
      informateur:['Informateur','Une fois par enquête, ton réseau te livre une information capitale (bouton dans ta fiche).']}},
  prestidigitateur:{n:'Prestidigitateur',look:'pj_pre',base:{cool:0,charmeur:3,coriace:0,fute:0},
    meth:'Tu n’expliques pas le tour : tu prouves aux spectateurs que tu peux le refaire, et même l’améliorer.',
    know:['extraordinaire','inverse','precedent','pareidolie'],
    talents:{insaisissable:['Insaisissable','Aucune serrure ne te résiste : tu es avantagé·e pour en crocheter une.'],
      perspicace:['Perspicace','Si tu observes calmement une image ou un lieu, +1 pour comprendre « le truc ».'],
      manipulateur:['Manipulateur','Tu peux induire un personnage en erreur par un subterfuge convaincant, sans lancer les dés.']}}
};
const NOTIONS={
  extraordinaire:{t:'Une allégation extraordinaire nécessite une preuve plus qu’ordinaire',l:'Démarche zététique',d:'Un reptile de quatre mètres qui vivrait depuis des millions d’années dans un loch formé il y a seulement 10 000 ans : plus l’affirmation sort du cadre connu, plus il faut de preuves solides et indépendantes.'},
  populaire:{t:'Appel à la popularité',l:'Sophismes',d:'« Deux millions de personnes l’ont vue, ce n’est pas rien ! » Le nombre de partages mesure le succès d’une image, pas sa vérité.'},
  temoignage:{t:'Un témoignage sincère n’est pas une preuve',l:'Psychologie et croyance',d:'Un témoin peut être de bonne foi et se tromper : distance, lumière, fatigue, attentes. On recoupe toujours un témoignage.'},
  suggestion:{t:'La suggestion',l:'Psychologie et croyance',d:'Quand on nous a annoncé ce qu’on allait voir, on a tendance à le voir. Une rumeur entendue la veille prépare le regard du lendemain.'},
  pareidolie:{t:'La paréidolie',l:'Psychologie et perception',d:'Notre cerveau reconnaît des formes familières (un visage, une bête) dans des images floues ou des taches. Plus on cherche, plus on voit.'},
  inverse:{t:'La recherche d’image inversée',l:'Outil du journaliste · vérifier une image',d:'Soumettre une image à un moteur de recherche permet de retrouver ses versions plus anciennes, ou des images très proches.'},
  metadonnees:{t:'Les métadonnées d’une photo',l:'Outil du journaliste · vérifier une image',d:'Un fichier photo enregistre souvent la date, l’heure, l’appareil et parfois le lieu. Les effacer, c’est rendre la vérification impossible.'},
  echelle:{t:'Un repère d’échelle',l:'Méthode scientifique',d:'Pour mesurer ce qu’on voit sur une image, il faut un objet de taille connue placé à la même distance de l’objectif.'},
  conditionnel:{t:'Les titres au conditionnel',l:'Journalisme',d:'« Nessie serait de retour » : remplace le conditionnel par « si ça se trouve », et le titre perd toute sa force.'},
  surenchere:{t:'La surenchère médiatique',l:'Journalisme',d:'D’article en article, le monstre grandit : quatre mètres, puis « près de dix ». Le sensationnel se nourrit de lui-même.'},
  source:{t:'Remonter à la source',l:'Outil du journaliste · tableau récapitulatif',d:'On retrace le parcours d’une information, page par page et date par date, pour voir d’où elle part et qui l’a poussée.'},
  recoupement:{t:'Recouper ses sources',l:'Journalisme',d:'Une information est solide quand des sources indépendantes la confirment. Dix médias qui reprennent la même photo ne font qu’une seule source.'},
  communication:{t:'Communication n’est pas information',l:'Outil du bibliothécaire · grille d’évaluation des sources',d:'Un dossier de presse sert à promouvoir : il choisit ce qu’il montre. Son intention n’est pas d’informer de façon neutre.'},
  expertise:{t:'L’expert hors de son domaine',l:'Sophismes',d:'Un titre de docteur ne vaut que dans sa spécialité. Un pharmacien n’est pas zoologiste, et un passionné n’est pas un expert.'},
  interet:{t:'Le conflit d’intérêts',l:'Psychologie et manipulation',d:'Quand on gagne quelque chose à ce qu’une histoire soit vraie, son avis sur elle compte moins. Ce n’est pas un mensonge, c’est un biais à garder en tête.'},
  protection:{t:'La protection des sources',l:'Déontologie du journaliste',d:'Un témoin qui parle sous condition d’anonymat doit le rester. Le trahir, c’est l’exposer… et perdre toutes les sources à venir.'},
  presomption:{t:'Présomption n’est pas preuve',l:'Démarche d’enquête',d:'Un faisceau d’éléments troublants oriente l’enquête, il ne la conclut pas. Accuser sans preuve, c’est risquer de se tromper de coupable.'},
  charge:{t:'La charge de la preuve',l:'Démarche zététique',d:'C’est à celui qui affirme qu’une chose existe de le prouver. « Prouvez-moi que Nessie n’existe pas ! » renverse la charge.'},
  precedent:{t:'Le précédent de la « photo du chirurgien »',l:'Culture générale',d:'En 1934, la photo la plus célèbre du monstre du Loch Ness montrait en fait une maquette sur un sous-marin jouet. Les auteurs ont avoué en 1994.'},
  profiter:{t:'Profiter n’est pas organiser',l:'Démarche d’enquête',d:'« À qui profite le crime ? » donne une piste, pas un coupable. Beaucoup de gens profitent d’un événement sans l’avoir provoqué : il faut des faits qui relient la personne à l’action elle-même.'},
  boomerang:{t:'Effet boomerang',l:'Psychologie et croyance',d:'Contre-argumenter une croyance de front est inefficace : l’interlocuteur se sent attaqué et sa croyance peut se renforcer.'},
  auteur:{t:'Qui est l’auteur ?',l:'Outil du bibliothécaire · grille d’évaluation des sources',d:'Est-il identifiable ? A-t-il une raison d’être cru ? Donne-t-il ses sources ? Sans réponse, on ne peut pas se fier au document.'},
  fiabilite:{t:'Évaluer la fiabilité d’une source',l:'Outil du bibliothécaire · grille d’évaluation des sources',d:'Auteur, date, intention, sources citées : on juge un document sur ces critères, pas sur ce qu’il nous fait plaisir de lire.'},
  ockham:{t:'Le rasoir d’Ockham',l:'Outil de l’archéologue · échelle de la confiance',d:'Entre plusieurs hypothèses qui expliquent la même photo, on examine d’abord celle qui demande le moins de suppositions nouvelles.'},
  certitude:{t:'Le degré de certitude',l:'Outil de l’archéologue · échelle de la confiance',d:'Ni « vrai » ni « faux » d’emblée : on donne à chaque hypothèse une note de confiance, qu’on révise à chaque nouvel élément.'},
  protocole:{t:'Tester une seule variable à la fois',l:'Méthode du scientifique',d:'Un protocole : on reproduit les conditions, on change un seul élément, on compare. Sinon, impossible de savoir ce qui cause l’effet.'},
  entretien:{t:'Faire exprimer plutôt que contredire',l:'Méthode du psychologue',d:'Demander « racontez-moi » amène l’autre à examiner lui-même les raisons de sa croyance, sans se braquer.'},
  verif:{t:'Vérifier avant de diffuser',l:'Méthode du journaliste',d:'La déontologie interdit de rapporter un fait que l’on sait faux ou que l’on n’a pas vérifié.'},
  refaire:{t:'Refaire le tour',l:'Méthode du prestidigitateur',d:'Si l’on peut reproduire le « prodige » avec un simple truc, le prodige n’a plus rien d’extraordinaire.'},
  qqoqcp:{t:'La méthode QQOQCP',l:'Outil du détective privé · carnet de notes',d:'Qui ? Quand ? Où ? Quoi ? Comment ? Pourquoi ? Et pour chaque note, sa source.'}
};
/* id:[titre, texte, source, case QQOQCP] */
const CLUES={
  photo:['La photo qui affole le Web','Un long cou sombre surgit de la brume, à côté de la bouée jaune du loch. Publiée le 9 novembre à 7 h 12 par une chaîne anonyme, « Mystères du Loch ».','Pub The Kelpie','quoi'],
  affiche:['Une conférence de presse ce soir','Affiche de la mairie : « Nessie est de retour ! Conférence de presse de M. le maire, avec le Dr Lenoir, 18 h, salle des fêtes. »','Pub The Kelpie','quand'],
  village:['Un village qui se vide','Depuis deux ans, la boulangerie et la poste ont fermé, et l’école risque de perdre une classe. Le bar a failli fermer cet été.','Angus','pourquoi'],
  peluches:['400 peluches commandées le 18 octobre','Bon de livraison dans le carton des peluches : commande n° 4471 du 18 octobre, client « Mairie de Glenmorran », 400 peluches « Nessie ». Trois semaines avant la photo.','Comptoir du bar','quand'],
  peluches_m:['Des peluches livrées le lendemain','Angus : la mairie a apporté les peluches à tous les commerçants le 10 novembre, le lendemain de la photo, « gratuitement, pour lancer le festival ».','Angus','quand'],
  legende:['La légende de Nessie','Une carte postale ancienne rappelle la légende : saint Colomba aurait chassé une bête du loch en l’an 565, et Nessie est célèbre depuis 1933. Mais à Glenmorran, plus personne n’avait rien « vu » depuis des années.','Pub The Kelpie','quoi'],
  angus_festival:['Angus, grand gagnant du festival','Angus a commandé 30 fûts de « Nessie Ale », il veut faire du Kelpie le QG officiel du festival, et il a un fourgon blanc pour ses livraisons.','Angus','qui'],
  angus_alibi:['Angus a un alibi','Ses fûts de « Nessie Ale » ont été commandés le 10 novembre, le lendemain de la photo. Le 9 à 5 h, il était au marché de gros d’Inverness, à une heure de route : ticket de caisse daté de 5 h 12.','Angus','qui'],
  jojo_vu:['Hamish l’a vue','Le 9 novembre à l’aube, Hamish pêchait depuis la cale. Il a vu « un grand cou qui sortait de l’eau, près de la bouée ».','Hamish','qui'],
  rumeur:['Une rumeur la veille au soir','La veille de la photo, une jeune femme de la mairie a lancé au bar : « Il paraît qu’on a vu quelque chose dans le loch… » Hamish était là.','Hamish','quand'],
  lunettes:['Sans lunettes, à 300 mètres','Hamish n’avait pas ses lunettes ce matin-là, il était à près de 300 mètres de la bouée, et le loch était noyé dans la brume.','Hamish','comment'],
  brume:['Brouillard et pénombre','Le 9 novembre : brouillard épais jusqu’à 10 h. Lever du soleil à 7 h 49. La photo publiée à 7 h 12 a donc été prise avant le jour.','Recherche web','quand'],
  silure:['Des anguilles, pas de reptile','En 2018, des chercheurs ont analysé l’ADN présent dans l’eau du Loch Ness : aucune trace de reptile, mais énormément d’anguilles. Une anguille vit au fond et ne se dresse pas hors de l’eau.','Recherche web','quoi'],
  nadia_interdit:['Les barques de Nadia au chômage','Les barques de location sont enchaînées : l’arrêté interdit la navigation tout le mois. Pour Nadia, c’est un mois sans revenus.','Berge du loch','pourquoi'],
  chaine:['Une chaîne créée pour l’occasion','La chaîne « Mystères du Loch » a été créée le 21 octobre. Une seule publication : la photo. Trois abonnés avant le 9 novembre. La page de la mairie l’a partagée à 7 h 16.','Recherche web','qui'],
  article:['L’article de Le Courrier du Loch','« Nessie serait de retour à Glenmorran » : l’article parle d’« une créature de près de dix mètres » et ne cite que la photo, Hamish et la mairie.','Le Courrier du Loch','quoi'],
  inverse:['La tête d’un produit vendu en ligne','La recherche d’image inversée sur la tête de la bête renvoie vers un catalogue : le « Dragon des mers » de la société AufblasWelt.','Recherche web','comment'],
  catalogue:['Le « Dragon des mers », 4 mètres','Catalogue AufblasWelt : dragon gonflable vert, 4 m hors de l’eau, lesté, « effet saisissant à l’aube ». Location 690 £ les 30 jours, livré en fourgon.','Recherche web','comment'],
  chirurgien:['La « photo du chirurgien »','Loch Ness, 1934 : la photo la plus célèbre du monstre montrait une maquette fixée sur un sous-marin jouet. Ses auteurs ont avoué en 1994.','Recherche web','comment'],
  lenoir:['Un docteur… en pharmacie','Le Dr Lenoir est docteur en pharmacie, retraité. Il a écrit un livre auto-édité, « Les monstres des lacs du monde ». Il n’est ni zoologiste ni photographe.','Recherche web','qui'],
  arrete:['Un arrêté signé une semaine avant','Arrêté n° 2026-41 : baignade, pêche et navigation interdites du 8 au 30 novembre, « pour raisons de sécurité ». Signé par le maire le 2 novembre.','Berge du loch','quand'],
  traces:['Des traces sur la cale','Deux sillons parallèles dans la mousse de la cale, comme si l’on avait traîné quelque chose de lourd. Et des traces de pneus d’un fourgon qui remontent vers la route.','Cale de mise à l’eau','ou'],
  lest:['Un sac de lest éventré','Coincé sous la cale : un sac de sable vide, marqué « LEST 25 kg ». De quoi maintenir debout un objet flottant.','Cale de mise à l’eau','comment'],
  valve:['Un bouchon de valve dans les roseaux','Dans les roseaux, près de la bouée : un bouchon de valve de gonflage, en plastique vert, estampillé « AufblasWelt ».','Roseaux','comment'],
  talc:['Du talc dans les rainures','Ton kit est formel : la poudre blanche dans les rainures de la cale est du talc. C’est ce qu’on utilise pour replier un gonflable sans qu’il colle.','Kit de chimie','comment'],
  echelle:['Un cou de quatre mètres','La bouée mesure 1 m. Sur la photo, le cou la dépasse quatre fois, et son sillage la contourne : il est donc à la même distance. Il sort de l’eau d’environ 4 m.','Ponton','quoi'],
  corde:['Une amarre sous le cou','Sur l’agrandissement : une fine ligne sombre part de la base du cou et plonge dans l’eau, tendue comme une amarre. Et un reflet lisse, comme du plastique.','Photo agrandie','comment'],
  nadia_temoin:['Nadia a tout vu','Le 9 novembre vers 5 h, Nadia ouvrait son kiosque. Elle a vu un fourgon blanc reculer sur la cale et deux personnes mettre à l’eau un gros sac vert. L’une portait une lampe frontale.','Nadia (témoin anonyme)','qui'],
  nadia_photo:['La photo de Nadia, 5 h 04','Sur le téléphone de Nadia, une photo datée du 9 novembre à 5 h 04 : un fourgon blanc sur la cale, et la silhouette de Kirsty, la chargée de communication de la mairie.','Nadia (témoin anonyme)','qui'],
  cabanon:['Le dragon dans le cabanon','Dans le cabanon de la base nautique municipale : un énorme dragon gonflable vert, dégonflé et replié, un compresseur et deux sacs de lest. La tête est celle de la photo.','Cabanon de la base nautique','ou'],
  location:['Une étiquette de location','Sur le dragon, une étiquette en allemand : « Kunde: Gemeinde Glenmorran · Rückgabe: 30.11. » Client : commune de Glenmorran, retour le 30 novembre.','Cabanon de la base nautique','qui'],
  informateur:['Le tuyau de ton informateur','Ton contact chez un loueur de matériel événementiel : AufblasWelt a loué un dragon de 4 m à la commune de Glenmorran, du 1er au 30 novembre. Livré en fourgon blanc.','Informateur','qui'],
  brochure:['Un festival imprimé avant le prodige','Le dossier de presse du « Festival de Nessie » a été achevé d’imprimer le 5 novembre, quatre jours avant que Nessie « réapparaisse ».','Dossier de presse','quand'],
  traiteur:['Un buffet commandé d’avance','Sur le buffet, une facture du traiteur au nom de la mairie : « Conférence Nessie, 80 couverts », commandée le 4 novembre.','Salle des fêtes','quand'],
  lenoir_auth:['Une authentification à l’œil nu','Le Dr Lenoir a « authentifié » la photo en la regardant longuement sur son écran. Il n’a jamais vu le fichier original.','Dr Lenoir','comment'],
  lenoir_paye:['Le livre du Dr Lenoir en vente','La mairie a invité le Dr Lenoir et vendra son livre, 22 £, sur le stand officiel du festival.','Dr Lenoir','pourquoi'],
  lea_aveu:['Kirsty craque','Kirsty avoue : « C’était l’idée du maire. Je l’ai mis à l’eau avec lui, à l’aube. Je n’étais pas d’accord, mais le village coule… »','Kirsty','qui'],
  bon:['Le bon de location signé','Copie du bon de location AufblasWelt : « Dragon des mers 4 m, du 1er au 30 novembre ». Signé : D. Lamont, maire de Glenmorran.','Kirsty','qui'],
  circuit:['Une seule source : la mairie elle-même','Peluches, arrêté, chaîne, brochure : tout a été préparé avant la photo. La chaîne anonyme n’a eu qu’un relais, la mairie, quatre minutes après.','Tableau récapitulatif','pourquoi'],
  maire_village:['Le maire veut sauver Glenmorran','Le maire : « Sans touristes, Glenmorran meurt. Un festival, c’est des centaines de visiteurs, et du travail pour nos commerces. »','Provost Lamont','pourquoi']
};
const PROOF=['cabanon','nadia_photo','valve','bon','informateur','lest','traces','talc','corde','inverse','catalogue','echelle','location','lea_aveu'];
const STRONG=['cabanon','nadia_photo','valve','bon','informateur','location','lea_aveu'];
const MOTIVE=['village','peluches','brochure','circuit','maire_village','traiteur','arrete','peluches_m'];
const QQ=[['qui','Qui ?'],['quand','Quand ?'],['ou','Où ?'],['quoi','Quoi ?'],['comment','Comment ?'],['pourquoi','Pourquoi ?']];

const fresh=()=>({job:null,talent:null,name:'',clues:[],pieces:[],ans:{},notions:[],xp:0,pr:2,pv:2,seen:{},f:{phase:'bar'},used:{},conf:{h1:5,h2:5,h3:5},clock:1035,live:1080,over:false,unread:0});
let S=fresh();
const has=id=>S.clues.includes(id);
const J=()=>JOBS[S.job]||JOBS.journaliste;
const job=j=>S.job===j,tal=t=>S.talent===t,ph=()=>S.f.phase;
const prMax=()=>2+(J().base.cool>=3?1:0),pvMax=()=>2+(J().base.coriace>=3?1:0);
const proofN=()=>PROOF.filter(has).length,strongN=()=>STRONG.filter(has).length;
const srcN=()=>S.pieces.filter(p=>{const q=PIECES[p].qs;return q.some((x,i)=>S.ans[p+i]!==undefined)&&q.every((x,i)=>S.ans[p+i]!==undefined||(x.need&&!has(x.need)))}).length;
const hhmm=m=>`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`;

const LOOK={
  marcel:{skin:'#e3b48e',hair:'bald',hairC:'#6a6a64',top:'#3a4a5a',inner:'#efe6d2',pants:'#25262c',shoes:'#2a1e18',brow:'calm',bg:'#3b2f24'},
  jojo:{skin:'#d9a882',hair:'beanie',hairC:'#c8c8c0',hat:'#5a3a22',top:'#4d5a36',pants:'#3a3a2c',shoes:'#2a1e18',brow:'worried',bg:'#2f3a2b'},
  nadia:{skin:'#b07a52',hair:'curly',hairC:'#1e130d',top:'#b8322a',inner:'#2c2c30',pants:'#2e2e3a',shoes:'#141414',scarf:'#e9c46a',brow:'nervous',bg:'#3b2a2a'},
  maire:{skin:'#e8c4a4',hair:'short',hairC:'#9a9a94',top:'#1d2a4a',inner:'#efe6d2',pants:'#1d2230',shoes:'#141414',scarf:'#2a4a9a',brow:'up',bg:'#2f3a4a'},
  lea:{skin:'#f0caa8',hair:'bun',hairC:'#6b4a2e',top:'#2c2c30',inner:'#efe6d2',pants:'#1c1c21',shoes:'#141414',lanyard:true,brow:'nervous',bg:'#2b2a33'},
  lenoir:{skin:'#e9c4a8',hair:'short',hairC:'#d8d8d4',top:'#5a4a3a',inner:'#efe6d2',pants:'#2a2c33',shoes:'#2a1e18',glasses:'round',brow:'up',bg:'#3a3324'},
  pj_sci:{skin:'#e9c4a8',hair:'bun',hairC:'#5a3a22',top:'#3d6a7a',inner:'#efe6d2',pants:'#2a2c33',shoes:'#2a1e18',glasses:'square',brow:'calm',bg:'#2f3a4a'},
  pj_psy:{skin:'#8d5a3b',hair:'curly',hairC:'#1e130d',top:'#7a4a6a',pants:'#2e2e3a',shoes:'#2a1e18',brow:'calm',bg:'#3b2a33'},
  pj_jou:{skin:'#f0caa8',hair:'short',hairC:'#6b4a2e',top:'#8a6a45',inner:'#efe6d2',pants:'#2e4a7a',shoes:'#3a2a20',scarf:'#b8322a',brow:'up',bg:'#3b3324'},
  pj_pre:{skin:'#c99672',hair:'beanie',hairC:'#1e130d',hat:'#16161a',top:'#16161a',inner:'#b8322a',pants:'#1c1c21',shoes:'#141414',brow:'up',bg:'#3a1c22'}
};

const NPC={
  marcel:{name:'Angus',role:'patron du pub The Kelpie',look:LOOK.marcel,
    greet:[{n:'Bienvenue au Kelpie ! Vous venez pour Nessie, vous aussi ? Depuis dix jours, je n’ai jamais vu autant de monde.'}],
    again:'Je vous remets quelque chose ?',
    topics:[
      {id:'photo',q:'« Elle montre quoi, exactement, cette photo ? »',steps:[{n:'Regardez la télé, ils la passent en boucle ! Un grand cou qui sort de la brume, juste à côté de la bouée. Deux millions de vues, vous vous rendez compte ? Deux millions de gens ne peuvent pas tous se tromper !'},{piece:'photo'},{clue:'photo'},()=>{spend(1)},
        {ask:'« Deux millions de gens ne peuvent pas tous se tromper. » Que vaut l’argument ?',opts:[
          {l:'Rien : le nombre de vues mesure le succès d’une image, pas sa vérité.',ok:1,notion:'populaire',r:'Exactement. C’est un appel à la popularité. Deux millions de personnes ont vu la photo ; aucune n’a vu la bête.'},
          {l:'Un peu : si la photo était fausse, quelqu’un l’aurait déjà signalé.',pr:1,r:'Partager n’est pas vérifier. Plus une image circule, plus on suppose que « quelqu’un » l’a contrôlée. C’est l’appel à la popularité.'},
          {l:'Il faut voir qui la partage : des sites sérieux, ou des curieux.',r:'C’est une bonne question pour plus tard, mais ici l’argument porte sur le nombre. Et le nombre ne prouve rien : c’est l’appel à la popularité.'}]}]},
      {id:'avant',q:'« Et avant Nessie, c’était comment, Glenmorran ? »',steps:[{n:'Mort. La boulangerie a fermé il y a deux ans, la poste l’an dernier. L’école va perdre une classe. Moi, cet été, j’ai bien cru que j’allais baisser le rideau.'},{n:'Alors cette bestiole, croyez-moi, c’est un miracle.'},{clue:'village'},()=>{spend(1)}]},
      {id:'peluches',q:'« Ces peluches sur le comptoir, d’où viennent-elles ? »',when:()=>S.seen.comptoir,steps:[{n:'La mairie ! Le lendemain de la photo, Kirsty, la chargée de com, est passée chez tous les commerçants avec des cartons. Gratuit, pour lancer le festival. Rapides, hein ?'},{d:'Rapides, en effet. Il faut des semaines pour faire fabriquer des peluches.'},{clue:'peluches_m'},()=>{spend(1)}]},
      {id:'interet',q:'« Franchement, Angus, vous y croyez, vous, à cette bête ? »',steps:[{n:'Moi ? Depuis la photo, le bar est plein du matin au soir. Que la bête existe ou non, je ne vais pas cracher dans la soupe.'},()=>{spend(1)},
        {ask:'Angus défend Nessie avec ferveur. Quelle valeur donner à son avis ?',opts:[
          {l:'Une valeur réduite : il gagne beaucoup à ce que l’histoire soit vraie.',ok:1,notion:'interet',r:'Oui. Angus n’est pas un menteur, mais il a intérêt à y croire. Son avis est à prendre avec des pincettes : c’est un conflit d’intérêts.'},
          {l:'Une grande valeur : il connaît le loch et ses habitants mieux que personne.',pr:1,r:'Connaître le loch ne veut pas dire avoir vu la bête. Et depuis la photo, son bar est plein : il a tout intérêt à ce qu’elle existe.'},
          {l:'Aucune : s’il en profite, c’est qu’il a monté le coup.',r:'Trop vite ! Profiter d’une situation ne prouve pas qu’on l’a créée. Retiens simplement que son avis est biaisé : c’est un conflit d’intérêts.'}]}]},
      {id:'festival',q:'« Le festival, ça va vous rapporter gros, non ? »',steps:[{n:'Et comment ! Le Kelpie sera le QG officiel du festival. J’ai déjà commandé trente fûts de « Nessie Ale » à la brasserie d’Inverness, et je ferai les navettes vers le loch avec mon fourgon.'},{d:'Un fourgon. Blanc, d’après les clefs posées sur le comptoir, avec leur porte-clefs « Kelpie Deliveries ».'},{clue:'angus_festival'},()=>{S.f.angusSuspect=1;spend(1)},
        {ask:'Angus profite plus que personne du « retour » de Nessie, et il possède un fourgon. Qu’en conclus-tu ?',opts:[
          {l:'C’est une piste : reste à savoir s’il a agi, ou s’il profite seulement.',ok:1,notion:'profiter',r:'Exactement. « À qui profite le crime ? » oriente l’enquête, il ne désigne pas un coupable. Il faut des faits qui relient Angus à la mise en scène elle-même : quand a-t-il commandé, où était-il ce matin-là ?'},
          {l:'C’est sans doute lui : il est le premier à profiter de toute l’affaire.',pr:1,r:'Profiter d’un événement ne prouve pas qu’on l’a provoqué. Beaucoup de commerçants profitent de Nessie. Il faut des faits qui relient Angus à la mise à l’eau.'},
          {l:'Ce n’est pas lui : un patron de bar n’aurait jamais monté un tel coup.',r:'Tu l’écartes à cause de ce qu’il est, pas à cause des faits. Ni coupable ni innocent d’office : il faut vérifier quand il a commandé et où il était.'}]}]},
      {id:'alibi',q:'« Vos fûts, vous les avez commandés quand ? Et le 9 au matin, vous étiez où ? »',when:()=>!!S.f.angusSuspect,steps:[{n:'Les fûts ? Le 10, le lendemain de la photo, quand j’ai vu le monde arriver. Avant, je n’avais pas un sou pour ça.'},{n:'Et le 9 à l’aube, j’étais au marché de gros d’Inverness, comme tous les dimanches. Tenez, le ticket est encore dans mon portefeuille.'},{d:'Le ticket : « Inverness Cash & Carry · 9 nov. · 5 h 12 ». À une heure de route du loch.'},{clue:'angus_alibi'},()=>{S.f.angusSuspect=0;spend(1)}]},
      {id:'nadia',q:'« Qui est la dame en rouge, au fond ? »',when:()=>!S.f.nadiaPartie,steps:[{n:'Nadia. Elle loue les barques, sur la berge. Avec l’arrêté de la mairie, ses bateaux sont enchaînés tout le mois. Elle ne décolère pas.'},()=>{S.f.nadiaConnue=1}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Angus est soulagé, presque euphorique. Il ne pose aucune question parce qu’il a peur de la réponse : si la bête disparaît, ses clients aussi.'}]}
    ]},
  jojo:{name:'Hamish',role:'pêcheur, témoin de Nessie',look:LOOK.jojo,
    greet:[{n:'Vous aussi vous venez me demander ? Je l’ai vue, moi, Nessie. De mes yeux vue !'}],
    again:'Je vous l’ai dit, je l’ai vue !',
    topics:[
      {id:'vu',q:'« Racontez-moi ce que vous avez vu. »',steps:[{n:'Le 9, à l’aube. J’étais sur la cale avec ma canne. Et là, près de la bouée : un grand cou, tout droit, qui sortait de l’eau. Il a pas bougé. Moi non plus, je vous prie de croire !'},{clue:'jojo_vu'},()=>{spend(1)},
        {ask:'Hamish est sincère, il n’a aucune raison de mentir. Que vaut son témoignage ?',opts:[
          {l:'C’est un élément à recouper : on peut être sincère et se tromper.',ok:1,notion:'temoignage',r:'Exactement. Sa bonne foi n’est pas en cause. Mais la distance, la lumière, ses attentes : il faut tout vérifier.'},
          {l:'C’est une preuve : un témoin sincère, sur place, à l’heure de la photo.',pr:1,r:'Sincère ne veut pas dire exact. Un témoignage, même de bonne foi, doit être recoupé.'},
          {l:'Ça ne vaut rien : un vieux pêcheur aime raconter des histoires.',r:'Tu rejettes le témoin à cause de qui il est, pas de ce qu’il dit. Son témoignage est un élément à recouper, ni plus ni moins.'}]}]},
      {id:'ecoute',q:'« Prenez votre temps : décrivez-moi ce matin-là, depuis le début. »',when:()=>!!S.seen['jojo.vu'],steps:()=>[()=>{if(job('psychologue')&&!S.used.entretien){S.used.entretien=1;gainXP('entretien')}spend(1)},
        {roll:'charmeur',conv:1,why:'Amener Hamish à décrire précisément ce qu’il a vu',adv:()=>!!S.f.empHamish,dis:()=>!!S.f.jojoVexe,
          full:[{n:'Bon… Il faisait encore nuit, en vrai. Une purée de pois. J’avais laissé mes lunettes dans la voiture. La bouée, elle est à trois cents mètres de la cale, à peu près.'},{n:'Mais je l’ai vue, hein ! Enfin… j’ai vu une forme. Une grande forme sombre.'},{clue:'lunettes'}],
          mixed:[{n:'Il faisait sombre, il y avait de la brume… Mais je sais ce que j’ai vu.'},{d:'Il n’en dira pas plus. Une piste : la météo de ce matin-là.'}],
          fail:[{n:'Vous me prenez pour un gâteux, c’est ça ? Je l’ai vue, point.'},()=>{S.f.jojoVexe=1}]}]},
      {id:'veille',q:'« Vous aviez entendu parler de la bête avant ce matin-là ? »',steps:[{n:'Ben… la veille au soir, ici même. Une jeune femme de la mairie, la petite Kirsty je crois, a lancé à la cantonade : « Il paraît qu’on a vu quelque chose dans le loch… » On a bien rigolé.'},{n:'Et le lendemain, paf ! Je l’ai vue. Comme quoi.'},{clue:'rumeur'},()=>{spend(1)},
        {ask:'La veille, on a annoncé à Hamish qu’il y avait « quelque chose » dans le loch. Qu’est-ce que ça change ?',opts:[
          {l:'Il était préparé à la voir : une forme floue est devenue la bête.',ok:1,notion:'suggestion',r:'Oui. C’est l’effet de suggestion : quand on nous annonce ce qu’on va voir, on a tendance à le voir.'},
          {l:'Rien : la rumeur et l’observation sont deux faits indépendants.',pr:1,r:'Justement, ils ne le sont pas. Le soir, on lui parle de la bête ; le matin, il la voit. La rumeur a préparé son regard : c’est la suggestion.'},
          {l:'Ça confirme son récit : d’autres l’avaient vue avant lui.',r:'Personne ne dit l’avoir vue : c’est « il paraît ». Une rumeur ne confirme rien, elle prépare le regard. C’est la suggestion.'}]}]},
      {id:'tronc',q:'« Allons, Hamish, vous avez vu un tronc d’arbre, voilà tout. »',steps:[{d:'Hamish devient rouge jusqu’aux oreilles.'},{n:'Un TRONC ? Ça fait cinquante ans que je pêche dans ce loch ! Je sais reconnaître un tronc ! Elle existe, et vous verrez bien !'},()=>{S.f.jojoVexe=1;spend(1)},
        {ask:'Hamish se braque et défend la bête encore plus fort. Que vient-il de se passer ?',opts:[
          {l:'Un effet boomerang : attaquée de front, sa croyance se renforce.',ok:1,notion:'boomerang',r:'Exactement. Le contredire de face l’a poussé à défendre son récit. Il faudra s’y prendre autrement.'},
          {l:'Un biais de confirmation : il ne retient que ce qui va dans son sens.',r:'Proche, mais il ne trie pas des informations : il réagit à une attaque. C’est l’effet boomerang.'},
          {l:'Sa colère montre qu’il est sûr de lui : il a dû bien voir.',pr:1,r:'La force d’une conviction ne dit rien de son exactitude. Hamish se braque parce qu’on l’attaque : c’est l’effet boomerang.'}]}]},
      {id:'poissons',q:'« Il y a de gros poissons, dans ce loch ? »',steps:[{n:'Des anguilles, oui ! Des grosses. Paraît que des savants ont trouvé de l’ADN d’anguille partout dans le loch. Mais une anguille, ça reste au fond, ça se dresse pas comme une girafe.'},{clue:'silure'}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Hamish est fier : pour une fois, tout le village l’écoute. Il n’a pas envie qu’on lui retire ça. Si tu l’attaques, il se braquera. Si tu l’écoutes, il te dira tout.'},()=>{S.f.empHamish=1}]}
    ]},
  nadia:{name:'Nadia',role:'loueuse de barques',look:LOOK.nadia,
    greet:()=>ph()==='bar'?[{n:'Vous êtes journaliste ? Non ? Tant mieux. Je n’ai rien à dire à la presse.'}]:[{n:'Ah, vous voilà. Approchez, qu’on ne nous voie pas trop depuis la route.'}],
    again:'Oui ?',
    topics:[
      {id:'barques',q:'« Vous louez des barques, c’est ça ? »',steps:[{n:'Louais. L’arrêté du maire interdit la navigation jusqu’au 30. Un mois entier. Le maire dit que c’est « pour la sécurité ». Tu parles.'},()=>{spend(1)}]},
      {id:'colere',q:'« Vous avez l’air en colère contre la mairie. »',steps:[{n:'En colère ? Pendant que Angus vend des peluches, moi je regarde mes bateaux rouiller. Et personne ne m’a demandé mon avis, à moi.'},{d:'Elle a parlé sans s’arrêter. Elle a besoin qu’on l’écoute.'},()=>{S.f.nadiaEcoute=1;spend(1)}]},
      {id:'ici',q:'« Vous savez quelque chose sur cette photo, n’est-ce pas ? »',when:()=>ph()==='bar',steps:[{d:'Nadia jette un œil vers le comptoir, puis vers Hamish.'},{n:'Pas ici. Tout le monde écoute, tout le monde se connaît. Passez à mon kiosque, sur la berge. Je ferme à six heures.'},()=>{S.f.nadiaRdv=1;S.f.nadiaPartie=1;spend(1)},()=>{hideNPC('nadia');refreshHS()}]},
      {id:'bizarre',q:'« Qu’est-ce que vous avez vu, ce matin-là ? »',when:()=>ph()!=='bar'&&!S.f.nadiaAide&&!S.f.nadiaFerme,repeat:1,steps:()=>[()=>{spend(1)},
        {roll:'charmeur',conv:1,why:'Convaincre Nadia de te confier ce qu’elle a vu',adv:()=>!!S.f.empNadia||!!S.f.nadiaEcoute,dis:()=>!!S.f.nadiaRefus,
          full:[{n:'Bon. Je vais vous le dire. Mais à une condition.'},()=>NADIA_PROMESSE],
          mixed:[{n:'Vous me faites perdre mon temps… Bon. Je veux bien vous le dire, mais à une condition.'},()=>{spend(2)},()=>NADIA_PROMESSE],
          fail:[{n:'Je ne vous connais pas. Si ça se sait, je suis grillée dans tout le village. Laissez-moi tranquille.'},()=>{S.f.nadiaRefus=1}]}]},
      {id:'matin',q:'« Racontez-moi ce matin du 9 novembre. »',when:()=>!!S.f.nadiaAide,steps:[{n:'Vers cinq heures, j’ouvrais le kiosque pour réparer une rame. Un fourgon blanc a reculé jusqu’à la cale, tous feux éteints. Deux personnes ont sorti un gros sac vert, et un compresseur. J’ai entendu un bruit de soufflerie.'},()=>S.f.angusSuspect?[{m:'Un fourgon blanc ? Comme celui d’Angus ?'},{n:'Non. Celui d’Angus a « Kelpie » peint en grand sur le flanc. Celui-là n’avait rien d’écrit, une plaque de location.'}]:[],{n:'L’une portait une lampe frontale. Je l’ai reconnue quand elle s’est retournée : la petite Kirsty, de la mairie. J’ai pris une photo, au cas où.'},{clue:'nadia_temoin'},{d:'Elle te tend son téléphone : une photo granuleuse, un fourgon blanc sur la cale, une silhouette à lampe frontale.'},{clue:'nadia_photo'},()=>{spend(1)},
        {ask:'Comment t’assurer que cette photo date bien de ce matin-là ?',opts:[
          {l:'Regarder les informations du fichier : date, heure, appareil.',ok:1,notion:'metadonnees',r:'Oui. Nadia te montre les détails de la photo : 9 novembre, 5 h 04, prise avec son téléphone. Un fichier original garde ses métadonnées.'},
          {l:'La croire : elle n’a rien à gagner à mentir.',pr:1,r:'Au contraire : l’arrêté lui fait perdre un mois de revenus, elle en veut à la mairie. Sincère ou pas, on vérifie : les informations du fichier disent la date et l’heure.'},
          {l:'La comparer à la photo virale : on y voit la même brume.',r:'Une ressemblance ne date rien : il y a de la brume tous les matins de novembre. Ce sont les informations du fichier qui donnent la date et l’heure.'}]}]},
      {id:'cabanon',q:'« Le cabanon de la base nautique, qui en a la clef ? »',when:()=>!!S.f.nadiaAide&&!S.f.cleCabanon,steps:[{n:'La mairie. Et moi : j’y range mes gilets de sauvetage l’été. Depuis le 1er novembre, ils ont changé le cadenas. Mais la porte de derrière ferme avec l’ancienne clef.'},{d:'Elle te glisse une petite clef dans la main.'},{n:'Vous ne l’avez pas eue par moi.'},()=>{S.f.cleCabanon=1;spend(1)}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Nadia a peur. Pas du maire : du village. Si l’on sait qu’elle a « cassé » Nessie, les commerçants qui en profitent ne lui pardonneront pas. Elle parlera si elle est sûre de rester dans l’ombre.'},()=>{S.f.empNadia=1}]}
    ]},
  lea:{name:'Kirsty',role:'chargée de communication de la mairie',look:LOOK.lea,
    greet:[{n:'Bonsoir ! Kirsty, chargée de com. Vous êtes de quel média ? Tenez, notre dossier de presse : tout y est.'},{piece:'dossier'}],
    again:'Oui ? La conférence commence bientôt.',
    topics:[
      {id:'chaine',q:'« C’est vous qui gérez la page de la mairie ? Elle a partagé la photo très vite. »',steps:()=>[{n:'Euh… oui, c’est moi. Je… je suis toujours connectée, je suis tombée dessus par hasard. C’est mon métier, la veille.'},...(has('chaine')?[{m:'Par hasard, à 7 h 16 un dimanche, sur une chaîne à trois abonnés ?'},{d:'Kirsty ne répond pas. Elle triture son badge.'}]:[]),()=>{S.f.leaTrouble=1;spend(1)}]},
      {id:'veille',q:'« La veille de la photo, vous étiez au bar. Vous avez parlé du loch. »',when:()=>has('rumeur'),steps:[{n:'Moi ? J’ai dû dire ça pour rire. Tout le monde parle de la légende, ici.'},{d:'Elle rougit. Elle ment mal.'},()=>{S.f.leaTrouble=1;spend(1)}]},
      {id:'confier',q:'« Kirsty, vous n’avez pas l’air à l’aise. Vous voulez qu’on en parle ? »',when:()=>!!S.f.leaTrouble&&!has('lea_aveu'),steps:()=>[()=>{spend(1)},
        {roll:'charmeur',conv:1,why:'Amener Kirsty à dire ce qu’elle sait',adv:()=>has('nadia_photo')||has('cabanon'),dis:()=>!!S.f.leaAccuse,
          full:[{d:'Kirsty jette un coup d’œil vers l’estrade, puis baisse la voix.'},{n:'C’était l’idée du maire. Il a loué le dragon, on l’a mis à l’eau ensemble, à l’aube. Moi, j’ai créé la chaîne. Je n’étais pas d’accord… mais le village coule, vous comprenez ?'},{clue:'lea_aveu'}],
          mixed:[{n:'Je… je ne peux rien dire. Demandez au maire qui a signé le bon de location.'},{d:'Elle s’éloigne vers l’estrade et glisse un mot à l’oreille du maire, qui te jette un regard noir.'},()=>{S.f.maireAlerte=1}],
          fail:[{n:'Je n’ai rien à vous dire. Excusez-moi, j’ai du travail.'}]}]},
      {id:'accuser',q:'« C’est vous qui avez mis la bête à l’eau, avouez ! »',steps:[{d:'Kirsty recule d’un pas, choquée.'},{n:'Mais… comment osez-vous ? Je vais appeler le maire !'},()=>{S.f.leaAccuse=1;spend(1)},
        {ask:'Tu viens d’accuser Kirsty en public. Qu’est-ce qui cloche ?',opts:[
          {l:'Je n’ai que des présomptions : on n’accuse pas sans preuve.',ok:1,notion:'presomption',r:'Exactement. Des éléments troublants orientent une enquête, ils ne la concluent pas. Et Kirsty se méfie de toi, maintenant.'},
          {l:'Rien : elle a pâli, c’est bien qu’elle est coupable.',pr:1,r:'Pâlir quand on est accusé en public, n’importe qui le ferait. Une réaction n’est pas une preuve : présomption n’est pas preuve.'},
          {l:'J’aurais dû l’accuser devant les caméras, pour qu’elle ne puisse pas nier.',r:'Une accusation sans preuve devant les caméras, c’est pire : si tu te trompes, tu détruis quelqu’un. Présomption n’est pas preuve.'}]}]},
      {id:'ruse',q:'(Talent Manipulateur) « Le loueur a appelé : il lui faut une copie du bon signé, pour la caution. »',when:()=>tal('manipulateur')&&!has('bon'),steps:[{d:'Tu parles d’un ton pressé, ton téléphone à la main, comme quelqu’un qui rend service.'},{n:'Encore ? Ils sont pénibles… Tenez, j’en ai une copie dans le dossier. Rendez-la-moi après.'},{d:'Sans lancer les dés : Kirsty te tend une feuille pliée.'},{clue:'bon'},()=>{spend(1)}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Kirsty est rongée par la culpabilité. Elle sourit trop, elle parle trop vite, elle ne regarde jamais l’écran où la photo est projetée. Quelqu’un de bienveillant pourrait la faire parler.'},()=>{S.f.leaTrouble=1}]}
    ]},
  lenoir:{name:'Dr Lenoir',role:'« spécialiste des créatures lacustres »',look:LOOK.lenoir,
    greet:[{n:'Docteur Lenoir. Vous avez lu mon livre ? « Les monstres des lacs du monde ». Vingt-deux euros, en vente au stand.'}],
    again:'Une autre question, jeune homme… ou jeune femme ?',
    topics:[
      {id:'docteur',q:'« Docteur en quoi, exactement ? »',steps:()=>[{n:'En pharmacie. Quarante ans d’officine ! Mais les dragons sont ma passion depuis l’enfance. J’ai tout lu.'},{clue:'lenoir'},()=>{spend(1)},
        {ask:'Le maire présente le Dr Lenoir comme « l’éminent spécialiste » qui a authentifié la photo. Qu’en penses-tu ?',opts:[
          {l:'Son titre ne vaut que pour la pharmacie : ici, c’est un passionné.',ok:1,notion:'expertise',r:'Exactement. Un docteur en pharmacie n’est ni zoologiste ni expert en photographie. Son titre impressionne, il ne prouve rien.'},
          {l:'Un docteur reste un scientifique : il sait comment raisonner.',pr:1,r:'Un doctorat ne rend pas compétent partout. Sur un animal inconnu ou une photo truquée, un pharmacien n’en sait pas plus que toi.'},
          {l:'C’est un appel à la popularité : on s’appuie sur sa notoriété.',r:'Pas tout à fait : on ne s’appuie pas sur le nombre de gens qui le connaissent, mais sur un titre hors de son domaine. C’est l’expert hors de son domaine.'}]}]},
      {id:'auth',q:'« Comment avez-vous authentifié la photo ? »',steps:[{n:'Je l’ai étudiée des heures sur mon écran ! La courbure du cou ne trompe pas. J’ai vu des centaines de photos de Nessie.'},{m:'Vous avez eu le fichier original ?'},{n:'L’original ? Non, la mairie m’a envoyé la photo de la chaîne. Ça ne change rien.'},{clue:'lenoir_auth'},()=>{spend(1)}]},
      {id:'invite',q:'« Qui vous a invité ce soir ? »',steps:[{n:'La mairie, bien sûr ! Et elle me fait l’honneur de vendre mon livre sur le stand officiel du festival. Une belle reconnaissance, enfin.'},{clue:'lenoir_paye'},()=>{spend(1)},
        {ask:'Le Dr Lenoir authentifie la photo, et la mairie vendra son livre au festival. Qu’en conclus-tu ?',opts:[
          {l:'Son avis est à prendre avec prudence : il a intérêt à ce que la bête existe.',ok:1,notion:'interet',r:'Oui. Sans Nessie, pas de festival, pas de stand, pas de livres vendus. Ce n’est pas forcément un menteur, mais c’est un conflit d’intérêts.'},
          {l:'Il est complice : il a été payé pour mentir.',r:'Tu n’en sais rien. Il croit sans doute à ce qu’il dit. Retiens seulement que son avis est biaisé : c’est un conflit d’intérêts.'},
          {l:'C’est normal : un auteur présente son livre, ça ne change rien à son avis.',pr:1,r:'Présenter son livre, oui. Mais son succès dépend de la bête qu’il authentifie : son avis n’est pas neutre. C’est un conflit d’intérêts.'}]}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Le Dr Lenoir est sincère et ravi. Toute sa vie, on s’est moqué de sa passion. Ce soir, on l’écoute enfin. Il ne sait rien du dragon gonflable : il est la première dupe.'}]}
    ]},
  maire:{name:'Provost Lamont',role:'maire de Glenmorran',look:LOOK.maire,
    greet:[{n:'Douglas Lamont, provost (le maire) de Glenmorran. Bienvenue ! Vous verrez, ce soir, c’est un grand moment pour notre village.'}],
    again:'Je dois relire mon discours, faites vite.',
    topics:[
      {id:'pourquoi',q:'« Un festival, si vite après la photo ? »',steps:[{n:'Il faut battre le fer tant qu’il est chaud ! Sans touristes, Glenmorran meurt. Un festival, c’est des centaines de visiteurs, des chambres louées, des repas servis… du travail pour nos commerçants.'},{clue:'maire_village'},()=>{spend(1)}]},
      {id:'photo',q:'« Qui a pris la photo, monsieur le maire ? »',steps:[{n:'Un anonyme. Un amoureux du loch, sûrement. Peu importe qui : ce qui compte, c’est ce qu’elle montre ! Et si vous doutez, prouvez-moi donc que Nessie n’existe pas.'},()=>{spend(1)},
        {ask:'« Prouvez-moi que Nessie n’existe pas. » Que réponds-tu ?',opts:[
          {l:'« C’est à celui qui affirme qu’elle existe de le prouver. »',ok:1,notion:'charge',r:'Exactement. On ne peut pas prouver qu’une chose n’existe nulle part. C’est à celui qui affirme d’apporter la preuve : c’est la charge de la preuve.'},
          {l:'« D’accord : je vais fouiller le loch et vous montrer qu’il est vide. »',pr:1,r:'Piège ! Même un loch fouillé ne prouverait rien à ses yeux : « elle se cachait ». C’est à lui de prouver ce qu’il affirme.'},
          {l:'« Une photo anonyme ne prouve rien, vous le savez bien. »',r:'C’est vrai, mais tu réponds sur la photo sans relever le piège : il te demande de prouver une absence. C’est à celui qui affirme de prouver.'}]}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Le maire est tendu sous son sourire. Il jette des regards à Kirsty, à l’écran, à l’horloge. Il aime sincèrement son village, et il a joué gros pour lui.'}]}
    ]}
};
const NADIA_PROMESSE=[{n:'Vous ne dites mon nom à personne. Ni à la presse, ni au maire, ni à Angus. Si ça se sait, je suis morte dans ce village.'},
  {ask:'Que lui réponds-tu ?',opts:[
    {l:'« Promis. Vous resterez une source anonyme. »',ok:1,notion:'protection',r:'Nadia hoche la tête. Protéger un témoin qui a pris des risques, c’est la base : sans cette promesse, elle ne t’aurait rien dit.',then:[()=>{S.f.nadiaAide=1;S.f.promis=1;if(job('journaliste')&&!S.used.verif){S.used.verif=1;gainXP('verif')}}]},
    {l:'« Je dirai juste “une loueuse de barques du loch”. »',r:'« Il n’y en a qu’une, de loueuse de barques à Glenmorran ! » Nadia te regarde de travers. Tu rectifies : tu ne donneras aucun détail qui permette de la reconnaître.',then:[()=>{S.f.nadiaAide=1;S.f.promis=1}]},
    {l:'« Il faudra bien citer votre nom, sinon personne ne me croira. »',pr:1,r:'Nadia se lève. « Alors débrouillez-vous sans moi. » Un témoin qui demande l’anonymat doit être protégé, ou il se tait.',then:[()=>{S.f.nadiaFerme=1}]}]},
  ()=>S.f.nadiaAide?[{n:'Bien. Alors demandez-moi ce que vous voulez savoir.'}]:[]];

const LOOKS={
  /* bar */
  telebar:{t:'La télé du bar',steps:[{d:'Sur la chaîne écossaise, le bandeau défile : « VALCREUSE : NESSIE SERAIT DE RETOUR ». La photo passe en boucle, puis le visage du maire, tout sourire.'},{d:'« Le maire tiendra ce soir une conférence de presse exceptionnelle. »'},{piece:'photo'},{clue:'photo'},()=>{spend(1)}]},
  affiche:{t:'L’affiche sur la porte',steps:[{d:'« NESSIE EST DE RETOUR ! Conférence de presse de M. Douglas Lamont, maire, en présence du Dr Lenoir, spécialiste des créatures lacustres. Ce soir, 18 h, salle des fêtes. » Le logo de la mairie, en couleur, imprimé sur papier glacé.'},{clue:'affiche'},()=>{spend(1)}]},
  comptoir:{t:'Le comptoir',steps:()=>[{d:'Sur le zinc, une pyramide de peluches vertes : « Nessie de Glenmorran, 15 £ ». À côté, le carton ouvert dans lequel elles sont arrivées.'},
    {roll:'fute',why:'Lire le bon de livraison sans que Angus le remarque',adv:()=>false,dis:()=>false,
      full:[{d:'Tu déplies discrètement le bon collé sur le carton : « JouéPlus · commande n° 4471 du 18 octobre · client : Mairie de Glenmorran · 400 peluches “Nessie” ».'},{d:'Le 18 octobre. Trois semaines avant que Nessie « réapparaisse ».'},{clue:'peluches'}],
      mixed:[{d:'Tu as juste le temps de lire « client : Mairie de Glenmorran » avant que Angus ne pose un plateau dessus. La date t’échappe.'},()=>{S.f.peluchesFlou=1}],
      fail:[{n:'Hé ! On ne fouille pas dans mes cartons, s’il vous plaît.',who:'marcel'},()=>{losePR()}]},()=>{spend(1)}]},
  carte:{t:'La carte postale encadrée',steps:[{d:'« Glenmorran, porte de Nessie · 1955 ». Un dessin naïf : un long cou vert sort du loch, devant les ruines d’un château. Au dos : « En l’an 565, saint Colomba chassa la bête du loch d’un signe de croix. »'},{d:'Une légende ancienne et célèbre. Mais depuis des années, à Glenmorran, plus personne n’avait rien « vu ».'},{clue:'legende'}]},
  journal:{t:'Le journal sur la table',steps:[{d:'Le Courrier du Loch, édition du 11 novembre, ouvert à la une.'},{piece:'article'},{clue:'article'},()=>{spend(1)}]},
  sortie:{t:'',steps:[]},
  /* berge */
  arrete:{t:'Le panneau d’affichage',steps:[{d:'Sous une plaque de plexiglas : « ARRÊTÉ MUNICIPAL n° 2026-41. Baignade, pêche et navigation interdites sur le loch du 8 au 30 novembre, pour raisons de sécurité. Fait à Glenmorran le 2 novembre. Le maire, D. Lamont. »'},{clue:'arrete'},()=>{spend(1)},
    {ask:'Un arrêté qui ferme le loch, signé une semaine avant la photo. Que peux-tu en dire ?',opts:[
      {l:'C’est troublant : la mairie a préparé quelque chose, reste à savoir quoi.',ok:1,notion:'presomption',r:'Bonne prudence. C’est une présomption forte, pas une preuve. Mais tu sais où chercher : qui gagnait à ce que personne ne navigue près de la bouée ?'},
      {l:'C’est la preuve que le maire a tout organisé : l’affaire est réglée.',r:'Trop vite. Une date troublante oriente l’enquête, elle ne la conclut pas. Présomption n’est pas preuve.'},
      {l:'Rien d’étonnant : les lochs ferment souvent en novembre, à cause du froid.',pr:1,r:'Possible, mais celui-ci ferme pile une semaine avant la photo, et pour un mois. Ça mérite au moins qu’on creuse.'}]}]},
  cale:{t:'La cale de mise à l’eau',steps:()=>[{d:'Une rampe de béton couverte de mousse qui plonge dans le loch. C’est d’ici que Hamish pêchait, ce fameux matin.'},
    {roll:'fute',truc:1,why:'Examiner la cale à la lumière de ta lampe',adv:()=>false,dis:()=>false,
      full:[{d:'Dans la mousse, deux sillons parallèles descendent jusqu’à l’eau, comme si l’on avait traîné quelque chose de lourd. Des traces de pneus remontent vers la route : un fourgon.'},{clue:'traces'},{d:'Coincé sous le rebord de la cale, un sac de toile déchiré : « LEST 25 kg ». Vide.'},{clue:'lest'}],
      mixed:[{d:'Deux sillons parallèles dans la mousse, des traces de pneus vers la route. Quelqu’un a mis quelque chose de lourd à l’eau ici.'},{clue:'traces'}],
      fail:[{d:'Ton pied glisse sur la mousse mouillée. Tu te rattrapes de justesse, le genou en sang.'},()=>{losePV()}]},
    ...(tal('chimiste')?[{d:'(Talent Petit chimiste) Une fine poudre blanche colle dans les rainures. Tu en prélèves un peu pour ton kit.'},{d:'Le réactif est formel : du talc. C’est ce qu’on saupoudre sur les gonflables pour les replier sans qu’ils collent.'},{clue:'talc'}]:[]),()=>{spend(1)}]},
  roseaux:{t:'Les roseaux',steps:()=>[{d:'Une rangée de roseaux, au bord de l’eau, face à la bouée jaune. Le vent les couche par vagues.'},
    {roll:'fute',truc:1,why:'Fouiller les roseaux dans la pénombre',adv:()=>false,dis:()=>false,
      full:[{d:'Quelque chose de vert accroche ta lampe : un bouchon de valve en plastique, avec son anneau. Gravé dessus : « AufblasWelt ».'},{clue:'valve'}],
      mixed:[{d:'Tu repères un petit objet vert, mais il faut entrer dans l’eau glacée pour l’attraper. Tu y laisses tes chaussettes… et deux minutes.'},()=>{spend(2)},{d:'Un bouchon de valve de gonflage, gravé « AufblasWelt ».'},{clue:'valve'}],
      fail:[{d:'Des canettes, un vieux bouchon de liège, un fil de pêche emmêlé. Rien d’intéressant.'}]},()=>{spend(1)}]},
  barques:{t:'Les barques de location',steps:[{d:'Six barques bleues tirées sur l’herbe, enchaînées deux par deux. Un panneau pendouille : « NADIA LOCATION · FERMÉ PAR ARRÊTÉ MUNICIPAL ».'},{clue:'nadia_interdit'}]},
  /* salle */
  ecran:{t:'L’écran géant',steps:()=>[{d:'La photo est projetée sur trois mètres de large. Le cou sombre, la brume, la bouée jaune. À cette taille, l’image devient granuleuse.'},
    {roll:'fute',truc:1,why:'Repérer un détail sur la photo agrandie',adv:()=>tal('photographe'),dis:()=>false,
      full:[{d:'Tu t’approches. À la base du cou, une fine ligne sombre plonge dans l’eau, bien droite, tendue comme une amarre. Et sur le « cou », un reflet lisse et régulier, comme sur du plastique.'},{clue:'corde'}],
      mixed:[{d:'Un reflet bizarre sur le cou, trop régulier pour de la peau. Mais l’image est trop granuleuse pour en être sûr·e.'}],
      fail:[{d:'Tu fixes l’image… et tu finis par voir un œil, des écailles, une gueule entrouverte.'},
        {ask:'Plus tu regardes, plus tu vois de détails de la bête. Pourquoi ?',opts:[
          {l:'Mon cerveau complète une forme floue avec ce que je m’attends à voir.',ok:1,notion:'pareidolie',r:'Exactement : la paréidolie. Les « écailles » sont du grain d’image. Agrandir une photo n’y ajoute aucun détail.'},
          {l:'Plus on regarde longtemps, plus on remarque les détails réels.',pr:1,r:'Sur une image floue, regarder plus longtemps fait surtout travailler l’imagination. Ces écailles sont du grain : c’est la paréidolie.'},
          {l:'La projection géante fait apparaître des détails invisibles en petit.',r:'Agrandir n’ajoute aucune information : les pixels deviennent juste plus gros. Ton cerveau comble les vides, c’est la paréidolie.'}]}]},()=>{spend(1)}]},
  buffet:{t:'Le buffet',steps:[{d:'Petits fours, shortbread, whisky, et une pyramide de macarons verts « Nessie ». Sous un plateau, la facture du traiteur est restée coincée.'},{d:'« Délices & Co · Mairie de Glenmorran · Conférence Nessie, 80 couverts · commande du 4 novembre ».'},{clue:'traiteur'},()=>{spend(1)}]},
  kakemono:{t:'Le kakemono',steps:()=>[{d:'Une grande bannière : « FESTIVAL DE NESSIE · 12, 13 et 14 décembre · Glenmorran, le loch aux légendes ». Programme, logo de la mairie, partenaires.'},...(has('brochure')?[]:[{d:'En bas, en tout petit : « Imprimerie des Highlands · réf. 05/11 ». Imprimé le 5 novembre ?'}]),()=>{spend(1)}]}
};

/* ---------- sources à évaluer (grille du bibliothécaire) ---------- */
const PIECES={
  photo:{t:'La photo de Nessie',sub:'Chaîne « Mystères du Loch » · 9 novembre, 7 h 12 · 2 millions de vues',view:()=>`<div class="vid"><canvas id="phCv" width="440" height="280"></canvas><div class="vt"><b>ELLE EST REVENUE 😱 #Nessie #Glenmorran</b><br><span style="color:#999">Mystères du Loch · 9 nov., 7 h 12 · 2 M de vues · aucune information sur l’auteur</span></div><div class="cm">« Incroyable ! » · « Nessie est de retour !! » · Mairie de Glenmorran : « Notre Nessie est de retour 💚 Rendez-vous au festival ! »</div></div>`,
    qs:[{p:'Un reptile préhistorique dans un loch qui était encore un glacier il y a 10 000 ans. Quel niveau de preuve faut-il ?',opts:[
        {l:'Bien plus qu’une photo : des traces, un corps, des témoins indépendants.',ok:1,notion:'extraordinaire',r:'Une allégation extraordinaire nécessite une preuve plus qu’ordinaire. Une photo floue prise dans la brume ne suffit pas.'},
        {l:'Une photo nette prise par un professionnel suffirait à trancher.',pr:1,r:'Une photo nette peut aussi montrer un objet truqué : c’est arrivé au Loch Ness. Pour un animal inconnu, il faut bien plus.'},
        {l:'Aucun : un tel animal ne peut pas exister, inutile de chercher.',r:'Conclure sans examiner, c’est un jugement a priori. On demande des preuves solides, et on va voir sur place.'}]},
      {p:'Grille des sources : qui est l’auteur de la photo ?',opts:[
        {l:'On ne sait pas : une chaîne sans nom, sans contact, sans autre publication.',ok:1,notion:'auteur',r:'Exactement. Sans auteur identifiable, on ne peut ni lui demander l’original ni savoir s’il a une raison de mentir.'},
        {l:'Un habitant de Glenmorran : la mairie l’a remercié publiquement.',r:'La mairie remercie « la chaîne », pas une personne. Rien ne dit qui se cache derrière.'},
        {l:'Un passionné de mystères : sa chaîne leur est entièrement consacrée.',pr:1,r:'Le nom d’une chaîne ne dit rien de son auteur. « Mystères du Loch » n’a publié qu’une photo : on ne sait rien de qui l’a créée.'}]},
      {p:'La recherche d’image inversée renvoie vers le catalogue d’un loueur de gonflables. Qu’en conclure ?',need:'inverse',needT:'Fais une recherche d’image inversée (téléphone).',opts:[
        {l:'Que c’est une piste sérieuse, à confirmer sur place par un indice matériel.',ok:1,notion:'inverse',r:'Oui. La photo peut très bien être authentique… et l’objet faux. Il reste à trouver le dragon, ou qui l’a loué.'},
        {l:'Que la photo est un photomontage fabriqué avec l’image du catalogue.',r:'Pas forcément : la photo peut être une vraie photo d’un vrai gonflable. Une ressemblance donne une piste, elle ne dit pas encore laquelle.'},
        {l:'Rien : sur Internet, beaucoup d’images se ressemblent.',pr:1,r:'Une tête identique, au détail près, c’est plus qu’une vague ressemblance. C’est une piste à vérifier sur place.'}]}]},
  chaine:{t:'La chaîne « Mystères du Loch »',sub:'Réseau social · page publique',view:()=>`<div class="shop"><div class="mast">◉ Mystères du Loch</div><div style="font-size:14px">Chaîne créée le 21 octobre · 1 publication · aucun lien, aucun contact · 3 abonnés au 8 novembre</div><div class="items"><div class="it">9 nov., 7 h 12<br><b>« ELLE EST REVENUE 😱 »</b> · la photo</div><div class="it">Premier partage<br><b>Mairie de Glenmorran, 7 h 16</b><br>« Notre Nessie est de retour 💚 »</div></div><div style="font-size:13px;margin-top:8px">Aucune autre publication. Aucune réponse aux messages des journalistes.</div></div>`,
    qs:[{p:'Une chaîne créée trois semaines avant, une seule photo, aucun contact. Que dire de cette source ?',opts:[
        {l:'Une source créée pour l’occasion : aucune confiance a priori.',ok:1,notion:'fiabilite',r:'Oui. Rien ne permet de savoir qui l’a créée, ni pourquoi. On ne peut pas s’y fier tant qu’on ne sait rien de plus.'},
        {l:'Une source récente, comme beaucoup : ça ne dit rien de sa fiabilité.',r:'Récente, oui. Mais aussi anonyme, sans contact, et avec une seule publication : tous les critères de la grille sont au rouge.'},
        {l:'Une source spécialisée : son auteur s’intéresse aux mystères du loch.',pr:1,r:'Le nom de la chaîne ne prouve aucune compétence. On ne sait rien de son auteur.'}]},
      {p:'La mairie partage la photo à 7 h 16, quatre minutes après sa publication, un dimanche. Qu’en penses-tu ?',opts:[
        {l:'Qu’elle la guettait : comment trouver si vite une chaîne à trois abonnés ?',ok:1,notion:'source',r:'Exactement. La photo n’est pas devenue virale toute seule : son premier et seul relais, c’est la mairie. La source se rapproche.'},
        {l:'Qu’une mairie réactive surveille de près tout ce qui touche à son loch.',pr:1,r:'À 7 h 16 un dimanche, sur une chaîne que personne ne suit ? Il fallait savoir où regarder… et quand.'},
        {l:'Rien : sur les réseaux, une image fait le tour du monde en quelques minutes.',r:'Une image ne circule que si quelqu’un la partage. Ici, le premier à le faire est la mairie, quatre minutes après.'}]}]},
  article:{t:'L’article de Le Courrier du Loch',sub:'Le Courrier du Loch · 11 novembre',view:()=>`<div class="news"><div class="mast">LE COURRIER DU LOCH · mardi 11 novembre</div><h4>Nessie serait de retour à Glenmorran</h4><p>Une créature de près de dix mètres aurait été photographiée à l’aube, dimanche, sur le loch de Glenmorran. Un pêcheur du village affirme l’avoir vue « de ses yeux ».</p><p>La mairie a aussitôt fermé le loch par mesure de sécurité. « Nessie revient chez nous, à Glenmorran », s’enthousiasme le maire, qui annonce un festival.</p></div>`,
    qs:[{p:'« Nessie SERAIT de retour à Glenmorran. » Que vaut ce titre ?',opts:[
        {l:'Il n’affirme rien : relis-le avec « si ça se trouve ».',ok:1,notion:'conditionnel',r:'« Si ça se trouve, Nessie est de retour. » Le titre perd toute sa force.'},
        {l:'Le conditionnel est une précaution : c’est le signe d’un journal sérieux.',r:'Le conditionnel permet surtout d’accrocher le lecteur sans rien avoir vérifié. Astuce : remplace-le par « si ça se trouve ».'},
        {l:'L’information est en cours de confirmation, donc probablement vraie.',pr:1,r:'Rien n’indique qu’une vérification soit en cours. Remplace le conditionnel par « si ça se trouve ».'}]},
      {p:'L’article parle d’« une créature de près de dix mètres ». D’où vient ce chiffre ?',need:'echelle',needT:'Mesure la bête sur la photo à l’aide d’un repère (ponton).',opts:[
        {l:'De nulle part : la photo ne montre qu’un cou de 4 m, le chiffre a grossi.',ok:1,notion:'surenchere',r:'Exactement. Quatre mètres sur la photo, « près de dix » dans le journal : la surenchère fait grandir le monstre d’article en article.'},
        {l:'D’un calcul : si le cou fait 4 m, le corps caché sous l’eau en fait dix.',pr:1,r:'Rien ne montre un corps sous l’eau. C’est une supposition présentée comme un fait : la bête grandit dans le récit.'},
        {l:'Du Dr Lenoir, qui a étudié la photo en détail.',r:'L’article ne cite aucune source pour ce chiffre, et le Dr Lenoir n’y est pas mentionné. Le chiffre a simplement grossi.'}]},
      {p:'Grille des sources : sur quoi l’article s’appuie-t-il ?',opts:[
        {l:'Sur la photo, la mairie et un témoin : rien d’indépendant ni de vérifié.',ok:1,notion:'recoupement',r:'Oui. Personne n’a contacté l’auteur de la photo ni vérifié l’original. Et le témoin avait entendu la rumeur la veille.'},
        {l:'Sur trois sources différentes : c’est un recoupement en règle.',pr:1,r:'Recouper, c’est croiser des sources indépendantes. Ici, la mairie a relayé la photo, et le témoin avait été prévenu la veille : rien d’indépendant.'},
        {l:'Sur une enquête de terrain : le journaliste est allé au loch.',r:'Relis : « aurait été photographiée », « affirme ». Aucune visite ni vérification n’est mentionnée.'}]}]},
  dossier:{t:'Le dossier de presse',sub:'Mairie de Glenmorran · « Glenmorran, le loch aux légendes »',view:()=>`<div class="shop" style="background:#eef6ee;border-color:#9fc4a0;color:#1c2a1c"><div class="mast" style="color:#2a6a3a">Glenmorran, le loch aux légendes</div><div style="font-size:14px">Festival de Nessie · 12, 13 et 14 décembre</div><div class="items"><div class="it">Balades « sur les traces de Nessie »<br><b>10 £</b></div><div class="it">Peluches, mugs, cartes postales<br><b>boutique officielle</b></div><div class="it">Conférence du Dr Lenoir<br>dédicace de son livre</div><div class="it">Hôtels et B&B partenaires<br>réservez vite !</div></div><div style="font-size:12px;margin-top:8px;color:#555">Contact presse : Kirsty, chargée de communication · Imprimerie des Highlands · achevé d’imprimer le 5 novembre</div></div>`,
    qs:[{p:'Grille des sources : quelle est l’intention de ce document ?',opts:[
        {l:'Promouvoir le village : c’est de la communication, pas de l’information.',ok:1,notion:'communication',r:'Oui. Un dossier de presse choisit ce qu’il montre pour attirer du monde. On ne lui demande pas d’être neutre, mais on ne le prend pas pour une enquête.'},
        {l:'Informer la presse des faits : c’est un document officiel de la mairie.',pr:1,r:'Officiel ne veut pas dire neutre. Balades payantes, boutique, hôtels : il s’agit de promouvoir.'},
        {l:'Raconter la légende : c’est un document culturel sur le patrimoine.',r:'Il y a de la légende, mais regarde la boutique, les prix, les hôtels : l’intention est de promouvoir le festival.'}]},
      {p:'En bas de la dernière page : « achevé d’imprimer le 5 novembre ». La photo date du 9. Qu’en conclure ?',opts:[
        {l:'Que le festival de Nessie était prêt avant son « retour ».',ok:1,notion:'fiabilite',r:'Exactement. Tout le programme parle du retour de Nessie… imprimé quatre jours avant qu’elle « réapparaisse ».',then:[{clue:'brochure'}]},
        {l:'Que l’imprimeur s’est sûrement trompé de date.',r:'Une erreur est toujours possible, mais elle tombe bien mal. Le plus simple : le festival était prêt avant la photo.',then:[{clue:'brochure'}]},
        {l:'Que le festival était prévu de toute façon, la bête n’est qu’un bonus.',pr:1,r:'Tout le programme repose sur le retour de Nessie, qui n’avait pas encore « eu lieu ». Le festival était prêt avant la photo.',then:[{clue:'brochure'}]}]}]},
  catalogue:{t:'Le catalogue AufblasWelt',sub:'Site du loueur · rubrique « Créatures »',view:()=>`<div class="shop"><div class="mast">AufblasWelt</div><div style="font-size:14px">Location de structures gonflables pour vos fêtes et animations</div><div class="items"><div class="it"><b>Dragon des mers</b> · 4 m hors de l’eau<br>vert, lesté, « effet saisissant à l’aube »<br><b>690 £ / 30 jours</b></div><div class="it">Livraison en fourgon<br>compresseur fourni<br>retour sous 30 jours</div></div><div style="font-size:13px;margin-top:8px">« Idéal pour animer un plan d’eau, une fête de village, un festival… »</div></div>`,
    qs:[{p:'Le « Dragon des mers » ressemble trait pour trait à la bête de la photo. Est-ce une preuve ?',opts:[
        {l:'Une piste forte, à recouper avec un indice trouvé sur place.',ok:1,notion:'recoupement',r:'Oui. Il faut maintenant un élément matériel : l’objet, une trace, ou celui qui l’a loué.'},
        {l:'Oui : même tête, même couleur, même taille, l’affaire est réglée.',pr:1,r:'Une ressemblance, même parfaite, ne dit pas que CE dragon était dans CE loch. Il faut un indice sur place.'},
        {l:'Non : des milliers de jouets ressemblent à des dragons.',r:'Celui-ci est loué pour « animer un plan d’eau » et mesure 4 m, comme sur la photo. C’est une piste forte, à recouper.'}]}]}
};
