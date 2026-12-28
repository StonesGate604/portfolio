/* The Gallery: posters and illustrations as one wall of pictures, each opens large at #gallery/<id>.
   One entry is one picture, in wall order.
   kind   illustration | sketch | poster
   text   one short sentence at most; year, or when: if the year is not certain; course, team as in archive.js
   own    true for a small picture: it opens at its own size, not enlarged
   Chinese words are in js/zh.js, picture sizes in js/sizes.js. */
export const GALLERY_INTRO = 'Illustrations, sketches and posters. I sign my drawings Stones Gate, 石门.';

export const SHELVES = [['', 'All'], ['illustration', 'Illustrations'], ['sketch', 'Sketches'], ['poster', 'Posters']];

const drawing = (img, title, alt, more) => ({ kind: 'illustration', img, title, when: 'Before 2025', alt, ...more });
const poster = (img, title, text, alt, more) => ({ kind: 'poster', img, title, text, when: 'Between 2020 and 2024', course: 'Industrial Design, XJTLU', alt, ...more });
const winter = (n, name, alt) => ({ kind: 'poster', img: `arc-poster-${n + 7}`, title: `Winter Show 2025: ${name}`, text: 'One of four poster proposals designed for the ITP/IMA Winter Show 2025.', year: '2025', course: 'NYU ITP', alt });

export const GALLERY = {
  mask02: drawing('arc-draw-1', 'Stones Gate 02', 'A figure in a suit with a black mask and golden horns'),
  mask03: drawing('arc-draw-9', 'Stones Gate 03', 'A golden beast head with long black ears, a visor and open jaws'),
  samurai: drawing('arc-draw-2', 'Samurai', 'A samurai in modern field gear on yellow'),
  storm: drawing('arc-draw-3', 'Storm', 'A figure with blue hair and embroidered clothes in a red and green storm'),
  'rina-quin': drawing('arc-draw-10', 'RINA & QUIN', 'Two girls with animal ears, one with white and one with orange hair, wink in front of a bright blue pattern', { text: 'Illustration of RINA and QUIN, the mascots of the student ACG club.', course: 'ACG Club, XJTLU' }),
  bubblegum: drawing('arc-draw-7', 'Bubble Gum', 'Two friends, one blowing bubble gum'),
  earring: drawing('arc-draw-11', 'Cross Earring', 'A person with black hair over the eyes and a cross earring, on pink'),
  scarf: drawing('arc-draw-4', 'Orange Scarf', 'A young knight with an orange scarf in the wind'),
  ronin: drawing('arc-draw-5', 'Ronin', 'A fighter in a loose red and blue coat'),
  cosmonaut: drawing('arc-draw-6', 'Cosmonaut', 'A barefoot figure in a red space suit in front of a poster of the moon'),
  knight: drawing('arc-draw-8', 'Knight', 'A blond knight in white and blue with a sword'),
  'dragonfly-sketch': { kind: 'sketch', img: 'arc-render-3', title: 'Dragonfly Aircraft', text: 'Sketches for an aircraft with the body and the four wings of a dragonfly.', when: 'Before 2025', alt: 'Page of sketches: an orange and white aircraft with red wings, details of its sensors and handwritten notes' },
  'chessboard-sketch': { kind: 'sketch', img: 'tabletop-hex', own: true, title: 'Smart Chessboard', text: 'Sketches for a smart chessboard. Hexagonal tiles join into one landscape, and small displays under the pieces show values such as health.', alt: 'Page of sketches: hexagonal board tiles, round displays under pieces, crystal-shaped transceivers and a landscape made of tiles' },
  'winter-1': winter(1, 'Bulb', 'Yellow light bulb with a glowing brain-shaped filament'),
  'winter-2': winter(2, 'Breadboard', 'Light bulb drawn with an orange wire on a breadboard, with a neon brain in the middle'),
  'winter-3': winter(3, 'Sketch', 'Pencil sketch of a light bulb with a brain inside and handwritten notes'),
  'winter-4': winter(4, 'Dots', 'Purple poster, a light bulb appears in a field of dots'),
  spectrums: poster('arc-poster-5', 'Spectrums & Lenses', 'Poster for the graduation show of my industrial design class.', 'Dark poster with glowing icons and the title Spectrums and Lenses', { year: '2024' }),
  festival: poster('arc-poster-7', 'Autumn Festival', 'Poster for the autumn festival of the student ACG club.', 'Loud poster with a red-haired character', { year: '2021', course: 'ACG Club, XJTLU' }),
  ultraboost: poster('arc-poster-1', 'Ultraboost: how it is made', 'One of two posters about the same running shoe.', 'Drawing of small workers building a giant shoe'),
  'ultraboost-2': poster('arc-poster-6', 'Ultraboost: how it feels', 'One of two posters about the same running shoe.', 'Line drawing of a shoe with a blue arrow'),
  hat: poster('arc-poster-3', 'Free to Charge', 'Poster for a hat with a solar panel that charges phones.', 'Green poster with a folded solar hat'),
  separator: poster('arc-poster-4', 'Cyclonic Separator', 'Poster that explains an add-on for vacuum cleaners.', 'Technical poster with tubes and arrows'),
  fascycle: poster('arc-poster-2', 'FAS²-YCLE', 'Infographic about the life of fashion waste.', 'Dark isometric infographic of a fabric factory', { team: 'Yiyun Liang, Zhe Zhang, Hongfei Xu' }),
};
