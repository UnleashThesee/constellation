// Fabrique DOSSIER_MJ.md à partir des niveaux, des règles du moteur et des résultats du solveur.
//   node outils/dossier.mjs      (après « node solveur/solveur.mjs »)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { RULES, compileLevel } from '../src/engine.js';
import { LEVELS } from '../src/levels.js';
import { PROFILS } from '../src/contrat.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const res = JSON.parse(fs.readFileSync(path.join(here, '../solveur/resultats.json'), 'utf8'));
const q = (r) => (r.tours > 0 ? `**${r.tours}**${r.prouve ? '' : ' (meilleur trouvé, non prouvé optimal)'}` : '—');
const FR = { close: 'porte refermée', lamp: 'lampe', throw: 'lancer de caillou', ko: 'fiole', steal: 'vol de clé', push: 'caisse poussée', pull: 'caisse ou dormeur tiré', unlock: 'porte déverrouillée' };
const AJOUT = {
  1: 'Trois mécaniques de départ : ① gardes à routines fixes, ② lumière et ombre, ③ portes.',
  2: '④ Lampes et torches qu\'on allume ou qu\'on éteint.',
  3: '⑤ Cailloux et bruit.',
  4: '⑥ Fioles de sommeil (et corps endormis).',
  5: '⑦ Clés et portes verrouillées (dont la clé dans la poche d\'un garde).',
  6: '⑧ Caisses qu\'on pousse et qu\'on tire.',
};

let md = `# Dossier du meneur de jeu — « Le Casse »

> À n'ouvrir qu'une fois le jeu terminé : tout y est dévoilé (règles exactes, routes, meilleurs scores).

Ce dossier est fabriqué par \`node outils/dossier.mjs\` à partir du moteur de règles (\`src/engine.js\`),
des plans (\`src/levels.js\`) et des résultats du solveur (\`solveur/resultats.json\`).

## 1. Ce qui a changé depuis la première version

La première version était un puzzle : être vu = perdu, un chemin étroit par niveau. Celle-ci est un bac à sable :

- **Être repéré n'arrête plus la partie.** Le garde donne l'alerte et vous poursuit ; on ne perd que s'il vous **attrape**. On peut donc semer un garde, l'attirer loin de son poste, lui claquer une porte au nez…
- **Les objets agissent les uns sur les autres** (un caillou éteint une lampe, se ramasse et se relance ; une caisse se tire dans une embrasure ; un garde endormi se traîne dans l'ombre ; une clé se vole dans une poche).
- **Les bâtiments sont ouverts** : plusieurs portes vers la salle du butin, des boucles, deux ou trois sorties. Les plans sortent d'un générateur (\`src/generateur.js\`) : les six casses sont des tirages choisis au solveur pendant la mise au point, puis figés dans \`src/levels.js\` (qui fait foi).
- **Mode « Contrats »** : des casses générés à la demande, validés par le solveur dans le navigateur.

## 2. Les règles exactes

Tour par tour : **le voleur agit, puis chaque garde agit** (dans l'ordre de leur numéro). Une action impossible ne coûte pas de tour. Tout est déterministe.

Ordre d'un tour : action du voleur → victoire ? → les gardes voient-ils le voleur ? → bruit éventuel → chaque garde agit → les gardes voient-ils le voleur ?
La victoire (être sur une case de sortie avec l'objet principal — et tous les bonus en 100 %) est testée **avant** la vue : sortir sous le nez d'un garde est légal.

### ① Gardes à routines fixes
- Une routine est une liste de points de passage, d'attentes et de demi-tours, répétée à l'infini. Une sentinelle regarde tour à tour dans deux directions ; un rondier fait le tour de quelques salles.
- **Champ de vision** : un quart de plan devant lui (pour une case à \`f\` cases devant et \`l\` cases de côté : \`f ≥ 1\` et \`|l| ≤ f\`), **sans limite de distance**, arrêté par les murs, les meubles hauts, les portes fermées et les caisses.
- **Il ne voit le voleur que si la case du voleur est éclairée** (voir ②).
- **Alerte** : un garde qui voit le voleur crie et le poursuit. Son cri s'entend à ${RULES.SHOUT_R} pas : les collègues à portée vont voir à l'endroit où se trouvait le voleur.
- **Poursuite** : le garde court (${RULES.CHASE_SPEED} pas par tour) vers le **dernier endroit où il a vu le voleur** ; s'il le revoit, il met sa cible à jour. Ouvrir une porte lui coûte son élan (fin de son tour).
- **Capture** : au début de chacun de ses pas, si le voleur est sur une case voisine (haut, bas, gauche, droite), il l'attrape : essai perdu. C'est la seule façon de perdre.
- Arrivé sans le revoir, il fouille du regard : un quart de tour par tour pendant ${RULES.SCAN} tours, puis il retourne à sa routine.
- Un garde qui n'est pas en poursuite et qui bute sur le voleur (même dans le noir) donne l'alerte.

### ② Lumière et ombre
- Sources : lustres (fixes), lampes sur pied et torches murales (④), chacune avec son rayon ; la lumière est arrêtée comme la vue.
- **La lanterne de chaque garde** éclaire les 8 cases autour de lui (et la sienne).
- Dans le noir, le voleur est invisible, même en plein dans le champ d'un garde — tant qu'il n'est pas dans le halo de sa lanterne.

### ③ Portes
- On ouvre en marchant dedans (1 tour). **Maj + direction** referme une porte ouverte voisine.
- Une porte fermée arrête la vue, la lumière **et le son**. Les gardes ouvrent les portes (1 tour) et ne les referment jamais.

### ④ Lampes (casse 2)
- On allume / éteint une lampe sur pied en marchant dedans depuis une case voisine ; une torche murale, depuis la case juste devant.
- Un garde (en ronde ou en enquête) qui a sous les yeux une lampe dans un autre état que l'état d'origine va la remettre, puis reprend sa routine. C'est une diversion autant qu'un moyen de faire du noir.

### ⑤ Cailloux et bruit (casse 3)
- **F puis direction** lance un caillou en ligne droite, jusqu'à ${RULES.THROW_RANGE} cases ; il s'arrête devant le premier obstacle (mur, meuble, porte fermée, caisse, garde).
- Le bruit porte à ${RULES.STONE_R} pas (distance de marche, arrêtée par les murs et les portes fermées). Tout garde qui l'entend va voir, regarde ${RULES.LOOK} tours, puis retourne à sa routine. Un garde en poursuite qui a le voleur sous les yeux ignore le bruit ; s'il l'a perdu de vue, le bruit le détourne.
- **Le caillou reste par terre** : on le reprend en repassant dessus, autant de fois qu'on veut.
- **Un caillou qui frappe une lampe allumée l'éteint** (une torche murale : s'il tombe sur la case juste devant).

### ⑥ Fioles (casse 4)
- Avec une fiole en poche, marcher dans un garde l'endort pour de bon (la fiole est consommée). Sa chute fait un bruit de portée ${RULES.THUD_R}.
- Un garde endormi ne voit plus et n'éclaire plus. On le **pousse** devant soi en marchant dedans (ou on l'enjambe s'il n'y a pas la place), on le **tire** avec Maj + direction.
- Un collègue qui voit un corps **éclairé** va le réveiller (le réveillé reprend sa routine). Un corps dans le noir n'est jamais trouvé… sauf par la lanterne d'un garde qui passe à côté en regardant vers lui.
- La fiole marche aussi sur un garde en pleine poursuite.

### ⑦ Clés et portes verrouillées (casse 5)
- Une porte verrouillée s'ouvre en marchant dedans avec une clé (consommée). Les gardes ne la franchissent pas.
- Des clés traînent par terre ; certains gardes (trousseau à la ceinture) en portent une. **Maj + direction** vers un garde qui ne regarde pas dans votre direction (hors de son champ, même en pleine lumière) lui fait les poches — marcher dans lui sans fiole fait la même chose. Impossible sur un garde en poursuite. L'endormir donne aussi sa clé.

### ⑧ Caisses (casse 6)
- On pousse une caisse en marchant dedans, on la tire avec Maj + direction (on recule d'une case, elle suit). Bruit de portée ${RULES.CRATE_R}.
- Une caisse arrête la vue et la lumière, et **les gardes ne savent pas la pousser** : s'il n'y a pas d'autre chemin, un rondier reste planté là, un garde en enquête ou en poursuite renonce.

## 3. Interactions voulues… et failles laissées ouvertes

Rien de ce qui suit n'est interdit ni corrigé : tout ce que le jeu permet est légal.

- **Appâter** : se montrer exprès, filer, et laisser le garde fouiller un coin vide pendant qu'on fait le tour par une autre porte. Son cri déplace aussi ses collègues.
- **Sortir à découvert** : la victoire passe avant la vue, et un garde lointain met plusieurs tours à vous rattraper — la plupart des meilleurs temps any% se font repérer.
- **Le caillou-interrupteur** : il éteint la lampe, attire les gardes au pied de la lampe, se ramasse et recommence. Un seul caillou suffit pour tout un niveau.
- **La porte claquée** : refermer une porte devant un poursuivant lui casse son élan et lui cache votre fuite.
- **La barricade** : une caisse tirée dans une embrasure ferme un passage aux gardes pour toute la partie, et fait de l'ombre.
- **Le dormeur** : tiré dans le noir, on ne le réveillera pas ; laissé sous une lampe, il attire un collègue à heure fixe. Poussé dans un couloir, il ne gêne personne (on l'enjambe).
- **La fiole de secours** : un poursuivant n'attrape qu'au début de son pas ; si c'est vous qui lui rentrez dedans, il dort.
- **Le pickpocket** ne dépend que de la direction du regard, pas de la lumière.
- **Rallumer** une lampe avant que le garde n'arrive annule son déplacement ; l'éteindre au bon moment le fait revenir.
- Un essai any% qui ramasse tout compte aussi comme essai 100 %.

## 4. Les six casses

Légende des plans : \`#\` mur · \`.\` sol · \`+\` porte fermée · \`/\` porte ouverte · \`L\` porte verrouillée · \`S\` entrée (et sortie) · \`X\` autre sortie ·
\`*\` \`M\` objet principal (au sol / sur socle) · \`$\` bonus · \`l\` lustre · \`!\` lampe sur pied · \`t\` torche murale · \`B\` meuble haut · \`o\` caillou · \`p\` fiole · \`k\` clé · \`C\` caisse · \`1\`–\`9\` gardes.

Codes d'actions : \`NESW\` se déplacer / interagir, \`.\` attendre, \`nesw\` agir (Maj + direction), \`^>v<\` lancer.

| Casse | any% | 100 % |
|---|---|---|
`;
for (const r of res.casses) md += `| ${r.id}. ${r.nom} | ${q(r.any)} | ${q(r.cent)} |\n`;
md += `| **Total** | **${res.casses.reduce((a, r) => a + r.any.tours, 0)}** | **${res.casses.reduce((a, r) => a + r.cent.tours, 0)}** |\n\n`;
md += 'Tous ces scores sont **prouvés optimaux** par le solveur (A* exact) sauf mention contraire.\n';

for (const r of res.casses) {
  const def = LEVELS[r.id - 1];
  const L = compileLevel(def);
  md += `\n### ${r.id}. ${def.nom} — ${def.lieu} (${r.taille})\n\n`;
  md += `Ajout : ${AJOUT[r.id]}\n\n\`\`\`\n${def.map.join('\n')}\n\`\`\`\n\n`;
  md += 'Gardes : ' + L.guards.map((g) => `n° ${g.name}${g.key ? ' (porte une clé)' : ''} — routine \`${def.guards[g.name].route}\``).join(' ; ') + '.\n\n';
  md += `- **any%** : ${q(r.any)} — \`${r.any.actions}\`${r.any.alertes ? ` (repéré ${r.any.alertes} fois)` : ' (sans alerte)'}\n`;
  md += `- **100 %** : ${q(r.cent)} — \`${r.cent.actions}\`\n\nRoutes (toutes rejouées par le solveur ; ${r.routesDistinctes} suites d'actions distinctes) :\n\n`;
  for (const rt of r.routes) {
    if (rt.tours < 0) { md += `- ${rt.nom} : ${rt.prouve ? 'impossible dans ce bâtiment' : 'pas trouvée dans le plafond de recherche'}.\n`; continue; }
    md += `- ${rt.nom} : ${q(rt)} — sortie en ${rt.sortie}${rt.outils.length ? `, actions marquantes : ${rt.outils.map((k) => FR[k] || k).join(', ')}` : ''} — \`${rt.actions}\`\n`;
  }
}

md += `
## 5. Les contrats (mode procédural)

Dans le menu, la dernière ligne ouvre un **contrat** : un casse généré à partir de son seul numéro (←/→ pour en changer, Maj pour sauter de 6).
Le contrat n° N utilise le gabarit \`((N − 1) mod 6) + 1\` : les six gabarits reprennent la progression des six casses (un contrat n'est jouable que si le casse du même rang est débloqué).

Fabrication (\`src/contrat.js\`, \`src/generateur.js\`) : grille de salles de tailles tirées au sort ; arbre couvrant + boucles ; chaque liaison devient porte, porte entrouverte, trou dans le mur ou mur abattu ; entrée en bas, sorties sur les murs extérieurs, de préférence loin ; butin dans la salle la plus éloignée et la mieux desservie ; lumières salle par salle ; une sentinelle près du butin et des rondiers ; puis objets selon le gabarit.
Chaque tirage passe au solveur **dans le navigateur** (A* pondéré, plafonné) : on ne garde que les plans où il trouve une solution any% (d'au moins 16 tours) et une solution 100 %. Sinon on passe au tirage suivant du même numéro. Le résultat est donc le même sur toutes les machines.

Gabarits : ${Object.entries(PROFILS).map(([k, p]) => `${k} → ${p.cols}×${p.rows} salles, ${p.gardes} gardes, ${p.bonus} bonus, ${p.sorties} sorties`).join(' ; ')}.

Scores du solveur sur les douze premiers contrats :

| n° | Lieu | Gabarit | Taille | any% | 100 % |
|---|---|---|---|---|---|
`;
for (const c of res.contrats) if (c.nom) md += `| ${c.n} | ${c.nom} | ${c.gabarit} | ${c.taille} | ${q(c.any)} | ${q(c.cent)} |\n`;
for (const c of res.contrats) if (c.nom) md += `\n**Contrat n° ${c.n}** (graine ${c.graine})\n\n\`\`\`\n${c.map.join('\n')}\n\`\`\`\n\n- any% ${q(c.any)} : \`${c.any.actions}\`\n- 100 % ${q(c.cent)} : \`${c.cent.actions}\`\n`;

md += `
## 6. Le solveur

Dossier \`solveur/\` — il n'utilise que le moteur de règles, jamais l'affichage.

- \`recherche.mjs\` : A* sur les états complets du jeu (position, sac, butin, portes, lampes, caisses, cailloux au sol, état de chaque garde). Heuristique admissible : plus court trajet à pied passant par le butin restant puis une sortie. Tant que la recherche tient dans le plafond d'états, **le score est prouvé optimal**. Sinon, A* pondéré à plusieurs poids : le score est alors « le meilleur trouvé ».
- Contraintes de route : \`ghost\` (jamais repéré), \`alert\` (repéré au moins une fois), natures d'action interdites ou imposées, sorties autorisées, zones interdites ou imposées.
- \`routes.mjs\` : les routes de référence ; \`solveur.mjs\` : lance tout, **rejoue chaque solution** dans le moteur pour la contrôler, écrit \`resultats.json\` et \`RESULTATS.md\`.
- \`outils/verif.cjs\` rejoue ensuite ces mêmes solutions **au clavier dans le vrai jeu**, ouvert en \`file://\`.

\`\`\`
node solveur/solveur.mjs        # tout (six casses + contrats 1 à 12)
node solveur/solveur.mjs 3      # le casse 3
node solveur/solveur.mjs c 40   # le contrat n° 40
node outils/verif.cjs           # vérification dans le navigateur
\`\`\`
`;
fs.writeFileSync(path.join(here, '../DOSSIER_MJ.md'), md);
console.log(`DOSSIER_MJ.md écrit (${md.length} caractères).`);
