// Bildschirm "Listen": eigene Wortlisten anlegen, pausieren, löschen, CSV importieren und exportieren.

import { h, mount, downloadText, slug, langName } from '../ui.js';
import { cardsFromCsv, cardsToCsv } from '../csv.js';
import { put, putMany, deleteDeck } from '../db.js';
import { toDateKey } from '../srs.js';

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
    targetLang: 'es',
    baseLang: 'de',
    topics: [],
    createdAt: toDateKey(),
  };
}

export function render(main, ctx) {
  const { decks, cards, progress } = ctx.data;
  const learnedIds = new Set(progress.filter((p) => p.learned).map((p) => p.cardId));

  function exportDeck(deck) {
    const deckCards = cards.filter((c) => c.deckId === deck.id);
    const csv = cardsToCsv(deckCards, { targetName: langName(deck.targetLang), baseName: langName(deck.baseLang) });
    downloadText(`${slug(deck.name)}.csv`, BOM + csv, 'text/csv;charset=utf-8');
  }

  async function toggle(deck) {
    await put('decks', { ...deck, active: deck.active === false });
    await ctx.refresh();
  }

  async function rename(deck) {
    const name = prompt('Neuer Name der Liste:', deck.name)?.trim();
    if (!name) return;
    await put('decks', { ...deck, name });
    await ctx.refresh();
  }

  async function remove(deck, count) {
    if (!confirm(`Liste „${deck.name}“ mit ${count} Karten und deren Lernstand wirklich löschen? Das lässt sich nicht rückgängig machen.`)) return;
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
      return h('div', { class: 'list-row' },
        h('div', { class: 'list-row-main' },
          h('strong', {}, deck.name),
          h('span', { class: 'muted small' }, `${deckCards.length} Karten · ${learned} gelernt${paused ? ' · pausiert' : ''}`)
        ),
        h('div', { class: 'list-actions' },
          h('button', { class: 'secondary', onclick: () => toggle(deck), 'aria-pressed': String(!paused) }, paused ? 'Fortsetzen' : 'Pausieren'),
          h('button', { class: 'secondary', onclick: () => exportDeck(deck) }, 'CSV exportieren'),
          own ? h('button', { class: 'secondary', onclick: () => rename(deck) }, 'Umbenennen') : null,
          own ? h('button', { class: 'danger', onclick: () => remove(deck, deckCards.length) }, 'Löschen') : null
        )
      );
    });

  // ----- Neue Liste -----
  const nameInput = h('input', { id: 'list-name', placeholder: 'z. B. Wörter aus dem Kurs', maxlength: 60 });
  async function createList(e) {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    await put('decks', newDeck(name));
    await ctx.refresh();
  }

  // ----- CSV-Import -----
  const target = h('select', { id: 'import-target' },
    h('option', { value: '' }, 'Neue Liste (Name aus dem Dateinamen)'),
    decks.map((d) => h('option', { value: d.id }, d.name))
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
      if (isNewDeck) deck = newDeck(file.name.replace(/\.[^.]+$/, '') || 'Importierte Liste');

      const { cards: imported, skipped, errors } = cardsFromCsv(await file.text(), {
        deckId: deck.id,
        existing: cards,
        targetName: langName(deck.targetLang),
        baseName: langName(deck.baseLang),
        today: toDateKey(),
      });

      if (imported.length === 0) {
        result.textContent = ['Es wurde nichts importiert.', skipped ? `${skipped} Wörter gibt es schon.` : '', ...errors.slice(0, 5)]
          .filter(Boolean)
          .join('\n');
        return;
      }
      if (isNewDeck) await put('decks', deck);
      await putMany('cards', imported);
      await ctx.reload();
      const lines = [`${imported.length} Wörter in „${deck.name}“ importiert.`];
      if (skipped) lines.push(`${skipped} übersprungen, weil es sie in der Liste schon gibt.`);
      if (errors.length) {
        lines.push(errors.length === 1 ? '1 Zeile mit Fehler:' : `${errors.length} Zeilen mit Fehlern:`, ...errors.slice(0, 5), errors.length > 5 ? '…' : '');
      }
      render(main, ctx);
      main.querySelector('.import-result').textContent = lines.filter(Boolean).join('\n');
    },
  });

  mount(
    main,
    h('a', { href: '#karten', class: 'link' }, '← Zurück zu den Karten'),
    h('h1', {}, 'Listen'),
    h('section', { class: 'panel' },
      h('p', { class: 'muted small' }, 'Pausierte Listen kommen beim Lernen nicht dran, auch fällige Karten warten. Ihr Lernstand bleibt erhalten.'),
      rows
    ),
    h('form', { class: 'panel', onsubmit: createList },
      h('h2', {}, 'Neue Liste'),
      h('label', { for: 'list-name', class: 'sr-only' }, 'Name der neuen Liste'),
      nameInput,
      h('div', { class: 'row' }, h('button', { type: 'submit', class: 'primary' }, 'Liste anlegen'))
    ),
    h('section', { class: 'panel' },
      h('h2', {}, 'CSV importieren'),
      h('p', { class: 'muted small' },
        'Eine Tabelle aus Excel, Numbers oder Google Tabellen, gespeichert als CSV. Erste Zeile: spanisch;deutsch;beispielsatz;beispiel_deutsch;notiz. Mehrere Übersetzungen in einem Feld mit | trennen. Wörter, die es in der Liste schon gibt, werden übersprungen.'
      ),
      h('div', { class: 'field' }, h('label', { for: 'import-target' }, 'Importieren in'), target),
      h('div', { class: 'row' },
        h('label', { for: 'csv-file', class: 'button primary', tabindex: 0, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } } }, 'CSV-Datei wählen'),
        fileInput,
        h('button', { type: 'button', class: 'link', onclick: () => downloadText('vorlage-wortliste.csv', BOM + TEMPLATE, 'text/csv;charset=utf-8') }, 'Vorlage herunterladen')
      ),
      result
    )
  );
}
