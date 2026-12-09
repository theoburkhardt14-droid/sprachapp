// Aussprache über die Sprachausgabe des Browsers (Web Speech API).
// Es braucht keine Bibliothek und kein Konto. Welche Stimmen es gibt, hängt vom Gerät ab.

export const VOICE_PREFS = {
  'es-ES': ['es-ES'],
  latam: ['es-MX', 'es-US', 'es-419', 'es-CO', 'es-AR', 'es-CL'],
  'fr-FR': ['fr-FR', 'fr-BE', 'fr-CH', 'fr-CA'],
};

// Sprache einer Aussprache-Variante: 'latam' → 'es', 'fr-FR' → 'fr'
function baseOf(variant) {
  return variant === 'latam' ? 'es' : String(variant).slice(0, 2).toLowerCase();
}

export function speechAvailable() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

const langOf = (voice) => String(voice.lang ?? '').replace('_', '-').toLowerCase();

// Wählt die passende Stimme aus einer Liste. Rein, damit sie testbar ist.
// Ohne Internet werden Stimmen bevorzugt, die auf dem Gerät installiert sind.
export function pickVoice(voices, variant = 'es-ES', { online = true } = {}) {
  const prefs = (VOICE_PREFS[variant] ?? VOICE_PREFS['es-ES']).map((l) => l.toLowerCase());
  const usable = (list) => (online ? list : list.filter((v) => v.localService !== false));
  const best = (list) => list.find((v) => v.localService) ?? list[0] ?? null;

  for (const pref of prefs) {
    const match = usable(voices.filter((v) => langOf(v) === pref));
    if (match.length) return online ? match[0] : best(match);
  }
  // Irgendeine Stimme der Sprache. Bei Lateinamerika möglichst nicht es-ES.
  const sameLang = usable(voices.filter((v) => langOf(v).startsWith(baseOf(variant))));
  if (variant === 'latam') {
    const notSpain = sameLang.filter((v) => langOf(v) !== 'es-es');
    if (notSpain.length) return notSpain[0];
  }
  return sameLang[0] ?? null;
}

let cachedVoices = [];

function loadVoices() {
  if (!speechAvailable()) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length) cachedVoices = list;
  return cachedVoices;
}

if (speechAvailable()) {
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

export function currentVoice(variant) {
  return pickVoice(loadVoices(), variant, { online: navigator.onLine !== false });
}

// Spricht einen Text. Ein laufender Text wird vorher abgebrochen.
export function speak(text, { variant = 'es-ES', slow = false } = {}) {
  if (!speechAvailable() || !String(text ?? '').trim()) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = currentVoice(variant);
  utterance.lang = voice?.lang ?? (variant === 'latam' ? 'es-MX' : variant);
  if (voice) utterance.voice = voice;
  utterance.rate = slow ? 0.7 : 0.95;
  synth.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (speechAvailable()) window.speechSynthesis.cancel();
}
