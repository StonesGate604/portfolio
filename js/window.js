/* A web prototype on its project page: a screenshot first, the running prototype after a click, full screen on request.
   Markup in views.js, `app` in projects.js. The prototype lives in an iframe and ends when it is closed or the page changes. */
const LEAST = 1000;   // the prototype gets at least this width; in a narrower column it is shown smaller
let now;

const build = (box, words) => {
  const screen = box.querySelector('.screen'), start = box.querySelector('.start'), keys = box.querySelector('.ctl'), [full, close] = keys.children, note = box.querySelector('.note');
  let frame, late;

  const size = () => {
    if (!frame) return;
    const k = Math.min(1, screen.clientWidth / LEAST);
    Object.assign(frame.style, { width: `${screen.clientWidth / k}px`, height: `${screen.clientHeight / k}px`, transform: k < 1 ? `scale(${k})` : '' });
  };
  const fit = new ResizeObserver(size);
  fit.observe(screen);

  const say = text => { note.textContent = text; note.hidden = !text; };
  const stop = () => {
    clearTimeout(late); frame?.remove(); frame = null; box.classList.remove('on');
    start.hidden = false; start.disabled = false; start.textContent = words.start; keys.hidden = true;
  };
  const refuse = () => { stop(); say(words.refused); };
  const run = () => {
    if (frame) return frame.focus({ preventScroll: true });
    say(''); start.disabled = true; start.textContent = words.loading;
    frame = document.createElement('iframe');
    frame.title = box.dataset.title || words.title; frame.allow = 'fullscreen';
    frame.addEventListener('load', () => {
      if (!frame) return;
      clearTimeout(late); box.classList.add('on'); start.hidden = true; keys.hidden = false; frame.focus({ preventScroll: true });
    });
    frame.src = box.dataset.app; screen.append(frame); size();
    late = setTimeout(refuse, 25000);
  };
  // Where a page may not show other sites, the browser says so here
  const barred = e => { if (frame && /^(frame|child|default)-src/.test(e.effectiveDirective)) refuse(); };
  document.addEventListener('securitypolicyviolation', barred);

  // Scrolling the page past the window goes on over it; the prototype gets the wheel once the pointer moves inside
  const pass = () => box.classList.add('pass');
  document.addEventListener('wheel', pass, { passive: true });
  screen.addEventListener('pointermove', e => { if (e.movementX || e.movementY) box.classList.remove('pass'); });

  const label = () => { full.textContent = document.fullscreenElement === box ? words.exit : words.full; };
  document.addEventListener('fullscreenchange', label);
  full.hidden = !document.fullscreenEnabled;
  full.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen().catch(() => { full.hidden = true; }));
  close.addEventListener('click', async () => { if (document.fullscreenElement) await document.exitFullscreen(); stop(); start.focus({ preventScroll: true }); });
  start.addEventListener('click', run);
  label();

  return { box, run, end() { fit.disconnect(); clearTimeout(late); frame?.remove(); frame = null; document.removeEventListener('wheel', pass); document.removeEventListener('securitypolicyviolation', barred); document.removeEventListener('fullscreenchange', label); } };
};

/* Readies the window in `box`; without a box the running one is closed */
export const wireWindow = (box, words, buttons = []) => {
  now?.end(); now = box && build(box, words);
  if (!now) return;
  const { run } = now;
  // On a phone the links simply open the prototype in a new tab
  for (const a of buttons) a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !box.querySelector('.start').getClientRects().length && !box.classList.contains('on')) return;
    e.preventDefault(); box.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); run();
  });
};
