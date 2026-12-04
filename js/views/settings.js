// Bildschirm "Einstellungen": Abstände, Abfrage, Sicherung.

import { h, mount } from '../ui.js';
import { DEFAULT_INTERVALS, MAX_PHASE } from '../srs.js';
import { saveSettings } from '../db.js';
import { downloadBackup, importBackupText } from '../backup.js';
import { profileForm } from './welcome.js';

export function render(main, ctx) {
  const s = ctx.data.settings;
  const message = h('p', { class: 'form-message', role: 'status' });

  const intervalInputs = Array.from({ length: MAX_PHASE }, (_, i) =>
    h('input', { type: 'number', id: `iv-${i}`, min: 1, max: 3650, step: 1, inputmode: 'numeric', value: s.intervals[i], required: true })
  );
  const newPerSession = h('input', { type: 'number', id: 'new-per', min: 0, max: 50, step: 1, inputmode: 'numeric', value: s.newPerSession });
  const directions = [
    ['toBase', 'Spanisch → Deutsch'],
    ['toTarget', 'Deutsch → Spanisch'],
    ['both', 'Beide Richtungen'],
  ].map(([value, label]) =>
    h('label', { class: 'choice' }, h('input', { type: 'radio', name: 'direction', value, checked: s.direction === value }), label)
  );
  const typo = h('input', { type: 'checkbox', id: 'typo', checked: s.typoTolerance });
  const cloze = h('input', { type: 'checkbox', id: 'cloze', checked: s.clozeEnabled });

  async function onSave(e) {
    e.preventDefault();
    const values = intervalInputs.map((input) => Number(input.value));
    if (!values.every((n) => Number.isInteger(n) && n >= 1 && n <= 3650)) {
      message.textContent = 'Abstände bitte als ganze Tage zwischen 1 und 3650 eintragen.';
      return;
    }
    await saveSettings({
      intervals: values,
      newPerSession: Number(newPerSession.value),
      direction: main.querySelector('input[name="direction"]:checked')?.value,
      typoTolerance: typo.checked,
      clozeEnabled: cloze.checked,
    });
    await ctx.reload();
    message.textContent = 'Gespeichert.';
  }

  function resetIntervals() {
    intervalInputs.forEach((input, i) => (input.value = DEFAULT_INTERVALS[i]));
  }

  const fileInput = h('input', {
    type: 'file',
    id: 'import-file',
    accept: 'application/json,.json',
    class: 'sr-only',
    onchange: async (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      if (!confirm('Beim Import werden alle aktuellen Karten und dein Lernstand durch die Sicherung ersetzt. Fortfahren?')) return;
      try {
        const result = await importBackupText(await file.text());
        await ctx.reload();
        backupMessage.textContent = `Import fertig: ${result.cards} Karten, ${result.progress} Lernstände.`;
      } catch (err) {
        backupMessage.textContent = `Import nicht möglich: ${err.message}`;
      }
    },
  });
  const backupMessage = h('p', { class: 'form-message', role: 'status' });

  mount(
    main,
    h('h1', {}, 'Einstellungen'),
    h('form', { class: 'panel', onsubmit: onSave },
      h('h2', {}, 'Abstände der Phasen'),
      h('p', { class: 'muted small' }, 'Nach so vielen Tagen kommt eine Karte in der jeweiligen Phase wieder dran. Wer Phase 6 besteht, hat das Wort gelernt.'),
      h('div', { class: 'interval-grid' },
        intervalInputs.map((input, i) =>
          h('div', { class: 'field' }, h('label', { for: input.id }, `Phase ${i + 1}`), h('div', { class: 'with-unit' }, input, h('span', { class: 'muted small' }, 'Tage')))
        )
      ),
      h('button', { type: 'button', class: 'link', onclick: resetIntervals }, 'Standard: 1, 3, 7, 21, 60, 180 Tage'),

      h('h2', {}, 'Lernrunde'),
      h('div', { class: 'field' },
        h('label', { for: 'new-per' }, 'Neue Wörter pro Runde'),
        newPerSession
      ),
      h('fieldset', {}, h('legend', {}, 'Abfragerichtung'), directions),
      h('label', { class: 'choice' }, typo, 'Kleine Tippfehler verzeihen'),
      h('label', { class: 'choice' }, cloze, 'Manchmal als Lückentext abfragen (Richtung Spanisch)'),
      message,
      h('button', { type: 'submit', class: 'primary' }, 'Speichern')
    ),

    h('section', { class: 'panel' },
      h('h2', {}, 'Ziel und Themen'),
      profileForm({
        profile: ctx.data.profile,
        settings: ctx.data.settings,
        showPace: false,
        submitLabel: 'Themen speichern',
        onSaved: () => ctx.reload(),
      })
    ),

    h('section', { class: 'panel' },
      h('h2', {}, 'Sicherung'),
      h('p', { class: 'muted small' }, 'Deine Daten liegen nur in diesem Browser auf diesem Gerät. Exportiere ab und zu eine Sicherung, z. B. bevor du den Browserverlauf löschst.'),
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'secondary', onclick: downloadBackup }, 'Sicherung exportieren'),
        h('label', { for: 'import-file', class: 'button secondary', tabindex: 0, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } } }, 'Sicherung importieren'),
        fileInput
      ),
      backupMessage
    ),

    h('section', { class: 'panel' },
      h('h2', {}, 'Über Sprachapp'),
      h('p', { class: 'muted small' }, 'Keine Werbung, kein Abo, keine Tracker. Alles bleibt auf deinem Gerät. Die App funktioniert auch offline.')
    )
  );
}
