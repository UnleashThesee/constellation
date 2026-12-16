// Regroupe tout le jeu (code, Three.js, images, sons) dans un seul script classique : game.js.
// Aucun module ni requête réseau : index.html s'ouvre d'un double-clic (file://).
import { build } from 'esbuild';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const r = await build({
  entryPoints: [path.join(root, 'src/main.js')],
  outfile: path.join(root, 'game.js'),
  bundle: true, format: 'iife', minify: true, target: ['es2019'],
  loader: { '.png': 'dataurl', '.mp3': 'dataurl' },
  legalComments: 'none', metafile: true, logLevel: 'info',
});
const o = Object.values(r.metafile.outputs)[0];
console.log(`game.js : ${(o.bytes / 1024).toFixed(0)} Ko`);
