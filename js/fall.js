/* The F'all cabinet on its project page: a 3D model with working controllers, and the Unity game on its screen.
   The model is fetched when it comes near the screen, the game (19 MB) only after a click on Play.
   Only one is alive at a time. A language change moves it to the new page and keeps the game going. */
const SIDES = { joystick: '#ea4a2c', drum: '#3f8fe0', yellow: '#f5b72a', green: '#3fae58' };
let now;

const button = (key, act) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.key = key; b.addEventListener('click', act); return b; };

const build = () => {
  const me = { box: document.createElement('div'), state: 'idle', part: 0, near: false, loud: false, seen: true };
  const stage = document.createElement('div'), poster = new Image(), bar = document.createElement('div'), keys = {}, off = {};
  me.box.className = 'cabinet'; stage.className = 'table'; bar.className = 'keys'; bar.hidden = true;
  poster.src = 'assets/img/cover-fall.webp'; poster.alt = '';
  stage.append(poster); me.box.append(stage, bar);

  for (const n in SIDES) { keys[n] = button(n, () => me.f.use(n)); keys[n].style.setProperty('--c', SIDES[n]); }
  const play = button('play', () => start()), zoom = button('zoom', () => { me.near = !me.near; me.f.setClose(me.near); label(); }), sound = button('sound', () => { me.loud = !me.loud; volume(); label(); });
  play.className = 'play'; zoom.hidden = sound.hidden = true;
  const sides = document.createElement('div'), game = document.createElement('div');
  sides.append(...Object.values(keys)); game.append(play, zoom, sound); bar.append(sides, game);

  const volume = () => me.g?.volume(me.loud && me.seen ? 1 : 0);
  const label = () => {
    const w = me.words;
    poster.alt = w.alt;
    for (const n in keys) keys[n].textContent = w[n];
    play.textContent = me.state === 'loading' ? me.part < .9 ? `${w.loading} ${Math.round(me.part * 100)}%` : w.starting : me.state === 'failed' ? w.retry : w.play;
    zoom.textContent = me.near ? w.far : w.near; sound.textContent = me.loud ? w.mute : w.unmute;
    me.f?.el.setAttribute('aria-label', w.keys);
  };
  me.say = words => { me.words = words; label(); };

  const model = async () => {
    try {
      const { createFall } = await import('../assets/fall/fall.js');
      if (me.dead) return;
      const f = await createFall(stage, { onUse(n) { const c = keys[n].classList; c.add('on'); clearTimeout(off[n]); off[n] = setTimeout(() => c.remove('on'), 260); } });
      me.f = f; if (me.dead) return end();
      poster.remove(); bar.hidden = false; label();
    } catch (e) { console.warn('still cabinet:', e); stage.querySelector('canvas')?.remove(); }
  };
  const start = async () => {
    if (me.state === 'loading') return;
    me.state = 'loading'; me.part = 0; play.setAttribute('aria-disabled', 'true'); label();
    try {
      const { loadGame } = await import('../assets/fall/game.js');
      me.g = await loadGame(p => { me.part = p; play.style.setProperty('--p', `${p * 100}%`); label(); });
      if (me.dead) return end();
      me.state = 'on'; me.f.setGame(me.g); volume(); pause();
      const focused = document.activeElement === play;
      play.hidden = true; zoom.hidden = sound.hidden = false; label();
      if (focused) me.f.el.focus({ preventScroll: true });
    } catch (e) {
      console.warn('no game:', e); me.state = 'failed'; play.removeAttribute('aria-disabled'); play.style.removeProperty('--p'); label();
    }
  };
  // Out of sight the game waits, without sound
  const pause = () => { const M = me.g?.unity.Module; if (M) me.seen ? M.resumeMainLoop?.() : M.pauseMainLoop?.(); };
  const watch = new IntersectionObserver(r => {
    const on = r.at(-1).isIntersecting; if (on === me.seen || !me.g) { me.seen = on; return; }
    me.seen = on; volume(); pause();
  });
  watch.observe(stage);
  const soon = new IntersectionObserver(r => { if (r.at(-1).isIntersecting) { soon.disconnect(); model(); } }, { rootMargin: '500px' });
  soon.observe(stage);

  const end = () => {
    me.dead = true; watch.disconnect(); soon.disconnect();
    if (me.f) { const gl = me.f.el.getContext('webgl2'); me.f.destroy(); gl?.getExtension('WEBGL_lose_context')?.loseContext(); me.f = null; }
    if (me.g) { const g = me.g; me.g = null; g.volume(0); g.unity.Module.resumeMainLoop?.(); g.unity.Quit().catch(() => {}).then(() => g.canvas.remove()); }
    me.box.remove();
  };
  me.end = end;
  return me;
};

/* Puts the cabinet into `slot`; without a slot the running one is closed */
export const cabinet = (slot, words) => {
  if (!slot) { now?.end(); now = null; return; }
  now ||= build();
  slot.append(now.box); now.say(words);
};
