# Le Casse

Jeu d'infiltration en musique, en « 2D HD » (sprites pixel art dans un décor 3D éclairé).

## Jouer

Double-cliquez sur **`index.html`**. Rien à installer, pas de serveur : tout le jeu tient dans `index.html` + `game.js`.

Les touches sont rappelées en bas de l'écran. Les scores sont enregistrés dans le navigateur.

La qualité d'affichage s'ajuste toute seule à la machine pour rester fluide ; la touche **O** permet de la forcer
(auto → légère → moyenne → haute).

## Contenu du dossier

| Élément | Rôle |
|---|---|
| `index.html`, `game.js` | le jeu (script unique, images, sons et musique générée inclus) |
| `src/` | sources du jeu (moteur de règles, affichage Three.js, interface) |
| `assets/` | images et sons (sources CC0 et fichiers dérivés) — voir `CREDITS.md` |
| `solveur/` | solveur indépendant et ses résultats (**divulgâche tout**) |
| `outils/` | construction du bundle, de l'atlas, vérification automatique (**`campagne.json` divulgâche les plans**) |
| `DOSSIER_MJ.md` | dossier du meneur de jeu (**à n'ouvrir qu'à la fin**) |

## Reconstruire (facultatif)

```
npm install
npm run atlas     # assets/atlas.png, assets/sfx/*.mp3 (Python 3 + Pillow, ffmpeg)
npm run figer     # src/levels.js à partir de outils/campagne.json
npm run build     # game.js
npm run solveur   # solveur/resultats.json (long : plusieurs minutes)
npm run dossier   # DOSSIER_MJ.md
npm run verif     # rejoue les solutions dans Chromium en file:// (Playwright)
```
