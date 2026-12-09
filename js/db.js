// Speicher im Browser (IndexedDB).
//
// Tabellen ("Object Stores"):
//   decks     Wortlisten               Schlüssel: id
//   cards     Karten                   Schlüssel: id
//   progress  Lernstand je Richtung    Schlüssel: [cardId, direction]
//   kv        Einstellungen und Meta   Schlüssel: key
//   lessonProgress  Lernstand der Grammatik-Lektionen   Schlüssel: lessonId (ab DB-Version 2)
//   activity  Tagesprotokoll (Antworten je Tag)        Schlüssel: date (ab DB-Version 3)
//   badges    erreichte Abzeichen der Wort-Pakete      Schlüssel: key, z. B. "es|A1|sport" (ab DB-Version 4,
//             mit Sprache ab DB-Version 5)
//
// Wenn sich der Aufbau ändert: DB_VERSION erhöhen und in onupgradeneeded ergänzen.

import { DEFAULT_INTERVALS, normalizeIntervals } from './srs.js';
import { recordAnswer, emptyDay } from './progress.js';
import { upgradeBadgeKey } from './languages.js';

const DB_NAME = 'sprachapp';
const DB_VERSION = 5;
export const SCHEMA_VERSION = 5;

export const DEFAULT_SETTINGS = {
  intervals: DEFAULT_INTERVALS,
  newPerSession: 8,
  direction: 'toBase', // 'toBase' | 'toTarget' | 'both'
  typoTolerance: true,
  clozeEnabled: true,
  pronunciation: 'es-ES', // 'es-ES' (Spanien) | 'latam' (Lateinamerika)
  autoSpeak: false, // Wörter automatisch vorlesen
  slowSpeech: false,
  showIpa: true, // Lautschrift anzeigen
  dailyGoal: 20, // Antworten pro Tag, 0 = kein Tagesziel
  targetLang: 'es', // Lernsprache (siehe js/languages.js)
  uiLang: null, // Sprache der Oberfläche: 'de' | 'en', null = noch nicht gewählt (beim Start aus der Gerätesprache gesetzt)
};

let dbPromise = null;

export function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = request.result;
      if (!db.objectStoreNames.contains('decks')) db.createObjectStore('decks', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('cards')) {
        db.createObjectStore('cards', { keyPath: 'id' }).createIndex('deckId', 'deckId');
      }
      if (!db.objectStoreNames.contains('progress')) {
        db.createObjectStore('progress', { keyPath: ['cardId', 'direction'] }).createIndex('cardId', 'cardId');
      }
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv', { keyPath: 'key' });
      // Version 2 (Etappe 4): Grammatik
      if (!db.objectStoreNames.contains('lessonProgress')) db.createObjectStore('lessonProgress', { keyPath: 'lessonId' });
      // Version 3 (Etappe 5): Tagesprotokoll für das Tagesziel
      if (!db.objectStoreNames.contains('activity')) db.createObjectStore('activity', { keyPath: 'date' });
      // Version 4: Abzeichen der Wort-Pakete (bleiben für immer)
      if (!db.objectStoreNames.contains('badges')) db.createObjectStore('badges', { keyPath: 'key' });
      // Version 5: Abzeichen bekommen die Lernsprache in den Schlüssel ("A1|sport" → "es|A1|sport")
      if (event.oldVersion >= 4 && event.oldVersion < 5) {
        const store = request.transaction.objectStore('badges');
        store.openCursor().onsuccess = (e) => {
          const cursor = e.target.result;
          if (!cursor) return;
          const key = upgradeBadgeKey(cursor.value.key);
          if (key !== cursor.value.key) {
            store.put({ ...cursor.value, key });
            cursor.delete();
          }
          cursor.continue();
        };
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbPromise;
}

// Kleine Hilfe: IndexedDB-Anfrage → Promise
function done(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function transactionDone(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export async function getAll(store) {
  const db = await openDb();
  return done(db.transaction(store).objectStore(store).getAll());
}

export async function get(store, key) {
  const db = await openDb();
  return done(db.transaction(store).objectStore(store).get(key));
}

export async function put(store, value) {
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).put(value);
  return transactionDone(tx);
}

export async function putMany(store, values) {
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  const os = tx.objectStore(store);
  for (const value of values) os.put(value);
  return transactionDone(tx);
}

// Karte samt Lernstand löschen
export async function deleteCard(cardId) {
  const db = await openDb();
  const tx = db.transaction(['cards', 'progress'], 'readwrite');
  tx.objectStore('cards').delete(cardId);
  const index = tx.objectStore('progress').index('cardId');
  index.openCursor(IDBKeyRange.only(cardId)).onsuccess = (event) => {
    const cursor = event.target.result;
    if (cursor) {
      cursor.delete();
      cursor.continue();
    }
  };
  return transactionDone(tx);
}

// Eine Antwort ins Tagesprotokoll eintragen (lesen und schreiben in einem Schritt).
// options wie bei recordAnswer: { correct } oder { fix: true } für "Ich hatte recht".
export async function logAnswer(date, options) {
  const db = await openDb();
  const tx = db.transaction('activity', 'readwrite');
  const os = tx.objectStore('activity');
  os.get(date).onsuccess = (event) => {
    os.put(recordAnswer(event.target.result ?? emptyDay(date), options));
  };
  return transactionDone(tx);
}

// Alles ersetzen (für den Import eines Backups) – in einem Schritt, damit nichts halb passiert.
export async function replaceAll({ decks, cards, progress, settings, profile, lessonProgress = [], activity = [], badges = [] }) {
  const db = await openDb();
  const tx = db.transaction(['decks', 'cards', 'progress', 'kv', 'lessonProgress', 'activity', 'badges'], 'readwrite');
  const stores = { decks, cards, progress, lessonProgress, activity, badges };
  for (const [name, rows] of Object.entries(stores)) {
    const os = tx.objectStore(name);
    os.clear();
    for (const row of rows) os.put(row);
  }
  tx.objectStore('kv').put({ key: 'settings', value: settings });
  if (profile) tx.objectStore('kv').put({ key: 'profile', value: profile });
  return transactionDone(tx);
}

// ---------- Einstellungen ----------

export function cleanSettings(raw = {}) {
  const s = { ...DEFAULT_SETTINGS, ...raw };
  return {
    intervals: normalizeIntervals(s.intervals),
    newPerSession: Math.min(50, Math.max(0, Math.round(Number(s.newPerSession) || 0))),
    direction: ['toBase', 'toTarget', 'both'].includes(s.direction) ? s.direction : 'toBase',
    typoTolerance: Boolean(s.typoTolerance),
    clozeEnabled: Boolean(s.clozeEnabled),
    pronunciation: s.pronunciation === 'latam' ? 'latam' : 'es-ES',
    autoSpeak: Boolean(s.autoSpeak),
    slowSpeech: Boolean(s.slowSpeech),
    showIpa: Boolean(s.showIpa),
    dailyGoal: Math.min(500, Math.max(0, Math.round(Number(s.dailyGoal) || 0))),
    uiLang: ['de', 'en'].includes(s.uiLang) ? s.uiLang : null,
    targetLang: typeof s.targetLang === 'string' && /^[a-z]{2}$/.test(s.targetLang) ? s.targetLang : 'es',
  };
}

export async function loadSettings() {
  const row = await get('kv', 'settings');
  return cleanSettings(row?.value);
}

export async function saveSettings(settings) {
  const clean = cleanSettings(settings);
  await put('kv', { key: 'settings', value: clean });
  return clean;
}

// ---------- Profil (Ziel und Themen aus dem Einstieg) ----------

export async function loadProfile() {
  const row = await get('kv', 'profile');
  return row?.value ?? null; // null = Einstieg noch nicht gemacht
}

export async function saveProfile(profile) {
  const clean = {
    goal: String(profile.goal ?? ''),
    topics: Array.isArray(profile.topics) ? profile.topics.map(String) : [],
  };
  await put('kv', { key: 'profile', value: clean });
  return clean;
}

// ---------- Startliste ----------

// Legt beim ersten Start die Startliste an und ergänzt später neue Wörter.
// Bereits vorhandene Karten (auch selbst bearbeitete) werden nie überschrieben.
// Jede Lernsprache hat ihre eigene Startliste mit eigener Version (meta.starterVersions[deck.id]).
// Ältere Daten kannten nur Spanisch: meta.starterVersion gilt dann für "es-start".
export async function syncStarter(deck, version, cardsSince) {
  const meta = (await get('kv', 'meta'))?.value ?? {};
  const legacy = deck.id === 'es-start' ? meta.starterVersion ?? (meta.seeded ? 1 : 0) : 0;
  const known = meta.starterVersions?.[deck.id] ?? legacy;
  if (known >= version) return 0;

  const existingDeck = await get('decks', deck.id);
  await put('decks', { ...deck, ...(existingDeck ? { active: existingDeck.active ?? true, name: existingDeck.name } : {}) });

  const existingIds = new Set((await getAll('cards')).map((c) => c.id));
  const toAdd = cardsSince(known).filter((c) => !existingIds.has(c.id));
  await putMany('cards', toAdd);
  const starterVersions = { ...(meta.starterVersions ?? {}), [deck.id]: version };
  await put('kv', { key: 'meta', value: { ...meta, schemaVersion: SCHEMA_VERSION, starterVersions } });
  return toAdd.length;
}

// Liste samt Karten und Lernstand löschen
export async function deleteDeck(deckId) {
  const cards = (await getAll('cards')).filter((c) => c.deckId === deckId);
  for (const card of cards) await deleteCard(card.id);
  const db = await openDb();
  const tx = db.transaction('decks', 'readwrite');
  tx.objectStore('decks').delete(deckId);
  return transactionDone(tx);
}

// Bittet den Browser, die Daten nicht automatisch zu löschen (wichtig auf dem iPhone).
export async function requestPersistence() {
  try {
    if (navigator.storage?.persist && !(await navigator.storage.persisted())) {
      await navigator.storage.persist();
    }
  } catch {
    // Nicht schlimm: Dann gibt es eben nur den Export als Sicherung.
  }
}
