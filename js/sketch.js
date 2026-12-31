/* Works in code that run in the page: p5.js sketches and shaders. Each is a small page of its own in play/, shown in a frame,
   so leaving the page ends it completely, sound and camera included. Markup: `running` in views.js, `run` in archive.js.
   A quiet one starts when it comes into view and is taken out again far outside it. One with sound or the camera waits for a click. */
const still = matchMedia('(prefers-reduced-motion: reduce)');
let now = [], loud;   // loud: ends the sketch that makes sound now, so two never play at once

const build = (box, words, lang) => {
  const screen = box.querySelector('.screen'), start = box.querySelector('.start'), again = box.querySelector('.ctl button'), note = box.querySelector('.ctl span');
  const { sketch, ask, title } = box.dataset, own = !/^https:/.test(sketch), least = +box.dataset.least || 0, waits = ask || still.matches;
  let frame, late, asked = false;

  const size = () => {
    if (!frame) return;
    const k = least ? Math.min(1, screen.clientWidth / least) : 1;
    Object.assign(frame.style, { width: `${screen.clientWidth / k}px`, height: `${screen.clientHeight / k}px`, transform: k < 1 ? `scale(${k})` : '' });
  };
  const fit = new ResizeObserver(size); fit.observe(screen);
  const label = () => { start.textContent = words[ask] || words.start; start.disabled = false; };
  const stop = () => { clearTimeout(late); frame?.remove(); frame = null; box.classList.remove('on'); again.hidden = true; start.hidden = !waits; label(); };
  const fail = () => { stop(); start.hidden = false; note.textContent = words.failed; };
  const run = () => {
    stop(); note.textContent = '';
    if (waits) { start.textContent = words.loading; start.disabled = true; }
    const f = frame = document.createElement('iframe');
    f.title = title; if (ask === 'camera') f.allow = 'camera'; if (ask === 'sound') f.allow = 'autoplay';
    f.addEventListener('load', () => {
      if (f !== frame) return;
      // a page of this site must have drawn something; another site cannot be asked
      const ready = (tries = 40) => {
        if (f !== frame) return;
        let good = !own; try { good ||= !!f.contentDocument.querySelector('canvas, .gone'); } catch { good = true; }
        if (!good) return tries ? setTimeout(ready, 100, tries - 1) : fail();
        clearTimeout(late); box.classList.add('on'); start.hidden = true; again.hidden = false;
        if (asked) f.focus({ preventScroll: true });
      };
      ready();
    });
    f.src = own ? `play/${sketch}.html?lang=${lang}` : sketch;
    screen.append(f); size();
    late = setTimeout(fail, 25000);
  };
  // another site's page that would get too small to use, as on a phone, opens by itself instead
  const go = () => { if (least && screen.clientWidth < least * .5) return window.open(sketch, '_blank', 'noopener'); asked = true; if (ask === 'sound') { if (loud !== stop) loud?.(); loud = stop; } run(); };
  start.addEventListener('click', go); again.addEventListener('click', go);
  const barred = e => { if (frame && /^(frame|child|default)-src/.test(e.effectiveDirective)) fail(); };
  document.addEventListener('securitypolicyviolation', barred);

  const watch = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!frame) run(); } else if (frame) stop(); }, { rootMargin: '300px' });
  stop(); if (!waits) watch.observe(box);
  return () => { watch.disconnect(); fit.disconnect(); clearTimeout(late); frame?.remove(); frame = null; document.removeEventListener('securitypolicyviolation', barred); };
};

/* Readies every sketch in the view and ends those of the page before */
export const wireSketches = (view, words, lang) => {
  for (const end of now) end();
  loud = null;
  now = [...view.querySelectorAll('[data-sketch]')].map(b => build(b, words, lang));
};
