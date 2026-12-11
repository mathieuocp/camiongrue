// Liste des phrases dites par la narration, avec leur clé d'enregistrement (assets/voix/<clé>.mp3).
// Sortie JSON : [{ key, text }]. Lu par tools/gen-voices.py (voir .github/workflows/narration.yml).
// Doit suivre les appels à speakPage() de src/main.js, src/explore.js et src/libre.js.
import { register } from 'node:module';
// les modèles 3D importent des images (logos) : Node les remplace par une chaîne vide
register('./images-vides.mjs', import.meta.url);
const { STEPS, WELCOME_VOICE, THEORY, SAFETY, ACCIDENTS, SIGNALS, QUIZ_INVITE, QUIZ_INVITE_PARTS, GOLDEN_RULES, PARTS, FREE_MSG, FREE_LOADS, hookedLoad, FREE_MISSIONS, SIGNAL_RULES, RADIO } = await import('../src/data.js');
const { partVoice } = await import('../src/explore.js');
const { tourTexts } = await import('../src/tour.js');
const { clean, forVoice, voiceKey } = await import('../src/voice-text.js');

// vignettes : une partie par point (src/main.js, slideVoice), puis la fin de page dite
const slide = (s) => [`${s.t}. ${s.d}`, ...s.p, 'Appuyez sur Suivant pour continuer.'];
const texts = [
  WELCOME_VOICE,
  ...STEPS.map((s) => s.voice),
  ...THEORY.flatMap(slide),
  ...SAFETY.flatMap(slide),
  ...ACCIDENTS.flatMap((c) => [`${c.title}. ${c.facts.join(' ')} ${c.q}`, `${c.e} ${c.lessons.join(' ')}`]),
  ...SIGNALS.map((g) => `${g.t}. ${g.d}`),
  ['Règles des signaux.', ...SIGNAL_RULES].join(' '),   // vignettes Règles et Radio de la section Signaux (showSignal)
  ['Guider par radio.', ...RADIO.rules].join(' '),
  QUIZ_INVITE,
  QUIZ_INVITE_PARTS,
  ...FREE_MISSIONS.flatMap((m) => [m.t, m.ok]),
  ...GOLDEN_RULES.map((g) => g.v),
  ...PARTS.map(partVoice),
  ...Object.values(FREE_MSG),
  ...FREE_LOADS.map(hookedLoad),
  ...tourTexts(),   // visite guidée de l'écran du simulateur
].filter(Boolean);

const seen = new Map();
for (const t of texts) {
  const key = voiceKey(t);
  if (!seen.has(key)) seen.set(key, { key, text: forVoice(clean(t)) });
}
process.stdout.write(JSON.stringify([...seen.values()], null, 1));
