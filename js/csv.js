// CSV-Import und -Export für Wortlisten.
//
// Format (Excel-freundlich):
//   - Spalten mit Semikolon getrennt. Beim Import werden auch Komma und Tab erkannt.
//   - Erste Zeile = Überschriften, z. B.:
//       spanisch;deutsch;beispielsatz;beispiel_deutsch;notiz;varianten;thema
//   - Mehrere Werte in einem Feld mit | trennen: "(das) Haus | (das) Zuhause"
//   - Ohne Überschrift gilt die Reihenfolge: Wort; Übersetzung; Beispielsatz; Übersetzung des Satzes; Notiz
//
// Auch diese Datei ist "rein" und wird in tests/csv.test.js getestet.

import { normalize, displayText } from './answer-check.js';
import { t } from './i18n.js';

// ---------- Lesen ----------

function detectDelimiter(text) {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? '';
  const counts = { ';': 0, ',': 0, '\t': 0 };
  let inQuotes = false;
  for (const ch of firstLine) {
    if (ch === '"') inQuotes = !inQuotes;
    else if (!inQuotes && ch in counts) counts[ch]++;
  }
  const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return best[1] > 0 ? best[0] : ';';
}

// Zerlegt CSV-Text in Zeilen und Felder. Versteht Anführungszeichen ("a;b" und "" für ").
export function parseCsv(text, delimiter) {
  const src = String(text ?? '').replace(/^﻿/, ''); // BOM von Excel entfernen
  const sep = delimiter ?? detectDelimiter(src);
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"' && src[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"' && field.trim() === '') {
      inQuotes = true;
      field = '';
    } else if (ch === sep) {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  row.push(field);
  rows.push(row);

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function splitMulti(value) {
  return String(value ?? '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);
}

function headerKey(text) {
  return normalize(text).replace(/[_-]/g, ' ').replace(/\s+/g, ' ');
}

function columnAliases(targetName, baseName) {
  const t = headerKey(targetName);
  const b = headerKey(baseName);
  return {
    term: [t, 'wort', 'fremdsprache', 'begriff', 'term'],
    translations: [b, 'übersetzung', 'uebersetzung', 'bedeutung', 'translation', 'translations'],
    example: ['beispielsatz', 'beispiel', 'example', `beispielsatz ${t}`],
    exampleTranslation: [`beispiel ${b}`, `beispielsatz ${b}`, 'beispielübersetzung', 'übersetzung beispiel', 'example translation'],
    note: ['notiz', 'anmerkung', 'note'],
    alternatives: ['varianten', 'alternativen', 'alternatives'],
    topics: ['thema', 'themen', 'topic', 'topics'],
    ipa: ['lautschrift', 'ipa', 'aussprache'],
  };
}

const POSITIONAL = ['term', 'translations', 'example', 'exampleTranslation', 'note'];

function defaultId() {
  return `own-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

// Macht aus CSV-Text neue Karten für die Liste deckId.
// Gibt { cards, skipped, errors } zurück. skipped = Doppelte, die schon existieren.
export function cardsFromCsv(
  text,
  { deckId, existing = [], targetName = 'Spanisch', baseName = 'Deutsch', makeId = defaultId, today = '' } = {}
) {
  const rows = parseCsv(text);
  const errors = [];
  if (rows.length === 0) return { cards: [], skipped: 0, errors: [t('Die Datei ist leer.')] };

  // Überschrift erkennen
  const aliases = columnAliases(targetName, baseName);
  const first = rows[0].map(headerKey);
  const columns = {};
  for (const [field, names] of Object.entries(aliases)) {
    const index = first.findIndex((h) => names.includes(h));
    if (index !== -1) columns[field] = index;
  }
  const hasHeader = columns.term !== undefined && columns.translations !== undefined;
  if (!hasHeader) POSITIONAL.forEach((field, i) => (columns[field] = i));
  const dataRows = hasHeader ? rows.slice(1) : rows;
  const firstLine = hasHeader ? 2 : 1;

  const key = (term) => normalize(displayText(term));
  const seen = new Set(existing.filter((c) => c.deckId === deckId).map((c) => key(c.term)));
  const cards = [];
  let skipped = 0;

  dataRows.forEach((row, i) => {
    const cell = (field) => (columns[field] !== undefined ? (row[columns[field]] ?? '').trim() : '');
    const term = cell('term');
    const translations = splitMulti(cell('translations'));
    if (!term || translations.length === 0) {
      errors.push(t('Zeile {line}: Wort oder Übersetzung fehlt.', { line: firstLine + i }));
      return;
    }
    if (seen.has(key(term))) {
      skipped++;
      return;
    }
    seen.add(key(term));
    cards.push({
      id: makeId(),
      deckId,
      term,
      alternatives: splitMulti(cell('alternatives')),
      translations,
      example: cell('example'),
      exampleTranslation: cell('exampleTranslation'),
      note: cell('note'),
      topics: splitMulti(cell('topics')),
      ipa: cell('ipa'),
      level: '',
      createdAt: today,
    });
  });

  return { cards, skipped, errors };
}

// ---------- Schreiben ----------

function quote(value, sep) {
  const text = String(value ?? '');
  return /["\r\n]/.test(text) || text.includes(sep) || text !== text.trim()
    ? `"${text.replace(/"/g, '""')}"`
    : text;
}

export function cardsToCsv(cards, { targetName = 'Spanisch', baseName = 'Deutsch', sep = ';' } = {}) {
  const t = targetName.toLowerCase();
  const b = baseName.toLowerCase();
  const header = [t, b, 'beispielsatz', `beispiel_${b}`, 'notiz', 'varianten', 'thema', 'lautschrift'];
  const lines = [header.join(sep)];
  for (const c of cards) {
    lines.push(
      [
        c.term,
        (c.translations ?? []).join(' | '),
        c.example,
        c.exampleTranslation,
        c.note,
        (c.alternatives ?? []).join(' | '),
        (c.topics ?? []).join(' | '),
        c.ipa ?? '',
      ]
        .map((v) => quote(v, sep))
        .join(sep)
    );
  }
  return lines.join('\r\n') + '\r\n';
}
