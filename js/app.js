/* The site: what each address shows, and what a page does once it is on the screen */
import { PROJECTS, WORKS, GALLERY, TAGS, UI, lang, switchLang } from './lang.js';
import { $, still, root, page, site, view, info } from './dom.js';
import { chosen, FILTERS, archived, onShelf, projectsView, projectView, archiveView, rowsHTML, workView, galleryView, wallHTML, aboutView } from './views.js';
import { goHome, place, visit } from './dot.js';
import { labelSound } from './click-sound.js?v=3';
import { stopMotion, wireDrawings, wireLive } from './card-motion.js';
import { createEntrance } from './entrance.js';
import { createViewer } from './viewer.js';
import { sentence } from './words.js';
import { wireWindow } from './window.js';
import { wireSketches } from './sketch.js';

/* ───────── What a page does ───────── */
/* A video that may not start by itself (reduced motion, or a phone saving power) gets the browser's own play button */
const byHand = v => { v.controls = true; v.removeAttribute('role'); };
const seen = new IntersectionObserver(list => {
  for (const { target: v, isIntersecting: on } of list) {
    if (!on) v.pause();
    else if (still.matches) { v.pause(); byHand(v); }
    else v.play().catch(e => { if (e.name === 'NotAllowedError') byHand(v); });
  }
}, { threshold: .35 });
/* Parts whose code is fetched only on the page that has them: what to look for, and what to do with it */
const PARTS = [
  ['[data-tap-board]', () => import('./trap.js'), m => m.wireTrap(view)],
  ['[data-falls]', () => import('./waterfall3d.js'), (m, el) => m.falls(el(), lang)],
  ['[data-strokes]', () => import('./strokes.js'), (m, el) => m.wireStrokes(el(), lang)],
  ['[data-move]', () => import('./realinker-move.js'), m => m.wireMoves(view)],
  ['[data-table]', () => import('./rehab-table.js'), (m, el) => m.wireTable(el())],
  ['[data-pins]', () => import('./pins.js'), (m, el) => m.wirePins(el())],
  ['.sling .hold', () => import('./firing.js'), m => m.wireFiring(view)],
  ['[data-ages]', () => import('./ages.js'), (m, el) => m.wireAges(el())],
  ['[data-survey]', () => import('./survey.js'), (m, el) => m.wireSurvey(el())],
];
const wireParts = () => {
  for (const [selector, open, start] of PARTS) if ($(selector, view)) open().then(m => start(m, () => $(selector, view)));
};
/* Larger ones that keep running. put(slot, words) moves the running one into the new page, for a change of language; without a slot it is closed. */
const resident = (selector, open, words) => {
  let put;
  return {
    wire: async () => {
      if (!put && !$(selector, view)) return;
      const fill = await (put ||= open()), slot = $(selector, view);
      fill(slot, slot && words?.());
    },
    close: () => put?.then(p => p()),
  };
};
const cabinet = resident('[data-cabinet]', () => import('./fall.js').then(m => m.cabinet), () => UI.cabinet);
const slingshot = resident('[data-model]', () => import('./vfc.js?v=2').then(m => m.put), () => UI.vfc);
const tapGame = resident('[data-tap-game]', () => import('./tapgame.js').then(m => m.put));

/* A long page: once its opening has scrolled away, the facts beside it give way to a list of its parts */
let follow; const grown = new ResizeObserver(() => follow?.());
const wireChapters = () => {
  follow = null; grown.disconnect();
  const list = $('.chapters', info), keys = list ? [...list.querySelectorAll('[data-part], .phase-name:only-child')] : [], leads = list ? [...list.querySelectorAll('.phase-name')] : [];
  const parts = [...view.querySelectorAll('.part:not(.sub)')], hero = $('.hero', view); info.classList.remove('reading');
  if (!keys.length) return;
  const show = i => parts[i].scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' });
  keys.forEach((b, i) => b.addEventListener('click', () => show(i)));
  leads.filter(b => !keys.includes(b)).forEach(b => b.addEventListener('click', () => show(keys.indexOf($('[data-part]', b.parentElement)))));
  follow = () => {
    info.classList.toggle('reading', hero.getBoundingClientRect().bottom < innerHeight * .3);
    let at = -1; parts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .45) at = i; });
    keys.forEach((b, i) => i === at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    leads.forEach(b => b.parentElement.classList.toggle('on', b.parentElement.contains(keys[at])));
  };
  follow(); grown.observe(hero);   // the model at the top arrives a moment later and pushes the parts down
};
addEventListener('scroll', () => follow?.(), { passive: true });

/* Archive list: the picture beside it follows the row under the pointer or in focus */
const wireRows = () => {
  const peek = $('.peek', view); if (!peek) return;
  const look = row => {
    const src = $('img', row), im = $('img', peek); if (peek.dataset.id === row.dataset.id) return;
    peek.dataset.id = row.dataset.id; peek.style.viewTransitionName = `p-${row.dataset.id}`;
    im.src = src.src;
    if (!still.matches) im.animate({ opacity: [0, 1] }, 220);
  };
  const list = view.querySelectorAll('.row');
  for (const row of list) { visit(row); row.addEventListener('pointerenter', () => look(row)); row.addEventListener('focus', () => look(row)); }
  look(list[0]);
};
const wireWall = () => view.querySelectorAll('.wall a').forEach(visit);
/* The filter buttons of the Archive and the Gallery */
const wireFilter = (key, list, html, wireList) => view.addEventListener('click', e => {
  const b = e.target.closest(`[data-${key}]`); if (!b || b.dataset[key] === chosen[key]) return;
  chosen[key] = b.dataset[key];
  for (const x of view.querySelectorAll(`[data-${key}]`)) x.setAttribute('aria-pressed', x === b);
  $(list, view).innerHTML = html(); goHome(); wireList();
});
wireFilter('kind', '.rows', rowsHTML, wireRows);
wireFilter('shelf', '.wall', wallHTML, wireWall);

const wireCards = () => {
  for (const c of view.querySelectorAll('.card')) {
    visit(c);
    if ($('[data-live]', c)) wireLive(c);
    const v = $('video', c); if (!v) continue;
    const play = () => { if (!still.matches) v.play().catch(() => {}); };
    c.addEventListener('pointerenter', play); c.addEventListener('focus', play);
    c.addEventListener('pointerleave', () => v.pause()); c.addEventListener('blur', () => v.pause());
  }
};
const wire = () => {
  seen.disconnect(); stopMotion();
  view.querySelectorAll('figure video, .app video').forEach(v => seen.observe(v));
  wireDrawings();
  cabinet.wire(); slingshot.wire(); tapGame.wire();
  wireChapters();
  wireParts();
  view.querySelectorAll('.paper').forEach(visit);
  wireWindow($('[data-app]', view), UI.app, document.querySelectorAll('#site [data-run]'));
  wireSketches(view, UI.sketch, lang);
  wireRows();
  wireWall();
  wireCards();
};

/* ───────── Addresses: #projects #<tag> #archive #archive/<work> #gallery #gallery/<picture> #about #<project>; none = cover ───────── */
const atCover = () => route.at === '';
const entrance = createEntrance(atCover);
const replace = to => { try { history.replaceState(null, '', `#${to}`); return true; } catch { return false; } };
const swap = to => { if (replace(to)) route(); else location.hash = to; };
const viewer = createViewer({ here: () => route.at, swap });

/* What the address asks for: the id of the page, its kind (see PAGES), and the filter, work or picture it names.
   `moved` is an old or unknown address; the new one takes its place. */
const locate = () => {
  const id = decodeURIComponent(location.hash.slice(1)), [base, item] = id.split('/');
  if (!id) return { id, kind: 'cover' };
  // Installations that are only in the Archive link to it with that filter on
  if (id === 'archive-installation') return { id: 'archive', kind: 'archive', only: 'installation', moved: true };
  // Posters and illustrations used to be in the Archive
  if (base === 'archive' && GALLERY[item]) return { id: `gallery/${item}`, kind: 'gallery', item, moved: true };
  if (base === 'archive') return WORKS[item] ? { id, kind: 'work', item } : { id: base, kind: 'archive' };
  if (base === 'gallery') return GALLERY[item] ? { id, kind: 'gallery', item } : { id: base, kind: 'gallery' };
  if (id === 'about') return { id, kind: 'about' };
  const filter = FILTERS.find(f => f.id === id);
  if (filter) return { id, kind: 'projects', filter };
  if (PROJECTS[id]) return { id, kind: 'project' };
  return { id: 'projects', kind: 'projects', filter: FILTERS[0], moved: true };   // also the old #home
};

/* Every kind of page: its title in the browser tab, its markup, and its place in the menu */
const PAGES = {
  projects: { title: ({ filter: f }) => f.tag ? UI.tagged(TAGS[f.tag].name) : UI.projects, html: ({ filter: f }) => projectsView(f), menu: () => 'projects' },
  project: { title: ({ id }) => PROJECTS[id].title.replace('’', "'"), html: ({ id }) => projectView(id, lastFilter), menu: ({ id }) => archived.includes(id) ? 'archive' : 'projects' },
  archive: { title: () => UI.archive, html: archiveView, menu: () => 'archive' },
  work: { title: ({ item }) => WORKS[item].title, html: ({ item }) => workView(item), menu: () => 'archive' },
  gallery: { title: ({ item }) => item ? GALLERY[item].title : UI.gallery, html: galleryView, menu: () => 'gallery' },
  about: { title: () => UI.about, html: aboutView, menu: () => 'about' },
};
/* Browser tab icon: a project can bring its own, every other page uses the site's.
   The link is replaced, because some browsers ignore a changed href. */
const tabIcon = (file = 'icon') => {
  const old = $('link[rel=icon]'), href = `assets/${file}.svg`;
  if (old.getAttribute('href') === href) return;
  const link = old.cloneNode(); link.href = href; old.replaceWith(link);
};
let lastFilter = FILTERS[0];
const scrolls = {};

/* Puts the page of `to` on the screen. `was` is the address before it, `again` says that only the language changed. */
const draw = (to, was, again) => {
  const { id, kind, item } = to, { html, menu } = PAGES[kind], here = menu(to), project = kind === 'project' && PROJECTS[id];
  [info.innerHTML, view.innerHTML] = html(to);
  for (const a of document.querySelectorAll('[data-nav]')) a.dataset.nav === here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  root.classList.toggle('index', kind === 'projects');
  project?.paper ? root.dataset.paper = project.paper : delete root.dataset.paper;
  wire();
  // A list opens where the visitor left it, when they come back from one of its pages
  const single = kind === 'project' || kind === 'work', back = again || !single && (PROJECTS[was] || was?.startsWith('archive/'));
  scrollTo(0, back ? scrolls[id] || 0 : 0);
  route.y = scrollY; goHome(true);
  if (kind === 'gallery' && item) viewer.show(item);
};
/* The site gives way to the cover */
const showCover = first => {
  delete root.dataset.paper;
  tabIcon();
  cabinet.close(); slingshot.close(); wireWindow();
  if (first || still.matches) { root.classList.remove('inside'); entrance.finish(); entrance.openCover(first); } else entrance.leave();
};
/* Between the wall and its pictures only the large picture changes */
const changePicture = (item, was) => {
  if (item) {
    if (!onShelf().includes(item)) chosen.shelf = '';
    viewer.show(item, was === 'gallery');
  } else {
    viewer.close(); $(`[data-pic="${was.split('/')[1]}"]`, view)?.focus({ preventScroll: true });
  }
};
const route = async (first = false, again = false) => {
  const was = route.at, to = locate(), { id, kind, item } = to;
  if (to.moved) replace(id);
  if (to.only) chosen.kind = to.only;
  if (!first && !again && id === was && !to.only) return;
  route.at = id;
  document.title = kind === 'cover' ? UI.name : `${PAGES[kind].title(to)} | ${UI.name}`;
  if (kind === 'gallery' && was?.startsWith('gallery') && !again) return changePicture(item, was);
  viewer.close();
  if (was) scrolls[was] = route.y;
  if (kind === 'cover') { if (!again) showCover(first); return; }

  if (kind === 'projects') { lastFilter = to.filter; chosen.from = id; }
  else if (kind === 'archive') { lastFilter = FILTERS[0]; chosen.from = id; }
  else if (kind === 'project' || kind === 'work') chosen.from ||= PAGES[kind].menu(to);
  tabIcon(kind === 'project' ? PROJECTS[id].icon : undefined);

  if (first) { draw(to, was, again); root.classList.add('inside'); place(); return; }
  if (!was) {
    const from = entrance.dotPoint(); root.classList.add('inside'); draw(to, was, again);
    if (still.matches) entrance.finish(); else await entrance.enter(from);
    entrance.closeCover();
  } else {
    entrance.settle();
    if (document.startViewTransition && !still.matches) await document.startViewTransition(() => draw(to, was, again)).updateCallbackDone.catch(() => {}); else draw(to, was, again);
  }
  if (route.at === id && !again) view.focus({ preventScroll: true });
};
addEventListener('scroll', () => { if (route.at) route.y = scrollY; }, { passive: true });
history.scrollRestoration = 'manual';
addEventListener('hashchange', () => route());

/* Ways in from the cover: the dot, scrolling down, swiping up, or Enter */
const goIn = () => { if (atCover()) location.hash = 'projects'; };
const atEnd = () => page.scrollTop + page.clientHeight >= page.scrollHeight - 2;
$('#go').addEventListener('click', goIn);
page.addEventListener('wheel', e => { if (e.deltaY > 12 && atEnd()) goIn(); }, { passive: true });
let y0 = 0;
page.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
page.addEventListener('touchend', e => { if (y0 - e.changedTouches[0].clientY > 60 && atEnd()) goIn(); }, { passive: true });
addEventListener('keydown', e => { if (e.key === 'Enter' && document.activeElement === document.body) goIn(); });
site.addEventListener('click', e => { if (!e.target.closest('[data-cover]')) return; e.preventDefault(); try { history.pushState(null, '', location.pathname + location.search); } catch { location.hash = ''; } route(); });
addEventListener('popstate', () => route());

/* The language button, top right on every page. It names the other language; the text around the views is changed here. */
const langButton = $('#lang');
const label = () => {
  root.lang = lang === 'zh' ? 'zh-CN' : 'en';
  labelSound();
  for (const a of document.querySelectorAll('[data-nav]')) $('span', a).innerHTML = UI[a.dataset.nav].replace(' me', '<i class="long"> me</i>'); // phones have room for “About” only
  $('.top nav').setAttribute('aria-label', UI.main);
  const logo = $('.logo'); logo.title = UI.back; logo.setAttribute('aria-label', `${UI.name}, ${UI.back}`);
  $('#box').setAttribute('aria-label', UI.replay);
  $('#h1').setAttribute('aria-label', UI.hiLabel);
  const words = $('#h1 > span'), i = $('#i'); words.replaceChildren('H', i, UI.hi); i.removeAttribute('style');
  entrance.hush(); $('#p').innerHTML = `${sentence(lang)}<span class="belief">${UI.cover}</span>`; $('#go span').textContent = UI.go; $('#go').setAttribute('aria-label', UI.goLabel);
  for (const s of langButton.children) s.classList.toggle('on', s.lang.startsWith(lang));
  langButton.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
  langButton.lang = lang === 'zh' ? 'en' : 'zh-CN';
};
langButton.addEventListener('click', async () => {
  switchLang();
  label(); entrance.relabel();
  await route(false, true);
});

label();
route(true);
