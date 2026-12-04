// Grammatik-Lektionen Spanisch (A1), selbst geschrieben für diese App.
//
// Aufbau einer Lektion:
//   blocks     Erklärung: { type: 'text' | 'table' | 'examples' | 'tip', ... }
//   exercises  Übungen: Satz mit Lücke {{Antwort}}. Mehrere richtige Antworten: {{a|b}}
//              hint = Hinweis in Klammern, explain = kurze Begründung nach der Antwort
//
// Neue Lektionen unten anhängen. IDs nie ändern, sonst geht der Lernstand verloren.

const lesson = (id, order, title, summary, blocks, exercises) => ({
  id,
  order,
  lang: 'es',
  level: 'A1',
  title,
  summary,
  blocks,
  exercises: exercises.map(([sentence, hint, translation, explain = ''], i) => ({
    id: `${id}-${i + 1}`,
    sentence,
    hint,
    translation,
    explain,
  })),
});

export const GRAMMAR_LESSONS = [
  lesson(
    'es-a1-articulos',
    1,
    'Artikel und Geschlecht',
    'el, la, un, una – und woran du das Geschlecht erkennst.',
    [
      { type: 'text', text: 'Jedes spanische Nomen ist männlich oder weiblich, ein Neutrum gibt es nicht. Der Artikel zeigt das Geschlecht.' },
      {
        type: 'table',
        head: ['', 'männlich', 'weiblich'],
        rows: [
          ['bestimmt (der/die/das)', 'el', 'la'],
          ['unbestimmt (ein/eine)', 'un', 'una'],
        ],
      },
      { type: 'text', text: 'Faustregel: Nomen auf -o sind meist männlich, Nomen auf -a meist weiblich. Auf -ción, -dad und -tad sind sie immer weiblich.' },
      {
        type: 'examples',
        items: [
          ['el libro', 'das Buch'],
          ['la casa', 'das Haus'],
          ['un amigo', 'ein Freund'],
          ['la habitación', 'das Zimmer'],
          ['la universidad', 'die Universität'],
        ],
      },
      { type: 'tip', text: 'Ausnahmen: el día, el mapa, el problema sind männlich, la mano ist weiblich. Lerne Nomen deshalb immer mit Artikel. Außerdem: a + el wird zu al, de + el wird zu del.' },
    ],
    [
      ['{{La}} casa es muy bonita.', 'der/die/das', 'Das Haus ist sehr schön.'],
      ['Tengo {{un}} perro.', 'ein/eine', 'Ich habe einen Hund.'],
      ['{{El}} libro está en la mesa.', 'der/die/das', 'Das Buch liegt auf dem Tisch.'],
      ['Quiero {{una}} manzana.', 'ein/eine', 'Ich möchte einen Apfel.'],
      ['{{La}} ciudad es grande.', 'der/die/das', 'Die Stadt ist groß.', 'Nomen auf -dad sind weiblich.'],
      ['Es {{un}} día bonito.', 'ein/eine', 'Es ist ein schöner Tag.', 'día ist männlich, obwohl es auf -a endet.'],
      ['¿Dónde está {{la}} estación?', 'der/die/das', 'Wo ist der Bahnhof?', 'Nomen auf -ción sind weiblich.'],
      ['Necesito {{un}} mapa.', 'ein/eine', 'Ich brauche eine Karte.', 'el mapa ist männlich.'],
      ['Voy {{al}} supermercado.', 'a + el', 'Ich gehe zum Supermarkt.', 'a + el wird zu al.'],
      ['Es el coche {{del}} profesor.', 'de + el', 'Das ist das Auto des Lehrers.', 'de + el wird zu del.'],
    ]
  ),

  lesson(
    'es-a1-plural',
    2,
    'Plural der Nomen',
    '-s oder -es? Und aus el wird los.',
    [
      { type: 'text', text: 'Endet ein Nomen auf einen Vokal, hängst du -s an. Endet es auf einen Konsonanten, hängst du -es an. Die Artikel werden im Plural zu los (männlich) und las (weiblich), unos und unas bedeuten „einige“.' },
      {
        type: 'table',
        head: ['Singular', 'Plural'],
        rows: [
          ['el libro', 'los libros'],
          ['la casa', 'las casas'],
          ['el hotel', 'los hoteles'],
          ['la ciudad', 'las ciudades'],
          ['un amigo', 'unos amigos'],
        ],
      },
      { type: 'tip', text: 'Aus -z wird -ces: el lápiz → los lápices. Ein Akzent auf der letzten Silbe fällt oft weg: la habitación → las habitaciones.' },
    ],
    [
      ['Tengo dos {{libros}}.', 'libro', 'Ich habe zwei Bücher.'],
      ['{{Las}} casas son blancas.', 'Artikel', 'Die Häuser sind weiß.'],
      ['En la ciudad hay muchos {{hoteles}}.', 'hotel', 'In der Stadt gibt es viele Hotels.', 'Endung auf Konsonant → -es.'],
      ['Me gustan las {{ciudades}} grandes.', 'ciudad', 'Ich mag große Städte.'],
      ['{{Los}} amigos de Ana son simpáticos.', 'Artikel', 'Anas Freunde sind nett.'],
      ['Necesito tres {{lápices}}.', 'lápiz', 'Ich brauche drei Bleistifte.', 'Aus -z wird im Plural -ces.'],
      ['El hotel tiene cien {{habitaciones}}.', 'habitación', 'Das Hotel hat hundert Zimmer.', 'Der Akzent fällt im Plural weg.'],
      ['Compro dos {{panes}}.', 'pan', 'Ich kaufe zwei Brote.'],
      ['Hay {{unos}} chicos en la playa.', 'einige (männlich)', 'Am Strand sind ein paar Jungen.'],
      ['Las {{universidades}} españolas son antiguas.', 'universidad', 'Die spanischen Universitäten sind alt.'],
    ]
  ),

  lesson(
    'es-a1-adjetivos',
    3,
    'Adjektive anpassen',
    'alto, alta, altos, altas – das Adjektiv folgt dem Nomen.',
    [
      { type: 'text', text: 'Adjektive passen sich in Geschlecht und Zahl an das Nomen an. Sie stehen meist hinter dem Nomen.' },
      {
        type: 'table',
        head: ['', 'männlich', 'weiblich'],
        rows: [
          ['Singular', 'el chico alto', 'la chica alta'],
          ['Plural', 'los chicos altos', 'las chicas altas'],
        ],
      },
      { type: 'text', text: 'Adjektive auf -e oder auf einen Konsonanten haben für beide Geschlechter dieselbe Form: una clase interesante, un examen difícil. Im Plural: interesantes, difíciles.' },
      { type: 'tip', text: 'Vor einem männlichen Nomen im Singular wird bueno zu buen und malo zu mal: un buen día. grande wird vor einem Nomen zu gran: una gran ciudad.' },
    ],
    [
      ['La casa es {{pequeña}}.', 'pequeño', 'Das Haus ist klein.'],
      ['Los coches son {{rojos}}.', 'rojo', 'Die Autos sind rot.'],
      ['Mis amigas son muy {{simpáticas}}.', 'simpático', 'Meine Freundinnen sind sehr nett.'],
      ['Es una clase {{interesante}}.', 'interesante', 'Es ist ein interessanter Kurs.', 'Adjektive auf -e haben nur eine Form im Singular.'],
      ['Los exámenes son {{difíciles}}.', 'difícil', 'Die Prüfungen sind schwer.', 'Konsonant am Ende → Plural mit -es.'],
      ['Tengo una bicicleta {{nueva}}.', 'nuevo', 'Ich habe ein neues Fahrrad.'],
      ['Hoy es un {{buen}} día.', 'bueno', 'Heute ist ein guter Tag.', 'Vor einem männlichen Nomen im Singular: buen.'],
      ['Las playas son {{bonitas}}.', 'bonito', 'Die Strände sind schön.'],
      ['Mis hermanas están {{cansadas}}.', 'cansado', 'Meine Schwestern sind müde.'],
      ['Madrid es una {{gran}} ciudad.', 'grande', 'Madrid ist eine große Stadt.', 'Vor einem Nomen im Singular: gran.'],
    ]
  ),

  lesson(
    'es-a1-presente',
    4,
    'Verben auf -ar, -er, -ir im Präsens',
    'hablo, como, vivo – die drei regelmäßigen Muster.',
    [
      { type: 'text', text: 'Spanische Verben enden im Infinitiv auf -ar, -er oder -ir. Für das Präsens nimmst du diese Endung weg und hängst die passende neue Endung an. Das Pronomen (yo, tú …) lässt man meist weg, denn die Endung zeigt schon, wer gemeint ist.' },
      {
        type: 'table',
        head: ['', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hablo', 'como', 'vivo'],
          ['tú', 'hablas', 'comes', 'vives'],
          ['él / ella / usted', 'habla', 'come', 'vive'],
          ['nosotros/-as', 'hablamos', 'comemos', 'vivimos'],
          ['vosotros/-as', 'habláis', 'coméis', 'vivís'],
          ['ellos / ellas / ustedes', 'hablan', 'comen', 'viven'],
        ],
      },
      { type: 'tip', text: 'usted (Sie, höflich) wird wie él/ella konjugiert, ustedes wie ellos. vosotros (ihr) benutzt man nur in Spanien, in Lateinamerika sagt man ustedes.' },
    ],
    [
      ['Yo {{hablo}} español.', 'hablar', 'Ich spreche Spanisch.'],
      ['¿Tú {{vives}} en Berlín?', 'vivir', 'Wohnst du in Berlin?'],
      ['Nosotros {{comemos}} a las dos.', 'comer', 'Wir essen um zwei.'],
      ['Ella {{estudia}} en la universidad.', 'estudiar', 'Sie studiert an der Universität.'],
      ['Ellos {{beben}} mucha agua.', 'beber', 'Sie trinken viel Wasser.'],
      ['¿Vosotros {{trabajáis}} hoy?', 'trabajar', 'Arbeitet ihr heute?', 'vosotros: Endung -áis (nur in Spanien).'],
      ['Mi hermano {{escribe}} un libro.', 'escribir', 'Mein Bruder schreibt ein Buch.'],
      ['Usted {{necesita}} un billete.', 'necesitar', 'Sie brauchen eine Fahrkarte.', 'usted wird wie él/ella konjugiert.'],
      ['Los estudiantes {{aprenden}} rápido.', 'aprender', 'Die Studierenden lernen schnell.'],
      ['Yo {{abro}} la ventana.', 'abrir', 'Ich öffne das Fenster.'],
    ]
  ),

  lesson(
    'es-a1-ser-estar',
    5,
    'ser und estar',
    'Zweimal „sein“ – was etwas ist und wie oder wo es ist.',
    [
      { type: 'text', text: 'Beide Verben heißen „sein“. ser beschreibt, was etwas ist: Identität, Herkunft, Beruf, Eigenschaften und Uhrzeit. estar beschreibt, wo etwas ist und wie es jemandem gerade geht: Ort, Zustand und Stimmung.' },
      {
        type: 'table',
        head: ['', 'ser', 'estar'],
        rows: [
          ['yo', 'soy', 'estoy'],
          ['tú', 'eres', 'estás'],
          ['él / ella / usted', 'es', 'está'],
          ['nosotros/-as', 'somos', 'estamos'],
          ['vosotros/-as', 'sois', 'estáis'],
          ['ellos / ustedes', 'son', 'están'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Soy Ana. Soy de Alemania.', 'Ich bin Ana. Ich komme aus Deutschland. (ser: Identität, Herkunft)'],
          ['Madrid es grande.', 'Madrid ist groß. (ser: Eigenschaft)'],
          ['Estoy en casa.', 'Ich bin zu Hause. (estar: Ort)'],
          ['Estoy cansado.', 'Ich bin müde. (estar: Zustand)'],
        ],
      },
      { type: 'tip', text: 'Merkhilfe: Wo du bist und wie es dir geht, sagt estar. Achte auf den Akzent: está heißt „ist“, esta heißt „diese“.' },
    ],
    [
      ['Yo {{soy}} de Alemania.', 'ser oder estar · yo', 'Ich komme aus Deutschland.', 'Herkunft → ser.'],
      ['Madrid {{está}} en España.', 'ser oder estar', 'Madrid liegt in Spanien.', 'Ort → estar.'],
      ['Hoy {{estoy}} muy cansado.', 'ser oder estar · yo', 'Heute bin ich sehr müde.', 'Zustand → estar.'],
      ['Mi hermana {{es}} profesora.', 'ser oder estar', 'Meine Schwester ist Lehrerin.', 'Beruf → ser.'],
      ['¿Dónde {{están}} las llaves?', 'ser oder estar · Plural', 'Wo sind die Schlüssel?', 'Ort → estar.'],
      ['Nosotros {{somos}} estudiantes.', 'ser oder estar', 'Wir sind Studierende.', 'Identität → ser.'],
      ['La sopa {{está}} fría.', 'ser oder estar', 'Die Suppe ist kalt.', 'Zustand gerade jetzt → estar.'],
      ['¿Qué hora {{es}}?', 'ser oder estar', 'Wie spät ist es?', 'Uhrzeit → ser.'],
      ['Vosotros {{sois}} muy simpáticos.', 'ser oder estar · vosotros', 'Ihr seid sehr nett.', 'Eigenschaft → ser.'],
      ['¿Cómo {{estás}}?', 'ser oder estar · tú', 'Wie geht es dir?', 'Befinden → estar.'],
    ]
  ),

  lesson(
    'es-a1-tener-ir-hacer',
    6,
    'tener, ir und hacer',
    'Drei unregelmäßige Verben, die du ständig brauchst.',
    [
      { type: 'text', text: 'Diese drei Verben sind sehr häufig und unregelmäßig. Am besten lernst du sie auswendig.' },
      {
        type: 'table',
        head: ['', 'tener (haben)', 'ir (gehen, fahren)', 'hacer (machen)'],
        rows: [
          ['yo', 'tengo', 'voy', 'hago'],
          ['tú', 'tienes', 'vas', 'haces'],
          ['él / ella / usted', 'tiene', 'va', 'hace'],
          ['nosotros/-as', 'tenemos', 'vamos', 'hacemos'],
          ['vosotros/-as', 'tenéis', 'vais', 'hacéis'],
          ['ellos / ustedes', 'tienen', 'van', 'hacen'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Tengo veinte años.', 'Ich bin zwanzig Jahre alt. (Alter mit tener)'],
          ['Voy a la playa.', 'Ich gehe an den Strand.'],
          ['Voy a estudiar.', 'Ich werde lernen. (ir a + Infinitiv = nahe Zukunft)'],
          ['Hace calor.', 'Es ist warm. (Wetter mit hacer)'],
        ],
      },
      { type: 'tip', text: 'Feste Ausdrücke mit tener: tener hambre (Hunger haben), tener sed (Durst haben), tener frío (frieren).' },
    ],
    [
      ['Yo {{tengo}} veinte años.', 'tener', 'Ich bin zwanzig Jahre alt.', 'Das Alter sagt man mit tener.'],
      ['¿Adónde {{vas}}?', 'ir · tú', 'Wohin gehst du?'],
      ['Nosotros {{hacemos}} los deberes.', 'hacer', 'Wir machen die Hausaufgaben.'],
      ['Ellos {{tienen}} un piso en Madrid.', 'tener', 'Sie haben eine Wohnung in Madrid.'],
      ['Mañana {{voy}} a estudiar.', 'ir · yo', 'Morgen werde ich lernen.', 'ir a + Infinitiv = nahe Zukunft.'],
      ['Hoy {{hace}} mucho calor.', 'hacer', 'Heute ist es sehr warm.', 'Wetter: hace.'],
      ['¿{{Tienes}} tiempo?', 'tener · tú', 'Hast du Zeit?'],
      ['Mis padres {{van}} al cine.', 'ir', 'Meine Eltern gehen ins Kino.'],
      ['Yo {{hago}} deporte los lunes.', 'hacer', 'Ich mache montags Sport.'],
      ['¿Vosotros {{tenéis}} hambre?', 'tener', 'Habt ihr Hunger?', 'Hunger haben: tener hambre.'],
    ]
  ),

  lesson(
    'es-a1-hay-estar',
    7,
    'hay oder está',
    '„Es gibt“ oder „befindet sich“?',
    [
      { type: 'text', text: 'hay heißt „es gibt“ oder „da ist“. Damit nennst du etwas zum ersten Mal, meist mit un, una, unos, einer Zahl oder ganz ohne Artikel. hay hat für Singular und Plural dieselbe Form.' },
      { type: 'text', text: 'estar sagt, wo sich etwas Bestimmtes befindet. Davor steht el, la, mi, tu oder ein Name.' },
      {
        type: 'table',
        head: ['hay', 'estar'],
        rows: [
          ['Hay un banco cerca.', 'El banco está cerca.'],
          ['Hay dos hoteles en la calle.', 'Los hoteles están en la calle.'],
          ['¿Hay agua?', '¿Dónde está el agua?'],
        ],
      },
      { type: 'tip', text: 'Nach hay steht nie el oder la. Falsch ist also „Hay el banco“.' },
    ],
    [
      ['En mi calle {{hay}} un supermercado.', 'hay oder estar', 'In meiner Straße gibt es einen Supermarkt.', 'Etwas wird zum ersten Mal genannt (un) → hay.'],
      ['El supermercado {{está}} en mi calle.', 'hay oder estar', 'Der Supermarkt ist in meiner Straße.', 'Etwas Bestimmtes (el) befindet sich → estar.'],
      ['¿{{Hay}} un banco por aquí?', 'hay oder estar', 'Gibt es hier eine Bank?'],
      ['¿Dónde {{está}} la estación?', 'hay oder estar', 'Wo ist der Bahnhof?'],
      ['En la clase {{hay}} veinte estudiantes.', 'hay oder estar', 'In der Klasse sind zwanzig Studierende.', 'Zahl → hay.'],
      ['Mis libros {{están}} en la mesa.', 'hay oder estar · Plural', 'Meine Bücher liegen auf dem Tisch.'],
      ['No {{hay}} leche en la nevera.', 'hay oder estar', 'Es ist keine Milch im Kühlschrank.'],
      ['Madrid {{está}} en el centro de España.', 'hay oder estar', 'Madrid liegt im Zentrum Spaniens.'],
      ['{{Hay}} muchas playas en Mallorca.', 'hay oder estar', 'Auf Mallorca gibt es viele Strände.', 'hay ist auch im Plural gleich.'],
      ['Las llaves {{están}} en mi mochila.', 'hay oder estar · Plural', 'Die Schlüssel sind in meinem Rucksack.'],
    ]
  ),

  lesson(
    'es-a1-gustar',
    8,
    'gustar',
    'Me gusta, me gustan – sagen, was dir gefällt.',
    [
      { type: 'text', text: 'Mit gustar sagst du, was dir gefällt, wörtlich „mir gefällt …“. Das, was gefällt, ist das Subjekt. Deshalb steht gusta bei einer Sache oder einem Verb und gustan bei mehreren Sachen.' },
      {
        type: 'table',
        head: ['Person', 'eine Sache / ein Verb', 'mehrere Sachen'],
        rows: [
          ['ich', 'me gusta', 'me gustan'],
          ['du', 'te gusta', 'te gustan'],
          ['er / sie / Sie', 'le gusta', 'le gustan'],
          ['wir', 'nos gusta', 'nos gustan'],
          ['ihr', 'os gusta', 'os gustan'],
          ['sie / Sie (Plural)', 'les gusta', 'les gustan'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Me gusta bailar.', 'Ich tanze gern.'],
          ['¿Te gustan las películas?', 'Magst du Filme?'],
          ['A Ana le gusta el fútbol.', 'Ana mag Fußball.'],
          ['No me gusta el pescado.', 'Ich mag keinen Fisch.'],
        ],
      },
      { type: 'tip', text: 'Genauso funktionieren encantar (sehr mögen) und interesar (interessieren): Me encanta viajar.' },
    ],
    [
      ['Me {{gusta}} el chocolate.', 'gusta oder gustan', 'Ich mag Schokolade.'],
      ['Me {{gustan}} los perros.', 'gusta oder gustan', 'Ich mag Hunde.', 'Mehrere Sachen → gustan.'],
      ['¿{{Te}} gusta bailar?', 'Pronomen · du', 'Tanzt du gern?'],
      ['A nosotros {{nos}} gusta viajar.', 'Pronomen · wir', 'Wir reisen gern.'],
      ['A mi madre {{le}} gustan las flores.', 'Pronomen · sie', 'Meine Mutter mag Blumen.'],
      ['No me {{gustan}} las verduras.', 'gusta oder gustan', 'Ich mag kein Gemüse.'],
      ['¿Os {{gusta}} la música española?', 'gusta oder gustan', 'Mögt ihr spanische Musik?'],
      ['A ellos {{les}} gusta el fútbol.', 'Pronomen · sie (Plural)', 'Sie mögen Fußball.'],
      ['Me {{encanta}} cocinar.', 'encantar', 'Ich koche sehr gern.', 'Ein Verb (cocinar) → Singular.'],
      ['¿Te {{interesan}} los idiomas?', 'interesar', 'Interessierst du dich für Sprachen?', 'Mehrere Sachen → Plural.'],
    ]
  ),
];
