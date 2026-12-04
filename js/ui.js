// Kleine Helfer zum Bauen der Oberfläche.
//
// h('button', { class: 'primary', onclick: fn }, 'Text') erzeugt <button class="primary">Text</button>.
// Texte werden immer als Text eingefügt, nie als HTML. Das schützt vor kaputten
// oder gefährlichen Eingaben.

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs ?? {})) {
    if (value === false || value === null || value === undefined) continue;
    if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2), value);
    } else if (key === 'class') {
      el.className = value;
    } else if (key === 'value') {
      el.value = value;
    } else if (key === 'checked') {
      el.checked = Boolean(value);
    } else if (value === true) {
      el.setAttribute(key, '');
    } else {
      el.setAttribute(key, value);
    }
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

// Inhalt eines Elements komplett ersetzen.
export function mount(container, ...children) {
  container.replaceChildren(...children.flat(Infinity).filter(Boolean));
}

// Datum "2026-12-05" freundlich anzeigen: "morgen", "Fr., 5. Dez."
export function formatDue(dateKey, today) {
  if (!dateKey) return '–';
  if (dateKey <= today) return 'heute';
  const diff = Math.round((Date.parse(dateKey) - Date.parse(today)) / 86400000);
  if (diff === 1) return 'morgen';
  const date = new Date(`${dateKey}T12:00:00`);
  return date.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
}

export const LANG_NAMES = { es: 'Spanisch', de: 'Deutsch', en: 'Englisch', fr: 'Französisch', it: 'Italienisch' };

export function langName(code) {
  return LANG_NAMES[code] ?? code;
}

export function directionLabel(direction, targetLang = 'es', baseLang = 'de') {
  return direction === 'toTarget'
    ? `${langName(baseLang)} → ${langName(targetLang)}`
    : `${langName(targetLang)} → ${langName(baseLang)}`;
}
