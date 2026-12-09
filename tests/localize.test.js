import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localizeCard } from '../js/localize.js';
import { STARTER_EN } from '../data/starter-en.js';
import { EN_A1_1 } from '../data/starter-en-a1.js';
import { EN_A1_2 } from '../data/starter-en-a1-2.js';
import { STARTER_CARDS } from '../data/starter-es.js';
import { checkAnswer } from '../js/answer-check.js';

const byId = new Map(STARTER_CARDS.map((c) => [c.id, c]));

test('localizeCard ersetzt nur Übersetzung, Beispiel-Übersetzung und Notiz', () => {
  const card = { id: 'x1', term: '(el) perro', translations: ['(der) Hund'], exampleTranslation: 'Hund', note: 'Notiz', level: 'A1' };
  const dicts = { en: { x1: { translations: ['dog'], exampleTranslation: 'Dog', note: '' } } };
  const en = localizeCard(card, 'en', dicts);
  assert.deepEqual(en.translations, ['dog']);
  assert.equal(en.exampleTranslation, 'Dog');
  assert.equal(en.note, '');
  assert.equal(en.term, '(el) perro');
  assert.equal(en.id, 'x1');
  assert.equal(en.shownLang, 'en');
  // Original bleibt unverändert
  assert.deepEqual(card.translations, ['(der) Hund']);
});

test('ohne Eintrag oder auf Deutsch bleibt die Karte, wie sie ist', () => {
  const card = { id: 'own-1', translations: ['Haus'] };
  assert.equal(localizeCard(card, 'en', { en: {} }), card);
  assert.equal(localizeCard(card, 'de', { en: { 'own-1': { translations: ['house'] } } }), card);
});

test('jedes A1-Wort hat eine englische Fassung', () => {
  const a1 = STARTER_CARDS.filter((c) => c.level === 'A1');
  assert.equal(a1.length, 500);
  const missing = a1.filter((c) => !STARTER_EN[c.id]).map((c) => c.id);
  assert.deepEqual(missing, []);
});

test('englische Einträge gehören zu echten Karten und kommen nur einmal vor', () => {
  const numbers = [...EN_A1_1, ...EN_A1_2].map((row) => row[0]);
  assert.equal(new Set(numbers).size, numbers.length, 'doppelte Nummer');
  for (const id of Object.keys(STARTER_EN)) assert.ok(byId.has(id), `${id} gibt es nicht`);
});

test('englische Einträge sind vollständig und ohne deutsche Reste', () => {
  for (const [id, entry] of Object.entries(STARTER_EN)) {
    assert.ok(entry.translations.length > 0 && entry.translations.every((s) => s.trim()), `${id}: Übersetzung fehlt`);
    // Beispielsatz da → Übersetzung auch da
    if (byId.get(id).example) assert.ok(entry.exampleTranslation.trim(), `${id}: Beispiel-Übersetzung fehlt`);
    const all = [...entry.translations, entry.exampleTranslation, entry.note].join(' ');
    assert.doesNotMatch(all, /\((der|die|das)\)|[äöüß]|weiblich/i, `${id}: deutscher Rest`);
  }
});

test('englische Antworten werden beim Lernen erkannt', () => {
  const en = (id) => localizeCard(byId.get(id), 'en', { en: STARTER_EN });
  assert.equal(checkAnswer('dog', en('es-start-477').translations).correct, true);
  assert.equal(checkAnswer('to eat', en('es-start-020').translations).correct, true);
  assert.equal(checkAnswer('eat', en('es-start-020').translations).correct, true);
  assert.equal(checkAnswer('thanks', en('es-start-002').translations).correct, true);
  assert.equal(checkAnswer('Hund', en('es-start-477').translations).correct, false);
});
