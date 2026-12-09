// Englische Fassung der Startwörter, nach Karten-ID.
// Je Niveau zwei Dateien (starter-en-a1.js, starter-en-a1-2.js usw.), hier unten eingetragen.
// Karten ohne englischen Eintrag bleiben auch in der englischen Oberfläche deutsch.

import { EN_A1_1 } from './starter-en-a1.js';
import { EN_A1_2 } from './starter-en-a1-2.js';
import { EN_A2_1 } from './starter-en-a2.js';
import { EN_A2_2 } from './starter-en-a2-2.js';
import { EN_B1_1 } from './starter-en-b1.js';
import { EN_B1_2 } from './starter-en-b1-2.js';
import { EN_B2_1 } from './starter-en-b2.js';
import { EN_B2_2 } from './starter-en-b2-2.js';

// Alle Zeilen zusammen (die Tests prüfen damit doppelte Nummern).
export const STARTER_EN_ROWS = [
  ...EN_A1_1, ...EN_A1_2,
  ...EN_A2_1, ...EN_A2_2,
  ...EN_B1_1, ...EN_B1_2,
  ...EN_B2_1, ...EN_B2_2,
];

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

export const STARTER_EN = toMap(STARTER_EN_ROWS);
