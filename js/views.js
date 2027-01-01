/* The markup of every page, from the texts and lists in the data files. Nothing here listens to the visitor: that is in app.js. */
import { SHOWN } from './projects.js';
import { EMAIL, GITHUB, LINKEDIN } from './about.js';
import { lang, UI, TAGS, PROJECTS, WORKS, KINDS, PROJECT_ROWS, ARCHIVE_INTRO, GALLERY, SHELVES, GALLERY_INTRO, HOME, ABOUT } from './lang.js';
import { diagram } from './diagrams.js';
import SIZES from './sizes.js';

/* What the visitor chose: the filters of the Archive and the Gallery, and the list a project or work was opened from */
export const chosen = { kind: '', shelf: '', from: '' };

const img = n => `assets/img/${n}.webp`;
export const pic = (m, alt = '', extra = '') => {
  const [w, h] = SIZES[m.img], cls = [m.fit && 'fit', m.own && 'own', extra].filter(Boolean).join(' ');
  return `<img src="${img(m.img)}" width="${w}" height="${h}" alt="${alt}"${cls ? ` class="${cls}"` : ''} ${m.pos ? ` style="object-position:${m.pos}"` : ''} loading="lazy" decoding="async">`;
};
const clip = (m, alt, controls) => {
  const [w, h] = SIZES[m.img];
  return `<video src="assets/video/${m.video}.mp4" poster="${img(m.img)}" width="${w}" height="${h}" muted loop playsinline preload="${controls ? 'metadata' : 'none'}"${m.ground ? ` style="object-fit:contain;background:${m.ground}"` : ''}${controls ? ` aria-label="${alt}" ${m.bare ? 'role="img"' : 'controls'}` : ''}></video>`;
};
/* A drawing that draws itself when it comes into view; a click draws it again */
const drawn = (m, alt) => `<div class="draw${m.loop ? '' : ' again'}" data-draw="${m.draw}" ${m.loop ? 'role="img"' : 'role="button" tabindex="0"'} aria-label="${alt}"></div>`;
/* A web prototype that runs in the page, see js/window.js. Where it cannot run (phones), its recording plays instead, if it has one. */
const windowed = a => `<div class="app" data-app="${a.url}"${a.title ? ` data-title="${a.title}"` : ''}><div class="screen">${pic({ img: a.img }, a.alt)}${a.video ? clip({ video: a.video, img: a.video, bare: true }, a.alt, true).replace('preload="metadata"', 'preload="none"') : ''}<button type="button" class="start">${UI.app.start}</button></div>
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
/* What fills a figure. `controls` is false for the picture under a card, which only shows and never runs. */
const show = (m, alt, controls) =>
  m.quote ? said(m)
  : m.decide ? pairs(m.decide, 'decide', alt)
  : m.notes ? pairs(m.notes, 'notes-row', alt)
  : m.folds ? folds(m)
  : m.slots ? slots(m)
  : m.more ? more(m)
  : m.steps ? steps(m)
  : m.run && controls ? running(m)
  : m.diagram ? `<div class="diagram" role="group" aria-label="${alt}">${diagram(m.diagram, lang)}</div>`
  : m.code ? listing(m)
  : m.cabinet ? '<div data-cabinet></div>'
  : m.draw && controls ? drawn(m, alt)
  : m.video ? clip(m, alt, controls)
  : pic(m, alt);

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

const backLink = () => {
  const { from } = chosen;
  return `<a class="back" href="#${from}">← ${from === 'archive' ? UI.archive : from === 'projects' ? UI.allProjects : TAGS[from].name}</a>`;
};

/* Every view returns [left column, right column]. The left one stays in place while the right one scrolls. */
export const archived = Object.keys(PROJECTS).filter(id => !SHOWN.includes(id));
/* The buttons on the Projects page: all, then one for each tag in use */
export const FILTERS = [{ id: 'projects', list: SHOWN }, ...Object.entries(TAGS).map(([id, { lead, list }]) =>
  ({ id, tag: id, list: list || SHOWN.filter(p => PROJECTS[p].tags.includes(id)).sort((a, b) => (b === lead) - (a === lead)) })).filter(f => f.list.length)];
const contact = resume => `<div class="links"><dt>${UI.contact}</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="${LINKEDIN}">LinkedIn</a>${resume ? `<br><a href="#about">${UI.resume}</a>` : ''}</dd></div>`;
/* The buttons: the main ones, and the tag a link led to when it is not one of them */
export const projectsView = f => [`<h1>${HOME.name}</h1><p class="who">${HOME.who}</p><p class="lede">${HOME.statement}</p><p class="lede hire">${HOME.hire}</p><p class="making">${UI.ongoingNote}</p>${facts([], contact(true))}`,
  `<nav class="filters bar" aria-label="${UI.filterProjects}">${FILTERS.filter(g => !g.tag || TAGS[g.tag].main || g === f).map(g =>
    `<a href="#${g.id}"${g === f ? ' aria-current="true"' : ''}>${g.tag ? TAGS[g.tag].name : KINDS[0][1]}<small>${g.list.length}</small></a>`).join('')}</nav>
  <div class="grid two works">${f.list.map(id => card(id, f.tag)).join('')}</div>${foot()}`];

/* Archive: projects and smaller works in one list, by year. Works without a certain year come last. */
const rows = () => [...[...SHOWN, ...archived].map(id => ({ id, href: id, ...PROJECTS[id], ...PROJECT_ROWS[id] })), ...Object.entries(WORKS).map(([id, w]) => ({ id, href: `archive/${id}`, ...w }))]
  .map(r => ({ ...r, y: parseInt(r.year) || 0 })).sort((a, b) => b.y - a.y);
const listed = (kind = chosen.kind) => rows().filter(r => !kind || r.kinds.includes(kind));
export const rowsHTML = () => {
  const list = listed();
  return list.map((r, i) => `<li><a class="row${i && r.y === list[i - 1].y ? '' : ' first'}" href="#${r.href}" data-id="${r.id}"><span class="year">${r.y || UI.undated}</span><span class="mini">${pic({ img: r.cut })}</span><strong><i class="slot"></i><span>${r.title}${ongoing(r)}</span></strong><span class="type">${r.type}</span></a></li>`).join('');
};
export const archiveView = () => [`<h1>${UI.archive}</h1><p class="lede">${ARCHIVE_INTRO}</p>`,
  `<div class="filters bar" role="group" aria-label="${UI.filterArchive}">${KINDS.map(([k, name]) => `<button type="button" data-kind="${k}" aria-pressed="${k === chosen.kind}">${name}<small>${listed(k).length}</small></button>`).join('')}</div>
  <div class="archive"><ol class="rows">${rowsHTML()}</ol><div class="peek" aria-hidden="true"><img alt=""></div></div>${foot()}`];

const figure = f => `<figure${f.at ? ` class="${f.at}"` : ''}>${f.label ? `<p class="label">${f.label}</p>` : ''}${show(f, f.alt, true)}${f.cap ? `<figcaption>${f.cap}</figcaption>` : ''}</figure>`;
/* One part of a long page: its title and words, then its pictures */
const section = (s, stage, tag) => `<section class="part ${s.layout || ''}${s.sub ? ' sub' : ''}"${stage ? ` data-stage="${stage}"` : ''}>${tag ? `<p class="tag">${tag}</p>` : ''}${s.h ? `<div class="say"><h${s.sub ? 3 : 2}>${s.h}</h${s.sub ? 3 : 2}>${s.p.map(t => `<p>${t}</p>`).join('')}</div>` : ''}${s.app ? windowed(s.app) : ''}${(s.figs || []).map(figure).join('')}</section>`;
/* A name in the list beside a long page. A list of names is a stage of the process, then the parts in it; they show while that stage is being read. */
const chapter = c => Array.isArray(c) ? `<div class="phase"><button type="button" class="phase-name">${c[0]}</button>${c.length > 1 ? `<div>${c.slice(1).map(t => `<button type="button" data-part>${t}</button>`).join('')}</div>` : ''}</div>` : `<button type="button" data-part>${c}</button>`;
/* The stage each part opens, if it opens one */
const stages = p => (p.chapters || []).flatMap(c => Array.isArray(c) ? [c[0], ...c.slice(2).map(() => '')] : ['']);
const tryIt = p => p.demo ? `<p class="demo"><a href="${p.demo.url}" target="_blank" rel="noopener" data-run>${p.demo.label}</a><small class="away">${p.demo.note}</small><small class="here">${p.demo.here}</small></p>` : '';
export const projectView = (id, f) => {
  const p = PROJECTS[id], made = p.look?.split(' ').includes('case'), list = f.list.includes(id) ? f.list : SHOWN.includes(id) ? SHOWN : archived;
  const next = list[(list.indexOf(id) + 1) % list.length];
  const rows = [p.year && !p.when && [UI.year, p.year], [UI.role, p.role], p.team && [UI.team, p.team], [UI.tags, `<span class="tags">${p.tags.map(t => `<a href="#${t === 'installation' && !SHOWN.includes(id) ? 'archive-' : ''}${t}">${TAGS[t].name}</a>`).join('')}</span>`], p.context && [UI.context, p.context], p.when && [UI.when, p.when], p.tools && [UI.tools, p.tools], [UI.status, p.status]].filter(Boolean);
  const sheet = facts(rows, p.links ? `<div class="links"><dt>${UI.links}</dt>${p.links.map(([t, u]) => `<dd><a href="${u}">${t}</a></dd>`).join('')}</div>` : '');
  /* Every project opens the same way: its name and what it is, the first picture, the facts. The list beside it names its parts.
     A page without a layout of its own (`look`) is set on the same columns by `plain`, and a part without a title belongs to the one before it. */
  let main = 0; const names = p.parts.map(s => made && !s.sub ? p.chapters[main++] : ''), parts = p.look ? p.parts : p.parts.map(s => s.h ? s : { ...s, sub: true });
  return [`${backLink()}<p class="name">${p.title}</p>${p.chapters ? `<nav class="chapters" aria-label="${UI.chapters}">${p.chapters.map(chapter).join('')}</nav>` : ''}`,
  `<article class="project ${p.look || 'plain'}"><header class="open"><h1>${p.title}${ongoing(p)}</h1><div><p class="lede">${p.line}</p>${tryIt(p)}</div></header><figure class="hero"><div class="media${p.cover.ground ? ' wide' : ''}" style="view-transition-name:p-${id}">${p.model === 'falls' ? '<div data-falls></div>' : p.model === 'strokes' ? '<div data-strokes></div>' : p.model ? '<div data-model></div>' : show({ ...p.cover, fit: p.cover.fit || p.heroFit }, p.alt, true)}</div>${p.heroCap ? `<figcaption>${p.heroCap}</figcaption>` : ''}</figure>
    ${sheet}${parts.map((s, i) => section(s, made ? '' : stages(p)[i], names[i])).join('')}
    </article><a class="next" href="#${next}"><span>${UI.nextProject}</span><strong>${PROJECTS[next].title}</strong></a>${foot()}`];
};

export const workView = id => {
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
export const onShelf = (shelf = chosen.shelf) => Object.keys(GALLERY).filter(id => !shelf || GALLERY[id].kind === shelf);
export const wallHTML = () => onShelf().map(id => {
  const g = GALLERY[id], [w, h] = SIZES[g.img];
  return `<a href="#gallery/${id}" data-pic="${id}" style="--r:${(w / h).toFixed(4)}" aria-label="${UI.openPicture(g.title)}"><i class="slot"></i>${pic({ img: g.img }, g.alt)}</a>`;
}).join('');
export const galleryView = () => [`<h1>${UI.gallery}</h1><p class="lede">${GALLERY_INTRO}</p>`,
  `<div class="filters bar" role="group" aria-label="${UI.filterGallery}">${SHELVES.map(([k, name]) => `<button type="button" data-shelf="${k}" aria-pressed="${k === chosen.shelf}">${name}<small>${onShelf(k).length}</small></button>`).join('')}</div>
  <div class="wall">${wallHTML()}</div>${foot()}`];

const entry = ([when, what, where, text]) => `<li><span>${when}</span><div><h3>${what}</h3>${where ? `<p>${where}</p>` : ''}${text ? `<p class="soft">${text}</p>` : ''}</div></li>`;
export const aboutView = () => [`<h1>${UI.hello}</h1><p class="lede">${HOME.hire}</p>
  <p class="contact"><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="${LINKEDIN}">LinkedIn</a><br><a href="${GITHUB}">GitHub</a></p>
  <p class="contact">${UI.resume}<br>${ABOUT.resumes.map(([t, u]) => `<a href="${u}">${t}</a>`).join('<br>')}</p>`,
  `<section class="about">${pic({ img: 'about' }, UI.portrait)}<div class="words"><p>${ABOUT.intro.join('</p><p>')}</p></div></section>
  <dl class="facts row3">${HOME.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <div class="cv">${ABOUT.lists.map(([h, items]) => `<section><h2>${h}</h2><ul>${items.map(entry).join('')}</ul></section>`).join('')}</div>${foot()}`];
