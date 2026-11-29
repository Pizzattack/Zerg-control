# Architecture

Un seul fichier source : **`index.html`**. Pas de bundler, pas de framework. Des repères `/*#SECTION nom*/` délimitent les parties ; les outils Node (`tools/load.js`) en extraient `i18n`, `meta` et `sim` pour tourner sans navigateur.

| Section | Contenu |
|---|---|
| `i18n` | Chaînes françaises et anglaises (`LANGS.fr` / `LANGS.en`), `t(clé, paramètres)`. |
| `meta` | Progression permanente : arbre d'améliorations, blasts, cartes de fin de nuit, bonus d'un combat, sauvegarde. |
| `sim` | Moteur déterministe sans rendu : escouade, tir, créatures, caisses, murs, vagues, armes, équilibrage (`CFG`). |
| `game` | Rendu PixiJS (calques, sprites, particules), interface DOM (accueil, pause, options, règles, arsenal), entrées tactiles / clavier. |
| `boot` | Chargement des images, applique l'habillage CSS, lance l'accueil. |

## Principes

- **La simulation ne connaît pas l'affichage.** Elle émet des événements (`sim.fx`) que `game` traduit en effets visuels. C'est ce qui permet de simuler des milliers de combats pour l'équilibrage.
- **Graine fixe** : une nuit est rejouable à l'identique avec la même graine (`makeSim({ night, seed, meta })`).
- **Images** : clés `dossier/nom` ↔ `assets/dossier/nom.webp`. La liste `var LIST` (chargée au démarrage) est régénérée par `npm run sync`. Une image absente retombe sur une forme géométrique.
- **Habillage UI** : cadres CSS « 9-slice » (`border-image`) alimentés par des variables `--u-<nom>` créées au démarrage depuis `assets/ui/`.
- **Sauvegarde** : `localStorage`, clé `creep.save.v2` (validée et migrée par `parseSave`) ; options `creep.opts` ; tutoriel `creep.tut` ; langue `creep.lang`.
- **Sons** : `window.sfx(id, {vol, rate})` joue `assets/sfx/<id>.mp3` s'il existe (voir `docs/SOUNDS.md`).

## Équilibrage

La courbe de difficulté est dans `CFG` (section `sim`). `N_EARLY`, `N_COUNT`, `N_HP` règlent la montée par nuit. Outils : `tools/campaign.js` (campagne de bots, nuits 1 à 100), `tools/flaw.js` (défauts par nuit), `tools/diag5.js`, `tools/profile.js`, `tools/titan.js` (duels contre le titan). Variables d'environnement : `C` (essais), `MAXN` (dernière nuit), `N_COUNT`, `N_HP`…

## Rendu

PixiJS 7.3.1 (CDN avec repli `vendor/pixi.min.js`). Canvas portrait redimensionné au conteneur ; interface agrandie jusqu'à ×1,3 sur grands écrans via la variable CSS `--uz`.
