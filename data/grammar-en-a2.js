// Englische Fassung der A2-Grammatik-Lektionen, nach Lektions-ID.
// exercises: [Hinweis, Übersetzung, Begründung] in derselben Reihenfolge wie in grammar-es-a2.js.

export const GRAMMAR_EN_A2 = {
  'es-a2-perfecto': {
    title: 'Present perfect: he hablado',
    summary: 'What you have done today, this week or ever.',
    blocks: [
      { type: 'text', text: 'You form the present perfect with haber in the present tense plus the past participle. You use it for a period of time that is not over yet: hoy, esta semana, este año, alguna vez, todavía no.' },
      {
        type: 'table',
        head: ['person', 'haber', 'example'],
        rows: [
          ['yo', 'he', 'he hablado'],
          ['tú', 'has', 'has comido'],
          ['él, ella, usted', 'ha', 'ha vivido'],
          ['nosotros', 'hemos', 'hemos hablado'],
          ['vosotros', 'habéis', 'habéis comido'],
          ['ellos, ellas, ustedes', 'han', 'han vivido'],
        ],
      },
      { type: 'text', text: 'The participle: -ar becomes -ado, -er and -ir become -ido. It never changes, no matter who does the action.' },
      { type: 'tip', text: 'Irregular participles: hacer → hecho, decir → dicho, ver → visto, escribir → escrito, poner → puesto, volver → vuelto, abrir → abierto, romper → roto.' },
    ],
    exercises: [
      ['haber · yo', 'I have eaten a lot today.'],
      ['haber · tú', 'Have you ever been to Mexico?'],
      ['haber · nosotros', 'We have worked a lot this week.'],
      ['haber · ellos', 'My parents have travelled to Peru.'],
      ['hablar', 'Today I have spoken to my boss.'],
      ['comer', 'Have you (all) eaten yet?'],
      ['hacer', 'I haven’t done my homework yet.', 'hacer has the irregular participle hecho.'],
      ['ver', 'Have you seen the film?', 'ver → visto'],
      ['volver', 'This year we have gone back to Seville.', 'volver → vuelto'],
      ['escribir', 'She has written me an email.', 'escribir → escrito'],
    ],
  },

  'es-a2-indefinido': {
    title: 'Preterite: regular verbs',
    summary: 'Completed events: ayer, el año pasado, en 2020.',
    blocks: [
      { type: 'text', text: 'With the preterite (indefinido) you say what happened in a period of time that is over. Typical time expressions: ayer, anoche, la semana pasada, el año pasado, en 2020.' },
      {
        type: 'table',
        head: ['person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hablé', 'comí', 'viví'],
          ['tú', 'hablaste', 'comiste', 'viviste'],
          ['él, ella, usted', 'habló', 'comió', 'vivió'],
          ['nosotros', 'hablamos', 'comimos', 'vivimos'],
          ['vosotros', 'hablasteis', 'comisteis', 'vivisteis'],
          ['ellos, ellas, ustedes', 'hablaron', 'comieron', 'vivieron'],
        ],
      },
      { type: 'tip', text: 'Watch the accent: hablo (I speak) and habló (he spoke) are different forms. The nosotros form of -ar and -ir verbs is the same as in the present.' },
    ],
    exercises: [
      ['hablar · yo', 'Yesterday I spoke to my mother.'],
      ['viajar · nosotros', 'Last year we travelled to Chile.'],
      ['comer · tú', 'Did you eat paella in Valencia?'],
      ['vivir · él', 'My brother lived in London for two years.'],
      ['comprar · ellos', 'They bought a new car.'],
      ['empezar · ella', 'The film started at nine.'],
      ['beber · vosotros', 'Did you (all) drink wine?'],
      ['escribir · yo', 'Last night I wrote a letter.'],
      ['terminar · ella', 'In 2020 my sister finished her studies.'],
      ['ayudar · ellos', 'My friends helped me with the move.'],
    ],
  },

  'es-a2-indefinido-irregular': {
    title: 'Preterite: irregular verbs',
    summary: 'fui, tuve, estuve, hice – the most important exceptions.',
    blocks: [
      { type: 'text', text: 'The most common verbs are irregular in the preterite. They have their own stem and no accents.' },
      {
        type: 'table',
        head: ['person', 'ser / ir', 'tener', 'estar', 'hacer'],
        rows: [
          ['yo', 'fui', 'tuve', 'estuve', 'hice'],
          ['tú', 'fuiste', 'tuviste', 'estuviste', 'hiciste'],
          ['él, ella, usted', 'fue', 'tuvo', 'estuvo', 'hizo'],
          ['nosotros', 'fuimos', 'tuvimos', 'estuvimos', 'hicimos'],
          ['vosotros', 'fuisteis', 'tuvisteis', 'estuvisteis', 'hicisteis'],
          ['ellos, ellas, ustedes', 'fueron', 'tuvieron', 'estuvieron', 'hicieron'],
        ],
      },
      { type: 'text', text: 'ser and ir have the same forms in the preterite. The context shows whether “was” or “went” is meant: Fui a Madrid (I went to Madrid), fue fácil (it was easy).' },
      { type: 'tip', text: 'Other important forms: poder → pude, poner → puse, venir → vine, decir → dije, querer → quise, saber → supe.' },
    ],
    exercises: [
      ['ir · yo', 'Yesterday I went to the cinema.'],
      ['ser · ella', 'The party was great fun.'],
      ['estar · nosotros', 'Last summer we were in Mallorca.'],
      ['hacer · tú', 'What did you do at the weekend?'],
      ['tener · yo', 'On Monday I had an exam.'],
      ['hacer · ella', 'She made a chocolate cake.', 'hizo with z so that the pronunciation stays the same.'],
      ['ir · ellos', 'My parents went to Rome in 2019.'],
      ['poder · yo', 'I couldn’t sleep last night.'],
      ['venir · vosotros', 'Why didn’t you (all) come to the party?'],
      ['decir · él', 'He told me the truth.'],
    ],
  },

  'es-a2-imperfecto': {
    title: 'Imperfect: how things used to be',
    summary: 'Habits, states and descriptions in the past.',
    blocks: [
      { type: 'text', text: 'The imperfect (imperfecto) describes how things used to be: habits, states and the background of a story. Typical words are antes, de niño, siempre and todos los días.' },
      {
        type: 'table',
        head: ['person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hablaba', 'comía', 'vivía'],
          ['tú', 'hablabas', 'comías', 'vivías'],
          ['él, ella, usted', 'hablaba', 'comía', 'vivía'],
          ['nosotros', 'hablábamos', 'comíamos', 'vivíamos'],
          ['vosotros', 'hablabais', 'comíais', 'vivíais'],
          ['ellos, ellas, ustedes', 'hablaban', 'comían', 'vivían'],
        ],
      },
      { type: 'text', text: 'Only three verbs are irregular: ser → era, ir → iba, ver → veía.' },
      { type: 'tip', text: 'yo and él/ella have the same form (hablaba). If it is unclear who is meant, add the pronoun.' },
    ],
    exercises: [
      ['jugar · yo', 'As a child I used to play football every day.'],
      ['vivir · nosotros', 'We used to live in a village.'],
      ['cocinar · ella', 'My grandma always cooked on Sundays.'],
      ['tener · yo', 'When I was little, I had a cat.'],
      ['ser · ella', 'The house was very big.', 'ser is irregular: era.'],
      ['ir · nosotros', 'Every summer we used to go to the beach.', 'ir is irregular: iba, íbamos.'],
      ['hacer · tú', 'What did you use to do at weekends?'],
      ['ver · ellos', 'My friends used to watch TV in the afternoon.', 'ver is irregular: veía.'],
      ['hacer (weather)', 'It was very cold in January.'],
      ['gustar', 'I didn’t use to like vegetables.'],
    ],
  },

  'es-a2-indefinido-imperfecto': {
    title: 'Preterite or imperfect?',
    summary: 'Background or event – how to tell a story.',
    blocks: [
      { type: 'text', text: 'In a story both tenses work together. The imperfect paints the background, the preterite tells what happened.' },
      {
        type: 'table',
        head: ['imperfect', 'preterite'],
        rows: [
          ['background, state, description', 'single, completed event'],
          ['habit (siempre, todos los días)', 'one-off (ayer, una vez, de repente)'],
          ['action in progress', 'action that interrupts'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Llovía cuando salí de casa.', 'It was raining when I left the house.'],
          ['Estaba en la ducha y sonó el teléfono.', 'I was in the shower and the phone rang.'],
          ['De niño iba a la playa. Un día vi un delfín.', 'As a child I often went to the beach. One day I saw a dolphin.'],
        ],
      },
      { type: 'tip', text: 'Ask yourself: is it background (imperfect) or an event that moves the story forward (preterite)?' },
    ],
    exercises: [
      ['hacer', 'It was sunny when we got to the beach.', 'Background (weather) → imperfect.'],
      ['conocer · yo', 'Yesterday I met your brother.', 'One-off event with ayer → preterite.'],
      ['ser · yo', 'When I was a child, I lived in Bilbao.', 'State in the past → imperfect.'],
      ['sonar', 'I was reading a book when the phone rang.', 'The action interrupts → preterite.'],
      ['tomar · yo', 'Every day I took the bus.', 'Habit → imperfect.'],
      ['ir · nosotros', 'Last Saturday we went to a concert.', 'One-off with a time expression → preterite.'],
      ['cocinar · yo', 'While I was cooking, she was reading.', 'Two actions at the same time → both imperfect.'],
      ['empezar', 'Suddenly it started to rain.', 'de repente (suddenly) → preterite.'],
      ['tener', 'The house had a lovely garden.', 'Description → imperfect.'],
      ['terminar · yo', 'In 2018 I finished school.', 'Completed, with a year → preterite.'],
    ],
  },

  'es-a2-objeto-directo': {
    title: 'Pronouns: lo, la, los, las',
    summary: 'Whom or what? How to replace the direct object.',
    blocks: [
      { type: 'text', text: 'You can replace the direct object (whom or what?) with a pronoun. It goes directly before the conjugated verb.' },
      {
        type: 'table',
        head: ['', 'masculine', 'feminine'],
        rows: [
          ['singular', 'lo', 'la'],
          ['plural', 'los', 'las'],
        ],
      },
      { type: 'text', text: 'For people there are also me (me), te (you), nos (us) and os (you, plural).' },
      {
        type: 'examples',
        items: [
          ['¿Tienes el libro? – Sí, lo tengo.', 'Do you have the book? – Yes, I have it.'],
          ['Compro las manzanas. → Las compro.', 'I am buying the apples. → I am buying them.'],
        ],
      },
      { type: 'tip', text: 'With an infinitive the pronoun can also be attached: Lo voy a comprar = Voy a comprarlo. Go by the Spanish gender: la película → la, even though in English it is “it”.' },
    ],
    exercises: [
      ['el libro', 'Where is the book? – I can’t find it.'],
      ['María', 'Do you know María? – Yes, I know her.'],
      ['los billetes', 'Do you have the tickets? – Yes, I have them.'],
      ['las gafas', 'And the glasses? – I can’t see them.'],
      ['you', 'Will you call me tomorrow? – Yes, I’ll call you.'],
      ['us', 'Our parents are visiting us in May.'],
      ['el pan', 'Who is buying the bread? – I am buying it.'],
      ['la película', 'The film is good. Have you seen it?', 'película is feminine, so la.'],
      ['el regalo', 'The present … I’ll buy it tomorrow.', 'With an infinitive the pronoun is attached.'],
      ['you (plural)', 'Shall I help you (all) with the suitcases?'],
    ],
  },

  'es-a2-objeto-indirecto': {
    title: 'Pronouns: le, les and se lo',
    summary: 'To whom? The indirect object and the combination se lo.',
    blocks: [
      { type: 'text', text: 'The indirect object (to whom?) is replaced by these pronouns. They also go before the conjugated verb.' },
      {
        type: 'table',
        head: ['person', 'to whom?'],
        rows: [
          ['yo', 'me'],
          ['tú', 'te'],
          ['él, ella, usted', 'le'],
          ['nosotros', 'nos'],
          ['vosotros', 'os'],
          ['ellos, ellas, ustedes', 'les'],
        ],
      },
      { type: 'text', text: 'The pronoun often appears in addition to the name. That is not a mistake but completely normal: Le doy el libro a Juan.' },
      { type: 'tip', text: 'When le or les meets lo, la, los or las, le/les becomes se: Le doy el libro → Se lo doy.' },
    ],
    exercises: [
      ['a mi madre', 'I give my mother a present.'],
      ['me', 'Can you pass me the salt?'],
      ['a mis abuelos', 'I write to my grandparents every month.'],
      ['us', 'The teacher explains the grammar to us.'],
      ['you', 'Do you like chocolate?'],
      ['you (plural)', 'Have they given you (all) your marks?'],
      ['le + lo', 'Are you giving Juan the book? – Yes, I am giving it to him.', 'le + lo becomes se lo.'],
      ['las fotos', 'Are you sending them the photos? – Yes, I am sending them to them.'],
      ['a Pedro', 'Pedro has a headache.'],
      ['a los niños', 'What shall we buy the children?'],
    ],
  },

  'es-a2-comparativos': {
    title: 'Comparisons: más, menos, tan',
    summary: 'bigger than, as big as, the biggest.',
    blocks: [
      {
        type: 'table',
        head: ['meaning', 'form', 'example'],
        rows: [
          ['more … than', 'más … que', 'Madrid es más grande que Toledo.'],
          ['less … than', 'menos … que', 'El tren es menos caro que el avión.'],
          ['as … as', 'tan … como', 'Ana es tan alta como Luis.'],
          ['the …est', 'el/la más …', 'Es la ciudad más bonita.'],
        ],
      },
      { type: 'text', text: 'Some forms are irregular: bueno → mejor, malo → peor, and for age: mayor (older) and menor (younger).' },
      { type: 'tip', text: 'With nouns you say tanto, tanta, tantos or tantas … como: Tengo tantos libros como tú.' },
    ],
    exercises: [
      ['more', 'Madrid is bigger than Seville.'],
      ['than', 'The train is faster than the bus.'],
      ['as', 'My brother is as tall as me.'],
      ['bueno', 'This coffee is better than the other one.', 'bueno → mejor (not “más bueno”).'],
      ['less', 'Today it is less hot than yesterday.'],
      ['the …est', 'It is the most expensive restaurant in the city.'],
      ['older', 'My sister is older than me.'],
      ['malo', 'The weather today is worse than yesterday.'],
      ['as', 'Ana is as nice as her mother.'],
      ['as many', 'I have as many friends as you.', 'With nouns: tanto, tanta, tantos, tantas.'],
    ],
  },
};
