# Deal Or No Deal – Football Kit Showdown

Eine responsive 1-vs-1-Web-App. Der Classic-Modus ist spielbar; weitere Modi sind auf der Startseite als Coming soon vorbereitet.

## Lokal testen

Die Dateien nicht per Doppelklick öffnen, sondern mit einem lokalen Webserver starten, z. B.:

```bash
python -m http.server 8000
```

Dann `http://localhost:8000` öffnen.

## GitHub Pages veröffentlichen

1. Ein neues GitHub-Repository anlegen, z. B. `deal-or-no-deal`.
2. Den Inhalt dieses Ordners in das Repository hochladen (index.html muss im Hauptverzeichnis liegen).
3. Unter **Settings → Pages** als Quelle `Deploy from a branch` und den Branch `main` / Ordner `/ (root)` auswählen.
4. Speichern. GitHub zeigt danach die öffentliche Website-Adresse an.

## Gemeinsame Bestenliste über Supabase aktivieren

Ohne Backend funktionieren Spiel, lokale Historie und lokale Bestenliste. Sie sind dann nur im selben Browser sichtbar.

Für eine gemeinsame Bestenliste über alle Besucher/Geräte:

1. Ein Supabase-Projekt erstellen.
2. Im Supabase SQL Editor den Inhalt von `supabase.sql` ausführen.
3. In `config.js` `SUPABASE_URL` und `SUPABASE_ANON_KEY` eintragen. Nur den öffentlichen anon/publishable key verwenden, niemals `service_role`.
4. Alle Dateien erneut zu GitHub hochladen.

Die Tabelle ist öffentlich lesbar und erlaubt Einträge. Es gibt keine öffentlichen Änderungs- oder Löschrechte. Da es keine Anmeldung gibt, können Besucher allerdings unter frei gewählten Nicknames Einträge hinzufügen. Den Link deshalb nur im gewünschten Freundeskreis teilen und keine persönlichen Daten als Nicknames verwenden.

## Spielregeln im Classic-Modus

- 5 Runden: Farben, Muster, Verein, Sponsor, Ausstatter.
- 4 Koffer pro Runde; 4 unterschiedliche Einträge werden zufällig aus der jeweiligen Kategorie gezogen. Farben, Muster, Vereine und Sponsoren haben je 100 Einträge; die Ausstatterliste enthält zunächst 18 Marken.
- Alle Einträge innerhalb ihrer Kategorie haben die gleiche Ziehungswahrscheinlichkeit.
- Beide Spieler teilen sich die vier Koffer und spielen nacheinander.
- Pro Spieler ist ein No Deal für das gesamte Match verfügbar. Nach No Deal muss ein zweiter Koffer geöffnet und behalten werden.
- Der Startspieler wechselt zwischen den Runden.
- Am Ende bewertet jeder das Trikot des anderen von 1 bis 10. Bei gleicher Bewertung gibt es ein Unentschieden.
- Zu jedem Trikot wird ein kopierbarer Bild-Prompt erstellt.

## Daten

`data/catalog.json` enthält die vier vom Nutzer bereitgestellten 100er-Listen und eine vorgeschlagene Liste mit 18 Ausstattern. Die Rangpositionen werden im Classic-Modus nicht für die Ziehung verwendet.
