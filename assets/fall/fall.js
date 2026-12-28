// F'all: the cabinet from the CAD, with four working controllers.
// Rules follow the Unity project: each controller pushes the skydiver towards its own side.
import * as T from '../../vendor/three.module.min.js'
import MODEL from './model.js'

const INK = 0x1b1b1b
const SCREEN = { w: 528, h: 297, z: 18.2 }
// Model axes: screen right is +Y, screen up is -X, up is +Z.
export const CONTROLS = {
  joystick: { dir: [-1, 0], color: '#ea4a2c', key: 'ArrowLeft', at: [0, -456, 20], size: [150, 130, 170] },
  drum: { dir: [1, 0], color: '#3f8fe0', key: 'ArrowRight', at: [0, 440, -80], size: [240, 240, 50] },
  yellow: { dir: [0, 1], color: '#f5b72a', key: 'ArrowUp', at: [-326, 118, -80], size: [150, 170, 150] },
  green: { dir: [0, -1], color: '#3fae58', key: 'ArrowDown', at: [326, 118, -80], size: [150, 170, 150] },
}
const JOY = new T.Vector3(0, -441, -78), CRANK = { green: [326.5, 0, -93], yellow: [-326.5, 0, -93] }
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer

const shade = `
float lit(vec3 n){return clamp(.82+.20*n.z+.05*clamp(-n.y,0.,1.)-.10*clamp(n.x,0.,1.),0.,1.02);}`
const solidMat = () => new T.ShaderMaterial({
  vertexColors: true,
  vertexShader: `varying vec3 vN,vC;void main(){vN=mat3(modelMatrix)*normal;vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `varying vec3 vN,vC;${shade}void main(){gl_FragColor=vec4(vC*lit(normalize(vN)),1.);}`,
})
const woodMat = () => new T.ShaderMaterial({
  vertexShader: `varying vec3 vN,q;void main(){vN=normal;q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `varying vec3 vN,q;${shade}
float h(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
 vec3 g=q+1000.;float r=length(q.xz-vec2(-760.,-420.));
 r+=26.*(n(vec3(g.x/150.,g.y/420.,g.z/150.))-.5)+5.*(n(vec3(g.x/40.,g.y/190.,g.z/40.))-.5);
 float k=r/9.5,t=fract(k),late=smoothstep(.35,.86,t)*(1.-smoothstep(.90,1.,t));
 late*=.45+.55*h(vec3(floor(k),3.,7.));
 vec3 a=mix(vec3(.890,.755,.560),vec3(.858,.708,.505),n(vec3(g.x/120.,g.y/500.,g.z/120.)));
 a=mix(a,vec3(.755,.540,.335),late*.62)*(.965+.07*n(vec3(g.x/1.6,g.y/46.,g.z/1.6)));
 gl_FragColor=vec4(a*lit(normalize(vN)),1.);}`,
})
const px = { value: new T.Vector2(1, 1) }, lw = { value: 1.3 }
// Outlines of curved parts: back faces pushed out by a constant width on screen.
const hullMat = new T.ShaderMaterial({
  side: T.BackSide, uniforms: { px, lw },
  vertexShader: `uniform vec2 px;uniform float lw;void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);vec2 n=(projectionMatrix*modelViewMatrix*vec4(normal,0.)).xy/px;p.xy+=normalize(n+1e-6)*px*lw*2.*p.w;gl_Position=p;}`,
  fragmentShader: `void main(){gl_FragColor=vec4(vec3(.106),1.);}`,
})
const lineMat = (alpha = 1) => new T.ShaderMaterial({
  transparent: alpha < 1, side: T.DoubleSide, uniforms: { px, lw, al: { value: alpha } },
  vertexShader: `uniform vec2 px;uniform float lw;attribute vec3 a,b;
void main(){vec4 A=projectionMatrix*modelViewMatrix*vec4(a,1.),B=projectionMatrix*modelViewMatrix*vec4(b,1.);
vec2 d=(B.xy-A.xy)/px;d=length(d)<1e-5?vec2(1,0):normalize(d);vec2 n=vec2(-d.y,d.x);
vec4 p=mix(A,B,position.x);p.xy+=(n*position.y+d*(position.x*2.-1.)*.6)*px*lw;p.z-=.0011*p.w;gl_Position=p;}`,
  fragmentShader: `uniform float al;void main(){gl_FragColor=vec4(vec3(.106),al);}`,
})

function part(name) {
  const g = new T.Group()
  for (const kind of ['solid', 'wood', 'glass']) {
    const m = MODEL[name + '.' + kind]
    if (!m) continue
    if (m.p) {
      const geo = new T.BufferGeometry(), pos = new Int16Array(bytes(m.p)), I = m.big ? Uint32Array : Uint16Array
      geo.setAttribute('position', new T.BufferAttribute(Float32Array.from(pos, v => v / 50), 3))
      geo.setAttribute('normal', new T.BufferAttribute(new Int8Array(bytes(m.n)), 3, true))
      geo.setAttribute('color', new T.BufferAttribute(new Uint8Array(bytes(m.c)), 3, true))
      geo.setIndex(new T.BufferAttribute(new I(bytes(m.i)), 1))
      g.add(new T.Mesh(geo, kind === 'wood' ? woodMat() : solidMat()))
      if (m.h) {
        const hull = new T.BufferGeometry()
        hull.setAttribute('position', geo.attributes.position); hull.setAttribute('normal', geo.attributes.normal)
        hull.setIndex(new T.BufferAttribute(new I(bytes(m.h)), 1))
        g.add(new T.Mesh(hull, hullMat))
      }
    }
    const seg = Float32Array.from(new Int16Array(bytes(m.l)), v => v / 50), buf = new T.InstancedInterleavedBuffer(seg, 6)
    const line = new T.InstancedBufferGeometry()
    line.setAttribute('position', new T.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3))
    line.setIndex([0, 1, 2, 0, 2, 3])
    line.setAttribute('a', new T.InterleavedBufferAttribute(buf, 3, 0)); line.setAttribute('b', new T.InterleavedBufferAttribute(buf, 3, 3))
    const l = new T.Mesh(line, lineMat(kind === 'glass' ? .55 : 1)); l.frustumCulled = false; l.renderOrder = kind === 'glass' ? 3 : 1
    g.add(l)
  }
  return g
}
const pivot = (obj, x, y, z) => { const p = new T.Group(); p.position.set(x, y, z); obj.position.set(-x, -y, -z); p.add(obj); return p }
const image = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })

// ---- What the screen shows -------------------------------------------------
function createSky(diver, title) {
  const W = 1280, H = 720, c = document.createElement('canvas'); c.width = W; c.height = H
  const x = c.getContext('2d'), U = W / 20 // 20 game units across
  const p = { x: 0, y: 0, vx: 0, vy: 0 }, glow = { joystick: 0, drum: 0, yellow: 0, green: 0 }
  let t = 0, tilt = 0, titleT = 0, leaving = false, arrow = null
  const clouds = Array.from({ length: 7 }, (_, i) => ({ a: i * 2.4, r: .25 + (i % 3) * .3, s: i / 7, k: i }))
  const push = (name, force) => {
    const [dx, dy] = CONTROLS[name].dir
    p.vx += dx * force; p.vy += dy * force; glow[name] = Math.min(1, glow[name] + force * .5); leaving = true
    arrow = { name, life: 1 }
  }
  function step(dt) {
    t += dt; if (leaving) titleT += dt * 1.6
    // Soft walls, as in the game: x within 8, y within 5.5 (tightened here so the whole body stays in view).
    for (const [k, v, m] of [['x', 'vx', 7.6], ['y', 'vy', 3.6]]) {
      const o = Math.abs(p[k]) - m
      if (o > 0) p[v] -= Math.sign(p[k]) * o * 40 * dt
      p[v] *= Math.exp(-(o > 0 ? 5 : .75) * dt); p[k] += p[v] * dt
    }
    tilt += (clamp(-p.vx * .07, -.45, .45) - tilt) * (1 - Math.exp(-6 * dt))
    for (const k in glow) glow[k] *= Math.exp(-1.9 * dt)
    if (arrow && (arrow.life -= dt * 1.4) <= 0) arrow = null
  }
  function edge(name) {
    const v = .22 + .78 * glow[name], [dx, dy] = CONTROLS[name].dir
    x.save(); x.translate(W / 2 + dx * W / 2, H / 2 - dy * H / 2); dx ? x.scale(.16, 1) : x.scale(1.5, .16)
    const g = x.createRadialGradient(0, 0, 0, 0, 0, H * .52 * (.8 + .35 * glow[name]))
    g.addColorStop(0, CONTROLS[name].color); g.addColorStop(1, CONTROLS[name].color + '00')
    x.globalAlpha = v; x.fillStyle = g; x.fillRect(-W, -H, 2 * W, 2 * H); x.restore()
  }
  function draw() {
    const bg = x.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, W * .62)
    bg.addColorStop(0, '#b9d2d6'); bg.addColorStop(1, '#a6c6ca'); x.fillStyle = bg; x.fillRect(0, 0, W, H)
    for (const q of clouds) { // clouds rush up past the camera
      const u = (t * .16 + q.s) % 1, z = .15 + u * u * 2.6, d = q.r * z * 620
      x.globalAlpha = Math.min(1, u * 4) * Math.min(1, (1 - u) * 3) * .75; x.fillStyle = '#e9f2f3'
      const cx = W / 2 + Math.cos(q.a) * d - p.x * 6 * z, cy = H / 2 + Math.sin(q.a) * d * .7 + p.y * 6 * z
      x.beginPath()
      for (const [ox, oy, r] of [[-62, 8, 34], [-18, -14, 50], [38, -4, 42], [76, 12, 26], [8, 20, 40]]) { x.moveTo(cx + ox * z + r * z, cy + oy * z); x.arc(cx + ox * z, cy + oy * z, r * z, 0, 7) }
      x.fill()
    }
    x.globalAlpha = 1
    for (const k in glow) edge(k)
    const f = Math.floor(t * 9) % 12, S = 380, fx = W / 2 + p.x * U, fy = H / 2 - p.y * U
    x.save(); x.translate(fx, fy); x.globalAlpha = Math.min(1, titleT * 2.5)
    if (arrow) {
      const [dx, dy] = CONTROLS[arrow.name].dir, e = 1 - arrow.life
      x.save(); x.rotate(Math.atan2(-dy, dx)); x.translate(168 + 30 * Math.sin(Math.min(1, e * 3) * 1.57), 0); x.globalAlpha = Math.min(1, arrow.life * 2.5)
      x.fillStyle = CONTROLS[arrow.name].color; x.beginPath(); x.moveTo(44, 0); x.lineTo(0, -38); x.lineTo(0, -15); x.lineTo(-34, -15); x.lineTo(-34, 15); x.lineTo(0, 15); x.lineTo(0, 38); x.fill(); x.restore()
    }
    x.rotate(tilt + Math.sin(t * 1.3) * .03); x.scale(1 + Math.sin(t * 1.1) * .015, 1 + clamp(p.vy * .02, -.08, .08))
    x.drawImage(diver, f % 4 * 256, (f >> 2) * 256, 256, 256, -S / 2, -S / 2, S, S); x.restore()
    if (titleT < 1) { // the title is made of the things you dodge; it flies off at the first push
      const u = titleT * titleT, s = 1.25 + u * 3
      x.globalAlpha = 1 - titleT; x.drawImage(title, W / 2 - 310 * s, H * .5 - 160 * s, 620 * s, 320 * s); x.globalAlpha = 1
    }
  }
  return { canvas: c, push, step, draw, state: p, title: () => { titleT = 0; leaving = false } }
}

// ---- Cabinet, controllers, input ------------------------------------------
export async function createFall(host, { onUse = () => {} } = {}) {
  const base = new URL('.', import.meta.url)
  const [diver, title] = await Promise.all([image(new URL('diver.webp', base)), image(new URL('title.webp', base))])
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const gl = new T.WebGLRenderer({ antialias: true, alpha: true }); gl.outputColorSpace = T.LinearSRGBColorSpace
  T.ColorManagement.enabled = false
  const el = gl.domElement; el.tabIndex = 0; el.setAttribute('role', 'application')
  el.setAttribute('aria-label', 'Interactive model of the F’all cabinet. Use the arrow keys to work the four controllers.')
  host.append(el)

  const scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 6000); cam.up.set(0, 0, 1)
  scene.add(part('static'))
  const sky = createSky(diver, title), tex = new T.CanvasTexture(sky.canvas); tex.anisotropy = 8
  const plane = new T.PlaneGeometry(SCREEN.w, SCREEN.h); plane.rotateZ(Math.PI / 2)
  const screen = new T.Mesh(plane, new T.MeshBasicMaterial({ map: tex, toneMapped: false })); screen.position.z = SCREEN.z; scene.add(screen)
  const joy = pivot(part('joy'), JOY.x, JOY.y, JOY.z), drum = part('drum')
  const cranks = { green: pivot(part('crankG'), ...CRANK.green), yellow: pivot(part('crankY'), ...CRANK.yellow) }
  scene.add(joy, drum, cranks.green, cranks.yellow)
  const hits = Object.entries(CONTROLS).map(([name, c]) => {
    const m = new T.Mesh(new T.BoxGeometry(...c.size)); m.position.set(...c.at); m.visible = false; m.name = name; scene.add(m); m.updateMatrixWorld(); return m
  })

  const s = { jx: 0, jy: 0, jvx: 0, jvy: 0, tx: 0, ty: 0, joyOn: false, d: 0, dv: 0, spin: { green: 0, yellow: 0 }, ang: { green: 0, yellow: 0 }, w: { green: 0, yellow: 0 }, tick: { green: 0, yellow: 0 } }
  const view = { az: -.2, el: 1.08, taz: -.2, tel: 1.08, uaz: 0, uel: 0 }
  let last = 0, idle = 0, touched = false, demo = 0, held = {}
  const LOOK = { joystick: [-.42, .98], drum: [.3, .98], yellow: [-.12, 1.22], green: [-.2, .86] }
  let close = false, near = 0 // close: the camera looks straight at the screen
  let game = null // set once the Unity game is on the screen
  const look = n => { [view.taz, view.tel] = close ? [0, 1.5] : game ? [-.06, 1.2] : LOOK[n] }

  const fire = (name, f, user) => { game ? game.press(name) : sky.push(name, f); onUse(name, user) }
  const act = { // one press: the controller moves by itself, and the push comes from that movement
    joystick(user) { s.tx = 0; s.ty = -1; s.auto = .22; s.user = user },
    drum(user) { s.dv = -150; fire('drum', 2.6, user) },
    green(user) { s.spin.green += Math.PI * 2; s.user = user },
    yellow(user) { s.spin.yellow += Math.PI * 2; s.user = user },
  }
  const use = (name, user = true) => { if (user) { idle = 0; touched = true } look(name); act[name](user) }

  function size() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return
    const r = Math.min(devicePixelRatio || 1, 2); gl.setPixelRatio(r); gl.setSize(w, h)
    px.value.set(1 / (w * r), 1 / (h * r)); lw.value = clamp(w / 900, .62, 1.3) * r
    cam.userData = { w, h }
  }
  const ro = new ResizeObserver(size); ro.observe(host); size()

  function frame(dt) {
    // joystick: follows the hand, springs back when released
    if (s.auto > 0 && (s.auto -= dt) <= 0 && !drag) s.tx = s.ty = 0
    const free = s.tx === 0 && s.ty === 0, k = free ? 190 : 420, damp = free ? 11 : 30
    s.jvx += ((s.tx - s.jx) * k - s.jvx * damp) * dt; s.jvy += ((s.ty - s.jy) * k - s.jvy * damp) * dt; s.jx += s.jvx * dt; s.jy += s.jvy * dt
    const m = Math.hypot(s.jx, s.jy)
    if (!s.joyOn && !free && m > .6) { s.joyOn = true; fire('joystick', 2.6, s.user) } else if (s.joyOn && m < .4) s.joyOn = false
    joy.rotation.set(-s.jy * .34, s.jx * .34, 0)
    // drum: the skin dips and rings
    s.dv += (-s.d * 2600 - s.dv * 26) * dt; s.d += s.dv * dt; drum.position.z = clamp(s.d, -7, 4)
    // cranks: every 20 degrees sends one small push, like the encoder in the cabinet
    for (const n of ['green', 'yellow']) {
      const go = (s.spin[n] - s.ang[n]) * (1 - Math.exp(-(drag?.name === n ? 26 : 5) * dt)); s.ang[n] += go
      s.tick[n] += Math.abs(go)
      while (s.tick[n] > .349) { s.tick[n] -= .349; fire(n, .15, s.user) }
      cranks[n].rotation.y = s.ang[n]
    }
    for (const c in held) if (held[c] > 0 && (held[c] -= dt) <= 0) { act[c](true); held[c] = .32 }
    // nobody there: show each controller in turn
    idle += dt
    if (idle > 5 && !drag) { view.uaz *= Math.exp(-1.5 * dt); view.uel *= Math.exp(-1.5 * dt) } // turn back to the front
    if (!game && !calm && !drag && idle > (touched ? 9 : 2.2)) {
      if ((demo -= dt) <= 0) { const o = ['joystick', 'yellow', 'drum', 'green'], n = o[frame.n = ((frame.n ?? -1) + 1) % 4]; use(n, false); demo = 2.1 }
    }
    if (game) gameTex.needsUpdate = true; else { sky.step(dt); sky.draw(); tex.needsUpdate = true }
    const e = 1 - Math.exp(-2.6 * dt)
    near += ((close ? 1 : 0) - near) * (calm ? 1 : 1 - Math.exp(-4 * dt))
    view.az += (view.taz + view.uaz - view.az) * e; view.el += (clamp(view.tel + view.uel, .6, 1.5) - view.el) * e
    aim()
  }
  const V = new T.Vector3(), N = new T.Vector3(), corners = []
  for (const a of [-1, 1]) for (const b of [-1, 1]) corners.push([a * 384, b * 553, 25], [a * 292, b * 449, -193], [a * 120, b * 584, -90], [a * 392, 60 + b * 125, -158], [a * 392, 60 + b * 125, -20])
  function aim() {
    const { w, h } = cam.userData; if (!w) return
    cam.position.set(Math.cos(view.az) * Math.cos(view.el), Math.sin(view.az) * Math.cos(view.el), Math.sin(view.el)).multiplyScalar(2500)
    cam.lookAt(0, 0, -30); cam.updateMatrixWorld()
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9
    for (const c of corners) { V.set(...c); if (near > .001) V.lerp(N.set(Math.sign(c[0]) * 200, Math.sign(c[1]) * 280, 18), near); V.applyMatrix4(cam.matrixWorldInverse); x0 = Math.min(x0, V.x); x1 = Math.max(x1, V.x); y0 = Math.min(y0, V.y); y1 = Math.max(y1, V.y) }
    const z = Math.max((x1 - x0 + 40) / w, (y1 - y0 + 40) / h) / 2, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    cam.left = cx - z * w; cam.right = cx + z * w; cam.top = cy + z * h; cam.bottom = cy - z * h; cam.updateProjectionMatrix()
  }

  // Pointer: drag a controller to work it, tap it for one action, drag anywhere else to turn the cabinet
  let drag = null
  const ray = new T.Raycaster(), P = new T.Vector2()
  const pick = e => { const r = el.getBoundingClientRect(); P.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(P, cam); for (const h of hits) h.visible = true; const q = ray.intersectObjects(hits)[0]; for (const h of hits) h.visible = false; return q?.object.name }
  el.addEventListener('touchstart', e => { if (pick(e.touches[0])) e.preventDefault() }, { passive: false })
  el.style.touchAction = 'pan-y'
  el.addEventListener('pointerdown', e => {
    if (e.button) return
    const name = pick(e); idle = 0; el.classList.add('by-pointer'); el.focus({ preventScroll: true }); el.setPointerCapture(e.pointerId)
    drag = { name, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: 0 }
    if (name) { touched = true; s.user = true; s.auto = 0; if (name === 'drum') use('drum'); if (name === 'yellow') look('yellow') }
    el.style.cursor = 'grabbing'
  })
  el.addEventListener('pointermove', e => {
    if (!drag) { el.style.cursor = pick(e) ? 'grab' : ''; return }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.hypot(dx, dy); idle = 0
    if (drag.name === 'joystick') { // screen drag, turned into the cabinet's own axes
      const a = view.az, ux = (e.clientX - drag.x0) / 46, uy = (e.clientY - drag.y0) / 46, l = Math.max(1, Math.hypot(ux, uy))
      s.tx = (uy * Math.cos(a) - ux * Math.sin(a)) / l; s.ty = (ux * Math.cos(a) + uy * Math.sin(a)) / l
    } else if (CRANK[drag.name]) s.spin[drag.name] += (dy - dx * .4) / 38
    else if (!drag.name) { view.uaz = clamp(view.uaz - dx * .006, -1.3, 1.3); view.uel = clamp(view.uel + dy * .005, -.5, .5) }
  })
  const up = () => { if (!drag) return; const d = drag; drag = null; el.style.cursor = ''; s.tx = s.ty = 0; if (d.moved < 6 && d.name && d.name !== 'drum') use(d.name) }
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  const byKey = k => Object.keys(CONTROLS).find(n => CONTROLS[n].key === k)
  el.addEventListener('keydown', e => { const n = byKey(e.key); if (!n) return; e.preventDefault(); el.classList.remove('by-pointer'); if (e.repeat) return; use(n); held[n] = .4 })
  el.addEventListener('keyup', e => { const n = byKey(e.key); if (n) held[n] = 0 })
  el.addEventListener('blur', () => { held = {} })

  let seen = true, raf = 0
  const io = new IntersectionObserver(r => { seen = r[0].isIntersecting }); io.observe(host)
  const loop = now => { raf = requestAnimationFrame(loop); const dt = Math.min(.033, (now - last) / 1000 || 0); last = now; if (!seen) return; for (let i = 0; i < 2; i++) sim(dt / 2, i); gl.render(scene, cam) }
  const sim = (dt, i) => frame(dt, i)
  raf = requestAnimationFrame(loop)
  const at = n => { V.set(...CONTROLS[n].at).project(cam); const q = el.getBoundingClientRect(); return [q.left + (V.x + 1) / 2 * q.width, q.top + (1 - V.y) / 2 * q.height] }
  let gameTex = null
  function setGame(g) { // swap the light preview for the real game
    game = g; gameTex = new T.CanvasTexture(g.canvas); gameTex.anisotropy = 8; gameTex.generateMipmaps = false; gameTex.minFilter = T.LinearFilter
    screen.material.map = gameTex; screen.material.needsUpdate = true; look('drum'); view.uaz = view.uel = 0
  }
  const setClose = v => { close = v; look('drum'); view.uaz = view.uel = 0 }
  return { setGame, setClose, use, at, el, sky, view, scene, state: s, destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); gl.dispose(); el.remove() } }
}
