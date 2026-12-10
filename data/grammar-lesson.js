// Baut eine Grammatik-Lektion aus kurzer Schreibweise.
// Wird von grammar-es*.js (Spanisch) und grammar-fr*.js (Französisch) benutzt.
//
// Aufbau einer Lektion:
//   blocks     Erklärung: { type: 'text' | 'table' | 'examples' | 'tip', ... }
//   exercises  Übungen: [Satz mit Lücke {{Antwort}}, Hinweis, Übersetzung, Begründung (optional)]
//              Mehrere richtige Antworten: {{a|b}}
//
// IDs nie ändern, sonst geht der Lernstand verloren.

export function makeLesson(level, lang = 'es') {
  return (id, order, title, summary, blocks, exercises) => ({
    id,
    order,
    lang,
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
