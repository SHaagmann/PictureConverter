# Picture Converter für StateV

Lies zuerst [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) und die betroffenen Einträge in [catalog.js](catalog.js). Der aktuelle Quellcode und neue Nutzervorgaben sind maßgeblich. Eine allgemeine Bitte um ein neues Gemälde mit Modell und Textur meint eine weitere auswählbare Vorlage im bestehenden Editor.

## Arbeitsweise

- Antworte auf Deutsch, knapp und gern im lockeren Ruhrpott-Ton. Übernimm den gewünschten Gemäldetitel exakt. Er ist auch der Dateiname für PNG und WebP.
- Prüfe die mitgelieferten Dateien, bevor du nachfragst. Eine YDR liefert die Geometrie, eine YTD oder DDS das Motiv. Ein Messraster belegt den tatsächlich sichtbaren Bereich nach dem StatePic-Upload.
- Arbeite im bestehenden statischen Projekt. Der Editor läuft lokal im Browser. Keine Fotos, Projektkopien, Messscreenshots, Rohmodelle oder Nutzerdaten in das öffentliche Repo übernehmen. Ins Repo gehören die für die Vorlage vorgesehene Textur, Katalogdaten, Code und Dokumentation.
- Halte IDs, Direktlinks, bestehende Feldpositionen und bearbeitbare HTML-Projekte kompatibel. Nutze das Katalogschema für neue Gemälde. Ändere die gemeinsame Exportlogik nur, wenn das Modell es erfordert.
- Beachte die konkrete Freigabe für Veröffentlichungen. Änderungen auf `main` gehen automatisch über GitHub Pages online. Bestehende Änderungen anderer erhalten.

## Neues Gemälde

1. Extrahiere es mit `node tools/extract.cjs` in ein neues Verzeichnis außerhalb des Repos. Beispiele und unterstützte Formate stehen im Projektkontext.
2. Prüfe PNG, Texturzuordnung, Vorderseite, Kanten und Reihenfolge der Felder. Bei unbekannter Geometrie den Parser oder die Darstellung anhand der echten Daten erweitern. Keine geratenen UV-Koordinaten als gemessen ausgeben.
3. Übernimm die geprüfte PNG nach `assets/` und den Entwurf aus `entry.json` in `catalog.js`. Ergänze einen verständlichen Hinweis zu den Rändern. Setze den Kalibrierstatus nach Beleglage.
4. Erhöhe die Versionskennung hinter `catalog.js?v=` in `index.html`, damit bestehende Browser die neue Auswahl laden. Ergänze den Direktlink und die Kalibrierung in der README.
5. Führe `node --test tools/check_catalog.cjs` aus. Prüfe im Browser Suche, Direktlink, Bildausschnitt, Exportvorschau, Dateinamen und beide Ausgabemodi. Prüfe bei Änderungen am Renderer auch 139a und 138a als Sonderfälle.
6. Bei beauftragter Veröffentlichung den Pages-Build und die Live-Auswahl prüfen. Nenne den Direktlink und unterscheide lokale Tests, Messraster und echte Ingame-Bestätigung.
