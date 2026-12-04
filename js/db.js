// Speicher im Browser (IndexedDB).
//
// Tabellen ("Object Stores"):
//   decks     Wortlisten               Schlüssel: id
//   cards     Karten                   Schlüssel: id
//   progress  Lernstand je Richtung    Schlüssel: [cardId, direction]
//   kv        Einstellungen und Meta   Schlüssel: key
//
// Wenn sich der Aufbau ändert: DB_VERSION erhöhen und in onupgradeneeded ergänzen.

import { DEFAULT_INTERVALS, normalizeIntervals } from './srs.js';

const DB_NAME = 'sprachapp';
const DB_VERSION = 1;
export const SCHEMA_VERSION = 1;

export const DEFAULT_SETTINGS = {
  intervals: DEFAULT_INTERVALS,
  newPerSession: 8,
  direction: 'toBase', // 'toBase' | 'toTarget' | 'both'
  typoTolerance: true,
  clozeEnabled: true,
};

let dbPromise = null;

export function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('decks')) db.createObjectStore('decks', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('cards')) {
        db.createObjectStore('cards', { keyPath: 'id' }).createIndex('deckId', 'deckId');
      }
      if (!db.objectStoreNames.contains('progress')) {
        db.createObjectStore('progress', { keyPath: ['cardId', 'direction'] }).createIndex('cardId', 'cardId');
      }
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv', { keyPath: 'key' });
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

// Alles ersetzen (für den Import eines Backups) – in einem Schritt, damit nichts halb passiert.
export async function replaceAll({ decks, cards, progress, settings }) {
  const db = await openDb();
  const tx = db.transaction(['decks', 'cards', 'progress', 'kv'], 'readwrite');
  const stores = { decks, cards, progress };
  for (const [name, rows] of Object.entries(stores)) {
    const os = tx.objectStore(name);
    os.clear();
    for (const row of rows) os.put(row);
  }
  tx.objectStore('kv').put({ key: 'settings', value: settings });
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

// ---------- Erster Start ----------

// Legt beim allerersten Start die Startliste an.
export async function ensureSeeded(deck, cards) {
  const meta = await get('kv', 'meta');
  if (meta?.value?.seeded) return false;
  await put('decks', deck);
  await putMany('cards', cards);
  await put('kv', { key: 'meta', value: { schemaVersion: SCHEMA_VERSION, seeded: true } });
  return true;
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
