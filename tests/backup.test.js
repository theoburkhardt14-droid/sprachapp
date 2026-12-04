import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateBackup, BACKUP_FORMAT } from '../js/backup.js';
import { STARTER_CARDS, STARTER_DECK } from '../data/starter-es.js';
import { parseCloze } from '../js/session.js';
import { checkAnswer } from '../js/answer-check.js';

const valid = {
  format: BACKUP_FORMAT,
  version: 1,
  decks: [STARTER_DECK],
  cards: STARTER_CARDS.slice(0, 2),
  progress: [{ cardId: STARTER_CARDS[0].id, direction: 'toBase', phase: 2, due: '2026-12-05' }],
  settings: { newPerSession: 999, direction: 'both' },
};

test('gültige Sicherung wird angenommen, Einstellungen werden bereinigt', () => {
  const clean = validateBackup(valid);
  assert.equal(clean.cards.length, 2);
  assert.equal(clean.settings.newPerSession, 50);
  assert.equal(clean.settings.direction, 'both');
  assert.deepEqual(clean.settings.intervals, [1, 3, 7, 21, 60, 180]);
});

test('fremde oder kaputte Dateien werden abgelehnt', () => {
  assert.throws(() => validateBackup(null), /keine Sicherung/);
  assert.throws(() => validateBackup({ format: 'x' }), /keine Sicherung/);
  assert.throws(() => validateBackup({ ...valid, version: 99 }), /neueren Version/);
  assert.throws(() => validateBackup({ ...valid, cards: 'x' }), /fehlt/);
  assert.throws(() => validateBackup({ ...valid, cards: [{ id: 1 }] }), /fehlerhafte Karten/);
  assert.throws(
    () => validateBackup({ ...valid, progress: [{ cardId: 'a', direction: 'quer' }] }),
    /Lernstand/
  );
});

test('Startliste: eindeutige IDs, jede Karte vollständig', () => {
  const ids = new Set(STARTER_CARDS.map((c) => c.id));
  assert.equal(ids.size, STARTER_CARDS.length);
  assert.ok(STARTER_CARDS.length >= 50);
  for (const c of STARTER_CARDS) {
    assert.ok(c.term && c.translations.length > 0, c.id);
    assert.ok(parseCloze(c.example), `Lücke fehlt in ${c.id}`);
  }
});

test('Startliste: die Lücke passt zum Wort (ohne Artikel)', () => {
  for (const c of STARTER_CARDS) {
    const { answer } = parseCloze(c.example);
    assert.equal(checkAnswer(answer, [c.term], { typoTolerance: false }).result, 'correct', c.id);
  }
});
