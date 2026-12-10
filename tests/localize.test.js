import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localizeCard, localizeLesson } from '../js/localize.js';
import { GRAMMAR_EN } from '../data/grammar-en.js';
import { GRAMMAR_LESSONS as ES_GRAMMAR } from '../data/grammar-es.js';
import { GRAMMAR_LESSONS as FR_GRAMMAR } from '../data/grammar-fr.js';

const GRAMMAR_LESSONS = [...ES_GRAMMAR, ...FR_GRAMMAR];
import { STARTER_EN, STARTER_EN_ROWS } from '../data/starter-en.js';
import { STARTER_CARDS } from '../data/starter-es.js';
import { STARTER_CARDS as FR_CARDS } from '../data/starter-fr.js';
import { checkAnswer } from '../js/answer-check.js';

const byId = new Map([...STARTER_CARDS, ...FR_CARDS].map((c) => [c.id, c]));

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

for (const level of ['A1', 'A2', 'B1', 'B2']) {
  test(`jedes ${level}-Wort hat eine englische Fassung`, () => {
    const cards = STARTER_CARDS.filter((c) => c.level === level);
    assert.equal(cards.length, 500);
    const missing = cards.filter((c) => !STARTER_EN[c.id]).map((c) => c.id);
    assert.deepEqual(missing, []);
  });
}

test('englische Einträge gehören zu echten Karten und kommen nur einmal vor', () => {
  const numbers = STARTER_EN_ROWS.map((row) => row[0]);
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
    // Apostrophe lassen sich auf dem Handy schlecht tippen
    assert.doesNotMatch(entry.translations.join(' '), /['’]/, `${id}: Apostroph in Übersetzung`);
  }
});

test('englische Antworten werden beim Lernen erkannt', () => {
  const en = (id) => localizeCard(byId.get(id), 'en', { en: STARTER_EN });
  assert.equal(checkAnswer('dog', en('es-start-477').translations).correct, true);
  assert.equal(checkAnswer('to eat', en('es-start-020').translations).correct, true);
  assert.equal(checkAnswer('eat', en('es-start-020').translations).correct, true);
  assert.equal(checkAnswer('thanks', en('es-start-002').translations).correct, true);
  assert.equal(checkAnswer('Hund', en('es-start-477').translations).correct, false);
  // je ein Beispiel aus A2, B1 und B2
  assert.equal(checkAnswer('key', en('es-start-101').translations).correct, true);
  assert.equal(checkAnswer('to get used to', en('es-start-206').translations).correct, true);
  assert.equal(checkAnswer('however', en('es-start-305').translations).correct, true);
});

// ---------- Grammatik ----------

test('localizeLesson ersetzt Erklärungen, lässt Spanisch und IDs gleich', () => {
  const lesson = {
    id: 'l1', level: 'A1', title: 'Titel', summary: 'Kurz', blocks: [{ type: 'text', text: 'Deutsch' }],
    exercises: [{ id: 'l1-1', sentence: 'Soy {{yo}}.', hint: 'ich', translation: 'Ich bin es.', explain: 'Weil.' }],
  };
  const dicts = { en: { l1: { title: 'Title', summary: 'Short', blocks: [{ type: 'text', text: 'English' }], exercises: [['I', 'It is me.']] } } };
  const en = localizeLesson(lesson, 'en', dicts);
  assert.equal(en.title, 'Title');
  assert.equal(en.blocks[0].text, 'English');
  assert.deepEqual(en.exercises[0], { id: 'l1-1', sentence: 'Soy {{yo}}.', hint: 'I', translation: 'It is me.', explain: '' });
  assert.equal(lesson.title, 'Titel'); // Original bleibt
  assert.equal(localizeLesson(lesson, 'de', dicts), lesson);
});

test('jede Grammatik-Lektion hat eine englische Fassung mit gleichem Aufbau', () => {
  const ids = GRAMMAR_LESSONS.map((l) => l.id);
  assert.deepEqual(Object.keys(GRAMMAR_EN).sort(), [...ids].sort());
  for (const lesson of GRAMMAR_LESSONS) {
    const en = GRAMMAR_EN[lesson.id];
    assert.ok(en.title && en.summary, `${lesson.id}: Titel fehlt`);
    assert.equal(en.exercises.length, lesson.exercises.length, `${lesson.id}: Zahl der Übungen`);
    lesson.exercises.forEach((ex, i) => {
      const [hint, translation, explain = ''] = en.exercises[i];
      assert.ok(translation.trim(), `${ex.id}: Übersetzung fehlt`);
      assert.equal(Boolean(hint), Boolean(ex.hint), `${ex.id}: Hinweis`);
      assert.equal(Boolean(explain), Boolean(ex.explain), `${ex.id}: Begründung`);
    });
    assert.deepEqual(en.blocks.map((b) => b.type), lesson.blocks.map((b) => b.type), `${lesson.id}: Blöcke`);
    lesson.blocks.forEach((block, i) => {
      const enBlock = en.blocks[i];
      if (block.type === 'table') {
        assert.equal(enBlock.head.length, block.head.length, `${lesson.id}: Tabellenkopf`);
        assert.deepEqual(enBlock.rows.map((r) => r.length), block.rows.map((r) => r.length), `${lesson.id}: Tabellenzeilen`);
      }
      if (block.type === 'examples') {
        // Die Beispielsätze in der Lernsprache bleiben genau gleich
        assert.deepEqual(enBlock.items.map(([es]) => es), block.items.map(([es]) => es), `${lesson.id}: Beispiele`);
      }
    });
  }
});

test('englische Grammatik ohne deutsche Reste', () => {
  for (const [id, entry] of Object.entries(GRAMMAR_EN)) {
    const all = JSON.stringify(entry);
    assert.doesNotMatch(all, /[äöüßÄÖÜ]|weiblich|männlich|Beispiel|Person\b/, `${id}: deutscher Rest`);
  }
});
