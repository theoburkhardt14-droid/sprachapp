// Englische Fassung der A1-Grammatik-Lektionen, nach Lektions-ID.
// Spanische Sätze und Antworten stehen nur in grammar-es.js, hier steht nur die Erklärung.
// exercises: [Hinweis, Übersetzung, Begründung] in derselben Reihenfolge wie die Übungen.

export const GRAMMAR_EN_A1 = {
  'es-a1-articulos': {
    title: 'Articles and gender',
    summary: 'el, la, un, una – and how to recognise the gender.',
    blocks: [
      { type: 'text', text: 'Every Spanish noun is either masculine or feminine – there is no neuter. The article shows the gender.' },
      {
        type: 'table',
        head: ['', 'masculine', 'feminine'],
        rows: [
          ['definite (the)', 'el', 'la'],
          ['indefinite (a/an)', 'un', 'una'],
        ],
      },
      { type: 'text', text: 'Rule of thumb: nouns ending in -o are usually masculine, nouns ending in -a usually feminine. Nouns ending in -ción, -dad and -tad are always feminine.' },
      {
        type: 'examples',
        items: [
          ['el libro', 'the book'],
          ['la casa', 'the house'],
          ['un amigo', 'a friend'],
          ['la habitación', 'the room'],
          ['la universidad', 'the university'],
        ],
      },
      { type: 'tip', text: 'Exceptions: el día, el mapa and el problema are masculine, la mano is feminine. So always learn nouns with their article. Also: a + el becomes al, de + el becomes del.' },
    ],
    exercises: [
      ['the', 'The house is very pretty.'],
      ['a/an', 'I have a dog.'],
      ['the', 'The book is on the table.'],
      ['a/an', 'I would like an apple.'],
      ['the', 'The city is big.', 'Nouns ending in -dad are feminine.'],
      ['a/an', 'It is a nice day.', 'día is masculine even though it ends in -a.'],
      ['the', 'Where is the station?', 'Nouns ending in -ción are feminine.'],
      ['a/an', 'I need a map.', 'el mapa is masculine.'],
      ['a + el', 'I am going to the supermarket.', 'a + el becomes al.'],
      ['de + el', 'It is the teacher’s car.', 'de + el becomes del.'],
    ],
  },

  'es-a1-plural': {
    title: 'Plural of nouns',
    summary: '-s or -es? And el becomes los.',
    blocks: [
      { type: 'text', text: 'If a noun ends in a vowel, add -s. If it ends in a consonant, add -es. In the plural the articles become los (masculine) and las (feminine); unos and unas mean “some”.' },
      {
        type: 'table',
        head: ['singular', 'plural'],
        rows: [
          ['el libro', 'los libros'],
          ['la casa', 'las casas'],
          ['el hotel', 'los hoteles'],
          ['la ciudad', 'las ciudades'],
          ['un amigo', 'unos amigos'],
        ],
      },
      { type: 'tip', text: '-z becomes -ces: el lápiz → los lápices. An accent on the last syllable often disappears: la habitación → las habitaciones.' },
    ],
    exercises: [
      ['libro', 'I have two books.'],
      ['article', 'The houses are white.'],
      ['hotel', 'There are many hotels in the city.', 'Ends in a consonant → -es.'],
      ['ciudad', 'I like big cities.'],
      ['article', 'Ana’s friends are nice.'],
      ['lápiz', 'I need three pencils.', 'In the plural -z becomes -ces.'],
      ['habitación', 'The hotel has a hundred rooms.', 'The accent disappears in the plural.'],
      ['pan', 'I am buying two loaves of bread.'],
      ['some (masculine)', 'There are some boys on the beach.'],
      ['universidad', 'Spanish universities are old.'],
    ],
  },

  'es-a1-adjetivos': {
    title: 'Adjective agreement',
    summary: 'alto, alta, altos, altas – the adjective follows the noun.',
    blocks: [
      { type: 'text', text: 'Adjectives agree with the noun in gender and number. They usually come after the noun.' },
      {
        type: 'table',
        head: ['', 'masculine', 'feminine'],
        rows: [
          ['singular', 'el chico alto', 'la chica alta'],
          ['plural', 'los chicos altos', 'las chicas altas'],
        ],
      },
      { type: 'text', text: 'Adjectives ending in -e or in a consonant have the same form for both genders: una clase interesante, un examen difícil. Plural: interesantes, difíciles.' },
      { type: 'tip', text: 'Before a masculine singular noun, bueno becomes buen and malo becomes mal: un buen día. Before a noun, grande becomes gran: una gran ciudad.' },
    ],
    exercises: [
      ['pequeño', 'The house is small.'],
      ['rojo', 'The cars are red.'],
      ['simpático', 'My (female) friends are very nice.'],
      ['interesante', 'It is an interesting class.', 'Adjectives ending in -e have only one singular form.'],
      ['difícil', 'The exams are difficult.', 'Ends in a consonant → plural with -es.'],
      ['nuevo', 'I have a new bike.'],
      ['bueno', 'Today is a good day.', 'Before a masculine singular noun: buen.'],
      ['bonito', 'The beaches are beautiful.'],
      ['cansado', 'My sisters are tired.'],
      ['grande', 'Madrid is a great city.', 'Before a singular noun: gran.'],
    ],
  },

  'es-a1-presente': {
    title: 'Verbs in -ar, -er, -ir in the present',
    summary: 'hablo, como, vivo – the three regular patterns.',
    blocks: [
      { type: 'text', text: 'Spanish verbs end in -ar, -er or -ir in the infinitive. For the present tense, remove that ending and add the matching new ending. The pronoun (yo, tú …) is usually left out because the ending already shows who is meant.' },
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
      { type: 'tip', text: 'usted (polite “you”) is conjugated like él/ella, ustedes like ellos. vosotros (you, plural) is only used in Spain; in Latin America people say ustedes.' },
    ],
    exercises: [
      ['hablar', 'I speak Spanish.'],
      ['vivir', 'Do you live in Berlin?'],
      ['comer', 'We have lunch at two.'],
      ['estudiar', 'She studies at the university.'],
      ['beber', 'They drink a lot of water.'],
      ['trabajar', 'Are you (all) working today?', 'vosotros: ending -áis (only in Spain).'],
      ['escribir', 'My brother is writing a book.'],
      ['necesitar', 'You need a ticket.', 'usted is conjugated like él/ella.'],
      ['aprender', 'The students learn quickly.'],
      ['abrir', 'I open the window.'],
    ],
  },

  'es-a1-ser-estar': {
    title: 'ser and estar',
    summary: 'Two verbs for “to be” – what something is, and how or where it is.',
    blocks: [
      { type: 'text', text: 'Both verbs mean “to be”. ser describes what something is: identity, origin, profession, characteristics and the time. estar describes where something is and how someone is right now: place, condition and mood.' },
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
          ['Soy Ana. Soy de Alemania.', 'I am Ana. I am from Germany. (ser: identity, origin)'],
          ['Madrid es grande.', 'Madrid is big. (ser: characteristic)'],
          ['Estoy en casa.', 'I am at home. (estar: place)'],
          ['Estoy cansado.', 'I am tired. (estar: condition)'],
        ],
      },
      { type: 'tip', text: 'Memory aid: where you are and how you feel – that is estar. Watch the accent: está means “is”, esta means “this”.' },
    ],
    exercises: [
      ['ser or estar · yo', 'I am from Germany.', 'Origin → ser.'],
      ['ser or estar', 'Madrid is in Spain.', 'Place → estar.'],
      ['ser or estar · yo', 'Today I am very tired.', 'Condition → estar.'],
      ['ser or estar', 'My sister is a teacher.', 'Profession → ser.'],
      ['ser or estar · plural', 'Where are the keys?', 'Place → estar.'],
      ['ser or estar', 'We are students.', 'Identity → ser.'],
      ['ser or estar', 'The soup is cold.', 'Condition right now → estar.'],
      ['ser or estar', 'What time is it?', 'Time → ser.'],
      ['ser or estar · vosotros', 'You (all) are very nice.', 'Characteristic → ser.'],
      ['ser or estar · tú', 'How are you?', 'How someone feels → estar.'],
    ],
  },

  'es-a1-tener-ir-hacer': {
    title: 'tener, ir and hacer',
    summary: 'Three irregular verbs you need all the time.',
    blocks: [
      { type: 'text', text: 'These three verbs are very common and irregular. It is best to learn them by heart.' },
      {
        type: 'table',
        head: ['', 'tener (to have)', 'ir (to go)', 'hacer (to do, to make)'],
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
          ['Tengo veinte años.', 'I am twenty years old. (age with tener)'],
          ['Voy a la playa.', 'I am going to the beach.'],
          ['Voy a estudiar.', 'I am going to study. (ir a + infinitive = near future)'],
          ['Hace calor.', 'It is hot. (weather with hacer)'],
        ],
      },
      { type: 'tip', text: 'Fixed expressions with tener: tener hambre (to be hungry), tener sed (to be thirsty), tener frío (to be cold).' },
    ],
    exercises: [
      ['tener', 'I am twenty years old.', 'Age is expressed with tener.'],
      ['ir · tú', 'Where are you going?'],
      ['hacer', 'We are doing our homework.'],
      ['tener', 'They have a flat in Madrid.'],
      ['ir · yo', 'Tomorrow I am going to study.', 'ir a + infinitive = near future.'],
      ['hacer', 'It is very hot today.', 'Weather: hace.'],
      ['tener · tú', 'Do you have time?'],
      ['ir', 'My parents are going to the cinema.'],
      ['hacer', 'I do sport on Mondays.'],
      ['tener', 'Are you (all) hungry?', 'To be hungry: tener hambre.'],
    ],
  },

  'es-a1-hay-estar': {
    title: 'hay or está',
    summary: '“There is” or “is located”?',
    blocks: [
      { type: 'text', text: 'hay means “there is” or “there are”. You use it to mention something for the first time, usually with un, una, unos, a number or no article at all. hay has the same form for singular and plural.' },
      { type: 'text', text: 'estar says where a specific thing is. It comes after el, la, mi, tu or a name.' },
      {
        type: 'table',
        head: ['hay', 'estar'],
        rows: [
          ['Hay un banco cerca.', 'El banco está cerca.'],
          ['Hay dos hoteles en la calle.', 'Los hoteles están en la calle.'],
          ['¿Hay agua?', '¿Dónde está el agua?'],
        ],
      },
      { type: 'tip', text: 'el or la never comes after hay. So “Hay el banco” is wrong.' },
    ],
    exercises: [
      ['hay or estar', 'There is a supermarket in my street.', 'Something is mentioned for the first time (un) → hay.'],
      ['hay or estar', 'The supermarket is in my street.', 'A specific thing (el) is located somewhere → estar.'],
      ['hay or estar', 'Is there a bank around here?'],
      ['hay or estar', 'Where is the station?'],
      ['hay or estar', 'There are twenty students in the class.', 'Number → hay.'],
      ['hay or estar · plural', 'My books are on the table.'],
      ['hay or estar', 'There is no milk in the fridge.'],
      ['hay or estar', 'Madrid is in the centre of Spain.'],
      ['hay or estar', 'There are many beaches in Mallorca.', 'hay is the same in the plural.'],
      ['hay or estar · plural', 'The keys are in my backpack.'],
    ],
  },

  'es-a1-gustar': {
    title: 'gustar',
    summary: 'Me gusta, me gustan – saying what you like.',
    blocks: [
      { type: 'text', text: 'With gustar you say what you like – literally “… pleases me”. The thing you like is the subject. That is why you use gusta with one thing or a verb, and gustan with several things.' },
      {
        type: 'table',
        head: ['person', 'one thing / a verb', 'several things'],
        rows: [
          ['I', 'me gusta', 'me gustan'],
          ['you', 'te gusta', 'te gustan'],
          ['he / she / you (polite)', 'le gusta', 'le gustan'],
          ['we', 'nos gusta', 'nos gustan'],
          ['you (plural)', 'os gusta', 'os gustan'],
          ['they / you (polite plural)', 'les gusta', 'les gustan'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Me gusta bailar.', 'I like dancing.'],
          ['¿Te gustan las películas?', 'Do you like films?'],
          ['A Ana le gusta el fútbol.', 'Ana likes football.'],
          ['No me gusta el pescado.', 'I don’t like fish.'],
        ],
      },
      { type: 'tip', text: 'encantar (to love) and interesar (to interest) work the same way: Me encanta viajar.' },
    ],
    exercises: [
      ['gusta or gustan', 'I like chocolate.'],
      ['gusta or gustan', 'I like dogs.', 'Several things → gustan.'],
      ['pronoun · you', 'Do you like dancing?'],
      ['pronoun · we', 'We like travelling.'],
      ['pronoun · she', 'My mother likes flowers.'],
      ['gusta or gustan', 'I don’t like vegetables.'],
      ['gusta or gustan', 'Do you (all) like Spanish music?'],
      ['pronoun · they', 'They like football.'],
      ['encantar', 'I love cooking.', 'A verb (cocinar) → singular.'],
      ['interesar', 'Are you interested in languages?', 'Several things → plural.'],
    ],
  },
};
