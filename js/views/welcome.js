// Einstieg beim ersten Start: Ziel, Themen und Tempo wählen.
// Das Formular wird auch in den Einstellungen benutzt (profileForm).

import { h, mount } from '../ui.js';
import { TOPICS } from '../../data/starter-es.js';
import { saveProfile, saveSettings } from '../db.js';

export const GOALS = [
  { id: 'urlaub', label: 'Urlaub und Reisen', topics: ['urlaub', 'essen', 'alltag'] },
  { id: 'auslandssemester', label: 'Auslandssemester', topics: ['studium', 'alltag', 'essen'] },
  { id: 'freizeit', label: 'Freizeit und neue Kontakte', topics: ['sport', 'alltag', 'essen'] },
  { id: 'allgemein', label: 'Einfach Spanisch lernen', topics: TOPICS.map((t) => t.id) },
];

export const PACES = [
  { value: 5, label: 'Gemütlich', hint: '5 neue Wörter pro Runde' },
  { value: 8, label: 'Normal', hint: '8 neue Wörter pro Runde' },
  { value: 12, label: 'Intensiv', hint: '12 neue Wörter pro Runde' },
];

// Formular für Ziel, Themen und (optional) Tempo.
export function profileForm({ profile, settings, showPace = true, submitLabel, onSaved }) {
  const goalId = profile?.goal ?? '';
  const chosen = new Set(profile?.topics ?? []);
  const message = h('p', { class: 'form-message', role: 'status' });

  const topicBoxes = TOPICS.map((t) =>
    h('input', { type: 'checkbox', name: 'topic', value: t.id, checked: chosen.has(t.id) })
  );

  const goalRadios = GOALS.map((g) =>
    h('input', {
      type: 'radio',
      name: 'goal',
      value: g.id,
      checked: g.id === goalId,
      // Ziel wählen → passende Themen vorauswählen
      onchange: () => topicBoxes.forEach((box) => (box.checked = g.topics.includes(box.value))),
    })
  );

  const currentPace = PACES.some((p) => p.value === settings.newPerSession) ? settings.newPerSession : null;
  const paceRadios = PACES.map((p) =>
    h('input', { type: 'radio', name: 'pace', value: p.value, checked: p.value === (currentPace ?? 8) })
  );

  async function onSubmit(e) {
    e.preventDefault();
    const goal = goalRadios.find((r) => r.checked)?.value ?? '';
    const topics = topicBoxes.filter((b) => b.checked).map((b) => b.value);
    if (topics.length === 0) {
      message.textContent = 'Bitte mindestens ein Thema auswählen.';
      return;
    }
    await saveProfile({ goal, topics });
    if (showPace) {
      const pace = Number(paceRadios.find((r) => r.checked)?.value ?? 8);
      await saveSettings({ ...settings, newPerSession: pace });
    }
    message.textContent = 'Gespeichert.';
    await onSaved?.();
  }

  return h(
    'form',
    { class: 'profile-form', onsubmit: onSubmit },
    h('fieldset', {},
      h('legend', {}, 'Wofür lernst du Spanisch?'),
      GOALS.map((g, i) => h('label', { class: 'choice' }, goalRadios[i], g.label))
    ),
    h('fieldset', {},
      h('legend', {}, 'Welche Themen interessieren dich?'),
      h('p', { class: 'hint' }, 'Wörter aus diesen Themen kommen zuerst. Die anderen folgen später.'),
      TOPICS.map((t, i) => h('label', { class: 'choice' }, topicBoxes[i], t.label))
    ),
    showPace
      ? h('fieldset', {},
          h('legend', {}, 'Wie viel Neues pro Runde?'),
          PACES.map((p, i) => h('label', { class: 'choice' }, paceRadios[i], h('span', {}, p.label, h('span', { class: 'muted small' }, ` – ${p.hint}`))))
        )
      : null,
    message,
    h('button', { type: 'submit', class: 'primary big' }, submitLabel)
  );
}

export function render(main, ctx) {
  mount(
    main,
    h('h1', {}, '¡Bienvenido!'),
    h('section', { class: 'panel' },
      h('p', { class: 'lead' }, 'Schön, dass du da bist. Drei kurze Fragen, dann geht es los.'),
      h('p', { class: 'muted small' }, 'Alles lässt sich später unter Einstellungen ändern. Deine Antworten bleiben auf diesem Gerät.')
    ),
    h('section', { class: 'panel' },
      profileForm({
        profile: { goal: 'allgemein', topics: GOALS.find((g) => g.id === 'allgemein').topics },
        settings: ctx.data.settings,
        submitLabel: 'Los geht’s',
        onSaved: async () => {
          location.hash = '#lernen';
          await ctx.refresh();
        },
      })
    )
  );
}
