// Startwortschatz Spanisch (A1), selbst geschrieben für diese App.
//
// Schreibweise:
//   term          Spanisch. Teile in Klammern sind optional, z. B. "(la) casa".
//   alternatives  weitere richtige spanische Wörter (z. B. aus Lateinamerika)
//   translations  alle richtigen deutschen Übersetzungen
//   example       Beispielsatz, die Lücke für den Lückentext steht in {{ }}

export const STARTER_DECK = {
  id: 'es-start',
  name: 'Startwortschatz Spanisch',
  targetLang: 'es',
  baseLang: 'de',
  topics: ['alltag', 'essen', 'urlaub', 'studium', 'sport'],
};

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

export const STARTER_CARDS = raw.map(
  ([topic, term, translations, example, exampleTranslation, note = '', alternatives = []], i) => ({
    id: `es-start-${String(i + 1).padStart(3, '0')}`,
    deckId: STARTER_DECK.id,
    term,
    alternatives,
    translations,
    example,
    exampleTranslation,
    note,
    topics: [topic],
    level: 'A1',
    createdAt: '2026-12-04',
  })
);
