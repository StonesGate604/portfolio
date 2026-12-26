import { FILTERS, TAGS, FEATURED, HOME_PROJECTS, PROJECTS } from './projects.js';
import { EMAIL, GITHUB, HOME, ABOUT } from './about.js';
import SIZES from './sizes.js';

const $ = (s, el = document) => el.querySelector(s);
const root = document.documentElement, page = $('#page'), site = $('#site'), view = $('#view'), flood = $('#flood');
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
  return `<video src="assets/video/${m.video}.mp4" poster="${img(m.img)}" width="${w}" height="${h}" muted loop playsinline preload="metadata" aria-label="${alt}"${controls ? ' controls' : ''}></video>`;
};
const show = (m, alt, controls) => m.video ? clip(m, alt, controls) : pic(m, alt);

const card = (id, size) => {
  const p = PROJECTS[id];
  return `<a class="card ${size}" href="#${id}">
    <div class="media" style="view-transition-name:p-${id}">${show(p.cover, p.alt)}${p.second ? pic(p.second, '', 'second') : ''}</div>
    <div class="cap"><i class="slot"></i><h2>${p.title}</h2><span class="tags">${tagText(p)}</span><p>${p.line}</p></div></a>`;
};
// One wide card, then 7+5, then 5+7, and again. A card left alone goes wide.
const cards = ids => {
  const sizes = ['', 'w7', 'w5', 'w5', 'w7'];
  return ids.map((id, i) => { const k = i % 5, last = i === ids.length - 1; return card(id, last && k % 2 ? '' : sizes[k]); }).join('');
};
const row = id => {
  const p = PROJECTS[id], m = p.cover;
  return `<a class="row" href="#${id}"><i class="slot"></i>${pic(m)}<h3>${p.title}</h3><span>${p.line}</span><em>${tagText(p)}</em></a>`;
};
const foot = `<footer class="foot"><p>I like to make things that move, glow, or respond.</p>
  <div><a href="mailto:${EMAIL}">${EMAIL}</a><a href="#about">About me</a><a href="${GITHUB}">GitHub</a><a href="#" data-cover>Replay the intro</a></div></footer>`;

const workView = f => {
  const ids = f.order || FEATURED, rest = f.order ? [] : Object.keys(PROJECTS).filter(id => !FEATURED.includes(id));
  const count = g => g.order ? g.order.length : Object.keys(PROJECTS).length;
  return `<section class="work"><h1 hidden>Projects</h1>
    <nav class="filters" aria-label="Filter projects">${FILTERS.map(g =>
      `<a href="#${g.id}"${g === f ? ' aria-current="true"' : ''}><i class="slot"></i>${g.name}<small>${count(g)}</small></a>`).join('')}</nav>
    <div class="grid">${cards(ids)}</div>
    ${rest.length ? `<section class="more"><h2>More projects</h2>${rest.map(row).join('')}</section><div class="peek" aria-hidden="true"></div>` : ''}
    <div class="spot now" aria-hidden="true"><b></b></div></section>${foot}`;
};

const START = { id: 'home', name: 'Home' };
const homeView = () => `<section class="work home">
    <div class="hello"><div><p>${HOME.who}</p><h1>${HOME.statement.replace(/(\S+)$/, '<span>$1<i class="slot rest"></i></span>')}</h1></div>
      ${pic({ img: 'about' }, 'Portrait of Zekai Wang in a black bucket hat')}</div>
    <dl class="facts">${HOME.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
      <div class="links"><dt>Contact</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd><dd><a href="#about">More about me</a></dd></div></dl>
    <h2>Selected work</h2>
    <div class="grid">${cards(HOME_PROJECTS)}</div>
    <nav class="kinds" aria-label="All projects">${FILTERS.map(g =>
      `<a class="kind" href="#${g.id}"><i class="slot"></i><strong>${g.order ? g.name : 'All projects'}</strong><span>${g.about || ''}</span><small>${(g.order || Object.keys(PROJECTS)).length}</small></a>`).join('')}</nav>
    <div class="spot now" aria-hidden="true"><b></b></div></section>${foot}`;

const figure = f => `<figure>${show(f, f.alt, true)}${f.cap ? `<figcaption>${f.cap}</figcaption>` : ''}</figure>`;
const projectView = (id, f) => {
  const p = PROJECTS[id], list = f.order?.includes(id) ? f.order : [...FEATURED, ...Object.keys(PROJECTS).filter(x => !FEATURED.includes(x))];
  const next = list[(list.indexOf(id) + 1) % list.length];
  const facts = [p.year && ['Year', p.year], ['My role', p.role], p.team && ['With', p.team], ['Context', p.context], ['Status', p.status]].filter(Boolean);
  return `<article class="project"><a class="back" href="#${f.id}">← ${f.order || f === START ? f.name : 'All projects'}</a>
    <h1>${p.title}</h1><p class="lede">${p.line}</p>
    <figure class="hero"><div class="media" style="view-transition-name:p-${id}">${show({ ...p.cover, fit: p.cover.fit || p.heroFit }, p.alt, true)}</div>${p.heroCap ? `<figcaption>${p.heroCap}</figcaption>` : ''}</figure>
    <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
      ${p.links ? `<div class="links"><dt>Links</dt>${p.links.map(([t, u]) => `<dd><a href="${u}">${t}</a></dd>`).join('')}</div>` : ''}</dl>
    ${p.parts.map(s => `<section class="part ${s.layout || ''}">${s.h ? `<div class="say"><h2>${s.h}</h2>${s.p.map(t => `<p>${t}</p>`).join('')}</div>` : ''}${(s.figs || []).map(figure).join('')}</section>`).join('')}
    </article><a class="next" href="#${next}"><span>Next project</span><strong>${PROJECTS[next].title}</strong></a>`;
};

const entry = ([when, what, where, text]) => `<li><span>${when}</span><div><h3>${what}</h3>${where ? `<p>${where}</p>` : ''}${text ? `<p class="soft">${text}</p>` : ''}</div></li>`;
const aboutView = () => `<section class="about"><h1>Hello, I am Zekai Wang.</h1>
  <div class="words"><p>${ABOUT.intro.join('</p><p>')}</p>
    <p class="contact"><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="${GITHUB}">GitHub</a></p>
    <p class="contact">Résumé in Chinese (PDF)<br>${ABOUT.resumes.map(([t, u]) => `<a href="${u}">${t}</a>`).join('<br>')}</p></div>
  ${pic({ img: 'about' }, 'Portrait of Zekai Wang in a black bucket hat')}</section>
  <div class="cv">${ABOUT.lists.map(([h, items]) => `<section><h2>${h}</h2><ul>${items.map(entry).join('')}</ul></section>`).join('')}</div>${foot}`;

/* ───────── Behaviour of a view ───────── */
const seen = new IntersectionObserver(list => {
  for (const { target: v, isIntersecting: on } of list) on && !still.matches ? v.play().catch(() => {}) : v.pause();
}, { threshold: .35 });

let place = () => {};
const wire = () => {
  seen.disconnect();
  view.querySelectorAll('video').forEach(v => seen.observe(v));
  place = () => {};
  const spot = $('.spot', view); if (!spot) return;
  const work = $('.work', view), ball = spot.firstElementChild, peek = $('.peek', view), home = $('.filters [aria-current] .slot, .rest', view);
  let target = home, timer;
  const go = (slot, instant) => {
    target = slot;
    const a = work.getBoundingClientRect(), b = slot.getBoundingClientRect();
    spot.classList.toggle('now', !!instant);
    spot.style.transform = `translateX(${b.left - a.left}px)`; ball.style.transform = `translateY(${b.top - a.top}px)`;
  };
  place = () => go(target, true);
  place();
  if (matchMedia('(hover: hover)').matches) for (const el of view.querySelectorAll('.card, .row, .kind')) {
    const slot = $('.slot', el);
    const on = () => { clearTimeout(timer); go(slot); if (peek && el.matches('.row')) { peek.innerHTML = $('img', el).outerHTML.replace('loading="lazy"', ''); peek.classList.add('on'); } };
    const off = () => { clearTimeout(timer); timer = setTimeout(() => go(home), 260); peek?.classList.remove('on'); };
    el.addEventListener('pointerenter', on); el.addEventListener('pointerleave', off);
    if (peek && el.matches('.row')) el.addEventListener('pointermove', e => {
      const w = peek.offsetWidth, h = peek.offsetHeight;
      peek.style.transform = `translate(${Math.min(innerWidth - w - 16, e.clientX + 28)}px,${Math.max(16, Math.min(innerHeight - h - 16, e.clientY - h / 2))}px)`;
    });
  }
};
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

/* ───────── Routes: #home #work #uiux #industrial #installation #about #<project>; no hash = cover ───────── */
let filter = FILTERS[0];
const scrolls = {};
const route = async first => {
  const was = route.at; let id = decodeURIComponent(location.hash.slice(1));
  if (id && id !== 'about' && id !== 'home' && !PROJECTS[id] && !FILTERS.some(f => f.id === id)) id = 'home';
  if (!first && id === was) return;
  route.at = id;
  if (was) scrolls[was] = route.y;
  if (!id) {
    document.title = 'Zekai Wang';
    if (first || still.matches) { root.classList.remove('inside'); finish(); openCover(first === true); } else leave();
    return;
  }
  const f = FILTERS.find(f => f.id === id); if (f) filter = f; else if (id === 'home') filter = START;
  document.title = id === 'home' ? 'Zekai Wang' : `${f ? (f.order ? f.name + ' projects' : 'Projects') : id === 'about' ? 'About' : PROJECTS[id].title.replace('’', "'")} | Zekai Wang`;
  const draw = () => {
    view.innerHTML = f ? workView(f) : id === 'home' ? homeView() : id === 'about' ? aboutView() : projectView(id, filter);
    for (const a of document.querySelectorAll('[data-nav]')) a.dataset.nav === (id === 'about' || id === 'home' ? id : 'work') ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    wire();
    const fromProject = (f || id === 'home') && PROJECTS[was];
    scrollTo(0, fromProject ? scrolls[id] || 0 : 0); route.y = scrollY; place();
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
