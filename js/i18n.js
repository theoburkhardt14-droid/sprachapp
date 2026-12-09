// Sprache der Oberfläche (Deutsch oder Englisch).
//
// Im Code steht immer der deutsche Text: t('Lernrunde starten').
// Für Englisch schaut t() in js/i18n-en.js nach. Fehlt dort ein Text, bleibt er deutsch
// (ein Test in tests/i18n.test.js passt auf, dass nichts fehlt).
//
// Platzhalter in geschweiften Klammern: t('{n} von {total}', { n: 3, total: 10 }).
// Diese Datei ist rein (kein DOM, keine Datenbank) und damit testbar.

import { EN } from './i18n-en.js';

// Name und Flagge stehen jeweils in der eigenen Sprache
export const UI_LANGS = [
  { code: 'de', name: 'Deutsch', flag: 'icons/flag-de.svg', locale: 'de-DE' },
  { code: 'en', name: 'English', flag: 'icons/flag-gb.svg', locale: 'en-GB' },
];

const DICTS = { en: EN };

let current = 'de';

export function setLang(code) {
  current = UI_LANGS.some((l) => l.code === code) ? code : 'de';
}

export function getLang() {
  return current;
}

export function langInfo(code = current) {
  return UI_LANGS.find((l) => l.code === code) ?? UI_LANGS[0];
}

// Für Datums- und Zahlenformate
export function locale() {
  return langInfo().locale;
}

export function t(text, vars = {}) {
  const template = current === 'de' ? text : (DICTS[current]?.[text] ?? text);
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match));
}

// Einzahl oder Mehrzahl: tn(3, '{n} Karte', '{n} Karten') → "3 Karten"
export function tn(count, one, many, vars = {}) {
  return t(count === 1 ? one : many, { n: count, ...vars });
}

// Sprache beim allerersten Start: wie das Gerät, sonst Englisch.
// languages z. B. ['en-US', 'de'] (aus navigator.languages)
export function detectLang(languages = []) {
  for (const entry of languages) {
    const code = String(entry).toLowerCase().slice(0, 2);
    if (UI_LANGS.some((l) => l.code === code)) return code;
  }
  return 'en';
}
