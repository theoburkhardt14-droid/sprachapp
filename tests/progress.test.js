import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  LEVELS,
  phaseCredit,
  levelOverview,
  currentLevel,
  overallRatio,
  emptyDay,
  recordAnswer,
  goalStatus,
  activityTotals,
} from '../js/progress.js';

const cards = [
  { id: 'a', level: 'A1' },
  { id: 'b', level: 'A1' },
  { id: 'c', level: 'A2' },
  { id: 'eigen', level: '' }, // eigene Karte ohne Niveau zählt bei keinem Niveau
];
const lessons = [{ id: 'l1', level: 'A1' }, { id: 'l2', level: 'A1' }];

test('Phasen zählen anteilig, gelernt zählt ganz', () => {
  assert.equal(phaseCredit(undefined), 0);
  assert.equal(phaseCredit({ phase: 0 }), 0);
  assert.equal(phaseCredit({ phase: 3 }), 0.5);
  assert.equal(phaseCredit({ phase: 6, learned: true }), 1);
  assert.equal(phaseCredit({ phase: null, learned: true }), 1);
});

test('Übersicht je Niveau aus Wörtern und Grammatik', () => {
  const overview = levelOverview({
    cards,
    progress: [
      { cardId: 'a', direction: 'toBase', phase: 6, learned: true },
      { cardId: 'b', direction: 'toBase', phase: 3 },
    ],
    lessons,
    lessonProgress: [{ lessonId: 'l1', phase: 3 }],
  });
  assert.equal(overview.length, 6);
  const a1 = overview[0];
  assert.equal(a1.items, 4);
  assert.deepEqual(a1.words, { total: 2, learned: 1, started: 1 });
  assert.deepEqual(a1.grammar, { total: 2, learned: 0, started: 1 });
  // (1 + 0.5 + 0.5 + 0) / 4
  assert.equal(a1.ratio, 0.5);
  assert.equal(overview[1].items, 1);
  assert.equal(overview[2].items, 0);
  assert.equal(overview[2].ratio, 0);
});

test('beide Richtungen: gelernt erst, wenn beide gelernt sind', () => {
  const overview = levelOverview({
    cards: [{ id: 'a', level: 'A1' }],
    directions: ['toBase', 'toTarget'],
    progress: [
      { cardId: 'a', direction: 'toBase', phase: 6, learned: true },
      { cardId: 'a', direction: 'toTarget', phase: 3 },
    ],
  });
  assert.equal(overview[0].words.learned, 0);
  assert.equal(overview[0].words.started, 1);
  assert.equal(overview[0].ratio, 0.75);
});

test('aktuelles Niveau ist das erste nicht geschaffte mit Inhalten', () => {
  const base = LEVELS.map((level) => ({ level, items: 0, ratio: 0 }));
  assert.equal(currentLevel(base), null);
  const some = base.map((l, i) => (i < 2 ? { ...l, items: 5, ratio: i === 0 ? 1 : 0.2 } : l));
  assert.equal(currentLevel(some).level, 'A2');
  const allDone = base.map((l, i) => (i < 2 ? { ...l, items: 5, ratio: 1 } : l));
  assert.equal(currentLevel(allDone).level, 'A2');
});

test('Gesamtweg bis C2: jedes Niveau ein Sechstel', () => {
  const overview = LEVELS.map((level, i) => ({ level, items: 1, ratio: i === 0 ? 1 : i === 1 ? 0.5 : 0 }));
  assert.equal(overallRatio(overview), 1.5 / 6);
});

test('Tagesprotokoll: Antworten zählen, "Ich hatte recht" ändert nur die Wertung', () => {
  let day = emptyDay('2026-12-04');
  day = recordAnswer(day, { correct: true });
  day = recordAnswer(day, { correct: false });
  assert.deepEqual(day, { date: '2026-12-04', answers: 2, correct: 1 });
  day = recordAnswer(day, { fix: true });
  assert.deepEqual(day, { date: '2026-12-04', answers: 2, correct: 2 });
  // nie mehr richtige als Antworten
  day = recordAnswer(day, { fix: true });
  assert.equal(day.correct, 2);
});

test('Tagesziel: aus, unterwegs, erreicht', () => {
  assert.equal(goalStatus(undefined, 0).active, false);
  assert.deepEqual(goalStatus({ answers: 5 }, 20), { active: true, done: 5, goal: 20, reached: false, ratio: 0.25 });
  const over = goalStatus({ answers: 30 }, 20);
  assert.equal(over.reached, true);
  assert.equal(over.ratio, 1);
});

test('Gesamtzahlen ohne leere Tage', () => {
  const totals = activityTotals([
    { date: '2026-12-01', answers: 10, correct: 8 },
    { date: '2026-12-02', answers: 0, correct: 0 },
    { date: '2026-12-04', answers: 10, correct: 7 },
  ]);
  assert.deepEqual(totals, { days: 2, answers: 20, correct: 15, accuracy: 0.75 });
  assert.equal(activityTotals([]).accuracy, 0);
});
