/* Reverse Slingshot's cover, live: the CAD model fires on full auto while its card is hovered.
   The view is fixed, so assets/model/recoil.js holds only what can be seen from it: shaded triangles
   and outline segments, already turned to face the camera, each with the part it moves with. */
import * as T from '../vendor/three.module.min.js';

/* The part of the drawing the still cover shows, in model millimetres: left, right, bottom, top */
export const FRAME = [-346, 478, -201, 352];
const LINE = .75, LIFT = .3, BUTT = [0, 640, 50];   // it turns about the shoulder end of the stock
const PULL = .09, EVERY = .1, SETTLE = 1.1; // seconds: finger to first shot, shot to shot (600 a minute), last shot to rest
const [R, U, D] = (() => {  // the camera's right, up and towards-the-viewer, isometric like the other covers
  const d = new T.Vector3(1, -1, .816).normalize(), r = new T.Vector3(0, 0, 1).cross(d).normalize();
  return [r, d.clone().cross(r), d];
})();
const VIEW = new T.Matrix4().makeBasis(R, U, D).transpose(), BACK = VIEW.clone().transpose();
const move = (x, y, z) => new T.Matrix4().makeTranslation(x, y, z);

/* Full auto. The gun is one rigid piece: the electromagnet's stroke is inside, so all that shows is the push.
   Every shot adds the same short response, a little stronger or weaker, and what has not died away adds up. */
const shots = until => Math.max(1, Math.ceil((until - PULL) / EVERY));      // fired by then, at least one
const vary = i => 1 + .16 * Math.sin(i * 12.9898 + 1);
const rise = (s, t) => s < t ? 1 - (1 - s / t) ** 3 : 1;
const push = s => 17 * rise(s, .02) * Math.exp(-Math.max(0, s - .02) / .034) - 5 * Math.exp(-(((s - .072) / .014) ** 2)); // back, then the core returns and tugs forward
const climb = s => .0085 * rise(s, .03) * Math.exp(-Math.max(0, s - .03) / .2);
/* t seconds after the finger starts to pull; `until` is when it lets go */
const pose = (t, until = Infinity) => {
  let kick = 0, pitch = 0;
  for (let i = Math.min(shots(until), Math.ceil((t - PULL) / EVERY)) - 1, n = 0; i >= 0 && n < 14; i--, n++) {
    const s = t - PULL - i * EVERY; kick += push(s) * vary(i); pitch -= climb(s) * vary(i + 7);
  }
  return { kick, pitch, pull: Math.min(1, t / PULL) * (1 - Math.min(1, Math.max(0, t - Math.max(until, PULL + .04)) / .12)) };
};

const load = async () => {
  const { default: text } = await import('../assets/model/recoil.js');
  const b = Uint8Array.from(atob(text), c => c.charCodeAt(0)).buffer, [nv, ni, ns] = new Uint32Array(b, 0, 3), [x, y, z, k] = new Float32Array(b, 16, 4);
  let at = 32; const take = (A, n) => { const a = new A(b, at, n); at += a.byteLength; return a; };
  const place = q => Float32Array.from(q, (v, i) => v * k + [x, y, z][i % 3]);
  const pos = place(take(Uint16Array, nv * 3)), index = take(Uint16Array, ni), from = place(take(Uint16Array, ns * 3)), to = place(take(Uint16Array, ns * 3));
  const color = take(Uint8Array, nv * 3), part = take(Uint8Array, nv), linePart = take(Uint8Array, ns), wide = take(Uint8Array, ns);
  // Outlines: each segment becomes a thin rectangle. Outer edges are drawn wider, because half of them is hidden.
  const lp = new Float32Array(ns * 12), lg = new Uint8Array(ns * 4), li = new Uint32Array(ns * 6);
  for (let i = 0; i < ns; i++) {
    const a = i * 3, dx = to[a] - from[a], dy = to[a + 1] - from[a + 1], h = LINE * (wide[i] ? 1.7 : 1) / 2 / (Math.hypot(dx, dy) || 1), tx = dx * h, ty = dy * h;
    [[from, 1, -1], [from, -1, -1], [to, -1, 1], [to, 1, 1]].forEach(([p, side, end], j) =>
      lp.set([p[a] - side * ty + end * .8 * tx, p[a + 1] + side * tx + end * .8 * ty, p[a + 2]], i * 12 + j * 3));
    lg.fill(linePart[i], i * 4, i * 4 + 4); li.set([0, 1, 2, 0, 2, 3].map(n => n + i * 4), i * 6);
  }
  const solid = new T.BufferGeometry(), lines = new T.BufferGeometry();
  solid.setAttribute('position', new T.BufferAttribute(pos, 3)); solid.setAttribute('color', new T.BufferAttribute(color, 3, true));
  solid.setAttribute('part', new T.BufferAttribute(part, 1)); solid.setIndex(new T.BufferAttribute(index, 1));
  lines.setAttribute('position', new T.BufferAttribute(lp, 3)); lines.setAttribute('part', new T.BufferAttribute(lg, 1)); lines.setIndex(new T.BufferAttribute(li, 1));
  return [solid, lines];
};

export const createRecoil = async () => {
  const [solid, lines] = await load();
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.outputColorSpace = T.LinearSRGBColorSpace; renderer.setClearColor(0, 0);   // the colours are final already
  const scene = new T.Scene(), camera = new T.OrthographicCamera(); camera.near = 1; camera.far = 4000; camera.position.z = 2000;
  const parts = { value: [new T.Matrix4(), new T.Matrix4(), new T.Matrix4()] };        // body, stock, trigger
  const layer = (geometry, ink, lift) => {
    const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
      side: T.DoubleSide, uniforms: { parts },
      vertexShader: `attribute float part;uniform mat4 parts[3];varying vec3 c;${ink ? '' : 'attribute vec3 color;'}
        void main(){c=${ink ? 'vec3(.106)' : 'color'};vec4 p=parts[int(part+.5)]*vec4(position,1.);p.z+=${lift.toFixed(2)};gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: 'varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}',
    }));
    mesh.frustumCulled = false; scene.add(mesh);
  };
  layer(solid, false, 0); layer(lines, true, LIFT);

  const canvas = renderer.domElement; canvas.className = 'live'; canvas.setAttribute('aria-hidden', 'true');
  const draw = (t, until) => {
    const { kick, pitch, pull } = pose(t, until);
    const all = move(0, kick, 0).multiply(move(...BUTT)).multiply(new T.Matrix4().makeRotationX(pitch)).multiply(move(...BUTT.map(v => -v)));
    [0, 0, 5 * pull].forEach((y, i) => parts.value[i].copy(VIEW).multiply(all).multiply(move(0, y, 0)).multiply(BACK));
    renderer.render(scene, camera);
  };
  /* Same place and size as the still picture, which sits in its box with `pad` = [top and bottom, sides] */
  const fit = (w, h, [py, px], ratio) => {
    const [l, r, b, t] = FRAME, s = Math.min((w - 2 * px) / (r - l), (h - 2 * py) / (t - b)), cx = (l + r) / 2, cy = (b + t) / 2;
    camera.left = cx - w / 2 / s; camera.right = cx + w / 2 / s; camera.top = cy + h / 2 / s; camera.bottom = cy - h / 2 / s;
    camera.updateProjectionMatrix(); renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
  };

  let box, frame = 0, start = 0, until = Infinity;
  const stop = () => { cancelAnimationFrame(frame); frame = 0; box?.classList.remove('firing'); };
  const tick = now => {
    if (!canvas.isConnected) return stop();
    const t = Math.max(0, (now - start) / 1000);
    if (t > PULL + shots(until) * EVERY + SETTLE) return stop();
    draw(t, until); frame = requestAnimationFrame(tick);
  };
  return {
    canvas, draw, fit,
    /* Hold the trigger until released */
    fire(el) {
      if (frame && box === el && until === Infinity) return;
      until = Infinity;
      stop(); box = el; if (canvas.parentNode !== el) el.append(canvas);
      const pad = getComputedStyle(el.querySelector('img'));
      fit(el.clientWidth, el.clientHeight, [parseFloat(pad.paddingTop), parseFloat(pad.paddingLeft)], Math.min(devicePixelRatio, 2));
      draw(0); el.classList.add('firing'); start = performance.now() + 60; frame = requestAnimationFrame(tick);
    },
    release() { if (until === Infinity) until = Math.max(0, (performance.now() - start) / 1000); },   // no more shots; it settles back
  };
};
