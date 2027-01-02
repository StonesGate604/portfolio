import { $, root } from './dom.js';

const button = $('#click-sound');
const tap = new Audio(new URL('../assets/click.wav?v=2', import.meta.url));
const key = 'click-muted';
let muted = false;
try { muted = localStorage.getItem(key) === 'true'; } catch {}

export const labelSound = () => {
  const zh = root.lang.startsWith('zh');
  button.setAttribute('aria-label', zh ? '点击音效' : 'Click sounds');
  button.setAttribute('aria-pressed', String(!muted));
  button.title = zh ? (muted ? '开启点击音效' : '关闭点击音效') : (muted ? 'Enable click sounds' : 'Mute click sounds');
};

// Listen once, before navigation or a filter replaces the clicked element.
document.addEventListener('click', e => {
  const control = e.target.closest('a[href], button, [role="button"]');
  if (!control || control.matches(':disabled, [aria-disabled="true"]')) return;
  if (control === button) {
    muted = !muted;
    try { localStorage.setItem(key, String(muted)); } catch {}
    labelSound();
    if (muted) { tap.pause(); tap.currentTime = 0; }
  }
  if (!muted && tap.paused) tap.play().catch(() => {});
}, true);
