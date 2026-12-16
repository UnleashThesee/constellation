# Le Casse — dossier du meneur de jeu

> **À n'ouvrir qu'à la fin.** Ce dossier révèle toutes les règles, les routes prévues et les meilleurs scores trouvés par le solveur.

## 1. Lire les suites d'actions

Chaque caractère est une action, donc un tour :

| Code | Action | Touche |
|---|---|---|
| `N` `E` `S` `W` | se déplacer / interagir en se cognant (nord, est, sud, ouest) | flèches ou ZQSD |
| `.` | attendre | Espace |
| `n` `e` `s` `w` | « agir » : refermer la porte voisine | Maj + direction |
| `^` `>` `v` `<` | lancer un caillou (nord, est, sud, ouest) | F puis direction |

## 2. Les mécaniques

Huit mécaniques en tout : trois au premier casse, une de plus à chaque casse suivant.

| Casse | Mécanique ajoutée |
|---|---|
| 1 | gardes à routine fixe · lumière et ombre · portes |
| 2 | lampes qu'on allume / éteint |
| 3 | bruit (cailloux) |
| 4 | fioles (endormir un garde) |
| 5 | clés et portes verrouillées |
| 6 | caisses à pousser |

### Déroulement d'un tour

1. Le voleur agit. **Une action impossible ne coûte pas de tour** (se cogner dans un mur, une porte verrouillée sans clé, un garde sans fiole, lancer sans caillou…).
2. Si le voleur est sur la sortie avec l'objet principal (et tout le butin en 100 %), le casse est **réussi** — ce test passe *avant* celui des gardes.
3. Les gardes regardent : s'ils voient le voleur, c'est perdu.
4. Le bruit éventuel de l'action se propage.
5. Chaque garde, dans l'ordre, remarque d'abord ce qui a changé (lampe, collègue endormi), puis fait un pas de sa routine.
6. Les gardes regardent à nouveau.

Tout est déterministe : aucune part de hasard, mêmes actions → même résultat.

### Lumière et vision (la règle centrale)

- Un garde voit dans un **cône de 90°** devant lui (à *n* cases devant lui, il voit jusqu'à *n* cases de chaque côté, diagonales comprises ; rien sur ses flancs ni derrière), **sans limite de portée**, tant que la ligne de vue est dégagée.
- **Il ne voit le voleur que si la case du voleur est éclairée.** Dans l'ombre, on est invisible, même à une case de lui… sauf que :
- chaque garde éveillé porte une **lanterne** qui éclaire les 8 cases autour de lui (si rien ne les cache). Passer devant un garde à une case, c'est être éclairé par sa lanterne. Derrière lui ou sur ses côtés hors du cône, on est éclairé mais pas vu.
- Une lampe éclaire les cases dont la distance² à la source est ≤ 5 (certaines lampes ont un rayon particulier, noté plus bas), si la ligne de vue depuis la source est dégagée. Une torche murale éclaire depuis la case devant le mur.
- Murs, portes fermées, étagères et caisses bloquent la vue **et** la lumière. Lampes sur pied, socles et gardes ne bloquent rien.
- Un garde qui avance sur la case du voleur ne peut pas : il s'arrête devant lui (et le voit, lanterne oblige).

### Gardes

- Routine fixe : suite de points de passage, de pauses et de changements de regard, en boucle. Entre deux points, plus court chemin (en gardant la direction courante en cas d'égalité).
- Ils ouvrent les portes fermées (cela leur prend un tour) mais ne franchissent ni porte verrouillée ni caisse. Ils ne referment jamais une porte.
- Deux gardes peuvent se croiser sur la même case.
- En ronde ou en enquête, un garde **remarque** dans son cône (ligne de vue dégagée) :
  - une **lampe dont l'état a changé** → il va la remettre dans son état d'origine (1 tour une fois à côté), puis reprend sa ronde ;
  - un **collègue endormi sur une case éclairée** → il va le réveiller.
  Il n'y va que si un chemin existe. Pendant qu'il s'en occupe, il continue de voir le voleur normalement.
- Après une interruption, il reprend sa routine au dernier point de passage : **sa ronde est donc décalée**, ce qui est un outil de routage à part entière.

### Portes

- Se cogner dans une porte fermée l'ouvre (1 tour). « Agir » vers une porte ouverte voisine la referme (impossible si quelqu'un ou une caisse est dedans).
- Une porte fermée bloque la vue, la lumière et le bruit.
- Porte verrouillée : il faut une clé (consommée) ; elle s'ouvre du même geste et reste une porte ordinaire ensuite.

### Lampes

- Se cogner dans une lampe sur pied (depuis n'importe quel côté) ou dans une torche murale (depuis la case juste devant) l'éteint ou la rallume. Les lustres (`l`) sont hors de portée.
- Éteindre une lampe crée de l'ombre… et attire tout garde qui la voit éteinte.

### Bruit

- Caillou : ramassé en marchant dessus ; lancé en ligne droite jusqu'à 5 cases, il s'arrête avant le premier obstacle. Le lancer coûte un tour.
- Portée du bruit : caillou 6 pas, corps qui tombe 3 pas, caisse poussée 3 pas. Le bruit se propage **en contournant** les murs et ne traverse pas les portes fermées.
- Un garde qui entend va jusqu'au point du bruit, regarde 2 tours, puis retourne à sa routine. Un nouveau bruit relance l'enquête.

### Fioles, clés, caisses

- Fiole : se cogner dans un garde éveillé l'endort (fiole consommée) ; il ne se réveille pas tout seul. Sa lanterne s'éteint. S'il portait une clé, on la récupère. Un garde endormi **dans l'ombre** ne sera jamais retrouvé ; sur une case éclairée (y compris par la lanterne d'un collègue), le premier garde qui le voit vient le réveiller.
- Clé : une clé = une porte verrouillée.
- Caisse : on la pousse d'une case en marchant dedans (impossible contre un mur, un meuble, une porte fermée, une autre caisse ou un garde). Elle bloque déplacement, vue et lumière. Un garde dont le chemin est coupé reste sur place.

### Catégories et scores

- **any%** : sortir avec l'objet principal. **100 %** : la sortie ne compte qu'une fois *tout* le butin en poche.
- Une partie any% terminée avec tout le butin est aussi enregistrée en 100 %.
- R recommence instantanément ; les essais (réussite, repéré, abandon) sont consignés par casse et par catégorie.

### Failles et bizarreries connues (laissées telles quelles)

- La victoire est testée avant la vue des gardes : on peut sortir en pleine lumière sous le nez d'un garde.
- Se cogner « à vide » ne coûte rien : on peut sonder gratuitement (porte verrouillée ? fiole nécessaire ?).
- Refermer une porte sur un garde le neutralise un tour ou deux ; il la rouvrira, mais ne la referme jamais.
- Une lampe éteinte est aussi un **appât** : on choisit quel garde elle déplace et jusqu'où.
- Tout bruit décale durablement une ronde (le garde repart de son dernier point de passage).
- Une caisse peut enfermer une ronde, boucher une porte ouverte ou recouvrir un objet au sol.
- Un garde endormi dans l'ombre ne se réveille jamais, et les autres passent à côté sans rien voir… sauf si leur lanterne l'éclaire dans leur cône.

## 3. Meilleurs scores du solveur

Le solveur (dossier `solveur/`) est une recherche A* exacte sur les états du moteur de règles : ces scores sont **optimaux** pour les règles ci-dessus.

| Casse | any% | 100 % |
|---|---|---|
| 1. Le mont-de-piété | **22** | **34** |
| 2. Le manoir Vaubert | **21** | **55** |
| 3. La bibliothèque des Archives | **26** | **62** |
| 4. La galerie Montclar | **28** | **49** |
| 5. Le comptoir des changeurs | **38** | **62** |
| 6. Le donjon | **30** | **65** |
| **Total** | **165** | **327** |

## 4. Les six casses

Légende des plans : `#` mur · `.` sol · `S` entrée et sortie · `+` porte fermée · `/` porte ouverte · `L` porte verrouillée · `*` objet principal · `M` objet principal sur socle · `$` bonus · `1`–`9` gardes · `!` lampe sur pied · `t` torche murale · `l` lustre · `B` étagère · `o` caillou · `p` fiole · `k` clé · `C` caisse. Coordonnées : x vers la droite, y vers le bas, depuis 0.

### Casse 1 — Le mont-de-piété (Rue des Lombards)

Les trois mécaniques de base : **gardes à routine fixe**, **lumière et ombre**, **portes**.

```
###############
#...#...#######
#$..+.*.+l$./2#
#...#...###.###
#+####+####.###
#...1..l......#
#.............#
###S###########
```

La boutique (centre, objet principal `*`) a trois portes : au sud vers la grande salle, à l'ouest vers la réserve (bonus), à l'est vers la galerie (bonus sous un lustre).
Garde 1 : ronde en boucle dans la grande salle. Garde 2 : sentinelle immobile à l'est, qui regarde vers l'ouest le long de la galerie éclairée. Les deux lustres (`l`) sont hors de portée : on ne peut pas les éteindre.

Routines : garde 1 — départ regard E, `9,5 9,6 4,6 4,5` ; garde 2 — départ regard W, `13,2 fW`. Rayons particuliers : lampe en (9,2) rayon² 1.

**Routes prévues** (chacune vérifiée par le solveur sous contrainte, score any%) :

1. **Chrono — par la boutique, dans le dos du veilleur** — 22 tours. Par la porte sud de la boutique, en laissant passer le veilleur puis en entrant dans son dos. C'est la route la plus courte.
   `NEEENEE.WWNNNNSSSWWWSS`
2. **Ombre — par la réserve** — 26 tours. Par la réserve : la porte ouest de la grande salle, puis la porte entre réserve et boutique. Tout le trajet est dans l'ombre (et on ramasse un bonus au passage).
   `NNWWNNNNEEEEEEWWWWWSSSSEES`
3. **Porte — par le couloir, en aveuglant la sentinelle** — 39 tours. Par le couloir est : on monte jusqu'à la galerie, on **referme la porte** au nez de la sentinelle (`e` = Maj+droite), ce qui lui bouche la vue ; la galerie éclairée devient sûre le temps qu'elle rouvre.
   `NEEENEEEEENNNeWWWWWWEEEEESSSS.WWWWWWWWS`

**Meilleur any% : 22 tours** — `NEEENEE.WWNNNNSSSWWWSS`

**Meilleur 100 % : 34 tours** — `NEEENEEEEENNNeWWWWWWWWWWWWSSSSSEES`

On combine : porte fermée sur la sentinelle, bonus de la galerie, boutique, puis sortie par la réserve (second bonus).

### Casse 2 — Le manoir Vaubert (Colline Sainte-Anne)

Nouvelle mécanique : **les lampes sur pied s'allument et s'éteignent** en se cognant dedans.

```
################
#$......#.*....#
#.!...../...$2!#
##.###+##......#
##.###.###+###+#
#..1...........#
#..............#
##########S#####
```

Le salon (est) contient l'objet principal et un bonus posé à côté de la sentinelle ; il est entièrement éclairé par une grande lampe (rayon² 20). La chambre (ouest) a sa propre lampe et un bonus ; une porte ouverte relie chambre et salon.
Garde 1 : ronde en boucle dans le hall. Garde 2 : sentinelle du salon, qui regarde 5 tours vers l'ouest puis 3 tours vers le sud, en boucle.

Routines : garde 1 — départ regard E, `5,5 5,6 1,6 1,5` ; garde 2 — départ regard W, `13,2 fW w5 fS w3`. Rayons particuliers : lampe en (14,2) rayon² 20.

**Routes prévues** (chacune vérifiée par le solveur sous contrainte, score any%) :

1. **Discrétion — au rythme de la sentinelle** — 21 tours. Sans rien toucher : on entre par la porte nord du hall quand la sentinelle regarde ailleurs, on prend l'objet pendant qu'elle a le dos tourné.
   `NNNN..NNNWSS....ESSSS`
2. **Obscurité — éteindre la lampe du salon** — 35 tours. Éteindre la grande lampe du salon (par la porte sud-est) : toute la pièce passe dans l'ombre. La sentinelle, qui voit la lampe éteinte, va la rallumer : il faut avoir fini avant.
   `NNNN..NNWN......EEEEESW...WWWSSSSSS`
3. **Diversion — éteindre la lampe de la chambre** — 31 tours. Éteindre la lampe de la chambre : la sentinelle la voit par la porte ouverte et **quitte son poste** pour venir la rallumer ; le salon reste éclairé mais n'est plus surveillé.
   `NNNN..NNNWSWWWSWWWWEEESSSSEEEES`

**Meilleur any% : 21 tours** — `NNNN..NNNWSwS...ESSSS`

**Meilleur 100 % : 55 tours** — `NNNWWWWNNNNWNWW.WWEEEESEEEEwN.......EEEEESW...WSWWSSSSS`

Le bonus du salon est collé à la sentinelle : il faut l'éloigner (lampe de la chambre) ou plonger le salon dans le noir.

### Casse 3 — La bibliothèque des Archives (Quai aux Encres)

Nouvelle mécanique : **le bruit**. Un caillou ramassé peut être lancé (F + direction) ; les gardes qui l'entendent vont voir.

```
#######t#######
#.....#......1#
#..M..+..B$B.$#
#.....#..B.B..#
###/####.######
#..2.........!#
#.#####.#####.#
#.o...........#
######S########
```

Le grimoire est sur un lutrin (`M`, on le prend en se cognant dedans) dans la salle de lecture à l'ouest. Deux accès : la porte ouverte au sud, **gardée par une sentinelle** postée juste devant, qui regarde le couloir vers l'est (couloir éclairé par la lampe du fond) ; et la porte est, côté rayonnages, où un garde fait les cent pas sous la torche.
Les étagères (`B`) bloquent la vue et la lumière. Deux bonus dans les rayonnages.

Routines : garde 1 — départ regard W, `7,1 13,1` ; garde 2 — départ regard E, `3,5 fE`.

**Routes prévues** (chacune vérifiée par le solveur sous contrainte, score any%) :

1. **Discrétion — par les rayonnages** — 30 tours. Par les rayonnages, entre deux passages du rondier, puis par la porte est de la salle de lecture ; on la referme derrière soi au retour.
   `NENNENNWNWWWWWEe..EEESESSWSSWS`
2. **Diversion — le caillou** — 26 tours. Ramasser le caillou (sud-ouest) et le lancer dans le couloir : la sentinelle quitte la porte sud pour aller voir, on entre et on ressort pendant qu'elle inspecte.
   `NWWWWWNNE>ENNNSSWWSSEEEEES`
3. **Diversion — la lampe du couloir** — 41 tours. Sans caillou : éteindre la lampe au bout du couloir. La sentinelle la voit s'éteindre et traverse tout le couloir pour la rallumer.
   `NEEEEEEENN.NNSWWWWWWNNWWWWNNNSSWWSSEEEEES`

**Meilleur any% : 26 tours** — `NWWWWWNNE>ENNNSSWWSSEEEEES`

**Meilleur 100 % : 62 tours** — `NWWWWEEEEENNENN..NWWENEESS.NNEESESWNvNWWWWWNSWWWWE.EESESSWSSWS`

Les deux bonus sont dans la zone du rondier : il faut lire sa ronde, et le solveur utilise en plus le caillou pour le décaler.

### Casse 4 — La galerie Montclar (Place du Palais)

Nouvelle mécanique : **les fioles**. Avec une fiole, se cogner dans un garde l'endort (la fiole est consommée, le corps fait un bruit sourd).

```
#################
########*t#######
#.....p.....1...#
#.######+######.#
t.####..3..$###.#
#.######/######.#
#...2o.........$#
########S########
```

Un couloir en anneau, deux gardes qui tournent dans le même sens à une demi-boucle d'écart. Au centre, un poste de garde traversant (portes nord et sud) où une sentinelle regarde vers le sud — donc vers l'entrée. L'objet principal est dans l'alcôve nord, sous une torche.
Une fiole traîne dans le couloir nord, un caillou dans le couloir sud ; un bonus dans le poste de garde, un autre dans le coin sud-est.

Routines : garde 1 — départ regard E, `15,2 15,6 1,6 1,2` ; garde 2 — départ regard W, `1,6 1,2 15,2 15,6` ; garde 3 — départ regard S, `8,4 fS`. Rayons particuliers : lampe en (0,4) rayon² 2.

**Routes prévues** (chacune vérifiée par le solveur sous contrainte, score any%) :

1. **Discrétion — le tour complet, dans le flux de la ronde** — 40 tours. Faire le tour complet de l'anneau en marchant dans le flux de la ronde (jamais face à un garde, jamais dans sa lanterne).
   `NWWWWWWWNNNNEEEEEEENSEEEEEEESSSSWWWWWWWS`
2. **Diversion — le caillou pour vider le poste de garde** — 35 tours. Le caillou pour faire sortir la sentinelle du poste, puis retour par le raccourci central.
   `NWWWWWWWNNNNEEEEEEESEE<.WNWNSSSnSSS`
3. **Force — la fiole sur la sentinelle, retour par le raccourci** — 28 tours. La fiole : on arrive par le nord, dans le dos de la sentinelle, on l'endort et on redescend tout droit par le poste de garde.
   `NWWWWWWWNNNNEEEEEEENSSSSSSSS`

**Meilleur any% : 28 tours** — `NWWWWWWWNNNNEEEEEEENSSSSSSSS`

**Meilleur 100 % : 49 tours** — `NWWWWWWWNNNNEEEEEEENS<SSSSEEEWWWSSEEEEEEEWWWWWWWS`

Le bonus du poste de garde oblige à neutraliser ou déplacer la sentinelle ; le solveur fait les deux (fiole puis caillou).

### Casse 5 — Le comptoir des changeurs (Port franc)

Nouvelle mécanique : **les clés et les portes verrouillées** (`L`). Une clé ouvre une porte et est consommée. Un garde endormi lâche sa clé.

```
#################
#...#.....#.....#
#.$.L..*..+...3!#
#...#.....#.....#
#######L###.###.#
#......l1.......#
#...............#
#+######S######+#
#..!#       #p.o#
#k.2#       #...#
#####       #####
```

La chambre forte (centre nord) a trois portes : une porte verrouillée au sud (sous un lustre, dans le hall), une porte verrouillée à l'ouest vers le bureau du directeur (bonus, sans autre accès), et une porte de service **non verrouillée** à l'est, qui donne sur la salle des coffres — éclairée par une très grande lampe et tenue par une sentinelle.
Le veilleur du hall porte une clé à la ceinture (on la voit sur son sprite). Une autre clé est dans le bureau sud-ouest, où un commis regarde alternativement vers l'ouest (4 tours) et le nord (3 tours). La remise sud-est contient une fiole et un caillou.

Routines : garde 1 — départ regard E, `14,5 2,5` (porte une clé) ; garde 2 — départ regard W, `3,9 fW w4 fN w3` ; garde 3 — départ regard W, `14,2 fW`. Rayons particuliers : lampe en (7,5) rayon² 2, lampe en (15,2) rayon² 17.

**Routes prévues** (chacune vérifiée par le solveur sous contrainte, score any%) :

1. **Discrétion — la clé du bureau, au rythme du commis** — 42 tours. Voler la clé du bureau sud-ouest au rythme du commis, puis ouvrir la porte sud de la chambre forte entre deux passages du veilleur.
   `NWWWWWWWSENWSSSSNN.NEEEEEENNNNNEEEWWSSSSES`
2. **Force — endormir le veilleur pour sa clé** — 43 tours. Prendre la fiole dans la remise, endormir le veilleur du hall : il lâche sa clé.
   `NEEEEEEESSSWWEENNNNNWNWWWNWWWWWEEEESSSWWWSS`
3. **Obscurité — la porte de service, lampe éteinte** — 40 tours. Sans clé : passer par la salle des coffres après avoir éteint la grande lampe ; la porte de service n'est pas verrouillée.
   `NEEEEEEESNNNNSSWWWWNNNWWWWWEEEES.SSWWWSS`

**Meilleur any% : 38 tours** — `NEEEEEEESSSWWEENNWWW<WWWWWWNNNNNSSSSES`

**Meilleur 100 % : 62 tours** — `NEEEEEEESSSWWEENNNNNNSSS<WWWWWNNNNWWWWWWWWWWWEEEEEEEEESSSWWWSS`

Il faut **deux** clés (chambre forte + bureau du directeur) ou une clé et la porte de service : le solveur endort le veilleur pour sa clé et utilise le caillou.

### Casse 6 — Le donjon (Citadelle de Hautecombe)

Nouvelle mécanique : **les caisses**. On les pousse en marchant dedans ; elles bloquent le passage, la vue et la lumière, et font un peu de bruit.

```
###################
#1.k..#..M..#.$...#
#.....L.....#.....#
##+######+#####L###
#...C....l.......3#
#.###.###t#######.#
#...............o.#
#p......o......2..#
####S##############
```

La salle du trésor (orbe sur un socle) a une porte verrouillée à l'ouest, côté salle des gardes, et une porte simple au sud qui donne sur le couloir — pile sous un lustre, dans l'axe d'une sentinelle postée au bout du couloir.
Une caisse est posée dans le couloir. La salle des gardes (nord-ouest) contient une clé et un garde qui tourne ; le rondier du bas porte une autre clé. À l'est, une réserve verrouillée (bonus). Une fiole et deux cailloux dans la grande salle du bas.

Routines : garde 1 — départ regard E, `5,1 5,2 1,2 1,1` ; garde 2 — départ regard W, `1,7 1,6 17,6 17,7` (porte une clé) ; garde 3 — départ regard W, `17,4 fW`. Rayons particuliers : lampe en (9,4) rayon² 10.

**Routes prévues** (chacune vérifiée par le solveur sous contrainte, score any%) :

1. **Discrétion — la clé de la salle des gardes** — 40 tours. Prendre la clé dans la salle des gardes (dans le dos du garde qui y tourne) et entrer par la porte verrouillée ouest.
   `NWWWNNNENNN.ENEESEEEEENWWWWWWWSSWSSSEEES`
2. **Caisse — avancer à couvert dans le couloir** — 30 tours. **Pousser la caisse** le long du couloir en restant derrière elle : elle cache le voleur à la sentinelle jusqu'à la porte du trésor.
   `NWWWNNNEEEEEEEENNNNSSWWWWSSWSS`
3. **Diversion — les cailloux pour faire quitter son poste à la sentinelle** — 52 tours. Les cailloux : faire quitter son poste à la sentinelle du couloir, puis passer sous le lustre.
   `NENNN....SSWWWSWEEEEEEEE>NNWWWWNNEEEENNNNSSWWWWSSWSS`
4. **Force — la fiole sur la sentinelle du couloir** — 60 tours. La fiole sur la sentinelle du couloir (elle voit loin : il faut l'approcher par le passage est, dans l'ombre).
   `NENNN....SSWWWSWEEEENEEEEEEEEEEEEN.NNWWWWWWWWNNNNSSWWWWSSWSS`

**Meilleur any% : 30 tours** — `NWWWNNNEEEEEEEENNNNSSWWWWSSWSS`

**Meilleur 100 % : 65 tours** — `NWWWNNNENNNNENSWSSnE.EEEEEENNNNSSEEEEE..ENNNWNSESSWWWWWWWWWWSSWSS`

Le bonus est derrière la seconde porte verrouillée : il faut une clé pour la réserve, donc la caisse (pour le trésor) + la clé de la salle des gardes, ou deux clés.

## 5. Refaire les vérifications

```
cd le-casse
npm install            # three, esbuild (pour reconstruire seulement)
npm run solveur        # résout les 6 casses, écrit solveur/resultats.json et solveur/RESULTATS.md
npm run build          # regénère game.js (script unique, sans module)
npm run verif          # ouvre index.html en file:// dans Chromium et rejoue toutes les solutions au clavier
```

Les routes prévues sont décrites comme des contraintes dans `solveur/routes.mjs` (actions interdites ou obligatoires, zones interdites, objets à toucher ou non) : le solveur prouve que chacune est faisable et donne son meilleur score.
