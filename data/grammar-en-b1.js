// Englische Fassung der B1-Grammatik-Lektionen, nach Lektions-ID.
// exercises: [Hinweis, Übersetzung, Begründung] in derselben Reihenfolge wie in grammar-es-b1.js.

export const GRAMMAR_EN_B1 = {
  'es-b1-futuro': {
    title: 'Future: hablaré',
    summary: 'Plans, predictions and guesses.',
    blocks: [
      { type: 'text', text: 'The future is easy: add the ending to the whole infinitive. The endings are the same for all verbs.' },
      {
        type: 'table',
        head: ['person', 'ending', 'hablar'],
        rows: [
          ['yo', '-é', 'hablaré'],
          ['tú', '-ás', 'hablarás'],
          ['él, ella, usted', '-á', 'hablará'],
          ['nosotros', '-emos', 'hablaremos'],
          ['vosotros', '-éis', 'hablaréis'],
          ['ellos, ellas, ustedes', '-án', 'hablarán'],
        ],
      },
      { type: 'text', text: 'Some verbs have their own stem: tener → tendr-, salir → saldr-, poder → podr-, venir → vendr-, poner → pondr-, saber → sabr-, querer → querr-, hacer → har-, decir → dir-.' },
      { type: 'tip', text: 'The future also expresses guesses: ¿Dónde está Ana? – Estará en casa. (She is probably at home.)' },
    ],
    exercises: [
      ['hablar · yo', 'Tomorrow I will talk to the teacher.'],
      ['vivir · nosotros', 'Next year we will live in Madrid.'],
      ['venir · tú', 'Will you come to my party?', 'venir → vendr-'],
      ['llover', 'I think it will rain this afternoon.'],
      ['tener · ellos', 'They will have a lot of work.', 'tener → tendr-'],
      ['poder · yo', 'I don’t know if I will be able to go.', 'poder → podr-'],
      ['hacer · tú', 'What will you do after your degree?', 'hacer → har-'],
      ['decir · yo', 'I’ll tell you (all) tomorrow.', 'decir → dir-'],
      ['estar (guess)', 'Where is Pedro? – He is probably at work.'],
      ['salir · vosotros', 'You (all) will leave at eight.', 'salir → saldr-'],
    ],
  },

  'es-b1-condicional': {
    title: 'Conditional: hablaría',
    summary: 'Wishes, polite requests and advice.',
    blocks: [
      { type: 'text', text: 'You form the conditional (“would”) like the future: infinitive plus ending. The irregular stems are the same (tendr-, podr-, har- …).' },
      {
        type: 'table',
        head: ['person', 'ending', 'hablar'],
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
          ['Me gustaría viajar a Japón.', 'I would like to travel to Japan.'],
          ['¿Podrías ayudarme?', 'Could you help me?'],
          ['Yo en tu lugar hablaría con ella.', 'If I were you, I would talk to her.'],
        ],
      },
      { type: 'tip', text: 'You already know the endings from the imperfect (comía). In the conditional, however, they are attached to the whole infinitive: comería.' },
    ],
    exercises: [
      ['gustar', 'I would like to live by the beach.'],
      ['poder · tú', 'Could you close the window?', 'poder → podr-'],
      ['estudiar · yo', 'If I were you, I would study more.'],
      ['viajar · nosotros', 'With more money, we would travel more.'],
      ['hacer · tú', 'What would you do?', 'hacer → har-'],
      ['venir · ellos', 'They would come, but they are ill.', 'venir → vendr-'],
      ['tener · tú', 'You should rest.', 'tener que in the conditional = should.'],
      ['importar', 'Would you mind waiting a moment?'],
      ['decir · yo', 'I wouldn’t say that.', 'decir → dir-'],
      ['querer · vosotros', 'Would you (all) like to have dinner with us?', 'querer → querr-'],
    ],
  },

  'es-b1-subjuntivo-formas': {
    title: 'Subjunctive: the forms',
    summary: 'How to form the present subjunctive.',
    blocks: [
      { type: 'text', text: 'The subjunctive (subjuntivo) is a separate verb form for wishes, feelings and doubts. This is how you form it: take the yo form of the present, drop the -o and swap the vowel. -ar verbs get e, -er and -ir verbs get a.' },
      {
        type: 'table',
        head: ['person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hable', 'coma', 'viva'],
          ['tú', 'hables', 'comas', 'vivas'],
          ['él, ella, usted', 'hable', 'coma', 'viva'],
          ['nosotros', 'hablemos', 'comamos', 'vivamos'],
          ['vosotros', 'habléis', 'comáis', 'viváis'],
          ['ellos, ellas, ustedes', 'hablen', 'coman', 'vivan'],
        ],
      },
      { type: 'text', text: 'Because the yo form is the basis, many verbs keep their peculiarity: tener → tengo → tenga, hacer → hago → haga, salir → salgo → salga, decir → digo → diga, poder → puedo → pueda.' },
      { type: 'tip', text: 'These have completely their own forms: ser → sea, ir → vaya, estar → esté, saber → sepa, haber → haya, dar → dé.' },
    ],
    exercises: [
      ['hablar · tú', 'I want you to talk to him.'],
      ['comer · vosotros', 'I hope you (all) eat well.'],
      ['vivir · nosotros', 'It is necessary for us to live nearby.'],
      ['tener · tú', 'I wish you luck.', 'tengo → tenga'],
      ['hacer · vosotros', 'It is important that you (all) do your homework.', 'hago → haga'],
      ['ser', 'I hope it is true.', 'ser → sea'],
      ['ir · nosotros', 'I would rather we went by train.', 'ir → vaya'],
      ['estar · él', 'I don’t think he is at home.', 'estar → esté'],
      ['salir · ellos', 'My parents may go out today.', 'salgo → salga'],
      ['decir · tú', 'I need you to tell me the truth.', 'digo → diga'],
    ],
  },

  'es-b1-subjuntivo-deseos': {
    title: 'Subjunctive: wishes and requests',
    summary: 'Quiero que vengas – I want you to come.',
    blocks: [
      { type: 'text', text: 'After verbs of wanting, hoping and asking, you use the subjunctive when another person is involved: Quiero que vengas (I want you to come).' },
      {
        type: 'table',
        head: ['trigger', 'meaning'],
        rows: [
          ['querer que', 'to want someone to'],
          ['esperar que', 'to hope that'],
          ['pedir que', 'to ask someone to'],
          ['preferir que', 'to prefer that'],
          ['ojalá', 'hopefully, I hope'],
        ],
      },
      { type: 'text', text: 'If it is the same person, simply use the infinitive: Quiero venir (I want to come).' },
      { type: 'tip', text: 'Ojalá comes from Arabic and originally means “God willing”. It is always followed by the subjunctive.' },
    ],
    exercises: [
      ['venir · tú', 'I want you to come to my place.', 'vengo → venga'],
      ['aprobar · vosotros', 'I hope you (all) pass the exam.'],
      ['hacer', 'Hopefully the weather will be nice tomorrow.'],
      ['llamar · yo', 'My mother asks me to call more often.'],
      ['cenar · nosotros', 'I would rather we had dinner at home.'],
      ['ir · same person', 'I want to go to the cinema.', 'Same person → infinitive.'],
      ['leer · nosotros', 'The teacher wants us to read the book.'],
      ['poder · tú', 'I hope you can come.', 'puedo → pueda'],
      ['llegar · same person', 'We hope to arrive on time.', 'Same person → infinitive.'],
      ['decir · tú', 'Please don’t say anything.'],
    ],
  },

  'es-b1-subjuntivo-emociones': {
    title: 'Subjunctive: feelings and doubts',
    summary: 'Me alegra que estés aquí – and when the indicative stays.',
    blocks: [
      { type: 'text', text: 'The subjunctive is also used after feelings, judgements and doubts: Me alegra que estés aquí (I am glad you are here).' },
      {
        type: 'table',
        head: ['type', 'examples'],
        rows: [
          ['feeling', 'me alegra que, me molesta que, siento que'],
          ['judgement', 'es importante que, es normal que, es una pena que'],
          ['doubt', 'no creo que, dudo que, es posible que'],
        ],
      },
      { type: 'text', text: 'But: if you believe something is true, use the indicative. Creo que tiene razón (indicative). No creo que tenga razón (subjunctive).' },
      { type: 'tip', text: 'Memory aid: creo que, pienso que and es verdad que → indicative. With no in front → subjunctive.' },
    ],
    exercises: [
      ['estar · tú', 'I am glad you are here.'],
      ['venir · tú', 'It is a pity you are not coming.'],
      ['tener · él', 'I don’t think he is right.', 'no creo que → subjunctive'],
      ['tener · él', 'I think he is right.', 'creo que → indicative'],
      ['fumar · ellos', 'It bothers me that they smoke in the bar.'],
      ['estar · vosotros', 'It is normal for you (all) to be nervous.'],
      ['llegar', 'I doubt the train will arrive on time.', 'With -gar, g becomes gu: llegue.'],
      ['ser', 'It is true that it is difficult.', 'es verdad que → indicative'],
      ['estar · tú', 'I am sorry you are ill.'],
      ['llover', 'It may rain tomorrow.'],
    ],
  },

  'es-b1-imperativo': {
    title: 'Imperative: ¡habla! – ¡no hables!',
    summary: 'Commands, positive and negative.',
    blocks: [
      { type: 'text', text: 'You use the imperative to give instructions. The positive tú form is the same as the él form of the present: habla, come, escribe. For usted and ustedes you use the subjunctive.' },
      {
        type: 'table',
        head: ['person', 'hablar', 'comer', 'escribir'],
        rows: [
          ['tú', 'habla', 'come', 'escribe'],
          ['usted', 'hable', 'coma', 'escriba'],
          ['vosotros', 'hablad', 'comed', 'escribid'],
          ['ustedes', 'hablen', 'coman', 'escriban'],
        ],
      },
      { type: 'text', text: 'Irregular for tú: tener → ten, hacer → haz, venir → ven, poner → pon, salir → sal, decir → di, ir → ve, ser → sé.' },
      { type: 'text', text: 'Negative commands always use the subjunctive: no hables, no comas, no vengáis.' },
      { type: 'tip', text: 'Pronouns are attached to a positive command (dímelo) and go in front of a negative one (no me lo digas).' },
    ],
    exercises: [
      ['hablar · tú', 'Speak more slowly, please!'],
      ['venir · tú', 'Come here for a moment.', 'venir → ven'],
      ['hacer · tú', 'Do your homework now.', 'hacer → haz'],
      ['comer · tú, negative', 'Don’t eat so much sugar.', 'Negative → subjunctive.'],
      ['abrir · vosotros', 'Open your books at page ten.'],
      ['pasar · usted', 'Come in, please.', 'usted → subjunctive.'],
      ['hablar · vosotros, negative', 'Don’t talk in class.'],
      ['poner · tú', 'Set the table, please.', 'poner → pon'],
      ['decir + me · tú', 'Tell me the truth.', 'di + me becomes dime.'],
      ['ir · tú, negative', 'Don’t go out alone at night.', 'ir → vaya'],
    ],
  },

  'es-b1-por-para': {
    title: 'por or para?',
    summary: 'Two words for “for” – and how to tell them apart.',
    blocks: [
      { type: 'text', text: 'por and para can both often be translated as “for”, but they are used differently.' },
      {
        type: 'table',
        head: ['para', 'por'],
        rows: [
          ['goal, purpose: Estudio para aprender.', 'reason: Gracias por la ayuda.'],
          ['recipient: Es para ti.', 'route, through: Paseo por el parque.'],
          ['deadline: para el lunes', 'time of day: por la mañana'],
          ['direction: Salgo para Madrid.', 'price, exchange: por 10 euros'],
        ],
      },
      { type: 'tip', text: 'Rule of thumb: para looks forward (goal), por looks back (reason).' },
    ],
    exercises: [
      ['for (recipient)', 'This present is for you.'],
      ['for (reason)', 'Thanks for everything.'],
      ['in order to', 'I am learning Spanish in order to work in Mexico.'],
      ['through', 'We are walking through the centre.'],
      ['by (deadline)', 'I need the report by Friday.'],
      ['for (price)', 'I bought it for twenty euros.'],
      ['time of day', 'I work in the morning.'],
      ['to (direction)', 'The train is leaving for Barcelona.'],
      ['because of', 'I couldn’t go because of the rain.'],
      ['for (opinion)', 'For me, it is the best film.'],
    ],
  },

  'es-b1-pluscuamperfecto': {
    title: 'Past perfect: había hablado',
    summary: 'What had already happened before.',
    blocks: [
      { type: 'text', text: 'The past perfect (“had done”) describes what had already happened before another event in the past. You form it with haber in the imperfect plus the past participle.' },
      {
        type: 'table',
        head: ['person', 'haber', 'example'],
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
          ['Cuando llegué, el tren ya había salido.', 'When I arrived, the train had already left.'],
          ['Nunca había visto el mar.', 'I had never seen the sea.'],
        ],
      },
      { type: 'tip', text: 'The participles are the same as in the present perfect, including the irregular ones: hecho, visto, dicho, escrito, vuelto …' },
    ],
    exercises: [
      ['haber · ella', 'When I arrived, the class had already started.'],
      ['haber · yo', 'I had never eaten sushi before.'],
      ['haber · tú', 'Had you been to Cuba before?'],
      ['haber · nosotros', 'We had already had dinner when you called.'],
      ['haber · ellos', 'They had already sold the house.'],
      ['perder', 'He told me he had lost the keys.'],
      ['volver', 'I didn’t know you had come back.', 'volver → vuelto'],
      ['hacer', 'When we arrived, they had already made lunch.', 'hacer → hecho'],
      ['haber · vosotros', 'Had you (all) already seen the film?'],
      ['escribir', 'She had never written a book.', 'escribir → escrito'],
    ],
  },
};
