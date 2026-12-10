// Grammatik-Lektionen Französisch A2, selbst geschrieben für diese App.
// Schreibweise der Lektionen: siehe grammar-lesson.js. IDs nie ändern.

import { makeLesson } from './grammar-lesson.js';

const lesson = makeLesson('A2', 'fr');

export const FR_A2_LESSONS = [
  lesson(
    'fr-a2-passe-compose',
    1,
    'Passé composé mit avoir',
    'Erzählen, was passiert ist: avoir + Partizip.',
    [
      { type: 'text', text: 'Das passé composé erzählt, was passiert ist. Es besteht aus avoir im Präsens und dem Partizip.' },
      {
        type: 'table',
        head: ['Infinitiv', 'Partizip'],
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
          ["J'ai mangé une pizza.", 'Ich habe eine Pizza gegessen.'],
          ['Nous avons fini le travail.', 'Wir haben die Arbeit beendet.'],
          ["Ils n'ont pas compris.", 'Sie haben es nicht verstanden.'],
        ],
      },
      { type: 'tip', text: "Regel: -er → -é, -ir → -i, -re → -u. Die Verneinung umschließt avoir: Je n'ai pas vu le film." },
    ],
    [
      ["J'ai {{mangé}} au restaurant.", 'manger', 'Ich habe im Restaurant gegessen.'],
      ['Tu {{as}} vu ce film ?', 'avoir · tu', 'Hast du diesen Film gesehen?'],
      ['Nous avons {{fini}} nos devoirs.', 'finir', 'Wir haben unsere Hausaufgaben fertig.', '-ir → -i.'],
      ['Elle a {{vendu}} sa voiture.', 'vendre', 'Sie hat ihr Auto verkauft.', '-re → -u.'],
      ['Ils ont {{fait}} une promenade.', 'faire', 'Sie haben einen Spaziergang gemacht.'],
      ["J'ai {{pris}} le train.", 'prendre', 'Ich habe den Zug genommen.'],
      ['Vous {{avez}} bien dormi ?', 'avoir · vous', 'Haben Sie gut geschlafen?'],
      ['Il a {{bu}} trop de café.', 'boire', 'Er hat zu viel Kaffee getrunken.'],
      ["Je n'ai pas {{compris}} la question.", 'comprendre', 'Ich habe die Frage nicht verstanden.', 'Wie prendre: compris.'],
      ['Nous avons {{été}} très contents.', 'être', 'Wir waren sehr zufrieden.'],
    ]
  ),

  lesson(
    'fr-a2-passe-compose-etre',
    2,
    'Passé composé mit être',
    'Bewegung und Veränderung: je suis allé, elle est partie.',
    [
      { type: 'text', text: 'Verben der Bewegung und der Veränderung bilden das passé composé mit être. Das Partizip richtet sich dann nach dem Subjekt.' },
      {
        type: 'table',
        head: ['Infinitiv', 'Partizip'],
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
          ['Je suis allé à Paris.', 'Ich bin nach Paris gefahren.'],
          ['Elle est arrivée hier.', 'Sie ist gestern angekommen.'],
          ['Nous sommes restés à la maison.', 'Wir sind zu Hause geblieben.'],
        ],
      },
      { type: 'tip', text: 'Weiblich: + e (elle est partie), Plural: + s (ils sont partis), weiblich Plural: + es (elles sont parties). Auch alle reflexiven Verben stehen mit être: Je me suis levé.' },
    ],
    [
      ['Je {{suis}} allé au cinéma.', 'être · je', 'Ich bin ins Kino gegangen.'],
      ['Elle est {{arrivée}} à huit heures.', 'arriver', 'Sie ist um acht Uhr angekommen.', 'Weiblich → -e.'],
      ['Nous sommes {{partis}} tôt.', 'partir', 'Wir sind früh losgefahren.', 'Plural → -s.'],
      ['Ils {{sont}} venus en train.', 'être · ils', 'Sie sind mit dem Zug gekommen.'],
      ['Elles sont {{restées}} à la maison.', 'rester', 'Sie sind zu Hause geblieben.', 'Weiblich Plural → -es.'],
      ['Tu es {{sorti}} hier soir ?', 'sortir', 'Bist du gestern Abend ausgegangen?'],
      ['Mon grand-père est {{né}} en 1950.', 'naître', 'Mein Opa wurde 1950 geboren.'],
      ['Elle est {{tombée}} dans la rue.', 'tomber', 'Sie ist auf der Straße hingefallen.', 'Weiblich → -e.'],
      ['Vous {{êtes}} entrés par le jardin ?', 'être · vous', 'Seid ihr durch den Garten hereingekommen?'],
      ['Il est {{venu}} avec sa sœur.', 'venir', 'Er ist mit seiner Schwester gekommen.'],
    ]
  ),

  lesson(
    'fr-a2-futur-proche',
    3,
    'Gleich und gerade eben',
    'aller + Infinitiv und venir de + Infinitiv.',
    [
      { type: 'text', text: 'Für Pläne nimmst du aller + Infinitiv (futur proche). Für etwas, das gerade passiert ist, venir de + Infinitiv (passé récent).' },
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
          ['Il va pleuvoir.', 'Es wird regnen.'],
          ['Nous allons visiter Lyon.', 'Wir werden Lyon besichtigen.'],
          ["Je viens d'arriver.", 'Ich bin gerade angekommen.'],
        ],
      },
      { type: 'tip', text: "Die Verneinung umschließt aller: Je ne vais pas sortir. Vor Vokal wird de zu d': Elle vient d'appeler." },
    ],
    [
      ['Je {{vais}} partir demain.', 'aller · je', 'Ich fahre morgen weg.'],
      ['Nous {{allons}} manger au restaurant.', 'aller · nous', 'Wir werden im Restaurant essen.'],
      ['Il va {{pleuvoir}} ce soir.', 'Infinitiv · regnen', 'Heute Abend wird es regnen.'],
      ['Ils {{vont}} déménager en mai.', 'aller · ils', 'Sie ziehen im Mai um.'],
      ['Tu {{vas}} venir à la fête ?', 'aller · tu', 'Kommst du zur Party?'],
      ['Je {{viens}} de finir mon travail.', 'venir · je', 'Ich bin gerade mit der Arbeit fertig geworden.', 'venir de = gerade etwas getan haben.'],
      ['Le train vient {{de}} partir.', 'venir …', 'Der Zug ist gerade abgefahren.'],
      ["Nous {{venons}} d'arriver.", 'venir · nous', 'Wir sind gerade angekommen.'],
      ["Elle vient {{d'}}appeler.", 'venir … vor Vokal', 'Sie hat gerade angerufen.', "de vor Vokal wird d'."],
      ['Je ne vais pas {{sortir}} ce soir.', 'Infinitiv · ausgehen', 'Ich gehe heute Abend nicht aus.', 'Die Verneinung umschließt aller.'],
    ]
  ),

  lesson(
    'fr-a2-pronoms',
    4,
    'Objektpronomen',
    'le, la, les, lui, leur – ihn, sie, ihm, ihnen.',
    [
      { type: 'text', text: 'Objektpronomen ersetzen ein Nomen und stehen vor dem Verb. Für das direkte Objekt (wen oder was?) nimmst du le, la, les, für das indirekte (wem?) lui und leur.' },
      {
        type: 'table',
        head: ['', 'direkt (wen?)', 'indirekt (wem?)'],
        rows: [
          ['ich', 'me', 'me'],
          ['du', 'te', 'te'],
          ['er', 'le', 'lui'],
          ['sie (Einzahl)', 'la', 'lui'],
          ['wir', 'nous', 'nous'],
          ['ihr / Sie', 'vous', 'vous'],
          ['sie (Mehrzahl)', 'les', 'leur'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Je le vois.', 'Ich sehe ihn.'],
          ['Tu la connais ?', 'Kennst du sie?'],
          ['Je lui téléphone.', 'Ich rufe ihn an.'],
          ['Nous leur écrivons.', 'Wir schreiben ihnen.'],
        ],
      },
      { type: 'tip', text: "Vor Vokal werden me, te, le und la zu m', t', l': Je l'aime. Mit Infinitiv steht das Pronomen vor dem Infinitiv: Je vais le faire." },
    ],
    [
      ['Tu vois Paul ? – Oui, je {{le}} vois.', 'ihn', 'Siehst du Paul? – Ja, ich sehe ihn.'],
      ['Tu connais Marie ? – Oui, je {{la}} connais.', 'sie (Einzahl)', 'Kennst du Marie? – Ja, ich kenne sie.'],
      ['Où sont mes clés ? Je ne {{les}} trouve pas.', 'sie (Mehrzahl)', 'Wo sind meine Schlüssel? Ich finde sie nicht.'],
      ['Je téléphone à ma mère. Je {{lui}} téléphone.', 'ihr', 'Ich rufe meine Mutter an. Ich rufe sie an.', 'téléphoner à → indirektes Objekt.'],
      ["J'écris à mes parents. Je {{leur}} écris.", 'ihnen', 'Ich schreibe meinen Eltern. Ich schreibe ihnen.'],
      ["Tu {{m'}}aides ?", 'mir · vor Vokal', 'Hilfst du mir?', "me vor Vokal wird m'."],
      ['Ce film ? Je vais {{le}} regarder ce soir.', 'ihn', 'Dieser Film? Ich schaue ihn heute Abend.', 'Das Pronomen steht vor dem Infinitiv.'],
      ['Je {{te}} donne mon numéro.', 'dir', 'Ich gebe dir meine Nummer.'],
      ['Le professeur {{nous}} explique la règle.', 'uns', 'Der Lehrer erklärt uns die Regel.'],
      ['Tu parles à Luc ? – Oui, je {{lui}} parle.', 'ihm', 'Sprichst du mit Luc? – Ja, ich spreche mit ihm.'],
    ]
  ),

  lesson(
    'fr-a2-reflexifs',
    5,
    'Reflexive Verben',
    'se lever, s’appeler, se coucher.',
    [
      { type: 'text', text: 'Reflexive Verben haben ein Pronomen, das sich auf das Subjekt bezieht, wie „sich waschen“. Im Wörterbuch stehen sie mit se.' },
      {
        type: 'table',
        head: ['', 'se lever (aufstehen)'],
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
          ['Je me lève à sept heures.', 'Ich stehe um sieben Uhr auf.'],
          ["Elle s'appelle Claire.", 'Sie heißt Claire.'],
          ['Nous nous amusons bien.', 'Wir haben viel Spaß.'],
        ],
      },
      { type: 'tip', text: "Vor Vokal: m', t', s' (je m'appelle). Verneinung: Je ne me lève pas. Im passé composé mit être: Je me suis levé." },
    ],
    [
      ['Je {{me}} lève tôt.', 'Pronomen · je', 'Ich stehe früh auf.'],
      ["Comment tu {{t'}}appelles ?", 'Pronomen · tu vor Vokal', 'Wie heißt du?', "te vor Vokal wird t'."],
      ['Il {{se}} rase le matin.', 'Pronomen · il', 'Er rasiert sich morgens.'],
      ['Nous {{nous}} reposons le dimanche.', 'Pronomen · nous', 'Sonntags ruhen wir uns aus.'],
      ['Vous {{vous}} habillez vite.', 'Pronomen · vous', 'Ihr zieht euch schnell an.'],
      ['Les enfants se {{couchent}} à huit heures.', 'se coucher · ils', 'Die Kinder gehen um acht ins Bett.'],
      ['Tu te {{douches}} le soir ?', 'se doucher · tu', 'Duschst du abends?'],
      ['Je ne {{me}} sens pas bien.', 'Pronomen · je', 'Ich fühle mich nicht gut.', 'Die Verneinung umschließt Pronomen und Verb.'],
      ["Elle s'est {{levée}} à six heures.", 'se lever · Partizip', 'Sie ist um sechs aufgestanden.', 'Mit être → Partizip angleichen.'],
      ['Nous nous {{sommes}} bien amusés.', 'être · nous', 'Wir hatten viel Spaß.'],
    ]
  ),

  lesson(
    'fr-a2-partitif',
    6,
    'Teilungsartikel',
    "du, de la, de l', des – und de nach Mengen.",
    [
      { type: 'text', text: 'Für eine unbestimmte Menge von etwas, das man nicht zählt (Brot, Wasser, Geduld), nimmt man den Teilungsartikel: de + bestimmter Artikel. Im Deutschen steht dort oft gar kein Artikel.' },
      {
        type: 'table',
        head: ['', 'Teilungsartikel', 'Beispiel'],
        rows: [
          ['männlich', 'du', 'du pain'],
          ['weiblich', 'de la', 'de la confiture'],
          ['vor Vokal', "de l'", "de l'eau"],
          ['Plural', 'des', 'des pâtes'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Je bois du café.', 'Ich trinke Kaffee.'],
          ['Tu veux de la soupe ?', 'Willst du Suppe?'],
          ["Il faut de l'huile.", 'Man braucht Öl.'],
        ],
      },
      { type: 'tip', text: 'Nach der Verneinung und nach Mengen steht nur de: Je ne bois pas de café. Un kilo de pommes, beaucoup de temps, un peu de sucre.' },
    ],
    [
      ['Je mange {{du}} pain.', 'männlich', 'Ich esse Brot.'],
      ['Tu veux {{de la}} confiture ?', 'weiblich', 'Willst du Marmelade?'],
      ["Je bois {{de l'}}eau.", 'vor Vokal', 'Ich trinke Wasser.'],
      ['Nous achetons {{des}} pâtes.', 'Plural', 'Wir kaufen Nudeln.'],
      ["Il n'y a pas {{de}} lait.", 'nach Verneinung', 'Es ist keine Milch da.', 'Nach pas steht nur de.'],
      ["Un kilo {{de}} tomates, s'il vous plaît.", 'nach Mengen', 'Ein Kilo Tomaten, bitte.', 'Nach Mengenangaben steht nur de.'],
      ['Il faut {{du}} courage.', 'männlich', 'Man braucht Mut.'],
      ["J'ai beaucoup {{de}} travail.", 'nach beaucoup', 'Ich habe viel Arbeit.'],
      ['Elle met {{du}} sucre dans son thé.', 'männlich', 'Sie tut Zucker in ihren Tee.'],
      ['Tu as {{de la}} chance !', 'weiblich', 'Du hast Glück!'],
    ]
  ),

  lesson(
    'fr-a2-imparfait',
    7,
    'Imparfait',
    'Früher, Gewohnheiten und Hintergrund.',
    [
      { type: 'text', text: 'Das imparfait beschreibt die Vergangenheit: Zustände, Gewohnheiten und den Hintergrund („früher war …“). Einzelne Ereignisse stehen im passé composé.' },
      {
        type: 'table',
        head: ['', 'Endung', 'parler'],
        rows: [
          ['je', '-ais', 'parlais'],
          ['tu', '-ais', 'parlais'],
          ['il / elle', '-ait', 'parlait'],
          ['nous', '-ions', 'parlions'],
          ['vous', '-iez', 'parliez'],
          ['ils / elles', '-aient', 'parlaient'],
        ],
      },
      { type: 'text', text: "Der Stamm kommt von der nous-Form im Präsens: nous faisons → je faisais, nous prenons → je prenais. Einzige Ausnahme: être → j'étais." },
      {
        type: 'examples',
        items: [
          ["Quand j'étais petit, j'habitais à Lyon.", 'Als ich klein war, wohnte ich in Lyon.'],
          ['Il faisait beau.', 'Das Wetter war schön.'],
          ['Je lisais quand tu as appelé.', 'Ich las gerade, als du angerufen hast.'],
        ],
      },
      { type: 'tip', text: "Typische Wörter fürs imparfait: autrefois (früher), d'habitude (normalerweise), tous les jours (jeden Tag), quand j'étais petit (als ich klein war)." },
    ],
    [
      ["Quand j'étais petit, je {{jouais}} au foot.", 'jouer · je', 'Als ich klein war, spielte ich Fußball.'],
      ['Il {{faisait}} très chaud hier.', 'faire · il', 'Gestern war es sehr heiß.', 'nous faisons → faisait.'],
      ['Nous {{habitions}} à Paris.', 'habiter · nous', 'Wir wohnten in Paris.'],
      ['Tu {{étais}} fatigué ?', 'être · tu', 'Warst du müde?', 'être ist die einzige Ausnahme: ét-.'],
      ['Ils {{avaient}} un chien.', 'avoir · ils', 'Sie hatten einen Hund.'],
      ['Elle {{lisait}} quand je suis arrivé.', 'lire · elle', 'Sie las, als ich ankam.', 'Hintergrund → imparfait.'],
      ["D'habitude, nous {{mangions}} à midi.", 'manger · nous', 'Normalerweise aßen wir mittags.', 'Gewohnheit → imparfait.'],
      ["Vous {{parliez}} français à l'école ?", 'parler · vous', 'Habt ihr in der Schule Französisch gesprochen?'],
      ['Il {{pleuvait}} toute la journée.', 'pleuvoir · il', 'Es regnete den ganzen Tag.'],
      ['Je {{voulais}} te parler.', 'vouloir · je', 'Ich wollte mit dir sprechen.'],
    ]
  ),

  lesson(
    'fr-a2-comparatif',
    8,
    'Vergleichen',
    'plus … que, aussi … que, le meilleur.',
    [
      { type: 'text', text: 'Zum Vergleichen stellst du plus (mehr), moins (weniger) oder aussi (genauso) vor das Adjektiv und que dahinter.' },
      {
        type: 'table',
        head: ['Vergleich', 'Beispiel', 'Bedeutung'],
        rows: [
          ['plus … que', 'plus grand que', 'größer als'],
          ['moins … que', 'moins cher que', 'billiger als'],
          ['aussi … que', 'aussi rapide que', 'so schnell wie'],
          ['le plus …', 'le plus grand', 'der größte'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Paris est plus grand que Lyon.', 'Paris ist größer als Lyon.'],
          ['Le train est aussi rapide que la voiture.', 'Der Zug ist so schnell wie das Auto.'],
          ["C'est la plus belle ville de France.", 'Das ist die schönste Stadt Frankreichs.'],
        ],
      },
      { type: 'tip', text: "Unregelmäßig: bon → meilleur (besser), le meilleur (der beste). Bei Adverbien: bien → mieux (besser). Vor Vokal wird que zu qu'." },
    ],
    [
      ['Paul est {{plus}} grand que son frère.', 'mehr', 'Paul ist größer als sein Bruder.'],
      ['Le bus est {{moins}} cher que le taxi.', 'weniger', 'Der Bus ist billiger als das Taxi.'],
      ['Elle est {{aussi}} sportive que moi.', 'genauso', 'Sie ist genauso sportlich wie ich.'],
      ["Ce gâteau est plus sucré {{que}} l'autre.", 'als', 'Dieser Kuchen ist süßer als der andere.'],
      ["Ce restaurant est {{meilleur}} que l'autre.", 'bon · besser', 'Dieses Restaurant ist besser als das andere.', 'bon → meilleur.'],
      ['Tu parles {{mieux}} français que moi.', 'bien · besser', 'Du sprichst besser Französisch als ich.', 'Adverb: bien → mieux.'],
      ["C'est la {{plus}} belle plage de la région.", 'am …sten', 'Das ist der schönste Strand der Gegend.'],
      ["C'est le {{meilleur}} film de l'année.", 'der beste', 'Das ist der beste Film des Jahres.'],
      ['Le mont Blanc est la montagne la plus {{haute}} des Alpes.', 'haut', 'Der Mont Blanc ist der höchste Berg der Alpen.', 'montagne ist weiblich → haute.'],
      ["Il est plus âgé {{qu'}}elle.", 'als · vor Vokal', 'Er ist älter als sie.', "que vor Vokal wird qu'."],
    ]
  ),
];
