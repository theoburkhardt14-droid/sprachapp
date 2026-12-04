import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_INTERVALS,
  addDays,
  toDateKey,
  normalizeIntervals,
  newProgress,
  introduce,
  review,
  isDue,
} from '../js/srs.js';

const TODAY = '2026-12-04';

function inPhase(phase, extra = {}) {
  return { ...newProgress('c1', 'toBase'), phase, due: TODAY, ...extra };
}

// ---------- Datum ----------

test('addDays: einfache Tage, Monats- und Jahreswechsel', () => {
  assert.equal(addDays('2026-12-04', 1), '2026-12-05');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2026-01-31', 1), '2026-02-01');
  assert.equal(addDays('2028-02-28', 1), '2028-02-29'); // Schaltjahr
  assert.equal(addDays('2027-02-28', 1), '2027-03-01');
  assert.equal(addDays('2026-12-04', 180), '2027-06-02');
});

test('addDays: Zeitumstellung verschiebt nichts', () => {
  assert.equal(addDays('2026-03-28', 1), '2026-03-29');
  assert.equal(addDays('2026-03-29', 1), '2026-03-30');
  assert.equal(addDays('2026-10-24', 2), '2026-10-26');
});

test('toDateKey nutzt das lokale Datum', () => {
  assert.equal(toDateKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  assert.equal(toDateKey(new Date(2026, 11, 4, 0, 1)), '2026-12-04');
});

// ---------- Intervalle ----------

test('normalizeIntervals: gültige Werte bleiben, ungültige werden Standard', () => {
  assert.deepEqual(normalizeIntervals([1, 2, 4, 8, 16, 32]), [1, 2, 4, 8, 16, 32]);
  assert.deepEqual(normalizeIntervals(['2', '4', '8', '16', '32', '64']), [2, 4, 8, 16, 32, 64]);
  assert.deepEqual(normalizeIntervals([1, 2, 3]), DEFAULT_INTERVALS);
  assert.deepEqual(normalizeIntervals([0, 3, 7, 21, 60, 180]), DEFAULT_INTERVALS);
  assert.deepEqual(normalizeIntervals([1, 3, 7, 21, 60, 1.5]), DEFAULT_INTERVALS);
  assert.deepEqual(normalizeIntervals(null), DEFAULT_INTERVALS);
});

test('normalizeIntervals gibt eine Kopie zurück', () => {
  const iv = normalizeIntervals(undefined);
  iv[0] = 99;
  assert.equal(DEFAULT_INTERVALS[0], 1);
});

// ---------- Neue Karten ----------

test('newProgress ist Phase 0 und nicht fällig', () => {
  const p = newProgress('c1', 'toTarget');
  assert.equal(p.phase, 0);
  assert.equal(p.learned, false);
  assert.equal(isDue(p, TODAY), false);
});

test('introduce: neue Karte kommt in Phase 1, morgen fällig', () => {
  const p = introduce(newProgress('c1', 'toBase'), true, TODAY);
  assert.equal(p.phase, 1);
  assert.equal(p.due, '2026-12-05');
  assert.equal(p.correctCount, 1);
  assert.equal(p.lastReviewed, TODAY);
});

test('introduce: auch bei falscher Antwort Phase 1, Fehler wird gezählt', () => {
  const p = introduce(newProgress('c1', 'toBase'), false, TODAY);
  assert.equal(p.phase, 1);
  assert.equal(p.wrongCount, 1);
});

test('review auf neuer Karte verhält sich wie introduce', () => {
  const p = review(newProgress('c1', 'toBase'), true, TODAY);
  assert.equal(p.phase, 1);
  assert.equal(p.due, '2026-12-05');
});

// ---------- Phasenübergänge ----------

test('richtig: jede Phase rückt eins weiter, Abstand passt zur neuen Phase', () => {
  const expected = [
    // [von Phase, nach Phase, fällig am]
    [1, 2, addDays(TODAY, 3)],
    [2, 3, addDays(TODAY, 7)],
    [3, 4, addDays(TODAY, 21)],
    [4, 5, addDays(TODAY, 60)],
    [5, 6, addDays(TODAY, 180)],
  ];
  for (const [from, to, due] of expected) {
    const p = review(inPhase(from), true, TODAY);
    assert.equal(p.phase, to, `Phase ${from} → ${to}`);
    assert.equal(p.due, due, `Fälligkeit nach Phase ${from}`);
    assert.equal(p.learned, false);
  }
});

test('richtig in Phase 6 → gelernt, nicht mehr fällig', () => {
  const p = review(inPhase(6), true, TODAY);
  assert.equal(p.learned, true);
  assert.equal(p.phase, 6);
  assert.equal(p.due, null);
  assert.equal(isDue(p, '2099-01-01'), false);
});

test('falsch → zurück in Phase 1 aus jeder Phase', () => {
  for (let phase = 1; phase <= 6; phase++) {
    const p = review(inPhase(phase), false, TODAY);
    assert.equal(p.phase, 1, `aus Phase ${phase}`);
    assert.equal(p.due, '2026-12-05');
    assert.equal(p.wrongCount, 1);
    assert.equal(p.learned, false);
  }
});

test('kompletter Weg von neu bis gelernt mit Standard-Abständen', () => {
  let p = introduce(newProgress('c1', 'toBase'), true, TODAY);
  let day = TODAY;
  const waits = [];
  while (!p.learned) {
    const next = p.due;
    // Abstand in Tagen messen
    waits.push((Date.parse(next) - Date.parse(day)) / 86400000);
    day = next;
    assert.equal(isDue(p, day), true);
    assert.equal(isDue(p, addDays(day, -1)), false);
    p = review(p, true, day);
  }
  assert.deepEqual(waits, DEFAULT_INTERVALS);
  assert.equal(p.correctCount, 7);
});

test('eigene Abstände werden benutzt', () => {
  const custom = [2, 4, 8, 16, 32, 64];
  assert.equal(introduce(newProgress('c1', 'toBase'), true, TODAY, custom).due, addDays(TODAY, 2));
  assert.equal(review(inPhase(3), true, TODAY, custom).due, addDays(TODAY, 16));
  assert.equal(review(inPhase(4), false, TODAY, custom).due, addDays(TODAY, 2));
});

test('ungültige Abstände führen zu Standardwerten statt zu Fehlern', () => {
  const p = review(inPhase(1), true, TODAY, [0, 0]);
  assert.equal(p.due, addDays(TODAY, 3));
});

// ---------- Schutz gelernter Karten ----------

test('gelernte Karte bleibt bei falscher Antwort gelernt', () => {
  const learned = review(inPhase(6), true, TODAY);
  const after = review(learned, false, '2027-01-01');
  assert.equal(after.learned, true);
  assert.equal(after.phase, 6);
  assert.equal(after.due, null);
  assert.equal(after.wrongCount, 1);
});

test('gelernte Karte: introduce wird nie ausgelöst', () => {
  const learned = { ...inPhase(6), learned: true, due: null };
  const after = review(learned, true, TODAY);
  assert.equal(after.phase, 6);
  assert.equal(after.learned, true);
});

// ---------- Fälligkeit ----------

test('isDue: fällig heute und überfällig, nicht in der Zukunft', () => {
  assert.equal(isDue(inPhase(2, { due: TODAY }), TODAY), true);
  assert.equal(isDue(inPhase(2, { due: '2026-11-01' }), TODAY), true);
  assert.equal(isDue(inPhase(2, { due: '2026-12-05' }), TODAY), false);
  assert.equal(isDue(null, TODAY), false);
});

test('review verändert das Original nicht', () => {
  const original = inPhase(3);
  const copy = { ...original };
  review(original, true, TODAY);
  assert.deepEqual(original, copy);
});

test('"Ich hatte recht": Wertung aus dem alten Stand neu berechnen', () => {
  const before = inPhase(4);
  const wronglyMarked = review(before, false, TODAY);
  assert.equal(wronglyMarked.phase, 1);
  const fixed = review(before, true, TODAY);
  assert.equal(fixed.phase, 5);
  assert.equal(fixed.wrongCount, 0);
});
