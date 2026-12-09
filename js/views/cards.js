// Bildschirm "Karten": alle Wörter ansehen, suchen, anlegen, bearbeiten, löschen.

import { h, mount, formatDue, langName } from '../ui.js';
import { displayText, normalize, stripAccents } from '../answer-check.js';
import { parseCloze, progressKey } from '../session.js';
import { toDateKey } from '../srs.js';
import { put, deleteCard } from '../db.js';
import { spanishIpa } from '../ipa.js';
import { speak, speechAvailable } from '../speech.js';
import { t, tn, getLang } from '../i18n.js';
import { localizeCard } from '../localize.js';
import { STARTER_EN } from '../../data/starter-en.js';
import { getTarget, targetInfo, speechVariant } from '../languages.js';

// "Eigene Wörter" je Lernsprache ("es-own", "fr-own").
// Der Name wird gespeichert und beim Anzeigen mit t() übersetzt.
function ownDeck() {
  const lang = getTarget();
  return { id: `${lang}-own`, name: 'Eigene Wörter', kind: 'own', active: true, targetLang: lang, baseLang: 'de', topics: [] };
}

// Gewählter Listen-Filter bleibt erhalten, solange die App offen ist
let deckFilter = '';

export function render(main, ctx) {
  if (deckFilter && !ctx.data.decks.some((d) => d.id === deckFilter)) deckFilter = '';
  showList(main, ctx, '');
}

function statusText(p, today) {
  if (!p || p.phase < 1) return t('neu');
  if (p.learned) return t('gelernt');
  return t('Phase {n} · {when}', { n: p.phase, when: formatDue(p.due, today) });
}

function searchable(text) {
  return stripAccents(normalize(text));
}

function showList(main, ctx, query) {
  const { data } = ctx;
  const today = toDateKey();
  const progress = new Map(data.progress.map((p) => [progressKey(p.cardId, p.direction), p]));
  // Anzeige in der Sprache der Oberfläche; bearbeitet wird immer die gespeicherte Karte
  const lang = getLang();
  const shown = new Map(data.cards.map((c) => [c.id, localizeCard(c, lang, { en: STARTER_EN })]));
  // Alphabetisch ohne Artikel
  const { articles } = targetInfo();
  const sortKey = (card) => displayText(card.term).replace(articles, '');
  const sorted = [...data.cards].sort((a, b) => sortKey(a).localeCompare(sortKey(b), getTarget()));

  const list = h('ul', { class: 'card-list' });
  const count = h('p', { class: 'muted small', 'aria-live': 'polite' });

  function fill(q) {
    const needle = searchable(q);
    const matches = sorted.filter(
      (c) =>
        (!deckFilter || c.deckId === deckFilter) &&
        (!needle || searchable([c.term, ...c.translations, ...shown.get(c.id).translations].join(' ')).includes(needle))
    );
    count.textContent = tn(matches.length, '{n} Karte', '{n} Karten');
    mount(
      list,
      matches.map((card) =>
        h(
          'li',
          {},
          h(
            'button',
            { class: 'card-row', onclick: () => showForm(main, ctx, card) },
            h('span', { class: 'card-row-main' },
              h('strong', { lang: getTarget() }, displayText(card.term)),
              h('span', { class: 'muted' }, shown.get(card.id).translations.map(displayText).join(' · '))
            ),
            h('span', { class: 'card-row-status small' },
              h('span', {}, `${t('ES→DE')}: ${statusText(progress.get(progressKey(card.id, 'toBase')), today)}`),
              h('span', {}, `${t('DE→ES')}: ${statusText(progress.get(progressKey(card.id, 'toTarget')), today)}`)
            )
          )
        )
      )
    );
  }

  const search = h('input', {
    type: 'search',
    id: 'card-search',
    placeholder: t('Suchen (Wort oder Übersetzung)'),
    value: query,
    oninput: (e) => fill(e.target.value),
  });

  const deckSelect = h('select', {
    id: 'deck-filter',
    onchange: (e) => {
      deckFilter = e.target.value;
      fill(search.value);
    },
  },
    h('option', { value: '' }, t('Alle Listen')),
    data.decks.map((d) => h('option', { value: d.id, selected: d.id === deckFilter }, t(d.name)))
  );

  mount(
    main,
    h('div', { class: 'title-row' },
      h('h1', {}, t('Karten')),
      h('button', { class: 'primary', onclick: () => showForm(main, ctx, null) }, t('+ Neue Karte'))
    ),
    h('div', { class: 'filter-row' },
      h('div', {}, h('label', { for: 'card-search', class: 'sr-only' }, t('Karten durchsuchen')), search),
      h('div', {}, h('label', { for: 'deck-filter', class: 'sr-only' }, t('Liste filtern')), deckSelect)
    ),
    h('div', { class: 'title-row' },
      count,
      h('a', { href: '#listen', class: 'link' }, t('Listen und CSV-Import →'))
    ),
    list
  );
  fill(query);
}

// Liste aus einem Textfeld: Einträge durch ; oder | getrennt (wie im CSV)
function splitList(text) {
  return text.split(/[;|]/).map((s) => s.trim()).filter(Boolean);
}

function field(id, label, input, hint) {
  return h('div', { class: 'field' },
    h('label', { for: id }, label),
    input,
    hint ? h('p', { class: 'hint', id: `${id}-hint` }, hint) : null
  );
}

function showForm(main, ctx, card) {
  const isNew = !card;
  const c = card ?? { term: '', alternatives: [], translations: [], example: '', exampleTranslation: '', note: '' };

  const term = h('input', { id: 'f-term', required: true, lang: getTarget(), value: c.term, autocapitalize: 'off', 'aria-describedby': 'f-term-hint' });
  const alternatives = h('input', { id: 'f-alt', lang: getTarget(), value: (c.alternatives ?? []).join('; '), autocapitalize: 'off' });
  const translations = h('input', { id: 'f-trans', required: true, value: c.translations.join('; '), 'aria-describedby': 'f-trans-hint' });
  const example = h('textarea', { id: 'f-example', lang: getTarget(), rows: 2, 'aria-describedby': 'f-example-hint' });
  example.value = c.example ?? '';
  const exampleTranslation = h('textarea', { id: 'f-example-tr', rows: 2 });
  exampleTranslation.value = c.exampleTranslation ?? '';
  const note = h('input', { id: 'f-note', value: c.note ?? '' });
  const message = h('p', { class: 'form-message', role: 'alert' });

  // Lautschrift: leer lassen = automatisch berechnet (steht als Platzhalter im Feld)
  const settings = ctx.data.settings;
  const ipa = h('input', { id: 'f-ipa', value: c.ipa ?? '', autocapitalize: 'off', spellcheck: 'false', 'aria-describedby': 'f-ipa-hint' });
  const info = targetInfo();
  const updateIpaHint = () => (ipa.placeholder = (info.ipa ? spanishIpa(term.value, settings.pronunciation) : '') || '/…/');
  term.addEventListener('input', updateIpaHint);
  updateIpaHint();
  const listen = speechAvailable()
    ? h('button', {
        type: 'button',
        class: 'speak',
        onclick: () => speak(displayText(term.value), { variant: speechVariant(settings), slow: settings.slowSpeech }),
      }, h('span', { 'aria-hidden': 'true', class: 'speak-icon' }), t('Anhören'))
    : null;

  // Listen-Auswahl. "Eigene Wörter" gibt es immer, auch wenn die Liste noch nicht existiert.
  const deckOptions = [...ctx.data.decks];
  const own = ownDeck();
  if (!deckOptions.some((d) => d.id === own.id)) deckOptions.push(own);
  const selectedDeck = c.deckId ?? (deckFilter || own.id);
  const deckSelect = h('select', { id: 'f-deck' },
    deckOptions.map((d) => h('option', { value: d.id, selected: d.id === selectedDeck }, t(d.name)))
  );

  async function onSave(e) {
    e.preventDefault();
    const trans = splitList(translations.value);
    if (!term.value.trim() || trans.length === 0) {
      message.textContent = t('Bitte das Wort und mindestens eine Übersetzung eintragen.');
      return;
    }
    if (example.value.trim() && !parseCloze(example.value) && example.value.includes('{{')) {
      message.textContent = t('Die Lücke im Beispielsatz bitte so markieren: {{Wort}}');
      return;
    }
    const deckId = deckSelect.value;
    if (deckId === own.id && !ctx.data.decks.some((d) => d.id === own.id)) await put('decks', own);
    const saved = {
      ...c,
      id: c.id ?? `own-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      deckId,
      term: term.value.trim(),
      alternatives: splitList(alternatives.value),
      translations: trans,
      example: example.value.trim(),
      exampleTranslation: exampleTranslation.value.trim(),
      note: note.value.trim(),
      ipa: ipa.value.trim(),
      topics: c.topics ?? [],
      level: c.level ?? '',
      createdAt: c.createdAt ?? toDateKey(),
    };
    await put('cards', saved);
    ctx.refresh();
  }

  async function onDelete() {
    if (!confirm(t('„{word}“ und den Lernstand dazu wirklich löschen?', { word: displayText(c.term) }))) return;
    await deleteCard(c.id);
    ctx.refresh();
  }

  mount(
    main,
    h('h1', {}, isNew ? t('Neue Karte') : t('Karte bearbeiten')),
    h('form', { class: 'panel card-form', onsubmit: onSave },
      field('f-term', langName(info.code), term, t('Optionale Teile in Klammern, z. B. „{full}“. Dann zählt auch „{short}“.', { full: info.examples.term, short: info.examples.short })),
      listen,
      info.ipa ? field('f-ipa', t('Lautschrift (optional)'), ipa, t('Leer lassen: Die App berechnet sie selbst (siehe Vorschlag im Feld). Nur bei Fremdwörtern nötig.')) : null,
      field('f-alt', t('Weitere Varianten (optional)'), alternatives, t('Mehrere mit ; oder | trennen, z. B. „{example}“.', { example: info.examples.alt })),
      field('f-trans', t('Deutsch'), translations, t('Mehrere richtige Übersetzungen mit ; oder | trennen, z. B. „(das) Haus; (das) Zuhause“.')),
      field('f-example', t('Beispielsatz (optional)'), example, t('Für den Lückentext das Wort in {{ }} setzen: „{sentence}“', { sentence: info.examples.sentence })),
      field('f-example-tr', t('Übersetzung des Beispielsatzes (optional)'), exampleTranslation),
      field('f-note', t('Notiz (optional)'), note),
      field('f-deck', t('Liste'), deckSelect),
      message,
      h('div', { class: 'row' },
        h('button', { type: 'submit', class: 'primary' }, t('Speichern')),
        h('button', { type: 'button', class: 'secondary', onclick: () => ctx.refresh() }, t('Abbrechen')),
        isNew ? null : h('button', { type: 'button', class: 'danger', onclick: onDelete }, t('Löschen'))
      )
    )
  );
  term.focus();
}
