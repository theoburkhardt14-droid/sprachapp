// Bildschirm "Grammatik": Lektionen lesen, üben und wiederholen.
//
// Adressen:
//   #grammatik                         Übersicht
//   #grammatik/<lektion>               Erklärung
//   #grammatik/<lektion>/ueben         alle Übungen der Lektion
//   #grammatik/<lektion>/wiederholen   5 gemischte Übungen (für den Karteikasten)

import { h, mount, formatDue } from '../ui.js';
import { GRAMMAR_LESSONS } from '../../data/grammar-es.js';
import {
  parseExercise,
  fullSentence,
  checkExercise,
  pickReviewExercises,
  scoreRound,
  applyLessonResult,
  countsForBox,
  newLessonProgress,
} from '../grammar.js';
import { requeue } from '../session.js';
import { toDateKey, isDue } from '../srs.js';
import { put, logAnswer } from '../db.js';
import { speak, speechAvailable } from '../speech.js';

export function render(main, ctx, [lessonId, mode] = []) {
  const lesson = GRAMMAR_LESSONS.find((l) => l.id === lessonId);
  if (!lesson) return showList(main, ctx);
  if (mode === 'ueben') return runRound(main, ctx, lesson, 'full');
  if (mode === 'wiederholen') return runRound(main, ctx, lesson, 'review');
  return showLesson(main, ctx, lesson);
}

function progressOf(ctx, lessonId) {
  return ctx.data.lessonProgress.find((p) => p.lessonId === lessonId) ?? null;
}

function statusText(p, today) {
  if (!p || p.phase < 1) return 'neu';
  if (p.learned) return 'sicher gelernt';
  return `Phase ${p.phase} · wieder dran ${formatDue(p.due, today)}`;
}

// ---------- Übersicht ----------

const LEVEL_NAMES = { A1: 'A1 · Einstieg', A2: 'A2 · Grundlagen', B1: 'B1 · Mittelstufe', B2: 'B2 · Gehobene Mittelstufe' };

function showList(main, ctx) {
  const today = toDateKey();
  const levels = [...new Set(GRAMMAR_LESSONS.map((l) => l.level))];
  mount(
    main,
    h('h1', {}, 'Grammatik'),
    h('p', { class: 'muted' }, 'Kurze Erklärungen mit Übungen zum Tippen. Eine Lektion, die du geübt hast, kommt in den Karteikasten und meldet sich zum Wiederholen. Du kannst jede Lektion jederzeit öffnen.'),
    levels.map((level) => [
      h('h2', { class: 'level-heading' }, LEVEL_NAMES[level] ?? level),
      lessonList(ctx, GRAMMAR_LESSONS.filter((l) => l.level === level), today),
    ])
  );
}

function lessonList(ctx, lessons, today) {
  return h('ul', { class: 'card-list' },
    lessons.map((lesson) => {
      const p = progressOf(ctx, lesson.id);
      return h('li', {},
        h('a', { class: 'card-row lesson-row', href: `#grammatik/${lesson.id}` },
          h('span', { class: 'card-row-main' },
            h('strong', {}, `${lesson.order}. ${lesson.title}`),
            h('span', { class: 'muted small' }, lesson.summary)
          ),
          h('span', { class: 'card-row-status small' },
            h('span', { class: isDue(p, today) ? 'due-badge' : '' }, isDue(p, today) ? 'heute wiederholen' : statusText(p, today)),
            p?.bestScore ? h('span', {}, `bestes Ergebnis ${p.bestScore} %`) : null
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
    'aria-label': `Anhören: ${text}`,
    onclick: () => speak(text, { variant: settings.pronunciation, slow: settings.slowSpeech }),
  }, h('span', { class: 'speak-icon', 'aria-hidden': 'true' }), 'Anhören');
}

function renderBlock(block, settings) {
  if (block.type === 'text') return h('p', {}, block.text);
  if (block.type === 'tip') return h('p', { class: 'note' }, h('strong', {}, 'Tipp: '), block.text);
  if (block.type === 'table') {
    return h('div', { class: 'table-wrap' },
      h('table', { class: 'grammar-table' },
        h('thead', {}, h('tr', {}, block.head.map((cell) => h('th', { scope: 'col' }, cell)))),
        h('tbody', {}, block.rows.map((row) =>
          h('tr', {}, row.map((cell, i) => (i === 0 ? h('th', { scope: 'row' }, cell) : h('td', { lang: 'es' }, cell))))
        ))
      )
    );
  }
  if (block.type === 'examples') {
    return h('ul', { class: 'examples' },
      block.items.map(([es, de]) =>
        h('li', {},
          h('div', {}, h('p', { lang: 'es' }, es), h('p', { class: 'muted small' }, de)),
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
  mount(
    main,
    h('a', { href: '#grammatik', class: 'link' }, '← Alle Lektionen'),
    h('h1', {}, lesson.title),
    h('p', { class: 'muted small' }, `${lesson.level} · ${statusText(p, today)}${p?.bestScore ? ` · bestes Ergebnis ${p.bestScore} %` : ''}`),
    h('section', { class: 'panel lesson' }, lesson.blocks.map((b) => renderBlock(b, ctx.data.settings))),
    h('section', { class: 'panel' },
      due ? h('p', { class: 'lead' }, 'Diese Lektion ist heute zum Wiederholen dran.') : null,
      h('div', { class: 'row' },
        due ? h('a', { class: 'button primary', href: `#grammatik/${lesson.id}/wiederholen` }, `Wiederholen (5 Aufgaben)`) : null,
        h('a', { class: due ? 'button secondary' : 'button primary', href: `#grammatik/${lesson.id}/ueben` }, `Üben (${lesson.exercises.length} Aufgaben)`)
      ),
      !p ? h('p', { class: 'muted small' }, 'Nach der ersten Übungsrunde kommt die Lektion in den Karteikasten.') : null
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
      h('span', { class: 'muted small' }, `${lesson.title} · ${Math.min(firstTry.size, total)} von ${total}`),
      h('a', { class: 'link', href: `#grammatik/${lesson.id}` }, 'Runde beenden'),
      h('progress', { max: total, value: firstTry.size, 'aria-label': 'Fortschritt der Runde' })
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
      type: 'text', id: 'answer', lang: 'es', autocomplete: 'off', autocorrect: 'off',
      autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'Antwort',
    });
    const form = h('form', {
      class: 'answer-form',
      onsubmit: (e) => {
        e.preventDefault();
        evaluate(item, input.value);
      },
    },
      h('label', { for: 'answer', class: 'sr-only' }, 'Fehlendes Wort'),
      input,
      h('div', { class: 'row' },
        h('button', { type: 'submit', class: 'primary' }, 'Prüfen'),
        h('button', { type: 'button', class: 'secondary', onclick: () => evaluate(item, '') }, 'Weiß ich nicht')
      )
    );
    mount(main, header(), h('section', { class: 'panel card-view' },
      h('p', { class: 'eyebrow' }, item.kind === 'retry' ? 'Noch einmal' : 'Lückentext'),
      h('p', { class: 'cloze', lang: 'es' }, parts.before, h('span', { class: 'gap', 'aria-label': 'Lücke' }, '_____'), parts.after),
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
    if (overridden) title = 'Als richtig gewertet';
    else if (check.result === 'correct') title = 'Richtig';
    else if (check.result === 'accent') title = `Richtig – achte auf den Akzent: ${check.expected}`;
    else title = answer.trim() ? 'Nicht ganz' : 'Das ist die Lösung';

    const nextBtn = h('button', { class: 'primary big', onclick: next }, 'Weiter');
    const overrideBtn = !correct && answer.trim()
      ? h('button', {
          class: 'secondary',
          onclick: () => {
            if (item.kind === 'first') firstTry.set(exercise.id, true);
            logAnswer(today, { fix: true });
            if (retry) queue = queue.filter((it) => it !== retry);
            showFeedback(item, answer, check, null, true);
          },
        }, 'Ich hatte recht')
      : null;

    mount(main, header(), h('section', { class: `panel card-view feedback ${correct ? 'is-correct' : 'is-wrong'}`, 'aria-live': 'polite' },
      h('p', { class: 'feedback-title', role: 'status' }, title),
      !correct && answer.trim() ? h('p', {}, 'Deine Antwort: ', h('span', { class: 'your-answer' }, answer.trim())) : null,
      h('p', { class: 'solution', lang: 'es' }, sentence),
      h('p', { class: 'muted' }, exercise.translation),
      exercise.explain ? h('p', { class: 'note' }, exercise.explain) : null,
      h('div', { class: 'term-tools' }, speakBtn(sentence, settings)),
      retry ? h('p', { class: 'phase-msg' }, 'Kommt am Ende der Runde noch einmal.') : null,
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
    if (!counted) message = 'Freiwillig geübt. Der Wiederholungsplan bleibt, wie er ist.';
    else if (after.learned && !before.learned) message = 'Sicher gelernt! Diese Lektion meldet sich nicht mehr von selbst.';
    else if (before.phase < 1) message = `Die Lektion ist jetzt im Karteikasten (Phase 1) und ${formatDue(after.due, today)} wieder dran.`;
    else if (score.passed) message = `Phase ${before.phase} → ${after.phase}, wieder dran ${formatDue(after.due, today)}.`;
    else message = `Unter 80 %: zurück in Phase 1, wieder dran ${formatDue(after.due, today)}. Lies die Erklärung ruhig noch einmal.`;

    const back = h('a', { class: 'button primary', href: `#grammatik/${lesson.id}` }, 'Zur Lektion');
    mount(main,
      h('h1', {}, 'Runde beendet'),
      h('section', { class: 'panel' },
        h('p', { class: 'lead' }, `${score.correct} von ${score.total} beim ersten Versuch richtig (${Math.round(score.ratio * 100)} %).`),
        h('p', {}, message),
        h('div', { class: 'row' }, back, h('a', { class: 'button secondary', href: '#grammatik' }, 'Alle Lektionen'))
      )
    );
    back.focus();
  }

  next();
}
