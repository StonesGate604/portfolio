/* The system of the Translucent Board Game Assistance System, redrawn from Kevin's original diagram: every part, note, arrow
   and colour of it is here. The table is drawn from its dimensions; all words are real text, in both languages. */
const T = {
  en: {
    camera: ['Camera', 'AI camera', 'Takes pictures of the table and sends them to the computer for OpenCV to analyse.'],
    hand: ['Hand'], pieces: ['Pieces'],
    board: ['Translucent board', 'Semi-transparent, so the LED light shows on it. It is the map of the game and can be replaced.'],
    led: ['LED board', 'Displays the light.'],
    plate: ['Support plate', 'Supports the LED board.'],
    frame: ['Frame', 'Assembled from aluminium, so the outside is stable.'],
    parts: ['Connectors', 'Join the frame, the Arduino, the LED board and the other parts.'],
    computer: 'Computer',
    opencv: ['OpenCV', 'Analyses the pictures with computer vision and passes the results to Unity.', ['Coordinates of the pieces', 'Coordinates of the hands', 'Result of the gesture detection']],
    unity: ['Unity', 'Organises the information and converts the pixel coordinates of each video frame into map coordinates.',
      ['Game program (script)', 'The rules of the board game have to be turned into a program for the computer. What runs in Unity here is an interactive demo, not a complete board game.'],
      ['Shader', 'The renderer of the LED board. When all programs have run for a frame, it turns the pattern into an array of 16 × 16 × 6 integers.']],
    usb: ['USB driver', 'Calls the serial port through the C# library and sends the data to the Arduino.'],
    arduino: ['Arduino', 'Its program receives the pixel data from the computer over the serial port and shows it on the LED board, much like a display processor.'],
  },
  zh: {
    camera: ['摄像头', 'AI 摄像头', '拍摄桌面，把画面传给电脑，由 OpenCV 分析。'],
    hand: ['手'], pieces: ['棋子'],
    board: ['半透明板', '材料半透明，LED 的光能显示在表面。它就是桌游的地图，可以更换。'],
    led: ['LED 板', '显示灯光。'],
    plate: ['支撑板', '支撑 LED 板。'],
    frame: ['框架', '用铝型材组装，外框稳固。'],
    parts: ['连接件', '连接框架、Arduino、LED 板和其他部件。'],
    computer: '电脑',
    opencv: ['OpenCV', '用计算机视觉程序分析摄像头拍到的画面，把结果交给 Unity。', ['棋子的位置坐标', '手的位置坐标', '手势检测结果']],
    unity: ['Unity', '整理信息，把视频每一帧里的像素坐标换算成地图坐标。',
      ['游戏程序（脚本）', '桌游的规则要先写成程序，才能在电脑上运行。这里在 Unity 里运行的是一个交互演示，不是完整的桌游。'],
      ['着色器', 'LED 板的渲染器。一帧里的所有程序运行完后，它把要显示的图案转换成 16 × 16 × 6 个整数组成的数组。']],
    usb: ['USB 驱动', '用 C# 的底层库调用串口，把数据发送给 Arduino。'],
    arduino: ['Arduino', '烧录在 Arduino 里的程序通过串口接收电脑输出的像素数据，显示在 LED 板上，作用类似显示处理器。'],
  },
};

/* Table coordinates: u runs along the long side (0 to 48 lights), v along the short side (0 to 32), z is up */
const X = 335, Y = 262;
const at = (u, v, z) => [X + u * 6.9 - v * 7.6, Y + u * 3.3 + v * 3.23 - z];
const d = points => 'M' + points.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L');
const poly = (points, fill, more = '') => `<path d="${d(points)}Z" fill="${fill}" ${more}/>`;
const line = (points, more = '') => `<path d="${d(points)}" fill="none" ${more}/>`;
const flat = (u, v, U, V, z, fill, more) => poly([at(u, v, z), at(U, v, z), at(U, V, z), at(u, V, z)], fill, more);
const box = (u, v, U, V, z, h, [top, left, right]) =>
  poly([at(u, V, z), at(U, V, z), at(U, V, z + h), at(u, V, z + h)], left) + poly([at(U, v, z), at(U, V, z), at(U, V, z + h), at(U, v, z + h)], right) + flat(u, v, U, V, z + h, top);
const thin = 'stroke-width="1.1"';

const METAL = ['#dcdcdc', '#b9b9b9', '#a3a3a3'], SHEET = ['#e2e2e2', '#cfcfcf', '#bdbdbd'];
const Z = { board: 0, led: -215, plate: -390, frame: -625, beam: -850, arduino: -1010 };

/* Aluminium profile: a bar with the two slots along each face */
const bar = (u, v, U, V, z, h = 24) => {
  const long = U - u > V - v, on = k => long ? line([at(u, V, z + h * k), at(U, V, z + h * k)], thin) : line([at(U, v, z + h * k), at(U, V, z + h * k)], thin);
  const top = long ? line([at(u, (v + V) / 2, z + h), at(U, (v + V) / 2, z + h)], thin) : line([at((u + U) / 2, v, z + h), at((u + U) / 2, V, z + h)], thin);
  return box(u, v, U, V, z, h, METAL) + (long ? poly([at(u, V, z + h * .4), at(U, V, z + h * .4), at(U, V, z + h * .6), at(u, V, z + h * .6)], '#7d7d7d', thin) : poly([at(U, v, z + h * .4), at(U, V, z + h * .4), at(U, V, z + h * .6), at(U, v, z + h * .6)], '#6d6d6d', thin)) + on(.2) + on(.8) + top;
};
/* A corner post of the same profile, seen as three ribs */
const post = (u, v, z, h) => {
  const s = 2.4, face = (a, b) => poly([[...a], [...b], [b[0], b[1] - h], [a[0], a[1] - h]], '#8f8f8f');
  const l = at(u, v + s, z), m = at(u + s, v + s, z), r = at(u + s, v, z), mid = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const rib = (a, b, c) => poly([a, b, [b[0], b[1] - h], [a[0], a[1] - h]], c, thin);
  return face(l, m) + face(m, r) + rib(l, mid(l, m, .36), '#c4c4c4') + rib(mid(l, m, .64), m, '#c4c4c4') + rib(m, mid(m, r, .36), '#b0b0b0') + rib(mid(m, r, .64), r, '#b0b0b0') + flat(u, v, u + s, v + s, z + h, '#dcdcdc');
};
const screw = ([x, y]) => `<path d="M${(x - 3.5).toFixed(1)} ${(y - 1).toFixed(1)}l7 3M${(x + .8).toFixed(1)} ${(y - 4).toFixed(1)}l-1.5 9" ${thin} fill="none"/>`;
const hole = (u, v, z) => { const [x, y] = at(u, v, z); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="1.7" fill="#fff" ${thin}/>`; };
/* A sheet bent like a Z: a flat top, a step down, and a flange with two holes. dir +1 opens towards v, -1 away from it */
const zed = (u, U, v, len, foot, drop, z, dir) => {
  const a = v + len * dir, b = a + foot * dir;
  const top = flat(u, Math.min(v, a), U, Math.max(v, a), z, SHEET[0]), flange = flat(u, Math.min(a, b), U, Math.max(a, b), z - drop, SHEET[0]);
  const step = poly([at(u, a, z), at(U, a, z), at(U, a, z - drop), at(u, a, z - drop)], SHEET[1]);
  const w = U - u, h = hole(u + w * .25, (a + b) / 2, z - drop) + hole(u + w * .75, (a + b) / 2, z - drop);
  return dir > 0 ? top + step + flange + h : flange + h + top;
};

const pawn = (u, v, [light, base, dark], id) => {
  const [x, y] = at(u, v, 0);
  return `<ellipse cx="${(x - 17).toFixed(1)}" cy="${(y + 5).toFixed(1)}" rx="25" ry="7" fill="#000" fill-opacity=".2" stroke="none"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
    <linearGradient id="${id}"><stop offset="0" stop-color="${dark}"/><stop offset=".45" stop-color="${base}"/><stop offset="1" stop-color="${light}"/></linearGradient>
    <path d="M-21 0V4C-21 15 21 15 21 4V0Z" fill="url(#${id})"/><ellipse rx="21" ry="9.5" fill="${base}"/>
    <path d="M-12 1L-7.5 -36H7.5L12 1C8 6 -8 6 -12 1Z" fill="url(#${id})"/><circle cy="-45" r="12.5" fill="url(#${id})"/><ellipse cx="4" cy="-50" rx="4" ry="3" fill="#fff" fill-opacity=".45" stroke="none"/></g>`;
};

/* The hand about to pick up a piece, after the original pixel drawing */
const HAND = `<g transform="translate(508 88) scale(.23)" stroke-width="8" stroke-linejoin="round">
  <path d="M250 246L198 378Q178 400 152 390L138 350Z" fill="#9c7a5a"/>
  <path d="M322 238L565 222Q566 246 578 262L607 292Q592 322 560 342Q520 368 500 402Q484 428 436 440Q360 444 300 452L196 488Q176 490 178 466Q182 430 214 408Q256 382 330 366Q348 316 320 262Z" fill="#c99c72"/>
  <path d="M345 262L562 246Q540 300 470 330Q400 352 352 396Q300 410 240 440Q300 380 352 366Q366 316 345 262Z" fill="#b98c64" stroke="none" opacity=".55"/>
  <path d="M30 402L88 308Q104 288 138 270L190 186L238 104Q250 84 276 80Q350 64 430 40L520 62L632 78L604 122L565 222Q440 246 322 238L255 242Q214 296 142 350Q112 392 74 420Q32 434 30 402Z" fill="#f0c59d"/>
  <path d="M46 396L102 318Q152 280 200 200L252 108Q300 88 420 62Q360 90 290 118Q250 160 212 226Q160 300 100 350Z" fill="#fde0c3" stroke="none"/></g>`;

const table = () => {
  const leds = [];
  for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) {
    const [x, y] = at(4 + i * 3.64, 4 + j * 3.43, Z.led).map(n => +n.toFixed(1));
    leds.push(`<path d="M${x - 9} ${y}l9 -4.2l9 4.2l-9 4.2Z" fill="#fff"/><path d="M${x - 5} ${y - .5}a5 5 0 0 1 10 0a5 2.3 0 0 1 -10 0Z" fill="#fff" stroke="#000" stroke-width="1.1"/>`);
  }
  const slot = (u, v) => flat(u - 1.3, v - 4.3, u + 1.3, v + 4.3, Z.plate, '#f8f8f8') + poly([at(u - 1.3, v - 4.3, Z.plate), at(u - 1.3, v + 4.3, Z.plate), at(u - 1.3, v + 4.3, Z.plate - 7), at(u - .4, v - 4.3, Z.plate - 3)], '#8a8a8a', thin);
  const slots = [8.5, 24, 39.5].flatMap(u => [8.7, 23.3].map(v => slot(u, v))).join('');
  /* The support plate has cut corners */
  const cut = z => [at(3.4, 1.8, z), at(44.6, 1.8, z), at(46.2, 3.2, z), at(46.2, 28.8, z), at(44.6, 30.2, z), at(3.4, 30.2, z), at(1.8, 28.8, z), at(1.8, 3.2, z)];
  const top = cut(Z.plate), low = cut(Z.plate - 9);
  const F = Z.frame, B = Z.beam, A = Z.arduino;
  /* Corner brackets, pulled out from the corner they close */
  const left = [-6, 0], right = [6, 0], p3 = (u, v, z, [dx, dy]) => { const p = at(u, v, z); return [p[0] + dx, p[1] + dy]; };
  const L = (o, c) => {
    const f = (u, v, U, V, fill) => poly([p3(u, v, F - 26, o), p3(U, V, F - 26, o), p3(U, V, F + 26, o), p3(u, v, F + 26, o)], fill);
    return c === 'left' ? f(-1, 31, -1, 35, '#efefef') + f(-1, 35, 3, 35, SHEET[1]) + screw(p3(1, 35, F - 8, o)) : f(45, -3, 49, -3, '#efefef') + f(49, -3, 49, 1, SHEET[2]) + screw(p3(49, -1, F - 8, o));
  };
  const front = poly([at(43.8, 33, F - 24), at(49, 33, F - 24), at(49, 33, F + 22), at(43.8, 33, F + 22)], SHEET[0]) + poly([at(49, 28, F - 24), at(49, 33, F - 24), at(49, 33, F + 22), at(49, 28, F + 22)], SHEET[1]) + screw(at(46.4, 33, F - 8)) + screw(at(49, 30.5, F - 8));
  const gusset = (u, U, flip) => { const h = 26, e = flip ? [at(u, 18.4, B), at(U - 4, 18.4, B), at(U, 18.4, B + h * .55), at(U, 18.4, B + h), at(u, 18.4, B + h)] : [at(u, 18.4, B + h * .55), at(u + 4, 18.4, B), at(U, 18.4, B), at(U, 18.4, B + h), at(u, 18.4, B + h)]; return poly(e, SHEET[1]); };
  const end = (u, U) => flat(u, 12.5, U, 19.5, B - 4, SHEET[0]) + hole((u + U) / 2, 14, B - 4) + hole((u + U) / 2, 18, B - 4);
  const pcb = (p, z = A + 13) => at(18 + p[0] * 13, 12 + p[1] * 7.6, z), trace = ps => line(ps.map(p => pcb(p)), 'stroke="#19b526" stroke-width="1.7"');
  const C = Y + 131 - 50;
  return `<svg viewBox="0 0 1000 1470" aria-hidden="true"><defs><radialGradient id="sys-top" cx=".52" cy=".56" r=".55"><stop offset="0" stop-color="#f7f7f7"/><stop offset=".45" stop-color="#ececec"/><stop offset="1" stop-color="#d6d6d6"/></radialGradient></defs>
  <g stroke="#000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
    ${box(19, 12.6, 30.5, 19, A, 11, ['#333', '#222', '#555'])}${flat(16.8, 13.6, 19, 17.5, A + 12, '#c9c9c9')}
    ${poly([[0, .06], [.05, 0], [.95, 0], [1, .06], [1, .94], [.95, 1], [.05, 1], [0, .94]].map(p => pcb(p)), '#08760f')}
    ${poly([[.42, .98], [.94, .98], [.97, .72], [.8, .8], [.62, .74]].map(p => pcb(p)), '#0a9a16', 'stroke="none"')}
    ${trace([[.2, .3], [.36, .3], [.42, .44], [.56, .62], [.62, .52], [.9, .6], [.9, .72], [.66, .66]])}${trace([[.18, .62], [.4, .62], [.5, .66]])}${trace([[.36, .16], [.6, .16], [.66, .3], [.92, .34]])}
    ${[[.08, .2], [.1, .86], [.72, .16], [.68, .84], [.94, .9]].map(p => { const [x, y] = pcb(p); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="1.9" fill="#022b05" stroke="none"/>`; }).join('')}
    ${zed(13, 20, 6, 5, 3, 9, B + 100, -1)}
    ${end(-3, 2.5)}${bar(0, 13.8, 48, 18.2, B)}${gusset(1.5, 14, true)}${gusset(34, 46.5, false)}${end(46, 51.5)}
    ${zed(19, 31, 15, 14.5, 4, 13, B + 29, 1)}${hole(21, 18, B + 29)}${hole(29, 18, B + 29)}${hole(21, 26, B + 29)}${hole(29, 26, B + 29)}
    ${zed(-3, 4, 29, 5, 3, 9, B + 22, 1)}${zed(43, 50, 5, 5, 3, 9, B + 22, -1)}
    ${post(-.6, -.6, F - 34, 56)}${bar(1.8, -.6, 46.2, 1.8, F - 4)}${bar(-.6, 1.8, 1.8, 30.2, F - 4)}
    ${post(46.2, -.6, F - 34, 56)}${post(-.6, 30.2, F - 34, 56)}${bar(46.2, 1.8, 48.6, 30.2, F - 4)}${bar(1.8, 30.2, 46.2, 32.6, F - 4)}${post(46.2, 30.2, F - 34, 56)}${front}
    ${L([-26, 2], 'left')}${L([26, 2], 'right')}
    ${poly([...top.slice(2, 7), ...low.slice(2, 7).reverse()], '#9e9e9e')}${poly(top, '#c6c6c6')}${slots}
    ${box(1.8, 1.8, 46.2, 30.2, Z.led - 5, 5, ['#0c0c0c', '#000', '#000'])}<g stroke="none">${leds.join('')}</g>
    ${box(0, 0, 48, 32, -5, 5, ['url(#sys-top)', '#c9c9c9', '#bcbcbc'])}
    ${pawn(13.5, 15, ['#e3c06c', '#d08a5c', '#94506e'], 'sys-a')}${pawn(31, 18, ['#4b8be0', '#2360c4', '#0a1fb8'], 'sys-b')}
    ${(([x, y]) => `<path d="M${x - 14} ${y}v14a14 6.5 0 0 0 28 0v-14Z" fill="#e6e6e6"/>`)(at(20.5, 18.5, C - 8))}${box(17, 11.5, 31, 20, C - 7, 7, ['#2e2e2e', '#1c1c1c', '#444'])}${flat(17, 11.5, 20.6, 20, C, '#5c5c5c')}${flat(21.2, 12.2, 30.4, 19.3, C, '#262626', thin)}
    ${HAND}
  </g>
  <g class="signal">${line([[380, 206], [380, 118]])}${line([[367, 134], [380, 116], [393, 134]])}${line([[300, Y + 131 - A - 6], [14, Y + 131 - A - 6], [14, at(1.8, 30.2, Z.led)[1]], [76, at(1.8, 30.2, Z.led)[1]]])}${line([[60, at(1.8, 30.2, Z.led)[1] - 13], [78, at(1.8, 30.2, Z.led)[1]], [60, at(1.8, 30.2, Z.led)[1] + 13]])}</g>
  <g class="leads"><g class="far">${line([[440, 50], [1070, 50]])}${line([[476, Y + 131 - A - 6], [1000, Y + 131 - A - 6]])}</g><g class="near">${line([[440, 50], [722, 50]])}${line([[476, Y + 131 - A - 6], [722, Y + 131 - A - 6]])}</g>${line([[655, 150], [722, 150]])}${line([[at(31, 18, 0)[0] + 10, at(31, 18, 0)[1] - 44], [722, at(31, 18, 0)[1] - 44]])}${line([at(48, 0, -3), [722, at(48, 0, -3)[1]]])}
    ${line([[at(46.2, 14, Z.led)[0] + 2, at(46.2, 14, Z.led)[1]], [722, at(46.2, 14, Z.led)[1]]])}${line([[at(46.2, 4, Z.plate)[0] + 2, at(46.2, 4, Z.plate)[1]], [722, at(46.2, 4, Z.plate)[1]]])}${line([[at(36, -.6, F + 14)[0], at(36, -.6, F + 14)[1]], [722, at(36, -.6, F + 14)[1]]])}
    ${line([[712, at(49, -1, F)[1] + 26], [712, at(50, 0, B)[1] - 23], [703, at(50, 0, B)[1] - 23]])}${line([[712, Y + 285 - F], [722, Y + 285 - F]])}</g></svg>`;
};
/* Where each note stands, in the units of the drawing */
const NOTES = { camera: 50, hand: 150, pieces: at(31, 18, 0)[1] - 44, board: at(48, 0, -3)[1], led: at(46.2, 14, Z.led)[1], plate: at(46.2, 4, Z.plate)[1], frame: at(36, -.6, Z.frame + 14)[1], parts: Y + 285 - Z.frame, arduino: Y + 125 - Z.arduino };

const ICON = {
  camera: '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M2 8.5a2 2 0 0 1 2-2h2.5L8.5 3.5h7l2 3H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="3.6"/></svg>',
  brain: '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M12 4a2.8 2.8 0 0 0-5.2-.5A3 3 0 0 0 4 7.2 3.3 3.3 0 0 0 2.5 11.5 3.3 3.3 0 0 0 4 16a3.2 3.2 0 0 0 3.5 4A2.6 2.6 0 0 0 12 19.5ZM7 8.5a2.5 2.5 0 0 1 2.5 2M5.5 14.5a2.7 2.7 0 0 1 3.500.5M12 7h4l1.5-1.5M12 12h6M12 17h4l1.5 1.5"/><circle cx="18.8" cy="4.5" r="1.5"/><circle cx="19.7" cy="12" r="1.5"/><circle cx="18.8" cy="19.5" r="1.5"/></svg>',
  arduino: '<svg viewBox="0 0 48 24" class="icon wide" aria-hidden="true"><path d="M24 12C20 5.5 16.5 3.5 12.5 3.5a8.5 8.5 0 0 0 0 17C16.5 20.5 20 18.5 24 12S31.5 3.5 35.5 3.5a8.5 8.5 0 0 1 0 17C31.5 20.5 28 18.5 24 12Z" stroke-width="3.4"/><path d="M9 12h7M32 12h7M35.5 8.5v7" stroke-width="2"/></svg>',
};
const note = ([h, p]) => `<b>${h}</b>${p ? `<p>${p}</p>` : ''}`;
const down = '<i class="down"></i>';

export const system = lang => {
  const t = T[lang] || T.en, [cv, look, found] = t.opencv, [unity, map, game, shader] = t.unity;
  return `<div class="system"><div class="exploded">${table()}<i class="elbow"></i>
    <div class="notes">${Object.entries(NOTES).map(([k, y]) => `<div style="top:${(y / 14.7).toFixed(2)}%"${k === 'camera' || k === 'arduino' ? ' class="near"' : ''}>${note(k === 'camera' || k === 'arduino' ? [t[k][0]] : t[k])}</div>`).join('')}</div></div>
  <div class="chain">
    <section class="step"><h3>${t.camera[0]}<span>${t.camera[1]}</span></h3><div class="does">${ICON.camera}<p>${t.camera[2]}</p></div></section>${down}
    <section class="step"><h3>${t.computer}</h3>
      <div class="inner"><h4>${cv}</h4><div class="does">${ICON.brain}<p>${look}</p></div><ul>${found.map(f => `<li>${f}</li>`).join('')}</ul></div>
      <div class="pair">${down}${down}<i class="past"></i></div>
      <div class="inner"><h4>${unity}</h4><div class="first"><div class="cell"><p>${map}</p></div>${down}<i class="past"></i></div><div class="cell">${note(game)}</div>${down}<div class="cell">${note(shader)}</div></div>${down}
      <div class="inner cell">${note(t.usb)}</div>
    </section>${down}
    <section class="step"><h3>${t.arduino[0]}</h3><div class="does">${ICON.arduino}<p>${t.arduino[1]}</p></div></section></div>
  <dl class="key">${['board', 'led', 'plate', 'frame', 'parts'].map(k => `<div><dt>${t[k][0]}</dt><dd>${t[k][1]}</dd></div>`).join('')}</dl></div>`;
};
