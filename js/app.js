// Einstiegspunkt der App: Daten laden, Bildschirm anzeigen, Navigation.

import { getAll, putMany, syncStarter, loadSettings, saveSettings, loadProfile, requestPersistence } from './db.js';
import { packStates, newlyEarned } from './packs.js';
import { activeDirections } from './session.js';
import { toDateKey } from './srs.js';
import { setLang, getLang, detectLang, t } from './i18n.js';
import { renderTargetSwitch } from './target-switch.js';
import { TARGET_LANGS, setTarget, getTarget, dataForTarget, badgeKeyFor } from './languages.js';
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
    const [decks, cards, progress, settings, profile, lessonProgress, activity, badges] = await Promise.all([
      getAll('decks'),
      getAll('cards'),
      getAll('progress'),
      loadSettings(),
      loadProfile(),
      getAll('lessonProgress'),
      getAll('activity'),
      getAll('badges'),
    ]);
    // Nur die Daten der gewählten Lernsprache (siehe languages.js)
    setTarget(settings.targetLang);
    const all = { decks, cards, progress, settings, profile, lessonProgress, activity, badges };
    ctx.data = { ...dataForTarget(all), newBadges: [] };
    await saveNewBadges();
  },
  // Daten neu laden und aktuellen Bildschirm neu zeichnen
  // Sprache der App wechseln (Einstellungen, erster Start)
  chooseLang: (code) => chooseLang(code),
  // Lernsprache wechseln (Flagge oben, erster Start)
  chooseTarget: (code) => chooseTarget(code),
  async refresh() {
    await ctx.reload();
    // Noch keine Sprache gewählt: einmal die Gerätesprache speichern (sonst Englisch)
    if (!ctx.data.settings.uiLang) {
      const device = navigator.languages?.length ? navigator.languages : [navigator.language];
      await saveSettings({ ...ctx.data.settings, uiLang: detectLang(device) });
      await ctx.reload();
    }
    showRoute();
  },
};

// Gerade geschaffte Wort-Pakete als Abzeichen speichern (sie bleiben dann für immer).
// newBadges merkt sich die neuen, damit "Lernen" sie einmal zeigen kann.
async function saveNewBadges() {
  const d = ctx.data;
  const packs = packStates({ cards: d.cards, progress: d.progress, directions: activeDirections(d.settings.direction), decks: d.decks, earned: d.badges });
  const keys = newlyEarned(packs, d.badges);
  if (!keys.length) return;
  const today = toDateKey();
  // Gespeichert wird mit Sprache ("fr|A1|sport"), in ctx.data stehen sie ohne
  await putMany('badges', keys.map((key) => ({ key: badgeKeyFor(getTarget(), key), earnedAt: today })));
  d.badges = [...d.badges, ...keys.map((key) => ({ key, earnedAt: today }))];
  d.newBadges = keys;
}

// "#grammatik/es-a1-gustar/ueben" → Name "grammatik", Parameter ["es-a1-gustar", "ueben"]
function currentRoute() {
  const [name, ...params] = location.hash.replace('#', '').split('/').map(decodeURIComponent);
  return routes[name] ? { name, params } : { name: 'lernen', params: [] };
}

// Sprache der Oberfläche (beim ersten Start aus der Gerätesprache gespeichert, siehe start)
function applyLang() {
  setLang(ctx.data.settings.uiLang);
  document.documentElement.lang = getLang();
  // Feste Texte in index.html tragen ihren deutschen Text in data-i18n
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll('[data-i18n-label]')) el.setAttribute('aria-label', t(el.dataset.i18nLabel));
  renderTargetSwitch(document.getElementById('target-switch'), getTarget(), chooseTarget);
}

async function chooseTarget(code) {
  await saveSettings({ ...ctx.data.settings, targetLang: code });
  await ctx.refresh();
  document.querySelector('.target-button')?.focus();
}

async function chooseLang(code) {
  await saveSettings({ ...ctx.data.settings, uiLang: code });
  await ctx.refresh();
  document.querySelector('.lang-option[aria-pressed="true"]')?.focus();
}

function showRoute() {
  applyLang();
  // Beim allerersten Start zuerst der Einstieg (ohne Menü)
  const onboarding = !ctx.data.profile;
  document.body.classList.toggle('onboarding', onboarding);
  const { name, params } = currentRoute();
  const navName = navFor[name] ?? name;
  for (const link of document.querySelectorAll('nav a, .gear-button')) {
    if (link.getAttribute('href') === `#${navName}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  (onboarding ? welcomeView : routes[name]).render(main, ctx, params);
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

async function start() {
  try {
    for (const lang of TARGET_LANGS) await syncStarter(lang.deck, lang.version, lang.cardsSince);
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
