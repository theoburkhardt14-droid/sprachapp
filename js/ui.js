// Kleine Helfer zum Bauen der Oberfläche.
//
// h('button', { class: 'primary', onclick: fn }, 'Text') erzeugt <button class="primary">Text</button>.
// Texte werden immer als Text eingefügt, nie als HTML. Das schützt vor kaputten
// oder gefährlichen Eingaben.

import { t, locale } from './i18n.js';

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs ?? {})) {
    if (value === false || value === null || value === undefined) continue;
    if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2), value);
    } else if (key === 'class') {
      el.className = value;
    } else if (key === 'value') {
      el.value = value;
    } else if (key === 'checked') {
      el.checked = Boolean(value);
    } else if (value === true) {
      el.setAttribute(key, '');
    } else {
      el.setAttribute(key, value);
    }
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

// Text als Datei herunterladen
export function downloadText(filename, text, type = 'text/plain') {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Dateiname ohne Sonderzeichen: "Meine Liste!" → "meine-liste"
export function slug(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'liste';
}

// Inhalt eines Elements komplett ersetzen.
export function mount(container, ...children) {
  container.replaceChildren(...children.flat(Infinity).filter(Boolean));
}

// Datum "2026-12-05" freundlich anzeigen: "morgen", "Sa., 5. Dezember"
export function formatDue(dateKey, today) {
  if (!dateKey) return '–';
  if (dateKey <= today) return t('heute');
  const diff = Math.round((Date.parse(dateKey) - Date.parse(today)) / 86400000);
  if (diff === 1) return t('morgen');
  const date = new Date(`${dateKey}T12:00:00`);
  // Monat ausgeschrieben, damit kein Punkt am Ende steht ("7. Dez." + "." wäre doppelt)
  return date.toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'long' });
}

// Deutsche Namen. So stehen sie auch als Spaltennamen in CSV-Dateien.
export const LANG_NAMES = { es: 'Spanisch', de: 'Deutsch', en: 'Englisch', fr: 'Französisch', it: 'Italienisch' };

export function csvLangName(code) {
  return LANG_NAMES[code] ?? code;
}

// Name einer Sprache in der Sprache der Oberfläche
export function langName(code) {
  return LANG_NAMES[code] ? t(LANG_NAMES[code]) : code;
}

export function directionLabel(direction, targetLang = 'es', baseLang = 'de') {
  return direction === 'toTarget'
    ? `${langName(baseLang)} → ${langName(targetLang)}`
    : `${langName(targetLang)} → ${langName(baseLang)}`;
}
