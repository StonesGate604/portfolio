/* The cover, and the way between it and the site through the orange dot. atCover() says whether the address is the cover's now. */
import { $, still, root, page, site } from './dom.js';
import { place } from './dot.js';
import { playSentence } from './words.js';

const flood = $('#flood');

export const createEntrance = atCover => {
  let cover;
  /* The dot of the i leaves its place, plays with a word of the sentence, and flies back */
  let talk;
  const iDot = $('#i'), hop = $('#hop');
  const iPoint = () => { const b = $('#idot').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
  const hush = () => { talk?.end(); talk = null; hop.getAnimations().forEach(a => a.cancel()); iDot.classList.remove('away'); hop.style.display = ''; };
  const speak = first => {
    hush();
    const line = $('.line', page); if (!line || still.matches || !atCover()) return;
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
    cover ||= import('./cover.js?v=2').then(m => m.createCover({ rested: speak, moving: hush, atCover }));
    const c = await cover;
    if (atCover()) replay ? c.play() : c.rest();
  };
  const closeCover = () => cover?.then(c => { if (!atCover()) c.stop(); });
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

  /* Ends a passage that is still going on */
  const settle = () => { run++; finish(); };
  return { openCover, closeCover, relabel: () => cover?.then(c => c.relabel()), hush, dotPoint, enter, leave, finish, settle };
};
