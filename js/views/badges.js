// Abzeichen anzeigen: ein runder Orden mit kurzer Aufschrift.
// Erreichte Abzeichen sind farbig, offene grau mit Zwischenstand.
// Abzeichen gibt es nur für Gekonntes, nie für Serien oder Tage am Stück.

import { h } from '../ui.js';
import { t } from '../i18n.js';

// short: Aufschrift im Kreis (z. B. "A1"), title: Name, done/total: Zwischenstand
export function badge({ short, title, earned, done, total }) {
  return h('li', { class: `badge${earned ? ' is-earned' : ''}` },
    h('span', { class: 'badge-medal', 'aria-hidden': 'true' }, short),
    h('span', { class: 'badge-text' },
      h('strong', {}, title),
      h('span', { class: 'muted small' }, earned ? t('erreicht') : t('{done} von {total} geschafft', { done, total }))
    )
  );
}

export function badgeList(items) {
  return h('ul', { class: 'badge-list' }, items.map(badge));
}
