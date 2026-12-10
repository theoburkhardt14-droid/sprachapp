// Grammatik-Lektionen Französisch, selbst geschrieben für diese App.
// Diese Datei enthält A1 und fügt alle Niveaus zusammen (A2 in grammar-fr-a2.js).
// Schreibweise der Lektionen: siehe grammar-lesson.js
//
// Neue Lektionen unten anhängen. IDs nie ändern, sonst geht der Lernstand verloren.

import { makeLesson } from './grammar-lesson.js';
import { FR_A2_LESSONS } from './grammar-fr-a2.js';

const lesson = makeLesson('A1', 'fr');

const FR_A1_LESSONS = [
  lesson(
    'fr-a1-articles',
    1,
    'Artikel und Geschlecht',
    "le, la, l', les, un, une, des – und au, du.",
    [
      { type: 'text', text: "Jedes französische Nomen ist männlich oder weiblich. Der Artikel zeigt das Geschlecht. Vor Vokal oder stummem h werden le und la zu l'." },
      {
        type: 'table',
        head: ['', 'männlich', 'weiblich', 'Plural'],
        rows: [
          ['bestimmt (der/die/das)', "le / l'", "la / l'", 'les'],
          ['unbestimmt (ein/eine)', 'un', 'une', 'des'],
        ],
      },
      { type: 'text', text: 'Faustregel: Nomen auf -tion, -té und -ette sind weiblich, Nomen auf -ment, -age und -eau meist männlich.' },
      {
        type: 'examples',
        items: [
          ['le livre', 'das Buch'],
          ['la maison', 'das Haus'],
          ["l'ami", 'der Freund'],
          ['une voiture', 'ein Auto'],
          ['des pommes', 'Äpfel'],
        ],
      },
      { type: 'tip', text: "à + le wird zu au, à + les zu aux. de + le wird zu du, de + les zu des. Mit la und l' bleibt alles gleich: à la gare, à l'hôtel." },
    ],
    [
      ['{{La}} maison est grande.', 'der/die/das', 'Das Haus ist groß.'],
      ["J'ai {{un}} chien.", 'ein/eine', 'Ich habe einen Hund.'],
      ['{{Le}} livre est sur la table.', 'der/die/das', 'Das Buch liegt auf dem Tisch.'],
      ['Je voudrais {{une}} pomme.', 'ein/eine', 'Ich hätte gern einen Apfel.'],
      ["{{L'}}hôtel est près de la gare.", 'der/die/das', 'Das Hotel ist in der Nähe des Bahnhofs.', "Vor stummem h wird le zu l'."],
      ['Où est {{la}} station de métro ?', 'der/die/das', 'Wo ist die U-Bahn-Station?', 'Nomen auf -tion sind weiblich.'],
      ["C'est {{un}} fromage français.", 'ein/eine', 'Das ist ein französischer Käse.', 'Nomen auf -age sind meist männlich.'],
      ['Il y a {{des}} enfants dans le parc.', 'ein/eine · Plural', 'Im Park sind Kinder.', 'Im Plural heißt der unbestimmte Artikel des.'],
      ['Je vais {{au}} cinéma.', 'à + le', 'Ich gehe ins Kino.', 'à + le wird zu au.'],
      ["C'est la voiture {{du}} professeur.", 'de + le', 'Das ist das Auto des Lehrers.', 'de + le wird zu du.'],
    ]
  ),

  lesson(
    'fr-a1-pluriel',
    2,
    'Plural der Nomen',
    'Meist ein stummes -s, manchmal -x.',
    [
      { type: 'text', text: 'Im Plural hängst du meist ein -s an. Man hört es nicht, die Aussprache bleibt gleich. Hörbar wird der Plural am Artikel: les und des.' },
      {
        type: 'table',
        head: ['Singular', 'Plural'],
        rows: [
          ['le livre', 'les livres'],
          ['la maison', 'les maisons'],
          ['le gâteau', 'les gâteaux'],
          ['le journal', 'les journaux'],
          ['le prix', 'les prix'],
        ],
      },
      { type: 'tip', text: "Nomen auf -s, -x oder -z bleiben gleich. Auf -eau und -eu kommt -x: le bateau → les bateaux. Aus -al wird meist -aux: l'animal → les animaux. Unregelmäßig: l'œil → les yeux." },
    ],
    [
      ["J'ai deux {{livres}}.", 'livre', 'Ich habe zwei Bücher.'],
      ['{{Les}} maisons sont blanches.', 'Artikel', 'Die Häuser sind weiß.'],
      ['Il y a trois {{gâteaux}} sur la table.', 'gâteau', 'Auf dem Tisch stehen drei Kuchen.', '-eau → -eaux.'],
      ['Je lis deux {{journaux}} par jour.', 'journal', 'Ich lese zwei Zeitungen am Tag.', '-al → -aux.'],
      ['Les {{prix}} sont élevés.', 'prix', 'Die Preise sind hoch.', 'Nomen auf -x bleiben gleich.'],
      ['Elle a les {{yeux}} bleus.', 'œil', 'Sie hat blaue Augen.', "l'œil → les yeux ist unregelmäßig."],
      ["J'achète {{des}} tomates.", 'ein/eine · Plural', 'Ich kaufe Tomaten.'],
      ['Nous avons deux {{enfants}}.', 'enfant', 'Wir haben zwei Kinder.'],
      ['Les {{bateaux}} sont dans le port.', 'bateau', 'Die Boote liegen im Hafen.', '-eau → -eaux.'],
      ['Les {{animaux}} du zoo dorment.', 'animal', 'Die Tiere im Zoo schlafen.', '-al → -aux.'],
    ]
  ),

  lesson(
    'fr-a1-etre-avoir',
    3,
    'être und avoir',
    'sein und haben – die zwei wichtigsten Verben.',
    [
      { type: 'text', text: 'être (sein) und avoir (haben) sind die wichtigsten Verben. Beide sind unregelmäßig, du lernst sie am besten auswendig.' },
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
          ['Je suis étudiant.', 'Ich bin Student.'],
          ['Elle a un frère.', 'Sie hat einen Bruder.'],
          ['Nous sommes en retard.', 'Wir sind zu spät.'],
          ['Ils ont faim.', 'Sie haben Hunger.'],
        ],
      },
      { type: 'tip', text: "Alter, Hunger, Durst und Kälte drückt man mit avoir aus: J'ai vingt ans (ich bin zwanzig), j'ai faim (ich habe Hunger), j'ai froid (mir ist kalt)." },
    ],
    [
      ['Je {{suis}} allemand.', 'être · je', 'Ich bin Deutscher.'],
      ['Tu {{as}} un stylo ?', 'avoir · tu', 'Hast du einen Kuli?'],
      ['Elle {{est}} très gentille.', 'être · elle', 'Sie ist sehr nett.'],
      ['Nous {{avons}} deux chats.', 'avoir · nous', 'Wir haben zwei Katzen.'],
      ['Vous {{êtes}} français ?', 'être · vous', 'Sind Sie Franzose?'],
      ['Ils {{ont}} une grande maison.', 'avoir · ils', 'Sie haben ein großes Haus.'],
      ["J'{{ai}} vingt-deux ans.", 'avoir · je', 'Ich bin 22 Jahre alt.', 'Das Alter steht mit avoir.'],
      ['Nous {{sommes}} à la maison.', 'être · nous', 'Wir sind zu Hause.'],
      ['Tu {{es}} fatigué ?', 'être · tu', 'Bist du müde?'],
      ['On {{a}} faim !', 'avoir · on', 'Wir haben Hunger!', 'on (man, wir) wird wie il konjugiert.'],
    ]
  ),

  lesson(
    'fr-a1-verbes-er',
    4,
    'Verben auf -er',
    'parler, aimer, habiter: die regelmäßigen Verben im Präsens.',
    [
      { type: 'text', text: 'Die meisten französischen Verben enden auf -er. Du nimmst -er weg und hängst die Endung an. Bei je, tu, il und ils klingen alle Formen gleich.' },
      {
        type: 'table',
        head: ['', 'parler (sprechen)', 'Endung'],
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
          ["J'habite à Berlin.", 'Ich wohne in Berlin.'],
          ['Nous parlons français.', 'Wir sprechen Französisch.'],
          ['Ils travaillent beaucoup.', 'Sie arbeiten viel.'],
        ],
      },
      { type: 'tip', text: "Vor Vokal wird je zu j': j'aime, j'habite. Bei manger bleibt das e vor -ons: nous mangeons. Bei commencer wird c zu ç: nous commençons." },
    ],
    [
      ['Je {{parle}} un peu français.', 'parler · je', 'Ich spreche ein bisschen Französisch.'],
      ['Tu {{habites}} où ?', 'habiter · tu', 'Wo wohnst du?'],
      ['Elle {{travaille}} dans une banque.', 'travailler · elle', 'Sie arbeitet in einer Bank.'],
      ['Nous {{regardons}} un film.', 'regarder · nous', 'Wir schauen einen Film.'],
      ['Vous {{aimez}} le chocolat ?', 'aimer · vous', 'Mögen Sie Schokolade?'],
      ['Ils {{écoutent}} de la musique.', 'écouter · ils', 'Sie hören Musik.', 'Die Endung -ent hört man nicht.'],
      ['Nous {{mangeons}} à midi.', 'manger · nous', 'Wir essen mittags.', 'Bei manger bleibt das e: mangeons.'],
      ['Le cours {{commence}} à neuf heures.', 'commencer · il', 'Der Kurs beginnt um neun.'],
      ['Tu {{cherches}} tes clés ?', 'chercher · tu', 'Suchst du deine Schlüssel?'],
      ["J'{{aime}} voyager.", 'aimer · je', 'Ich reise gern.', "Vor Vokal wird je zu j'."],
    ]
  ),

  lesson(
    'fr-a1-negation',
    5,
    'Verneinung',
    'ne … pas, ne … jamais, ne … plus.',
    [
      { type: 'text', text: "Die Verneinung hat zwei Teile: ne steht vor dem Verb, pas dahinter. Vor Vokal wird ne zu n'." },
      {
        type: 'examples',
        items: [
          ['Je ne parle pas allemand.', 'Ich spreche kein Deutsch.'],
          ["Il n'habite pas ici.", 'Er wohnt nicht hier.'],
          ['Nous ne sommes pas fatigués.', 'Wir sind nicht müde.'],
        ],
      },
      {
        type: 'table',
        head: ['Verneinung', 'Bedeutung'],
        rows: [
          ['ne … pas', 'nicht'],
          ['ne … jamais', 'nie'],
          ['ne … plus', 'nicht mehr'],
          ['ne … rien', 'nichts'],
          ['ne … personne', 'niemand'],
        ],
      },
      { type: 'tip', text: "Nach der Verneinung wird un, une und des zu de: J'ai un chien → Je n'ai pas de chien. Im Gespräch fällt ne oft weg: Je sais pas." },
    ],
    [
      ['Je {{ne}} parle pas chinois.', 'Verneinung · erster Teil', 'Ich spreche kein Chinesisch.'],
      ['Il ne travaille {{pas}} le lundi.', 'Verneinung · zweiter Teil', 'Er arbeitet montags nicht.'],
      ["Elle {{n'}}aime pas le café.", 'ne vor Vokal', 'Sie mag keinen Kaffee.', "Vor Vokal wird ne zu n'."],
      ['Je ne bois {{jamais}} de vin.', 'nie', 'Ich trinke nie Wein.'],
      ["Il n'habite {{plus}} ici.", 'nicht mehr', 'Er wohnt nicht mehr hier.'],
      ['Je ne vois {{rien}}.', 'nichts', 'Ich sehe nichts.'],
      ["Il n'y a {{personne}} dans la salle.", 'niemand', 'Im Raum ist niemand.'],
      ["Je n'ai pas {{de}} voiture.", 'Artikel nach Verneinung', 'Ich habe kein Auto.', 'Nach pas wird une zu de.'],
      ["Nous n'avons pas {{d'}}enfants.", 'Artikel nach Verneinung', 'Wir haben keine Kinder.', "de vor Vokal wird zu d'."],
      ['Vous ne {{mangez}} pas de viande ?', 'manger · vous', 'Essen Sie kein Fleisch?'],
    ]
  ),

  lesson(
    'fr-a1-adjectifs',
    6,
    'Adjektive',
    'Angleichung an das Nomen und die Stellung.',
    [
      { type: 'text', text: 'Adjektive richten sich nach dem Nomen: weiblich meist mit -e, Plural mit -s. Die meisten stehen hinter dem Nomen.' },
      {
        type: 'table',
        head: ['', 'männlich', 'weiblich'],
        rows: [
          ['Singular', 'petit', 'petite'],
          ['Plural', 'petits', 'petites'],
          ['auf -e', 'jeune', 'jeune'],
          ['auf -eux', 'heureux', 'heureuse'],
          ['auf -if', 'sportif', 'sportive'],
        ],
      },
      { type: 'text', text: 'Einige kurze, häufige Adjektive stehen vor dem Nomen: beau, bon, grand, petit, jeune, vieux, nouveau, joli.' },
      {
        type: 'examples',
        items: [
          ['une voiture rouge', 'ein rotes Auto'],
          ['un petit chat', 'eine kleine Katze'],
          ['des amies françaises', 'französische Freundinnen'],
          ['une belle maison', 'ein schönes Haus'],
        ],
      },
      { type: 'tip', text: 'Unregelmäßig: beau → belle, nouveau → nouvelle, vieux → vieille, blanc → blanche, bon → bonne. Vor Vokal: un bel homme, un nouvel ami, un vieil ami.' },
    ],
    [
      ['Ma sœur est {{petite}}.', 'petit', 'Meine Schwester ist klein.', 'sœur ist weiblich → -e.'],
      ["J'ai une voiture {{noire}}.", 'noir', 'Ich habe ein schwarzes Auto.'],
      ['Les enfants sont {{contents}}.', 'content', 'Die Kinder sind froh.', 'Plural → -s.'],
      ['Elle est très {{heureuse}}.', 'heureux', 'Sie ist sehr glücklich.', '-eux → -euse.'],
      ["C'est une {{belle}} journée.", 'beau', 'Das ist ein schöner Tag.', 'beau → belle.'],
      ['Ma grand-mère est {{sportive}}.', 'sportif', 'Meine Oma ist sportlich.', '-if → -ive.'],
      ["J'ai une {{nouvelle}} adresse.", 'nouveau', 'Ich habe eine neue Adresse.'],
      ['Les maisons sont {{blanches}}.', 'blanc', 'Die Häuser sind weiß.', 'blanc → blanche, im Plural blanches.'],
      ["C'est un {{bon}} restaurant.", 'bon', 'Das ist ein gutes Restaurant.'],
      ['Mes amies sont {{françaises}}.', 'français', 'Meine Freundinnen sind Französinnen.', 'Weiblich Plural → -es.'],
    ]
  ),

  lesson(
    'fr-a1-questions',
    7,
    'Fragen stellen',
    "est-ce que, qu'est-ce que und die Fragewörter.",
    [
      { type: 'text', text: 'Eine Ja-Nein-Frage stellst du auf drei Arten: nur mit der Stimme (Tu viens ?), mit est-ce que (Est-ce que tu viens ?) oder förmlich mit Umstellung (Viens-tu ?).' },
      {
        type: 'table',
        head: ['Fragewort', 'Bedeutung'],
        rows: [
          ['qui', 'wer'],
          ["que / qu'est-ce que", 'was'],
          ['où', 'wo, wohin'],
          ['quand', 'wann'],
          ['comment', 'wie'],
          ['pourquoi', 'warum'],
          ['combien', 'wie viel'],
          ['quel / quelle', 'welcher, welche'],
        ],
      },
      {
        type: 'examples',
        items: [
          ['Est-ce que tu as faim ?', 'Hast du Hunger?'],
          ["Qu'est-ce que tu fais ?", 'Was machst du?'],
          ['Où est-ce que vous habitez ?', 'Wo wohnen Sie?'],
          ['Quelle heure est-il ?', 'Wie spät ist es?'],
        ],
      },
      { type: 'tip', text: "quel richtet sich nach dem Nomen: quel livre, quelle ville, quels livres, quelles villes. Vor Vokal wird que zu qu'." },
    ],
    [
      ['{{Est-ce que}} tu parles anglais ?', 'Ja-Nein-Frage', 'Sprichst du Englisch?'],
      ['{{Où}} est la gare ?', 'wo', 'Wo ist der Bahnhof?'],
      ["{{Qu'est-ce que}} tu manges ?", 'was', 'Was isst du?'],
      ['{{Quand}} est-ce que le train part ?', 'wann', 'Wann fährt der Zug ab?'],
      ['{{Comment}} allez-vous ?', 'wie', 'Wie geht es Ihnen?'],
      ['{{Pourquoi}} tu ris ?', 'warum', 'Warum lachst du?'],
      ['{{Qui}} est cet homme ?', 'wer', 'Wer ist dieser Mann?'],
      ['{{Combien}} coûte ce livre ?', 'wie viel', 'Wie viel kostet dieses Buch?'],
      ['{{Quelle}} est ta couleur préférée ?', 'welche', 'Was ist deine Lieblingsfarbe?', 'couleur ist weiblich → quelle.'],
      ['{{Quel}} âge as-tu ?', 'welcher', 'Wie alt bist du?', 'âge ist männlich → quel.'],
    ]
  ),

  lesson(
    'fr-a1-irreguliers',
    8,
    'Wichtige unregelmäßige Verben',
    'aller, faire, prendre, vouloir, pouvoir.',
    [
      { type: 'text', text: 'Einige sehr häufige Verben sind unregelmäßig. Hier sind die fünf wichtigsten nach être und avoir.' },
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
          ['Je vais à Paris.', 'Ich fahre nach Paris.'],
          ["Qu'est-ce que vous faites ?", 'Was machen Sie?'],
          ['Nous prenons le train.', 'Wir nehmen den Zug.'],
          ["Tu peux m'aider ?", 'Kannst du mir helfen?'],
        ],
      },
      { type: 'tip', text: 'Nach vouloir und pouvoir folgt der Infinitiv: Je veux partir. Tu peux venir ? Höflich bestellst du mit je voudrais (ich hätte gern).' },
    ],
    [
      ['Je {{vais}} au marché.', 'aller · je', 'Ich gehe auf den Markt.'],
      ['Nous {{allons}} à la plage.', 'aller · nous', 'Wir gehen an den Strand.'],
      ["Qu'est-ce que tu {{fais}} ce soir ?", 'faire · tu', 'Was machst du heute Abend?'],
      ['Vous {{faites}} du sport ?', 'faire · vous', 'Treiben Sie Sport?', 'faites ist unregelmäßig.'],
      ['Ils {{vont}} en vacances.', 'aller · ils', 'Sie fahren in den Urlaub.'],
      ['Je {{prends}} un café.', 'prendre · je', 'Ich nehme einen Kaffee.'],
      ['Elles {{prennent}} le bus.', 'prendre · elles', 'Sie nehmen den Bus.', 'Im Plural mit zwei n.'],
      ['Tu {{veux}} un thé ?', 'vouloir · tu', 'Willst du einen Tee?'],
      ['Nous ne {{pouvons}} pas venir.', 'pouvoir · nous', 'Wir können nicht kommen.'],
      ['Ils {{font}} les courses.', 'faire · ils', 'Sie kaufen ein.'],
    ]
  ),
];

export const GRAMMAR_LESSONS = [...FR_A1_LESSONS, ...FR_A2_LESSONS];
