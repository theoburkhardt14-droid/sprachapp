// Bildschirm "Grammatik": Lektionen lesen, üben und wiederholen.
//
// Adressen:
//   #grammatik                         Übersicht
//   #grammatik/<lektion>               Erklärung
//   #grammatik/<lektion>/ueben         alle Übungen der Lektion
//   #grammatik/<lektion>/wiederholen   5 gemischte Übungen (für den Karteikasten)

import { h, mount, formatDue } from '../ui.js';
import {
  parseExercise,
  fullSentence,
  checkExercise,
  pickReviewExercises,
  scoreRound,
  applyLessonResult,
  countsForBox,
  newLessonProgress,
  grammarPath,
  grammarBadges,
} from '../grammar.js';
import { requeue } from '../session.js';
import { toDateKey, isDue } from '../srs.js';
import { put, logAnswer } from '../db.js';
import { speak, speechAvailable } from '../speech.js';
import { t, getLang } from '../i18n.js';
import { localizeLesson } from '../localize.js';
import { GRAMMAR_EN } from '../../data/grammar-en.js';
import { getTarget, targetInfo, speechVariant } from '../languages.js';

// Lektionen der Lernsprache, erklärt in der Sprache der Oberfläche (Übungssätze und Lernstand bleiben gleich)
function shownLessons() {
  return targetInfo().grammar.map((lesson) => localizeLesson(lesson, getLang(), { en: GRAMMAR_EN }));
}

export function render(main, ctx, [lessonId, mode] = []) {
  const lesson = shownLessons().find((l) => l.id === lessonId);
  if (!lesson) return showList(main, ctx);
  if (mode === 'ueben') return runRound(main, ctx, lesson, 'full');
  if (mode === 'wiederholen') return runRound(main, ctx, lesson, 'review');
  return showLesson(main, ctx, lesson);
}

function progressOf(ctx, lessonId) {
  return ctx.data.lessonProgress.find((p) => p.lessonId === lessonId) ?? null;
}

function statusText(p, today) {
  if (!p || p.phase < 1) return t('neu');
  if (p.learned) return t('sicher gelernt');
  return t('Phase {n} · wieder dran {when}', { n: p.phase, when: formatDue(p.due, today) });
}

// ---------- Übersicht ----------

const LEVEL_NAMES = { A1: 'A1 · Einstieg', A2: 'A2 · Grundlagen', B1: 'B1 · Mittelstufe', B2: 'B2 · Gehobene Mittelstufe' };

// Der Lernpfad: Lektionen der Reihe nach, die nächste ist empfohlen, gesperrt ist nichts.
function showList(main, ctx) {
  const today = toDateKey();
  const path = grammarPath(shownLessons(), ctx.data.lessonProgress ?? []);
  const badges = grammarBadges(targetInfo().grammar, ctx.data.lessonProgress ?? []);
  const levels = [...new Set(path.map((s) => s.lesson.level))];
  if (!levels.length) {
    return mount(
      main,
      h('h1', {}, t('Grammatik')),
      h('section', { class: 'panel' }, h('p', {}, t('Für {lang} gibt es noch keine Grammatik-Lektionen. Sie kommen bald.', { lang: t(targetInfo().name) })))
    );
  }
  mount(
    main,
    h('h1', {}, t('Grammatik')),
    h('p', { class: 'muted' }, t('Geh den Weg von oben nach unten. Eine Lektion ist geschafft, wenn du in einer Übungsrunde mindestens 80 % richtig hast. Für jedes Niveau gibt es ein Abzeichen. Du kannst jede Lektion trotzdem jederzeit öffnen.')),
    levels.map((level) => {
      const b = badges.find((x) => x.level === level);
      return [
        h('div', { class: 'level-heading-row' },
          h('h2', { class: 'level-heading' }, LEVEL_NAMES[level] ? t(LEVEL_NAMES[level]) : level),
          h('span', { class: `level-badge${b.earned ? ' is-earned' : ''}` },
            b.earned ? t('Abzeichen erreicht') : t('{done} von {total} geschafft', { done: b.done, total: b.total }))
        ),
        lessonList(ctx, path.filter((s) => s.lesson.level === level), today),
      ];
    })
  );
}

// Zustand für Screenreader (sichtbar sind Haken, Nummer und "Als Nächstes empfohlen")
function stepLabel(state) {
  if (state === 'done') return t('geschafft');
  return state === 'next' ? t('als Nächstes empfohlen') : t('noch nicht dran');
}

function lessonList(ctx, steps, today) {
  return h('ol', { class: 'card-list path' },
    steps.map(({ lesson, state }) => {
      const p = progressOf(ctx, lesson.id);
      return h('li', { class: `path-step is-${state}` },
        h('a', { class: 'card-row lesson-row', href: `#grammatik/${lesson.id}`, 'aria-current': state === 'next' ? 'step' : null },
          h('span', { class: 'path-dot', 'aria-hidden': 'true' }, state === 'done' ? '✓' : String(lesson.order)),
          h('span', { class: 'card-row-main' },
            h('strong', {}, lesson.title),
            h('span', { class: 'muted small' }, lesson.summary),
            state === 'next' ? h('span', { class: 'next-label small' }, t('Als Nächstes empfohlen')) : h('span', { class: 'sr-only' }, stepLabel(state))
          ),
          h('span', { class: 'card-row-status small' },
            h('span', { class: isDue(p, today) ? 'due-badge' : '' }, isDue(p, today) ? t('heute wiederholen') : statusText(p, today)),
            p?.bestScore ? h('span', {}, t('bestes Ergebnis {n} %', { n: p.bestScore })) : null
          )
        )
      );
    })
  );
}

// ---------- Erklärung ----------

function speakBtn(text, settings) {
  if (!speechAvailable()) return null;
  return h('button', {
    type: 'button',
    class: 'speak',
    'aria-label': `${t('Anhören')}: ${text}`,
    onclick: () => speak(text, { variant: speechVariant(settings), slow: settings.slowSpeech }),
  }, h('span', { class: 'speak-icon', 'aria-hidden': 'true' }), t('Anhören'));
}

function renderBlock(block, settings) {
  if (block.type === 'text') return h('p', {}, block.text);
  if (block.type === 'tip') return h('p', { class: 'note' }, h('strong', {}, t('Tipp:')), ' ', block.text);
  if (block.type === 'table') {
    return h('div', { class: 'table-wrap' },
      h('table', { class: 'grammar-table' },
        h('thead', {}, h('tr', {}, block.head.map((cell) => h('th', { scope: 'col' }, cell)))),
        h('tbody', {}, block.rows.map((row) =>
          h('tr', {}, row.map((cell, i) => (i === 0 ? h('th', { scope: 'row' }, cell) : h('td', { lang: getTarget() }, cell))))
        ))
      )
    );
  }
  if (block.type === 'examples') {
    return h('ul', { class: 'examples' },
      block.items.map(([es, meaning]) =>
        h('li', {},
          h('div', {}, h('p', { lang: getTarget() }, es), h('p', { class: 'muted small' }, meaning)),
          speakBtn(es, settings)
        )
      )
    );
  }
  return null;
}

function showLesson(main, ctx, lesson) {
  const today = toDateKey();
  const p = progressOf(ctx, lesson.id);
  const due = isDue(p, today);
  // Liegt die Lektion weiter hinten im Pfad? Dann freundlich auf die empfohlene hinweisen.
  const path = grammarPath(shownLessons(), ctx.data.lessonProgress ?? []);
  const state = path.find((s) => s.lesson.id === lesson.id)?.state;
  const recommended = path.find((s) => s.state === 'next')?.lesson;
  mount(
    main,
    h('a', { href: '#grammatik', class: 'link' }, t('← Alle Lektionen')),
    h('h1', {}, lesson.title),
    state === 'later' && recommended
      ? h('p', { class: 'note' },
          t('Empfohlen ist zuerst:'), ' ',
          h('a', { href: `#grammatik/${recommended.id}` }, recommended.title), '. ',
          t('Du kannst diese Lektion aber trotzdem üben.'))
      : null,
    h('p', { class: 'muted small' }, `${lesson.level} · ${statusText(p, today)}${p?.bestScore ? ` · ${t('bestes Ergebnis {n} %', { n: p.bestScore })}` : ''}`),
    h('section', { class: 'panel lesson' }, lesson.blocks.map((b) => renderBlock(b, ctx.data.settings))),
    h('section', { class: 'panel' },
      due ? h('p', { class: 'lead' }, t('Diese Lektion ist heute zum Wiederholen dran.')) : null,
      h('div', { class: 'row' },
        due ? h('a', { class: 'button primary', href: `#grammatik/${lesson.id}/wiederholen` }, t('Wiederholen (5 Aufgaben)')) : null,
        h('a', { class: due ? 'button secondary' : 'button primary', href: `#grammatik/${lesson.id}/ueben` }, t('Üben ({n} Aufgaben)', { n: lesson.exercises.length }))
      ),
      !p ? h('p', { class: 'muted small' }, t('Nach der ersten Übungsrunde kommt die Lektion in den Karteikasten.')) : null
    )
  );
}

// ---------- Übungsrunde ----------

function runRound(main, ctx, lesson, type) {
  const today = toDateKey();
  const settings = ctx.data.settings;
  const exercises = type === 'review' ? pickReviewExercises(lesson) : [...lesson.exercises];
  let queue = exercises.map((exercise) => ({ cardId: exercise.id, exercise, kind: 'first' }));
  const firstTry = new Map(); // Übungs-ID → richtig beim ersten Versuch?
  const total = exercises.length;

  function header() {
    return h('div', { class: 'session-head' },
      h('span', { class: 'muted small' }, t('{title} · {done} von {total}', { title: lesson.title, done: Math.min(firstTry.size, total), total })),
      h('a', { class: 'link', href: `#grammatik/${lesson.id}` }, t('Runde beenden')),
      h('progress', { max: total, value: firstTry.size, 'aria-label': t('Fortschritt der Runde') })
    );
  }

  function next() {
    const item = queue.shift();
    if (!item) return finish();
    showQuestion(item);
  }

  function showQuestion(item) {
    const { exercise } = item;
    const parts = parseExercise(exercise);
    const input = h('input', {
      type: 'text', id: 'answer', lang: getTarget(), autocomplete: 'off', autocorrect: 'off',
      autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: t('Antwort'),
    });
    const form = h('form', {
      class: 'answer-form',
      onsubmit: (e) => {
        e.preventDefault();
        evaluate(item, input.value);
      },
    },
      h('label', { for: 'answer', class: 'sr-only' }, t('Fehlendes Wort')),
      input,
      h('div', { class: 'row' },
        h('button', { type: 'submit', class: 'primary' }, t('Prüfen')),
        h('button', { type: 'button', class: 'secondary', onclick: () => evaluate(item, '') }, t('Weiß ich nicht'))
      )
    );
    mount(main, header(), h('section', { class: 'panel card-view' },
      h('p', { class: 'eyebrow' }, item.kind === 'retry' ? t('Noch einmal') : t('Lückentext')),
      h('p', { class: 'cloze', lang: getTarget() }, parts.before, h('span', { class: 'gap', 'aria-label': t('Lücke') }, '_____'), parts.after),
      exercise.hint ? h('p', { class: 'muted' }, `(${exercise.hint})`) : null,
      h('p', { class: 'muted small' }, exercise.translation),
      form
    ));
    input.focus();
  }

  function evaluate(item, answer) {
    const check = checkExercise(item.exercise, answer);
    logAnswer(today, { correct: check.correct }); // fürs Tagesziel, ohne auf die Datenbank zu warten
    if (item.kind === 'first') firstTry.set(item.exercise.id, check.correct);
    let retry = null;
    if (!check.correct && item.kind === 'first') {
      const old = new Set(queue);
      queue = requeue(queue, { ...item });
      retry = queue.find((it) => !old.has(it));
    }
    showFeedback(item, answer, check, retry, false);
  }

  function showFeedback(item, answer, check, retry, overridden) {
    const { exercise } = item;
    const correct = check.correct || overridden;
    const sentence = fullSentence(exercise);
    let title;
    if (overridden) title = t('Als richtig gewertet');
    else if (check.result === 'correct') title = t('Richtig');
    else if (check.result === 'accent') title = t('Richtig – achte auf den Akzent: {word}', { word: check.expected });
    else title = answer.trim() ? t('Nicht ganz') : t('Das ist die Lösung');

    const nextBtn = h('button', { class: 'primary big', onclick: next }, t('Weiter'));
    const overrideBtn = !correct && answer.trim()
      ? h('button', {
          class: 'secondary',
          onclick: () => {
            if (item.kind === 'first') firstTry.set(exercise.id, true);
            logAnswer(today, { fix: true });
            if (retry) queue = queue.filter((it) => it !== retry);
            showFeedback(item, answer, check, null, true);
          },
        }, t('Ich hatte recht'))
      : null;

    mount(main, header(), h('section', { class: `panel card-view feedback ${correct ? 'is-correct' : 'is-wrong'}`, 'aria-live': 'polite' },
      h('p', { class: 'feedback-title', role: 'status' }, title),
      !correct && answer.trim() ? h('p', {}, t('Deine Antwort:'), ' ', h('span', { class: 'your-answer' }, answer.trim())) : null,
      h('p', { class: 'solution', lang: getTarget() }, sentence),
      h('p', { class: 'muted' }, exercise.translation),
      exercise.explain ? h('p', { class: 'note' }, exercise.explain) : null,
      h('div', { class: 'term-tools' }, speakBtn(sentence, settings)),
      retry ? h('p', { class: 'phase-msg' }, t('Kommt am Ende der Runde noch einmal.')) : null,
      h('div', { class: 'row' }, nextBtn, overrideBtn)
    ));
    nextBtn.focus();
  }

  async function finish() {
    const score = scoreRound(exercises.map((e) => firstTry.get(e.id) ?? false));
    const before = progressOf(ctx, lesson.id) ?? newLessonProgress(lesson.id);
    const counted = countsForBox(before, today);
    const after = { ...applyLessonResult(before, score, today, settings.intervals), lessonId: lesson.id };
    await put('lessonProgress', after);
    await ctx.reload();

    let message;
    if (!counted) message = t('Freiwillig geübt. Der Wiederholungsplan bleibt, wie er ist.');
    else if (after.learned && !before.learned) message = t('Sicher gelernt! Diese Lektion meldet sich nicht mehr von selbst.');
    else if (before.phase < 1) message = t('Die Lektion ist jetzt im Karteikasten (Phase 1) und {when} wieder dran.', { when: formatDue(after.due, today) });
    else if (score.passed) message = t('Phase {from} → {to}, wieder dran {when}.', { from: before.phase, to: after.phase, when: formatDue(after.due, today) });
    else message = t('Unter 80 %: zurück in Phase 1, wieder dran {when}. Lies die Erklärung ruhig noch einmal.', { when: formatDue(after.due, today) });

    const back = h('a', { class: 'button primary', href: `#grammatik/${lesson.id}` }, t('Zur Lektion'));
    mount(main,
      h('h1', {}, t('Runde beendet')),
      h('section', { class: 'panel' },
        h('p', { class: 'lead' }, t('{correct} von {total} beim ersten Versuch richtig ({percent} %).', { correct: score.correct, total: score.total, percent: Math.round(score.ratio * 100) })),
        h('p', {}, message),
        h('div', { class: 'row' }, back, h('a', { class: 'button secondary', href: '#grammatik' }, t('Alle Lektionen')))
      )
    );
    back.focus();
  }

  next();
}
