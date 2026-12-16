# Crédits

## Assets

Tous les assets viennent de packs de **Kenney** (Kenney Vleugels, www.kenney.nl), publiés sous licence
**Creative Commons Zero (CC0 1.0, domaine public)** — https://creativecommons.org/publicdomain/zero/1.0/.
Les fichiers d'origine utilisés et le fichier de licence de chaque pack sont copiés dans `assets/sources/`.

| Pack | Utilisation | Source | Licence | Copie locale |
|---|---|---|---|---|
| Roguelike/RPG pack (Kenney, avec Lynn Evers) | sols, murs, portes, torches, butin, potions, caisses, étagères, tableaux, bannières | https://opengameart.org/content/roguelikerpg-pack-1700-tiles (https://kenney.nl/assets/roguelike-rpg-pack) | CC0 1.0 | `assets/sources/kenney-roguelike-rpg-pack/` |
| Roguelike Indoors (Kenney) | chandeliers, lustre, table, plante | https://opengameart.org/content/roguelike-indoor-pack (https://kenney.nl/assets/roguelike-indoors) | CC0 1.0 | `assets/sources/kenney-roguelike-indoors/` |
| Roguelike Characters (Kenney) | voleur et gardes (corps, vêtements, cheveux, casques assemblés) | https://opengameart.org/content/roguelike-character-pack (https://kenney.nl/assets/roguelike-characters) | CC0 1.0 | `assets/sources/kenney-roguelike-characters/` |
| RPG Audio — « 50 RPG sound effects » (Kenney) | pas, portes, loquet, pièces, tissu, chocs, grincements | https://opengameart.org/content/50-rpg-sound-effects (https://kenney.nl/assets/rpg-audio) | CC0 1.0 | `assets/sources/kenney-rpg-audio/` |

### Fichiers dérivés (générés par `outils/atlas.py`)

- `assets/atlas.png` : atlas des tuiles 16×16 retenues dans les trois planches ci-dessus, plus quelques images dessinées
  pour ce jeu dans la même palette : la clé, les vues de dos et de profil des personnages (retouche de quelques pixels des
  sprites Kenney), les signes `?` `!` `Z`, le chevron et le dessus sombre des murs.
- `assets/sfx/*.mp3` : les sons Kenney convertis d'OGG en MP3 (mono), sans autre modification.
- Les jingles (réussite, alerte, petits bips) sont synthétisés en direct par le jeu (WebAudio) : aucun fichier.

Aucune police ni aucun autre média externe n'est embarqué : l'interface utilise les polices du système.

## Code

- **Three.js** r187 — https://threejs.org — licence MIT (incluse dans `game.js`, y compris les passes de post-traitement
  `EffectComposer`, `UnrealBloomPass`, `ShaderPass`, `OutputPass`).
- **esbuild** — https://esbuild.github.io — licence MIT (outil de construction uniquement).
