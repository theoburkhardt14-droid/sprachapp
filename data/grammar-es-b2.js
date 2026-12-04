// Grammatik-Lektionen Spanisch B2, selbst geschrieben für diese App.
// Schreibweise: siehe grammar-lesson.js. IDs nie ändern.
// Beim Subjuntivo Imperfecto gelten beide Formen (-ra und -se) als richtig.

import { makeLesson } from './grammar-lesson.js';

const lesson = makeLesson('B2');

export const B2_LESSONS = [
  lesson(
    'es-b2-imperfecto-subjuntivo',
    1,
    'Subjuntivo der Vergangenheit: hablara',
    'Quería que vinieras – Wünsche und Gefühle in der Vergangenheit.',
    [
      { type: 'text', text: 'Den Subjuntivo der Vergangenheit bildest du aus der ellos-Form des Indefinido: hablaron → -ron weg → habla- + Endung. Das klappt auch bei unregelmäßigen Verben: tuvieron → tuviera, fueron → fuera.' },
      {
        type: 'table',
        head: ['Person', 'hablar', 'tener', 'ser / ir'],
        rows: [
          ['yo', 'hablara', 'tuviera', 'fuera'],
          ['tú', 'hablaras', 'tuvieras', 'fueras'],
          ['él, ella, usted', 'hablara', 'tuviera', 'fuera'],
          ['nosotros', 'habláramos', 'tuviéramos', 'fuéramos'],
          ['vosotros', 'hablarais', 'tuvierais', 'fuerais'],
          ['ellos, ellas, ustedes', 'hablaran', 'tuvieran', 'fueran'],
        ],
      },
      { type: 'text', text: 'Du brauchst ihn, wenn der Auslöser in der Vergangenheit oder im Konditional steht: Quería que vinieras. Me gustaría que me llamaras.' },
      { type: 'tip', text: 'Es gibt auch Formen auf -se (hablase, tuviese). Sie bedeuten dasselbe und sind in Spanien häufig. Die App akzeptiert beide.' },
    ],
    [
      ['Quería que {{vinieras|vinieses}} a la fiesta.', 'venir · tú', 'Ich wollte, dass du zur Party kommst.', 'vinieron → viniera'],
      ['Me gustaría que me {{llamaras|llamases}} más.', 'llamar · tú', 'Ich hätte gern, dass du mich öfter anrufst.'],
      ['Mis padres querían que {{estudiara|estudiase}} medicina.', 'estudiar · yo', 'Meine Eltern wollten, dass ich Medizin studiere.'],
      ['Ojalá {{tuviera|tuviese}} más tiempo.', 'tener · yo', 'Wenn ich doch nur mehr Zeit hätte.', 'ojalá + Subjuntivo der Vergangenheit = Wunsch, der kaum in Erfüllung geht.'],
      ['El profesor nos pidió que {{habláramos|hablásemos}} en español.', 'hablar · nosotros', 'Der Lehrer bat uns, Spanisch zu sprechen.', 'Die nosotros-Form hat einen Akzent.'],
      ['No creía que {{fuera|fuese}} tan difícil.', 'ser', 'Ich hätte nicht gedacht, dass es so schwer ist.'],
      ['Era importante que {{llegaran|llegasen}} a tiempo.', 'llegar · ellos', 'Es war wichtig, dass sie rechtzeitig ankamen.'],
      ['Me alegró que {{pudierais|pudieseis}} venir.', 'poder · vosotros', 'Es hat mich gefreut, dass ihr kommen konntet.', 'pudieron → pudiera'],
      ['Te lo dije para que lo {{supieras|supieses}}.', 'saber · tú', 'Ich habe es dir gesagt, damit du es weißt.', 'supieron → supiera'],
      ['Le pedí que {{hiciera|hiciese}} la cena.', 'hacer · él', 'Ich bat ihn, das Abendessen zu machen.', 'hicieron → hiciera'],
    ]
  ),

  lesson(
    'es-b2-condicionales',
    2,
    'Bedingungssätze mit si',
    'Si tuviera dinero, viajaría – real, unwahrscheinlich, unmöglich.',
    [
      {
        type: 'table',
        head: ['Art', 'Nebensatz mit si', 'Hauptsatz', 'Beispiel'],
        rows: [
          ['real', 'Präsens', 'Präsens, Futur oder Imperativ', 'Si llueve, me quedo en casa.'],
          ['unwahrscheinlich', 'Subjuntivo Imperfecto', 'Konditional', 'Si tuviera dinero, viajaría.'],
          ['unmöglich (vorbei)', 'hubiera + Partizip', 'habría + Partizip', 'Si hubiera estudiado, habría aprobado.'],
        ],
      },
      { type: 'text', text: 'Nach si steht nie Futur oder Konditional. Also nicht „si tendría“, sondern „si tuviera“.' },
      { type: 'tip', text: 'hubiera ist der Subjuntivo der Vergangenheit von haber: hubiera, hubieras, hubiera, hubiéramos, hubierais, hubieran. habría ist das Konditional: habría, habrías, habría …' },
    ],
    [
      ['Si {{llueve}}, nos quedamos en casa.', 'llover · real', 'Wenn es regnet, bleiben wir zu Hause.', 'Reale Bedingung → Präsens.'],
      ['Si {{tuviera|tuviese}} dinero, viajaría por el mundo.', 'tener · yo', 'Wenn ich Geld hätte, würde ich um die Welt reisen.'],
      ['Si fuera rico, {{compraría}} una casa en la playa.', 'comprar · yo', 'Wenn ich reich wäre, würde ich ein Haus am Strand kaufen.', 'Hauptsatz → Konditional.'],
      ['Si {{hubiera|hubiese}} estudiado, habría aprobado.', 'haber · yo', 'Wenn ich gelernt hätte, hätte ich bestanden.'],
      ['Si hubieras venido, te {{habrías}} divertido.', 'haber · tú · Hauptsatz', 'Wenn du gekommen wärst, hättest du dich amüsiert.'],
      ['Si {{vienes}} mañana, te enseño la ciudad.', 'venir · tú · real', 'Wenn du morgen kommst, zeige ich dir die Stadt.'],
      ['¿Qué harías si {{ganaras|ganases}} la lotería?', 'ganar · tú', 'Was würdest du tun, wenn du im Lotto gewinnen würdest?'],
      ['Si {{pudiera|pudiese}}, te ayudaría.', 'poder · yo', 'Wenn ich könnte, würde ich dir helfen.'],
      ['Si tienes tiempo, {{llámame}}.', 'llamar + mich · Imperativ', 'Wenn du Zeit hast, ruf mich an.'],
      ['Si lo {{hubiera|hubiese}} sabido, no habría venido.', 'haber · yo', 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.'],
    ]
  ),

  lesson(
    'es-b2-temporales',
    3,
    'cuando + Subjuntivo',
    'Cuando llegues, llámame – Zeitangaben für die Zukunft.',
    [
      { type: 'text', text: 'Nach cuando, en cuanto (sobald), hasta que (bis) und después de que (nachdem) steht der Subjuntivo, wenn es um die Zukunft geht. Geht es um Gewohnheiten oder Vergangenes, steht der Indikativ.' },
      {
        type: 'table',
        head: ['Zukunft → Subjuntivo', 'Gewohnheit oder Vergangenheit → Indikativ'],
        rows: [
          ['Cuando llegues, llámame.', 'Cuando llego, siempre te llamo.'],
          ['En cuanto termine, salgo.', 'En cuanto terminé, salí.'],
          ['Espera hasta que vuelva.', 'Esperé hasta que volvió.'],
        ],
      },
      { type: 'tip', text: 'antes de que (bevor) steht immer mit Subjuntivo, auch in der Vergangenheit: Salí antes de que llegara.' },
    ],
    [
      ['Cuando {{llegues}} a casa, escríbeme.', 'llegar · tú', 'Wenn du zu Hause ankommst, schreib mir.', 'Zukunft → Subjuntivo.'],
      ['Cuando {{llego}} a casa, siempre ceno.', 'llegar · yo · Gewohnheit', 'Wenn ich nach Hause komme, esse ich immer zu Abend.', 'Gewohnheit → Indikativ.'],
      ['En cuanto {{termine}} el trabajo, me voy.', 'terminar · yo', 'Sobald ich mit der Arbeit fertig bin, gehe ich.'],
      ['Esperaremos hasta que {{vuelvas}}.', 'volver · tú', 'Wir warten, bis du zurückkommst.', 'vuelvo → vuelva'],
      ['Llámame antes de que {{salgas}}.', 'salir · tú', 'Ruf mich an, bevor du losgehst.', 'antes de que → immer Subjuntivo.'],
      ['Cuando {{era}} joven, vivía en París.', 'ser · yo · Vergangenheit', 'Als ich jung war, lebte ich in Paris.', 'Vergangenheit → Indikativ.'],
      ['Cuando {{tenga}} tiempo, leeré el libro.', 'tener · yo', 'Wenn ich Zeit habe, werde ich das Buch lesen.'],
      ['Después de que {{terminen}} las clases, vamos a la playa.', 'terminar · ellas', 'Nachdem der Unterricht vorbei ist, gehen wir an den Strand.'],
      ['Salí antes de que {{empezara|empezase}} a llover.', 'empezar · Vergangenheit', 'Ich ging los, bevor es anfing zu regnen.', 'antes de que in der Vergangenheit → Subjuntivo Imperfecto.'],
      ['Te lo diré cuando lo {{sepa}}.', 'saber · yo', 'Ich sage es dir, wenn ich es weiß.', 'saber → sepa'],
    ]
  ),

  lesson(
    'es-b2-aunque',
    4,
    'aunque: obwohl oder auch wenn?',
    'Aunque llueve oder aunque llueva – der Unterschied.',
    [
      { type: 'text', text: 'aunque bedeutet „obwohl“ oder „auch wenn“. Mit Indikativ ist die Aussage eine Tatsache. Mit Subjuntivo ist sie nur möglich oder für dich unwichtig.' },
      {
        type: 'table',
        head: ['aunque + Indikativ', 'aunque + Subjuntivo'],
        rows: [
          ['Aunque llueve, salgo. (Es regnet wirklich.)', 'Aunque llueva, saldré. (Vielleicht regnet es – egal.)'],
          ['Tatsache, neue Information', 'Möglichkeit oder schon bekannte Information'],
        ],
      },
      { type: 'text', text: 'Ähnliche Ausdrücke: a pesar de que (obwohl), por mucho que (so sehr auch, immer mit Subjuntivo), aun así (trotzdem).' },
      { type: 'tip', text: 'Unerfüllbar: Aunque tuviera dinero, no lo compraría (selbst wenn ich Geld hätte, würde ich es nicht kaufen).' },
    ],
    [
      ['Aunque {{llueve}}, vamos a salir.', 'llover · Tatsache', 'Obwohl es regnet, gehen wir raus.', 'Es regnet wirklich → Indikativ.'],
      ['Aunque {{llueva}} mañana, iremos a la playa.', 'llover · Möglichkeit', 'Auch wenn es morgen regnet, gehen wir an den Strand.', 'Möglichkeit → Subjuntivo.'],
      ['Por mucho que {{estudies}}, no lo aprenderás todo.', 'estudiar · tú', 'So viel du auch lernst, du wirst nicht alles lernen.', 'por mucho que → Subjuntivo.'],
      ['Aunque {{estaba}} cansado, terminé el trabajo.', 'estar · yo · Tatsache', 'Obwohl ich müde war, habe ich die Arbeit beendet.'],
      ['A pesar de que {{es}} caro, lo compro.', 'ser · Tatsache', 'Obwohl es teuer ist, kaufe ich es.'],
      ['Aunque me lo {{pidas}}, no voy a ir.', 'pedir · tú', 'Auch wenn du mich darum bittest, gehe ich nicht hin.', 'pido → pida'],
      ['Aunque {{tuviera|tuviese}} tiempo, no iría.', 'tener · yo', 'Selbst wenn ich Zeit hätte, würde ich nicht hingehen.'],
      ['Es difícil; {{aun así}}, lo intentaré.', 'trotzdem', 'Es ist schwer; trotzdem werde ich es versuchen.'],
      ['Aunque {{sea}} tarde, llámame.', 'ser · Möglichkeit', 'Auch wenn es spät ist, ruf mich an.'],
      ['Aunque no {{tengo}} hambre, comeré algo.', 'tener · yo · Tatsache', 'Obwohl ich keinen Hunger habe, esse ich etwas.'],
    ]
  ),

  lesson(
    'es-b2-finales',
    5,
    'para que, sin que, a no ser que',
    'Ziele und Bedingungen – immer mit Subjuntivo.',
    [
      { type: 'text', text: 'Nach diesen Ausdrücken steht immer der Subjuntivo:' },
      {
        type: 'table',
        head: ['Ausdruck', 'Bedeutung', 'Beispiel'],
        rows: [
          ['para que', 'damit', 'Te lo explico para que lo entiendas.'],
          ['sin que', 'ohne dass', 'Salió sin que lo viéramos.'],
          ['a no ser que', 'es sei denn', 'Iré, a no ser que llueva.'],
          ['con tal de que', 'vorausgesetzt, dass', 'Te ayudo con tal de que me invites.'],
        ],
      },
      { type: 'text', text: 'Geht es um dieselbe Person, nimmst du den Infinitiv: Estudio para aprender. Aber: Estudio para que mis padres estén contentos.' },
      { type: 'tip', text: 'In der Vergangenheit folgt der Subjuntivo Imperfecto: Te lo expliqué para que lo entendieras.' },
    ],
    [
      ['Te lo explico para que lo {{entiendas}}.', 'entender · tú', 'Ich erkläre es dir, damit du es verstehst.', 'entiendo → entienda'],
      ['Habla más alto para que te {{oigan}}.', 'oír · ellos', 'Sprich lauter, damit sie dich hören.', 'oigo → oiga'],
      ['Salió sin que nadie lo {{viera|viese}}.', 'ver · Vergangenheit', 'Er ging, ohne dass ihn jemand sah.'],
      ['Iré a la fiesta, a no ser que {{llueva}}.', 'llover', 'Ich gehe zur Party, es sei denn, es regnet.'],
      ['Te presto el coche con tal de que {{conduzcas}} con cuidado.', 'conducir · tú', 'Ich leihe dir das Auto, vorausgesetzt, du fährst vorsichtig.', 'conduzco → conduzca'],
      ['Estudio español para {{trabajar}} en Chile.', 'trabajar · gleiche Person', 'Ich lerne Spanisch, um in Chile zu arbeiten.', 'Dieselbe Person → Infinitiv.'],
      ['Te lo dije para que {{estuvieras|estuvieses}} preparado.', 'estar · tú · Vergangenheit', 'Ich habe es dir gesagt, damit du vorbereitet bist.'],
      ['Cierra la puerta para que no {{entre}} el frío.', 'entrar', 'Mach die Tür zu, damit die Kälte nicht hereinkommt.'],
      ['No puedo hacerlo sin que me {{ayudes}}.', 'ayudar · tú', 'Ich kann es nicht machen, ohne dass du mir hilfst.'],
      ['Lo hice para que {{fuerais|fueseis}} felices.', 'ser · vosotros', 'Ich habe es getan, damit ihr glücklich seid.'],
    ]
  ),

  lesson(
    'es-b2-relativos',
    6,
    'Relativsätze: que, donde, lo que',
    'Busco un piso que tenga terraza – auch mit Subjuntivo.',
    [
      { type: 'text', text: 'Relativsätze verbinden zwei Aussagen. Das häufigste Relativpronomen ist que (der, die, das).' },
      {
        type: 'table',
        head: ['Pronomen', 'Verwendung', 'Beispiel'],
        rows: [
          ['que', 'Personen und Sachen', 'El libro que leo es bueno.'],
          ['quien / quienes', 'Personen nach Präposition', 'La chica con quien hablé es médica.'],
          ['donde', 'Ort', 'La ciudad donde vivo es pequeña.'],
          ['lo que', 'das, was', 'No entiendo lo que dices.'],
          ['el que / la que', 'nach Präposition', 'La casa en la que vivo es vieja.'],
        ],
      },
      { type: 'text', text: 'Subjuntivo im Relativsatz: wenn das Gesuchte unbekannt ist oder es vielleicht gar nicht gibt. Busco un piso que tenga terraza (irgendeine Wohnung). Aber: Vivo en un piso que tiene terraza (diese Wohnung gibt es).' },
      { type: 'tip', text: 'Auch nach no hay nadie que und no conozco a nadie que steht der Subjuntivo: No hay nadie que lo sepa.' },
    ],
    [
      ['El libro {{que}} me regalaste es genial.', 'Relativpronomen', 'Das Buch, das du mir geschenkt hast, ist toll.'],
      ['No entiendo {{lo que}} dices.', 'das, was', 'Ich verstehe nicht, was du sagst.'],
      ['La ciudad {{donde}} nací es muy pequeña.', 'Ort', 'Die Stadt, in der ich geboren bin, ist sehr klein.'],
      ['La chica con {{quien|la que}} hablé es médica.', 'Person nach Präposition', 'Das Mädchen, mit dem ich gesprochen habe, ist Ärztin.'],
      ['Busco un piso que {{tenga}} terraza.', 'tener · unbekannt', 'Ich suche eine Wohnung, die eine Terrasse hat.', 'Irgendeine Wohnung → Subjuntivo.'],
      ['Vivo en un piso que {{tiene}} terraza.', 'tener · bekannt', 'Ich wohne in einer Wohnung, die eine Terrasse hat.', 'Die Wohnung gibt es → Indikativ.'],
      ['No conozco a nadie que {{hable}} chino.', 'hablar', 'Ich kenne niemanden, der Chinesisch spricht.', 'no … nadie que → Subjuntivo.'],
      ['¿Hay alguien que {{sepa}} la respuesta?', 'saber', 'Weiß jemand die Antwort?', 'Unklar, ob es jemanden gibt → Subjuntivo.'],
      ['La empresa en {{la que|la cual}} trabajo es alemana.', 'nach Präposition · empresa', 'Die Firma, in der ich arbeite, ist deutsch.', 'empresa ist weiblich → la que.'],
      ['Haz {{lo que}} quieras.', 'das, was', 'Mach, was du willst.'],
    ]
  ),

  lesson(
    'es-b2-estilo-indirecto',
    7,
    'Indirekte Rede',
    'Dijo que vendría – wiedergeben, was jemand gesagt hat.',
    [
      { type: 'text', text: 'In der indirekten Rede gibst du wieder, was jemand gesagt hat. Steht das einleitende Verb in der Vergangenheit (dijo que …), verschieben sich die Zeiten.' },
      {
        type: 'table',
        head: ['direkt', 'indirekt (dijo que …)'],
        rows: [
          ['Präsens: „Estoy cansado.“', 'Imperfecto: estaba cansado'],
          ['Perfekt oder Indefinido: „He terminado.“', 'Plusquamperfekt: había terminado'],
          ['Futur: „Vendré.“', 'Konditional: vendría'],
          ['Imperativ: „¡Ven!“', 'Subjuntivo Imperfecto: que viniera'],
        ],
      },
      { type: 'text', text: 'Auch Orts- und Zeitangaben ändern sich: hoy → aquel día, mañana → al día siguiente, aquí → allí.' },
      { type: 'tip', text: 'Steht das einleitende Verb im Präsens (dice que …), bleiben die Zeiten gleich: Dice que está cansado.' },
    ],
    [
      ['„Estoy cansado.“ → Dijo que {{estaba}} cansado.', 'estar', 'Er sagte, er sei müde.', 'Präsens → Imperfecto.'],
      ['„Vendré mañana.“ → Dijo que {{vendría}} al día siguiente.', 'venir', 'Er sagte, er würde am nächsten Tag kommen.', 'Futur → Konditional.'],
      ['„He terminado.“ → Dijo que {{había}} terminado.', 'haber', 'Sie sagte, sie sei fertig.', 'Perfekt → Plusquamperfekt.'],
      ['„¡Ven!“ → Me pidió que {{viniera|viniese}}.', 'venir', 'Er bat mich zu kommen.', 'Imperativ → Subjuntivo Imperfecto.'],
      ['„Tengo hambre.“ → Dice que {{tiene}} hambre.', 'tener · dice que', 'Er sagt, er habe Hunger.', 'Einleitung im Präsens → keine Verschiebung.'],
      ['„Compré pan.“ → Dijo que {{había}} comprado pan.', 'haber', 'Sie sagte, sie habe Brot gekauft.', 'Indefinido → Plusquamperfekt.'],
      ['„No hagas ruido.“ → Me dijo que no {{hiciera|hiciese}} ruido.', 'hacer', 'Er sagte mir, ich solle keinen Lärm machen.'],
      ['„Vivimos aquí.“ → Dijeron que vivían {{allí}}.', 'aquí →', 'Sie sagten, sie wohnten dort.', 'aquí → allí'],
      ['„¿Tienes tiempo?“ → Me preguntó {{si}} tenía tiempo.', 'ob', 'Er fragte mich, ob ich Zeit habe.', 'Ja-Nein-Frage → si.'],
      ['„Podré ayudarte.“ → Dijo que {{podría}} ayudarme.', 'poder', 'Er sagte, er könne mir helfen.', 'Futur → Konditional.'],
    ]
  ),

  lesson(
    'es-b2-perifrasis',
    8,
    'Verbverbindungen: acabar de, seguir, llevar',
    'Gerade getan, immer noch, seit – so beschreibst du den Verlauf.',
    [
      { type: 'text', text: 'Verbverbindungen (Periphrasen) bestehen aus einem Hilfsverb und einem Infinitiv oder Gerundium. Sie zeigen, wie eine Handlung verläuft.' },
      {
        type: 'table',
        head: ['Form', 'Bedeutung', 'Beispiel'],
        rows: [
          ['acabar de + Infinitiv', 'gerade eben getan haben', 'Acabo de llegar.'],
          ['volver a + Infinitiv', 'wieder tun', 'Volvió a llamar.'],
          ['dejar de + Infinitiv', 'aufhören', 'Dejé de fumar.'],
          ['seguir + Gerundium', 'immer noch tun', 'Sigo viviendo aquí.'],
          ['llevar + Zeit + Gerundium', 'seit … tun', 'Llevo dos años estudiando español.'],
          ['ponerse a + Infinitiv', 'anfangen', 'Se puso a llorar.'],
        ],
      },
      { type: 'tip', text: 'Das Gerundium endet auf -ando (-ar) oder -iendo (-er, -ir): hablando, comiendo, viviendo. Unregelmäßig: leer → leyendo, dormir → durmiendo, decir → diciendo.' },
    ],
    [
      ['{{Acabo}} de llegar a casa.', 'acabar · yo', 'Ich bin gerade nach Hause gekommen.'],
      ['Llevo tres años {{estudiando}} español.', 'estudiar', 'Ich lerne seit drei Jahren Spanisch.', 'llevar + Zeit + Gerundium'],
      ['Mi padre dejó {{de}} fumar.', 'Präposition', 'Mein Vater hat mit dem Rauchen aufgehört.'],
      ['Ella sigue {{viviendo}} en Madrid.', 'vivir', 'Sie wohnt immer noch in Madrid.', 'seguir + Gerundium'],
      ['El jefe volvió {{a}} llamar.', 'Präposition', 'Der Chef hat noch einmal angerufen.'],
      ['De repente se puso a {{llorar}}.', 'llorar', 'Plötzlich fing sie an zu weinen.'],
      ['¿Cuánto tiempo {{llevas}} trabajando aquí?', 'llevar · tú', 'Wie lange arbeitest du schon hier?'],
      ['Sigo {{leyendo}} el mismo libro.', 'leer', 'Ich lese immer noch dasselbe Buch.', 'leer → leyendo'],
      ['No vuelvas a {{hacer}} eso.', 'hacer', 'Mach das nicht noch einmal.'],
      ['Acabamos de {{comer}}.', 'comer', 'Wir haben gerade gegessen.'],
    ]
  ),
];
