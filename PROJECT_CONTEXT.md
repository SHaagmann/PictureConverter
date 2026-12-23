# Picture Converter · Projektübergabe

[Editor](https://shaagmann.github.io/PictureConverter/) · [Repository](https://github.com/SHaagmann/PictureConverter) · [Bedienung](README.md)

Ziel ist, eigene Fotos auf GTA-Gemälde in StateV zu legen. Der Benutzer wählt eine Vorlage, sieht die Vorderseite und positioniert sein Motiv. Der Export berechnet die nötige Streckung, die Randbereiche und optional den StatePic-Ausgleich. Bei der Bilderwand bleiben alle zwölf Felder an ihrer ursprünglichen Position.

## Einstieg ohne bisherigen Chat

- `index.html` enthält Oberfläche, CSS und JavaScript. Kein Backend, kein Build-Schritt. Lokal mit `python -m http.server 8000` starten und [localhost](http://localhost:8000/) öffnen.
- `catalog.js` enthält das Array `paintings`. Die erste Vorlage ist der Standard. Die URL `?painting=138a` lädt beispielsweise Donuts. Die Suche indiziert Name, ID, Modell, Textur und Raster. Treffer werden in Gruppen von zwölf angelegt. Beim Ausbau auf 200+ Gemälde weiterhin nur benötigte Vorschauen laden.
- `assets/<id>.png` ist die Originaltextur der Vorlage. Individuelle Fotos verarbeitet der Editor im Browser. Eine gespeicherte HTML-Kopie enthält die aktive Vorlage und eingebettete Bilder. Alte Kopien behalten ihren damaligen Code. Über „Projekt öffnen“ können gespeicherte Bilder im aktuellen Editor weiterbearbeitet werden. Vorher dasselbe Gemälde wählen.
- Der Mehrfachimport füllt ab dem gewählten Feld zeilenweise. Zoomen, Verschieben per Maus, Touch oder Pfeiltasten, Hintergrund und Einpassmodus gehören jeweils zum einzelnen Feld.

## Neue Modell- und Texturdateien auswerten

Die Werkzeuge benötigen Node.js 22.2 oder neuer mit `node:zlib.crc32`. Getestet mit Node 24, ohne npm-Pakete. Archive zunächst lokal entpacken. Den Befehl aus dem Repo-Stamm ausführen. Die letzten beiden Argumente sind die Anzahl der Spalten und Reihen, standardmäßig jeweils 1.

```sh
node tools/extract.cjs ../vw_prop_vw_wallart_30a.ydr ../vw_prop_vw_wallart_30a+hidr.ytd 30a "Gemälde Girl Face" ../draft-30a
node tools/extract.cjs ../vw_prop_vw_wallart_138a.ydr ../prop_rusty_d.dds 138a "Gemälde Donuts" ../draft-138a
node tools/extract.cjs ../vw_prop_vw_wallart_139a.ydr ../vw_prop_vw_wallart_139a+hidr.ytd 139a "Gemälde 4 by 3 multicolored squares" ../draft-139a 4 3
```

Der Zielordner muss neu sein. Das Werkzeug erzeugt eine PNG unter `assets/`, einen Katalogentwurf in `entry.json` und die Seitennormalen mit UV-Grenzen in `edges.json`. Es ändert den Live-Katalog nicht. Die interne Texturbezeichnung stammt aus der YTD oder dem DDS-Dateinamen. Beim DDS-Import den Dateinamen mit der Materialreferenz im Modell abgleichen.

Der Importer unterstützt RSC7-PC-Modelle der Version 165 mit einem High-LOD-Modell und 36 Byte pro Vertex. Als Quelle dienen DXT1-Texturen aus einer YTD der Version 13, einer klassischen DDS oder dem Modell selbst. Bei eingebetteten Motiven die YDR zweimal übergeben, zum Beispiel mit `node tools/extract.cjs ../ch_prop_ch_wallart_01a.ydr ../ch_prop_ch_wallart_01a.ydr ch_01a "Filmposter The Wizards Ruin" ../draft-ch-01a`. Kleine Rahmentexturen werden getrennt behandelt. Geprüfte Größen sind 256 × 256, 512 × 256, 512 × 512 und 512 × 1024.

Der Katalog enthält 117 Einträge. `stateV` und `model` sind eindeutige Suchschlüssel. Führende Nullen unterscheiden Poster und Gemälde. Von den 112 Ergänzungen wurden Eggplant (01a), Frau mit AK (02a), eCola (04a), Pisswasser Türkis (05a), Scribble Streifen (11a), Car rim (18a), Blue Abstact Diamonds (28a), Palm 3 Piece (33a), Conspiracy 3 Piece (34a), Alien Poker (35a), Funky Figures (36a), Violence on Orange (49a), Vickasso (57a), Brunette (73a), The Loneliest Robot Scene 28 (123a), Landmark 3 piece (140a), Industiral 3 piece (142a), Landmark 3 piece orange (143a) sowie The Wizards Ruin (ch_01a) und Defender of the Faith (ch_02a) per Messraster geprüft. Die übrigen 92 verwenden bis zur Überprüfung im Spiel das Profil `estimated`. Unbekannte Mesh-Layouts und andere Kompressionsformate separat prüfen. Die Rohdateien sind nicht im Repository enthalten.

## Geometrie und Export

Ein UV-Eintrag hat neun Zahlen. Die ersten vier geben die Vorderseite als links, oben, rechts, unten an. Die nächsten vier begrenzen den Schreibbereich je Feld. Bei Dreiteilern liegen die Grenzen mittig zwischen den Vorderseiten. Die letzte Zahl ist die reale Breite geteilt durch die Höhe. Beide UV-Achsen laufen von 0 bis 512, auch bei einer nur 256 Pixel hohen Textur. `textureHeight` gibt die tatsächliche Höhe an. Die Breite steht in `textureWidth`. Beide Maße haben den Standardwert 512.

Bei 11a und bei 18a/49a berücksichtigt `orientation` die Drehung bzw. Spiegelung. `shiftX` versetzt bei 04a und 05a den horizontalen Texturübergang. Überstehende UVs werden auf den einmal beschreibbaren Bereich begrenzt. Leicht schräge UVs sind rechteckig angenähert. `keepTop` schützt den gemeinsamen Rand von 140a/141a und `keepRight` den Rahmen von 57a. Bei 34a teilen sich Teile des Rahmens die UVs des rechten Motivs.

| ID | Modellbesonderheit | Prüfnachweis |
| --- | --- | --- |
| 139a | Vier Spalten, drei Reihen. Je Vorderseite rund 118 × 159 UV-Einheiten bei fast quadratischer Anzeige. Die Kanten brauchen den Zwischenraum. | Fertige Wand im Spiel bestätigt |
| 10a | Alle Seiten verwenden die unteren 5,3 % der Textur. | Messraster |
| 115a | Jede Seite nutzt ihren eigenen Randstreifen. | Messraster |
| 138a | 512 × 256, Vorderseite links bis X 358,09. Beide Seiten nutzen rechts denselben schmalen Bereich. | Messraster |
| 30a | Quadratische Vorderseite mit vier unterschiedlich breiten Randstreifen. | Messraster |

`geometry()` berechnet Einpassen, Zuschneiden, Strecken und Versatz in 128 lokalen Einheiten je Feld. `render()` zeichnet die Vorschau. `texture()` zeichnet direkt aus den Quelldateien in der Zielauflösung. Echte Bildüberstände laufen über die Kanten, bei fehlendem Überstand werden Randbereiche gespiegelt. Die Feldgrenzen müssen auch bei höheren Auflösungen gemeinsam gerundet werden. Die Vorschau darf nicht als Quelle für hochauflösende Exporte dienen.

## StatePic kalibrieren

Die ersten Exporte zeigten ganze Porträts über mehrere Reihen. Der Vergleich von Textur und Spiel ergab eine sichtbare Höhe von rund 56,3 %. Das entspricht dem mittigen 16:9-Ausschnitt einer quadratischen Datei. Die genaue Stelle des Beschnitts im Upload-Prozess ist unbekannt.

1. Für interne Tests ein vorhandenes unkorrigiertes Messraster hochladen und auf dem Prop ablesen. Die vier Farbspalten sind je 128 Einheiten breit. Die Zahlen markieren Y in 16er-Schritten.
2. Sichtbare Grenzen mit den UVs vergleichen. Wenn ein Modell nur einen Teil der Textur zeigt, diesen Effekt nicht doppelt kompensieren. Bei Donuts fehlt die vierte Spalte durch die Geometrie.
3. `statePic.rect` gibt die Grenzen bezogen auf die gesamte quadratische Upload-Datei an. Für die fünf ursprünglich geprüften Vorlagen gilt `[0,112,512,400]`. Bei 2048 × 2048 ergibt das Y 448 bis 1600 mit exklusiver Untergrenze. `compensate()` passt die gesamte Textur einmal in diese Fläche ein und verlängert die äußeren Pixel bis zum Dateirand.
4. Ohne Bildbeleg zunächst `estimated` verwenden. Nach Abgleich eines Rasters `grid`, nach bestätigtem fertigem Motiv im Spiel `ingame`. Neue abweichende Werte nur im betroffenen Profil ändern.

„StatePic Upload“ ist die Standardausgabe. „Original“ überspringt den Ausgleich und erhält das native Seitenverhältnis. Der erste Modus bleibt auch für Donuts quadratisch. Der zweite erzeugt dort zum Beispiel 2048 × 1024 Pixel.

## Abnahme und Veröffentlichung

- `node --test tools/check_catalog.cjs` prüft Katalog, Bildheader, UV-Grenzen, gemeinsame Nähte, Editor-Syntax und einen DXT1-Testblock. Diese Tests funktionieren ohne GTA-Rohdateien.
- Im Browser die Größen 512, 1024, 2048 und 4096 prüfen. Ein Kreis und vier verschiedenfarbige Ecken zeigen Streckung und falsche Orientierung. Auf der Bilderwand nur ein Feld tauschen und Nachbarfelder kontrollieren.
- Die WebP-Datei muss kleiner als 2.000.000 Bytes bleiben. `compact()` prüft die tatsächliche Blob-Größe, passt die Qualität an und halbiert bei Bedarf die Auflösung. PNG hat kein Limit. Dateinamen folgen dem sichtbaren Titel, zum Beispiel `Gemälde Girl Face.webp`. `filename` ist die technische Materialbezeichnung.
- Projekt speichern, offline wieder öffnen und in die aktuelle Website importieren. Auch nach einem Wechsel der Vorlage müssen ID und Bilder korrekt zugeordnet sein.
- GitHub Pages nutzt `main` und das Stammverzeichnis. Änderungen am Katalog brauchen eine neue Versionskennung im Script-Tag. Bei der Live-Prüfung auf den abgeschlossenen Deployment-Job, die ausgewählte Vorlage, den Dateinamen und das Ausgabeformat achten.
