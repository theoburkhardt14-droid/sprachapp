// Startwortschatz Französisch, selbst geschrieben für diese App.
// A1 steht in starter-fr-a1-1.js bis -4.js, A2 in starter-fr-a2-1.js bis -4.js (je Thema).
//
// Schreibweise einer Zeile:
//   [Thema, Französisch, 'Deutsch|…', Beispielsatz mit {{Lücke}}, Beispiel Deutsch,
//    'Englisch|…', Beispiel Englisch, Notiz Deutsch, Notiz Englisch]
//   Teile in Klammern sind optional, z. B. "(le) livre" oder "(l')eau".
//   Die Lücke muss genau das Wort sein (ohne Artikel).
//
// Anders als bei Spanisch steht die englische Fassung gleich mit in der Zeile.
// Gespeichert wird die deutsche Karte, Englisch kommt über STARTER_FR_EN (siehe js/localize.js).
//
// Neue Wörter immer in einem NEUEN Block unten anhängen und STARTER_VERSION erhöhen.
// So bekommen bestehende Nutzer die neuen Wörter dazu, ohne dass sich IDs ändern.

import { TOPICS } from './topics.js';
import { FR_A1_1 } from './starter-fr-a1-1.js';
import { FR_A1_2 } from './starter-fr-a1-2.js';
import { FR_A1_3 } from './starter-fr-a1-3.js';
import { FR_A1_4 } from './starter-fr-a1-4.js';
import { FR_A2_1 } from './starter-fr-a2-1.js';
import { FR_A2_2 } from './starter-fr-a2-2.js';
import { FR_A2_3 } from './starter-fr-a2-3.js';
import { FR_A2_4 } from './starter-fr-a2-4.js';

export const STARTER_VERSION = 2;

export const STARTER_DECK = {
  id: 'fr-start',
  name: 'Startwortschatz Französisch',
  kind: 'starter',
  active: true,
  targetLang: 'fr',
  baseLang: 'de',
  topics: TOPICS.map((t) => t.id),
};

const CREATED = { 1: '2026-12-09', 2: '2026-12-10' };

const id = (n) => `fr-start-${String(n).padStart(3, '0')}`;

// Blöcke in fester Reihenfolge, IDs laufen fortlaufend weiter.
const BLOCKS = [
  // Version 1: 500 A1-Wörter (IDs 001–500)
  { rows: [...FR_A1_1, ...FR_A1_2, ...FR_A1_3, ...FR_A1_4], version: 1, level: 'A1' },
  // Version 2: 500 A2-Wörter (IDs 501–1000)
  { rows: [...FR_A2_1, ...FR_A2_2, ...FR_A2_3, ...FR_A2_4], version: 2, level: 'A2' },
];

const ALL_ROWS = [];
for (const block of BLOCKS) for (const row of block.rows) ALL_ROWS.push({ row, block });

export const STARTER_CARDS = ALL_ROWS.map(({ row, block }, i) => {
  const [topic, term, translations, example, exampleTranslation, , , note = ''] = row;
  return {
    id: id(i + 1),
    deckId: STARTER_DECK.id,
    term,
    alternatives: [],
    translations: translations.split('|'),
    example,
    exampleTranslation,
    note,
    topics: [topic],
    level: block.level,
    starterVersion: block.version,
    createdAt: CREATED[block.version],
  };
});

// Englische Fassung nach Karten-ID
export const STARTER_FR_EN = Object.fromEntries(
  ALL_ROWS.map(({ row }, i) => {
    const [, , , , , translations, exampleTranslation, , note = ''] = row;
    return [id(i + 1), { translations: translations.split('|'), exampleTranslation, note }];
  })
);

// Karten, die seit einer bestimmten Version neu dazugekommen sind
export function starterCardsSince(version) {
  return STARTER_CARDS.filter((c) => c.starterVersion > version);
}
