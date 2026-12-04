// Grammatik-Lektionen Spanisch B1, selbst geschrieben für diese App.
// Schreibweise: siehe grammar-lesson.js. IDs nie ändern.

import { makeLesson } from './grammar-lesson.js';

const lesson = makeLesson('B1');

export const B1_LESSONS = [
  lesson(
    'es-b1-futuro',
    1,
    'Futur: hablaré',
    'Pläne, Vorhersagen und Vermutungen.',
    [
      { type: 'text', text: 'Das Futur ist einfach: Hänge die Endung an den ganzen Infinitiv. Die Endungen sind für alle Verben gleich.' },
      {
        type: 'table',
        head: ['Person', 'Endung', 'hablar'],
        rows: [
          ['yo', '-é', 'hablaré'],
          ['tú', '-ás', 'hablarás'],
          ['él, ella, usted', '-á', 'hablará'],
          ['nosotros', '-emos', 'hablaremos'],
          ['vosotros', '-éis', 'hablaréis'],
          ['ellos, ellas, ustedes', '-án', 'hablarán'],
        ],
      },
      { type: 'text', text: 'Einige Verben haben einen eigenen Stamm: tener → tendr-, salir → saldr-, poder → podr-, venir → vendr-, poner → pondr-, saber → sabr-, querer → querr-, hacer → har-, decir → dir-.' },
      { type: 'tip', text: 'Das Futur drückt auch Vermutungen aus: ¿Dónde está Ana? – Estará en casa. (Sie wird wohl zu Hause sein.)' },
    ],
    [
      ['Mañana {{hablaré}} con el profesor.', 'hablar · yo', 'Morgen werde ich mit dem Lehrer sprechen.'],
      ['El año que viene {{viviremos}} en Madrid.', 'vivir · nosotros', 'Nächstes Jahr werden wir in Madrid wohnen.'],
      ['¿{{Vendrás}} a mi fiesta?', 'venir · tú', 'Kommst du zu meiner Party?', 'venir → vendr-'],
      ['Creo que {{lloverá}} esta tarde.', 'llover', 'Ich glaube, es wird heute Nachmittag regnen.'],
      ['Ellos {{tendrán}} mucho trabajo.', 'tener · ellos', 'Sie werden viel Arbeit haben.', 'tener → tendr-'],
      ['No sé si {{podré}} ir.', 'poder · yo', 'Ich weiß nicht, ob ich hingehen kann.', 'poder → podr-'],
      ['¿Qué {{harás}} después de la carrera?', 'hacer · tú', 'Was wirst du nach dem Studium machen?', 'hacer → har-'],
      ['Os lo {{diré}} mañana.', 'decir · yo', 'Ich sage es euch morgen.', 'decir → dir-'],
      ['¿Dónde está Pedro? – {{Estará}} en el trabajo.', 'estar (Vermutung)', 'Wo ist Pedro? – Er wird wohl bei der Arbeit sein.'],
      ['Vosotros {{saldréis}} a las ocho.', 'salir · vosotros', 'Ihr werdet um acht losgehen.', 'salir → saldr-'],
    ]
  ),

  lesson(
    'es-b1-condicional',
    2,
    'Konditional: hablaría',
    'Wünsche, höfliche Bitten und Ratschläge.',
    [
      { type: 'text', text: 'Das Konditional („würde“) bildest du wie das Futur: Infinitiv plus Endung. Die unregelmäßigen Stämme sind dieselben (tendr-, podr-, har- …).' },
      {
        type: 'table',
        head: ['Person', 'Endung', 'hablar'],
        rows: [
          ['yo', '-ía', 'hablaría'],
          ['tú', '-ías', 'hablarías'],
          ['él, ella, usted', '-ía', 'hablaría'],
          ['nosotros', '-íamos', 'hablaríamos'],
          ['vosotros', '-íais', 'hablaríais'],
          ['ellos, ellas, ustedes', '-ían', 'hablarían'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Me gustaría viajar a Japón.', 'Ich würde gern nach Japan reisen.'],
          ['¿Podrías ayudarme?', 'Könntest du mir helfen?'],
          ['Yo en tu lugar hablaría con ella.', 'An deiner Stelle würde ich mit ihr reden.'],
        ],
      },
      { type: 'tip', text: 'Die Endungen kennst du schon aus dem Imperfecto (comía). Beim Konditional hängen sie aber am ganzen Infinitiv: comería.' },
    ],
    [
      ['Me {{gustaría}} vivir en la playa.', 'gustar', 'Ich würde gern am Strand wohnen.'],
      ['¿{{Podrías}} cerrar la ventana?', 'poder · tú', 'Könntest du das Fenster schließen?', 'poder → podr-'],
      ['Yo en tu lugar {{estudiaría}} más.', 'estudiar · yo', 'An deiner Stelle würde ich mehr lernen.'],
      ['Con más dinero, {{viajaríamos}} más.', 'viajar · nosotros', 'Mit mehr Geld würden wir mehr reisen.'],
      ['¿Qué {{harías}} tú?', 'hacer · tú', 'Was würdest du tun?', 'hacer → har-'],
      ['Ellos {{vendrían}}, pero están enfermos.', 'venir · ellos', 'Sie würden kommen, aber sie sind krank.', 'venir → vendr-'],
      ['{{Tendrías}} que descansar.', 'tener · tú', 'Du solltest dich ausruhen.', 'tener que im Konditional = sollte.'],
      ['¿Le {{importaría}} esperar un momento?', 'importar', 'Würde es Ihnen etwas ausmachen, kurz zu warten?'],
      ['Yo no {{diría}} eso.', 'decir · yo', 'Das würde ich nicht sagen.', 'decir → dir-'],
      ['¿{{Querríais}} cenar con nosotros?', 'querer · vosotros', 'Würdet ihr gern mit uns zu Abend essen?', 'querer → querr-'],
    ]
  ),

  lesson(
    'es-b1-subjuntivo-formas',
    3,
    'Subjuntivo: die Formen',
    'So bildest du den Subjuntivo im Präsens.',
    [
      { type: 'text', text: 'Der Subjuntivo ist eine eigene Verbform für Wünsche, Gefühle und Zweifel. So bildest du ihn: Nimm die yo-Form im Präsens, lass das -o weg und tausche den Vokal. -ar-Verben bekommen e, -er- und -ir-Verben bekommen a.' },
      {
        type: 'table',
        head: ['Person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hable', 'coma', 'viva'],
          ['tú', 'hables', 'comas', 'vivas'],
          ['él, ella, usted', 'hable', 'coma', 'viva'],
          ['nosotros', 'hablemos', 'comamos', 'vivamos'],
          ['vosotros', 'habléis', 'comáis', 'viváis'],
          ['ellos, ellas, ustedes', 'hablen', 'coman', 'vivan'],
        ],
      },
      { type: 'text', text: 'Weil die yo-Form die Basis ist, behalten viele Verben ihre Besonderheit: tener → tengo → tenga, hacer → hago → haga, salir → salgo → salga, decir → digo → diga, poder → puedo → pueda.' },
      { type: 'tip', text: 'Ganz eigene Formen haben: ser → sea, ir → vaya, estar → esté, saber → sepa, haber → haya, dar → dé.' },
    ],
    [
      ['Quiero que {{hables}} con él.', 'hablar · tú', 'Ich will, dass du mit ihm sprichst.'],
      ['Espero que {{comáis}} bien.', 'comer · vosotros', 'Ich hoffe, ihr esst gut.'],
      ['Es necesario que {{vivamos}} cerca.', 'vivir · nosotros', 'Es ist nötig, dass wir in der Nähe wohnen.'],
      ['Quiero que {{tengas}} suerte.', 'tener · tú', 'Ich wünsche dir Glück.', 'tengo → tenga'],
      ['Es importante que {{hagáis}} los deberes.', 'hacer · vosotros', 'Es ist wichtig, dass ihr die Hausaufgaben macht.', 'hago → haga'],
      ['Ojalá {{sea}} verdad.', 'ser', 'Hoffentlich ist es wahr.', 'ser → sea'],
      ['Prefiero que {{vayamos}} en tren.', 'ir · nosotros', 'Mir ist lieber, dass wir mit dem Zug fahren.', 'ir → vaya'],
      ['No creo que {{esté}} en casa.', 'estar · él', 'Ich glaube nicht, dass er zu Hause ist.', 'estar → esté'],
      ['Es posible que mis padres {{salgan}} hoy.', 'salir · ellos', 'Es ist möglich, dass meine Eltern heute ausgehen.', 'salgo → salga'],
      ['Necesito que me {{digas}} la verdad.', 'decir · tú', 'Du musst mir die Wahrheit sagen.', 'digo → diga'],
    ]
  ),

  lesson(
    'es-b1-subjuntivo-deseos',
    4,
    'Subjuntivo: Wünsche und Bitten',
    'Quiero que vengas – ich will, dass du kommst.',
    [
      { type: 'text', text: 'Nach Verben des Wollens, Hoffens und Bittens steht der Subjuntivo, wenn es um eine andere Person geht: Quiero que vengas (ich will, dass du kommst).' },
      {
        type: 'table',
        head: ['Auslöser', 'Bedeutung'],
        rows: [
          ['querer que', 'wollen, dass'],
          ['esperar que', 'hoffen, dass'],
          ['pedir que', 'bitten, dass'],
          ['preferir que', 'lieber wollen, dass'],
          ['ojalá', 'hoffentlich'],
        ],
      },
      { type: 'text', text: 'Geht es um dieselbe Person, nimmst du einfach den Infinitiv: Quiero venir (ich will kommen).' },
      { type: 'tip', text: 'Ojalá kommt aus dem Arabischen und heißt ursprünglich „so Gott will“. Danach steht immer der Subjuntivo.' },
    ],
    [
      ['Quiero que {{vengas}} a mi casa.', 'venir · tú', 'Ich will, dass du zu mir kommst.', 'vengo → venga'],
      ['Espero que {{aprobéis}} el examen.', 'aprobar · vosotros', 'Ich hoffe, ihr besteht die Prüfung.'],
      ['Ojalá {{haga}} buen tiempo mañana.', 'hacer', 'Hoffentlich ist morgen schönes Wetter.'],
      ['Mi madre me pide que {{llame}} más.', 'llamar · yo', 'Meine Mutter bittet mich, öfter anzurufen.'],
      ['Prefiero que {{cenemos}} en casa.', 'cenar · nosotros', 'Mir ist lieber, dass wir zu Hause essen.'],
      ['Quiero {{ir}} al cine.', 'ir · gleiche Person', 'Ich will ins Kino gehen.', 'Dieselbe Person → Infinitiv.'],
      ['El profesor quiere que {{leamos}} el libro.', 'leer · nosotros', 'Der Lehrer will, dass wir das Buch lesen.'],
      ['Ojalá {{puedas}} venir.', 'poder · tú', 'Hoffentlich kannst du kommen.', 'puedo → pueda'],
      ['Esperamos {{llegar}} a tiempo.', 'llegar · gleiche Person', 'Wir hoffen, rechtzeitig anzukommen.', 'Dieselbe Person → Infinitiv.'],
      ['Te pido que no {{digas}} nada.', 'decir · tú', 'Ich bitte dich, nichts zu sagen.'],
    ]
  ),

  lesson(
    'es-b1-subjuntivo-emociones',
    5,
    'Subjuntivo: Gefühle und Zweifel',
    'Me alegra que estés aquí – und wann der Indikativ bleibt.',
    [
      { type: 'text', text: 'Auch nach Gefühlen, Bewertungen und Zweifeln steht der Subjuntivo: Me alegra que estés aquí (ich freue mich, dass du hier bist).' },
      {
        type: 'table',
        head: ['Art', 'Beispiele'],
        rows: [
          ['Gefühl', 'me alegra que, me molesta que, siento que'],
          ['Bewertung', 'es importante que, es normal que, es una pena que'],
          ['Zweifel', 'no creo que, dudo que, es posible que'],
        ],
      },
      { type: 'text', text: 'Aber: Wer etwas für wahr hält, nimmt den Indikativ. Creo que tiene razón (Indikativ). No creo que tenga razón (Subjuntivo).' },
      { type: 'tip', text: 'Merkhilfe: creo que, pienso que und es verdad que → Indikativ. Mit no davor → Subjuntivo.' },
    ],
    [
      ['Me alegra que {{estés}} aquí.', 'estar · tú', 'Ich freue mich, dass du hier bist.'],
      ['Es una pena que no {{vengas}}.', 'venir · tú', 'Schade, dass du nicht kommst.'],
      ['No creo que {{tenga}} razón.', 'tener · él', 'Ich glaube nicht, dass er recht hat.', 'no creo que → Subjuntivo'],
      ['Creo que {{tiene}} razón.', 'tener · él', 'Ich glaube, dass er recht hat.', 'creo que → Indikativ'],
      ['Me molesta que {{fumen}} en el bar.', 'fumar · ellos', 'Es stört mich, dass sie in der Bar rauchen.'],
      ['Es normal que {{estéis}} nerviosos.', 'estar · vosotros', 'Es ist normal, dass ihr nervös seid.'],
      ['Dudo que el tren {{llegue}} a tiempo.', 'llegar', 'Ich bezweifle, dass der Zug pünktlich kommt.', 'Bei -gar wird g zu gu: llegue.'],
      ['Es verdad que {{es}} difícil.', 'ser', 'Es stimmt, dass es schwierig ist.', 'es verdad que → Indikativ'],
      ['Siento que {{estés}} enfermo.', 'estar · tú', 'Es tut mir leid, dass du krank bist.'],
      ['Es posible que {{llueva}} mañana.', 'llover', 'Es ist möglich, dass es morgen regnet.'],
    ]
  ),

  lesson(
    'es-b1-imperativo',
    6,
    'Imperativ: ¡habla! – ¡no hables!',
    'Aufforderungen, bejaht und verneint.',
    [
      { type: 'text', text: 'Mit dem Imperativ gibst du Anweisungen. Die bejahte tú-Form ist gleich der él-Form im Präsens: habla, come, escribe. Für usted und ustedes nimmst du den Subjuntivo.' },
      {
        type: 'table',
        head: ['Person', 'hablar', 'comer', 'escribir'],
        rows: [
          ['tú', 'habla', 'come', 'escribe'],
          ['usted', 'hable', 'coma', 'escriba'],
          ['vosotros', 'hablad', 'comed', 'escribid'],
          ['ustedes', 'hablen', 'coman', 'escriban'],
        ],
      },
      { type: 'text', text: 'Unregelmäßig bei tú: tener → ten, hacer → haz, venir → ven, poner → pon, salir → sal, decir → di, ir → ve, ser → sé.' },
      { type: 'text', text: 'Verneint nimmst du immer den Subjuntivo: no hables, no comas, no vengáis.' },
      { type: 'tip', text: 'Pronomen hängst du beim bejahten Imperativ an (dímelo), beim verneinten stehen sie davor (no me lo digas).' },
    ],
    [
      ['¡{{Habla}} más despacio, por favor!', 'hablar · tú', 'Sprich bitte langsamer!'],
      ['{{Ven}} aquí un momento.', 'venir · tú', 'Komm mal kurz her.', 'venir → ven'],
      ['{{Haz}} los deberes ahora.', 'hacer · tú', 'Mach jetzt die Hausaufgaben.', 'hacer → haz'],
      ['No {{comas}} tanto azúcar.', 'comer · tú, verneint', 'Iss nicht so viel Zucker.', 'Verneint → Subjuntivo.'],
      ['{{Abrid}} los libros en la página diez.', 'abrir · vosotros', 'Schlagt die Bücher auf Seite zehn auf.'],
      ['{{Pase}}, por favor.', 'pasar · usted', 'Kommen Sie bitte herein.', 'usted → Subjuntivo.'],
      ['No {{habléis}} en clase.', 'hablar · vosotros, verneint', 'Redet nicht im Unterricht.'],
      ['{{Pon}} la mesa, por favor.', 'poner · tú', 'Deck bitte den Tisch.', 'poner → pon'],
      ['{{Dime}} la verdad.', 'decir + mir · tú', 'Sag mir die Wahrheit.', 'di + me wird zu dime.'],
      ['No {{vayas}} solo por la noche.', 'ir · tú, verneint', 'Geh nachts nicht allein.', 'ir → vaya'],
    ]
  ),

  lesson(
    'es-b1-por-para',
    7,
    'por oder para?',
    'Zwei Wörter für „für“ – und wie du sie unterscheidest.',
    [
      { type: 'text', text: 'por und para heißen beide oft „für“, werden aber unterschiedlich benutzt.' },
      {
        type: 'table',
        head: ['para', 'por'],
        rows: [
          ['Ziel, Zweck: Estudio para aprender.', 'Grund: Gracias por la ayuda.'],
          ['Empfänger: Es para ti.', 'Weg, durch: Paseo por el parque.'],
          ['Frist: para el lunes', 'Tageszeit: por la mañana'],
          ['Richtung: Salgo para Madrid.', 'Preis, Tausch: por 10 euros'],
        ],
      },
      { type: 'tip', text: 'Faustregel: para schaut nach vorn (Ziel), por schaut zurück (Grund).' },
    ],
    [
      ['Este regalo es {{para}} ti.', 'für (Empfänger)', 'Dieses Geschenk ist für dich.'],
      ['Gracias {{por}} todo.', 'für (Grund)', 'Danke für alles.'],
      ['Estudio español {{para}} trabajar en México.', 'um zu', 'Ich lerne Spanisch, um in Mexiko zu arbeiten.'],
      ['Paseamos {{por}} el centro.', 'durch', 'Wir gehen durch das Zentrum spazieren.'],
      ['Necesito el informe {{para}} el viernes.', 'bis (Frist)', 'Ich brauche den Bericht bis Freitag.'],
      ['Lo compré {{por}} veinte euros.', 'für (Preis)', 'Ich habe es für zwanzig Euro gekauft.'],
      ['Trabajo {{por}} la mañana.', 'Tageszeit', 'Ich arbeite vormittags.'],
      ['El tren sale {{para}} Barcelona.', 'nach (Richtung)', 'Der Zug fährt nach Barcelona.'],
      ['No pude ir {{por}} la lluvia.', 'wegen', 'Wegen des Regens konnte ich nicht hingehen.'],
      ['{{Para}} mí, es la mejor película.', 'für (Meinung)', 'Für mich ist es der beste Film.'],
    ]
  ),

  lesson(
    'es-b1-pluscuamperfecto',
    8,
    'Plusquamperfekt: había hablado',
    'Was vorher schon passiert war.',
    [
      { type: 'text', text: 'Das Plusquamperfekt („hatte gemacht“) beschreibt, was vor einem anderen Ereignis in der Vergangenheit schon passiert war. Du bildest es mit haber im Imperfecto und dem Partizip.' },
      {
        type: 'table',
        head: ['Person', 'haber', 'Beispiel'],
        rows: [
          ['yo', 'había', 'había hablado'],
          ['tú', 'habías', 'habías comido'],
          ['él, ella, usted', 'había', 'había vivido'],
          ['nosotros', 'habíamos', 'habíamos hablado'],
          ['vosotros', 'habíais', 'habíais comido'],
          ['ellos, ellas, ustedes', 'habían', 'habían vivido'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Cuando llegué, el tren ya había salido.', 'Als ich ankam, war der Zug schon abgefahren.'],
          ['Nunca había visto el mar.', 'Ich hatte noch nie das Meer gesehen.'],
        ],
      },
      { type: 'tip', text: 'Die Partizipien sind dieselben wie beim Perfekt, auch die unregelmäßigen: hecho, visto, dicho, escrito, vuelto …' },
    ],
    [
      ['Cuando llegué, la clase ya {{había}} empezado.', 'haber · ella', 'Als ich ankam, hatte der Unterricht schon angefangen.'],
      ['Antes nunca {{había}} comido sushi.', 'haber · yo', 'Ich hatte vorher noch nie Sushi gegessen.'],
      ['¿{{Habías}} estado en Cuba antes?', 'haber · tú', 'Warst du vorher schon einmal in Kuba gewesen?'],
      ['Ya {{habíamos}} cenado cuando llamaste.', 'haber · nosotros', 'Wir hatten schon gegessen, als du angerufen hast.'],
      ['Ellos ya {{habían}} vendido la casa.', 'haber · ellos', 'Sie hatten das Haus schon verkauft.'],
      ['Me dijo que había {{perdido}} las llaves.', 'perder', 'Er sagte mir, er habe die Schlüssel verloren.'],
      ['No sabía que habías {{vuelto}}.', 'volver', 'Ich wusste nicht, dass du zurückgekommen warst.', 'volver → vuelto'],
      ['Cuando llegamos, ya habían {{hecho}} la comida.', 'hacer', 'Als wir ankamen, hatten sie das Essen schon gemacht.', 'hacer → hecho'],
      ['¿Ya {{habíais}} visto la película?', 'haber · vosotros', 'Hattet ihr den Film schon gesehen?'],
      ['Ella nunca había {{escrito}} un libro.', 'escribir', 'Sie hatte noch nie ein Buch geschrieben.', 'escribir → escrito'],
    ]
  ),
];
