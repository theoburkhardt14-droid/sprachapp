// Lernsprachen: Was gehört zu welcher Sprache?
//
// Jede Lernsprache bringt ihre Startliste, ihre Grammatik-Lektionen und ihre Stimme mit.
// Die App zeigt immer nur die Daten der gewählten Lernsprache (Einstellung targetLang),
// der Lernstand jeder Sprache bleibt getrennt (er hängt an den Karten- und Lektions-IDs).
//
// Neue Lernsprache: Startliste und Grammatik schreiben und hier eintragen.
// Diese Datei hat kein DOM und keine Datenbank.

import { STARTER_DECK as ES_DECK, STARTER_VERSION as ES_VERSION, starterCardsSince as esCardsSince } from '../data/starter-es.js';
import { GRAMMAR_LESSONS as ES_GRAMMAR } from '../data/grammar-es.js';
import { STARTER_DECK as FR_DECK, STARTER_VERSION as FR_VERSION, starterCardsSince as frCardsSince } from '../data/starter-fr.js';
import { GRAMMAR_LESSONS as FR_GRAMMAR } from '../data/grammar-fr.js';

export const TARGET_LANGS = [
  {
    code: 'es',
    name: 'Spanisch', // deutscher Name, Anzeige über t()
    flag: 'icons/flag-es.svg',
    deck: ES_DECK,
    version: ES_VERSION,
    cardsSince: esCardsSince,
    grammar: ES_GRAMMAR,
    // Artikel vor Nomen (für die alphabetische Sortierung)
    articles: /^(el|la|los|las) /,
    // Spanisch: Aussprache wählbar (Spanien oder Lateinamerika), Lautschrift vorhanden
    variants: true,
    ipa: true,
    voice: 'es-ES',
    sample: 'Hola, ¿qué tal? Me gusta aprender español.',
    welcome: '¡Bienvenido!',
    // Beispiele in den Hinweisen beim Anlegen einer Karte
    examples: { term: '(el) libro', short: 'libro', alt: '(la) computadora', sentence: 'Leo un {{libro}}.' },
  },
  {
    code: 'fr',
    name: 'Französisch',
    flag: 'icons/flag-fr.svg',
    deck: FR_DECK,
    version: FR_VERSION,
    cardsSince: frCardsSince,
    grammar: FR_GRAMMAR,
    articles: /^(le|la|les) |^l['’]/,
    // Französisch: eine Stimme (Frankreich), keine Lautschrift
    variants: false,
    ipa: false,
    voice: 'fr-FR',
    sample: "Bonjour, ça va ? J'aime apprendre le français.",
    welcome: 'Bienvenue !',
    examples: { term: '(le) livre', short: 'livre', alt: '(le) bouquin', sentence: 'Je lis un {{livre}}.' },
  },
];

export const DEFAULT_TARGET = 'es';

let current = DEFAULT_TARGET;

export function setTarget(code) {
  current = TARGET_LANGS.some((l) => l.code === code) ? code : DEFAULT_TARGET;
}

export function getTarget() {
  return current;
}

export function targetInfo(code = current) {
  return TARGET_LANGS.find((l) => l.code === code) ?? TARGET_LANGS[0];
}

// Stimme fürs Vorlesen: bei Spanisch die gewählte Aussprache, sonst die Stimme der Sprache
export function speechVariant(settings, code = current) {
  const info = targetInfo(code);
  return info.variants ? settings.pronunciation : info.voice;
}

// Nur die Daten der gewählten Lernsprache.
// Abzeichen sind mit der Sprache gespeichert ("fr|A1|sport") und kommen hier ohne sie heraus ("A1|sport").
export function dataForTarget(all, code = current) {
  const info = targetInfo(code);
  const decks = all.decks.filter((d) => (d.targetLang ?? DEFAULT_TARGET) === info.code);
  const deckIds = new Set(decks.map((d) => d.id));
  const cards = all.cards.filter((c) => deckIds.has(c.deckId));
  const cardIds = new Set(cards.map((c) => c.id));
  const lessonIds = new Set(info.grammar.map((l) => l.id));
  const prefix = `${info.code}|`;
  return {
    ...all,
    decks,
    cards,
    progress: all.progress.filter((p) => cardIds.has(p.cardId)),
    lessonProgress: (all.lessonProgress ?? []).filter((p) => lessonIds.has(p.lessonId)),
    badges: (all.badges ?? []).filter((b) => b.key.startsWith(prefix)).map((b) => ({ ...b, key: b.key.slice(prefix.length) })),
  };
}

// Schlüssel eines Abzeichens mit Sprache: ("fr", "A1|sport") → "fr|A1|sport"
export function badgeKeyFor(code, key) {
  return `${code}|${key}`;
}

// Ältere Abzeichen (vor Französisch) hatten keine Sprache: "A1|sport" → "es|A1|sport"
export function upgradeBadgeKey(key) {
  return key.split('|').length === 2 ? `es|${key}` : key;
}
