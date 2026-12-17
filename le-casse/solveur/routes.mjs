// Routes de référence, exprimées comme des contraintes pour le solveur.
// Elles sont les mêmes pour tous les casses ; seule la « vedette » (la mécanique ajoutée par le niveau) change.
//   ghost  : ne jamais être repéré          alert : être repéré au moins une fois
//   forbid : natures d'action interdites    require : natures d'action obligatoires
//   autreSortie : finir par une autre sortie que celle de la meilleure solution any%

export const OUTILS = ['lamp', 'throw', 'ko', 'steal', 'push', 'pull', 'unlock'];

// mécanique ajoutée par chaque casse → nature(s) d'action qui la mettent en jeu
export const VEDETTE = {
  2: { nom: 'Lampiste — en jouant avec une lampe', kinds: ['lamp'] },
  3: { nom: 'Diversion — un caillou bien lancé', kinds: ['throw'] },
  4: { nom: 'Force — la fiole', kinds: ['ko'] },
  5: { nom: 'Serrurier — par la porte verrouillée', kinds: ['unlock'] },
  6: { nom: 'Déménageur — en déplaçant une caisse', kinds: ['push', 'pull'] },
};

export function routesDe(id) {
  const r = [
    { cle: 'culot', nom: 'Culot — se faire voir et prendre les gardes de vitesse', opts: { alert: true } },
    { cle: 'fantome', nom: 'Fantôme — sans jamais être repéré', opts: { ghost: true } },
    { cle: 'pur', nom: 'Mains nues — fantôme, sans aucun outil (ombres, portes et patience)', opts: { ghost: true, forbid: OUTILS } },
    { cle: 'sortie', nom: 'Autre issue — ressortir ailleurs', autreSortie: true, opts: {} },
  ];
  const v = VEDETTE[id];
  if (v) for (const k of v.kinds) r.push({ cle: 'vedette-' + k, nom: v.nom + (v.kinds.length > 1 ? (k === 'push' ? ' (poussée)' : ' (tirée)') : ''), opts: { require: [k] } });
  return r;
}

export function zone(L, spec) {
  const set = new Set();
  for (const r of [].concat(spec)) {
    const [x1, y1, x2, y2] = r.split(',').map(Number);
    for (let y = y1; y <= (y2 ?? y1); y++) for (let x = x1; x <= (x2 ?? x1); x++) set.add(y * L.w + x);
  }
  return set;
}
