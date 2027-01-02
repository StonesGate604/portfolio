// The three clips share one WAV, with the gaps between actions removed.
// Offsets in seconds: box impact, lid opening, dot landing, end.
const offsets = [0, .128, .192, .208];

export function createCoverSound(atCover) {
  const file = fetch(new URL('../assets/intro.wav', import.meta.url))
    .then(r => r.ok ? r.arrayBuffer() : null).catch(() => null);
  let context, decoded, buffer, source, next = null;

  // Unlock audio during the box click, never during the automatic first play.
  const prepare = async () => {
    context ||= new AudioContext({ latencyHint: 'interactive' });
    await context.resume();
    decoded ||= file.then(bytes => bytes && context.decodeAudioData(bytes));
    buffer = await decoded;
  };
  const stop = () => {
    if (next === null) return;
    next = null;
    source?.stop();
    source = null;
    context?.suspend().catch(() => {});
  };
  const start = () => {
    stop();
    next = 0;
    prepare().catch(() => {}); // Animation still works if audio is unavailable.
  };
  const tick = (time, impact, open, land) => {
    if (next === null) return;
    if (!atCover() || document.hidden) return stop();
    // Follow the simulated motion, including pauses and different mobile flight times.
    if (next >= 3 || time < [impact, open, land][next]) return;
    const i = next++;
    if (!buffer || context.state !== 'running') return;
    source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.start(0, offsets[i], offsets[i + 1] - offsets[i]);
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  return { start, tick, stop };
}
