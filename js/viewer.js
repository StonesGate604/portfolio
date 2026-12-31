import { $ } from './dom.js';
import { lang, UI, GALLERY } from './lang.js';
import { onShelf, pic } from './views.js';

/* The large picture, over the wall. Its address is #gallery/<id>, so Back closes it and a link can point to it. */
const viewer = $('#viewer');

/* here() is the address now; swap(to) puts another one in its place, without a step in the history */
export const createViewer = ({ here, swap }) => {
  let fromWall = false;   // opened from the wall, so closing is one step back
  const show = id => {
    const g = GALLERY[id], list = onShelf(), i = list.indexOf(id);
    const line = [g.text, [g.year || g.when, g.course].filter(Boolean).join(lang === 'zh' ? '，' : ', '), g.team && `${UI.team}${lang === 'zh' ? '：' : ' '}${g.team}`].filter(Boolean);
    viewer.setAttribute('aria-label', g.title);
    viewer.innerHTML = `<figure>${pic({ img: g.img, own: g.own }, g.alt).replace('loading="lazy"', '')}<figcaption><h2>${g.title}</h2>${line.map(t => `<p>${t}</p>`).join('')}</figcaption></figure>
      <button type="button" data-do="close" aria-label="${UI.close}"><svg viewBox="0 0 24 24"><path d="M5 5L19 19M19 5L5 19"/></svg></button>
      <div class="turn"><button type="button" data-do="previous" aria-label="${UI.previous}"><svg viewBox="0 0 24 24"><path d="M15 4L7 12L15 20"/></svg></button><span>${i + 1} / ${list.length}</span><button type="button" data-do="next" aria-label="${UI.next}"><svg viewBox="0 0 24 24"><path d="M9 4L17 12L9 20"/></svg></button></div>`;
    if (!viewer.open) viewer.showModal();
  };
  const shut = () => {
    const at = here();
    if (!at?.startsWith('gallery/')) return viewer.close();
    if (!fromWall) return swap('gallery');
    history.back(); setTimeout(() => { if (here() === at) swap('gallery'); }, 300);
  };
  const turn = by => {
    const list = onShelf(), i = list.indexOf(here().split('/')[1]); if (i < 0) return;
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

  return {
    show: (id, wall) => { if (wall) fromWall = true; show(id); },
    close: () => { viewer.close(); fromWall = false; },
  };
};
