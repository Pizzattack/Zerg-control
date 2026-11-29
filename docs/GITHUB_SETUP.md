# Publier Zerg Control sur GitHub (pas à pas)

Résultat final : le jeu est en ligne sur `https://<votre-compte>.github.io/<depot>/`, installable sur iPhone / iPad, et **chaque `git push` met le site à jour automatiquement** (les joueurs voient la bannière « nouvelle version »).

Il y a trois façons de faire. Choisissez la plus confortable ; elles mènent au même résultat.

---

## 0. Avant de commencer (5 minutes)

1. Créez un compte sur <https://github.com> si besoin (gratuit).
2. Dans le dossier du projet, ouvrez `LICENSE` et remplacez `[Votre nom]` par votre nom.
3. Dans `README.md`, remplacez `<votre-compte>` et `<nom-du-depot>` une fois le dépôt créé (étape 1).
4. Lancez `npm test` (ou `node tools/smoke.js`) : tout doit afficher `ok`.

---

## 1. Créer le dépôt et envoyer les fichiers

### Option A — Tout depuis le site GitHub (le plus simple, sans rien installer)

1. Sur GitHub : **+** (en haut à droite) → **New repository**.
2. *Repository name* : `zerg-control` (ou ce que vous voulez). *Public* (obligatoire pour Pages gratuit). Ne cochez **aucune** case (README, .gitignore, licence : ils existent déjà). → **Create repository**.
3. Sur la page vide : lien **uploading an existing file**.
4. Glissez-déposez **tout le contenu** du dossier du projet (pas le dossier lui-même) : `index.html`, `assets/`, `icons/`, `vendor/`, `tools/`, `docs/`, `.github/`… 
   - Les dossiers cachés (`.github`) : sur Mac, `Cmd + Maj + .` les affiche dans le Finder ; sur Windows, activez « Éléments masqués ».
   - GitHub accepte jusqu'à 100 fichiers par glissement : faites-le en 2 ou 3 fois (`assets/` à part).
5. *Commit changes* → **Commit directly to the `main` branch**.

> Si `.github/workflows` n'apparaît pas dans votre envoi, créez les trois fichiers à la main : **Add file → Create new file**, nom `.github/workflows/pages.yml`, collez le contenu.

### Option B — Ligne de commande (git)

```bash
cd zerg-control                    # le dossier du projet
git init -b main
git add .
git commit -m "Première version"
# créez d'abord le dépôt vide sur github.com (étape A.1-2), puis :
git remote add origin https://github.com/<compte>/zerg-control.git
git push -u origin main
```

GitHub demande un identifiant : utilisez un **Personal Access Token** (Settings → Developer settings → Tokens, droit *repo* + *workflow*) à la place du mot de passe, ou connectez-vous avec l'application *GitHub Desktop*.

### Option C — GitHub CLI (`gh`), tout en une commande

```bash
gh auth login
gh repo create zerg-control --public --source=. --remote=origin --push \
  --description "Roguelike de défense à 3 couloirs, PWA hors ligne pour mobile"
```

### Depuis un iPad / iPhone uniquement

- Application **Working Copy** (gratuite pour les dépôts publics) : clonez, copiez vos fichiers via l'app Fichiers, *Commit* puis *Push*.
- Ou l'éditeur web <https://github.dev/> (touche `.` sur la page du dépôt) pour de petites corrections.

---

## 2. Activer GitHub Pages

1. Dépôt → **Settings** → **Pages** (menu de gauche).
2. *Build and deployment* → **Source : GitHub Actions**. (Pas « Deploy from a branch ».)
3. Allez dans l'onglet **Actions** : le workflow *Déploiement GitHub Pages* tourne (1 à 2 minutes). Il passe au vert ✅.
4. Retournez dans **Settings → Pages** : l'adresse du site apparaît en haut. Ouvrez-la.

Si le workflow n'a pas démarré : onglet **Actions** → *Déploiement GitHub Pages* → **Run workflow**.

---

## 3. Installer sur iPhone / iPad / Android

- **iOS / iPadOS** : ouvrez l'adresse dans **Safari** → bouton Partager → **Sur l'écran d'accueil** → Ajouter. (Doit être Safari ; Chrome iOS n'installe pas les PWA.)
- **Android** : Chrome → ⋮ → **Installer l'application**.
- **Ordinateur** : Chrome / Edge → icône d'installation à droite de la barre d'adresse.

Une fois lancé une première fois avec du réseau, le jeu fonctionne **sans connexion**.

---

## 4. Mettre à jour le jeu

1. Modifiez les fichiers (code, images…).
2. `npm test`.
3. Si vous avez ajouté des images : `npm run sync`.
4. Commit + push sur `main` (ou envoyez le fichier modifié via le site).
5. Le workflow republie tout seul, avec un **nouveau numéro de cache** (`v0.23.0-<sha>`).
6. Au prochain lancement avec du réseau, les joueurs voient la bannière **« Une nouvelle version est disponible — Mettre à jour »** (jamais pendant un combat).

> Pensez à augmenter `"version"` dans `package.json` pour les changements notables, et à noter la modification dans `CHANGELOG.md`.

### Publier une release (facultatif)

```bash
git tag v0.24.0
git push origin v0.24.0
```

Le workflow *Release* crée une page de version avec le **site en .zip** et le **fichier unique** `zerg-control-standalone-<version>.html` à télécharger.

---

## 5. Soigner la page du dépôt

- **About** (roue dentée à droite de la page d'accueil du dépôt) : description, adresse du site, *Topics* : `game`, `roguelike`, `pwa`, `pixijs`, `tower-defense`, `mobile-game`, `html5-game`.
- **Settings → General → Social preview** : envoyez `icons/social-preview.jpg` (image affichée quand on partage le lien).
- **Settings → General → Features** : désactivez *Wikis* et *Projects* si inutiles ; laissez *Issues* (des modèles sont fournis).
- **Settings → Branches** (facultatif) : protégez `main` et exigez le workflow *CI* sur les pull requests.

---

## Dépannage

| Symptôme | Cause probable et remède |
|---|---|
| Page 404 | Pages pas activé sur *GitHub Actions* (étape 2), ou workflow pas encore terminé. |
| Le workflow échoue à « Test rapide » | Ouvrez le journal : une clé de langue manque dans l'une des deux langues, ou une image listée est absente. Lancez `npm test` en local. |
| Images / jeu en « formes simples » | Un fichier de `assets/` n'a pas été envoyé (limite de 100 fichiers par glissement). Vérifiez le dépôt. |
| L'ancienne version reste affichée | Fermez complètement l'app installée et rouvrez-la avec du réseau ; sinon Safari → Réglages → Avancé → Données de sites web → supprimez le site. |
| Pas de bannière de mise à jour | Le jeu ne la montre qu'à l'accueil / au menu, pas en combat. Elle apparaît après quelques secondes. |
| Le site est dans un sous-dossier (`/depot/`) et ne charge rien | Les chemins du jeu sont relatifs : ne mettez pas de `/` au début des liens si vous en ajoutez. |
| Sauvegarde perdue sur iPhone | Safari peut purger les données d'un site peu utilisé. Exportez régulièrement (Options → Exporter). L'app installée est moins exposée. |

## Domaine personnalisé (facultatif)

Settings → Pages → *Custom domain*, puis un enregistrement `CNAME` chez votre registrar vers `<compte>.github.io`. Cochez *Enforce HTTPS* (obligatoire pour le mode hors ligne).
