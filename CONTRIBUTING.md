# Contribuer

Merci de votre intérêt ! Le projet est volontairement simple : **un seul fichier `index.html`** (pas de bundler), des images WebP, quelques outils Python / Node.

## Mise en place

```bash
git clone https://github.com/<compte>/<depot>.git && cd <depot>
python3 -m http.server 8080      # http://localhost:8080
node tools/smoke.js              # test rapide (Node 18+)
```

## Avant d'ouvrir une pull request

1. `npm test` doit passer (langues fr/en à jour, images présentes, simulation sans erreur).
2. Si vous ajoutez une image dans `assets/` : `npm run sync` (met à jour la liste chargée au démarrage).
3. Si vous touchez à l'équilibrage : `C=4 MAXN=100 node tools/campaign.js` donne la progression des bots ; joignez les chiffres.
4. Toute chaîne visible est dans les deux langues (`LANGS.fr` et `LANGS.en` de la section `i18n`).
5. Testez sur téléphone (Safari iOS si possible) : le jeu est pensé tactile.

## Conventions

- `index.html` est découpé par des repères `/*#SECTION i18n|meta|sim|game|boot*/`. La section `sim` n'a aucune dépendance au rendu (elle tourne sous Node).
- Pas de dépendance externe ajoutée sans discussion ; PixiJS reste en version fixe avec repli local dans `vendor/`.
- Messages de commit courts à l'impératif (« Ajoute la pause »).

## Versions

La version est dans `package.json`. Elle est copiée dans `sw.js` par `tools/make_pwa.py` : changer de numéro = les joueurs voient la bannière de mise à jour. Les workflows s'en chargent à chaque publication.
