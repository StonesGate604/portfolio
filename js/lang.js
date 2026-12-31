/* Two languages. The first visit is in English, after that the visitor's choice is kept. ?lang=zh or ?lang=en in the address wins. */
import * as P from './projects.js';
import * as A from './archive.js';
import * as G from './gallery.js';
import * as B from './about.js';
import * as ZH from './zh.js';

const EN = {
  name: 'Zekai Wang', projects: 'Projects', archive: 'Archive', gallery: 'Gallery', about: 'About me',
  filterGallery: 'Filter the gallery', openPicture: name => `Open ${name}`, close: 'Close', previous: 'Previous', next: 'Next',
  allProjects: 'All projects', undated: 'Undated', replay: 'Replay the intro', contact: 'Contact',
  filterProjects: 'Filter projects by tag', filterArchive: 'Filter the archive', main: 'Main', back: 'Back to the box',
  year: 'Year', role: 'My role', team: 'With', tags: 'Tags', context: 'Context', status: 'Status', when: 'Timeline', tools: 'Tools', ongoing: 'In progress', ongoingNote: 'Projects marked “In progress” are still being made. I keep updating their pages.', links: 'Links',
  nextProject: 'Next project', nextWork: 'Next in the archive', tagged: name => `${name} projects`,
  hello: 'Hello, I am Zekai Wang.', resume: 'Résumé (PDF)', portrait: 'Portrait of Zekai Wang in a black bucket hat',
  hi: ' ! I’m Zekai Wang', hiLabel: 'Hi! I’m Zekai Wang',
  cover: 'I believe interaction is a kind of dialogue — between humans, materials, and machines.',
  go: 'check it out !', goLabel: 'Check it out: enter the site',
  app: {
    start: 'Start the prototype', loading: 'Loading…', full: 'Full screen', exit: 'Leave full screen', close: 'Close the prototype', tab: 'Open in a new tab',
    title: 'Stack Anyway prototype', refused: 'The prototype did not load here. It opens in a new tab with the link above.',
  },
  sketch: { start: 'Run it', sound: 'Start, with sound', camera: 'Start the camera', loading: 'Loading…', again: 'Restart', failed: 'It did not start here. The picture shows what it looks like.' },
  chapters: 'Parts of this page', slot: { open: 'Not added yet', planned: 'Planned' },
  vfc: {
    alt: 'Interactive 3D model of the Reverse Slingshot. Drag it or use the arrow keys to turn it, the dots and buttons change it.', group: 'Setups', loading: 'Loading the 3D model…',
    keys: { short: 'Compact', long: 'Extended', more: 'Front module', apart: 'Take apart', grips: 'Just the grips', fire: 'Pull the trigger', see: 'See inside', close: 'Close it' },
    parts: { front: 'Front section', ext: 'Front module', body: 'Body', can: 'Electromagnet', stock: 'Stock', main: 'Main grip', fore: 'Front grip', trigger: 'Trigger' },
    do: { fire: 'Pull', 'front-on': 'Put it back', 'ext-on': 'Plug it into the muzzle', 'ext-off': 'Take it off', 'can-on': 'Put it back', 'can-off': 'Lift it out', 'stock-out': 'Pull it out', 'stock-in': 'Push it in',
      'main-front': 'Move it to the front', 'main-rear': 'Move it to the back', 'fore-fold': 'Lay it under the barrel', 'fore-front': 'Stand it at the front', 'fore-mid': 'Slide it back along the rail' },
    say: {
      short: 'Stock in, main grip at the front, front grip laid flat under the barrel. Drag to turn it, tap a dot or a part to move it.',
      long: 'Stock out, main grip at the back, front grip standing on the rail.',
      more: 'A front module plugs into the muzzle, and the rail runs on under it.',
      apart: 'Every module comes off. Tap one to put it back.',
      grips: 'Off the body, the two grips are a pair of VR controllers. Each has its own stick, buttons and trigger.',
      inside: 'Inside the red module an iron core slides through a coil, with cooling fins around it. Pull the trigger to see it move in slow motion.',
      slow: 'The coil drives the core backwards. It hits, and the whole gun goes with it.',
      shot: 'The hit happens inside, and the whole gun kicks back as one piece.',
      empty: 'Nothing happens: the electromagnet is out.', loose: 'The trigger is in the main grip. Put the grip on the gun to feel the kick.',
      'front-on': 'The front section is back on.', 'ext-on': 'The front module is in the muzzle, and the rail runs on under it.', 'ext-off': 'The front module is off.',
      'can-on': 'The electromagnet is back in.', 'can-off': 'The electromagnet lifts out as one piece.', 'stock-out': 'Stock out.', 'stock-in': 'Stock in.',
      'main-front': 'Main grip at the front, for a short gun.', 'main-rear': 'Main grip at the back, under the electromagnet.',
      'fore-fold': 'Front grip laid flat under the barrel, out of the way.', 'fore-front': 'Front grip standing near the muzzle.', 'fore-mid': 'Front grip further back on the rail, closer to the body.',
    },
  },
  cabinet: {
    joystick: 'Joystick: left', drum: 'Drum: right', yellow: 'Yellow crank: up', green: 'Green crank: down',
    play: 'Play the game (19 MB)', loading: 'Loading', starting: 'Starting…', retry: 'The game did not load. Try again',
    near: 'Zoom in on the screen', far: 'Show the cabinet', mute: 'Turn sound off', unmute: 'Turn sound on',
    alt: 'Drawing of the F’all cabinet', keys: 'Interactive model of the F’all cabinet. The arrow keys work the four controllers.',
  },
};

/* Lays the Chinese text over the English data. Order, addresses and pictures come from the English files, unless zh.js names its own (a picture is the third item of a caption, the words of `steps`, `folds` and `slots` are the fourth, a clip is the fifth; the words of `more` stand beside `figs`). */
const word = s => typeof s === 'string' ? ZH.WORDS[s] ?? s : s;
const over = (en, zh) => {
  if (typeof en === 'string') return zh ?? word(en);
  if (Array.isArray(en)) return en.map((e, i) => over(e, zh?.[i]));
  if (en && typeof en === 'object') return Object.fromEntries(Object.entries(en).map(([k, v]) =>
    [k, k === 'figs' ? v.map((f, i) => ({ ...f, ...(f.label && { label: word(f.label) }), cap: zh?.figs?.[i]?.[0] ?? f.cap, alt: zh?.figs?.[i]?.[1] ?? f.alt, ...(zh?.figs?.[i]?.[2] && { img: zh.figs[i][2] }), ...(zh?.figs?.[i]?.[4] && { video: zh.figs[i][4] }), ...(f.more && zh?.more && { more: { ...f.more, h: zh.more[0], t: zh.more[1] } }), ...Object.fromEntries(['steps', 'folds', 'slots', 'quote', 'decide', 'notes'].filter(k => f[k]).map(k => [k, f[k].map((s, j) => ({ ...s, h: zh?.figs?.[i]?.[3]?.[j]?.[0] ?? s.h, t: zh?.figs?.[i]?.[3]?.[j]?.[1] ?? s.t }))])) })) : over(v, zh?.[k])]));
  return en;
};
const works = Object.fromEntries(Object.entries(ZH.WORKS).map(([id, w]) => [id, { ...w, facts: w.facts?.map(text => [undefined, text]) }]));

const TEXT = {
  en: { UI: EN, TAGS: P.TAGS, PROJECTS: P.PROJECTS, WORKS: A.WORKS, KINDS: A.KINDS, PROJECT_ROWS: A.PROJECT_ROWS, ARCHIVE_INTRO: A.ARCHIVE_INTRO, GALLERY: G.GALLERY, SHELVES: G.SHELVES, GALLERY_INTRO: G.GALLERY_INTRO, HOME: B.HOME, ABOUT: B.ABOUT },
  zh: { UI: ZH.UI, TAGS: over(P.TAGS), PROJECTS: over(P.PROJECTS, ZH.PROJECTS), WORKS: over(A.WORKS, works), KINDS: over(A.KINDS), PROJECT_ROWS: over(A.PROJECT_ROWS), ARCHIVE_INTRO: ZH.ARCHIVE_INTRO, GALLERY: over(G.GALLERY, ZH.GALLERY), SHELVES: over(G.SHELVES), GALLERY_INTRO: ZH.GALLERY_INTRO, HOME: over(B.HOME, ZH.HOME), ABOUT: over(B.ABOUT, ZH.ABOUT) },
};

const kept = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
const firstLang = () => [new URLSearchParams(location.search).get('lang'), kept(), 'en'].find(l => TEXT[l]);

/* The language now and its texts. Whoever imports these sees the new ones after useLang. */
export let lang, UI, TAGS, PROJECTS, WORKS, KINDS, PROJECT_ROWS, ARCHIVE_INTRO, GALLERY, SHELVES, GALLERY_INTRO, HOME, ABOUT;
const useLang = to => {
  lang = to;
  ({ UI, TAGS, PROJECTS, WORKS, KINDS, PROJECT_ROWS, ARCHIVE_INTRO, GALLERY, SHELVES, GALLERY_INTRO, HOME, ABOUT } = TEXT[lang]);
};
useLang(firstLang());
export const switchLang = () => {
  useLang(lang === 'zh' ? 'en' : 'zh');
  try { localStorage.setItem('lang', lang); } catch {}
};
