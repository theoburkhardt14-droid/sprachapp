// Bildschirm "Listen": eigene Wortlisten anlegen, pausieren, löschen, CSV importieren und exportieren.

import { h, mount, downloadText, slug, csvLangName } from '../ui.js';
import { getTarget } from '../languages.js';
import { cardsFromCsv, cardsToCsv } from '../csv.js';
import { put, putMany, deleteDeck } from '../db.js';
import { toDateKey } from '../srs.js';
import { t, tn } from '../i18n.js';

const BOM = '﻿'; // damit Excel Umlaute richtig anzeigt

const TEMPLATE = cardsToCsv([
  {
    term: '(el) perro',
    translations: ['(der) Hund'],
    example: 'Mi {{perro}} se llama Toby.',
    exampleTranslation: 'Mein Hund heißt Toby.',
    note: 'weiblich: la perra',
    alternatives: [],
    topics: [],
  },
  {
    term: '(la) casa',
    translations: ['(das) Haus', '(das) Zuhause'],
    example: '',
    exampleTranslation: '',
    note: '',
    alternatives: [],
    topics: [],
  },
]);

function newDeck(name) {
  return {
    id: `list-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    kind: 'own',
    active: true,
    targetLang: getTarget(),
    baseLang: 'de',
    topics: [],
    createdAt: toDateKey(),
  };
}

export function render(main, ctx) {
  const { decks, cards, progress } = ctx.data;
  const learnedIds = new Set(progress.filter((p) => p.learned).map((p) => p.cardId));

  // Spaltennamen im CSV bleiben deutsch ("spanisch;deutsch"), egal welche Sprache die Oberfläche hat
  function exportDeck(deck) {
    const deckCards = cards.filter((c) => c.deckId === deck.id);
    const csv = cardsToCsv(deckCards, { targetName: csvLangName(deck.targetLang), baseName: csvLangName(deck.baseLang) });
    downloadText(`${slug(deck.name)}.csv`, BOM + csv, 'text/csv;charset=utf-8');
  }

  async function toggle(deck) {
    await put('decks', { ...deck, active: deck.active === false });
    await ctx.refresh();
  }

  async function rename(deck) {
    const name = prompt(t('Neuer Name der Liste:'), deck.name)?.trim();
    if (!name) return;
    await put('decks', { ...deck, name });
    await ctx.refresh();
  }

  async function remove(deck, count) {
    if (!confirm(t('Liste „{name}“ mit {n} Karten und deren Lernstand wirklich löschen? Das lässt sich nicht rückgängig machen.', { name: t(deck.name), n: count }))) return;
    await deleteDeck(deck.id);
    await ctx.refresh();
  }

  const rows = decks
    .slice()
    .sort((a, b) => (a.kind === 'starter' ? -1 : b.kind === 'starter' ? 1 : a.name.localeCompare(b.name, 'de')))
    .map((deck) => {
      const deckCards = cards.filter((c) => c.deckId === deck.id);
      const learned = deckCards.filter((c) => learnedIds.has(c.id)).length;
      const own = deck.kind !== 'starter';
      const paused = deck.active === false;
      const info = t('{n} Karten · {learned} gelernt', { n: deckCards.length, learned }) + (paused ? ` · ${t('pausiert')}` : '');
      return h('div', { class: 'list-row' },
        h('div', { class: 'list-row-main' },
          h('strong', {}, t(deck.name)),
          h('span', { class: 'muted small' }, info)
        ),
        h('div', { class: 'list-actions' },
          h('button', { class: 'secondary', onclick: () => toggle(deck), 'aria-pressed': String(!paused) }, paused ? t('Fortsetzen') : t('Pausieren')),
          h('button', { class: 'secondary', onclick: () => exportDeck(deck) }, t('CSV exportieren')),
          own ? h('button', { class: 'secondary', onclick: () => rename(deck) }, t('Umbenennen')) : null,
          own ? h('button', { class: 'danger', onclick: () => remove(deck, deckCards.length) }, t('Löschen')) : null
        )
      );
    });

  // ----- Neue Liste -----
  const nameInput = h('input', { id: 'list-name', placeholder: t('z. B. Wörter aus dem Kurs'), maxlength: 60 });
  async function createList(e) {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    await put('decks', newDeck(name));
    await ctx.refresh();
  }

  // ----- CSV-Import -----
  const target = h('select', { id: 'import-target' },
    h('option', { value: '' }, t('Neue Liste (Name aus dem Dateinamen)')),
    decks.map((d) => h('option', { value: d.id }, t(d.name)))
  );
  const result = h('p', { class: 'form-message import-result', role: 'status' });
  const fileInput = h('input', {
    type: 'file',
    id: 'csv-file',
    accept: '.csv,text/csv,text/plain',
    class: 'sr-only',
    onchange: async (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      let deck = decks.find((d) => d.id === target.value);
      const isNewDeck = !deck;
      if (isNewDeck) deck = newDeck(file.name.replace(/\.[^.]+$/, '') || t('Importierte Liste'));

      const { cards: imported, skipped, errors } = cardsFromCsv(await file.text(), {
        deckId: deck.id,
        existing: cards,
        targetName: csvLangName(deck.targetLang),
        baseName: csvLangName(deck.baseLang),
        today: toDateKey(),
      });

      if (imported.length === 0) {
        result.textContent = [
          t('Es wurde nichts importiert.'),
          skipped ? t('{n} Wörter gibt es schon.', { n: skipped }) : '',
          ...errors.slice(0, 5),
        ]
          .filter(Boolean)
          .join('\n');
        return;
      }
      if (isNewDeck) await put('decks', deck);
      await putMany('cards', imported);
      await ctx.reload();
      const lines = [t('{n} Wörter in „{name}“ importiert.', { n: imported.length, name: t(deck.name) })];
      if (skipped) lines.push(t('{n} übersprungen, weil es sie in der Liste schon gibt.', { n: skipped }));
      if (errors.length) {
        lines.push(tn(errors.length, '{n} Zeile mit Fehler:', '{n} Zeilen mit Fehlern:'), ...errors.slice(0, 5), errors.length > 5 ? '…' : '');
      }
      render(main, ctx);
      main.querySelector('.import-result').textContent = lines.filter(Boolean).join('\n');
    },
  });

  mount(
    main,
    h('a', { href: '#karten', class: 'link' }, t('← Zurück zu den Karten')),
    h('h1', {}, t('Listen')),
    h('section', { class: 'panel' },
      h('p', { class: 'muted small' }, t('Pausierte Listen kommen beim Lernen nicht dran, auch fällige Karten warten. Ihr Lernstand bleibt erhalten.')),
      rows
    ),
    h('form', { class: 'panel', onsubmit: createList },
      h('h2', {}, t('Neue Liste')),
      h('label', { for: 'list-name', class: 'sr-only' }, t('Name der neuen Liste')),
      nameInput,
      h('div', { class: 'row' }, h('button', { type: 'submit', class: 'primary' }, t('Liste anlegen')))
    ),
    h('section', { class: 'panel' },
      h('h2', {}, t('CSV importieren')),
      h('p', { class: 'muted small' },
        t('Eine Tabelle aus Excel, Numbers oder Google Tabellen, gespeichert als CSV. Erste Zeile: spanisch;deutsch;beispielsatz;beispiel_deutsch;notiz. Mehrere Übersetzungen in einem Feld mit | trennen. Wörter, die es in der Liste schon gibt, werden übersprungen.')
      ),
      h('div', { class: 'field' }, h('label', { for: 'import-target' }, t('Importieren in')), target),
      h('div', { class: 'row' },
        h('label', { for: 'csv-file', class: 'button primary', tabindex: 0, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } } }, t('CSV-Datei wählen')),
        fileInput,
        h('button', { type: 'button', class: 'link', onclick: () => downloadText('vorlage-wortliste.csv', BOM + TEMPLATE, 'text/csv;charset=utf-8') }, t('Vorlage herunterladen'))
      ),
      result
    )
  );
}
