// One entry per painting. UV rectangles use a 512 × 512 reference texture.
const paintings = [
  {
    id: '139a',
    name: 'Gemälde 4 by 3 multicolored squares',
    image: 'assets/139a.png',
    filename: 'prop_gtabrands_d',
    columns: 4,
    rows: 3,
    statePic: { rect: [0, 112, 512, 400], calibration: 'ingame' },
    uv: [
      [8.609375,8.515625,126.625,167.59375,0.7734375,0.53125,130.2890625,171.703125,1.0194805],
      [134.2265625,8.515625,252.234375,167.59375,130.2890625,0.53125,255.4921875,171.703125,1.0205628],
      [258.7421875,8.515625,376.75,167.59375,255.4921875,0.53125,380.671875,171.703125,1.0194805],
      [384.59375,8.515625,502.6015625,167.59375,380.671875,0.53125,511.03125,171.703125,1.0194805],
      [8.609375,175.8125,126.625,334.84375,0.7734375,171.703125,130.421875,339.328125,1.0194805],
      [134.2265625,175.8125,252.234375,334.84375,130.421875,171.703125,255.4921875,339.328125,1.0205628],
      [258.7421875,175.8125,376.75,334.84375,255.4921875,171.703125,380.671875,339.328125,1.0194805],
      [384.59375,175.8125,502.6015625,334.84375,380.671875,171.703125,511.03125,339.328125,1.0194805],
      [8.609375,343.734375,126.625,503.328125,0.7734375,339.328125,130.4296875,511.109375,1.0194805],
      [134.2265625,343.734375,252.234375,503.328125,130.4296875,339.328125,255.4921875,511.109375,1.0205628],
      [258.7421875,343.734375,376.75,503.328125,255.4921875,339.328125,380.671875,511.109375,1.0194805],
      [384.59375,343.734375,502.6015625,503.328125,380.671875,339.328125,511.03125,511.109375,1.0194805]
    ]
  },
  {
    id: '10a',
    name: 'Gemälde Cat Hat Vigorous',
    image: 'assets/10a.png',
    filename: 'prop_prbg_d',
    columns: 1,
    rows: 1,
    statePic: { rect: [0, 112, 512, 400], calibration: 'grid' },
    hint: 'Die ganze Textur bildet die quadratische Vorderseite. Alle vier Seiten zeigen zusätzlich die unteren 5,3 % deines Motivs.',
    uv: [[0, 0, 512, 512, 0, 0, 512, 512, 1]]
  },
  {
    id: '115a',
    name: 'Gemälde Bam - Wasted',
    image: 'assets/115a.png',
    filename: 'prop_popart3_d',
    columns: 1,
    rows: 1,
    statePic: { rect: [0, 112, 512, 400], calibration: 'grid' },
    hint: 'Die Vorderseite zeigt das ganze Bild. Auf den Seiten wiederholen sich die jeweiligen Randstreifen (links, oben und unten ca. 4,4 %, rechts ca. 4,9 %).',
    uv: [[0, 0, 512, 512, 0, 0, 512, 512, 1]]
  },
  {
    id: '138a',
    name: 'Gemälde Donuts',
    image: 'assets/138a.png',
    filename: 'prop_rusty_d',
    textureHeight: 256,
    columns: 1,
    rows: 1,
    statePic: { rect: [0, 112, 512, 400], calibration: 'grid' },
    hint: 'Die Vorschau zeigt die Vorderseite im Querformat. Sie nutzt die linken 70 % der Textur. Beide Seiten greifen auf denselben schmalen Streifen rechts daneben zu.',
    uv: [[0, 0, 358.0859375, 511.88671875, 0, 0, 512, 512, 1.400390625]]
  },
  {
    id: '30a',
    name: 'Gemälde Girl Face',
    image: 'assets/30a.png',
    filename: 'prop_geoface_d',
    columns: 1,
    rows: 1,
    statePic: { rect: [0, 112, 512, 400], calibration: 'grid' },
    hint: 'Die Vorderseite zeigt das ganze quadratische Bild. Die Seiten wiederholen schmale Randstreifen (oben 5,4 %, unten 4 %, links 3,7 %, rechts 3,3 %).',
    uv: [[0, 0, 512, 512, 0, 0, 512, 512, 1]]
  }
];
