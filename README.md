# (Para)normal, le jeu en ligne

Jeu d'enquête en 3D, en vue subjective, pour travailler l'esprit critique et les compétences de l'éducation aux médias et à l'information (EMI). Le joueur enquête seul, interroge des personnages, recoupe les témoignages et analyse les sources pour démêler une affaire « paranormale ».

Chaque enquête se termine, en cas de victoire, par une vraie vidéo explicative extérieure au jeu, pour relier l'enquête au monde réel.

## Les enquêtes

| Dossier | Enquête | Thème |
|---|---|---|
| `site/vauclair/` | Le spectre de Vauclair | La rumeur |
| `site/atan/` | La fabuleuse machine du Pr. Atan | Fausse science, énergie |
| `site/lac/` | Le retour de Nessie (Loch Ness) | Le monstre du Loch Ness, la preuve |

`site/index.html` est la page d'accueil qui permet de choisir une enquête.

## Organisation du dépôt

- `site/` : le site complet, prêt à être hébergé tel quel (Netlify ou tout hébergement statique). Aucune compilation n'est nécessaire.
- `sources/atan/` et `sources/lac/` : sources découpées (`parts/`) et script `build.py`, qui reconstruit la page de l'enquête (`index.html`, `site.html`) à partir de `src_demo.html` et des morceaux de `parts/`. Copier ensuite `site.html` vers `site/<enquête>/index.html`.
- `sources/vauclair/outils/` : scripts de retouche de l'enquête Vauclair et outils de conversion des personnages (voir `LISEZMOI.txt`). La page de référence est `site/vauclair/index.html`.
- `prototypes/panorama.html` : premier prototype en panorama 360°.
- `outils/videos-fin/` : sélection des vidéos de fin d'enquête et script d'intégration.

## Tester en local

```sh
cd site
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 dans un navigateur.

## Crédits et licence

- Jeu de rôle d'origine : **(Para)normal**, de Benjamin Martin (professeur documentaliste), sous licence CC BY-NC-SA.
- Cette adaptation numérique est non commerciale et diffusée sous la même licence : [Creative Commons BY-NC-SA 4.0](LICENSE).
- Textures et meubles 3D : Poly Haven (CC0). Personnages : Microsoft Rocketbox Avatar Library (MIT). Le détail se trouve dans les fichiers `site/*/assets/CREDITS.txt`.
- Les vidéos de fin d'enquête appartiennent à leurs auteurs et sont intégrées depuis YouTube.
