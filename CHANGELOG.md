# Journal des versions

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/). Le numéro de version de `package.json` alimente le cache de l'application (voir `tools/make_pwa.py`).

## [0.23.0] — première version publiable
### Ajouté
- PWA : installable, fonctionne hors ligne, bannière de mise à jour (la mise à jour n'interrompt jamais un combat).
- Menu pause (bouton II, touche Échap / P, pause automatique si l'onglet passe en arrière-plan).
- Tutoriel en jeu : conseils uniques (déplacement, caisses, murs, armes, base touchée), réinitialisable dans les Options.
- Chiffres de dégâts flottants (option), morts animées, effets d'explosion et d'acide.
- Écran d'accueil animé, options, règles illustrées, sauvegarde avec export / import compatible iOS.
- Habillage complet (UI, sprites, effets) et agrandissement automatique de l'interface sur grands écrans.
- Mise en place de GitHub : README, workflows Pages / CI / release, modèles d'issues.

### Modifié
- Récompense de fin de nuit : une fois choisie, le panneau ne montre plus que Arsenal et Nuit suivante.
- Armes ramassées : chaque arme occupe d'abord un bouton vide, puis un blast en recharge, avant de se superposer.

## Avant 0.23
Prototype interne (v1 à v22) : escouade et fusion, 100 nuits, créatures exotiques, titan, caisses de coffre, interludes, bonus d'un combat, arsenal élargi.
