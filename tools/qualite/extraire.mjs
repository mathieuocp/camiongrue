// Extraction de tous les textes vus ou entendus par le participant (demande 152, docs/qualite/processus.md).
// Sortie JSON : [{ "id": "fichier:clé lisible", "texte": "…" }]. L'id dit où corriger.
// Usage : node tools/qualite/extraire.mjs > /tmp/textes.json ; python3 tools/qualite/analyse.py /tmp/textes.json
// Les données (src/data.js, tour, exercices) sont lues par import ; les chaînes rédigées des autres fichiers
// (src/main.js, src/libre.js…) et le texte visible de index.html, par lecture du code source.
// Les titres, libellés de bouton et étiquettes courts (moins de 4 mots) ne sont pas mesurés : la grille B1
// ne s'applique pas à eux, et ils fausseraient la longueur moyenne. Ils sont quand même extraits (COURSE_TITLE,
// STEPS.goal et head, mots des vignettes w, cellules des tableaux d'index.html, <title>) et vérifiés : terminologie
// des décisions communes (D3, D8, D10, D11, D12) sur tous les textes. Avertissements sur la sortie d'erreur.
//   node tools/qualite/extraire.mjs              → textes mesurés (pour analyse.py)
//   node tools/qualite/extraire.mjs --libelles   → libellés seulement (titres, étiquettes, cellules courtes)
//   node tools/qualite/extraire.mjs --tout       → les deux
import { register } from 'node:module';
import { readFileSync } from 'node:fs';
register('../images-vides.mjs', import.meta.url);
const D = await import('../../src/data.js');
const { tourSteps } = await import('../../src/tour.js');
const { exercises } = await import('../../src/libre-ex.js');

const out = [], libelles = [];
const seen = new Set(), seenL = new Set();
const add = (id, texte) => {
  if (!texte) return;
  const t = String(texte).replace(/\s+/g, ' ').trim();
  if (t.split(' ').length < 2 || seen.has(t)) return;
  seen.add(t);
  out.push({ id, texte: t });
};
// libellé (titre, étiquette, cellule courte) : extrait et vérifié, pas mesuré
const lib = (id, texte) => {
  if (!texte) return;
  const t = String(texte).replace(/\s+/g, ' ').trim();
  if (!t || seenL.has(id + t)) return;
  seenL.add(id + t);
  libelles.push({ id, texte: t });
};
const ponct = (s) => (/[.!?:…]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);

// ---------------------------------------------------------------- src/data.js
lib('data:COURSE_TITLE', D.COURSE_TITLE);
add('data:WELCOME_VOICE', D.WELCOME_VOICE);
for (const s of D.STEPS) {
  lib(`data:STEPS.${s.tab}.title`, s.title);
  lib(`data:STEPS.${s.tab}.goal`, s.goal);
  lib(`data:STEPS.${s.tab}.head`, s.head);
  add(`data:STEPS.${s.tab}.lead`, s.lead);
  add(`data:STEPS.${s.tab}.voice`, s.voice);
}
for (const l of D.LEVELS.filter((x) => !x.hidden)) {
  add(`data:LEVELS.${l.id}.d`, l.d);
  add(`data:LEVELS.${l.id}.path`, l.path);
}
const fiche = (nom) => (s, i) => {
  lib(`data:${nom}[${i}] .t`, s.t);
  lib(`data:${nom}[${i}] .w`, s.w);
  add(`data:${nom}[${i}] ${s.t} .d`, `${ponct(s.t)} ${s.d}`);
  s.p.forEach((p, j) => add(`data:${nom}[${i}] ${s.t} .p${j}`, p));
  add(`data:${nom}[${i}] ${s.t} .img`, s.img);
};
D.THEORY.forEach(fiche('THEORY'));
D.SAFETY.forEach(fiche('SAFETY'));
add('data:LOAD_CHART.note', D.LOAD_CHART.note);
for (const c of D.ACCIDENTS) {
  add(`data:ACCIDENTS.${c.id}.facts`, `${ponct(c.title)} ${c.facts.join(' ')}`);
  add(`data:ACCIDENTS.${c.id}.q`, c.q);
  c.a.forEach((a, j) => add(`data:ACCIDENTS.${c.id}.a${j}`, ponct(a)));
  add(`data:ACCIDENTS.${c.id}.e`, c.e);
  add(`data:ACCIDENTS.${c.id}.lessons`, c.lessons.join(' '));
}
for (const g of D.SIGNALS) lib(`data:SIGNALS.${g.id}.t`, g.t);
for (const g of D.SIGNALS) add(`data:SIGNALS.${g.id}`, `${ponct(g.t)} ${g.d}`);
D.SIGNAL_RULES.forEach((r, i) => add(`data:SIGNAL_RULES[${i}]`, r));
D.RADIO.rules.forEach((r, i) => add(`data:RADIO.rules[${i}]`, r));
D.RADIO.example.forEach(([k, r]) => add(`data:RADIO.example.${k}`, r));
for (const p of D.PARTS) {
  lib(`data:PARTS.${p.id}.n`, p.n);
  add(`data:PARTS.${p.id}.d`, `${ponct(p.n)} ${p.d}`);
  add(`data:PARTS.${p.id}.r`, p.r);
}
const titreDe = (r) => { const s = [...D.THEORY, ...D.SAFETY].find((x) => (x.id || x.t) === r); return s ? s.t : r; };
D.QUIZ.forEach((q, i) => {
  const k = `data:QUIZ[${i}] ${q.s}${q.r ? ' ' + titreDe(q.r) : ''}`;
  add(`${k} .q`, q.q);
  q.a.forEach((a, j) => { if (a.split(' ').length >= 3) add(`${k} .a${j}`, ponct(a)); else lib(`${k} .a${j}`, a); });
  add(`${k} .e`, q.e);
});
add('data:QUIZ_INVITE', D.QUIZ_INVITE);
add('data:QUIZ_INVITE_PARTS', D.QUIZ_INVITE_PARTS);
D.GOLDEN_RULES.forEach((g, i) => add(`data:GOLDEN_RULES[${i}]`, ponct(g.r)));
D.READY.forEach((r, i) => add(`data:READY[${i}]`, r.s));
D.NEXT_PATH.forEach((n) => add(`data:NEXT_PATH.${n.t}`, n.d));
for (const [k, f] of Object.entries(D.FREE_FAULTS)) { add(`data:FREE_FAULTS.${k}.t`, f.t); add(`data:FREE_FAULTS.${k}.m`, f.m); }
add('data:HOOK_LIFT', D.HOOK_LIFT);
for (const [k, m] of Object.entries(D.FREE_MSG)) add(`data:FREE_MSG.${k}`, m);
for (const m of D.FREE_MISSIONS) { add(`data:FREE_MISSIONS.${m.id}.t`, m.t); add(`data:FREE_MISSIONS.${m.id}.ok`, m.ok); }
for (const [k, l] of Object.entries(D.FREE_LEVELS)) add(`data:FREE_LEVELS.${k}.d`, l.d);
for (const k of ['INSPECT_TOUR']) (D[k] || []).forEach((t, i) => add(`data:${k}[${i}]`, t));
for (const k of ['INSPECT_END']) add(`data:${k}`, D[k]);
for (const [k, t] of Object.entries(D.PLACEMENT_VOICE || {})) add(`data:PLACEMENT_VOICE.${k}`, t);

// ---------------------------------------------------------------- visite guidée, exercices
for (const dev of ['kb', 'pad', 'touch']) {
  tourSteps(dev).forEach((st, i) => {
    add(`tour:${i} ${st.title} .text`, st.text);
    st.segs.forEach((s, j) => add(`tour:${i} ${st.title} .say${j}`, s.say));
  });
}
for (const ex of exercises(D.FREE_LOADS)) {
  lib(`libre-ex:${ex.id}.t`, ex.t);
  add(`libre-ex:${ex.id}.d`, `${ponct(ex.t)} ${ex.d}`);
  ex.steps.forEach((s, j) => add(`libre-ex:${ex.id}.steps[${j}]`, s.text));
}

// ---------------------------------------------------------------- chaînes rédigées du code (lecture du source)
// Une chaîne littérale est retenue si elle ressemble à une phrase : majuscule (ou ✔ ✖ ⚠) au début, au moins 4 mots,
// une ponctuation finale. Les balises sont retirées, les ${…} remplacés par « X ».
const SRC = ['main.js', 'libre.js', 'explore.js', 'phone-ui.js', 'libre-etat.js', 'libre-cam.js', 'tour.js'];
const lit = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g;
for (const f of SRC) {
  const src = readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8');
  const lignes = src.split('\n');
  lignes.forEach((ligne, n) => {
    if (/^\s*\/\//.test(ligne)) return;
    for (const m of ligne.matchAll(lit)) {
      let s = (m[1] ?? m[2] ?? m[3] ?? '').replace(/\\'/g, "'").replace(/\\n/g, ' ');
      if (/<svg|<path|viewBox|stroke=|d="M/.test(s)) {
        // garder seulement le texte entre balises
        s = s.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
      }
      s = s.replace(/\$\{[^}]*\}/g, 'X').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
      // plusieurs phrases séparées par des balises : on garde le tout
      if (!/^[«A-ZÀ-ÖØ-Þ✔✖⚠]/.test(s)) continue;
      if (s.split(' ').length < 4 || !/[.!?:]$|[a-zé]$/.test(s)) { if (/^[A-ZÀ-Ö][a-zà-ÿ’' ]{2,40}$/.test(s)) lib(`${f}:${n + 1}`, s); continue; }
      if (/^(Error|Erreur interne)|querySelector|=>|function|\$\{|^M[\d.]|\dpx /.test(s)) continue;
      add(`${f}:${n + 1}`, s);
    }
  });
}

// ---------------------------------------------------------------- index.html : texte visible
{
  let h = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
  const ligneDe = (src, i) => src.slice(0, i).split('\n').length;
  // <title> et description : libellés
  for (const m of h.matchAll(/<title>([^<]*)<\/title>|<meta name="description" content="([^"]*)"/g)) lib(`index.html:${ligneDe(h, m.index)}`, m[1] ?? m[2]);
  // tableaux (dont celui des touches, cg-keys) : chaque cellule courte est un libellé
  for (const m of h.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)) {
    const c = m[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    if (c && c.split(' ').length < 4) lib(`index.html:${ligneDe(h, m.index)} td`, c);
  }
  // tableau des touches et listes déroulantes : libellés, pas des phrases (lus ci-dessus)
  h = h.replace(/<table class="rules-table cg-keys">[\s\S]*?<\/table>/, '').replace(/<select[\s\S]*?<\/select>/g, '');
  h = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<head>[\s\S]*?<\/head>/, '');
  const lignes = h.split('\n');
  // blocs de texte : <p>, <li>, <td>, <label>, <summary>, attributs title
  const re = /<(p|li|td|label|h2|h3)\b[^>]*>([\s\S]*?)<\/\1>|title="([^"]+)"/g;
  let m;
  while ((m = re.exec(h))) {
    const n = h.slice(0, m.index).split('\n').length;
    const s = (m[2] ?? m[3] ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    if (s.split(' ').length < 4) continue;
    add(`index.html:${n}${m[3] ? ' title' : ''}`, s);
  }
  void lignes;
}

// ---------------------------------------------------------------- terminologie des décisions communes
const INTERDITS = [
  [/op[ée]ration s[ée]curitaire/i, 'D10 : « Utilisation sécuritaire »'],
  [/op[ée]rateur(?!\s+du fabricant)(?<!manuel de l'op[ée]rateur)/i, 'D11 : « grutier » (sauf fait cité de la CNESST, « manuel de l’opérateur »)'],
  [/cam[ée]raman/i, 'D12 : « Vue cinéma »'],
  [/pi[èe]ces? (essentielle|principale)s?|\bessentielles?\b/i, 'D8 : « pièces clés »'],
];
for (const { id, texte } of [...out, ...libelles]) {
  for (const [re, regle] of INTERDITS) if (re.test(texte) && !/manuel de l.op[ée]rateur/i.test(texte)) process.stderr.write(`TERME ${regle} — ${id} : ${texte.slice(0, 90)}\n`);
}
const arg = process.argv[2];
process.stdout.write(JSON.stringify(arg === '--libelles' ? libelles : arg === '--tout' ? [...out, ...libelles] : out, null, 1));
