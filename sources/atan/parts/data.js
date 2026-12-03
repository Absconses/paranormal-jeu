/* ---------- story data : La fabuleuse machine du Pr. Atan ---------- */
const JOBS={
  scientifique:{n:'Scientifique',look:'pj_sci',base:{cool:0,charmeur:-1,coriace:1,fute:3},
    meth:'Tu proposes des protocoles pour tester les hypothèses : on ne change qu’une chose à la fois, et on observe ce qui se passe.',
    know:['adhoc','impossibilite','imposture','galilee'],
    talents:{secours:['Premiers secours','Une fois par enquête, tu regagnes 1 Point de Vie (bouton dans ta fiche).'],
      chimiste:['Petit chimiste','Ton kit portatif de chimie identifie un matériau : une action en plus sur certains objets.'],
      systemique:['Vision systémique','Une fois par enquête, tu fais le point : résumé des faits et piste à creuser (bouton dans ta fiche).']}},
  psychologue:{n:'Psychologue',look:'pj_psy',base:{cool:3,charmeur:1,coriace:-1,fute:0},
    meth:'Tu aides ton interlocuteur à exprimer comment il en est venu à croire, sans chercher à rien lui prouver.',
    know:['extraordinaire','fauxvalide','boomerang','investissement'],
    talents:{empathique:['Empathique','En discutant calmement avec quelqu’un, tu cernes son état d’esprit : un sujet en plus dans les dialogues.'],
      apaisant:['Apaisant','Une fois par enquête, tu retrouves ton calme et regagnes 1 Point de Raison (bouton dans ta fiche).'],
      confident:['Confident','Tu sais tirer les vers du nez : +1 à tous tes tests pour convaincre quelqu’un de parler ou d’aider.']}},
  journaliste:{n:'Journaliste',look:'pj_jou',base:{cool:1,charmeur:1,coriace:0,fute:1},
    meth:'Ta déontologie t’interdit de rapporter un fait que tu sais faux ou que tu n’as pas vérifié. Tu remontes à la source.',
    know:['extraordinaire','fauxvalide','conditionnel','surenchere'],
    talents:{photographe:['Photographe de presse','Tu es avantagé·e pour repérer une photo ou une vidéo truquée.'],
      polyglotte:['Polyglotte','Tu lis couramment plusieurs langues : certaines étiquettes n’ont pas de secret pour toi.'],
      informateur:['Informateur','Une fois par enquête, ton réseau te livre une information capitale (bouton dans ta fiche).']}},
  prestidigitateur:{n:'Prestidigitateur',look:'pj_pre',base:{cool:0,charmeur:3,coriace:0,fute:0},
    meth:'Tu n’expliques pas le tour : tu prouves aux spectateurs que tu peux le refaire, et même l’améliorer.',
    know:['extraordinaire','fauxvalide','sympathie','habit'],
    talents:{insaisissable:['Insaisissable','Aucune serrure ne te résiste : tu es avantagé·e pour en crocheter une.'],
      perspicace:['Perspicace','Si tu observes calmement un phénomène, +1 pour comprendre « le truc ».'],
      manipulateur:['Manipulateur','Tu peux induire un personnage en erreur par un subterfuge convaincant, sans lancer les dés.']}}
};
const NOTIONS={
  extraordinaire:{t:'Une allégation extraordinaire nécessite une preuve plus qu’ordinaire',l:'Démarche zététique',d:'Plus une affirmation sort du cadre connu, plus elle doit s’appuyer sur des informations solides et des vérifications poussées.'},
  fauxvalide:{t:'Un raisonnement faux peut donner un résultat valide',l:'Démarche zététique',d:'La pile patate produit bien de l’électricité, mais pas pour la raison avancée par le Pr. Atan.'},
  imposture:{t:'Imposture intellectuelle',l:'Sophismes en sciences',d:'Utilisation abusive du vocabulaire scientifique, sans en comprendre le sens, pour se donner une illusion de crédibilité.'},
  galilee:{t:'Appel à Galilée',l:'Sophismes en sciences',d:'« On s’est moqué de Galilée, et il avait raison, donc moi aussi. » Être rejeté par la science ne prouve pas qu’on a raison.'},
  habit:{t:'L’habit ne fait pas le moine',l:'Psychologie et manipulation',d:'Porter le chapeau d’Indiana Jones ne fait pas de vous un archéologue. Idem pour la blouse blanche.'},
  sympathie:{t:'Sympathie',l:'Psychologie et manipulation',d:'Créer un lien de sympathie ou de similitude avec son interlocuteur pour qu’il adhère émotionnellement au discours.'},
  conditionnel:{t:'Les titres au conditionnel',l:'Journalisme',d:'« Une invention pourrait mettre fin à la crise… » : remplace le conditionnel par « si ça se trouve ».'},
  surenchere:{t:'La surenchère médiatique',l:'Journalisme',d:'La tendance des médias à privilégier le sensationnel, et à se précipiter pour rattraper un concurrent.'},
  boomerang:{t:'Effet boomerang',l:'Psychologie et croyance',d:'Contre-argumenter une croyance est inefficace : l’interlocuteur se sent attaqué et sa croyance peut se renforcer.'},
  investissement:{t:'Investissement dans la croyance',l:'Psychologie et croyance',d:'Plus on a donné de temps, d’argent et d’énergie à une croyance, plus il faut de courage pour y renoncer.'},
  adhoc:{t:'Hypothèse ad hoc',l:'Culture scientifique',d:'Une hypothèse arbitraire ajoutée à une théorie pour l’empêcher d’être réfutée.'},
  impossibilite:{t:'L’impossibilité théorique ne suffit pas',l:'Culture scientifique',d:'Dire que « ce n’est normalement pas possible » ne suffit pas à prouver que ça n’existe pas : il faut aller tester.'},
  autorite:{t:'Appel à l’autorité',l:'Sophismes',d:'Invoquer un grand nom (ici Tesla) à la place d’une preuve. Un manuscrit que personne ne peut voir ne prouve rien.'},
  auteur:{t:'Qui est l’auteur ?',l:'Outil du bibliothécaire · grille d’évaluation des sources',d:'Est-il identifiable ? Expert du sujet ? Donne-t-il ses sources ? Sans réponse, on ne peut pas se fier au document.'},
  intention:{t:'L’intention de l’auteur',l:'Outil du bibliothécaire · grille d’évaluation des sources',d:'Éduquer, expliquer, informer, donner son opinion… ou vendre ? L’intention change la confiance à accorder.'},
  fiabilite:{t:'Évaluer la fiabilité d’une source',l:'Outil du bibliothécaire · grille d’évaluation des sources',d:'Langage nuancé ou tranché, auteur, date, sources citées : on juge un document sur ces critères, pas sur ce qu’il nous fait plaisir de lire.'},
  tri:{t:'Des avis triés ne prouvent rien',l:'Psychologie et manipulation',d:'Si les avis contraires sont supprimés, l’unanimité affichée est fabriquée.'},
  pairs:{t:'La relecture par les pairs',l:'Culture scientifique',d:'Un résultat scientifique est vérifié par d’autres spécialistes avant publication. Un livre auto-édité ne passe par aucun contrôle.'},
  source:{t:'Remonter à la source',l:'Outil du journaliste · tableau récapitulatif',d:'On retrace le parcours d’une information, page par page et date par date, pour voir d’où elle part et qui l’a déformée.'},
  ockham:{t:'Le rasoir d’Ockham',l:'Outil de l’archéologue · échelle de la confiance',d:'Entre plusieurs hypothèses qui prédisent la même chose, on examine d’abord la plus simple… jusqu’à preuve du contraire.'},
  certitude:{t:'Le degré de certitude',l:'Outil de l’archéologue · échelle de la confiance',d:'Ni « vrai » ni « faux » d’emblée : on donne à chaque hypothèse une note de confiance, qu’on révise à chaque nouvel élément.'},
  protocole:{t:'Tester une seule variable à la fois',l:'Méthode du scientifique',d:'Un protocole : on change un seul élément, on observe, on note. Sinon, impossible de savoir ce qui cause l’effet.'},
  entretien:{t:'Faire exprimer plutôt que contredire',l:'Méthode du psychologue',d:'Demander « qu’est-ce qui vous a convaincu ? » amène l’autre à examiner lui-même les raisons de sa croyance.'},
  verif:{t:'Vérifier avant de diffuser',l:'Méthode du journaliste',d:'La déontologie interdit de rapporter un fait que l’on sait faux ou que l’on n’a pas vérifié.'},
  refaire:{t:'Refaire le tour',l:'Méthode du prestidigitateur',d:'Si l’on peut reproduire le « prodige » avec un simple truc, le prodige n’a plus rien d’extraordinaire.'},
  qqoqcp:{t:'La méthode QQOQCP',l:'Outil du détective privé · carnet de notes',d:'Qui ? Quand ? Où ? Quoi ? Comment ? Pourquoi ? Et pour chaque note, sa source.'}
};
/* id:[titre, texte, source, case QQOQCP] */
const CLUES={
  video_dos:['Un inventeur sans visage','Dans la vidéo, l’homme en blouse blanche tourne toujours le dos à la caméra. Il se dit « menacé » et « victime de pressions ».','Vidéo en ligne','qui'],
  moderation:['Les commentaires sceptiques disparaissent','Ton commentaire poli mais sceptique a été supprimé en deux minutes. Il ne reste que des éloges : l’auteur trie les avis.','Vidéo en ligne','comment'],
  article_cond:['Un article au conditionnel','« Une invention française pourrait enfin mettre un terme à la crise énergétique » : le quotidien ne cite que la vidéo. Aucun physicien n’a été interrogé.','Le Quotidien du Val','quoi'],
  salon:['Conférencier de salons New Age','Charles Atan est intervenu en juin au salon « Harmonie & Bien-être » pour parler de « lithothérapie quantique ».','Recherche web','qui'],
  boutique:['Une boutique de gemmes et de livres','Le nom d’Atan figure en « contact » d’un site qui vend des gemmes et ses deux livres auto-édités, à 12 € et 30 €.','Recherche web','pourquoi'],
  scholar:['Aucune publication scientifique','Rien sur Google Scholar, rien sur HAL : le « professeur » n’a jamais publié dans une revue scientifique.','Recherche web','qui'],
  conservation:['La conservation de l’énergie','L’énergie ne se crée pas, elle se transforme. Aucune machine n’a jamais produit plus d’énergie qu’elle n’en consomme.','Encyclopédie en ligne','quoi'],
  pile:['Comment marche une pile patate','Deux métaux différents, zinc et cuivre, plantés dans un milieu acide : c’est la réaction chimique du zinc qui fournit l’électricité.','Site de vulgarisation','comment'],
  jargon:['Un jargon introuvable','« Énergie quantique à boucle inversée » : zéro résultat en dehors du site d’Atan. L’expression n’existe dans aucun manuel.','Recherche web','quoi'],
  jardin:['Un manoir à l’abandon','Haies jamais taillées, piscine vide depuis des années : le propriétaire n’a pas les moyens d’entretenir sa demeure.','Jardin','pourquoi'],
  bobine_vue:['Une bobine à cacher','Par le vitrail cassé, tu as vu Atan ordonner à Igor de descendre à la cave une énorme bobine de câble, « avant l’arrivée de la télévision ».','Vitrail de la chapelle','comment'],
  factures:['Des factures impayées','Sur le secrétaire, une pile de factures en souffrance.','Bureau','pourquoi'],
  edf:['Une grosse facture d’électricité','Les factures les plus élevées viennent du fournisseur d’électricité. Pour l’inventeur de l’énergie gratuite, le manoir consomme beaucoup de courant.','Bureau','comment'],
  cles:['Le trousseau du manoir','Dans un tiroir du secrétaire : un trousseau qui ouvre toutes les portes du manoir.','Bureau','ou'],
  pere:['Un père magistrat','Le manoir vient du père de Charles Atan, un magistrat sévère qui s’opposait à la « carrière scientifique » de son fils.','Bureau','qui'],
  biblio:['Pas un livre de science','La bibliothèque du bureau ne contient que du droit et des romans policiers : les livres du père. Aucun manuel de physique.','Bureau','qui'],
  cartons:['Des cartons de livres à vendre','Trois cartons expédiés par une plateforme d’auto-édition : des dizaines d’exemplaires des livres du Pr. Atan.','Bureau','pourquoi'],
  igor_salaire:['Igor finance les recherches','Au service de la famille depuis 36 ans, Igor reverse une partie de son salaire « à la science » pour son maître.','Igor','pourquoi'],
  igor_doute:['Igor n’est pas si sûr de lui','En parlant de la machine, la voix d’Igor a tremblé : il n’a jamais vu le fameux manuscrit de Tesla.','Igor','qui'],
  autodidacte:['Ni doctorat ni laboratoire','Atan se dit « savant autodidacte ». Son titre de professeur ne repose sur aucun diplôme.','Pr. Atan','qui'],
  tesla:['Un manuscrit invisible','Atan dit tout tenir d’un manuscrit de Nikola Tesla qu’il refuse de montrer… et il réclame « plus de temps et plus d’argent ».','Pr. Atan','pourquoi'],
  patate:['La pile marche sans les patates','Test fait : les citrons seuls allument mieux l’ampoule que les patates, et un simple verre de vinaigre suffit. L’« énergie tellurique des tubercules » n’y est pour rien.','Travaux pratiques','quoi'],
  isolant:['« Un câble non conducteur »','Atan insiste lourdement : le câble du pendule serait « parfaitement isolant ». Pourquoi le répéter trois fois ?','Pr. Atan','comment'],
  sanscourant:['Rien sans l’interrupteur','Avant la mise en route, la tête du pendule est inerte. Les éclairs n’apparaissent qu’au moment où Atan enclenche l’interrupteur des lasers.','Laboratoire','quand'],
  decharge:['Un phénomène bien électrique','Tu as touché la tête du pendule : une vraie décharge. Ce n’est pas un effet de lumière.','Laboratoire','quoi'],
  rienchange:['Lasers et cristal ne servent à rien','Laser masqué, cristal retiré, pendule arrêté ou lancé à l’envers : les éclairs continuent tant que l’interrupteur est enclenché.','Expériences','comment'],
  interrupteur:['L’interrupteur coupe tout','Interrupteur coupé : les lasers s’éteignent et les éclairs du pendule cessent dans la même seconde.','Expériences','comment'],
  goulotte:['Deux gaines partent de l’interrupteur','Une gaine va vers les trois lasers. Une seconde, repeinte couleur pierre, monte le long du mur jusqu’à la charpente.','Laboratoire','comment'],
  borne:['Une borne sur la tête du pendule','Au sommet de la sphère, là où entre le câble : une vis de serrage, comme sur une borne électrique.','Observation','comment'],
  cuivre:['Du cuivre sous la gaine','Ton kit est formel : sous la gaine tressée noire du câble du pendule, une âme en cuivre. C’est un conducteur électrique.','Kit de chimie','comment'],
  attache:['Le câble ne s’arrête pas au plafond','Dans les combles, le câble du pendule passe sur une poulie de porcelaine… et continue le long d’une poutre.','Combles','ou'],
  jonction:['Un raccord électrique','Sur la poutre, un domino entouré de ruban adhésif relie le câble noir du pendule à un câble électrique ordinaire.','Combles','comment'],
  combles:['Le câble rejoint l’interrupteur','Le câble longe la poutre, puis redescend dans le mur, dans une saignée rebouchée au plâtre frais, à l’aplomb exact de l’interrupteur des lasers.','Combles','comment'],
  bobine:['La bobine de câble électrique','À la cave, une bobine entamée. Étiquette : « Câble électrique souple, cuivre 2,5 mm², gaine textile noire, 50 m ». Le même câble que celui du pendule.','Cave','comment'],
  coupure:['Sans courant, plus de prodige','Disjoncteur général coupé : depuis la cave, tu entends les crépitements cesser net. La machine du siècle marche à l’électricité du manoir.','Cave','comment'],
  cristal:['Un cristal de décoration','L’étiquette de la caisse, en allemand : « Kristallglas, Dekoration, 19,90 € ». Le « cristal tellurique » est un presse-papiers géant.','Laboratoire','quoi'],
  informateur:['Le tuyau de ton informateur','L’électricien du bourg se souvient d’Igor : il lui a vendu 50 mètres de câble électrique à gaine textile noire et un interrupteur double.','Informateur','comment'],
  video_coupe:['Une vidéo montée','Image par image : une coupe juste avant chaque éclair, et un bras qui sort du cadre vers le mur. Quelque chose est actionné hors champ.','Vidéo en ligne','comment'],
  circuit:['Une seule source : Atan lui-même','Tout part de la vidéo d’Atan. L’article et les partages n’ajoutent aucune vérification. La boutique, elle, existait avant la vidéo.','Tableau récapitulatif','pourquoi'],
  diag_atan:['Un homme en quête de reconnaissance','Atan cherche l’admiration que son père lui a refusée. Dès qu’on parle du câble du pendule, il s’agite et change de sujet.','Observation','qui']
};
const PROOF=['combles','jonction','bobine','coupure','interrupteur','cuivre','goulotte','informateur','video_coupe','borne','attache'];
const STRONG=['combles','coupure','cuivre','bobine','jonction'];
const MOTIVE=['boutique','cartons','factures','edf','salon','tesla','circuit','igor_salaire'];
const QQ=[['qui','Qui ?'],['quand','Quand ?'],['ou','Où ?'],['quoi','Quoi ?'],['comment','Comment ?'],['pourquoi','Pourquoi ?']];

const fresh=()=>({job:null,talent:null,name:'',clues:[],pieces:[],ans:{},notions:[],xp:0,pr:2,pv:2,seen:{},f:{phase:'ext'},used:{},conf:{h1:5,h2:5,h3:5},clock:1090,live:1130,over:false,unread:0});
let S=fresh();
const has=id=>S.clues.includes(id);
const J=()=>JOBS[S.job]||JOBS.journaliste;
const job=j=>S.job===j,tal=t=>S.talent===t,ph=()=>S.f.phase;
const prMax=()=>2+(J().base.cool>=3?1:0),pvMax=()=>2+(J().base.coriace>=3?1:0);
const proofN=()=>PROOF.filter(has).length,strongN=()=>STRONG.filter(has).length;
const hhmm=m=>`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`;

const LOOK={
  igor:{skin:'#d9c2a8',hair:'bald',hairC:'#9a9a94',top:'#26262c',inner:'#e9e2d0',pants:'#1c1c21',shoes:'#141414',brow:'worried',bg:'#2b2a33'},
  atan:{skin:'#e8c4a4',hair:'short',hairC:'#77777c',top:'#e4e4de',inner:'#9fb0c0',pants:'#2a2c33',shoes:'#2a1e18',glasses:'round',parka:true,gloves:'#d9a520',brow:'up',bg:'#2f3a4a'},
  paul:{skin:'#c99672',hair:'short',hairC:'#1e130d',top:'#1d2a4a',inner:'#efe6d2',pants:'#1d2230',shoes:'#141414',phone:true,brow:'nervous',bg:'#3b2a2a'},
  kevin:{skin:'#f0caa8',hair:'beanie',hairC:'#6b4a2e',hat:'#2c2c30',top:'#4d5a36',pants:'#25262c',shoes:'#3a2a20',brow:'calm',bg:'#2f3a2b'},
  pere:{skin:'#e3c5ab',hair:'short',hairC:'#d8d8d4',top:'#16161a',inner:'#f1f1ec',collar:true,brow:'worried'},
  pj_sci:{skin:'#e9c4a8',hair:'bun',hairC:'#5a3a22',top:'#3d6a7a',inner:'#efe6d2',pants:'#2a2c33',shoes:'#2a1e18',glasses:'square',brow:'calm',bg:'#2f3a4a'},
  pj_psy:{skin:'#8d5a3b',hair:'curly',hairC:'#1e130d',top:'#7a4a6a',pants:'#2e2e3a',shoes:'#2a1e18',brow:'calm',bg:'#3b2a33'},
  pj_jou:{skin:'#f0caa8',hair:'short',hairC:'#6b4a2e',top:'#8a6a45',inner:'#efe6d2',pants:'#2e4a7a',shoes:'#3a2a20',scarf:'#b8322a',brow:'up',bg:'#3b3324'},
  pj_pre:{skin:'#c99672',hair:'beanie',hairC:'#1e130d',hat:'#16161a',top:'#16161a',inner:'#b8322a',pants:'#1c1c21',shoes:'#141414',brow:'up',bg:'#3a1c22'}
};
const madame=()=>'vous';

const NPC={
  igor:{name:'Igor',role:'domestique du manoir',look:LOOK.igor,
    greet:[{n:'Monsieur-dame désire quelque chose ? Mon maître ne veut pas que je traîne, vous savez.'}],
    again:'Oui ? Mon maître ne veut pas que je traîne…',
    topics:[
      {id:'maitre',q:'Parlez-moi de votre maître.',steps:[{n:'Le professeur est un génie. Une intelligence supérieure ! Il dort trois heures par nuit, il lit des livres sans images, et il a tout compris à ce que les autres savants n’ont pas vu.'},{n:'Je sers la famille Atan depuis plus de trente-six ans. J’ai connu mon maître tout petit : déjà, il démontait les réveils.'},()=>{spend(1)}]},
      {id:'pere',q:'Qui est l’homme sévère du portrait ?',when:()=>S.seen.portrait,steps:[{n:'Feu monsieur le juge, le père de mon maître. Il lui a légué le manoir. Il ne voulait pas entendre parler de science : « Charles, tu feras ton droit ! »'},{n:'Mon maître lui prouvera qu’il avait tort. Même si monsieur le juge n’est plus là pour le voir.'},{clue:'pere'},()=>{spend(1)}]},
      {id:'douter',q:'« Franchement, Igor, cette machine, c’est du vent, non ? »',steps:[{d:'Igor se raidit d’un coup.'},{n:'Mon maître est un GÉNIE. Il n’y a pas de débat.'},()=>{S.f.nemesis=1;spend(1)},
        {ask:'Igor s’est braqué et défend son maître encore plus fort. Que vient-il de se passer ?',opts:[
          {l:'Un effet boomerang : attaquée de front, sa croyance se renforce.',ok:1,notion:'boomerang',r:'Exactement. Contre-argumenter une croyance est inefficace, et peut même la renforcer. Il faudra s’y prendre autrement.'},
          {l:'Un biais de confirmation : il ne retient que ce qui arrange son maître.',r:'Pas tout à fait : il ne trie pas des informations, il réagit à une attaque. Contredit de front, il défend sa croyance encore plus fort : c’est l’effet boomerang.'},
          {l:'Sa colère est sincère : il doit avoir de bonnes raisons d’y croire.',pr:1,r:'La sincérité d’un témoin ne dit rien de la vérité de ce qu’il croit. Igor se braque parce qu’on attaque sa croyance de front : c’est l’effet boomerang.'}]}]},
      {id:'ecoute',q:'« Qu’est-ce qui vous a convaincu, vous, la première fois ? »',steps:()=>[()=>{if(job('psychologue')&&!S.used.entretien){S.used.entretien=1;gainXP('entretien')}spend(1)},
        {roll:'charmeur',conv:1,why:'Amener Igor à raconter comment il en est venu à croire',adv:()=>!!S.f.empIgor,dis:()=>!!S.f.nemesis,
          full:[...IGOR36,{d:'Sa voix tremble un peu. Les mots ne sont pas si assurés que ça… Igor est-il en train de douter ?'},{n:'Le manuscrit de monsieur Tesla ? Non, je ne l’ai jamais vu. Mon maître dit que mes yeux ne sont pas prêts.'},{clue:'igor_doute'}],
          mixed:IGOR36,
          fail:[{n:'Vous posez beaucoup de questions. Mon maître dit qu’il faut se méfier des gens qui posent beaucoup de questions.'},{d:'Igor te regarde désormais de travers.'},()=>{S.f.nemesis=1}]}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Tu l’écoutes sans l’interrompre. Igor est sincère, anxieux de bien faire, entièrement dévoué. Il ne ment pas : il croit. Et il rêve qu’on reconnaisse enfin le génie de son maître.'},{d:'Si tu lui demandes de t’aider à prouver que la machine fonctionne, il ne demandera que ça.'},()=>{S.f.empIgor=1}]},
      {id:'aide',q:'« Aidez-moi à prouver à tous que la machine fonctionne : montrez-moi comment elle est installée. »',when:()=>ph()==='course'&&!S.f.igorAide,steps:()=>[()=>{spend(1)},
        {roll:'charmeur',conv:1,why:'Convaincre Igor de te montrer les coulisses de la machine',adv:()=>!!S.f.empIgor||has('igor_doute'),dis:()=>!!S.f.nemesis,
          full:[{n:'Prouver que mon maître a raison ? Oh oui ! Suivez-moi, je vous montre tout : la cave, les combles… Mais si mon maître savait que vous êtes là, je me ferais gronder.'},()=>{S.f.igorAide=2},{d:'Igor t’ouvrira la porte de la cave et celle des combles, dans le hall.'}],
          mixed:[{n:'Bon… La cave, je veux bien. Les combles, non : mon maître a repris la clef. Il ne veut pas que je traîne par là-haut.'},()=>{S.f.igorAide=1},{d:'Igor t’ouvrira la porte de la cave, dans le hall.'}],
          fail:[{n:'Mon maître ne veut pas qu’on traîne dans le manoir. Restez ici et admirez.'},()=>{S.f.aideRate=1}]}]},
      {id:'ruse',q:'(Talent Manipulateur) « Le professeur m’envoie vérifier la bobine avant le direct. Il a dit que vous sauriez. »',when:()=>ph()==='course'&&tal('manipulateur')&&S.f.igorAide!==2,steps:[{d:'Tu parles d’un ton pressé, en regardant ta montre, comme quelqu’un qui exécute un ordre.'},{n:'La bobine ? Ah, si c’est mon maître qui le demande… Venez, c’est à la cave. Et je vous ouvre aussi les combles, pour le câble.'},()=>{S.f.igorAide=2;spend(1)},{d:'Sans lancer les dés : Igor t’ouvrira la cave et les combles.'}]}
    ]},
  atan:{name:'Pr. Charles Atan',role:'inventeur, « savant autodidacte »',look:LOOK.atan,
    greet:[{n:'Je vous écoute. Mais faites vite : l’Histoire m’attend.'}],
    again:'Oui ? Faites vite, l’Histoire m’attend.',
    topics:[
      {id:'doctorat',q:'« Monsieur Atan, où avez-vous passé votre doctorat ? »',when:()=>ph()==='interview',steps:[{n:'PROFESSEUR Atan, je vous prie !'},{n:'Mon doctorat ? Je suis un savant autodidacte. Les universités formatent les esprits ; moi, je pense librement.'},{clue:'autodidacte'},()=>{atanTick()}]},
      {id:'eureka',q:'« Quand vous êtes-vous dit “eurêka” ? »',when:()=>ph()==='interview',steps:[{n:'Il faut rendre à César ce qui est à César : j’ai retrouvé un manuscrit du grand Nikola Tesla. J’y ai simplement apporté quelques corrections et améliorations.'},{m:'Pouvons-nous voir ce manuscrit ?'},{n:'Certainement pas ! D’ailleurs, il y a des subtilités dans ses calculs que je ne comprends pas encore. J’ai besoin de plus de temps, et de plus d’argent, pour poursuivre mes recherches.'},{clue:'tesla'},
        {ask:'Atan s’abrite derrière le nom de Tesla et un manuscrit que personne ne peut voir. Quel procédé ?',opts:[
          {l:'Un appel à l’autorité : un grand nom à la place d’une preuve.',ok:1,notion:'autorite',r:'Oui. Le prestige de Tesla ne prouve rien, surtout quand le manuscrit reste invisible.'},
          {l:'Un indice sérieux : Tesla a réellement travaillé sur le transport d’énergie sans fil.',pr:1,r:'Tesla a bien existé, mais ce manuscrit, personne ne l’a vu. Un nom célèbre ne remplace pas une preuve : c’est un appel à l’autorité.'},
          {l:'Un appel à la tradition : c’est ancien, donc ce serait vrai.',r:'Proche, mais ce n’est pas l’ancienneté qu’il met en avant : c’est le prestige d’un homme. C’est un appel à l’autorité.'}]},()=>{atanTick()}]},
      {id:'video',q:'« Pourquoi avoir publié cette vidéo ? »',when:()=>ph()==='interview',steps:[{n:'Le monde va changer grâce à moi. Beaucoup de gens ont intérêt à ce que mon travail reste dans l’ombre… voire à ce que je disparaisse.'},{n:'J’ai décidé de ne pas déposer de brevet et de partager mon invention avec l’humanité tout entière, pour que tous, y compris les pays les plus pauvres, puissent en profiter.'},
        {ask:'Une machine qui crée de l’énergie à partir de rien, annoncée dans une vidéo. Qu’exiges-tu avant d’y croire ?',opts:[
          {l:'Des mesures refaites par d’autres que lui, dans des conditions qu’il ne contrôle pas.',ok:1,notion:'extraordinaire',r:'Une allégation extraordinaire nécessite une preuve plus qu’ordinaire. Une vidéo et de belles paroles ne suffisent pas.'},
          {l:'Une démonstration sous mes yeux : si je la vois marcher, cela me suffira.',pr:1,r:'Une démonstration, ça se met en scène : c’est lui qui choisit ce que tu vois. Plus l’annonce est extraordinaire, plus la preuve doit être solide et vérifiée par d’autres.'},
          {l:'Rien : la physique l’interdit, inutile d’aller plus loin.',r:'Conclure sans examiner, c’est un jugement a priori. On demande des preuves solides, et on va les vérifier.'}]},()=>{atanTick()}]},
      {id:'revue',q:'« Pourquoi ne pas publier dans une revue scientifique ? »',when:()=>ph()==='interview',steps:[{n:'Je suis l’ennemi numéro un des physiciens ! Ils s’accrochent à ce qu’ils connaissent. Mais mon génie sera reconnu après ma mort… comme celui de Galilée !'},
        {ask:'« On s’est moqué de Galilée, et il avait raison. » Que vaut l’argument ?',opts:[
          {l:'Rien : être rejeté comme Galilée ne prouve pas qu’on a raison comme lui.',ok:1,notion:'galilee',r:'Exactement, c’est l’appel à Galilée. Lui avait des observations et des calculs vérifiables. Atan n’a, pour l’instant, qu’une comparaison flatteuse.'},
          {l:'Il a du poids : l’histoire des sciences est pleine de découvreurs d’abord rejetés.',pr:1,r:'C’est vrai, mais elle est encore plus pleine de rejetés qui avaient simplement tort. Se comparer à Galilée ne remplace pas une preuve.'},
          {l:'C’est un appel à l’autorité : il s’abrite derrière un grand savant.',r:'Presque : il n’invoque pas l’avis de Galilée, il se compare à son destin. C’est l’appel à Galilée.'}]},()=>{atanTick()}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Derrière la grandiloquence, un homme qui cherche l’admiration que son père lui a toujours refusée. Il a besoin d’un public.'},{d:'Tu remarques autre chose : dès qu’il est question du câble du pendule, il parle plus vite et change de sujet.'},{clue:'diag_atan'}]},
      {id:'labo',q:'« Pouvons-nous voir votre invention ? »',when:()=>ph()==='interview',steps:[{n:'Enfin une bonne question ! Suivez-moi au laboratoire. Vous allez assister à un moment historique.'},()=>{S.f.goLabo=1}]},
      {id:'patate',q:'« Et cette ampoule branchée sur des patates ? »',when:()=>ph()==='labo'&&!S.f.devoile,steps:[{n:'Un de mes premiers prototypes ! Je parviens à faire de l’électricité en exploitant l’énergie tellurique accumulée dans ces tubercules. La pomme de terre pousse dans le sol : elle se gorge des forces de la Terre.'},{d:'L’ampoule brille faiblement. Le montage est sur l’établi : tu peux le manipuler toi-même.'},()=>{S.f.patateDit=1}]},
      {id:'chef',q:'« Montrez-nous la machine. »',when:()=>ph()==='labo'&&!S.f.devoile,steps:()=>DEMO},
      {id:'cable',q:'« Ce câble “non conducteur”, je peux le voir de près ? »',when:()=>ph()==='course',steps:[{n:'Ne touchez pas au câble ! Il est parfaitement isolant, vous dis-je. Une fibre spéciale. Inutile de vérifier.'},{d:'Pour quelqu’un de si sûr de lui, il s’agite beaucoup. Où va ce câble, au-dessus de la charpente ?'}]}
    ]},
  paul:{name:'Paul Newsman',role:'journaliste, Télé Val-de-Brume',look:LOOK.paul,
    greet:[{n:'Pas maintenant, je répète mon texte ! « Mesdames et messieurs, bonsoir… » Non. « Bonsoir à tous… »'}],
    again:'Vite, je passe à l’antenne !',
    topics:[
      {id:'stress',q:'« C’est votre premier direct ? »',steps:[{n:'Ça se voit tant que ça ? Si je réussis ce soir, j’ai ma chronique. Si je me plante… Mon rédacteur en chef veut « du spectaculaire ».'},()=>{S.f.paulParle=1}]},
      {id:'verifier',q:'« Vous avez vérifié que la machine fonctionne, avant d’en parler à l’antenne ? »',steps:()=>[{n:'Vérifié ? Je l’ai vue marcher, comme vous ! Et puis toute la presse en parle, je ne vais pas être le dernier.'},()=>{if(job('journaliste')&&!S.used.verif){S.used.verif=1;gainXP('verif')}},
        {ask:'« Toute la presse en parle, je ne vais pas être le dernier. » Qu’est-ce qui pousse Paul ?',opts:[
          {l:'La surenchère médiatique : ne pas être en retard sur les concurrents.',ok:1,notion:'surenchere',r:'Oui. Dans cette course, la vérification passe à la trappe. Il te reste à lui apporter mieux qu’un scoop : des faits.'},
          {l:'Un recoupement : plusieurs médias disent la même chose, c’est donc vérifié.',pr:1,r:'Recouper, c’est croiser des sources indépendantes. Ici, tous les médias reprennent la même vidéo : une seule source, répétée. C’est la surenchère médiatique.'},
          {l:'Le biais de confirmation : il a envie de croire à cette machine.',r:'Paul ne cherche pas à confirmer une conviction, il cherche à ne pas rater le sujet du moment. C’est la surenchère médiatique.'}]}]},
      {id:'etat',q:'(Talent Empathique) Observer calmement son état d’esprit',when:()=>tal('empathique'),steps:[{d:'Paul est terrifié à l’idée de rater son direct. Il n’est pas crédule : il est pressé. Si tu lui apportes une preuve claire, il sera soulagé d’éviter une bêtise à l’antenne.'},()=>{S.f.empPaul=1}]},
      {id:'reveler',q:'« Paul, n’allumez pas la caméra : j’ai quelque chose à vous montrer. »',when:()=>ph()==='course',repeat:1,steps:()=>[()=>{S.f.wantFinal=1}]}
    ]}
};
const IGOR36=[{n:'Je suis au service de la famille Atan depuis plus de trente-six ans. Je connais mon maître depuis qu’il est enfant, et je suis convaincu que c’est un génie !'},{n:'D’ailleurs, je reverse une partie de mon salaire à la science, pour que mon maître puisse investir davantage dans ses recherches.'},{clue:'igor_salaire'},
  {ask:'Trente-six ans de service, une partie de son salaire… Pourquoi Igor aura-t-il tant de mal à douter ?',opts:[
    {l:'Il a trop investi dans cette croyance, en temps et en argent, pour y renoncer.',ok:1,notion:'investissement',r:'Oui. Il faut du courage pour tirer un trait sur une croyance à laquelle on a tant donné : du temps, de l’argent, de la fidélité.'},
    {l:'Il a peur de perdre sa place s’il contredit son employeur.',r:'C’est possible, mais écoute-le : il y croit vraiment. Après trente-six ans et une partie de son salaire, renoncer lui coûterait trop cher : c’est le poids de l’investissement dans la croyance.'},
    {l:'Il voit la machine tous les jours : il est le mieux placé pour savoir.',pr:1,r:'Être proche ne veut pas dire avoir vérifié. Sa fidélité montre surtout tout ce qu’il a investi dans cette croyance.'}]}];

const DEMO=[
  {n:'Je vous présente… mon chef-d’œuvre !'},()=>devoiler(),
  {d:'Le drap de velours glisse au sol. Un pendule colossal est suspendu à la charpente. À son aplomb, un énorme cristal taillé est posé à même le sol, et trois pistolets laser sont braqués sur lui.'},
  {n:'Ma dernière invention permet d’exploiter le mouvement tellurique pour le convertir en énergie quantique à boucle inversée !'},
  {ask:'« Énergie quantique à boucle inversée »… Que penses-tu de ce vocabulaire ?',opts:[
    {l:'Une imposture intellectuelle : des mots savants que personne n’a définis.',ok:1,notion:'imposture',r:'Oui. Utiliser un vocabulaire scientifique sans en maîtriser le sens donne une illusion de crédibilité. Demande-lui de définir chaque mot…'},
    {l:'Du jargon de spécialiste : normal qu’un non-physicien ne suive pas.',pr:1,r:'Un vrai jargon se définit et se retrouve dans les manuels. Ne pas comprendre une phrase ne la rend pas vraie : ici, les mots savants servent de décor. C’est une imposture intellectuelle.'},
    {l:'Un appel à l’autorité : il s’appuie sur le prestige de la physique quantique.',r:'Il y a de ça, mais il ne cite personne : il empile des termes savants vides de sens pour faire sérieux. C’est une imposture intellectuelle.'}]},
  {n:'Notez bien : le pendule est suspendu à un câble NON conducteur. Parfaitement isolant. I-so-lant ! Posez la main sur la sphère. Vous voyez ? Aucun courant.'},
  {d:'Tu poses la main sur la tête du pendule : du métal froid. Rien.'},{clue:'isolant'},
  {n:'À présent, lancez le pendule ! Dans le sens des aiguilles d’une montre, c’est capital.'},()=>{S.f.swing=1},
  {d:'Tu donnes une impulsion. La sphère se met à décrire de grands cercles au-dessus du cristal. Atan se dirige vers le mur et appuie sur un interrupteur.'},()=>machineOn(true),
  {d:'Trois rayons laser de couleurs différentes frappent le cristal en son centre. Au même instant, la tête du pendule se met à crépiter : des éclairs bleus dansent sur la sphère !'},{clue:'sanscourant'},
  {ask:'Que fais-tu ?',opts:[
    {l:'Noter dans quel ordre les choses se sont allumées.',ok:1,r:'Tu notes : main sur la sphère, rien. Interrupteur enclenché : lasers et éclairs, en même temps.'},
    {l:'Reposer la main sur la sphère pour comparer.',r:'AÏE ! Une vraie décharge électrique te traverse le bras. Au moins, tu sais que le phénomène est bien électrique.',then:[{clue:'decharge'},()=>{losePV()}]},
    {l:'Demander à Kevin de filmer cette preuve.',pr:1,r:'Tu te laisses emporter par la mise en scène. Des éclairs et un drap de velours ne prouvent pas qu’on crée de l’énergie.'}]},
  {n:'Formidable ! Magnifique ! Kevin, on installe le plateau ici. Professeur, vous serez parfait. On garde l’heure prévue pour le direct !',who:'paul'},
  ()=>{S.f.phase='course';if(S.live-S.clock<12)S.live=S.clock+12;hud();refreshWorld();toast(`Il te reste ${S.live-S.clock} minutes pour comprendre la machine… et le prouver.`,'bad')},
  {d:'Paul est convaincu. À toi de jouer : expériences sur la machine, visite du manoir, recherches… Chaque action fait tourner l’horloge.'}
];

const LOOKS={
  /* extérieur */
  explorer:{t:'Le jardin',steps:()=>[{roll:'fute',why:'Explorer le jardin dans le noir et le brouillard',adv:()=>false,dis:()=>false,
    full:[{d:'Tu avances prudemment. Les haies n’ont pas été taillées depuis des années, la piscine est vide et fissurée, la gouttière pend. Le propriétaire ne semble pas avoir les moyens d’entretenir sa demeure.'},{clue:'jardin'}],
    mixed:[{d:'Ce jardin est effrayant : la nature a repris ses droits et tu manques de trébucher à plusieurs reprises. Tu n’y vois pas assez pour en tirer quoi que ce soit.'}],
    fail:[{d:'Il fait trop noir… Le sol se dérobe : tu tombes dans la piscine ! Heureusement, ou malheureusement, elle est vide depuis des années.'},()=>{losePV()}]}]},
  vitrail:{t:'Le vitrail cassé',steps:[{d:'De la lumière filtre par les hautes fenêtres de l’ancienne chapelle. Tu grimpes sur un banc de pierre et tu colles un œil au vitrail cassé.'},{n:'Igor ! Descends-moi cette bobine à la cave. Je ne veux pas la voir traîner quand la télévision arrivera !',who:'atan'},{d:'Un petit homme voûté s’éloigne en faisant rouler une énorme bobine de câble. Au centre de la chapelle, une forme haute, cachée sous un drap rouge.'},{clue:'bobine_vue'}]},
  /* hall */
  horloge:{t:'L’horloge du hall',steps:()=>[{d:`La vieille comtoise indique ${hhmm(S.clock)}.`+(S.live?` Le direct de Paul commence à ${hhmm(S.live)}.`:'')}]},
  /* bureau */
  papiers:{t:'Les papiers du secrétaire',steps:()=>[{roll:'fute',why:'Fouiller les papiers sans rien déranger',adv:()=>false,dis:()=>ph()==='bureau'&&!!S.f.surveille,
    full:[{d:'De nombreuses factures en souffrance : couvreur, chauffagiste, impôts fonciers… Les plus élevées viennent du fournisseur d’électricité. La consommation du manoir est énorme.'},{clue:'factures'},{clue:'edf'},{d:'Le chauffage, sans doute. À moins que…'}],
    mixed:[{d:'Tu as juste le temps de feuilleter la pile : des factures en souffrance, des relances, des « dernier avis avant coupure ».'},{clue:'factures'}],
    fail:[{d:'Un bruit dans le couloir te fait sursauter : les papiers t’échappent et s’éparpillent ! Ton cœur bat à tout rompre.'},()=>{S.f.papiersRate=(S.f.papiersRate||0)+1;losePR()}]},()=>bureauTick()]},
  tiroirs:{t:'Les tiroirs du secrétaire',steps:[{d:'Des stylos, des élastiques, un vieux sceau de juge… et un trousseau de clefs étiqueté « Manoir : toutes portes ».'},{clue:'cles'},()=>{S.f.cles=1;bureauTick()}]},
  portrait:{t:'Le tableau au-dessus de la cheminée',steps:[{d:'Le portrait d’un homme sévère, en tenue de magistrat. Une plaque de laiton : « Honoré Atan, président du tribunal ».'},{d:'Le père du professeur, sans doute. Igor en sait sûrement davantage.'},()=>bureauTick()]},
  biblio:{t:'La bibliothèque',steps:[{d:'Des codes civils, des recueils de jurisprudence et des rayonnages entiers de romans policiers. Pas un seul manuel de physique.'},{d:'Ce sont les livres d’un juriste, pas ceux d’un inventeur.'},{clue:'biblio'},()=>bureauTick()]},
  cartons:{t:'Les cartons scellés',steps:[{d:'Trois cartons encore scellés. Sur l’étiquette, l’expéditeur : « LibrÉdition, votre livre publié en trois clics ». Une plateforme d’auto-édition.'},
    {ask:'Ouvrir un carton ?',opts:[
      {l:'Oui, soulever délicatement le ruban adhésif.',ok:1,r:'À l’intérieur, des dizaines d’exemplaires : « Lithothérapie : ces gemmes qui vous font du bien » et « La puissance des gemmes », par le Pr. Charles Atan.',then:[{clue:'cartons'}]},
      {l:'Non, l’étiquette suffit.',r:'Tu notes le nom de l’expéditeur. Un inventeur qui se fait livrer des cartons par une plateforme d’auto-édition…'}]},()=>bureauTick()]},
  the:{t:'Le thé et les biscuits',steps:[{d:'Tu te sers une tasse et tu grignotes un biscuit en attendant sagement le maître des lieux. Le thé est tiède, les biscuits sont mous.'},()=>{S.f.act=9;bureauTick()}]},
  /* labo */
  etabli:{t:'L’établi',steps:[{d:'Des outils anciens côtoient une imprimante 3D. Sur l’établi, des dizaines de prototypes à base de billes, de contrepoids et d’aimants : des roues censées tourner toutes seules.'},{d:'Toutes sont à l’arrêt. Le mouvement perpétuel se fait attendre.'},()=>{spend(1)}]},
  caisse:{t:'La caisse en bois',steps:()=>tal('polyglotte')?[{d:'La caisse qui a servi à livrer le « cristal tellurique ». L’étiquette est en allemand, et tu la lis sans peine : « Kristallglas · Dekoration · Briefbeschwerer XXL · 19,90 € ».'},{d:'Du verre de décoration. Un presse-papiers géant à 19,90 €.'},{clue:'cristal'},()=>{spend(1)}]:[{d:'La caisse qui a servi à livrer le cristal. L’étiquette est rédigée en allemand : « Kristallglas… Briefbeschwerer… ». Tu ne lis pas l’allemand.'},{d:'Dommage. Un polyglotte en tirerait peut-être quelque chose.'},()=>{spend(1)}]},
  inter:{t:'L’interrupteur mural',steps:[{d:'Un gros interrupteur à bascule, récent, vissé dans la pierre. Deux gaines en partent. La première court le long de la plinthe vers les trois lasers.'},{d:'La seconde, repeinte couleur pierre pour se fondre dans le mur, monte tout droit… jusqu’à la charpente.'},{clue:'goulotte'},()=>{spend(1)}]},
  /* combles */
  attache:{t:'L’attache du pendule',steps:[{d:'Le câble du pendule sort du plancher par un trou percé bien proprement. Il ne s’arrête pas à un crochet : il passe sur une poulie de porcelaine, comme un vieil isolateur électrique, et continue le long de la poutre.'},{clue:'attache'},()=>{spend(1)}]},
  jonction:{t:'Le raccord sur la poutre',steps:[{d:'À mi-poutre, le câble noir tressé s’arrête dans un domino, emmailloté de ruban adhésif. De l’autre côté du domino repart un câble électrique tout à fait ordinaire, à gaine orange.'},{d:'La couleur de la gaine change, mais c’est bien un seul et même circuit.'},{clue:'jonction'},()=>{spend(1)}]},
  descente:{t:'La descente du câble',steps:[{d:'Le câble orange longe le mur, puis plonge dans une saignée rebouchée au plâtre frais. Tu te repères : en dessous, c’est le mur du laboratoire, près de la porte.'},{d:'À l’aplomb exact de l’interrupteur que le professeur a actionné pour allumer les lasers.'},{clue:'combles'},()=>{spend(1)}]},
  /* cave */
  bobine:{t:'La bobine de câble',steps:()=>[{d:'Une grosse bobine en bois, aux trois quarts vide. L’étiquette du fabricant est encore agrafée : « Câble électrique souple · cuivre 2,5 mm² · gaine textile noire · 50 m ».'},...(S.f.igorAide?[{n:'C’est moi qui l’ai déroulé jusque là-haut avec mon maître. Trente mètres, par les combles ! Mon dos s’en souvient.',who:'igor'},{d:'Igor se mord la lèvre : il en a peut-être trop dit.'}]:[]),{clue:'bobine'},()=>{spend(1)}]},
  tableau:{t:'Le tableau électrique',steps:()=>[{d:'Un vieux tableau à fusibles en porcelaine et, tout neuf, un disjoncteur étiqueté à la main : « LABO ».'},
    {ask:'Que fais-tu ?',opts:[
      {l:'Couper le disjoncteur général, juste un instant.',ok:1,r:'CLAC. Le manoir plonge dans le noir. À l’étage, les crépitements s’arrêtent net, et une voix s’élève : « MA MACHINE ! Igor ! IGOR ! »',then:[()=>blackout(),{d:'Tu réenclenches. Les crépitements reprennent aussitôt. La machine qui « produit plus d’énergie qu’elle n’en consomme » s’éteint quand on coupe le courant du manoir.'},{clue:'coupure'}]},
      {l:'Ne toucher à rien.',r:'Tu notes l’existence de ce disjoncteur « LABO », tout neuf.'}]},()=>{spend(1)}]}
};

/* ---------- sources à évaluer (grille du bibliothécaire) ---------- */
const PIECES={
  video:{t:'La vidéo qui fait le buzz',sub:'« J’ai brisé les lois de la physique » · 2,4 millions de vues',view:()=>`<div class="vid"><canvas id="vidCv" width="440" height="248"></canvas><div class="vt"><b>J’AI BRISÉ LES LOIS DE LA PHYSIQUE (ils veulent me faire taire)</b><br><span style="color:#999">Énergie Libre Pour Tous · 3 nov. · 2,4 M de vues</span></div><div class="cm">« Un génie ! Enfin la vérité ! » · « Partagez avant la censure !!! » · « Merci professeur »</div></div><p style="font-size:15px">Un homme en blouse blanche tourne le dos à la caméra. Il annonce une faille dans la loi de la conservation de l’énergie : une technique pour produire une électricité non polluante et presque gratuite. Il se dit victime de pressions, menacé, et affirme rendre ses travaux publics pour se protéger.</p>`,
    qs:[{p:'Un inconnu annonce avoir trouvé une faille dans les lois de la physique. Quel niveau de preuve faut-il ?',opts:[
        {l:'Des mesures refaites par d’autres laboratoires.',ok:1,notion:'extraordinaire',r:'Une allégation extraordinaire nécessite une preuve plus qu’ordinaire. Une vidéo ne suffit pas.'},
        {l:'Une vidéo où l’on voit la machine fonctionner sans trucage apparent.',pr:1,r:'« Sans trucage apparent » : on ne voit que ce que l’auteur a choisi de cadrer. Une allégation extraordinaire nécessite une preuve plus qu’ordinaire.'},
        {l:'Aucune : la physique ne se discute pas.',r:'La science reste ouverte à la preuve, à condition qu’elle soit solide. On exige des mesures vérifiées par d’autres, et on examine.'}]},
      {p:'Grille des sources : qui est l’auteur ? Est-il expert, donne-t-il ses sources ?',opts:[
        {l:'Impossible à dire : anonyme, de dos, sans source ni mesure.',ok:1,notion:'auteur',r:'Exactement. Sans auteur identifiable ni sources, la confiance reste très basse.'},
        {l:'Un scientifique : blouse, laboratoire, jargon.',r:'La blouse s’achète en ligne. L’habit ne fait pas le moine : on ne sait rien de cet homme.'},
        {l:'Un lanceur d’alerte : il se cache car il dérange.',pr:1,r:'Se dire persécuté est invérifiable, et très pratique pour ne pas avoir à fournir de preuves.'}]},
      {p:'Sous la vidéo, 100 % de commentaires enthousiastes. Or ton commentaire sceptique a été supprimé. Conclusion ?',need:'moderation',needT:'Essaie de poster un commentaire sous la vidéo (téléphone).',opts:[
        {l:'L’auteur trie les avis : cette unanimité ne prouve rien.',ok:1,notion:'tri',r:'Oui. Une unanimité fabriquée en supprimant les avis contraires n’a aucune valeur.'},
        {l:'Mon commentaire a dû enfreindre une règle ; les autres avis restent sincères.',pr:1,r:'Tu cherches une excuse à l’auteur. Un avis poli qui disparaît, c’est un tri : cette unanimité est fabriquée.'},
        {l:'Les sceptiques existent sûrement, mais ils sont très minoritaires.',r:'Tu ne peux pas le savoir : les avis contraires sont supprimés. Cette unanimité ne prouve rien.'}]}]},
  article:{t:'L’article du quotidien',sub:'Le Quotidien du Val · 12 novembre',view:()=>`<div class="news"><div class="mast">LE QUOTIDIEN DU VAL · mercredi 12 novembre</div><h4>Une invention française pourrait enfin mettre un terme à la crise énergétique</h4><p>Selon une vidéo vue plus de deux millions de fois, un chercheur de la région, le professeur Charles Atan, aurait mis au point un générateur capable de produire plus d’énergie qu’il n’en consomme.</p><p>Installé dans le manoir familial, sur la route des Brumes, l’inventeur affirmerait être victime de pressions. L’engouement des internautes ne faiblit pas.</p></div>`,
    qs:[{p:'« Une invention française POURRAIT enfin mettre un terme à la crise énergétique. » Que vaut ce titre ?',opts:[
        {l:'Il n’affirme rien : relis-le avec « si ça se trouve ».',ok:1,notion:'conditionnel',r:'« Si ça se trouve, une invention met un terme à la crise. » Le titre perd toute sa force.'},
        {l:'Le conditionnel est une précaution : c’est le signe d’un journal sérieux.',r:'Le conditionnel permet surtout d’accrocher le lecteur sans rien avoir vérifié. Astuce : remplace-le par « si ça se trouve ».'},
        {l:'L’information est en cours de confirmation, donc probablement vraie.',pr:1,r:'Rien n’indique qu’une vérification soit en cours : tout est au conditionnel. Remplace-le par « si ça se trouve ».'}]},
      {p:'Grille des sources : sur quoi s’appuie l’article ?',opts:[
        {l:'Sur la seule vidéo d’Atan, que personne n’est allé vérifier sur place.',ok:1,notion:'fiabilite',r:'Oui. Aucun physicien interrogé, aucune visite sur place : le journal répète la vidéo.'},
        {l:'Sur un reportage au manoir : la machine y est décrite en détail.',r:'Relis : « selon une vidéo », « aurait », « affirmerait ». Personne n’est allé vérifier.'},
        {l:'Sur plusieurs sources : la vidéo, les réactions en ligne, le site du professeur.',r:'Regarde d’où elles viennent : toutes d’Atan ou de sa vidéo. Ce n’est pas un recoupement, c’est une source unique répétée.'}]}]},
  site:{t:'Le site « Gemmes & Harmonie »',sub:'Boutique en ligne · contact : C. Atan',view:()=>`<div class="shop"><div class="mast">✦ Gemmes &amp; Harmonie ✦</div><div style="font-size:14px">La boutique de la lithothérapie quantique · en ligne depuis mars · Contact : Pr. Charles Atan</div><div class="items"><div class="it">« Lithothérapie : ces gemmes qui vous font du bien »<br><b>12 €</b> · auto-édition</div><div class="it">« La puissance des gemmes », par le Pr. Atan<br><b>30 €</b> · auto-édition</div><div class="it">Quartz « tellurique » brut<br><b>45 €</b></div><div class="it">Pendentif d’énergie libre<br><b>89 €</b></div></div><div style="font-size:13px;margin-top:8px">Vu au salon Harmonie &amp; Bien-être (juin) : conférence « Lithothérapie quantique » par le Pr. Atan.</div></div>`,
    qs:[{p:'Grille des sources : quelle est l’intention de l’auteur de ce site ?',opts:[
        {l:'Vendre : des livres et des pierres.',ok:1,notion:'intention',r:'Oui. Et quand celui qui annonce un prodige a aussi quelque chose à vendre, la prudence s’impose.'},
        {l:'Vulgariser sa théorie.',r:'Regarde les prix : c’est une boutique. L’intention est de vendre.'},
        {l:'Financer ses recherches : la boutique sert à payer la machine.',r:'C’est une hypothèse généreuse, mais rien ne l’indique. Ce que la page montre, ce sont des prix : l’intention visible est de vendre.'}]},
      {p:'Aucune publication scientifique, mais deux livres auto-édités. Que vaut le titre de « professeur » ?',need:'scholar',needT:'Cherche ses publications scientifiques (téléphone).',opts:[
        {l:'Rien d’établi : aucun spécialiste n’a relu ni vérifié ses travaux.',ok:1,notion:'pairs',r:'Exactement. En science, un résultat est vérifié par d’autres spécialistes avant d’être publié.'},
        {l:'Il a publié deux ouvrages : c’est une forme de reconnaissance.',r:'N’importe qui peut auto-éditer un livre en trois clics. Ce n’est pas une validation scientifique.'},
        {l:'Les revues ferment souvent leurs portes aux chercheurs indépendants.',pr:1,r:'C’est son discours. Mais sans aucune publication relue par des pairs, rien n’établit son expertise.'}]}]},
  encyclo:{t:'L’encyclopédie en ligne',sub:'Article « Conservation de l’énergie »',view:()=>`<div class="index"><b>Conservation de l’énergie</b><br>L’énergie ne peut être ni créée ni détruite : elle se transforme d’une forme en une autre. Ce principe, établi au XIXe siècle, n’a jamais été mis en défaut par l’expérience.<br>Une machine qui produirait plus d’énergie qu’elle n’en consomme, dite « à mouvement perpétuel », est considérée comme impossible. Depuis 1775, l’Académie des sciences n’examine plus ces projets.<br><small>Dernière modification le mois dernier · 48 sources citées · historique des contributions consultable</small></div>`,
    qs:[{p:'Grille des sources : cette page est-elle plus fiable que la vidéo ?',opts:[
        {l:'Oui : sources citées, ton nuancé, historique consultable.',ok:1,notion:'fiabilite',r:'Ce sont les bons critères : on juge un document sur son auteur, sa date, ses sources et son ton.'},
        {l:'Non : tout le monde peut la modifier, elle ne vaut pas mieux.',r:'Justement : l’historique et les sources sont consultables, et chaque affirmation peut être vérifiée.'},
        {l:'Oui : elle confirme ce que la physique m’a toujours appris.',r:'Attention au biais de confirmation ! Elle est plus fiable pour ses sources et sa transparence, pas parce qu’elle te donne raison.'}]},
      {p:'La physique dit qu’une telle machine est impossible. Cela suffit-il à prouver que celle d’Atan est une arnaque ?',opts:[
        {l:'Non : cela dit où chercher, mais il faut tester la machine.',ok:1,notion:'impossibilite',r:'Oui. La théorie nous dit où regarder avec la plus grande méfiance, mais c’est l’examen de la machine qui tranchera.'},
        {l:'Oui : une loi vérifiée depuis deux siècles suffit à trancher.',r:'Dire que « ce n’est normalement pas possible » ne prouve pas que ça n’existe pas. Un enquêteur va vérifier.'},
        {l:'Non : les lois de la physique ont déjà été bousculées par le passé.',pr:1,r:'Elles l’ont été par des mesures solides, pas par une vidéo anonyme. La loi tient bon, mais il faut quand même examiner la machine.'}]}]}
};
