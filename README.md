# Picture Converter

[Bilderwand für StateV öffnen](https://shaagmann.github.io/PictureConverter/)

[Hinweise für Codex](AGENTS.md) · [Projektkontext und Extraktionswerkzeug](PROJECT_CONTEXT.md)

[Gemälde Girl Face](https://shaagmann.github.io/PictureConverter/?painting=30a) verwendet die volle quadratische Vorderseite von `vw_prop_vw_wallart_30a`. Die Seiten wiederholen schmale Randstreifen. Die Textur heißt `prop_geoface_d`.

[Gemälde Donuts](https://shaagmann.github.io/PictureConverter/?painting=138a) verwendet das Querformat von `vw_prop_vw_wallart_138a`. Die Vorderseite nutzt rund 358 × 256 Pixel der Textur `prop_rusty_d`. Für YTD wird 2:1 exportiert, für StatePic eine quadratische Datei mit Zuschnittsausgleich.

[Gemälde Bam - Wasted](https://shaagmann.github.io/PictureConverter/?painting=115a) zeigt auf der Vorderseite von `vw_prop_vw_wallart_115a` das ganze Motiv. Die vier Seiten wiederholen jeweils ihren eigenen Randstreifen. Die Textur heißt `prop_popart3_d`.

[Gemälde Cat Hat Vigorous](https://shaagmann.github.io/PictureConverter/?painting=10a) verwendet die vollständige quadratische Vorderseite von `vw_prop_vw_wallart_10a`. Alle vier Seiten greifen auf den unteren Bildstreifen zu. Die Textur heißt `prop_prbg_d`.

Die erste Vorlage **Gemälde 4 by 3 multicolored squares** verwendet die UV-Koordinaten des Modells `vw_prop_vw_wallart_139a`. Die Fotos bleiben im Browser. Speichere vor dem Verlassen eine bearbeitbare HTML-Kopie, um später weiterzumachen.

## Gemälde suchen

Klicke ins Feld „Gemälde“ und tippe einen Namen, eine Modell-ID, einen Texturnamen oder ein Raster wie `4x3` ein. Auch Wortteile in beliebiger Reihenfolge funktionieren, etwa `face girl`. Mit ↑ und ↓ navigierst du durch die Treffer, mit Enter öffnest du ein Gemälde und mit Esc schließt du die Liste. Die Suche verändert das aktuelle Bild erst nach der Auswahl.

## Bilder einsetzen

PNG- und WebP-Downloads übernehmen den Gemäldenamen aus der Auswahl, etwa `Gemälde Donuts.webp`. Messraster erhalten den Zusatz ` - Messraster`. Für den direkten YTD-Import steht der interne Texturname im Katalog unter `filename`.

1. Gemälde und Startfeld wählen. Ein oder mehrere Bilder per Dateiauswahl oder Drag-and-drop einfügen. Die Reihenfolge läuft von links nach rechts und dann nach unten. Überzählige Dateien werden übersprungen.
2. Fotos ziehen, mit den Pfeiltasten verschieben oder zoomen. Mit Umschalt gehen die Pfeiltasten in Zehnerschritten.
3. Für StatePic „StatePic Upload“ aktiv lassen. Der Editor berücksichtigt automatisch das Profil des gewählten Gemäldes. Für einen direkten Texturtausch ohne Beschnitt „Original“ wählen.
4. WebP bleibt unter 2.000.000 Bytes. Wenn die Kompression allein nicht reicht, sinkt die Auflösung in Stufen. PNG hat kein Größenlimit.

## Weitere Vorlagen

Lege eine PNG mit 512 Pixeln Breite in `assets/` ab. Pro Gemälde einen Eintrag in `catalog.js` ergänzen und in `index.html` die Versionskennung hinter `catalog.js?v=` ändern. Das folgende Beispiel zeigt die Struktur für ein einzelnes quadratisches Bild ohne Rand.

```js
{
  id: 'einzelbild',
  name: 'Einzelbild',
  image: 'assets/einzelbild.png',
  filename: 'texture_name',
  columns: 1,
  rows: 1,
  statePic: { rect: [0, 112, 512, 400], calibration: 'estimated' },
  uv: [[0, 0, 512, 512, 0, 0, 512, 512, 1]]
}
```

Die ID muss eindeutig und dauerhaft sein. Mit `?painting=139a` öffnet sich die Vorlage direkt.

Jedes Feld braucht eine Zeile in `uv`, von links oben nach rechts unten. Die ersten vier Werte geben links, oben, rechts und unten der Vorderseite an. Die nächsten vier beschreiben die Fläche inklusive Kanten. Beide Achsen werden auf 512 Einheiten normiert. Bei abweichender Höhe die echte Pixelhöhe in `textureHeight` angeben. Der letzte Wert ist die physische Breite geteilt durch die Höhe. Die aktuelle Darstellung unterstützt rechteckige Raster mit gleich ausgerichteten Flächen.

## Betrieb

GitHub Pages veröffentlicht den Ordner `/ (root)` aus `main`. Kein Build erforderlich. Lokal im Projektordner `python -m http.server 8000` ausführen und [localhost:8000](http://localhost:8000/) öffnen.

## StatePic pro Gemälde

Die Werte in `statePic.rect` beschreiben den sichtbaren Ausschnitt als [links, oben, rechts, unten] auf einer 512er Referenz. Rechts und unten sind exklusive Grenzen. Der Export passt die gesamte Textur einmal in dieses Rechteck ein. Die UV-Koordinaten des Modells bleiben unverändert.

- 30a · Girl Face · Alle vier Rasterspalten und Y 112 bis 400 (`grid`).
- 138a · Donuts · Links rund 70 % des Rasters und Y 112 bis 400 (`grid`). Die horizontale Begrenzung ist bereits im UV-Bereich der Vorderseite enthalten.
- 115a · Bam - Wasted · Messraster von Y 112 bis 400 (`grid`).
- 139a · 4 × 3 · Der mittige Ausschnitt wurde im Spiel bestätigt (`ingame`).
- 10a · Cat Hat Vigorous · Messraster von Y 112 bis 400 (`grid`).

Neue Vorlagen starten mit dem mittigen 16:9-Ausschnitt. Für abweichende Zuschnitte das unkorrigierte Messraster hochladen, die sichtbaren Grenzen in der Vorlage hinterlegen und die Katalogversion erhöhen. Bei einem direkten YTD-Tausch bleibt der Modus „Original“ unverändert.
