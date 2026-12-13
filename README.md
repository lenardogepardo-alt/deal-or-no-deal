# Deal Or No Deal – Football Edition

Eine responsive 1-vs-1-Web-App mit mehreren Fußball-Design-Duellen. Die kreativen Duell-Modi verwenden geheime Koffer, abwechselnde Spielerzüge, kopierbare Bild-Prompts und eine gegenseitige Bewertung. Bieterkrieg, Shop und Ranking haben eigene Spielabläufe.

## Navigation und Bereiche

Die Oberfläche besitzt acht Hauptbereiche: Start, Deal or No Deal, Bieterkrieg, Shop, Ranking, Bestenliste, Spielverlauf und Weitere Spiele. Auf Mobilgeräten wird dafür eine feste Navigationsleiste am unteren Bildschirmrand verwendet.

Start zeigt ein Dashboard mit lokalen Match-Statistiken und zuletzt gespielten Partien. Bieterkrieg, Shop und Ranking sind als lokale Spielmodi spielbar. Unter Weitere Spiele sind Player Picks mit Trios und Knack den Code lokal spielbar.

## Enthaltene Spielmodi

- **Classic:** 5 Runden (Farben, Muster, Verein, Sponsor, Ausstatter); vor dem Start wählbar: 4 oder 5 gemeinsame Koffer pro Runde; 1 No Deal pro Spieler.
- **Wappen Mode:** 5 Runden (Form, Farben, Muster, Symbol, Stadt), danach eigener Vereinsname je Spieler; 4 gemeinsame Koffer und 1 No Deal pro Spieler.
- **Ugly Kit Showdown:** 6 Runden mit Anti-Trikot-Ideen (Farben, Muster, Verein, Sponsor, Ausstatter, Special); 4 gemeinsame Koffer und 2 No Deals pro Spieler.
- **Christmas Edition:** 6 Runden (Farben, Muster, Sponsor, Verein, Ausstatter, Christmas Special); 4 gemeinsame Koffer und 2 No Deals pro Spieler. Home Screen und Spielansicht erhalten ein festliches Design.
- **Football Boot Showdown:** 5 Runden (Farben, Muster, Ausrüster, Schnürsenkel, Sohlen & Stollen).
- **Mannschaftsbus Showdown:** 5 Runden (Farben, Design, Verein, Hauptsponsor, Automarke).

Die Datenbanken für Baue das beste Team (400 Spieler-Primes), Player Picks mit Trios (300 Trios) und Knack den Code (250 Spieler mit Position, Nation und Liga) sind als separate JSON-Dateien integriert. Das Trikot-Duell benötigt weiterhin die vereinbarte 300-Trikot-Datenbank mit gültigen Spielernamen.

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

`data/football-primes.json`, `data/football-trios.json` und `data/code-players.json` enthalten die aus den drei entsprechenden PDFs übernommenen Spielerdaten. `data/catalog.json` enthält die ursprünglichen Listen für Classic und Wappen Mode sowie die 500er-Ideensammlungen für Ugly Kit, Christmas Edition, Football Boot Showdown und Mannschaftsbus Showdown. Die PDF-Ideen werden pro Runde zufällig als Kofferauswahl verwendet; innerhalb einer Kategorie haben die Einträge dieselbe Ziehungswahrscheinlichkeit.

## Baue das beste Team

Die vier Positionslisten aus `data/football-primes.json` sind in vier lokale Spielvarianten eingebunden:

- **Deal or No Deal:** vier Positionen, vier gemeinsame geheime Koffer pro Position, beide Spieler wählen je einen Spieler. Ein No Deal pro Spieler für das gesamte Match.
- **Bieterkrieg:** acht Auktionen, zwei je Position. Startgebote ab 1 €, Erhöhungen mindestens 1 €, 20 € Budget pro Spieler; nur der Spieler ohne Höchstgebot kann aussteigen. Gewonnene Spieler werden dem jeweiligen Team zugeordnet.
- **Shop:** vier Runden, eine je Position. Pro Runde fünf zufällige Angebote aus den Ranglistenbereichen 81–100 (1 €), 61–80 (2 €), 41–60 (3 €), 21–40 (4 €) und 1–20 (5 €). 20 € Startbudget, keine Wiederholung bereits gekaufter Spieler.
- **Ranking:** vier geheime Ziehungen. Rang 1 gibt 100 Punkte, Rang 100 gibt 1 Punkt. Die Punkte werden erst am Ende angezeigt und auf einer 1–10-Skala umgerechnet.

Die lokal gespielten und bewerteten Teamduelle werden in der lokalen Matchhistorie gespeichert. Die Online-Synchronisierung über Supabase ist noch nicht implementiert und benötigt zusätzlich abgesicherte Raum- und Zuglogik.

## Weitere Spiele – lokaler Ausbau

### Player Picks mit Trios
- Lokales 1-gegen-1 auf einem Gerät mit Übergabe zwischen den privaten Entscheidungen.
- Drei Kategorien in der Reihenfolge Defensive, Mittelfeld, Offensive.
- Pro Spieler und Kategorie wird ein zufälliges Trio gezeigt.
- Das Trio kann behalten oder gegen ein zufälliges unbekanntes Trio aus den übrigen Einträgen getauscht werden. Ein gezogenes unbekanntes Trio muss behalten werden.
- Ein Trio wird pro Kategorie höchstens einmal vergeben.
- Die Punkte der drei gewählten Trios werden addiert; maximal 300 Punkte pro Spieler.

### Knack den Code
- Lokales 1-gegen-1 auf einem Gerät mit Übergabe zwischen den Zügen.
- Beide Spieler erhalten unterschiedliche geheime Spieler aus der 250er-Datenbank.
- Der Code besteht aus Position, Nation und Liga.
- Nach einem Versuch wird ausschließlich die Anzahl der korrekten Bestandteile (0 bis 3) angezeigt.
- Nach drei korrekten Bestandteilen ist das Schloss geöffnet. Ab dem nächsten eigenen Zug kann der Spieler den Namen erraten.
- Der erste Spieler, der seinen geheimen Fußballer korrekt identifiziert, gewinnt.

Beide Modi sind derzeit lokal spielbar. Die vereinbarte Online-Variante mit privaten Räumen und synchronisierten Zügen ist noch nicht aktiviert.

## Spielart-Auswahl
Vor der Namenseingabe erscheint bei den vorhandenen Spielmodi eine gemeinsame Auswahl zwischen Offline und Online. Offline führt in den lokalen Pass-and-Play-Modus. Online ist sichtbar als geplante Option markiert, aber erst nach Einrichtung der sicheren Supabase-Räume aktivierbar.

## Allgemeiner Bieterkrieg und Shop (lokal)
- Bieterkrieg und Shop können für Classic, Wappen, Ugly Kit, Christmas, Football Boot und Mannschaftsbus direkt aus der jeweiligen Datenbank gestartet werden.
- Bieterkrieg: bis zu zehn unterschiedliche Auktionsgegenstände, 20 € Startbudget je Spieler, frei eingebbare Gebote, mindestens 1 € Startgebot und mindestens 1 € Erhöhung; nur der nicht führende Spieler kann aussteigen.
- Shop: fünf zufällige Angebote in fünf Preisstufen je Kategorie-Runde; die Spieler kaufen abwechselnd, getätigte Käufe werden für den Gegner gesperrt.
- Beide Modi erzeugen anschließend Gesamtprompts und bieten eine gegenseitige 1–10-Bewertung.
- Die Spielstände laufen lokal auf einem Gerät. Eine geräteübergreifende Online-Auktion bzw. ein Online-Shop ist noch nicht angebunden.


## Allgemeine Ranking-Duelle (lokal)
- Für Classic, Wappen Mode, Ugly Kit Showdown, Christmas Edition, Football Boot Showdown und Mannschaftsbus Showdown gibt es jeweils eine eigene Ranking-Variante. Baue das beste Team besitzt zusätzlich sein eigenes Team-Ranking.
- Pro Kategorie wählen beide Spieler abwechselnd je einen Eintrag aus einer gemeinsamen Auswahl geheimer Koffer. Die Auswahl wird nach dem Behalten bzw. No Deal für den anderen Spieler aktualisiert.
- Rang 1 bringt 100 Punkte, der letzte Rang 1 Punkt. Bei den beiden kürzeren Originallisten (20 Wappenformen und 18 klassische Ausstatter) werden die vorhandenen Ränge proportional auf 100 bis 1 Punkte skaliert.
- Die Punkte bleiben bis zum Ende verborgen. Anschließend werden Gesamtpunkte und die vereinbarte 1–10-Wertung angezeigt. Für fünf Kategorien gilt die 500-Punkte-Skala, für sechs Kategorien die 600-Punkte-Skala.
- Classic Ranking lässt zwischen vier und fünf Koffern wählen. Die übrigen allgemeinen Ranking-Modi verwenden vier Koffer. Die No-Deal-Anzahl entspricht dem jeweiligen Basismodus.
- Ranking-Ergebnisse werden lokal im Spielverlauf gespeichert. Online-Räume und geräteübergreifende Synchronisierung sind noch nicht aktiviert.

## Bestenliste und Spielverlauf – aktualisierte Ansichten

- Die Bestenliste ist nach der durchschnittlichen 1–10-Bewertung sortiert. Bei gleichem Durchschnitt erhalten Spieler denselben Rang.
- Filter: Gesamt, Classic, Wappen, Ugly Kit, Christmas, Football Boot, Mannschaftsbus, Baue das beste Team, Bieterkrieg, Shop und Ranking.
- Die Ansichten **Lokal** und **Öffentlich** sind getrennt. Öffentlich wird erst aktiv, wenn Supabase in `config.js` eingerichtet ist.
- Der Spielverlauf kann nach denselben Spielbereichen gefiltert werden. Ein Match lässt sich öffnen; dort stehen Namen, Modus, Datum, Ergebnis, Einzel-Auswahlen und – falls gespeichert – Ranking-Punkte und Prompts.
- Lokale Matches lassen sich einzeln löschen. Öffentliche Matches können nicht von Spielern gelöscht werden. Es gibt keine Funktion zum Löschen des gesamten Verlaufs.
- Abgeschlossene Matches aus Deal or No Deal, Bieterkrieg, Shop und Ranking werden bei eingerichteter Supabase-Verbindung auch öffentlich gespeichert. Die drei eigenständigen Spiele unter Weitere Spiele bleiben außerhalb von Bestenliste und Spielverlauf.

Das Dashboard zeigt die Statistiken aller lokalen Matches auf diesem Gerät. Da es keine Spieler-Konten gibt, sind diese Summen nicht einem einzelnen Nickname zugeordnet.

## Spielernamen merken
In allen lokalen Spiel-Setups kann jeder Spieler separat „Namen für zukünftige Spiele speichern“ aktivieren. Die Namen werden ausschließlich im lokalen Browser (`localStorage`) auf diesem Gerät gespeichert. Wird das Häkchen beim nächsten Start entfernt, wird der gespeicherte Name gelöscht. Es wird kein Spielerprofil und kein Konto angelegt.

## Trikot-Duell – noch nicht freigeschaltet
Das kooperative Trikot-Duell ist noch nicht spielbereit. Dafür fehlen die geprüften 300 Trikotbilder sowie die zu jedem Trikot gehörenden gültigen Spielernamen. Die Spielregeln sind festgelegt (10 Runden, beide Antworten bleiben bis zur gemeinsamen Auflösung verborgen, Punkt nur bei identischen und gültigen Namen). Erst nach Aufbau und Prüfung dieser Datenbank wird der Startknopf aktiviert. Online-Synchronisierung über Supabase benötigt zusätzlich eingerichtete Raum-/Realtime-Funktionen.

## Trikot-Duell – Korrektur der Antwortprüfung (v10)

Bei der erneuten Prüfung wurde ein Fehler in der zufälligen Spielerreihenfolge behoben: Die beiden kanonischen Antworten werden jetzt immer direkt miteinander verglichen, unabhängig davon, welcher Spieler in der Runde als Zweites antwortet. Außerdem werden die kanonischen Antworten beim Start jeder neuen Runde ausdrücklich zurückgesetzt. So kann keine Antwort aus einer vorherigen Runde in die Wertung gelangen.

Regressionstest: identische gültige Antworten, unterschiedliche gültige Antworten bei beiden möglichen Reihenfolgen, keine Wiederholung gezogener Trikots und Datenbank-Prüfung mit 300 Testdatensätzen. Der Test wurde mit zufälliger Zugreihenfolge 30-mal wiederholt.

## Trikot-Duell – kooperativer Spielablauf vorbereitet

Der lokale Spielablauf ist vorbereitet: zehn Runden, zufällige Reihenfolge ohne Wiederholungen, getrennte Eingabe beider Antworten mit Übergabebildschirm, gemeinsame Auflösung und ein Team-Punktestand von 0 bis 10. Ein Punkt wird nur vergeben, wenn beide Eingaben gültig und derselbe Spielername sind. Das Spiel hat keinen Einzelverlierer und wird nicht in Bestenliste oder Spielverlauf aufgenommen.

Der Start wird bewusst erst freigegeben, wenn `data/shirts.json` exakt 300 vollständige Einträge enthält. Jeder Eintrag benötigt:

- eindeutige `id`, `team`, `season` und `type`
- `image` (lokaler Bildpfad oder Bild-URL)
- `imageSource` (HTTPS-Quellseite) und `imageCredit` (Bildnachweis)
- `players` (Liste der gültigen Spielernamen, die dieses konkrete Trikot getragen haben)

Die Datenbank ist derzeit noch leer. Es werden keine Trikots oder Spieler-Zuordnungen erfunden. Vor der Freigabe lässt sich die Datenbank mit `node tools/validate-shirt-db.js` prüfen. Das JSON-Schema liegt unter `data/shirts.schema.json`.

Die geräteübergreifende Online-Version ist noch nicht angebunden. Dafür wird zusätzlich eine sichere Raum- und Synchronisierungslogik auf dem Backend benötigt.


## Trikot-Duell – Bildrechte und Datenqualität (Datenbankschema v2)

Jeder Trikoteintrag muss jetzt zusätzlich zur Quellseite einen konkreten Lizenztyp und einen direkten Lizenzlink enthalten. Akzeptiert werden CC0, Public Domain sowie CC BY / CC BY-SA in den Versionen 2.0, 3.0 und 4.0. Das ist eine technische Positivliste für die Datenbank, keine automatische rechtliche Prüfung: Die Lizenz muss auf der verlinkten Dateiseite tatsächlich für genau dieses Bild ausgewiesen sein. Urheber bzw. Bildnachweis müssen sichtbar bleiben.

Bei Wikimedia Commons ist die Lizenzdatei einzeln zu prüfen; die Kategoriezugehörigkeit allein beweist weder eine freie Lizenz noch, dass das Bild ein bestimmtes Trikot der genannten Saison zeigt. Bei nicht eindeutig belegten Bildern wird kein Eintrag freigegeben. Die Lizenz- und Quellenangaben werden im Spiel direkt unter dem Bild verlinkt.

Die Spielerdaten werden pro konkretem Trikot/Saison-Eintrag geprüft. Ein Spieler darf nur eingetragen werden, wenn eine belastbare Quelle belegt, dass er das betreffende Trikot getragen hat. Schreibvarianten mit Akzenten und Unicode-Schriftzeichen werden bei der Antwortprüfung Unicode-bewusst normalisiert.


## Trikot-Duell – Recherchepool (Stand 13.12.2026)

`data/shirts-research.json` enthält einen verifizierten Kandidaten mit echtem Foto eines getragenen Originaltrikots: Brasilien 1958 / Pelé. Bildquelle, Urheber, CC-BY-SA-4.0-Lizenz und Lizenzlink sind dokumentiert. Der Eintrag ist bewusst **nicht** in `shirts.json` übernommen: Er ist ein einzelnes getragenes Museumsstück, kein vollständiger Mannschafts-Kit-Datensatz. Das Trikot-Duell bleibt bis zu 300 passenden Einträgen gesperrt. Keine erfundenen Daten werden als fertig ausgegeben.
