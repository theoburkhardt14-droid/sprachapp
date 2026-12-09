// Auswahl "Sprache der App": zwei Knöpfe (Deutsch, English), der aktive ist markiert.
// Wird in den Einstellungen und beim ersten Start gezeigt.

import { h } from './ui.js';
import { UI_LANGS, getLang, t } from './i18n.js';

// onChoose(code) speichert die neue Sprache
export function uiLangChoice(onChoose) {
  return h('div', { class: 'lang-choice', role: 'group', 'aria-label': t('Sprache der App') },
    UI_LANGS.map((lang) =>
      h('button', {
        type: 'button',
        class: 'lang-option',
        lang: lang.code,
        'aria-pressed': String(lang.code === getLang()),
        onclick: () => {
          if (lang.code !== getLang()) onChoose(lang.code);
        },
      }, h('img', { class: 'flag', src: lang.flag, alt: '', width: 28, height: 18 }), lang.name)
    )
  );
}
