// Englische Fassung der Startwörter, nach Karten-ID.
// Neue Niveaus als eigene Datei anlegen (starter-en-a2.js usw.) und hier unten eintragen.
// Karten ohne englischen Eintrag bleiben auch in der englischen Oberfläche deutsch.

import { EN_A1_1 } from './starter-en-a1.js';
import { EN_A1_2 } from './starter-en-a1-2.js';

function toMap(rows) {
  const map = {};
  for (const [n, translations, exampleTranslation, note = ''] of rows) {
    map[`es-start-${String(n).padStart(3, '0')}`] = {
      translations: translations.split('|'),
      exampleTranslation,
      note,
    };
  }
  return map;
}

export const STARTER_EN = toMap([...EN_A1_1, ...EN_A1_2]);
