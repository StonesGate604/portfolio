import { SHOWN } from './projects.js';
import { EMAIL, GITHUB, LINKEDIN } from './about.js';
import { TEXT, firstLang, keepLang } from './lang.js';
import { diagram } from './diagrams.js';
import { sentence, playSentence } from './words.js';
import { wireWindow } from './window.js';
import { wireSketches } from './sketch.js';
import SIZES from './sizes.js';

const $ = (s, el = document) => el.querySelector(s);
const root = document.documentElement, page = $('#page'), site = $('#site'), view = $('#view'), info = $('#info'), flood = $('#flood');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const img = n => `assets/img/${n}.webp`;

/* ───────── Language ───────── */
let lang = firstLang(), { UI, TAGS, PROJECTS, WORKS, KINDS, PROJECT_ROWS, ARCHIVE_INTRO, GALLERY, SHELVES, GALLERY_INTRO, HOME, ABOUT } = TEXT[lang];

/* ───────── Views ───────── */
const pic = (m, alt = '', extra = '') => {
  const [w, h] = SIZES[m.img], cls = [m.fit && 'fit', m.own && 'own', extra].filter(Boolean).join(' ');
  return `<img src="${img(m.img)}" width="${w}" height="${h}" alt="${alt}"${cls ? ` class="${cls}"` : ''} ${m.pos ? ` style="object-position:${m.pos}"` : ''} loading="lazy" decoding="async">`;
};
const clip = (m, alt, controls) => {
  const [w, h] = SIZES[m.img];
  return `<video src="assets/video/${m.video}.mp4" poster="${img(m.img)}" width="${w}" height="${h}" muted loop playsinline preload="${controls ? 'metadata' : 'none'}"${m.ground ? ` style="object-fit:contain;background:${m.ground}"` : ''}${controls ? ` aria-label="${alt}" ${m.bare ? 'role="img"' : 'controls'}` : ''}></video>`;
};
/* A drawing that draws itself when it comes into view; a click draws it again */
const drawn = (m, alt) => `<div class="draw${m.loop ? '' : ' again'}" data-draw="${m.draw}" ${m.loop ? 'role="img"' : 'role="button" tabindex="0"'} aria-label="${alt}"></div>`;
/* The playable F'all cabinet, filled in by js/fall.js */
/* A web prototype that runs in the page, see js/window.js */
const windowed = a => `<div class="app" data-app="${a.url}"${a.title ? ` data-title="${a.title}"` : ''}><div class="screen">${pic({ img: a.img }, a.alt)}<button type="button" class="start">${UI.app.start}</button></div>
  <div class="bar"><span class="ctl" hidden><button type="button"></button><button type="button">${UI.app.close}</button></span><a href="${a.url}" target="_blank" rel="noopener">${UI.app.tab}</a></div><p class="note" role="status" hidden></p></div>`;
/* A work in code that runs in the page, see js/sketch.js. Its picture holds the place until it runs, and stays if it cannot. */
const running = m => { const [w, h] = m.shape || SIZES[m.img]; return `<div class="sketch" data-sketch="${m.run}"${m.ask ? ` data-ask="${m.ask}"` : ''}${m.least ? ` data-least="${m.least}"` : ''} data-title="${m.alt}" style="--r:${(w / h).toFixed(4)}"><div class="screen">${pic({ img: m.img }, m.alt)}<button type="button" class="start" hidden></button></div><p class="ctl"><button type="button" hidden>${UI.sketch.again}</button><span role="status"></span></p></div>`; };
/* A piece of the project's own code */
const listing = m => `<pre tabindex="0" lang="en" aria-label="${m.alt}"><code>${m.code.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></pre>`;
/* A few steps in a row, each with a title, a line of text and, if there is one, a drawing */
const steps = m => `<ol class="steps${m.steps[0].img || m.steps[0].diagram ? ' drawn' : ''} of-${m.steps.length === 5 ? 5 : m.steps.length % 4 ? 3 : 4}" aria-label="${m.alt}">${m.steps.map(s => `<li>${s.img ? pic({ img: s.img }, '') : s.diagram ? diagram(s.diagram, lang) : ''}<b>${s.h}</b>${s.t ? `<span>${s.t}</span>` : ''}</li>`).join('')}</ol>`;
/* Room kept for work that is still to come. Each place says what belongs there and that it is not done yet. */
const slots = m => `<ul class="slots" aria-label="${m.alt}">${m.slots.map(s => `<li><small>${UI.slot[s.s]}</small><b>${s.h}</b><span>${s.t}</span></li>`).join('')}</ul>`;
/* A clear way out to a longer story elsewhere */
const more = m => `<a class="more" href="${m.more.url}"><b>${m.more.h}</b><span>${m.more.t}</span></a>`;
/* Pieces of code, each behind its title */
const folds = m => `<div class="folds" role="group" aria-label="${m.alt}">${m.folds.map(c => `<details><summary><b>${c.h}</b><span>${c.t}</span></summary>${listing({ code: c.code, alt: c.h })}</details>`).join('')}</div>`;
/* Words that take the place of a picture: something a person said, a decision beside its cost, a few notes */
const said = m => `<blockquote><p>${m.quote[0].h}</p><footer>${m.quote[0].t}</footer></blockquote>`;
const pairs = (list, name, alt) => `<dl class="${name}" aria-label="${alt}">${list.map(s => `<div><dt>${s.h}</dt><dd>${s.t}</dd></div>`).join('')}</dl>`;
const show = (m, alt, controls) => m.quote ? said(m) : m.decide ? pairs(m.decide, 'decide', alt) : m.notes ? pairs(m.notes, 'notes-row', alt) : m.folds ? folds(m) : m.slots ? slots(m) : m.more ? more(m) : m.steps ? steps(m) : m.run && controls ? running(m) : m.diagram ? `<div class="diagram" role="group" aria-label="${alt}">${diagram(m.diagram, lang)}</div>` : m.code ? listing(m) : m.cabinet ? '<div data-cabinet></div>' : m.draw && controls ? drawn(m, alt) : m.video ? clip(m, alt, controls) : pic(m, alt);

/* Browser tab icon: a project can bring its own, every other page uses the site's.
   The link is replaced, because some browsers ignore a changed href. */
const tabIcon = (file = 'icon') => {
  const old = document.querySelector('link[rel=icon]'), href = `assets/${file}.svg`;
  if (old.getAttribute('href') === href) return;
  const link = old.cloneNode(); link.href = href; old.replaceWith(link);
};
/* Index cover: a cut-out on the plain page; `bleed` lets the drawing run to the card's edges. The real picture fades in on hover, or the drawing itself moves (`live`). */
const media = (cut, real, alt, name = '', live, bleed) =>
  `<div class="media cut${bleed ? ' bleed' : ''}"${live ? ` data-live="${live}"` : ''}${name ? ` style="view-transition-name:p-${name}"` : ''}>${pic({ img: cut }, alt)}${live ? '' : `<div class="second" aria-hidden="true">${show(real, '')}</div>`}</div>`;
const projectMedia = id => { const p = PROJECTS[id]; return media(p.cut, p.second || p.cover, p.title, id, p.live, p.bleed); };
/* Said beside the title of a project that is still being made (`ongoing`). It is not a tag: nothing filters by it. */
const ongoing = p => p.ongoing ? ` <small class="ongoing">${UI.ongoing}</small>` : '';
const card = (id, now) => {
  const p = PROJECTS[id];
  return `<a class="card" href="#${id}">${projectMedia(id)}
    <div class="cap"><i class="slot"></i><h3>${p.title}${ongoing(p)}</h3><p>${p.line}</p><div class="tags">${p.tags.map(t => `<span${t === now ? ' class="on"' : ''}>${TAGS[t].name}</span>`).join('')}</div></div></a>`;
};
const facts = (list, more = '') => `<dl class="facts">${list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}${more}</dl>`;
const foot = () => `<footer class="foot"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${LINKEDIN}">LinkedIn</a><a href="${GITHUB}">GitHub</a><a href="#" data-cover>${UI.replay}</a></footer>`;

/* The list the visitor came from, for the link at the top of a project or work */
let from;
const backLink = () => `<a class="back" href="#${from}">← ${from === 'archive' ? UI.archive : from === 'projects' ? UI.allProjects : TAGS[from].name}</a>`;

/* Every view returns [left column, right column]. The left one stays in place while the right one scrolls. */
const archived = Object.keys(PROJECTS).filter(id => !SHOWN.includes(id)), all = [...SHOWN, ...archived];
/* The buttons on the Projects page: all, then one for each tag in use */
const FILTERS = [{ id: 'projects', list: SHOWN }, ...Object.entries(TAGS).map(([id, { lead, list }]) =>
  ({ id, tag: id, list: list || SHOWN.filter(p => PROJECTS[p].tags.includes(id)).sort((a, b) => (b === lead) - (a === lead)) })).filter(f => f.list.length)];
const contact = resume => `<div class="links"><dt>${UI.contact}</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="${LINKEDIN}">LinkedIn</a>${resume ? `<br><a href="#about">${UI.resume}</a>` : ''}</dd></div>`;
/* The buttons: the main ones, and the tag a link led to when it is not one of them */
const projectsView = f => [`<p class="who">${HOME.who}</p><p class="lede">${HOME.statement}</p><p class="lede hire">${HOME.hire}</p><p class="making">${UI.ongoingNote}</p>${facts([], contact(true))}`,
  `<nav class="filters bar" aria-label="${UI.filterProjects}">${FILTERS.filter(g => !g.tag || TAGS[g.tag].main || g === f).map(g =>
    `<a href="#${g.id}"${g === f ? ' aria-current="true"' : ''}>${g.tag ? TAGS[g.tag].name : KINDS[0][1]}<small>${g.list.length}</small></a>`).join('')}</nav>
  <div class="grid two works">${f.list.map(id => card(id, f.tag)).join('')}</div>${foot()}`];

/* Archive: projects and smaller works in one list, by year. Works without a certain year come last. */
const listAll = () => [...all.map(id => ({ id, href: id, ...PROJECTS[id], ...PROJECT_ROWS[id] })), ...Object.entries(WORKS).map(([id, w]) => ({ id, href: `archive/${id}`, ...w }))]
  .map(r => ({ ...r, y: parseInt(r.year) || 0 })).sort((a, b) => b.y - a.y);
let rows = listAll();
let kind = '';
const listed = () => rows.filter(r => !kind || r.kinds.includes(kind));
const rowsHTML = () => {
  const list = listed();
  return list.map((r, i) => `<li><a class="row${i && r.y === list[i - 1].y ? '' : ' first'}" href="#${r.href}" data-id="${r.id}"><span class="year">${r.y || UI.undated}</span><span class="mini">${pic({ img: r.cut })}</span><strong><i class="slot"></i><span>${r.title}${ongoing(r)}</span></strong><span class="type">${r.type}</span></a></li>`).join('');
};
const archiveView = () => [`<h1>${UI.archive}</h1><p class="lede">${ARCHIVE_INTRO}</p>`,
  `<div class="filters" role="group" aria-label="${UI.filterArchive}">${KINDS.map(([k, name]) => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${name}<small>${rows.filter(r => !k || r.kinds.includes(k)).length}</small></button>`).join('')}</div>
  <div class="archive"><ol class="rows">${rowsHTML()}</ol><div class="peek" aria-hidden="true"><img alt=""></div></div>${foot()}`];

const figure = f => `<figure${f.wide || f.at ? ` class="${f.at || 'wide'}"` : ''}>${f.label ? `<p class="label">${f.label}</p>` : ''}${show(f, f.alt, true)}${f.cap ? `<figcaption>${f.cap}</figcaption>` : ''}</figure>`;
/* One part of a long page: its title and words, then its pictures */
const section = (s, stage, tag) => `<section class="part ${s.layout || ''}${s.sub ? ' sub' : ''}"${stage ? ` data-stage="${stage}"` : ''}>${tag ? `<p class="tag">${tag}</p>` : ''}${s.h ? `<div class="say"><h${s.sub ? 3 : 2}>${s.h}</h${s.sub ? 3 : 2}>${s.p.map(t => `<p>${t}</p>`).join('')}</div>` : ''}${s.app ? windowed(s.app) : ''}${(s.figs || []).map(figure).join('')}</section>`;
/* A name in the list beside a long page. A list of names is a stage of the process, then the parts in it; they show while that stage is being read. */
const chapter = c => Array.isArray(c) ? `<div class="phase"><button type="button" class="phase-name">${c[0]}</button>${c.length > 1 ? `<div>${c.slice(1).map(t => `<button type="button" data-part>${t}</button>`).join('')}</div>` : ''}</div>` : `<button type="button" data-part>${c}</button>`;
/* The stage each part opens, if it opens one */
const stages = p => (p.chapters || []).flatMap(c => Array.isArray(c) ? [c[0], ...c.slice(2).map(() => '')] : ['']);
const tryIt = p => p.demo ? `<p class="demo"><a href="${p.demo.url}" target="_blank" rel="noopener" data-run>${p.demo.label}</a><small class="away">${p.demo.note}</small><small class="here">${p.demo.here}</small></p>` : '';
const projectView = (id, f) => {
  const p = PROJECTS[id], made = p.look?.split(' ').includes('case'), list = f.list.includes(id) ? f.list : SHOWN.includes(id) ? SHOWN : archived;
  const next = list[(list.indexOf(id) + 1) % list.length];
  const rows = [p.year && !p.when && [UI.year, p.year], [UI.role, p.role], p.team && [UI.team, p.team], [UI.tags, `<span class="tags">${p.tags.map(t => `<a href="#${t === 'installation' && !SHOWN.includes(id) ? 'archive-' : ''}${t}">${TAGS[t].name}</a>`).join('')}</span>`], p.context && [UI.context, p.context], p.when && [UI.when, p.when], p.tools && [UI.tools, p.tools], [UI.status, p.status]].filter(Boolean);
  const sheet = facts(rows, p.links ? `<div class="links"><dt>${UI.links}</dt>${p.links.map(([t, u]) => `<dd><a href="${u}">${t}</a></dd>`).join('')}</div>` : '');
  let main = 0; const names = p.parts.map(s => made && !s.sub ? p.chapters[main++] : '');
  return [`${backLink()}
    ${made ? `<p class="name">${p.title}</p>` : `<h1>${p.title}${ongoing(p)}</h1><p class="lede">${p.line}</p>${tryIt(p)}
    ${sheet}`}${p.chapters ? `<nav class="chapters" aria-label="${UI.chapters}">${p.chapters.map(chapter).join('')}</nav>` : ''}`,
  `<article${p.look ? ` class="${p.look}"` : ''}>${made ? `<header class="open"><h1>${p.title}${ongoing(p)}</h1><div><p class="lede">${p.line}</p>${tryIt(p)}</div></header>` : ''}<figure class="hero"><div class="media${p.cover.ground ? ' wide' : p.cover.draw ? ' plain' : ''}" style="view-transition-name:p-${id}">${p.model === 'falls' ? '<div data-falls></div>' : p.model === 'strokes' ? '<div data-strokes></div>' : p.model ? '<div data-model></div>' : show({ ...p.cover, fit: p.cover.fit || p.heroFit }, p.alt, true)}</div>${p.heroCap ? `<figcaption>${p.heroCap}</figcaption>` : ''}</figure>
    ${made ? sheet : ''}${p.parts.map((s, i) => section(s, made ? '' : stages(p)[i], names[i])).join('')}
    </article><a class="next" href="#${next}"><span>${UI.nextProject}</span><strong>${PROJECTS[next].title}</strong></a>${foot()}`];
};

const workView = id => {
  const p = WORKS[id], list = listed().filter(r => WORKS[r.id]).map(r => r.id), next = list[(list.indexOf(id) + 1) % list.length];
  const lines = [[UI.year, p.year || p.when], ...p.facts, p.course && [UI.context, p.course]].filter(Boolean);
  return [`${backLink()}<h1>${p.title}</h1><p class="lede">${p.text}</p>
    ${facts(lines, p.links ? `<div class="links"><dt>${UI.links}</dt>${p.links.map(([t, u]) => `<dd><a href="${u}">${t}</a></dd>`).join('')}</div>` : '')}`,
  p.parts ? `<article class="${p.look}">${p.parts.map(s => section(s)).join('').replace('<figure', `<figure style="view-transition-name:p-${id}"`)}</article>
    <a class="next" href="#archive/${next}"><span>${UI.nextWork}</span><strong>${WORKS[next].title}</strong></a>${foot()}`
  : `<article class="${p.plan ? 'plan' : p.small ? 'work small' : 'work'}">${p.figs.map((f, i) => i ? figure(f) : figure(f).replace('<figure', `<figure style="view-transition-name:p-${id}"`)).join('')}</article>
    <a class="next" href="#archive/${next}"><span>${UI.nextWork}</span><strong>${WORKS[next].title}</strong></a>${foot()}`];
};

/* Gallery: rows of pictures at their own proportions, all in a row equally high; a click opens one large */
let shelf = '';
const onShelf = () => Object.keys(GALLERY).filter(id => !shelf || GALLERY[id].kind === shelf);
const wallHTML = () => onShelf().map(id => {
  const g = GALLERY[id], [w, h] = SIZES[g.img];
  return `<a href="#gallery/${id}" data-pic="${id}" style="--r:${(w / h).toFixed(4)}" aria-label="${UI.openPicture(g.title)}"><i class="slot"></i>${pic({ img: g.img }, g.alt)}</a>`;
}).join('');
const galleryView = () => [`<h1>${UI.gallery}</h1><p class="lede">${GALLERY_INTRO}</p>`,
  `<div class="filters" role="group" aria-label="${UI.filterGallery}">${SHELVES.map(([k, name]) => `<button type="button" data-shelf="${k}" aria-pressed="${k === shelf}">${name}<small>${Object.values(GALLERY).filter(g => !k || g.kind === k).length}</small></button>`).join('')}</div>
  <div class="wall">${wallHTML()}</div>${foot()}`];

const entry = ([when, what, where, text]) => `<li><span>${when}</span><div><h3>${what}</h3>${where ? `<p>${where}</p>` : ''}${text ? `<p class="soft">${text}</p>` : ''}</div></li>`;
const aboutView = () => [`<h1>${UI.hello}</h1><p class="lede">${HOME.hire}</p>
  <p class="contact"><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="${LINKEDIN}">LinkedIn</a><br><a href="${GITHUB}">GitHub</a></p>
  <p class="contact">${UI.resume}<br>${ABOUT.resumes.map(([t, u]) => `<a href="${u}">${t}</a>`).join('<br>')}</p>`,
  `<section class="about">${pic({ img: 'about' }, UI.portrait)}<div class="words"><p>${ABOUT.intro.join('</p><p>')}</p></div></section>
  <dl class="facts row3">${HOME.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <div class="cv">${ABOUT.lists.map(([h, items]) => `<section><h2>${h}</h2><ul>${items.map(entry).join('')}</ul></section>`).join('')}</div>${foot()}`];

/* ───────── Behaviour of a view ───────── */
const seen = new IntersectionObserver(list => {
  for (const { target: v, isIntersecting: on } of list) on && !still.matches ? v.play().catch(() => {}) : v.pause();
}, { threshold: .35 });

/* The one orange dot. It rests beside the current menu item and visits whatever is hovered. */
const spot = $('#spot'), ball = spot.firstElementChild;
let target, timer;
/* A menu word steps aside only for the dot itself, whatever brought it there */
const menu = [...document.querySelectorAll('[data-nav]')], lead = slot => menu.forEach(a => a.classList.toggle('led', a.contains(slot)));
const go = (slot, instant) => {
  target = slot; lead(slot);
  const b = slot.getBoundingClientRect();
  spot.classList.toggle('now', !!instant);
  spot.style.transform = `translateX(${b.left}px)`; ball.style.transform = `translateY(${b.top}px)`;
};
const rest = () => $('[data-nav][aria-current] .slot');
const place = () => target?.isConnected && go(target, true);
const visit = el => {
  if (!matchMedia('(hover: hover)').matches) return;
  const slot = $('.slot', el);
  el.addEventListener('pointerenter', () => { clearTimeout(timer); go(slot); });
  el.addEventListener('pointerleave', () => { clearTimeout(timer); timer = setTimeout(() => go(rest()), 260); });
};
document.querySelectorAll('[data-nav]').forEach(visit);
const wire = () => {
  seen.disconnect(); near.disconnect(); cue.disconnect(); line = []; begin.disconnect(); clearTimeout(timer);
  view.querySelectorAll('figure video').forEach(v => seen.observe(v));
  for (const d of view.querySelectorAll('[data-draw]')) {
    begin.observe(d);
    if (!d.matches('.again')) continue;
    d.addEventListener('click', () => sketch(d));
    d.addEventListener('keydown', e => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); sketch(d); });
  }
  wireCabinet();
  wireModel();
  wireChapters();
  if ($('[data-tap-board]', view)) import('./trap.js').then(m => m.wireTrap(view));
  wireBoard();
  if ($('[data-falls]', view)) import('./waterfall3d.js').then(m => m.falls($('[data-falls]', view), lang));
  if ($('[data-strokes]', view)) import('./strokes.js').then(m => m.wireStrokes($('[data-strokes]', view), lang));
  view.querySelectorAll('.paper').forEach(visit);
  if ($('[data-move]', view)) import('./realinker-move.js').then(m => m.wireMoves(view));
  if ($('[data-table]', view)) import('./rehab-table.js').then(m => m.wireTable($('[data-table]', view)));
  if ($('[data-pins]', view)) import('./pins.js').then(m => m.wirePins($('[data-pins]', view)));
  if ($('.sling .hold', view)) import('./firing.js').then(m => m.wireFiring(view));
  if ($('[data-ages]', view)) import('./ages.js').then(m => m.wireAges($('[data-ages]', view)));
  if ($('[data-survey]', view)) import('./survey.js').then(m => m.wireSurvey($('[data-survey]', view)));
  wireWindow($('[data-app]', view), UI.app, document.querySelectorAll('#site [data-run]'));
  wireSketches(view, UI.sketch, lang);
  wireRows();
  wireWall();
  for (const c of view.querySelectorAll('.card')) {
    visit(c);
    if ($('[data-live]', c)) wireLive(c);
    const v = $('video', c); if (!v) continue;
    const play = () => { if (!still.matches) v.play().catch(() => {}); };
    c.addEventListener('pointerenter', play); c.addEventListener('focus', play);
    c.addEventListener('pointerleave', () => v.pause()); c.addEventListener('blur', () => v.pause());
  }
};
/* The playable cabinet: its code is fetched on that page only, and closed when the visitor leaves */
let cabinet;
const wireCabinet = async () => {
  if (!cabinet && !$('[data-cabinet]', view)) return;
  cabinet ||= import('./fall.js').then(m => m.cabinet);
  const put = await cabinet, slot = $('[data-cabinet]', view);
  put(slot, slot && UI.cabinet);
};
/* Tap & Trap to play, the same way: see js/tapgame.js */
let table;
const wireBoard = async () => { if (!table && !$('[data-tap-game]', view)) return; table ||= import('./tapgame.js').then(m => m.put); (await table)($('[data-tap-game]', view)); };
/* The Reverse Slingshot at the top of its page, the same way: see js/vfc.js */
let model;
const wireModel = async () => {
  if (!model && !$('[data-model]', view)) return;
  model ||= import('./vfc.js').then(m => m.put);
  const put = await model, slot = $('[data-model]', view);
  put(slot, slot && UI.vfc);
};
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
/* Drawings that draw themselves. Putting the SVG in again starts it from the beginning. */
let drawings;
const loadDrawings = () => drawings ||= import('./costroke.js').then(m => m.default).catch(e => { console.warn('no drawing:', e); });
const sketch = async (box, name = box.dataset.draw) => { const d = await loadDrawings(); if (d && box.isConnected) box.innerHTML = d[name]; };
const begin = new IntersectionObserver(list => {
  for (const { target, isIntersecting: on } of list) if (on) { begin.unobserve(target); sketch(target); }
}, { threshold: .4 });
/* On hover the cover is drawn again, stroke by stroke */
const redraw = {
  load: loadDrawings,
  fire: async box => {
    let pen = $('.live', box); if (!pen) { pen = document.createElement('div'); pen.className = 'live'; pen.setAttribute('aria-hidden', 'true'); box.append(pen); }
    await sketch(pen, 'flower'); if (pen.innerHTML) box.classList.add('firing');
  },
  release: () => { for (const b of view.querySelectorAll('[data-live=redraw]')) b.classList.remove('firing'); },
};
/* A cover that moves: its 3D model is fetched when the card comes near, so the first hover answers at once.
   Without WebGL, or when motion is reduced, the still cover stays. */
let recoil;
const near = new IntersectionObserver(list => {
  for (const { target, isIntersecting: on } of list) if (on) { near.unobserve(target); if (!still.matches && matchMedia('(hover: hover)').matches) mover(target).load(); }
}, { rootMargin: '400px' });
const loadRecoil = () => recoil ||= import('./recoil.js').then(m => m.createRecoil()).catch(e => { console.warn('still cover:', e); });
const gun = { load: loadRecoil, fire: async box => (await loadRecoil())?.fire(box), release: () => recoil?.then(r => r?.release()) };
/* The piece on Tabletop OS's cover moves by itself */
let boardCode;
const loadTable = () => boardCode ||= import('./tabletop.js').catch(e => { console.warn('still cover:', e); });
const board = { load: loadTable, fire: async box => (await loadTable())?.fire(box), release: box => boardCode?.then(t => t?.release(box)) };
const own = (file, wait) => { let m; const get = () => m ||= import(file).catch(e => { console.warn('still cover:', e); }); return { load: get, mount: async box => (await get())?.mount?.(box), fire: async (box, hover) => (await get())?.fire(box, hover), release: box => m?.then(x => x?.release(box)) }; };
const MOVERS = { redraw, recoil: gun, table: board, stack: own('./stack-mark.js'), robocam: own('./robocam-cover.js') };
/* These covers move by themselves once, when they come into view, one after the other */
const LASTS = { table: 6400, stack: 1600, robocam: 3600 }, shown = new Set();
let line = [], turnTimer;
const cue = new IntersectionObserver(list => {
  for (const { target: c, isIntersecting: on } of list) { line = line.filter(x => x !== c); if (on) line.push(c); }
  if (!turnTimer) nextCue();
}, { threshold: .6 });
const nextCue = () => {
  clearTimeout(turnTimer); turnTimer = 0;
  line = line.filter(c => c.isConnected && !shown.has(c.hash)); if (!line.length) return;
  if (document.hidden) { turnTimer = setTimeout(nextCue, 300); return; }
  const c = line.shift(), box = $('[data-live]', c), m = mover(c);
  shown.add(c.hash);
  if (!c.matches(':hover')) m.load().then(() => { if (!c.matches(':hover')) m.fire(box); });
  turnTimer = setTimeout(() => { if (!c.matches(':hover') && box.isConnected) m.release(box); nextCue(); }, LASTS[box.dataset.live] + 300);
};
const mover = c => MOVERS[$('[data-live]', c).dataset.live];
const wireLive = c => {
  const box = $('[data-live]', c), m = mover(c); let over = false;
  const on = async () => { over = true; if (still.matches) return; await m.load(); if (over && box.isConnected) m.fire(box, true); };
  const off = () => { over = false; m.release(box); };
  c.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') on(); }); c.addEventListener('pointerleave', off);
  c.addEventListener('focus', () => { if (c.matches(':focus-visible')) on(); }); c.addEventListener('blur', off);
  near.observe(c);
  m.mount?.(box);
  if (!still.matches && box.dataset.live in LASTS) cue.observe(c);
};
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
view.addEventListener('click', e => {
  const b = e.target.closest('[data-kind]'); if (!b || b.dataset.kind === kind) return;
  kind = b.dataset.kind;
  for (const x of view.querySelectorAll('[data-kind]')) x.setAttribute('aria-pressed', x === b);
  $('.rows', view).innerHTML = rowsHTML(); clearTimeout(timer); go(rest()); wireRows();
});
view.addEventListener('click', e => {
  const b = e.target.closest('[data-shelf]'); if (!b || b.dataset.shelf === shelf) return;
  shelf = b.dataset.shelf;
  for (const x of view.querySelectorAll('[data-shelf]')) x.setAttribute('aria-pressed', x === b);
  $('.wall', view).innerHTML = wallHTML(); clearTimeout(timer); go(rest()); wireWall();
});
const wireWall = () => view.querySelectorAll('.wall a').forEach(visit);

/* The large picture, over the wall. Its address is #gallery/<id>, so Back closes it and a link can point to it. */
const viewer = $('#viewer');
const showPicture = id => {
  const g = GALLERY[id], list = onShelf(), i = list.indexOf(id);
  const line = [g.text, [g.year || g.when, g.course].filter(Boolean).join(lang === 'zh' ? '，' : ', '), g.team && `${UI.team}${lang === 'zh' ? '：' : ' '}${g.team}`].filter(Boolean);
  viewer.setAttribute('aria-label', g.title);
  viewer.innerHTML = `<figure>${pic({ img: g.img, own: g.own }, g.alt).replace('loading="lazy"', '')}<figcaption><h2>${g.title}</h2>${line.map(t => `<p>${t}</p>`).join('')}</figcaption></figure>
    <button type="button" data-do="close" aria-label="${UI.close}"><svg viewBox="0 0 24 24"><path d="M5 5L19 19M19 5L5 19"/></svg></button>
    <div class="turn"><button type="button" data-do="previous" aria-label="${UI.previous}"><svg viewBox="0 0 24 24"><path d="M15 4L7 12L15 20"/></svg></button><span>${i + 1} / ${list.length}</span><button type="button" data-do="next" aria-label="${UI.next}"><svg viewBox="0 0 24 24"><path d="M9 4L17 12L9 20"/></svg></button></div>`;
  if (!viewer.open) viewer.showModal();
};
let opened = false; // true when the picture was opened from the wall, so closing is one step back
const shut = () => { if (!route.at?.startsWith('gallery/')) return viewer.close(); if (!opened) return swap('gallery'); const at = route.at; history.back(); setTimeout(() => { if (route.at === at) swap('gallery'); }, 300); };
const swap = to => { try { history.replaceState(null, '', `#${to}`); route(); } catch { location.hash = to; } };
const turn = by => {
  const list = onShelf(), i = list.indexOf(route.at.split('/')[1]); if (i < 0) return;
  const back = document.activeElement?.dataset.do;
  swap(`gallery/${list[(i + by + list.length) % list.length]}`);
  $(`[data-do=${back || 'next'}]`, viewer)?.focus({ preventScroll: true });
};
viewer.addEventListener('cancel', e => { e.preventDefault(); shut(); });
viewer.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) b.dataset.do === 'close' ? shut() : turn(b.dataset.do === 'next' ? 1 : -1);
  else if (!e.target.closest('img,figcaption')) shut();
});
viewer.addEventListener('keydown', e => { if (e.key === 'ArrowRight') turn(1); else if (e.key === 'ArrowLeft') turn(-1); });
let x0 = null;
viewer.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
viewer.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) turn(d < 0 ? 1 : -1); }, { passive: true });

addEventListener('scroll', place, { passive: true, capture: true });
addEventListener('resize', place);
new ResizeObserver(() => place()).observe(view);
document.fonts?.ready.then(() => place());

/* ───────── Cover ───────── */
let cover;
/* The dot of the i leaves its place, plays with a word of the sentence, and flies back */
let talk;
const iDot = $('#i'), hop = $('#hop');
const iPoint = () => { const b = $('#idot').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
const hush = () => { talk?.end(); talk = null; hop.getAnimations().forEach(a => a.cancel()); iDot.classList.remove('away'); hop.style.display = ''; };
const speak = first => {
  hush();
  const line = $('.line', page); if (!line || still.matches || route.at !== '') return;
  let at = [0, 0];
  const put = ([x, y]) => `translate(${x}px,${y}px)`;
  talk = playSentence(line, {
    spot: iPoint,
    moveDot: (x, y) => { at = [x, y]; hop.getAnimations().forEach(a => a.cancel()); hop.style.setProperty('--d', `${$('#idot').offsetWidth}px`); hop.style.display = 'block'; hop.style.transform = put(at); iDot.classList.add('away'); },
    home: () => { const back = hop.animate({ transform: [put(at), put(iPoint())] }, { duration: 340, easing: 'cubic-bezier(.35,.1,.25,1)', fill: 'forwards' }); back.onfinish = () => { back.cancel(); iDot.classList.remove('away'); hop.style.display = ''; }; },
  });
  if (first) talk.intro();
};
const openCover = async replay => {
  cover ||= import('./cover.js').then(m => m.createCover({ rested: speak, moving: hush }));
  const c = await cover;
  if (route.at === '') replay ? c.play() : c.rest();
};
const closeCover = () => cover?.then(c => { if (route.at !== '') c.stop(); });
const dotPoint = () => { const b = $('#go svg').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
const circles = ([x, y]) => {
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20;
  return [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`];
};

/* The dot grows until it fills the screen, then the site opens from the same point. */
let run = 0;
const enter = async from => {
  const me = ++run, [a, b] = circles(from);
  page.style.display = 'flex'; flood.style.display = 'block'; site.style.clipPath = a;
  scrollTo(0, 0); place();
  const o = { duration: 520, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'both' };
  const waves = [...flood.children].map((e, i) => e.animate({ clipPath: [a, b] }, { ...o, delay: i * 70 }));
  const open = site.animate({ clipPath: [a, b] }, { ...o, delay: 340 });
  await open.finished.catch(() => {});
  if (me !== run) return;
  waves.forEach(w => w.cancel()); open.cancel(); finish();
};
/* Back to the cover: the site shrinks into the dot. */
const leave = async () => {
  const me = ++run;
  page.style.display = 'flex'; page.classList.remove('wait');
  const top = scrollY; await openCover(false);
  if (me !== run) return;
  const [x, y] = dotPoint(), [a, b] = circles([x, y]);
  const at = s => s.replace(/ (\S+)px\)$/, ` ${y + top}px)`);
  const shut = site.animate({ clipPath: [at(b), at(a)] }, { duration: 480, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'both' });
  await shut.finished.catch(() => {});
  if (me !== run) return;
  root.classList.remove('inside'); shut.cancel(); finish(); scrollTo(0, 0);
};
const finish = () => { page.style.display = flood.style.display = site.style.clipPath = ''; };

/* ───────── Routes: #projects #<tag> #archive #archive/<work> #gallery #gallery/<picture> #about #<project>; no hash = cover ───────── */
let filter = FILTERS[0];
const scrolls = {};
const route = async (first, again) => {
  const was = route.at; let id = decodeURIComponent(location.hash.slice(1));
  const [base, item] = id.split('/'), inArchive = base === 'archive', inGallery = base === 'gallery';
  // Installations that are only in the Archive link to it with that filter on
  if (id === 'archive-installation') { kind = 'installation'; try { history.replaceState(null, '', '#archive'); } catch {} id = 'archive'; if (route.at === id) route.at = ' '; }
  // Posters and illustrations used to be in the Archive
  else if (inArchive && GALLERY[item]) { try { history.replaceState(null, '', `#gallery/${item}`); } catch {} return route(first, again); }
  else if (inArchive && !WORKS[item] || inGallery && !GALLERY[item]) id = base;
  else if (id && !inArchive && !inGallery && id !== 'about' && !PROJECTS[id] && !FILTERS.some(f => f.id === id)) { try { history.replaceState(null, '', '#projects'); } catch {} id = 'projects'; }   // also the old #home
  if (!first && !again && id === was) return;
  route.at = id;
  // Between the wall and its pictures only the large picture changes
  if (inGallery && was?.startsWith('gallery') && !again) {
    const pic = id.split('/')[1]; document.title = `${pic ? GALLERY[pic].title : UI.gallery} | ${UI.name}`;
    if (pic) { if (was === 'gallery') opened = true; if (!onShelf().includes(pic)) shelf = ''; showPicture(pic); }
    else { viewer.close(); opened = false; $(`[data-pic="${was.split('/')[1]}"]`, view)?.focus({ preventScroll: true }); }
    return;
  }
  if (viewer.open) { viewer.close(); opened = false; }
  if (was) scrolls[was] = route.y;
  if (!id) {
    document.title = UI.name;
    if (again) return;
    delete root.dataset.paper;
    tabIcon();
    cabinet?.then(put => put()); model?.then(put => put()); wireWindow();
    if (first || still.matches) { root.classList.remove('inside'); finish(); openCover(first === true); } else leave();
    return;
  }
  const f = FILTERS.find(f => f.id === id), single = PROJECTS[id] || WORKS[item]; if (f) filter = f;
  if (f) from = f.id;
  else if (id === 'archive') { from = 'archive'; filter = FILTERS[0]; }
  else if (single && !from) from = inArchive || archived.includes(id) ? 'archive' : 'projects';
  const name = f ? f.tag ? UI.tagged(TAGS[f.tag].name) : UI.projects : id === 'archive' ? UI.archive : inArchive ? WORKS[item].title : inGallery ? GALLERY[item]?.title || UI.gallery : id === 'about' ? UI.about : PROJECTS[id].title.replace('’', "'");
  document.title = name ? `${name} | ${UI.name}` : UI.name;
  tabIcon(PROJECTS[id]?.icon);
  const draw = () => {
    [info.innerHTML, view.innerHTML] = f ? projectsView(f) : id === 'archive' ? archiveView() : inArchive ? workView(item) : inGallery ? galleryView() : id === 'about' ? aboutView() : projectView(id, filter);
    const here = id === 'archive' || inArchive || archived.includes(id) ? 'archive' : inGallery ? 'gallery' : id === 'about' ? id : 'projects';
    for (const a of document.querySelectorAll('[data-nav]')) a.dataset.nav === here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    root.classList.toggle('index', !!f);
    PROJECTS[id]?.paper ? root.dataset.paper = PROJECTS[id].paper : delete root.dataset.paper;
    wire();
    const back = again || !single && (PROJECTS[was] || was?.startsWith('archive/'));
    scrollTo(0, back ? scrolls[id] || 0 : 0);
    route.y = scrollY; go(rest(), true);
    if (inGallery && GALLERY[item]) showPicture(item);
  };
  if (first) { draw(); root.classList.add('inside'); place(); return; }
  if (!was) {
    const from = dotPoint(); root.classList.add('inside'); draw();
    if (still.matches) finish(); else await enter(from);
    closeCover();
  }
  else {
    run++; finish();
    if (document.startViewTransition && !still.matches) await document.startViewTransition(draw).updateCallbackDone.catch(() => {}); else draw();
  }
  if (route.at === id && !again) view.focus({ preventScroll: true });
};
addEventListener('scroll', () => { if (route.at) route.y = scrollY; }, { passive: true });
history.scrollRestoration = 'manual';
addEventListener('hashchange', () => route());

/* Ways in from the cover: the dot, scrolling down, swiping up, or Enter */
const goIn = () => { if (route.at === '') location.hash = 'projects'; };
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
  for (const a of document.querySelectorAll('[data-nav]')) $('span', a).innerHTML = UI[a.dataset.nav].replace(' me', '<i class="long"> me</i>'); // phones have room for “About” only
  $('.top nav').setAttribute('aria-label', UI.main);
  const logo = $('.logo'); logo.title = UI.back; logo.setAttribute('aria-label', `${UI.name}, ${UI.back}`);
  $('#box').setAttribute('aria-label', UI.replay);
  $('#h1').setAttribute('aria-label', UI.hiLabel);
  const words = $('#h1 > span'), i = $('#i'); words.replaceChildren('H', i, UI.hi); i.removeAttribute('style');
  hush(); $('#p').innerHTML = `${sentence(lang)}<span class="belief">${UI.cover}</span>`; $('#go span').textContent = UI.go; $('#go').setAttribute('aria-label', UI.goLabel);
  for (const s of langButton.children) s.classList.toggle('on', s.lang.startsWith(lang));
  langButton.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
  langButton.lang = lang === 'zh' ? 'en' : 'zh-CN';
};
langButton.addEventListener('click', async () => {
  lang = lang === 'zh' ? 'en' : 'zh'; keepLang(lang);
  ({ UI, TAGS, PROJECTS, WORKS, KINDS, PROJECT_ROWS, ARCHIVE_INTRO, GALLERY, SHELVES, GALLERY_INTRO, HOME, ABOUT } = TEXT[lang]); rows = listAll();
  label(); cover?.then(c => c.relabel());
  await route(false, true);
});

label();
route(true);
