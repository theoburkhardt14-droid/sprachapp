# Sprachapp

Eine ruhige Lern-App für Spanisch und Französisch mit Karteikasten-Prinzip. Die Lernsprache wechselst du oben über die Flagge, der Lernstand jeder Sprache bleibt getrennt. Sie hat keine Werbung, kein Abo, keine Limits und keine Ranglisten.
Sie läuft im Browser, funktioniert offline und speichert alles nur auf deinem Gerät.

## Starten (Windows)

1. PowerShell im Ordner `Sprachapp` öffnen.
2. Den Server starten:
   ```powershell
   python -m http.server 8000
   ```
3. Im Browser (Edge oder Chrome) **http://localhost:8000** öffnen.
4. Beenden: im PowerShell-Fenster `Strg + C` drücken.

> Warum ein Server? Browser erlauben Offline-Modus und Datenbank nur für Seiten von einem Server, nicht für doppelt angeklickte Dateien.

## Testen

```powershell
npm test
```

Damit prüfst du die Lernlogik: Phasen, Antwortprüfung, Lernrunde und Sicherung. Am Ende sollte `fail 0` stehen.

## So funktioniert das Lernen

- Jede Karte liegt in **Phase 1 bis 6**. Eine richtige Antwort schiebt sie eine Phase weiter, eine falsche zurück in Phase 1.
- Eine Karte in Phase *n* kommt nach diesem Abstand wieder: **1, 3, 7, 21, 60, 180 Tage**. Die Werte lassen sich in den Einstellungen ändern.
- Wer Phase 6 besteht, hat das Wort **gelernt**. Es kommt dann nicht mehr automatisch und fällt auch nie zurück in Phase 1.
- Neue Wörter kommen in kleinen Portionen, Standard sind 8 pro Runde. Fällige Wörter kommen immer zuerst.
- **Wort-Pakete mit Abzeichen:** Jedes Thema hat je Niveau ein Paket, z. B. „A1 · Sport & Freizeit“. Wenn 80 % seiner Wörter mindestens Phase 3 erreicht haben, gibt es ein Abzeichen, und „A2 · Sport & Freizeit“ öffnet sich. Übrige Wörter des niedrigeren Niveaus kommen weiter zuerst dran. Ein Abzeichen bleibt für immer. Auf der Seite *Lernen* steht, welches Paket sich als Nächstes öffnet, unter *Fortschritt* siehst du alle Abzeichen. Eigene Wörter ohne Niveau sind nie gesperrt.
- **Grammatik-Pfad:** Die Lektionen sind ein Weg von oben nach unten, die nächste ist „als Nächstes empfohlen“. Ab 80 % in einer Runde ist eine Lektion geschafft, für jedes Niveau gibt es ein Abzeichen. Gesperrt ist keine Lektion.
- Die App akzeptiert auch: andere Groß- und Kleinschreibung, fehlende Akzente (mit Hinweis), mehrere richtige Übersetzungen, weggelassene Teile in Klammern wie „(el) café“ und kleine Tippfehler (abschaltbar).
- Hat die App dich zu Unrecht als falsch gewertet, tippe auf **„Ich hatte recht“**.

## Aussprache und Lautschrift

- **Anhören:** Neben jedem spanischen Wort und Beispielsatz gibt es einen Knopf „Anhören“. Die App nutzt die Sprachausgabe des Browsers. In Edge sind das Microsofts Online-Stimmen, die Internet brauchen.
- **Automatisch vorlesen** lässt sich unter *Einstellungen → Aussprache* einschalten. Die App liest nur vor, wenn das die Antwort nicht verrät.
- **Lautschrift (IPA)** berechnet die App selbst aus der Schreibweise, für Spanien oder Lateinamerika. Bei Fremdwörtern kannst du sie im Kartenformular von Hand eintragen.
- Keine spanische Stimme gefunden? Unter Windows: *Einstellungen → Zeit und Sprache → Sprache → Spanisch hinzufügen*. Auf dem iPhone: *Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen*.

## Sprache der App (Deutsch oder Englisch)

- Oben rechts zeigt ein Knopf die Flagge und den Namen der aktuellen Sprache. Ein Tipp darauf öffnet die Auswahl: **Deutsch** oder **English**.
- Beim ersten Start nimmt die App die Sprache des Geräts (Englisch, wenn das Gerät auf Englisch steht, sonst Deutsch). Danach gilt die Sprache, die du gewählt hast.
- Der Lernstand bleibt beim Wechsel erhalten.
- Auf Englisch fragt die App Spanisch ↔ Englisch ab. Englische Übersetzungen gibt es für alle 2000 Startwörter (A1 bis B2) und alle 32 Grammatik-Lektionen. Eigene Wörter erscheinen so, wie du sie angelegt hast.

## Grammatik

- Unter **Grammatik** gibt es je 8 Lektionen für A1, A2, B1 und B2. Alle sind jederzeit offen.
  - A1: Artikel, Plural, Adjektive, Präsens, ser/estar, tener/ir/hacer, hay/estar, gustar
  - A2: Perfekt, Indefinido (regelmäßig und unregelmäßig), Imperfecto, Indefinido oder Imperfecto, lo/la, le/se lo, Vergleiche
  - B1: Futur, Konditional, Subjuntivo (Formen, Wünsche, Gefühle und Zweifel), Imperativ, por/para, Plusquamperfekt
  - B2: Subjuntivo der Vergangenheit, si-Sätze, cuando + Subjuntivo, aunque, para que/sin que, Relativsätze, indirekte Rede, Verbverbindungen
- Jede Lektion hat eine Erklärung mit Tabellen und Beispielen und 10 Lückentext-Übungen zum Tippen. Falsche Antworten kommen in derselben Runde noch einmal.
- Mit **80 % oder mehr** in der ersten Runde kommt die Lektion in den Karteikasten (Phase 1). Ab dann meldet sie sich auf der Seite *Lernen* zur Wiederholung mit 5 Übungen und folgt denselben Abständen wie die Vokabeln.
- Grammatik ist bei den Endungen streng (keine Tippfehler-Toleranz), fehlende Akzente gelten aber als richtig, mit Hinweis.

## Fortschritt und Tagesziel

- Der Reiter **Fortschritt** zeigt dein **aktuelles Niveau** (zuerst A1) und den **Weg bis C2**. Jedes Niveau ist ein Sechstel des Weges.
- Gezählt werden Wörter und Grammatik-Lektionen des Niveaus. Jede Phase zählt anteilig: Phase 3 von 6 ist halb geschafft, „gelernt“ ganz. So bewegt sich der Balken schon nach den ersten Runden.
- Das **Tagesziel** zählt deine Antworten (Vokabeln und Grammatik). Standard sind 20 pro Tag, unter *Einstellungen → Lernrunde* änderbar, 0 schaltet es aus.
- Es gibt bewusst keine Serien und keine Hinweise auf verpasste Tage. Ein neuer Tag beginnt einfach bei 0.
- Eigene Wörter ohne Niveau zählen bei „sicher gelernt“ mit, aber bei keinem Niveau.

## Themen und eigene Listen

- Beim ersten Start wählst du **Ziel, Themen und Tempo**. Neue Wörter aus deinen Themen und eigenen Listen kommen zuerst und abwechselnd, die anderen Themen später. Ändern kannst du das unter *Einstellungen → Ziel und Themen*.
- Unter *Karten → Listen und CSV-Import* legst du eigene Listen an. Dort kannst du Listen auch **pausieren**: Sie kommen dann beim Lernen nicht dran, ihr Lernstand bleibt aber erhalten.

### CSV-Format (für Excel)

```
spanisch;deutsch;beispielsatz;beispiel_deutsch;notiz
(el) perro;(der) Hund;Mi {{perro}} es negro.;Mein Hund ist schwarz.;weiblich: la perra
(la) casa;(das) Haus | (das) Zuhause;;;
```

- Spalten mit `;` trennen. Komma und Tab erkennt die App beim Import auch.
- Mehrere Übersetzungen in einem Feld mit `|` trennen.
- Optional gibt es noch die Spalten `varianten` (weitere spanische Wörter), `thema` und `lautschrift`.
- Wörter, die es in der Liste schon gibt, werden übersprungen.
- Unter *Listen* kannst du eine Vorlage herunterladen.

## Aufs iPhone

Die App läuft über GitHub Pages: **https://theoburkhardt14-droid.github.io/sprachapp/**

1. Die Adresse in **Safari** öffnen. Andere Browser können auf dem iPhone keine Web-App zum Home-Bildschirm hinzufügen.
2. Unten auf **Teilen** tippen (Quadrat mit Pfeil), dann **Zum Home-Bildschirm** und **Hinzufügen**.
3. Die App immer über das neue Symbol starten. Nach dem ersten Start funktioniert sie auch offline.

Deine Lerndaten bleiben nur auf dem iPhone. Exportiere trotzdem ab und zu eine Sicherung (Einstellungen → Sicherung), zum Beispiel in die Dateien-App.

**Neue Version veröffentlichen:** Änderungen auf `main` committen und `git push` ausführen. Nach ein bis zwei Minuten ist die neue Version online. Die App lädt sie beim nächsten Start mit Internet.

## Ordner

| Pfad | Inhalt |
|---|---|
| `index.html`, `css/style.css` | Seite und Design |
| `js/srs.js` | Phasen-Logik (Karteikasten) |
| `js/answer-check.js` | Antwortprüfung und Tippfehler-Toleranz |
| `js/session.js` | Lernrunde zusammenstellen |
| `js/db.js`, `js/backup.js` | Speicher im Browser, Export und Import |
| `js/csv.js` | CSV lesen und schreiben |
| `js/speech.js`, `js/ipa.js` | Vorlesen und Lautschrift |
| `js/grammar.js` | Grammatik-Übungen prüfen und Lektionen im Karteikasten führen |
| `js/progress.js` | Fortschritt je Niveau und Tagesziel |
| `js/views/` | Bildschirme: Einstieg, Lernen, Karten, Listen, Grammatik, Fortschritt, Einstellungen |
| `data/starter-es.js`, `starter-es-a2.js`, `-b1.js`, `-b2.js`, `starter-es-a1-2.js` … `starter-es-b2-3.js` | selbst geschriebener Wortschatz (je 500 Wörter für A1 bis B2, jedes mit eigenem Beispielsatz; 9 Themen) |
| `data/starter-fr.js`, `starter-fr-a1-1.js` … `-a2-4.js` | selbst geschriebener französischer Wortschatz (je 500 Wörter für A1 und A2, Deutsch und Englisch in einer Zeile; 9 Themen) |
| `js/languages.js`, `data/topics.js` | Lernsprachen (Startliste, Grammatik, Stimme) und gemeinsame Themen |
| `data/grammar-es.js`, `grammar-es-a2.js`, `-b1.js`, `-b2.js`, `grammar-lesson.js` | selbst geschriebene Grammatik Spanisch (je 8 Lektionen für A1 bis B2) |
| `data/grammar-fr.js`, `grammar-fr-a2.js` | selbst geschriebene Grammatik Französisch (je 8 Lektionen für A1 und A2) |
| `data/grammar-en*.js` | englische Fassung der Grammatik (Spanisch und Französisch, nach Lektions-ID) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline-Modus und App-Icon |
| `tests/` | automatische Tests |
