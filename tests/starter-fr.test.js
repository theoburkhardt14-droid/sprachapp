import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STARTER_CARDS, STARTER_VERSION, STARTER_FR_EN, starterCardsSince, STARTER_DECK } from '../data/starter-fr.js';
import { TOPICS } from '../data/topics.js';
import { parseCloze } from '../js/session.js';
import { checkAnswer, displayText } from '../js/answer-check.js';
import { localizeCard } from '../js/localize.js';

test('Französisch: eindeutige IDs, jede Karte vollständig', () => {
  assert.equal(new Set(STARTER_CARDS.map((c) => c.id)).size, STARTER_CARDS.length);
  for (const c of STARTER_CARDS) {
    assert.equal(c.deckId, STARTER_DECK.id);
    assert.ok(c.term && c.translations.length > 0 && c.translations.every((s) => s.trim()), c.id);
    assert.ok(c.exampleTranslation.trim(), `Beispiel-Übersetzung fehlt in ${c.id}`);
    assert.ok(parseCloze(c.example), `Lücke fehlt in ${c.id}`);
  }
});

test('Französisch: 500 Wörter je Niveau (A1, A2), jedes Thema mit mindestens 20', () => {
  assert.equal(STARTER_CARDS.filter((c) => c.level === 'A1').length, 500);
  assert.equal(STARTER_CARDS.filter((c) => c.level === 'A2').length, 500);
  const topicIds = new Set(TOPICS.map((t) => t.id));
  for (const c of STARTER_CARDS) assert.ok(topicIds.has(c.topics[0]), `unbekanntes Thema: ${c.id}`);
  for (const topic of TOPICS) {
    for (const level of ['A1', 'A2']) {
      assert.ok(STARTER_CARDS.filter((c) => c.topics[0] === topic.id && c.level === level).length >= 20, `${level} ${topic.id}`);
    }
  }
});

test('Französisch: IDs fortlaufend, Versionen für Nachrüstung', () => {
  assert.equal(STARTER_CARDS[0].id, 'fr-start-001');
  assert.equal(STARTER_CARDS[0].term, 'bonjour');
  assert.equal(STARTER_CARDS[499].id, 'fr-start-500');
  assert.equal(STARTER_CARDS[499].level, 'A1');
  assert.equal(STARTER_CARDS[500].id, 'fr-start-501');
  assert.equal(STARTER_CARDS[500].level, 'A2');
  assert.equal(STARTER_CARDS[500].term, '(le) grand-père');
  assert.equal(STARTER_CARDS[999].id, 'fr-start-1000');
  // Wer Version 1 hat, bekommt genau die 500 A2-Wörter nachgerüstet
  assert.equal(starterCardsSince(1).length, 500);
  assert.ok(starterCardsSince(1).every((c) => c.level === 'A2'));
  assert.equal(starterCardsSince(0).length, STARTER_CARDS.length);
  assert.equal(starterCardsSince(STARTER_VERSION).length, 0);
});

test('Französisch: kein Wort doppelt (auch nicht mit anderem Artikel)', () => {
  const terms = STARTER_CARDS.map((c) => displayText(c.term).toLowerCase().replace(/^(le|la|les) |^l'/, ''));
  const dups = terms.filter((t, i) => terms.indexOf(t) !== i);
  assert.deepEqual(dups, []);
});

test('Französisch: die Lücke passt zum Wort (ohne Artikel)', () => {
  for (const c of STARTER_CARDS) {
    const { answer } = parseCloze(c.example);
    assert.equal(checkAnswer(answer, [c.term], { typoTolerance: false }).result, 'correct', c.id);
  }
});

test('Französisch: Antworten mit und ohne Artikel, auch mit l\'', () => {
  const byTerm = (t) => STARTER_CARDS.find((c) => c.term === t);
  assert.equal(checkAnswer('eau', [byTerm("(l')eau").term]).correct, true);
  assert.equal(checkAnswer("l'eau", [byTerm("(l')eau").term]).correct, true);
  assert.equal(checkAnswer('l’ eau', [byTerm("(l')eau").term]).correct, true);
  assert.equal(checkAnswer('le pain', [byTerm('(le) pain').term]).correct, true);
});

test('Französisch: englische Fassung für jede Karte, ohne deutsche Reste', () => {
  assert.equal(Object.keys(STARTER_FR_EN).length, STARTER_CARDS.length);
  for (const c of STARTER_CARDS) {
    const en = STARTER_FR_EN[c.id];
    assert.ok(en.translations.length > 0 && en.translations.every((s) => s.trim()), `${c.id}: Englisch fehlt`);
    assert.ok(en.exampleTranslation.trim(), `${c.id}: englisches Beispiel fehlt`);
    const all = [...en.translations, en.exampleTranslation, en.note].join(' ');
    assert.doesNotMatch(all, /\((der|die|das)\)|[äöüß]|weiblich|männlich/i, `${c.id}: deutscher Rest`);
    assert.doesNotMatch(en.translations.join(' '), /['’]/, `${c.id}: Apostroph in Übersetzung`);
    // Notiz auf Deutsch → Notiz auf Englisch
    assert.equal(Boolean(c.note), Boolean(en.note), `${c.id}: Notiz nur in einer Sprache`);
  }
  const en = localizeCard(STARTER_CARDS.find((c) => c.term === 'manger'), 'en', { en: STARTER_FR_EN });
  assert.equal(checkAnswer('to eat', en.translations).correct, true);
  assert.equal(checkAnswer('eat', en.translations).correct, true);
});
