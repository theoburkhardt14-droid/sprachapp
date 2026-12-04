// Wortschatz Spanisch A2, selbst geschrieben für diese App.
// Schreibweise wie in starter-es.js:
//   [Thema, Spanisch, [Übersetzungen], Beispielsatz mit {{Lücke}}, Übersetzung, Notiz, [Varianten]]
// Die Lücke muss genau das Wort sein (ohne Artikel), damit der Lückentext funktioniert.

export const A2_WORDS = [
  // ---------- Alltag ----------
  ['alltag', '(la) llave', ['(der) Schlüssel'], 'No encuentro la {{llave}} de casa.', 'Ich finde den Hausschlüssel nicht.'],
  ['alltag', 'despertarse', ['aufwachen'], 'En invierno es difícil {{despertarse}} temprano.', 'Im Winter ist es schwer, früh aufzuwachen.'],
  ['alltag', '(el) móvil', ['(das) Handy'], '¿Me dejas tu {{móvil}}?', 'Leihst du mir dein Handy?', 'in Lateinamerika: el celular', ['(el) celular']],
  ['alltag', 'olvidar', ['vergessen'], 'No quiero {{olvidar}} la reunión.', 'Ich will das Treffen nicht vergessen.'],
  ['alltag', '(el) cumpleaños', ['(der) Geburtstag'], 'Mañana es mi {{cumpleaños}}.', 'Morgen ist mein Geburtstag.', 'Singular und Plural gleich: los cumpleaños'],
  ['alltag', 'temprano', ['früh'], 'Me levanto muy {{temprano}}.', 'Ich stehe sehr früh auf.'],
  ['alltag', 'tarde', ['spät'], 'Hoy llego {{tarde}} a casa.', 'Heute komme ich spät nach Hause.', 'la tarde = der Nachmittag'],
  ['alltag', '(el) vecino', ['(der) Nachbar'], 'Mi {{vecino}} tiene un perro.', 'Mein Nachbar hat einen Hund.', 'weiblich: la vecina'],
  ['alltag', 'esperar', ['warten', 'hoffen', 'erwarten'], 'Tengo que {{esperar}} el autobús.', 'Ich muss auf den Bus warten.'],
  ['alltag', '(la) tienda', ['(der) Laden', '(das) Geschäft'], 'La {{tienda}} cierra a las ocho.', 'Der Laden schließt um acht.'],

  // ---------- Essen & Trinken ----------
  ['essen', '(el) pollo', ['(das) Hähnchen', '(das) Huhn'], 'Hoy cenamos {{pollo}} con patatas.', 'Heute gibt es Hähnchen mit Kartoffeln zum Abendessen.'],
  ['essen', '(la) patata', ['(die) Kartoffel'], 'Me encanta la tortilla de {{patata}}.', 'Ich liebe Kartoffeltortilla.', 'in Lateinamerika: la papa', ['(la) papa']],
  ['essen', '(la) cena', ['(das) Abendessen'], 'La {{cena}} está lista.', 'Das Abendessen ist fertig.'],
  ['essen', '(el) almuerzo', ['(das) Mittagessen'], 'En España el {{almuerzo}} es tarde.', 'In Spanien ist das Mittagessen spät.', 'in Spanien oft auch: la comida'],
  ['essen', 'probar', ['probieren', 'kosten', 'anprobieren'], '¿Quieres {{probar}} la sopa?', 'Möchtest du die Suppe probieren?'],
  ['essen', '(el) postre', ['(der) Nachtisch', '(das) Dessert'], 'De {{postre}} quiero fruta.', 'Zum Nachtisch möchte ich Obst.'],
  ['essen', 'picante', ['scharf'], 'Esta salsa es muy {{picante}}.', 'Diese Soße ist sehr scharf.'],
  ['essen', 'dulce', ['süß'], 'No me gusta el café {{dulce}}.', 'Ich mag keinen süßen Kaffee.'],
  ['essen', '(el) camarero', ['(der) Kellner'], 'El {{camarero}} trae la carta.', 'Der Kellner bringt die Speisekarte.', 'weiblich: la camarera; in Lateinamerika: el mesero', ['(el) mesero']],
  ['essen', '(la) receta', ['(das) Rezept'], 'Mi abuela tiene una {{receta}} secreta.', 'Meine Oma hat ein geheimes Rezept.', 'auch: das ärztliche Rezept'],

  // ---------- Reisen & Urlaub ----------
  ['urlaub', '(el) vuelo', ['(der) Flug'], 'El {{vuelo}} sale a las diez.', 'Der Flug geht um zehn.'],
  ['urlaub', '(la) frontera', ['(die) Grenze'], 'Cruzamos la {{frontera}} en coche.', 'Wir fahren mit dem Auto über die Grenze.'],
  ['urlaub', 'alquilar', ['mieten', 'vermieten'], 'Queremos {{alquilar}} un coche.', 'Wir wollen ein Auto mieten.'],
  ['urlaub', '(el) equipaje', ['(das) Gepäck'], 'Mi {{equipaje}} no ha llegado.', 'Mein Gepäck ist nicht angekommen.'],
  ['urlaub', '(el) recuerdo', ['(das) Souvenir', '(die) Erinnerung', '(das) Andenken'], 'Compré un {{recuerdo}} para mi madre.', 'Ich habe ein Souvenir für meine Mutter gekauft.'],
  ['urlaub', '(la) vista', ['(die) Aussicht', '(der) Blick'], 'La habitación tiene {{vista}} al mar.', 'Das Zimmer hat Meerblick.'],
  ['urlaub', '(el) turista', ['(der) Tourist'], 'Soy {{turista}}, no vivo aquí.', 'Ich bin Tourist, ich wohne nicht hier.', 'männlich und weiblich gleich: el/la turista'],
  ['urlaub', 'perderse', ['sich verirren', 'verloren gehen'], 'Es fácil {{perderse}} en esta ciudad.', 'In dieser Stadt verirrt man sich leicht.'],
  ['urlaub', '(el) extranjero', ['(das) Ausland', '(der) Ausländer'], 'Quiero vivir en el {{extranjero}}.', 'Ich möchte im Ausland leben.'],
  ['urlaub', '(el) museo', ['(das) Museum'], 'El {{museo}} es gratis los domingos.', 'Das Museum ist sonntags kostenlos.'],

  // ---------- Studium ----------
  ['studium', '(la) matrícula', ['(die) Einschreibung', '(die) Studiengebühr'], 'El plazo de {{matrícula}} termina en julio.', 'Die Einschreibefrist endet im Juli.'],
  ['studium', '(los) apuntes', ['(die) Mitschriften', '(die) Notizen'], '¿Me pasas tus {{apuntes}} de ayer?', 'Gibst du mir deine Mitschriften von gestern?'],
  ['studium', 'aprobar', ['bestehen'], 'Espero {{aprobar}} el examen final.', 'Ich hoffe, die Abschlussprüfung zu bestehen.', 'Gegenteil: suspender'],
  ['studium', 'suspender', ['durchfallen', 'durchfallen lassen'], 'No quiero {{suspender}} matemáticas.', 'Ich will in Mathe nicht durchfallen.'],
  ['studium', '(el) plazo', ['(die) Frist'], 'El {{plazo}} termina el viernes.', 'Die Frist endet am Freitag.'],
  ['studium', '(la) conferencia', ['(der) Vortrag', '(die) Konferenz'], 'La {{conferencia}} fue muy interesante.', 'Der Vortrag war sehr interessant.'],
  ['studium', 'investigar', ['forschen', 'untersuchen', 'recherchieren'], 'Me gustaría {{investigar}} sobre el clima.', 'Ich würde gern über das Klima forschen.'],
  ['studium', '(el) título', ['(der) Abschluss', '(der) Titel'], 'Tengo un {{título}} en economía.', 'Ich habe einen Abschluss in Wirtschaft.'],
  ['studium', '(la) residencia', ['(das) Wohnheim', '(der) Wohnsitz'], 'Vivo en una {{residencia}} de estudiantes.', 'Ich wohne in einem Studentenwohnheim.'],
  ['studium', 'repasar', ['wiederholen', 'durchgehen'], 'Antes del examen hay que {{repasar}} todo.', 'Vor der Prüfung muss man alles wiederholen.'],

  // ---------- Sport & Freizeit ----------
  ['sport', '(el) entrenador', ['(der) Trainer'], 'El {{entrenador}} está contento con el equipo.', 'Der Trainer ist mit der Mannschaft zufrieden.', 'weiblich: la entrenadora'],
  ['sport', 'perder', ['verlieren', 'verpassen'], 'No me gusta {{perder}}.', 'Ich verliere nicht gern.', 'perder el tren = den Zug verpassen'],
  ['sport', '(el) gol', ['(das) Tor'], '¡Qué {{gol}} tan bonito!', 'Was für ein schönes Tor!'],
  ['sport', 'esquiar', ['Ski fahren'], 'En invierno vamos a {{esquiar}}.', 'Im Winter fahren wir Ski.'],
  ['sport', '(la) carrera', ['(der) Lauf', '(das) Rennen', '(das) Studium'], 'Mañana hay una {{carrera}} de diez kilómetros.', 'Morgen gibt es einen Zehn-Kilometer-Lauf.', 'auch: das Studium (estudiar una carrera)'],
  ['sport', 'subir', ['hinaufgehen', 'steigen', 'hochladen'], 'Vamos a {{subir}} la montaña.', 'Wir steigen auf den Berg.', 'Gegenteil: bajar'],
  ['sport', '(el) torneo', ['(das) Turnier'], 'Ganamos el {{torneo}} de tenis.', 'Wir haben das Tennisturnier gewonnen.'],
  ['sport', '(el) músculo', ['(der) Muskel'], 'Me duele un {{músculo}} de la pierna.', 'Mir tut ein Muskel im Bein weh.'],
  ['sport', 'entrenar', ['trainieren'], 'Necesito {{entrenar}} más.', 'Ich muss mehr trainieren.'],
  ['sport', '(la) afición', ['(das) Hobby', '(die) Leidenschaft'], 'Mi {{afición}} es la fotografía.', 'Mein Hobby ist das Fotografieren.'],

  // ---------- Arbeit & Beruf ----------
  ['arbeit', '(el) jefe', ['(der) Chef', '(der) Vorgesetzte'], 'Mi {{jefe}} es muy simpático.', 'Mein Chef ist sehr nett.', 'weiblich: la jefa'],
  ['arbeit', '(la) empresa', ['(das) Unternehmen', '(die) Firma'], 'Trabajo en una {{empresa}} pequeña.', 'Ich arbeite in einer kleinen Firma.'],
  ['arbeit', '(la) reunión', ['(das) Meeting', '(die) Besprechung', '(das) Treffen'], 'La {{reunión}} empieza a las nueve.', 'Das Meeting beginnt um neun.'],
  ['arbeit', '(el) sueldo', ['(das) Gehalt', '(der) Lohn'], 'El {{sueldo}} no es muy alto.', 'Das Gehalt ist nicht sehr hoch.'],
  ['arbeit', '(la) oficina', ['(das) Büro'], 'Hoy no voy a la {{oficina}}.', 'Heute gehe ich nicht ins Büro.'],
  ['arbeit', '(el) cliente', ['(der) Kunde'], 'El {{cliente}} siempre tiene razón.', 'Der Kunde hat immer recht.', 'weiblich: la clienta'],
  ['arbeit', '(las) prácticas', ['(das) Praktikum'], 'Hago {{prácticas}} en un banco.', 'Ich mache ein Praktikum bei einer Bank.'],
  ['arbeit', 'contratar', ['einstellen', 'beauftragen'], 'La empresa quiere {{contratar}} a dos personas.', 'Die Firma will zwei Leute einstellen.'],
  ['arbeit', '(el) correo electrónico', ['(die) E-Mail'], 'Te mando un {{correo electrónico}}.', 'Ich schicke dir eine E-Mail.', 'kurz: el correo; auch: el email'],
  ['arbeit', '(la) entrevista', ['(das) Vorstellungsgespräch', '(das) Interview'], 'Mañana tengo una {{entrevista}} de trabajo.', 'Morgen habe ich ein Vorstellungsgespräch.'],
  ['arbeit', '(el) currículum', ['(der) Lebenslauf'], 'Envía tu {{currículum}} antes del lunes.', 'Schick deinen Lebenslauf vor Montag.'],
  ['arbeit', '(el) contrato', ['(der) Vertrag'], 'Firmé el {{contrato}} ayer.', 'Ich habe gestern den Vertrag unterschrieben.'],
  ['arbeit', 'despedir', ['entlassen', 'verabschieden'], 'No pueden {{despedir}} a nadie sin motivo.', 'Sie können niemanden ohne Grund entlassen.'],

  // ---------- Gesundheit & Körper ----------
  ['gesundheit', '(el) médico', ['(der) Arzt'], 'Tengo que ir al {{médico}}.', 'Ich muss zum Arzt.', 'weiblich: la médica'],
  ['gesundheit', '(la) cabeza', ['(der) Kopf'], 'Me duele la {{cabeza}}.', 'Ich habe Kopfschmerzen.'],
  ['gesundheit', '(el) dolor', ['(der) Schmerz'], 'Tengo {{dolor}} de espalda.', 'Ich habe Rückenschmerzen.'],
  ['gesundheit', '(la) espalda', ['(der) Rücken'], 'Después de correr me duele la {{espalda}}.', 'Nach dem Laufen tut mir der Rücken weh.'],
  ['gesundheit', '(la) farmacia', ['(die) Apotheke'], 'La {{farmacia}} está abierta hasta las diez.', 'Die Apotheke hat bis zehn geöffnet.'],
  ['gesundheit', 'enfermo', ['krank'], 'Hoy estoy {{enfermo}} y no voy a clase.', 'Heute bin ich krank und gehe nicht zum Unterricht.', 'weiblich: enferma'],
  ['gesundheit', '(la) fiebre', ['(das) Fieber'], 'El niño tiene {{fiebre}}.', 'Das Kind hat Fieber.'],
  ['gesundheit', '(el) brazo', ['(der) Arm'], 'Me rompí el {{brazo}} esquiando.', 'Ich habe mir beim Skifahren den Arm gebrochen.'],
  ['gesundheit', '(la) pierna', ['(das) Bein'], 'Me duele la {{pierna}} derecha.', 'Mir tut das rechte Bein weh.'],
  ['gesundheit', '(el) estómago', ['(der) Magen', '(der) Bauch'], 'Me duele el {{estómago}}.', 'Ich habe Bauchschmerzen.'],
  ['gesundheit', 'descansar', ['sich ausruhen', 'ausruhen'], 'Necesitas {{descansar}} unos días.', 'Du musst dich ein paar Tage ausruhen.'],
  ['gesundheit', '(la) pastilla', ['(die) Tablette'], 'Toma una {{pastilla}} después de comer.', 'Nimm nach dem Essen eine Tablette.'],
  ['gesundheit', 'sano', ['gesund'], 'Comer fruta es muy {{sano}}.', 'Obst zu essen ist sehr gesund.', 'weiblich: sana'],

  // ---------- Wohnen & Haushalt ----------
  ['wohnen', '(la) cocina', ['(die) Küche'], 'La {{cocina}} es pequeña pero práctica.', 'Die Küche ist klein, aber praktisch.', 'auch: das Kochen (la cocina española)'],
  ['wohnen', '(el) baño', ['(das) Bad', '(die) Toilette'], '¿Dónde está el {{baño}}?', 'Wo ist das Bad?'],
  ['wohnen', '(el) dormitorio', ['(das) Schlafzimmer'], 'Mi {{dormitorio}} da a la calle.', 'Mein Schlafzimmer geht zur Straße hinaus.'],
  ['wohnen', '(el) salón', ['(das) Wohnzimmer'], 'Vemos la tele en el {{salón}}.', 'Wir sehen im Wohnzimmer fern.'],
  ['wohnen', '(el) alquiler', ['(die) Miete'], 'El {{alquiler}} es muy caro en Madrid.', 'Die Miete ist in Madrid sehr teuer.'],
  ['wohnen', 'limpiar', ['putzen', 'sauber machen'], 'Los sábados tenemos que {{limpiar}} el piso.', 'Samstags müssen wir die Wohnung putzen.'],
  ['wohnen', '(la) cama', ['(das) Bett'], 'La {{cama}} es muy cómoda.', 'Das Bett ist sehr bequem.'],
  ['wohnen', '(la) ventana', ['(das) Fenster'], 'Abre la {{ventana}}, por favor.', 'Mach bitte das Fenster auf.'],
  ['wohnen', '(la) mesa', ['(der) Tisch'], 'Pon los platos en la {{mesa}}.', 'Stell die Teller auf den Tisch.'],
  ['wohnen', '(la) silla', ['(der) Stuhl'], 'Para la cena falta una {{silla}}.', 'Für das Abendessen fehlt ein Stuhl.'],
  ['wohnen', 'mudarse', ['umziehen'], 'Es estresante {{mudarse}} de casa.', 'Umziehen ist stressig.'],
  ['wohnen', '(la) lavadora', ['(die) Waschmaschine'], 'La {{lavadora}} no funciona.', 'Die Waschmaschine funktioniert nicht.'],

  // ---------- Gefühle & Beziehungen ----------
  ['gefuehle', 'feliz', ['glücklich'], 'Hoy estoy muy {{feliz}}.', 'Heute bin ich sehr glücklich.'],
  ['gefuehle', 'triste', ['traurig'], 'La película es muy {{triste}}.', 'Der Film ist sehr traurig.'],
  ['gefuehle', 'enfadado', ['wütend', 'verärgert', 'sauer'], 'Mi padre está {{enfadado}} conmigo.', 'Mein Vater ist sauer auf mich.', 'weiblich: enfadada; in Lateinamerika: enojado', ['enojado']],
  ['gefuehle', 'nervioso', ['nervös', 'aufgeregt'], 'Antes del examen estoy {{nervioso}}.', 'Vor der Prüfung bin ich nervös.', 'weiblich: nerviosa'],
  ['gefuehle', '(el) miedo', ['(die) Angst'], 'Tengo {{miedo}} a los perros.', 'Ich habe Angst vor Hunden.'],
  ['gefuehle', '(el) novio', ['(der) feste Freund', '(der) Freund', '(der) Verlobte'], 'Mi {{novio}} es de Sevilla.', 'Mein Freund kommt aus Sevilla.', 'weiblich: la novia'],
  ['gefuehle', 'querer', ['lieben', 'wollen', 'mögen'], 'Te voy a {{querer}} siempre.', 'Ich werde dich immer lieben.'],
  ['gefuehle', 'echar de menos', ['vermissen'], 'Voy a {{echar de menos}} a mis amigos.', 'Ich werde meine Freunde vermissen.', 'in Lateinamerika: extrañar', ['extrañar']],
  ['gefuehle', 'preocupado', ['besorgt'], 'Estoy {{preocupado}} por mi hermana.', 'Ich mache mir Sorgen um meine Schwester.', 'weiblich: preocupada'],
  ['gefuehle', 'sorprendido', ['überrascht'], 'Estoy muy {{sorprendido}} con la noticia.', 'Ich bin von der Nachricht sehr überrascht.', 'weiblich: sorprendida'],
  ['gefuehle', '(la) pareja', ['(der) Partner', '(die) Partnerin', '(das) Paar'], 'Vivo con mi {{pareja}} en Valencia.', 'Ich lebe mit meinem Partner in Valencia.'],
  ['gefuehle', 'llorar', ['weinen'], 'Es normal {{llorar}} a veces.', 'Es ist normal, manchmal zu weinen.'],
];
