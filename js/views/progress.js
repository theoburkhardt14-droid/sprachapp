// Bildschirm "Fortschritt": Tagesziel, aktuelles Niveau, Weg bis C2, Gesamtzahlen.
// Bewusst ohne Serien, Ranglisten oder Hinweise auf verpasste Tage.

import { h, mount } from '../ui.js';
import { toDateKey } from '../srs.js';
import { activeDirections } from '../session.js';
import { levelOverview, currentLevel, overallRatio, goalStatus, activityTotals, LEVELS } from '../progress.js';
import { GRAMMAR_LESSONS } from '../../data/grammar-es.js';

// Abgerundet, damit nie "100 %" erscheint, bevor alles geschafft ist.
// Unter 10 % mit einer Nachkommastelle, damit sich auch kleine Schritte zeigen.
function percent(ratio) {
  const value = ratio * 100;
  if (value > 0 && value < 10) return `${(Math.floor(value * 10) / 10).toLocaleString('de-DE')} %`;
  return `${Math.floor(value)} %`;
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
      h('h2', {}, 'Heute'),
      h('p', {}, `${goal.done} ${goal.done === 1 ? 'Antwort' : 'Antworten'} heute.`),
      h('p', { class: 'muted small' }, 'Kein Tagesziel eingestellt. Du kannst eins unter Einstellungen festlegen.')
    );
  }
  return h('section', { class: 'panel' },
    h('h2', {}, 'Tagesziel'),
    h('p', { class: 'lead' }, `${goal.done} von ${goal.goal} Antworten`),
    bar(goal.ratio, 'Tagesziel'),
    h('p', { class: 'muted small' }, goal.reached ? 'Geschafft für heute. Alles Weitere ist ein Extra.' : 'Zählt Vokabeln und Grammatik-Aufgaben.')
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
        h('h2', {}, `Dein Niveau: ${current.level}`),
        h('p', { class: 'big-number' }, percent(current.ratio)),
        bar(current.ratio, `Fortschritt in ${current.level}`),
        h('ul', { class: 'stat-list' },
          h('li', {}, `Wörter: ${current.words.learned} von ${current.words.total} gelernt, ${current.words.started} im Karteikasten`),
          current.grammar.total
            ? h('li', {}, `Grammatik: ${current.grammar.learned} von ${current.grammar.total} Lektionen sicher, ${current.grammar.started} im Karteikasten`)
            : null
        ),
        h('p', { class: 'muted small' }, 'Jede Phase zählt anteilig: Ein Wort in Phase 3 ist zur Hälfte geschafft, ein gelerntes Wort ganz.')
      )
    : h('section', { class: 'panel' }, h('h2', {}, 'Dein Niveau'), h('p', { class: 'muted' }, 'Noch keine Inhalte mit Niveau vorhanden.'));

  mount(
    main,
    h('h1', {}, 'Fortschritt'),
    goalPanel(data),
    currentPanel,
    h('section', { class: 'panel' },
      h('h2', {}, 'Weg bis C2'),
      h('p', { class: 'big-number' }, percent(overall)),
      bar(overall, 'Gesamtfortschritt bis C2'),
      h('ol', { class: 'level-list' },
        overview.map((l) =>
          h('li', { class: l === current ? 'is-current' : '' },
            h('span', { class: 'level-name' }, l.level),
            l.items
              ? [bar(l.ratio, `Fortschritt in ${l.level}`), h('span', { class: 'level-value' }, percent(l.ratio))]
              : h('span', { class: 'muted small level-empty' }, 'noch keine Inhalte')
          )
        )
      ),
      h('p', { class: 'muted small' }, 'Jedes Niveau ist ein Sechstel des Weges. Neue Wörter eines Niveaus kommen, wenn 80 % der Wörter des Niveaus davor Phase 4 erreicht haben.')
    ),
    h('section', { class: 'panel' },
      h('h2', {}, 'Insgesamt'),
      h('ul', { class: 'stat-list' },
        h('li', {}, `${learnedAll} ${learnedAll === 1 ? 'Wort' : 'Wörter'} sicher gelernt`),
        h('li', {}, `${totals.answers} Antworten an ${totals.days} ${totals.days === 1 ? 'Lerntag' : 'Lerntagen'}`),
        totals.answers ? h('li', {}, `${percent(totals.accuracy)} davon richtig`) : null,
        withoutLevel ? h('li', { class: 'muted' }, `${withoutLevel} eigene ${withoutLevel === 1 ? 'Wort' : 'Wörter'} ohne Niveau. Sie zählen bei „sicher gelernt“ mit, aber bei keinem Niveau.`) : null
      )
    )
  );
}
