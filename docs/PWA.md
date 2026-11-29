# PWA : fonctionnement hors ligne et mises à jour

## Fichiers

| Fichier | Rôle |
|---|---|
| `manifest.webmanifest` | Nom, icônes, couleurs, mode plein écran, orientation portrait. |
| `sw.js` | Service worker, **généré** par `tools/make_pwa.py` (ne pas éditer à la main). |
| `version.json` | Numéro de version et date de build (informatif). |
| `icons/` | Icônes 192 / 512 / maskable, `apple-touch-icon`, favicons, image de partage. |
| `<meta name="build">` de `index.html` | Version affichée dans les Options (tamponnée par `make_pwa.py`). |

## Stratégie de cache

- **Installation** : tous les fichiers du jeu (page, images, icônes, PixiJS local) sont mis en cache, un par un (un fichier manquant n'empêche pas l'installation).
- **Page** : réseau d'abord (3 s), cache en secours → le jeu s'ouvre toujours, avec ou sans connexion.
- **Images et scripts** : cache d'abord.
- **Polices Google et CDN** : servis depuis le cache et rafraîchis en arrière-plan ; le jeu a des polices de secours si elles manquent.
- `version.json` n'est jamais mis en cache.

## Mise à jour

1. À chaque lancement (puis à chaque retour au premier plan, et toutes les 30 min), le navigateur re-télécharge `sw.js`.
2. Si son contenu a changé (la version est dedans), la nouvelle version s'installe **en attente** : l'ancienne continue de tourner, donc **aucun rechargement en plein combat**.
3. Le jeu affiche la bannière *« Une nouvelle version est disponible — Mettre à jour »* à l'accueil / au menu.
4. Au clic : la nouvelle version prend la main, la page se recharge, l'ancien cache est supprimé.

Pour forcer une mise à jour : changez la version (`python3 tools/make_pwa.py --version v0.24.0` ou `"version"` dans `package.json`). Les workflows GitHub ajoutent le hash du commit automatiquement.

## Ajouter des fichiers

Tout nouveau fichier dans `assets/*/`, `icons/` ou `vendor/` est pris en compte en relançant `npm run pwa`. Un fichier à la racine (par exemple une nouvelle page) doit être ajouté à la liste `files` de `tools/make_pwa.py`.

## Tester en local

```bash
python3 -m http.server 8080       # localhost est considéré comme sécurisé
```

Chrome → DevTools → Application → *Service Workers* (cocher *Offline* pour simuler la coupure) et *Cache storage*. Safari iOS exige **HTTPS** (GitHub Pages le fournit) ; le mode hors ligne ne fonctionne pas depuis `file://` ni depuis le fichier `zerg-control-standalone.html`.

## Limites connues

- iOS peut purger le stockage d'un site peu utilisé : exportez la sauvegarde de temps en temps.
- iOS ne gère pas `navigator.vibrate` : l'option Vibrations n'a pas d'effet sur iPhone / iPad.
- Les sons (quand ils seront ajoutés dans `assets/sfx/`) seront mis en cache comme les images.
