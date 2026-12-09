// Sicherung: alle Daten als JSON-Datei exportieren und wieder importieren.

import { getAll, loadSettings, loadProfile, replaceAll, cleanSettings } from './db.js';
import { t } from './i18n.js';
import { upgradeBadgeKey } from './languages.js';

export const BACKUP_FORMAT = 'sprachapp-backup';
export const BACKUP_VERSION = 1;

export async function createBackup(now = new Date()) {
  const [decks, cards, progress, settings, profile, lessonProgress, activity, badges] = await Promise.all([
    getAll('decks'),
    getAll('cards'),
    getAll('progress'),
    loadSettings(),
    loadProfile(),
    getAll('lessonProgress'),
    getAll('activity'),
    getAll('badges'),
  ]);
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: now.toISOString(),
    decks,
    cards,
    progress,
    settings,
    profile,
    lessonProgress,
    activity,
    badges,
  };
}

// Lädt die Sicherung als Datei herunter.
export async function downloadBackup() {
  const backup = await createBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sprachapp-backup-${backup.exportedAt.slice(0, 10)}.json`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Prüft eine Sicherung. Gibt die bereinigten Daten zurück oder wirft einen verständlichen Fehler.
export function validateBackup(data) {
  if (!data || data.format !== BACKUP_FORMAT) {
    throw new Error(t('Das ist keine Sicherung dieser App.'));
  }
  if (data.version > BACKUP_VERSION) {
    throw new Error(t('Diese Sicherung stammt aus einer neueren Version der App.'));
  }
  for (const key of ['decks', 'cards', 'progress']) {
    if (!Array.isArray(data[key])) throw new Error(t('In der Sicherung fehlt „{key}“.', { key }));
  }
  if (!data.cards.every((c) => c && typeof c.id === 'string' && typeof c.term === 'string')) {
    throw new Error(t('Die Sicherung enthält fehlerhafte Karten.'));
  }
  const okDirection = (d) => d === 'toBase' || d === 'toTarget';
  if (!data.progress.every((p) => p && typeof p.cardId === 'string' && okDirection(p.direction))) {
    throw new Error(t('Die Sicherung enthält fehlerhaften Lernstand.'));
  }
  return {
    decks: data.decks,
    cards: data.cards,
    progress: data.progress,
    settings: cleanSettings(data.settings),
    profile: data.profile && Array.isArray(data.profile.topics) ? data.profile : null,
    // Ältere Sicherungen (vor Etappe 4) haben noch keinen Grammatik-Lernstand
    lessonProgress: Array.isArray(data.lessonProgress)
      ? data.lessonProgress.filter((p) => p && typeof p.lessonId === 'string')
      : [],
    // Tagesprotokoll gibt es erst ab Etappe 5
    activity: Array.isArray(data.activity)
      ? data.activity
          .filter((d) => d && /^\d{4}-\d{2}-\d{2}$/.test(d.date))
          .map((d) => ({ date: d.date, answers: Math.max(0, Number(d.answers) || 0), correct: Math.max(0, Number(d.correct) || 0) }))
      : [],
    // Abzeichen der Wort-Pakete gibt es erst ab DB-Version 4
    badges: Array.isArray(data.badges)
      ? data.badges
          .filter((b) => b && typeof b.key === 'string')
          .map((b) => ({ key: upgradeBadgeKey(b.key), earnedAt: typeof b.earnedAt === 'string' ? b.earnedAt : null }))
      : [],
  };
}

export async function importBackupText(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(t('Die Datei ist kein gültiges JSON.'));
  }
  const clean = validateBackup(data);
  await replaceAll(clean);
  return { cards: clean.cards.length, progress: clean.progress.length };
}
