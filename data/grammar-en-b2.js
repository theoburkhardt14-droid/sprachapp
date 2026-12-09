// Englische Fassung der B2-Grammatik-Lektionen, nach Lektions-ID.
// exercises: [Hinweis, Übersetzung, Begründung] in derselben Reihenfolge wie in grammar-es-b2.js.

export const GRAMMAR_EN_B2 = {
  'es-b2-imperfecto-subjuntivo': {
    title: 'Past subjunctive: hablara',
    summary: 'Quería que vinieras – wishes and feelings in the past.',
    blocks: [
      { type: 'text', text: 'You form the past subjunctive from the ellos form of the preterite: hablaron → drop -ron → habla- + ending. This also works for irregular verbs: tuvieron → tuviera, fueron → fuera.' },
      {
        type: 'table',
        head: ['person', 'hablar', 'tener', 'ser / ir'],
        rows: [
          ['yo', 'hablara', 'tuviera', 'fuera'],
          ['tú', 'hablaras', 'tuvieras', 'fueras'],
          ['él, ella, usted', 'hablara', 'tuviera', 'fuera'],
          ['nosotros', 'habláramos', 'tuviéramos', 'fuéramos'],
          ['vosotros', 'hablarais', 'tuvierais', 'fuerais'],
          ['ellos, ellas, ustedes', 'hablaran', 'tuvieran', 'fueran'],
        ],
      },
      { type: 'text', text: 'You need it when the trigger is in the past or in the conditional: Quería que vinieras. Me gustaría que me llamaras.' },
      { type: 'tip', text: 'There are also forms in -se (hablase, tuviese). They mean the same and are common in Spain. The app accepts both.' },
    ],
    exercises: [
      ['venir · tú', 'I wanted you to come to the party.', 'vinieron → viniera'],
      ['llamar · tú', 'I would like you to call me more often.'],
      ['estudiar · yo', 'My parents wanted me to study medicine.'],
      ['tener · yo', 'If only I had more time.', 'ojalá + past subjunctive = a wish that is unlikely to come true.'],
      ['hablar · nosotros', 'The teacher asked us to speak Spanish.', 'The nosotros form has an accent.'],
      ['ser', 'I didn’t think it would be so difficult.'],
      ['llegar · ellos', 'It was important that they arrived on time.'],
      ['poder · vosotros', 'I was glad you (all) could come.', 'pudieron → pudiera'],
      ['saber · tú', 'I told you so that you would know.', 'supieron → supiera'],
      ['hacer · él', 'I asked him to make dinner.', 'hicieron → hiciera'],
    ],
  },

  'es-b2-condicionales': {
    title: 'Conditional sentences with si',
    summary: 'Si tuviera dinero, viajaría – real, unlikely, impossible.',
    blocks: [
      {
        type: 'table',
        head: ['type', 'si clause', 'main clause', 'example'],
        rows: [
          ['real', 'present', 'present, future or imperative', 'Si llueve, me quedo en casa.'],
          ['unlikely', 'past subjunctive', 'conditional', 'Si tuviera dinero, viajaría.'],
          ['impossible (in the past)', 'hubiera + participle', 'habría + participle', 'Si hubiera estudiado, habría aprobado.'],
        ],
      },
      { type: 'text', text: 'The future or conditional never comes after si. So not “si tendría” but “si tuviera”.' },
      { type: 'tip', text: 'hubiera is the past subjunctive of haber: hubiera, hubieras, hubiera, hubiéramos, hubierais, hubieran. habría is the conditional: habría, habrías, habría …' },
    ],
    exercises: [
      ['llover · real', 'If it rains, we stay at home.', 'Real condition → present.'],
      ['tener · yo', 'If I had money, I would travel around the world.'],
      ['comprar · yo', 'If I were rich, I would buy a house by the beach.', 'Main clause → conditional.'],
      ['haber · yo', 'If I had studied, I would have passed.'],
      ['haber · tú · main clause', 'If you had come, you would have had fun.'],
      ['venir · tú · real', 'If you come tomorrow, I’ll show you the city.'],
      ['ganar · tú', 'What would you do if you won the lottery?'],
      ['poder · yo', 'If I could, I would help you.'],
      ['llamar + me · imperative', 'If you have time, call me.'],
      ['haber · yo', 'If I had known, I wouldn’t have come.'],
    ],
  },

  'es-b2-temporales': {
    title: 'cuando + subjunctive',
    summary: 'Cuando llegues, llámame – time clauses about the future.',
    blocks: [
      { type: 'text', text: 'After cuando, en cuanto (as soon as), hasta que (until) and después de que (after) you use the subjunctive when talking about the future. For habits or the past you use the indicative.' },
      {
        type: 'table',
        head: ['future → subjunctive', 'habit or past → indicative'],
        rows: [
          ['Cuando llegues, llámame.', 'Cuando llego, siempre te llamo.'],
          ['En cuanto termine, salgo.', 'En cuanto terminé, salí.'],
          ['Espera hasta que vuelva.', 'Esperé hasta que volvió.'],
        ],
      },
      { type: 'tip', text: 'antes de que (before) always takes the subjunctive, even in the past: Salí antes de que llegara.' },
    ],
    exercises: [
      ['llegar · tú', 'When you get home, write to me.', 'Future → subjunctive.'],
      ['llegar · yo · habit', 'When I get home, I always have dinner.', 'Habit → indicative.'],
      ['terminar · yo', 'As soon as I finish work, I’ll leave.'],
      ['volver · tú', 'We will wait until you come back.', 'vuelvo → vuelva'],
      ['salir · tú', 'Call me before you leave.', 'antes de que → always subjunctive.'],
      ['ser · yo · past', 'When I was young, I lived in Paris.', 'Past → indicative.'],
      ['tener · yo', 'When I have time, I will read the book.'],
      ['terminar · ellas', 'After classes finish, we’re going to the beach.'],
      ['empezar · past', 'I left before it started to rain.', 'antes de que in the past → past subjunctive.'],
      ['saber · yo', 'I’ll tell you when I know.', 'saber → sepa'],
    ],
  },

  'es-b2-aunque': {
    title: 'aunque: although or even if?',
    summary: 'Aunque llueve or aunque llueva – the difference.',
    blocks: [
      { type: 'text', text: 'aunque means “although” or “even if”. With the indicative the statement is a fact. With the subjunctive it is only possible or does not matter to you.' },
      {
        type: 'table',
        head: ['aunque + indicative', 'aunque + subjunctive'],
        rows: [
          ['Aunque llueve, salgo. (It really is raining.)', 'Aunque llueva, saldré. (It might rain – it doesn’t matter.)'],
          ['fact, new information', 'possibility or information already known'],
        ],
      },
      { type: 'text', text: 'Similar expressions: a pesar de que (although), por mucho que (however much, always with the subjunctive), aun así (even so).' },
      { type: 'tip', text: 'Unrealistic: Aunque tuviera dinero, no lo compraría (even if I had money, I wouldn’t buy it).' },
    ],
    exercises: [
      ['llover · fact', 'Although it is raining, we are going out.', 'It really is raining → indicative.'],
      ['llover · possibility', 'Even if it rains tomorrow, we will go to the beach.', 'Possibility → subjunctive.'],
      ['estudiar · tú', 'However much you study, you won’t learn everything.', 'por mucho que → subjunctive.'],
      ['estar · yo · fact', 'Although I was tired, I finished the work.'],
      ['ser · fact', 'Although it is expensive, I am buying it.'],
      ['pedir · tú', 'Even if you ask me, I’m not going.', 'pido → pida'],
      ['tener · yo', 'Even if I had time, I wouldn’t go.'],
      ['even so', 'It is difficult; even so, I will try.'],
      ['ser · possibility', 'Even if it is late, call me.'],
      ['tener · yo · fact', 'Although I am not hungry, I will eat something.'],
    ],
  },

  'es-b2-finales': {
    title: 'para que, sin que, a no ser que',
    summary: 'Purposes and conditions – always with the subjunctive.',
    blocks: [
      { type: 'text', text: 'These expressions are always followed by the subjunctive:' },
      {
        type: 'table',
        head: ['expression', 'meaning', 'example'],
        rows: [
          ['para que', 'so that', 'Te lo explico para que lo entiendas.'],
          ['sin que', 'without (someone doing something)', 'Salió sin que lo viéramos.'],
          ['a no ser que', 'unless', 'Iré, a no ser que llueva.'],
          ['con tal de que', 'provided that', 'Te ayudo con tal de que me invites.'],
        ],
      },
      { type: 'text', text: 'If it is the same person, use the infinitive: Estudio para aprender. But: Estudio para que mis padres estén contentos.' },
      { type: 'tip', text: 'In the past the past subjunctive follows: Te lo expliqué para que lo entendieras.' },
    ],
    exercises: [
      ['entender · tú', 'I’ll explain it to you so that you understand it.', 'entiendo → entienda'],
      ['oír · ellos', 'Speak louder so that they can hear you.', 'oigo → oiga'],
      ['ver · past', 'He left without anyone seeing him.'],
      ['llover', 'I’ll go to the party unless it rains.'],
      ['conducir · tú', 'I’ll lend you the car provided that you drive carefully.', 'conduzco → conduzca'],
      ['trabajar · same person', 'I am learning Spanish in order to work in Chile.', 'Same person → infinitive.'],
      ['estar · tú · past', 'I told you so that you would be prepared.'],
      ['entrar', 'Close the door so that the cold doesn’t get in.'],
      ['ayudar · tú', 'I can’t do it without you helping me.'],
      ['ser · vosotros', 'I did it so that you (all) would be happy.'],
    ],
  },

  'es-b2-relativos': {
    title: 'Relative clauses: que, donde, lo que',
    summary: 'Busco un piso que tenga terraza – also with the subjunctive.',
    blocks: [
      { type: 'text', text: 'Relative clauses join two statements. The most common relative pronoun is que (who, which, that).' },
      {
        type: 'table',
        head: ['pronoun', 'use', 'example'],
        rows: [
          ['que', 'people and things', 'El libro que leo es bueno.'],
          ['quien / quienes', 'people after a preposition', 'La chica con quien hablé es médica.'],
          ['donde', 'place', 'La ciudad donde vivo es pequeña.'],
          ['lo que', 'what, the thing that', 'No entiendo lo que dices.'],
          ['el que / la que', 'after a preposition', 'La casa en la que vivo es vieja.'],
        ],
      },
      { type: 'text', text: 'Subjunctive in a relative clause: when what you are looking for is unknown or may not exist at all. Busco un piso que tenga terraza (any flat). But: Vivo en un piso que tiene terraza (this flat exists).' },
      { type: 'tip', text: 'The subjunctive also follows no hay nadie que and no conozco a nadie que: No hay nadie que lo sepa.' },
    ],
    exercises: [
      ['relative pronoun', 'The book you gave me is great.'],
      ['what', 'I don’t understand what you are saying.'],
      ['place', 'The town where I was born is very small.'],
      ['person after a preposition', 'The girl I talked to is a doctor.'],
      ['tener · unknown', 'I am looking for a flat that has a terrace.', 'Any flat → subjunctive.'],
      ['tener · known', 'I live in a flat that has a terrace.', 'The flat exists → indicative.'],
      ['hablar', 'I don’t know anyone who speaks Chinese.', 'no … nadie que → subjunctive.'],
      ['saber', 'Does anyone know the answer?', 'Unclear whether anyone exists → subjunctive.'],
      ['after a preposition · empresa', 'The company I work for is German.', 'empresa is feminine → la que.'],
      ['what', 'Do what you want.'],
    ],
  },

  'es-b2-estilo-indirecto': {
    title: 'Reported speech',
    summary: 'Dijo que vendría – reporting what someone said.',
    blocks: [
      { type: 'text', text: 'In reported speech you pass on what someone said. If the introducing verb is in the past (dijo que …), the tenses shift back.' },
      {
        type: 'table',
        head: ['direct', 'reported (dijo que …)'],
        rows: [
          ['present: “Estoy cansado.”', 'imperfect: estaba cansado'],
          ['present perfect or preterite: “He terminado.”', 'past perfect: había terminado'],
          ['future: “Vendré.”', 'conditional: vendría'],
          ['imperative: “¡Ven!”', 'past subjunctive: que viniera'],
        ],
      },
      { type: 'text', text: 'Expressions of place and time change too: hoy → aquel día, mañana → al día siguiente, aquí → allí.' },
      { type: 'tip', text: 'If the introducing verb is in the present (dice que …), the tenses stay the same: Dice que está cansado.' },
    ],
    exercises: [
      ['estar', 'He said he was tired.', 'Present → imperfect.'],
      ['venir', 'He said he would come the next day.', 'Future → conditional.'],
      ['haber', 'She said she had finished.', 'Present perfect → past perfect.'],
      ['venir', 'He asked me to come.', 'Imperative → past subjunctive.'],
      ['tener · dice que', 'He says he is hungry.', 'Introducing verb in the present → no shift.'],
      ['haber', 'She said she had bought bread.', 'Preterite → past perfect.'],
      ['hacer', 'He told me not to make any noise.'],
      ['aquí →', 'They said they lived there.', 'aquí → allí'],
      ['if, whether', 'He asked me if I had time.', 'Yes/no question → si.'],
      ['poder', 'He said he could help me.', 'Future → conditional.'],
    ],
  },

  'es-b2-perifrasis': {
    title: 'Verb phrases: acabar de, seguir, llevar',
    summary: 'Just done, still doing, doing for – describing how an action unfolds.',
    blocks: [
      { type: 'text', text: 'Verb phrases (periphrases) consist of an auxiliary verb and an infinitive or gerund. They show how an action unfolds.' },
      {
        type: 'table',
        head: ['form', 'meaning', 'example'],
        rows: [
          ['acabar de + infinitive', 'to have just done', 'Acabo de llegar.'],
          ['volver a + infinitive', 'to do again', 'Volvió a llamar.'],
          ['dejar de + infinitive', 'to stop doing', 'Dejé de fumar.'],
          ['seguir + gerund', 'to still be doing', 'Sigo viviendo aquí.'],
          ['llevar + time + gerund', 'to have been doing for …', 'Llevo dos años estudiando español.'],
          ['ponerse a + infinitive', 'to start doing', 'Se puso a llorar.'],
        ],
      },
      { type: 'tip', text: 'The gerund ends in -ando (-ar) or -iendo (-er, -ir): hablando, comiendo, viviendo. Irregular: leer → leyendo, dormir → durmiendo, decir → diciendo.' },
    ],
    exercises: [
      ['acabar · yo', 'I have just got home.'],
      ['estudiar', 'I have been learning Spanish for three years.', 'llevar + time + gerund'],
      ['preposition', 'My father has stopped smoking.'],
      ['vivir', 'She still lives in Madrid.', 'seguir + gerund'],
      ['preposition', 'The boss called again.'],
      ['llorar', 'Suddenly she started to cry.'],
      ['llevar · tú', 'How long have you been working here?'],
      ['leer', 'I am still reading the same book.', 'leer → leyendo'],
      ['hacer', 'Don’t do that again.'],
      ['comer', 'We have just eaten.'],
    ],
  },
};
