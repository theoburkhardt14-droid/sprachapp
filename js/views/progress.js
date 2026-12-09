// Bildschirm "Fortschritt": Tagesziel, aktuelles Niveau, Weg bis C2, Gesamtzahlen.
// Bewusst ohne Serien, Ranglisten oder Hinweise auf verpasste Tage.

import { h, mount } from '../ui.js';
import { toDateKey } from '../srs.js';
import { activeDirections } from '../session.js';
import { levelOverview, currentLevel, overallRatio, goalStatus, activityTotals, LEVELS } from '../progress.js';
import { GRAMMAR_LESSONS } from '../../data/grammar-es.js';
import { t, tn, locale } from '../i18n.js';
import { grammarBadges } from '../grammar.js';
import { badgeList, packGrid } from './badges.js';
import { packStates } from '../packs.js';

// Abgerundet, damit nie "100 %" erscheint, bevor alles geschafft ist.
// Unter 10 % mit einer Nachkommastelle, damit sich auch kleine Schritte zeigen.
function percent(ratio) {
  const value = ratio * 100;
  const shown = value > 0 && value < 10 ? (Math.floor(value * 10) / 10).toLocaleString(locale()) : Math.floor(value);
  return t('{n} %', { n: shown });
}

// Balken mit Beschriftung für Screenreader
function bar(ratio, label) {
  return h('progress', { class: 'level-bar', max: 100, value: Math.round(ratio * 100), 'aria-label': label });
}

// Tagesziel-Kasten (auch auf der Seite "Lernen" benutzt)
export function goalPanel(data, today = toDateKey()) {
  const day = (data.activity ?? []).find((d) => d.date === today);
  const goal = goalStatus(day, data.settings.dailyGoal);
  if (!goal.active) {
    return h('section', { class: 'panel' },
      h('h2', {}, t('Heute')),
      h('p', {}, tn(goal.done, '{n} Antwort heute.', '{n} Antworten heute.')),
      h('p', { class: 'muted small' }, t('Kein Tagesziel eingestellt. Du kannst eins unter Einstellungen festlegen.'))
    );
  }
  return h('section', { class: 'panel' },
    h('h2', {}, t('Tagesziel')),
    h('p', { class: 'lead' }, t('{done} von {goal} Antworten', { done: goal.done, goal: goal.goal })),
    bar(goal.ratio, t('Tagesziel')),
    h('p', { class: 'muted small' }, goal.reached ? t('Geschafft für heute. Alles Weitere ist ein Extra.') : t('Zählt Vokabeln und Grammatik-Aufgaben.'))
  );
}

export function render(main, ctx) {
  const { data } = ctx;
  const overview = levelOverview({
    cards: data.cards,
    progress: data.progress,
    directions: activeDirections(data.settings.direction),
    lessons: GRAMMAR_LESSONS,
    lessonProgress: data.lessonProgress ?? [],
  });
  const current = currentLevel(overview);
  const overall = overallRatio(overview);
  const totals = activityTotals(data.activity);

  const learnedAll = new Set(data.progress.filter((p) => p.learned).map((p) => p.cardId)).size;
  const withoutLevel = data.cards.filter((c) => !LEVELS.includes(c.level)).length;

  const currentPanel = current
    ? h('section', { class: 'panel' },
        h('h2', {}, t('Dein Niveau: {level}', { level: current.level })),
        h('p', { class: 'big-number' }, percent(current.ratio)),
        bar(current.ratio, t('Fortschritt in {level}', { level: current.level })),
        h('ul', { class: 'stat-list' },
          h('li', {}, t('Wörter: {learned} von {total} gelernt, {started} im Karteikasten', current.words)),
          current.grammar.total
            ? h('li', {}, t('Grammatik: {learned} von {total} Lektionen sicher, {started} im Karteikasten', current.grammar))
            : null
        ),
        h('p', { class: 'muted small' }, t('Jede Phase zählt anteilig: Ein Wort in Phase 3 ist zur Hälfte geschafft, ein gelerntes Wort ganz.'))
      )
    : h('section', { class: 'panel' }, h('h2', {}, t('Dein Niveau')), h('p', { class: 'muted' }, t('Noch keine Inhalte mit Niveau vorhanden.')));

  mount(
    main,
    h('h1', {}, t('Fortschritt')),
    goalPanel(data),
    currentPanel,
    h('section', { class: 'panel' },
      h('h2', {}, t('Weg bis C2')),
      h('p', { class: 'big-number' }, percent(overall)),
      bar(overall, t('Gesamtfortschritt bis C2')),
      h('ol', { class: 'level-list' },
        overview.map((l) =>
          h('li', { class: l === current ? 'is-current' : '' },
            h('span', { class: 'level-name' }, l.level),
            l.items
              ? [bar(l.ratio, t('Fortschritt in {level}', { level: l.level })), h('span', { class: 'level-value' }, percent(l.ratio))]
              : h('span', { class: 'muted small level-empty' }, t('noch keine Inhalte'))
          )
        )
      ),
      h('p', { class: 'muted small' }, t('Jedes Niveau ist ein Sechstel des Weges.'))
    ),
    h('section', { class: 'panel' },
      h('h2', {}, t('Abzeichen')),
      h('p', { class: 'muted small' }, t('Für Gekonntes, nicht für Fleiß unter Druck. Ein erreichtes Abzeichen bleibt.')),
      h('h3', {}, t('Wörter')),
      packGrid(packStates({ cards: data.cards, progress: data.progress, directions: activeDirections(data.settings.direction), decks: data.decks, earned: data.badges ?? [] })),
      h('p', { class: 'muted small' }, t('Ein Abzeichen je Thema und Niveau: 80 % der Wörter in Phase 3. Danach öffnet sich das nächste Niveau des Themas.')),
      h('h3', {}, t('Grammatik')),
      badgeList(grammarBadges(GRAMMAR_LESSONS, data.lessonProgress ?? []).map((b) => ({
        short: b.level,
        title: t('Grammatik {level}', { level: b.level }),
        ...b,
      })))
    ),
    h('section', { class: 'panel' },
      h('h2', {}, t('Insgesamt')),
      h('ul', { class: 'stat-list' },
        h('li', {}, tn(learnedAll, '{n} Wort sicher gelernt', '{n} Wörter sicher gelernt')),
        h('li', {}, `${tn(totals.answers, '{n} Antwort', '{n} Antworten')} ${tn(totals.days, 'an {n} Lerntag', 'an {n} Lerntagen')}`),
        totals.answers ? h('li', {}, t('{percent} davon richtig', { percent: percent(totals.accuracy) })) : null,
        withoutLevel ? h('li', { class: 'muted' }, tn(withoutLevel, '{n} eigenes Wort ohne Niveau. Es zählt bei „sicher gelernt“ mit, aber bei keinem Niveau.', '{n} eigene Wörter ohne Niveau. Sie zählen bei „sicher gelernt“ mit, aber bei keinem Niveau.')) : null
      )
    )
  );
}
