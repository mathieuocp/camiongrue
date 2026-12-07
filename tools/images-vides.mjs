// Crochet de chargement pour Node : les images importées par les modèles 3D (logos .webp, .png…)
// deviennent une chaîne vide. Utilisé par tools/narration-texts.mjs, qui lit les textes sans dessiner.
export async function load(url, context, next) {
  if (/\.(webp|png|jpe?g|svg)$/i.test(url)) return { format: 'module', source: 'export default "";', shortCircuit: true };
  return next(url, context);
}
