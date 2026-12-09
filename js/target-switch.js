// Flagge oben rechts: zeigt, welche Sprache man lernt.
// Ein Tipp öffnet eine kleine Auswahl. Im Moment gibt es nur Spanisch,
// weitere Lernsprachen kommen später einfach in TARGET_LANGS dazu.

import { h, mount } from './ui.js';
import { t } from './i18n.js';

// name ist der deutsche Text, er geht zur Anzeige durch t()
export const TARGET_LANGS = [
  { code: 'es', name: 'Spanisch', flag: 'icons/flag-es.svg' },
];

function flagImg(lang) {
  return h('img', { class: 'flag', src: lang.flag, alt: '', width: 28, height: 18 });
}

// container: Element im Kopf der Seite
export function renderTargetSwitch(container, currentCode = 'es') {
  const current = TARGET_LANGS.find((l) => l.code === currentCode) ?? TARGET_LANGS[0];

  const menu = h('ul', { class: 'lang-menu', id: 'target-menu', hidden: true },
    h('li', { class: 'menu-title muted small' }, t('Ich lerne')),
    TARGET_LANGS.map((lang) =>
      h('li', {},
        h('button', {
          type: 'button',
          class: 'lang-option',
          'aria-current': lang.code === current.code ? 'true' : null,
          onclick: () => close(),
        }, flagImg(lang), t(lang.name))
      )
    ),
    h('li', { class: 'menu-note muted small' }, t('Weitere Sprachen folgen'))
  );

  const button = h('button', {
    type: 'button',
    class: 'target-button',
    'aria-haspopup': 'true',
    'aria-expanded': 'false',
    'aria-controls': 'target-menu',
    'aria-label': `${t('Ich lerne')}: ${t(current.name)}`,
    onclick: () => (menu.hidden ? open() : close()),
  }, flagImg(current));

  function open() {
    menu.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    menu.querySelector('[aria-current]')?.focus();
    document.addEventListener('click', onOutside, true);
    document.addEventListener('keydown', onKey);
  }

  function close() {
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    document.removeEventListener('click', onOutside, true);
    document.removeEventListener('keydown', onKey);
  }

  function onOutside(e) {
    if (!container.contains(e.target)) close();
  }

  function onKey(e) {
    if (e.key === 'Escape') {
      close();
      button.focus();
    }
  }

  mount(container, h('div', { class: 'lang-switch' }, button, menu));
}
