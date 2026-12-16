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
import { readFileSync, readdirSync } from 'node:fs';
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
  add(`data:STEPS.${s.tab}.obj`, s.obj);
  add(`data:STEPS.${s.tab}.voice`, s.voice);
}
for (const l of D.LEVELS) {
  lib(`data:LEVELS.${l.id}.t`, l.t);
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
  lib(`data:ACCIDENTS.${c.id}.ref`, c.ref);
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
// Tous les fichiers de src/ (sauf ceux lus par import ci-dessus). Un petit lecteur saute les commentaires et
// les expressions régulières, garde chaque chaîne littérale, la coupe aux balises et aux ${…}. Un morceau qui
// ressemble à une phrase (majuscule, ✔ ✖ ⚠ ou « au début, au moins 4 mots, ponctuation finale) est mesuré ;
// tout autre morceau rédigé (libellé, infobulle, étiquette de schéma) est extrait comme libellé.
const PAR_IMPORT = new Set(['data.js', 'tour.js', 'libre-ex.js', 'voice-text.js']);   // lus par import ; voice-text : règles de prononciation, rien d'affiché
function litterales(src) {
  const out = []; let i = 0, ligne = 1; const n = src.length;
  let prev = '';   // dernier caractère significatif (pour distinguer / division de / regex)
  while (i < n) {
    const c = src[i];
    if (c === '\n') { ligne++; i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const j = src.indexOf('*/', i + 2); ligne += (src.slice(i, j).match(/\n/g) || []).length; i = j + 2; continue; }
    if (c === '/' && /[(,=:[!&|?{};+\-*%<>~^]|^$|return$/.test(prev)) {   // expression régulière
      i++; let cls = false;
      while (i < n && (cls || src[i] !== '/')) { if (src[i] === '\\') i++; else if (src[i] === '[') cls = true; else if (src[i] === ']') cls = false; else if (src[i] === '\n') break; i++; }
      i++; prev = 'x'; continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      const l0 = ligne; let j = i + 1, txt = '', prof = 0; const morceaux = [];
      while (j < n) {
        const d = src[j];
        if (d === '\\') { txt += src[j + 1] === 'n' ? ' ' : src[j + 1]; j += 2; continue; }
        if (d === '\n') ligne++;
        if (c === '`' && d === '$' && src[j + 1] === '{') {   // ${ … } : coupe, puis lit les chaînes de l'expression
          morceaux.push(txt); txt = ''; let k = j + 2; prof = 1;
          while (k < n && prof) { if (src[k] === '{') prof++; else if (src[k] === '}') prof--; k++; }
          for (const x of litterales(src.slice(j + 2, k - 1))) out.push({ ligne: ligne + x.ligne - 1, s: x.s });
          j = k; continue;
        }
        if (d === c) break;
        txt += d; j++;
      }
      morceaux.push(txt);
      for (const m of morceaux) {
        for (const p of m.split(/<[^>]+>/)) out.push({ ligne: l0, s: p });
        // attributs lus par le participant (infobulle, lecteur d'écran)
        for (const a of m.matchAll(/(?:title|aria-label|alt|placeholder)="([^"]+)"/g)) out.push({ ligne: l0, s: a[1] });
      }
      i = j + 1; prev = 'x'; continue;
    }
    if (!/\s/.test(c)) prev = /[\w$]/.test(c) ? (/return$/.test(src.slice(Math.max(0, i - 5), i + 1)) ? 'return' : 'x') : c;
    i++;
  }
  return out;
}
const CODE = /^[\w.#\[\]=:>~ -]*$|function|=>|\bvar\b|\bconst\b|\dpx\b|rgba?\(|querySelector|\.js\b|https?:\/\/|^[a-z-]+( [a-z-]+)*$|^[MLHVCZmlhvcz0-9 .,-]+$/;
for (const f of readdirSync(new URL('../../src/', import.meta.url)).filter((x) => x.endsWith('.js') && !PAR_IMPORT.has(x)).sort()) {
  const src = readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8');
  for (const { ligne, s: brut } of litterales(src)) {
    const s = brut.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
    if (s.length < 4 || !/[a-zà-ÿ]{2}/.test(s) || CODE.test(s)) continue;
    if (/^(Error|Erreur interne)|querySelector|^#|^\.|^data-|^[a-z]+:[a-z]/.test(s)) continue;
    if (/="|[<>]|^["'\/),:;$%&|]|\\[dbws]|\(\?|^\(|sans-serif|^\d+(\.\d+)?"/.test(s)) continue;   // fragments de balises, de CSS ou d'expressions régulières
    const mots = s.split(' ').length;
    if (mots >= 4 && /^[«A-ZÀ-ÖØ-Þ✔✖⚠↺]/.test(s) && /[.!?:»…]$/.test(s)) add(`${f}:${ligne}`, s);
    else if (/^[«A-ZÀ-ÖØ-Þ✔✖⚠↺(0-9]/.test(s) || mots >= 3) lib(`${f}:${ligne}`, s);
  }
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
  // tout autre texte visible (nœuds de texte, options, infobulles, textes de remplacement) : libellés
  {
    const sans = h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, (x) => '\n'.repeat((x.match(/\n/g) || []).length));
    for (const m of sans.matchAll(/>([^<>]+)<|(?:title|aria-label|placeholder|alt)="([^"]+)"/g)) {
      const t = (m[1] ?? m[2]).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
      if (t.length >= 4 && /[a-zà-ÿ]{2}/.test(t)) lib(`index.html:${ligneDe(sans, m.index)}`, t);
    }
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
