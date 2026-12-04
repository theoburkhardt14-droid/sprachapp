// Baut eine Grammatik-Lektion aus kurzer Schreibweise.
// Wird von grammar-es.js (A1), grammar-es-a2.js und grammar-es-b1.js benutzt.
//
// Aufbau einer Lektion:
//   blocks     Erklärung: { type: 'text' | 'table' | 'examples' | 'tip', ... }
//   exercises  Übungen: [Satz mit Lücke {{Antwort}}, Hinweis, Übersetzung, Begründung (optional)]
//              Mehrere richtige Antworten: {{a|b}}
//
// IDs nie ändern, sonst geht der Lernstand verloren.

export function makeLesson(level) {
  return (id, order, title, summary, blocks, exercises) => ({
    id,
    order,
    lang: 'es',
    level,
    title,
    summary,
    blocks,
    exercises: exercises.map(([sentence, hint, translation, explain = ''], i) => ({
      id: `${id}-${i + 1}`,
      sentence,
      hint,
      translation,
      explain,
    })),
  });
}
