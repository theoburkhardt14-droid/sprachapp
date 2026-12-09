// Sammelt alle deutschen Oberflächentexte aus dem Quelltext (für tests/i18n.test.js).
// Gefunden werden: t('…'), tn(n, '…', '…'), Texte in data-i18n="…" (index.html)
// und Texte, die erst zur Laufzeit an t() gehen (Themen, Ziele, Niveaus, Sprachnamen, Listennamen).

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { TOPICS, STARTER_DECK } from '../data/starter-es.js';
import { STARTER_DECK as FR_DECK } from '../data/starter-fr.js';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

function read(path) {
  return readFileSync(join(root, path), 'utf8');
}

// Einfacher String in einfachen Anführungszeichen (mit \' erlaubt)
const STR = "'((?:[^'\\\\]|\\\\.)*)'";

function unescape(s) {
  return s.replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}

export function sourceFiles() {
  const files = ['js/' + 'app.js'];
  for (const dir of ['js', 'js/views']) {
    for (const name of readdirSync(join(root, dir))) {
      // i18n.js selbst nicht: dort stehen nur Beispiele in Kommentaren
      if (name.endsWith('.js') && !name.startsWith('i18n')) files.push(`${dir}/${name}`);
    }
  }
  return [...new Set(files)];
}

export function collectKeys() {
  const keys = new Set();
  const add = (s) => keys.add(unescape(s));

  for (const file of sourceFiles()) {
    const src = read(file);
    for (const m of src.matchAll(new RegExp(`\\bt\\(${STR}`, 'g'))) add(m[1]);
    // tn(anzahl, 'einzahl', 'mehrzahl')
    for (const m of src.matchAll(new RegExp(`\\btn\\([^,]+,\\s*${STR},\\s*${STR}`, 'g'))) {
      add(m[1]);
      add(m[2]);
    }
    // t(bedingung ? 'a' : 'b')
    for (const m of src.matchAll(new RegExp(`\\bt\\([^'()]+\\?\\s*${STR}\\s*:\\s*${STR}`, 'g'))) {
      add(m[1]);
      add(m[2]);
    }
  }

  // Werte, die zur Laufzeit übersetzt werden
  const welcome = read('js/views/welcome.js');
  for (const m of welcome.matchAll(new RegExp(`(?:label|hint): ${STR}`, 'g'))) add(m[1]);
  const grammar = read('js/views/grammar.js');
  for (const m of grammar.match(/LEVEL_NAMES = \{[^}]+\}/)[0].matchAll(new RegExp(STR, 'g'))) add(m[1]);
  const ui = read('js/ui.js');
  for (const m of ui.match(/LANG_NAMES = \{[^}]+\}/)[0].matchAll(new RegExp(STR, 'g'))) add(m[1]);
  for (const topic of TOPICS) keys.add(topic.label);
  keys.add(STARTER_DECK.name);
  keys.add(FR_DECK.name);
  keys.add('Eigene Wörter');

  const html = read('index.html');
  for (const m of html.matchAll(/data-i18n(?:-label)?="([^"]+)"/g)) keys.add(m[1]);

  return keys;
}
