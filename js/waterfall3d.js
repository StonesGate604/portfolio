/* The finished waterfall automaton, to turn and to look inside. The parts come from Kevin's Fusion file, colours from the video of the built one.
   The file holds one bar, one link and half of the discs; the rest is the same part repeated at the same distance.
   Every movement follows from the turn of the sun: bevel gears 20 to 40, spur gears 14 to 24, cranks 8 mm, links 35 mm.
   Lengths are millimetres in the axes of the CAD file: z is up, the front looks to -y. */
import * as T from '../vendor/three.module.min.js';
const V = (...a) => new T.Vector3(...a), rad = Math.PI / 180, STEP = 10.2116, N0 = -8, N1 = 5, ease = u => u * u * (3 - 2 * u);
const W = {
  en: { alt: 'The automaton in 3D: a blue box with light blue bars between grey mountains, two white clouds and a large yellow sun behind it', stop: 'Pause', go: 'Turn', open: 'Take it apart', shut: 'Put it together' },
  zh: { alt: '自动机的 3D 模型：灰色山体之间是蓝色盒子和浅蓝色滑条，两侧有白云，后面是一轮黄色的太阳', stop: '暂停', go: '转动', open: '拆开看', shut: '装回去' },
};
const BLUE = '#2b80e4', COLOR = { front: BLUE, lid: BLUE, bar: '#a9d3fa', rockL: '#8b8884', rockR: '#9a9793', sun: '#f7bd10', disc: '#3b3e42', top: '#3b3e42', foot: '#3b3e42', pin: '#f29a2e', link: '#f4f3ef', support: '#e6ecf1' }, WHITE = '#f3f2ee';
/* Where each part goes when the model is taken apart */
const APART = { rockL: [-95, 0, 0], rockR: [95, 0, 0], cloudL: [-95, 0, 0], cloudR: [95, 0, 0], sideL: [-48, 0, 0], sideR: [48, 0, 0], piece: [-48, 0, 0], front: [0, -92, 0], lid: [0, 0, 62], crown: [0, 0, 26], sun: [0, 92, 0], back: [0, 56, 0], guide: [0, 56, 0] };

const build = async (stage, words) => {
  const data = await import('../assets/model/waterfall.js'), gl = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }), el = gl.domElement;
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), root = new T.Group(), cam = new T.PerspectiveCamera(22, 1, 200, 4000); root.rotation.x = -Math.PI / 2; scene.add(root, new T.HemisphereLight('#ffffff', '#cfcac2', 2.1));
  const key = new T.DirectionalLight('#fff8ee', 2.1); key.position.set(-190, 420, 300); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -280, right: 280, top: 280, bottom: -280, near: 50, far: 1100 }); key.shadow.bias = -.0005; key.shadow.normalBias = .6; key.shadow.radius = 4; scene.add(key, key.target);
  const floor = new T.Mesh(new T.PlaneGeometry(1600, 1600), new T.ShadowMaterial({ opacity: .13 })); floor.position.z = -62.3; floor.receiveShadow = true; root.add(floor);
  /* unpack */
  const raw = atob(data.default), bytes = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const [ox, oy, oz, sc] = data.frame, four = n => n + (-n & 3), geo = {}; let at = 0;
  for (const [n, count, len] of data.parts) {
    const q = new Uint16Array(bytes.buffer, at, count * 3); at = four(at + count * 6); const d = new Int8Array(bytes.buffer, at, count * 3); at = four(at + count * 3); const idx = new Uint16Array(bytes.buffer, at, len); at = four(at + len * 2);
    const p = new Float32Array(count * 3); for (let i = 0; i < p.length; i += 3) { p[i] = ox + q[i] * sc; p[i + 1] = oy + q[i + 1] * sc; p[i + 2] = oz + q[i + 2] * sc; }
    const g = geo[n] = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(d, 3, true)); g.setIndex(new T.BufferAttribute(idx, 1));
  }
  const mats = {}, mat = n => mats[COLOR[n] || WHITE] ||= new T.MeshStandardMaterial({ color: COLOR[n] || WHITE, roughness: .62, metalness: 0 }), ink = new T.LineBasicMaterial({ color: '#1d2a38', transparent: true, opacity: .34 }), edge = {};
  const solid = (n, to = root) => { const m = new T.Mesh(geo[n], mat(n)); m.castShadow = m.receiveShadow = true; if (!/disc|top|foot|pin$|support/.test(n)) m.add(new T.LineSegments(edge[n] ||= new T.EdgesGeometry(geo[n], /rock/.test(n) ? 24 : 40), ink)); to.add(m); return m; };
  const group = (to = root) => { const g = new T.Group(); to.add(g); return g; }, still = {}; for (const n of ['support', 'guide', 'back', 'front', 'sideL', 'sideR', 'piece', 'lid', 'rockL', 'rockR']) still[n] = solid(n);
  const screw = (to, x, y, z, r = 2.6) => { const m = new T.Mesh(new T.SphereGeometry(r, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), mats.dark ||= new T.MeshStandardMaterial({ color: '#17181a', roughness: .35 })); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); m.castShadow = true; to.add(m); };
  for (const x of [-17.3, 17.3]) screw(still.lid, x, -55.8, 99.4);
  /* the upright shaft: discs, pins and the large bevel gear turn together */
  const shaft = group(), crown = group(shaft); solid('top', shaft); solid('foot', shaft); solid('crown', crown); solid('boss', crown); screw(crown, 0, 0, 105.6, 3);
  for (let k = N0; k <= N1; k++) for (const n of ['disc', 'pin']) { if (n === 'disc' && k === N0) continue; const m = solid(n, shaft); m.rotation.z = -120 * rad * k; m.position.z = STEP * k; }
  /* one link and one bar for each step */
  const REAR = V(-9.528, 3.065, 0), LONG = 35.347, R = 7.972, rows = []; geo.link.translate(-REAR.x, -REAR.y, 0);
  for (let k = N0; k <= N1; k++) { const link = solid('link'), bar = solid('bar'); link.position.z = bar.position.z = STEP * k; bar.position.x = .2; rows.push([link, bar, (210 - 120 * k) * rad]); }
  /* the sun and the small gears on its shaft */
  const axle = group(), sun = solid('sun', axle), pinion = solid('pinion', axle); axle.position.z = 87.992; for (const m of [sun, pinion]) m.position.z = -87.992;
  const wheel = group(), spur = solid('spur', wheel); wheel.position.set(-.0334, 0, 47.2834); spur.position.set(.0334, 0, -47.2834);
  const yoke = group(); solid('yoke', yoke); for (const n of ['cloudL', 'cloudR']) still[n] = solid(n, yoke);
  const wall = still.support.material; wall.transparent = true;   // the walls that hold the discs turn to glass, so the discs can be seen

  const me = { turn: 0, open: 0, want: 0, run: true, look: [-27, 21], eye: [-27, 21], seen: false, rest: 0 }; let raf = 0, last = 0, size = [1, 1], alive = true;
  const pose = () => {
    const a = me.turn, c = -a / 2, s = -a * 14 / 24, o = ease(me.open); axle.rotation.y = a; shaft.rotation.z = c; wheel.rotation.y = s;
    for (const [link, bar, p] of rows) { const x = R * Math.cos(p + c), y = R * Math.sin(p + c), f = y - Math.sqrt(LONG * LONG - x * x); link.position.x = x; link.position.y = y; link.rotation.z = Math.atan2(-x, y - f) - .0035; bar.position.y = f + 30.665; }
    const px = -17.447 * Math.cos(s) + 4.675 * Math.sin(s); yoke.position.x = px - .0334 + 18.096;
    wall.opacity = 1 - .84 * o; wall.depthWrite = o < .01; still.support.castShadow = o < .5;
    for (const n in APART) { const [x, y, z] = APART[n], m = still[n] || (n === 'crown' ? crown : sun); m.position.set(x * o, y * o, z * o + (n === 'sun' ? -87.992 : 0)); }
  };
  const place = () => {
    const [w, h] = size, o = ease(me.open), t = Math.tan(cam.fov / 2 * rad), wide = 326 + 120 * o, tall = 262 + 90 * o, d = Math.max(wide / 2 / (t * w / h), tall / 2 / t) + 110, [a, e] = me.eye.map(v => v * rad), mid = V(0, 33 + 6 * o, 6);
    cam.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(d).add(mid); cam.lookAt(mid);
  };
  const draw = () => { pose(); place(); gl.render(scene, cam); };
  const frame = now => {
    raf = 0; if (!alive || !el.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; let busy = false;
    if (me.rest > 0) { me.rest -= dt; busy = true; } if (me.run && !me.crank && me.rest <= 0) { me.turn += dt * 1.35; busy = true; }
    if (me.open !== me.want) { const d = dt / 1.1; me.open = me.open < me.want ? Math.min(me.want, me.open + d) : Math.max(me.want, me.open - d); busy = true; }
    for (const i of [0, 1]) { const d = me.look[i] - me.eye[i]; if (Math.abs(d) > .02) { me.eye[i] += d * (1 - Math.exp(-dt * 12)); busy = true; } else me.eye[i] = me.look[i]; }
    draw(); if (busy && me.seen) wake();
  };
  const wake = () => { if (!raf && alive) { raf = requestAnimationFrame(frame); if (performance.now() - last > 100) last = performance.now(); } };
  const fit = () => { size = [stage.clientWidth || 1, stage.clientHeight || 1]; gl.setSize(...size); cam.aspect = size[0] / size[1]; cam.updateProjectionMatrix(); draw(); };
  /* drag the sun to turn it, anything else to look around */
  const ray = new T.Raycaster(), spot = new T.Vector2(), hub = V();
  const over = e => { const b = el.getBoundingClientRect(); spot.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(spot, cam); const h = ray.intersectObjects(root.children.filter(c => c !== floor), true).find(x => x.object.isMesh); return h?.object === sun; };
  const angle = e => { const b = el.getBoundingClientRect(); sun.getWorldPosition(hub); hub.y = 87.992; hub.project(cam); return Math.atan2(e.clientY - b.top - (1 - hub.y) / 2 * b.height, e.clientX - b.left - (hub.x + 1) / 2 * b.width); };
  let down;
  el.addEventListener('pointerdown', e => { if (e.button) return; const on = over(e); el.setPointerCapture(e.pointerId); down = { x: e.clientX, y: e.clientY, look: [...me.look], a: on && angle(e) }; me.crank = on; el.classList.add('held'); wake(); });
  el.addEventListener('pointermove', e => {
    if (!down) { if (e.pointerType === 'mouse') el.classList.toggle('sun', over(e)); return; }
    if (me.crank) { const a = angle(e); let d = a - down.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; down.a = a; me.turn += Math.cos(me.eye[0] * rad) > 0 ? d : -d; wake(); return; }
    me.look = [down.look[0] - (e.clientX - down.x) * .4, Math.max(-8, Math.min(70, down.look[1] + (e.pointerType === 'mouse' ? (e.clientY - down.y) * .3 : 0)))]; wake();
  });
  const up = () => { if (!down) return; if (me.crank) me.rest = .8; down = null; me.crank = false; el.classList.remove('held'); wake(); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('keydown', e => { const k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key]; if (!k) return; e.preventDefault(); me.look = [me.look[0] + k[0], Math.max(-8, Math.min(70, me.look[1] + k[1]))]; wake(); });
  el.tabIndex = 0; el.setAttribute('role', 'img'); el.setAttribute('aria-label', words.alt); stage.append(el);
  const seen = new IntersectionObserver(l => { me.seen = l.at(-1).isIntersecting; if (me.seen) wake(); }), grown = new ResizeObserver(fit); seen.observe(stage); grown.observe(stage); fit();
  return { me, wake, draw, end() { alive = false; cancelAnimationFrame(raf); seen.disconnect(); grown.disconnect(); for (const g of [...Object.values(geo), ...Object.values(edge)]) g.dispose(); gl.dispose(); gl.forceContextLoss(); } };
};

export const falls = async (slot, lang) => {
  const w = W[lang] || W.en, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  slot.innerHTML = `<div class="falls"><div class="falls-stage"><img src="assets/img/waterfall-3d.webp" alt="${w.alt}" width="1600" height="900"></div><div class="falls-row" hidden><button type="button" data-k="run"></button><button type="button" data-k="open"></button></div></div>`;
  const box = slot.firstChild, stage = box.firstChild, row = box.lastChild, [run, open] = row.children; let m;
  try { m = await build(stage, w); } catch (e) { console.warn('no 3D model:', e); return; }
  if (!slot.isConnected) return m.end();
  const say = () => { run.textContent = m.me.run ? w.stop : w.go; open.textContent = m.me.want ? w.shut : w.open; open.setAttribute('aria-pressed', !!m.me.want); };
  if (calm) m.me.run = false; row.hidden = false; box.classList.add('on'); say(); m.wake(); box.model = m;
  run.addEventListener('click', () => { m.me.run = !m.me.run; m.me.rest = 0; say(); m.wake(); }); open.addEventListener('click', () => { m.me.want = +!m.me.want; if (calm) m.me.open = m.me.want; say(); m.wake(); });
  const gone = new MutationObserver(() => { if (!slot.isConnected) { gone.disconnect(); m.end(); } }); gone.observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
};
