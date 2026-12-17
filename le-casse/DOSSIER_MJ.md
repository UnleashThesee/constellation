# Dossier du meneur de jeu — « Le Casse »

> À n'ouvrir qu'une fois le jeu terminé : tout y est dévoilé (règles exactes, routes, meilleurs scores).

Ce dossier est fabriqué par `node outils/dossier.mjs` à partir du moteur de règles (`src/engine.js`),
des plans (`src/levels.js`) et des résultats du solveur (`solveur/resultats.json`).

## 1. Ce qui a changé (troisième version)

Les deux premières versions se jouaient à plat. Celle-ci a une troisième dimension et un monde autour des bâtiments :

- **Du relief.** Chaque case a une hauteur : sol (0), meuble bas (1), mur ou meuble haut (2). On grimpe, on marche **sur les murs**, on saute de l'un à l'autre, on se laisse tomber — y compris sur un garde.
- **Un dehors.** Le casse commence dans la rue. Le bâtiment a une forme (en L, en U, deux pavillons, en gradins, en croix, à cour intérieure), plusieurs portes, des fenêtres qu'on enjambe, des tonneaux contre les façades, des rondes extérieures.
- **La vue se calcule en 3D** : un meuble bas cache qui se tient juste derrière, un mur ne cache pas forcément qui marche dessus.
- **Des gardes plus vivants** : ils referment les portes qu'on a laissées ouvertes, fouillent dans la direction où l'on a filé, donnent l'alarme générale quand ils voient le socle vide, et parlent.
- **Un équipement** choisi avant d'entrer (mains nues, cailloux, grappin, fumigènes, fiole), gagné au fil des casses.
- **Une caméra libre** : quart de tour et zoom, sans coût.

Ce qui n'a pas changé : tour par tour, déterministe, être repéré n'arrête pas la partie — on ne perd que si un garde vous **attrape**.

## 2. Les règles exactes

Tour par tour : **le voleur agit, puis chaque garde agit** (dans l'ordre de leur numéro). Une action impossible ne coûte pas de tour. Tourner ou zoomer la vue ne coûte rien.

Ordre d'un tour : action du voleur → victoire ? → les gardes voient-ils le voleur ? → bruit éventuel → chaque garde agit → les gardes voient-ils le voleur ? → la fumée perd un tour.
La victoire (être sur une case de sortie avec l'objet principal — et tous les bonus en 100 %) est testée **avant** la vue : sortir sous le nez d'un garde est légal.

### ① Gardes à routines fixes
- Une routine est une liste de points de passage, d'attentes et de demi-tours, répétée à l'infini. Sentinelles (deux directions en alternance), rondiers (quelques salles), rondes extérieures (le tour du pâté de maisons).
- **Champ de vision** : un quart de plan devant lui (pour une case à `f` cases devant et `l` cases de côté : `f ≥ 1` et `|l| ≤ f`), **sans limite de distance**, arrêté par ce qui dépasse de la ligne de vue (voir ③).
- **Il ne voit le voleur que si la case du voleur est éclairée** (voir ②).
- **Alerte** : un garde qui voit le voleur crie et le poursuit. Son cri s'entend à 5 pas : les collègues à portée vont voir à l'endroit où se trouvait le voleur.
- **Poursuite** : le garde court (2 pas par tour) vers le **dernier endroit où il a vu le voleur** ; s'il le revoit, il met sa cible à jour. Ouvrir une porte lui coûte son élan (fin de son tour).
- **Capture** : au début de chacun de ses pas de poursuite, si le voleur est sur une case voisine (haut, bas, gauche, droite) **et pas plus haut qu'un meuble bas**, il l'attrape : essai perdu. C'est la seule façon de perdre. **Sur un mur ou un meuble haut, on est hors d'atteinte** (mais pas hors de vue).
- Arrivé là où il l'a vu pour la dernière fois, il **continue jusqu'à 3 cases dans la direction où le voleur filait** (son dernier déplacement vu), puis fouille du regard — un quart de tour par tour pendant 4 tours — et retourne à sa routine.
- Un garde qui n'est pas en poursuite et qui bute sur le voleur au sol (même dans le noir) donne l'alerte.
- Les gardes restent au sol : ni meubles, ni fenêtres, ni murs. Ils ouvrent les portes (1 tour), pas les portes verrouillées.
- **Ce qu'ils remarquent** en ronde ou en enquête, dans cet ordre, s'ils l'ont sous les yeux :
  1. un collègue endormi **éclairé** → ils vont le réveiller ;
  2. une lampe qui n'est plus dans son état d'origine → ils vont la remettre ;
  3. une porte **ouverte par le voleur** (pas celles qu'ils ouvrent eux-mêmes) → ils vont la refermer (ils attendent si quelqu'un est dans l'embrasure) ;
  4. le **butin principal disparu**, si son emplacement est éclairé → **alarme générale**, une seule fois par essai : tous les gardes valides qui ne sont pas en poursuite convergent vers le socle, regardent 3 tours, puis reprennent leur ronde.
- Leurs répliques (« Qui a laissé ouvert ? », « Par là ! », « Envolé… ») sont de l'ambiance : elles disent ce qu'ils font, jamais plus.

### ② Lumière et ombre
- Sources : plafonniers (fixes, hors de portée), lampes sur pied et torches murales (qu'on allume / éteint en marchant dedans : la lampe depuis une case voisine, au sol ou sur un meuble bas ; la torche depuis la case juste devant). Chacune a un rayon ; la lumière suit la même règle de ligne que la vue.
- **La lanterne de chaque garde** éclaire les 8 cases autour de lui (et la sienne).
- Dans le noir, le voleur est invisible, même en plein dans le champ d'un garde — tant qu'il n'est pas dans le halo de sa lanterne.
- La lumière se calcule **à la hauteur où l'on se tient** : on peut être éclairé debout sur un mur au-dessus d'une salle allumée, et dans l'ombre au pied du même mur.

### ③ Relief
- Hauteurs : **0** sol ; **1** table, muret, haie, tonneau, appui de fenêtre, caisse ; **2** mur, meuble haut (étagère), mur portant une torche. On ne se tient ni sur un arbre, ni sur une lampe sur pied, ni sur un socle.
- **Flèche** : marcher à niveau, **monter d'un niveau**, ou **descendre de n'importe quelle hauteur**. Sans grappin on ne monte pas de deux niveaux d'un coup : pour gagner un mur il faut une marche (table, tonneau, caisse, appui de fenêtre) juste à côté.
- **Une chute de deux niveaux** s'entend à 3 pas.
- **Maj + direction depuis une hauteur ≥ 1 : saut.** On franchit une case **plus basse** que soi et on retombe deux cases plus loin, sur une case **pas plus haute** que celle d'où l'on part. Depuis un mur (hauteur 2), on saute ainsi par-dessus une porte, même fermée, une fenêtre, une ruelle d'une case. Pas de saut depuis le sol.
- **Tomber ou sauter de la hauteur 2 sur un garde l'assomme** (même effet que la fiole, sans fiole) : bruit à 3 pas, et on empoche sa clé s'il en a une.
- Les fenêtres sont des brèches de hauteur 1 : on les enjambe, la vue, la lumière et le son passent.
- **Ligne de vue en hauteur.** L'œil d'un garde (et une lampe) est à 1,5 niveau, un plafonnier à 2,6 ; le corps visé est à `hauteur + 0,7`. Une case traversée arrête la ligne si son obstacle monte au moins jusqu'à elle : mur, meuble haut, arbre = 2,0 ; table, muret, fenêtre, socle, caisse = 1,0 ; porte fermée = 2,2. Si la ligne passe exactement par un coin, il faut que les deux cases du coin bloquent.
  - Conséquences : **au sol juste derrière une table**, on est caché d'un garde qui se trouve à 3 cases ou plus de l'autre côté. **Debout sur un meuble bas**, plus rien de bas ne cache. **Debout sur un mur**, un autre mur ne cache que s'il est dans les premiers 5/12 du trajet en partant du garde : de loin on vous voit, d'en bas tout près on ne vous voit pas.
- Butin : au sol, on marche dessus ; **sur un socle**, on marche dedans depuis une case voisine, au sol ou sur un meuble bas (pas depuis un mur) ; **perché sur un meuble haut**, il faut se tenir dessus.
- On n'ouvre et ne referme une porte que depuis le sol. Maj + direction au sol referme une porte ouverte voisine. Une porte fermée arrête la vue, la lumière et le son.

### ④ Cailloux et bruit (casse 2)
- **F puis direction** lance un caillou en ligne droite, jusqu'à 5 cases. Il s'arrête devant : une case où l'on ne peut pas se tenir (lampe, socle, arbre), un obstacle qui **dépasse le lanceur d'au moins deux niveaux** (du sol : murs et meubles hauts ; depuis une table ou un mur : plus rien), une porte fermée (si l'on lance du sol), un garde (si l'on lance du sol ou d'un meuble bas).
- Le bruit porte à 6 pas. Le son passe par-dessus les obstacles bas et par les fenêtres, mais ni à travers les murs et meubles hauts, ni par les portes fermées. Tout garde qui l'entend va voir, regarde autour de lui 3 tours, puis retourne à sa routine. Un garde en poursuite qui a le voleur sous les yeux ignore le bruit ; s'il l'a perdu de vue, le bruit le détourne.
- Autres bruits : caisse poussée (3), corps qui tombe (3), réception après une chute de deux niveaux (3).
- **Le caillou reste où il tombe** (même sur un mur) : on le reprend en repassant dessus, autant de fois qu'on veut.
- **Un caillou qui frappe une lampe allumée l'éteint** (une torche murale : s'il tombe sur la case juste devant).

### ⑤ Caisses (casse 3)
- Au sol, marcher dans une caisse la **pousse** d'une case si la place derrière est libre (bruit à 3 pas) ; sinon on **monte dessus**. Maj + direction vers une caisse : on monte dessus sans la pousser.
- Une caisse est une marche (hauteur 1) qu'on amène où l'on veut : contre une façade, sous une étagère…
- Elle arrête la vue comme un meuble bas, et **les gardes ne savent ni la pousser ni l'enjamber** : ils font le tour ; s'il n'y a pas d'autre chemin, un rondier reste planté là, un garde en enquête ou en poursuite renonce.

### ⑥ Grappin (casse 4)
- Avec le grappin, une flèche monte **de deux niveaux d'un coup** : du sol sur un mur ou une étagère, sans marche. Il ne s'use pas.

### ⑦ Fumigènes (casse 5)
- **G puis direction** lance un fumigène (même trajectoire qu'un caillou, sans bruit). Il fait un nuage de 3 × 3 cases pendant 5 tours.
- Un garde **dans** le nuage ne voit rien ; une cible dans le nuage n'est pas vue ; la vue ne traverse pas le nuage. La lumière, elle, passe : le nuage ne fait pas d'ombre. Un garde peut toujours vous attraper à tâtons s'il vous poursuivait déjà.

### ⑧ Fiole (casse 6)
- Avec une fiole en poche, marcher dans un garde (depuis le sol ou un meuble bas) l'endort pour de bon (fiole consommée). Sa chute fait un bruit de portée 3. Ça marche aussi sur un garde en pleine poursuite.
- Un garde endormi ne voit plus et n'éclaire plus. Au sol, on le **pousse** devant soi en marchant dedans (ou on l'enjambe s'il n'y a pas la place), on le **tire** avec Maj + direction (on recule d'une case, il suit).

### Hors campagne : clés et serrures (certains contrats du gabarit 6 seulement)
Aucun des six casses n'a de serrure ; la règle existe dans le moteur et sort dans certains contrats.
- Une porte verrouillée s'ouvre en marchant dedans avec une clé (consommée). Les gardes ne la franchissent pas.
- Certains gardes (trousseau à la ceinture) portent une clé. **Maj + direction** vers un garde qui ne regarde pas dans votre direction (hors de son champ, même en pleine lumière) lui fait les poches — marcher dans lui sans fiole fait la même chose. Impossible sur un garde en poursuite. L'endormir ou l'assommer donne aussi sa clé.

### L'équipement
Avant le premier tour d'un essai, les touches **1 à 5** choisissent ce qu'on emporte. Un équipement est disponible dès que le casse indiqué est débloqué, et sert ensuite dans **tous** les casses :

| touche | équipement | contenu | disponible |
|---|---|---|---|
| 1 | Mains nues | — | toujours |
| 2 | Cailloux | 2 cailloux | casse 2 débloqué |
| 3 | Grappin | le grappin | casse 4 débloqué |
| 4 | Fumigènes | 2 fumigènes | casse 5 débloqué |
| 5 | Fiole | 1 fiole | casse 6 débloqué |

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
- **La fumée ne fait pas d'ombre mais coupe la vue** : on traverse une salle allumée sous le nez d'une sentinelle ; lancée sur la sentinelle elle-même, elle l'aveugle 5 tours.
- **Le dormeur** : tiré dans le noir, on ne le réveillera pas ; laissé sous une lampe, il attire un collègue.
- **La fiole de secours** : un poursuivant n'attrape qu'au début de son pas ; si c'est vous qui lui rentrez dedans, il dort.
- **Le pickpocket** ne dépend que de la direction du regard, pas de la lumière.
- **Rallumer** une lampe avant que le garde n'arrive annule son déplacement ; l'éteindre au bon moment le fait revenir.
- Un essai any% qui ramasse tout compte aussi comme essai 100 %.

## 4. Les six casses

Légende des plans : `#` mur · `.` sol · `,` dehors · `+` porte fermée · `/` porte ouverte · `L` porte verrouillée · `W` fenêtre · `S` départ (et sortie) · `X` autre sortie ·
`*` `M` objet principal (au sol / sur socle) · `$` `%` bonus (au sol / sur socle) · `&` bonus perché sur un meuble haut · `l` plafonnier · `!` lampe sur pied · `t` torche murale ·
`T` meuble bas ou tonneau · `=` muret ou haie · `B` meuble haut · `A` arbre · `C` caisse · `o` caillou · `g` grappin · `f` fumigène · `p` fiole · `k` clé · `1`–`9` gardes.

Codes d'actions : `NESW` se déplacer (marcher, grimper, descendre, pousser, ouvrir, prendre), `.` attendre, `nesw` agir ou sauter (Maj + direction), `^>v<` lancer un caillou, `1234` lancer un fumigène (nord, est, sud, ouest). Directions de la carte : dans le jeu, vue non tournée, le nord est en haut.

« ≤ » : meilleure solution trouvée par le solveur, non prouvée optimale. Sans marque : **optimal prouvé** (A* exact).

**Meilleurs scores, tous équipements confondus** (ce que le jeu enregistre) :

| Casse | any% | avec | 100 % | avec |
|---|---|---|---|---|
| 1. Le mont-de-piété | **20** | Grappin | **26** | Grappin |
| 2. Le manoir Vaubert | **22** | Grappin | **28** | Grappin |
| 3. Les entrepôts du quai | **30** | Grappin | **36** | Grappin |
| 4. La galerie Montclar | **27** | Grappin | **34** | Grappin |
| 5. Le comptoir des changeurs | **29** ≤ | Grappin | **42** ≤ | Grappin |
| 6. Le donjon de Hautecombe | **31** | Grappin | **42** ≤ | Grappin |
| **Total** | **159** | | **208** | |

**Mains nues** (ce qu'on peut faire à la première visite) :

| Casse | any% | 100 % |
|---|---|---|
| 1. Le mont-de-piété | **24** | **32** |
| 2. Le manoir Vaubert | **29** | **44** |
| 3. Les entrepôts du quai | **36** | **45** ≤ |
| 4. La galerie Montclar | **35** | **47** ≤ |
| 5. Le comptoir des changeurs | **41** ≤ | **57** ≤ |
| 6. Le donjon de Hautecombe | **39** ≤ | **61** ≤ |
| **Total** | **204** | **286** |

### 1. Le mont-de-piété — Rue des Lombards (22×16)

Ajout : Trois mécaniques de départ : ① gardes à routines fixes, ② lumière et ombre, ③ relief (grimper, sauter, se laisser tomber).

```
,,,,,,,,,,,,,,S,,,,,,,
,,,,,,,,,,,,,,,,A,,,,,
,,,,,,,,,,T,,,,,,!,,A,
,,,##t#####t####+##,,,
,,,#....#.....#...#,,,
,,,#....#.....#B2.#,,,
,,,#.$../.&...+...#,,,
,,,W....#.T...#...#,,,
,,,##########/#t+##,,,
,,,,,,,,#!....#...#,,,
,,,,,,,,W.TM..+.T.#,,,
X,,,,,,,#.1...#...#,=,
,,,,A,,,###########,,,
,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,A,,,,,,
,,,,,,,,,,,,,,,,,,,,,,
```

Gardes : n° 1 — routine `10,11 fE w3 fS w4` ; n° 2 — routine `16,5 11,4 12,10 17,10`.

| équipement | any% | 100 % |
|---|---|---|
| Mains nues | **24** | **32** |
| Cailloux | **24** | **32** |
| Grappin | **20** | **26** |
| Fumigènes | **24** | **32** |
| Fiole | **24** | **32** |

- any% — Mains nues : **24** — `WWWWSSSEsSnWSsEwwWWWWWWS` (repéré 1 fois)
- 100 % — Mains nues : **32** — `WWWWSSSEsSnWNssEwNNWnWWWSWwWSSSS`
- any% — Cailloux : **24** — `WWWWSSSEsSnWSsEwwWWWWWWS` (repéré 1 fois)
- 100 % — Cailloux : **32** — `WWWWSSSEsSnWNssEwNNWnWWWSWwWSSSS`
- any% — Grappin : **20** — `SSSSSsSwSWSENeNnNNnN` (repéré 2 fois)
- 100 % — Grappin : **26** — `SSSSSsSwWSSWNnwWWWWWswWSSS`
- any% — Fumigènes : **24** — `WWWWSSSEsSnWSsEwwWWWWWWS` (repéré 1 fois)
- 100 % — Fumigènes : **32** — `WWWWSSSEsSnWNssEwNNWnWWWSWwWSSSS`
- any% — Fiole : **24** — `WWWWSSSEsSnWSsEwwWWWWWWS` (repéré 1 fois)
- 100 % — Fiole : **32** — `WWWWSSSEsSnWNssEwNNWnWWWSWwWSSSS`

Routes (toutes rejouées par le solveur ; 9 suites d'actions distinctes) :

- Par les portes — sans jamais quitter le sol : **42** — sortie en 14,0, hauteur max 0, actions : porte refermée, butin pris sur un socle — `SSEESSSSSWwWSESWNWWWSSSWWSEENNNEEENNNNWWNN`
- Par les fenêtres — en enjambant au moins un rebord, sans monter plus haut : **37** — sortie en 0,11, hauteur max 1, actions : porte refermée, escalade, butin pris sur un socle, saut — `SSEESSSSSSS...sWNWWeSSSWWWSEwwWWWWWWS`
- Par les hauteurs — en passant sur un mur ou un meuble haut : **24** — sortie en 0,11, hauteur max 2, actions : escalade, garde assommé en lui tombant dessus, dormeur déplacé, saut, butin pris sur un socle — `WWWWSSSEsSnWSsEwwWWWWWWS`
- Fantôme — sans jamais être repéré : **30** — sortie en 0,11, hauteur max 2, actions : escalade, descente, saut, butin pris sur un socle — `WWWWSSSN..SEEsSSWWSsEwwWWWWWWS`
- Culot — se faire voir et semer les gardes : **24** — sortie en 0,11, hauteur max 2, actions : escalade, garde assommé en lui tombant dessus, dormeur déplacé, saut, butin pris sur un socle — `WWWWSSSEsSnWSsEwwWWWWWWS`
- Chute libre — assommer un garde en lui tombant dessus : **24** — sortie en 0,11, hauteur max 2, actions : escalade, garde assommé en lui tombant dessus, dormeur déplacé, saut, butin pris sur un socle — `WWWWSSSEsSnWSsEwwWWWWWWS`
- Diversion — un caillou bien lancé [Cailloux] : **25** — sortie en 0,11, hauteur max 2, actions : escalade, garde assommé en lui tombant dessus, saut, butin pris sur un socle, lancer de caillou — `WWWWSSSEsSSWSsEwS<wWWWWWW`
- Déménageur — en poussant une caisse : impossible dans ce bâtiment.
- Monte-en-l'air — au grappin [Grappin] : **20** — sortie en 14,0, hauteur max 2, actions : grappin, saut, descente, butin pris sur un socle — `SSSSSsSwSWSENeNnNNnN`
- Écran de fumée — un fumigène [Fumigènes] : **25** — sortie en 0,11, hauteur max 2, actions : escalade, garde assommé en lui tombant dessus, saut, butin pris sur un socle, fumigène — `WWWWSSSEsSSWSsEwS4wWWWWWW`
- Marchand de sable — la fiole [Fiole] : **25** — sortie en 0,11, hauteur max 2, actions : escalade, garde assommé en lui tombant dessus, saut, butin pris sur un socle, fiole — `WWWWSSSEsSSWSsESwwWWWWWWS`
- Autre issue — ressortir ailleurs : **29** — sortie en 14,0, hauteur max 2, actions : escalade, garde assommé en lui tombant dessus, dormeur déplacé, saut, butin pris sur un socle — `WWWWSSSEsSnWSsEwNNEEEEeNnNNnN`

### 2. Le manoir Vaubert — Colline Sainte-Anne (20×18)

Ajout : ④ Cailloux et bruit.

```
,,,,,,,,,,,,,,,S,,,,
,,,o,,,,,,,,,,,,,A,,
,,,,,,,,,,,,!,,,,,,,
,,,##W###,,,#+###,,,
,,,#.*..#,,,#...#,,,
,,,#..1!#,,,#..$#,A,
,,,#/t#######.###,,,
,,,#....#...#.$.#,,,
,,,#....#.&T#.T.W,,,
,,!#..T.+..T#...#,,,
,,,+....#..!#..!#,,,
,,,######t+##+###,,,
,,,#.2..+...#.l.#,,,
,,,#...o#.../...#,,,
,,,##W###########,,,
,,,,,,,,T,,,,,,,,,,,
X3,,,,,,,,,=,=,,,,,,
,,,,,,,,,,,,,,,,,,,,
```

Gardes : n° 1 — routine `6,5 fW w4 fN w2` ; n° 2 — routine `5,12 10,12 13,12` ; n° 3 — routine `1,16 18,16 18,1`.

| équipement | any% | 100 % |
|---|---|---|
| Mains nues | **29** | **44** |
| Cailloux | **28** | **43** |
| Grappin | **22** | **28** |
| Fumigènes | **28** | **43** |
| Fiole | **29** | **44** |

- any% — Mains nues : **29** — `WWWWWWWWWWSSSEWSNnEEEEEEEEEEN` (repéré 1 fois)
- 100 % — Mains nues : **44** — `WWWWWWWWWWSSSEWSNEEESSSEEseeNWNNEEWWNNNNEENN`
- any% — Cailloux : **28** — `WWWWSS<WWWWWWSSNnEEEEEEEEEEN` (repéré 1 fois)
- 100 % — Cailloux : **43** — `vWWWWWWWWWWvSSSSNEEESSSSSeeeNWNNEEWWNNNEENN`
- any% — Grappin : **22** — `WSSSwwWWSwWEEEeEEeENnN` (repéré 1 fois)
- 100 % — Grappin : **28** — `WSSSwwWWSwWSSsEEEeeeNENNNNnN`
- any% — Fumigènes : **28** — `WWWWWWWWWWSS3SSNnEEEEEEEEEEN` (sans alerte)
- 100 % — Fumigènes : **43** — `WWWWWWW4WWW3SSSSNEEESSSSSeeeNWNNEEWWNNNEENN`
- any% — Fiole : **29** — `WWWWWWWWWWSSS.SSNnEEEEEEEEEEN` (repéré 1 fois)
- 100 % — Fiole : **44** — `WWWWWWWWWWSSSEWSNEEESSSEEseeNWNNEEWWNNNNEENN`

Routes (toutes rejouées par le solveur ; 9 suites d'actions distinctes) :

- Par les portes — sans jamais quitter le sol : **55** — sortie en 0,16, hauteur max 0, actions : lancer de caillou — `WWWWWWWWWWWWSvSWSSSSSSW<SSEEENNN.N.NENWSSSSSSWWWWSSSSSS`
- Par les fenêtres — en enjambant au moins un rebord, sans monter plus haut : **32** — sortie en 15,0, hauteur max 1, actions : lancer de caillou, escalade, descente, saut — `WWWWWWWWWWSWWEE^SSSNnEEEEEEEEEEN`
- Par les hauteurs — en passant sur un mur ou un meuble haut : **29** — sortie en 15,0, hauteur max 2, actions : escalade, descente, saut — `WWWWWWWWWWSSSEWSNnEEEEEEEEEEN`
- Fantôme — sans jamais être repéré : **32** — sortie en 15,0, hauteur max 1, actions : lancer de caillou, escalade, descente, saut — `WWWWWWWWWWSWWEE^SSSNnEEEEEEEEEEN`
- Culot — se faire voir et semer les gardes : **29** — sortie en 15,0, hauteur max 2, actions : escalade, descente, saut — `WWWWWWWWWWSSSEWSNnEEEEEEEEEEN`
- Chute libre — assommer un garde en lui tombant dessus : **30** — sortie en 15,0, hauteur max 2, actions : escalade, garde assommé en lui tombant dessus, saut — `WWWWWWWWWWSSSEsWNNnEEEEEEEEEEN`
- Diversion — un caillou bien lancé [Cailloux] : **28** — sortie en 15,0, hauteur max 1, actions : lancer de caillou, escalade, descente, saut — `WWWWSS<WWWWWWSSNnEEEEEEEEEEN`
- Déménageur — en poussant une caisse : impossible dans ce bâtiment.
- Monte-en-l'air — au grappin [Grappin] : **22** — sortie en 15,0, hauteur max 2, actions : grappin, saut — `WSSSwwWWSwWEEEeEEeENnN`
- Écran de fumée — un fumigène [Fumigènes] : **28** — sortie en 15,0, hauteur max 1, actions : fumigène, escalade, descente, saut — `WWWWWWWWWWSS3SSNnEEEEEEEEEEN`
- Marchand de sable — la fiole [Fiole] : **29** — sortie en 15,0, hauteur max 1, actions : escalade, fiole, descente, saut — `WWWWWWWWWWSSS.SSNnEEEEEEEEEEN`
- Autre issue — ressortir ailleurs : **33** — sortie en 0,16, hauteur max 2, actions : escalade, descente — `WWWWWWWWWWSSSEWSWSSSSSSWWWWSSSSSS`

### 3. Les entrepôts du quai — Quai aux Encres (26×18)

Ajout : ⑤ Caisses qu'on pousse et sur lesquelles on monte.

```
,,S,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,,,
,,,!,,,,,,,,,,,,,,,,,,,,,,
,,,#+################W#,,,
,,,#...B.....+....#...#!,,
,=,#.........#T.$.#.../,=,
,,,W.%l......#....#.3T#,A,
,,,#.........#..../.C&#,,,
,,,#.........#!...#...#,,X
,,,##t+####+#######t+##,,,
,,,#.T...#...#,,,,#1..#,,,
,,,#.T..o#2..#,,,,#.M.#,,,
,,,#.....#...#,,,,#.C.#,,,
,,,#...../...#,,,,#...#,,,
,,,##W########,C,,#####,,,
,,,,,,,,,,,,,,,,,,,,,,,,A,
,,,,,A,,,,,A,,,,,,,,,,,,4,
,,,,,,,,,,,,,,,,,,,,,,,X,,
```

Gardes : n° 1 — routine `19,10 fE w5 fS w3` ; n° 2 — routine `10,11 11,6 7,6` ; n° 3 — routine `20,6 14,6 10,6 12,11` ; n° 4 — routine `24,16 24,1 1,1 1,16`.

| équipement | any% | 100 % |
|---|---|---|
| Mains nues | **36** | **45** ≤ |
| Cailloux | **36** ≤ | **45** ≤ |
| Grappin | **30** | **36** |
| Fumigènes | **36** ≤ | **44** ≤ |
| Fiole | **36** | **45** ≤ |

- any% — Mains nues : **36** — `SSSSSSESSSEEeEEEeEEEEEEESSEnEEESSsSE` (repéré 2 fois)
- 100 % — Mains nues : **45** ≤ — `SSSSSSEEEWNNNeEEEEEEEEEseSSEEEEEsSWSNNNnEEeSE`
- any% — Cailloux : **36** ≤ — `SSSSSSESSSEEeEEEeEEEEEEESSEnEEESSsSE` (repéré 2 fois)
- 100 % — Cailloux : **45** ≤ — `SSSSSSEEEWNNNeEEEEEEEEEseSSEEEEEsSWSNNNnEEeSE`
- any% — Grappin : **30** — `SSSSESsSSSeeEEeEEeEEEEESEEeENN` (repéré 1 fois)
- 100 % — Grappin : **36** — `SSSE.esSNEEeENEEEsEeEESsSSEESwNnSEeE`
- any% — Fumigènes : **36** ≤ — `SSSSSSESSSEEeEEEeEEEEEEESSEnEEESSsSE` (repéré 2 fois)
- 100 % — Fumigènes : **44** ≤ — `SEESSSSE3SSE2EEEEEENEESeSSEEEEEsSWSNNNnEEeSE`
- any% — Fiole : **36** — `SSSSSSESSSEEeEEEeEEEEEEESSEnEEESSsSE` (repéré 2 fois)
- 100 % — Fiole : **45** ≤ — `SSSSSSEEEWNNNeEEEEEEEEEseSSEEEEEsSWSNNNnEEeSE`

Routes (toutes rejouées par le solveur ; 9 suites d'actions distinctes) :

- Par les portes — sans jamais quitter le sol : **53** — sortie en 25,8, hauteur max 0, actions : porte refermée, butin pris sur un socle, caisse poussée — `SEESSSSnEE..SE..SEEEEENNEEESESSEEESESSSSNNNNNEEESSSEE`
- Par les fenêtres — en enjambant au moins un rebord, sans monter plus haut : **52** ≤ — sortie en 25,8, hauteur max 1, actions : escalade, descente, butin pris sur un socle, saut, porte refermée, caisse poussée — `SEESSSSSSWEESEEENNENEEEEEESsEEEEEwSESSSSNNNNneESSSEE`
- Par les hauteurs — en passant sur un mur ou un meuble haut : **36** — sortie en 23,17, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé, caisse poussée — `SSSSSSESSSEEeEEEeEEEEEEESSEnEEESSsSE`
- Fantôme — sans jamais être repéré : **48** ≤ — sortie en 25,8, hauteur max 2, actions : lampe, escalade, saut, porte refermée, descente, butin pris sur un socle — `SSESSSSENNNeEEEEW.EEEEEEssSEEEEEwE.SSSSSNNnEEeSE`
- Culot — se faire voir et semer les gardes : **36** — sortie en 23,17, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé, caisse poussée — `SSSSSSESSSEEeEEEeEEEEEEESSEnEEESSsSE`
- Chute libre — assommer un garde en lui tombant dessus : **36** — sortie en 23,17, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé, caisse poussée — `SSSSSSESSSEEeEEEeEEEEEEESSEnEEESSsSE`
- Diversion — un caillou bien lancé [Cailloux] : **37** ≤ — sortie en 25,8, hauteur max 2, actions : escalade, saut, lancer de caillou, garde assommé en lui tombant dessus, butin pris sur un socle — `SSSSSSESSSEEeEEEeEEEEEES^EESNNNnEEeSE`
- Déménageur — en poussant une caisse : **36** — sortie en 23,17, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé, caisse poussée — `SSSSSSESSSEEeEEEeEEEEEEESSEnEEESSsSE`
- Monte-en-l'air — au grappin [Grappin] : **30** — sortie en 25,8, hauteur max 2, actions : grappin, saut, garde assommé en lui tombant dessus, butin pris sur un socle — `SSSSESsSSSeeEEeEEeEEEEESEEeENN`
- Écran de fumée — un fumigène [Fumigènes] : **37** ≤ — sortie en 25,8, hauteur max 2, actions : escalade, saut, fumigène, garde assommé en lui tombant dessus, butin pris sur un socle — `SSSSSSESSSEEeEEEeEEEEEE4SEESNNNnEEeSE`
- Marchand de sable — la fiole [Fiole] : **37** — sortie en 23,17, hauteur max 2, actions : escalade, saut, descente, fiole, butin pris sur un socle, dormeur déplacé, caisse poussée — `SSSSSSESSSEEeEEEeEEEEEESSENEnEEESSsSE`
- Autre issue — ressortir ailleurs : **37** — sortie en 25,8, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, caisse poussée — `SSSSSSESSSEEeEEEeEEEEEEESSESEEENNNNeE`

### 4. La galerie Montclar — Place du Palais (21×22)

Ajout : ⑥ Grappin.

```
,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,A,,,=,,,,,4,
,,,,,,,,,,,,,,,,,,,,X
,,,,,,,########t##,,,
,,,,,,,#...&T+...#,,,
,,,,,,,#..3..#.M.#,,,
,,,,,,,#.....#1..#,,,
,,,,,,,#.....#...W,,,
,,,#W###.....###+#,,,
,,,#...#...../...#,,,
,,,#.T.#..l..#.T.#,,,
,,,#.C.......#.T.#,,,
,,,#...#....$#.&!#,,,
,A,######t+#######,,,
S,,#.$.#...g.#,,,,,,,
,,,#.2.+.....#,A,,,,,
,,,#...#..T..#,,,,,,,
,,,+...#.....#,,,,,,,
,,!##W###/####,,,,,o,
,,,,,,,,!,,,,,,,,,A,,
,,,,,,=,,,,,,,,,,,,,X
,,,,,,,,,,,,,,,,,,,,,
```

Gardes : n° 1 — routine `14,6 fE w3 fN w4` ; n° 2 — routine `5,15 9,15 11,10 6,10` ; n° 3 — routine `10,5 9,10 14,10 16,5` ; n° 4 — routine `19,1 1,1 1,20 19,20`.

| équipement | any% | 100 % |
|---|---|---|
| Mains nues | **35** | **47** ≤ |
| Cailloux | **35** ≤ | **47** ≤ |
| Grappin | **27** | **34** |
| Fumigènes | **35** ≤ | **47** ≤ |
| Fiole | **35** | **47** ≤ |

- any% — Mains nues : **35** — `EESSSEEEESEEEennENnENEnEnNEsEEEeENN` (sans alerte)
- 100 % — Mains nues : **47** ≤ — `EESSSSEEEwENNNESEEENEEENNEenNNWnNEWwNENEEEEEeEN`
- any% — Cailloux : **35** ≤ — `EESSSEEEESEEEennENnENEnEnNEsEEEeENN` (sans alerte)
- 100 % — Cailloux : **47** ≤ — `EESSSSEEEwENNNESEEENEEENNEenNNWnNEWwNENEEEEEeEN`
- any% — Grappin : **27** — `EEEeNEEEEeEnNEnEnNEsEENEeEN` (repéré 3 fois)
- 100 % — Grappin : **34** — `EEEeNENEeEwwEenNNWnNEWwNENEEEEEeEN`
- any% — Fumigènes : **35** ≤ — `EESSSEEEESEEEennENnENEnEnENwEeENNNN` (sans alerte)
- 100 % — Fumigènes : **47** ≤ — `EESSSSEEEwENNNESEEENEEENNEenNNWnNEWwNENEEEEEeEN`
- any% — Fiole : **35** — `EESSSEEEESEEEennENnENEnEnNEsEEEeENN` (sans alerte)
- 100 % — Fiole : **47** ≤ — `EESSSSEEEwENNNESEEENEEENNEenNNWnNEWwNENEEEEEeEN`

Routes (toutes rejouées par le solveur ; 9 suites d'actions distinctes) :

- Par les portes — sans jamais quitter le sol : **81** ≤ — sortie en 0,14, hauteur max 0, actions : butin pris sur un socle — `SSSEEEEEEENNEENEENNEE.....NWE.NN.EEEENN.WNNSESSWWWWSSWWEWWSW.EESSWWSWWWWSSWWWWNNN`
- Par les fenêtres — en enjambant au moins un rebord, sans monter plus haut : **53** ≤ — sortie en 20,2, hauteur max 1, actions : escalade, descente, butin pris sur un socle, saut — `SSSEEEEEEENNEENEENNNNNWEESS.E.NNEEEENNEWWNNSEEeENNNNN`
- Par les hauteurs — en passant sur un mur ou un meuble haut : **35** — sortie en 20,2, hauteur max 2, actions : escalade, saut, grappin, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé — `EESSSEEEESEEEennENnENEnEnNEsEEEeENN`
- Fantôme — sans jamais être repéré : **35** — sortie en 20,2, hauteur max 2, actions : escalade, saut, grappin, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé — `EESSSEEEESEEEennENnENEnEnNEsEEEeENN`
- Culot — se faire voir et semer les gardes : **36** — sortie en 20,2, hauteur max 2, actions : escalade, saut, porte refermée, grappin, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé — `EESSSEEEESEEEennnENnENEnEnNEsEEEeENN`
- Chute libre — assommer un garde en lui tombant dessus : **35** — sortie en 20,2, hauteur max 2, actions : escalade, saut, grappin, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé — `EESSSEEEESEEEennENnENEnEnNEsEEEeENN`
- Diversion — un caillou bien lancé [Cailloux] : **40** ≤ — sortie en 20,2, hauteur max 2, actions : escalade, saut, lancer de caillou, butin pris sur un socle — `NNNEENNNNEESEEEeEEENNNNNE>sSeNESEeENNNNN`
- Déménageur — en poussant une caisse : pas trouvée dans le plafond de recherche.
- Monte-en-l'air — au grappin [Grappin] : **27** — sortie en 20,2, hauteur max 2, actions : grappin, saut, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé — `EEEeNEEEEeEnNEnEnNEsEENEeEN`
- Écran de fumée — un fumigène [Fumigènes] : **36** ≤ — sortie en 20,2, hauteur max 2, actions : escalade, saut, grappin, garde assommé en lui tombant dessus, butin pris sur un socle, fumigène — `EESSSEEEESEEEennENnENEnEnENEENN4eENN`
- Marchand de sable — la fiole [Fiole] : **36** — sortie en 20,2, hauteur max 2, actions : escalade, saut, grappin, descente, fiole, butin pris sur un socle — `EESSSEEEESEEEennENnENEeNENnNEENNeENN`
- Autre issue — ressortir ailleurs : **43** ≤ — sortie en 20,20, hauteur max 2, actions : escalade, saut, grappin, garde assommé en lui tombant dessus, butin pris sur un socle — `EESSSEEEESEEEennENnENEnEnENSSsSSeSsSSSSSEEE`

### 5. Le comptoir des changeurs — Port franc (24×20)

Ajout : ⑦ Fumigènes.

```
,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,
X=,,,,,,,,,,,,,,,,,,,,,,
,,A,,,,,###W#W###,,,,,,,
,,=,,,,,#...#.l.#,,,,,,,
,,,,,,,,#.l4#&T.#,,,,,,,
,,,,,,,,#...#..f#!,,,,,S
,,,######/###+####+##,,,
,,,#..&.+.......#...#,A,
,,,#T.T.#.T..2l3+...#T,,
,,,#....#.C...T$#T%.#,,,
,,,#....#!......#.f.W,,,
,,,######t+########+#,,,
,,,,,,,,#.......#,,,,,,,
,,,,,,,,#.M.#...#,,,,,,,
,,,,,,A,#1..#...#,,,,,o,
,,,,,,,,#######W#,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,
,5,=,,,,,,,,,,,,=,,,,,,,
,X,,,,,,,,,,,,,,,,,,,,,,
```

Gardes : n° 1 — routine `9,15 fN w3 fE w4` ; n° 2 — routine `13,9 11,9 10,13 13,14` ; n° 3 — routine `15,9 17,9` ; n° 4 — routine `11,5 10,8 14,8` ; n° 5 — routine `1,18 1,1 22,1 22,18`.

| équipement | any% | 100 % |
|---|---|---|
| Mains nues | **41** ≤ | **57** ≤ |
| Cailloux | **41** ≤ | **57** ≤ |
| Grappin | **29** ≤ | **42** ≤ |
| Fumigènes | **41** ≤ | **57** ≤ |
| Fiole | **41** ≤ | **57** ≤ |

- any% — Mains nues : **41** ≤ — `WWSSSWSswWWWWW..SWW.WSNNENWWWwNwWNNnWNwNN` (repéré 6 fois)
- 100 % — Mains nues : **57** ≤ — `WWSSSWNNWwWWnWWWSSWWws.wNNEE.sSSeSSSNNNeEEENEESEWnNEeEeEN`
- any% — Cailloux : **41** ≤ — `WWSSSWSswWWWWW..SWW.WSNNENWWWwNwWNNnWNwNN` (repéré 6 fois)
- 100 % — Cailloux : **57** ≤ — `WWSSSWNNWwWWnWWWSSWWws.wNNEE.sSSeSSSNNNeEEENEESEWnNEeEeEN`
- any% — Grappin : **29** ≤ — `WWSSSsWwWWwWSWsSwNWWSwWWWSSwS` (repéré 6 fois)
- 100 % — Grappin : **42** ≤ — `WWWWSwnWwWWwWWSwSSeSSesEsWEnEEEnEEEnNeEeEN`
- any% — Fumigènes : **41** ≤ — `WWSSSWSswWWWWW..SWW.WSNNENWWWwNwWNNnWNwNN` (repéré 6 fois)
- 100 % — Fumigènes : **57** ≤ — `WWSSSsWwNW3NWnNWnWWWSSeEs3SSWNwW3WNsSSSNNNWWwNNNnWWWWNwNN`
- any% — Fiole : **41** ≤ — `WWSSSWSswWWWWW..SWW.WSNNENWWWwNwWNNnWNwNN` (repéré 6 fois)
- 100 % — Fiole : **57** ≤ — `WWSSSWNNWwWWnWWWSSWWws.wNNEE.sSSeSSSNNNeEEENEESEWnNEeEeEN`

Routes (toutes rejouées par le solveur ; 10 suites d'actions distinctes) :

- Par les portes — sans jamais quitter le sol : **56** — sortie en 23,6, hauteur max 0, actions : lampe, butin pris sur un socle — `WWWWWSENESWWWSSWSWWWEWWW..SS.W.WSSSNNEEENNEEEEENNNNEEEEE`
- Par les fenêtres — en enjambant au moins un rebord, sans monter plus haut : **50** ≤ — sortie en 1,19, hauteur max 1, actions : escalade, saut, descente, fumigène, butin pris sur un socle — `WWSSSsWWSWWNNWWSWw3WNWSsSSEEEEESSSsSWWWWWWWWWWWWWW`
- Par les hauteurs — en passant sur un mur ou un meuble haut : **45** ≤ — sortie en 23,6, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, descente — `WWSSSWSswWWWWW..SWW.WSNNENEE..EENEESWnNEeEeEN`
- Fantôme — sans jamais être repéré : **45** ≤ — sortie en 1,19, hauteur max 2, actions : escalade, saut, fumigène, descente, butin pris sur un socle — `WWSSSsWwEESwWWWWWWs4WWNEESSEESsWWWWWWWWWWWWwS`
- Culot — se faire voir et semer les gardes : **45** ≤ — sortie en 23,6, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, descente — `WWSSSWSswWWWWW..SWW.WSNNENEE..EENEESWnNEeEeEN`
- Chute libre — assommer un garde en lui tombant dessus : **45** ≤ — sortie en 23,6, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, descente — `WWSSSWSswWWWWW..SWW.WSNNENEE..EENEESWnNEeEeEN`
- Diversion — un caillou bien lancé [Cailloux] : **43** ≤ — sortie en 23,6, hauteur max 2, actions : escalade, saut, lancer de caillou, garde assommé en lui tombant dessus, butin pris sur un socle, dormeur déplacé — `WWSSSWSswWWWWWWsnW^WSSNNNeNvEEEEESWnNEeEeEN`
- Déménageur — en poussant une caisse : **41** ≤ — sortie en 0,2, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, caisse poussée — `WWSSSWSswWWWWW..SWW.WSNNENWWWwNwWNNnWNwNN`
- Monte-en-l'air — au grappin [Grappin] : **29** ≤ — sortie en 1,19, hauteur max 2, actions : escalade, saut, grappin, butin pris sur un socle — `SSSWWsWwWWwWSWsSwNWSWwWSWWSwS`
- Écran de fumée — un fumigène [Fumigènes] : **44** ≤ — sortie en 0,2, hauteur max 2, actions : escalade, saut, fumigène, garde assommé en lui tombant dessus, butin pris sur un socle, descente — `WWSSSWSswWWWWWW4.SWWSN.1NNNWNWWWSWwWNNnWNwNN`
- Marchand de sable — la fiole [Fiole] : **45** ≤ — sortie en 23,6, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, descente, fiole — `WWSSSWSswWWWWW..SWW.WSNNNeEENNSENEESWnNEeEeEN`
- Autre issue — ressortir ailleurs : **41** ≤ — sortie en 0,2, hauteur max 2, actions : escalade, saut, garde assommé en lui tombant dessus, butin pris sur un socle, descente, caisse poussée — `WWSSSWSswWWWWW..SWW.WSNNNEWWWwNwWNNnWNwNN`

### 6. Le donjon de Hautecombe — Citadelle (30×19)

Ajout : ⑧ Fiole de sommeil.

```
,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,A,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,
,,,##W###########t#####t###,,,
S,,+....#.................#,,,
,,!#&TT.#.....#.......T$..#,,,
,,,#..../....!#..$T......./,,,
,,,##+###############.....#!,,
,A,#f...#,,,,,,,,,,,#..l..#,,,
,,,#pl.$#,,=A,,,,,,,W..M.1#,,X
,,,#..T./,,,,,,,,,,,#.....#,,,
,,,##/#####t#####W###.....#,,,
,,,#!...#..2To#..3..#.....#,=,
,,,#....+...&./.TC../.4.C.#,,,
,,,#.o..#.....#.....#!....#,,,
,,,##W#####################,,,
,,,,,,,,,,,,,,,,,,,,,,,,,,T,,,
,,,,,,,,,,,,,,,,A,,=,,,,,,,,6,
,,,,,,,,,,,,,,,,,,,,,,,,,,,,X,
```

Gardes : n° 1 — routine `25,9 fW w4 fS w3` ; n° 2 — routine `11,12 5,13 5,8` ; n° 3 — routine `17,12 11,13 5,13 6,9` ; n° 4 — routine `22,13 18,13 11,13` ; n° 6 — routine `28,17 1,17 1,1`.

| équipement | any% | 100 % |
|---|---|---|
| Mains nues | **39** ≤ | **61** ≤ |
| Cailloux | **39** ≤ | **59** ≤ |
| Grappin | **31** | **42** ≤ |
| Fumigènes | **39** ≤ | **61** ≤ |
| Fiole | **39** ≤ | **60** ≤ |

- any% — Mains nues : **39** ≤ — `EEEEEESWseEEEEEEEEEEEEEEeSESEENNEEESSSE` (repéré 1 fois)
- 100 % — Mains nues : **61** ≤ — `EEEEEESWseESSSeWSEESeEESeEEEnnEEENNWWnWSESEEeSESNNNSEEEEESSSE`
- any% — Cailloux : **39** ≤ — `EEEEEESWseEEEEEEEEEEEEEEeSESEENNEEESSSE` (repéré 1 fois)
- 100 % — Cailloux : **59** ≤ — `EEEEEESWseEs^WSSEESeEESnEEEEenEEeEWWNNWWWNEeENE<ESEEEEESSSE`
- any% — Grappin : **31** — `EENEEeSEEeEEEESeEESeSSeESESEEeE` (repéré 2 fois)
- 100 % — Grappin : **42** ≤ — `EEEESEsesEEsEEEsEeNeNnENNNEeEEENSSSSESEEeE`
- any% — Fumigènes : **39** ≤ — `EEEEEESWseEEEEEEEEEEEEEEeSESEENNEEESSSE` (repéré 1 fois)
- 100 % — Fumigènes : **61** ≤ — `EEEEEESWseEs4SWSEESeEESnEEEEenEEeEWWNNWWWNEeEENNSEWeESEEESSSE`
- any% — Fiole : **39** ≤ — `EEEEEESWseEEEEEEEEEEEEEEeSESEENNEEESSSE` (repéré 1 fois)
- 100 % — Fiole : **60** ≤ — `EEEEEESWseEsWWSSEESeEESnEEEEenEENNWWnWSESEEeESSNNNSEEEEESESS`

Routes (toutes rejouées par le solveur ; 11 suites d'actions distinctes) :

- Par les portes — sans jamais quitter le sol : **46** — sortie en 29,9, hauteur max 0, actions : butin pris sur un socle — `EEEEEEEESSEEEEENENEESEEEEEESSEESSNEE.N.EEESSSE`
- Par les fenêtres — en enjambant au moins un rebord, sans monter plus haut : **44** ≤ — sortie en 29,9, hauteur max 1, actions : escalade, saut, descente, butin pris sur un socle — `EEEEEENsSEEEENNEEEEEEEEESSeESEESSNNEEEEESESS`
- Par les hauteurs — en passant sur un mur ou un meuble haut : **39** ≤ — sortie en 29,9, hauteur max 2, actions : escalade, saut, butin pris sur un socle — `EEEEEESWseEEEEEEEEEEEEEEeSESEENNEEESESS`
- Fantôme — sans jamais être repéré : **43** — sortie en 28,18, hauteur max 2, actions : escalade, saut, butin pris sur un socle, caisse poussée, descente — `EEEEEENEEEEEEEEEseSEESsEEeESSEEESWSSSSEEeSS`
- Culot — se faire voir et semer les gardes : **39** ≤ — sortie en 29,9, hauteur max 2, actions : escalade, saut, butin pris sur un socle — `EEEEEESWseEEEEEEEEEEEEEEeSESEENNEEESESS`
- Chute libre — assommer un garde en lui tombant dessus : **44** ≤ — sortie en 29,9, hauteur max 2, actions : escalade, saut, descente, garde assommé en lui tombant dessus, butin pris sur un socle — `EEEEEENEEESeEEEEESSEEESEESESWNeESEENNEEESESS`
- Diversion — un caillou bien lancé [Cailloux] : **41** ≤ — sortie en 29,9, hauteur max 2, actions : escalade, saut, butin pris sur un socle, lancer de caillou — `EEEEEESWseEESeEEESEEEEEEEeENN^EEENEEESSSE`
- Déménageur — en poussant une caisse : **42** ≤ — sortie en 28,18, hauteur max 2, actions : escalade, saut, butin pris sur un socle, caisse poussée — `EEEEEENEEESeEEEEESEEESSEsEeESESESSSSsSEEEE`
- Monte-en-l'air — au grappin [Grappin] : **31** — sortie en 29,9, hauteur max 2, actions : grappin, saut, descente, escalade, butin pris sur un socle — `EENEEeSEEeEEEESeEESeSSeESESEEeE`
- Écran de fumée — un fumigène [Fumigènes] : **42** ≤ — sortie en 29,9, hauteur max 2, actions : escalade, saut, fumigène, butin pris sur un socle — `EEEEEESWseEESeEEESEEEEEEEN2eESENE2NEEESSSE`
- Marchand de sable — la fiole [Fiole] : **41** ≤ — sortie en 29,9, hauteur max 2, actions : escalade, saut, butin pris sur un socle, fiole, dormeur déplacé — `EEEEEESWseEESeEEESEEEEEEEeENNSsEEEEEESSSE`
- Autre issue — ressortir ailleurs : **41** ≤ — sortie en 28,18, hauteur max 2, actions : escalade, saut, butin pris sur un socle, caisse poussée, descente — `EEEEEENEEEEEEEEEsSeEESsEEeESSEESSSSSEEeSS`

## 5. Les contrats (mode procédural)

Dans le menu, la dernière ligne ouvre un **contrat** : un casse généré à partir de son seul numéro (←/→ pour en changer, Maj pour sauter de 6).
Le contrat n° N utilise le gabarit `((N − 1) mod 6) + 1` : les six gabarits reprennent la progression des six casses (un contrat n'est jouable que si le casse du même rang est débloqué).

Fabrication (`src/contrat.js`, `src/generateur.js`) : un quadrillage de salles de tailles tirées au sort, découpé selon une forme de bâtiment (plein, L, U, cour, deux pavillons, T, gradins, croix) et posé au milieu d'un terrain ; arbre couvrant + boucles entre les salles ; portes de façade, fenêtres ; départ et sorties sur le bord du terrain ; butin dans la salle la plus retirée ; bonus au sol, sur socle ou perchés (toujours avec un meuble bas à côté) ; lumières salle par salle ; tables et étagères qui servent de marches et de couverts ; une sentinelle près du butin, des rondiers, des rondes extérieures ; lampadaires, tonneaux, haies et arbres dehors ; puis objets selon le gabarit.
Chaque tirage passe au solveur **dans le navigateur** (A* pondéré, plafonné) : on ne garde que les plans où il trouve une solution any% (d'au moins 16 tours) et une solution 100 %. Sinon on passe au tirage suivant du même numéro. Le résultat est donc le même sur toutes les machines.

Gabarits : 1 → 3×2 salles (L, plein, escalier), 2 gardes dedans, 0 dehors, 2 bonus, 2 sorties ; 2 → 3×3 salles (U, L, T), 2 gardes dedans, 1 dehors, 3 bonus, 2 sorties ; 3 → 4×2 salles (deux, escalier, L), 3 gardes dedans, 1 dehors, 3 bonus, 3 sorties ; 4 → 3×3 salles (cour, U), 3 gardes dedans, 1 dehors, 4 bonus, 3 sorties ; 5 → 4×3 salles (T, croix, escalier, U), 4 gardes dedans, 1 dehors, 4 bonus, 3 sorties ; 6 → 4×3 salles (cour, deux, croix), 4 gardes dedans, 2 dehors, 5 bonus, 3 sorties.

Scores du solveur (mains nues) sur les douze premiers contrats :

| n° | Lieu | Gabarit | Taille | any% | 100 % |
|---|---|---|---|---|---|
| 1 | Le bureau des douanes | 1 | 25×16 | **41** | **50** |
| 2 | Le presbytère | 2 | 22×17 | **34** | **48** |
| 3 | L'étude du notaire | 3 | 26×19 | **22** | **56** ≤ |
| 4 | L'observatoire | 4 | 22×19 | **25** | **50** ≤ |
| 5 | Le cabinet du collectionneur | 5 | 24×19 | **23** | **54** ≤ |
| 6 | Le pavillon de chasse | 6 | 27×21 | **31** | **66** ≤ |
| 7 | La maison du joaillier | 1 | 24×16 | **43** | **47** |
| 8 | L'atelier de l'horloger | 2 | 23×16 | **37** | **59** |
| 9 | Le cercle des négociants | 3 | 28×16 | **29** | **47** ≤ |
| 10 | La villa des Glycines | 4 | 22×19 | **32** | **47** ≤ |
| 11 | La réserve du musée | 5 | 23×16 | **35** | **48** |
| 12 | L'hôtel des ventes | 6 | 25×21 | **46** ≤ | **69** |

**Contrat n° 1** (graine 1000)

```
,,,,,,,,,,,,,,,,,,,,,,,X,
,,,,,,,,,,,,=,,,,,,,,=,,,
,,,,,,,,,,,,,,,,,,,,,,,,,
,A,###t#####t####W####,,,
,,,#.....#.....#.....#,,,
,,,#.....+........2..#,,,
,A,#..%..#...T.#.....#,,,
,,,#.....#.....#.....#,,,
,,,#####+#.###########,,,
,,,+.....#...&......!#,,,
S,!#...T.#...T.#..M..#,,,
,,,#!....W.T...#....1#,,,
,,,#############W#####,,,
,,,,,,,,,,,,T,,,,,,,,,,,,
,,,,,,,,,,,,,A,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,,
```

- any% **41** : `ENEEEESESEEEEeeNNeESEEWSSWNNnNNneNnEEEEeN`
- 100 % **50** : `ENEEEEEEEENSSEeeNNeESEEWNWWSWNNWWwwnWSESSWWWWWWWWS`

**Contrat n° 2** (graine 2000)

```
,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,=,,,,,,,3X
,,,,,,,,,,,=,,,,,,,,,,
,,,,,,,,,##t##,,,,,,,,
,,,,,,,,,#2..#,,,,,,,,
,o,,,,,,,#...#,,,T,,,,
,,,#####W###.##Wt##,,,
,,,#...$.#$..#.*..#,,,
,,,#.....+...+..1.#,,,
,,,#+#####...####+#,=,
,,,#.....#.l.#....W,,,
,,,+..T..#.$o#.T..#,,,
,,!#!....+...+....#,,,
,,,###########+####,,,
,,,,,,,,,,,,,!,,,,,,,,
,,,,,,,,,,,,,,,,A,=,,,
,,,,,,S,,,,,,,,,,,,,,,
```

- any% **34** : `EEEEEEEENNNNNENeNENwNWNNnEEEEEENNN`
- 100 % **48** : `EEEEEEEENNNNNWWWNWWNNNNSWWWNENEEEeSevNnEEEEEENNN`

**Contrat n° 3** (graine 3000)

```
,,,,,,,,,,,,,,,,,,,,,,,,,,
X4,,,,,,,,,,,,,,,A,,,,,,,,
,=,,,,A,,,,,,,,,,,,=C,,,,,
,,C,,,,,,##########t###,,,
,,,,,,,,,W....+.../.$.#,,,
,,,,,,,,,#....#.C.#...#,o,
,,,,A,,,,#.l..#.T3#...#,,,
,,,,,,,,,#....#...#...#,,,
,,=,,,,,,#....#...#...#,,,
,,,#######+####+t####+#,,,
,,,#.....#....#.1.W,,,!,,,
,,,#.....#..../...#,,,,,,S
,,,#.....#.l%.#.M.#,,,,,,,
,,,#.....+.2T.#...#,,,,,,,
,,,#..T&.#....#TT.#,,,,,,,
,,,#######/######W#,,,,,,,
,,,,,,,,,!,,,,,,,,,,,,,,,,
X,,,A,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,,,
```

- any% **22** : `WWWWNWWWwSSENENEEeeSES`
- 100 % **56** ≤ : `WWWNWNNNNWNNNNSSWNNWWSWWWSSSSSsEESSWN.wNwWWWWSEWSWWWwWSS`

**Contrat n° 4** (graine 4004)

```
,,,,,,,,,S,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,
,,,,,,!,,,,,,,,,,,,,,,
,,,####+########W##,,,
,,,#.....#!...+...#,,,
,,,#..%..#.M.T#B$.#,,,
,,,#.....#..1.#!..#C,,
,,,##+t########t.##,,,
,,,#.....#,,,,#...#,,,
,A,WT.2..#,,,,#...#,=,
,,,#&....#,,,,#...#,,,
,,,##/###########/#,,,
,,,#B....#....#.T.#,,,
,,,#..l..#o...#l&g#,,,
,,,#.....+....+.3.W,,,
,,,#######/########,A,
,,,,,,,,,,,!,,,,,,,,,X
,,,,,,,,,,,,,,=,,,,A4,
,X,,,,,,,,,,,,,,,,,,,,
```

- any% **25** : `ESSEEEEEESWsWwWEEnnWWWWWN`
- 100 % **50** ≤ : `WSSWSSSSSWNWSSSWSSSeEEEEEEEEEEsEWnnNNNNWWwWNWNnWWN`

**Contrat n° 5** (graine 5000)

```
,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,#####Wt#####W#T,,
S,,,,,,+.f$#..2.#4..#,,,
,,,,,,!#!..+....+..!#,,,
,,,#######/##t/##+###,,,
,,,W...#!T.+....#.3.#o=,
,,,#...#.TT#.BT.#T&.#,,,
,,,#...#..&#....#...#,,,
,,,#.###+######+#####,,,
,,,#...+...#.l..#,,,,,,,
,,,#.M.#.C.#.$..#,,,,,,,
,,,#.T1#.f.+....#!,,,,,,
,,,#!..#T..#..../,,,,,,,
,A,###W##########,,,,,,,
,,,,,,,,,,,,,,,,,,,A=,,,
,,,,,,,,,=,,,,,,,,A,,,5X
,,,,,,,,,,,X,,,,,,,,,,,,
```

- any% **23** : `SEESSESSSSSSeNSESEEEseS`
- 100 % **54** ≤ : `EESSSENEEEEEEENsSSSSSENeneEeswwWssWSWWWWSWwNNSESsEEEeS`

**Contrat n° 6** (graine 6000)

```
,,,,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,A,,6,
,,,,,,,,,,,,,,,,,,,,,,,,,,X
,,,A,,,,,##t########,A,,,,,
,,,,,,,,,#1..L....o#,,,,,,,
,,,,,C,,,#.M.#.T...#,,,,,,,
,,,,,,,,,#.T.#.&...#,,,,,,,
,A,,,!,,,W...#.....#,,,,,,,
,,,###+##########+##t#W#,,,
,,,#.....#!&TW.....#.$o#,,,
,,,#.....+.T.#.%T..#f.2#,,,
S,,#..T..#...#...../.p.#,,,
,,,#/#####t+##+#t#####+#,,,
,,,,,T,,,W......3..#,!,,,=,
,,,,,,,,,#4........#,,=,,,,
,,,,,,,,,#.....CT$.#,,,,,,,
,,,,,,,,,#.........#,,,,,,,
,,,,,,,,,#W#########,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,,,,
,,,,=,,,,,,,,,,=,,,,=,,,,,,
,,,,,,,,,,,,,,,,,,,,,,X,,,,
```

- any% **31** : `EESSEEEeEENNnNneNWSWSWWwWWSSSwW`
- 100 % **66** ≤ : `SSEEEEEeEEeSSEEEEEEWW...nWNNNENWWWNnNWSWSSeeNNNesEeESeSSESSNSsSSSS`

**Contrat n° 7** (graine 7000)

```
,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,A,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,##tW########,,,
,,,,,,,,,#....T#T...#,,,
,,,,=,,,,#.%...#.l..#!,,
,,,,,,,,T#.....+....+,,S
,,,#########/########,,,
,,,#.....#....B#,,,,,,,,
,,,#..M..#.&T2B#,A,=,,,,
,,,#.1.../.....#,,,,,=,,
,,,#!....#!....W,,,,,,,,
,,,#############,,,,,,,,
,,,,,,,,,,,,,,,,,A,,,,,,
X,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,
```

- any% **43** : `WWSSWWSsWWWWwNNWWwe.wwWSEEEEENWneEEEEEEEeEN`
- 100 % **47** : `WWWWWWWWNNWSSWeeeNESSSWwwWSEEEEENWneEEEEEEEneSE`

**Contrat n° 8** (graine 8000)

```
,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,T,,,,,,,,,!,,,,,,
,,,#######,,A,,##/##,,,
,,,#$.l..W,,,,,#...#,,,
,,,#.....#,,,,,#...W,,,
,,,###+#########/###,,,
S,,#$.l..#..2...l*.W,,,
,,,#.....#.....#..1#,,,
,,!#####.###+###+t##,,,
,,,+.....+....!#o..#,,,
,,,#!....#.....W..$#,A,
,,,#################,,,
,,=,,,,,,,,,,,,,,,,,,,,
,,,,A,,o,,,,,,,,,,,=,3,
,,,,,,,,,,,,,,,,,,,,X,,
```

- any% **37** : `SSSEEEEEEEEEEEEEENEESEENNenEESSSSSsSE`
- 100 % **59** : `EENNNNNEEEESsSSSWWEENNWWNEEEEESSEEEEEE.ESEEESSWsWWWSsSEEEEE`

**Contrat n° 9** (graine 9001)

```
,X,,,,,,,,,,,,,,,,,,,,,,,,,,
,4,,,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,!,,,,,,,,
,,,,,,,,,##W######+######,,,
,,,A,,,,,#!...+....#!2..#,,,
,,,,,=,A,#..&.#..$.+.3C.#,,,
,,,,,,,,,#..T.#....#....#,,,
,,,##Wt#####+###.########,,,
,,,#.....#....+....#,,,,,,,,
X,,#..MC....T.#.l..#,,,,,,A,
,,,W.BC1.#....#T%..#,A,,,,,,
,,,#.B...#....#B...#,,,,,,,,
,A,##############+##,,,A,,,,
,,,,,,,,,,,,,,,,!,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,o,,,,
,,,,,,,,,,,,,,,,S,,,,,,,,,,,
```

- any% **29** : `NENNNNNNWWSW.NnWwWWSswWNWwwWN`
- 100 % **47** ≤ : `ENNNNNNNWWSW.NeSNsssEWsWWWSSWNeSSWwWWSswWNWwwWN`

**Contrat n° 10** (graine 10000)

```
,,,,,,,,,,,,,,,,,,,,X,
X,,,,,,A,,,,,,,,,,,,4,
,,Ao,,,,,,,,,,,,,,,,,,
,,,##tW###t####t###,,,
,A,#....+....+....#,,,
,,,#.&T.#.MT.#.2..#,,,
,,,#....#1...#..g.#,,,
,,,####+#######.###,,,
,A,#....#,,,,#B...#,,,
,,,#$3..#,,,,#.lC.#,,,
,,,#!...#,,,,W....#,,,
,,,###+########+t##,,,
,,,#.&T......+....#,,,
,,,#.TB.#$l..#....#,,,
,,,#....#....#....#,,,
,,,#W######+#####/#,,,
,,,,,,,,,,!,,,,,!,,,,,
,,,,,,,,,,,,,,,=,,,,,,
,,,,,,,S,,,,,,,,,,,,,,
```

- any% **32** : `NNWWWNnEEenNNNNN.ENENWWWNnWWWWWW`
- 100 % **47** ≤ : `NNWWWNnEEeENWWWWN.WnEENENNNWWeNEESENWWWNnWWWWWW`

**Contrat n° 11** (graine 11000)

```
,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,=,,,,,
,,,,,,,T,,,,,,,,,,,,,,X
,,,,A,,##t####W#####,,,
,,,,A,,#$../l&4+l*1#,,,
S,,,!,,W...#.T.#...#,,,
,,,##+######...#...#,,,
,,,#ol.#!....2.#...#,,,
,,,W.3.+.....$.#..!#,,,
,,,##t###t####/#####,A,
,,,+...#ff.#.l.#,,,,,,,
,,!#.....$.....#,,,,,,,
,,,#######W#####,,,A,,,
,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,5,
,,,,,,,,,,,,,,,,,,,,,X,
```

- any% **35** : `SSSEEENNEe.EEEEEeNN.eEEWWWNEEEEEeEN`
- 100 % **48** : `SSSEEESseEEEEESEnNE.NENNNNeEEWWWNWSwWWWSWSWwWwWN`

**Contrat n° 12** (graine 12001)

```
,,,,,,,,,,,,,,X,,,,,,,,,,
,,,A,Ao,,,,,,=,,,,,,,=,6,
,o=,,,,,,,,,,,!,,,,,,,,,X
,,,######tW##+########,,,
,,,#....#...#...#!T..#,,,
,,,#.l..#.T.+.l.#.&..#,,,
,,,#....#...#.$.#....#,,,
,,,#..../...#.../....#,,,
,,,###+###########/t##,,,
,C,#.l..#,,,,,,,#....#,,,
,,,#.$..W,,,,,,,#..B.#,,,
,,,#....#,,,,,,,#..C&#,,,
,,,#....#,,,,,,!#...T#,,,
,,,####+######+####L##,,,
,,,#!pT.+.3..42.#!...#,,,
,,,#f.T.#.....T.#BM..#,,,
S,,+....#!....$.#B.1.#,,,
,,,#######W#########W#,,,
,,,,,,,,,,,,T,,,,,,,,,,,,
,,,,,,,,,,,,,=,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,,
```

- any% **46** ≤ : `EEEEEENNW.ENeEEEEEeEEseSWSESEeENNNNNNNNNNNNNNN`
- 100 % **69** : `NNNNNNNEEEeSEEESSSEESEEEESSWWWWSEEEEEENEeNWsNNNENWNnwWnNewwSWNNNNNNEN`

## 6. Le solveur

Dossier `solveur/` — il n'utilise que le moteur de règles, jamais l'affichage.

- `recherche.mjs` : A* sur les états complets du jeu (position, sac, butin, portes, lampes, caisses, cailloux au sol, fumée, état de chaque garde). Heuristique admissible : plus court trajet — en comptant marches, sauts, grappin et toutes les cases où une caisse pourrait un jour servir de marche — passant par le butin restant puis une sortie. Tant que la recherche tient dans le plafond d'états, **le score est prouvé optimal**. Sinon, A* pondéré à plusieurs poids, avec une heuristique plus directive (appuis fixes seulement) : le score est alors « le meilleur trouvé » (marque ≤). Un garde-fou mémoire coupe une recherche exacte qui gonfle trop (les grands casses à quatre ou cinq gardes).
- Contraintes de route : `ghost` (jamais repéré), `alert` (repéré au moins une fois), natures d'action interdites ou imposées, hauteur maximale, cases imposées, sorties autorisées, équipement.
- `routes.mjs` : les familles de routes (les mêmes pour tous les casses) ; `solveur.mjs` : lance tout, **rejoue chaque solution** dans le moteur pour la contrôler, **recoupe** les résultats (une route contrainte ou un autre équipement donne parfois plus court qu'une recherche libre non prouvée : le candidat est rejoué avec l'équipement visé et, s'il passe, remplace le score), écrit `resultats.json` et `RESULTATS.md`.
- `outils/verif.cjs` rejoue ensuite ces mêmes solutions **au clavier dans le vrai jeu**, ouvert en `file://` (y compris vue tournée d'un quart de tour).

```
node solveur/solveur.mjs        # tout (six casses + contrats 1 à 12)
node solveur/solveur.mjs 3      # le casse 3 seul → solveur/partiel/casse3.json
node solveur/solveur.mjs assemble  # réunit les six résultats partiels + contrats 1 à 12
node solveur/solveur.mjs c 40   # le contrat n° 40
node outils/verif.cjs           # vérification dans le navigateur
node outils/figer.mjs           # refabrique src/levels.js depuis outils/campagne.json (gabarit + graine de chaque casse)
```
