// Bildschirm "Einstellungen": Abstände, Abfrage, Sicherung.

import { h, mount, directionLabel, langName } from '../ui.js';
import { DEFAULT_INTERVALS, MAX_PHASE } from '../srs.js';
import { saveSettings } from '../db.js';
import { downloadBackup, importBackupText } from '../backup.js';
import { profileForm } from './welcome.js';
import { speak, speechAvailable, currentVoice } from '../speech.js';
import { t, getLang } from '../i18n.js';
import { getTarget, targetInfo, speechVariant } from '../languages.js';
import { uiLangChoice } from '../ui-lang-choice.js';

// Einstellungen sind kein Menüpunkt unten: zurück dahin, wo man herkam
function goBack() {
  if (history.length > 1) history.back();
  else location.hash = '#lernen';
}

export function render(main, ctx) {
  const s = ctx.data.settings;
  const message = h('p', { class: 'form-message', role: 'status' });

  const intervalInputs = Array.from({ length: MAX_PHASE }, (_, i) =>
    h('input', { type: 'number', id: `iv-${i}`, min: 1, max: 3650, step: 1, inputmode: 'numeric', value: s.intervals[i], required: true })
  );
  const newPerSession = h('input', { type: 'number', id: 'new-per', min: 0, max: 50, step: 1, inputmode: 'numeric', value: s.newPerSession });
  const dailyGoal = h('input', { type: 'number', id: 'daily-goal', min: 0, max: 500, step: 1, inputmode: 'numeric', value: s.dailyGoal });
  // Richtungen mit den Namen der Lernsprache und der angezeigten Übersetzung
  const shownBase = getLang() === 'en' ? 'en' : 'de';
  const info = targetInfo();
  const directions = [
    ['toBase', directionLabel('toBase', getTarget(), shownBase)],
    ['toTarget', directionLabel('toTarget', getTarget(), shownBase)],
    ['both', t('Beide Richtungen')],
  ].map(([value, label]) =>
    h('label', { class: 'choice' }, h('input', { type: 'radio', name: 'direction', value, checked: s.direction === value }), label)
  );
  const typo = h('input', { type: 'checkbox', id: 'typo', checked: s.typoTolerance });
  const cloze = h('input', { type: 'checkbox', id: 'cloze', checked: s.clozeEnabled });

  async function onSave(e) {
    e.preventDefault();
    const values = intervalInputs.map((input) => Number(input.value));
    if (!values.every((n) => Number.isInteger(n) && n >= 1 && n <= 3650)) {
      message.textContent = t('Abstände bitte als ganze Tage zwischen 1 und 3650 eintragen.');
      return;
    }
    await saveSettings({
      ...ctx.data.settings, // andere Einstellungen (z. B. Aussprache) bleiben erhalten
      intervals: values,
      newPerSession: Number(newPerSession.value),
      dailyGoal: Number(dailyGoal.value),
      direction: main.querySelector('input[name="direction"]:checked')?.value,
      typoTolerance: typo.checked,
      clozeEnabled: cloze.checked,
    });
    await ctx.reload();
    message.textContent = t('Gespeichert.');
  }

  // ----- Aussprache -----
  const pronunciation = [
    ['es-ES', t('Spanien')],
    ['latam', t('Lateinamerika')],
  ].map(([value, label]) =>
    h('label', { class: 'choice' }, h('input', { type: 'radio', name: 'pronunciation', value, checked: s.pronunciation === value }), label)
  );
  const autoSpeak = h('input', { type: 'checkbox', id: 'auto-speak', checked: s.autoSpeak });
  const slowSpeech = h('input', { type: 'checkbox', id: 'slow-speech', checked: s.slowSpeech });
  const showIpa = h('input', { type: 'checkbox', id: 'show-ipa', checked: s.showIpa });
  const voiceInfo = h('p', { class: 'muted small', 'aria-live': 'polite' });
  const speechMessage = h('p', { class: 'form-message', role: 'status' });

  function readSpeechForm() {
    return {
      // Aussprache-Auswahl gibt es nur bei Spanisch, sonst bleibt der gespeicherte Wert
      pronunciation: main.querySelector('input[name="pronunciation"]:checked')?.value ?? s.pronunciation,
      autoSpeak: autoSpeak.checked,
      slowSpeech: slowSpeech.checked,
      showIpa: showIpa.checked,
    };
  }

  function describeVoice() {
    if (!speechAvailable()) {
      voiceInfo.textContent = t('Dieser Browser kann nicht vorlesen.');
      return;
    }
    const voice = currentVoice(speechVariant(readSpeechForm()));
    voiceInfo.textContent = voice
      ? t('Stimme: {name} ({lang})', { name: voice.name, lang: voice.lang })
      : t('Keine Stimme für {lang} gefunden. Unter Windows: Einstellungen → Zeit und Sprache → Sprache → {lang} hinzufügen (mit Sprachausgabe). Auf dem iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen.', { lang: langName(getTarget()) });
  }

  function testVoice() {
    const f = readSpeechForm();
    speak(info.sample, { variant: speechVariant(f), slow: f.slowSpeech });
    describeVoice();
  }

  async function onSaveSpeech(e) {
    e.preventDefault();
    await saveSettings({ ...ctx.data.settings, ...readSpeechForm() });
    await ctx.reload();
    speechMessage.textContent = t('Gespeichert.');
  }

  if (speechAvailable()) window.speechSynthesis.addEventListener?.('voiceschanged', describeVoice, { once: true });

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
      if (!confirm(t('Beim Import werden alle aktuellen Karten und dein Lernstand durch die Sicherung ersetzt. Fortfahren?'))) return;
      try {
        const result = await importBackupText(await file.text());
        await ctx.reload();
        backupMessage.textContent = t('Import fertig: {cards} Karten, {progress} Lernstände.', { cards: result.cards, progress: result.progress });
      } catch (err) {
        backupMessage.textContent = t('Import nicht möglich: {error}', { error: err.message });
      }
    },
  });
  const backupMessage = h('p', { class: 'form-message', role: 'status' });

  mount(
    main,
    h('button', { type: 'button', class: 'link', onclick: goBack }, t('← Zurück')),
    h('h1', {}, t('Einstellungen')),
    h('section', { class: 'panel' },
      h('h2', {}, t('Sprache der App')),
      uiLangChoice(ctx.chooseLang)
    ),
    h('form', { class: 'panel', onsubmit: onSave },
      h('h2', {}, t('Abstände der Phasen')),
      h('p', { class: 'muted small' }, t('Nach so vielen Tagen kommt eine Karte in der jeweiligen Phase wieder dran. Wer Phase 6 besteht, hat das Wort gelernt.')),
      h('div', { class: 'interval-grid' },
        intervalInputs.map((input, i) =>
          h('div', { class: 'field' }, h('label', { for: input.id }, t('Phase {n}', { n: i + 1 })), h('div', { class: 'with-unit' }, input, h('span', { class: 'muted small' }, t('Tage'))))
        )
      ),
      h('button', { type: 'button', class: 'link', onclick: resetIntervals }, t('Standard: 1, 3, 7, 21, 60, 180 Tage')),

      h('h2', {}, t('Lernrunde')),
      h('div', { class: 'field' },
        h('label', { for: 'new-per' }, t('Neue Wörter pro Runde')),
        newPerSession
      ),
      h('div', { class: 'field' },
        h('label', { for: 'daily-goal' }, t('Tagesziel (Antworten pro Tag)')),
        dailyGoal,
        h('p', { class: 'hint' }, t('0 = kein Tagesziel. Ein verpasster Tag hat keine Folgen.'))
      ),
      h('fieldset', {}, h('legend', {}, t('Abfragerichtung')), directions),
      h('label', { class: 'choice' }, typo, t('Kleine Tippfehler verzeihen')),
      h('label', { class: 'choice' }, cloze, t('Manchmal als Lückentext abfragen (Richtung {lang})', { lang: langName(getTarget()) })),
      message,
      h('button', { type: 'submit', class: 'primary' }, t('Speichern'))
    ),

    h('form', { class: 'panel', onsubmit: onSaveSpeech },
      h('h2', {}, t('Aussprache')),
      info.variants ? h('fieldset', {}, h('legend', {}, t('Stimme und Lautschrift')), pronunciation) : null,
      h('label', { class: 'choice' }, autoSpeak, t('Wörter automatisch vorlesen')),
      h('label', { class: 'choice' }, slowSpeech, t('Langsamer sprechen')),
      info.ipa ? h('label', { class: 'choice' }, showIpa, t('Lautschrift anzeigen')) : null,
      voiceInfo,
      speechMessage,
      h('div', { class: 'row' },
        h('button', { type: 'submit', class: 'primary' }, t('Speichern')),
        speechAvailable() ? h('button', { type: 'button', class: 'secondary', onclick: testVoice }, t('Stimme testen')) : null
      )
    ),

    h('section', { class: 'panel' },
      h('h2', {}, t('Ziel und Themen')),
      profileForm({
        profile: ctx.data.profile,
        settings: ctx.data.settings,
        showPace: false,
        submitLabel: t('Themen speichern'),
        onSaved: () => ctx.reload(),
      })
    ),

    h('section', { class: 'panel' },
      h('h2', {}, t('Sicherung')),
      h('p', { class: 'muted small' }, t('Deine Daten liegen nur in diesem Browser auf diesem Gerät. Exportiere ab und zu eine Sicherung, z. B. bevor du den Browserverlauf löschst.')),
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'secondary', onclick: downloadBackup }, t('Sicherung exportieren')),
        h('label', { for: 'import-file', class: 'button secondary', tabindex: 0, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } } }, t('Sicherung importieren')),
        fileInput
      ),
      backupMessage
    ),

    h('section', { class: 'panel' },
      h('h2', {}, t('Über Sprachapp')),
      h('p', { class: 'muted small' }, t('Keine Werbung, kein Abo, keine Tracker. Alles bleibt auf deinem Gerät. Die App funktioniert auch offline.'))
    )
  );
  describeVoice();
}
