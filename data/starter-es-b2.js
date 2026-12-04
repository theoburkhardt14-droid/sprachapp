// Wortschatz Spanisch B2, selbst geschrieben für diese App.
// Schreibweise wie in starter-es.js:
//   [Thema, Spanisch, [Übersetzungen], Beispielsatz mit {{Lücke}}, Übersetzung, Notiz, [Varianten]]
// Die Lücke muss genau das Wort sein (ohne Artikel), damit der Lückentext funktioniert.

export const B2_WORDS = [
  // ---------- Alltag ----------
  ['alltag', '(el) trámite', ['(der) Behördengang', '(die) Formalität'], 'En España un {{trámite}} puede tardar mucho.', 'In Spanien kann ein Behördengang lange dauern.'],
  ['alltag', 'posponer', ['verschieben', 'aufschieben'], 'Tuvimos que {{posponer}} la cita.', 'Wir mussten den Termin verschieben.'],
  ['alltag', '(el) imprevisto', ['(der) Zwischenfall', '(das) unvorhergesehene Ereignis'], 'Surgió un {{imprevisto}} y llegué tarde.', 'Es kam etwas dazwischen, und ich kam zu spät.'],
  ['alltag', 'de hecho', ['tatsächlich', 'in der Tat'], '{{De hecho}}, nunca he estado allí.', 'Tatsächlich war ich noch nie dort.'],
  ['alltag', 'sin embargo', ['jedoch', 'trotzdem', 'allerdings'], 'Es caro; {{sin embargo}}, vale la pena.', 'Es ist teuer, aber es lohnt sich trotzdem.'],
  ['alltag', '(la) madrugada', ['(der) frühe Morgen', '(die) Zeit nach Mitternacht'], 'Volvimos a casa de {{madrugada}}.', 'Wir kamen in den frühen Morgenstunden nach Hause.'],
  ['alltag', 'averiguar', ['herausfinden'], 'Tengo que {{averiguar}} el horario del banco.', 'Ich muss die Öffnungszeiten der Bank herausfinden.'],
  ['alltag', '(el) malentendido', ['(das) Missverständnis'], 'Fue solo un {{malentendido}}.', 'Es war nur ein Missverständnis.'],
  ['alltag', 'soportar', ['ertragen', 'aushalten'], 'No puedo {{soportar}} el calor.', 'Ich kann die Hitze nicht ertragen.'],
  ['alltag', 'a lo mejor', ['vielleicht'], '{{A lo mejor}} vengo mañana.', 'Vielleicht komme ich morgen.', 'Danach steht der Indikativ.'],

  // ---------- Essen & Trinken ----------
  ['essen', '(el) comensal', ['(der) Gast', '(der) Tischgast'], 'Cada {{comensal}} paga lo suyo.', 'Jeder Gast zahlt seinen Teil.'],
  ['essen', 'asar', ['grillen', 'braten'], 'Vamos a {{asar}} sardinas en la playa.', 'Wir grillen Sardinen am Strand.'],
  ['essen', '(el) horno', ['(der) Ofen', '(der) Backofen'], 'Mete el pescado en el {{horno}}.', 'Schieb den Fisch in den Ofen.'],
  ['essen', 'casero', ['hausgemacht', 'selbst gemacht'], 'Este pan es {{casero}}.', 'Dieses Brot ist selbst gemacht.', 'weiblich: casera'],
  ['essen', '(el) aperitivo', ['(der) Aperitif', '(der) Snack', '(die) Vorspeise'], 'Tomamos un {{aperitivo}} antes de comer.', 'Vor dem Essen nehmen wir einen Aperitif.'],
  ['essen', 'saludable', ['gesund'], 'Llevo una dieta {{saludable}}.', 'Ich ernähre mich gesund.'],
  ['essen', '(la) intolerancia', ['(die) Unverträglichkeit', '(die) Intoleranz'], 'Tengo {{intolerancia}} a la lactosa.', 'Ich habe eine Laktoseintoleranz.'],
  ['essen', 'pelar', ['schälen'], 'Hay que {{pelar}} las patatas.', 'Man muss die Kartoffeln schälen.'],
  ['essen', 'sabroso', ['lecker', 'schmackhaft'], 'El guiso está muy {{sabroso}}.', 'Der Eintopf ist sehr lecker.', 'weiblich: sabrosa'],
  ['essen', '(la) sobremesa', ['(das) Beisammensitzen nach dem Essen', '(die) Zeit nach dem Essen'], 'En España la {{sobremesa}} puede durar horas.', 'In Spanien kann das Beisammensitzen nach dem Essen Stunden dauern.', 'typisch spanisch, im Deutschen gibt es kein eigenes Wort dafür'],

  // ---------- Reisen & Urlaub ----------
  ['urlaub', '(el) itinerario', ['(die) Reiseroute', '(der) Reiseplan'], 'Ya tenemos el {{itinerario}} del viaje.', 'Wir haben schon die Reiseroute.'],
  ['urlaub', 'hospedarse', ['übernachten', 'unterkommen'], 'Es más barato {{hospedarse}} fuera del centro.', 'Außerhalb des Zentrums zu übernachten ist billiger.'],
  ['urlaub', '(la) escala', ['(der) Zwischenstopp', '(die) Zwischenlandung'], 'El vuelo hace {{escala}} en Lisboa.', 'Der Flug hat einen Zwischenstopp in Lissabon.'],
  ['urlaub', '(la) aduana', ['(der) Zoll'], 'En la {{aduana}} revisaron las maletas.', 'Am Zoll wurden die Koffer kontrolliert.'],
  ['urlaub', 'desplazarse', ['sich fortbewegen', 'fahren'], 'Es fácil {{desplazarse}} en metro.', 'Mit der U-Bahn kommt man leicht voran.'],
  ['urlaub', '(el) casco antiguo', ['(die) Altstadt'], 'Paseamos por el {{casco antiguo}}.', 'Wir spazieren durch die Altstadt.'],
  ['urlaub', 'masificado', ['überlaufen', 'überfüllt'], 'En verano el centro está {{masificado}}.', 'Im Sommer ist das Zentrum überlaufen.', 'weiblich: masificada'],
  ['urlaub', '(el) madrugón', ['(das) sehr frühe Aufstehen', '(das) frühe Aufstehen'], 'Para coger el vuelo nos espera un buen {{madrugón}}.', 'Für den Flug müssen wir sehr früh aufstehen.'],
  ['urlaub', 'recorrer', ['bereisen', 'durchqueren', 'zurücklegen'], 'Queremos {{recorrer}} Andalucía en coche.', 'Wir wollen Andalusien mit dem Auto bereisen.'],
  ['urlaub', '(el) puente', ['(die) Brücke', '(das) verlängerte Wochenende'], 'Este {{puente}} nos vamos a la sierra.', 'An diesem langen Wochenende fahren wir in die Berge.', 'auch: Brückentag bzw. langes Wochenende'],

  // ---------- Studium ----------
  ['studium', '(el) doctorado', ['(die) Promotion', '(das) Doktorat'], 'Está haciendo el {{doctorado}} en Salamanca.', 'Sie promoviert in Salamanca.'],
  ['studium', '(el) tutor', ['(der) Betreuer', '(der) Tutor'], 'Mi {{tutor}} revisa la tesis.', 'Mein Betreuer liest die Abschlussarbeit.', 'weiblich: la tutora'],
  ['studium', 'plagiar', ['plagiieren', 'abschreiben'], 'Está prohibido {{plagiar}} trabajos.', 'Es ist verboten, Arbeiten zu plagiieren.'],
  ['studium', '(el) enfoque', ['(der) Ansatz', '(der) Fokus'], 'El {{enfoque}} del estudio es nuevo.', 'Der Ansatz der Studie ist neu.'],
  ['studium', 'analizar', ['analysieren', 'untersuchen'], 'Hay que {{analizar}} los datos.', 'Man muss die Daten analysieren.'],
  ['studium', '(la) hipótesis', ['(die) Hypothese', '(die) Annahme'], 'La {{hipótesis}} no se ha confirmado.', 'Die Hypothese wurde nicht bestätigt.'],
  ['studium', '(la) bibliografía', ['(das) Literaturverzeichnis', '(die) Literatur'], 'Al final falta la {{bibliografía}}.', 'Am Ende fehlt das Literaturverzeichnis.'],
  ['studium', 'defender', ['verteidigen'], 'Mañana voy a {{defender}} mi tesis.', 'Morgen verteidige ich meine Abschlussarbeit.'],
  ['studium', '(el) rendimiento', ['(die) Leistung'], 'Su {{rendimiento}} ha mejorado mucho.', 'Seine Leistung hat sich stark verbessert.'],
  ['studium', 'convalidar', ['anrechnen', 'anerkennen', 'anerkennen lassen'], 'Quiero {{convalidar}} las asignaturas de Erasmus.', 'Ich möchte mir die Erasmus-Fächer anrechnen lassen.'],

  // ---------- Sport & Freizeit ----------
  ['sport', '(la) resistencia', ['(die) Ausdauer', '(der) Widerstand'], 'Correr mejora la {{resistencia}}.', 'Laufen verbessert die Ausdauer.'],
  ['sport', 'superar', ['übertreffen', 'überwinden'], 'Quiero {{superar}} mi récord.', 'Ich will meinen Rekord übertreffen.'],
  ['sport', '(la) eliminatoria', ['(die) Ausscheidungsrunde', '(die) K.-o.-Runde'], 'Perdimos en la {{eliminatoria}}.', 'Wir sind in der K.-o.-Runde ausgeschieden.'],
  ['sport', '(el) calentamiento', ['(das) Aufwärmen'], 'Nunca te saltes el {{calentamiento}}.', 'Lass nie das Aufwärmen aus.'],
  ['sport', 'estirar', ['dehnen', 'strecken'], 'Después de correr hay que {{estirar}}.', 'Nach dem Laufen sollte man sich dehnen.'],
  ['sport', '(el) patrocinador', ['(der) Sponsor'], 'El club busca un nuevo {{patrocinador}}.', 'Der Verein sucht einen neuen Sponsor.'],
  ['sport', '(el) empate', ['(das) Unentschieden'], 'El partido terminó en {{empate}}.', 'Das Spiel endete unentschieden.'],
  ['sport', 'lesionarse', ['sich verletzen'], 'Sin calentar es fácil {{lesionarse}}.', 'Ohne Aufwärmen verletzt man sich leicht.'],
  ['sport', '(la) medalla', ['(die) Medaille'], 'Ganó una {{medalla}} de oro.', 'Sie hat eine Goldmedaille gewonnen.'],
  ['sport', '(el) vestuario', ['(die) Umkleide', '(die) Garderobe'], 'Nos cambiamos en el {{vestuario}}.', 'Wir ziehen uns in der Umkleide um.'],

  // ---------- Arbeit & Beruf ----------
  ['arbeit', '(el) emprendedor', ['(der) Gründer', '(der) Unternehmer'], 'Es un {{emprendedor}} con muchas ideas.', 'Er ist ein Gründer mit vielen Ideen.', 'weiblich: la emprendedora'],
  ['arbeit', '(la) facturación', ['(der) Umsatz'], 'La {{facturación}} subió un diez por ciento.', 'Der Umsatz stieg um zehn Prozent.'],
  ['arbeit', '(el) plazo de entrega', ['(die) Lieferfrist', '(die) Abgabefrist'], 'No podemos cumplir el {{plazo de entrega}}.', 'Wir können die Lieferfrist nicht einhalten.'],
  ['arbeit', 'cumplir', ['erfüllen', 'einhalten'], 'Hay que {{cumplir}} los objetivos.', 'Man muss die Ziele erfüllen.', 'cumplir años = Geburtstag haben'],
  ['arbeit', '(la) jerarquía', ['(die) Hierarchie'], 'En esta empresa la {{jerarquía}} es muy plana.', 'In diesem Unternehmen ist die Hierarchie sehr flach.'],
  ['arbeit', 'delegar', ['delegieren', 'übertragen'], 'Un buen jefe sabe {{delegar}}.', 'Ein guter Chef kann delegieren.'],
  ['arbeit', '(el) presupuesto', ['(das) Budget', '(der) Kostenvoranschlag', '(der) Haushalt'], 'El {{presupuesto}} del proyecto es limitado.', 'Das Budget des Projekts ist begrenzt.'],
  ['arbeit', '(la) competencia', ['(die) Konkurrenz', '(die) Kompetenz', '(der) Wettbewerb'], 'La {{competencia}} es muy fuerte.', 'Die Konkurrenz ist sehr stark.'],
  ['arbeit', '(el) despido', ['(die) Kündigung', '(die) Entlassung'], 'El {{despido}} fue injusto.', 'Die Kündigung war ungerecht.'],
  ['arbeit', 'renunciar', ['kündigen', 'verzichten'], 'Decidió {{renunciar}} a su puesto.', 'Sie hat beschlossen, ihre Stelle zu kündigen.', 'renunciar a algo = auf etwas verzichten'],
  ['arbeit', '(la) conciliación', ['(die) Vereinbarkeit'], 'La {{conciliación}} familiar es un tema importante.', 'Die Vereinbarkeit von Familie und Beruf ist ein wichtiges Thema.'],
  ['arbeit', '(el) autónomo', ['(der) Selbstständige', '(der) Freiberufler'], 'Trabajo como {{autónomo}}.', 'Ich arbeite als Selbstständiger.', 'weiblich: la autónoma'],
  ['arbeit', 'asumir', ['übernehmen', 'annehmen'], 'Tienes que {{asumir}} la responsabilidad.', 'Du musst die Verantwortung übernehmen.'],

  // ---------- Gesundheit & Körper ----------
  ['gesundheit', '(el) tratamiento', ['(die) Behandlung', '(die) Therapie'], 'El {{tratamiento}} dura tres semanas.', 'Die Behandlung dauert drei Wochen.'],
  ['gesundheit', '(el) análisis de sangre', ['(die) Blutuntersuchung', '(das) Blutbild'], 'Mañana me hacen un {{análisis de sangre}}.', 'Morgen wird mir Blut abgenommen.'],
  ['gesundheit', 'diagnosticar', ['diagnostizieren'], 'Es difícil {{diagnosticar}} esta enfermedad.', 'Diese Krankheit ist schwer zu diagnostizieren.'],
  ['gesundheit', '(la) baja', ['(die) Krankschreibung'], 'Esta semana estoy de {{baja}}.', 'Diese Woche bin ich krankgeschrieben.', 'estar de baja = krankgeschrieben sein'],
  ['gesundheit', '(el) agotamiento', ['(die) Erschöpfung'], 'Sufre de {{agotamiento}} por el trabajo.', 'Er leidet unter Erschöpfung durch die Arbeit.'],
  ['gesundheit', '(la) vacuna', ['(die) Impfung', '(der) Impfstoff'], '¿Te has puesto la {{vacuna}}?', 'Hast du dich impfen lassen?'],
  ['gesundheit', 'mareado', ['schwindelig', 'übel'], 'En el barco siempre estoy {{mareado}}.', 'Auf dem Schiff ist mir immer übel.', 'weiblich: mareada'],
  ['gesundheit', 'empeorar', ['sich verschlechtern', 'schlimmer werden'], 'Si no descansas, puede {{empeorar}}.', 'Wenn du dich nicht ausruhst, kann es schlimmer werden.', 'Gegenteil: mejorar'],
  ['gesundheit', '(la) cirugía', ['(die) Operation', '(die) Chirurgie'], 'Necesita una {{cirugía}} de rodilla.', 'Er braucht eine Knieoperation.'],
  ['gesundheit', '(la) salud mental', ['(die) psychische Gesundheit'], 'La {{salud mental}} es tan importante como la física.', 'Die psychische Gesundheit ist genauso wichtig wie die körperliche.'],
  ['gesundheit', 'prevenir', ['vorbeugen', 'verhindern'], 'Es mejor {{prevenir}} que curar.', 'Vorbeugen ist besser als heilen.'],
  ['gesundheit', '(el) efecto secundario', ['(die) Nebenwirkung'], 'Este medicamento tiene un {{efecto secundario}} fuerte.', 'Dieses Medikament hat eine starke Nebenwirkung.'],
  ['gesundheit', 'ingresar', ['einweisen', 'einliefern', 'einzahlen'], 'Tuvieron que {{ingresar}} a mi abuelo en el hospital.', 'Mein Opa musste ins Krankenhaus eingewiesen werden.', 'auch: Geld einzahlen'],

  // ---------- Wohnen & Haushalt ----------
  ['wohnen', '(la) hipoteca', ['(die) Hypothek', '(der) Immobilienkredit'], 'Pagamos la {{hipoteca}} cada mes.', 'Wir zahlen jeden Monat die Hypothek ab.'],
  ['wohnen', '(el) inquilino', ['(der) Mieter'], 'El {{inquilino}} se queja del ruido.', 'Der Mieter beschwert sich über den Lärm.', 'weiblich: la inquilina'],
  ['wohnen', '(la) comunidad de vecinos', ['(die) Eigentümergemeinschaft', '(die) Hausgemeinschaft'], 'La {{comunidad de vecinos}} se reúne en marzo.', 'Die Eigentümergemeinschaft trifft sich im März.'],
  ['wohnen', 'luminoso', ['hell', 'lichtdurchflutet'], 'El piso es muy {{luminoso}}.', 'Die Wohnung ist sehr hell.', 'weiblich: luminosa'],
  ['wohnen', '(la) gotera', ['(die) undichte Stelle', '(das) Leck'], 'Hay una {{gotera}} en el techo.', 'In der Decke ist eine undichte Stelle.'],
  ['wohnen', '(la) avería', ['(der) Defekt', '(die) Panne', '(der) Schaden'], 'El técnico viene por la {{avería}}.', 'Der Techniker kommt wegen des Defekts.'],
  ['wohnen', 'amueblado', ['möbliert'], 'Busco un piso {{amueblado}}.', 'Ich suche eine möblierte Wohnung.', 'weiblich: amueblada'],
  ['wohnen', '(el) desahucio', ['(die) Zwangsräumung'], 'El {{desahucio}} es un problema social.', 'Zwangsräumungen sind ein soziales Problem.'],
  ['wohnen', '(la) vivienda', ['(die) Wohnung', '(der) Wohnraum'], 'El precio de la {{vivienda}} sigue subiendo.', 'Die Wohnungspreise steigen weiter.'],
  ['wohnen', 'tender', ['aufhängen'], 'Voy a {{tender}} la ropa.', 'Ich hänge die Wäsche auf.'],
  ['wohnen', '(el) trastero', ['(der) Abstellraum', '(der) Kellerraum'], 'Guardamos las bicis en el {{trastero}}.', 'Wir stellen die Fahrräder in den Abstellraum.'],
  ['wohnen', 'reparar', ['reparieren'], 'Hay que {{reparar}} la puerta.', 'Man muss die Tür reparieren.'],

  // ---------- Gefühle & Beziehungen ----------
  ['gefuehle', 'agobiado', ['überfordert', 'gestresst'], 'Con tanto trabajo estoy {{agobiado}}.', 'Bei so viel Arbeit bin ich überfordert.', 'weiblich: agobiada'],
  ['gefuehle', '(la) nostalgia', ['(die) Sehnsucht', '(die) Nostalgie', '(das) Heimweh'], 'Siento {{nostalgia}} de mi infancia.', 'Ich sehne mich nach meiner Kindheit.'],
  ['gefuehle', 'arrepentirse', ['bereuen'], 'Ya es tarde para {{arrepentirse}}.', 'Jetzt ist es zu spät, es zu bereuen.'],
  ['gefuehle', '(la) empatía', ['(die) Empathie', '(das) Einfühlungsvermögen'], 'Para este trabajo hace falta {{empatía}}.', 'Für diese Arbeit braucht man Einfühlungsvermögen.'],
  ['gefuehle', 'ilusionado', ['voller Vorfreude', 'begeistert'], 'Estoy muy {{ilusionado}} con el viaje.', 'Ich freue mich sehr auf die Reise.', 'weiblich: ilusionada; la ilusión = die Vorfreude'],
  ['gefuehle', 'desconfiar', ['misstrauen'], 'No hay razón para {{desconfiar}} de él.', 'Es gibt keinen Grund, ihm zu misstrauen.'],
  ['gefuehle', '(el) rencor', ['(der) Groll'], 'No le guardo {{rencor}}.', 'Ich hege keinen Groll gegen ihn.'],
  ['gefuehle', 'reconciliarse', ['sich versöhnen'], 'Después de la pelea decidieron {{reconciliarse}}.', 'Nach dem Streit beschlossen sie, sich zu versöhnen.'],
  ['gefuehle', 'tímido', ['schüchtern'], 'De niño era muy {{tímido}}.', 'Als Kind war ich sehr schüchtern.', 'weiblich: tímida'],
  ['gefuehle', '(la) autoestima', ['(das) Selbstwertgefühl', '(das) Selbstbewusstsein'], 'El deporte mejora la {{autoestima}}.', 'Sport stärkt das Selbstwertgefühl.'],
  ['gefuehle', 'conmovido', ['gerührt', 'bewegt'], 'Me quedé {{conmovido}} con su historia.', 'Ihre Geschichte hat mich gerührt.', 'weiblich: conmovida'],
  ['gefuehle', 'desahogarse', ['sich aussprechen', 'Dampf ablassen'], 'A veces es bueno {{desahogarse}} con un amigo.', 'Manchmal tut es gut, sich bei einem Freund auszusprechen.'],
];
