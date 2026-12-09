import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TARGET_LANGS, setTarget, getTarget, targetInfo, speechVariant, dataForTarget, upgradeBadgeKey } from '../js/languages.js';
import { VOICE_PREFS } from '../js/speech.js';

test('Lernsprachen: Startliste und Grammatik passen zur Sprache', () => {
  for (const lang of TARGET_LANGS) {
    assert.equal(lang.deck.targetLang, lang.code, `${lang.code}: Startliste`);
    assert.ok(lang.cardsSince(0).every((c) => c.deckId === lang.deck.id), `${lang.code}: Karten gehören zur Startliste`);
    assert.ok(lang.grammar.every((l) => l.id.startsWith(`${lang.code}-`)), `${lang.code}: Lektions-IDs`);
    assert.ok(VOICE_PREFS[lang.voice], `${lang.code}: Stimme`);
  }
  assert.equal(new Set(TARGET_LANGS.map((l) => l.code)).size, TARGET_LANGS.length);
});

test('setTarget: nur bekannte Sprachen, sonst Spanisch', () => {
  setTarget('xx');
  assert.equal(getTarget(), 'es');
  setTarget('fr');
  assert.equal(targetInfo().code, 'fr');
  setTarget('es');
  assert.equal(targetInfo().code, 'es');
});

test('speechVariant: Spanisch nach Einstellung', () => {
  assert.equal(speechVariant({ pronunciation: 'latam' }, 'es'), 'latam');
  // Französisch hat nur eine Stimme, die Spanisch-Einstellung zählt dort nicht
  assert.equal(speechVariant({ pronunciation: 'latam' }, 'fr'), 'fr-FR');
});

test('dataForTarget: nur Karten, Lernstand, Lektionen und Abzeichen der Sprache', () => {
  const all = {
    decks: [{ id: 'es-start', targetLang: 'es' }, { id: 'fr-start', targetLang: 'fr' }, { id: 'alt' }],
    cards: [{ id: 'e1', deckId: 'es-start' }, { id: 'f1', deckId: 'fr-start' }, { id: 'a1', deckId: 'alt' }],
    progress: [{ cardId: 'e1' }, { cardId: 'f1' }, { cardId: 'a1' }],
    lessonProgress: [{ lessonId: 'es-a1-gustar' }, { lessonId: 'fr-a1-etre' }],
    badges: [{ key: 'es|A1|sport' }, { key: 'fr|A1|sport' }],
    activity: [{ date: '2026-12-01' }],
  };
  const es = dataForTarget(all, 'es');
  assert.deepEqual(es.decks.map((d) => d.id), ['es-start', 'alt'], 'Listen ohne Sprache sind Spanisch');
  assert.deepEqual(es.cards.map((c) => c.id), ['e1', 'a1']);
  assert.deepEqual(es.progress.map((p) => p.cardId), ['e1', 'a1']);
  assert.deepEqual(es.lessonProgress.map((p) => p.lessonId), ['es-a1-gustar']);
  assert.deepEqual(es.badges.map((b) => b.key), ['A1|sport']);
  assert.equal(es.activity.length, 1, 'Tagesziel gilt für alle Sprachen');
});

test('upgradeBadgeKey: alte Schlüssel ohne Sprache waren Spanisch', () => {
  assert.equal(upgradeBadgeKey('A1|sport'), 'es|A1|sport');
  assert.equal(upgradeBadgeKey('fr|A1|sport'), 'fr|A1|sport');
});
