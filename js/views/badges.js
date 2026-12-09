// Abzeichen anzeigen: ein runder Orden mit kurzer Aufschrift.
// Erreichte Abzeichen sind farbig, offene grau mit Zwischenstand.
// Abzeichen gibt es nur für Gekonntes, nie für Serien oder Tage am Stück.

import { h } from '../ui.js';
import { t } from '../i18n.js';
import { TOPICS } from '../../data/starter-es.js';
import { PACK_LEVELS } from '../packs.js';

// Name eines Themas in der Sprache der Oberfläche
export function topicName(topicId) {
  const topic = TOPICS.find((x) => x.id === topicId);
  return topic ? t(topic.label) : topicId;
}

// "A2 · Sport & Freizeit" (key: "A2|sport")
export function packLabel(key) {
  const [level, topic] = key.split('|');
  return `${level} · ${topicName(topic)}`;
}

// Abzeichen der Wort-Pakete: je Thema eine Zeile mit einem Orden pro Niveau
export function packGrid(packs) {
  const topics = [...new Set(packs.map((p) => p.topic))]
    .sort((a, b) => TOPICS.findIndex((x) => x.id === a) - TOPICS.findIndex((x) => x.id === b));
  return h('ul', { class: 'pack-grid' },
    topics.map((topic) =>
      h('li', { class: 'pack-row' },
        h('span', { class: 'pack-topic' }, topicName(topic)),
        h('span', { class: 'pack-medals' },
          PACK_LEVELS.map((level) => packs.find((p) => p.topic === topic && p.level === level)).filter(Boolean).map((p) => {
            const state = p.earned ? t('erreicht') : p.unlocked ? t('{done} von {total} geschafft', { done: p.ready, total: p.needed }) : t('noch gesperrt');
            return h('span', {
              class: `pack-medal${p.earned ? ' is-earned' : ''}${p.unlocked ? '' : ' is-locked'}`,
              role: 'img',
              'aria-label': `${p.level}: ${state}`,
              title: `${p.level}: ${state}`,
            }, p.level);
          })
        )
      )
    )
  );
}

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
