# Graphismes

Les images de `assets/` et `icons/` ont été produites avec des outils d'IA générative (planches de sprites, d'interface, d'effets et de logo), puis découpées, détourées et optimisées en WebP par des scripts.

**Statut :** tous droits réservés à l'auteur du projet, sauf indication contraire. Le dépôt peut être cloné pour jouer ou contribuer ; ne réutilisez pas ces images dans un autre projet sans autorisation. *(Modifiez cette page si vous choisissez une licence plus ouverte, par exemple CC BY-NC 4.0.)*

> Vérifiez les conditions d'usage commercial de l'outil de génération utilisé avant toute publication commerciale.

## Organisation

| Dossier | Contenu |
|---|---|
| `assets/sprites/` | Créatures, soldats, caisses, murs, projectiles. Les créatures regardent vers le bas, les soldats vers le haut. |
| `assets/fx/` | Explosions, impacts, acide, taches, flash de bouche. |
| `assets/icons/` | Icônes d'armes, bonus, méga blasts. |
| `assets/ui/` | Cadres, boutons, jauges, icônes de menu, calques du logo. |
| `assets/bg/` | Fonds de combat et d'accueil. |
| `assets/rules/` | Captures de jeu du panneau des règles. |

## Remplacer ou ajouter une image

1. Placez un `.webp` du même nom pour remplacer ; gardez le rapport largeur / hauteur (les sprites sont mis à l'échelle sur leur plus grand côté).
2. Nouvelle image : `npm run sync` pour l'ajouter à la liste de démarrage.
3. `npm run pwa` pour l'ajouter au cache hors ligne.

## Planches sources

Les sprites viennent de planches (grilles 3×4 ou 4×4, fond transparent). Style visé : rendu 3D précalculé des années 1990, métal riveté, bandes de danger orange et noir, accents vert acide et cyan. Une même créature ou un même objet peut être regénéré seul en gardant ce style.
