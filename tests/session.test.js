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
  orderNewCards,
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

// ---------- Themen und Listen (Etappe 2) ----------

const decks = [
  { id: 'start', topics: ['essen', 'sport', 'urlaub'] },
  { id: 'own', topics: [] },
  { id: 'off', topics: [], active: false },
];
const topicCards = [
  { id: 'e1', deckId: 'start', topics: ['essen'] },
  { id: 'e2', deckId: 'start', topics: ['essen'] },
  { id: 'u1', deckId: 'start', topics: ['urlaub'] },
  { id: 's1', deckId: 'start', topics: ['sport'] },
  { id: 's2', deckId: 'start', topics: ['sport'] },
  { id: 'o1', deckId: 'own', topics: [] },
  { id: 'x1', deckId: 'off', topics: [] },
];

test('orderNewCards: gewählte Themen und eigene Listen zuerst, abwechselnd', () => {
  const order = orderNewCards(topicCards, { decks, profile: { topics: ['sport', 'essen'] } });
  assert.deepEqual(order.map((c) => c.id), ['e1', 's1', 'o1', 'e2', 's2', 'u1']);
});

test('orderNewCards: andere Themen kommen später, nicht gar nicht', () => {
  const order = orderNewCards(topicCards, { decks, profile: { topics: ['urlaub'] } });
  assert.deepEqual(order.slice(0, 2).map((c) => c.id), ['u1', 'o1']);
  assert.equal(order.length, 6);
});

test('orderNewCards: ohne Profil alles gleichrangig, ausgeschaltete Listen nie', () => {
  const order = orderNewCards(topicCards, { decks, profile: null });
  assert.equal(order.length, 6);
  assert.ok(!order.some((c) => c.id === 'x1'));
});

test('buildSession: neue Karten nach Themen, ausgeschaltete Listen pausieren', () => {
  const cards = topicCards.map((c) => ({ ...c, example: '' }));
  const progress = [prog('x1', 'toBase', 2, TODAY)]; // fällig, aber Liste ist aus
  const items = buildSession({
    cards,
    progress,
    decks,
    profile: { topics: ['sport'] },
    settings: { ...settings, newPerSession: 2 },
    today: TODAY,
    random: never,
  });
  assert.deepEqual(items.map((it) => it.cardId), ['s1', 'o1']);
});

test('buildPracticeSession: ausgeschaltete Listen werden nicht geübt', () => {
  const progress = [prog('x1', 'toBase', 6, null, true), prog('o1', 'toBase', 6, null, true)];
  const items = buildPracticeSession({ cards: topicCards, progress, decks, settings, random: never });
  assert.deepEqual(items.map((it) => it.cardId), ['o1']);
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

// ---------- Freischaltung nach Wort-Paketen ----------

const leveled = [
  { id: 'a1-1', level: 'A1', topics: ['sport'], term: 'uno', translations: ['eins'] },
  { id: 'a1-2', level: 'A1', topics: ['sport'], term: 'dos', translations: ['zwei'] },
  { id: 'a2-1', level: 'A2', topics: ['sport'], term: 'tres', translations: ['drei'] },
  { id: 'b1-1', level: 'B1', topics: ['sport'], term: 'cuatro', translations: ['vier'] },
  { id: 'own', level: '', term: 'cinco', translations: ['fünf'] },
];
const big = { ...settings, newPerSession: 10 };
const newIds = (items) => items.filter((it) => it.kind === 'new').map((it) => it.cardId);

test('Pakete: am Anfang nur das niedrigste Paket je Thema und eigene Wörter', () => {
  const items = buildSession({ cards: leveled, progress: [], settings: big, today: TODAY, random: never });
  assert.deepEqual(newIds(items).sort(), ['a1-1', 'a1-2', 'own']);
});

test('Pakete: das nächste Niveau des Themas öffnet sich, wenn 80 % Phase 3 erreicht haben', () => {
  const almost = [prog('a1-1', 'toBase', 3, '2026-12-30'), prog('a1-2', 'toBase', 2, '2026-12-30')];
  assert.ok(!newIds(buildSession({ cards: leveled, progress: almost, settings: big, today: TODAY, random: never })).includes('a2-1'));
  const done = [prog('a1-1', 'toBase', 3, '2026-12-30'), prog('a1-2', 'toBase', 6, null, true)];
  const ids = newIds(buildSession({ cards: leveled, progress: done, settings: big, today: TODAY, random: never }));
  assert.ok(ids.includes('a2-1'));
  assert.ok(!ids.includes('b1-1'), 'B1 bleibt noch gesperrt');
});

test('Pakete: ein gespeichertes Abzeichen hält das nächste Paket offen', () => {
  const fellBack = [prog('a1-1', 'toBase', 1, '2026-12-30'), prog('a1-2', 'toBase', 1, '2026-12-30')];
  const earned = [{ key: 'A1|sport', earnedAt: '2026-12-01' }];
  const ids = newIds(buildSession({ cards: leveled, progress: fellBack, settings: big, today: TODAY, badges: earned, random: never }));
  assert.ok(ids.includes('a2-1'));
});

test('Pakete: übrige Wörter des niedrigeren Niveaus kommen zuerst', () => {
  const a1 = Array.from({ length: 10 }, (_, i) => ({ id: `a1-${i}`, level: 'A1', topics: ['essen'], term: `t${i}`, translations: ['x'] }));
  const a2 = [{ id: 'a2-x', level: 'A2', topics: ['essen'], term: 'tx', translations: ['x'] }];
  const eight = a1.slice(0, 8).map((c) => prog(c.id, 'toBase', 3, '2026-12-30'));
  const ids = newIds(buildSession({ cards: [...a2, ...a1], progress: eight, settings: big, today: TODAY, random: never }));
  assert.deepEqual(ids, ['a1-8', 'a1-9', 'a2-x']);
});
