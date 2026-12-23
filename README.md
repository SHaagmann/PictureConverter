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

## Vorlagen im Spiel prüfen

Suche nach **offen**, um die Vorlagen ohne bestätigten StatePic-Ausschnitt zu sehen. Nach einem erfolgreichen Test im Spiel kannst du „Von mir im Spiel geprüft“ ankreuzen. Das Häkchen lässt sich zurücknehmen und gilt nur für diesen Browser. Beim Löschen der Websitedaten geht es verloren.

Für alle sichtbar ist der Prüfstand in `catalog.js`. Setze `statePic.calibration` nach dem Abgleich eines Messrasters auf `grid` oder nach einem bestätigten fertigen Motiv auf `ingame`. Passe bei Bedarf den Ausschnitt an und aktualisiere die Katalogversion in `index.html`.

## Bilder einsetzen

PNG- und WebP-Downloads übernehmen den Gemäldenamen aus der Auswahl, etwa `Gemälde Donuts.webp`. Messraster erhalten den Zusatz ` - Messraster`. Für den direkten YTD-Import steht der interne Texturname im Katalog unter `filename`.

1. Gemälde und Startfeld wählen. Ein oder mehrere Bilder per Dateiauswahl oder Drag-and-drop einfügen. Die Reihenfolge läuft von links nach rechts und dann nach unten. Überzählige Dateien werden übersprungen.
2. Fotos ziehen, mit den Pfeiltasten verschieben oder zoomen. Mit Umschalt gehen die Pfeiltasten in Zehnerschritten.
3. Für StatePic „StatePic Upload“ aktiv lassen. Der Editor berücksichtigt automatisch das Profil des gewählten Gemäldes. Für einen direkten Texturtausch ohne Beschnitt „Original“ wählen.
4. WebP bleibt unter 2.000.000 Bytes. Wenn die Kompression allein nicht reicht, sinkt die Auflösung in Stufen. PNG hat kein Größenlimit.

## Eine Vorlage ergänzen

Lege eine PNG in der ursprünglichen Auflösung in `assets/` ab. Pro Gemälde einen Eintrag in `catalog.js` ergänzen und in `index.html` die Versionskennung hinter `catalog.js?v=` ändern. Das folgende Beispiel zeigt die Struktur für ein einzelnes quadratisches Bild ohne Rand.

```js
{
  id: '200a',
  stateV: 'wallArt200',
  model: 'vw_prop_vw_wallart_200a',
  name: 'Einzelbild',
  image: 'assets/200a.png',
  filename: 'texture_name',
  columns: 1,
  rows: 1,
  statePic: { rect: [0, 112, 512, 400], calibration: 'estimated' },
  uv: [[0, 0, 512, 512, 0, 0, 512, 512, 1]]
}
```

Die ID muss eindeutig und dauerhaft sein. Mit `?painting=139a` öffnet sich die Vorlage direkt.

Jedes Feld braucht eine Zeile in `uv`, von links oben nach rechts unten. Die ersten vier Werte geben links, oben, rechts und unten der Vorderseite an. Die nächsten vier beschreiben die Fläche inklusive Kanten. Beide Achsen werden auf 512 Einheiten normiert. Bei Abweichungen von 512 × 512 die tatsächlichen Maße in `textureWidth` und `textureHeight` angeben. Der letzte Wert ist die physische Breite geteilt durch die Höhe. Die aktuelle Darstellung unterstützt rechteckige Raster mit gleich ausgerichteten Flächen.

## Betrieb

GitHub Pages veröffentlicht den Ordner `/ (root)` aus `main`. Kein Build erforderlich. Lokal im Projektordner `python -m http.server 8000` ausführen und [localhost:8000](http://localhost:8000/) öffnen.

## StatePic pro Gemälde

Die Werte in `statePic.rect` beschreiben den sichtbaren Ausschnitt als [links, oben, rechts, unten] auf einer 512er Referenz. Rechts und unten sind exklusive Grenzen. Der Export passt die gesamte Textur einmal in dieses Rechteck ein. Die UV-Koordinaten des Modells bleiben unverändert.

- 01a · Eggplant · Alle vier Rasterspalten und Y 112 bis 400 (Messraster).
- 02a · Frau mit AK · Die Vorderseite zeigt die linken 71 % der Textur und Y 112 bis 400 (Messraster).
- 04a · eCola · Die Spalten 1 bis 3 und ein Teil von 4 sind sichtbar. Die Übergänge bei Y 112 und 400 liegen etwas innerhalb der Vorderseite. Oben und unten wiederholen sich jeweils rund 2,6 % der Texturhöhe.
- 05a · Pisswasser Türkis · Links erscheint der letzte Streifen von Spalte 4, dann folgen Spalten 1 und 2 und ein Teil von Spalte 3. Das Messraster zeigt Y 112 bis 400.
- 11a · Scribble Streifen · Das Raster ist um 90° im Uhrzeigersinn gedreht. Y 112 liegt rechts, Y 400 links. Unten ist ein schmaler Teil der vierten Spalte sichtbar.
- 18a · Car rim · Das Messraster ist horizontal gespiegelt. Links ist Spalte 4 angeschnitten, rechts steht Spalte 1. Y 112 bis 400 sind sichtbar.
- 28a · Blue Abstact Diamonds · Alle vier Rasterspalten, rechnerisch Y 120 bis 390. Die Zahlen 128 bis 384 sind sichtbar.
- 33a · Palm 3 Piece · Alle drei Felder zeigen Y 112 bis 400. Von links nach rechts sind die Rasterspalten 1–2, 2–3 und 3–4 zu sehen.
- 34a · Conspiracy 3 Piece · Die drei Vorderseiten zeigen die Rasterspalten 1–2, 2–3 und 3–4 mit etwa Y 112 bis 400. Alle drei Rahmen wiederholen Ausschnitte des rechten Motivs.
- 143a · Landmark 3 piece orange · Y 112 bis 400. Die Farbwechsel liegen von links nach rechts bei rund 88 %, 59 % und 30 % der jeweiligen Tafelbreite.
- 142a · Industiral 3 piece · Alle drei Vorderseiten zeigen etwa Y 112 bis 400. Links ist Spalte 1 mit einem schmalen Streifen von 2 sichtbar, mittig Teile von 2 und 3, rechts Teile von 3 und 4.
- 73a · Brunette · Alle vier Rasterspalten, etwa Y 148 bis 400. Die erste vollständig sichtbare Zahl ist 160. Die Vorderseite nutzt die unteren 87,5 % der Textur.
- 123a · The Loneliest Robot Scene 28 · Alle vier Rasterspalten, etwa Y 180 bis 400. Die erste vollständig sichtbare Zahl ist 192. Der Rahmen bleibt frei vom Raster.
- 140a · Landmark 3 piece · Auf allen drei Vorderseiten reicht das Raster rechnerisch von Y 123 bis 399. Der obere Kantenstreifen erklärt die fehlende 112. Das StatePic-Profil bleibt bei Y 112 bis 400.
- ch_02a · Defender of the Faith · Alle vier Rasterspalten, Y 112 bis 400. Der schwarze Rahmen bleibt frei vom Raster.
- ch_01a · The Wizards Ruin · Alle vier Spalten, rechnerisch Y 120 bis 400. Die erste sichtbare Rasterzahl ist 128. Der Rahmen liegt außerhalb des Motivs.
- 35a · Alien Poker · Alle vier Spalten, etwa Y 196 bis 400. Die erste vollständig sichtbare Zahl ist 208. Der obere Beschnitt ist in der Modellgeometrie berücksichtigt.
- 36a · Funky Figures · Alle vier Rasterspalten, rechnerisch Y 117 bis 394. Vollständig sichtbar sind die Zahlen 128 bis 384.
- 49a · Violence on Orange · Horizontal gespiegelt. Links sind rund 60 % von Spalte 3 sichtbar, danach Spalten 2 und 1 vollständig. Y 112 bis 400.
- 57a · Vickasso · Die Bildfläche zeigt Spalten 1 bis 3 und einen schmalen Teil von Spalte 4, Y 112 bis 400. Der Rahmen nutzt ebenfalls Spalte 4.
- 30a · Girl Face · Alle vier Rasterspalten und Y 112 bis 400 (`grid`).
- 138a · Donuts · Links rund 70 % des Rasters und Y 112 bis 400 (`grid`). Die horizontale Begrenzung ist bereits im UV-Bereich der Vorderseite enthalten.
- 115a · Bam - Wasted · Messraster von Y 112 bis 400 (`grid`).
- 139a · 4 × 3 · Der mittige Ausschnitt wurde im Spiel bestätigt (`ingame`).
- 10a · Cat Hat Vigorous · Messraster von Y 112 bis 400 (`grid`).

Neue Vorlagen starten mit dem mittigen 16:9-Ausschnitt. Für abweichende Zuschnitte das unkorrigierte Messraster hochladen, die sichtbaren Grenzen in der Vorlage hinterlegen und die Katalogversion erhöhen. Bei einem direkten YTD-Tausch bleibt der Modus „Original“ unverändert.

## 112 weitere Gemälde und Poster

Die Vorderseiten stammen aus den jeweiligen Modellen. Eggplant, Frau mit AK, eCola, Pisswasser Türkis, Scribble Streifen, Car rim, Blue Abstact Diamonds, Palm 3 Piece, Conspiracy 3 Piece, Alien Poker, Funky Figures, Violence on Orange, Vickasso, Brunette, The Loneliest Robot Scene 28, Landmark 3 piece, Industiral 3 piece, Landmark 3 piece orange sowie The Wizards Ruin und Defender of the Faith wurden mit dem Messraster abgeglichen. Die übrigen 92 Vorlagen in dieser Tabelle nutzen den geschätzten StatePic-Ausschnitt. Die Suche akzeptiert auch die StateV-Kennung. Beispielsweise öffnet `wallArt1` das Gemälde Eggplant und `wallArt01` das Filmposter The Wizards Ruin. Bei den neun Arcade-Postern ergibt 512 Pixel Breite im Modus „Original“ eine Höhe von 1024 Pixeln. Bei 256 × 256 großen Vorlagen beträgt die kleinste Ausgabe 512 × 512.

| Direktlink | StateV | Modell | Textur |
|---|---|---|---|
| [Gemälde Eggplant](https://shaagmann.github.io/PictureConverter/?painting=01a) | wallArt1 | vw_prop_vw_wallart_01a | prop_aubergine_d |
| [Gemälde Frau mit AK](https://shaagmann.github.io/PictureConverter/?painting=02a) | wallArt2 | vw_prop_vw_wallart_02a | prop_gtalady_d |
| [Gemälde Peaches](https://shaagmann.github.io/PictureConverter/?painting=03a) | wallArt3 | vw_prop_vw_wallart_03a | prop_peach_d |
| [Gemälde eCola](https://shaagmann.github.io/PictureConverter/?painting=04a) | wallArt4 | vw_prop_vw_wallart_04a | prop_popbrand1_d |
| [Gemälde Pisswasser Türkis](https://shaagmann.github.io/PictureConverter/?painting=05a) | wallArt5 | vw_prop_vw_wallart_05a | prop_popbrand2_d |
| [Gemälde Money Car Red](https://shaagmann.github.io/PictureConverter/?painting=06a) | wallArt6 | vw_prop_vw_wallart_06a | prop_popcars1_d |
| [Gemälde Lion Lady](https://shaagmann.github.io/PictureConverter/?painting=07a) | wallArt7 | vw_prop_vw_wallart_07a | prop_popcars2_d |
| [Gemälde Circle Eagle](https://shaagmann.github.io/PictureConverter/?painting=08a) | wallArt8 | vw_prop_vw_wallart_08a | prop_popcars3_d |
| [Gemälde Le Chein White](https://shaagmann.github.io/PictureConverter/?painting=09a) | wallArt9 | vw_prop_vw_wallart_09a | prop_popfashion1_d |
| [Gemälde Scribble Streifen](https://shaagmann.github.io/PictureConverter/?painting=11a) | wallArt11 | vw_prop_vw_wallart_11a | prop_scribbles1_d |
| [Gemälde Credit Card](https://shaagmann.github.io/PictureConverter/?painting=12a) | wallArt12 | vw_prop_vw_wallart_12a | prop_shark_d |
| [Gemälde Yellow Squares](https://shaagmann.github.io/PictureConverter/?painting=17a) | wallArt17 | vw_prop_vw_wallart_17a | prop_squares4_d |
| [Gemälde Car rim](https://shaagmann.github.io/PictureConverter/?painting=18a) | wallArt18 | vw_prop_vw_wallart_18a | prop_tire1_d |
| [Gemälde Impotent Rage](https://shaagmann.github.io/PictureConverter/?painting=21a) | wallArt21 | vw_prop_vw_wallart_21a | prop_impotentrage |
| [Gemälde Chatting Lady](https://shaagmann.github.io/PictureConverter/?painting=22a) | wallArt22 | vw_prop_vw_wallart_22a | prop_popart1 |
| [Gemälde Brown Surfaces](https://shaagmann.github.io/PictureConverter/?painting=23a) | wallArt23 | vw_prop_vw_wallart_23a | prop_chocfudge |
| [Gemälde Skin on Skin](https://shaagmann.github.io/PictureConverter/?painting=24a) | wallArt24 | vw_prop_vw_wallart_24a | prop_vicsponge |
| [Gemälde Jungle Trip](https://shaagmann.github.io/PictureConverter/?painting=25a) | wallArt25 | vw_prop_vw_wallart_25a | prop_abstractsqu1_d |
| [Gemälde Lava Drip](https://shaagmann.github.io/PictureConverter/?painting=26a) | wallArt26 | vw_prop_vw_wallart_26a | prop_abstractsqu2_d |
| [Gemälde Blue Abstact Diamonds](https://shaagmann.github.io/PictureConverter/?painting=28a) | wallArt28 | vw_prop_vw_wallart_28a | prop_benefactor_d |
| [Gemälde Burger](https://shaagmann.github.io/PictureConverter/?painting=29a) | wallArt29 | vw_prop_vw_wallart_29a | prop_burgershot_d |
| [Gemälde Pro Lapse Skull](https://shaagmann.github.io/PictureConverter/?painting=31a) | wallArt31 | vw_prop_vw_wallart_31a | prop_lapsepro_d |
| [Gemälde Albany Buccaneer Custom](https://shaagmann.github.io/PictureConverter/?painting=32a) | wallArt32 | vw_prop_vw_wallart_32a | prop_lowrider1_d |
| [Gemälde Alien Poker](https://shaagmann.github.io/PictureConverter/?painting=35a) | wallArt35 | vw_prop_vw_wallart_35a | prop_pokerscene_d |
| [Gemälde Funky Figures](https://shaagmann.github.io/PictureConverter/?painting=36a) | wallArt36 | vw_prop_vw_wallart_36a | prop_worms_d |
| [Gemälde Prop Gun Green](https://shaagmann.github.io/PictureConverter/?painting=37a) | wallArt37 | vw_prop_vw_wallart_37a | prop_atomizer1_d |
| [Gemälde Lila Prop Gun Cyan](https://shaagmann.github.io/PictureConverter/?painting=38a) | wallArt38 | vw_prop_vw_wallart_38a | prop_atomizer2_d |
| [Gemälde Knuckle Cyan](https://shaagmann.github.io/PictureConverter/?painting=39a) | wallArt39 | vw_prop_vw_wallart_39a | prop_duster_d |
| [Gemälde Princess Robot Bubblegum Bang](https://shaagmann.github.io/PictureConverter/?painting=40a) | wallArt40 | vw_prop_vw_wallart_40a | prop_bang_d |
| [Gemälde Red Swirls](https://shaagmann.github.io/PictureConverter/?painting=43a) | wallArt43 | vw_prop_vw_wallart_43a | prop_3dpaint1_d |
| [Gemälde Phone Alienation](https://shaagmann.github.io/PictureConverter/?painting=46a) | wallArt46 | vw_prop_vw_wallart_46a | prop_alien_d |
| [Gemälde Diamond Casino & Resort](https://shaagmann.github.io/PictureConverter/?painting=47a) | wallArt47 | vw_prop_vw_wallart_47a | prop_diamond_d |
| [Gemälde 4 Thugs](https://shaagmann.github.io/PictureConverter/?painting=48a) | wallArt48 | vw_prop_vw_wallart_48a | prop_gang_d |
| [Gemälde Violence on Orange](https://shaagmann.github.io/PictureConverter/?painting=49a) | wallArt49 | vw_prop_vw_wallart_49a | prop_graphicweap_d |
| [Gemälde Le Chein Purple](https://shaagmann.github.io/PictureConverter/?painting=50a) | wallArt50 | vw_prop_vw_wallart_50a | prop_lechien1_d |
| [Gemälde Purple n Pink Swirls](https://shaagmann.github.io/PictureConverter/?painting=51a) | wallArt51 | vw_prop_vw_wallart_51a | prop_lensart1_d |
| [Gemälde Pink Swirls](https://shaagmann.github.io/PictureConverter/?painting=52a) | wallArt52 | vw_prop_vw_wallart_52a | prop_lensart2_d |
| [Gemälde Black Hole](https://shaagmann.github.io/PictureConverter/?painting=55a) | wallArt55 | vw_prop_vw_wallart_55a | prop_lensart5_d |
| [Gemälde Vickasso](https://shaagmann.github.io/PictureConverter/?painting=57a) | wallArt57 | vw_prop_vw_wallart_57a | prop_pinkperson_d |
| [Gemälde Cyan Abstact Diamonds](https://shaagmann.github.io/PictureConverter/?painting=59a) | wallArt59 | vw_prop_vw_wallart_59a | prop_benefactor_alt_d |
| [Gemälde Chatting Man](https://shaagmann.github.io/PictureConverter/?painting=60a) | wallArt60 | vw_prop_vw_wallart_60a | prop_popart2_d |
| [Gemälde Holding Hands](https://shaagmann.github.io/PictureConverter/?painting=61a) | wallArt61 | vw_prop_vw_wallart_61a | prop_kfrlf_d |
| [Gemälde Grüne Prop Gun Cyan](https://shaagmann.github.io/PictureConverter/?painting=62a) | wallArt62 | vw_prop_vw_wallart_62a | prop_atomizer3_d |
| [Gemälde Knuckle Pink](https://shaagmann.github.io/PictureConverter/?painting=63a) | wallArt63 | vw_prop_vw_wallart_63a | prop_duster2_d |
| [Gemälde Knuckle Purple](https://shaagmann.github.io/PictureConverter/?painting=64a) | wallArt64 | vw_prop_vw_wallart_64a | prop_duster3_d |
| [Gemälde Ocean Lines](https://shaagmann.github.io/PictureConverter/?painting=65a) | wallArt65 | vw_prop_vw_wallart_65a | prop_mapart3_d |
| [Gemälde Republican Space Rangers Bang](https://shaagmann.github.io/PictureConverter/?painting=66a) | wallArt66 | vw_prop_vw_wallart_66a | prop_bang2_d |
| [Gemälde Princess Robot Bubblegum](https://shaagmann.github.io/PictureConverter/?painting=67a) | wallArt67 | vw_prop_vw_wallart_67a | prop_blueprincess_d |
| [Gemälde Invasion Turmoil](https://shaagmann.github.io/PictureConverter/?painting=68a) | wallArt68 | vw_prop_vw_wallart_68a | prop_underwater_d |
| [Gemälde Variegated Violence](https://shaagmann.github.io/PictureConverter/?painting=69a) | wallArt69 | vw_prop_vw_wallart_69a | prop_cutoutsart_d |
| [Gemälde Blonde](https://shaagmann.github.io/PictureConverter/?painting=70a) | wallArt70 | vw_prop_vw_wallart_70a | prop_kerry_d |
| [Gemälde White Lines on Black](https://shaagmann.github.io/PictureConverter/?painting=71a) | wallArt71 | vw_prop_vw_wallart_71a | prop_outlines_d |
| [Gemälde Animal Brawl](https://shaagmann.github.io/PictureConverter/?painting=72a) | wallArt72 | vw_prop_vw_wallart_72a | prop_fightscene_d |
| [Gemälde Brunette](https://shaagmann.github.io/PictureConverter/?painting=73a) | wallArt73 | vw_prop_vw_wallart_73a | prop_poppy_d |
| [Gemälde 4 V's](https://shaagmann.github.io/PictureConverter/?painting=74a) | wallArt74 | vw_prop_vw_wallart_74a | prop_vsquared_d |
| [Gemälde Shoulder Stand Blue](https://shaagmann.github.io/PictureConverter/?painting=75a) | wallArt75 | vw_prop_vw_wallart_75a | prop_legtrio_d |
| [Gemälde Vinewood](https://shaagmann.github.io/PictureConverter/?painting=76a) | wallArt76 | vw_prop_vw_wallart_76a | prop_vinewood |
| [Gemälde Yellow Triangle on Black](https://shaagmann.github.io/PictureConverter/?painting=90a) | wallArt90 | vw_prop_vw_wallart_90a | prop_abstractsplash1_d |
| [Gemälde Yellow Hexagon on Black](https://shaagmann.github.io/PictureConverter/?painting=91a) | wallArt91 | vw_prop_vw_wallart_91a | prop_abstractsplash2_d |
| [Gemälde Yellow Eye on Black](https://shaagmann.github.io/PictureConverter/?painting=92a) | wallArt92 | vw_prop_vw_wallart_92a | prop_abstractsplash3_d |
| [Gemälde Swimming Pool Lady](https://shaagmann.github.io/PictureConverter/?painting=100a) | wallArt100 | vw_prop_vw_wallart_100a | prop_pooltini_d |
| [Gemälde Stripey Boy](https://shaagmann.github.io/PictureConverter/?painting=101a) | wallArt101 | vw_prop_vw_wallart_101a | prop_facestripe_d |
| [Gemälde Purple flower](https://shaagmann.github.io/PictureConverter/?painting=102a) | wallArt102 | vw_prop_vw_wallart_102a | prop_orchid1_d |
| [Gemälde Pink flower](https://shaagmann.github.io/PictureConverter/?painting=103a) | wallArt103 | vw_prop_vw_wallart_103a | prop_orchid2_d |
| [Gemälde Orange flower](https://shaagmann.github.io/PictureConverter/?painting=104a) | wallArt104 | vw_prop_vw_wallart_104a | prop_hibiscus_d |
| [Gemälde One Line White](https://shaagmann.github.io/PictureConverter/?painting=105a) | wallArt105 | vw_prop_vw_wallart_105a | prop_lineart3_d |
| [Gemälde One Line Orange](https://shaagmann.github.io/PictureConverter/?painting=106a) | wallArt106 | vw_prop_vw_wallart_106a | prop_lineart4_d |
| [Gemälde Sprunk Boy](https://shaagmann.github.io/PictureConverter/?painting=107a) | wallArt107 | vw_prop_vw_wallart_107a | prop_sprunkman_d |
| [Gemälde Cocktail Lady](https://shaagmann.github.io/PictureConverter/?painting=108a) | wallArt108 | vw_prop_vw_wallart_108a | prop_vicelady_d |
| [Gemälde Cat Hat Pale](https://shaagmann.github.io/PictureConverter/?painting=109a) | wallArt109 | vw_prop_vw_wallart_109a | prop_prbg2_d |
| [Gemälde Cat Hat Robust](https://shaagmann.github.io/PictureConverter/?painting=110a) | wallArt110 | vw_prop_vw_wallart_110a | prop_prbg3_d |
| [Gemälde Business Bulldog](https://shaagmann.github.io/PictureConverter/?painting=111a) | wallArt111 | vw_prop_vw_wallart_111a | prop_dogsuit_d |
| [Gemälde Wall Wolf](https://shaagmann.github.io/PictureConverter/?painting=112a) | wallArt112 | vw_prop_vw_wallart_112a | prop_wolfgirl_d |
| [Gemälde Scribble Stains](https://shaagmann.github.io/PictureConverter/?painting=113a) | wallArt113 | vw_prop_vw_wallart_113a | prop_scribbles2_d |
| [Gemälde Watercolor Spots](https://shaagmann.github.io/PictureConverter/?painting=114a) | wallArt114 | vw_prop_vw_wallart_114a | prop_scribbles3_d |
| [Gemälde Moon Lady](https://shaagmann.github.io/PictureConverter/?painting=116a) | wallArt116 | vw_prop_vw_wallart_116a | prop_infernus_d |
| [Gemälde Purple Pink UFO](https://shaagmann.github.io/PictureConverter/?painting=117a) | wallArt117 | vw_prop_vw_wallart_117a | prop_ufo1_d |
| [Gemälde Green Black UFO](https://shaagmann.github.io/PictureConverter/?painting=118a) | wallArt118 | vw_prop_vw_wallart_118a | prop_ufo2_d |
| [Poster The Loneliest Robot Scene 28](https://shaagmann.github.io/PictureConverter/?painting=123a) | wallArt123 | vw_prop_vw_wallart_123a | prop_anim_lr1_d |
| [Gemälde N0 White on Black](https://shaagmann.github.io/PictureConverter/?painting=150a) | wallArt150 | vw_prop_vw_wallart_150a | prop_bigbrush03_d |
| [Gemälde Colorful triangles](https://shaagmann.github.io/PictureConverter/?painting=152a) | wallArt152 | vw_prop_vw_wallart_152a | prop_triangleprint1_d |
| [Gemälde Colored triangles](https://shaagmann.github.io/PictureConverter/?painting=153a) | wallArt153 | vw_prop_vw_wallart_153a | prop_triangleprint2_d |
| [Gemälde Grey Smuddy](https://shaagmann.github.io/PictureConverter/?painting=155a) | wallArt155 | vw_prop_vw_wallart_155a | prop_abstractsqu3_d |
| [Gemälde Pink Smuddy](https://shaagmann.github.io/PictureConverter/?painting=156a) | wallArt156 | vw_prop_vw_wallart_156a | prop_abstractsqu4_d |
| [Gemälde Yellow Triangle on Brown](https://shaagmann.github.io/PictureConverter/?painting=157a) | wallArt157 | vw_prop_vw_wallart_157a | prop_abstractsplash4_d |
| [Gemälde Yellow Hexagon on Brown](https://shaagmann.github.io/PictureConverter/?painting=158a) | wallArt158 | vw_prop_vw_wallart_158a | prop_abstractsplash5_d |
| [Gemälde Yellow Eye on Brown](https://shaagmann.github.io/PictureConverter/?painting=159a) | wallArt159 | vw_prop_vw_wallart_159a | prop_abstractsplash6_d |
| [Gemälde Yellow Triangle on Red](https://shaagmann.github.io/PictureConverter/?painting=160a) | wallArt160 | vw_prop_vw_wallart_160a | prop_abstractsplash7_d |
| [Gemälde Yellow Hexagon on Red](https://shaagmann.github.io/PictureConverter/?painting=161a) | wallArt161 | vw_prop_vw_wallart_161a | prop_abstractsplash8_d |
| [Gemälde Yellow Eye on Red](https://shaagmann.github.io/PictureConverter/?painting=162a) | wallArt162 | vw_prop_vw_wallart_162a | prop_abstractsplash9_d |
| [Gemälde Yellow Triangle on Green](https://shaagmann.github.io/PictureConverter/?painting=163a) | wallArt163 | vw_prop_vw_wallart_163a | prop_abstractsplash10_d |
| [Gemälde Yellow Hexagon on Green](https://shaagmann.github.io/PictureConverter/?painting=164a) | wallArt164 | vw_prop_vw_wallart_164a | prop_abstractsplash11_d |
| [Gemälde Small Triangles Pink](https://shaagmann.github.io/PictureConverter/?painting=173a) | wallArt173 | vw_prop_vw_wallart_173a | prop_geoart3_d |
| [Gemälde Small Triangles Purple](https://shaagmann.github.io/PictureConverter/?painting=174a) | wallArt174 | vw_prop_vw_wallart_174a | prop_geoart4_d |
| [Gemälde Rainbow Circle](https://shaagmann.github.io/PictureConverter/?painting=54a_01a) | wallArt54 | vw_prop_vw_wallart_54a_01a | prop_lensart4_d |
| [Gemälde Black on Black](https://shaagmann.github.io/PictureConverter/?painting=151a) | wallArt151a | vw_prop_vw_wallart_151a | prop_blacksquares_a_d |
| [Gemälde Black on Black Stripy](https://shaagmann.github.io/PictureConverter/?painting=151e) | wallArt151e | vw_prop_vw_wallart_151e | prop_blacksquares_e_d |
| [Gemälde Palm 3 Piece](https://shaagmann.github.io/PictureConverter/?painting=33a) | wallArt33 | vw_prop_vw_wallart_33a | prop_palmtrio_d |
| [Gemälde Conspiracy 3 Piece](https://shaagmann.github.io/PictureConverter/?painting=34a) | wallArt34 | vw_prop_vw_wallart_34a | prop_peyoteparty_d |
| [Gemälde Landmark 3 piece](https://shaagmann.github.io/PictureConverter/?painting=140a) | wallArt140 | vw_prop_vw_wallart_140a | prop_photoart1_d |
| [Gemälde Beach 3 piece](https://shaagmann.github.io/PictureConverter/?painting=141a) | wallArt141 | vw_prop_vw_wallart_141a | prop_photoart2_d |
| [Gemälde Industiral 3 piece](https://shaagmann.github.io/PictureConverter/?painting=142a) | wallArt142 | vw_prop_vw_wallart_142a | prop_photoart3_d |
| [Gemälde Landmark 3 piece orange](https://shaagmann.github.io/PictureConverter/?painting=143a) | wallArt143 | vw_prop_vw_wallart_143a | prop_photoart4_d |
| [Filmposter The Wizards Ruin](https://shaagmann.github.io/PictureConverter/?painting=ch_01a) | wallArt01 | ch_prop_ch_wallart_01a | prop_wizards_d |
| [Spielposter Defender of the Faith](https://shaagmann.github.io/PictureConverter/?painting=ch_02a) | wallArt02 | ch_prop_ch_wallart_02a | prop_defender_d |
| [Spielposter Monkey's Paradise](https://shaagmann.github.io/PictureConverter/?painting=ch_03a) | wallArt03 | ch_prop_ch_wallart_03a | prop_monkeys_d |
| [Spielposter Penetrator](https://shaagmann.github.io/PictureConverter/?painting=ch_04a) | wallArt04 | ch_prop_ch_wallart_04a | prop_penetrator_d |
| [Spielposter Race and Chase](https://shaagmann.github.io/PictureConverter/?painting=ch_05a) | wallArt05 | ch_prop_ch_wallart_05a | prop_race_crotch_d |
| [Spielposter Race and Chase Street Legal](https://shaagmann.github.io/PictureConverter/?painting=ch_06a) | wallArt06 | ch_prop_ch_wallart_06a | prop_race_legal_d |
| [Spielposter Race and Chase Get Truckin](https://shaagmann.github.io/PictureConverter/?painting=ch_07a) | wallArt07 | ch_prop_ch_wallart_07a | prop_race_truck_d |
| [Spielposter Radlands Revenge](https://shaagmann.github.io/PictureConverter/?painting=ch_08a) | wallArt08 | ch_prop_ch_wallart_08a | prop_revenge_d |
| [Spielposter Space Monkey 3](https://shaagmann.github.io/PictureConverter/?painting=ch_09a) | wallArt09 | ch_prop_ch_wallart_09a | prop_monkey_3_d |
