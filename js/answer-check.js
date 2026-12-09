// Antwortprüfung: Vergleicht die getippte Antwort mit den richtigen Lösungen.
//
// Ergebnis "result":
//   'correct' – genau richtig
//   'accent'  – richtig, nur Akzente oder ñ fehlen (zählt als richtig, mit Hinweis)
//   'typo'    – kleiner Tippfehler (zählt nur, wenn die Tippfehler-Toleranz an ist)
//   'wrong'   – falsch
//
// Schreibweisen in den Lösungen:
//   "(der) Kaffee"  → Teile in Klammern sind optional ("Kaffee" ist auch richtig)
//   ["Haus", "Gebäude"] → mehrere richtige Lösungen als Liste

const PUNCTUATION = /[¿¡.,!?;:"“”„«»]/g;

// Kleinbuchstaben, ohne Satzzeichen, einfache Leerzeichen.
// Apostrophe (Französisch: l’eau, j’ai) zählen gleich, egal ob ’ oder ', und ohne Leerzeichen danach.
export function normalize(text) {
  return String(text ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘´`]/g, "'")
    .replace(/'\s+/g, "'")
    .replace(PUNCTUATION, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Entfernt Akzente: "café" → "cafe", "año" → "ano". Außerdem ß → ss.
export function stripAccents(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss')
    .normalize('NFC');
}

// Anzeige-Version einer Lösung: Klammern entfernen, Inhalt behalten.
export function displayText(solution) {
  return String(solution).replace(/[()]/g, '').replace(/\s+/g, ' ').trim();
}

// Alle Varianten mit und ohne optionale Klammerteile.
// "(el) café" → ["el café", "café"]
export function expandVariants(solution) {
  const text = String(solution);
  const match = text.match(/\(([^()]*)\)/);
  if (!match) return [text.replace(/\s+/g, ' ').trim()];
  const before = text.slice(0, match.index);
  const after = text.slice(match.index + match[0].length);
  const withPart = expandVariants(before + match[1] + after);
  const withoutPart = expandVariants(before + after);
  return [...new Set([...withPart, ...withoutPart])];
}

// Anzahl der Änderungen (Einfügen, Löschen, Ersetzen), um a in b zu verwandeln.
export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = curr;
  }
  return prev[b.length];
}

// Wie viele Tippfehler bei dieser Wortlänge erlaubt sind.
export function allowedTypos(length) {
  if (length >= 8) return 2;
  if (length >= 4) return 1;
  return 0;
}

export function checkAnswer(input, solutions, { typoTolerance = true } = {}) {
  const list = (Array.isArray(solutions) ? solutions : [solutions]).filter(
    (s) => String(s ?? '').trim() !== ''
  );
  const answer = normalize(input);
  const fallback = list.length ? displayText(list[0]) : '';
  if (!answer) return { result: 'wrong', correct: false, expected: fallback };

  // Jede Variante merkt sich, zu welcher Lösung sie gehört (für die Anzeige).
  const variants = list.flatMap((solution) =>
    expandVariants(solution).map((v) => ({ solution: displayText(solution), norm: normalize(v) }))
  );

  const exact = variants.find((v) => v.norm === answer);
  if (exact) return { result: 'correct', correct: true, expected: exact.solution };

  const plain = stripAccents(answer);
  const accent = variants.find((v) => stripAccents(v.norm) === plain);
  if (accent) return { result: 'accent', correct: true, expected: accent.solution };

  if (typoTolerance) {
    const typo = variants.find((v) => {
      const target = stripAccents(v.norm);
      return levenshtein(plain, target) <= allowedTypos(target.length);
    });
    if (typo) return { result: 'typo', correct: true, expected: typo.solution };
  }

  return { result: 'wrong', correct: false, expected: fallback };
}
