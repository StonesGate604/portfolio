/* Things that move on a page: covers of cards, and drawings that draw themselves */
import { $, still, view } from './dom.js';

/* Drawings that draw themselves. Putting the SVG in again starts it from the beginning. */
let drawings;
const loadDrawings = () => drawings ||= import('./costroke.js').then(m => m.default).catch(e => { console.warn('no drawing:', e); });
const sketch = async (box, name = box.dataset.draw) => { const d = await loadDrawings(); if (d && box.isConnected) box.innerHTML = d[name]; };
const begin = new IntersectionObserver(list => {
  for (const { target, isIntersecting: on } of list) if (on) { begin.unobserve(target); sketch(target); }
}, { threshold: .4 });
export const wireDrawings = () => {
  for (const d of view.querySelectorAll('[data-draw]')) {
    begin.observe(d);
    if (!d.matches('.again')) continue;
    d.addEventListener('click', () => sketch(d));
    d.addEventListener('keydown', e => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); sketch(d); });
  }
};

/* Covers that move. Each has load, fire and release; mount, if there is one, readies the cover before it moves.
   The code is fetched when the card comes near, so the first hover answers at once.
   Without WebGL, or when motion is reduced, the still cover stays. */
const mover = open => {
  let code;
  const load = () => code ||= open().catch(e => { console.warn('still cover:', e); });
  return {
    load,
    fire: async (box, hover) => (await load())?.fire(box, hover),
    release: box => code?.then(m => m?.release(box)),
  };
};
/* On hover the cover is drawn again, stroke by stroke */
const redraw = {
  load: loadDrawings,
  fire: async box => {
    let pen = $('.live', box);
    if (!pen) { pen = document.createElement('div'); pen.className = 'live'; pen.setAttribute('aria-hidden', 'true'); box.append(pen); }
    await sketch(pen, 'flower'); if (pen.innerHTML) box.classList.add('firing');
  },
  release: () => { for (const b of view.querySelectorAll('[data-live=redraw]')) b.classList.remove('firing'); },
};
const robocam = mover(() => import('./robocam-cover.js'));
const MOVERS = {
  redraw,
  recoil: mover(() => import('./recoil.js').then(m => m.createRecoil())),
  table: mover(() => import('./tabletop.js')),
  stack: mover(() => import('./stack-mark.js')),
  robocam: { ...robocam, mount: async box => (await robocam.load())?.mount(box) },
};
const moverOf = c => MOVERS[$('[data-live]', c).dataset.live];
const near = new IntersectionObserver(list => {
  for (const { target, isIntersecting: on } of list) if (on) { near.unobserve(target); if (!still.matches && matchMedia('(hover: hover)').matches) moverOf(target).load(); }
}, { rootMargin: '400px' });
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
  const c = line.shift(), box = $('[data-live]', c), m = moverOf(c);
  shown.add(c.hash);
  if (!c.matches(':hover')) m.load().then(() => { if (!c.matches(':hover')) m.fire(box); });
  turnTimer = setTimeout(() => { if (!c.matches(':hover') && box.isConnected) m.release(box); nextCue(); }, LASTS[box.dataset.live] + 300);
};
export const wireLive = c => {
  const box = $('[data-live]', c), m = moverOf(c); let over = false;
  const on = async () => { over = true; if (still.matches) return; await m.load(); if (over && box.isConnected) m.fire(box, true); };
  const off = () => { over = false; m.release(box); };
  c.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') on(); }); c.addEventListener('pointerleave', off);
  c.addEventListener('focus', () => { if (c.matches(':focus-visible')) on(); }); c.addEventListener('blur', off);
  near.observe(c);
  m.mount?.(box);
  if (!still.matches && box.dataset.live in LASTS) cue.observe(c);
};

/* Before a new page is wired, the old one is let go */
export const stopMotion = () => { near.disconnect(); cue.disconnect(); begin.disconnect(); line = []; };
