import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseExercise, checkExercise, grammarPath } from '../js/grammar.js';
import { GRAMMAR_LESSONS } from '../data/grammar-fr.js';

test('Französisch: je 8 Lektionen für A1 und A2, eindeutige IDs, je 10 Übungen', () => {
  assert.equal(GRAMMAR_LESSONS.length, 16);
  for (const level of ['A1', 'A2']) {
    const ofLevel = GRAMMAR_LESSONS.filter((l) => l.level === level);
    assert.deepEqual(ofLevel.map((l) => l.order), [1, 2, 3, 4, 5, 6, 7, 8], level);
  }
  assert.equal(new Set(GRAMMAR_LESSONS.map((l) => l.id)).size, 16);
  assert.equal(new Set(GRAMMAR_LESSONS.flatMap((l) => l.exercises.map((e) => e.id))).size, 160);
  // IDs bleiben stabil (Lernstand hängt daran)
  assert.equal(GRAMMAR_LESSONS[0].id, 'fr-a1-articles');
  assert.equal(GRAMMAR_LESSONS[8].id, 'fr-a2-passe-compose');
  for (const l of GRAMMAR_LESSONS) {
    assert.equal(l.lang, 'fr', l.id);
    assert.ok(l.id.startsWith(`fr-${l.level.toLowerCase()}-`), l.id);
    assert.ok(l.blocks.length > 0, l.id);
    assert.equal(l.exercises.length, 10, l.id);
    for (const b of l.blocks.filter((b) => b.type === 'table')) {
      for (const row of b.rows) assert.equal(row.length, b.head.length, `${l.id}: ${row.join(' ')}`);
    }
    for (const e of l.exercises) {
      assert.ok(e.translation, `Übersetzung fehlt: ${e.id}`);
      const p = parseExercise(e);
      assert.ok(p, `Lücke fehlt: ${e.id}`);
      for (const s of p.solutions) assert.equal(checkExercise(e, s).result, 'correct', e.id);
    }
  }
});

test('Französisch: Antworten mit Apostroph, beide Schreibweisen', () => {
  const byId = new Map(GRAMMAR_LESSONS.flatMap((l) => l.exercises).map((e) => [e.id, e]));
  assert.equal(checkExercise(byId.get('fr-a1-negation-3'), "n'").result, 'correct');
  assert.equal(checkExercise(byId.get('fr-a1-negation-3'), 'n’').result, 'correct');
  assert.equal(checkExercise(byId.get('fr-a1-negation-3'), 'ne').result, 'wrong');
  assert.equal(checkExercise(byId.get('fr-a2-partitif-3'), 'de l’').result, 'correct');
});

test('Französisch: der Grammatik-Pfad beginnt mit den Artikeln', () => {
  const path = grammarPath(GRAMMAR_LESSONS, []);
  assert.equal(path[0].lesson.id, 'fr-a1-articles');
  assert.equal(path[0].state, 'next');
});
