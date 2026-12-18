// Travailleur du chantier (simulateur) : il ne marche jamais vers une charge suspendue.
// Défaut signalé par le propriétaire au chargeur sur roues (18 déc. 2026), à éviter dans les quatre formations :
// l'opérateur s'arrête le premier, la personne avance quand même jusqu'à la machine (ici : sous la charge), et la faute
// est comptée à l'opérateur. Ici, la règle « pieton » (libre.js) compte une faute si la charge suspendue est à moins
// de 3 m du travailleur, même immobile.
// Usage : npm run test:travailleur (Node seulement, sans navigateur).
const path = require('path');
const os = require('os');
const fs = require('fs');
const { buildSync } = require('esbuild');

const root = path.resolve(__dirname, '..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'travailleur-'));
const out = path.join(dir, 'chantier.cjs');
buildSync({ entryPoints: [path.join(root, 'src', 'chantier.js')], bundle: true, format: 'cjs', platform: 'node', outfile: out, loader: { '.webp': 'dataurl' }, logLevel: 'error' });
const { Walker, SITE, loadDist } = require(out);
const THREE = require('three');

let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);
const DT = 1 / 60;

// 1. Charge immobile, suspendue sur le trajet du travailleur vers le chauffeur : il s'arrête à plus de 3 m,
//    puis, toujours bloqué, il ressort de la zone (l'opérateur n'a pas à bouger).
{
  const W = new Walker(new THREE.Group());
  W.wait = 0; W.enter();
  const L = { x: -0.3, z: 6.0, w: 1.2, d: 0.9 };
  let dmin = 99, stopped = false, entered = false;
  for (let t = 0; t < 60; t += DT) {
    W.update(DT, L); dmin = Math.min(dmin, loadDist(L, W.x, W.z));
    if (W.blocked) stopped = true;
    if (W.mode === 'enter' && W.inZone()) entered = true;
  }
  if (!entered) fail('charge sur le trajet : le travailleur n\'est pas entré dans la zone (l\'exercice attend son entrée)');
  if (dmin < 3) fail(`charge sur le trajet : le travailleur passe à ${dmin.toFixed(2)} m de la charge`);
  else ok(`charge sur le trajet : le travailleur reste à ${dmin.toFixed(2)} m de la charge`);
  if (!stopped) fail('charge sur le trajet : le travailleur ne s\'est pas arrêté');
  if (W.mode !== 'out' || W.inZone()) fail(`charge sur le trajet : le travailleur n'est pas ressorti de la zone (mode ${W.mode})`);
  else ok('charge sur le trajet : le travailleur est ressorti de la zone');
}

// 1 b. Charge suspendue devant l'entrée, hors de la zone : il attend dehors, sans ressortir de son trajet.
{
  const W = new Walker(new THREE.Group());
  W.wait = 0; W.enter();
  const L = { x: -4, z: 12.6, w: 1.2, d: 0.9 };
  for (let t = 0; t < 30; t += DT) W.update(DT, L);
  if (W.mode !== 'enter' || W.inZone() || !W.blocked) fail(`charge devant l'entrée : le travailleur devrait attendre hors de la zone (mode ${W.mode})`);
  else ok('charge devant l\'entrée : le travailleur attend hors de la zone');
  for (let t = 0; t < 70; t += DT) W.update(DT, null);
  if (W.mode === 'out' && !W.inZone()) ok('charge partie : il entre, remet le bon et ressort');
  else fail(`charge partie : le travailleur n'a pas terminé (mode ${W.mode})`);
}

// 2. Charge loin du trajet : il va jusqu'au chauffeur, puis ressort.
{
  const W = new Walker(new THREE.Group());
  W.wait = 0; W.enter();
  const L = { x: 5, z: -5, w: 1.2, d: 0.9 };
  let handed = false;
  for (let t = 0; t < 60; t += DT) { W.update(DT, L); if (W.handing) handed = true; }
  if (!handed || W.mode !== 'out') fail(`charge loin : le travailleur ne remet pas le bon de livraison (mode ${W.mode})`);
  else ok('charge loin : le travailleur remet le bon de livraison au chauffeur, puis ressort');
}

fs.rmSync(dir, { recursive: true, force: true });
if (fails) { console.error(`${fails} échec(s)`); process.exit(1); }
console.log('Travailleur : tout est conforme.');
