/* ---------- story data : Le renifleur (1979), d’après l’affaire réelle des « avions renifleurs » ---------- */
const JOBS={
  scientifique:{n:'Scientifique',look:'pj_sci',base:{cool:0,charmeur:-1,coriace:1,fute:3},
    meth:'Tu proposes des protocoles pour tester les hypothèses : on ne change qu’une chose à la fois, et on observe ce qui se passe.',
    know:['extraordinaire','aveugle','jargon','charge'],
    talents:{secours:['Premiers secours','Une fois par enquête, tu regagnes 1 Point de Vie (bouton dans ta fiche).'],
      chimiste:['Petit chimiste','Ton kit portatif de chimie identifie une substance : une action en plus sur certains lieux.'],
      systemique:['Vision systémique','Une fois par enquête, tu fais le point : résumé des faits et piste à creuser (bouton dans ta fiche).']}},
  psychologue:{n:'Psychologue',look:'pj_psy',base:{cool:3,charmeur:1,coriace:-1,fute:0},
    meth:'Tu aides ton interlocuteur à exprimer comment il en est venu à croire, sans chercher à rien lui prouver.',
    know:['irrecuperables','temoignage','boomerang','interet'],
    talents:{empathique:['Empathique','En discutant calmement avec quelqu’un, tu cernes son état d’esprit : un sujet en plus dans les dialogues.'],
      apaisant:['Apaisant','Une fois par enquête, tu retrouves ton calme et regagnes 1 Point de Raison (bouton dans ta fiche).'],
      confident:['Confident','Tu sais tirer les vers du nez : +1 à tous tes tests pour convaincre quelqu’un de parler ou d’aider.']}},
  journaliste:{n:'Journaliste',look:'pj_jou',base:{cool:1,charmeur:1,coriace:0,fute:1},
    meth:'Ta déontologie t’interdit de rapporter un fait que tu sais faux ou que tu n’as pas vérifié. Tu remontes à la source, et tu protèges tes sources.',
    know:['source','recoupement','protection','autorite'],
    talents:{photographe:['Photographe de presse','Tu es avantagé·e pour repérer un détail caché ou un trucage sur une image.'],
      polyglotte:['Polyglotte','Tu lis couramment plusieurs langues : certaines notes n’ont pas de secret pour toi.'],
      informateur:['Informateur','Une fois par enquête, ton réseau te livre une information capitale (bouton dans ta fiche).']}},
  prestidigitateur:{n:'Prestidigitateur',look:'pj_pre',base:{cool:0,charmeur:3,coriace:0,fute:0},
    meth:'Tu n’expliques pas le tour : tu prouves aux spectateurs que tu peux le refaire, et même l’améliorer.',
    know:['extraordinaire','refaire','precedent','aveugle'],
    talents:{insaisissable:['Insaisissable','Aucune serrure ne te résiste : tu es avantagé·e pour en crocheter une.'],
      perspicace:['Perspicace','Si tu observes calmement une image ou un lieu, +1 pour comprendre « le truc ».'],
      manipulateur:['Manipulateur','Tu peux induire un personnage en erreur par un subterfuge convaincant, sans lancer les dés.']}}
};
const NOTIONS={
  extraordinaire:{t:'Une allégation extraordinaire nécessite une preuve plus qu’ordinaire',l:'Démarche zététique',d:'Une machine qui « voit » le pétrole à des kilomètres sous terre, depuis un avion, bouleverserait toute la physique. Plus l’affirmation sort du cadre connu, plus il faut de preuves solides et indépendantes.'},
  aveugle:{t:'Le test en aveugle',l:'Méthode scientifique',d:'Pour tester un « détecteur », celui qui l’utilise ne doit pas savoir ce qu’il y a à détecter. Si l’inventeur choisit lui-même l’objet ou le lieu, le test ne prouve rien.'},
  secret:{t:'Le secret qui empêche toute vérification',l:'Démarche zététique',d:'« On ne peut rien vous montrer, c’est secret. » Une affirmation que personne n’a le droit de vérifier n’est pas une preuve : c’est une promesse.'},
  autorite:{t:'L’argument d’autorité',l:'Sophismes',d:'« Un ancien ministre le recommande, le président a donné son accord. » Le prestige de ceux qui soutiennent une idée ne dit rien de sa vérité.'},
  expertise:{t:'L’expert hors de son domaine',l:'Sophismes',d:'Un homme politique, un banquier ou un général peut être compétent dans son métier sans rien connaître à la géophysique.'},
  confirmation:{t:'Le biais de confirmation',l:'Psychologie et croyance',d:'On retient les « succès » qui confirment ce qu’on espère, et on oublie les échecs. Trouver du pétrole là où l’on savait déjà qu’il y en avait ne prouve rien.'},
  irrecuperables:{t:'Le piège des coûts irrécupérables',l:'Psychologie et décision',d:'« On a déjà dépensé tant, on ne peut pas arrêter maintenant. » L’argent déjà perdu ne doit pas décider de la suite : seule compte la question « est-ce que ça marche ? »'},
  urgence:{t:'L’urgence fabriquée',l:'Psychologie et manipulation',d:'« Signez ce soir, sinon les Américains rachètent tout ! » Presser quelqu’un de décider l’empêche de vérifier. C’est une technique classique des escrocs.'},
  jargon:{t:'Le jargon pseudo-scientifique',l:'Démarche zététique',d:'Des mots savants mis bout à bout (« résonance gravifique », « ondes telluriques ») impressionnent sans rien expliquer. Une vraie explication peut être vérifiée par d’autres.'},
  pairs:{t:'La vérification par les pairs',l:'Méthode scientifique',d:'Une découverte scientifique est publiée pour que d’autres chercheurs puissent la vérifier et la refaire. Un procédé que personne n’a le droit d’examiner n’est pas de la science.'},
  adhoc:{t:'L’excuse sur mesure (hypothèse ad hoc)',l:'Démarche zététique',d:'Quand un test échoue, on invente une explication qui sauve l’idée : « on a mal foré », « la machine était déréglée ». Une idée qu’aucun échec ne peut réfuter ne vaut rien.'},
  personne:{t:'Attaquer la personne plutôt que l’argument',l:'Sophismes',d:'« C’est un aigri, un jaloux. » Discréditer celui qui critique évite de répondre à sa critique.'},
  temoignage:{t:'Un témoignage sincère n’est pas une preuve',l:'Psychologie et croyance',d:'Un témoin peut être de bonne foi et se tromper : on recoupe toujours un témoignage avec des faits.'},
  interet:{t:'Le conflit d’intérêts',l:'Psychologie et manipulation',d:'Quand on gagne quelque chose à ce qu’une histoire soit vraie, son avis sur elle compte moins. Ce n’est pas forcément un mensonge, c’est un biais à garder en tête.'},
  juge:{t:'Juge et partie',l:'Démarche d’enquête',d:'Si ceux qui vendent la machine sont aussi les seuls à dire si elle a « réussi », personne ne contrôle rien.'},
  protection:{t:'La protection des sources',l:'Déontologie du journaliste',d:'Un témoin qui parle sous condition d’anonymat doit le rester. Le trahir, c’est l’exposer… et perdre toutes les sources à venir.'},
  presomption:{t:'Présomption n’est pas preuve',l:'Démarche d’enquête',d:'Un faisceau d’éléments troublants oriente l’enquête, il ne la conclut pas. Accuser sans preuve, c’est risquer de se tromper de coupable.'},
  profiter:{t:'Profiter n’est pas organiser',l:'Démarche d’enquête',d:'« À qui profite le crime ? » donne une piste, pas un coupable. Beaucoup de gens profitent d’une affaire sans l’avoir montée : il faut des faits qui relient la personne à la tromperie elle-même.'},
  charge:{t:'La charge de la preuve',l:'Démarche zététique',d:'C’est à celui qui affirme qu’une machine marche de le prouver. « Prouvez-moi qu’elle ne marche pas ! » renverse la charge.'},
  precedent:{t:'Le précédent des « rayons N »',l:'Culture générale',d:'En 1903, le physicien Blondlot croit découvrir des « rayons N ». Le physicien Robert Wood retire en cachette une pièce de l’appareil : Blondlot continue de « voir » les rayons. Ils n’existaient pas.'},
  boomerang:{t:'Effet boomerang',l:'Psychologie et croyance',d:'Contre-argumenter une croyance de front est inefficace : l’interlocuteur se sent attaqué et sa croyance peut se renforcer.'},
  auteur:{t:'Qui est l’auteur ?',l:'Outil du bibliothécaire · grille d’évaluation des sources',d:'Est-il identifiable ? A-t-il une raison d’être cru ? Donne-t-il ses sources ? Sans réponse, on ne peut pas se fier au document.'},
  fiabilite:{t:'Évaluer la fiabilité d’une source',l:'Outil du bibliothécaire · grille d’évaluation des sources',d:'Auteur, date, intention, sources citées : on juge un document sur ces critères, pas sur ce qu’il nous fait plaisir de lire.'},
  source:{t:'Remonter à la source',l:'Outil du journaliste · tableau récapitulatif',d:'On retrace le parcours d’une information, date par date, pour voir d’où elle part et qui l’a poussée.'},
  recoupement:{t:'Recouper ses sources',l:'Journalisme',d:'Une information est solide quand des sources indépendantes la confirment. Les inventeurs qui disent que leur machine marche ne font qu’une seule source.'},
  ockham:{t:'Le rasoir d’Ockham',l:'Outil de l’archéologue · échelle de la confiance',d:'Entre plusieurs hypothèses qui expliquent les mêmes « détections », on examine d’abord celle qui demande le moins de suppositions nouvelles.'},
  certitude:{t:'Le degré de certitude',l:'Outil de l’archéologue · échelle de la confiance',d:'Ni « vrai » ni « faux » d’emblée : on donne à chaque hypothèse une note de confiance, qu’on révise à chaque nouvel élément.'},
  protocole:{t:'Tester une seule variable à la fois',l:'Méthode du scientifique',d:'Un protocole : on reproduit les conditions, on change un seul élément, on compare. Sinon, impossible de savoir ce qui cause l’effet.'},
  entretien:{t:'Faire exprimer plutôt que contredire',l:'Méthode du psychologue',d:'Demander « racontez-moi » amène l’autre à examiner lui-même les raisons de sa croyance, sans se braquer.'},
  verif:{t:'Vérifier avant de diffuser',l:'Méthode du journaliste',d:'La déontologie interdit de rapporter un fait que l’on sait faux ou que l’on n’a pas vérifié.'},
  refaire:{t:'Refaire le tour',l:'Méthode du prestidigitateur',d:'Si l’on peut reproduire le « prodige » avec un simple truc, le prodige n’a plus rien d’extraordinaire.'},
  qqoqcp:{t:'La méthode QQOQCP',l:'Outil du détective privé · carnet de notes',d:'Qui ? Quand ? Où ? Quoi ? Comment ? Pourquoi ? Et pour chaque note, sa source.'}
};
/* id:[titre, texte, source, case QQOQCP] */
const CLUES={
  machine:['Le « renifleur »','Selon ses inventeurs, une boîte placée dans un avion « voit » le pétrole et l’eau à des kilomètres sous terre, et en affiche l’image sur un écran de télévision.','Hangar de l’aérodrome','quoi'],
  scelle:['Une boîte que personne ne peut ouvrir','La boîte noire est scellée au plomb, avec l’étiquette « SECRET DÉFENSE · NE PAS OUVRIR ». Seul le technicien du comte y touche.','Cabine de l’avion','comment'],
  scelle_ouvert:['Un scellé souvent refondu','Le plomb du scellé porte des traces de soudure récentes, superposées : on ouvre et on referme la boîte très souvent, malgré le « secret ».','Kit de chimie','comment'],
  vols:['Des vols toujours au même endroit','Le carnet de vols de 1976 à 1979 : Lacq, Parentis, Lacq, Parentis, Brest… Les plans de vol sont remis par le comte la veille de chaque vol.','Carnet de vols','ou'],
  connus:['Des « découvertes » déjà connues','Les zones où la machine a « trouvé » du pétrole sont celles de la carte des gisements connus : Lacq (découvert en 1951), Parentis (1954). Rien de nouveau.','Carte des gisements','quoi'],
  capteur:['Aucun capteur vers l’extérieur','Sous la boîte, le plancher et la carlingue sont intacts : pas une trappe, pas une antenne, pas un hublot. La boîte est seulement branchée sur le courant de l’avion.','Carlingue de l’avion','comment'],
  bandes:['Des cassettes étiquetées la veille','Dans l’armoire du technicien : des cassettes vidéo étiquetées à la main, « Lacq 12/03 », « Parentis 14/03 »… datées de la veille de chaque vol, avec les images qui « apparaîtront » à l’écran.','Armoire du technicien','comment'],
  bandes_it:['Les notes en italien','Sur la boîte de cassettes, une note en italien : « Immagini preparate secondo le carte. Non confondere le date ! » Images préparées d’après les cartes. Ne pas confondre les dates !','Armoire du technicien','comment'],
  josiane_vu:['Josiane a tout vu','La veille de chaque vol, Josiane voit le technicien glisser une cassette dans la boîte noire, puis la refermer au plomb. Une fois, il s’est trompé : l’écran montrait Lacq pendant qu’on survolait la Champagne.','Josiane (témoin anonyme)','qui'],
  marc_profit:['Air Prospection, grand gagnant','La compagnie de Marc Dumesnil, créée en 1976, loue tous les avions du projet. Elle vient d’acheter un quadriréacteur avec l’argent des contrats.','Marc Dumesnil','qui'],
  marc_alibi:['Dumesnil n’a jamais la clef','Marc Dumesnil loue les avions, mais n’a jamais eu accès à la boîte. Ses pilotes doivent même sortir quand le technicien la règle. Ses factures de location sont au prix normal.','Marc Dumesnil','qui'],
  plans:['Les plans de vol viennent du comte','D’après le chef pilote, c’est le comte qui fixe chaque soir la zone à survoler le lendemain. Jamais Pétrolia.','Marc Dumesnil','qui'],
  crise:['La peur de manquer de pétrole','Depuis le choc pétrolier de 1973, le prix du pétrole a quadruplé. La France n’en produit presque pas : trouver un gisement serait une affaire d’État.','Bernard Rouvier','pourquoi'],
  argent:['Déjà plus de 600 millions de francs','Trois contrats depuis 1976 : plus de 600 millions de francs déjà versés. L’avenant de ce soir en ajoute 200 de plus.','Bernard Rouvier','quoi'],
  accord:['Un accord au plus haut niveau','Le président de la République et le Premier ministre ont donné leur accord au projet, sur la recommandation d’Armand Delorme, ancien président du Conseil.','Bernard Rouvier','qui'],
  geologue:['Le géologue en chef avait prévenu','Note de 1977 du géologue en chef de Pétrolia : « Toutes les détections correspondent à des gisements déjà connus. Je demande un essai en aveugle. » Mention manuscrite : « Classé. »','Classeur du bureau','quand'],
  uranium:['De l’« uranium » près de Brest','Télex de 1977 : la machine aurait détecté un gisement d’uranium près de Brest, dans une zone militaire. Depuis, tout le projet est classé secret défense.','Bureau de Pétrolia','quand'],
  brest:['Rien sous Brest','Les forages du Bureau de recherches géologiques ont été menés à l’endroit indiqué : aucune trace d’uranium.','Recherche par téléphone','quoi'],
  sofimar:['Le paiement part au Panama','Le contrat prévoit de verser l’argent à la société « Sofimar Holding », domiciliée à Panama, et non aux inventeurs eux-mêmes.','Contrat n° 3','pourquoi'],
  sofimar_rc:['Sofimar, une coquille vide','Registre du commerce de Panama : Sofimar Holding, créée en 1976, sans employés. Administrateurs : le comte de Montferrand et Maître Gérard Vasseur.','Recherche par téléphone','qui'],
  informateur:['Le tuyau de ton informateur','Ton contact dans une banque suisse : l’argent de Pétrolia arrive chez Sofimar, à Panama, puis repart aussitôt vers des comptes personnels du comte et de son avocat.','Informateur','pourquoi'],
  brevet:['Aucun brevet','L’Institut national de la propriété industrielle n’a aucun brevet au nom du comte ou de son technicien. Le procédé n’a jamais été décrit nulle part.','Recherche par téléphone','comment'],
  comte_passe:['Le comte, un inventeur en série','Archives de presse : en 1968, le comte vendait déjà un « détecteur d’eau à distance » à des communes rurales. Aucune source n’a jamais été trouvée.','Recherche par téléphone','qui'],
  rayons:['Le précédent des rayons N','1903 : le physicien Blondlot « voit » des rayons inconnus. Robert Wood retire en cachette le prisme de l’appareil : Blondlot les voit toujours. Le test caché a tout révélé.','Pr Hermant','comment'],
  hermant:['Le conseil du Pr Hermant','« Ne regardez pas leur démonstration, faites la vôtre : un objet qu’ils ne connaissent pas, modifié en secret. Si la machine voit vraiment, elle verra la modification. »','Pr Hermant','comment'],
  enzo_tele:['Un ancien réparateur de télévisions','Enzo Bellini réparait des téléviseurs à Milan. Il sait enregistrer et diffuser des images sur un écran, mais n’a aucune formation de physicien.','Enzo Bellini','qui'],
  banderegle:['La cassette « Règle 30 cm »','Dans la console de démonstration : une cassette étiquetée « Riga 30 cm · dimostrazione 18h ». L’image de ce soir est déjà prête.','Console de démonstration','comment'],
  enzo_aveu:['Enzo craque','Enzo avoue : « L’écran ne montre que ce que je prépare. Le comte me donne les cartes, je fabrique les images. Au début j’y croyais, moi aussi… »','Enzo Bellini','qui'],
  test:['Le test de la règle pliée','Tu as plié la règle en cachette derrière le mur : l’écran a montré une règle bien droite. L’image était préparée d’avance.','Démonstration','comment'],
  circuit:['Tout part des inventeurs','Zones de vol choisies par le comte, images préparées par son technicien, résultats annoncés par eux seuls, argent versé à leur société : personne d’indépendant n’a jamais rien vérifié.','Tableau récapitulatif','pourquoi']
};
const PROOF=['test','bandes','bandes_it','josiane_vu','capteur','banderegle','enzo_aveu','scelle_ouvert','connus','vols','geologue','informateur','sofimar_rc','brest'];
const STRONG=['test','bandes','josiane_vu','capteur','banderegle','enzo_aveu','bandes_it'];
const MOTIVE=['sofimar','sofimar_rc','informateur','argent','circuit'];
const QQ=[['qui','Qui ?'],['quand','Quand ?'],['ou','Où ?'],['quoi','Quoi ?'],['comment','Comment ?'],['pourquoi','Pourquoi ?']];

const fresh=()=>({job:null,talent:null,name:'',clues:[],pieces:[],ans:{},notions:[],xp:0,pr:2,pv:2,seen:{},f:{phase:'hangar'},used:{},conf:{h1:5,h2:5,h3:5},clock:1035,live:1080,over:false,unread:0});
let S=fresh();
const has=id=>S.clues.includes(id);
const J=()=>JOBS[S.job]||JOBS.journaliste;
const job=j=>S.job===j,tal=t=>S.talent===t,ph=()=>S.f.phase;
const prMax=()=>2+(J().base.cool>=3?1:0),pvMax=()=>2+(J().base.coriace>=3?1:0);
const proofN=()=>PROOF.filter(has).length,strongN=()=>STRONG.filter(has).length;
const srcN=()=>S.pieces.filter(p=>{const q=PIECES[p].qs;return q.some((x,i)=>S.ans[p+i]!==undefined)&&q.every((x,i)=>S.ans[p+i]!==undefined||(x.need&&!has(x.need)))}).length;
const hhmm=m=>`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`;

const LOOK={
  comte:{skin:'#ecc8aa',hair:'short',hairC:'#d8d8d4',top:'#2a2a33',inner:'#efe6d2',pants:'#1d1d24',shoes:'#141414',scarf:'#7a1e2a',brow:'up',bg:'#2f2a33'},
  enzo:{skin:'#d9a882',hair:'curly',hairC:'#2a1a10',top:'#e9e6dc',inner:'#3a4a5a',pants:'#2e2e3a',shoes:'#2a1e18',brow:'nervous',bg:'#2b2f3a'},
  avocat:{skin:'#e8c4a4',hair:'bald',hairC:'#8a8a84',top:'#1c1c24',inner:'#efe6d2',pants:'#1c1c24',shoes:'#141414',glasses:'square',brow:'calm',bg:'#2a2a2a'},
  directeur:{skin:'#e9c4a8',hair:'short',hairC:'#6a6a64',top:'#3a4a5a',inner:'#efe6d2',pants:'#25262c',shoes:'#141414',brow:'worried',bg:'#2f3a4a'},
  josiane:{skin:'#f0caa8',hair:'bun',hairC:'#8a4a2a',top:'#2c4a7a',inner:'#2c4a7a',pants:'#2c4a7a',shoes:'#141414',brow:'nervous',bg:'#2a3340'},
  marc:{skin:'#d8a880',hair:'short',hairC:'#3a2a1a',top:'#5a4a36',inner:'#efe6d2',pants:'#2a2c33',shoes:'#2a1e18',brow:'up',bg:'#3b3324'},
  pj_sci:{skin:'#e9c4a8',hair:'bun',hairC:'#5a3a22',top:'#3d6a7a',inner:'#efe6d2',pants:'#2a2c33',shoes:'#2a1e18',glasses:'square',brow:'calm',bg:'#2f3a4a'},
  pj_psy:{skin:'#8d5a3b',hair:'curly',hairC:'#1e130d',top:'#7a4a6a',pants:'#2e2e3a',shoes:'#2a1e18',brow:'calm',bg:'#3b2a33'},
  pj_jou:{skin:'#f0caa8',hair:'short',hairC:'#6b4a2e',top:'#8a6a45',inner:'#efe6d2',pants:'#2e4a7a',shoes:'#3a2a20',scarf:'#b8322a',brow:'up',bg:'#3b3324'},
  pj_pre:{skin:'#c99672',hair:'beanie',hairC:'#1e130d',hat:'#16161a',top:'#16161a',inner:'#b8322a',pants:'#1c1c21',shoes:'#141414',brow:'up',bg:'#3a1c22'}
};

const NPC={
  josiane:{name:'Josiane',role:'mécanicienne de l’aérodrome',look:LOOK.josiane,
    greet:[{n:'Attention à la flaque d’huile. Vous êtes avec qui, vous ? Pétrolia ? Les inventeurs ? Ici, tout le monde a l’air de savoir ce qu’il fait, sauf moi.'}],
    again:'Oui ? J’ai un moteur à remonter.',
    topics:[
      {id:'avion',q:'« Vous vous occupez de cet avion ? »',steps:[{n:'Des moteurs, de la carlingue, de tout ce qui vole. Mais pas de la boîte noire : celle-là, interdit d’y toucher. Même moi, je n’ai pas le droit de regarder dedans.'},()=>{spend(1)}]},
      {id:'boss',q:'« Votre patron, c’est Monsieur Dumesnil ? »',steps:[{n:'Oui, je suis employée d’Air Prospection. Il est là-bas, près de l’avion. Il a l’air content de lui, ces temps-ci.'},{d:'Elle baisse la voix et jette un coup d’œil vers Dumesnil.'},{n:'Si je dis un mot de travers, je perds ma place. J’ai deux gamins.'},()=>{S.f.josPeur=1;spend(1)}]},
      {id:'bizarre',q:'« Vous avez remarqué quelque chose de bizarre, avec cette boîte ? »',when:()=>!S.f.josAide&&!S.f.josFerme,repeat:1,steps:()=>[()=>{spend(1)},
        {roll:'charmeur',conv:1,why:'Convaincre Josiane de te confier ce qu’elle a vu',adv:()=>!!S.f.empJos||!!S.f.josPeur,dis:()=>!!S.f.josRefus,
          full:[{n:'Bon. Je vais vous le dire. Mais à une condition.'},()=>JOS_PROMESSE],
          mixed:[{n:'Vous allez me faire virer, vous… Bon. Je veux bien vous le dire, mais à une condition.'},()=>{spend(2)},()=>JOS_PROMESSE],
          fail:[{n:'Je ne vous connais pas. Je n’ai rien vu, rien entendu. J’ai du travail.'},()=>{S.f.josRefus=1}]}]},
      {id:'cassettes',q:'« Racontez-moi ce que vous voyez, la veille des vols. »',when:()=>!!S.f.josAide,steps:[{n:'La veille de chaque vol, l’Italien, Bellini, arrive le soir avec une cassette. Il ouvre la boîte, il glisse la cassette dedans, et il remet un plomb tout neuf. Toujours le soir, toujours seul.'},{n:'Et un jour, je vous jure, il s’est trompé. On survolait la Champagne, et l’écran montrait le gisement de Lacq. Il est devenu tout blanc, il a tout éteint en disant que la machine « captait mal ».'},{clue:'josiane_vu'},()=>{spend(1)},
        {ask:'Josiane ne sait pas ce qu’il y a sur les cassettes. Que vaut son témoignage ?',opts:[
          {l:'Un indice fort, à recouper avec un fait matériel : les cassettes elles-mêmes.',ok:1,notion:'temoignage',r:'Exactement. Son récit est précis et daté, mais il faut maintenant voir ces cassettes, ou ce que la boîte affiche vraiment.'},
          {l:'Une preuve suffisante : elle a vu la fraude de ses propres yeux.',pr:1,r:'Elle a vu des cassettes, pas leur contenu. Un témoignage, même précis et sincère, se recoupe avec des faits.'},
          {l:'Pas grand-chose : une mécanicienne ne comprend rien à l’électronique.',r:'Tu juges le témoin, pas ce qu’il raconte. Elle décrit des gestes précis : à recouper, pas à rejeter.'}]}]},
      {id:'trappe',q:'« Comment la boîte capte-t-elle ce qu’il y a sous terre ? »',when:()=>!!S.f.josAide,steps:[{n:'Justement. J’ai refait tout le plancher l’an dernier. Sous la boîte, il n’y a rien : pas de trappe, pas d’antenne, pas de hublot. Juste un câble électrique, branché sur le courant de bord.'},{n:'Une boîte enfermée dans un avion en métal, qui « voit » à des kilomètres sous terre ? Moi, je ne suis que mécanicienne, mais quand même.'},()=>{S.f.josTrappe=1;spend(1)}]},
      {id:'cle',q:'« Bellini range ses affaires quelque part, ici ? »',when:()=>!!S.f.josAide&&!S.f.cleArmoire,steps:[{n:'L’armoire grise, au fond du hangar. C’est la sienne, mais il y a un extincteur dedans, alors j’ai le double de la clef. Règlement de sécurité.'},{d:'Elle décroche une petite clef de son trousseau et la pose sur l’établi, sans te regarder.'},{n:'Vous l’avez trouvée par terre. Pas par moi.'},()=>{S.f.cleArmoire=1;spend(1)}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Josiane a peur pour son emploi, pas pour elle-même. Elle a des doutes depuis des mois et personne ne l’a jamais écoutée. Elle parlera si elle est sûre de rester dans l’ombre.'},()=>{S.f.empJos=1}]}
    ]},
  marc:{name:'Marc Dumesnil',role:'patron de la compagnie Air Prospection',look:LOOK.marc,
    greet:[{n:'Marc Dumesnil, Air Prospection. C’est moi qui fournis les avions, les pilotes, le carburant. Le renifleur, c’est l’avenir, et l’avenir vole sur mes appareils !'}],
    again:'Encore vous ? Faites vite, j’ai un plan de vol à signer.',
    topics:[
      {id:'compagnie',q:'« Votre compagnie existe depuis longtemps ? »',steps:[{n:'Depuis 1976, comme le projet ! J’ai commencé avec un petit bimoteur. Aujourd’hui j’ai quatre avions, et je viens d’acheter un quadriréacteur. Grâce aux contrats de Pétrolia, je ne vous le cache pas.'},{clue:'marc_profit'},()=>{S.f.marcSuspect=1;spend(1)},
        {ask:'Marc Dumesnil s’est enrichi grâce au renifleur. Qu’en conclus-tu ?',opts:[
          {l:'C’est une piste : reste à savoir s’il a agi, ou s’il profite seulement.',ok:1,notion:'profiter',r:'Exactement. « À qui profite le crime ? » oriente l’enquête, il ne désigne pas un coupable. A-t-il accès à la boîte ? Choisit-il les zones de vol ?'},
          {l:'C’est sans doute lui : il est le premier à profiter de toute l’affaire.',pr:1,r:'Profiter d’une affaire ne prouve pas qu’on l’a montée. Il faut des faits qui relient Dumesnil à la tromperie elle-même.'},
          {l:'Ce n’est pas lui : un loueur d’avions ne touche pas à l’électronique.',r:'Tu l’écartes à cause de son métier, pas à cause des faits. Ni coupable ni innocent d’office : il faut vérifier.'}]}]},
      {id:'alibi',q:'« Vous avez accès à la boîte noire ? »',when:()=>!!S.f.marcSuspect,steps:[{n:'Moi ? Jamais ! Ni moi, ni mes pilotes. Quand Bellini règle sa boîte, il nous fait tous sortir de l’avion. Secret défense, paraît-il.'},{n:'Et mes factures, vous pouvez les éplucher : je loue au prix du marché. Je gagne de l’argent parce que je vole beaucoup, c’est tout.'},{clue:'marc_alibi'},()=>{S.f.marcSuspect=0;spend(1)}]},
      {id:'vols',q:'« Qui décide où l’avion doit voler ? »',steps:[{n:'Le comte. Chaque soir, il donne la zone du lendemain à mon chef pilote. Jamais Pétrolia, jamais moi. Les « grands inventeurs » savent où chercher, faut croire.'},{clue:'plans'},()=>{spend(1)}]},
      {id:'croire',q:'« Franchement, vous y croyez, vous, à cette machine ? »',steps:[{n:'Si j’y crois ? Elle a trouvé Lacq, elle a trouvé Parentis ! Des gisements énormes ! Vous voulez quoi de plus ?'},()=>{spend(1)},
        {ask:'« Elle a trouvé Lacq et Parentis ! » Que vaut cet argument ?',opts:[
          {l:'Il faut vérifier si ces gisements étaient déjà connus avant les vols.',ok:1,notion:'confirmation',r:'Oui. Si ces gisements étaient connus, les « trouver » ne prouve rien. Retenir les succès sans se demander s’ils étaient prévisibles, c’est le biais de confirmation.'},
          {l:'Il est solide : deux gisements énormes, ce n’est pas un hasard.',pr:1,r:'Ce n’est pas un hasard, en effet… si l’on savait déjà qu’ils étaient là. Il faut d’abord vérifier depuis quand on les connaît.'},
          {l:'Il ne vaut rien : Dumesnil gagne de l’argent, il dirait n’importe quoi.',r:'Son intérêt rend son avis biaisé, mais l’argument mérite d’être examiné : depuis quand connaît-on Lacq et Parentis ?'}]}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Dumesnil est un homme d’affaires heureux, sans arrière-pensée. Il ne s’est jamais demandé si la machine marchait : tant que les avions volent, il est payé.'}]}
    ]},
  enzo:{name:'Enzo Bellini',role:'technicien du comte',look:LOOK.enzo,
    greet:()=>ph()==='hangar'?[{n:'Buonasera… Pardon, bonsoir. Ne touchez pas à l’avion, s’il vous plaît. Le comte n’aime pas.'}]:[{n:'Ah, c’est vous. La démonstration va bientôt commencer. Tout est prêt.'}],
    again:'Sì ? Je suis occupé.',
    topics:[
      {id:'machine',q:'« Comment fonctionne la machine ? »',steps:[{n:'Moi, je ne suis que le technicien. Le génie, c’est le comte. Je branche, je règle l’écran, je fais en sorte que l’image soit belle.'},{m:'Et avant de travailler pour le comte ?'},{n:'Je réparais les télévisions, à Milan. Les images, je connais.'},{clue:'enzo_tele'},()=>{spend(1)}]},
      {id:'cassettes',q:'« Ces cassettes que vous mettez dans la boîte, la veille des vols, c’est quoi ? »',when:()=>has('josiane_vu')||has('bandes'),steps:[{d:'Enzo pâlit et se met à parler très vite.'},{n:'Des… des étalonnages ! Pour régler la machine. C’est très technique. Qui vous a parlé de ça ?'},()=>{S.f.enzoTrouble=1;spend(1)}]},
      {id:'confier',q:'« Enzo, vous avez l’air à bout. Vous voulez qu’on en parle ? »',when:()=>!!S.f.enzoTrouble&&!has('enzo_aveu'),steps:()=>[()=>{spend(1)},
        {roll:'charmeur',conv:1,why:'Amener Enzo à dire ce qu’il sait',adv:()=>has('bandes')||has('capteur')||has('banderegle'),dis:()=>!!S.f.enzoAccuse,
          full:[{d:'Enzo regarde autour de lui, puis s’assoit sur une caisse, la tête dans les mains.'},{n:'L’écran ne montre que ce que je prépare. Le comte me donne les cartes de la veille, je fabrique les images. Au début, j’y croyais, moi aussi, je vous jure. Et puis… il y avait l’argent.'},{clue:'enzo_aveu'}],
          mixed:[{n:'Je… je ne peux rien dire. Demandez au comte qui choisit les zones de vol.'},{d:'Il s’éloigne et va murmurer quelque chose à l’oreille de Maître Vasseur.'},()=>{S.f.alerte=1}],
          fail:[{n:'Je n’ai rien à vous dire. Lasciatemi in pace !'}]}]},
      {id:'accuser',q:'« C’est vous qui truquez les images, avouez ! »',steps:[{d:'Enzo recule, livide.'},{n:'Mais… vous êtes fou ! Je vais appeler Maître Vasseur !'},()=>{S.f.enzoAccuse=1;S.f.alerte=1;spend(1)},
        {ask:'Tu viens d’accuser Enzo de front. Qu’est-ce qui cloche ?',opts:[
          {l:'Je n’ai que des présomptions : on n’accuse pas sans preuve.',ok:1,notion:'presomption',r:'Exactement. Des éléments troublants orientent une enquête, ils ne la concluent pas. Et maintenant, l’avocat est prévenu.'},
          {l:'Rien : il a pâli, c’est bien qu’il est coupable.',pr:1,r:'N’importe qui pâlit quand on l’accuse. Une réaction n’est pas une preuve : présomption n’est pas preuve.'},
          {l:'J’aurais dû l’accuser devant le directeur, pour qu’il ne puisse pas nier.',r:'Accuser sans preuve devant témoins, c’est pire : si tu te trompes, tu détruis quelqu’un. Présomption n’est pas preuve.'}]}]},
      {id:'ruse',q:'(Talent Manipulateur) « Le comte vous fait dire de lui confier la cassette de ce soir. »',when:()=>tal('manipulateur')&&!has('banderegle')&&ph()!=='bureau',steps:[{d:'Tu parles d’un ton pressé, comme quelqu’un qui rend service.'},{n:'Ah ? Il ne me dit jamais rien, celui-là… Tenez, mais rendez-la-lui en main propre, hein.'},{d:'Sans lancer les dés : Enzo te tend une cassette. L’étiquette dit « Riga 30 cm · dimostrazione 18h ».'},{clue:'banderegle'},()=>{spend(1)}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Enzo est rongé par la peur. Il évite ton regard, il vérifie sans cesse la porte. Il n’est pas le cerveau de l’affaire : quelqu’un de bienveillant pourrait le faire parler.'},()=>{S.f.enzoTrouble=1}]}
    ]},
  directeur:{name:'Bernard Rouvier',role:'directeur général adjoint de Pétrolia',look:LOOK.directeur,
    greet:[{n:'Bernard Rouvier, directeur général adjoint. Le Pr Hermant vous envoie, je sais. Regardez tout ce que vous voulez, mais je signe l’avenant à 18 h, après la démonstration.'}],
    again:'Vite, je relis le contrat.',
    topics:[
      {id:'crise',q:'« Pourquoi Pétrolia a-t-elle misé sur cette machine ? »',steps:[{n:'Vous avez oublié 1973 ? Le prix du pétrole a quadruplé du jour au lendemain. La France n’en a presque pas. Si cette machine marche, nous devenons indépendants. C’est une question de survie nationale.'},{clue:'crise'},()=>{spend(1)}]},
      {id:'argent',q:'« Combien Pétrolia a-t-elle déjà versé ? »',steps:[{n:'Plus de 600 millions de francs, en trois contrats. Et ce soir, 200 de plus.'},{n:'Vous comprenez bien qu’on ne peut pas tout arrêter maintenant. Tout cet argent serait perdu !'},{clue:'argent'},()=>{spend(1)},
        {ask:'« On ne peut pas arrêter maintenant, tout serait perdu. » Que vaut ce raisonnement ?',opts:[
          {l:'Rien : l’argent déjà versé est perdu quoi qu’on fasse, seule compte la suite.',ok:1,notion:'irrecuperables',r:'Exactement. Les 600 millions sont dépensés. La seule question est : la machine marche-t-elle ? Sinon, signer, c’est perdre 200 millions de plus.'},
          {l:'Il se tient : il serait absurde d’abandonner un projet presque abouti.',pr:1,r:'Rien ne dit que le projet soit « presque abouti ». C’est le piège des coûts irrécupérables : on continue pour ne pas avoir perdu pour rien.'},
          {l:'Il faut au moins attendre que la machine rembourse ce qu’elle a coûté.',r:'Attendre qu’elle « rembourse », c’est continuer à payer. Seule compte la question : est-ce qu’elle marche ?'}]}]},
      {id:'accord',q:'« Qui a autorisé le projet ? »',steps:[{n:'Le président de la République en personne, et le Premier ministre. Sur la recommandation d’Armand Delorme, ancien président du Conseil, un homme d’une probité totale. Vous croyez que ces gens-là se seraient laissé abuser ?'},{clue:'accord'},()=>{spend(1)},
        {ask:'« Le président lui-même a donné son accord. » Qu’en penses-tu ?',opts:[
          {l:'Ça ne prouve rien : un président n’est pas physicien, il a cru ce qu’on lui disait.',ok:1,notion:'autorite',r:'Exactement. Le prestige de ceux qui soutiennent un projet ne dit rien de sa valeur. C’est l’argument d’autorité.'},
          {l:'C’est rassurant : à ce niveau, on fait tout vérifier par des experts.',pr:1,r:'Justement : qui a vérifié ? Le projet est secret, et aucun physicien n’a pu examiner la machine. L’autorité ne remplace pas la vérification.'},
          {l:'C’est inquiétant : si le président est impliqué, c’est qu’il touche de l’argent.',r:'Tu n’en sais rien, et c’est une accusation grave. Retiens simplement que son accord ne prouve rien : c’est l’argument d’autorité.'}]}]},
      {id:'resultats',q:'« Qu’a trouvé la machine, concrètement ? »',steps:()=>[{n:'Du pétrole à Lacq ! À Parentis ! Exactement là où elle l’annonçait !'},...(has('connus')?[{m:'Lacq a été découvert en 1951, Parentis en 1954. Bien avant la machine.'},{n:'Euh… Oui, enfin, ça prouve qu’elle voit juste, non ?'}]:[]),()=>{spend(1)},
        {ask:'La machine a « trouvé » du pétrole à Lacq et à Parentis. Qu’est-ce que ça prouve ?',opts:[
          {l:'Rien tant qu’on ne l’a pas testée sur une zone dont personne ne sait rien.',ok:1,notion:'confirmation',r:'Oui. Trouver ce qu’on savait déjà ne prouve rien. On retient les « succès » qui confirment l’espoir : c’est le biais de confirmation.'},
          {l:'Qu’elle marche, puisque ses détections ont été confirmées par les forages.',pr:1,r:'Confirmées… sur des gisements exploités depuis vingt-cinq ans. Il faut un test sur une zone inconnue de ceux qui pilotent la machine.'},
          {l:'Qu’elle marche, mais seulement pour les très gros gisements.',r:'C’est une excuse sur mesure : on adapte l’idée pour qu’elle survive. Le vrai problème, c’est que ces gisements étaient déjà connus.'}]}]},
      {id:'geologue',q:'« Votre géologue en chef demandait un essai en aveugle. Pourquoi l’avoir classé ? »',when:()=>has('geologue'),steps:[{n:'Ricaud ? Un aigri, un jaloux. Il n’a jamais supporté qu’un comte sans diplôme trouve ce que ses équipes cherchaient depuis vingt ans.'},()=>{spend(1)},
        {ask:'Rouvier répond que le géologue est « un aigri, un jaloux ». Que penser de cette réponse ?',opts:[
          {l:'Elle attaque l’homme et évite sa question : pourquoi refuser un essai en aveugle ?',ok:1,notion:'personne',r:'Exactement. Que Ricaud soit jaloux ou non, sa demande reste juste. Discréditer celui qui critique évite de répondre à la critique.'},
          {l:'Elle est compréhensible : un expert jaloux n’est pas objectif.',pr:1,r:'Même jaloux, Ricaud pose une vraie question : pourquoi pas d’essai en aveugle ? Attaquer la personne n’y répond pas.'},
          {l:'Elle montre que Rouvier est complice de l’escroquerie.',r:'Trop vite. Il peut être sincère et aveuglé. Retiens qu’il attaque la personne au lieu de répondre à l’argument.'}]}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Rouvier est épuisé et terrifié. Il a défendu ce projet devant les ministres. Si la machine est fausse, c’est sa carrière qui s’écroule. Il veut y croire, de toutes ses forces.'}]}
    ]},
  avocat:{name:'Maître Vasseur',role:'avocat, intermédiaire de l’affaire',look:LOOK.avocat,
    greet:[{n:'Gérard Vasseur, avocat. Je représente les intérêts du comte. Je vous rappelle que tout ce qui concerne ce procédé est couvert par le secret défense.'}],
    again:'Je vous écoute. Brièvement.',
    topics:[
      {id:'secret',q:'« Pourquoi personne n’a-t-il jamais pu examiner la machine ? »',steps:[{n:'Parce qu’elle a détecté de l’uranium, cher ami. Tout est classé secret défense depuis 1977. Si ce procédé tombait entre les mains des Soviétiques… Vous imaginez ?'},()=>{spend(1)},
        {ask:'« C’est secret, on ne peut rien vous montrer. » Qu’en penses-tu ?',opts:[
          {l:'Un procédé que personne n’a le droit d’examiner n’est pas prouvé.',ok:1,notion:'secret',r:'Exactement. Le secret peut être légitime, mais il rend toute vérification impossible. Une affirmation invérifiable reste une promesse.'},
          {l:'C’est normal : une invention aussi précieuse doit être protégée.',pr:1,r:'Protéger une invention, c’est la breveter, pas interdire qu’on la teste. Ici, le secret empêche toute vérification.'},
          {l:'C’est la preuve qu’il n’y a rien dans la boîte.',r:'Pas forcément : on peut garder un secret pour de bonnes raisons. Mais tant qu’on ne vérifie pas, rien n’est prouvé.'}]}]},
      {id:'prouvez',q:'« Avez-vous la preuve que la machine fonctionne ? »',steps:[{n:'La preuve ? Trois ans de résultats ! C’est plutôt à vous de me prouver qu’elle ne marche pas. Vous en êtes incapable.'},()=>{spend(1)},
        {ask:'« Prouvez-moi qu’elle ne marche pas. » Que réponds-tu ?',opts:[
          {l:'« C’est à vous, qui affirmez qu’elle marche, de le prouver. »',ok:1,notion:'charge',r:'Exactement. Celui qui vend une machine extraordinaire doit prouver qu’elle marche. C’est la charge de la preuve.'},
          {l:'« D’accord : laissez-moi ouvrir la boîte et je vous le prouve. »',pr:1,r:'Piège ! Tu acceptes de porter la preuve à sa place, et il refusera d’ouvrir la boîte. C’est à lui de prouver.'},
          {l:'« Trois ans de résultats, ce n’est pas rien, en effet. »',r:'Des résultats choisis et annoncés par les inventeurs eux-mêmes. Surtout, c’est à celui qui affirme de prouver.'}]}]},
      {id:'urgence',q:'« Pourquoi signer ce soir ? Pourquoi ne pas attendre des tests ? »',steps:[{n:'Parce que les Américains sont sur le coup. Si Pétrolia ne signe pas ce soir, le comte vend son procédé à une compagnie texane demain matin. Le temps, c’est de l’argent.'},()=>{spend(1)},
        {ask:'« Signez ce soir, sinon les Américains rachètent tout. » Que se passe-t-il ?',opts:[
          {l:'On presse le directeur pour l’empêcher de vérifier.',ok:1,notion:'urgence',r:'Exactement. Une urgence fabriquée empêche de prendre le temps de vérifier. Un vrai procédé supporterait bien une semaine de tests.'},
          {l:'C’est la loi du marché : les bonnes inventions partent vite.',pr:1,r:'Si les Américains veulent la machine, ils la testeront, eux. Ici, on presse pour éviter qu’on vérifie : c’est l’urgence fabriquée.'},
          {l:'C’est un mensonge : aucune compagnie américaine ne veut la machine.',r:'Tu n’en sais rien. Mais vrai ou faux, cet argument sert à presser la décision : c’est l’urgence fabriquée.'}]}]},
      {id:'sofimar',q:'« Pourquoi l’argent est-il versé à Sofimar Holding, à Panama ? »',when:()=>has('sofimar'),steps:()=>[{d:'Le sourire de l’avocat se fige une demi-seconde.'},{n:'Montage fiscal parfaitement légal. Le comte est belge, ses partenaires sont partout. Je ne vois pas en quoi cela vous regarde.'},...(has('sofimar_rc')?[{m:'Sofimar n’a aucun employé. Ses administrateurs sont le comte… et vous.'},{n:'Je vous conseille de faire très attention à ce que vous allez dire ce soir.'}]:[]),()=>{S.f.alerte=1;spend(1)}]},
      {id:'accuser',q:'« Vous êtes un escroc, et tout le monde va le savoir ! »',steps:[{n:'Diffamation. Je prends note. Vous aurez de mes nouvelles.'},{d:'Il s’éloigne vers le comte et lui parle à l’oreille. Le comte te regarde, glacial.'},()=>{S.f.alerte=1;losePR();spend(1)}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Maître Vasseur est parfaitement calme. Il ne défend pas la machine, il défend le contrat. Il ne parle jamais de physique, toujours d’argent, de secret et de délais.'}]}
    ]},
  comte:{name:'Comte de Montferrand',role:'inventeur du « renifleur »',look:LOOK.comte,
    greet:[{n:'Édouard de Montferrand. Enchanté. Vous allez assister ce soir à la plus grande découverte du siècle. Les physiciens d’aujourd’hui ne la comprennent pas encore, c’est bien normal.'}],
    again:'Une autre question, mon ami ?',
    topics:[
      {id:'principe',q:'« Sur quel principe repose votre machine ? »',steps:[{n:'La résonance gravifique des masses fluides ! Le pétrole émet des ondes telluriques que mon capteur polarise, puis convertit en image par inversion du champ. C’est d’une simplicité enfantine.'},()=>{spend(1)},
        {ask:'Tu n’as rien compris à l’explication du comte. Qu’en conclus-tu ?',opts:[
          {l:'Des mots savants mis bout à bout ne valent pas une explication vérifiable.',ok:1,notion:'jargon',r:'Exactement. « Résonance gravifique », « ondes telluriques » : ces mots impressionnent, mais aucun physicien ne peut les vérifier. C’est du jargon.'},
          {l:'Que c’est trop avancé pour moi : il faudrait demander à un spécialiste.',pr:1,r:'Demander à un spécialiste, oui ! Mais ce n’est pas que c’est « trop avancé » : ces mots ne décrivent rien de vérifiable. C’est du jargon.'},
          {l:'Qu’il ment : un vrai savant expliquerait avec des mots simples.',r:'Un vrai savant peut aussi être obscur. Le problème n’est pas la difficulté : c’est qu’aucun de ces mots ne peut être vérifié.'}]}]},
      {id:'publier',q:'« Pourquoi n’avez-vous jamais publié vos travaux ? »',steps:[{n:'Publier ? Pour que les Soviétiques recopient tout ? Et les académiciens se moqueraient de moi, comme ils se sont moqués de Galilée. Non : mes résultats parlent pour moi.'},()=>{spend(1)},
        {ask:'Le comte refuse de publier et se compare à Galilée. Qu’en penses-tu ?',opts:[
          {l:'Sans publication, aucun autre chercheur ne peut vérifier : ce n’est pas de la science.',ok:1,notion:'pairs',r:'Exactement. Galilée publiait, lui. Une découverte scientifique se soumet à la vérification des autres chercheurs.'},
          {l:'Il a raison de se méfier : les génies sont souvent incompris au début.',pr:1,r:'Pour un génie incompris, des milliers d’inventeurs se trompaient. Ce qui distingue le génie, c’est que d’autres ont pu vérifier.'},
          {l:'Il a peur des Soviétiques : c’est une raison de sécurité valable.',r:'On peut protéger une invention par un brevet, puis la publier. Ici, personne n’a jamais rien pu vérifier.'}]}]},
      {id:'uranium',q:'« Et l’uranium de Brest ? »',steps:()=>[{n:'Ah ! Notre plus belle détection. Un gisement énorme, sous une zone militaire.'},...(has('brest')?[{m:'Les forages n’ont rien trouvé, à l’endroit exact que vous aviez indiqué.'},{n:'Ils ont mal foré ! Trop à l’ouest, ou pas assez profond. La machine, elle, ne se trompe jamais.'},()=>{spend(1)},
        {ask:'« Ils ont mal foré, la machine ne se trompe jamais. » Que fait le comte ?',opts:[
          {l:'Il invente une excuse sur mesure pour sauver sa machine malgré l’échec.',ok:1,notion:'adhoc',r:'Exactement. Une idée qu’aucun échec ne peut réfuter ne vaut rien : à chaque échec, une excuse nouvelle.'},
          {l:'Il a peut-être raison : un forage peut passer à côté d’un gisement.',pr:1,r:'C’est possible une fois. Mais si l’on accepte cette excuse, la machine ne peut plus jamais avoir tort. Ça s’appelle une excuse sur mesure.'},
          {l:'Il ment pour cacher qu’il a inventé ce gisement.',r:'Peut-être, mais tu n’en sais rien. Ce qui est sûr, c’est qu’il fabrique une excuse pour que sa machine n’ait jamais tort.'}]}]:[{d:'Il n’en dira pas plus. Il faudrait savoir ce que les forages ont donné, à Brest.'}]),()=>{spend(1)}]},
      {id:'test',q:'« Accepteriez-vous un test dont vous ne connaîtriez pas l’objet ? »',steps:[{n:'Mais naturellement ! Ma machine voit tout. Faites-moi confiance… même si, bien sûr, la machine est capricieuse en présence de sceptiques. Les ondes négatives, vous comprenez.'},{d:'Il sourit. Tu notes qu’il a déjà préparé l’excuse en cas d’échec.'},()=>{spend(1)}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Le comte est un charmeur, sûr de lui. Mais quand ton regard tombe sur la console d’Enzo, sa main se crispe sur sa canne. Il surveille son technicien du coin de l’œil.'}]}
    ]}
};
const JOS_PROMESSE=[{n:'Vous ne dites mon nom à personne. Ni au directeur, ni aux inventeurs, ni à Dumesnil. Si ça se sait, je suis à la porte demain.'},
  {ask:'Que lui réponds-tu ?',opts:[
    {l:'« Promis. Vous resterez une source anonyme. »',ok:1,notion:'protection',r:'Josiane hoche la tête. Protéger un témoin qui prend des risques, c’est la base : sans cette promesse, elle ne t’aurait rien dit.',then:[()=>{S.f.josAide=1;S.f.promis=1;if(job('journaliste')&&!S.used.verif){S.used.verif=1;gainXP('verif')}}]},
    {l:'« Je dirai juste “une mécanicienne de l’aérodrome”. »',r:'« Il n’y en a qu’une, de mécanicienne, sur ce terrain ! » Josiane te regarde de travers. Tu rectifies : tu ne donneras aucun détail qui permette de la reconnaître.',then:[()=>{S.f.josAide=1;S.f.promis=1}]},
    {l:'« Il faudra bien citer votre nom, sinon personne ne me croira. »',pr:1,r:'Josiane reprend sa clef à molette. « Alors débrouillez-vous sans moi. » Un témoin qui demande l’anonymat doit être protégé, ou il se tait.',then:[()=>{S.f.josFerme=1}]}]},
  ()=>S.f.josAide?[{n:'Bien. Alors demandez-moi ce que vous voulez savoir.'}]:[]];

const LOOKS={
  /* hangar */
  avion:{t:'L’avion de prospection',steps:[{d:'Un bimoteur gris et blanc, aux couleurs d’Air Prospection. Par la porte ouverte, tu aperçois la cabine : des sièges, un écran de télévision fixé à la cloison, et quatre boulons sur le plancher. La boîte noire qui s’y fixe a été sortie pour la révision : elle attend sur le chariot rouge, à côté de l’avion.'},{d:'C’est le fameux « renifleur » : selon ses inventeurs, la boîte « voit » le pétrole sous terre et en affiche l’image à l’écran, pendant le vol.'},{clue:'machine'},()=>{spend(1)}]},
  boite:{t:'La boîte noire',steps:()=>[{d:'Une caisse métallique de la taille d’une valise, peinte en noir mat. Une étiquette rouge : « SECRET DÉFENSE · NE PAS OUVRIR ». Le couvercle est fermé par un fil d’acier et un plomb.'},{clue:'scelle'},()=>{spend(1)},
    ...(tal('chimiste')?[{d:'(Talent Petit chimiste) Tu examines le plomb du scellé à la loupe et tu passes un réactif sur la soudure.'},{d:'Le plomb a été refondu plusieurs fois : des couches de soudure récentes, superposées. On ouvre et on referme cette boîte très souvent.'},{clue:'scelle_ouvert'}]:[]),
    {ask:'Personne n’a le droit d’ouvrir la boîte : c’est « secret défense ». Qu’en penses-tu ?',opts:[
      {l:'Tant que personne ne peut vérifier ce qu’il y a dedans, rien n’est prouvé.',ok:1,notion:'secret',r:'Exactement. Le secret peut avoir ses raisons, mais il rend toute vérification impossible. Il faudra tester la machine autrement.'},
      {l:'C’est rassurant : l’État ne classerait pas secret un procédé sans valeur.',pr:1,r:'Un classement secret ne dit rien de la valeur du procédé, seulement que personne ne doit le voir. C’est justement ce qui empêche de vérifier.'},
      {l:'C’est suspect : il faut forcer la boîte tout de suite.',r:'Forcer un matériel classé, c’est risquer de tout perdre, y compris ta crédibilité. Il existe d’autres moyens de tester une machine sans l’ouvrir.'}]}]},
  carnet:{t:'Le carnet de vols',steps:()=>[{d:'Sur l’établi, un épais registre relié de toile verte : « AIR PROSPECTION · CARNET DE VOLS ».'},
    {roll:'fute',why:'Parcourir trois ans de vols avant qu’on ne te l’enlève des mains',adv:()=>!!S.f.josAide,dis:()=>false,
      full:[{d:'Tu tournes les pages. 1976 : Lacq, Lacq, Parentis. 1977 : Parentis, Brest, Lacq. 1978 : Parentis, Parentis, Lacq… Presque toujours les mêmes zones.'},{d:'Et dans la marge, à chaque fois, la même mention : « zone fixée par M. le comte, la veille ».'},{clue:'vols'}],
      mixed:[{d:'Tu as juste le temps de voir défiler « Lacq… Parentis… Lacq… » avant que Dumesnil ne referme le registre.'},{n:'C’est confidentiel, ça, cher monsieur. Ou chère madame.',who:'marc'},{clue:'vols'},()=>{spend(1)}],
      fail:[{n:'Hé ! Le carnet de vols, c’est à la compagnie. On ne touche pas.',who:'marc'},()=>{losePR()}]},()=>{spend(1)}]},
  carte:{t:'La carte murale',steps:()=>[{d:'Punaisée au mur du hangar, une grande carte de France : « Gisements d’hydrocarbures connus · 1975 ». Des points rouges dans les Landes et le Béarn : Lacq, découvert en 1951 ; Parentis, en 1954.'},
    ...(has('vols')?[{d:'Tu compares avec le carnet de vols : les zones survolées sont exactement les points rouges de la carte. La machine « découvre » ce que tout le monde connaît depuis vingt-cinq ans.'},{clue:'connus'}]:[{d:'Il faudrait la comparer avec les zones où l’avion a volé.'},()=>{S.seen.carte=0}]),()=>{spend(1)}]},
  carlingue:{t:'Sous l’avion',steps:()=>[{d:'Tu te glisses sous le fuselage, juste à l’aplomb des quatre boulons où se fixe la boîte, dans la cabine.'},
    {roll:'fute',truc:1,why:'Inspecter le ventre de l’avion à la lampe',adv:()=>!!S.f.josTrappe,dis:()=>false,
      full:[{d:'Des rivets, une tôle lisse et propre. Pas une trappe, pas une antenne, pas un hublot. Rien ne relie la boîte à l’extérieur : seul un câble électrique descend vers le circuit de bord.'},{d:'Une boîte enfermée dans une carlingue en métal, qui « verrait » à des kilomètres sous terre.'},{clue:'capteur'}],
      mixed:[{d:'Rien d’évident sous le fuselage, mais l’huile qui goutte du moteur te brouille la vue. Tu recommences, en y laissant deux minutes.'},()=>{spend(2)},{d:'Pas de trappe, pas d’antenne : rien ne relie la boîte à l’extérieur.'},{clue:'capteur'}],
      fail:[{d:'Tu te relèves trop vite et ton crâne heurte le bord d’attaque de l’aile.'},()=>{losePV()}]},()=>{spend(1)}]},
  panneau:{t:'Le tableau de service',steps:[{d:'Un tableau noir couvert d’horaires : « Mardi 15 mai · Démonstration à 18 h, salle d’essais · Signature de l’avenant n° 4 (200 MF) après la démonstration. » Plus bas : « Vol de demain : zone fixée par M. le comte. »'},()=>{spend(1)}]},
  sortie:{t:'',steps:[]},
  /* bureau */
  contrat:{t:'Le contrat sur le bureau',steps:[{d:'Une chemise cartonnée, ouverte sur le bureau du directeur : « Contrat n° 3 · 1978 », et dessous, l’avenant n° 4 qui attend sa signature.'},{piece:'contrat'},()=>{spend(1)}]},
  classeur:{t:'Le classeur métallique',steps:()=>[{d:'Un classeur gris à quatre tiroirs. Le troisième est étiqueté « Renifleur · notes internes ».'},
    {roll:'fute',why:'Trouver la bonne note sans te faire surprendre',adv:()=>false,dis:()=>false,
      full:[{d:'Entre deux comptes rendus enthousiastes, une note de 1977, signée du géologue en chef, P. Ricaud : « Toutes les détections correspondent à des gisements déjà connus. Je demande un essai en aveugle sur une zone dont personne, ni les inventeurs ni nous, ne connaît le sous-sol. »'},{d:'En travers, au stylo rouge : « Classé. » Et une signature : B. Rouvier.'},{clue:'geologue'}],
      mixed:[{d:'Tu as juste le temps de lire « … essai en aveugle… » et « Classé » au stylo rouge, avant que le tiroir ne se coince.'},{clue:'geologue'},()=>{spend(2)}],
      fail:[{n:'Je peux vous aider ? Ce classeur est confidentiel.',who:'avocat'},()=>{S.f.alerte=1;losePR()}]},()=>{spend(1)}]},
  telex:{t:'Le télex',steps:[{d:'Un téléscripteur crépite dans un coin. Sur le rouleau de papier, un vieux message de 1977 a été découpé et punaisé au mur : « DETECTION URANIUM ZONE BREST – CLASSEMENT SECRET DEFENSE IMMEDIAT – ACCORD MATIGNON ».'},{clue:'uranium'},()=>{spend(1)}]},
  lettre:{t:'La lettre encadrée',steps:[{d:'Au mur, dans un cadre doré, une lettre à en-tête : « Armand Delorme, ancien président du Conseil ».'},{piece:'lettre'},()=>{spend(1)}]},
  rapport:{t:'Le dossier technique',steps:[{d:'Sur la table de réunion, un dossier épais relié de cuir : « Le détecteur à résonance gravifique · note confidentielle · E. de Montferrand ».'},{piece:'rapport'},()=>{spend(1)}]},
  /* salle de démonstration */
  ecran:{t:'L’écran de contrôle',steps:()=>[{d:'Un grand téléviseur posé sur une console. Il affiche pour l’instant une mire de réglage. C’est là que l’image de l’objet caché « apparaîtra ».'},
    {roll:'fute',truc:1,why:'Repérer un détail sur l’écran et la console',adv:()=>tal('photographe'),dis:()=>false,
      full:[{d:'Sous la console, un câble ne va pas vers le mur de test ni vers la « sonde » : il part vers un magnétoscope à cassettes, caché derrière un panneau. L’écran est branché sur un lecteur vidéo.'},{clue:'capteur'}],
      mixed:[{d:'Un câble de trop sous la console. Tu n’as pas le temps de voir où il mène.'}],
      fail:[{d:'Tu fixes la mire de réglage… et tu crois voir des formes bouger dans le grain de l’image. Ce n’est que de la neige électronique.'}]},()=>{spend(1)}]},
  mur:{t:'Le mur d’essai',steps:[{d:'Un muret de parpaings, d’un mètre cinquante de haut. Derrière, une petite table où l’on pose l’objet à « détecter ». Devant, la « sonde » du comte : un cylindre de cuivre monté sur un trépied, relié à la console.'},{d:'C’est ici que la démonstration aura lieu : l’objet est caché derrière le mur, et la machine doit en afficher l’image.'},()=>{spend(1)}]},
  regle:{t:'L’établi',steps:[{d:'Sur l’établi, des outils d’Enzo, un fer à souder, et une règle en acier de 30 cm. Une règle bien droite, bien banale.'},{d:'Tu la soupèses. Un acier fin : on pourrait la plier à la main, sans bruit.'},()=>{S.f.regle=1;spend(1)}]},
  console:{t:'La console de démonstration',steps:()=>[{d:'Un meuble métallique sous l’écran, plein de boutons et de cadrans. Un panneau à l’arrière tient par deux vis.'},
    {roll:'cool',why:'Ouvrir le panneau arrière sans attirer l’attention',adv:()=>tal('insaisissable'),dis:()=>!!S.f.alerte,
      full:[{d:'Derrière le panneau : un magnétoscope. Dedans, une cassette prête à être lue. L’étiquette dit : « Riga 30 cm · dimostrazione 18h ».'},...(tal('polyglotte')?[{d:'(Talent Polyglotte) « Riga », c’est « règle » en italien. L’image de la démonstration de ce soir est déjà enregistrée.'}]:[{d:'« 30 cm » et « 18h » : la démonstration de ce soir, déjà enregistrée ?'}]),{clue:'banderegle'}],
      mixed:[{d:'Le panneau s’ouvre sur un magnétoscope. Tu entends des pas : tu refermes en vitesse, sans avoir pu lire l’étiquette de la cassette.'},()=>{S.f.alerte=1}],
      fail:[{n:'Ne touchez pas à ça ! Vous allez tout dérégler !',who:'enzo'},()=>{S.f.alerte=1;losePR()}]},()=>{spend(1)}]}
};

/* ---------- sources à évaluer (grille du bibliothécaire) ---------- */
const PIECES={
  rapport:{t:'La note technique du comte',sub:'« Le détecteur à résonance gravifique » · E. de Montferrand · 1976',view:()=>`<div class="news" style="font-family:'Courier New',monospace"><div class="mast">NOTE CONFIDENTIELLE · NE PAS DIFFUSER</div><h4>Le détecteur à résonance gravifique</h4><p>Les masses fluides du sous-sol (pétrole, eau, gaz) émettent des ondes telluriques de basse fréquence. Notre capteur, par polarisation inverse du champ gravifique, convertit ces ondes en image visible sur un tube cathodique.</p><p>Le principe exact ne peut être divulgué. Les résultats obtenus à Lacq et à Parentis parlent d’eux-mêmes.</p><p style="text-align:right">Comte Édouard de Montferrand, inventeur</p></div>`,
    qs:[{p:'Une machine qui voit le pétrole à des kilomètres sous terre, depuis un avion. Quel niveau de preuve faut-il ?',opts:[
        {l:'Bien plus que des résultats annoncés : des tests contrôlés, refaits par d’autres.',ok:1,notion:'extraordinaire',r:'Une allégation extraordinaire nécessite une preuve plus qu’ordinaire. Ici, il n’y a que des résultats annoncés par l’inventeur lui-même.'},
        {l:'Des résultats sur deux grands gisements : c’est déjà une preuve sérieuse.',pr:1,r:'Deux gisements connus depuis vingt-cinq ans… Pour une machine qui bouleverserait la physique, il faut des tests contrôlés et indépendants.'},
        {l:'Aucun : une telle machine est impossible, inutile de l’examiner.',r:'Conclure sans examiner, c’est un jugement a priori. On demande des preuves solides, et on teste.'}]},
      {p:'Grille des sources : le principe est-il expliqué ?',opts:[
        {l:'Non : des mots savants, mais rien qu’un autre chercheur pourrait vérifier.',ok:1,notion:'jargon',r:'Exactement. « Polarisation inverse du champ gravifique » ne correspond à rien de connu ni de mesurable. C’est du jargon pseudo-scientifique.'},
        {l:'Oui, mais en termes trop techniques pour un public non spécialiste.',pr:1,r:'Ce n’est pas une question de niveau : ces termes ne correspondent à aucune physique connue, et la note dit elle-même que le principe ne peut être divulgué.'},
        {l:'Non, mais c’est normal pour un document confidentiel.',r:'Confidentiel ou non, un principe physique s’explique de façon vérifiable. Ici, on n’a que des mots impressionnants : du jargon.'}]},
      {p:'Grille des sources : qui garantit les résultats de Lacq et de Parentis ?',opts:[
        {l:'L’inventeur lui-même : il est juge et partie.',ok:1,notion:'juge',r:'Oui. Celui qui vend la machine est le seul à dire qu’elle marche. Personne d’indépendant ne l’a vérifié.'},
        {l:'Pétrolia, qui a constaté les gisements sur place.',pr:1,r:'Pétrolia a constaté que les gisements existent, pas que la machine les a trouvés. Le seul garant, c’est l’inventeur : juge et partie.'},
        {l:'Personne : la note ne cite aucun résultat précis.',r:'Elle cite Lacq et Parentis. Mais c’est l’inventeur qui les met en avant : il est juge et partie.'}]}]},
  lettre:{t:'La lettre de recommandation',sub:'Armand Delorme, ancien président du Conseil · 1975',view:()=>`<div class="news"><div class="mast">ARMAND DELORME · ancien président du Conseil</div><p>Monsieur le Président-directeur général,</p><p>J’ai l’honneur de vous recommander chaleureusement le comte Édouard de Montferrand, homme de grande valeur, catholique fervent et patriote, dont l’invention pourrait rendre à la France son indépendance énergétique.</p><p>Je me porte garant de sa probité. Je vous prie de lui réserver le meilleur accueil.</p><p style="text-align:right">Armand Delorme</p></div>`,
    qs:[{p:'Un ancien président du Conseil recommande le comte. Qu’est-ce que cela prouve sur la machine ?',opts:[
        {l:'Rien : le prestige de celui qui recommande ne dit rien de la machine.',ok:1,notion:'autorite',r:'Exactement. La lettre parle de l’homme, « patriote », « de grande valeur », jamais de physique. C’est l’argument d’autorité.'},
        {l:'Beaucoup : un homme d’État n’engagerait pas sa réputation à la légère.',pr:1,r:'Il peut être parfaitement sincère… et trompé. Un homme politique n’a aucun moyen de juger un procédé de géophysique.'},
        {l:'Que le comte a des relations : il est forcément corrompu.',r:'Avoir des relations n’est pas un délit. Retiens que cette lettre ne prouve rien sur la machine : c’est un argument d’autorité.'}]},
      {p:'Armand Delorme est-il compétent pour juger un détecteur de pétrole ?',opts:[
        {l:'Non : c’est un homme politique, pas un géophysicien.',ok:1,notion:'expertise',r:'Exactement. On peut être un grand homme d’État sans rien connaître à la physique du sous-sol.'},
        {l:'Oui : un ancien chef de gouvernement a accès aux meilleurs experts.',pr:1,r:'Avoir accès aux experts n’est pas les avoir consultés. La lettre ne cite aucun avis scientifique, seulement des qualités morales.'},
        {l:'On ne peut pas savoir : il faudrait connaître son parcours.',r:'Son parcours est connu : c’est un homme politique. Et sa lettre ne parle que de morale et de patriotisme, jamais de science.'}]}]},
  contrat:{t:'Le contrat n° 3',sub:'Pétrolia · Sofimar Holding · 1978',view:()=>`<div class="shop" style="background:#f4f1e6;border-color:#b9ac86;color:#2a2418"><div class="mast" style="color:#3a2a10">CONTRAT N° 3 · CONFIDENTIEL DÉFENSE</div><div style="font-size:14px">Entre Pétrolia, société nationale, et Sofimar Holding (Panama), représentant les inventeurs</div><div class="items"><div class="it">Montant<br><b>400 millions de francs</b></div><div class="it">Versement<br><b>Sofimar Holding, Panama</b></div><div class="it">Article 7<br>Pétrolia s’interdit tout examen du dispositif.</div><div class="it">Article 9<br>Les résultats sont constatés par les inventeurs.</div></div><div style="font-size:12px;margin-top:8px;color:#555">Avenant n° 4 joint : 200 millions de francs supplémentaires · à signer le 15 mai 1979</div></div>`,
    qs:[{p:'Article 7 : « Pétrolia s’interdit tout examen du dispositif. » Qu’en penses-tu ?',opts:[
        {l:'L’acheteur paie sans avoir le droit de vérifier ce qu’il achète.',ok:1,notion:'secret',r:'Exactement. Pétrolia s’est elle-même interdit de vérifier. Le secret est inscrit dans le contrat.'},
        {l:'C’est une clause classique de protection de la propriété industrielle.',pr:1,r:'Protéger une invention, c’est la breveter. Ici, il n’y a aucun brevet, et l’acheteur n’a même pas le droit de regarder.'},
        {l:'C’est illégal : un tel contrat serait annulé par n’importe quel juge.',r:'Peut-être, peut-être pas : tu n’es pas juriste. Ce qui compte : l’acheteur ne peut pas vérifier ce qu’il paie.'}]},
      {p:'Article 9 : « Les résultats sont constatés par les inventeurs. » Quel est le problème ?',opts:[
        {l:'Ceux qui sont payés décident eux-mêmes si la machine a réussi.',ok:1,notion:'juge',r:'Oui : ils sont juges et parties. Personne d’indépendant ne contrôle les résultats.'},
        {l:'Aucun : les inventeurs sont les mieux placés pour lire leur machine.',pr:1,r:'Les mieux placés pour la lire, et les premiers à gagner si elle « marche ». Juge et partie : personne ne contrôle.'},
        {l:'Il faudrait au moins un huissier pour constater les résultats.',r:'Un huissier constaterait une image à l’écran, pas d’où elle vient. Le vrai problème : ceux qui sont payés jugent eux-mêmes.'}]},
      {p:'L’argent n’est pas versé aux inventeurs, mais à une société au Panama. Qu’en conclure ?',opts:[
        {l:'C’est troublant : il faut savoir qui se cache derrière cette société.',ok:1,notion:'presomption',r:'Bonne prudence. Ce n’est pas une preuve, mais une piste : qui dirige Sofimar Holding ?',then:[{clue:'sofimar'}]},
        {l:'C’est la preuve d’une escroquerie : on ne cache pas l’argent honnête.',r:'Trop vite : un montage à l’étranger peut être légal. C’est une présomption, à creuser.',then:[{clue:'sofimar'}]},
        {l:'Rien : les grandes sociétés passent souvent par l’étranger.',pr:1,r:'Une société au Panama pour un contrat secret de 400 millions mérite au moins qu’on regarde qui la dirige.',then:[{clue:'sofimar'}]}]}]},
  carte:{t:'La carte de l’Institut français du pétrole',sub:'« Gisements d’hydrocarbures en France » · édition 1975',view:()=>`<div class="shop" style="background:#eef3f6;border-color:#9fb4c4;color:#1c2a34"><div class="mast" style="color:#1c4a6a">Institut français du pétrole · Gisements connus en France</div><div class="items"><div class="it"><b>Lacq</b> (Pyrénées-Atlantiques)<br>gaz, découvert en 1951</div><div class="it"><b>Parentis</b> (Landes)<br>pétrole, découvert en 1954</div><div class="it"><b>Bassin parisien</b><br>petits gisements, 1958-1970</div><div class="it"><b>Bretagne</b><br>aucun gisement connu</div></div><div style="font-size:12px;margin-top:8px;color:#555">Édition 1975 · carte publique, en vente en librairie</div></div>`,
    qs:[{p:'Les « découvertes » de la machine sont toutes sur cette carte publique de 1975. Qu’en conclure ?',need:'vols',needT:'Trouve où l’avion a volé (carnet de vols, au hangar).',opts:[
        {l:'Qu’elle n’a rien trouvé de nouveau : il faut la tester sur une zone inconnue.',ok:1,notion:'confirmation',r:'Exactement. « Trouver » ce que tout le monde connaît ne prouve rien. Seul un test sur une zone inconnue des inventeurs dirait quelque chose.'},
        {l:'Qu’elle est fiable : elle retrouve tous les gisements connus.',pr:1,r:'Une carte vendue en librairie les retrouve aussi ! Pour juger la machine, il faut une zone dont personne ne connaît le sous-sol.'},
        {l:'Que les inventeurs ont triché en recopiant la carte.',r:'C’est possible, mais tu n’as pas de preuve. Ce qui est sûr : ces « succès » ne prouvent rien.'}]},
      {p:'Grille des sources : pourquoi cette carte est-elle plus fiable que la note du comte ?',opts:[
        {l:'Elle vient d’un organisme public, elle est datée et chacun peut la vérifier.',ok:1,notion:'fiabilite',r:'Oui : auteur identifié, date, intention d’informer, données vérifiables sur le terrain. La note du comte n’a rien de tout ça.'},
        {l:'Parce qu’elle est plus récente que la note du comte.',r:'Elle date de 1975, la note de 1976 : elle est même plus ancienne. Sa fiabilité vient de son auteur, de sa date et de ses données vérifiables.'},
        {l:'Parce qu’elle confirme ce que dit la machine.',pr:1,r:'Attention : une source n’est pas fiable parce qu’elle confirme ce qu’on pense. Elle l’est par son auteur, sa date, ses données vérifiables.'}]}]}
};
