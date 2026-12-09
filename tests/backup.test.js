import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateBackup, BACKUP_FORMAT } from '../js/backup.js';
import { STARTER_CARDS, STARTER_DECK, STARTER_VERSION, TOPICS, starterCardsSince } from '../data/starter-es.js';
import { parseCloze } from '../js/session.js';
import { checkAnswer, displayText } from '../js/answer-check.js';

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

test('Grammatik-Lernstand: alte Sicherungen ohne, neue mit', () => {
  assert.deepEqual(validateBackup(valid).lessonProgress, []);
  const withLessons = { ...valid, lessonProgress: [{ lessonId: 'es-a1-gustar', phase: 2 }, { kaputt: true }] };
  assert.deepEqual(validateBackup(withLessons).lessonProgress, [{ lessonId: 'es-a1-gustar', phase: 2 }]);
});

test('Abzeichen der Wort-Pakete: alte Sicherungen ohne, neue bereinigt', () => {
  assert.deepEqual(validateBackup(valid).badges, []);
  // Alte Schlüssel ohne Sprache waren immer Spanisch
  const withBadges = { ...valid, badges: [{ key: 'A1|sport', earnedAt: '2026-12-01' }, { key: 'fr|A2|essen' }, { kaputt: true }] };
  assert.deepEqual(validateBackup(withBadges).badges, [
    { key: 'es|A1|sport', earnedAt: '2026-12-01' },
    { key: 'fr|A2|essen', earnedAt: null },
  ]);
});

test('Tagesprotokoll und Tagesziel: alte Sicherungen ohne, neue bereinigt', () => {
  assert.deepEqual(validateBackup(valid).activity, []);
  assert.equal(validateBackup(valid).settings.dailyGoal, 20);
  const withActivity = {
    ...valid,
    settings: { dailyGoal: 0 },
    activity: [{ date: '2026-12-04', answers: '12', correct: 9 }, { date: 'gestern', answers: 3 }, null],
  };
  const clean = validateBackup(withActivity);
  assert.deepEqual(clean.activity, [{ date: '2026-12-04', answers: 12, correct: 9 }]);
  assert.equal(clean.settings.dailyGoal, 0);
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

test('Startliste: Wörter je Niveau, jedes Thema gut gefüllt', () => {
  const expected = { A1: 500, A2: 500, B1: 500, B2: 500 };
  for (const [level, count] of Object.entries(expected)) {
    assert.equal(STARTER_CARDS.filter((c) => c.level === level).length, count, level);
  }
  const topicIds = new Set(TOPICS.map((t) => t.id));
  for (const c of STARTER_CARDS) assert.ok(topicIds.has(c.topics[0]), `unbekanntes Thema: ${c.id}`);
  for (const topic of TOPICS) {
    assert.ok(STARTER_CARDS.filter((c) => c.topics.includes(topic.id)).length >= 20, topic.id);
  }
  // Jedes Thema hat auf A1 mindestens 20 Wörter
  for (const topic of TOPICS) {
    assert.ok(STARTER_CARDS.filter((c) => c.topics.includes(topic.id) && c.level === 'A1').length >= 20, topic.id);
  }
});

test('Startliste: Versionen für Nachrüstung, IDs fortlaufend', () => {
  assert.equal(starterCardsSince(0).length, STARTER_CARDS.length);
  assert.equal(starterCardsSince(1).length, 1940);
  assert.equal(starterCardsSince(2).length, 1900);
  assert.equal(starterCardsSince(3).length, 1700);
  assert.equal(starterCardsSince(4).length, 1600);
  assert.equal(starterCardsSince(5).length, 1200);
  assert.equal(starterCardsSince(6).length, 800);
  assert.equal(starterCardsSince(7).length, 400);
  assert.equal(STARTER_CARDS[400].id, 'es-start-401');
  assert.equal(STARTER_CARDS[400].level, 'A1');
  assert.equal(STARTER_CARDS[799].id, 'es-start-800');
  assert.equal(STARTER_CARDS[800].id, 'es-start-801');
  assert.equal(STARTER_CARDS[800].level, 'A2');
  assert.equal(STARTER_CARDS[1199].id, 'es-start-1200');
  assert.equal(STARTER_CARDS[1200].level, 'B1');
  assert.equal(STARTER_CARDS[1599].id, 'es-start-1600');
  assert.equal(STARTER_CARDS[1600].level, 'B2');
  assert.equal(STARTER_CARDS[1999].id, 'es-start-2000');
  assert.equal(starterCardsSince(STARTER_VERSION).length, 0);
  assert.equal(STARTER_CARDS[100].id, 'es-start-101');
  assert.equal(STARTER_CARDS[100].level, 'A2');
  assert.equal(STARTER_CARDS[299].id, 'es-start-300');
  assert.equal(STARTER_CARDS[299].level, 'B1');
  assert.equal(STARTER_CARDS[399].id, 'es-start-400');
  assert.equal(STARTER_CARDS[399].level, 'B2');
  // IDs aus Version 1 bleiben stabil
  assert.equal(STARTER_CARDS[0].id, 'es-start-001');
  assert.equal(STARTER_CARDS[59].term, '(la) pelota');
  assert.equal(STARTER_CARDS[60].id, 'es-start-061');
});

test('Startliste: kein spanisches Wort doppelt (auch nicht mit anderem Artikel)', () => {
  const terms = STARTER_CARDS.map((c) => displayText(c.term).toLowerCase().replace(/^(el|la|los|las) /, ''));
  assert.equal(new Set(terms).size, terms.length);
});

test('Startliste: die Lücke passt zum Wort (ohne Artikel)', () => {
  for (const c of STARTER_CARDS) {
    const { answer } = parseCloze(c.example);
    assert.equal(checkAnswer(answer, [c.term], { typoTolerance: false }).result, 'correct', c.id);
  }
});
