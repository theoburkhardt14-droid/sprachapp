import { test } from 'node:test';
import assert from 'node:assert/strict';
import { packOf, packStates, isCardUnlocked, newlyEarned, nextLockedPack } from '../js/packs.js';
import { STARTER_CARDS, TOPICS } from '../data/starter-es.js';

const card = (id, level, topic) => ({ id, level, topics: topic ? [topic] : [], deckId: 'start' });
const prog = (cardId, phase, direction = 'toBase', learned = false) => ({ cardId, direction, phase, learned });

const cards = [
  card('s1', 'A1', 'sport'), card('s2', 'A1', 'sport'), card('s3', 'A1', 'sport'), card('s4', 'A1', 'sport'), card('s5', 'A1', 'sport'),
  card('s6', 'A2', 'sport'),
  card('e1', 'A1', 'essen'),
  card('e2', 'B1', 'essen'),
  card('own', '', null),
];
const byKey = (packs) => Object.fromEntries(packs.map((p) => [p.key, p]));

test('packOf: Niveau und erstes Thema, sonst kein Paket', () => {
  assert.equal(packOf(card('x', 'A2', 'sport')), 'A2|sport');
  assert.equal(packOf(card('x', '', 'sport')), null);
  assert.equal(packOf(card('x', 'A1', null)), null);
});

test('packStates: Zählung, 80 % aufgerundet, Phase 3 reicht', () => {
  const progress = [prog('s1', 3), prog('s2', 4), prog('s3', 6, 'toBase', true), prog('s4', 2)];
  const p = byKey(packStates({ cards, progress }));
  assert.deepEqual(
    { total: p['A1|sport'].total, ready: p['A1|sport'].ready, needed: p['A1|sport'].needed, done: p['A1|sport'].done },
    { total: 5, ready: 3, needed: 4, done: false }
  );
  assert.equal(p['A2|sport'].unlocked, false);
  assert.equal(p['A2|sport'].prev, 'A1|sport');
  const more = byKey(packStates({ cards, progress: [...progress, prog('s5', 3)] }));
  assert.equal(more['A1|sport'].done, true);
  assert.equal(more['A2|sport'].unlocked, true);
});

test('packStates: niedrigstes Niveau eines Themas ist offen, auch wenn Niveaus fehlen', () => {
  const p = byKey(packStates({ cards, progress: [] }));
  assert.equal(p['A1|essen'].unlocked, true);
  assert.equal(p['B1|essen'].unlocked, false);
  assert.equal(p['B1|essen'].prev, 'A1|essen');
  assert.equal(packStates({ cards, progress: [prog('e1', 3)] }).find((x) => x.key === 'B1|essen').unlocked, true);
});

test('packStates: bei beiden Richtungen zählen beide', () => {
  const progress = [prog('e1', 3), prog('e1', 2, 'toTarget')];
  const p = byKey(packStates({ cards, progress, directions: ['toBase', 'toTarget'] }));
  assert.equal(p['A1|essen'].done, false);
});

test('packStates: gespeichertes Abzeichen bleibt und hält die Freischaltung', () => {
  const earned = [{ key: 'A1|sport', earnedAt: '2026-12-01' }];
  const p = byKey(packStates({ cards, progress: [], earned }));
  assert.equal(p['A1|sport'].done, false);
  assert.equal(p['A1|sport'].earned, true);
  assert.equal(p['A2|sport'].unlocked, true);
});

test('packStates: ausgeschaltete Listen zählen nicht', () => {
  const decks = [{ id: 'start', active: false }];
  assert.deepEqual(packStates({ cards, progress: [], decks }), []);
});

test('isCardUnlocked: eigene Wörter immer, Paket-Wörter je nach Paket', () => {
  const packs = packStates({ cards, progress: [] });
  assert.equal(isCardUnlocked(card('own', '', null), packs), true);
  assert.equal(isCardUnlocked(cards[0], packs), true);
  assert.equal(isCardUnlocked(cards[5], packs), false);
});

test('newlyEarned: nur geschaffte, noch nicht gespeicherte Pakete', () => {
  const packs = packStates({ cards, progress: [prog('e1', 3)] });
  assert.deepEqual(newlyEarned(packs, []), ['A1|essen']);
  assert.deepEqual(newlyEarned(packs, [{ key: 'A1|essen' }]), []);
});

test('nextLockedPack: bevorzugt Themen aus dem Profil', () => {
  const packs = packStates({ cards, progress: [prog('s1', 3)] });
  assert.equal(nextLockedPack(packs).pack.key, 'A2|sport');
  assert.equal(nextLockedPack(packs, ['essen']).pack.key, 'B1|essen');
  assert.equal(nextLockedPack(packs, ['essen']).prev.key, 'A1|essen');
});

test('Startliste: jede Karte mit Niveau gehört zu einem Paket mit bekanntem Thema', () => {
  const topicIds = new Set(TOPICS.map((t) => t.id));
  for (const c of STARTER_CARDS) {
    assert.ok(packOf(c), `${c.id} ohne Paket`);
    assert.ok(topicIds.has(c.topics[0]), `${c.id}: unbekanntes Thema`);
  }
  // 9 Themen auf 4 Niveaus
  assert.equal(packStates({ cards: STARTER_CARDS, progress: [] }).length, 36);
});
