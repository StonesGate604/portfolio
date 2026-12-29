/* Tap & Trap on the page: the parts from the team's CAD files on a board in three.js, two pawns for the visitor and two for the computer.
   The rules are in js/taprules.js, the parts (about 1.3 MB) in assets/model/tap-trap.js. Lengths are millimetres. */
import * as T from '../vendor/three.module.min.js';
import { Game, HOUSE, BOARD, N, rc, JUMP2, DEATH, SHIELD } from './taprules.js';
import { words, cardFace, cardBack } from './trap.js';

const SAY = {
  en: {
    names: { red: 'Red', black: 'Black', green: 'Green', blue: 'Blue' }, start: 'Play a round', again: 'Play again', end: 'End turn', cancel: 'Cancel', stop: 'Start over',
    intro: ['You play Blue and Green, the computer plays Red and Black.', 'Every pawn heads for the opposite corner. The first one to arrive wins for the team.'],
    mine: n => `Your turn: ${n}`, theirs: n => `Computer: ${n}`, ap: n => `${n} ${n === 1 ? 'point' : 'points'} left`, cost: n => `${n} ${n === 1 ? 'point' : 'points'}`, fight: 'Fight, 1 point', goal: 'Goal',
    move: 'Choose a space with a dot. Point at it to see the cost.', none: 'No points left for a move. Play a card or end your turn.', stuck: n => `${n} is stuck and cannot move this turn.`,
    order: 'Everyone rolls. The highest begins.', begins: n => `${n} begins.`, tie: 'A tie. They roll again.', duel: (a, x, b, y) => `${a} rolls ${x}, ${b} rolls ${y}.`,
    draws: (n, c) => `${n} draws ${c}.`, secret: n => `${n} draws a trap.`, sets: (n, l) => `${n} sets trap ${l}.`, springs: (n, c) => `${n} steps on a trap: ${c}.`, saved: (n, c) => `${c} protects ${n}.`, dead: n => `${n} dies and comes back.`, lava: n => `${n} stood in a river that turned to lava.`,
    home: n => `${n} will come back here after dying.`, roll: (n, d) => `${n} rolls ${d}: ${d > 3 ? 'nothing happens' : 'stuck'}.`, used: (n, c) => `${n} plays ${c}.`,
    jump: 'Choose where to land.', trap1: (c, n) => `${c}: choose where to set it. It covers ${n === 1 ? 'one space' : 'two spaces'}. The computer sees the tile, not the effect.`, trap2: 'Now choose the space next to it.', got: (n, c) => `${n} draws ${c}. Choose it under “Your traps, to set” to set it on the board.`, laid: 'Traps on the board', unknown: 'Effect unknown', danger: l => `trap ${l}, effect unknown`, safe: 'your own trap, safe', full: 'Five traps are on the board. That is the limit.', auto: 'Works by itself when you need it.',
    hand: 'Cards', traps: 'Your traps, to set', rounds: n => `${n} ${n === 1 ? 'round' : 'rounds'}`, won: 'Your team wins', lost: 'The computer wins', wonBy: n => `${n} reached the opposite corner.`, board: 'The board. Arrow keys choose a space, Enter plays it.', at: (r, c, k) => `Row ${r}, column ${c}: ${k}`,
  },
  zh: {
    names: { red: '红棋', black: '黑棋', green: '绿棋', blue: '蓝棋' }, start: '玩一局', again: '再玩一局', end: '结束回合', cancel: '取消', stop: '重新开始',
    intro: ['你控制蓝棋和绿棋，电脑控制红棋和黑棋。', '每个棋子都要走到对面的角。只要有一个先到，整队就赢。'],
    mine: n => `轮到你：${n}`, theirs: n => `电脑：${n}`, ap: n => `还剩 ${n} 点`, cost: n => `${n} 点`, fight: '战斗，1 点', goal: '终点',
    move: '选一个带圆点的格子。指着它可以看到要花几点。', none: '点数不够再走了。可以出卡，或者结束回合。', stuck: n => `${n}被困住了，这一回合不能走。`,
    order: '每人掷一次骰子，最大的先走。', begins: n => `${n}先走。`, tie: '点数一样，再掷一次。', duel: (a, x, b, y) => `${a}掷出 ${x}，${b}掷出 ${y}。`,
    draws: (n, c) => `${n}抽到${c}。`, secret: n => `${n}抽了一张陷阱卡。`, sets: (n, l) => `${n}放下陷阱 ${l}。`, springs: (n, c) => `${n}踩到陷阱：${c}。`, saved: (n, c) => `${c}保护了${n}。`, dead: n => `${n}死亡，回到复活的地方。`, lava: n => `${n}所在的河流变成了岩浆。`,
    home: n => `${n}以后会在这里复活。`, roll: (n, d) => `${n}掷出 ${d}：${d > 3 ? '没事' : '被困住'}。`, used: (n, c) => `${n}使用${c}。`,
    jump: '选择落在哪一格。', trap1: (c, n) => `${c}：选择放在哪一格，它占 ${n} 格。电脑看得见位置，看不见作用。`, trap2: '再选旁边的一格。', got: (n, c) => `${n}抽到${c}。在“你的陷阱，可以放下”里选它，就能放到棋盘上。`, laid: '棋盘上的陷阱', unknown: '作用未知', danger: l => `陷阱 ${l}，作用未知`, safe: '自己的陷阱，不会触发', full: '场上已经有五个陷阱，不能再放了。', auto: '需要的时候会自动生效。',
    hand: '手牌', traps: '你的陷阱，可以放下', rounds: n => `${n} 轮`, won: '你的队伍赢了', lost: '电脑赢了', wonBy: n => `${n}走到了对面的角。`, board: '棋盘。用方向键选格子，按回车确定。', at: (r, c, k) => `第 ${r} 行，第 ${c} 列：${k}`,
  },
};
const PAWN = { red: '#cf2b31', black: '#2c2c2f', green: '#16884a', blue: '#2473cf' };
const TILE = { m: '#8f9391', r: '#4ba6ee', l: '#ff5a1f', e: '#aeda32', c: '#f9b41c', t: '#5a48b5', p: '#86deee', trap: '#ea2b92', jump: '#f07a2a' };
const still = matchMedia('(prefers-reduced-motion:reduce)');
const ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, line = c => c < 7 ? -16 - 30 * (6 - c) : 16 + 30 * (c - 7);
const place = i => { const [r, c] = rc(i); return [line(c), -line(r)]; };

/* A bright studio, as for the Reverse Slingshot */
const studio = gl => {
  const s = new T.Scene(), box = (i, w, h, ...at) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i, i, i), side: 2 })); m.position.set(...at); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(50, 16, 12), new T.MeshBasicMaterial({ color: new T.Color(.78, .78, .79), side: T.BackSide })));
  box(4.5, 22, 9, -6, 18, -6); box(2.4, 8, 14, 17, 9, 6); box(1.6, 14, 6, -15, 8, 10);
  const g = new T.PMREMGenerator(gl), env = g.fromScene(s, .03).texture; g.dispose(); return env;
};
const unpack = data => {
  const raw = atob(data.default), bytes = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const [ox, oy, oz, sc] = data.frame, four = n => n + (-n & 3), out = {}; let at = 0;
  for (const [n, count, len] of data.parts) {
    const q = new Uint16Array(bytes.buffer, at, count * 3), d = new Int8Array(bytes.buffer, at + count * 6, count * 3); at = four(at + count * 9);
    const idx = new Uint16Array(bytes.buffer, at, len); at = four(at + idx.byteLength);
    const p = new Float32Array(count * 3), v = new Float32Array(count * 3), o = [ox, oy, oz]; for (let i = 0; i < p.length; i++) { p[i] = o[i % 3] + q[i] * sc; v[i] = d[i] / 127; }
    const g = out[n] = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(v, 3)); g.setIndex(new T.BufferAttribute(idx, 1));
  }
  return out;
};
/* A die: a cube with rounded edges, its pips drawn on */
const PIPS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]], SIDES = [1, 6, 2, 5, 3, 4];   // +x -x +y -y +z -z
const FACE = { 1: [0, -Math.PI / 2, 0], 6: [0, Math.PI / 2, 0], 2: [Math.PI / 2, 0, 0], 5: [-Math.PI / 2, 0, 0], 3: [0, 0, 0], 4: [Math.PI, 0, 0] };
const dieShape = () => { const g = new T.BoxGeometry(24, 24, 24, 8, 8, 8), p = g.attributes.position, n = g.attributes.normal, v = new T.Vector3(), c = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); c.copy(v).clampScalar(-8, 8); v.sub(c).normalize(); n.setXYZ(i, v.x, v.y, v.z); v.multiplyScalar(4).add(c); p.setXYZ(i, v.x, v.y, v.z); } return g; };
const dieSkin = color => SIDES.map(k => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); x.fillStyle = color; x.fillRect(0, 0, 96, 96); x.fillStyle = '#fff'; for (const i of PIPS[k - 1]) { x.beginPath(); x.arc(24 + i % 3 * 24, 24 + (i / 3 | 0) * 24, 8.5, 0, 7); x.fill(); } const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace; return new T.MeshStandardMaterial({ map, roughness: .35 }); });

const build = async (lost) => {
  const shape = unpack(await import('../assets/model/tap-trap.js'));
  const gl = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }), canvas = gl.domElement;
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.toneMapping = T.NeutralToneMapping; canvas.addEventListener('webglcontextlost', lost);
  const scene = new T.Scene(), root = new T.Group(), cam = new T.PerspectiveCamera(24, 1, 200, 5000); root.rotation.x = -Math.PI / 2; scene.add(root);
  scene.environment = studio(gl); scene.environmentIntensity = .62;
  const key = new T.DirectionalLight('#fff', 1.5); key.position.set(-260, 620, 130); key.castShadow = true; Object.assign(key.shadow.camera, { left: -320, right: 320, top: 320, bottom: -320, near: 200, far: 1200 }); key.shadow.mapSize.set(2048, 2048); key.shadow.normalBias = .7; key.shadow.bias = -.0005; key.shadow.radius = 4; key.shadow.intensity = .62; scene.add(key);
  const skin = (color, more) => new T.MeshStandardMaterial({ color, roughness: .48, ...more }), skins = {};
  for (const k in TILE) skins[k] = k === 'r' ? skin(TILE.r, { transparent: true, opacity: .74, roughness: .16 }) : k === 'l' ? skin(TILE.l, { emissive: '#ff3a00', emissiveIntensity: .55 }) : skin(TILE[k]);
  for (const k in PAWN) skins[k] = skin(PAWN[k], { roughness: .3 });
  const mesh = (g, m, shade = true) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = shade; return o; };
  const base = skin('#f4f4f1', { roughness: .55 }); for (let i = 0; i < 4; i++) { const b = mesh(shape.base, base); b.rotation.z = i * Math.PI / 2; root.add(b); }

  /* The page around it */
  const box = document.createElement('div'); box.className = 'tap-game on';
  box.innerHTML = '<div class="tap-panel"><div class="who"><i></i><b></b><span></span></div><ol class="points" aria-hidden="true"></ol><div class="over" hidden><b></b><p></p></div><p class="tap-say" aria-live="polite"></p><ul class="active"></ul><div class="cards"></div><div class="laid-list"></div><div class="do"><button type="button" class="go"></button><button type="button" class="no"></button></div></div><div class="tap-stage"><div class="tap-tip" hidden></div><div class="shown" aria-hidden="true"></div></div>';
  const $ = s => box.querySelector(s), stage = $('.tap-stage'), tip = $('.tap-tip'), shown = $('.shown'), go = $('.go'), no = $('.no'); stage.prepend(canvas); canvas.tabIndex = 0;

  /* Drawing only when something changes */
  let dirty = true, frame = 0, seen = false, ended = false, running = new Set(); const wake = () => { dirty = true; if (!frame && seen && !ended) frame = requestAnimationFrame(tick); };
  const view = { a: 0, e: 53, ta: 0, te: 53 }; let idle = true, clock = 0;
  const look = () => {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    cam.aspect = w / h; const a = view.a * Math.PI / 180, e = view.e * Math.PI / 180, dir = new T.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
    /* The nearest distance at which the whole board is in the picture, and its middle in the middle */
    const v = new T.Vector3(), fit = (d, shift) => { cam.position.copy(dir).multiplyScalar(d); cam.position.y += shift; cam.lookAt(0, shift, 0); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); let x = 0, lo = 9, hi = -9; for (const [i, j, k] of [[-1, -1, -14], [1, -1, -14], [-1, 1, -14], [1, 1, -14], [-1, 1, 46], [1, 1, 46], [-1, -1, 46], [1, -1, 46]]) { v.set(i * 219, k, -j * 219).project(cam); x = Math.max(x, Math.abs(v.x)); lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); } return [x, lo, hi]; };
    let d = 1500, s = 0; for (let n = 0; n < 6; n++) { const [x, lo, hi] = fit(d, s); s += (hi + lo) / 2 * d * Math.tan(12 * Math.PI / 180) / Math.cos(e); d *= Math.max(x, (hi - lo) / 2) / .97; } fit(d, s);
  };
  const tick = now => {
    frame = 0; const dt = Math.min(50, now - clock || 16); clock = now;
    for (const f of [...running]) if (f(dt)) running.delete(f);
    if (idle && !still.matches) { view.ta = Math.sin(now / 5200) * 24; dirty = true; }
    const near = Math.abs(view.ta - view.a) + Math.abs(view.te - view.e) < .05; if (!near) { const k = 1 - Math.exp(-dt / 130); view.a += (view.ta - view.a) * k; view.e += (view.te - view.e) * k; look(); dirty = true; }
    if (running.size) dirty = true;
    if (dirty) { dirty = false; if (tip.on !== undefined) pin(); gl.render(scene, cam); }
    if (running.size || !near || idle && !still.matches) { frame = seen && !ended ? requestAnimationFrame(tick) : 0; }
  };
  /* Something that takes ms milliseconds; when the board is out of sight it waits */
  const play = (ms, f) => new Promise(done => { let t = 0; if (still.matches) ms = Math.min(ms, 1); running.add(dt => { t += dt; f(ease(Math.min(1, t / ms))); if (t >= ms) done(); return t >= ms; }); wake(); });
  const wait = ms => new Promise(done => { let t = 0; running.add(dt => { t += dt; if (t >= ms) done(); return t >= ms; }); wake(); });

  /* Tiles, pawns, marks */
  let game = null, lang = 'en', cells = [], pawns = [], lids = new Map(), homes = new Map();
  const S = () => SAY[lang], name = p => S().names[p.name], title = (deck, i) => words(lang)[deck][i][0];
  const floor = i => { const k = cells[i]?.k; return (k === 'm' ? 4.75 : k === '.' ? -4 : 1.75) + (lids.has(i) ? (k === '.' ? 5.75 : 7.5) : 0); };
  const cone = new T.LatheGeometry([[0, 0], [11, 0], [11.4, .8], [11.4, 3], [10.6, 4.2], [8.6, 6], [6.6, 12], [4.9, 20], [3.9, 27], [3.7, 29], [5, 31], [6.4, 33.6], [7.1, 37], [6.4, 40.4], [4.4, 43], [2, 44], [0, 44.2]].map(p => new T.Vector2(...p)), 36); cone.rotateX(Math.PI / 2);
  const tileOf = (i, k) => { const g = k === 'l' ? shape.r : shape[k], own = k === 's' && game0.pawns.find(p => p.start === i).name; return mesh(g, own ? skins[own] : skins[k]); };
  const game0 = new Game();
  for (let i = 0; i < N * N; i++) { const k = BOARD[i], [x, y] = place(i); cells[i] = { k, o: null }; if (k !== '.') { const o = cells[i].o = tileOf(i, k); o.position.set(x, y, 0); root.add(o); } }
  const swap = async () => {
    const list = cells.map((c, i) => ({ c, i, k: game.kind(i) })).filter(o => o.k !== o.c.k); if (!list.length) return;
    for (const o of list) { o.old = o.c.o; o.new = o.k === '.' ? null : tileOf(o.i, o.k); o.c.k = o.k; o.c.o = o.new; if (o.new) { const [x, y] = place(o.i); o.new.position.set(x, y, -11); root.add(o.new); } }
    const stand = pawns.map((m, i) => [m, m.position.z, game.pawns[i].at]);
    await play(620, t => { for (const o of list) { if (o.old) o.old.position.z = -12 * t; if (o.new) o.new.position.z = -11 * (1 - t); } for (const [m, z, i] of stand) m.position.z = z + (floor(i) - z) * t; for (const [i, l] of lids) l.position.z = lid(i); });
    for (const o of list) if (o.old) root.remove(o.old);
  };
  const lid = i => cells[i].k === '.' ? 0 : cells[i].k === 'm' ? 10 : 7.5;
  for (const p of game0.pawns) { const m = mesh(cone, skins[p.name]), [x, y] = place(p.at); m.position.set(x, y, 1.75); root.add(m); pawns.push(m); }
  const ring = new T.Mesh(new T.RingGeometry(12.6, 15.4, 48), new T.MeshBasicMaterial({ color: '#e05b32', toneMapped: false, transparent: true, depthWrite: false })); ring.visible = false; ring.renderOrder = 2; root.add(ring);
  const dotG = new T.CircleGeometry(4.6, 28), dotM = new T.MeshBasicMaterial({ color: '#111', transparent: true, opacity: .62, toneMapped: false, depthWrite: false }), wayM = new T.MeshBasicMaterial({ color: '#e05b32', toneMapped: false, depthWrite: false }), rimM = new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .85, toneMapped: false, depthWrite: false }), dots = new Map();
  const foeRing = new T.RingGeometry(13.4, 16.4, 48), foeM = new T.MeshBasicMaterial({ color: '#e0201b', toneMapped: false, transparent: true, depthTest: false });
  const mark = (list, foes = []) => {
    for (const o of dots.values()) root.remove(o); dots.clear();
    for (const i of list) { const g = new T.Group(), a = new T.Mesh(new T.CircleGeometry(6, 28), rimM), b = new T.Mesh(dotG, dotM), [x, y] = place(i); b.position.z = .15; g.add(a, b); if (lids.has(i)) { a.position.set(8.5, -8.5, 0); b.position.set(8.5, -8.5, .15); } g.position.set(x, y, floor(i) + 1.2 + (game.on(i) ? 50 : 0)); root.add(g); dots.set(i, g); g.dot = b; }
    for (const i of foes) { const g = new T.Mesh(foeRing, foeM), [x, y] = place(i); g.position.set(x, y, floor(i) + 5); g.renderOrder = 3; root.add(g); dots.set(i, g); }
    wake();
  };
  /* Which space is under the pointer: the pawns first, then the plane of the board */
  const ray = new T.Raycaster(), ground = new T.Plane(new T.Vector3(0, 1, 0), -3), hit = new T.Vector3();
  const under = e => {
    const b = canvas.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: 1 - (e.clientY - b.top) / b.height * 2 }, cam);
    const m = ray.intersectObjects(pawns, false)[0]; if (m && game) { const i = game.pawns[pawns.indexOf(m.object)].at; if (dots.has(i)) return i; }
    if (!ray.ray.intersectPlane(ground, hit)) return -1; const f = v => { const s = Math.sign(v), k = Math.floor((Math.abs(v) - 1) / 30); return k > 6 ? -1 : s < 0 ? 6 - Math.max(0, k) : 7 + Math.max(0, k); }, c = f(hit.x), r = f(hit.z); return c < 0 || r < 0 ? -1 : r * N + c;
  };
  const pin = () => { const [x, y] = place(tip.on), v = new T.Vector3(x, floor(tip.on) + 8, -y).project(cam), w = stage.clientWidth, h = stage.clientHeight; tip.style.transform = `translate(${Math.max(4, Math.min(w - tip.offsetWidth - 4, (v.x + 1) / 2 * w - tip.offsetWidth / 2))}px,${Math.max(4, (1 - v.y) / 2 * h - tip.offsetHeight - 16)}px)`; };
  const point = i => {
    for (const g of dots.values()) if (g.dot) { g.dot.material = dotM; g.dot.scale.setScalar(1); }
    const text = i < 0 || !free ? '' : hint(i); tip.hidden = !text; tip.on = text ? i : undefined; canvas.classList.toggle('can', !!text && dots.has(i));
    if (text) { tip.textContent = text; if (reach?.has(i)) for (const j of game.route(reach, i)) { const g = dots.get(j); if (g?.dot) { g.dot.material = wayM; g.dot.scale.setScalar(j === i ? 1.25 : 1); } } pin(); }
    wake();
  };

  /* The visitor's turn */
  let free = false, reach = null, mode = null, over = null, aim = -1;   // free: a click counts; mode: a card waits for a space
  const hint = i => {
    if (mode) return mode.at.includes(i) ? mode.jump ? title('chance', mode.card) : `${title('trap', mode.card)}, ${game.letter(0)}` : '';
    const p = game.pawn; const t = game.trapAt(i), about = t ? t.team ? S().danger(t.letter) : S().safe : i === p.goal ? S().goal : '', gap = lang === 'zh' ? '，' : ', '; if (reach.has(i)) return [S().cost(reach.get(i).cost), about].filter(Boolean).join(gap); if (t && !game.on(i)) return about[0].toUpperCase() + about.slice(1); if (p.ap && game.foes(p).some(q => q.at === i)) return S().fight; return '';
  };
  const say = t => { $('.tap-say').textContent = t; };
  const ready = () => {   // show what is possible now
    const p = game.pawn; free = true; mode = null; reach = game.reach(p); const foes = p.ap ? game.foes(p).map(q => q.at).filter(i => !reach.has(i)) : [];
    mark(reach.keys(), foes); panel(); if (!lastSaid) say(p.stuck ? S().stuck(name(p)) : reach.size || foes.length ? S().move : S().none); lastSaid = false; point(-1);
  };
  let lastSaid = false, asked = null;
  const act = async f => { if (!free) return; free = false; mark([]); point(-1); panel(); try { await f(); if (game.winner === null) ready(); } catch (e) { if (e !== Game.STOP) throw e; } };
  const choose = i => {
    if (!free || i < 0) return; const p = game.pawn;
    if (mode) {
      if (!mode.at.includes(i)) return;
      if (mode.jump) { const { card } = mode, { d } = mode.list.find(o => o.to === i); return act(() => game.play(p, card, d)); }
      const { card, one } = mode; if (one !== undefined) return act(() => game.set(p, card, [one, i]));
      const next = HOUSE.spaces(card) > 1 ? game.beside(i) : []; if (!next.length) return act(() => game.set(p, card, [i]));
      mode = { card, one: i, at: next }; mark(next); say(S().trap2); point(-1); return;
    }
    if (reach.has(i)) { const way = game.route(reach, i); return act(() => game.walk(p, way)); }
    const q = game.foes(p).find(q => q.at === i); if (q && p.ap) return act(() => game.fight(p, q));
  };
  const hold = (deck, card) => {   // a card from the hand
    if (!free) return; const p = game.pawn;
    if (deck === 'trap') { if (!game.letter(0)) return say(S().full); mode = { card, at: [...BOARD].map((_, i) => i).filter(i => game.mayTrap(i)) }; mark(mode.at); say(S().trap1(title('trap', card), HOUSE.spaces(card))); }
    else if (card <= JUMP2) { const list = game.landing(p, card); mode = { card, jump: true, list, at: list.map(o => o.to) }; mark(mode.at); say(S().jump); }
    else return act(() => game.play(p, card));
    panel(); point(-1);
  };
  const panel = () => {
    const s = S(), p = game?.pawn, mine = p && !p.team; box.classList.toggle('mine', !!mine && free);
    $('.who').hidden = !p || !game.turns || !!over; if (p) { $('.who i').style.background = PAWN[p.name]; $('.who b').textContent = (mine ? s.mine : s.theirs)(name(p)); $('.who span').textContent = s.ap(p.ap); }
    $('.points').innerHTML = p && game.turns && !over ? '<li></li>'.repeat(Math.min(14, p.ap)) : '';
    $('.active').innerHTML = (game?.events || []).map(e => `<li><img src="assets/img/trap-event-${e.card + 1}.webp" width="348" height="316" alt=""><b>${title('event', e.card)}</b><span>${s.rounds(e.left)}</span></li>`).join('');
    const who = p && (mine ? p : null), put = (deck, list, head) => list.length ? `<h4>${head}</h4><ul>${list.map(c => { const [n, , what] = words(lang)[deck][c], self = deck === 'chance' && (c === DEATH || c === SHIELD), ok = free && !self && (deck === 'trap' || game.can(p, c)); return `<li><button type="button" class="${deck}" data-deck="${deck}" data-card="${c}"${ok ? '' : ' disabled'}${mode?.card === c && !!mode.jump === (deck === 'chance') ? ' aria-pressed="true"' : ''}${self ? ` title="${s.auto}"` : ''}><img src="assets/img/trap-${deck}-${c + 1}.webp" width="348" height="316" alt=""><b>${n}</b><span>${what}</span></button></li>`; }).join('')}</ul>` : '';
    $('.cards').innerHTML = who ? put('chance', p.hand, s.hand) + put('trap', game.secret[0], s.traps) : '';
    const playing = game && game.winner === null; go.textContent = !game ? s.start : playing ? s.end : s.again; go.disabled = playing && !(mine && free); no.hidden = !game || !playing; no.textContent = mode ? s.cancel : s.stop;
    const laid = game?.traps || []; $('.laid-list').innerHTML = laid.length ? `<h4>${s.laid}</h4><ul>${laid.map(t => `<li><i class="chip laid">${t.letter}</i><span>${t.team ? s.unknown : title('trap', t.card)}</span></li>`).join('')}</ul>` : '';
  };
  go.addEventListener('click', () => { if (!game || game.winner !== null) return begin(); if (free) { free = false; mode = null; mark([]); point(-1); panel(); asked?.(); } });
  no.addEventListener('click', () => { if (mode) { lastSaid = false; ready(); } else reset(); });
  $('.cards').addEventListener('click', e => { const b = e.target.closest('button'); if (b) hold(b.dataset.deck, +b.dataset.card); });

  /* Drag turns the board, a tap chooses */
  let down = null;
  canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, a: view.ta, e: view.te, far: false }; });
  addEventListener('pointermove', e => { if (!down) return; const x = e.clientX - down.x, y = e.clientY - down.y; if (!down.far && Math.hypot(x, y) > 7) { down.far = true; idle = false; canvas.classList.add('turning'); point(-1); } if (down.far) { view.ta = down.a - x * .3; view.te = Math.max(28, Math.min(82, down.e + (e.pointerType === 'mouse' ? y * .2 : 0))); wake(); } });
  addEventListener('pointerup', e => { const d = down; down = null; canvas.classList.remove('turning'); if (d && !d.far) { const i = under(e); choose(i); } });
  addEventListener('pointercancel', () => { down = null; canvas.classList.remove('turning'); });
  canvas.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !down) { const i = under(e); if (i !== aim) { aim = i; point(i); } } }); canvas.addEventListener('pointerleave', () => { aim = -1; point(-1); });
  canvas.addEventListener('keydown', e => {
    const step = { ArrowUp: -N, ArrowDown: N, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!game || !free) return;
    if (step) { e.preventDefault(); if (aim < 0) aim = game.pawn.at; const i = aim + step; if (i >= 0 && i < N * N && (Math.abs(step) > 1 || (i / N | 0) === (aim / N | 0))) aim = i; point(aim); const [r, c] = rc(aim); canvas.setAttribute('aria-label', `${S().at(r + 1, c + 1, words(lang).kinds[game.kind(aim)]?.[0] || '')} ${hint(aim)}`); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(aim); } else if (e.key === 'Escape' && mode) { lastSaid = false; ready(); }
  });

  /* What happens on the table */
  const tell = t => { say(t); lastSaid = true; };
  const hop = async (m, to, z, high, ms) => { const a = m.position.clone(), [x, y] = place(to); await play(ms, t => { m.position.set(a.x + (x - a.x) * t, a.y + (y - a.y) * t, a.z + (z - a.z) * t + high * 4 * t * (1 - t)); ring.position.set(m.position.x, m.position.y, Math.max(z, m.position.z - 9) + 4.6); }); };
  const reveal = async (html, ms) => { shown.innerHTML = html; shown.className = 'shown in'; await wait(ms); shown.className = 'shown'; };
  const dieG = dieShape(), dice = {}; const cube = p => dice[p.name] ||= dieSkin(PAWN[p.name]);
  const toss = async (list, middle = [0, 0]) => {   // [[pawn, number], …] in the colours of the pawns
    const flat = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), .5), all = list.map(([p, n], i) => { const m = mesh(dieG, cube(p)); m.scale.setScalar(1.5); const end = new T.Quaternion().setFromEuler(new T.Euler(...FACE[n])); const turn = view.a * Math.PI / 180; end.premultiply(flat).premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), turn)); const s = (i - (list.length - 1) / 2) * 52; root.add(m); return { m, end, x: Math.max(-170, Math.min(170, middle[0])) + s * Math.cos(turn), y: Math.max(-150, Math.min(150, middle[1])) + s * Math.sin(turn), ax: new T.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize() }; });
    const q = new T.Quaternion(); await play(850, t => { for (const o of all) { o.m.position.set(o.x, o.y, 74 + 130 * (1 - t) * (1 - t)); o.m.quaternion.copy(o.end).premultiply(q.setFromAxisAngle(o.ax, (1 - t) * 11)); } });
    await wait(900); await play(180, t => { for (const o of all) o.m.scale.setScalar(1.5 * (1 - t) + .001); }); for (const o of all) root.remove(o.m);
  };
  const takeLid = t => { for (const i of t.cells) { root.remove(lids.get(i)); lids.delete(i); } };
  const show = {
    async order(who, rolls) { tell(who.length === 4 ? S().order : S().tie); await toss(who.map((p, i) => [p, rolls[i]])); const top = Math.max(...rolls), best = who.filter((_, i) => rolls[i] === top); if (best.length === 1) { tell(S().begins(name(best[0]))); await wait(500); } },
    async turn(p) { const m = pawns[p.id]; ring.visible = true; ring.position.set(m.position.x, m.position.y, m.position.z + 4.6); lastSaid = false; if (p.stuck) tell(S().stuck(name(p))); panel(); await play(260, t => { m.position.z = floor(p.at) + 40 * t * (1 - t); }); if (p.team) await wait(250); },
    async move(p, from, to) { panel(); await hop(pawns[p.id], to, floor(to), 9, 230); },
    async jump(p, from, to, d) { const a = mesh(shape.jump, skins.jump), [x, y] = place(from), m = pawns[p.id]; a.position.set(x, y, lid(from)); a.rotation.z = -d * Math.PI / 2; root.add(a); tell(S().used(name(p), title('chance', 0))); const z = m.position.z; await play(260, t => { a.position.z = lid(from) + 30 * (1 - t); m.position.z = z + (lid(from) + 6 - z) * t; }); await wait(180); await hop(m, to, floor(to), 34, 460); root.remove(a); },
    async card(deck, c, p) { const own = !p.team; if (deck === 'trap' && !own) { tell(S().secret(name(p))); await reveal(cardBack(lang, 'trap'), 700); } else { tell((deck === 'trap' ? S().got : S().draws)(name(p), title(deck, c))); await reveal(cardFace(lang, deck, c), own ? 1700 : 1150); } panel(); },
    async terrain() { panel(); await swap(); },
    async home(p) { let o = homes.get(p.id); if (!o) { o = mesh(new T.TorusGeometry(10.6, 1.1, 10, 40), skins[p.name]); homes.set(p.id, o); root.add(o); } const [x, y] = place(p.home); o.position.set(x, y, 2.6); tell(S().home(name(p))); wake(); await wait(p.team ? 300 : 600); },
    async set(p, t) { tell(S().sets(name(p), t.letter)); const all = t.cells.map(i => { const o = mesh(shape[t.letter], skins.trap), [x, y] = place(i); o.position.set(x, y, 60); root.add(o); lids.set(i, o); return [o, lid(i)]; }); panel(); await play(420, k => { for (const [o, z] of all) o.position.z = z + 60 * (1 - k); }); if (p.team) await wait(300); },
    async spring(p, t) { tell(S().springs(name(p), title('trap', t.card))); panel(); const up = t.cells.map(i => lids.get(i)); await Promise.all([reveal(cardFace(lang, 'trap', t.card), 1700), play(600, k => { for (const o of up) o.scale.setScalar(1 + .12 * Math.sin(k * Math.PI * 3) * (1 - k)); })]); takeLid(t); const m = pawns[p.id], z = m.position.z; await play(200, k => { m.position.z = z + (floor(p.at) - z) * k; }); },
    async state(p) { panel(); if (p.stuck) { const m = pawns[p.id], x = m.position.x; await play(420, k => { m.position.x = x + Math.sin(k * 25) * 2.4 * (1 - k); }); } },
    async saved(p, c) { tell(S().saved(name(p), title('chance', c))); panel(); await reveal(cardFace(lang, 'chance', c), 1200); },
    async roll(p, d) { tell(S().roll(name(p), d)); await toss([[p, d]], place(p.at)); },
    async duel(p, q, a, b) { const x = place(p.at), y = place(q.at); panel(); await Promise.all([toss([[p, a], [q, b]], [(x[0] + y[0]) / 2, (x[1] + y[1]) / 2]), wait(800).then(() => tell(S().duel(name(p), a, name(q), b)))]); if (a === b) tell(S().tie); },
    async dead(p, from, to, how) { tell((how === 'lava' ? S().lava : S().dead)(name(p))); const m = pawns[p.id], z = m.position.z; await play(420, t => { m.rotation.x = t * Math.PI / 2; m.position.z = z + 5 * t; m.scale.setScalar(1 - .999 * Math.max(0, t * 2 - 1)); }); const [x, y] = place(to); m.position.set(x, y, 0); m.rotation.x = 0; await play(380, t => { m.scale.setScalar(.001 + .999 * t); m.position.z = floor(to) + 30 * (1 - t); }); panel(); if (game.pawn === p) ring.position.set(x, y, floor(to) + 4.6); },
    async used(p, c) { tell(S().used(name(p), title('chance', c))); panel(); await reveal(cardFace(lang, 'chance', c), p.team ? 850 : 700); },
    async rest() { mark([]); },
    async win(p) { ring.visible = false; mark([]); over = p; finish(); const m = pawns[p.id], z = m.position.z; panel(); await play(1500, t => { m.position.z = z + Math.abs(Math.sin(t * Math.PI * 4)) * 26 * (1 - t); }); },
  };
  const finish = () => { const o = $('.over'); o.hidden = !over; $('.tap-say').hidden = !!over; if (!over) return; $('.over b').textContent = over.team ? S().lost : S().won; $('.over p').textContent = S().wonBy(name(over)); tell(`${over.team ? S().lost : S().won}. ${S().wonBy(name(over))}`); };
  const reset = () => {
    if (game) game.stopped = true; game = null; running.clear(); over = null; free = false; mode = null; reach = null; finish(); mark([]); shown.className = 'shown'; tip.hidden = true; tip.on = undefined;
    for (const o of lids.values()) root.remove(o); lids.clear(); for (const o of homes.values()) root.remove(o); homes.clear();
    /* Dice and jump tiles still in the air */
    const stay = new Set([...pawns, ring, ...cells.map(c => c.o).filter(Boolean)]); for (const o of [...root.children]) if (o.isMesh && !stay.has(o) && o.geometry !== shape.base) root.remove(o);
    cells.forEach((c, i) => { if (c.o && c.k !== BOARD[i]) { root.remove(c.o); c.o = null; } const [x, y] = place(i); if (c.k !== BOARD[i]) { c.k = BOARD[i]; if (c.k !== '.') { c.o = tileOf(i, c.k); root.add(c.o); } } c.o?.position.set(x, y, 0); });
    pawns.forEach((m, i) => { const [x, y] = place(game0.pawns[i].at); m.position.set(x, y, 1.75); m.rotation.set(0, 0, 0); m.scale.setScalar(1); }); ring.visible = false; panel(); say(S().intro.join(lang === 'zh' ? '' : ' ')); wake();
  };
  const begin = async () => {
    reset(); idle = false; view.ta = 0; view.te = 53; const g = game = new Game(show); panel();
    try {
      await g.first();
      while (g.winner === null) {
        await g.begin();
        if (g.pawn.team) await g.think(); else await new Promise(done => { asked = done; g.quit = done; ready(); g.check = setInterval(() => { if (g.stopped || g.winner !== null) done(); }, 200); }).finally(() => clearInterval(g.check));
        if (g.stopped) return; if (g.winner === null) await g.end();
      }
      panel();
    } catch (e) { if (e !== Game.STOP) throw e; }
  };

  const sized = new ResizeObserver(() => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; gl.setSize(w, h, false); look(); dirty = false; gl.render(scene, cam); wake(); }), watch = new IntersectionObserver(([e]) => { seen = e.isIntersecting; clock = 0; if (seen) wake(); });
  sized.observe(stage); watch.observe(stage); reset();
  return {
    box, speak(l) { lang = l; canvas.setAttribute('aria-label', S().board); panel(); if (!game) say(S().intro.join(l === 'zh' ? '' : ' ')); else if (over) finish(); else if (free) { const m = mode; lastSaid = false; if (!m) ready(); else say(m.jump ? S().jump : m.one !== undefined ? S().trap2 : S().trap1(title('trap', m.card), HOUSE.spaces(m.card))); } },
    leave() { reset(); idle = true; seen = false; },
    end() { ended = true; cancelAnimationFrame(frame); if (game) game.stopped = true; sized.disconnect(); watch.disconnect(); gl.dispose(); },
    peek: () => ({ game, reach, free, cam, stage, place, choose, hold, ready, mode }),
  };
};

let made = null, slot = null, broken = false;
const near = new IntersectionObserver(async list => {
  if (!list.some(e => e.isIntersecting)) return; near.disconnect(); const s = slot;
  try { made ||= build(() => { broken = true; made?.then(m => m.end()); }); const m = await made; if (slot === s && s?.isConnected) { s.replaceChildren(m.box); m.speak(s.dataset.lang); } } catch (e) { console.warn('no 3D board:', e); }
}, { rootMargin: '500px' });
/* Called on every page: with the place for the board, or with nothing when there is none */
export const put = s => { near.disconnect(); const had = slot; slot = s; if (!s) { if (had) made?.then(m => m.leave()); return; } if (!broken) near.observe(s); };
export const peek = async () => (await made).peek();
