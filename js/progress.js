// Fortschritt nach Niveau (A1–C2) und Tagesziel.
//
// Reine Funktionen ohne Browser und Datenbank, damit sie testbar bleiben.
//
// Wie Fortschritt gezählt wird:
//   Jede Karte und jede Grammatik-Lektion zählt mit ihrer Phase anteilig:
//   Phase 3 von 6 = halb geschafft, gelernt = ganz geschafft.
//   So bewegt sich der Balken schon nach den ersten Runden und nicht erst
//   nach Monaten, wenn das erste Wort alle 6 Phasen durchlaufen hat.

import { MAX_PHASE } from './srs.js';

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

// Anteil 0 bis 1 für einen Lernstand (Karte in einer Richtung oder Lektion)
export function phaseCredit(p) {
  if (!p) return 0;
  if (p.learned) return 1;
  return Math.max(0, Math.min(MAX_PHASE, p.phase ?? 0)) / MAX_PHASE;
}

// Fortschritt je Niveau.
// directions: abgefragte Richtungen, z. B. ['toBase'] oder ['toBase', 'toTarget']
export function levelOverview({ cards = [], progress = [], directions = ['toBase'], lessons = [], lessonProgress = [] }) {
  const progressMap = new Map(progress.map((p) => [`${p.cardId}|${p.direction}`, p]));
  const lessonMap = new Map(lessonProgress.map((p) => [p.lessonId, p]));

  return LEVELS.map((level) => {
    const levelCards = cards.filter((c) => c.level === level);
    const levelLessons = lessons.filter((l) => l.level === level);

    let credit = 0;
    const words = { total: levelCards.length, learned: 0, started: 0 };
    for (const card of levelCards) {
      const states = directions.map((d) => progressMap.get(`${card.id}|${d}`));
      const cardCredit = states.reduce((sum, p) => sum + phaseCredit(p), 0) / directions.length;
      credit += cardCredit;
      if (states.every((p) => p?.learned)) words.learned++;
      else if (states.some((p) => (p?.phase ?? 0) >= 1 || p?.learned)) words.started++;
    }

    const grammar = { total: levelLessons.length, learned: 0, started: 0 };
    for (const lesson of levelLessons) {
      const p = lessonMap.get(lesson.id);
      credit += phaseCredit(p);
      if (p?.learned) grammar.learned++;
      else if ((p?.phase ?? 0) >= 1) grammar.started++;
    }

    const items = words.total + grammar.total;
    return { level, words, grammar, items, ratio: items ? credit / items : 0 };
  });
}

// Aktuelles Niveau: das erste mit Inhalten, das noch nicht ganz geschafft ist.
// Sind alle geschafft, das höchste mit Inhalten. Ohne Inhalte: null.
export function currentLevel(overview) {
  const withContent = overview.filter((l) => l.items > 0);
  if (!withContent.length) return null;
  return withContent.find((l) => l.ratio < 1) ?? withContent[withContent.length - 1];
}

// Gesamtweg bis C2: jedes Niveau ist ein Sechstel.
// Niveaus ohne Inhalte zählen noch mit 0.
export function overallRatio(overview) {
  return overview.reduce((sum, l) => sum + l.ratio, 0) / LEVELS.length;
}

// ---------- Tagesziel und Tagesprotokoll ----------

// Ein Tag im Protokoll: { date: '2026-12-04', answers: 12, correct: 10 }
export function emptyDay(date) {
  return { date, answers: 0, correct: 0 };
}

// Eine Antwort eintragen. fix = true heißt: "Ich hatte recht" (nur die Wertung ändert sich).
export function recordAnswer(day, { correct = false, fix = false } = {}) {
  if (fix) return { ...day, correct: Math.min(day.answers, day.correct + 1) };
  return { ...day, answers: day.answers + 1, correct: day.correct + (correct ? 1 : 0) };
}

// Stand beim Tagesziel. goal 0 = kein Ziel.
export function goalStatus(day, goal) {
  const done = day?.answers ?? 0;
  if (!goal) return { active: false, done, goal: 0, reached: false, ratio: 0 };
  return { active: true, done, goal, reached: done >= goal, ratio: Math.min(1, done / goal) };
}

// Gesamtzahlen aus dem Protokoll (ohne Serien und ohne verpasste Tage)
export function activityTotals(activity = []) {
  const days = activity.filter((d) => d.answers > 0);
  const answers = days.reduce((sum, d) => sum + d.answers, 0);
  const correct = days.reduce((sum, d) => sum + d.correct, 0);
  return { days: days.length, answers, correct, accuracy: answers ? correct / answers : 0 };
}
