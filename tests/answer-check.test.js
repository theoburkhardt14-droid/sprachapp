import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkAnswer,
  normalize,
  expandVariants,
  displayText,
  levenshtein,
  allowedTypos,
} from '../js/answer-check.js';

test('normalize: Groß/klein, Leerzeichen, Satzzeichen', () => {
  assert.equal(normalize('  ¿Qué  TAL? '), 'qué tal');
  assert.equal(normalize('¡Hola!'), 'hola');
});

test('expandVariants: optionale Klammerteile', () => {
  assert.deepEqual(expandVariants('(el) café').sort(), ['café', 'el café']);
  assert.deepEqual(expandVariants('Kaffee'), ['Kaffee']);
  assert.equal(expandVariants('(sich) (etwas) merken').length, 4);
  assert.equal(displayText('(der) Kaffee'), 'der Kaffee');
});

test('levenshtein und erlaubte Tippfehler', () => {
  assert.equal(levenshtein('casa', 'casa'), 0);
  assert.equal(levenshtein('casa', 'cassa'), 1);
  assert.equal(levenshtein('perro', 'pero'), 1);
  assert.equal(levenshtein('', 'abc'), 3);
  assert.equal(allowedTypos(3), 0);
  assert.equal(allowedTypos(4), 1);
  assert.equal(allowedTypos(8), 2);
});

test('exakt richtig, auch mit anderer Schreibung', () => {
  assert.equal(checkAnswer('casa', ['casa']).result, 'correct');
  assert.equal(checkAnswer('  CASA ', ['casa']).result, 'correct');
  assert.equal(checkAnswer('¿qué tal?', ['qué tal']).result, 'correct');
});

test('mehrere richtige Übersetzungen', () => {
  const r = checkAnswer('Gebäude', ['Haus', 'Gebäude']);
  assert.equal(r.result, 'correct');
  assert.equal(r.expected, 'Gebäude');
});

test('optionaler Artikel', () => {
  assert.equal(checkAnswer('Kaffee', ['(der) Kaffee']).result, 'correct');
  assert.equal(checkAnswer('der Kaffee', ['(der) Kaffee']).result, 'correct');
});

test('fehlende Akzente und ñ zählen als richtig, mit eigenem Ergebnis', () => {
  const r = checkAnswer('cafe', ['el café', 'café']);
  assert.equal(r.result, 'accent');
  assert.equal(r.correct, true);
  assert.equal(checkAnswer('ano', ['año']).result, 'accent');
  assert.equal(checkAnswer('Strasse', ['Straße']).result, 'accent'); // ss statt ß
  assert.equal(checkAnswer('Strasse', ['Straße'], { typoTolerance: false }).result, 'accent');
});

test('Tippfehler-Toleranz an: kleine Fehler werden verziehen', () => {
  assert.equal(checkAnswer('cassa', ['casa']).result, 'typo');
  assert.equal(checkAnswer('restaurnte', ['restaurante']).result, 'typo');
  assert.equal(checkAnswer('restaurnt', ['restaurante']).result, 'typo'); // 2 Fehler bei 11 Buchstaben
});

test('Tippfehler-Toleranz aus: Tippfehler sind falsch, Akzente weiterhin ok', () => {
  assert.equal(checkAnswer('cassa', ['casa'], { typoTolerance: false }).result, 'wrong');
  assert.equal(checkAnswer('cafe', ['café'], { typoTolerance: false }).result, 'accent');
});

test('kurze Wörter: kein Tippfehler erlaubt', () => {
  assert.equal(checkAnswer('su', ['tu']).result, 'wrong');
  assert.equal(checkAnswer('sí', ['no']).result, 'wrong');
});

test('falsche und leere Antworten', () => {
  const r = checkAnswer('perro', ['gato']);
  assert.equal(r.result, 'wrong');
  assert.equal(r.correct, false);
  assert.equal(r.expected, 'gato');
  assert.equal(checkAnswer('', ['gato']).result, 'wrong');
  assert.equal(checkAnswer('   ', ['gato']).result, 'wrong');
});

test('einzelner Text statt Liste und leere Lösungen', () => {
  assert.equal(checkAnswer('gato', 'gato').result, 'correct');
  assert.equal(checkAnswer('gato', ['', 'gato']).result, 'correct');
  assert.equal(checkAnswer('gato', []).result, 'wrong');
});

test('Französisch: Apostrophe zählen gleich, optionaler Artikel mit Apostroph', () => {
  assert.equal(normalize('L’eau'), "l'eau");
  assert.equal(normalize("l' eau"), "l'eau");
  assert.equal(checkAnswer("l'eau", ["(l')eau"]).correct, true);
  assert.equal(checkAnswer('l’eau', ["(l')eau"]).correct, true);
  assert.equal(checkAnswer('eau', ["(l')eau"]).correct, true);
  assert.equal(checkAnswer("j'ai", ["j'ai"]).correct, true);
});
