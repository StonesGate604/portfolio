/* The system of the Translucent Board Game Assistance System: the table as an exploded view, drawn here from its dimensions,
   and beside it the programs that each picture passes through. The text is real text in both languages. */
const T = {
  en: {
    labels: { camera: 'Camera', hand: 'Hand', pieces: 'Pieces', board: 'Translucent board', led: 'LED board', plate: 'Support plate', frame: 'Aluminium frame', parts: 'Connectors', arduino: 'Arduino' },
    camera: ['Camera', 'Films the table and sends each picture to the computer.'],
    computer: 'Computer',
    opencv: ['OpenCV', 'Looks for the pieces and the hand in each picture.', ['Position of the pieces', 'Position of the hand', 'Gesture']],
    unity: ['Unity', ['Coordinates', 'Turns camera pixels into squares on the map.'], ['Game program', 'Runs the rules. Here it is a small demo, not a complete game.'], ['Light', 'Draws 16 × 16 × 6 colour values, one for each LED.']],
    usb: ['USB driver', 'Sends the values through the serial port, in C#.'],
    arduino: ['Arduino', 'Shows the values on the LED board.'],
  },
  zh: {
    labels: { camera: '摄像头', hand: '手', pieces: '棋子', board: '半透明板', led: 'LED 板', plate: '支撑板', frame: '铝型材框架', parts: '连接件', arduino: 'Arduino' },
    camera: ['摄像头', '从上方拍摄桌面，把每一帧画面传给电脑。'],
    computer: '电脑',
    opencv: ['OpenCV', '在每帧画面里找到棋子和手。', ['棋子的位置', '手的位置', '手势']],
    unity: ['Unity', ['坐标', '把摄像头画面里的像素换算成地图上的格子。'], ['游戏程序', '运行规则。这里是一个小演示，不是完整的游戏。'], ['灯光', '把结果画成 16 × 16 × 6 个颜色值，每颗 LED 对应一个。']],
    usb: ['USB 驱动', '用 C# 通过串口把颜色值发出去。'],
    arduino: ['Arduino', '把颜色值显示在 LED 板上。'],
  },
};

/* Table coordinates: u runs along the long side (0 to 48 lights), v along the short side (0 to 32), z is up */
const at = (u, v, z) => [240 + u * 5.2 - v * 5.2, 236 + u * 2.35 + v * 2.35 - z];
const poly = (points, fill, more = '') => `<path d="M${points.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}Z" fill="${fill}" ${more}/>`;
const flat = (u, v, U, V, z, fill, more) => poly([at(u, v, z), at(U, v, z), at(U, V, z), at(u, V, z)], fill, more);
const box = (u, v, U, V, z, h, [top, left, right]) =>
  poly([at(u, V, z), at(U, V, z), at(U, V, z + h), at(u, V, z + h)], left) + poly([at(U, v, z), at(U, V, z), at(U, V, z + h), at(U, v, z + h)], right) + flat(u, v, U, V, z + h, top);
const line = (a, b, more = '') => `<path d="M${a.map(n => n.toFixed(1))}L${b.map(n => n.toFixed(1))}" fill="none" ${more}/>`;

const WHITE = ['#fff', '#e3e3e3', '#cfcfcf'], METAL = ['#e9e9e9', '#cdcdcd', '#b4b4b4'], DARK = ['#3a3a3a', '#111', '#222'];
const Z = { board: 0, led: -124, plate: -242, frame: -384, bar: -508, arduino: -640 };
const LIT = [[13, 12], [32, 18]];

const pawn = (u, v, [light, dark]) => {
  const [x, y] = at(u, v, 0);
  return `<g transform="translate(${x} ${y})"><path d="M-13 0C-13 9 13 9 13 0C13 -6 6 -7 5 -12L3.5 -30H-3.5L-5 -12C-6 -7 -13 -6 -13 0Z" fill="${dark}"/><circle cy="-36" r="8.5" fill="${light}"/></g>`;
};
/* A bar of aluminium profile: a box with its groove */
const bar = (u, v, U, V, z) => box(u, v, U, V, z, 15, METAL) + (U - u > V - v ? line(at(u, V, z + 7.5), at(U, V, z + 7.5)) : line(at(U, v, z + 7.5), at(U, V, z + 7.5)));

const table = L => {
  const leds = [];
  for (let u = 1; u < 48; u += 2) for (let v = 1; v < 32; v += 2) {
    const near = LIT.some(([a, b]) => Math.hypot(u - a, v - b) < 5.4);
    const [x, y] = at(u, v, Z.led);
    leds.push(`<path d="M${(x - 3.6).toFixed(1)} ${y.toFixed(1)}l3.6 -1.65l3.6 1.65l-3.6 1.65Z" fill="${near ? '#f69922' : '#8a8a8a'}"/>`);
  }
  const slots = [0, 1, 2].flatMap(i => [0, 1].map(j => flat(16 * i + 5, 16 * j + 6.5, 16 * i + 11, 16 * j + 9.5, Z.plate + 5, '#f8f8f8')));
  const glow = LIT.map(([u, v]) => { const [x, y] = at(u, v, 0); return `<ellipse cx="${x}" cy="${y}" rx="46" ry="21" fill="url(#sys-glow)" stroke="none"/>`; }).join('');
  const cam = [281, 34], corners = [[0, 0], [48, 0], [48, 32], [0, 32]].map(([u, v]) => at(u, v, 0));
  const label = (key, x, y, end = 520) => `${line([x, y], [end, y], 'stroke-width="1"')}<text x="${end + 8}" y="${y}" dy=".35em">${L[key]}</text>`;
  const [ax, ay] = at(24, 16, Z.arduino), [lx, ly] = at(0, 32, Z.led);
  const hand = `<g transform="translate(350 172) scale(1.2)" stroke-linecap="round" stroke-linejoin="round" fill="none">
    ${[['#000', 3], ['#fff', 0]].map(([c, w]) => `<g stroke="${c}"><path d="M58 -30L34 -14" stroke-width="${25 + w}"/><path d="M36 -13L22 -4" stroke-width="${28 + w}"/><path d="M20 -10L-2 4L-12 20" stroke-width="${8.5 + w}"/><path d="M26 4L8 13L-5 24" stroke-width="${8.5 + w}"/></g>`).join('')}
    <path d="M22 -1L12 5M30 9L20 13M33 1L23 8" stroke="#000" stroke-width="1.5"/><path d="M50 -44L69 -17L84 -27L65 -54Z" fill="#111" stroke="#000" stroke-width="1.5"/></g>`;
  return `<svg class="table" viewBox="0 0 740 988" aria-hidden="true"><defs><radialGradient id="sys-glow"><stop offset="0" stop-color="#f69922" stop-opacity=".85"/><stop offset=".55" stop-color="#f69922" stop-opacity=".4"/><stop offset="1" stop-color="#f69922" stop-opacity="0"/></radialGradient></defs>
  <g stroke="#000" stroke-width="1.4" stroke-linejoin="round">
    ${box(18, 10, 30, 22, Z.arduino, 5, DARK)}${box(20, 12, 24, 15, Z.arduino + 5, 5, METAL)}${flat(22, 17, 28, 20, Z.arduino + 5.5, '#8a8a8a')}
    ${box(-3, 13, 51, 16, Z.bar, 13, METAL)}${box(17, 12, 31, 26, Z.bar + 13, 3, WHITE)}
    ${box(-3, 4, 4, 9, Z.bar, 3, WHITE)}${box(44, 23, 51, 28, Z.bar, 3, WHITE)}${box(-3, 25, 4, 30, Z.bar, 3, WHITE)}${box(44, 2, 51, 7, Z.bar, 3, WHITE)}
    ${box(-1, -1, 2, 2, Z.frame - 16, 34, METAL)}${bar(2, -1, 46, 1.5, Z.frame)}${bar(-1, 2, 1.5, 30, Z.frame)}${box(46, -1, 49, 2, Z.frame - 16, 34, METAL)}${box(-1, 30, 2, 33, Z.frame - 16, 34, METAL)}${bar(46.5, 2, 49, 30, Z.frame)}${bar(2, 30.5, 46, 33, Z.frame)}${box(46, 30, 49, 33, Z.frame - 16, 34, METAL)}
    ${box(0, 0, 48, 32, Z.plate, 5, WHITE)}${slots.join('')}
    ${box(0, 0, 48, 32, Z.led - 4, 4, DARK)}<g stroke="none">${leds.join('')}</g><g stroke="#777" stroke-width="1">${line(at(16, 0, Z.led), at(16, 32, Z.led))}${line(at(32, 0, Z.led), at(32, 32, Z.led))}${line(at(0, 16, Z.led), at(48, 16, Z.led))}</g>
    <g>${flat(0, 0, 48, 32, 0, '#fff', 'fill-opacity=".86"')}${glow}</g>
    <g stroke="#8a8a8a" stroke-width="1" stroke-dasharray="3 5">${corners.map(c => line([cam[0], cam[1] + 8], c)).join('')}</g>
    ${pawn(...LIT[0], ['#f69a72', '#e05b32'])}${pawn(...LIT[1], ['#4a4a4a', '#111'])}
    ${poly([[247, 30], [281, 15], [315, 30], [281, 45]], '#3a3a3a')}${poly([[247, 30], [281, 45], [281, 53], [247, 38]], '#111')}${poly([[315, 30], [281, 45], [281, 53], [315, 38]], '#222')}<ellipse cx="281" cy="52" rx="8" ry="5" fill="#fff"/>
  </g>${hand}
  <g class="back">${line([ax - 64, ay - 2], [24, ay - 2])}${line([24, ay - 2], [24, ly])}${line([24, ly], [lx - 12, ly])}<path class="head" d="M${lx - 4} ${ly}l-13 -7v14Z"/></g>
  <g class="link" stroke="#000">${line([317, 30], [740, 30])}${line([ax + 64, ay - 2], [740, ay - 2])}</g>
  <g stroke="#000"><g class="ends">${label('camera', 317, 30)}${label('arduino', ax + 64, ay - 2)}</g>${label('hand', 448, 128)}${label('pieces', at(...LIT[1], 0)[0] + 10, at(...LIT[1], 0)[1] - 36)}${label('board', at(48, 0, 0)[0] + 2, at(48, 0, 0)[1])}${label('led', at(48, 0, Z.led)[0] + 2, at(48, 0, Z.led)[1])}${label('plate', at(48, 0, Z.plate)[0] + 2, at(48, 0, Z.plate)[1])}${label('frame', at(49, 0, Z.frame)[0] + 2, at(49, 0, Z.frame)[1])}${label('parts', at(51, 2, Z.bar)[0] + 2, at(51, 2, Z.bar)[1])}</g>
  </svg>`;
};

const text = ([h, p]) => `<b>${h}</b><p>${p}</p>`;
export const system = lang => {
  const t = T[lang] || T.en, [cv, look, found] = t.opencv, [unity, map, game, light] = t.unity;
  return `<div class="system">${table(t.labels)}<div class="chain">
    <section class="step"><h3>${t.camera[0]}</h3><p>${t.camera[1]}</p></section><i class="down"></i>
    <section class="step"><h3>${t.computer}</h3>
      <div class="inner"><b>${cv}</b><p>${look}</p><ul>${found.map(f => `<li>${f}</li>`).join('')}</ul></div>
      <div class="inner unity"><b>${unity}</b><div class="map">${text(map)}</div><i class="past"></i><div>${text(game)}</div><div>${text(light)}</div></div>
      <div class="inner">${text(t.usb)}</div>
    </section><i class="down"></i>
    <section class="step"><h3>${t.arduino[0]}</h3><p>${t.arduino[1]}</p></section></div></div>`;
};
