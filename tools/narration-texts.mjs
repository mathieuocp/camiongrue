// Liste des phrases dites par la narration, avec leur clé d'enregistrement (assets/voix/<clé>.mp3).
// Sortie JSON : [{ key, text }]. Lu par tools/gen-voices.py (voir .github/workflows/narration.yml).
// Doit suivre TOUS les appels de la voix (décision D14) : speakPage() de src/main.js, src/explore.js et src/libre.js,
// msg(texte, true) de src/libre.js (lu par speakPage), la visite guidée (src/tour.js) et la démonstration (src/pilote.js).
import { register } from 'node:module';
// les modèles 3D importent des images (logos) : Node les remplace par une chaîne vide
register('./images-vides.mjs', import.meta.url);
const { STEPS, WELCOME_VOICE, VOICE_TEST, THEORY, SAFETY, ACCIDENTS, SIGNALS, QUIZ_INVITE, QUIZ_INVITE_PARTS, GOLDEN_RULES, PARTS, FREE_MSG, FREE_LOADS, hookedLoad, FREE_MISSIONS, SIGNAL_RULES, RADIO,
  FREE_FAULTS, PLACEMENT_VOICE, exerciseEndVoice } = await import('../src/data.js');
const { exercises } = await import('../src/libre-ex.js');
const { partVoice, touchVoice } = await import('../src/explore.js');
const { tourTexts } = await import('../src/tour.js');
const { pilotTexts } = await import('../src/pilote.js');
const { filmTexts } = await import('../src/films.js');
const { clean, forVoice, voiceKey } = await import('../src/voice-text.js');

// texte lu d'une consigne du simulateur : même transformation que FreeCrane.keyText(t, false) (src/libre.js)
const said = (t) => String(t).replace(/\s*\{(\w+)\}/g, '').replace(/\s+([.,])/g, '$1').replace(/ : :/g, ' :');
const EX = exercises(FREE_LOADS);

// vignettes : une partie par point (src/main.js, slideVoice), puis la fin de page dite
const slide = (s) => [`${s.t}. ${s.d}`, ...s.p, ...(s.r ? [s.r] : []), 'Appuyez sur Suivant pour continuer.'];
const texts = [
  WELCOME_VOICE,
  VOICE_TEST,
  ...STEPS.map((s) => s.voice),
  ...THEORY.flatMap(slide),
  ...SAFETY.flatMap(slide),
  ...ACCIDENTS.flatMap((c) => [`${c.title}. ${c.facts.join(' ')} ${c.q}`, c.q, `${c.e} ${c.lessons.join(' ')}`]),   // c.q seule : retour à la question
  ...SIGNALS.map((g) => `${g.t}. ${g.d}`),
  ['Règles des signaux.', ...SIGNAL_RULES].join(' '),   // vignettes Règles et Radio de la section Signaux (showSignal)
  ['Guider par radio.', ...RADIO.rules].join(' '),
  QUIZ_INVITE,
  QUIZ_INVITE_PARTS,
  ...FREE_MISSIONS.flatMap((m) => [m.t, m.ok]),
  ...GOLDEN_RULES.map((g) => g.v),
  ...PARTS.map(partVoice),
  ...PARTS.filter((p) => p.s && p.id !== 'camion').map(touchVoice),   // quiz 3D « Trouver la pièce » (même liste que startQuiz)
  ...Object.values(FREE_MSG).map(said),
  ...FREE_LOADS.map((L) => said(hookedLoad(L))),
  ...Object.values(FREE_FAULTS).map((f) => f.m && said(f.m)),   // msg(F.m, true)
  PLACEMENT_VOICE.ok, PLACEMENT_VOICE.todo,                     // résultat du test de placement
  ...EX.flatMap((ex) => [`${ex.t}. ${ex.d}`, ...ex.steps.map((st) => said(st.text))]),   // exercices notés
  exerciseEndVoice(true), exerciseEndVoice(false),              // fin d'un défi (sans score ni verdict)
  ...tourTexts(),   // visite guidée de l'écran du simulateur
  ...pilotTexts(),  // démonstration d'une mission (src/pilote.js)
  ...filmTexts(),   // films de prévention (src/films.js)
].filter(Boolean);

const seen = new Map();
for (const t of texts) {
  const key = voiceKey(t);
  if (!seen.has(key)) seen.set(key, { key, text: forVoice(clean(t)) });
}
process.stdout.write(JSON.stringify([...seen.values()], null, 1));
