// Englische Fassung der französischen A2-Grammatik, nach Lektions-ID.
// Französische Sätze und Antworten stehen nur in grammar-fr-a2.js, hier steht nur die Erklärung.
// exercises: [Hinweis, Übersetzung, Begründung] in derselben Reihenfolge wie die Übungen.

export const GRAMMAR_EN_FR_A2 = {
  'fr-a2-passe-compose': {
    title: 'Passé composé with avoir',
    summary: 'Saying what happened: avoir + past participle.',
    blocks: [
      { type: 'text', text: 'The passé composé tells what happened. It is made of avoir in the present tense and the past participle.' },
      {
        type: 'table',
        head: ['infinitive', 'past participle'],
        rows: [
          ['parler', 'parlé'],
          ['finir', 'fini'],
          ['vendre', 'vendu'],
          ['faire', 'fait'],
          ['prendre', 'pris'],
          ['voir', 'vu'],
          ['boire', 'bu'],
          ['être', 'été'],
          ['avoir', 'eu'],
        ],
      },
      {
        type: 'examples',
        items: [
          ["J'ai mangé une pizza.", 'I ate a pizza.'],
          ['Nous avons fini le travail.', 'We have finished the work.'],
          ["Ils n'ont pas compris.", 'They did not understand.'],
        ],
      },
      { type: 'tip', text: "Rule: -er → -é, -ir → -i, -re → -u. The negation goes around avoir: Je n'ai pas vu le film." },
    ],
    exercises: [
      ['manger', 'I ate at the restaurant.'],
      ['avoir · tu', 'Have you seen this film?'],
      ['finir', 'We have finished our homework.', '-ir → -i.'],
      ['vendre', 'She sold her car.', '-re → -u.'],
      ['faire', 'They went for a walk.'],
      ['prendre', 'I took the train.'],
      ['avoir · vous', 'Did you sleep well?'],
      ['boire', 'He drank too much coffee.'],
      ['comprendre', 'I did not understand the question.', 'Like prendre: compris.'],
      ['être', 'We were very pleased.'],
    ],
  },

  'fr-a2-passe-compose-etre': {
    title: 'Passé composé with être',
    summary: 'Movement and change: je suis allé, elle est partie.',
    blocks: [
      { type: 'text', text: 'Verbs of movement and change form the passé composé with être. The past participle then agrees with the subject.' },
      {
        type: 'table',
        head: ['infinitive', 'past participle'],
        rows: [
          ['aller', 'allé'],
          ['venir', 'venu'],
          ['arriver', 'arrivé'],
          ['partir', 'parti'],
          ['entrer', 'entré'],
          ['sortir', 'sorti'],
          ['rester', 'resté'],
          ['naître', 'né'],
          ['mourir', 'mort'],
          ['tomber', 'tombé'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Je suis allé à Paris.', 'I went to Paris.'],
          ['Elle est arrivée hier.', 'She arrived yesterday.'],
          ['Nous sommes restés à la maison.', 'We stayed at home.'],
        ],
      },
      { type: 'tip', text: 'Feminine: + e (elle est partie), plural: + s (ils sont partis), feminine plural: + es (elles sont parties). All reflexive verbs also take être: Je me suis levé.' },
    ],
    exercises: [
      ['être · je', 'I went to the cinema.'],
      ['arriver', 'She arrived at eight o’clock.', 'Feminine → -e.'],
      ['partir', 'We left early.', 'Plural → -s.'],
      ['être · ils', 'They came by train.'],
      ['rester', 'They (f) stayed at home.', 'Feminine plural → -es.'],
      ['sortir', 'Did you go out last night?'],
      ['naître', 'My grandfather was born in 1950.'],
      ['tomber', 'She fell over in the street.', 'Feminine → -e.'],
      ['être · vous', 'Did you come in through the garden?'],
      ['venir', 'He came with his sister.'],
    ],
  },

  'fr-a2-futur-proche': {
    title: 'Going to and have just',
    summary: 'aller + infinitive and venir de + infinitive.',
    blocks: [
      { type: 'text', text: 'For plans use aller + infinitive (futur proche). For something that has just happened use venir de + infinitive (passé récent).' },
      {
        type: 'table',
        head: ['', 'futur proche', 'passé récent'],
        rows: [
          ['je', 'je vais partir', 'je viens de partir'],
          ['tu', 'tu vas partir', 'tu viens de partir'],
          ['il / elle', 'il va partir', 'il vient de partir'],
          ['nous', 'nous allons partir', 'nous venons de partir'],
          ['vous', 'vous allez partir', 'vous venez de partir'],
          ['ils / elles', 'ils vont partir', 'ils viennent de partir'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Il va pleuvoir.', 'It is going to rain.'],
          ['Nous allons visiter Lyon.', 'We are going to visit Lyon.'],
          ["Je viens d'arriver.", 'I have just arrived.'],
        ],
      },
      { type: 'tip', text: "The negation goes around aller: Je ne vais pas sortir. Before a vowel de becomes d': Elle vient d'appeler." },
    ],
    exercises: [
      ['aller · je', 'I am leaving tomorrow.'],
      ['aller · nous', 'We are going to eat at the restaurant.'],
      ['infinitive · to rain', 'It is going to rain tonight.'],
      ['aller · ils', 'They are moving in May.'],
      ['aller · tu', 'Are you coming to the party?'],
      ['venir · je', 'I have just finished my work.', 'venir de = to have just done something.'],
      ['venir …', 'The train has just left.'],
      ['venir · nous', 'We have just arrived.'],
      ['venir … before a vowel', 'She has just called.', "de becomes d' before a vowel."],
      ['infinitive · to go out', 'I am not going out tonight.', 'The negation goes around aller.'],
    ],
  },

  'fr-a2-pronoms': {
    title: 'Object pronouns',
    summary: 'le, la, les, lui, leur – him, her, them.',
    blocks: [
      { type: 'text', text: 'Object pronouns replace a noun and go before the verb. For the direct object (whom or what?) use le, la, les; for the indirect object (to whom?) use lui and leur.' },
      {
        type: 'table',
        head: ['', 'direct (whom?)', 'indirect (to whom?)'],
        rows: [
          ['me', 'me', 'me'],
          ['you', 'te', 'te'],
          ['him', 'le', 'lui'],
          ['her', 'la', 'lui'],
          ['us', 'nous', 'nous'],
          ['you (plural / polite)', 'vous', 'vous'],
          ['them', 'les', 'leur'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Je le vois.', 'I can see him.'],
          ['Tu la connais ?', 'Do you know her?'],
          ['Je lui téléphone.', 'I am phoning him.'],
          ['Nous leur écrivons.', 'We are writing to them.'],
        ],
      },
      { type: 'tip', text: "Before a vowel me, te, le and la become m', t', l': Je l'aime. With an infinitive the pronoun goes before the infinitive: Je vais le faire." },
    ],
    exercises: [
      ['him', 'Can you see Paul? – Yes, I can see him.'],
      ['her', 'Do you know Marie? – Yes, I know her.'],
      ['them', 'Where are my keys? I cannot find them.'],
      ['her (to her)', 'I am phoning my mother. I am phoning her.', 'téléphoner à → indirect object.'],
      ['them (to them)', 'I am writing to my parents. I am writing to them.'],
      ['me · before a vowel', 'Will you help me?', "me becomes m' before a vowel."],
      ['him / it', 'That film? I am going to watch it tonight.', 'The pronoun goes before the infinitive.'],
      ['you (to you)', 'I am giving you my number.'],
      ['us (to us)', 'The teacher explains the rule to us.'],
      ['him (to him)', 'Are you talking to Luc? – Yes, I am talking to him.'],
    ],
  },

  'fr-a2-reflexifs': {
    title: 'Reflexive verbs',
    summary: 'se lever, s’appeler, se coucher.',
    blocks: [
      { type: 'text', text: 'Reflexive verbs have a pronoun that refers back to the subject, like “to wash oneself”. In the dictionary they are listed with se.' },
      {
        type: 'table',
        head: ['', 'se lever (to get up)'],
        rows: [
          ['je', 'me lève'],
          ['tu', 'te lèves'],
          ['il / elle / on', 'se lève'],
          ['nous', 'nous levons'],
          ['vous', 'vous levez'],
          ['ils / elles', 'se lèvent'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Je me lève à sept heures.', 'I get up at seven o’clock.'],
          ["Elle s'appelle Claire.", 'Her name is Claire.'],
          ['Nous nous amusons bien.', 'We are having a lot of fun.'],
        ],
      },
      { type: 'tip', text: "Before a vowel: m', t', s' (je m'appelle). Negation: Je ne me lève pas. In the passé composé with être: Je me suis levé." },
    ],
    exercises: [
      ['pronoun · je', 'I get up early.'],
      ['pronoun · tu before a vowel', 'What is your name?', "te becomes t' before a vowel."],
      ['pronoun · il', 'He shaves in the morning.'],
      ['pronoun · nous', 'We rest on Sundays.'],
      ['pronoun · vous', 'You get dressed quickly.'],
      ['se coucher · ils', 'The children go to bed at eight.'],
      ['se doucher · tu', 'Do you shower in the evening?'],
      ['pronoun · je', 'I do not feel well.', 'The negation goes around the pronoun and the verb.'],
      ['se lever · past participle', 'She got up at six.', 'With être → the past participle agrees.'],
      ['être · nous', 'We had a lot of fun.'],
    ],
  },

  'fr-a2-partitif': {
    title: 'Partitive article',
    summary: "du, de la, de l', des – and de after quantities.",
    blocks: [
      { type: 'text', text: 'For an unspecified amount of something you cannot count (bread, water, patience) French uses the partitive article: de + definite article. English often uses “some” or no article at all.' },
      {
        type: 'table',
        head: ['', 'partitive article', 'example'],
        rows: [
          ['masculine', 'du', 'du pain'],
          ['feminine', 'de la', 'de la confiture'],
          ['before a vowel', "de l'", "de l'eau"],
          ['plural', 'des', 'des pâtes'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Je bois du café.', 'I drink coffee.'],
          ['Tu veux de la soupe ?', 'Do you want some soup?'],
          ["Il faut de l'huile.", 'You need some oil.'],
        ],
      },
      { type: 'tip', text: 'After a negation and after quantities only de is used: Je ne bois pas de café. Un kilo de pommes, beaucoup de temps, un peu de sucre.' },
    ],
    exercises: [
      ['masculine', 'I am eating bread.'],
      ['feminine', 'Do you want some jam?'],
      ['before a vowel', 'I am drinking water.'],
      ['plural', 'We are buying pasta.'],
      ['after a negation', 'There is no milk.', 'After pas only de is used.'],
      ['after a quantity', 'A kilo of tomatoes, please.', 'After quantities only de is used.'],
      ['masculine', 'It takes courage.'],
      ['after beaucoup', 'I have a lot of work.'],
      ['masculine', 'She puts sugar in her tea.'],
      ['feminine', 'You are lucky!'],
    ],
  },

  'fr-a2-imparfait': {
    title: 'Imparfait',
    summary: 'The past: habits, states and background.',
    blocks: [
      { type: 'text', text: 'The imparfait describes the past: states, habits and background (“it used to be …”). Single events are in the passé composé.' },
      {
        type: 'table',
        head: ['', 'ending', 'parler'],
        rows: [
          ['je', '-ais', 'parlais'],
          ['tu', '-ais', 'parlais'],
          ['il / elle', '-ait', 'parlait'],
          ['nous', '-ions', 'parlions'],
          ['vous', '-iez', 'parliez'],
          ['ils / elles', '-aient', 'parlaient'],
        ],
      },
      { type: 'text', text: "The stem comes from the nous form in the present: nous faisons → je faisais, nous prenons → je prenais. The only exception: être → j'étais." },
      {
        type: 'examples',
        items: [
          ["Quand j'étais petit, j'habitais à Lyon.", 'When I was little, I lived in Lyon.'],
          ['Il faisait beau.', 'The weather was nice.'],
          ['Je lisais quand tu as appelé.', 'I was reading when you called.'],
        ],
      },
      { type: 'tip', text: "Typical words for the imparfait: autrefois (in the past), d'habitude (usually), tous les jours (every day), quand j'étais petit (when I was little)." },
    ],
    exercises: [
      ['jouer · je', 'When I was little, I used to play football.'],
      ['faire · il', 'It was very hot yesterday.', 'nous faisons → faisait.'],
      ['habiter · nous', 'We used to live in Paris.'],
      ['être · tu', 'Were you tired?', 'être is the only exception: ét-.'],
      ['avoir · ils', 'They had a dog.'],
      ['lire · elle', 'She was reading when I arrived.', 'Background → imparfait.'],
      ['manger · nous', 'We usually ate at noon.', 'Habit → imparfait.'],
      ['parler · vous', 'Did you speak French at school?'],
      ['pleuvoir · il', 'It rained all day.'],
      ['vouloir · je', 'I wanted to talk to you.'],
    ],
  },

  'fr-a2-comparatif': {
    title: 'Comparing',
    summary: 'plus … que, aussi … que, le meilleur.',
    blocks: [
      { type: 'text', text: 'To compare, put plus (more), moins (less) or aussi (as) before the adjective and que after it.' },
      {
        type: 'table',
        head: ['comparison', 'example', 'meaning'],
        rows: [
          ['plus … que', 'plus grand que', 'bigger than'],
          ['moins … que', 'moins cher que', 'cheaper than'],
          ['aussi … que', 'aussi rapide que', 'as fast as'],
          ['le plus …', 'le plus grand', 'the biggest'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Paris est plus grand que Lyon.', 'Paris is bigger than Lyon.'],
          ['Le train est aussi rapide que la voiture.', 'The train is as fast as the car.'],
          ["C'est la plus belle ville de France.", 'It is the most beautiful city in France.'],
        ],
      },
      { type: 'tip', text: "Irregular: bon → meilleur (better), le meilleur (the best). For adverbs: bien → mieux (better). Before a vowel que becomes qu'." },
    ],
    exercises: [
      ['more', 'Paul is taller than his brother.'],
      ['less', 'The bus is cheaper than the taxi.'],
      ['as', 'She is as sporty as me.'],
      ['than', 'This cake is sweeter than the other one.'],
      ['bon · better', 'This restaurant is better than the other one.', 'bon → meilleur.'],
      ['bien · better', 'You speak French better than me.', 'Adverb: bien → mieux.'],
      ['the most …', 'It is the most beautiful beach in the area.'],
      ['the best', 'It is the best film of the year.'],
      ['haut', 'Mont Blanc is the highest mountain in the Alps.', 'montagne is feminine → haute.'],
      ['than · before a vowel', 'He is older than her.', "que becomes qu' before a vowel."],
    ],
  },
};
