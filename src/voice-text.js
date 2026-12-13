// Texte de narration : nettoyage, prononciation et clé de l'enregistrement préenregistré.
// Partagé par l'application (lecture) et par tools/narration-texts.mjs (génération des MP3) :
// une même phrase donne toujours la même clé, donc le même fichier assets/voix/<clé>.mp3.

// Texte lisible : sans emojis ni symboles décoratifs
export function clean(t) {
  // {S}, {ROT}… : commande affichée à l'écran (touche, bouton de la manette), pas dite par la voix
  return String(t || '').replace(/\s*\{\w+\}/g, '').replace(/\(\s*,\s*\)/g, '').replace(/\*\*/g, '').replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, '')
    .replace(/≈/g, 'environ').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
}

// Pour la synthèse : unités en toutes lettres, MAJUSCULES d'insistance en minuscules
export function forVoice(t) {
  return t
    // références de loi et de norme entre parenthèses : affichées à l'écran, pas dites par la voix
    .replace(/\s*\((?:RSST|LSST|CSTC|CSA|ASME|CCQ|Code criminel|art\.|article|section)[^)]*\)/gi, '')
    // « plus » de comparaison (plus votre charge…, plus le chariot…, plus haut) se dit « plu » : la voix disait « pluss »
    .replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g, '$1lu ')
    .replace(/(\d)\s*km\/h/g, '$1 kilomètres-heure')
    .replace(/(\d)\s*m\/s²/g, '$1 mètres par seconde carrée')
    // unités du camion-grue (tension, force, pression du sol, masse en tonnes), en toutes lettres
    .replace(/(\d)\s*N\/cm²/g, '$1 newtons par centimètre carré')
    .replace(/(\d)\s*cm²/g, '$1 centimètres carrés')
    .replace(/(\d)\s*kN(?![\wÀ-ÿ])/g, '$1 kilonewtons')
    .replace(/(\d)\s*N(?![\wÀ-ÿ\/])/g, '$1 newtons')
    .replace(/(\d)\s*°/g, '$1 degrés')
    .replace(/\s×\s/g, ' sur ')
    .replace(/(\d)\s*V(?![\wÀ-ÿ])/g, '$1 volts')
    .replace(/(\d)\s*t(?![\wÀ-ÿ'’])/g, '$1 tonnes')
    .replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g, (x, d, u) => `${d} ${{ kg: 'kilos', cm: 'centimètres', mm: 'millimètres', m: 'mètres' }[u]}`)
    // sigles dits lettre par lettre (la voix disait « CNES » et lisait « asme » comme un mot) ; le E se dit « e », jamais « é » (demande 235)
    .replace(/\bCNESST\b/g, 'cé-ène-euh-esse-esse-té').replace(/\bCCQ\b/g, 'cé-cé-ku').replace(/\bASME\b/g, 'a-esse-ème-e')
    .replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g, (w) => (/^(RSST|LSST|CSTC|CSA|CCQ|ÉPI|SIMDUT|CNESST)$/.test(w) ? w : w.toLowerCase()))
    // numéro d'urgence : « neuf-un-un » (usage québécois à l'oral)
    .replace(/\b911\b/g, 'neuf-un-un')
    .replace(/…/g, '.');
}

// Clé stable (FNV-1a 32 bits) de la phrase telle qu'elle est DITE (texte nettoyé puis adapté à la voix) :
// si la façon de dire une phrase change, sa clé change et son enregistrement est refait.
export function voiceKey(t) {
  const s = forVoice(clean(t));
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
