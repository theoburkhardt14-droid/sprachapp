// Englische Fassung der französischen A1-Grammatik, nach Lektions-ID.
// Französische Sätze und Antworten stehen nur in grammar-fr.js, hier steht nur die Erklärung.
// exercises: [Hinweis, Übersetzung, Begründung] in derselben Reihenfolge wie die Übungen.

export const GRAMMAR_EN_FR_A1 = {
  'fr-a1-articles': {
    title: 'Articles and gender',
    summary: "le, la, l', les, un, une, des – and au, du.",
    blocks: [
      { type: 'text', text: "Every French noun is either masculine or feminine. The article shows the gender. Before a vowel or a silent h, le and la become l'." },
      {
        type: 'table',
        head: ['', 'masculine', 'feminine', 'plural'],
        rows: [
          ['definite (the)', "le / l'", "la / l'", 'les'],
          ['indefinite (a/an)', 'un', 'une', 'des'],
        ],
      },
      { type: 'text', text: 'Rule of thumb: nouns ending in -tion, -té and -ette are feminine, nouns ending in -ment, -age and -eau are usually masculine.' },
      {
        type: 'examples',
        items: [
          ['le livre', 'the book'],
          ['la maison', 'the house'],
          ["l'ami", 'the friend'],
          ['une voiture', 'a car'],
          ['des pommes', '(some) apples'],
        ],
      },
      { type: 'tip', text: "à + le becomes au, à + les becomes aux. de + le becomes du, de + les becomes des. With la and l' nothing changes: à la gare, à l'hôtel." },
    ],
    exercises: [
      ['the', 'The house is big.'],
      ['a/an', 'I have a dog.'],
      ['the', 'The book is on the table.'],
      ['a/an', 'I would like an apple.'],
      ['the', 'The hotel is near the station.', "Before a silent h, le becomes l'."],
      ['the', 'Where is the metro station?', 'Nouns ending in -tion are feminine.'],
      ['a/an', 'It is a French cheese.', 'Nouns ending in -age are usually masculine.'],
      ['a/an · plural', 'There are children in the park.', 'In the plural the indefinite article is des.'],
      ['à + le', 'I am going to the cinema.', 'à + le becomes au.'],
      ['de + le', 'It is the teacher’s car.', 'de + le becomes du.'],
    ],
  },

  'fr-a1-pluriel': {
    title: 'Plural of nouns',
    summary: 'Usually a silent -s, sometimes -x.',
    blocks: [
      { type: 'text', text: 'In the plural you usually add -s. You cannot hear it, the pronunciation stays the same. You hear the plural in the article: les and des.' },
      {
        type: 'table',
        head: ['singular', 'plural'],
        rows: [
          ['le livre', 'les livres'],
          ['la maison', 'les maisons'],
          ['le gâteau', 'les gâteaux'],
          ['le journal', 'les journaux'],
          ['le prix', 'les prix'],
        ],
      },
      { type: 'tip', text: "Nouns ending in -s, -x or -z stay the same. Nouns ending in -eau and -eu add -x: le bateau → les bateaux. -al usually becomes -aux: l'animal → les animaux. Irregular: l'œil → les yeux." },
    ],
    exercises: [
      ['livre', 'I have two books.'],
      ['article', 'The houses are white.'],
      ['gâteau', 'There are three cakes on the table.', '-eau → -eaux.'],
      ['journal', 'I read two newspapers a day.', '-al → -aux.'],
      ['prix', 'The prices are high.', 'Nouns ending in -x stay the same.'],
      ['œil', 'She has blue eyes.', "l'œil → les yeux is irregular."],
      ['a/an · plural', 'I am buying tomatoes.'],
      ['enfant', 'We have two children.'],
      ['bateau', 'The boats are in the harbour.', '-eau → -eaux.'],
      ['animal', 'The animals at the zoo are asleep.', '-al → -aux.'],
    ],
  },

  'fr-a1-etre-avoir': {
    title: 'être and avoir',
    summary: 'to be and to have – the two most important verbs.',
    blocks: [
      { type: 'text', text: 'être (to be) and avoir (to have) are the most important verbs. Both are irregular, so it is best to learn them by heart.' },
      {
        type: 'table',
        head: ['', 'être', 'avoir'],
        rows: [
          ["je / j'", 'suis', 'ai'],
          ['tu', 'es', 'as'],
          ['il / elle / on', 'est', 'a'],
          ['nous', 'sommes', 'avons'],
          ['vous', 'êtes', 'avez'],
          ['ils / elles', 'sont', 'ont'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Je suis étudiant.', 'I am a student.'],
          ['Elle a un frère.', 'She has a brother.'],
          ['Nous sommes en retard.', 'We are late.'],
          ['Ils ont faim.', 'They are hungry.'],
        ],
      },
      { type: 'tip', text: "Age, hunger, thirst and feeling cold are expressed with avoir: J'ai vingt ans (I am twenty), j'ai faim (I am hungry), j'ai froid (I am cold)." },
    ],
    exercises: [
      ['être · je', 'I am German.'],
      ['avoir · tu', 'Do you have a pen?'],
      ['être · elle', 'She is very kind.'],
      ['avoir · nous', 'We have two cats.'],
      ['être · vous', 'Are you French?'],
      ['avoir · ils', 'They have a big house.'],
      ['avoir · je', 'I am 22 years old.', 'Age is expressed with avoir.'],
      ['être · nous', 'We are at home.'],
      ['être · tu', 'Are you tired?'],
      ['avoir · on', 'We are hungry!', 'on (one, we) is conjugated like il.'],
    ],
  },

  'fr-a1-verbes-er': {
    title: 'Verbs ending in -er',
    summary: 'parler, aimer, habiter: regular verbs in the present tense.',
    blocks: [
      { type: 'text', text: 'Most French verbs end in -er. Remove -er and add the ending. With je, tu, il and ils all forms sound the same.' },
      {
        type: 'table',
        head: ['', 'parler (to speak)', 'ending'],
        rows: [
          ['je', 'parle', '-e'],
          ['tu', 'parles', '-es'],
          ['il / elle / on', 'parle', '-e'],
          ['nous', 'parlons', '-ons'],
          ['vous', 'parlez', '-ez'],
          ['ils / elles', 'parlent', '-ent'],
        ],
      },
      {
        type: 'examples',
        items: [
          ["J'habite à Berlin.", 'I live in Berlin.'],
          ['Nous parlons français.', 'We speak French.'],
          ['Ils travaillent beaucoup.', 'They work a lot.'],
        ],
      },
      { type: 'tip', text: "Before a vowel je becomes j': j'aime, j'habite. With manger the e stays before -ons: nous mangeons. With commencer, c becomes ç: nous commençons." },
    ],
    exercises: [
      ['parler · je', 'I speak a little French.'],
      ['habiter · tu', 'Where do you live?'],
      ['travailler · elle', 'She works in a bank.'],
      ['regarder · nous', 'We are watching a film.'],
      ['aimer · vous', 'Do you like chocolate?'],
      ['écouter · ils', 'They are listening to music.', 'You cannot hear the ending -ent.'],
      ['manger · nous', 'We eat at noon.', 'With manger the e stays: mangeons.'],
      ['commencer · il', 'The class starts at nine.'],
      ['chercher · tu', 'Are you looking for your keys?'],
      ['aimer · je', 'I like travelling.', "Before a vowel je becomes j'."],
    ],
  },

  'fr-a1-negation': {
    title: 'Negation',
    summary: 'ne … pas, ne … jamais, ne … plus.',
    blocks: [
      { type: 'text', text: "Negation has two parts: ne goes before the verb, pas after it. Before a vowel ne becomes n'." },
      {
        type: 'examples',
        items: [
          ['Je ne parle pas allemand.', 'I do not speak German.'],
          ["Il n'habite pas ici.", 'He does not live here.'],
          ['Nous ne sommes pas fatigués.', 'We are not tired.'],
        ],
      },
      {
        type: 'table',
        head: ['negation', 'meaning'],
        rows: [
          ['ne … pas', 'not'],
          ['ne … jamais', 'never'],
          ['ne … plus', 'no longer, not any more'],
          ['ne … rien', 'nothing'],
          ['ne … personne', 'nobody'],
        ],
      },
      { type: 'tip', text: "After a negation un, une and des become de: J'ai un chien → Je n'ai pas de chien. In speech ne is often dropped: Je sais pas." },
    ],
    exercises: [
      ['negation · first part', 'I do not speak Chinese.'],
      ['negation · second part', 'He does not work on Mondays.'],
      ['ne before a vowel', 'She does not like coffee.', "Before a vowel ne becomes n'."],
      ['never', 'I never drink wine.'],
      ['no longer', 'He no longer lives here.'],
      ['nothing', 'I cannot see anything.'],
      ['nobody', 'There is nobody in the room.'],
      ['article after negation', 'I do not have a car.', 'After pas, une becomes de.'],
      ['article after negation', 'We do not have any children.', "de becomes d' before a vowel."],
      ['manger · vous', 'Do you not eat meat?'],
    ],
  },

  'fr-a1-adjectifs': {
    title: 'Adjectives',
    summary: 'Agreement with the noun and word order.',
    blocks: [
      { type: 'text', text: 'Adjectives agree with the noun: feminine usually with -e, plural with -s. Most of them come after the noun.' },
      {
        type: 'table',
        head: ['', 'masculine', 'feminine'],
        rows: [
          ['singular', 'petit', 'petite'],
          ['plural', 'petits', 'petites'],
          ['ending in -e', 'jeune', 'jeune'],
          ['ending in -eux', 'heureux', 'heureuse'],
          ['ending in -if', 'sportif', 'sportive'],
        ],
      },
      { type: 'text', text: 'A few short, common adjectives come before the noun: beau, bon, grand, petit, jeune, vieux, nouveau, joli.' },
      {
        type: 'examples',
        items: [
          ['une voiture rouge', 'a red car'],
          ['un petit chat', 'a small cat'],
          ['des amies françaises', 'French (female) friends'],
          ['une belle maison', 'a beautiful house'],
        ],
      },
      { type: 'tip', text: 'Irregular: beau → belle, nouveau → nouvelle, vieux → vieille, blanc → blanche, bon → bonne. Before a vowel: un bel homme, un nouvel ami, un vieil ami.' },
    ],
    exercises: [
      ['petit', 'My sister is small.', 'sœur is feminine → -e.'],
      ['noir', 'I have a black car.'],
      ['content', 'The children are happy.', 'Plural → -s.'],
      ['heureux', 'She is very happy.', '-eux → -euse.'],
      ['beau', 'It is a beautiful day.', 'beau → belle.'],
      ['sportif', 'My grandmother is sporty.', '-if → -ive.'],
      ['nouveau', 'I have a new address.'],
      ['blanc', 'The houses are white.', 'blanc → blanche, plural blanches.'],
      ['bon', 'It is a good restaurant.'],
      ['français', 'My (female) friends are French.', 'Feminine plural → -es.'],
    ],
  },

  'fr-a1-questions': {
    title: 'Asking questions',
    summary: "est-ce que, qu'est-ce que and question words.",
    blocks: [
      { type: 'text', text: 'You can ask a yes/no question in three ways: with your voice only (Tu viens ?), with est-ce que (Est-ce que tu viens ?) or formally by swapping the order (Viens-tu ?).' },
      {
        type: 'table',
        head: ['question word', 'meaning'],
        rows: [
          ['qui', 'who'],
          ["que / qu'est-ce que", 'what'],
          ['où', 'where'],
          ['quand', 'when'],
          ['comment', 'how'],
          ['pourquoi', 'why'],
          ['combien', 'how much, how many'],
          ['quel / quelle', 'which, what'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Est-ce que tu as faim ?', 'Are you hungry?'],
          ["Qu'est-ce que tu fais ?", 'What are you doing?'],
          ['Où est-ce que vous habitez ?', 'Where do you live?'],
          ['Quelle heure est-il ?', 'What time is it?'],
        ],
      },
      { type: 'tip', text: "quel agrees with the noun: quel livre, quelle ville, quels livres, quelles villes. Before a vowel que becomes qu'." },
    ],
    exercises: [
      ['yes/no question', 'Do you speak English?'],
      ['where', 'Where is the station?'],
      ['what', 'What are you eating?'],
      ['when', 'When does the train leave?'],
      ['how', 'How are you?'],
      ['why', 'Why are you laughing?'],
      ['who', 'Who is that man?'],
      ['how much', 'How much does this book cost?'],
      ['which (feminine)', 'What is your favourite colour?', 'couleur is feminine → quelle.'],
      ['which (masculine)', 'How old are you?', 'âge is masculine → quel.'],
    ],
  },

  'fr-a1-irreguliers': {
    title: 'Important irregular verbs',
    summary: 'aller, faire, prendre, vouloir, pouvoir.',
    blocks: [
      { type: 'text', text: 'Some very common verbs are irregular. Here are the five most important ones after être and avoir.' },
      {
        type: 'table',
        head: ['', 'aller', 'faire', 'prendre', 'vouloir', 'pouvoir'],
        rows: [
          ['je', 'vais', 'fais', 'prends', 'veux', 'peux'],
          ['tu', 'vas', 'fais', 'prends', 'veux', 'peux'],
          ['il / elle', 'va', 'fait', 'prend', 'veut', 'peut'],
          ['nous', 'allons', 'faisons', 'prenons', 'voulons', 'pouvons'],
          ['vous', 'allez', 'faites', 'prenez', 'voulez', 'pouvez'],
          ['ils / elles', 'vont', 'font', 'prennent', 'veulent', 'peuvent'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Je vais à Paris.', 'I am going to Paris.'],
          ["Qu'est-ce que vous faites ?", 'What are you doing?'],
          ['Nous prenons le train.', 'We are taking the train.'],
          ["Tu peux m'aider ?", 'Can you help me?'],
        ],
      },
      { type: 'tip', text: 'vouloir and pouvoir are followed by the infinitive: Je veux partir. Tu peux venir ? To order politely, say je voudrais (I would like).' },
    ],
    exercises: [
      ['aller · je', 'I am going to the market.'],
      ['aller · nous', 'We are going to the beach.'],
      ['faire · tu', 'What are you doing tonight?'],
      ['faire · vous', 'Do you do any sport?', 'faites is irregular.'],
      ['aller · ils', 'They are going on holiday.'],
      ['prendre · je', 'I will have a coffee.'],
      ['prendre · elles', 'They take the bus.', 'Plural forms have a double n.'],
      ['vouloir · tu', 'Do you want a tea?'],
      ['pouvoir · nous', 'We cannot come.'],
      ['faire · ils', 'They are doing the shopping.'],
    ],
  },
};
