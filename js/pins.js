/* The pin game of the VR Rehab Table, small and flat, with the rules of Kevin's Unity scripts:
   the knob sends 0, 1 or 2; at 2 a pin flies up; the target turns 18 degrees a second;
   a pin that lands scores 100, a pin that meets another one costs 100. */
const NS = 'http://www.w3.org/2000/svg', FULL = 20, NEAR = 8;

export const wirePins = box => {
  const el = Object.fromEntries([...box.querySelectorAll('[data-e]')].map(e => [e.dataset.e, e])), reads = [...box.querySelectorAll('li')], button = box.querySelector('button'), out = box.querySelector('.score b');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let held = false, q = 0, value = 0, turn = 0, fly = null, stuck = [], score = 0, last = 0, raf = 0;
  const add = a => {
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'pin'); g.setAttribute('transform', `rotate(${a})`);
    g.innerHTML = '<path d="M0 70V106"/><circle cy="110" r="5"/>'; el.stuck.append(g); stuck.push(a);
  };
  const land = () => {
    const a = ((-turn % 360) + 360) % 360, hit = stuck.some(b => Math.abs((a - b + 540) % 360 - 180) < NEAR);
    if (!hit && stuck.length === FULL) { stuck = []; el.stuck.replaceChildren(); }
    if (hit) { score -= 100; fly = { y: 70, v: 260, lost: true }; } else { add(a); score += 100; fly = null; }
    out.textContent = String(score).replace('-', '−');
  };
  const draw = () => {
    el.knob.setAttribute('transform', `rotate(${(q * 80 - 40).toFixed(1)})`); el.disc.setAttribute('transform', `rotate(${turn.toFixed(2)})`);
    reads.forEach((r, i) => r.classList.toggle('on', i === value)); el.lamp.classList.toggle('on', value === 2);
    el.pin.style.visibility = fly ? '' : 'hidden'; el.pin.classList.toggle('lost', !!fly?.lost);
    if (fly) el.pin.setAttribute('transform', `translate(${fly.lost ? (fly.y - 70) * .35 : 0} ${fly.y.toFixed(1)})${fly.lost ? ` rotate(${((fly.y - 70) * .9).toFixed(1)})` : ''}`);
  };
  const step = now => {
    if (!box.isConnected) return;
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    q = Math.max(0, Math.min(1, q + (held ? dt / .4 : -dt / .28)));
    const next = Math.round(q * 2); if (next === 2 && value !== 2 && !fly) fly = { y: 150, v: -620 }; value = next;
    if (!calm || held || fly) turn = (turn + 18 * dt) % 360;
    if (fly) { fly.y += fly.v * dt; if (!fly.lost && fly.y <= 70) land(); else if (fly.lost && fly.y > 200) fly = null; }
    draw(); raf = requestAnimationFrame(step);
  };
  const hold = v => e => { if (v && e.button) return; held = v; box.classList.toggle('held', v); };
  button.addEventListener('pointerdown', hold(true)); for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, hold(false));
  button.addEventListener('contextmenu', e => e.preventDefault());
  button.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); held = true; } }); button.addEventListener('keyup', hold(false)); button.addEventListener('blur', hold(false));
  for (const a of [20, 95, 170, 262]) add(a);   // a few pins are there from the start
  draw();
  new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); last = 0; if (e.isIntersecting) raf = requestAnimationFrame(step); }).observe(box);
};
