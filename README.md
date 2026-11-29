<p align="center">
  <img src="icons/social-preview.jpg" alt="Zerg Control" width="640">
</p>

# Zerg Control

**Roguelike de défense à 3 couloirs, pensé pour le mobile (iPhone / iPad), jouable hors ligne.**
Placez votre escouade, fusionnez vos tireurs, détruisez les caisses d'armes et survivez à **100 nuits** de hordes d'insectes de plus en plus étranges (bondisseurs, couveuses, cloneurs, titans…).

> 🇬🇧 *Zerg Control is a mobile-first, 3-lane roguelike defence game: drag your squad between lanes, merge shooters, crack supply crates for weapons and survive 100 nights. It is a single-page PWA (works offline, installable). English UI included — see [English summary](#english-summary).*

| Accueil | Combat | Arsenal | Règles | Options |
|---|---|---|---|---|
| <img src="docs/screens/home.jpg" width="150"> | <img src="docs/screens/battle.jpg" width="150"> | <img src="docs/screens/arsenal.jpg" width="150"> | <img src="docs/screens/rules.jpg" width="150"> | <img src="docs/screens/options.jpg" width="150"> |

## Jouer

- **En ligne :** `https://<votre-compte>.github.io/<nom-du-depot>/` (voir [docs/GITHUB_SETUP.md](docs/GITHUB_SETUP.md)).
- **Sur iPhone / iPad :** ouvrez l'adresse dans Safari → bouton Partager → **Sur l'écran d'accueil**. Le jeu s'installe, fonctionne sans connexion et propose lui-même les mises à jour.
- **Sur Android / Chrome :** menu ⋮ → **Installer l'application**.
- **En local :** `python3 -m http.server 8080` (ou `npm run serve`) puis <http://localhost:8080>.
- **Un seul fichier :** `python3 tools/make_standalone.py` produit `zerg-control-standalone.html` (images intégrées), pratique à envoyer ou à ouvrir sans serveur.

## Comment ça marche

- Glissez le doigt pour placer l'escouade dans un couloir : les tireurs tirent seuls.
- 5 tireurs identiques fusionnent en un tireur de niveau supérieur.
- Les **caisses** donnent des tireurs, des bonus ou des armes (mortier, mitrailleuse, lance, acide). Les **murs** bloquent les tirs, **mais protègent aussi la horde**. Les **coffres rouges** ont beaucoup de PV : parfois mieux vaut les ignorer.
- Chaque arme est efficace contre certains monstres (message *FAIBLE* / *RÉSISTE*).
- Entre les nuits : cartes de récompense, **arsenal permanent** (points) et bonus d'un seul combat.
- Sauvegarde locale + **export / import** (feuille de partage iOS, copie de code) dans les Options.

Les règles complètes sont aussi dans le jeu (Accueil → Règles).

## Contenu du dépôt

```
index.html            tout le jeu : CSS, interface, langues fr/en, arbre permanent, moteur, rendu Pixi
assets/               images WebP (sprites, icônes, fonds, effets, UI)
icons/                icônes PWA, favicon, image de partage
vendor/               PixiJS 7.3.1 (repli hors ligne)
manifest.webmanifest  manifeste PWA
sw.js, version.json   service worker et version (générés par tools/make_pwa.py)
tools/                outils : équilibrage (Node), test rapide, génération PWA / standalone
docs/                 documentation (GitHub, PWA, architecture, assets, sons)
.github/              workflows (déploiement Pages, CI, releases) et modèles d'issues
```

## Développer

```bash
npm run serve        # serveur local (python)
npm test             # test rapide : langues, images, PWA, simulation
npm run pwa          # régénère sw.js + version.json (à faire avant de publier)
npm run sync         # recalcule la liste d'images chargées au démarrage (après ajout d'un .webp)
npm run balance      # campagne de bots d'équilibrage (lente)
```

Voir [CONTRIBUTING.md](CONTRIBUTING.md) et [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Licence

- **Code** : [MIT](LICENSE).
- **Graphismes** (`assets/`, `icons/`) : créés avec des outils d'IA générative puis retravaillés ; **tous droits réservés** à l'auteur sauf mention contraire — voir [docs/ASSETS.md](docs/ASSETS.md).
- PixiJS (`vendor/pixi.min.js`) : licence MIT, © Pixi.js contributors.

---

## English summary

Zerg Control is a single-file HTML5/PixiJS game (no build step). Drag the squad between three lanes, merge shooters (5 → next level), break supply crates for weapons, avoid being overrun for 100 nights. Walls block your shots but also shield the horde; vault crates are tough and often worth ignoring. Progress is stored in `localStorage` with export/import (iOS share sheet supported). It ships as an installable PWA: offline play, and an in-game banner when a new version is available.

Run locally with `python3 -m http.server 8080`. Deploy to GitHub Pages by following [docs/GITHUB_SETUP.md](docs/GITHUB_SETUP.md) (French, step-by-step).
