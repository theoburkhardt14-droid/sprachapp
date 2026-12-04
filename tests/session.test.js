import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSession,
  buildPracticeSession,
  requeue,
  spreadSameCard,
  parseCloze,
  plainExample,
  activeDirections,
} from '../js/session.js';
import { newProgress } from '../js/srs.js';

const TODAY = '2026-12-04';
const settings = { direction: 'toBase', newPerSession: 3, clozeEnabled: false };
const never = () => 0.99; // Zufall, der nie einen Lückentext wählt
const always = () => 0; // Zufall, der immer einen Lückentext wählt

function makeCards(n) {
  return Array.from({ length: n }, (_, i) => ({
    id: `c${i + 1}`,
    term: `palabra${i + 1}`,
    translations: [`Wort${i + 1}`],
    example: `Es la {{palabra${i + 1}}}.`,
  }));
}

function prog(cardId, direction, phase, due, learned = false) {
  return { ...newProgress(cardId, direction), phase, due, learned };
}

function noNeighbours(items) {
  for (let i = 1; i < items.length; i++) {
    if (items[i].cardId === items[i - 1].cardId) return false;
  }
  return true;
}

test('activeDirections', () => {
  assert.deepEqual(activeDirections('both'), ['toBase', 'toTarget']);
  assert.deepEqual(activeDirections('toTarget'), ['toTarget']);
  assert.deepEqual(activeDirections('quatsch'), ['toBase']);
});

test('nur neue Karten: Portionsgröße wird eingehalten', () => {
  const items = buildSession({ cards: makeCards(10), progress: [], settings, today: TODAY, random: never });
  assert.equal(items.length, 3);
  assert.ok(items.every((it) => it.kind === 'new'));
});

test('fällige Karten kommen vor neuen, überfällige zuerst', () => {
  const cards = makeCards(6);
  const progress = [
    prog('c1', 'toBase', 2, '2026-12-03'),
    prog('c2', 'toBase', 3, '2026-11-20'),
    prog('c3', 'toBase', 1, '2026-12-10'), // noch nicht fällig
  ];
  const items = buildSession({ cards, progress, settings, today: TODAY, random: never });
  assert.deepEqual(
    items.map((it) => `${it.cardId}:${it.kind}`),
    ['c2:due', 'c1:due', 'c4:new', 'c5:new', 'c6:new']
  );
});

test('gelernte und nicht fällige Karten kommen nicht vor', () => {
  const cards = makeCards(2);
  const progress = [prog('c1', 'toBase', 6, null, true), prog('c2', 'toBase', 4, '2027-01-01')];
  const items = buildSession({ cards, progress, settings, today: TODAY, random: never });
  assert.equal(items.length, 0);
});

test('newPerSession = 0 → keine neuen Karten', () => {
  const items = buildSession({
    cards: makeCards(5),
    progress: [],
    settings: { ...settings, newPerSession: 0 },
    today: TODAY,
  });
  assert.equal(items.length, 0);
});

test('beide Richtungen: jede neue Karte zweimal, nie direkt hintereinander', () => {
  const items = buildSession({
    cards: makeCards(5),
    progress: [],
    settings: { ...settings, direction: 'both' },
    today: TODAY,
    random: never,
  });
  assert.equal(items.length, 6);
  assert.ok(noNeighbours(items));
  assert.equal(items.filter((it) => it.direction === 'toTarget').length, 3);
});

test('beide Richtungen: fällige Paare werden getrennt', () => {
  const cards = makeCards(3);
  const progress = [
    prog('c1', 'toBase', 2, TODAY),
    prog('c1', 'toTarget', 2, TODAY),
    prog('c2', 'toBase', 2, TODAY),
    prog('c2', 'toTarget', 2, TODAY),
    prog('c3', 'toBase', 2, TODAY),
    prog('c3', 'toTarget', 2, TODAY),
  ];
  const items = buildSession({
    cards,
    progress,
    settings: { ...settings, direction: 'both', newPerSession: 0 },
    today: TODAY,
    random: never,
  });
  assert.equal(items.length, 6);
  assert.ok(noNeighbours(items));
});

test('Lückentext nur Richtung Spanisch, nur mit Beispielsatz und wenn eingeschaltet', () => {
  const cards = [...makeCards(2), { id: 'x', term: 'sin', translations: ['ohne'], example: 'Sin Lücke.' }];
  const on = { direction: 'both', newPerSession: 5, clozeEnabled: true };
  const items = buildSession({ cards, progress: [], settings: on, today: TODAY, random: always });
  for (const it of items) {
    const expectCloze = it.direction === 'toTarget' && it.cardId !== 'x';
    assert.equal(it.mode, expectCloze ? 'cloze' : 'normal', `${it.cardId} ${it.direction}`);
  }
  const off = buildSession({ cards, progress: [], settings: { ...on, clozeEnabled: false }, today: TODAY, random: always });
  assert.ok(off.every((it) => it.mode === 'normal'));
});

test('spreadSameCard: unvermeidbare Nachbarn bleiben, Rest wird getrennt', () => {
  const a = { cardId: 'a' };
  const b = { cardId: 'b' };
  assert.ok(noNeighbours(spreadSameCard([a, a, b])));
  assert.equal(spreadSameCard([a, a]).length, 2);
});

test('requeue: falsche Frage kommt hinten wieder, nicht neben derselben Karte', () => {
  const item = { cardId: 'c1', direction: 'toBase', kind: 'due' };
  assert.deepEqual(requeue([], item), [{ ...item, kind: 'retry' }]);

  const remaining = [{ cardId: 'c2' }, { cardId: 'c3' }];
  const r1 = requeue(remaining, item);
  assert.equal(r1.at(-1).cardId, 'c1');
  assert.equal(r1.at(-1).kind, 'retry');

  // Am Ende steht schon dieselbe Karte (andere Richtung) → davor einfügen
  const r2 = requeue([{ cardId: 'c2' }, { cardId: 'c3' }, { cardId: 'c1', direction: 'toTarget' }], item);
  assert.ok(noNeighbours(r2));
  assert.equal(r2.length, 4);

  // Ursprüngliche Liste bleibt unverändert
  assert.equal(remaining.length, 2);
});

test('requeue: Übungsfragen bleiben Übungsfragen', () => {
  const r = requeue([], { cardId: 'c1', kind: 'practice' });
  assert.equal(r[0].kind, 'practice');
});

test('buildPracticeSession: nur gelernte Karten der aktiven Richtung', () => {
  const cards = makeCards(3);
  const progress = [
    prog('c1', 'toBase', 6, null, true),
    prog('c2', 'toBase', 3, TODAY),
    prog('c3', 'toTarget', 6, null, true),
  ];
  const items = buildPracticeSession({ cards, progress, settings, random: never });
  assert.deepEqual(items.map((it) => it.cardId), ['c1']);
  assert.equal(items[0].kind, 'practice');
});

test('parseCloze und plainExample', () => {
  assert.deepEqual(parseCloze('Quiero un {{café}}, por favor.'), {
    before: 'Quiero un ',
    answer: 'café',
    after: ', por favor.',
  });
  assert.equal(parseCloze('Ohne Lücke.'), null);
  assert.equal(parseCloze('Leer {{ }}.'), null);
  assert.equal(parseCloze(undefined), null);
  assert.equal(plainExample('Quiero un {{café}}.'), 'Quiero un café.');
});
