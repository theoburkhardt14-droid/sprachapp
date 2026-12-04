// Einstiegspunkt der App: Daten laden, Bildschirm anzeigen, Navigation.

import { getAll, ensureSeeded, loadSettings, requestPersistence } from './db.js';
import { STARTER_DECK, STARTER_CARDS } from '../data/starter-es.js';
import * as learnView from './views/learn.js';
import * as cardsView from './views/cards.js';
import * as settingsView from './views/settings.js';

const routes = {
  lernen: learnView,
  karten: cardsView,
  einstellungen: settingsView,
};

const main = document.getElementById('main');

// Alle Daten, die die Bildschirme brauchen
const ctx = {
  data: null,
  // Daten neu laden, Bildschirm bleibt
  async reload() {
    const [decks, cards, progress, settings] = await Promise.all([
      getAll('decks'),
      getAll('cards'),
      getAll('progress'),
      loadSettings(),
    ]);
    ctx.data = { decks, cards, progress, settings };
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
  const name = currentRoute();
  for (const link of document.querySelectorAll('nav a')) {
    if (link.getAttribute('href') === `#${name}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  routes[name].render(main, ctx);
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

async function start() {
  try {
    await ensureSeeded(STARTER_DECK, STARTER_CARDS);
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
