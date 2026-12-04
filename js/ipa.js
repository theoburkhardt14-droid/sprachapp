// Lautschrift (IPA) für Spanisch, berechnet aus der Schreibweise.
//
// Spanisch wird sehr regelmäßig ausgesprochen. Deshalb reichen Regeln:
//   1. Buchstaben → Laute   (z. B. "ll" → ʝ, "qu" → k, "c" vor e/i → θ bzw. s)
//   2. i/u neben anderen Vokalen werden zu Gleitlauten j/w   ("bien" → bjen)
//   3. Silben trennen        ("bi.blio.te.ca")
//   4. Betonung setzen       (Akzent → diese Silbe; sonst Endung auf Vokal/n/s → vorletzte Silbe, sonst letzte)
//
// Es ist eine "breite" Lautschrift zwischen Schrägstrichen, z. B. /kaˈfe/.
// Bei Fremdwörtern kann sie danebenliegen. Dafür gibt es das Feld "Lautschrift" auf der Karte.

import { displayText } from './answer-check.js';

const ACCENTED = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' };
const FRONT = new Set(['e', 'i', 'é', 'í']);
const VOWEL_LETTERS = new Set(['a', 'e', 'i', 'o', 'u', 'á', 'é', 'í', 'ó', 'ú', 'ü']);
const SIMPLE = { b: 'b', v: 'b', d: 'd', f: 'f', j: 'x', k: 'k', m: 'm', n: 'n', ñ: 'ɲ', p: 'p', s: 's', t: 't', w: 'w' };

// Schritt 1: Buchstaben → Laute.  Ergebnis: [{ p: 'k', kind: 'C' | 'V', high, accent }]
function toSegments(word, variant) {
  const theta = variant === 'latam' ? 's' : 'θ';
  const segs = [];
  const C = (p) => segs.push({ p, kind: 'C' });
  const V = (base, accent = false) => segs.push({ p: base, kind: 'V', high: !accent && (base === 'i' || base === 'u'), accent });

  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const next = word[i + 1];
    const prev = word[i - 1];

    if (ch in ACCENTED) V(ACCENTED[ch], true);
    else if ('aeiou'.includes(ch)) V(ch);
    else if (ch === 'ü') V('u');
    else if (ch === 'h') continue; // stumm
    else if (ch === 'c') {
      if (next === 'h') {
        C('tʃ');
        i++;
      } else C(FRONT.has(next) ? theta : 'k');
    } else if (ch === 'z') C(theta);
    else if (ch === 'l') {
      if (next === 'l') {
        C('ʝ');
        i++;
      } else C('l');
    } else if (ch === 'r') {
      if (next === 'r') {
        C('r');
        i++;
      } else C(i === 0 || 'lns'.includes(prev) ? 'r' : 'ɾ');
    } else if (ch === 'q') {
      C('k');
      if (next === 'u') i++; // "qu": u ist stumm
    } else if (ch === 'g') {
      C(FRONT.has(next) ? 'x' : 'g');
      if (next === 'u' && FRONT.has(word[i + 2])) i++; // "gue", "gui": u ist stumm
    } else if (ch === 'x') {
      C('k');
      C('s');
    } else if (ch === 'y') {
      if (VOWEL_LETTERS.has(next)) C('ʝ');
      else V('i');
    } else if (ch in SIMPLE) C(SIMPLE[ch]);
    // alles andere (Ziffern, Zeichen) wird ignoriert
  }
  return segs;
}

// Schritt 2: unbetonte i/u neben einem Vokal werden zu Gleitlauten j/w.
function markGlides(segs) {
  const isV = (s) => s && s.kind === 'V';
  segs.forEach((s, k) => {
    if (!isV(s) || !s.high) return;
    const prev = segs[k - 1];
    const next = segs[k + 1];
    const glide =
      (isV(next) && !next.high) || // steigend: "ia", "ue"
      (isV(prev) && prev.kind === 'V' && !prev.high) || // fallend: "ai", "ou"
      (isV(next) && next.high); // "iu", "ui": der erste wird Gleitlaut
    if (glide) {
      s.kind = 'G';
      s.p = s.p === 'i' ? 'j' : 'w';
    }
  });
  return segs;
}

const CLUSTER_FIRST = new Set(['p', 'b', 'f', 'k', 'g', 't', 'd']);

function isOnset(run) {
  const kinds = run.map((s) => s.kind).join('');
  const p = run.map((s) => s.p);
  const liquidCluster = (a, b) => CLUSTER_FIRST.has(a) && (b === 'ɾ' || b === 'l') && !(a === 'd' && b === 'l') && !(a === 't' && b === 'l');
  if (run.length === 1) return true;
  if (run.length === 2) return (kinds === 'CG') || (kinds === 'CC' && liquidCluster(p[0], p[1]));
  if (run.length === 3) return kinds === 'CCG' && liquidCluster(p[0], p[1]);
  return false;
}

// Schritt 3: Silben trennen. Ergebnis: Liste von Silben (jeweils Liste von Segmenten)
function syllabify(segs) {
  const nuclei = segs.map((s, k) => (s.kind === 'V' ? k : -1)).filter((k) => k !== -1);
  if (nuclei.length === 0) return [segs];
  const starts = [0];
  for (let n = 1; n < nuclei.length; n++) {
    const from = nuclei[n - 1] + 1;
    const to = nuclei[n]; // exklusiv
    const run = segs.slice(from, to);
    let onset = 0;
    for (let len = Math.min(3, run.length); len >= 1; len--) {
      if (isOnset(run.slice(run.length - len))) {
        onset = len;
        break;
      }
    }
    starts.push(to - onset);
  }
  return starts.map((start, n) => segs.slice(start, starts[n + 1] ?? segs.length));
}

// Schritt 4: betonte Silbe finden
function stressIndex(syllables, word) {
  const accented = syllables.findIndex((syl) => syl.some((s) => s.accent));
  if (accented !== -1) return accented;
  if (syllables.length < 2) return 0;
  const last = word[word.length - 1];
  return 'aeiouns'.includes(last) ? syllables.length - 2 : syllables.length - 1;
}

export function spanishWordIpa(word, variant = 'es-ES') {
  const clean = word.toLowerCase().normalize('NFC').replace(/[^a-záéíóúüñ]/g, '');
  if (!clean) return '';
  const syllables = syllabify(markGlides(toSegments(clean, variant)));
  const stress = stressIndex(syllables, clean);
  return syllables
    .map((syl, n) => (syllables.length > 1 && n === stress ? 'ˈ' : '') + syl.map((s) => s.p).join(''))
    .join('');
}

// Ganzer Ausdruck, z. B. "(el) café" → "/el kaˈfe/"
export function spanishIpa(text, variant = 'es-ES') {
  const words = displayText(text)
    .split(/\s+/)
    .map((w) => spanishWordIpa(w, variant))
    .filter(Boolean);
  return words.length ? `/${words.join(' ')}/` : '';
}

// Lautschrift für eine Karte: eigene Angabe hat Vorrang, sonst berechnet.
// Für andere Sprachen gibt es (noch) keine Regeln → leer.
export function ipaFor(card, lang = 'es', variant = 'es-ES') {
  if (card.ipa) return card.ipa;
  return lang === 'es' ? spanishIpa(card.term, variant) : '';
}
