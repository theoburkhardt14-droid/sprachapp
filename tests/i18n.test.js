import { test } from 'node:test';
import assert from 'node:assert/strict';
import { t, tn, setLang, getLang, detectLang, langInfo } from '../js/i18n.js';
import { EN } from '../js/i18n-en.js';
import { cleanSettings } from '../js/db.js';
import { collectKeys } from './i18n-keys.js';

// {name} ist ein Platzhalter, {{Wort}} dagegen die Lücken-Schreibweise im Beispielsatz
const placeholders = (text) => [...text.matchAll(/(?<!\{)\{(\w+)\}(?!\})/g)].map((m) => m[1]).sort();

test('jeder Text der Oberfläche hat eine englische Übersetzung', () => {
  const missing = [...collectKeys()].filter((key) => !(key in EN));
  assert.deepEqual(missing, []);
});

test('englische Texte haben dieselben Platzhalter wie die deutschen', () => {
  for (const [de, en] of Object.entries(EN)) {
    assert.deepEqual(placeholders(en), placeholders(de), de);
  }
});

test('keine veralteten Einträge in der englischen Liste', () => {
  const keys = collectKeys();
  const unused = Object.keys(EN).filter((key) => !keys.has(key));
  assert.deepEqual(unused, []);
});

test('t() übersetzt und füllt Platzhalter', () => {
  setLang('de');
  assert.equal(t('Phase {n}', { n: 3 }), 'Phase 3');
  setLang('en');
  assert.equal(t('Lernrunde starten'), 'Start a round');
  assert.equal(t('{done} von {total} · {kind}', { done: 2, total: 9, kind: 'x' }), '2 of 9 · x');
  assert.equal(tn(1, '{n} Karte', '{n} Karten'), '1 card');
  assert.equal(tn(4, '{n} Karte', '{n} Karten'), '4 cards');
  // unbekannter Text bleibt, wie er ist
  assert.equal(t('Gibt es nicht'), 'Gibt es nicht');
  setLang('de');
});

test('setLang nimmt nur bekannte Sprachen an', () => {
  setLang('fr');
  assert.equal(getLang(), 'de');
  setLang('en');
  assert.equal(langInfo().name, 'English');
  setLang('de');
  assert.equal(langInfo().name, 'Deutsch');
});

test('detectLang folgt der Gerätesprache, sonst Englisch', () => {
  assert.equal(detectLang(['en-US', 'de-DE']), 'en');
  assert.equal(detectLang(['de-AT']), 'de');
  assert.equal(detectLang(['fr-FR', 'en-GB']), 'en');
  assert.equal(detectLang(['fr-FR']), 'en');
  assert.equal(detectLang([]), 'en');
});

test('Einstellung uiLang: de, en oder null (= wie das Gerät)', () => {
  assert.equal(cleanSettings({}).uiLang, null);
  assert.equal(cleanSettings({ uiLang: 'en' }).uiLang, 'en');
  assert.equal(cleanSettings({ uiLang: 'de' }).uiLang, 'de');
  assert.equal(cleanSettings({ uiLang: 'xx' }).uiLang, null);
});
