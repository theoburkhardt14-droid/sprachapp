import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseExercise,
  fullSentence,
  checkExercise,
  pickReviewExercises,
  scoreRound,
  newLessonProgress,
  applyLessonResult,
  countsForBox,
  dueLessons,
  lessonDone,
  grammarPath,
  nextLesson,
  grammarBadges,
} from '../js/grammar.js';
import { GRAMMAR_LESSONS } from '../data/grammar-es.js';
import { addDays } from '../js/srs.js';

const TODAY = '2026-12-06';
const IV = [1, 3, 7, 21, 60, 180];

// ---------- Inhalte ----------

test('Lektionen: je 8 für A1 bis B2, eindeutige IDs, jede mit Erklärung und 10 Übungen', () => {
  assert.equal(GRAMMAR_LESSONS.length, 32);
  for (const level of ['A1', 'A2', 'B1', 'B2']) {
    const ofLevel = GRAMMAR_LESSONS.filter((l) => l.level === level);
    assert.deepEqual(ofLevel.map((l) => l.order), [1, 2, 3, 4, 5, 6, 7, 8], level);
  }
  const lessonIds = new Set(GRAMMAR_LESSONS.map((l) => l.id));
  const exerciseIds = new Set(GRAMMAR_LESSONS.flatMap((l) => l.exercises.map((e) => e.id)));
  assert.equal(lessonIds.size, 32);
  assert.equal(exerciseIds.size, 320);
  // IDs der A1-Lektionen bleiben stabil (Lernstand hängt daran)
  assert.equal(GRAMMAR_LESSONS[0].id, 'es-a1-articulos');
  assert.equal(GRAMMAR_LESSONS[7].id, 'es-a1-gustar');
  for (const l of GRAMMAR_LESSONS) {
    assert.ok(l.blocks.length > 0, l.id);
    assert.equal(l.exercises.length, 10, l.id);
    for (const e of l.exercises) {
      assert.ok(parseExercise(e), `Lücke fehlt: ${e.id}`);
      assert.ok(e.translation, `Übersetzung fehlt: ${e.id}`);
    }
  }
});

test('Lektionen: Tabellenzeilen passen zur Kopfzeile', () => {
  for (const l of GRAMMAR_LESSONS) {
    for (const b of l.blocks.filter((b) => b.type === 'table')) {
      for (const row of b.rows) assert.equal(row.length, b.head.length, `${l.id}: ${row.join(' ')}`);
    }
  }
});

// ---------- Übungen ----------

test('parseExercise: mehrere richtige Antworten mit |', () => {
  assert.deepEqual(parseExercise({ sentence: 'Yo {{soy | estoy}} aquí.' }), {
    before: 'Yo ',
    after: ' aquí.',
    solutions: ['soy', 'estoy'],
  });
  assert.equal(parseExercise({ sentence: 'ohne Lücke' }), null);
  assert.equal(fullSentence({ sentence: '{{La}} casa es bonita.' }), 'La casa es bonita.');
});

test('checkExercise: streng bei Endungen, nachsichtig bei Akzenten und Großschreibung', () => {
  const e = { sentence: 'Nosotros {{hablamos}} español.' };
  assert.equal(checkExercise(e, 'hablamos').result, 'correct');
  assert.equal(checkExercise(e, 'Hablamos').result, 'correct');
  assert.equal(checkExercise(e, 'hablamas').result, 'wrong'); // Tippfehler-Toleranz ist aus
  const s = { sentence: 'Madrid {{está}} en España.' };
  assert.equal(checkExercise(s, 'esta').result, 'accent');
  assert.equal(checkExercise(s, 'es').result, 'wrong');
});

test('jede Übung lässt sich mit ihrer eigenen Lösung richtig beantworten', () => {
  for (const l of GRAMMAR_LESSONS) {
    for (const e of l.exercises) {
      for (const solution of parseExercise(e).solutions) {
        assert.equal(checkExercise(e, solution).result, 'correct', e.id);
      }
    }
  }
});

test('pickReviewExercises: 5 verschiedene Aufgaben aus der Lektion', () => {
  const lesson = GRAMMAR_LESSONS[0];
  const picked = pickReviewExercises(lesson, 5, () => 0.3);
  assert.equal(picked.length, 5);
  assert.equal(new Set(picked.map((e) => e.id)).size, 5);
  assert.ok(picked.every((e) => lesson.exercises.includes(e)));
});

test('scoreRound: 80 % zum Bestehen', () => {
  assert.deepEqual(scoreRound([true, true, true, true, false]), { correct: 4, total: 5, ratio: 0.8, passed: true });
  assert.equal(scoreRound([true, true, true, false, false]).passed, false);
  assert.equal(scoreRound([]).passed, false);
  assert.equal(scoreRound(Array(10).fill(true).fill(false, 8)).passed, true); // 8 von 10
});

// ---------- Lektionen im Karteikasten ----------

const pass = { passed: true, ratio: 0.9 };
const fail = { passed: false, ratio: 0.4 };

test('erste Runde: Lektion kommt in Phase 1, auch wenn sie nicht bestanden ist', () => {
  const a = applyLessonResult(newLessonProgress('l1'), pass, TODAY, IV);
  assert.equal(a.phase, 1);
  assert.equal(a.due, addDays(TODAY, 1));
  assert.equal(a.bestScore, 90);
  const b = applyLessonResult(null, fail, TODAY, IV);
  assert.equal(b.phase, 1);
  assert.equal(b.bestScore, 40);
});

test('fällige Wiederholung: bestanden → Phase weiter, nicht bestanden → Phase 1', () => {
  const p = { ...newLessonProgress('l1'), phase: 3, due: TODAY, bestScore: 100 };
  const up = applyLessonResult(p, pass, TODAY, IV);
  assert.equal(up.phase, 4);
  assert.equal(up.due, addDays(TODAY, 21));
  assert.equal(up.bestScore, 100); // bestes Ergebnis bleibt
  const down = applyLessonResult(p, fail, TODAY, IV);
  assert.equal(down.phase, 1);
});

test('Üben einer nicht fälligen Lektion ändert die Phase nicht', () => {
  const p = { ...newLessonProgress('l1'), phase: 3, due: addDays(TODAY, 5), bestScore: 60 };
  assert.equal(countsForBox(p, TODAY), false);
  const after = applyLessonResult(p, fail, TODAY, IV);
  assert.equal(after.phase, 3);
  assert.equal(after.due, p.due);
  const better = applyLessonResult(p, { passed: true, ratio: 1 }, TODAY, IV);
  assert.equal(better.phase, 3);
  assert.equal(better.bestScore, 100);
});

test('gelernte Lektion fällt nie zurück', () => {
  const p = { ...newLessonProgress('l1'), phase: 6, due: null, learned: true };
  const after = applyLessonResult(p, fail, TODAY, IV);
  assert.equal(after.learned, true);
  assert.equal(after.phase, 6);
});

test('dueLessons: nur fällige, die ältesten zuerst', () => {
  const lessons = GRAMMAR_LESSONS.slice(0, 4);
  const progress = [
    { ...newLessonProgress(lessons[0].id), phase: 2, due: TODAY },
    { ...newLessonProgress(lessons[1].id), phase: 1, due: addDays(TODAY, 2) },
    { ...newLessonProgress(lessons[2].id), phase: 4, due: addDays(TODAY, -3) },
    { ...newLessonProgress(lessons[3].id), phase: 6, due: null, learned: true },
  ];
  assert.deepEqual(dueLessons(lessons, progress, TODAY).map((l) => l.id), [lessons[2].id, lessons[0].id]);
});

// ---------- Lernpfad und Abzeichen ----------

const pathLessons = [
  { id: 'b1', level: 'B1', order: 1 },
  { id: 'a2', level: 'A1', order: 2 },
  { id: 'a1', level: 'A1', order: 1 },
];
const done = (lessonId, bestScore = 80) => ({ lessonId, bestScore });

test('lessonDone: ab 80 % bestem Ergebnis', () => {
  assert.equal(lessonDone(null), false);
  assert.equal(lessonDone({ bestScore: 79 }), false);
  assert.equal(lessonDone({ bestScore: 80 }), true);
});

test('grammarPath: Reihenfolge nach Niveau und order, genau eine Empfehlung', () => {
  const path = grammarPath(pathLessons, []);
  assert.deepEqual(path.map((s) => s.lesson.id), ['a1', 'a2', 'b1']);
  assert.deepEqual(path.map((s) => s.state), ['next', 'later', 'later']);
});

test('grammarPath: geschaffte Lektionen überspringen, auch wenn eine spätere zuerst geschafft wurde', () => {
  const path = grammarPath(pathLessons, [done('a2'), done('a1', 50)]);
  assert.deepEqual(path.map((s) => s.state), ['next', 'done', 'later']);
  assert.equal(nextLesson(pathLessons, [done('a1'), done('a2')]).id, 'b1');
  assert.equal(nextLesson(pathLessons, [done('a1'), done('a2'), done('b1')]), null);
});

test('grammarBadges: Abzeichen, wenn alle Lektionen eines Niveaus geschafft sind', () => {
  const badges = grammarBadges(pathLessons, [done('a1'), done('a2', 100), done('b1', 60)]);
  assert.deepEqual(badges, [
    { level: 'A1', done: 2, total: 2, earned: true },
    { level: 'B1', done: 0, total: 1, earned: false },
  ]);
});

test('grammarBadges: ein Abzeichen bleibt, auch wenn die Lektion später wieder in Phase 1 fällt', () => {
  const fellBack = { lessonId: 'b1', bestScore: 90, phase: 1, learned: false };
  assert.equal(grammarBadges(pathLessons, [fellBack]).find((b) => b.level === 'B1').earned, true);
});
