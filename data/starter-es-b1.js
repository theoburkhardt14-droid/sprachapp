// Wortschatz Spanisch B1, selbst geschrieben für diese App.
// Schreibweise wie in starter-es.js:
//   [Thema, Spanisch, [Übersetzungen], Beispielsatz mit {{Lücke}}, Übersetzung, Notiz, [Varianten]]
// Die Lücke muss genau das Wort sein (ohne Artikel), damit der Lückentext funktioniert.

export const B1_WORDS = [
  // ---------- Alltag ----------
  ['alltag', 'aprovechar', ['nutzen', 'ausnutzen'], 'Hay que {{aprovechar}} el buen tiempo.', 'Man muss das gute Wetter nutzen.'],
  ['alltag', 'darse cuenta', ['merken', 'bemerken'], 'Es importante {{darse cuenta}} de los errores.', 'Es ist wichtig, die eigenen Fehler zu bemerken.', 'darse cuenta de algo = etwas bemerken'],
  ['alltag', '(la) costumbre', ['(die) Gewohnheit', '(der) Brauch'], 'Es una {{costumbre}} muy española.', 'Das ist ein sehr spanischer Brauch.'],
  ['alltag', 'quedar', ['sich verabreden', 'sich treffen', 'übrig bleiben'], '¿Quieres {{quedar}} el sábado?', 'Wollen wir uns am Samstag treffen?'],
  ['alltag', '(el) ruido', ['(der) Lärm', '(das) Geräusch'], 'En esta calle hay mucho {{ruido}}.', 'In dieser Straße ist es sehr laut.'],
  ['alltag', 'acostumbrarse', ['sich gewöhnen'], 'Es difícil {{acostumbrarse}} al horario español.', 'Es ist schwer, sich an die spanischen Uhrzeiten zu gewöhnen.'],
  ['alltag', '(el) ayuntamiento', ['(das) Rathaus', '(die) Stadtverwaltung'], 'El {{ayuntamiento}} está en la plaza mayor.', 'Das Rathaus ist am Hauptplatz.'],
  ['alltag', 'disponible', ['verfügbar', 'frei'], 'Esta tarde no estoy {{disponible}}.', 'Heute Nachmittag habe ich keine Zeit.'],
  ['alltag', '(el) asunto', ['(die) Angelegenheit', '(die) Sache'], 'Es un {{asunto}} personal.', 'Das ist eine persönliche Angelegenheit.'],
  ['alltag', 'a menudo', ['oft', 'häufig'], 'Voy al cine {{a menudo}}.', 'Ich gehe oft ins Kino.'],

  // ---------- Essen & Trinken ----------
  ['essen', '(el) sabor', ['(der) Geschmack'], 'Este helado tiene un {{sabor}} raro.', 'Dieses Eis hat einen seltsamen Geschmack.'],
  ['essen', 'hervir', ['kochen', 'sieden'], 'Primero hay que {{hervir}} el agua.', 'Zuerst muss man das Wasser kochen.'],
  ['essen', '(el) ingrediente', ['(die) Zutat'], 'Solo falta un {{ingrediente}}.', 'Es fehlt nur noch eine Zutat.'],
  ['essen', 'freír', ['braten', 'frittieren'], 'Es mejor no {{freír}} todo.', 'Es ist besser, nicht alles zu braten.'],
  ['essen', '(el) aceite', ['(das) Öl'], 'El {{aceite}} de oliva es muy sano.', 'Olivenöl ist sehr gesund.'],
  ['essen', 'soso', ['fad', 'ungesalzen', 'langweilig'], 'El arroz está un poco {{soso}}.', 'Der Reis ist ein bisschen fad.', 'weiblich: sosa'],
  ['essen', '(la) ración', ['(die) Portion'], 'Pedimos una {{ración}} de calamares.', 'Wir bestellen eine Portion Tintenfischringe.'],
  ['essen', 'pedir', ['bestellen', 'bitten'], '¿Qué vas a {{pedir}}?', 'Was bestellst du?'],
  ['essen', 'crudo', ['roh'], 'No me gusta el pescado {{crudo}}.', 'Ich mag keinen rohen Fisch.', 'weiblich: cruda'],
  ['essen', '(la) propina', ['(das) Trinkgeld'], 'Dejamos una {{propina}} al camarero.', 'Wir haben dem Kellner Trinkgeld gegeben.'],

  // ---------- Reisen & Urlaub ----------
  ['urlaub', '(el) alojamiento', ['(die) Unterkunft'], 'Buscamos un {{alojamiento}} barato.', 'Wir suchen eine günstige Unterkunft.'],
  ['urlaub', '(el) destino', ['(das) Reiseziel', '(das) Ziel', '(das) Schicksal'], 'Mi {{destino}} favorito es Cuba.', 'Mein Lieblingsreiseziel ist Kuba.'],
  ['urlaub', '(el) retraso', ['(die) Verspätung'], 'El tren tiene una hora de {{retraso}}.', 'Der Zug hat eine Stunde Verspätung.'],
  ['urlaub', 'facturar', ['aufgeben', 'einchecken'], 'Tengo que {{facturar}} la maleta.', 'Ich muss den Koffer aufgeben.'],
  ['urlaub', '(el) paisaje', ['(die) Landschaft'], 'El {{paisaje}} es impresionante.', 'Die Landschaft ist beeindruckend.'],
  ['urlaub', 'disfrutar', ['genießen'], 'Quiero {{disfrutar}} de las vacaciones.', 'Ich will den Urlaub genießen.'],
  ['urlaub', '(la) temporada alta', ['(die) Hochsaison'], 'En {{temporada alta}} todo es más caro.', 'In der Hochsaison ist alles teurer.'],
  ['urlaub', '(el) mochilero', ['(der) Rucksacktourist', '(der) Backpacker'], 'Viajé por Perú como {{mochilero}}.', 'Ich bin als Backpacker durch Peru gereist.', 'weiblich: la mochilera'],
  ['urlaub', 'cancelar', ['stornieren', 'absagen'], 'Tuvimos que {{cancelar}} el viaje.', 'Wir mussten die Reise absagen.'],
  ['urlaub', '(el) seguro', ['(die) Versicherung'], '¿Tienes {{seguro}} de viaje?', 'Hast du eine Reiseversicherung?', 'als Adjektiv: sicher'],

  // ---------- Studium ----------
  ['studium', '(el) máster', ['(der) Master'], 'Quiero hacer un {{máster}} en Barcelona.', 'Ich möchte einen Master in Barcelona machen.'],
  ['studium', '(la) tesis', ['(die) Abschlussarbeit', '(die) Thesis', '(die) Doktorarbeit'], 'Estoy escribiendo mi {{tesis}}.', 'Ich schreibe gerade meine Abschlussarbeit.'],
  ['studium', 'entregar', ['abgeben', 'einreichen', 'übergeben'], 'Hay que {{entregar}} el trabajo el lunes.', 'Die Arbeit muss am Montag abgegeben werden.'],
  ['studium', '(el) conocimiento', ['(das) Wissen', '(die) Kenntnis'], 'El {{conocimiento}} es poder.', 'Wissen ist Macht.'],
  ['studium', '(el) intercambio', ['(der) Austausch'], 'Estoy aquí de {{intercambio}}.', 'Ich bin für ein Austauschprogramm hier.'],
  ['studium', '(el) tema', ['(das) Thema'], 'El {{tema}} de mi trabajo es la economía digital.', 'Das Thema meiner Arbeit ist die digitale Wirtschaft.', 'Endet auf -a, ist aber männlich.'],
  ['studium', 'resumir', ['zusammenfassen'], 'Intenta {{resumir}} el texto en cinco líneas.', 'Versuch, den Text in fünf Zeilen zusammenzufassen.'],
  ['studium', '(la) fuente', ['(die) Quelle', '(der) Brunnen'], 'Cita siempre la {{fuente}}.', 'Gib immer die Quelle an.'],
  ['studium', '(el) requisito', ['(die) Voraussetzung', '(die) Anforderung'], 'El inglés es un {{requisito}} para el máster.', 'Englisch ist eine Voraussetzung für den Master.'],
  ['studium', 'matricularse', ['sich einschreiben'], 'Es fácil {{matricularse}} en línea.', 'Man kann sich leicht online einschreiben.'],

  // ---------- Sport & Freizeit ----------
  ['sport', '(el) árbitro', ['(der) Schiedsrichter'], 'El {{árbitro}} no vio la falta.', 'Der Schiedsrichter hat das Foul nicht gesehen.', 'weiblich: la árbitra'],
  ['sport', 'empatar', ['unentschieden spielen'], 'Es mejor {{empatar}} que perder.', 'Unentschieden ist besser als verlieren.'],
  ['sport', '(el) aficionado', ['(der) Fan', '(der) Amateur'], 'Soy {{aficionado}} del Betis.', 'Ich bin Fan von Betis.', 'weiblich: la aficionada'],
  ['sport', '(la) lesión', ['(die) Verletzung'], 'Tiene una {{lesión}} en la rodilla.', 'Er hat eine Knieverletzung.'],
  ['sport', '(el) esfuerzo', ['(die) Anstrengung', '(der) Einsatz'], 'Con {{esfuerzo}} todo es posible.', 'Mit Einsatz ist alles möglich.'],
  ['sport', 'escalar', ['klettern'], 'En verano me encanta {{escalar}}.', 'Im Sommer klettere ich sehr gern.'],
  ['sport', '(el) senderismo', ['(das) Wandern'], 'Hacemos {{senderismo}} en los Pirineos.', 'Wir wandern in den Pyrenäen.'],
  ['sport', '(la) competición', ['(der) Wettkampf', '(der) Wettbewerb'], 'La {{competición}} empieza mañana.', 'Der Wettkampf beginnt morgen.'],
  ['sport', 'apuntarse', ['sich anmelden'], 'Es fácil {{apuntarse}} al curso de yoga.', 'Man kann sich leicht für den Yogakurs anmelden.'],
  ['sport', '(el) estadio', ['(das) Stadion'], 'El {{estadio}} estaba lleno.', 'Das Stadion war voll.'],

  // ---------- Arbeit & Beruf ----------
  ['arbeit', '(el) puesto', ['(die) Stelle', '(die) Position', '(der) Stand'], 'Busco un {{puesto}} de trabajo en marketing.', 'Ich suche eine Stelle im Marketing.'],
  ['arbeit', '(la) experiencia', ['(die) Erfahrung'], 'No tengo mucha {{experiencia}}.', 'Ich habe nicht viel Erfahrung.'],
  ['arbeit', 'solicitar', ['beantragen', 'sich bewerben', 'anfordern'], 'Quiero {{solicitar}} este puesto.', 'Ich möchte mich auf diese Stelle bewerben.'],
  ['arbeit', '(el) proyecto', ['(das) Projekt'], 'El {{proyecto}} termina en marzo.', 'Das Projekt endet im März.'],
  ['arbeit', '(el) paro', ['(die) Arbeitslosigkeit', '(das) Arbeitslosengeld'], 'Mi primo está en el {{paro}}.', 'Mein Cousin ist arbeitslos.'],
  ['arbeit', '(la) jornada', ['(der) Arbeitstag', '(die) Arbeitszeit'], 'Trabajo a {{jornada}} completa.', 'Ich arbeite Vollzeit.'],
  ['arbeit', '(el) ascenso', ['(die) Beförderung', '(der) Aufstieg'], 'Este año me dieron un {{ascenso}}.', 'Dieses Jahr wurde ich befördert.'],
  ['arbeit', 'negociar', ['verhandeln'], 'Hay que {{negociar}} el sueldo.', 'Man muss das Gehalt verhandeln.'],
  ['arbeit', '(el) beneficio', ['(der) Gewinn', '(der) Vorteil', '(der) Nutzen'], 'El {{beneficio}} de la empresa ha crecido.', 'Der Gewinn des Unternehmens ist gestiegen.'],
  ['arbeit', '(la) plantilla', ['(die) Belegschaft', '(die) Vorlage'], 'La {{plantilla}} tiene cien personas.', 'Die Belegschaft hat hundert Leute.'],
  ['arbeit', 'jubilarse', ['in Rente gehen'], 'Mi padre quiere {{jubilarse}} pronto.', 'Mein Vater will bald in Rente gehen.'],
  ['arbeit', '(el) teletrabajo', ['(das) Homeoffice', '(die) Telearbeit'], 'Hago {{teletrabajo}} dos días a la semana.', 'Ich arbeite zwei Tage pro Woche im Homeoffice.'],
  ['arbeit', '(la) huelga', ['(der) Streik'], 'Mañana hay {{huelga}} de trenes.', 'Morgen ist Bahnstreik.'],

  // ---------- Gesundheit & Körper ----------
  ['gesundheit', '(el) síntoma', ['(das) Symptom'], 'El primer {{síntoma}} es la fiebre.', 'Das erste Symptom ist Fieber.', 'Endet auf -a, ist aber männlich.'],
  ['gesundheit', '(la) alergia', ['(die) Allergie'], 'Tengo {{alergia}} al polen.', 'Ich habe eine Pollenallergie.'],
  ['gesundheit', '(el) resfriado', ['(die) Erkältung'], 'Tengo un {{resfriado}} muy fuerte.', 'Ich habe eine starke Erkältung.'],
  ['gesundheit', '(la) cita', ['(der) Termin', '(die) Verabredung', '(das) Zitat'], 'Pedí {{cita}} con el médico.', 'Ich habe einen Arzttermin vereinbart.'],
  ['gesundheit', '(el) dentista', ['(der) Zahnarzt'], 'Voy al {{dentista}} cada año.', 'Ich gehe jedes Jahr zum Zahnarzt.', 'männlich und weiblich gleich: el/la dentista'],
  ['gesundheit', 'toser', ['husten'], 'No puedo dejar de {{toser}}.', 'Ich kann nicht aufhören zu husten.'],
  ['gesundheit', '(la) herida', ['(die) Wunde', '(die) Verletzung'], 'La {{herida}} no es profunda.', 'Die Wunde ist nicht tief.'],
  ['gesundheit', 'grave', ['schwer', 'ernst'], 'El accidente fue muy {{grave}}.', 'Der Unfall war sehr schwer.'],
  ['gesundheit', 'recuperarse', ['sich erholen', 'genesen'], 'Necesita tiempo para {{recuperarse}}.', 'Er braucht Zeit, um sich zu erholen.'],
  ['gesundheit', '(el) seguro médico', ['(die) Krankenversicherung'], 'Sin {{seguro médico}} todo es muy caro.', 'Ohne Krankenversicherung ist alles sehr teuer.'],
  ['gesundheit', '(las) urgencias', ['(die) Notaufnahme'], 'Lo llevaron a {{urgencias}}.', 'Man hat ihn in die Notaufnahme gebracht.'],
  ['gesundheit', 'embarazada', ['schwanger'], 'Mi hermana está {{embarazada}}.', 'Meine Schwester ist schwanger.', 'Vorsicht: heißt nicht „peinlich“ (das ist avergonzado).'],
  ['gesundheit', '(el) sueño', ['(der) Schlaf', '(der) Traum', '(die) Müdigkeit'], 'El {{sueño}} es importante para la salud.', 'Schlaf ist wichtig für die Gesundheit.', 'tener sueño = müde sein'],

  // ---------- Wohnen & Haushalt ----------
  ['wohnen', '(el) propietario', ['(der) Eigentümer', '(der) Vermieter'], 'El {{propietario}} vive en el primer piso.', 'Der Vermieter wohnt im ersten Stock.', 'weiblich: la propietaria'],
  ['wohnen', '(la) fianza', ['(die) Kaution'], 'Hay que pagar dos meses de {{fianza}}.', 'Man muss zwei Monatsmieten Kaution zahlen.'],
  ['wohnen', 'compartir', ['teilen'], 'Me gusta {{compartir}} piso.', 'Ich teile mir gern eine Wohnung.'],
  ['wohnen', '(la) calefacción', ['(die) Heizung'], 'En invierno la {{calefacción}} es cara.', 'Im Winter ist das Heizen teuer.'],
  ['wohnen', '(el) ascensor', ['(der) Aufzug'], 'El edificio no tiene {{ascensor}}.', 'Das Gebäude hat keinen Aufzug.'],
  ['wohnen', '(el) barrio', ['(das) Viertel', '(der) Stadtteil'], 'Vivo en un {{barrio}} tranquilo.', 'Ich wohne in einem ruhigen Viertel.'],
  ['wohnen', 'reformar', ['renovieren', 'umbauen'], 'Queremos {{reformar}} la cocina.', 'Wir wollen die Küche renovieren.'],
  ['wohnen', '(los) muebles', ['(die) Möbel'], 'El piso se alquila con {{muebles}}.', 'Die Wohnung wird möbliert vermietet.'],
  ['wohnen', '(la) basura', ['(der) Müll', '(der) Abfall'], '¿Puedes sacar la {{basura}}?', 'Kannst du den Müll rausbringen?'],
  ['wohnen', 'reciclar', ['recyceln', 'wiederverwerten'], 'Es importante {{reciclar}} el plástico.', 'Es ist wichtig, Plastik zu recyceln.'],
  ['wohnen', '(la) factura', ['(die) Rechnung'], 'La {{factura}} de la luz llega cada mes.', 'Die Stromrechnung kommt jeden Monat.'],
  ['wohnen', '(la) mudanza', ['(der) Umzug'], 'La {{mudanza}} es el sábado.', 'Der Umzug ist am Samstag.'],

  // ---------- Gefühle & Beziehungen ----------
  ['gefuehle', '(la) confianza', ['(das) Vertrauen'], 'La {{confianza}} es muy importante.', 'Vertrauen ist sehr wichtig.'],
  ['gefuehle', 'agradecido', ['dankbar'], 'Estoy muy {{agradecido}} por todo.', 'Ich bin für alles sehr dankbar.', 'weiblich: agradecida'],
  ['gefuehle', 'avergonzado', ['beschämt', 'verlegen'], 'Me siento {{avergonzado}} por mi error.', 'Ich schäme mich für meinen Fehler.', 'weiblich: avergonzada'],
  ['gefuehle', '(los) celos', ['(die) Eifersucht'], 'Los {{celos}} destruyen las relaciones.', 'Eifersucht zerstört Beziehungen.'],
  ['gefuehle', 'enamorarse', ['sich verlieben'], 'En primavera es fácil {{enamorarse}}.', 'Im Frühling verliebt man sich leicht.'],
  ['gefuehle', '(la) relación', ['(die) Beziehung'], 'Tenemos una {{relación}} a distancia.', 'Wir führen eine Fernbeziehung.'],
  ['gefuehle', 'harto', ['genervt', 'satt'], 'Estoy {{harto}} del ruido.', 'Ich habe den Lärm satt.', 'weiblich: harta; estar harto de = etwas satthaben'],
  ['gefuehle', 'orgulloso', ['stolz'], 'Estoy {{orgulloso}} de ti.', 'Ich bin stolz auf dich.', 'weiblich: orgullosa'],
  ['gefuehle', 'pelearse', ['sich streiten'], 'Es normal {{pelearse}} con los hermanos.', 'Es ist normal, sich mit Geschwistern zu streiten.'],
  ['gefuehle', '(la) soledad', ['(die) Einsamkeit'], 'La {{soledad}} puede ser difícil.', 'Einsamkeit kann schwer sein.'],
  ['gefuehle', 'decepcionado', ['enttäuscht'], 'Estoy {{decepcionado}} con el resultado.', 'Ich bin vom Ergebnis enttäuscht.', 'weiblich: decepcionada'],
  ['gefuehle', 'apoyar', ['unterstützen'], 'Mis padres siempre me van a {{apoyar}}.', 'Meine Eltern werden mich immer unterstützen.'],
];
