import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spanishIpa, spanishWordIpa, ipaFor } from '../js/ipa.js';
import { pickVoice } from '../js/speech.js';
import { STARTER_CARDS } from '../data/starter-es.js';

const cases = [
  // [Wort, Spanien, Lateinamerika (falls anders)]
  ['café', 'kaˈfe'],
  ['hola', 'ˈola'],
  ['gracias', 'ˈgɾaθjas', 'ˈgɾasjas'],
  ['cerveza', 'θeɾˈbeθa', 'seɾˈbesa'],
  ['universidad', 'unibeɾsiˈdad'],
  ['agua', 'ˈagwa'],
  ['habitación', 'abitaˈθjon', 'abitaˈsjon'],
  ['tren', 'tɾen'],
  ['perro', 'ˈpero'],
  ['pero', 'ˈpeɾo'],
  ['calle', 'ˈkaʝe'],
  ['mañana', 'maˈɲana'],
  ['queso', 'ˈkeso'],
  ['ciudad', 'θjuˈdad', 'sjuˈdad'],
  ['aeropuerto', 'aeɾoˈpweɾto'],
  ['día', 'ˈdia'],
  ['biblioteca', 'bibljoˈteka'],
  ['examen', 'ekˈsamen'],
  ['bicicleta', 'biθiˈkleta', 'bisiˈkleta'],
  ['fútbol', 'ˈfutbol'],
  ['jugador', 'xugaˈdoɾ'],
  ['izquierda', 'iθˈkjeɾda', 'isˈkjeɾda'],
  ['guitarra', 'giˈtara'],
  ['playa', 'ˈplaʝa'],
  ['hoy', 'oj'],
  ['muy', 'mwi'],
  ['estoy', 'esˈtoj'],
  ['aire', 'ˈajɾe'],
  ['chocolate', 'tʃokoˈlate'],
  ['rápido', 'ˈrapido'],
  ['alrededor', 'alredeˈdoɾ'],
  ['vergüenza', 'beɾˈgwenθa', 'beɾˈgwensa'],
  ['gente', 'ˈxente'],
  ['comprar', 'komˈpɾaɾ'],
  ['instante', 'insˈtante'],
  ['acción', 'akˈθjon', 'akˈsjon'],
  ['país', 'paˈis'],
];

test('Wörter: Laute, Silben und Betonung (Spanien)', () => {
  for (const [word, spain] of cases) {
    assert.equal(spanishWordIpa(word, 'es-ES'), spain, word);
  }
});

test('Wörter: Lateinamerika spricht z und c vor e/i als s', () => {
  for (const [word, spain, latam = spain] of cases) {
    assert.equal(spanishWordIpa(word, 'latam'), latam, word);
  }
});

test('Ausdrücke mit Artikel, Klammern und Satzzeichen', () => {
  assert.equal(spanishIpa('(el) café'), '/el kaˈfe/');
  assert.equal(spanishIpa('por favor'), '/poɾ faˈboɾ/');
  assert.equal(spanishIpa('(el) tiempo libre'), '/el ˈtjempo ˈlibɾe/');
  assert.equal(spanishIpa('¿Dónde?'), '/ˈdonde/');
  assert.equal(spanishIpa('Hola'), '/ˈola/');
  assert.equal(spanishIpa(''), '');
  assert.equal(spanishIpa('123'), '');
});

test('ipaFor: eigene Lautschrift hat Vorrang, andere Sprachen leer', () => {
  assert.equal(ipaFor({ term: 'café', ipa: '/kaˈfe/ (eigen)' }), '/kaˈfe/ (eigen)');
  assert.equal(ipaFor({ term: 'café' }), '/kaˈfe/');
  assert.equal(ipaFor({ term: 'house' }, 'en'), '');
});

test('jedes Startwort bekommt eine Lautschrift mit höchstens einer Betonung pro Wort', () => {
  for (const card of STARTER_CARDS) {
    const ipa = spanishIpa(card.term);
    assert.match(ipa, /^\/.+\/$/, card.term);
    for (const word of ipa.slice(1, -1).split(' ')) {
      assert.ok((word.match(/ˈ/g) ?? []).length <= 1, `${card.term}: ${ipa}`);
    }
  }
});

// ---------- Stimmenauswahl ----------

const voices = [
  { name: 'Englisch', lang: 'en-US', localService: true },
  { name: 'Helena', lang: 'es-ES', localService: true },
  { name: 'Elvira Online', lang: 'es-ES', localService: false },
  { name: 'Sabina', lang: 'es_MX', localService: true },
];

test('pickVoice: passende Variante, offline nur installierte Stimmen', () => {
  assert.equal(pickVoice(voices, 'es-ES').name, 'Helena');
  assert.equal(pickVoice(voices, 'latam').name, 'Sabina');
  assert.equal(pickVoice(voices, 'es-ES', { online: false }).name, 'Helena');
  assert.equal(pickVoice([voices[2]], 'es-ES', { online: false }), null);
  assert.equal(pickVoice([voices[2]], 'es-ES', { online: true }).name, 'Elvira Online');
});

test('pickVoice: Ersatzstimme und keine spanische Stimme', () => {
  assert.equal(pickVoice([voices[0], voices[1]], 'latam').name, 'Helena');
  assert.equal(pickVoice([{ name: 'AR', lang: 'es-AR' }, voices[1]], 'latam').name, 'AR');
  assert.equal(pickVoice([voices[0]], 'es-ES'), null);
  assert.equal(pickVoice([], 'es-ES'), null);
});

test('pickVoice: französische Stimme, sonst keine', () => {
  const list = [...voices, { name: 'Amélie', lang: 'fr-CA' }, { name: 'Thomas', lang: 'fr-FR' }];
  assert.equal(pickVoice(list, 'fr-FR').name, 'Thomas');
  assert.equal(pickVoice([...voices, { name: 'Amélie', lang: 'fr_CA' }], 'fr-FR').name, 'Amélie');
  assert.equal(pickVoice(voices, 'fr-FR'), null);
});
