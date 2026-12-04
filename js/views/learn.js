// Bildschirm "Lernen": Übersicht und Lernrunde.

import { h, mount, formatDue, directionLabel, langName } from '../ui.js';
import {
  buildSession,
  buildPracticeSession,
  requeue,
  parseCloze,
  plainExample,
  progressKey,
  activeDirections,
  levelGate,
  LEVEL_GATE_PHASE,
} from '../session.js';
import { review, introduce, newProgress, toDateKey, MAX_PHASE } from '../srs.js';
import { checkAnswer, displayText, normalize } from '../answer-check.js';
import { put, logAnswer } from '../db.js';
import { speak, speechAvailable, stopSpeaking } from '../speech.js';
import { ipaFor } from '../ipa.js';
import { dueLessons } from '../grammar.js';
import { GRAMMAR_LESSONS } from '../../data/grammar-es.js';
import { goalPanel } from './progress.js';

const MAX_RETRIES = 2; // so oft kommt eine falsch beantwortete Frage in derselben Runde wieder

export function render(main, ctx) {
  showOverview(main, ctx);
}

// ---------- Übersicht ----------

function countStats(data, today) {
  const directions = activeDirections(data.settings.direction);
  const cardIds = new Set(data.cards.map((c) => c.id));
  const relevant = data.progress.filter((p) => cardIds.has(p.cardId) && directions.includes(p.direction));
  const phases = Array(MAX_PHASE + 1).fill(0); // Index 1–6 = Phasen
  let learned = 0;
  let nextDue = null;
  for (const p of relevant) {
    if (p.learned) learned++;
    else if (p.phase >= 1) {
      phases[p.phase]++;
      if (p.due > today && (!nextDue || p.due < nextDue)) nextDue = p.due;
    }
  }
  const session = buildSession({ ...data, today, random: () => 1 });
  return {
    due: session.filter((it) => it.kind === 'due').length,
    newCards: new Set(session.filter((it) => it.kind === 'new').map((it) => it.cardId)).size,
    total: session.length,
    phases,
    learned,
    nextDue,
  };
}

function showOverview(main, ctx) {
  const { data } = ctx;
  const today = toDateKey();
  const s = countStats(data, today);

  const phaseList = h(
    'ol',
    { class: 'phases', 'aria-label': 'Karten je Phase' },
    s.phases.slice(1).map((count, i) =>
      h('li', {}, h('span', { class: 'phase-count' }, count), h('span', { class: 'phase-label' }, `Phase ${i + 1}`))
    ),
    h('li', { class: 'phase-learned' }, h('span', { class: 'phase-count' }, s.learned), h('span', { class: 'phase-label' }, 'gelernt'))
  );

  let startArea;
  if (s.total > 0) {
    const parts = [];
    if (s.due) parts.push(`${s.due} fällig`);
    if (s.newCards) parts.push(`${s.newCards} ${s.newCards === 1 ? 'neues Wort' : 'neue Wörter'}`);
    startArea = [
      h('p', { class: 'lead' }, `Heute: ${parts.join(', ')}.`),
      h('button', { class: 'primary big', onclick: () => runSession(main, ctx, 'normal') }, 'Lernrunde starten'),
    ];
  } else {
    startArea = [
      h('p', { class: 'lead' }, 'Für heute ist alles erledigt.'),
      s.nextDue ? h('p', { class: 'muted' }, `Die nächste Karte ist ${formatDue(s.nextDue, today)} wieder dran.`) : null,
    ];
  }

  // Wann das nächste Niveau startet
  const gate = levelGate(data);
  const gateNote = gate.next
    ? h('p', { class: 'muted small' }, `Neue ${gate.next}-Wörter kommen, sobald ${gate.needed} von ${gate.total} ${gate.level}-Wörtern (80 %) Phase ${LEVEL_GATE_PHASE} erreicht haben. Geschafft: ${gate.ready}.`)
    : null;

  // Fällige Grammatik-Lektionen
  const lessonsDue = dueLessons(GRAMMAR_LESSONS, data.lessonProgress ?? [], today);
  const grammarPanel = lessonsDue.length
    ? h('section', { class: 'panel' },
        h('h2', {}, 'Grammatik wiederholen'),
        h('ul', { class: 'due-lessons' },
          lessonsDue.map((l) => h('li', {}, h('a', { class: 'button secondary', href: `#grammatik/${l.id}/wiederholen` }, l.title)))
        ),
        h('p', { class: 'muted small' }, 'Je 5 kurze Aufgaben.')
      )
    : null;

  mount(
    main,
    h('h1', {}, 'Lernen'),
    h('section', { class: 'panel' }, startArea, gateNote),
    data.settings.dailyGoal ? goalPanel(data, today) : null,
    grammarPanel,
    h('section', { class: 'panel' }, h('h2', {}, 'Dein Karteikasten'), phaseList, h('p', { class: 'muted small' }, `Abfrage: ${directionLabel(data.settings.direction === 'both' ? 'toBase' : data.settings.direction)}${data.settings.direction === 'both' ? ' und umgekehrt' : ''} · ändern unter Einstellungen`)),
    s.learned > 0
      ? h(
          'section',
          { class: 'panel' },
          h('h2', {}, 'Auffrischen'),
          h('p', { class: 'muted' }, 'Gelernte Wörter freiwillig wiederholen. Das ändert nichts an ihrem Stand.'),
          h('button', { class: 'secondary', onclick: () => runSession(main, ctx, 'practice') }, 'Gelernte Wörter üben')
        )
      : null
  );
}

// ---------- Lernrunde ----------

function runSession(main, ctx, type) {
  const { data } = ctx;
  const today = toDateKey();
  const { settings } = data;
  const cardById = new Map(data.cards.map((c) => [c.id, c]));
  const deckById = new Map(data.decks.map((d) => [d.id, d]));
  const progressMap = new Map(data.progress.map((p) => [progressKey(p.cardId, p.direction), p]));

  let queue =
    type === 'practice'
      ? buildPracticeSession({ ...data })
      : buildSession({ ...data, today });
  const total = queue.length;
  let answered = 0;
  const stats = { firstTry: 0, questions: 0, movedUp: 0, learned: 0, introduced: 0 };
  const introduced = new Set();

  function finish() {
    ctx.refresh();
  }

  function header(item) {
    const done = Math.min(answered, total);
    return h(
      'div',
      { class: 'session-head' },
      h('span', { class: 'muted small' }, item ? `${done} von ${total} · ${item.kind === 'retry' ? 'Wiederholung' : item.kind === 'new' ? 'Neu' : type === 'practice' ? 'Auffrischen' : 'Fällig'}` : ''),
      h('button', { class: 'link', onclick: showSummary }, 'Runde beenden'),
      h('progress', { max: total || 1, value: done, 'aria-label': 'Fortschritt der Runde' })
    );
  }

  function next() {
    const item = queue.shift();
    if (!item) return showSummary();
    const card = cardById.get(item.cardId);
    if (!card) return next();
    if (item.kind === 'new' && !introduced.has(card.id)) {
      introduced.add(card.id);
      return showIntro(item, card);
    }
    showQuestion(item, card);
  }

  // Neue Karte zuerst zeigen, dann abfragen.
  function showIntro(item, card) {
    const deck = deckById.get(card.deckId);
    const go = h('button', { class: 'primary big', onclick: () => showQuestion(item, card) }, 'Abfragen');
    mount(
      main,
      header(item),
      h(
        'section',
        { class: 'panel card-view' },
        h('p', { class: 'eyebrow' }, 'Neues Wort'),
        termBlock(card, deck, settings),
        h('p', { class: 'translation' }, card.translations.map(displayText).join(' · ')),
        exampleBlock(card, deck, settings),
        card.note ? h('p', { class: 'note' }, card.note) : null,
        go
      )
    );
    go.focus();
    if (settings.autoSpeak) sayTerm(card, settings);
  }

  function solutionsFor(item, card, cloze) {
    if (cloze) return [cloze.answer];
    if (item.direction === 'toBase') return card.translations;
    return [card.term, ...(card.alternatives ?? [])];
  }

  function showQuestion(item, card) {
    const deck = deckById.get(card.deckId);
    const targetLang = deck?.targetLang ?? 'es';
    const baseLang = deck?.baseLang ?? 'de';
    const cloze = item.mode === 'cloze' ? parseCloze(card.example) : null;
    const solutions = solutionsFor(item, card, cloze);
    const answerLang = item.direction === 'toBase' ? baseLang : targetLang;

    let prompt;
    if (cloze) {
      prompt = [
        h('p', { class: 'eyebrow' }, 'Lückentext'),
        h('p', { class: 'cloze', lang: targetLang }, cloze.before, h('span', { class: 'gap', 'aria-label': 'Lücke' }, '_____'), cloze.after),
        h('p', { class: 'muted' }, `Gesucht: ${card.translations.map(displayText).join(' / ')}`),
        card.exampleTranslation ? h('p', { class: 'muted small' }, card.exampleTranslation) : null,
      ];
    } else if (item.direction === 'toBase') {
      prompt = [
        h('p', { class: 'eyebrow' }, directionLabel('toBase', targetLang, baseLang)),
        termBlock(card, deck, settings),
      ];
    } else {
      prompt = [
        h('p', { class: 'eyebrow' }, directionLabel('toTarget', targetLang, baseLang)),
        h('p', { class: 'term' }, card.translations.map(displayText).join(' / ')),
      ];
    }

    const input = h('input', {
      type: 'text',
      id: 'answer',
      lang: answerLang,
      autocomplete: 'off',
      autocorrect: 'off',
      autocapitalize: 'off',
      spellcheck: 'false',
      enterkeyhint: 'done',
      placeholder: `Antwort auf ${langName(answerLang)}`,
    });
    const form = h(
      'form',
      {
        class: 'answer-form',
        onsubmit: (e) => {
          e.preventDefault();
          evaluate(item, card, solutions, input.value);
        },
      },
      h('label', { for: 'answer', class: 'sr-only' }, 'Deine Antwort'),
      input,
      h('div', { class: 'row' },
        h('button', { type: 'submit', class: 'primary' }, 'Prüfen'),
        h('button', { type: 'button', class: 'secondary', onclick: () => evaluate(item, card, solutions, '') }, 'Weiß ich nicht')
      )
    );

    mount(main, header(item), h('section', { class: 'panel card-view' }, prompt, form));
    input.focus();
    // Vorlesen nur, wenn es die Antwort nicht verrät (Spanisch → Deutsch)
    if (settings.autoSpeak && item.direction === 'toBase' && !cloze) sayTerm(card, settings);
  }

  // Lernstand ändern. Gibt den neuen Stand zurück oder null (bei Wiederholungen in derselben Runde).
  function apply(item, before, correct) {
    if (item.kind === 'retry') return null;
    if (item.kind === 'new' && before.phase < 1) return introduce(before, correct, today, settings.intervals);
    return review(before, correct, today, settings.intervals);
  }

  async function save(p) {
    progressMap.set(progressKey(p.cardId, p.direction), p);
    await put('progress', p);
  }

  async function evaluate(item, card, solutions, answer) {
    const check = checkAnswer(answer, solutions, { typoTolerance: settings.typoTolerance });
    const key = progressKey(card.id, item.direction);
    const before = progressMap.get(key) ?? newProgress(card.id, item.direction);
    const after = apply(item, before, check.correct);
    if (after) await save(after);
    await logAnswer(today, { correct: check.correct });

    answered++;
    if (item.kind !== 'retry') stats.questions++;
    if (check.correct && item.kind !== 'retry') stats.firstTry++;
    countChange(before, after, +1);

    let retryItem = null;
    if (!check.correct && (item.retries ?? 0) < MAX_RETRIES) {
      const old = new Set(queue);
      queue = requeue(queue, { ...item, retries: (item.retries ?? 0) + 1 });
      retryItem = queue.find((it) => !old.has(it));
    }

    showFeedback({ item, card, solutions, answer, check, before, after, retryItem });
  }

  function countChange(before, after, sign) {
    if (!after) return;
    if (before.phase < 1 && after.phase === 1) stats.introduced += sign;
    else if (after.learned && !before.learned) stats.learned += sign;
    else if (after.phase > before.phase) stats.movedUp += sign;
  }

  function phaseMessage(before, after, correct, retryItem) {
    if (!after) {
      return retryItem ? 'Kommt in dieser Runde noch einmal.' : null;
    }
    if (before.learned) return 'Diese Karte ist schon gelernt. Ihr Stand bleibt, wie er ist.';
    if (after.learned) return 'Gelernt! Diese Karte kommt nicht mehr automatisch.';
    const when = `wieder dran: ${formatDue(after.due, today)}`;
    if (before.phase < 1) return `Jetzt in Phase 1, ${when}.${retryItem ? ' Gleich noch einmal zum Üben.' : ''}`;
    if (correct) return `Phase ${before.phase} → ${after.phase}, ${when}.`;
    return `Zurück in Phase 1, ${when}.${retryItem ? ' Gleich noch einmal zum Üben.' : ''}`;
  }

  function showFeedback({ item, card, solutions, answer, check, before, after, retryItem }, overridden = false) {
    const deck = deckById.get(card.deckId);
    const correct = check.correct || overridden;

    let title;
    if (overridden) title = 'Als richtig gewertet';
    else if (check.result === 'correct') title = 'Richtig';
    else if (check.result === 'accent') title = 'Richtig – achte auf die Schreibweise';
    else if (check.result === 'typo') title = 'Fast richtig – kleiner Tippfehler';
    else title = answer.trim() ? 'Nicht ganz' : 'Das ist die Lösung';

    const shown = solutions.map(displayText);
    const others = shown.filter((s) => s !== check.expected);
    // Hinweis, wenn optionale Teile (z. B. Artikel) weggelassen wurden
    const fullHint =
      correct && check.result === 'correct' && normalize(answer) !== normalize(check.expected)
        ? `Vollständig: ${check.expected}`
        : null;

    const nextBtn = h('button', { class: 'primary big', onclick: next }, 'Weiter');
    const overrideBtn =
      !correct && answer.trim()
        ? h('button', {
            class: 'secondary',
            onclick: async () => {
              countChange(before, after, -1);
              const fixed = apply(item, before, true);
              if (fixed) await save(fixed);
              await logAnswer(today, { fix: true });
              countChange(before, fixed, +1);
              if (item.kind !== 'retry') stats.firstTry++;
              if (retryItem) queue = queue.filter((it) => it !== retryItem);
              showFeedback({ item, card, solutions, answer, check, before, after: fixed, retryItem: null }, true);
            },
          }, 'Ich hatte recht')
        : null;

    mount(
      main,
      header(item),
      h(
        'section',
        { class: `panel card-view feedback ${correct ? 'is-correct' : 'is-wrong'}`, 'aria-live': 'polite' },
        h('p', { class: 'feedback-title', role: 'status' }, title),
        !correct && answer.trim() ? h('p', {}, 'Deine Antwort: ', h('span', { class: 'your-answer' }, answer.trim())) : null,
        h('p', { class: 'solution' }, correct ? '' : 'Richtig: ', h('strong', {}, check.expected)),
        fullHint ? h('p', { class: 'muted' }, fullHint) : null,
        others.length ? h('p', { class: 'muted small' }, `Auch richtig: ${others.join(' · ')}`) : null,
        termBlock(card, deck, settings, { compact: true }),
        exampleBlock(card, deck, settings),
        card.note ? h('p', { class: 'note' }, card.note) : null,
        phaseMessage(before, after, correct, retryItem) ? h('p', { class: 'phase-msg' }, phaseMessage(before, after, correct, retryItem)) : null,
        h('div', { class: 'row' }, nextBtn, overrideBtn)
      )
    );
    nextBtn.focus();
    // Bei Spanisch → Deutsch wurde das Wort schon bei der Frage vorgelesen
    if (settings.autoSpeak && !overridden && (item.direction === 'toTarget' || item.mode === 'cloze')) sayTerm(card, settings);
  }

  function showSummary() {
    stopSpeaking();
    const lines = [
      `${stats.questions} ${stats.questions === 1 ? 'Frage' : 'Fragen'} beantwortet, ${stats.firstTry} davon beim ersten Versuch richtig.`,
    ];
    if (stats.introduced) lines.push(`${stats.introduced} ${stats.introduced === 1 ? 'neues Wort' : 'neue Wörter'} in Phase 1.`);
    if (stats.movedUp) lines.push(`${stats.movedUp} ${stats.movedUp === 1 ? 'Karte ist' : 'Karten sind'} eine Phase weiter.`);
    if (stats.learned) lines.push(`${stats.learned} ${stats.learned === 1 ? 'Karte ist' : 'Karten sind'} jetzt gelernt.`);
    const back = h('button', { class: 'primary big', onclick: finish }, 'Zur Übersicht');
    mount(
      main,
      h('h1', {}, 'Runde beendet'),
      h('section', { class: 'panel' }, lines.map((l) => h('p', {}, l)), back)
    );
    back.focus();
  }

  next();
}

// ---------- Aussprache ----------

function sayText(text, settings) {
  speak(text, { variant: settings.pronunciation, slow: settings.slowSpeech });
}

function sayTerm(card, settings) {
  sayText(displayText(card.term), settings);
}

function speakButton(text, settings, label = 'Anhören') {
  if (!speechAvailable()) return null;
  return h(
    'button',
    { type: 'button', class: 'speak', 'aria-label': `${label}: ${text}`, onclick: () => sayText(text, settings) },
    h('span', { 'aria-hidden': 'true', class: 'speak-icon' }),
    label
  );
}

// Wort mit Lautschrift und Anhören-Knopf
function termBlock(card, deck, settings, { compact = false } = {}) {
  const lang = deck?.targetLang ?? 'es';
  const ipa = settings.showIpa ? ipaFor(card, lang, settings.pronunciation) : '';
  const text = displayText(card.term);
  return h(
    'div',
    { class: compact ? 'term-block compact' : 'term-block' },
    compact
      ? h('p', { class: 'small' }, h('span', { lang }, text), ` = ${card.translations.map(displayText).join(' · ')}`)
      : h('p', { class: 'term', lang }, text),
    h('div', { class: 'term-tools' },
      ipa ? h('span', { class: 'ipa', title: 'Lautschrift' }, ipa) : null,
      speakButton(text, settings)
    )
  );
}

function exampleBlock(card, deck, settings) {
  if (!card.example) return null;
  const sentence = plainExample(card.example);
  return h(
    'div',
    { class: 'example' },
    h('p', { lang: deck?.targetLang ?? 'es' }, sentence),
    card.exampleTranslation ? h('p', { class: 'muted' }, card.exampleTranslation) : null,
    speakButton(sentence, settings, 'Satz anhören')
  );
}
