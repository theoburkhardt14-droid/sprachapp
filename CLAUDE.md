# Sprachapp – Regeln für Claude

## Über den Nutzer
- Student (Digital Business Management), Grundkenntnisse in Python, erste eigene App.
- Jeden Schritt kurz und verständlich auf Deutsch erklären. Unnötige Komplexität vermeiden.
- **Vor größeren Entscheidungen nachfragen** (neue Bibliothek, Änderung am Datenmodell, Veröffentlichung, neue Etappe).

## Ziel der App
Ernsthafte, ruhige Alternative zu Duolingo mit Fokus auf Vokabeln und Grammatik. Zielsprache ist zuerst **Spanisch**, die Oberfläche ist Deutsch.
Verboten sind: Werbung, Abo, Energie- oder Herzen-Limits, Ranglisten, Streak-Druck und Beschämung bei verpassten Tagen.

## Technik (siehe README)
- Reines HTML, CSS und JavaScript (ES-Module), **kein Framework, kein Build-Schritt, keine Abhängigkeiten**.
- PWA (Manifest und `sw.js`), offline lauffähig, Daten nur lokal in IndexedDB, Export und Import als JSON.
- Tests: `npm test` (eingebauter Test-Runner von Node). Die Logik in `js/srs.js`, `js/answer-check.js`, `js/session.js`, `js/grammar.js` und `js/progress.js` bleibt **rein**, also ohne DOM und ohne Datenbank, damit sie testbar bleibt.
- Neue Bibliotheken nur nach Rückfrage. Keine Tracker.
- Datenmodell sprachunabhängig halten (`targetLang` und `baseLang` am Deck). Lernsprachen stehen in `js/languages.js` (Startliste, Grammatik, Stimme, Beispiele). Die App lädt nur die Daten der gewählten Lernsprache (Einstellung `targetLang`, `dataForTarget`); Abzeichen werden mit Sprache gespeichert (`fr|A1|sport`). Jede Startliste hat ihre eigene Version (`meta.starterVersions[deckId]`). Themen für alle Sprachen in `data/topics.js`. Bei Schemaänderungen `DB_VERSION` in `js/db.js` erhöhen und eine Migration schreiben.
- Neue Dateien in `FILES` in `sw.js` eintragen und `CACHE_VERSION` erhöhen. `tests/pwa.test.js` prüft das.
- Startliste (`data/starter-es.js`): Neue Wörter nur als neuen Block unten anhängen und `STARTER_VERSION` erhöhen. IDs bestehender Karten nie ändern. `syncStarter` rüstet bestehende Nutzer nach. Je Niveau 500 Wörter in eigenen Dateien (`starter-es-a2.js`, Ergänzungen in `starter-es-a1-2.js` usw.). Kein Wort doppelt, auch nicht mit anderem Artikel. Die Lücke im Beispielsatz muss genau das Wort sein (Test prüft das).
- Wort-Pakete (`js/packs.js`, rein): Ein Paket ist ein Niveau eines Themas (z. B. `A1|sport`). Das nächste Niveau eines Themas öffnet sich, wenn 80 % der Wörter des Pakets davor Phase 3 erreicht haben (`PACK_SHARE`, `PACK_PHASE`). Dafür gibt es ein Abzeichen, gespeichert im Store `badges` (keyPath `key`, ab DB-Version 4); es bleibt für immer und hält die Freischaltung offen. Wörter ohne Niveau oder ohne Thema sind nie gesperrt. Grammatik-Lektionen sind nicht gesperrt: Der Grammatik-Pfad (`grammarPath` in `js/grammar.js`) empfiehlt nur die nächste Lektion. Geschafft = bestes Ergebnis ab 80 %; das beste Ergebnis sinkt nie, darum bleiben Abzeichen (`grammarBadges`, je Niveau) für immer. Abzeichen nur für Gekonntes, nie für Serien oder Tage.
- Grammatik (`data/grammar-es.js`, je Niveau eine eigene Datei, Bauplan in `grammar-lesson.js`): Lückentext mit `{{antwort|variante}}`. Lektions-IDs nie ändern, der Lernstand liegt im Store `lessonProgress` (keyPath `lessonId`). Grammatik prüft ohne Tippfehler-Toleranz, Bestehen ab 80 %.
- Fortschritt und Tagesziel (`js/progress.js`): Store `activity` (keyPath `date`, ab DB-Version 3) zählt Antworten je Tag über `logAnswer`. Niveau-Fortschritt zählt Phasen anteilig. Keine Serien, keine Hinweise auf verpasste Tage.
- CSV: Semikolon als Trenner, mehrere Werte in einem Feld mit `|` (siehe `js/csv.js`).
- Einstellungen immer mit `{ ...ctx.data.settings, ...neu }` speichern, sonst gehen andere Werte verloren.
- Oberflächensprache (Deutsch/Englisch): Texte immer als `t('deutscher Text')` aus `js/i18n.js` schreiben, Platzhalter mit `{name}`, Einzahl/Mehrzahl mit `tn()`. Jeder neue Text braucht einen Eintrag in `js/i18n-en.js` (`tests/i18n.test.js` prüft das). Einstellung `uiLang` ('de' | 'en' | null = wie das Gerät). CSV-Spaltennamen bleiben deutsch.
- Englische Wortfassung: `data/starter-en-*.js` (Zeilen `[Nummer, 'a|b', Beispiel-Übersetzung, Notiz]`), gesammelt in `data/starter-en.js`, angewendet über `localizeCard` in `js/localize.js` (rein). Die gespeicherte Karte bleibt deutsch, der Lernstand hängt an der ID. Verben mit „(to)“, Nomen ohne Artikel, keine Apostrophe in Übersetzungen. `tests/localize.test.js` prüft Vollständigkeit je Niveau.
- Englische Grammatik: `data/grammar-en-*.js` nach Lektions-ID (Titel, Zusammenfassung, ganze Blöcke, Übungen als `[Hinweis, Übersetzung, Begründung]` in derselben Reihenfolge), gesammelt in `data/grammar-en.js`, angewendet über `localizeLesson`. Spanische Sätze und Antworten stehen nur in `grammar-es*.js`. Neue Lektion = auch englischen Eintrag schreiben (Test prüft Aufbau und spanische Beispiele).
- Aussprache: `js/speech.js` (Browser-Sprachausgabe), Lautschrift `js/ipa.js` (Regeln, getestet in `tests/ipa.test.js`). Nie vorlesen, wenn es die Antwort verrät.

## Wiederholungslogik (Karteikasten mit 6 Phasen)
- Standard-Abstände: 1, 3, 7, 21, 60 und 180 Tage, in den Einstellungen änderbar.
- Richtig: eine Phase weiter. Falsch: zurück in Phase 1. Wer Phase 6 besteht, hat die Karte **gelernt**.
- Eine gelernte Karte darf nie versehentlich zurück in Phase 1 fallen.
- Jede Änderung an dieser Logik braucht Tests.
- Kein Name, kein Logo, kein Design und keine Inhalte von phase6 übernehmen.

## Vorgehen
- In kleinen Etappen bauen. Nach jeder Etappe muss die App lauffähig sein. Dazu gehören eine Start- und Testanleitung, ein Git-Commit mit klarer Nachricht und eine Erklärung in 3 bis 5 Sätzen, was neu ist und was man ausprobieren soll.
- Einfach vor clever: kleine, lesbare Dateien.
- Barrierearm und gut auf dem Handy bedienbar: große Tippflächen, Labels und Tastaturbedienung.
- Wortlisten selbst schreiben. Fremde Listen nur nach Rückfrage und Lizenzprüfung.
- Bewusst **später** und jetzt nicht zu bauen: Sprachtausch, KI-Gesprächspartner, Kalender-Anbindung, anpassbarer Charakter.
