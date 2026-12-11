# Deal Or No Deal – Football Edition

Eine responsive 1-vs-1-Web-App mit mehreren Fußball-Design-Duellen. Alle Spielmodi verwenden geheime Koffer, abwechselnde Spielerzüge, kopierbare Bild-Prompts und eine gegenseitige Bewertung.

## Enthaltene Spielmodi

- **Classic:** 5 Runden (Farben, Muster, Verein, Sponsor, Ausstatter); vor dem Start wählbar: 4 oder 5 gemeinsame Koffer pro Runde; 1 No Deal pro Spieler.
- **Wappen Mode:** 5 Runden (Form, Farben, Muster, Symbol, Stadt), danach eigener Vereinsname je Spieler; 4 gemeinsame Koffer und 1 No Deal pro Spieler.
- **Ugly Kit Showdown:** 6 Runden mit Anti-Trikot-Ideen (Farben, Muster, Verein, Sponsor, Ausstatter, Special); 4 gemeinsame Koffer und 2 No Deals pro Spieler.
- **Christmas Edition:** 6 Runden (Farben, Muster, Sponsor, Verein, Ausstatter, Christmas Special); 4 gemeinsame Koffer und 2 No Deals pro Spieler. Home Screen und Spielansicht erhalten ein festliches Design.
- **Football Boot Showdown:** 5 Runden (Farben, Muster, Ausrüster, Schnürsenkel, Sohlen & Stollen).
- **Mannschaftsbus Showdown:** 5 Runden (Farben, Design, Verein, Hauptsponsor, Automarke).

Ranking Mode, Sudden Death, Draft Mode und Chaos Mode bleiben als Coming Soon sichtbar.

## Lokal testen

Die Dateien nicht per Doppelklick öffnen, sondern mit einem lokalen Webserver starten, z. B.:

```bash
python -m http.server 8000
```

Dann `http://localhost:8000` öffnen.

## GitHub Pages veröffentlichen

1. Den Inhalt dieses Ordners in das Repository hochladen (index.html muss im Hauptverzeichnis liegen).
2. Unter **Settings → Pages** als Quelle `Deploy from a branch` und den Branch `main` / Ordner `/ (root)` auswählen.
3. Speichern. GitHub zeigt danach die öffentliche Website-Adresse an.

## Gemeinsame Bestenliste über Supabase aktivieren

Ohne Backend funktionieren Spiel, lokale Historie und lokale Bestenliste. Sie sind dann nur im selben Browser sichtbar.

Für eine gemeinsame Bestenliste über alle Besucher/Geräte:

1. Ein Supabase-Projekt erstellen.
2. Im Supabase SQL Editor den Inhalt von `supabase.sql` ausführen.
3. In `config.js` `SUPABASE_URL` und `SUPABASE_ANON_KEY` eintragen. Nur den öffentlichen anon/publishable key verwenden, niemals `service_role`.
4. Alle Dateien erneut zu GitHub hochladen.

Die Tabelle ist öffentlich lesbar und erlaubt Einträge. Da es keine Anmeldung gibt, können Besucher unter frei gewählten Nicknames Einträge hinzufügen. Keine persönlichen Daten als Nicknames verwenden.

## Daten

`data/catalog.json` enthält die ursprünglichen Listen für Classic und Wappen Mode sowie die 500er-Ideensammlungen für Ugly Kit, Christmas Edition, Football Boot Showdown und Mannschaftsbus Showdown. Die PDF-Ideen werden pro Runde zufällig als Kofferauswahl verwendet; innerhalb einer Kategorie haben die Einträge dieselbe Ziehungswahrscheinlichkeit.
