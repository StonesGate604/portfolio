const tap = new Audio(new URL('../assets/click.wav?v=4', import.meta.url));

// Listen once, before navigation or a filter replaces the clicked element.
document.addEventListener('click', e => {
  const control = e.target.closest('a[href], button, [role="button"]');
  if (!control || control.matches('#box, :disabled, [aria-disabled="true"]')) return;
  if (tap.paused) tap.play().catch(() => {});
}, true);
