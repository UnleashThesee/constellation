// Routes prévues, exprimées comme des contraintes pour le solveur :
//   forbid      : natures d'action interdites
//   require     : natures d'action obligatoires (au moins une fois)
//   forbidZone  : rectangles « x1,y1,x2,y2 » où le joueur ne doit jamais se tenir
//   requireZone : liste de zones ; le joueur doit passer par chacune

export function zone(L, spec) {
  const set = new Set();
  for (const r of [].concat(spec)) {
    const [x1, y1, x2, y2] = r.split(',').map(Number);
    for (let y = y1; y <= (y2 ?? y1); y++) for (let x = x1; x <= (x2 ?? x1); x++) set.add(y * L.w + x);
  }
  return set;
}

export const ROUTES = {
  1: [
    { nom: 'Chrono — par la boutique, dans le dos du veilleur', forbid: ['close'], forbidZone: ['1,1,3,3', '9,2,11,4'] },
    { nom: 'Ombre — par la réserve', forbid: ['close'], forbidZone: ['6,3,6,4', '9,2,11,4'] },
    { nom: 'Porte — par le couloir, en aveuglant la sentinelle', require: ['close'], forbidZone: ['6,3,6,4', '1,1,3,3'] },
  ],
  2: [
    { nom: 'Discrétion — au rythme de la sentinelle', forbid: ['lamp', 'close'] },
    { nom: 'Obscurité — éteindre la lampe du salon', forbid: ['close'], requireBump: ['14,2'], forbidBump: ['2,2'] },
    { nom: 'Diversion — éteindre la lampe de la chambre', forbid: ['close'], requireBump: ['2,2'], forbidBump: ['14,2'] },
  ],
  3: [
    { nom: 'Discrétion — par les rayonnages', forbid: ['lamp', 'throw'] },
    { nom: 'Diversion — le caillou', require: ['throw'], forbid: ['lamp'] },
    { nom: 'Diversion — la lampe du couloir', requireBump: ['13,5'], forbid: ['throw'] },
  ],
  4: [
    { nom: 'Discrétion — le tour complet, dans le flux de la ronde', forbid: ['lamp', 'throw', 'ko'] },
    { nom: 'Diversion — le caillou pour vider le poste de garde', require: ['throw'], forbid: ['ko'] },
    { nom: 'Force — la fiole sur la sentinelle, retour par le raccourci', require: ['ko'], forbid: ['throw'] },
  ],
  5: [
    { nom: 'Discrétion — la clé du bureau, au rythme du commis', forbid: ['lamp', 'throw', 'ko'] },
    { nom: 'Force — endormir le veilleur pour sa clé', require: ['ko'], forbid: ['throw', 'lamp'], forbidZone: ['1,8,3,9'] },
    { nom: 'Obscurité — la porte de service, lampe éteinte', requireBump: ['15,2'], forbid: ['ko', 'throw', 'unlock'] },
  ],
  6: [
    { nom: 'Discrétion — la clé de la salle des gardes', forbid: ['ko', 'throw', 'push'] },
    { nom: 'Caisse — avancer à couvert dans le couloir', require: ['push'], forbid: ['ko', 'throw', 'unlock'] },
    { nom: 'Diversion — les cailloux pour faire quitter son poste à la sentinelle', require: ['throw'], forbid: ['ko', 'push', 'unlock'] },
    { nom: 'Force — la fiole sur la sentinelle du couloir', require: ['ko'], forbid: ['push', 'throw', 'unlock'] },
  ],
};
