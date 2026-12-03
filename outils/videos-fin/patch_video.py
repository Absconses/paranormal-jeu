# Ajoute la vidéo réelle de fin d'enquête dans l'écran de victoire. Usage : python3 patch_video.py <vauclair|atan|lac> fichier...
import sys
V={
 'vauclair':('2QE0zwyYjZ0','C’est quoi la rumeur ? (Les Clés des médias)','Lumni, France Télévisions et CLEMI','17 mai 2016','2 min 10',
   'La rumeur de Vauclair est inventée, mais le mécanisme est bien réel : une information non vérifiée qui grossit à chaque partage.'),
 'atan':('cuM6qkZ0XG0','Le courant passe : la pile au citron','Société Chimique de France','1er juin 2021','4 min 16',
   'La machine du Pr. Atan est inventée, mais la pile végétale existe : voici d’où vient vraiment le courant, et pourquoi ce n’est pas le fruit.'),
 'lac':('OYFEHwTLcs8','Le monstre du Loch Ness / Gare à leurs fakes','Info ou Mytho ?','13 mai 2022','5 min 07',
   'Glenmorran est inventé, pas le Loch Ness : depuis 1933, photos truquées et articles de presse y entretiennent un monstre.'),
}
key=sys.argv[1];vid,ti,ch,da,du,intro=V[key]
html=('<div class="realvid" style="text-align:left;margin:20px 0 4px;padding:14px 16px;border:2px dashed rgba(0,0,0,.35);border-radius:6px;background:rgba(255,255,255,.35)">'
 '<h3 style="margin:0 0 6px">Et dans la vraie vie ?</h3>'
 f'<p style="margin:0 0 10px">{intro} Cette vidéo ne fait pas partie du jeu : elle vient d’un vrai média.</p>'
 f'<div style="position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:4px;overflow:hidden">'
 f'<button type="button" aria-label="Lire la vidéo" onclick="this.parentNode.innerHTML=\\\'<iframe src=&quot;https://www.youtube-nocookie.com/embed/{vid}?autoplay=1&amp;rel=0&quot; title=&quot;{ti}&quot; allow=&quot;autoplay; encrypted-media; picture-in-picture; fullscreen&quot; allowfullscreen style=&quot;position:absolute;inset:0;width:100%;height:100%;border:0&quot;></iframe>\\\'" '
 f'style="position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;cursor:pointer;background:#000 url(https://i.ytimg.com/vi/{vid}/hqdefault.jpg) center/cover">'
 '<span style="display:inline-block;padding:10px 18px;border-radius:30px;background:rgba(0,0,0,.75);color:#fff;font:600 16px system-ui,sans-serif">▶ Regarder la vidéo</span></button></div>'
 f'<p style="margin:8px 0 0;font-size:14px"><b>Source :</b> « {ti} », {ch}, publiée le {da} ({du}). '
 f'<a href="https://www.youtube.com/watch?v={vid}" target="_blank" rel="noopener" style="color:#7a2e12;font-weight:600">Ouvrir sur YouTube</a></p>'
 '<p style="margin:6px 0 0;font-size:14px;font-style:italic">Réflexe d’enquêteur : qui a publié cette vidéo, quand, et sur quoi s’appuie-t-elle ?</p></div>')
anchor="$('#endT').textContent=t;$('#endBody').innerHTML=h;"
ins="if(kind==='win')h+='"+html+"';"
for f in sys.argv[2:]:
    s=open(f,encoding='utf-8').read()
    if 'class="realvid"' in s: print('déjà fait',f);continue
    assert s.count(anchor)==1,(f,s.count(anchor))
    open(f,'w',encoding='utf-8').write(s.replace(anchor,ins+anchor));print('ok',f)
