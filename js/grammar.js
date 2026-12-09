// Grammatik: Übungen prüfen, Runden zusammenstellen, Lektionen im Karteikasten.
//
// Eine Lektion hat einen Lernstand wie eine Vokabel (Phase 1–6, fällig am …).
//   - Erste komplette Übungsrunde → Lektion kommt in Phase 1.
//   - Wiederholung (5 gemischte Aufgaben): ab 80 % richtig eine Phase weiter, sonst zurück in Phase 1.
//   - Übt man eine Lektion, die nicht fällig ist, ändert sich die Phase nicht (nur das beste Ergebnis).
// Die Phasen-Regeln selbst stehen in srs.js und werden hier wiederverwendet.

import { parseCloze } from './session.js';
import { checkAnswer } from './answer-check.js';
import { introduce, review, isDue } from './srs.js';
import { LEVELS } from './progress.js';

export const PASS_RATIO = 0.8;
export const REVIEW_SIZE = 5;

// Satz mit Lücke zerlegen: "Yo {{soy|estoy}} …" → { before, after, solutions: ['soy', 'estoy'] }
export function parseExercise(exercise) {
  const cloze = parseCloze(exercise.sentence);
  if (!cloze) return null;
  return {
    before: cloze.before,
    after: cloze.after,
    solutions: cloze.answer.split('|').map((s) => s.trim()).filter(Boolean),
  };
}

// Vollständiger Satz mit der (ersten) richtigen Antwort
export function fullSentence(exercise) {
  const p = parseExercise(exercise);
  return p ? `${p.before}${p.solutions[0]}${p.after}` : exercise.sentence;
}

// Grammatik ist streng: keine Tippfehler-Toleranz, denn hier geht es genau um Endungen.
// Fehlende Akzente zählen als richtig, aber mit Hinweis (wie bei den Vokabeln).
export function checkExercise(exercise, input) {
  const p = parseExercise(exercise);
  return checkAnswer(input, p ? p.solutions : [], { typoTolerance: false });
}

// Zufällige Auswahl für eine Wiederholung
export function pickReviewExercises(lesson, n = REVIEW_SIZE, random = Math.random) {
  const list = [...lesson.exercises];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list.slice(0, n);
}

// Ergebnis einer Runde: nur der erste Versuch je Aufgabe zählt.
export function scoreRound(firstTryResults) {
  const total = firstTryResults.length;
  const correct = firstTryResults.filter(Boolean).length;
  const ratio = total ? correct / total : 0;
  return { correct, total, ratio, passed: total > 0 && ratio >= PASS_RATIO };
}

export function newLessonProgress(lessonId) {
  return {
    lessonId,
    phase: 0,
    due: null,
    learned: false,
    lastReviewed: null,
    correctCount: 0,
    wrongCount: 0,
    bestScore: 0,
  };
}

// Zählt diese Runde für den Karteikasten? Ja, wenn die Lektion neu oder fällig ist.
export function countsForBox(progress, today) {
  return !progress || progress.phase < 1 || isDue(progress, today);
}

// Ergebnis einer Runde auf den Lernstand anwenden.
export function applyLessonResult(progress, { passed, ratio }, today, intervals) {
  const before = progress ?? newLessonProgress(null);
  const best = Math.max(before.bestScore ?? 0, Math.round(ratio * 100));
  if (!countsForBox(before, today)) return { ...before, bestScore: best };
  const after = before.phase < 1 ? introduce(before, passed, today, intervals) : review(before, passed, today, intervals);
  return { ...after, bestScore: best };
}

// Fällige Lektionen, die am längsten fälligen zuerst
export function dueLessons(lessons, progressList, today) {
  const byId = new Map(progressList.map((p) => [p.lessonId, p]));
  return lessons
    .filter((l) => isDue(byId.get(l.id), today))
    .sort((a, b) => byId.get(a.id).due.localeCompare(byId.get(b.id).due) || a.order - b.order);
}

// ---------- Lernpfad und Abzeichen ----------
// Eine Lektion ist "geschafft", sobald eine Runde mindestens 80 % richtig hatte (bestes Ergebnis).
// Das beste Ergebnis sinkt nie, darum bleibt "geschafft" (und ein Abzeichen) für immer.
// Gesperrt wird nichts: Der Pfad empfiehlt nur die nächste Lektion.

export function lessonDone(progress) {
  return (progress?.bestScore ?? 0) >= PASS_RATIO * 100;
}

// Niveaus in fester Reihenfolge A1 … C2, unbekannte ans Ende
function levelRank(level) {
  const i = LEVELS.indexOf(level);
  return i === -1 ? LEVELS.length : i;
}

// Lektionen in Pfad-Reihenfolge (erst Niveau, dann order) mit Zustand:
// 'done' = geschafft, 'next' = als Nächstes empfohlen (genau eine), 'later' = kommt danach
export function grammarPath(lessons, progressList = []) {
  const byId = new Map(progressList.map((p) => [p.lessonId, p]));
  const ordered = [...lessons].sort((a, b) => levelRank(a.level) - levelRank(b.level) || a.order - b.order);
  let nextGiven = false;
  return ordered.map((lesson) => {
    let state = 'later';
    if (lessonDone(byId.get(lesson.id))) state = 'done';
    else if (!nextGiven) {
      state = 'next';
      nextGiven = true;
    }
    return { lesson, state };
  });
}

// Die empfohlene nächste Lektion (oder null, wenn alles geschafft ist)
export function nextLesson(lessons, progressList = []) {
  return grammarPath(lessons, progressList).find((s) => s.state === 'next')?.lesson ?? null;
}

// Ein Abzeichen je Niveau: alle Lektionen des Niveaus geschafft
export function grammarBadges(lessons, progressList = []) {
  const path = grammarPath(lessons, progressList);
  const levels = [...new Set(path.map((s) => s.lesson.level))];
  return levels.map((level) => {
    const steps = path.filter((s) => s.lesson.level === level);
    const done = steps.filter((s) => s.state === 'done').length;
    return { level, done, total: steps.length, earned: done === steps.length };
  });
}
