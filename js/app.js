// Einstiegspunkt der App: Daten laden, Bildschirm anzeigen, Navigation.

import { getAll, syncStarter, loadSettings, loadProfile, requestPersistence } from './db.js';
import { STARTER_DECK, STARTER_VERSION, starterCardsSince } from '../data/starter-es.js';
import * as learnView from './views/learn.js';
import * as cardsView from './views/cards.js';
import * as listsView from './views/lists.js';
import * as settingsView from './views/settings.js';
import * as welcomeView from './views/welcome.js';

const routes = {
  lernen: learnView,
  karten: cardsView,
  listen: listsView,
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
    const [decks, cards, progress, settings, profile] = await Promise.all([
      getAll('decks'),
      getAll('cards'),
      getAll('progress'),
      loadSettings(),
      loadProfile(),
    ]);
    ctx.data = { decks, cards, progress, settings, profile };
  },
  // Daten neu laden und aktuellen Bildschirm neu zeichnen
  async refresh() {
    await ctx.reload();
    showRoute();
  },
};

function currentRoute() {
  const name = location.hash.replace('#', '');
  return routes[name] ? name : 'lernen';
}

function showRoute() {
  // Beim allerersten Start zuerst der Einstieg (ohne Menü)
  const onboarding = !ctx.data.profile;
  document.body.classList.toggle('onboarding', onboarding);
  const name = currentRoute();
  const navName = navFor[name] ?? name;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.getAttribute('href') === `#${navName}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  (onboarding ? welcomeView : routes[name]).render(main, ctx);
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

async function start() {
  try {
    await syncStarter(STARTER_DECK, STARTER_VERSION, starterCardsSince);
    await ctx.reload();
    showRoute();
    window.addEventListener('hashchange', showRoute);
    requestPersistence();
  } catch (err) {
    main.textContent = `Die App konnte nicht starten: ${err.message}`;
    console.error(err);
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('Offline-Modus nicht verfügbar:', err));
  }
}

start();
