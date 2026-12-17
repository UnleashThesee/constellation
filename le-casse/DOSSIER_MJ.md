# Dossier du meneur de jeu — « Le Casse »

> À n'ouvrir qu'une fois le jeu terminé : tout y est dévoilé (règles exactes, routes, meilleurs scores).

Ce dossier est fabriqué par `node outils/dossier.mjs` à partir du moteur de règles (`src/engine.js`),
des plans (`src/levels.js`) et des résultats du solveur (`solveur/resultats.json`).

## 1. Ce qui a changé depuis la première version

La première version était un puzzle : être vu = perdu, un chemin étroit par niveau. Celle-ci est un bac à sable :

- **Être repéré n'arrête plus la partie.** Le garde donne l'alerte et vous poursuit ; on ne perd que s'il vous **attrape**. On peut donc semer un garde, l'attirer loin de son poste, lui claquer une porte au nez…
- **Les objets agissent les uns sur les autres** (un caillou éteint une lampe, se ramasse et se relance ; une caisse se tire dans une embrasure ; un garde endormi se traîne dans l'ombre ; une clé se vole dans une poche).
- **Les bâtiments sont ouverts** : plusieurs portes vers la salle du butin, des boucles, deux ou trois sorties. Les plans sortent d'un générateur (`src/generateur.js`) : les six casses sont des tirages choisis au solveur pendant la mise au point, puis figés dans `src/levels.js` (qui fait foi).
- **Mode « Contrats »** : des casses générés à la demande, validés par le solveur dans le navigateur.

## 2. Les règles exactes

Tour par tour : **le voleur agit, puis chaque garde agit** (dans l'ordre de leur numéro). Une action impossible ne coûte pas de tour. Tout est déterministe.

Ordre d'un tour : action du voleur → victoire ? → les gardes voient-ils le voleur ? → bruit éventuel → chaque garde agit → les gardes voient-ils le voleur ?
La victoire (être sur une case de sortie avec l'objet principal — et tous les bonus en 100 %) est testée **avant** la vue : sortir sous le nez d'un garde est légal.

### ① Gardes à routines fixes
- Une routine est une liste de points de passage, d'attentes et de demi-tours, répétée à l'infini. Une sentinelle regarde tour à tour dans deux directions ; un rondier fait le tour de quelques salles.
- **Champ de vision** : un quart de plan devant lui (pour une case à `f` cases devant et `l` cases de côté : `f ≥ 1` et `|l| ≤ f`), **sans limite de distance**, arrêté par les murs, les meubles hauts, les portes fermées et les caisses.
- **Il ne voit le voleur que si la case du voleur est éclairée** (voir ②).
- **Alerte** : un garde qui voit le voleur crie et le poursuit. Son cri s'entend à 5 pas : les collègues à portée vont voir à l'endroit où se trouvait le voleur.
- **Poursuite** : le garde court (2 pas par tour) vers le **dernier endroit où il a vu le voleur** ; s'il le revoit, il met sa cible à jour. Ouvrir une porte lui coûte son élan (fin de son tour).
- **Capture** : au début de chacun de ses pas, si le voleur est sur une case voisine (haut, bas, gauche, droite), il l'attrape : essai perdu. C'est la seule façon de perdre.
- Arrivé sans le revoir, il fouille du regard : un quart de tour par tour pendant 4 tours, puis il retourne à sa routine.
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
- **F puis direction** lance un caillou en ligne droite, jusqu'à 5 cases ; il s'arrête devant le premier obstacle (mur, meuble, porte fermée, caisse, garde).
- Le bruit porte à 6 pas (distance de marche, arrêtée par les murs et les portes fermées). Tout garde qui l'entend va voir, regarde 2 tours, puis retourne à sa routine. Un garde en poursuite qui a le voleur sous les yeux ignore le bruit ; s'il l'a perdu de vue, le bruit le détourne.
- **Le caillou reste par terre** : on le reprend en repassant dessus, autant de fois qu'on veut.
- **Un caillou qui frappe une lampe allumée l'éteint** (une torche murale : s'il tombe sur la case juste devant).

### ⑥ Fioles (casse 4)
- Avec une fiole en poche, marcher dans un garde l'endort pour de bon (la fiole est consommée). Sa chute fait un bruit de portée 3.
- Un garde endormi ne voit plus et n'éclaire plus. On le **pousse** devant soi en marchant dedans (ou on l'enjambe s'il n'y a pas la place), on le **tire** avec Maj + direction.
- Un collègue qui voit un corps **éclairé** va le réveiller (le réveillé reprend sa routine). Un corps dans le noir n'est jamais trouvé… sauf par la lanterne d'un garde qui passe à côté en regardant vers lui.
- La fiole marche aussi sur un garde en pleine poursuite.

### ⑦ Clés et portes verrouillées (casse 5)
- Une porte verrouillée s'ouvre en marchant dedans avec une clé (consommée). Les gardes ne la franchissent pas.
- Des clés traînent par terre ; certains gardes (trousseau à la ceinture) en portent une. **Maj + direction** vers un garde qui ne regarde pas dans votre direction (hors de son champ, même en pleine lumière) lui fait les poches — marcher dans lui sans fiole fait la même chose. Impossible sur un garde en poursuite. L'endormir donne aussi sa clé.

### ⑧ Caisses (casse 6)
- On pousse une caisse en marchant dedans, on la tire avec Maj + direction (on recule d'une case, elle suit). Bruit de portée 3.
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

Légende des plans : `#` mur · `.` sol · `+` porte fermée · `/` porte ouverte · `L` porte verrouillée · `S` entrée (et sortie) · `X` autre sortie ·
`*` `M` objet principal (au sol / sur socle) · `$` bonus · `l` lustre · `!` lampe sur pied · `t` torche murale · `B` meuble haut · `o` caillou · `p` fiole · `k` clé · `C` caisse · `1`–`9` gardes.

Codes d'actions : `NESW` se déplacer / interagir, `.` attendre, `nesw` agir (Maj + direction), `^>v<` lancer.

| Casse | any% | 100 % |
|---|---|---|
| 1. Le mont-de-piété | **27** | **28** |
| 2. Le manoir Vaubert | **36** | **47** |
| 3. La bibliothèque des Archives | **34** | **40** |
| 4. La galerie Montclar | **25** | **41** |
| 5. Le comptoir des changeurs | **34** | **40** |
| 6. Le donjon | **26** | **43** |
| **Total** | **182** | **239** |

Tous ces scores sont **prouvés optimaux** par le solveur (A* exact) sauf mention contraire.

### 1. Le mont-de-piété — Rue des Lombards (16×9)

Ajout : Trois mécaniques de départ : ① gardes à routines fixes, ② lumière et ombre, ③ portes.

```
################
#............l.#
#....#$.l....M.#
X....#........1#
####+#.....#/###
#....+.........#
#.l2.#.....#...#
#....#.....#...#
#######S########
```

Gardes : n° 1 — routine `14,3 fW w4 fS w4` ; n° 2 — routine `3,6 2,1 8,1 13,3`.

- **any%** : **27** — `NNNNNSSENEENEEENWSSWWWWWSSS` (repéré 1 fois)
- **100 %** : **28** — `NWNNNNNEEENEES.EEWWSSWWWSSSS`

Routes (toutes rejouées par le solveur ; 3 suites d'actions distinctes) :

- Culot — se faire voir et prendre les gardes de vitesse : **27** — sortie en 7,8 — `NNNNNSSENEENEEENWSSWWWWWSSS`
- Fantôme — sans jamais être repéré : **39** — sortie en 7,8, actions marquantes : porte refermée — `NNNWWNNNSSSWWnEEwEEEEEEN.NENWWWSWWWSSSS`
- Mains nues — fantôme, sans aucun outil (ombres, portes et patience) : **39** — sortie en 7,8, actions marquantes : porte refermée — `NNNWWNNNSSSWWnEEwEEEEEEN.NENWWWSWWWSSSS`
- Autre issue — ressortir ailleurs : **34** — sortie en 0,3 — `NNNNNSSENEENEEENWSSWWWWWWWWWNNWWWW`

### 2. Le manoir Vaubert — Colline Sainte-Anne (15×11)

Ajout : ④ Lampes et torches qu'on allume ou qu'on éteint.

```
##t########X###
#...#*..#..2..#
#.../.l.#.....#
#...#..1#..$..#
#.$.#...#.....#
#+###+###+#####
#...+.........#
#...#...#..l..#
#...#...#.....#
#...#...#.....#
##S############
```

Gardes : n° 1 — routine `7,3 fW w3 fS w3` ; n° 2 — routine `11,1 12,7 6,6 5,2`.

- **any%** : **36** — `NENNNEEENNNsNNNE....WSWWSSWWSSSSSSES` (repéré 2 fois)
- **100 %** : **47** — `NNNNEEWWNNNENNNN.NNWS.SEENEEwNSSSSSEEEENNNEENNN`

Routes (toutes rejouées par le solveur ; 5 suites d'actions distinctes) :

- Culot — se faire voir et prendre les gardes de vitesse : **36** — sortie en 2,10, actions marquantes : porte refermée — `NENNNEEENNNsNNNE....WSWWSSWWSSSSSSES`
- Fantôme — sans jamais être repéré : **47** — sortie en 2,10, actions marquantes : lampe, porte refermée — `NENNNEWWNNNNENNNSESS.NNeWNNSEEENE.SSWSSSWWWSSSS`
- Mains nues — fantôme, sans aucun outil (ombres, portes et patience) : **57** — sortie en 2,10, actions marquantes : porte refermée — `NENNNEEEEEEEnWWWWWWWWNNNEWSSEEEENNsSNNNE....WSSSSSWWWSSSS`
- Autre issue — ressortir ailleurs : **47** — sortie en 11,0, actions marquantes : lampe, porte refermée — `NENNNEWWNNNNENNN.NNWS.SEENEEwNSSSSSEEEENNNEENNN`
- Lampiste — en jouant avec une lampe : **42** — sortie en 2,10, actions marquantes : lampe, porte refermée — `NENNNEWWNNNNENNN.NNWS.SEENEEwNSSSSSWWWSSSS`

### 3. La bibliothèque des Archives — Quai aux Encres (16×10)

Ajout : ⑤ Cailloux et bruit.

```
#######t########
X....#..3.#*l..#
#....#.o..+...1#
##+#####+####.##
#.......2.#....#
#...!#.o..#..$.#
#+#####+######+#
#.........+....#
#...!#....#.$..#
########S#######
```

Gardes : n° 1 — routine `14,2 fW w4 fN w3` ; n° 2 — routine `8,4 3,4 3,1` ; n° 3 — routine `8,1 7,5 2,4`.

- **any%** : **34** — `NWN..NNNENNNsEEEE^NS>WWeWSSWSSSSES` (repéré 1 fois)
- **100 %** : **40** — `NWN..NNNENNNsEEEENE<SESSSESSSWWSWNWWWWSS`

Routes (toutes rejouées par le solveur ; 4 suites d'actions distinctes) :

- Culot — se faire voir et prendre les gardes de vitesse : **34** — sortie en 8,9, actions marquantes : porte refermée, lancer de caillou — `NWN..NNNENNNsEEEE^NS>WWeWSSWSSSSES`
- Fantôme — sans jamais être repéré : **39** — sortie en 8,9, actions marquantes : porte refermée, lancer de caillou, lampe — `NWN..NNNENn^NNNWNNSEEEEENSWWWvSSWSSSSES`
- Mains nues — fantôme, sans aucun outil (ombres, portes et patience) : **53** — sortie en 8,9, actions marquantes : porte refermée — `NNEEWWNNNENNNEEEEW.....ENSW.....WeWNWWS.E..ESSWSSSSES`
- Autre issue — ressortir ailleurs : **43** — sortie en 0,1, actions marquantes : lancer de caillou, lampe, porte refermée — `NWN..NNNE<NNNWNNSEsEEE.ENSWWWSSWWW<WWWNNWNW`
- Diversion — un caillou bien lancé : **34** — sortie en 8,9, actions marquantes : porte refermée, lancer de caillou — `NWN..NNNENNNsEEEE^NS>WWeWSSWSSSSES`

### 4. La galerie Montclar — Place du Palais (19×10)

Ajout : ⑥ Fioles de sommeil (et corps endormis).

```
#Xt###X############
#..1#!..#....#o...#
#.M.#...#.l$.#...o#
#...#..$#....#..B.#
#...+...+....#....#
#...#.#####+##.####
#p..#.3.#....#....#
#2l.#...#....#....#
#............+....#
##############S####
```

Gardes : n° 1 — routine `3,1 fS w4 fE w4` ; n° 2 — routine `1,7 6,7 6,1 10,1` ; n° 3 — routine `6,6 5,2 10,3 10,6`.

- **any%** : **25** — `NWWWWWWWWWWWWWWNNSssssEsN` (repéré 1 fois)
- **100 %** : **41** — `NWWWWNNNNNNNWW.SSWWNNW.WSSWWWSWSWNNSssEsN`

Routes (toutes rejouées par le solveur ; 3 suites d'actions distinctes) :

- Culot — se faire voir et prendre les gardes de vitesse : **25** — sortie en 1,0, actions marquantes : fiole, caisse ou dormeur tiré — `NWWWWWWWWWWWWWWNNSssssEsN`
- Fantôme — sans jamais être repéré : **31** — sortie en 1,0, actions marquantes : porte refermée — `NWWWeWWWWWWWW..WWNNN....WNNNENN`
- Mains nues — fantôme, sans aucun outil (ombres, portes et patience) : **31** — sortie en 1,0, actions marquantes : porte refermée — `NWWWeWWWWWWWW..WWNNN....WNNNENN`
- Autre issue — ressortir ailleurs : **33** — sortie en 6,0, actions marquantes : fiole — `NWWWWWWWWWWWWWWNNSENNNNSEEEENNENN`
- Force — la fiole : **25** — sortie en 1,0, actions marquantes : fiole, caisse ou dormeur tiré — `NWWWWWWWWWWWWWWNNSssssEsN`

### 5. Le comptoir des changeurs — Port franc (18×11)

Ajout : ⑦ Clés et portes verrouillées (dont la clé dans la poche d'un garde).

```
########X######t##
Xp...#l$.#....1..#
#o...#.2./......*#
#/####/t##+####L##
#........#.3.#...#
#.B......+...L.l.#
#........#...#..o#
#.####.###+#####/#
#.l....k.#.......#
#............#$.k#
############S#####
```

Gardes : n° 1 — routine `14,1 fW w3 fS w2` ; n° 2 (porte une clé) — routine `7,2 10,1 15,1` ; n° 3 — routine `11,4 7,4 7,8`.

- **any%** : **34** — `NNEEEESNNNWNN.NNNE<WSSnSSESSWWWWSS` (repéré 1 fois)
- **100 %** : **40** — `NNEESEENNNWNN.N^N....NENWNS.^WWWWWWWWNEN`

Routes (toutes rejouées par le solveur ; 3 suites d'actions distinctes) :

- Culot — se faire voir et prendre les gardes de vitesse : **34** — sortie en 12,10, actions marquantes : porte déverrouillée, lancer de caillou, porte refermée — `NNEEEESNNNWNN.NNNE<WSSnSSESSWWWWSS`
- Fantôme — sans jamais être repéré : **41** — sortie en 8,0, actions marquantes : porte déverrouillée, lancer de caillou — `NNEESEENNNWNN.N^N....NENW.S.vWWWWE.WWWWNN`
- Mains nues — fantôme, sans aucun outil (ombres, portes et patience) : pas trouvée dans le plafond de recherche.
- Autre issue — ressortir ailleurs : **38** — sortie en 8,0, actions marquantes : porte déverrouillée, lancer de caillou, lampe — `NNEESEENNNWNN.N^N....NENWNS.^WWWWWWWNN`
- Serrurier — par la porte verrouillée : **34** — sortie en 12,10, actions marquantes : porte déverrouillée, lancer de caillou, porte refermée — `NNEEEESNNNWNN.NNNE<WSSnSSESSWWWWSS`

### 6. Le donjon — Citadelle de Hautecombe (18×11)

Ajout : ⑧ Caisses qu'on pousse et qu'on tire.

```
###############t##
#.l.*#pl...$.#...#
X.1..L.......+.$o#
#....######+####+#
#....+.....k./...#
#.l3.#.C...C$#.B.#
#....#.....2.#...#
#/#####t##+###+###
#....#4..#...#..!#
X....#.....o.+...#
############S#####
```

Gardes : n° 1 — routine `2,2 fE w5 fN w2` ; n° 2 — routine `11,6 fW w5 fE w3` ; n° 3 (porte une clé) — routine `3,5 7,4 11,4 12,1` ; n° 4 — routine `6,8 8,9`.

- **any%** : **26** — `NEWWN.NNNWWNWNW<WWNNNWSWWW` (repéré 2 fois)
- **100 %** : **43** — `NWWNN^.NNEENNWNsNEEEEEWWWWNWWWWWSWWWNSWWWSW`

Routes (toutes rejouées par le solveur ; 5 suites d'actions distinctes) :

- Culot — se faire voir et prendre les gardes de vitesse : **26** — sortie en 0,2, actions marquantes : caisse poussée, lancer de caillou — `NEWWN.NNNWWNWNW<WWNNNWSWWW`
- Fantôme — sans jamais être repéré : **28** — sortie en 0,2, actions marquantes : caisse poussée, caisse ou dormeur tiré, lancer de caillou — `NWWN..NNNWWWNWNeeW^ENNNWWWSW`
- Mains nues — fantôme, sans aucun outil (ombres, portes et patience) : **38** — sortie en 0,2 — `NEEENNNNNNWWSNWWWWWWWWNNNS......SWWWNW`
- Autre issue — ressortir ailleurs : **33** — sortie en 0,9, actions marquantes : lancer de caillou — `NEWWN.NNNNWWNWWWWN<NNSSSWWWSSSSSW`
- Déménageur — en déplaçant une caisse (poussée) : **26** — sortie en 0,2, actions marquantes : caisse poussée, lancer de caillou — `NEWWN.NNNWWNWNW<WWNNNWSWWW`
- Déménageur — en déplaçant une caisse (tirée) : **26** — sortie en 0,2, actions marquantes : caisse poussée, lancer de caillou, caisse ou dormeur tiré — `NEWWN.NNNWWWNWN<eWNNNWSWWW`

## 5. Les contrats (mode procédural)

Dans le menu, la dernière ligne ouvre un **contrat** : un casse généré à partir de son seul numéro (←/→ pour en changer, Maj pour sauter de 6).
Le contrat n° N utilise le gabarit `((N − 1) mod 6) + 1` : les six gabarits reprennent la progression des six casses (un contrat n'est jouable que si le casse du même rang est débloqué).

Fabrication (`src/contrat.js`, `src/generateur.js`) : grille de salles de tailles tirées au sort ; arbre couvrant + boucles ; chaque liaison devient porte, porte entrouverte, trou dans le mur ou mur abattu ; entrée en bas, sorties sur les murs extérieurs, de préférence loin ; butin dans la salle la plus éloignée et la mieux desservie ; lumières salle par salle ; une sentinelle près du butin et des rondiers ; puis objets selon le gabarit.
Chaque tirage passe au solveur **dans le navigateur** (A* pondéré, plafonné) : on ne garde que les plans où il trouve une solution any% (d'au moins 16 tours) et une solution 100 %. Sinon on passe au tirage suivant du même numéro. Le résultat est donc le même sur toutes les machines.

Gabarits : 1 → 3×2 salles, 2 gardes, 1 bonus, 2 sorties ; 2 → 3×2 salles, 2 gardes, 2 bonus, 2 sorties ; 3 → 3×3 salles, 3 gardes, 2 bonus, 2 sorties ; 4 → 4×2 salles, 3 gardes, 2 bonus, 3 sorties ; 5 → 4×3 salles, 3 gardes, 2 bonus, 3 sorties ; 6 → 4×3 salles, 4 gardes, 3 bonus, 3 sorties.

Scores du solveur sur les douze premiers contrats :

| n° | Lieu | Gabarit | Taille | any% | 100 % |
|---|---|---|---|---|---|
| 1 | Le bureau des douanes | 1 | 19×10 | **28** | **45** |
| 2 | Le presbytère | 2 | 16×9 | **29** | **46** |
| 3 | L'étude du notaire | 3 | 18×10 | **34** | **55** |
| 4 | L'observatoire | 4 | 20×10 | **41** | **41** |
| 5 | Le cabinet du collectionneur | 5 | 18×11 | **44** | **63** |
| 6 | Le pavillon de chasse | 6 | 19×10 | **35** | **80** (meilleur trouvé, non prouvé optimal) |
| 7 | La maison du joaillier | 1 | 18×10 | **34** | **34** |
| 8 | L'atelier de l'horloger | 2 | 17×9 | **37** | **48** |
| 9 | Le cercle des négociants | 3 | 16×11 | **29** | **30** |
| 10 | La villa des Glycines | 4 | 17×9 | **20** | **38** |
| 11 | La réserve du musée | 5 | 18×11 | **30** | **47** |
| 12 | L'hôtel des ventes | 6 | 20×12 | **31** | **67** (meilleur trouvé, non prouvé optimal) |

**Contrat n° 1** (graine 1000)

```
###############X###
#.....#.....#.....#
#.....#..l..#.2...#
#.....#*....#.....#
#...../...1.#.....#
#/######+######+###
#...........#.....#
#........l$./..l..#
#...........#.....#
#S#################
```

- any% **28** : `NNNNNEEEEE....ENSWWWWWWSSSSS`
- 100 % **45** : `NNNNNEEEEE....ENS.WWe...EEEESSnEESSWWWWWWWWWS`

**Contrat n° 2** (graine 2000)

```
#####X##t#######
#..l......#..$.#
#..*.1#...+.l..#
#.....#...#....#
#####+########+#
#...../.2.#....#
#..l..#...+....#
#.....#!$.#....#
##############S#
```

- any% **29** : `NNNNNNWNNWWSWWWeWNNWWWWWSENEN`
- 100 % **46** : `NWWWNWW.WWSNWSEEEEEEENNNNWNNWWSWWWWWNWWWWSENEN`

**Contrat n° 3** (graine 3002)

```
##t###############
#...1#.....+.....#
#*.../.....#...$.#
####.#.....#/#t###
X....#..2.....3..#
#...!#.....#.....#
######.###########
#..../.....#.....#
#.o..#..$.o+.....#
##S###############
```

- any% **34** : `NEEN.EENNNNN.E<.WW.WWW.>WEEESSWWWW`
- 100 % **55** : `NEEN.EESEEWWNNNEEEENEENNEEEWWWsNWWWWS<WWWWWWWE>EESSWWWW`

**Contrat n° 4** (graine 4000)

```
#Xt########t#####X##
#...#....#...1#.po.#
#.B.#.23.#*...#....#
#..$#....+....#....#
#...+....#....#....#
######t#+###.###/###
#...#o...#....#....#
#...#..$.#....+....#
#...+....+....#!...#
#S##################
```

- any% **41** : `NEEEEENNEES>WN.EESNNNNEENSWWWWWSWWWWWNNNN`
- 100 % **41** : `NEEEEENNESE>WN.EESNNNNEENSWWWWWSWWWNWWNNN`

**Contrat n° 5** (graine 5000)

```
##################
#..3/.$.#....#..!#
X...#...+....+...#
#...#######.####L#
#o..#kk.+....#..2#
#!..+.p.#....+...#
###+###.##t###+###
#!......#....#...#
#$.o....L.MB.#...#
X......!#..1.#...#
################S#
```

- any% **44** : `NWWNNNNNWW.E...WWWWNWWWESSSSSE.EEEWWWWWWWWSW`
- 100 % **63** : `NWWNNNNNWW.E...WWNWWWWWESSSSSE.EEEWWWWWWWWEENNNNNNNNE<EEWWWWSWW`

**Contrat n° 6** (graine 6001)

```
###########X###t###
#..3...o.#pl...1.*#
#...$#$..#........X
#+#####t##...#....#
#l$.o#.....l4#.l..#
#..2.+.......#....#
##+####t+###+#....#
#........+...+.l..#
#........#..!#....#
##S################
```

- any% **35** : `NEEEENW...W.EEEEEEEEEEEEEE.NNNNNNSE`
- 100 % **80** (meilleur trouvé, non prouvé optimal) : `NN..NNNN.EEvW.ESENW.WWNNN>sEENEEES.EN<.WWWS<WWNSWSSSEE.ESEEwNvEEEENNN>EEEEEEEESE`

**Contrat n° 7** (graine 7000)

```
##################
#.....#..2..#1...#
#..l../.....+.l*.X
#.....#.....#....#
#####+#/#####+####
#.....#.....#....#
#.....+..l..#..$.#
#.....#.....+....#
#.....#.....#....#
###S##############
```

- any% **34** : `NEENNNNNNNEEwSSSEESSEEEENN.NNEENEE`
- 100 % **34** : `NEENNNNSEEENnSSEEEEEEEENWWNNNEENEE`

**Contrat n° 8** (graine 8000)

```
#####X########t##
#!..$......!#..*#
#...........#...#
#.............1.#
#.....#.....###+#
#.....#.........#
#.2l............#
#$....#.........#
########S########
```

- any% **37** : `NNNNNWWENESSEEENEENNEEWNWSSWWSSWWWSSS`
- 100 % **48** : `NNWWWWWWWSENNNNNNEEESEESEEEEEEEENNWWSSWWSSWWWSSS`

**Contrat n° 9** (graine 9000)

```
#X##############
#l*....3./.....#
#1.......#.....#
###.#+t#####/###
#!oo#....#...2.#
#$..+..../.$...#
#####+######+###
#........#.....#
#.B....B.#.....#
#........+.....#
##########S#####
```

- any% **29** : `NNNEENNNWWWWWWWWWWNEN.N^<WNWN`
- 100 % **30** : `NEENNNNNWWWWWWWWWWWENENN^W>NWN`

**Contrat n° 10** (graine 10000)

```
##tX#############
#*..#...#..!#...#
#.1.#p..#...#.l.#
#.../...#...+...#
##/##...#/#####+#
#...#.2...o...3.#
X.B...l.#o..#..$#
#...#.$.#...#...#
#########S#######
```

- any% **20** : `NNNWWNNNWWSWWWWNNEEN`
- 100 % **38** : `NN<EENEESEEWWNWWWWWWWSSNNNN<WWWWWNNEEN`

**Contrat n° 11** (graine 11001)

```
##X########t######
#*../....#.../o2.#
#.1!#..$./...#p..#
##L###.####t+##.##
#..!#.l..#.....l.#
#...+.k..L.......#
#####....##.####/#
#...+....#...#...#
#..o#.3..#.B.#...#
X...#..k$#...+...#
###############S##
```

- any% **30** : `NWWWWeNNWNNNWWWWeWWNNNWNWWWWEN`
- 100 % **47** : `NWWWWeNNWNNNENNWWSWWWSSSSWNENNNWNWNNEWWN.WWWWEN`

**Contrat n° 12** (graine 12000)

```
#t##############t###
#.$.#....#....#....X
#3..+oC../....#.C..#
#...#.ok.#....+....#
#...###+########Lt##
#...#....#2..!#....#
#4l.#.B..#....#.*.1#
#...#..../.p.$#....X
##/####.####+##....#
#.l.#....#!........#
#.$.+....#.........#
#####S##############
```

- any% **31** : `NEENNNEEEEWWEESSSEEENN.ENSSEENE`
- 100 % **67** (meilleur trouvé, non prouvé optimal) : `NWEENNNNNNSS.NNNNNWWWWWNSSWnnnnESSSEEEEENNN>EEEEEEEWSSSEEEENNNvSEEE`

## 6. Le solveur

Dossier `solveur/` — il n'utilise que le moteur de règles, jamais l'affichage.

- `recherche.mjs` : A* sur les états complets du jeu (position, sac, butin, portes, lampes, caisses, cailloux au sol, état de chaque garde). Heuristique admissible : plus court trajet à pied passant par le butin restant puis une sortie. Tant que la recherche tient dans le plafond d'états, **le score est prouvé optimal**. Sinon, A* pondéré à plusieurs poids : le score est alors « le meilleur trouvé ».
- Contraintes de route : `ghost` (jamais repéré), `alert` (repéré au moins une fois), natures d'action interdites ou imposées, sorties autorisées, zones interdites ou imposées.
- `routes.mjs` : les routes de référence ; `solveur.mjs` : lance tout, **rejoue chaque solution** dans le moteur pour la contrôler, écrit `resultats.json` et `RESULTATS.md`.
- `outils/verif.cjs` rejoue ensuite ces mêmes solutions **au clavier dans le vrai jeu**, ouvert en `file://`.

```
node solveur/solveur.mjs        # tout (six casses + contrats 1 à 12)
node solveur/solveur.mjs 3      # le casse 3
node solveur/solveur.mjs c 40   # le contrat n° 40
node outils/verif.cjs           # vérification dans le navigateur
```
