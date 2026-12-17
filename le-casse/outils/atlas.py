#!/usr/bin/env python3
"""Construit assets/atlas.png (+ src/atlas.gen.js) et assets/sfx/*.mp3 à partir des sources CC0
copiées dans assets/sources/. Usage : python3 outils/atlas.py [apercu.png]"""
import os, subprocess, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets', 'sources')
SHEETS = {
    'R': Image.open(os.path.join(SRC, 'kenney-roguelike-rpg-pack', 'roguelikeSheet_transparent.png')).convert('RGBA'),
    'I': Image.open(os.path.join(SRC, 'kenney-roguelike-indoors', 'roguelikeIndoor_transparent.png')).convert('RGBA'),
    'C': Image.open(os.path.join(SRC, 'kenney-roguelike-characters', 'roguelikeChar_transparent.png')).convert('RGBA'),
}

def tile(s, c, r):
    return SHEETS[s].crop((c * 17, r * 17, c * 17 + 16, r * 17 + 16))

def comp(*layers):
    t = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
    for c, r in layers:
        t.alpha_composite(tile('C', c, r))
    return t

def art(rows, pal):
    t = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
    for y, row in enumerate(rows):
        for x, ch in enumerate(row):
            if ch in pal:
                t.putpixel((x, y), pal[ch])
    return t

def glyph(rows, col, out=(30, 24, 30, 255)):
    """Glyphe 5×7 agrandi ×2, avec contour."""
    t = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
    pts = set()
    for y, row in enumerate(rows):
        for x, ch in enumerate(row):
            if ch == '#':
                for dy in (0, 1):
                    for dx in (0, 1):
                        pts.add((3 + x * 2 + dx, 1 + y * 2 + dy))
    for (x, y) in pts:
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                if 0 <= x + dx < 16 and 0 <= y + dy < 16:
                    t.putpixel((x + dx, y + dy), out)
    for p in pts:
        t.putpixel(p, col)
    return t

def repaint(t, edits):
    t = t.copy()
    for (x, y), col in edits.items():
        t.putpixel((x, y), col + (255,))
    return t

F = {}  # nom -> image 16×16

# --- sols, murs ------------------------------------------------------------
for name, (c, r) in {
    'bois': (8, 2), 'bois2': (8, 3), 'parquet': (9, 2), 'parquet2': (9, 3), 'dalle': (6, 2), 'dalle2': (6, 3),
    'marbre': (7, 2), 'marbre2': (7, 3), 'brique': (5, 2), 'brique2': (5, 3),
    'm_pierre': (26, 18), 'm_pierre2': (26, 19), 'm_creme': (19, 18), 'm_creme2': (19, 19), 'm_bois': (34, 17), 'm_bois2': (35, 17),
    'plat_bois': (50, 17), 'plat_pierre': (22, 15),
}.items():
    F[name] = tile('R', c, r)
for name, (c0, r0) in {'tapisR': (10, 13), 'tapisV': (10, 16), 'tapisB': (10, 22)}.items():
    for j in range(3):
        for i in range(3):
            F[f'{name}{j * 3 + i}'] = tile('R', c0 + i, r0 + j)
# dessus des murs : une dalle sombre, lisible comme un chemin de ronde
cap = Image.new('RGBA', (16, 16), (92, 88, 112, 255))
for (x, y) in [(2, 3), (9, 1), (12, 7), (5, 10), (13, 13), (7, 14), (1, 12), (10, 4), (4, 6)]:
    cap.putpixel((x, y), (104, 100, 126, 255))
for k in range(16):
    for (x, y) in [(k, 0), (0, k)]: cap.putpixel((x, y), (122, 118, 146, 255))
    for (x, y) in [(k, 15), (15, k)]: cap.putpixel((x, y), (62, 58, 80, 255))
F['m_cap'] = cap

# --- dehors ------------------------------------------------------------------
for name, (c, r) in {
    'herbe': (5, 0), 'herbe2': (5, 1), 'terre': (6, 0), 'terre2': (6, 1), 'pave': (7, 0), 'pave2': (7, 1),
    'arbre_h': (13, 10), 'arbre_b': (13, 11), 'sapin_h': (16, 10), 'sapin_b': (16, 11), 'arbre2_h': (15, 10), 'arbre2_b': (15, 11),
    'buisson': (19, 9), 'haie': (20, 10), 'tonneau': (23, 0), 'fenetre': (42, 1),
}.items():
    F[name] = tile('R', c, r)
# feuillage plein pour les faces des haies (la tuile d'origine a des bords transparents)
feuil = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
src = F['haie']
for y in range(16):
    for x in range(16):
        px = src.getpixel((x, 4 + (y % 8)))
        feuil.putpixel((x, y), px if px[3] > 200 else src.getpixel((8, 8)))
F['feuillage'] = feuil

# --- objets ----------------------------------------------------------------
for name, (s, c, r) in {
    'bague': ('R', 32, 9), 'bourse': ('R', 45, 10), 'coffret': ('R', 37, 9), 'bijou': ('R', 34, 9), 'grimoire': ('R', 50, 15),
    'parchemin': ('R', 44, 15), 'statuette': ('R', 43, 10), 'tableau': ('R', 30, 10), 'lingots': ('R', 45, 11), 'orbe': ('R', 50, 9),
    'tresor': ('R', 43, 11), 'caillou': ('R', 44, 10), 'fiole': ('R', 55, 12),
    'caisse': ('R', 47, 17), 'caisse_top': ('R', 49, 17),
    'lampe_on': ('I', 20, 1), 'lampe_off': ('I', 20, 0), 'torche_off': ('R', 16, 8), 'torche_on1': ('R', 17, 8), 'torche_on2': ('R', 18, 8),
    'lustre': ('I', 18, 5), 'porte': ('R', 32, 1), 'porte_fer': ('R', 32, 2), 'etagere': ('R', 48, 12), 'etagere2': ('R', 47, 12),
    'table': ('I', 5, 0), 'tab1': ('R', 29, 10), 'tab2': ('R', 31, 10), 'tab3': ('R', 29, 11), 'tab4': ('R', 30, 11),
    'ban1': ('R', 51, 0), 'ban2': ('R', 51, 3), 'plante': ('I', 16, 0), 'grille': ('R', 35, 3),
}.items():
    F[name] = tile(s, c, r)

GOLD, GOLD_D, GOLD_O = (255, 204, 0, 255), (232, 164, 0, 255), (150, 98, 22, 255)
F['cle'] = art([
    '', '', '', '',
    '..ooo...........',
    '.oYYYo..........',
    'oYo.oYoooooooo..',
    'oY...YYYYYYYYDo.',
    'oYo.oDoooYoDoo..',
    '.oDDDo..oDoDo...',
    '..ooo....o.o....',
], {'o': GOLD_O, 'Y': GOLD, 'D': GOLD_D})

K, K2, KH, MECHE, FEU = (38, 36, 48, 255), (62, 60, 78, 255), (120, 118, 140, 255), (176, 140, 96, 255), (255, 170, 60, 255)
F['bombe'] = art([
    '', '', '',
    '.........F......',
    '........m.......',
    '.......m........',
    '.....oooo.......',
    '....okkkko......',
    '...okhhkkko.....',
    '...okhkkkko.....',
    '...okkkkkko.....',
    '...okkkkkko.....',
    '....okkkko......',
    '.....oooo.......',
], {'o': K, 'k': K2, 'h': KH, 'm': MECHE, 'F': FEU})
ROPE, ROPE_D, IRON, IRON_D = (196, 160, 108, 255), (150, 116, 72, 255), (200, 204, 214, 255), (120, 124, 140, 255)
F['grappin'] = art([
    '',
    '....i.....i.....',
    '...iI.....Ii....',
    '...iI.....Ii....',
    '...iII...IIi....',
    '....iIIIIIi.....',
    '.....iiIii......',
    '.......I........',
    '.......r........',
    '......rR........',
    '.....rR..rr.....',
    '.....rR.rRRr....',
    '......rrR..Rr...',
    '.......rRRRr....',
    '........rrr.....',
], {'i': IRON_D, 'I': IRON, 'r': ROPE_D, 'R': ROPE})

# --- personnages -------------------------------------------------------------
HAIR, HAIR_D, SKIN, EYE = (92, 92, 92), (73, 73, 73), (229, 196, 157), (161, 125, 82)
voleur = comp((0, 0), (3, 0), (15, 5), (23, 4))
F['voleur'] = voleur
F['voleur_dos'] = repaint(voleur, {**{(x, 4): HAIR for x in range(5, 11)}, **{(x, 5): HAIR for x in range(5, 11)}, **{(x, 6): HAIR_D for x in range(5, 11)}})
F['voleur_cote'] = repaint(voleur, {(5, 4): HAIR, (6, 4): HAIR, (5, 5): HAIR, (6, 5): HAIR, (5, 6): HAIR_D,
                                    (7, 5): SKIN, (8, 5): EYE, (9, 5): SKIN, (10, 5): EYE})
STEEL, STEEL_D = (233, 233, 233), (204, 204, 204)
def garde(pants, armor, helmet, key=False):
    g = comp((0, 0), pants, armor, helmet)
    dos = repaint(g, {**{(x, 4): STEEL for x in range(6, 11)}, **{(x, 5): STEEL_D for x in range(6, 11)}})
    cote = repaint(g, {(6, 4): STEEL, (7, 4): SKIN, (8, 4): SKIN, (9, 4): SKIN, (10, 4): SKIN,
                       (6, 5): STEEL, (7, 5): SKIN, (8, 5): EYE, (9, 5): SKIN, (10, 5): EYE})
    out = [g, dos, cote]
    if key:
        for t in out:
            for (x, y), c in {(3, 10): GOLD_O, (2, 11): GOLD_O, (3, 11): GOLD, (4, 11): GOLD_O, (3, 12): GOLD, (2, 12): GOLD_O, (4, 12): GOLD_O,
                              (3, 13): GOLD, (4, 13): GOLD_D, (2, 13): GOLD_O, (3, 14): GOLD_O}.items():
                t.putpixel((x, y), c)
    return out
F['garde'], F['garde_dos'], F['garde_cote'] = garde((3, 2), (10, 4), (28, 0))
F['gardecle'], F['gardecle_dos'], F['gardecle_cote'] = garde((3, 0), (13, 4), (29, 0), key=True)

# --- signes ------------------------------------------------------------------
F['bulle_q'] = glyph(['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'], (255, 226, 120, 255))
F['bulle_x'] = glyph(['..#..', '..#..', '..#..', '..#..', '..#..', '.....', '..#..'], (255, 86, 64, 255))
F['bulle_z'] = glyph(['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'], (190, 210, 255, 255))
chev = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
for y in range(3, 11):
    for x in range(16):
        d = abs(x - 7.5)
        if d <= (y - 3) + 0.5 and not (d <= (y - 6) + 0.5):
            chev.putpixel((x, y), (255, 255, 255, 255))
F['chevron'] = chev
F['blanc'] = Image.new('RGBA', (16, 16), (255, 255, 255, 255))

# --- sols bruyants (dessinés pour ce jeu) -----------------------------------------
import random
def grince(seed):
    """Vieux parquet sombre : lames étroites, joints larges et disjoints, une lame qui bâille."""
    rnd = random.Random(seed)
    t = Image.new('RGBA', (16, 16), (0, 0, 0, 255))
    tons = [(92, 60, 40), (84, 54, 36), (100, 66, 44), (78, 50, 34)]
    GAP, GAP_D, HI, CLOU = (34, 22, 18), (20, 13, 11), (122, 84, 56), (150, 140, 120)
    y = 0
    k = 0
    while y < 16:
        h = 3
        base = tons[(k + seed) % len(tons)]
        joint = (rnd.randrange(3, 13) + 8 * k) % 16  # bout de lame décalé d'une rangée à l'autre
        for yy in range(y, min(16, y + h)):
            for x in range(16):
                c = base
                if yy == y: c = tuple(min(255, v + 10) for v in base)
                if (x * 7 + yy * 3 + seed) % 11 == 0: c = tuple(max(0, v - 8) for v in base)
                if x == joint or x == (joint + 1) % 16 and k % 2 == 0: c = GAP_D
                t.putpixel((x, yy), c + (255,))
        # clous aux bouts de lame
        if y + 1 < 16:
            t.putpixel(((joint + 2) % 16, y + 1), CLOU + (255,))
            t.putpixel(((joint - 1) % 16, y + 1), CLOU + (255,))
        y += h
        if y < 16:
            for x in range(16):
                t.putpixel((x, y), GAP + (255,))
            # joint disjoint : par endroits il s'ouvre sur deux pixels
            for x in range(rnd.randrange(0, 8), 16, rnd.randrange(5, 9)):
                if y + 1 < 16:
                    t.putpixel((x, y + 1), GAP_D + (255,))
                    if x + 1 < 16: t.putpixel((x + 1, y + 1), GAP_D + (255,))
            y += 1
        k += 1
    # une lame soulevée : un liseré clair qui accroche la lumière
    yl = 4 * (seed % 3) + 1
    for x in range(2 + seed % 4, 10 + seed % 4):
        t.putpixel((x % 16, yl), HI + (255,))
    return t

def gravier(seed):
    """Gravier clair : un lit de petits cailloux de tons variés, avec leurs ombres."""
    rnd = random.Random(100 + seed)
    t = Image.new('RGBA', (16, 16), (178, 170, 150, 255))
    for y in range(16):
        for x in range(16):
            if rnd.random() < 0.35:
                t.putpixel((x, y), (164, 156, 136, 255))
    tons = [(226, 220, 202), (208, 200, 180), (196, 186, 166), (232, 226, 214), (190, 178, 152)]
    for _ in range(30):
        x, y = rnd.randrange(16), rnd.randrange(16)
        c = rnd.choice(tons)
        t.putpixel((x, y), c + (255,))
        if rnd.random() < 0.55: t.putpixel(((x + 1) % 16, y), c + (255,))
        t.putpixel((x, (y + 1) % 16), (122, 114, 98, 255))  # ombre sous le caillou
    return t
F['grince'], F['grince2'] = grince(1), grince(2)
F['gravier'], F['gravier2'] = gravier(1), gravier(2)
# une note de musique (bruit couvert par la musique)
F['note'] = art([
    '',
    '.......oooo.....',
    '.......oWWoo....',
    '.......oWoWWo...',
    '.......oWooWWo..',
    '.......oWo.oWo..',
    '.......oWo..oo..',
    '.......oWo......',
    '.......oWo......',
    '...ooooWWo......',
    '..oWWWWWWo......',
    '.oWWWWWWWo......',
    '.oWWWWWWo.......',
    '..oWWWWo........',
    '...oooo.........',
], {'o': (40, 34, 52, 255), 'W': (250, 244, 226, 255)})

# --- assemblage ----------------------------------------------------------------
CELL, COLS = 18, 16
names = list(F.keys())
rows = (len(names) + COLS - 1) // COLS
H = 1
while H < rows * CELL: H *= 2
W = 512 if COLS * CELL > 256 else 256
atlas = Image.new('RGBA', (W, H), (0, 0, 0, 0))
frames = {}
for k, name in enumerate(names):
    cx, cy = k % COLS, k // COLS
    t = F[name]
    x0, y0 = cx * CELL + 1, cy * CELL + 1
    # extrusion des bords (évite les fuites entre cases de l'atlas)
    big = Image.new('RGBA', (18, 18), (0, 0, 0, 0))
    big.paste(t, (1, 1))
    big.paste(t.crop((0, 0, 16, 1)), (1, 0)); big.paste(t.crop((0, 15, 16, 16)), (1, 17))
    big.paste(t.crop((0, 0, 1, 16)), (0, 1)); big.paste(t.crop((15, 0, 16, 16)), (17, 1))
    for (sx, sy, dx, dy) in [(0, 0, 0, 0), (15, 0, 17, 0), (0, 15, 0, 17), (15, 15, 17, 17)]:
        big.putpixel((dx, dy), t.getpixel((sx, sy)))
    atlas.paste(big, (x0 - 1, y0 - 1))
    frames[name] = [cx, cy]
atlas.save(os.path.join(ROOT, 'assets', 'atlas.png'), optimize=True)
with open(os.path.join(ROOT, 'src', 'atlas.gen.js'), 'w') as f:
    f.write('// Généré par outils/atlas.py — ne pas modifier à la main.\n')
    f.write('export const ATLAS = { cell: %d, w: %d, h: %d, frames: {\n' % (CELL, W, H))
    for name in names:
        f.write("  %s: [%d, %d],\n" % (name, frames[name][0], frames[name][1]))
    f.write('} };\n')
print(len(names), 'images →', atlas.size)

if len(sys.argv) > 1:
    Z = 4
    pv = Image.new('RGBA', (COLS * (16 * Z + 4), rows * (16 * Z + 4)), (70, 70, 84, 255))
    for k, name in enumerate(names):
        t = F[name].resize((16 * Z, 16 * Z), Image.NEAREST)
        pv.paste(t, ((k % COLS) * (16 * Z + 4) + 2, (k // COLS) * (16 * Z + 4) + 2), t)
    pv.save(sys.argv[1])

# --- sons ----------------------------------------------------------------------
SFX = {
    'pas1': 'footstep02', 'pas2': 'footstep05', 'pas3': 'footstep08', 'porte_o': 'doorOpen_1', 'porte_g': 'doorOpen_2', 'porte_f': 'doorClose_4',
    'verrou': 'metalLatch', 'lampe': 'metalClick', 'butin': 'handleCoins', 'butin2': 'handleCoins2', 'objet': 'handleSmallLeather',
    'lancer': 'cloth1', 'caillou': 'bookPlace1', 'chute': 'dropLeather', 'saut': 'bookFlip2', 'porte_f2': 'doorClose_1', 'coup': 'chop', 'caisse': 'creak2', 'alerte': 'metalPot1', 'refus': 'beltHandle1',
}
os.makedirs(os.path.join(ROOT, 'assets', 'sfx'), exist_ok=True)
for name, src in SFX.items():
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(SRC, 'kenney-rpg-audio', src + '.ogg'),
                    '-ac', '1', '-ar', '44100', '-b:a', '64k', os.path.join(ROOT, 'assets', 'sfx', name + '.mp3')], check=True)
print(len(SFX), 'sons convertis')
