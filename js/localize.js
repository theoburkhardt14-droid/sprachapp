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
