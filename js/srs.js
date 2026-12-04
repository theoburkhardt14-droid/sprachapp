// Wiederholungslogik: Karteikasten mit 6 Phasen.
//
// Regeln:
// - Eine neue Karte kommt nach dem ersten Kennenlernen in Phase 1.
// - Eine Karte in Phase p wird erst nach intervals[p-1] Tagen wieder abgefragt.
// - Richtig → eine Phase weiter. Richtig in Phase 6 → "gelernt".
// - Falsch → zurück in Phase 1.
// - Gelernte Karten ändern sich beim freiwilligen Üben nicht mehr.
//
// Diese Datei kennt weder Browser noch Datenbank. Sie bekommt Daten
// und gibt neue Daten zurück. Deshalb lässt sie sich gut testen (tests/srs.test.js).

export const MAX_PHASE = 6;
export const DEFAULT_INTERVALS = [1, 3, 7, 21, 60, 180];

// ---------- Datum ----------
// Wir rechnen mit Kalendertagen als Text "JJJJ-MM-TT".
// So bedeutet "in 1 Tag" einfach "morgen", egal zu welcher Uhrzeit man lernt.

export function toDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(dateKey, days) {
  const [y, m, d] = dateKey.split('-').map(Number);
  // Rechnen in UTC vermeidet Fehler bei der Zeitumstellung.
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().slice(0, 10);
}

// ---------- Intervalle ----------

// Prüft Eingaben aus den Einstellungen. Ungültig → Standardwerte.
export function normalizeIntervals(intervals) {
  if (!Array.isArray(intervals) || intervals.length !== MAX_PHASE) {
    return [...DEFAULT_INTERVALS];
  }
  const nums = intervals.map(Number);
  const valid = nums.every((n) => Number.isInteger(n) && n >= 1 && n <= 3650);
  return valid ? nums : [...DEFAULT_INTERVALS];
}

// ---------- Fortschritt ----------

// Leerer Fortschritt für eine Karte in einer Richtung, die noch nie gelernt wurde.
export function newProgress(cardId, direction) {
  return {
    cardId,
    direction, // 'toBase' (Spanisch → Deutsch) oder 'toTarget' (Deutsch → Spanisch)
    phase: 0, // 0 = noch neu, 1–6 = Phasen
    due: null,
    learned: false,
    lastReviewed: null,
    correctCount: 0,
    wrongCount: 0,
  };
}

export function isDue(progress, today) {
  if (!progress || progress.learned || progress.phase < 1) return false;
  return progress.due !== null && progress.due <= today;
}

// Erstes Kennenlernen einer neuen Karte: Sie kommt in Phase 1
// und wird nach intervals[0] Tagen (Standard: morgen) wieder abgefragt.
export function introduce(progress, correct, today, intervals = DEFAULT_INTERVALS) {
  const iv = normalizeIntervals(intervals);
  return {
    ...progress,
    phase: 1,
    due: addDays(today, iv[0]),
    learned: false,
    lastReviewed: today,
    correctCount: progress.correctCount + (correct ? 1 : 0),
    wrongCount: progress.wrongCount + (correct ? 0 : 1),
  };
}

// Kernfunktion: Ergebnis einer Abfrage anwenden.
export function review(progress, correct, today, intervals = DEFAULT_INTERVALS) {
  const iv = normalizeIntervals(intervals);
  const counts = {
    lastReviewed: today,
    correctCount: progress.correctCount + (correct ? 1 : 0),
    wrongCount: progress.wrongCount + (correct ? 0 : 1),
  };

  // Schutz: Eine gelernte Karte fällt nie zurück.
  if (progress.learned) {
    return { ...progress, ...counts };
  }

  // Noch neue Karte → erst einmal kennenlernen.
  if (progress.phase < 1) {
    return introduce(progress, correct, today, iv);
  }

  if (!correct) {
    return { ...progress, ...counts, phase: 1, due: addDays(today, iv[0]) };
  }

  if (progress.phase >= MAX_PHASE) {
    return { ...progress, ...counts, phase: MAX_PHASE, due: null, learned: true };
  }

  const nextPhase = progress.phase + 1;
  return { ...progress, ...counts, phase: nextPhase, due: addDays(today, iv[nextPhase - 1]) };
}
