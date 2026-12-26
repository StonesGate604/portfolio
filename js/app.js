import { FILTERS, TAGS, FEATURED, PROJECTS } from './projects.js';
import { WORKS, KINDS, PROJECT_ROWS, ARCHIVE_HOME, ARCHIVE_INTRO } from './archive.js';
import { EMAIL, GITHUB, HOME, ABOUT } from './about.js';
import SIZES from './sizes.js';

const $ = (s, el = document) => el.querySelector(s);
const root = document.documentElement, page = $('#page'), site = $('#site'), view = $('#view'), info = $('#info'), flood = $('#flood');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const img = n => `assets/img/${n}.webp`;
const tagText = p => p.tags.map(t => TAGS[t]).join(', ');

/* ───────── Views ───────── */
const pic = (m, alt = '', extra = '') => {
  const [w, h] = SIZES[m.img], cls = [m.fit && 'fit', extra].filter(Boolean).join(' ');
  return `<img src="${img(m.img)}" width="${w}" height="${h}" alt="${alt}"${cls ? ` class="${cls}"` : ''} ${m.pos ? ` style="object-position:${m.pos}"` : ''} loading="lazy" decoding="async">`;
};
const clip = (m, alt, controls) => {
  const [w, h] = SIZES[m.img];
  return `<video src="assets/video/${m.video}.mp4" poster="${img(m.img)}" width="${w}" height="${h}" muted loop playsinline preload="${controls ? 'metadata' : 'none'}"${controls ? ` aria-label="${alt}" controls` : ''}></video>`;
};
const show = (m, alt, controls) => m.video ? clip(m, alt, controls) : pic(m, alt);

/* Browser tab icon: a project can bring its own, every other page uses the site's.
   The link is replaced, because some browsers ignore a changed href. */
const tabIcon = (file = 'icon') => {
  const old = document.querySelector('link[rel=icon]'), href = `assets/${file}.svg`;
  if (old.getAttribute('href') === href) return;
  const link = old.cloneNode(); link.href = href; old.replaceWith(link);
};
/* Index cover: a cut-out on the plain page. The real picture fades in on hover. */
const media = (cut, real, alt, name = '') =>
  `<div class="media cut"${name ? ` style="view-transition-name:p-${name}"` : ''}>${pic({ img: cut }, alt)}<div class="second" aria-hidden="true">${show(real, '')}</div></div>`;
const projectMedia = id => { const p = PROJECTS[id]; return media(p.cut, p.second || p.cover, p.title, id); };
const workMedia = id => { const p = WORKS[id]; return media(p.cut, p.figs[0], p.title, id); };
const card = id => {
  const p = PROJECTS[id];
  return `<a class="card" href="#${id}">${projectMedia(id)}
    <div class="cap"><i class="slot"></i><h3>${p.title}</h3><p>${p.line}</p></div></a>`;
};
const thumb = (href, title, inside) => `<a class="card" href="#${href}">${inside}<div class="cap"><i class="slot"></i><h3>${title}</h3></div></a>`;
const workThumb = id => thumb(`archive/${id}`, WORKS[id].title, workMedia(id));
const group = (title, note, grid, items) => `<section class="group"><h2>${title}</h2>${note ? `<p class="soft">${note}</p>` : ''}<div class="grid ${grid}">${items.join('')}</div></section>`;
const facts = (list, more = '') => `<dl class="facts">${list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}${more}</dl>`;
const foot = `<footer class="foot"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${GITHUB}">GitHub</a><a href="#" data-cover>Replay the intro</a></footer>`;

/* The list the visitor came from, for the link at the top of a project or work */
let from;
const backLink = () => `<a class="back" href="#${from[0]}">← ${from[1]}</a>`;

/* Every view returns [left column, right column]. The left one stays in place while the right one scrolls. */
const all = [...FEATURED, ...Object.keys(PROJECTS).filter(id => !FEATURED.includes(id))];
const contact = `<div class="links"><dt>Contact</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd></div>`;
const homeView = () => [`<p class="who">${HOME.who}</p><h1 class="say">${HOME.statement}</h1>${facts(HOME.facts, contact)}`,
  group('Selected projects', '', 'two', FEATURED.map(card)) + `<p class="more"><a href="#projects">See all ${all.length} projects</a></p>`
  + group('From the archive', '', 'four', ARCHIVE_HOME.filter(id => WORKS[id]).map(workThumb)) + `<p class="more"><a href="#archive">View all ${rows.length} works</a></p>${foot}`];

const projectsView = f => [`<h1>Projects</h1><p class="lede">${HOME.who}</p>${facts([], contact)}`,
  `<nav class="filters" aria-label="Filter projects">${FILTERS.map(g =>
    `<a href="#${g.id}"${g === f ? ' aria-current="true"' : ''}>${g.name}<small>${(g.order || all).length}</small></a>`).join('')}</nav>
  <div class="grid two">${(f.order || all).map(card).join('')}</div>${foot}`];

/* Archive: projects and smaller works in one list, by year. Works without a certain year come last. */
const rows = [...all.map(id => ({ id, href: id, ...PROJECTS[id], ...PROJECT_ROWS[id] })), ...Object.entries(WORKS).map(([id, w]) => ({ id, href: `archive/${id}`, ...w }))]
  .map(r => ({ ...r, y: parseInt(r.year) || 0 })).sort((a, b) => b.y - a.y);
let kind = '';
const listed = () => rows.filter(r => !kind || r.kinds.includes(kind));
const rowsHTML = () => {
  const list = listed();
  return list.map((r, i) => `<li><a class="row${i && r.y === list[i - 1].y ? '' : ' first'}" href="#${r.href}" data-id="${r.id}"><span class="year">${r.y || 'Undated'}</span><span class="mini">${pic({ img: r.cut })}</span><strong><i class="slot"></i><span>${r.title}</span></strong><span class="type">${r.type}</span></a></li>`).join('');
};
const archiveView = () => [`<h1>Archive</h1><p class="lede">${ARCHIVE_INTRO}</p>`,
  `<div class="filters" role="group" aria-label="Filter the archive">${KINDS.map(([k, name]) => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${name}<small>${rows.filter(r => !k || r.kinds.includes(k)).length}</small></button>`).join('')}</div>
  <div class="archive"><ol class="rows">${rowsHTML()}</ol><div class="peek" aria-hidden="true"><img alt=""></div></div>${foot}`];

const figure = f => `<figure>${show(f, f.alt, true)}${f.cap ? `<figcaption>${f.cap}</figcaption>` : ''}</figure>`;
const projectView = (id, f) => {
  const p = PROJECTS[id], list = f.order?.includes(id) ? f.order : all;
  const next = list[(list.indexOf(id) + 1) % list.length];
  const rows = [p.year && ['Year', p.year], ['My role', p.role], p.team && ['With', p.team], ['Type', tagText(p)], ['Context', p.context], ['Status', p.status]].filter(Boolean);
  return [`${backLink()}
    <h1>${p.title}</h1><p class="lede">${p.line}</p>
    ${facts(rows, p.links ? `<div class="links"><dt>Links</dt>${p.links.map(([t, u]) => `<dd><a href="${u}">${t}</a></dd>`).join('')}</div>` : '')}`,
  `<article><figure class="hero"><div class="media" style="view-transition-name:p-${id}">${show({ ...p.cover, fit: p.cover.fit || p.heroFit }, p.alt, true)}</div>${p.heroCap ? `<figcaption>${p.heroCap}</figcaption>` : ''}</figure>
    ${p.parts.map(s => `<section class="part ${s.layout || ''}">${s.h ? `<div class="say"><h2>${s.h}</h2>${s.p.map(t => `<p>${t}</p>`).join('')}</div>` : ''}${(s.figs || []).map(figure).join('')}</section>`).join('')}
    </article><a class="next" href="#${next}"><span>Next project</span><strong>${PROJECTS[next].title}</strong></a>${foot}`];
};

const workView = id => {
  const p = WORKS[id], list = listed().filter(r => WORKS[r.id]).map(r => r.id), next = list[(list.indexOf(id) + 1) % list.length];
  const lines = [['Year', p.year || p.when], ...p.facts, p.course && ['Context', p.course]].filter(Boolean);
  return [`${backLink()}<h1>${p.title}</h1><p class="lede">${p.text}</p>
    ${facts(lines, p.links ? `<div class="links"><dt>Links</dt>${p.links.map(([t, u]) => `<dd><a href="${u}">${t}</a></dd>`).join('')}</div>` : '')}`,
  `<article class="work${p.small ? ' small' : ''}">${p.figs.map((f, i) => figure(f).replace('<figure>', i ? '<figure>' : `<figure style="view-transition-name:p-${id}">`)).join('')}</article>
    <a class="next" href="#archive/${next}"><span>Next in the archive</span><strong>${WORKS[next].title}</strong></a>${foot}`];
};

const entry = ([when, what, where, text]) => `<li><span>${when}</span><div><h3>${what}</h3>${where ? `<p>${where}</p>` : ''}${text ? `<p class="soft">${text}</p>` : ''}</div></li>`;
const aboutView = () => [`<h1>Hello, I am Zekai Wang.</h1>
  <p class="contact"><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="${GITHUB}">GitHub</a></p>
  <p class="contact">Résumé in Chinese (PDF)<br>${ABOUT.resumes.map(([t, u]) => `<a href="${u}">${t}</a>`).join('<br>')}</p>`,
  `<section class="about">${pic({ img: 'about' }, 'Portrait of Zekai Wang in a black bucket hat')}<div class="words"><p>${ABOUT.intro.join('</p><p>')}</p></div></section>
  <div class="cv">${ABOUT.lists.map(([h, items]) => `<section><h2>${h}</h2><ul>${items.map(entry).join('')}</ul></section>`).join('')}</div>${foot}`];

/* ───────── Behaviour of a view ───────── */
const seen = new IntersectionObserver(list => {
  for (const { target: v, isIntersecting: on } of list) on && !still.matches ? v.play().catch(() => {}) : v.pause();
}, { threshold: .35 });

/* The one orange dot. It rests beside the current menu item and visits whatever is hovered. */
const spot = $('#spot'), ball = spot.firstElementChild;
let target, timer;
const go = (slot, instant) => {
  target = slot;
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
  seen.disconnect(); clearTimeout(timer);
  view.querySelectorAll('figure video').forEach(v => seen.observe(v));
  wireRows();
  for (const c of view.querySelectorAll('.card')) {
    visit(c);
    const v = $('video', c); if (!v) continue;
    const play = () => { if (!still.matches) v.play().catch(() => {}); };
    c.addEventListener('pointerenter', play); c.addEventListener('focus', play);
    c.addEventListener('pointerleave', () => v.pause()); c.addEventListener('blur', () => v.pause());
  }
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
addEventListener('scroll', place, { passive: true, capture: true });
addEventListener('resize', place);
new ResizeObserver(() => place()).observe(view);
document.fonts?.ready.then(() => place());

/* ───────── Cover ───────── */
let cover;
const openCover = async replay => {
  cover ||= import('./cover.js').then(m => m.createCover());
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

/* ───────── Routes: #home #projects #uiux #industrial #installation #archive #archive/<work> #about #<project>; no hash = cover ───────── */
let filter = FILTERS[0];
const scrolls = {};
const route = async first => {
  const was = route.at; let id = decodeURIComponent(location.hash.slice(1));
  const [base, item] = id.split('/'), inArchive = base === 'archive';
  if (inArchive && !WORKS[item]) id = base;
  else if (id && !inArchive && id !== 'about' && id !== 'home' && !PROJECTS[id] && !FILTERS.some(f => f.id === id)) id = 'home';
  if (!first && id === was) return;
  route.at = id;
  if (was) scrolls[was] = route.y;
  if (!id) {
    document.title = 'Zekai Wang';
    tabIcon();
    if (first || still.matches) { root.classList.remove('inside'); finish(); openCover(first === true); } else leave();
    return;
  }
  const f = FILTERS.find(f => f.id === id), single = PROJECTS[id] || WORKS[item]; if (f) filter = f;
  if (f) from = [f.id, f.order ? f.name : 'All projects'];
  else if (id === 'home') { from = ['home', 'Home']; filter = FILTERS[0]; }
  else if (id === 'archive') { from = ['archive', 'Archive']; filter = FILTERS[0]; }
  else if (single && !from) from = inArchive ? ['archive', 'Archive'] : ['projects', 'All projects'];
  const name = id === 'home' ? '' : f ? f.order ? `${f.name} projects` : 'Projects' : inArchive ? WORKS[item]?.title || 'Archive' : id === 'about' ? 'About' : PROJECTS[id].title.replace('’', "'");
  document.title = name ? `${name} | Zekai Wang` : 'Zekai Wang';
  tabIcon(PROJECTS[id]?.icon);
  const draw = () => {
    [info.innerHTML, view.innerHTML] = id === 'home' ? homeView() : f ? projectsView(f) : inArchive ? (WORKS[item] ? workView(item) : archiveView()) : id === 'about' ? aboutView() : projectView(id, filter);
    const here = inArchive ? 'archive' : id === 'about' || id === 'home' ? id : 'projects';
    for (const a of document.querySelectorAll('[data-nav]')) a.dataset.nav === here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    wire();
    const back = !single && (PROJECTS[was] || was?.startsWith('archive/'));
    scrollTo(0, back ? scrolls[id] || 0 : 0);
    route.y = scrollY; go(rest(), true);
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
  if (route.at === id) view.focus({ preventScroll: true });
};
addEventListener('scroll', () => { if (route.at) route.y = scrollY; }, { passive: true });
history.scrollRestoration = 'manual';
addEventListener('hashchange', () => route());

/* Ways in from the cover: the dot, scrolling down, swiping up, or Enter */
const goIn = () => { if (route.at === '') location.hash = 'home'; };
const atEnd = () => page.scrollTop + page.clientHeight >= page.scrollHeight - 2;
$('#go').addEventListener('click', goIn);
page.addEventListener('wheel', e => { if (e.deltaY > 12 && atEnd()) goIn(); }, { passive: true });
let y0 = 0;
page.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
page.addEventListener('touchend', e => { if (y0 - e.changedTouches[0].clientY > 60 && atEnd()) goIn(); }, { passive: true });
addEventListener('keydown', e => { if (e.key === 'Enter' && document.activeElement === document.body) goIn(); });
site.addEventListener('click', e => { if (!e.target.closest('[data-cover]')) return; e.preventDefault(); try { history.pushState(null, '', location.pathname + location.search); } catch { location.hash = ''; } route(); });
addEventListener('popstate', () => route());

route(true);
