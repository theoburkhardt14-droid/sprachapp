// Einstiegspunkt der App: Daten laden, Bildschirm anzeigen, Navigation.

import { getAll, syncStarter, loadSettings, saveSettings, loadProfile, requestPersistence } from './db.js';
import { setLang, getLang, detectLang, t } from './i18n.js';
import { renderLangSwitch } from './lang-switch.js';
import { STARTER_DECK, STARTER_VERSION, starterCardsSince } from '../data/starter-es.js';
import * as learnView from './views/learn.js';
import * as cardsView from './views/cards.js';
import * as listsView from './views/lists.js';
import * as settingsView from './views/settings.js';
import * as welcomeView from './views/welcome.js';
import * as grammarView from './views/grammar.js';
import * as progressView from './views/progress.js';

const routes = {
  lernen: learnView,
  karten: cardsView,
  listen: listsView,
  grammatik: grammarView,
  fortschritt: progressView,
  einstellungen: settingsView,
};

// Welcher Menüpunkt unten leuchtet (Listen gehören zu "Karten")
const navFor = { listen: 'karten' };

const main = document.getElementById('main');

// Alle Daten, die die Bildschirme brauchen
const ctx = {
  data: null,
  // Daten neu laden, Bildschirm bleibt
  async reload() {
    const [decks, cards, progress, settings, profile, lessonProgress, activity] = await Promise.all([
      getAll('decks'),
      getAll('cards'),
      getAll('progress'),
      loadSettings(),
      loadProfile(),
      getAll('lessonProgress'),
      getAll('activity'),
    ]);
    ctx.data = { decks, cards, progress, settings, profile, lessonProgress, activity };
  },
  // Daten neu laden und aktuellen Bildschirm neu zeichnen
  async refresh() {
    await ctx.reload();
    showRoute();
  },
};

// "#grammatik/es-a1-gustar/ueben" → Name "grammatik", Parameter ["es-a1-gustar", "ueben"]
function currentRoute() {
  const [name, ...params] = location.hash.replace('#', '').split('/').map(decodeURIComponent);
  return routes[name] ? { name, params } : { name: 'lernen', params: [] };
}

// Sprache der Oberfläche: gewählte Sprache, sonst wie das Gerät
function applyLang() {
  const device = navigator.languages?.length ? navigator.languages : [navigator.language];
  setLang(ctx.data.settings.uiLang ?? detectLang(device));
  document.documentElement.lang = getLang();
  // Feste Texte in index.html tragen ihren deutschen Text in data-i18n
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll('[data-i18n-label]')) el.setAttribute('aria-label', t(el.dataset.i18nLabel));
  renderLangSwitch(document.getElementById('lang-switch'), chooseLang);
}

async function chooseLang(code) {
  await saveSettings({ ...ctx.data.settings, uiLang: code });
  await ctx.refresh();
  document.querySelector('.lang-button')?.focus();
}

function showRoute() {
  applyLang();
  // Beim allerersten Start zuerst der Einstieg (ohne Menü)
  const onboarding = !ctx.data.profile;
  document.body.classList.toggle('onboarding', onboarding);
  const { name, params } = currentRoute();
  const navName = navFor[name] ?? name;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.getAttribute('href') === `#${navName}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  (onboarding ? welcomeView : routes[name]).render(main, ctx, params);
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

async function start() {
  try {
    await syncStarter(STARTER_DECK, STARTER_VERSION, starterCardsSince);
    await ctx.reload();
    showRoute();
    // Bei jedem Bildschirmwechsel frisch laden, damit z. B. eine abgebrochene Runde schon zählt
    window.addEventListener('hashchange', () => ctx.refresh());
    requestPersistence();
  } catch (err) {
    main.textContent = t('Die App konnte nicht starten: {error}', { error: err.message });
    console.error(err);
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('Offline-Modus nicht verfügbar:', err));
  }
}

start();
