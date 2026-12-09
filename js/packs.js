// Wort-Pakete: ein Niveau eines Themas, z. B. "A1 · Sport & Freizeit".
//
// Regeln:
//   - Ein Paket ist geschafft, wenn 80 % seiner Wörter mindestens Phase 3 erreicht haben
//     (bei "beide Richtungen" in beiden Richtungen). Dafür gibt es ein Abzeichen.
//   - Das Paket desselben Themas auf dem nächsten Niveau öffnet sich, sobald das
//     Paket davor geschafft ist (oder sein Abzeichen schon einmal erreicht wurde).
//   - Erreichte Abzeichen werden gespeichert (Store "badges") und bleiben für immer,
//     auch wenn Wörter später zurück in Phase 1 fallen. Damit bleibt auch die Freischaltung.
//   - Wörter ohne Niveau oder ohne Thema (eigene Listen) gehören zu keinem Paket und sind nie gesperrt.
//
// Diese Datei ist rein (kein DOM, keine Datenbank) und damit testbar.

export const PACK_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const PACK_PHASE = 3;
export const PACK_SHARE = 0.8;

export function packKey(level, topic) {
  return `${level}|${topic}`;
}

// Zu welchem Paket gehört eine Karte? null = zu keinem (nie gesperrt)
export function packOf(card) {
  const topic = card.topics?.[0];
  if (!PACK_LEVELS.includes(card.level) || !topic) return null;
  return packKey(card.level, topic);
}

// Alle Pakete mit Stand.
//   directions: aktive Abfragerichtungen, z. B. ['toBase']
//   earned:     gespeicherte Abzeichen [{ key, earnedAt }]
// Ergebnis je Paket:
//   { key, level, topic, total, ready, needed, done, earned, unlocked, prev }
//   done     jetzt geschafft (80 % in Phase 3 oder höher)
//   earned   Abzeichen erreicht (gespeichert oder gerade geschafft)
//   unlocked neue Wörter daraus dürfen kommen
//   prev     Schlüssel des Pakets davor (gleiches Thema, niedrigeres Niveau) oder null
export function packStates({ cards, progress, directions = ['toBase'], decks = [], earned = [] }) {
  const paused = new Set(decks.filter((d) => d.active === false).map((d) => d.id));
  const byKey = new Map(progress.map((p) => [`${p.cardId}|${p.direction}`, p]));
  const earnedKeys = new Set(earned.map((b) => b.key));
  const isReady = (card) =>
    directions.every((d) => {
      const p = byKey.get(`${card.id}|${d}`);
      return p && (p.learned || p.phase >= PACK_PHASE);
    });

  // Karten je Paket sammeln
  const groups = new Map();
  for (const card of cards) {
    if (paused.has(card.deckId)) continue;
    const key = packOf(card);
    if (!key) continue;
    if (!groups.has(key)) groups.set(key, { level: card.level, topic: card.topics[0], cards: [] });
    groups.get(key).cards.push(card);
  }

  const packs = [...groups.entries()]
    .map(([key, g]) => {
      const ready = g.cards.filter(isReady).length;
      const needed = Math.ceil(g.cards.length * PACK_SHARE);
      const done = ready >= needed;
      return { key, level: g.level, topic: g.topic, total: g.cards.length, ready, needed, done, earned: done || earnedKeys.has(key) };
    })
    .sort((a, b) => PACK_LEVELS.indexOf(a.level) - PACK_LEVELS.indexOf(b.level));

  // Freischaltung: das niedrigste Niveau eines Themas ist immer offen,
  // jedes weitere, sobald das Paket davor sein Abzeichen hat.
  const lastOfTopic = new Map();
  for (const pack of packs) {
    const prev = lastOfTopic.get(pack.topic) ?? null;
    pack.prev = prev ? prev.key : null;
    pack.unlocked = !prev || prev.earned;
    lastOfTopic.set(pack.topic, pack);
  }
  return packs;
}

// Darf diese Karte als neue Karte kommen?
export function isCardUnlocked(card, packs) {
  const key = packOf(card);
  if (!key) return true;
  return packs.find((p) => p.key === key)?.unlocked ?? true;
}

// Abzeichen, die gerade geschafft, aber noch nicht gespeichert sind
export function newlyEarned(packs, earned = []) {
  const stored = new Set(earned.map((b) => b.key));
  return packs.filter((p) => p.done && !stored.has(p.key)).map((p) => p.key);
}

// Das gesperrte Paket, das sich als Nächstes öffnet (für den Hinweis auf "Lernen").
// Bevorzugt Themen aus dem Profil, dann das Paket, dessen Vorgänger am weitesten ist.
export function nextLockedPack(packs, preferredTopics = []) {
  const byKey = new Map(packs.map((p) => [p.key, p]));
  const preferred = new Set(preferredTopics);
  const candidates = packs.filter((p) => !p.unlocked && byKey.get(p.prev)?.unlocked);
  if (!candidates.length) return null;
  const score = (p) => {
    const prev = byKey.get(p.prev);
    return (preferred.has(p.topic) ? 1 : 0) * 10 + prev.ready / prev.needed - PACK_LEVELS.indexOf(p.level);
  };
  const best = candidates.reduce((a, b) => (score(b) > score(a) ? b : a));
  return { pack: best, prev: byKey.get(best.prev) };
}
