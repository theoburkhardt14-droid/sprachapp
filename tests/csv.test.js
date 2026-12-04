import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv, cardsFromCsv, cardsToCsv } from '../js/csv.js';
import { STARTER_CARDS } from '../data/starter-es.js';

let n = 0;
const makeId = () => `id${++n}`;

test('parseCsv: Semikolon, Komma und Tab werden erkannt', () => {
  assert.deepEqual(parseCsv('a;b\nc;d'), [['a', 'b'], ['c', 'd']]);
  assert.deepEqual(parseCsv('a,b\r\nc,d\r\n'), [['a', 'b'], ['c', 'd']]);
  assert.deepEqual(parseCsv('a\tb\nc\td'), [['a', 'b'], ['c', 'd']]);
});

test('parseCsv: Anführungszeichen, Zeilenumbrüche im Feld, BOM, Leerzeilen', () => {
  const text = '﻿wort;satz\n"casa";"Es mi ""casa""; ¿vale?"\n\n"a\nb";x\n';
  assert.deepEqual(parseCsv(text), [
    ['wort', 'satz'],
    ['casa', 'Es mi "casa"; ¿vale?'],
    ['a\nb', 'x'],
  ]);
});

test('cardsFromCsv: mit Überschrift, Spalten in beliebiger Reihenfolge', () => {
  const csv = 'Deutsch;Spanisch;Notiz;Thema\n(das) Haus | (das) Zuhause;(la) casa;wichtig;alltag | wohnen\n';
  const { cards, skipped, errors } = cardsFromCsv(csv, { deckId: 'd1', makeId, today: '2026-12-05' });
  assert.equal(errors.length, 0);
  assert.equal(skipped, 0);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].term, '(la) casa');
  assert.deepEqual(cards[0].translations, ['(das) Haus', '(das) Zuhause']);
  assert.deepEqual(cards[0].topics, ['alltag', 'wohnen']);
  assert.equal(cards[0].note, 'wichtig');
  assert.equal(cards[0].deckId, 'd1');
  assert.equal(cards[0].createdAt, '2026-12-05');
});

test('cardsFromCsv: ohne Überschrift gilt die feste Reihenfolge', () => {
  const csv = 'perro;Hund;Mi {{perro}} es negro.;Mein Hund ist schwarz.\ngato;Katze\n';
  const { cards } = cardsFromCsv(csv, { deckId: 'd1', makeId });
  assert.equal(cards.length, 2);
  assert.equal(cards[0].example, 'Mi {{perro}} es negro.');
  assert.equal(cards[0].exampleTranslation, 'Mein Hund ist schwarz.');
  assert.equal(cards[1].example, '');
});

test('cardsFromCsv: fehlende Felder werden mit Zeilennummer gemeldet', () => {
  const csv = 'spanisch;deutsch\nperro;Hund\ngato;\n;Maus\n';
  const { cards, errors } = cardsFromCsv(csv, { deckId: 'd1', makeId });
  assert.equal(cards.length, 1);
  assert.deepEqual(errors, ['Zeile 3: Wort oder Übersetzung fehlt.', 'Zeile 4: Wort oder Übersetzung fehlt.']);
});

test('cardsFromCsv: Doppelte in der Liste und in der Datei werden übersprungen', () => {
  const existing = [
    { id: 'x', deckId: 'd1', term: '(el) perro' },
    { id: 'y', deckId: 'anders', term: 'gato' },
  ];
  const csv = 'spanisch;deutsch\nel perro;Hund\nGato;Katze\ngato;Katze\n';
  const { cards, skipped } = cardsFromCsv(csv, { deckId: 'd1', existing, makeId });
  assert.equal(skipped, 2); // "el perro" gibt es schon, "gato" doppelt in der Datei
  assert.deepEqual(cards.map((c) => c.term), ['Gato']); // andere Liste zählt nicht
});

test('cardsFromCsv: leere Datei', () => {
  assert.deepEqual(cardsFromCsv('', { deckId: 'd1' }).errors, ['Die Datei ist leer.']);
});

test('Export und Re-Import ergeben dieselben Karten', () => {
  const original = STARTER_CARDS.slice(0, 15).map((c, i) => ({ ...c, ipa: i === 0 ? '/ˈola/' : '' }));
  const csv = cardsToCsv(original);
  assert.ok(csv.startsWith('spanisch;deutsch;beispielsatz;beispiel_deutsch;notiz;varianten;thema;lautschrift\r\n'));
  const { cards, errors } = cardsFromCsv(csv, { deckId: 'neu', makeId });
  assert.equal(errors.length, 0);
  assert.equal(cards.length, original.length);
  cards.forEach((c, i) => {
    const o = original[i];
    assert.equal(c.term, o.term);
    assert.deepEqual(c.translations, o.translations);
    assert.equal(c.example, o.example);
    assert.equal(c.exampleTranslation, o.exampleTranslation);
    assert.equal(c.note, o.note);
    assert.deepEqual(c.alternatives, o.alternatives);
    assert.deepEqual(c.topics, o.topics);
    assert.equal(c.ipa, o.ipa);
  });
});

test('cardsToCsv: Felder mit Semikolon oder Anführungszeichen werden geschützt', () => {
  const csv = cardsToCsv([{ term: 'a;b', translations: ['sagt "hallo"'], example: '', topics: [] }]);
  assert.ok(csv.includes('"a;b";"sagt ""hallo"""'));
  assert.equal(cardsFromCsv(csv, { deckId: 'd', makeId }).cards[0].term, 'a;b');
});
