/* The interactive Reverse Slingshot at the top of its project page. The parts come from the CAD file,
   the colours, printed words and positions from the renders. Lengths are millimetres in the axes of the CAD file:
   y runs from the muzzle to the butt, z is up, +x is the side seen in the renders.
   The model (about 2 MB) is fetched on this page only; until it is there, and without WebGL, the still picture stays. */
import * as T from '../vendor/three.module.min.js';

const V = (...a) => new T.Vector3(...a), rad = Math.PI / 180;
const NONE = new T.Quaternion();
/* The front grip lies on its side under the barrel: head to the muzzle, buttons to the viewer */
const FOLDED = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(0, 0, -1), V(1, 0, 0), V(0, -1, 0)));
const LONG = 180, EXT = 315;   // travel of the stock, length of the front module
/* Where each part sits in each of its states: [position, turn] */
const PLACES = {
  front: { on: [V()], off: [V(0, -75, 0)] },
  ext: { on: [V()], off: [V(0, 290, 125)], apart: [V(0, 290, 125)] },
  body: { on: [V()] },
  can: { on: [V()], off: [V(0, 0, 118)] },
  stock: { in: [V()], out: [V(0, LONG, 0)] },
  main: { front: [V(0, -293, 19)], rear: [V(0, 47.6, 0)], off: [V(0, 20, -62)], hand: [V(-62, -235, 0)] },
  fore: { fold: [V(133, -362, 33), FOLDED], front: [V(0, -232.8, 0)], mid: [V()], off: [V(0, 20, -70)], hand: [V(62, 135, 0)] },
};
/* What the buttons set: a state for every part, and the direction to look from (degrees round the gun, degrees up) */
const VIEWS = {
  short: { front: 'on', ext: 'gone', body: 'on', can: 'on', stock: 'in', main: 'front', fore: 'fold', look: [-24, 13] },
  long: { front: 'on', ext: 'gone', body: 'on', can: 'on', stock: 'out', main: 'rear', fore: 'front', look: [-30, 16] },
  more: { front: 'on', ext: 'on', body: 'on', can: 'on', stock: 'out', main: 'rear', fore: 'front', look: [-40, 20] },
  apart: { front: 'off', ext: 'apart', body: 'on', can: 'off', stock: 'in', main: 'off', fore: 'off', look: [30, 17] },
  grips: { front: 'gone', ext: 'gone', body: 'gone', can: 'gone', stock: 'gone', main: 'hand', fore: 'hand', look: [58, 22] },
};
const MATERIALS = {   // in the order of the model file
  body: ['#d6d6d3', .46, 0], red: ['#cf1a0c', .4, 0], dark: ['#5b5c5e', .5, .1], black: ['#2b2b2d', .5, 0], metal: ['#b9bbbd', .3, .85],
  white: ['#e4e4e2', .5, 0], yellow: ['#e3cf12', .5, 0], gold: ['#d9a441', .3, .8], sleeve: ['#5a5b5d', .5, 0], window: ['#85868a', .4, 0],
};
/* The dots on the model, one for each part that moves: a point on its side */
const DOTS = { can: [35, 118, 90], stock: [26, 500, 97], main: [18, 306, -82], fore: [18, -132, -72], ext: [12.6, -630, 97], trigger: [3, 206, 2] };
const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;

/* A bright studio: white above, grey below, a long light over the gun and a tall one beside the viewer */
const studio = gl => {
  const s = new T.Scene(), box = (i, w, h, at) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i, i, i), side: 2 })); m.position.copy(at); m.lookAt(0, 0, 0); s.add(m); };
  const dome = new T.SphereGeometry(50, 32, 24), p = dome.attributes.position, c = [];
  for (let i = 0; i < p.count; i++) { const h = p.getY(i) / 50, v = h > 0 ? .5 + .75 * h : .5 + .32 * h; c.push(v, v, v * 1.01); }
  dome.setAttribute('color', new T.Float32BufferAttribute(c, 3)); s.add(new T.Mesh(dome, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  box(5.5, 34, 7, V(3, 18, 0)); box(3.2, 6, 16, V(17, 7, 13)); box(1.6, 10, 12, V(15, 3, -15)); box(2.6, 26, 5, V(-16, 9, 0)); box(.12, 40, 5, V(20, -5, 0));
  const g = new T.PMREMGenerator(gl), env = g.fromScene(s, .02).texture; g.dispose(); return env;
};

/* Drawn lines, like on the cover: the gun is drawn a second time as "which part, facing where, how far", and a line goes wherever neighbours differ */
const outlines = (gl, cam) => {
  const at = new T.WebGLRenderTarget(4, 4, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthTexture: new T.DepthTexture(4, 4, T.UnsignedIntType) }), page = new T.Scene(), eye = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), was = new T.Color(); let ids = 0;
  const pen = new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
    uniforms: { t: { value: at.texture }, z: { value: at.depthTexture }, px: { value: new T.Vector2() }, out1: { value: new T.Vector2() }, ink: { value: 1.5 }, near: { value: 1 }, far: { value: 2 } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `varying vec2 u; uniform sampler2D t, z; uniform vec2 px, out1; uniform float near, far, ink;
      float deep(vec2 p){ return near * far / (far - texture2D(z, p).r * (far - near)); }
      vec3 face(vec4 a){ vec2 n = a.xy * 2. - 1.; return vec3(n, sqrt(max(0., 1. - dot(n, n)))); }
      float line(vec2 p){
        vec2 x = vec2(px.x, 0.), y = vec2(0., px.y); vec4 l = texture2D(t, p - x), r = texture2D(t, p + x), d = texture2D(t, p - y), o = texture2D(t, p + y), c = texture2D(t, p);
        float rim = max(max(step(.002, abs(l.a * l.b - r.a * r.b)), step(.002, abs(d.a * d.b - o.a * o.b))), step(.5, max(abs(l.a - r.a), abs(d.a - o.a))));
        if (l.a + r.a + d.a + o.a < 3.5) return rim;
        float m = deep(p), bend = max(abs(deep(p - x) + deep(p + x) - 2. * m), abs(deep(p - y) + deep(p + y) - 2. * m));
        float turn = 1. - min(dot(face(l), face(r)), dot(face(d), face(o)));
        return max(max(rim * .9, smoothstep(1.2, 3., bend) * .9), smoothstep(.12, .5, turn) * .75);
      }
      void main(){ float a = 0.; for (float i = -1.; i < 2.; i++) for (float j = -1.; j < 2.; j++) a += line(u + vec2(i, j) * out1 / 3.); a = min(1., a / 9. * ink); gl_FragColor = vec4(vec3(.1), a * .88); }`,
  });
  page.add(new T.Mesh(new T.PlaneGeometry(2, 2), pen));
  return {
    add(mesh) {
      const id = (++ids * 37 % 251 + 2) / 255, twin = new T.Mesh(mesh.geometry, new T.ShaderMaterial({ uniforms: { id: { value: id } }, vertexShader: 'varying vec3 n; void main(){ n = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 n; uniform float id; void main(){ gl_FragColor = vec4(normalize(n).xy * .5 + .5, id, 1.); }' }));
      twin.layers.set(1); twin.raycast = () => {}; mesh.add(twin); return twin;
    },
    size(w, h, k) { const m = Math.min(3, 4096 / w); at.setSize(w * m | 0, h * m | 0); pen.uniforms.px.value.set(1 / at.width, 1 / at.height); pen.uniforms.ink.value = 1.5 * Math.max(.6, Math.min(1, w / 900)); pen.uniforms.out1.value.set(1 / w / k, 1 / h / k); },
    draw(scene) {
      const env = scene.environment, stale = gl.shadowMap.needsUpdate; gl.shadowMap.needsUpdate = false; gl.getClearColor(was); const alpha = gl.getClearAlpha();
      cam.layers.set(1); gl.setRenderTarget(at); gl.setClearColor(0, 0); gl.clear(); gl.render(scene, cam); cam.layers.set(0); gl.setRenderTarget(null); gl.setClearColor(was, alpha);
      pen.uniforms.near.value = cam.near; pen.uniforms.far.value = cam.far; gl.autoClear = false; gl.render(page, eye); gl.autoClear = true; gl.shadowMap.needsUpdate = stale; scene.environment = env;
    },
    end() { at.depthTexture.dispose(); at.dispose(); pen.dispose(); },
  };
};

/* A piece of the printed words, bent round the gun's axis or flat */
const AXIS = 96.7, SHEET = [2048, 900];
const uvs = (g, [x, y, w, h]) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (x + u.getX(i) * w) / SHEET[0], 1 - (y + (1 - u.getY(i)) * h) / SHEET[1]); return g; };
const bent = (r, a0, a1, y0, y1, cut) => {
  const g = new T.PlaneGeometry(1, 1, 1, 20), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const a = (a0 + (a1 - a0) * (p.getY(i) + .5)) * rad, c = Math.cos(a), s = Math.sin(a); p.setXYZ(i, r * c, y0 + (y1 - y0) * (p.getX(i) + .5), AXIS + r * s); n.setXYZ(i, c, 0, s); }
  return uvs(g, cut);
};
const flat = (at, right, up, w, h, cut) => {
  const g = new T.PlaneGeometry(w, h); g.applyMatrix4(new T.Matrix4().makeBasis(right, up, right.clone().cross(up)).setPosition(at)); return uvs(g, cut);
};

const gunModel = async (el, lost) => {
  const [data, sheet] = await Promise.all([import('../assets/model/reverse-slingshot.js'), new T.TextureLoader().loadAsync('assets/model/reverse-slingshot.webp')]);
  const gl = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1; gl.shadowMap.autoUpdate = false;
  gl.domElement.addEventListener('webglcontextlost', lost);
  sheet.colorSpace = T.SRGBColorSpace; sheet.anisotropy = 8;
  const scene = new T.Scene(), root = new T.Group(), gun = new T.Group(), cam = new T.PerspectiveCamera(20, 1, 50, 12000);
  scene.environment = studio(gl); scene.environmentIntensity = .72; root.rotation.x = -Math.PI / 2; root.add(gun); scene.add(root);
  const key = new T.DirectionalLight('#fff', 1.15); key.position.set(380, 1150, 420); key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -900, right: 900, top: 520, bottom: -520, near: 100, far: 2400 }); key.shadow.mapSize.set(4096, 2048); key.shadow.bias = -.0006; key.shadow.normalBias = .8; key.shadow.radius = 5; key.shadow.intensity = .8;
  scene.add(key, key.target);
  const fill = new T.DirectionalLight('#fff', .6); scene.add(fill, fill.target);   // comes from the viewer, so the side one looks at is never dull

  const mats = Object.entries(MATERIALS).map(([n, [color, roughness, metalness]]) => n === 'red' ? new T.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat: .55, clearcoatRoughness: .28 }) : new T.MeshStandardMaterial({ color, roughness, metalness }));
  const print = () => new T.MeshStandardMaterial({ map: sheet, transparent: true, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false });
  const ink = print(), lines = outlines(gl, cam), veil = [];   // veil: the lines of what turns to glass
  const parts = {}, inner = {}, group = n => { const g = new T.Group(); g.name = n; return g; };
  for (const n in PLACES) gun.add(parts[n] = group(n));
  for (const [n, on] of [['bolt', 'front'], ['shell', 'can'], ['sleeve', 'can'], ['core', 'can'], ['coil', 'can'], ['trigger', 'main']]) parts[on].add(inner[n] = group(n));

  /* Unpack the triangles */
  const raw = atob(data.default), bytes = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const [ox, oy, oz, sc] = data.frame, four = n => n + (-n & 3), glass = []; let at = 0;
  for (const [n, m, count, len] of data.parts) {
    const q = new Uint16Array(bytes.buffer, at, count * 3), d = new Int8Array(bytes.buffer, at + count * 6, count * 3); at = four(at + count * 9);
    const idx = new (count < 65536 ? Uint16Array : Uint32Array)(bytes.buffer, at, len); at = four(at + idx.byteLength);
    const p = new Float32Array(count * 3), v = new Float32Array(count * 3);
    for (let i = 0; i < p.length; i += 3) { p[i] = ox + q[i] * sc; p[i + 1] = oy + q[i + 1] * sc; p[i + 2] = oz + q[i + 2] * sc; v[i] = d[i] / 127; v[i + 1] = d[i + 1] / 127; v[i + 2] = d[i + 2] / 127; }
    // The exported shell ends at y=615.91, short of the pad at 634.64.
    // Only straight faces cross y=595, so the stepped end and its bevels move together.
    if (n === 'stock' && m === 0) {
      for (let y = 1; y < p.length; y += 3) if (p[y] > 595) p[y] += 18.75;
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(v, 3)); g.setIndex(new T.BufferAttribute(idx, 1));
    let mat = mats[m]; if (n === 'shell' || n === 'sleeve') { mat = mat.clone(); glass.push(mat); }
    const mesh = new T.Mesh(g, mat); mesh.castShadow = mesh.receiveShadow = true; (inner[n] || parts[n]).add(mesh); const twin = lines.add(mesh); if (n === 'shell' || n === 'sleeve') veil.push(twin);
  }
  /* The cooling fins round the coil */
  const fin = new T.Shape(); fin.absarc(0, 0, 25.9, 6 * rad, 84 * rad, false); fin.absarc(0, 0, 22.7, 84 * rad, 6 * rad, true);
  const thin = new T.ExtrudeGeometry(fin, { depth: .75, bevelEnabled: false, curveSegments: 14 }); thin.rotateX(Math.PI / 2);
  const N = 101, fins = new T.InstancedMesh(thin, mats[4], N * 4), one = new T.Matrix4(), turn = new T.Matrix4();
  for (let q = 0; q < 4; q++) for (let i = 0; i < N; i++) fins.setMatrixAt(q * N + i, one.makeTranslation(0, 107.45 + i * 1.22, AXIS).multiply(turn.makeRotationY(q * Math.PI / 2)));
  fins.raycast = () => {}; inner.coil.add(fins);

  /* The front module: not in the CAD file, drawn after the renders. Same section as the front section. */
  const sec = new T.Shape(), hw = 12.4, z0 = 57.4, z1 = 134.6, r = 4;
  sec.moveTo(-hw + r, z0); sec.lineTo(hw - r, z0); sec.quadraticCurveTo(hw, z0, hw, z0 + r); sec.lineTo(hw, z1 - r); sec.quadraticCurveTo(hw, z1, hw - r, z1 + .4); sec.quadraticCurveTo(0, z1 + 1.4, -hw + r, z1 + .4); sec.quadraticCurveTo(-hw, z1, -hw, z1 - r); sec.lineTo(-hw, z0 + r); sec.quadraticCurveTo(-hw, z0, -hw + r, z0);
  const slab = (g, m, x, y, z) => { const b = new T.Mesh(g, mats[m]); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; parts.ext.add(b); lines.add(b); return b; };
  const bar = new T.ExtrudeGeometry(sec, { depth: EXT - 2, bevelSize: -.8, bevelThickness: .8, bevelOffset: 0, bevelSegments: 2, curveSegments: 6 }); bar.rotateX(Math.PI / 2);
  slab(bar, 0, 0, -472.2, 0);
  const box = (m, w, l, h, x, y, z) => slab(new T.BoxGeometry(w, l, h), m, x, y, z);
  box(4, 10, EXT - 8, .6, 0, -472 - EXT / 2, 57.2);
  for (const s of [-1, 1]) { const mid = 96.5 + s * 21; box(5, 17, 3, 29, 0, -471, mid); box(3, 1.6, 3.4, 11, 0, -470.8, mid + s * 5); for (const x of [-4.7, 4.7]) slab(new T.CylinderGeometry(2, 2, 3.4, 20), 3, x, -470.8, mid - s * 9); }
  box(2, 14, 3, 10, 0, -471, 96.5);

  /* Printed words */
  const add = (to, g, m = ink) => { const o = new T.Mesh(g, m); o.receiveShadow = true; o.raycast = () => {}; (inner[to] || parts[to]).add(o); return m; };
  const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), back = V(-1, 0, 0);
  const name = new T.PlaneGeometry(53, 46, 24, 1).applyMatrix4(new T.Matrix4().makeBasis(Y, Z, X).setPosition(0, -185.5, 94)), np = name.attributes.position;
  const swell = [12.37, 12.46, 12.98, 13.97, 15.75, 18.5];   // the side grows thicker behind the name, every 6 mm from y = -180
  for (let i = 0; i < np.count; i++) { const k = Math.max(0, (np.getY(i) + 180) / 6), j = Math.floor(k); np.setX(i, .12 + swell[j] + (swell[j + 1] - swell[j]) * (k - j)); }
  add('front', uvs(name, [0, 0, 636, 552]));
  glass.push(add('shell', bent(34.85, 27, 76, 25, 63, [660, 0, 608, 464]), print()), add('sleeve', bent(27.95, 21, 70, 96, 179, [0, 580, 930, 300]), print()));
  add('body', bent(39.75, 55, 64, -44, -35.5, [1440, 140, 150, 100])); add('body', bent(39.75, 37, 46, -44, -34.5, [1610, 140, 170, 100]));
  add('front', bent(39.75, 71, 79, -81, -75.5, [1440, 270, 120, 120])); add('front', bent(39.75, 71, 79, -112, -106.5, [1580, 270, 120, 120]));
  const up1 = V(0, -.75, .66), up2 = V(0, -.62, .79);
  for (const [, n, to, x, y, z, u] of [['A', 1300, 'fore', -9.5, -134.8, 27, up1], ['B', 1430, 'fore', -9.5, -126.2, 19.45, up1], ['X', 1560, 'main', 11.1, 261.5, 28.1, up2], ['Y', 1690, 'main', 11.1, 270.1, 17.1, up2]])
    add(to, flat(V(x, y, z).addScaledVector(back.clone().cross(u), 2), back, u, 8, 8, [n, 0, 120, 120]));
  add('fore', flat(V(0, -111.8, 7.2).addScaledVector(back.clone().cross(up1), 1.15), back, up1, 7, 7, [1300, 140, 120, 120]));

  /* The room each part takes, for keeping the gun in the picture */
  const boxes = {}; gun.updateMatrixWorld(true);
  for (const n in parts) { const b = new T.Box3(), t = new T.Box3(); parts[n].traverse(o => { if (o.isMesh && o.layers.mask === 1) { o.geometry.computeBoundingBox(); b.union(t.copy(o.geometry.boundingBox).applyMatrix4(o.matrix)); } }); boxes[n] = [0, 1, 2, 3, 4, 5, 6, 7].map(i => V(i & 1 ? b.min.x : b.max.x, i & 2 ? b.min.y : b.max.y, i & 4 ? b.min.z : b.max.z)); }

  inner.coil.visible = false;
  const now = {}, glide = {}; let look = [-24, 13], eye = [...look], frame, through = 0, clear = 0, shot = -1, size = [1, 1], live = true, last = 0, raf = 0, quick = false, slow = false;
  const place = (n, s) => s === 'gone' ? n === 'ext' ? [V(0, -260, 0)] : [V(0, 0, 420)] : PLACES[n][s];
  const set = (n, s) => {
    if (now[n] === s) return;
    const g = parts[n], first = !now[n], was = now[n], [p, q = NONE] = place(n, s);
    if (was === 'gone' && s !== 'gone') { if (n === 'ext' && s === 'apart') g.position.set(0, 290, 420); g.visible = true; }
    now[n] = s;
    if (first || quick) { g.position.copy(p); g.quaternion.copy(q); g.visible = s !== 'gone'; delete glide[n]; }
    else glide[n] = { p0: g.position.clone(), q0: g.quaternion.clone(), p, q, t: 0, dip: (n === 'main' || n === 'fore') && !/off|hand/.test(was + s) ? n === 'fore' ? 85 : 34 : 0 };
    wake();
  };
  /* Camera: the smallest view that holds all parts where they are going */
  const right = V(), up = V(), dir = V(), pt = V();
  const wanted = () => {
    const [a, e] = eye; dir.set(Math.cos(e * rad) * Math.cos(a * rad), Math.cos(e * rad) * Math.sin(a * rad), Math.sin(e * rad)); right.set(-Math.sin(a * rad), Math.cos(a * rad), 0); up.crossVectors(dir, right);
    const t = Math.tan(cam.fov / 2 * rad), tw = t * size[0] / size[1];
    let d = 0, mid = [0, 0]; const all = [];
    const close = through && now.can === 'on' ? ['can', 'main'] : Object.keys(parts);   // looking inside brings the camera nearer
    for (const n of close) if (now[n] !== 'gone') { const [p, q = NONE] = place(n, now[n]); for (const c of boxes[n]) { pt.copy(c).applyQuaternion(q).add(p); all.push([pt.dot(right), pt.dot(up), pt.dot(dir)]); } }
    if (!all.length) return;
    for (let k = 0; k < 4; k++) {   // perspective: nearer parts need more room
      const e1 = [1e9, -1e9, 1e9, -1e9]; const D = d || 4000;
      for (const [x, y, z] of all) { const s = D / (D - z), X = (x - mid[0]) * s, Y = (y - mid[1]) * s; e1[0] = Math.min(e1[0], X); e1[1] = Math.max(e1[1], X); e1[2] = Math.min(e1[2], Y); e1[3] = Math.max(e1[3], Y); }
      mid = [mid[0] + (e1[0] + e1[1]) / 2, mid[1] + (e1[2] + e1[3]) / 2]; d = Math.max((e1[1] - e1[0]) / 2 / tw / .95, (e1[3] - e1[2]) / 2 / t / .8, 1000);
    }
    return [mid[0], mid[1], d];
  };
  const recoil = t => { const k = t < 0 ? 0 : t < .05 ? t / .05 : Math.exp(-(t - .05) * 9) * Math.cos((t - .05) * 13); gun.position.y = 26 * k; gun.rotation.x = 0; tilt.k = k; };
  const tilt = { k: 0 }, butt = V(0, 640, 50);
  const swing = () => { const a = -.03 * tilt.k; gun.quaternion.setFromAxisAngle(X, a); gun.position.copy(butt).applyQuaternion(gun.quaternion).negate().add(butt); gun.position.y += 26 * tilt.k; };
  const step = t => {
    raf = 0; if (!live) return;
    const dt = Math.min((t - last) / 1000, .05) || .016; last = t; let busy = false, moved = false;
    for (const n in glide) {
      const g = glide[n], o = parts[n]; g.t = Math.min(g.t + dt / .85, 1); const k = ease(g.t);
      o.position.lerpVectors(g.p0, g.p, k); o.position.z -= g.dip * Math.sin(Math.PI * k); o.quaternion.slerpQuaternions(g.q0, g.q, k);
      if (g.t === 1) { delete glide[n]; o.visible = now[n] !== 'gone'; } busy = moved = true;
    }
    if (shot >= 0) {   // the trigger, then the core, then the whole gun
      shot += dt * (slow ? .16 : 1); const s = shot, hit = .13;
      inner.trigger.position.y = 5 * (s < .06 ? s / .06 : s < .3 ? 1 : Math.max(0, 1 - (s - .3) / .15));
      if (kick) { inner.core.position.y = s < .1 ? -16 * ease(s / .1) : s < hit ? -16 * (1 - ((s - .1) / (hit - .1)) ** 2) : 0; recoil(s - hit); swing(); }
      if (s > 1) { shot = -1; tilt.k = 0; swing(); inner.trigger.position.y = 0; slow = false; }
      busy = moved = true;
    }
    if (clear !== through) { const d = through - clear; clear = quick || Math.abs(d) < .01 ? through : clear + d * (1 - Math.exp(-dt * 7)); for (const m of glass) { const see = clear > 0; if (!m.map && m.transparent !== see) { m.transparent = see; m.depthWrite = !see; m.needsUpdate = true; } m.opacity = 1 - clear * (m.map ? .8 : .9); } inner.coil.visible = clear > 0; for (const n of ['shell', 'sleeve']) for (const o of inner[n].children) o.castShadow = !o.material.map && clear < .5; busy = moved = true; }
    const soft = quick ? 1 : 1 - Math.exp(-dt * 6), quickly = quick ? 1 : 1 - Math.exp(-dt * 16);
    for (const i of [0, 1]) { const d = look[i] - eye[i]; if (Math.abs(d) > .02) { eye[i] += d * (held ? quickly : soft); busy = true; } else eye[i] = look[i]; }
    const w = wanted();
    if (w) { frame ||= [...w]; for (let i = 0; i < 3; i++) { const d = w[i] - frame[i]; if (Math.abs(d) > .15) { frame[i] += d * soft; busy = true; } else frame[i] = w[i]; } }
    const c = V().addScaledVector(right, frame[0]).addScaledVector(up, frame[1] - frame[2] * Math.tan(cam.fov / 2 * rad) * lift()), e = c.clone().addScaledVector(dir, frame[2]);
    const toWorld = v => v.set(v.x, v.z, -v.y);
    cam.near = Math.max(60, frame[2] - 1100); cam.far = frame[2] + 1400; cam.updateProjectionMatrix(); cam.position.copy(toWorld(e)); cam.lookAt(toWorld(c)); fill.position.copy(cam.position); fill.target.position.copy(c); if (moved || !drawn) gl.shadowMap.needsUpdate = true;
    drawn = true; gl.render(scene, cam); for (const o of veil) o.visible = clear < .5; lines.draw(scene); onDraw?.(); if (busy) wake();
  };
  const lift = () => .07;
  let held = false, drawn = false, kick = true, onDraw;
  const wake = () => { if (!raf && live) { raf = requestAnimationFrame(step); if (performance.now() - last > 100) last = performance.now(); } };
  const ray = new T.Raycaster(), spot = new T.Vector2();
  el.append(gl.domElement);
  const fit = () => { size = [el.clientWidth || 1, el.clientHeight || 1]; gl.setSize(...size); lines.size(...size, gl.getPixelRatio()); cam.aspect = size[0] / size[1]; cam.updateProjectionMatrix(); frame = null; wake(); };
  const watch = new ResizeObserver(fit); watch.observe(el); fit();
  return {
    el: gl.domElement, now, set, wake,
    instant(v) { quick = v; },
    turn(a, e, hold) { look = [a, Math.max(-35, Math.min(75, e))]; held = !!hold; wake(); }, get look() { return look; },
    aim([a, e]) { while (a - look[0] > 180) a -= 360; while (a - look[0] < -180) a += 360; look = [a, e]; held = false; wake(); },
    see(v) { through = +v; wake(); },
    fire(calm) { kick = now.can === 'on' && now.main !== 'off' && now.main !== 'hand'; slow = through > 0 && kick && !calm; if (calm) kick = false; shot = 0; wake(); return now.can === 'on'; },
    pick(x, y) { const b = gl.domElement.getBoundingClientRect(); spot.set((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2); ray.setFromCamera(spot, cam); let o = ray.intersectObject(gun, true).find(h => { for (let p = h.object; p; p = p.parent) if (!p.visible) return false; return true; })?.object, inside; while (o && !(o.name in PLACES)) { if (o.name) inside ||= o.name; o = o.parent; } return o && { part: o.name, inside }; },
    /* Where a part is on the screen, for its label */
    spot(n) {
      const q = boxes[n].map(p => { const v = parts[n].localToWorld(V().copy(p)).project(cam); return [(v.x + 1) / 2 * size[0], (1 - v.y) / 2 * size[1]]; }), xs = q.map(p => p[0]), x0 = Math.min(...xs), x = x0 + (Math.max(...xs) - x0) * (n === 'body' ? .3 : .5), ys = [];
      /* the outline of the box straight above and below its middle, so the word never lies on the part */
      for (const p of q) for (const r of q) if (p[0] <= x && r[0] >= x && r[0] - p[0] > .01) ys.push(p[1] + (r[1] - p[1]) * (x - p[0]) / (r[0] - p[0]));
      return [x, /ext|can|stock/.test(n) ? Math.min(...ys) : Math.max(...ys)];
    },
    /* Where the dot of a part is on the screen: on the side of the part that faces the viewer */
    dot(n) {
      const inner1 = n === 'trigger', o = inner1 ? inner.trigger : parts[n], a = DOTS[n], flat = n === 'fore' && now.fore === 'fold', left = dir.x < 0, c = V();
      if (flat) c.set(0, left ? -163 : -103, a[2]); else c.set(left ? -a[0] : a[0], a[1], a[2]);
      o.localToWorld(c); c.project(cam); return [(c.x + 1) / 2 * size[0], (1 - c.y) / 2 * size[1]];
    },
    set onDraw(f) { onDraw = f; },
    end() { live = false; cancelAnimationFrame(raf); watch.disconnect(); scene.traverse(o => o.geometry?.dispose()); scene.environment.dispose(); lines.end(); gl.dispose(); gl.forceContextLoss(); gl.domElement.remove(); },
  };
};

/* ───────── The controls around it ───────── */
let open;
const ORDER = ['short', 'long', 'more', 'apart', 'grips'];
const WIDE = { short: 1138, long: 1318, more: 1631, apart: 1273, grips: 480 };   // widths of the small pictures, all at one scale except the grips
const build = () => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), me = { mode: 'short', see: false, say: 'short' };
  const tag = (n, c) => { const e = document.createElement(n); e.className = c; return e; };
  const box = tag('div', 'vfc3d'), stage = tag('div', 'vfc3d-stage'), poster = new Image(), tip = tag('div', 'vfc3d-tip'), names = tag('div', 'vfc3d-names'), dots = tag('div', 'vfc3d-dots'), row = tag('div', 'vfc3d-row'), say = tag('p', 'vfc3d-say'), left = tag('div', 'vfc3d-set'), right = tag('div', 'vfc3d-act'), hide = v => { left.hidden = right.hidden = v; };
  poster.src = 'assets/img/slingshot-3d.webp'; say.setAttribute('role', 'status'); tip.hidden = true; hide(true); tip.setAttribute('aria-hidden', 'true'); names.setAttribute('aria-hidden', 'true'); left.setAttribute('role', 'group');
  const key = (to, k, act) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.key = k; b.addEventListener('click', act); to.append(b); return b; };
  const keys = {}; for (const k of ORDER) keys[k] = key(left, k, () => choose(k));
  const fire = key(right, 'fire', () => shoot()), see = key(right, 'see', () => { me.see = !me.see; me.m.see(me.see); if (me.see && (me.m.now.can === 'gone')) choose('short'); tell(me.see ? 'inside' : me.mode); });
  for (const k of ORDER) { const i = new Image(); i.src = `assets/img/vfc-${k}.webp`; i.alt = ''; i.style.setProperty('--w', WIDE[k]); keys[k].append(i); }
  fire.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8h26M6 8l3.4 14.5a3 3 0 0 0 3 2.5H25V8"/><path class="red" d="M15.5 9.5c3.4 3 3.6 7.5 .4 11"/></svg>';
  see.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="7" width="22" height="18" rx="4" stroke-dasharray="3 3"/><path class="red" d="M2 16h26"/><path d="M14 11v10M17.5 11v10M21 11v10M24.5 11v10"/></svg>';
   stage.append(poster, names, dots, tip); row.append(say, right); box.append(stage, row, left);
  const spots = {}; for (const n in DOTS) { const b = spots[n] = key(dots, n, () => tap(n === 'trigger' ? { part: 'main', inside: n } : { part: n })); b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hint(n, e.clientX, e.clientY); }); b.addEventListener('pointerleave', () => { tip.hidden = true; }); }
  const labels = {}; for (const n in PLACES) names.append(labels[n] = document.createElement('span'));

  const title = (b, t) => { b.setAttribute('aria-label', t); b.dataset.name = t; };
  const tell = k => { me.say = k; write(); };
  const write = () => {
    const w = me.words; if (!w) return;
    poster.alt = w.alt; me.m?.el.setAttribute('aria-label', w.alt); left.setAttribute('aria-label', w.group);
    const head = w.keys[me.say] || (me.say === 'inside' ? w.keys.see : w.parts[me.say.split('-')[0]] || w.parts.trigger);
    say.innerHTML = me.m ? `<b>${head}</b><span>${w.say[me.say]}</span>` : `<span>${w.loading}</span>`;
    for (const k of ORDER) { title(keys[k], w.keys[k]); keys[k].setAttribute('aria-pressed', !!me.m && Object.keys(PLACES).every(n => me.m.now[n] === VIEWS[k][n])); }
    title(fire, w.keys.fire); title(see, me.see ? w.keys.close : w.keys.see); see.setAttribute('aria-pressed', me.see);
    for (const n in labels) labels[n].textContent = w.parts[n];
    names.hidden = me.mode !== 'apart';
    if (me.m) for (const n in spots) { const to = n === 'trigger' ? 'fire' : next(n); spots[n].hidden = me.mode === 'apart' || me.mode === 'grips' || !to || me.m.now[n] === 'gone' || me.see && n !== 'trigger'; if (to) spots[n].setAttribute('aria-label', `${w.parts[n]}: ${to === 'fire' ? w.do.fire : w.do[`${n}-${to}`]}`); } box.classList.toggle('near', me.see);
  };
  /* On a narrow screen the gun is seen more from the end, so it stays large */
  const side = ([a, e]) => stage.clientWidth < 700 ? [a < 0 ? a - 22 : a + 14, e + 4] : [a, e];
  const choose = k => {
    const v = VIEWS[k]; me.mode = k; me.m.instant(calm.matches);
    for (const n in PLACES) me.m.set(n, v[n]);
    me.m.aim(side(v.look)); tell(k); tip.hidden = true;
    if (k === 'grips' && me.see) { me.see = false; me.m.see(false); write(); }
  };
  const shoot = () => {
    const n = me.m.now, held = n.main === 'front' || n.main === 'rear'; me.m.fire(calm.matches);
    tell(!held ? 'loose' : n.can !== 'on' ? 'empty' : me.see ? 'slow' : 'shot');
  };
  /* What a tap on a part does: the next state, or nothing */
  const next = n => {
    const s = me.m.now, at = s[n];
    if (n === 'body' || me.mode === 'grips') return;
    if (at === 'off' || at === 'apart') return { front: 'on', ext: 'on', can: 'on', main: s.stock === 'out' ? 'rear' : 'front', fore: 'front' }[n];
    if (n === 'front') return;
    if (n === 'can' || n === 'ext') return 'off';
    if (n === 'stock') return at === 'in' ? 'out' : 'in';
    if (n === 'main') return at === 'front' ? 'rear' : 'front';
    return at === 'fold' ? 'front' : at === 'front' && s.main !== 'front' ? 'mid' : 'fold';
  };
  const hint = (n, x, y) => {
    const w = me.words, b = stage.getBoundingClientRect(), to = n === 'trigger' ? 'fire' : next(n);
    tip.innerHTML = `<b>${w.parts[n]}</b>${to ? `<br>${to === 'fire' ? w.do.fire : w.do[`${n}-${to}`]}` : ''}`; tip.hidden = false;
    tip.style.transform = `translate(${Math.min(x - b.left + 16, b.width - tip.offsetWidth - 8)}px,${Math.max(8, y - b.top - tip.offsetHeight - 12)}px)`;
  };
  const tap = hit => {
    if (!hit) return; if (hit.inside === 'trigger') return shoot();
    const n = hit.part, to = next(n); if (!to) return;
    me.m.instant(calm.matches);
    if (n === 'main' && to === 'front' && me.m.now.fore === 'mid') me.m.set('fore', 'front');
    // A part can only hang on something: with the front section off, it goes on first
    if ((n === 'ext' && to === 'on' || n === 'main' && to === 'front' || n === 'fore' && to === 'front') && me.m.now.front === 'off') me.m.set('front', 'on');
    me.m.set(n, to); tell(`${n}-${to}`); tip.hidden = true;
  };
  const wire = m => {
    const c = m.el; let down, moved, wait;
    c.tabIndex = 0; c.setAttribute('role', 'img');
    c.addEventListener('pointerdown', e => { if (e.button) return; down = { x: e.clientX, y: e.clientY, look: [...m.look], last: e.clientX, v: 0, t: e.timeStamp }; moved = false; c.setPointerCapture(e.pointerId); tip.hidden = true; });
    c.addEventListener('pointermove', e => {
      if (down) {
        const dx = e.clientX - down.x, dy = e.clientY - down.y; if (!moved && Math.hypot(dx, dy) < 6) return;
        moved = true; c.classList.add('turning'); down.v = down.v * .5 + (e.clientX - down.last) / Math.max(4, e.timeStamp - down.t) * .5; down.last = e.clientX; down.t = e.timeStamp; m.turn(down.look[0] - dx * .35, down.look[1] + (e.pointerType === 'mouse' ? dy * .3 : 0), true); return;
      }
      if (e.pointerType !== 'mouse' || wait) return;
      wait = requestAnimationFrame(() => {
        wait = 0; if (down) return; const hit = m.pick(e.clientX, e.clientY); tip.hidden = !hit; c.classList.toggle('can', !!hit && (hit.inside === 'trigger' || !!next(hit.part)));
        if (hit) hint(hit.inside === 'trigger' ? 'trigger' : hit.part, e.clientX, e.clientY);
      });
    });
    const up = e => { c.classList.remove('turning'); if (!down) return; const was = down; down = null; m.turn(m.look[0] - (moved && !calm.matches && e.timeStamp - was.t < 60 ? Math.max(-40, Math.min(40, was.v * 45)) : 0), m.look[1]); if (!moved && e.type === 'pointerup') tap(m.pick(was.x, was.y)); };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('pointerleave', () => { if (!down) tip.hidden = true; });
    c.addEventListener('keydown', e => { const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key]; if (d) { e.preventDefault(); m.turn(m.look[0] + d[0], m.look[1] + d[1]); } });
    m.onDraw = () => { for (const n in spots) if (!spots[n].hidden) { const [x, y] = m.dot(n); spots[n].style.transform = `translate(${x}px,${y}px)`; } if (me.mode === 'apart') for (const n in labels) { const [x, y] = m.spot(n); labels[n].style.transform = `translate(${x}px,${y}px) translate(-50%,${/ext|can|stock/.test(n) ? 'calc(-100% - 8px)' : '8px'})`; } };
  };
  const load = async () => {
    try {
      const m = await gunModel(stage, () => { me.m = null; box.classList.remove('on'); hide(true); stage.querySelector('canvas')?.remove(); });
      if (me.dead) return m.end();
      me.m = m; m.instant(true); for (const n in PLACES) m.set(n, VIEWS.short[n]); m.aim(side(VIEWS.short.look)); m.instant(false); wire(m); hide(false); box.classList.add('on'); write(); box.dispatchEvent(new CustomEvent('ready'));
    } catch (e) { console.warn('still picture:', e); say.hidden = true; }
  };
  me.box = box; me.speak = w => { me.words = w; write(); }; me.end = () => { me.dead = true; me.m?.end(); box.remove(); };
  load(); return me;
};
/* Puts the model into `slot`; without a slot the running one is closed */
export const put = (slot, words) => {
  if (!slot) { open?.end(); open = null; return; }
  open ||= build(); slot.replaceChildren(open.box); open.speak(words);
};
