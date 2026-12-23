# Picture Converter

[Bilderwand für StateV öffnen](https://shaagmann.github.io/PictureConverter/)

[Gemälde Bam - Wasted](https://shaagmann.github.io/PictureConverter/?painting=115a) zeigt auf der Vorderseite von `vw_prop_vw_wallart_115a` das ganze Motiv. Die vier Seiten wiederholen jeweils ihren eigenen Randstreifen. Der Export heißt `prop_popart3_d.webp` oder `prop_popart3_d.png`.

[Gemälde Cat Hat Vigorous](https://shaagmann.github.io/PictureConverter/?painting=10a) verwendet die vollständige quadratische Vorderseite von `vw_prop_vw_wallart_10a`. Alle vier Seiten greifen auf den unteren Bildstreifen zu. Der Export heißt `prop_prbg_d.webp` oder `prop_prbg_d.png`.

Die erste Vorlage **Gemälde 4 by 3 multicolored squares** verwendet die UV-Koordinaten des Modells `vw_prop_vw_wallart_139a`. Die Fotos bleiben im Browser. Speichere vor dem Verlassen eine bearbeitbare HTML-Kopie, um später weiterzumachen.

## Bilder einsetzen

1. Gemälde und Startfeld wählen. Ein oder mehrere Bilder per Dateiauswahl oder Drag-and-drop einfügen. Die Reihenfolge läuft von links nach rechts und dann nach unten. Überzählige Dateien werden übersprungen.
2. Fotos ziehen, mit den Pfeiltasten verschieben oder zoomen. Mit Umschalt gehen die Pfeiltasten in Zehnerschritten.
3. Für den getesteten StateV-Upload den 16:9-Ausgleich aktiv lassen. Für einen direkten Texturtausch ohne Beschnitt „Original“ wählen.
4. WebP bleibt unter 2.000.000 Bytes. Wenn die Kompression allein nicht reicht, sinkt die Auflösung in Stufen. PNG hat kein Größenlimit.

## Weitere Vorlagen

Lege eine quadratische PNG mit 512 × 512 Pixeln in `assets/` ab. Pro Gemälde einen Eintrag in `catalog.js` ergänzen und in `index.html` die Versionskennung hinter `catalog.js?v=` ändern. Das folgende Beispiel zeigt die Struktur für ein einzelnes quadratisches Bild ohne Rand.

```js
{
  id: 'einzelbild',
  name: 'Einzelbild',
  image: 'assets/einzelbild.png',
  filename: 'texture_name',
  columns: 1,
  rows: 1,
  crop: 'normal',
  uv: [[0, 0, 512, 512, 0, 0, 512, 512, 1]]
}
```

Die ID muss eindeutig und dauerhaft sein. Mit `?painting=139a` öffnet sich die Vorlage direkt. Für den mittigen 16:9-Beschnitt gilt `crop: 'fix'`.

Jedes Feld braucht eine Zeile in `uv`, von links oben nach rechts unten. Die ersten vier Werte geben links, oben, rechts und unten der Vorderseite an. Die nächsten vier beschreiben die Fläche inklusive Kanten. Alle Werte beziehen sich auf 512 Pixel. Der letzte Wert ist die physische Breite geteilt durch die Höhe. Die aktuelle Darstellung unterstützt rechteckige Raster mit gleich ausgerichteten Flächen.

## Betrieb

GitHub Pages veröffentlicht den Ordner `/ (root)` aus `main`. Kein Build erforderlich. Lokal im Projektordner `python -m http.server 8000` ausführen und [localhost:8000](http://localhost:8000/) öffnen.
