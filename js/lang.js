/* Two languages. The first visit follows the browser, after that the visitor's choice is kept. ?lang=zh or ?lang=en in the address wins. */
import * as P from './projects.js';
import * as A from './archive.js';
import * as G from './gallery.js';
import * as B from './about.js';
import * as ZH from './zh.js';

const EN = {
  name: 'Zekai Wang', home: 'Home', projects: 'Projects', archive: 'Archive', gallery: 'Gallery', about: 'About me',
  filterGallery: 'Filter the gallery', openPicture: name => `Open ${name}`, close: 'Close', previous: 'Previous', next: 'Next',
  allProjects: 'All projects', undated: 'Undated', replay: 'Replay the intro', contact: 'Contact', seeWork: 'See my work in',
  filterProjects: 'Filter projects by tag', filterArchive: 'Filter the archive', main: 'Main', back: 'Back to the box',
  year: 'Year', role: 'My role', team: 'With', tags: 'Tags', context: 'Context', status: 'Status', links: 'Links',
  nextProject: 'Next project', nextWork: 'Next in the archive', tagged: name => `${name} projects`,
  hello: 'Hello, I am Zekai Wang.', resume: 'Résumé (PDF)', portrait: 'Portrait of Zekai Wang in a black bucket hat',
  hi: ' ! I’m Zekai Wang', hiLabel: 'Hi! I’m Zekai Wang',
  cover: 'I like to make things that move, glow, or respond.<br>I believe interaction is a kind of dialogue — between humans, materials, and machines.',
  go: 'check it out !', goLabel: 'Check it out: enter the site',
  app: {
    start: 'Start the prototype', loading: 'Loading…', full: 'Full screen', exit: 'Leave full screen', close: 'Close the prototype', tab: 'Open in a new tab',
    title: 'Stack Anyway prototype', refused: 'The prototype did not load here. It opens in a new tab with the link above.',
  },
  cabinet: {
    joystick: 'Joystick: left', drum: 'Drum: right', yellow: 'Yellow crank: up', green: 'Green crank: down',
    play: 'Play the game (19 MB)', loading: 'Loading', starting: 'Starting…', retry: 'The game did not load. Try again',
    near: 'Zoom in on the screen', far: 'Show the cabinet', mute: 'Turn sound off', unmute: 'Turn sound on',
    alt: 'Drawing of the F’all cabinet', keys: 'Interactive model of the F’all cabinet. The arrow keys work the four controllers.',
  },
};

/* Lays the Chinese text over the English data. Order, addresses and pictures come from the English files, unless zh.js names its own (a picture is the third item of a caption). */
const word = s => typeof s === 'string' ? ZH.WORDS[s] ?? s : s;
const over = (en, zh) => {
  if (typeof en === 'string') return zh ?? word(en);
  if (Array.isArray(en)) return en.map((e, i) => over(e, zh?.[i]));
  if (en && typeof en === 'object') return Object.fromEntries(Object.entries(en).map(([k, v]) =>
    [k, k === 'figs' ? v.map((f, i) => ({ ...f, cap: zh?.figs?.[i]?.[0] ?? f.cap, alt: zh?.figs?.[i]?.[1] ?? f.alt, ...(zh?.figs?.[i]?.[2] && { img: zh.figs[i][2] }) })) : over(v, zh?.[k])]));
  return en;
};
const works = Object.fromEntries(Object.entries(ZH.WORKS).map(([id, w]) => [id, { ...w, facts: w.facts?.map(text => [undefined, text]) }]));

export const TEXT = {
  en: { UI: EN, TAGS: P.TAGS, PROJECTS: P.PROJECTS, WORKS: A.WORKS, KINDS: A.KINDS, PROJECT_ROWS: A.PROJECT_ROWS, ARCHIVE_INTRO: A.ARCHIVE_INTRO, GALLERY: G.GALLERY, SHELVES: G.SHELVES, GALLERY_INTRO: G.GALLERY_INTRO, HOME: B.HOME, ABOUT: B.ABOUT },
  zh: { UI: ZH.UI, TAGS: over(P.TAGS), PROJECTS: over(P.PROJECTS, ZH.PROJECTS), WORKS: over(A.WORKS, works), KINDS: over(A.KINDS), PROJECT_ROWS: over(A.PROJECT_ROWS), ARCHIVE_INTRO: ZH.ARCHIVE_INTRO, GALLERY: over(G.GALLERY, ZH.GALLERY), SHELVES: over(G.SHELVES), GALLERY_INTRO: ZH.GALLERY_INTRO, HOME: over(B.HOME, ZH.HOME), ABOUT: over(B.ABOUT, ZH.ABOUT) },
};

const kept = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
export const firstLang = () => [new URLSearchParams(location.search).get('lang'), kept(), 'en'].find(l => TEXT[l]);
export const keepLang = lang => { try { localStorage.setItem('lang', lang); } catch {} };
