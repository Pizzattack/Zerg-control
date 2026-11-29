# Sons

Le moteur est en place (`window.sfx`), il lui manque les fichiers. Déposez des `.mp3` dans `assets/sfx/` avec **exactement** ces noms ; un son absent est simplement ignoré.

| Fichier | Usage |
|---|---|
| `shoot.mp3` | Tirs (fusil, mitrailleuse, lance, acide) — très court, volume bas, joué souvent |
| `squish.mp3` | Impact sur créature, mort d'un petit |
| `crunch.mp3` | Mort d'une brute, d'un bondisseur, éclosion |
| `boom.mp3` | Mortier, mur détruit |
| `blast.mp3` | Méga blasts et armes spéciales |
| `crate.mp3` | Caisse ou coffre détruit |
| `pickup.mp3` | Tireurs, arme ramassée, bonus, fusion, achat, carte |
| `alert.mp3` | Vague spéciale, titan, dégât sur la base |
| `click.mp3` | Boutons |
| `win.mp3` | Nuit gagnée |
| `lose.mp3` | Base détruite |

Conseils : mono, 44,1 kHz, 64–96 kb/s, moins de 100 Ko chacun, volumes homogènes (normalisés à environ −14 LUFS). Vérifiez la licence de chaque son (Pixabay : usage libre sans attribution obligatoire, à confirmer pour chaque fichier) et notez la source dans `docs/CREDITS.md`.

Une musique de fond viendra séparément (un fichier pour le menu, un pour le combat).
