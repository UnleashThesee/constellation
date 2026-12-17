// Fabrique DOSSIER_MJ.md à partir des niveaux, des règles du moteur et des résultats du solveur.
//   node outils/dossier.mjs      (après « node solveur/solveur.mjs »)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { RULES, KITS, MESURE, compileLevel } from '../src/engine.js';
import { LEVELS } from '../src/levels.js';
import { PROFILS } from '../src/contrat.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const res = JSON.parse(fs.readFileSync(path.join(here, '../solveur/resultats.json'), 'utf8'));
const q = (r) => (r.tours > 0 ? `**${r.tours}**${r.prouve ? '' : ' ≤'}` : '—');
const FR = { zip: 'grappin (tyrolienne)', grab: 'butin arraché au grappin', takedown: 'garde assommé en lui tombant dessus', ko: 'fiole', steal: 'vol de clé', unlock: 'porte déverrouillée', push: 'caisse poussée', body: 'dormeur déplacé', take: 'butin pris sur un socle', close: 'porte refermée', lamp: 'lampe', throw: 'lancer de caillou', smoke: 'fumigène', climb: 'escalade', drop: 'descente', hook: 'grappin', leap: 'saut' };
const AJOUT = {
  1: 'Trois mécaniques de départ : ① gardes à routines fixes, ② lumière et ombre, ③ relief (grimper, sauter, se laisser tomber) — le tout sur la pulsation ⓪ (coups, silences, gravier).',
  2: '④ Cailloux et bruit.',
  3: '⑤ Caisses qu\'on pousse et sur lesquelles on monte (et le parquet qui grince).',
  4: '⑥ Grappin (et les lumières qui battent la mesure).',
  5: '⑦ Fumigènes.',
  6: '⑧ Fiole de sommeil.',
};
const SEUIL = [1, 2, 4, 5, 6];
const R = RULES;

let md = `# Dossier du meneur de jeu — « Le Casse »

> À n'ouvrir qu'une fois le jeu terminé : tout y est dévoilé (règles exactes, routes, meilleurs scores).

Ce dossier est fabriqué par \`node outils/dossier.mjs\` à partir du moteur de règles (\`src/engine.js\`),
des plans (\`src/levels.js\`) et des résultats du solveur (\`solveur/resultats.json\`).

## 1. Ce qui a changé

### Quatrième version : le rythme

- **Un tour = un temps de musique.** Le jeu ne vous attend plus : à chaque temps, si vous n'avez rien fait, le voleur attend (et le tour compte).
  Le premier pas lance la musique ; P met en pause ; − / + changent le tempo (le tempo ne change **rien** aux règles ni aux scores, seulement la vitesse).
- **La musique est générée** pour chaque casse (graine du plan) : polar feutré, contrebasse, balais, mélodie tirée au sort, couches qui montent avec
  la tension (soupçon, poursuite). Son motif de 16 temps fait partie des règles : **coups**, **temps ordinaires**, **silences** (voir ⓪).
- **Les pas s'entendent** sur le gravier et le parquet qui grince ; **tout** s'entend dans les silences.
- **Des lumières battent la mesure.**
- **Le grappin a été repensé** : tyrolienne jusqu'à un mur ou une étagère à ${RULES.HOOK_R} cases, ou butin arraché de loin (${RULES.HOOK_N} lancers par casse).
- **Retours visuels** : le jeu montre où tombera un caillou, un fumigène, le grappin, un saut ; il montre l'onde de chaque bruit (et une note ♪ quand la musique l'a couvert).
- Les scores sont remis à zéro (nouvelle clé de stockage) : les règles ont changé.

### Troisième version

Les deux premières versions se jouaient à plat. La troisième a une troisième dimension et un monde autour des bâtiments :

- **Du relief.** Chaque case a une hauteur : sol (0), meuble bas (1), mur ou meuble haut (2). On grimpe, on marche **sur les murs**, on saute de l'un à l'autre, on se laisse tomber — y compris sur un garde.
- **Un dehors.** Le casse commence dans la rue. Le bâtiment a une forme (en L, en U, deux pavillons, en gradins, en croix, à cour intérieure), plusieurs portes, des fenêtres qu'on enjambe, des tonneaux contre les façades, des rondes extérieures.
- **La vue se calcule en 3D** : un meuble bas cache qui se tient juste derrière, un mur ne cache pas forcément qui marche dessus.
- **Des gardes plus vivants** : ils referment les portes qu'on a laissées ouvertes, fouillent dans la direction où l'on a filé, donnent l'alarme générale quand ils voient le socle vide, et parlent.
- **Un équipement** choisi avant d'entrer (mains nues, cailloux, grappin, fumigènes, fiole), gagné au fil des casses.
- **Une caméra libre** : quart de tour et zoom, sans coût.

Ce qui n'a pas changé : tour par tour, déterministe, être repéré n'arrête pas la partie — on ne perd que si un garde vous **attrape**.

## 2. Les règles exactes

Un tour par temps de musique : **le voleur agit, puis chaque garde agit** (dans l'ordre de leur numéro). Une action impossible ne coûte pas de tour (on peut réessayer dans le même temps). Ne rien faire pendant un temps = attendre. Tourner ou zoomer la vue ne coûte rien.

Ordre d'un tour : action du voleur → victoire ? → les gardes voient-ils le voleur ? → bruits éventuels (le pas, puis le bruit de l'action) → chaque garde agit → les gardes voient-ils le voleur ? → la fumée perd un tour.

### ⓪ La pulsation
- Le tour joué quand le compteur vaut \`b\` (0 au départ) est joué sur le **temps n° b** du motif de ${MESURE} temps du casse (il boucle). Chaque temps est :
  - un **coup** \`X\` (grosse caisse) : **tous** les bruits que fait le voleur pendant ce tour portent **${RULES.MASK} pas de moins** (un bruit réduit à 0 ou moins n'existe pas) ;
  - un **temps ordinaire** \`.\` ;
  - un **silence** \`_\` (la musique se tait) : tous les bruits du voleur portent **${RULES.SILENCE} pas de plus** — et même un pas sur un sol ordinaire s'entend alors à ${RULES.SILENCE} pas ;
    **les gardes en ronde s'immobilisent** pendant ce temps (ils voient et remarquent toujours ; ceux qui enquêtent, réparent, ferment ou poursuivent continuent).
- **Les pas** : chaque action qui déplace le voleur (marcher, grimper, descendre, sauter, pousser, tirer, se hisser) fait un bruit de pas à l'arrivée :
  ${RULES.STEP_R} pas sur un sol bruyant (gravier \`:\` dehors, parquet qui grince \`;\` dedans), 0 ailleurs — puis le temps s'applique (coup −${RULES.MASK}, silence +${RULES.SILENCE}).
  Un pas bruyant sur un coup ne s'entend donc pas ; un pas ordinaire dans un silence, si.
- Les bruits obéissent aux règles de ④ (portée en pas, murs et portes fermées l'arrêtent ; un garde qui entend va voir). Un garde qui entend le pas **et** le bruit de l'action va vers le second.
- **Lumières qui battent la mesure** : certains plafonniers suivent un motif de ${MESURE} temps (allumé/éteint) ; dans l'état après le tour joué sur le temps b, ils ont l'état du temps b. Ils ne s'éteignent pas autrement (plafonniers hors de portée).
- Le tempo (bpm) ne change rien aux règles : la suite d'actions décide de tout, le jeu reste déterministe (mêmes actions, même résultat).
- La qualité du timing (« parfait », « juste », « tôt », « tard ») est purement cosmétique.
La victoire (être sur une case de sortie avec l'objet principal — et tous les bonus en 100 %) est testée **avant** la vue : sortir sous le nez d'un garde est légal.

### ① Gardes à routines fixes
- Une routine est une liste de points de passage, d'attentes et de demi-tours, répétée à l'infini. Sentinelles (deux directions en alternance), rondiers (quelques salles), rondes extérieures (le tour du pâté de maisons).
- **Champ de vision** : un quart de plan devant lui (pour une case à \`f\` cases devant et \`l\` cases de côté : \`f ≥ 1\` et \`|l| ≤ f\`), **sans limite de distance**, arrêté par ce qui dépasse de la ligne de vue (voir ③).
- **Il ne voit le voleur que si la case du voleur est éclairée** (voir ②).
- **Alerte** : un garde qui voit le voleur crie et le poursuit. Son cri s'entend à ${R.SHOUT_R} pas : les collègues à portée vont voir à l'endroit où se trouvait le voleur.
- **Poursuite** : le garde court (${R.CHASE_SPEED} pas par tour) vers le **dernier endroit où il a vu le voleur** ; s'il le revoit, il met sa cible à jour. Ouvrir une porte lui coûte son élan (fin de son tour).
- **Capture** : au début de chacun de ses pas de poursuite, si le voleur est sur une case voisine (haut, bas, gauche, droite) **et pas plus haut qu'un meuble bas**, il l'attrape : essai perdu. C'est la seule façon de perdre. **Sur un mur ou un meuble haut, on est hors d'atteinte** (mais pas hors de vue).
- Arrivé là où il l'a vu pour la dernière fois, il **continue jusqu'à ${R.SEARCH} cases dans la direction où le voleur filait** (son dernier déplacement vu), puis fouille du regard — un quart de tour par tour pendant ${R.SCAN} tours — et retourne à sa routine.
- Un garde qui n'est pas en poursuite et qui bute sur le voleur au sol (même dans le noir) donne l'alerte.
- Les gardes restent au sol : ni meubles, ni fenêtres, ni murs. Ils ouvrent les portes (1 tour), pas les portes verrouillées.
- **Ce qu'ils remarquent** en ronde ou en enquête, dans cet ordre, s'ils l'ont sous les yeux :
  1. un collègue endormi **éclairé** → ils vont le réveiller ;
  2. une lampe qui n'est plus dans son état d'origine → ils vont la remettre ;
  3. une porte **ouverte par le voleur** (pas celles qu'ils ouvrent eux-mêmes) → ils vont la refermer (ils attendent si quelqu'un est dans l'embrasure) ;
  4. le **butin principal disparu**, si son emplacement est éclairé → **alarme générale**, une seule fois par essai : tous les gardes valides qui ne sont pas en poursuite convergent vers le socle, regardent ${R.LOOK} tours, puis reprennent leur ronde.
- Leurs répliques (« Qui a laissé ouvert ? », « Par là ! », « Envolé… ») sont de l'ambiance : elles disent ce qu'ils font, jamais plus.

### ② Lumière et ombre
- Sources : plafonniers (fixes, hors de portée), lampes sur pied et torches murales (qu'on allume / éteint en marchant dedans : la lampe depuis une case voisine, au sol ou sur un meuble bas ; la torche depuis la case juste devant). Chacune a un rayon ; la lumière suit la même règle de ligne que la vue.
- **La lanterne de chaque garde** éclaire les 8 cases autour de lui (et la sienne).
- Dans le noir, le voleur est invisible, même en plein dans le champ d'un garde — tant qu'il n'est pas dans le halo de sa lanterne.
- La lumière se calcule **à la hauteur où l'on se tient** : on peut être éclairé debout sur un mur au-dessus d'une salle allumée, et dans l'ombre au pied du même mur.

### ③ Relief
- Hauteurs : **0** sol ; **1** table, muret, haie, tonneau, appui de fenêtre, caisse ; **2** mur, meuble haut (étagère), mur portant une torche. On ne se tient ni sur un arbre, ni sur une lampe sur pied, ni sur un socle.
- **Flèche** : marcher à niveau, **monter d'un niveau**, ou **descendre de n'importe quelle hauteur**. Sans grappin on ne monte pas de deux niveaux d'un coup : pour gagner un mur il faut une marche (table, tonneau, caisse, appui de fenêtre) juste à côté.
- **Une chute de deux niveaux** s'entend à ${R.LAND_R} pas.
- **Maj + direction depuis une hauteur ≥ 1 : saut.** On franchit une case **plus basse** que soi et on retombe deux cases plus loin, sur une case **pas plus haute** que celle d'où l'on part. Depuis un mur (hauteur 2), on saute ainsi par-dessus une porte, même fermée, une fenêtre, une ruelle d'une case. Pas de saut depuis le sol.
- **Tomber ou sauter de la hauteur 2 sur un garde l'assomme** (même effet que la fiole, sans fiole) : bruit à ${R.THUD_R} pas, et on empoche sa clé s'il en a une.
- Les fenêtres sont des brèches de hauteur 1 : on les enjambe, la vue, la lumière et le son passent.
- **Ligne de vue en hauteur.** L'œil d'un garde (et une lampe) est à 1,5 niveau, un plafonnier à 2,6 ; le corps visé est à \`hauteur + 0,7\`. Une case traversée arrête la ligne si son obstacle monte au moins jusqu'à elle : mur, meuble haut, arbre = 2,0 ; table, muret, fenêtre, socle, caisse = 1,0 ; porte fermée = 2,2. Si la ligne passe exactement par un coin, il faut que les deux cases du coin bloquent.
  - Conséquences : **au sol juste derrière une table**, on est caché d'un garde qui se trouve à 3 cases ou plus de l'autre côté. **Debout sur un meuble bas**, plus rien de bas ne cache. **Debout sur un mur**, un autre mur ne cache que s'il est dans les premiers 5/12 du trajet en partant du garde : de loin on vous voit, d'en bas tout près on ne vous voit pas.
- Butin : au sol, on marche dessus ; **sur un socle**, on marche dedans depuis une case voisine, au sol ou sur un meuble bas (pas depuis un mur) ; **perché sur un meuble haut**, il faut se tenir dessus.
- On n'ouvre et ne referme une porte que depuis le sol. Maj + direction au sol referme une porte ouverte voisine. Une porte fermée arrête la vue, la lumière et le son.

### ④ Cailloux et bruit (casse 2)
- **F puis direction** lance un caillou en ligne droite, jusqu'à ${R.THROW_RANGE} cases. Il s'arrête devant : une case où l'on ne peut pas se tenir (lampe, socle, arbre), un obstacle qui **dépasse le lanceur d'au moins deux niveaux** (du sol : murs et meubles hauts ; depuis une table ou un mur : plus rien), une porte fermée (si l'on lance du sol), un garde (si l'on lance du sol ou d'un meuble bas).
- Le bruit porte à ${R.STONE_R} pas. Le son passe par-dessus les obstacles bas et par les fenêtres, mais ni à travers les murs et meubles hauts, ni par les portes fermées. Tout garde qui l'entend va voir, regarde autour de lui ${R.LOOK} tours, puis retourne à sa routine. Un garde en poursuite qui a le voleur sous les yeux ignore le bruit ; s'il l'a perdu de vue, le bruit le détourne.
- Autres bruits : caisse poussée (${R.CRATE_R}), corps qui tombe (${R.THUD_R}), réception après une chute de deux niveaux (${R.LAND_R}).
- **Le caillou reste où il tombe** (même sur un mur) : on le reprend en repassant dessus, autant de fois qu'on veut.
- **Un caillou qui frappe une lampe allumée l'éteint** (une torche murale : s'il tombe sur la case juste devant).

### ⑤ Caisses (casse 3)
- Au sol, marcher dans une caisse la **pousse** d'une case si la place derrière est libre (bruit à ${R.CRATE_R} pas) ; sinon on **monte dessus**. Maj + direction vers une caisse : on monte dessus sans la pousser.
- Une caisse est une marche (hauteur 1) qu'on amène où l'on veut : contre une façade, sous une étagère…
- Elle arrête la vue comme un meuble bas, et **les gardes ne savent ni la pousser ni l'enjamber** : ils font le tour ; s'il n'y a pas d'autre chemin, un rondier reste planté là, un garde en enquête ou en poursuite renonce.

### ⑥ Grappin (casse 4)
- Avec le grappin, une flèche monte **de deux niveaux d'un coup** : du sol sur un mur ou une étagère, sans marche. Ça ne s'use pas.
- **H puis direction** (${RULES.HOOK_N} lancers par casse ; un grappin ramassé sur place en donne ${RULES.HOOK_N} de plus) : il part en ligne droite jusqu'à ${RULES.HOOK_R} cases et passe au-dessus de tout ce qui est plus bas qu'un mur (meubles bas, socles, gardes, portes ouvertes, caisses).
  - S'il rencontre d'abord un **butin sur socle** (à 2 cases ou plus), il l'**arrache** : le butin est pris, le voleur ne bouge pas, bruit de ${RULES.PULL_R} pas au socle.
  - Sinon, à la première case haute : si c'est un mur ou un meuble haut (à 2 cases ou plus), le voleur **s'y hisse** (tyrolienne — depuis le sol, un meuble ou un autre mur) ; bruit de ${RULES.PULL_R} pas là où le grappin mord.
  - Un arbre, une porte fermée, le bord du monde, ou rien dans la portée : impossible (le tour n'est pas joué).
- Le bruit du grappin suit la pulsation : sur un coup, il est couvert.

### ⑦ Fumigènes (casse 5)
- **G puis direction** lance un fumigène (même trajectoire qu'un caillou, sans bruit). Il fait un nuage de 3 × 3 cases pendant ${R.SMOKE_T} tours.
- Un garde **dans** le nuage ne voit rien ; une cible dans le nuage n'est pas vue ; la vue ne traverse pas le nuage. La lumière, elle, passe : le nuage ne fait pas d'ombre. Un garde peut toujours vous attraper à tâtons s'il vous poursuivait déjà.

### ⑧ Fiole (casse 6)
- Avec une fiole en poche, marcher dans un garde (depuis le sol ou un meuble bas) l'endort pour de bon (fiole consommée). Sa chute fait un bruit de portée ${R.THUD_R}. Ça marche aussi sur un garde en pleine poursuite.
- Un garde endormi ne voit plus et n'éclaire plus. Au sol, on le **pousse** devant soi en marchant dedans (ou on l'enjambe s'il n'y a pas la place), on le **tire** avec Maj + direction (on recule d'une case, il suit).

### Hors campagne : clés et serrures (certains contrats du gabarit 6 seulement)
Aucun des six casses n'a de serrure ; la règle existe dans le moteur et sort dans certains contrats.
- Une porte verrouillée s'ouvre en marchant dedans avec une clé (consommée). Les gardes ne la franchissent pas.
- Certains gardes (trousseau à la ceinture) portent une clé. **Maj + direction** vers un garde qui ne regarde pas dans votre direction (hors de son champ, même en pleine lumière) lui fait les poches — marcher dans lui sans fiole fait la même chose. Impossible sur un garde en poursuite. L'endormir ou l'assommer donne aussi sa clé.

### L'équipement
Avant le premier tour d'un essai, les touches **1 à 5** choisissent ce qu'on emporte. Un équipement est disponible dès que le casse indiqué est débloqué, et sert ensuite dans **tous** les casses :

| touche | équipement | contenu | disponible |
|---|---|---|---|
${KITS.map((k, i) => `| ${i + 1} | ${k.nom} | ${k.st ? k.st + ' cailloux' : k.gr ? 'le grappin' : k.sb ? k.sb + ' fumigènes' : k.ko ? k.ko + ' fiole' : '—'} | ${i === 0 ? 'toujours' : 'casse ' + SEUIL[i] + ' débloqué'} |`).join('\n')}

Le jeu n'enregistre qu'un record par casse et par catégorie, **tous équipements confondus** (l'historique note l'équipement de chaque essai). Revenir au casse 1 avec le grappin est donc une façon légitime de battre son record.

## 3. Interactions voulues… et failles laissées ouvertes

Rien de ce qui suit n'est interdit ni corrigé : tout ce que le jeu permet est légal.

- **Les toits** : une fois sur un mur, on traverse le bâtiment en ligne droite, hors d'atteinte. C'est presque toujours la route la plus courte ; le prix à payer est qu'on y est souvent vu, et qu'il faut bien redescendre pour le socle.
- **Narguer d'en haut** : se montrer depuis un mur déplace les gardes (cri, poursuite, fouille) sans aucun risque — une diversion gratuite.
- **La chute libre** : un garde posté sous un mur est un garde assommé (et, dans les contrats à serrures, sa clé est à vous).
- **Sortir à découvert** : la victoire passe avant la vue, et un garde lointain met plusieurs tours à vous rattraper — la plupart des meilleurs temps any% se font repérer.
- **L'alarme comme appât** : le socle vide attire tout le monde au même endroit… donc loin de la sortie, ou loin d'un bonus.
- **La porte-appât** : une porte laissée ouverte fait venir un garde pour la refermer, à heure fixe.
- **Le caillou-interrupteur** : il éteint la lampe, attire les gardes au pied de la lampe, se ramasse et recommence. Lancé depuis une table, il passe par-dessus les murs.
- **La caisse-escabeau, la caisse-barricade** : poussée contre une façade, elle ouvre le toit ; laissée dans une embrasure, elle ferme le passage aux gardes pour toute la partie.
- **La fumée ne fait pas d'ombre mais coupe la vue** : on traverse une salle allumée sous le nez d'une sentinelle ; lancée sur la sentinelle elle-même, elle l'aveugle ${R.SMOKE_T} tours.
- **Le dormeur** : tiré dans le noir, on ne le réveillera pas ; laissé sous une lampe, il attire un collègue.
- **La fiole de secours** : un poursuivant n'attrape qu'au début de son pas ; si c'est vous qui lui rentrez dedans, il dort.
- **Le pickpocket** ne dépend que de la direction du regard, pas de la lumière.
- **Rallumer** une lampe avant que le garde n'arrive annule son déplacement ; l'éteindre au bon moment le fait revenir.
- Un essai any% qui ramasse tout compte aussi comme essai 100 %.
- **Jouer avec la musique** : pousser une caisse, sauter d'un mur, assommer, marcher sur le gravier — sur un coup, personne n'entend. À l'inverse, un caillou lancé sur un coup ne porte que ${RULES.STONE_R - RULES.MASK} pas : pour attirer, on le lance hors des coups, et dans un silence il porte ${RULES.STONE_R + RULES.SILENCE} pas.
- **Les silences** figent les rondes : c'est le moment de passer devant une sentinelle qui allait se retourner… à condition de ne pas faire un pas qui s'entende.
- **Les lumières qui battent** : traverser leur zone sur les temps éteints.
- **Le grappin-tyrolienne** franchit cours, ruelles et salles d'un seul temps ; le **pêcheur** arrache le butin principal sans mettre un pied dans la salle (mais le socle vide déclenche toujours l'alarme quand un garde le voit).

## 4. Les six casses

Légende des plans : \`#\` mur · \`.\` sol · \`,\` dehors · \`+\` porte fermée · \`/\` porte ouverte · \`L\` porte verrouillée · \`W\` fenêtre · \`S\` départ (et sortie) · \`X\` autre sortie ·
\`*\` \`M\` objet principal (au sol / sur socle) · \`$\` \`%\` bonus (au sol / sur socle) · \`&\` bonus perché sur un meuble haut · \`l\` plafonnier · \`!\` lampe sur pied · \`t\` torche murale ·
\`;\` parquet qui grince · \`:\` gravier · \`T\` meuble bas ou tonneau · \`=\` muret ou haie · \`B\` meuble haut · \`A\` arbre · \`C\` caisse · \`o\` caillou · \`g\` grappin · \`f\` fumigène · \`p\` fiole · \`k\` clé · \`1\`–\`9\` gardes.

Codes d'actions : \`NESW\` se déplacer (marcher, grimper, descendre, pousser, ouvrir, prendre), \`.\` attendre, \`nesw\` agir ou sauter (Maj + direction), \`^>v<\` lancer un caillou, \`1234\` lancer un fumigène, \`5678\` lancer le grappin (nord, est, sud, ouest). Le n-ième caractère est joué sur le temps n−1 du motif. Directions de la carte : dans le jeu, vue non tournée, le nord est en haut.

« ≤ » : meilleure solution trouvée par le solveur, non prouvée optimale. Sans marque : **optimal prouvé** (A* exact).

**Meilleurs scores, tous équipements confondus** (ce que le jeu enregistre) :

| Casse | any% | avec | 100 % | avec |
|---|---|---|---|---|
`;
const som = (k) => res.casses.reduce((a, r) => a + r[k].tours, 0);
for (const r of res.casses) md += `| ${r.id}. ${r.nom} | ${q(r.anyToutKit)} | ${KITS[r.anyToutKit.kit].nom} | ${q(r.centToutKit)} | ${KITS[r.centToutKit.kit].nom} |\n`;
md += `| **Total** | **${som('anyToutKit')}** | | **${som('centToutKit')}** | |\n\n`;
md += '**Mains nues** (ce qu\'on peut faire à la première visite) :\n\n| Casse | any% | 100 % |\n|---|---|---|\n';
for (const r of res.casses) md += `| ${r.id}. ${r.nom} | ${q(r.any)} | ${q(r.cent)} |\n`;
md += `| **Total** | **${som('any')}** | **${som('cent')}** |\n`;

for (const r of res.casses) {
  const def = LEVELS[r.id - 1];
  const L = compileLevel(def);
  md += `\n### ${r.id}. ${def.nom} — ${def.lieu} (${r.taille})\n\n`;
  md += `Ajout : ${AJOUT[r.id]}\n\n\`\`\`\n${def.map.join('\n')}\n\`\`\`\n\n`;
  const nb = (c) => L.ch.filter((x) => x === c).length;
  md += `Musique : motif \`${L.motif}\` (X coup, . temps, _ silence), ${L.tempo} bpm conseillés. Sols bruyants : ${nb(':')} cases de gravier, ${nb(';')} de parquet qui grince.`;
  const pu = Object.entries(def.pulses || {});
  md += pu.length ? ` Lumières qui battent la mesure : ${pu.map(([k, v]) => `${k} \`${v}\``).join(', ')}.\n\n` : '\n\n';
  md += 'Gardes : ' + L.guards.map((g) => `n° ${g.name}${g.key ? ' (porte une clé)' : ''} — routine \`${def.guards[g.name].route}\``).join(' ; ') + '.\n\n';
  md += '| équipement | any% | 100 % |\n|---|---|---|\n';
  for (const k of r.kits) md += `| ${k.nom} | ${q(k.any)} | ${q(k.cent)} |\n`;
  md += '\n';
  for (const k of r.kits) {
    if (k.any.tours > 0) md += `- any% — ${k.nom} : ${q(k.any)} — \`${k.any.actions}\`${k.any.alertes ? ` (repéré ${k.any.alertes} fois)` : ' (sans alerte)'}\n`;
    if (k.cent.tours > 0) md += `- 100 % — ${k.nom} : ${q(k.cent)} — \`${k.cent.actions}\`\n`;
  }
  md += `\nRoutes (toutes rejouées par le solveur ; ${r.routesDistinctes} suites d'actions distinctes) :\n\n`;
  for (const rt of r.routes) {
    if (rt.tours < 0) { md += `- ${rt.nom} : ${rt.prouve ? 'impossible dans ce bâtiment' : 'pas trouvée dans le plafond de recherche'}.\n`; continue; }
    md += `- ${rt.nom}${rt.kit ? ` [${KITS[rt.kit].nom}]` : ''} : ${q(rt)} — sortie en ${rt.sortie}, hauteur max ${rt.hauteur}${rt.outils.length ? `, actions : ${rt.outils.map((k) => FR[k] || k).join(', ')}` : ''} — \`${rt.actions}\`\n`;
  }
}

md += `
## 5. Les contrats (mode procédural)

Dans le menu, la dernière ligne ouvre un **contrat** : un casse généré à partir de son seul numéro (←/→ pour en changer, Maj pour sauter de 6).
Le contrat n° N utilise le gabarit \`((N − 1) mod 6) + 1\` : les six gabarits reprennent la progression des six casses (un contrat n'est jouable que si le casse du même rang est débloqué).

Fabrication (\`src/contrat.js\`, \`src/generateur.js\`) : un quadrillage de salles de tailles tirées au sort, découpé selon une forme de bâtiment (plein, L, U, cour, deux pavillons, T, gradins, croix) et posé au milieu d'un terrain ; arbre couvrant + boucles entre les salles ; portes de façade, fenêtres ; départ et sorties sur le bord du terrain ; butin dans la salle la plus retirée ; bonus au sol, sur socle ou perchés (toujours avec un meuble bas à côté) ; lumières salle par salle ; tables et étagères qui servent de marches et de couverts ; une sentinelle près du butin, des rondiers, des rondes extérieures ; lampadaires, tonneaux, haies et arbres dehors ; puis objets selon le gabarit.
Chaque tirage passe au solveur **dans le navigateur** (A* pondéré, plafonné) : on ne garde que les plans où il trouve une solution any% (d'au moins 16 tours) et une solution 100 %. Sinon on passe au tirage suivant du même numéro. Le résultat est donc le même sur toutes les machines.

Gabarits : ${Object.entries(PROFILS).map(([k, p]) => `${k} → ${p.cols}×${p.rows} salles (${p.formes.join(', ')}), ${p.gardes} gardes dedans, ${p.dehors} dehors, ${p.bonus + (p.perche || 0)} bonus, ${p.sorties} sorties`).join(' ; ')}.

Scores du solveur (mains nues) sur les douze premiers contrats :

| n° | Lieu | Gabarit | Taille | any% | 100 % |
|---|---|---|---|---|---|
`;
for (const c of res.contrats) if (c.nom) md += `| ${c.n} | ${c.nom} | ${c.gabarit} | ${c.taille} | ${q(c.any)} | ${q(c.cent)} |\n`;
for (const c of res.contrats) if (c.nom) md += `\n**Contrat n° ${c.n}** (graine ${c.graine})\n\n\`\`\`\n${c.map.join('\n')}\n\`\`\`\n\n- any% ${q(c.any)} : \`${c.any.actions}\`\n- 100 % ${q(c.cent)} : \`${c.cent.actions}\`\n`;

md += `
## 6. Le solveur

Dossier \`solveur/\` — il n'utilise que le moteur de règles, jamais l'affichage.

- \`recherche.mjs\` : A* sur les états complets du jeu (position, sac, butin, portes, lampes, caisses, cailloux au sol, fumée, état de chaque garde). Heuristique admissible : plus court trajet — en comptant marches, sauts, grappin et toutes les cases où une caisse pourrait un jour servir de marche — passant par le butin restant puis une sortie. Tant que la recherche tient dans le plafond d'états, **le score est prouvé optimal**. Sinon, A* pondéré à plusieurs poids, avec une heuristique plus directive (appuis fixes seulement) : le score est alors « le meilleur trouvé » (marque ≤). Un garde-fou mémoire coupe une recherche exacte qui gonfle trop (les grands casses à quatre ou cinq gardes).
- Contraintes de route : \`ghost\` (jamais repéré), \`alert\` (repéré au moins une fois), natures d'action interdites ou imposées, hauteur maximale, cases imposées, sorties autorisées, équipement.
- \`routes.mjs\` : les familles de routes (les mêmes pour tous les casses) ; \`solveur.mjs\` : lance tout, **rejoue chaque solution** dans le moteur pour la contrôler, **recoupe** les résultats (une route contrainte ou un autre équipement donne parfois plus court qu'une recherche libre non prouvée : le candidat est rejoué avec l'équipement visé et, s'il passe, remplace le score), écrit \`resultats.json\` et \`RESULTATS.md\`.
- \`outils/verif.cjs\` rejoue ensuite ces mêmes solutions **au clavier dans le vrai jeu**, ouvert en \`file://\` (y compris vue tournée d'un quart de tour).

\`\`\`
node solveur/solveur.mjs        # tout (six casses + contrats 1 à 12)
node solveur/solveur.mjs 3      # le casse 3 seul → solveur/partiel/casse3.json
node solveur/solveur.mjs assemble  # réunit les six résultats partiels + contrats 1 à 12
node solveur/solveur.mjs c 40   # le contrat n° 40
node outils/verif.cjs           # vérification dans le navigateur
node outils/figer.mjs           # refabrique src/levels.js depuis outils/campagne.json (gabarit + graine de chaque casse)
\`\`\`
`;
fs.writeFileSync(path.join(here, '../DOSSIER_MJ.md'), md);
console.log(`DOSSIER_MJ.md écrit (${md.length} caractères).`);
