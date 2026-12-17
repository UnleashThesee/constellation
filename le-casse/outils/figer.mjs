// Fige les six casses de la campagne dans src/levels.js à partir du générateur.
// (Outil de mise au point : une fois figés, les plans de src/levels.js font foi.)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { genererNiveau } from '../src/generateur.js';
import { PROFILS } from '../src/contrat.js';
import { compileLevel } from '../src/engine.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const CHOIX = JSON.parse(fs.readFileSync(path.join(root, 'outils/campagne.json'), 'utf8'));

const q = (o) => JSON.stringify(o).replace(/"/g, '\'');
let out = '// Les six casses. Plans tirés du générateur pendant la mise au point (choisis au solveur), puis figés ici :\n// ce fichier fait foi, le générateur ne les reproduit plus.\nexport const LEVELS = [\n';
CHOIX.forEach((c, i) => {
  const def = genererNiveau(c.graine, { ...PROFILS[c.gabarit], ...(c.profil || {}) });
  compileLevel(def); // vérifie que le plan est valide
  const deco = { ...def.deco, ...(c.deco || {}) };
  out += `  {\n    id: ${i + 1},\n    nom: ${q(c.nom)}, lieu: ${q(c.lieu)},\n    deco: ${q(deco)},\n    butin: ${q(c.butin)},\n    map: [\n`;
  for (const r of def.map) out += `      ${q(r)},\n`;
  out += `    ],\n    rythme: ${q(def.rythme)}, tempo: ${def.tempo},\n    pulses: ${q(def.pulses)},\n    lamps: ${q(def.lamps)},\n    torch: ${q(def.torch)},\n    guards: {\n`;
  // un garde sans chiffre sur le plan n'existe pas (deux rondes tirées sur la même case) : on ne le recopie pas
  for (const [k, g] of Object.entries(def.guards)) if (def.map.some((r) => r.includes(k))) out += `      ${k}: ${q(g)},\n`;
  out += '    },\n  },\n';
});
out += '];\n';
fs.writeFileSync(path.join(root, 'src/levels.js'), out);
console.log('src/levels.js écrit :', CHOIX.map((c) => `${c.gabarit}/${c.graine}`).join(' '));
