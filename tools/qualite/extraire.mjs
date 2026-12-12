// Extraction de tous les textes vus ou entendus par le participant (demande 152, docs/qualite/processus.md).
// Sortie JSON : [{ "id": "fichier:clé lisible", "texte": "…" }]. L'id dit où corriger.
// Usage : node tools/qualite/extraire.mjs > /tmp/textes.json ; python3 tools/qualite/analyse.py /tmp/textes.json
// Les données (src/data.js, tour, exercices) sont lues par import ; les chaînes rédigées des autres fichiers
// (src/main.js, src/libre.js…) et le texte visible de index.html, par lecture du code source.
// Les titres, libellés de bouton et étiquettes courts (moins de 4 mots) sont laissés de côté : la grille B1
// ne s'applique pas à eux, et ils fausseraient la longueur moyenne.
import { register } from 'node:module';
import { readFileSync } from 'node:fs';
register('../images-vides.mjs', import.meta.url);
const D = await import('../../src/data.js');
const { tourSteps } = await import('../../src/tour.js');
const { exercises } = await import('../../src/libre-ex.js');

const out = [];
const seen = new Set();
const add = (id, texte) => {
  if (!texte) return;
  const t = String(texte).replace(/\s+/g, ' ').trim();
  if (t.split(' ').length < 2 || seen.has(t)) return;
  seen.add(t);
  out.push({ id, texte: t });
};
const ponct = (s) => (/[.!?:…]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);

// ---------------------------------------------------------------- src/data.js
add('data:WELCOME_VOICE', D.WELCOME_VOICE);
for (const s of D.STEPS) {
  add(`data:STEPS.${s.tab}.lead`, s.lead);
  add(`data:STEPS.${s.tab}.voice`, s.voice);
}
for (const l of D.LEVELS.filter((x) => !x.hidden)) {
  add(`data:LEVELS.${l.id}.d`, l.d);
  add(`data:LEVELS.${l.id}.path`, l.path);
}
const fiche = (nom) => (s, i) => {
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
for (const g of D.SIGNALS) add(`data:SIGNALS.${g.id}`, `${ponct(g.t)} ${g.d}`);
D.SIGNAL_RULES.forEach((r, i) => add(`data:SIGNAL_RULES[${i}]`, r));
D.RADIO.rules.forEach((r, i) => add(`data:RADIO.rules[${i}]`, r));
D.RADIO.example.forEach(([k, r]) => add(`data:RADIO.example.${k}`, r));
for (const p of D.PARTS) {
  add(`data:PARTS.${p.id}.d`, `${ponct(p.n)} ${p.d}`);
  add(`data:PARTS.${p.id}.r`, p.r);
}
D.QUIZ.forEach((q, i) => {
  const k = `data:QUIZ[${i}] ${q.s}${q.r ? ' ' + q.r : ''}`;
  add(`${k} .q`, q.q);
  q.a.forEach((a, j) => { if (a.split(' ').length >= 3) add(`${k} .a${j}`, ponct(a)); });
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

// ---------------------------------------------------------------- visite guidée, exercices
for (const dev of ['kb', 'pad', 'touch']) {
  tourSteps(dev).forEach((st, i) => {
    add(`tour:${i} ${st.title} .text`, st.text);
    st.segs.forEach((s, j) => add(`tour:${i} ${st.title} .say${j}`, s.say));
  });
}
for (const ex of exercises(D.FREE_LOADS)) {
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
      if (s.split(' ').length < 4 || !/[.!?:]$|[a-zé]$/.test(s)) continue;
      if (/^(Error|Erreur interne)|querySelector|=>|function|\$\{|^M[\d.]|\dpx /.test(s)) continue;
      add(`${f}:${n + 1}`, s);
    }
  });
}

// ---------------------------------------------------------------- index.html : texte visible
{
  let h = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
  // tableau des touches (cg-keys) et listes déroulantes : libellés, pas des phrases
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

process.stdout.write(JSON.stringify(out, null, 1));
