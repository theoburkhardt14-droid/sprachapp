// Englische Fassung der Grammatik-Lektionen, nach Lektions-ID.
// Je Niveau eine Datei (grammar-en-a1.js usw.). Die spanischen Sätze und Antworten
// stehen nur in grammar-es*.js, hier stehen Titel, Erklärung, Hinweise und Übersetzungen.
// Angewendet über localizeLesson in js/localize.js.

import { GRAMMAR_EN_A1 } from './grammar-en-a1.js';
import { GRAMMAR_EN_A2 } from './grammar-en-a2.js';
import { GRAMMAR_EN_B1 } from './grammar-en-b1.js';
import { GRAMMAR_EN_B2 } from './grammar-en-b2.js';
import { GRAMMAR_EN_FR_A1 } from './grammar-en-fr-a1.js';
import { GRAMMAR_EN_FR_A2 } from './grammar-en-fr-a2.js';

// Spanisch (es-…) und Französisch (fr-…) in einer Liste, die IDs unterscheiden sich durch die Sprache
export const GRAMMAR_EN = {
  ...GRAMMAR_EN_A1, ...GRAMMAR_EN_A2, ...GRAMMAR_EN_B1, ...GRAMMAR_EN_B2,
  ...GRAMMAR_EN_FR_A1, ...GRAMMAR_EN_FR_A2,
};
