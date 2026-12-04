// Bildschirm "Karten": alle Wörter ansehen, suchen, anlegen, bearbeiten, löschen.

import { h, mount, formatDue } from '../ui.js';
import { displayText, normalize, stripAccents } from '../answer-check.js';
import { parseCloze, progressKey } from '../session.js';
import { toDateKey } from '../srs.js';
import { put, deleteCard } from '../db.js';

const OWN_DECK = { id: 'es-own', name: 'Eigene Wörter', targetLang: 'es', baseLang: 'de', topics: [] };

export function render(main, ctx) {
  showList(main, ctx, '');
}

function statusText(p, today) {
  if (!p || p.phase < 1) return 'neu';
  if (p.learned) return 'gelernt';
  return `Phase ${p.phase} · ${formatDue(p.due, today)}`;
}

function searchable(text) {
  return stripAccents(normalize(text));
}

function showList(main, ctx, query) {
  const { data } = ctx;
  const today = toDateKey();
  const progress = new Map(data.progress.map((p) => [progressKey(p.cardId, p.direction), p]));
  const sorted = [...data.cards].sort((a, b) =>
    displayText(a.term).replace(/^(el|la|los|las) /, '').localeCompare(displayText(b.term).replace(/^(el|la|los|las) /, ''), 'es')
  );

  const list = h('ul', { class: 'card-list' });
  const count = h('p', { class: 'muted small', 'aria-live': 'polite' });

  function fill(q) {
    const needle = searchable(q);
    const matches = sorted.filter(
      (c) => !needle || searchable([c.term, ...c.translations].join(' ')).includes(needle)
    );
    count.textContent = `${matches.length} ${matches.length === 1 ? 'Karte' : 'Karten'}`;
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
              h('strong', { lang: 'es' }, displayText(card.term)),
              h('span', { class: 'muted' }, card.translations.map(displayText).join(' · '))
            ),
            h('span', { class: 'card-row-status small' },
              h('span', {}, `ES→DE: ${statusText(progress.get(progressKey(card.id, 'toBase')), today)}`),
              h('span', {}, `DE→ES: ${statusText(progress.get(progressKey(card.id, 'toTarget')), today)}`)
            )
          )
        )
      )
    );
  }

  const search = h('input', {
    type: 'search',
    id: 'card-search',
    placeholder: 'Suchen (Spanisch oder Deutsch)',
    value: query,
    oninput: (e) => fill(e.target.value),
  });

  mount(
    main,
    h('div', { class: 'title-row' },
      h('h1', {}, 'Karten'),
      h('button', { class: 'primary', onclick: () => showForm(main, ctx, null) }, '+ Neue Karte')
    ),
    h('label', { for: 'card-search', class: 'sr-only' }, 'Karten durchsuchen'),
    search,
    count,
    list
  );
  fill(query);
}

// Liste aus einem Textfeld: Einträge durch Semikolon getrennt
function splitList(text) {
  return text.split(';').map((s) => s.trim()).filter(Boolean);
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

  const term = h('input', { id: 'f-term', required: true, lang: 'es', value: c.term, autocapitalize: 'off', 'aria-describedby': 'f-term-hint' });
  const alternatives = h('input', { id: 'f-alt', lang: 'es', value: (c.alternatives ?? []).join('; '), autocapitalize: 'off' });
  const translations = h('input', { id: 'f-trans', required: true, value: c.translations.join('; '), 'aria-describedby': 'f-trans-hint' });
  const example = h('textarea', { id: 'f-example', lang: 'es', rows: 2, 'aria-describedby': 'f-example-hint' });
  example.value = c.example ?? '';
  const exampleTranslation = h('textarea', { id: 'f-example-tr', rows: 2 });
  exampleTranslation.value = c.exampleTranslation ?? '';
  const note = h('input', { id: 'f-note', value: c.note ?? '' });
  const message = h('p', { class: 'form-message', role: 'alert' });

  async function onSave(e) {
    e.preventDefault();
    const trans = splitList(translations.value);
    if (!term.value.trim() || trans.length === 0) {
      message.textContent = 'Bitte das spanische Wort und mindestens eine Übersetzung eintragen.';
      return;
    }
    if (example.value.trim() && !parseCloze(example.value) && example.value.includes('{{')) {
      message.textContent = 'Die Lücke im Beispielsatz bitte so markieren: {{Wort}}';
      return;
    }
    if (isNew && !ctx.data.decks.some((d) => d.id === OWN_DECK.id)) await put('decks', OWN_DECK);
    const saved = {
      ...c,
      id: c.id ?? `own-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      deckId: c.deckId ?? OWN_DECK.id,
      term: term.value.trim(),
      alternatives: splitList(alternatives.value),
      translations: trans,
      example: example.value.trim(),
      exampleTranslation: exampleTranslation.value.trim(),
      note: note.value.trim(),
      topics: c.topics ?? [],
      level: c.level ?? '',
      createdAt: c.createdAt ?? toDateKey(),
    };
    await put('cards', saved);
    ctx.refresh();
  }

  async function onDelete() {
    if (!confirm(`„${displayText(c.term)}“ und den Lernstand dazu wirklich löschen?`)) return;
    await deleteCard(c.id);
    ctx.refresh();
  }

  mount(
    main,
    h('h1', {}, isNew ? 'Neue Karte' : 'Karte bearbeiten'),
    h('form', { class: 'panel card-form', onsubmit: onSave },
      field('f-term', 'Spanisch', term, 'Optionale Teile in Klammern, z. B. „(el) libro“. Dann zählt auch „libro“.'),
      field('f-alt', 'Weitere spanische Varianten (optional)', alternatives, 'Mehrere mit ; trennen, z. B. „(la) computadora“.'),
      field('f-trans', 'Deutsch', translations, 'Mehrere richtige Übersetzungen mit ; trennen, z. B. „(das) Haus; (das) Zuhause“.'),
      field('f-example', 'Beispielsatz (optional)', example, 'Für den Lückentext das Wort in {{ }} setzen: „Leo un {{libro}}.“'),
      field('f-example-tr', 'Übersetzung des Beispielsatzes (optional)', exampleTranslation),
      field('f-note', 'Notiz (optional)', note),
      message,
      h('div', { class: 'row' },
        h('button', { type: 'submit', class: 'primary' }, 'Speichern'),
        h('button', { type: 'button', class: 'secondary', onclick: () => ctx.refresh() }, 'Abbrechen'),
        isNew ? null : h('button', { type: 'button', class: 'danger', onclick: onDelete }, 'Löschen')
      )
    )
  );
  term.focus();
}
