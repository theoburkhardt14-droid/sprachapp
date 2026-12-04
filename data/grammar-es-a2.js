// Grammatik-Lektionen Spanisch A2, selbst geschrieben für diese App.
// Schreibweise: siehe grammar-lesson.js. IDs nie ändern.

import { makeLesson } from './grammar-lesson.js';

const lesson = makeLesson('A2');

export const A2_LESSONS = [
  lesson(
    'es-a2-perfecto',
    1,
    'Perfekt: he hablado',
    'Was du heute, diese Woche oder schon einmal gemacht hast.',
    [
      { type: 'text', text: 'Das Perfekt bildest du mit haber im Präsens und dem Partizip. Du benutzt es für einen Zeitraum, der noch nicht vorbei ist: hoy, esta semana, este año, alguna vez, todavía no.' },
      {
        type: 'table',
        head: ['Person', 'haber', 'Beispiel'],
        rows: [
          ['yo', 'he', 'he hablado'],
          ['tú', 'has', 'has comido'],
          ['él, ella, usted', 'ha', 'ha vivido'],
          ['nosotros', 'hemos', 'hemos hablado'],
          ['vosotros', 'habéis', 'habéis comido'],
          ['ellos, ellas, ustedes', 'han', 'han vivido'],
        ],
      },
      { type: 'text', text: 'Das Partizip: -ar wird zu -ado, -er und -ir werden zu -ido. Es ändert sich nie, egal wer handelt.' },
      { type: 'tip', text: 'Unregelmäßige Partizipien: hacer → hecho, decir → dicho, ver → visto, escribir → escrito, poner → puesto, volver → vuelto, abrir → abierto, romper → roto.' },
    ],
    [
      ['Hoy {{he}} comido mucho.', 'haber · yo', 'Heute habe ich viel gegessen.'],
      ['¿{{Has}} estado en México?', 'haber · tú', 'Warst du schon mal in Mexiko?'],
      ['Esta semana {{hemos}} trabajado mucho.', 'haber · nosotros', 'Diese Woche haben wir viel gearbeitet.'],
      ['Mis padres {{han}} viajado a Perú.', 'haber · ellos', 'Meine Eltern sind nach Peru gereist.'],
      ['Hoy he {{hablado}} con mi jefe.', 'hablar', 'Heute habe ich mit meinem Chef gesprochen.'],
      ['¿Habéis {{comido}} ya?', 'comer', 'Habt ihr schon gegessen?'],
      ['Todavía no he {{hecho}} los deberes.', 'hacer', 'Ich habe die Hausaufgaben noch nicht gemacht.', 'hacer hat das unregelmäßige Partizip hecho.'],
      ['¿Has {{visto}} la película?', 'ver', 'Hast du den Film gesehen?', 'ver → visto'],
      ['Este año hemos {{vuelto}} a Sevilla.', 'volver', 'Dieses Jahr sind wir nach Sevilla zurückgekehrt.', 'volver → vuelto'],
      ['Ella me ha {{escrito}} un correo.', 'escribir', 'Sie hat mir eine E-Mail geschrieben.', 'escribir → escrito'],
    ]
  ),

  lesson(
    'es-a2-indefinido',
    2,
    'Indefinido: regelmäßige Verben',
    'Abgeschlossene Ereignisse: ayer, el año pasado, en 2020.',
    [
      { type: 'text', text: 'Mit dem Indefinido erzählst du, was in einer abgeschlossenen Zeit passiert ist. Typische Zeitangaben: ayer, anoche, la semana pasada, el año pasado, en 2020.' },
      {
        type: 'table',
        head: ['Person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hablé', 'comí', 'viví'],
          ['tú', 'hablaste', 'comiste', 'viviste'],
          ['él, ella, usted', 'habló', 'comió', 'vivió'],
          ['nosotros', 'hablamos', 'comimos', 'vivimos'],
          ['vosotros', 'hablasteis', 'comisteis', 'vivisteis'],
          ['ellos, ellas, ustedes', 'hablaron', 'comieron', 'vivieron'],
        ],
      },
      { type: 'tip', text: 'Achte auf den Akzent: hablo (ich spreche) und habló (er sprach) sind verschiedene Formen. Die nosotros-Form von -ar- und -ir-Verben ist gleich wie im Präsens.' },
    ],
    [
      ['Ayer {{hablé}} con mi madre.', 'hablar · yo', 'Gestern habe ich mit meiner Mutter gesprochen.'],
      ['El año pasado {{viajamos}} a Chile.', 'viajar · nosotros', 'Letztes Jahr sind wir nach Chile gereist.'],
      ['¿{{Comiste}} paella en Valencia?', 'comer · tú', 'Hast du in Valencia Paella gegessen?'],
      ['Mi hermano {{vivió}} dos años en Londres.', 'vivir · él', 'Mein Bruder hat zwei Jahre in London gelebt.'],
      ['Ellos {{compraron}} un coche nuevo.', 'comprar · ellos', 'Sie haben ein neues Auto gekauft.'],
      ['La película {{empezó}} a las nueve.', 'empezar · ella', 'Der Film hat um neun angefangen.'],
      ['¿Vosotros {{bebisteis}} vino?', 'beber · vosotros', 'Habt ihr Wein getrunken?'],
      ['Anoche {{escribí}} una carta.', 'escribir · yo', 'Gestern Abend habe ich einen Brief geschrieben.'],
      ['En 2020 mi hermana {{terminó}} sus estudios.', 'terminar · ella', '2020 hat meine Schwester ihr Studium abgeschlossen.'],
      ['Mis amigos me {{ayudaron}} con la mudanza.', 'ayudar · ellos', 'Meine Freunde haben mir beim Umzug geholfen.'],
    ]
  ),

  lesson(
    'es-a2-indefinido-irregular',
    3,
    'Indefinido: unregelmäßige Verben',
    'fui, tuve, estuve, hice – die wichtigsten Ausnahmen.',
    [
      { type: 'text', text: 'Die häufigsten Verben sind im Indefinido unregelmäßig. Sie haben einen eigenen Stamm und keine Akzente.' },
      {
        type: 'table',
        head: ['Person', 'ser / ir', 'tener', 'estar', 'hacer'],
        rows: [
          ['yo', 'fui', 'tuve', 'estuve', 'hice'],
          ['tú', 'fuiste', 'tuviste', 'estuviste', 'hiciste'],
          ['él, ella, usted', 'fue', 'tuvo', 'estuvo', 'hizo'],
          ['nosotros', 'fuimos', 'tuvimos', 'estuvimos', 'hicimos'],
          ['vosotros', 'fuisteis', 'tuvisteis', 'estuvisteis', 'hicisteis'],
          ['ellos, ellas, ustedes', 'fueron', 'tuvieron', 'estuvieron', 'hicieron'],
        ],
      },
      { type: 'text', text: 'ser und ir haben im Indefinido dieselben Formen. Ob „war“ oder „ging“ gemeint ist, zeigt der Zusammenhang: Fui a Madrid (ich fuhr nach Madrid), fue fácil (es war leicht).' },
      { type: 'tip', text: 'Weitere wichtige Formen: poder → pude, poner → puse, venir → vine, decir → dije, querer → quise, saber → supe.' },
    ],
    [
      ['Ayer {{fui}} al cine.', 'ir · yo', 'Gestern bin ich ins Kino gegangen.'],
      ['La fiesta {{fue}} muy divertida.', 'ser · ella', 'Die Party war sehr lustig.'],
      ['El verano pasado {{estuvimos}} en Mallorca.', 'estar · nosotros', 'Letzten Sommer waren wir auf Mallorca.'],
      ['¿Qué {{hiciste}} el fin de semana?', 'hacer · tú', 'Was hast du am Wochenende gemacht?'],
      ['El lunes {{tuve}} un examen.', 'tener · yo', 'Am Montag hatte ich eine Prüfung.'],
      ['Ella {{hizo}} una tarta de chocolate.', 'hacer · ella', 'Sie hat einen Schokoladenkuchen gebacken.', 'hizo mit z, damit die Aussprache gleich bleibt.'],
      ['Mis padres {{fueron}} a Roma en 2019.', 'ir · ellos', 'Meine Eltern sind 2019 nach Rom gefahren.'],
      ['No {{pude}} dormir anoche.', 'poder · yo', 'Ich konnte letzte Nacht nicht schlafen.'],
      ['¿Por qué no {{vinisteis}} a la fiesta?', 'venir · vosotros', 'Warum seid ihr nicht zur Party gekommen?'],
      ['Él me {{dijo}} la verdad.', 'decir · él', 'Er hat mir die Wahrheit gesagt.'],
    ]
  ),

  lesson(
    'es-a2-imperfecto',
    4,
    'Imperfecto: wie es früher war',
    'Gewohnheiten, Zustände und Beschreibungen in der Vergangenheit.',
    [
      { type: 'text', text: 'Das Imperfecto beschreibt, wie etwas früher war: Gewohnheiten, Zustände und den Hintergrund einer Geschichte. Typisch sind antes, de niño, siempre und todos los días.' },
      {
        type: 'table',
        head: ['Person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hablaba', 'comía', 'vivía'],
          ['tú', 'hablabas', 'comías', 'vivías'],
          ['él, ella, usted', 'hablaba', 'comía', 'vivía'],
          ['nosotros', 'hablábamos', 'comíamos', 'vivíamos'],
          ['vosotros', 'hablabais', 'comíais', 'vivíais'],
          ['ellos, ellas, ustedes', 'hablaban', 'comían', 'vivían'],
        ],
      },
      { type: 'text', text: 'Nur drei Verben sind unregelmäßig: ser → era, ir → iba, ver → veía.' },
      { type: 'tip', text: 'yo und él/ella haben dieselbe Form (hablaba). Wenn unklar ist, wer gemeint ist, sag das Pronomen dazu.' },
    ],
    [
      ['De niño {{jugaba}} al fútbol todos los días.', 'jugar · yo', 'Als Kind habe ich jeden Tag Fußball gespielt.'],
      ['Antes {{vivíamos}} en un pueblo.', 'vivir · nosotros', 'Früher haben wir in einem Dorf gewohnt.'],
      ['Mi abuela siempre {{cocinaba}} los domingos.', 'cocinar · ella', 'Meine Oma hat sonntags immer gekocht.'],
      ['Cuando era pequeña, {{tenía}} un gato.', 'tener · yo', 'Als ich klein war, hatte ich eine Katze.'],
      ['La casa {{era}} muy grande.', 'ser · ella', 'Das Haus war sehr groß.', 'ser ist unregelmäßig: era.'],
      ['Todos los veranos {{íbamos}} a la playa.', 'ir · nosotros', 'Jeden Sommer sind wir an den Strand gefahren.', 'ir ist unregelmäßig: iba, íbamos.'],
      ['¿Qué {{hacías}} los fines de semana?', 'hacer · tú', 'Was hast du früher am Wochenende gemacht?'],
      ['Mis amigos {{veían}} la tele por la tarde.', 'ver · ellos', 'Meine Freunde haben nachmittags ferngesehen.', 'ver ist unregelmäßig: veía.'],
      ['En enero {{hacía}} mucho frío.', 'hacer (Wetter)', 'Im Januar war es sehr kalt.'],
      ['Antes no me {{gustaba}} la verdura.', 'gustar', 'Früher mochte ich kein Gemüse.'],
    ]
  ),

  lesson(
    'es-a2-indefinido-imperfecto',
    5,
    'Indefinido oder Imperfecto?',
    'Hintergrund oder Ereignis – so erzählst du eine Geschichte.',
    [
      { type: 'text', text: 'In einer Erzählung arbeiten beide Zeiten zusammen. Das Imperfecto malt den Hintergrund, das Indefinido erzählt, was passiert ist.' },
      {
        type: 'table',
        head: ['Imperfecto', 'Indefinido'],
        rows: [
          ['Hintergrund, Zustand, Beschreibung', 'einzelnes, abgeschlossenes Ereignis'],
          ['Gewohnheit (siempre, todos los días)', 'einmalig (ayer, una vez, de repente)'],
          ['Handlung läuft gerade', 'Handlung, die dazwischenkommt'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Llovía cuando salí de casa.', 'Es regnete, als ich aus dem Haus ging.'],
          ['Estaba en la ducha y sonó el teléfono.', 'Ich war unter der Dusche, und das Telefon klingelte.'],
          ['De niño iba a la playa. Un día vi un delfín.', 'Als Kind ging ich oft an den Strand. Eines Tages sah ich einen Delfin.'],
        ],
      },
      { type: 'tip', text: 'Frag dich: Ist es Hintergrund (Imperfecto) oder ein Ereignis, das die Geschichte weiterbringt (Indefinido)?' },
    ],
    [
      ['{{Hacía}} sol cuando llegamos a la playa.', 'hacer', 'Es war sonnig, als wir am Strand ankamen.', 'Hintergrund (Wetter) → Imperfecto.'],
      ['Ayer {{conocí}} a tu hermano.', 'conocer · yo', 'Gestern habe ich deinen Bruder kennengelernt.', 'Einmaliges Ereignis mit ayer → Indefinido.'],
      ['Cuando {{era}} niño, vivía en Bilbao.', 'ser · yo', 'Als ich ein Kind war, wohnte ich in Bilbao.', 'Zustand in der Vergangenheit → Imperfecto.'],
      ['Leía un libro cuando {{sonó}} el teléfono.', 'sonar', 'Ich las ein Buch, als das Telefon klingelte.', 'Die Handlung kommt dazwischen → Indefinido.'],
      ['Todos los días {{tomaba}} el autobús.', 'tomar · yo', 'Jeden Tag nahm ich den Bus.', 'Gewohnheit → Imperfecto.'],
      ['El sábado pasado {{fuimos}} a un concierto.', 'ir · nosotros', 'Letzten Samstag sind wir auf ein Konzert gegangen.', 'Einmalig mit Zeitangabe → Indefinido.'],
      ['Mientras yo {{cocinaba}}, ella leía.', 'cocinar · yo', 'Während ich kochte, las sie.', 'Zwei Handlungen laufen gleichzeitig → beide Imperfecto.'],
      ['De repente {{empezó}} a llover.', 'empezar', 'Plötzlich fing es an zu regnen.', 'de repente (plötzlich) → Indefinido.'],
      ['La casa {{tenía}} un jardín precioso.', 'tener', 'Das Haus hatte einen wunderschönen Garten.', 'Beschreibung → Imperfecto.'],
      ['En 2018 {{terminé}} el colegio.', 'terminar · yo', '2018 bin ich mit der Schule fertig geworden.', 'Abgeschlossen, mit Jahreszahl → Indefinido.'],
    ]
  ),

  lesson(
    'es-a2-objeto-directo',
    6,
    'Pronomen: lo, la, los, las',
    'Wen oder was? So ersetzt du das direkte Objekt.',
    [
      { type: 'text', text: 'Das direkte Objekt (wen oder was?) kannst du durch ein Pronomen ersetzen. Es steht direkt vor dem konjugierten Verb.' },
      {
        type: 'table',
        head: ['', 'männlich', 'weiblich'],
        rows: [
          ['Singular', 'lo', 'la'],
          ['Plural', 'los', 'las'],
        ],
      },
      { type: 'text', text: 'Für Personen gibt es außerdem me (mich), te (dich), nos (uns) und os (euch).' },
      {
        type: 'examples',
        items: [
          ['¿Tienes el libro? – Sí, lo tengo.', 'Hast du das Buch? – Ja, ich habe es.'],
          ['Compro las manzanas. → Las compro.', 'Ich kaufe die Äpfel. → Ich kaufe sie.'],
        ],
      },
      { type: 'tip', text: 'Beim Infinitiv kann das Pronomen auch angehängt werden: Lo voy a comprar = Voy a comprarlo. Richte dich nach dem spanischen Geschlecht: la película → la, auch wenn es auf Deutsch „ihn“ heißt.' },
    ],
    [
      ['¿Dónde está el libro? – No {{lo}} encuentro.', 'el libro', 'Wo ist das Buch? – Ich finde es nicht.'],
      ['¿Conoces a María? – Sí, {{la}} conozco.', 'María', 'Kennst du María? – Ja, ich kenne sie.'],
      ['¿Tienes los billetes? – Sí, {{los}} tengo.', 'los billetes', 'Hast du die Tickets? – Ja, ich habe sie.'],
      ['¿Y las gafas? – No {{las}} veo.', 'las gafas', 'Und die Brille? – Ich sehe sie nicht.'],
      ['¿Me llamas mañana? – Sí, {{te}} llamo.', 'dich', 'Rufst du mich morgen an? – Ja, ich rufe dich an.'],
      ['Nuestros padres {{nos}} visitan en mayo.', 'uns', 'Unsere Eltern besuchen uns im Mai.'],
      ['¿Quién compra el pan? – Yo {{lo}} compro.', 'el pan', 'Wer kauft das Brot? – Ich kaufe es.'],
      ['La película es buena. ¿{{La}} has visto?', 'la película', 'Der Film ist gut. Hast du ihn gesehen?', 'película ist weiblich, deshalb la.'],
      ['El regalo… voy a comprar{{lo}} mañana.', 'el regalo', 'Das Geschenk … ich kaufe es morgen.', 'Beim Infinitiv wird das Pronomen angehängt.'],
      ['¿{{Os}} ayudo con las maletas?', 'euch', 'Soll ich euch mit den Koffern helfen?'],
    ]
  ),

  lesson(
    'es-a2-objeto-indirecto',
    7,
    'Pronomen: le, les und se lo',
    'Wem? Das indirekte Objekt und die Kombination se lo.',
    [
      { type: 'text', text: 'Das indirekte Objekt (wem?) wird durch diese Pronomen ersetzt. Auch sie stehen vor dem konjugierten Verb.' },
      {
        type: 'table',
        head: ['Person', 'wem?'],
        rows: [
          ['yo', 'me'],
          ['tú', 'te'],
          ['él, ella, usted', 'le'],
          ['nosotros', 'nos'],
          ['vosotros', 'os'],
          ['ellos, ellas, ustedes', 'les'],
        ],
      },
      { type: 'text', text: 'Oft steht das Pronomen zusätzlich zum Namen. Das ist kein Fehler, sondern normal: Le doy el libro a Juan.' },
      { type: 'tip', text: 'Treffen le oder les auf lo, la, los oder las, wird le/les zu se: Le doy el libro → Se lo doy.' },
    ],
    [
      ['{{Le}} doy un regalo a mi madre.', 'a mi madre', 'Ich gebe meiner Mutter ein Geschenk.'],
      ['¿{{Me}} pasas la sal?', 'mir', 'Reichst du mir das Salz?'],
      ['{{Les}} escribo a mis abuelos cada mes.', 'a mis abuelos', 'Ich schreibe meinen Großeltern jeden Monat.'],
      ['El profesor {{nos}} explica la gramática.', 'uns', 'Der Lehrer erklärt uns die Grammatik.'],
      ['¿{{Te}} gusta el chocolate?', 'dir', 'Magst du Schokolade?'],
      ['¿{{Os}} han dado las notas?', 'euch', 'Hat man euch die Noten gegeben?'],
      ['¿Le das el libro a Juan? – Sí, {{se}} lo doy.', 'le + lo', 'Gibst du Juan das Buch? – Ja, ich gebe es ihm.', 'le + lo wird zu se lo.'],
      ['¿Les mandas las fotos? – Sí, se {{las}} mando.', 'las fotos', 'Schickst du ihnen die Fotos? – Ja, ich schicke sie ihnen.'],
      ['A Pedro {{le}} duele la cabeza.', 'a Pedro', 'Pedro hat Kopfschmerzen.'],
      ['¿Qué {{les}} compramos a los niños?', 'a los niños', 'Was kaufen wir den Kindern?'],
    ]
  ),

  lesson(
    'es-a2-comparativos',
    8,
    'Vergleiche: más, menos, tan',
    'größer als, so groß wie, am größten.',
    [
      {
        type: 'table',
        head: ['Bedeutung', 'Form', 'Beispiel'],
        rows: [
          ['mehr … als', 'más … que', 'Madrid es más grande que Toledo.'],
          ['weniger … als', 'menos … que', 'El tren es menos caro que el avión.'],
          ['so … wie', 'tan … como', 'Ana es tan alta como Luis.'],
          ['der/die/das …ste', 'el/la más …', 'Es la ciudad más bonita.'],
        ],
      },
      { type: 'text', text: 'Einige Formen sind unregelmäßig: bueno → mejor, malo → peor, beim Alter: mayor (älter) und menor (jünger).' },
      { type: 'tip', text: 'Bei Nomen heißt es tanto, tanta, tantos oder tantas … como: Tengo tantos libros como tú.' },
    ],
    [
      ['Madrid es {{más}} grande que Sevilla.', 'mehr', 'Madrid ist größer als Sevilla.'],
      ['El tren es más rápido {{que}} el autobús.', 'als', 'Der Zug ist schneller als der Bus.'],
      ['Mi hermano es {{tan}} alto como yo.', 'so', 'Mein Bruder ist so groß wie ich.'],
      ['Este café es {{mejor}} que el otro.', 'bueno', 'Dieser Kaffee ist besser als der andere.', 'bueno → mejor (nicht „más bueno“).'],
      ['Hoy hace {{menos}} calor que ayer.', 'weniger', 'Heute ist es weniger heiß als gestern.'],
      ['Es el restaurante {{más}} caro de la ciudad.', 'am …sten', 'Es ist das teuerste Restaurant der Stadt.'],
      ['Mi hermana es {{mayor}} que yo.', 'älter', 'Meine Schwester ist älter als ich.'],
      ['El tiempo hoy es {{peor}} que ayer.', 'malo', 'Das Wetter ist heute schlechter als gestern.'],
      ['Ana es tan simpática {{como}} su madre.', 'wie', 'Ana ist so nett wie ihre Mutter.'],
      ['Tengo {{tantos}} amigos como tú.', 'so viele', 'Ich habe so viele Freunde wie du.', 'Bei Nomen: tanto, tanta, tantos, tantas.'],
    ]
  ),
];
