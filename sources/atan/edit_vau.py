# -*- coding: utf-8 -*-
import re,sys
OPT=[
("« Ce qui n’est pas encore expliqué n’est pas inexplicable. Laissez-moi chercher. »","« Pas encore expliqué ne veut pas dire inexplicable. »",None),
("« Vous avez raison, c’est forcément surnaturel. »","« Si vous, qui n’y croyez pas, l’avez vue, c’est qu’il se passe vraiment quelque chose d’anormal. »","Tu sens ta raison vaciller. Un témoin sincère peut se tromper, et faute d’explication tu sautes à la plus spectaculaire."),
("« Les fantômes n’existent pas, vous avez dû rêver. »","« Rassurez-vous : c’était sûrement la fatigue, ou un reflet. »","Odile se raidit : tu expliques avant d’avoir regardé. Conclure avant d’enquêter, c’est aussi un jugement a priori : il faut suspendre son jugement le temps de l’enquête."),
("« Deux millions d’abonnés, ça ne prouve rien. Ce qui compte, ce sont ses preuves. »","« Le nombre d’abonnés ne prouve rien. Quelles sont ses preuves ? »",None),
("« Deux millions de personnes ne peuvent pas se tromper. »","« S’il racontait n’importe quoi, avec une telle audience, quelqu’un l’aurait déjà démonté. »","Tu te laisses impressionner par le nombre. La popularité d’une idée ne dit rien de sa vérité : c’est un appel à la popularité."),
("« Les ondes, ça explique tout, en effet. »","« Les ondes, c’est quand même de la physique : son explication tient debout. »","Un mot savant ne fait pas une explication. Des « ondes » qui expliquent tout n’expliquent rien. Et quelle preuve apporte-t-il ?"),
("Inès a fait de la mésinformation, Maxime de la désinformation.","Mésinformation pour Inès, désinformation pour Maxime.",None),
("Tous les deux ont fait de la désinformation.","Désinformation pour les deux : le faux a circulé grâce à l’un comme à l’autre.",None),
("Aucun des deux : c’était pour une bonne cause.","Désinformation pour Inès, qui a lancé la rumeur ; simple canular pour Maxime.","C’est l’inverse. Inès était de bonne foi : elle a mésinformé sans le savoir. Maxime, lui, a trompé le public volontairement : c’est de la désinformation, même pour une bonne cause."),
("Je remonte à la source : qui l’a prise, quand, où, et je demande le fichier original.","Je remonte à la source et je demande le fichier original.",None),
("12 000 partages, c’est une preuve : je publie tout de suite !","Je la publie avec des précautions : « selon les réseaux sociaux », au conditionnel.","Le conditionnel ne remplace pas la vérification : tu relaies sans savoir. Quantité de partages n’est pas qualité de la preuve, et tu cèdes au sensationnel."),
("C’est forcément un montage : les fantômes n’existent pas.","Je cherche les traces de retouche : une image pareille est forcément truquée.","Chercher des traces, oui, mais « forcément » est de trop : affirmer avant de vérifier, c’est un jugement a priori. Commence par l’origine de l’image."),
("La photo est authentique : quelque chose était bien visible à la fenêtre. Reste à savoir quoi.","Quelque chose était bien visible à la fenêtre. Reste à savoir quoi.",None),
("C’est la preuve qu’un fantôme existe.","La photo est authentique : le témoignage d’Odile est donc confirmé.","Authentique ne veut pas dire que l’interprétation est juste. La photo confirme une silhouette, pas un fantôme : une allégation extraordinaire nécessite une preuve plus qu’ordinaire."),
("Les métadonnées sont sûrement truquées, elles aussi.","Rien : des métadonnées, cela se modifie facilement.","Possible en théorie, mais sans indice c’est une hypothèse gratuite. Rien ne doit être affirmé sans preuve, dans un sens comme dans l’autre."),
("Un homme de paille","Un renversement de la charge de la preuve… donc un homme de paille","Le début est juste, la fin non : un homme de paille caricature l’argument de l’adversaire. Prétendre qu’une chose est vraie faute de preuve contraire, c’est un appel à l’ignorance."),
("Une corrélation prise pour une causalité","Un appel à la popularité","Non : personne n’invoque le nombre de croyants. On prétend qu’une chose est vraie faute de preuve contraire : c’est un appel à l’ignorance."),
("Des experts sans nom ni qualification : un argument d’autorité invérifiable.","Des experts anonymes : un argument d’autorité invérifiable.",None),
("Rien : si des experts le disent, c’est fiable.","Rien : le blog cite ses sources, c’est plutôt bon signe.","Citer « des experts » sans dire qui, ce n’est pas citer une source. Tu t’inclines devant des gens que personne ne peut identifier : c’est un argument d’autorité."),
("Le mot « paranormal » fait peur aux lecteurs.","Il manque un avis contraire : c’est un problème d’équilibre.",None),
("…permet d’affirmer sans prouver : on peut le remplacer par « si ça se trouve ».","…suggère sans prouver : essaie avec « si ça se trouve ».",None),
("…montre que le blog est prudent, donc sérieux.","…montre que le blog prend des précautions, donc qu’il est sérieux.",None),
("…prouve que l’information est en cours de vérification.","…indique que l’information est en cours de vérification.",None),
("L’effet Barnum","L’effet de halo",  "L’effet de halo, c’est juger quelqu’un sur une première impression. Voir un visage dans une forme floue, c’est de la paréidolie."),
("La dissonance cognitive","Une hallucination collective","Odile était seule, et rien n’indique une hallucination. Voir un visage dans une forme vague est banal : c’est de la paréidolie."),
("Le biais d’autorité","L’effet boomerang","L’effet boomerang, c’est une croyance qui se renforce quand on l’attaque. Odile, elle, retient ce qui confirme la légende : c’est le biais de confirmation."),
("L’appel à la popularité","La paréidolie","La paréidolie concerne ce qu’elle a cru voir. Ici, elle trie les indices qui confirment la légende : c’est le biais de confirmation."),
]
RAW=[
("opts:['Adèle Marchand, l’ancienne bibliothécaire','Odile, la bibliothécaire','Inès, la lycéenne','Maxime, le volontaire','Personne : c’est un reflet de la lune'],ok:3",
 "opts:['Odile, pour sauver sa bibliothèque','Inès, pour faire grimper ses abonnés','Maxime et Odile, ensemble','Maxime, le volontaire, seul','Un inconnu qui tient le blog L’Œil de Vauclair'],ok:3"),
("opts:['Un photomontage diffusé sur les réseaux','Le reflet de la lune dans la vitre','Un mini vidéoprojecteur sur minuteur, projeté sur le voilage','Un drap blanc agité au bout d’une perche'],ok:2",
 "opts:['Une photo retouchée, puis relayée par le blog','Le voilage agité par le courant d’air de la fenêtre cassée','Un vidéoprojecteur caché, déclenché par un minuteur','Un écran de téléphone posé derrière le voilage'],ok:2"),
("opts:['Pour gagner de l’argent avec la publicité du blog','Pour attirer l’attention sur la bibliothèque avant le vote de fermeture','Pour effrayer Odile et prendre sa place','Pour une simple blague d’Halloween'],ok:1",
 "opts:['Pour faire connaître son blog et en vivre','Pour attirer du monde avant le vote de fermeture','Pour décrocher un vrai poste à la fin de son service civique','Pour venger Adèle Marchand, oubliée par la mairie'],ok:1"),
("choose(prompt,opts){return new Promise(res=>{if(prompt!=null){tx.className='line d';tx.textContent=prompt;onLine&&onLine('d')}ch.innerHTML='';opts.forEach((o,i)=>ch.append(mkBtn(o.l,()=>res(i),o.cls)));",
 "choose(prompt,opts,fix){return new Promise(res=>{if(prompt!=null){tx.className='line d';tx.textContent=prompt;onLine&&onLine('d')}ch.innerHTML='';let ord=opts.map((o,i)=>i);if(!fix&&!window.__nomix){const a=ord.filter(i=>opts[i].cls!=='leave');for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}ord=a.concat(ord.filter(i=>opts[i].cls==='leave'))}ord.forEach(i=>ch.append(mkBtn(opts[i].l,()=>res(i),opts[i].cls)));"),
("tps.map(t=>({l:t.q})).concat([{l:'Partir',cls:'leave'}]));","tps.map(t=>({l:t.q})).concat([{l:'Partir',cls:'leave'}]),true);"),
]
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    for old,new,r in OPT:
        k="{l:'"+old+"'"; assert s.count(k)==1,(old,s.count(k))
        i=s.index(k); s=s[:i]+"{l:'"+new+"'"+s[i+len(k):]
        if r is not None:
            j=s.index("r:'",i); assert j-i<len(new)+40,old; e=s.index("'",j+3); s=s[:j]+"r:'"+r+"'"+s[e+1:]
    for a,b in RAW:
        assert s.count(a)==1,a[:50]; s=s.replace(a,b)
    open(f,'w',encoding='utf-8').write(s)
    m=re.search(r'<script>\n(.*)</script>',s,re.S); open(f+'.js','w',encoding='utf-8').write(m.group(1)); print('ok',f)
