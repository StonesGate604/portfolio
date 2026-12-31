import { $, view } from './dom.js';

/* The one orange dot. It rests beside the current menu item and visits whatever is hovered. */
const spot = $('#spot'), ball = spot.firstElementChild;
let target, timer;
/* A menu word steps aside only for the dot itself, whatever brought it there */
const menu = [...document.querySelectorAll('[data-nav]')], lead = slot => menu.forEach(a => a.classList.toggle('led', a.contains(slot)));
const go = (slot, instant) => {
  target = slot; lead(slot);
  const b = slot.getBoundingClientRect();
  spot.classList.toggle('now', !!instant);
  spot.style.transform = `translateX(${b.left}px)`; ball.style.transform = `translateY(${b.top}px)`;
};
const rest = () => $('[data-nav][aria-current] .slot');
/* Back to the menu, and no longer on its way there from an earlier visit */
export const goHome = instant => { clearTimeout(timer); go(rest(), instant); };
export const place = () => target?.isConnected && go(target, true);
export const visit = el => {
  if (!matchMedia('(hover: hover)').matches) return;
  const slot = $('.slot', el);
  el.addEventListener('pointerenter', () => { clearTimeout(timer); go(slot); });
  el.addEventListener('pointerleave', () => { clearTimeout(timer); timer = setTimeout(goHome, 260); });
};
document.querySelectorAll('[data-nav]').forEach(visit);

addEventListener('scroll', place, { passive: true, capture: true });
addEventListener('resize', place);
new ResizeObserver(() => place()).observe(view);
document.fonts?.ready.then(() => place());
