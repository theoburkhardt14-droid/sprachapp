// Karten in der Sprache der Oberfläche zeigen.
//
// In der Datenbank bleibt jede Karte, wie sie ist (Deutsch). Für Englisch kommen Übersetzungen,
// Beispiel-Übersetzung und Notiz aus einer Liste nach Karten-ID (data/starter-en.js).
// Der Lernstand hängt an der Karten-ID und bleibt deshalb beim Sprachwechsel gleich.
// Diese Datei ist rein (kein DOM, keine Datenbank) und damit testbar.

// dicts: { en: { 'es-start-001': { translations, exampleTranslation, note } } }
export function localizeCard(card, lang, dicts = {}) {
  const entry = dicts[lang]?.[card.id];
  if (!entry) return card;
  return {
    ...card,
    translations: entry.translations,
    exampleTranslation: entry.exampleTranslation,
    note: entry.note,
    shownLang: lang, // Sprache, in der Übersetzungen jetzt stehen (für "Antwort auf …")
  };
}

// Grammatik-Lektion in der Sprache der Oberfläche.
// Der spanische Teil (Lückensätze, Antworten, IDs) bleibt gleich, nur Erklärungen werden ersetzt.
// dicts: { en: { 'es-a1-articulos': { title, summary, blocks, exercises: [[hint, translation, explain], …] } } }
export function localizeLesson(lesson, lang, dicts = {}) {
  const entry = dicts[lang]?.[lesson.id];
  if (!entry) return lesson;
  return {
    ...lesson,
    title: entry.title,
    summary: entry.summary,
    blocks: entry.blocks,
    exercises: lesson.exercises.map((exercise, i) => {
      const row = entry.exercises[i];
      if (!row) return exercise;
      const [hint, translation, explain = ''] = row;
      return { ...exercise, hint, translation, explain };
    }),
  };
}
