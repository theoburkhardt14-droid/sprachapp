// Lernrunde zusammenstellen.
//
// Eine Runde ist eine Liste von Fragen ("items"):
//   { cardId, direction, kind, mode }
//   direction: 'toBase' (Spanisch → Deutsch) oder 'toTarget' (Deutsch → Spanisch)
//   kind:      'due' (fällig), 'new' (neu), 'retry' (nach Fehler nochmal), 'practice' (freiwillig)
//   mode:      'normal' oder 'cloze' (Lückentext)
//
// Auch diese Datei ist "rein": Der Zufall wird als Funktion übergeben,
// damit die Tests immer dasselbe Ergebnis bekommen.

import { isDue } from './srs.js';

export function activeDirections(setting) {
  if (setting === 'both') return ['toBase', 'toTarget'];
  if (setting === 'toTarget') return ['toTarget'];
  return ['toBase'];
}

export function progressKey(cardId, direction) {
  return `${cardId}|${direction}`;
}

// Beispielsatz mit Lücke: "Quiero un {{café}}." → { before, answer, after }
export function parseCloze(example) {
  const match = String(example ?? '').match(/^(.*?)\{\{(.+?)\}\}(.*)$/s);
  if (!match) return null;
  const answer = match[2].trim();
  if (!answer) return null;
  return { before: match[1], answer, after: match[3] };
}

// Beispielsatz ohne Markierung, für die normale Anzeige.
export function plainExample(example) {
  return String(example ?? '').replace(/\{\{(.+?)\}\}/g, '$1');
}

// Sorgt dafür, dass dieselbe Karte nicht zweimal direkt hintereinander kommt.
export function spreadSameCard(items) {
  const result = [...items];
  for (let i = 1; i < result.length; i++) {
    if (result[i].cardId !== result[i - 1].cardId) continue;
    const j = result.findIndex((it, k) => k > i && it.cardId !== result[i - 1].cardId);
    if (j !== -1) {
      [result[i], result[j]] = [result[j], result[i]];
      continue;
    }
    // Weiter hinten gibt es keinen Tauschpartner → weiter vorne einen Platz suchen.
    const id = result[i].cardId;
    const k = result.findIndex(
      (it, pos) => pos < i - 1 && it.cardId !== id && (pos === 0 || result[pos - 1].cardId !== id)
    );
    if (k === -1) break; // nicht vermeidbar (z. B. nur eine Karte übrig)
    const [moved] = result.splice(i, 1);
    result.splice(k, 0, moved);
  }
  return result;
}

function chooseMode(card, direction, settings, random) {
  if (direction !== 'toTarget' || !settings.clozeEnabled) return 'normal';
  if (!parseCloze(card.example)) return 'normal';
  return random() < 0.5 ? 'cloze' : 'normal';
}

// Reihenfolge der neuen Karten:
// 1. Karten aus deinen gewählten Themen und aus eigenen Listen
// 2. danach alle übrigen Themen
// Innerhalb jeder Stufe wird zwischen den Themen/Listen abgewechselt, damit es abwechslungsreich bleibt.
// Karten aus ausgeschalteten Listen (deck.active === false) kommen gar nicht.
export function orderNewCards(cards, { decks = [], profile = null } = {}) {
  const deckById = new Map(decks.map((d) => [d.id, d]));
  const chosen = new Set(profile?.topics ?? []);

  const isActive = (card) => deckById.get(card.deckId)?.active !== false;
  const isPreferred = (card) => {
    const deck = deckById.get(card.deckId);
    const topicBased = deck && Array.isArray(deck.topics) && deck.topics.length > 0;
    if (!topicBased || chosen.size === 0) return true; // eigene Listen und "keine Auswahl"
    return (card.topics ?? []).some((t) => chosen.has(t));
  };

  const roundRobin = (list) => {
    const groups = new Map();
    for (const card of list) {
      const key = `${card.deckId}|${card.topics?.[0] ?? ''}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(card);
    }
    const queues = [...groups.values()];
    const result = [];
    while (queues.some((q) => q.length)) {
      for (const q of queues) if (q.length) result.push(q.shift());
    }
    return result;
  };

  const active = cards.filter(isActive);
  return [...roundRobin(active.filter(isPreferred)), ...roundRobin(active.filter((c) => !isPreferred(c)))];
}

// ---------- Niveau-Stufen ----------
//
// Neue Wörter eines Niveaus kommen erst, wenn 80 % der Wörter des Niveaus davor
// mindestens Phase 4 erreicht haben (also die ersten drei Phasen geschafft sind).
// So lernt man nicht zu viele neue Wörter auf einmal, aber ein paar schwierige
// Wörter halten einen auch nicht auf. Übrige Wörter des niedrigeren Niveaus kommen zuerst.
// Wörter ohne Niveau (eigene Listen) sind nie gesperrt.

export const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const LEVEL_GATE_PHASE = 4;
export const LEVEL_GATE_SHARE = 0.8;

// Ergebnis: { level, ready, needed, total, next }
//   level  höchstes Niveau, aus dem gerade neue Wörter kommen dürfen (null = keine Niveau-Inhalte)
//   ready  wie viele Wörter dieses Niveaus schon Phase 4 erreicht haben, total = alle des Niveaus
//   needed wie viele es sein müssen, damit das nächste Niveau startet (80 %)
//   next   das nächste Niveau mit Inhalten, das danach freigeschaltet wird (oder null)
export function levelGate({ cards, progress, settings, decks = [] }) {
  const directions = activeDirections(settings.direction);
  const byKey = new Map(progress.map((p) => [progressKey(p.cardId, p.direction), p]));
  const paused = new Set(decks.filter((d) => d.active === false).map((d) => d.id));
  const isReady = (card) =>
    directions.every((d) => {
      const p = byKey.get(progressKey(card.id, d));
      return p && (p.learned || p.phase >= LEVEL_GATE_PHASE);
    });

  const levels = LEVEL_ORDER.map((level) => ({
    level,
    cards: cards.filter((c) => c.level === level && !paused.has(c.deckId)),
  })).filter((l) => l.cards.length > 0);
  if (!levels.length) return { level: null, ready: 0, needed: 0, total: 0, next: null };

  for (let i = 0; i < levels.length; i++) {
    const { level, cards: levelCards } = levels[i];
    const ready = levelCards.filter(isReady).length;
    const needed = Math.ceil(levelCards.length * LEVEL_GATE_SHARE);
    if (ready < needed || i === levels.length - 1) {
      return { level, ready, needed, total: levelCards.length, next: levels[i + 1]?.level ?? null };
    }
  }
}

// Darf diese Karte schon als neue Karte kommen?
export function isUnlocked(card, gate) {
  if (!LEVEL_ORDER.includes(card.level) || !gate.level) return true;
  return LEVEL_ORDER.indexOf(card.level) <= LEVEL_ORDER.indexOf(gate.level);
}

// Hauptfunktion: fällige Karten zuerst, danach eine kleine Portion neuer Karten.
export function buildSession({ cards, progress, settings, today, decks = [], profile = null, random = Math.random }) {
  const directions = activeDirections(settings.direction);
  const byKey = new Map(progress.map((p) => [progressKey(p.cardId, p.direction), p]));
  // Ausgeschaltete Listen pausieren komplett (auch fällige Karten warten)
  const paused = new Set(decks.filter((d) => d.active === false).map((d) => d.id));
  const gate = levelGate({ cards, progress, settings, decks });

  const due = [];
  const newCards = [];
  for (const card of cards) {
    if (paused.has(card.deckId)) continue;
    let isNewCard = false;
    for (const direction of directions) {
      const p = byKey.get(progressKey(card.id, direction));
      if (!p || p.phase < 1) isNewCard = true;
      else if (isDue(p, today)) due.push({ card, direction, p });
    }
    if (isNewCard && isUnlocked(card, gate)) newCards.push(card);
  }

  // Am längsten überfällig zuerst, bei Gleichstand niedrige Phase zuerst.
  due.sort((a, b) => a.p.due.localeCompare(b.p.due) || a.p.phase - b.p.phase);

  const items = due.map(({ card, direction }) => ({
    cardId: card.id,
    direction,
    kind: 'due',
    mode: chooseMode(card, direction, settings, random),
  }));

  // Neue Karten: erst alle in der ersten Richtung, dann alle in der zweiten.
  // So liegen die beiden Richtungen einer Karte weit auseinander.
  // Niedrigeres Niveau zuerst (Wörter ohne Niveau zählen wie das aktuelle Niveau),
  // innerhalb eines Niveaus bleibt die Reihenfolge nach Themen.
  const rank = (card) => LEVEL_ORDER.indexOf(LEVEL_ORDER.includes(card.level) ? card.level : gate.level);
  const ordered = orderNewCards(newCards, { decks, profile })
    .map((card, i) => ({ card, i }))
    .sort((a, b) => rank(a.card) - rank(b.card) || a.i - b.i)
    .map(({ card }) => card);
  const portion = ordered.slice(0, Math.max(0, settings.newPerSession ?? 8));
  for (const direction of directions) {
    for (const card of portion) {
      const p = byKey.get(progressKey(card.id, direction));
      if (p && p.phase >= 1) continue;
      items.push({
        cardId: card.id,
        direction,
        kind: 'new',
        mode: chooseMode(card, direction, settings, random),
      });
    }
  }

  return spreadSameCard(items);
}

// Freiwilliges Üben gelernter Karten. Es ändert keine Phasen (siehe srs.review).
export function buildPracticeSession({ cards, progress, settings, decks = [], limit = 20, random = Math.random }) {
  const paused = new Set(decks.filter((d) => d.active === false).map((d) => d.id));
  const cardById = new Map(cards.filter((c) => !paused.has(c.deckId)).map((c) => [c.id, c]));
  const directions = activeDirections(settings.direction);
  const learned = progress.filter(
    (p) => p.learned && cardById.has(p.cardId) && directions.includes(p.direction)
  );
  // Mischen (Fisher-Yates)
  const shuffled = [...learned];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const items = shuffled.slice(0, limit).map((p) => ({
    cardId: p.cardId,
    direction: p.direction,
    kind: 'practice',
    mode: chooseMode(cardById.get(p.cardId), p.direction, settings, random),
  }));
  return spreadSameCard(items);
}

// Nach einer falschen Antwort kommt die Frage am Ende der Runde noch einmal.
// Sie wird möglichst weit hinten eingefügt, aber nicht direkt neben derselben Karte.
// (Die gerade beantwortete Frage zählt als Nachbar vor Position 0.)
export function requeue(remaining, item) {
  const retry = { ...item, kind: item.kind === 'practice' ? 'practice' : 'retry' };
  const result = [...remaining];
  const id = item.cardId;
  let pos = result.length;
  for (let p = result.length; p >= 0; p--) {
    const before = p === 0 ? item : result[p - 1];
    const after = result[p];
    if (before.cardId !== id && (!after || after.cardId !== id)) {
      pos = p;
      break;
    }
  }
  result.splice(pos, 0, retry);
  return result;
}
