// Startwortschatz Spanisch (A1 bis B2), selbst geschrieben für diese App.
// A1 steht in dieser Datei, die anderen Niveaus in starter-es-a2.js, -b1.js und -b2.js.
//
// Schreibweise:
//   term          Spanisch. Teile in Klammern sind optional, z. B. "(la) casa".
//   alternatives  weitere richtige spanische Wörter (z. B. aus Lateinamerika)
//   translations  alle richtigen deutschen Übersetzungen
//   example       Beispielsatz, die Lücke für den Lückentext steht in {{ }}
//
// Neue Wörter immer in einem NEUEN Block unten anhängen und STARTER_VERSION erhöhen.
// So bekommen bestehende Nutzer die neuen Wörter dazu, ohne dass sich IDs ändern.

import { A2_WORDS } from './starter-es-a2.js';
import { B1_WORDS } from './starter-es-b1.js';
import { B2_WORDS } from './starter-es-b2.js';
import { A1_WORDS_2 } from './starter-es-a1-2.js';
import { A1_WORDS_3 } from './starter-es-a1-3.js';
import { A2_WORDS_2 } from './starter-es-a2-2.js';
import { A2_WORDS_3 } from './starter-es-a2-3.js';
import { B1_WORDS_2 } from './starter-es-b1-2.js';
import { B1_WORDS_3 } from './starter-es-b1-3.js';
import { B2_WORDS_2 } from './starter-es-b2-2.js';
import { B2_WORDS_3 } from './starter-es-b2-3.js';

export const STARTER_VERSION = 8;

export const TOPICS = [
  { id: 'alltag', label: 'Alltag' },
  { id: 'essen', label: 'Essen & Trinken' },
  { id: 'urlaub', label: 'Reisen & Urlaub' },
  { id: 'studium', label: 'Studium & Auslandssemester' },
  { id: 'sport', label: 'Sport & Freizeit' },
  // ab Version 3 (A2 und B1)
  { id: 'arbeit', label: 'Arbeit & Beruf' },
  { id: 'gesundheit', label: 'Gesundheit & Körper' },
  { id: 'wohnen', label: 'Wohnen & Haushalt' },
  { id: 'gefuehle', label: 'Gefühle & Beziehungen' },
];

export const STARTER_DECK = {
  id: 'es-start',
  name: 'Startwortschatz Spanisch',
  kind: 'starter',
  active: true,
  targetLang: 'es',
  baseLang: 'de',
  topics: TOPICS.map((t) => t.id),
};

// Version 1 (Etappe 1)
const raw = [
  // ---------- Alltag ----------
  ['alltag', 'hola', ['hallo'], '{{Hola}}, ¿qué tal?', 'Hallo, wie geht’s?'],
  ['alltag', 'gracias', ['danke'], 'Muchas {{gracias}} por tu ayuda.', 'Vielen Dank für deine Hilfe.'],
  ['alltag', 'por favor', ['bitte'], 'Un vaso de agua, {{por favor}}.', 'Ein Glas Wasser, bitte.'],
  ['alltag', '(la) casa', ['(das) Haus', '(das) Zuhause'], 'Mi {{casa}} es pequeña.', 'Mein Haus ist klein.'],
  ['alltag', '(el) amigo', ['(der) Freund'], 'Mi {{amigo}} vive en Madrid.', 'Mein Freund wohnt in Madrid.', 'weiblich: la amiga'],
  ['alltag', 'hoy', ['heute'], '{{Hoy}} hace sol.', 'Heute ist es sonnig.'],
  ['alltag', 'mañana', ['morgen'], '{{Mañana}} tengo tiempo.', 'Morgen habe ich Zeit.', 'la mañana = der Vormittag'],
  ['alltag', '(el) día', ['(der) Tag'], 'Es un {{día}} bonito.', 'Es ist ein schöner Tag.', 'Endet auf -a, ist aber männlich.'],
  ['alltag', '(la) familia', ['(die) Familie'], 'Mi {{familia}} es grande.', 'Meine Familie ist groß.'],
  ['alltag', '(el) tiempo', ['(die) Zeit', '(das) Wetter'], 'No tengo {{tiempo}}.', 'Ich habe keine Zeit.', 'bedeutet Zeit und Wetter'],
  ['alltag', 'hablar', ['sprechen', 'reden'], 'Quiero {{hablar}} español.', 'Ich möchte Spanisch sprechen.'],
  ['alltag', 'vivir', ['wohnen', 'leben'], '¿Dónde quieres {{vivir}}?', 'Wo möchtest du wohnen?'],

  // ---------- Essen ----------
  ['essen', '(el) café', ['(der) Kaffee', '(das) Café'], 'Quiero un {{café}}, por favor.', 'Ich möchte einen Kaffee, bitte.'],
  ['essen', '(el) agua', ['(das) Wasser'], '¿Me das un vaso de {{agua}}?', 'Gibst du mir ein Glas Wasser?', 'weiblich, aber „el agua“ wegen des betonten a'],
  ['essen', '(el) pan', ['(das) Brot'], 'Compro {{pan}} en la panadería.', 'Ich kaufe Brot in der Bäckerei.'],
  ['essen', '(la) manzana', ['(der) Apfel'], 'Como una {{manzana}} cada día.', 'Ich esse jeden Tag einen Apfel.'],
  ['essen', '(el) pescado', ['(der) Fisch'], 'El {{pescado}} está muy fresco.', 'Der Fisch ist sehr frisch.', 'Fisch als Essen; lebender Fisch: el pez'],
  ['essen', '(la) carne', ['(das) Fleisch'], 'No como {{carne}}.', 'Ich esse kein Fleisch.'],
  ['essen', '(el) queso', ['(der) Käse'], 'Me gusta el {{queso}}.', 'Ich mag Käse.'],
  ['essen', 'comer', ['essen'], 'Vamos a {{comer}} a las dos.', 'Wir essen um zwei Uhr.'],
  ['essen', 'beber', ['trinken'], 'Hay que {{beber}} mucha agua.', 'Man muss viel Wasser trinken.'],
  ['essen', '(la) cuenta', ['(die) Rechnung'], 'La {{cuenta}}, por favor.', 'Die Rechnung, bitte.'],
  ['essen', 'rico', ['lecker'], 'Este plato está muy {{rico}}.', 'Dieses Gericht ist sehr lecker.', 'weiblich: rica'],
  ['essen', '(el) desayuno', ['(das) Frühstück'], 'El {{desayuno}} es a las ocho.', 'Das Frühstück ist um acht.'],

  // ---------- Urlaub ----------
  ['urlaub', '(la) playa', ['(der) Strand'], 'Vamos a la {{playa}} mañana.', 'Wir gehen morgen an den Strand.'],
  ['urlaub', '(el) hotel', ['(das) Hotel'], 'El {{hotel}} está cerca del centro.', 'Das Hotel ist nahe am Zentrum.'],
  ['urlaub', '(la) habitación', ['(das) Zimmer'], 'Tengo una {{habitación}} con vistas al mar.', 'Ich habe ein Zimmer mit Meerblick.'],
  ['urlaub', '(el) billete', ['(die) Fahrkarte', '(das) Ticket'], 'Necesito un {{billete}} para Sevilla.', 'Ich brauche eine Fahrkarte nach Sevilla.', 'in Lateinamerika: el boleto', ['(el) boleto']],
  ['urlaub', '(el) tren', ['(der) Zug'], 'El {{tren}} sale a las diez.', 'Der Zug fährt um zehn ab.'],
  ['urlaub', '(el) aeropuerto', ['(der) Flughafen'], '¿Cómo llego al {{aeropuerto}}?', 'Wie komme ich zum Flughafen?'],
  ['urlaub', '(la) maleta', ['(der) Koffer'], 'Mi {{maleta}} es azul.', 'Mein Koffer ist blau.'],
  ['urlaub', '(la) calle', ['(die) Straße'], 'La tienda está en esta {{calle}}.', 'Der Laden ist in dieser Straße.'],
  ['urlaub', 'dónde', ['wo'], '¿{{Dónde}} está la estación?', 'Wo ist der Bahnhof?'],
  ['urlaub', 'izquierda', ['links'], 'Gira a la {{izquierda}}.', 'Bieg links ab.', 'a la izquierda = links'],
  ['urlaub', 'derecha', ['rechts'], 'El banco está a la {{derecha}}.', 'Die Bank ist rechts.', 'a la derecha = rechts'],
  ['urlaub', 'viajar', ['reisen'], 'Me encanta {{viajar}}.', 'Ich reise sehr gern.'],

  // ---------- Studium ----------
  ['studium', '(la) universidad', ['(die) Universität', '(die) Uni', '(die) Hochschule'], 'Estudio en la {{universidad}}.', 'Ich studiere an der Universität.'],
  ['studium', 'estudiar', ['studieren', 'lernen'], 'Tengo que {{estudiar}} para el examen.', 'Ich muss für die Prüfung lernen.'],
  ['studium', '(el) examen', ['(die) Prüfung', '(die) Klausur'], 'El {{examen}} es el lunes.', 'Die Prüfung ist am Montag.'],
  ['studium', '(el) libro', ['(das) Buch'], 'Leo un {{libro}} interesante.', 'Ich lese ein interessantes Buch.'],
  ['studium', '(la) clase', ['(der) Unterricht', '(die) Vorlesung', '(die) Klasse'], 'La {{clase}} empieza a las nueve.', 'Der Unterricht beginnt um neun.'],
  ['studium', '(el) profesor', ['(der) Lehrer', '(der) Dozent', '(der) Professor'], 'El {{profesor}} explica muy bien.', 'Der Dozent erklärt sehr gut.', 'weiblich: la profesora'],
  ['studium', '(la) biblioteca', ['(die) Bibliothek'], 'Trabajo en la {{biblioteca}}.', 'Ich arbeite in der Bibliothek.'],
  ['studium', 'aprender', ['lernen', 'erlernen'], 'Quiero {{aprender}} español.', 'Ich möchte Spanisch lernen.', 'aprender = etwas erlernen; estudiar = studieren, büffeln'],
  ['studium', '(la) pregunta', ['(die) Frage'], 'Tengo una {{pregunta}}.', 'Ich habe eine Frage.'],
  ['studium', '(la) respuesta', ['(die) Antwort'], 'La {{respuesta}} es correcta.', 'Die Antwort ist richtig.'],
  ['studium', '(el) ordenador', ['(der) Computer', '(der) Rechner'], 'Mi {{ordenador}} es nuevo.', 'Mein Computer ist neu.', 'in Lateinamerika: la computadora', ['(la) computadora']],
  ['studium', '(el) semestre', ['(das) Semester'], 'Este {{semestre}} tengo cinco asignaturas.', 'Dieses Semester habe ich fünf Fächer.'],

  // ---------- Sport ----------
  ['sport', '(el) fútbol', ['(der) Fußball'], 'Juego al {{fútbol}} los sábados.', 'Ich spiele samstags Fußball.', 'das Spiel, nicht der Ball'],
  ['sport', 'correr', ['laufen', 'rennen', 'joggen'], 'Me gusta {{correr}} por el parque.', 'Ich laufe gern durch den Park.'],
  ['sport', 'nadar', ['schwimmen'], 'En verano quiero {{nadar}} en el mar.', 'Im Sommer möchte ich im Meer schwimmen.'],
  ['sport', '(el) gimnasio', ['(das) Fitnessstudio', '(das) Gym'], 'Voy al {{gimnasio}} tres veces por semana.', 'Ich gehe dreimal pro Woche ins Fitnessstudio.'],
  ['sport', '(el) equipo', ['(die) Mannschaft', '(das) Team'], 'Nuestro {{equipo}} ganó ayer.', 'Unsere Mannschaft hat gestern gewonnen.'],
  ['sport', 'jugar', ['spielen'], 'Los niños quieren {{jugar}}.', 'Die Kinder wollen spielen.'],
  ['sport', 'ganar', ['gewinnen', 'verdienen'], 'Queremos {{ganar}} el partido.', 'Wir wollen das Spiel gewinnen.', 'auch: Geld verdienen'],
  ['sport', '(el) partido', ['(das) Spiel', '(die) Partie'], 'El {{partido}} empieza a las ocho.', 'Das Spiel beginnt um acht.', 'auch: die Partei'],
  ['sport', '(la) bicicleta', ['(das) Fahrrad', '(das) Rad'], 'Voy a la universidad en {{bicicleta}}.', 'Ich fahre mit dem Fahrrad zur Uni.'],
  ['sport', 'cansado', ['müde'], 'Después del partido estoy {{cansado}}.', 'Nach dem Spiel bin ich müde.', 'weiblich: cansada'],
  ['sport', 'rápido', ['schnell'], 'Este tren es muy {{rápido}}.', 'Dieser Zug ist sehr schnell.'],
  ['sport', '(la) pelota', ['(der) Ball'], '¿Dónde está la {{pelota}}?', 'Wo ist der Ball?'],
];

// Version 2 (Etappe 2): 8 weitere Wörter pro Thema
const raw2 = [
  // ---------- Alltag ----------
  ['alltag', '(el) trabajo', ['(die) Arbeit', '(der) Job'], 'Hoy tengo mucho {{trabajo}}.', 'Heute habe ich viel Arbeit.'],
  ['alltag', '(el) dinero', ['(das) Geld'], 'No tengo {{dinero}} en efectivo.', 'Ich habe kein Bargeld dabei.'],
  ['alltag', '(la) semana', ['(die) Woche'], 'La próxima {{semana}} tengo vacaciones.', 'Nächste Woche habe ich Urlaub.'],
  ['alltag', '(la) hora', ['(die) Stunde', '(die) Uhrzeit'], '¿Qué {{hora}} es?', 'Wie spät ist es?'],
  ['alltag', 'necesitar', ['brauchen', 'benötigen'], 'Voy a {{necesitar}} ayuda.', 'Ich werde Hilfe brauchen.'],
  ['alltag', '(la) ciudad', ['(die) Stadt'], 'Madrid es una {{ciudad}} grande.', 'Madrid ist eine große Stadt.'],
  ['alltag', '(el) hermano', ['(der) Bruder'], 'Mi {{hermano}} tiene veinte años.', 'Mein Bruder ist zwanzig Jahre alt.', 'la hermana = die Schwester'],
  ['alltag', 'bueno', ['gut'], 'Es un libro muy {{bueno}}.', 'Es ist ein sehr gutes Buch.', 'weiblich: buena; vor männlichen Nomen: buen'],

  // ---------- Essen ----------
  ['essen', '(la) leche', ['(die) Milch'], 'Tomo el café con {{leche}}.', 'Ich trinke den Kaffee mit Milch.'],
  ['essen', '(el) vino', ['(der) Wein'], 'Una copa de {{vino}} tinto, por favor.', 'Ein Glas Rotwein, bitte.'],
  ['essen', '(la) cerveza', ['(das) Bier'], 'Una {{cerveza}}, por favor.', 'Ein Bier, bitte.'],
  ['essen', '(el) arroz', ['(der) Reis'], 'La paella lleva {{arroz}}.', 'In die Paella kommt Reis.'],
  ['essen', '(la) verdura', ['(das) Gemüse'], 'Como mucha {{verdura}}.', 'Ich esse viel Gemüse.', 'oft im Plural: las verduras'],
  ['essen', '(el) huevo', ['(das) Ei'], 'Quiero un {{huevo}} frito.', 'Ich möchte ein Spiegelei.'],
  ['essen', 'cocinar', ['kochen'], 'Me gusta {{cocinar}} con amigos.', 'Ich koche gern mit Freunden.'],
  ['essen', '(el) restaurante', ['(das) Restaurant'], 'Este {{restaurante}} es barato.', 'Dieses Restaurant ist günstig.'],

  // ---------- Urlaub ----------
  ['urlaub', '(el) mar', ['(das) Meer'], 'Me gusta nadar en el {{mar}}.', 'Ich schwimme gern im Meer.'],
  ['urlaub', '(el) pasaporte', ['(der) Reisepass', '(der) Pass'], 'No olvides el {{pasaporte}}.', 'Vergiss den Reisepass nicht.'],
  ['urlaub', '(la) estación', ['(der) Bahnhof', '(die) Station'], 'La {{estación}} está cerca.', 'Der Bahnhof ist in der Nähe.', 'auch: die Jahreszeit'],
  ['urlaub', '(el) autobús', ['(der) Bus'], 'El {{autobús}} llega tarde.', 'Der Bus kommt zu spät.'],
  ['urlaub', '(la) reserva', ['(die) Reservierung', '(die) Buchung'], 'Tengo una {{reserva}} para dos personas.', 'Ich habe eine Reservierung für zwei Personen.'],
  ['urlaub', 'cerca', ['nah', 'in der Nähe'], 'El museo está {{cerca}}.', 'Das Museum ist in der Nähe.', 'cerca de = in der Nähe von'],
  ['urlaub', 'lejos', ['weit', 'weit weg'], 'La playa está {{lejos}}.', 'Der Strand ist weit weg.'],
  ['urlaub', '(el) mapa', ['(die) Karte', '(die) Landkarte', '(der) Stadtplan'], '¿Tienes un {{mapa}} de la ciudad?', 'Hast du einen Stadtplan?', 'Endet auf -a, ist aber männlich.'],

  // ---------- Studium ----------
  ['studium', '(el) piso', ['(die) Wohnung', '(das) Stockwerk'], 'Comparto {{piso}} con dos estudiantes.', 'Ich teile mir eine Wohnung mit zwei Studierenden.', 'in Lateinamerika: el departamento', ['(el) departamento']],
  ['studium', '(la) beca', ['(das) Stipendium'], 'Tengo una {{beca}} Erasmus.', 'Ich habe ein Erasmus-Stipendium.'],
  ['studium', '(el) horario', ['(der) Stundenplan', '(der) Fahrplan', '(die) Öffnungszeiten'], 'Mi {{horario}} es muy flexible.', 'Mein Stundenplan ist sehr flexibel.'],
  ['studium', '(la) nota', ['(die) Note', '(die) Notiz'], 'Saqué una buena {{nota}} en el examen.', 'Ich habe in der Prüfung eine gute Note bekommen.'],
  ['studium', '(la) tarea', ['(die) Aufgabe', '(die) Hausaufgabe'], 'Tengo mucha {{tarea}} esta semana.', 'Ich habe diese Woche viele Aufgaben.'],
  ['studium', '(el) compañero', ['(der) Kommilitone', '(der) Kollege', '(der) Mitbewohner'], 'Mi {{compañero}} de clase es de Italia.', 'Mein Kommilitone kommt aus Italien.', 'weiblich: la compañera'],
  ['studium', '(la) asignatura', ['(das) Fach', '(das) Modul'], '¿Qué {{asignatura}} te gusta más?', 'Welches Fach magst du am liebsten?'],
  ['studium', 'entender', ['verstehen'], 'No puedo {{entender}} al profesor.', 'Ich kann den Dozenten nicht verstehen.'],

  // ---------- Sport & Freizeit ----------
  ['sport', '(la) piscina', ['(das) Schwimmbad', '(der) Pool'], 'Voy a la {{piscina}} los martes.', 'Ich gehe dienstags ins Schwimmbad.'],
  ['sport', '(el) entrenamiento', ['(das) Training'], 'El {{entrenamiento}} empieza a las seis.', 'Das Training beginnt um sechs.'],
  ['sport', '(el) campo', ['(das) Spielfeld', '(der) Platz', '(das) Land'], 'Los jugadores están en el {{campo}}.', 'Die Spieler sind auf dem Platz.', 'auch: das Land (im Gegensatz zur Stadt)'],
  ['sport', '(el) jugador', ['(der) Spieler'], 'Es un {{jugador}} muy bueno.', 'Er ist ein sehr guter Spieler.', 'weiblich: la jugadora'],
  ['sport', '(la) montaña', ['(der) Berg', '(das) Gebirge'], 'Los domingos vamos a la {{montaña}}.', 'Sonntags fahren wir in die Berge.'],
  ['sport', 'caminar', ['(zu Fuß) gehen', 'spazieren (gehen)', 'wandern'], 'Me gusta {{caminar}} por la playa.', 'Ich gehe gern am Strand spazieren.'],
  ['sport', 'bailar', ['tanzen'], '¿Quieres {{bailar}} conmigo?', 'Möchtest du mit mir tanzen?'],
  ['sport', '(el) tiempo libre', ['(die) Freizeit'], 'En mi {{tiempo libre}} leo mucho.', 'In meiner Freizeit lese ich viel.'],
];

const CREATED = { 1: '2026-12-04', 2: '2026-12-05', 3: '2026-12-06', 4: '2026-12-07', 5: '2026-12-08', 6: '2026-12-09', 7: '2026-12-10', 8: '2026-12-11' };

function toCards(rows, startIndex, starterVersion, level) {
  return rows.map(
    ([topic, term, translations, example, exampleTranslation, note = '', alternatives = []], i) => ({
      id: `es-start-${String(startIndex + i + 1).padStart(3, '0')}`,
      deckId: STARTER_DECK.id,
      term,
      alternatives,
      translations,
      example,
      exampleTranslation,
      note,
      topics: [topic],
      level,
      starterVersion,
      createdAt: CREATED[starterVersion],
    })
  );
}

// IDs laufen fortlaufend weiter: A1 001–100, A2 101–200, B1 201–300, B2 301–400.
const a1 = [...toCards(raw, 0, 1, 'A1'), ...toCards(raw2, raw.length, 2, 'A1')];
const a2 = toCards(A2_WORDS, a1.length, 3, 'A2');
const b1 = toCards(B1_WORDS, a1.length + a2.length, 3, 'B1');

const b2 = toCards(B2_WORDS, a1.length + a2.length + b1.length, 4, 'B2');

// Version 5: 400 weitere A1-Wörter (IDs 401–800)
const a1More = toCards([...A1_WORDS_2, ...A1_WORDS_3], a1.length + a2.length + b1.length + b2.length, 5, 'A1');
// Version 6: 400 weitere A2-Wörter (IDs 801–1200)
const a2More = toCards([...A2_WORDS_2, ...A2_WORDS_3], 800, 6, 'A2');
// Version 7: 400 weitere B1-Wörter (IDs 1201–1600)
const b1More = toCards([...B1_WORDS_2, ...B1_WORDS_3], 1200, 7, 'B1');
// Version 8: 400 weitere B2-Wörter (IDs 1601–2000)
const b2More = toCards([...B2_WORDS_2, ...B2_WORDS_3], 1600, 8, 'B2');

export const STARTER_CARDS = [...a1, ...a2, ...b1, ...b2, ...a1More, ...a2More, ...b1More, ...b2More];

// Karten, die seit einer bestimmten Version neu dazugekommen sind
export function starterCardsSince(version) {
  return STARTER_CARDS.filter((c) => c.starterVersion > version);
}
