/* Diagrams for Reverse Slingshot, redrawn from Kevin's old site. Coordinates follow the originals, so every part, wire and note sits where it did; words are real text in both languages. */
import SIZES from './sizes.js';

const T = {
  en: {
    ages: [['Original time', 'With cathode ray tubes, games only needed a direction to move in.'], ['2D platform age', 'Characters could do more, so the controller got a cross key and more buttons.'], ['3D age', 'One stick moves the character, the other turns the camera. This became the basic layout.'], ['Multimedia era', 'Stronger vibration, a gyroscope, a touchpad and sound.'], ['VR time', 'Controllers act like human hands, and people use them that way.']],
    ways: [['One controller for everything', 'It stands in for your hands, so it works in most games, and is best at none.'], ['One controller for one kind of game', 'No longer universal, but better in the situation it is made for.']],
    survey: [['What affects the feel of a gun?', 'Open question, how often each word came up', ['Reactive force', 'Sound effects', 'Gun models', 'Gun animation', 'Others']], ['How do you feel about recoil in games?', 'One answer', ['Want regular recoil', 'Hope it is not regular', 'Want no recoil']], ['Would you buy extra gear for a better experience?', 'One answer', ['Yes', 'No']], ['Which shooting games do you like?', 'Several answers', ['Competitive', 'Tactical simulation', 'Story and adventure']]],
    idea: { keys: ['Recoil force, haptic feedback', 'Ergonomics'], refs: [['The trigger of the DualSense', 'A small mechanism behind the trigger of the PS5 controller pushes back when you shoot in a game.'], ['Third-party gun stocks', 'Many VR shooters buy or build one. It holds the controllers and gives the gun a pivot point against the body.']], notes: [['Impact device', 'Its recoil drives the whole grip backwards.'], ['Push-pull electromagnet', 'A DC one may work as the impact device.'], ['Trigger', 'Pressing it fires the impact.']] },
    one: [['Press the button', ''], ['Switch module', 'Takes the signal from the Arduino and powers the electromagnet.'], ['Electromagnet', 'The coil is energised and its iron core hits the body, like the recoil of a gun.'], ['Arduino', 'The control centre. When its output goes high, the switch turns on.'], ['Power supply', 'An external adjustable supply gives the electromagnet its rated voltage.'], ['Push-pull electromagnet', 'With power on, it pushes the iron core out in a straight line.']],
    two: [['Pull the trigger', 'The VR controller sends the signal to the computer.'], ['Computer', 'A script in Unity matches the hits to the firing rate in the game and sends a signal.'], ['Arduino', 'Receives it over the serial cable, then does what it did in the first prototype.']],
    sketch: [['Parts that change', 'A barrel and a handle become a gun. Folding bars become a steering wheel or a blade.'], ['The whole gun', 'Nine attempts at the outline.'], ['The body', 'Barrels, and a body with an opening.'], ['The electromagnet', 'The coil, and the red housing around it.'], ['The grips', 'Seven versions.'], ['From the side', 'With the front grip down, and folded.']],
    hold: ['Press the button', 'Hold the orange dot to keep firing. This is slow motion: the real one changes every 50 ms.', 'Pull the trigger', 'Hold the orange dot to keep firing. This is slow motion: the real one hits up to eight times a second.'],
  },
  zh: {
    ages: [['最初的时代', '显像管时代，游戏只需要控制移动方向。'], ['2D 平台跳跃时代', '角色的动作变多，手柄有了十字键和更多按键。'], ['3D 时代', '一个摇杆控制角色，一个控制镜头，这成了手柄的基本布局。'], ['多媒体时代', '更强的震动、陀螺仪、触摸板和声音。'], ['VR 时代', '控制器更像人的手，人们也像用手一样使用它。']],
    ways: [['一个控制器应付所有游戏', '它代替玩家的手，大多数游戏都能用，但没有一样特别擅长。'], ['一个控制器只为一类游戏', '不再通用，但在它针对的场景里体验更好。']],
    survey: [['什么影响枪的手感？', '开放题，按词频统计', ['反作用力', '音效', '枪械模型', '枪械动画', '其他']], ['你怎么看游戏里的后坐力？', '单选', ['希望有规律', '希望没有规律', '不要后坐力']], ['会为了更好的体验买外设吗？', '单选', ['会', '不会']], ['喜欢哪类射击游戏？', '多选', ['竞技射击', '战术模拟', '剧情冒险']]],
    idea: { keys: ['后坐力、触觉反馈', '人体工学'], refs: [['DualSense 的扳机', 'PS5 手柄的扳机后面有一套小机构，在游戏里开枪时会顶手指。'], ['第三方枪架', '很多 VR 射击玩家会买或自己做一个。它固定住控制器，也让枪在身上有了支点。']], notes: [['撞击装置', '它的反冲带动整个握把向后。'], ['推拉式电磁铁', '可以用直流推拉式电磁铁来做撞击装置。'], ['扳机', '按下它，就触发一次撞击。']] },
    one: [['按下按钮', ''], ['开关模块', '收到 Arduino 的信号，给电磁铁通电。'], ['电磁铁', '线圈通电，铁芯撞击枪身，模拟枪的后坐力。'], ['Arduino', '控制中心。输出高电平时，开关导通。'], ['电源', '外接可调电源，提供电磁铁的额定电压。'], ['推拉式电磁铁', '通电后产生水平推力，把铁芯推出去。']],
    two: [['扣下扳机', 'VR 控制器把信号发给电脑。'], ['电脑', 'Unity 里的脚本让撞击频率和游戏里的射速一致，再输出信号。'], ['Arduino', '通过串口线收到信号，然后重复第一代原型的功能。']],
    sketch: [['会变形的部件', '枪管和握把合成一把枪，折叠杆折成方向盘或刀。'], ['整把枪', '外形的九次尝试。'], ['机身', '几种枪管，和一个带开口的机身。'], ['电磁铁', '线圈，和包住它的红色外壳。'], ['握把', '七个版本。'], ['侧面', '前握把放下时，和折起时。']],
    hold: ['按下按钮', '按住橙色圆点，让它连续撞击。这里是慢动作，实际每 50 毫秒切换一次。', '扣下扳机', '按住橙色圆点，让它连续撞击。这里是慢动作，实际每秒最多撞击八次。'],
  },
};

/* Colours: pale versions of the ones in the original */
const ALU = '#ececec', MID = '#dcdcdc', DARK = '#b9b9b9', COIL = '#3c3c3c', WOOD = '#f1e8d3', RED = '#e88a80', GREY = '#a6a6a6', SIGNAL = '#e05b32';
const rect = (x, y, w, h, fill = 'none', r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${r ? ` rx="${r}"` : ''}/>`;
const path = (d, fill = 'none') => `<path d="${d}" fill="${fill}"/>`;
const dot = (x, y, r, fill = '#fff') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const wire = (d, colour, w) => `<path class="wire" d="${d}" fill="none" style="stroke:${colour};--w:${w}"/>`;
const svg = (box, body, cls = '') => `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${body}</svg>`;
let ids = 0;
/* A band that fades in towards its end, for the arrows */
const fade = (x, y, w, h) => { const id = `sl${++ids}`; return `<linearGradient id="${id}"><stop stop-color="#e05b32" stop-opacity=".1"/><stop offset="1" stop-color="#e05b32"/></linearGradient><rect class="bare" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>`; };

/* Arduino, lying on its side: USB and power on the left */
const arduino = at => `<g transform="${at}">${path('M0 0H150L161 11V80L151 91V126H0z', '#d3ebe2')}${rect(-18, 74, 40, 29, '#fff')}${rect(-8, 9, 30, 21, '#8f8f8f')}${rect(80, 30, 71, 24, COIL)}${rect(63, 0, 48, 12, COIL)}${rect(117, 0, 30, 12, COIL)}${rect(40, 114, 60, 12, COIL)}${rect(105, 114, 42, 12, COIL)}${rect(12, 41, 9, 18, '#a9cde2')}${rect(34, 74, 13, 14, '#a9cde2')}${dot(39, 27, 9)}${dot(61, 27, 9)}${[[34, 8], [152, 21], [146, 81], [29, 113]].map(([x, y]) => dot(x, y, 4.5)).join('')}<g fill="none" class="logo"><circle cx="82" cy="87" r="14"/><circle cx="111" cy="87" r="14"/><path d="M76 87h12M105 87h12M111 81v12"/></g></g>`;
const module = at => `<g transform="${at}" class="module">${rect(0, 0, 151, 80, '#d5e3f3')}${[5, 119].map(x => rect(x, 5, 27, 70, '#a9c4e6') + [14, 31, 48, 66].map(y => dot(x + 13.5, y, 5.5)).join('')).join('')}${rect(40, 8, 18, 18, COIL)}${rect(44, 38, 28, 12, COIL)}<circle class="led" cx="94" cy="13" r="4" fill="#fff"/>${dot(107, 13, 4)}${dot(102, 62, 11)}</g>`;
const spring = (x, y, w, h) => { const n = 6, s = w / n; return rect(x, y - 13, w, 26, MID) + rect(x - 5, y - 22, 5, 44, MID) + path(`M${x} ${y + h}${Array.from({ length: n }, (_, i) => `L${(x + (i + .5) * s).toFixed(1)} ${y - h}L${(x + (i + 1) * s).toFixed(1)} ${y + h}`).join('')}`); };
const coil = (x, y, w) => rect(x, y, w, 87, ALU, 7) + rect(x + 5, y + 8, w - 10, 71, COIL) + `<rect class="heat bare" x="${x + 5}" y="${y + 8}" width="${w - 10}" height="71" fill="${SIGNAL}"/>`;
/* What moves when the prototype is fired (see js/firing.js): a part a note belongs to, and a wire filling with its signal */
const part = (n, ...body) => `<g data-part="${n}">${body.join('')}</g>`;
const go = (name, d, w = 9, colour = SIGNAL) => `<path class="go" data-go="${name}" pathLength="1" d="${d}" fill="none" style="stroke:${colour};--w:${w}"/>`;
const LIVE = '#d8402c';
const slots = (xs, y, w) => xs.map(x => rect(x, y, w, 10, '#fff', 5)).join('');

/* The drawing and its notes. On a wide page a note stands where it stood in the original, [left, top, width] in the units of the drawing; on a narrow one the notes follow as a list. */
const noted = (name, [x0, y0, w, h], art, notes, at, numbers, hold) => {
  const order = notes.map((n, i) => [n, at[i], i]);
  return `<div class="sling ${name}"><div class="art"><div class="draw">${svg(`${x0} ${y0} ${w} ${h}`, art)}${hold ? `<button type="button" class="hold" aria-label="${hold[0]}" style="left:${((hold[2] - x0) / w * 100).toFixed(2)}%;top:${((hold[3] - y0) / h * 100).toFixed(2)}%"></button>` : ''}</div><ul>${order.map(([[head, text], [x, y, wide], i]) => `<li data-part="${i}" style="left:${((x - x0) / w * 100).toFixed(2)}%;top:${((y - y0) / h * 100).toFixed(2)}%;width:${(wide / w * 100).toFixed(2)}%">${i < numbers ? `<i>${i + 1}</i>` : ''}<p><b>${head}</b>${text ? `<span>${text}</span>` : ''}</p></li>`).join('')}</ul></div>${hold ? `<p class="how">${hold[1]}</p>` : ''}</div>`;
};
/* Numbers in the drawing itself, for narrow pages */
const marks = list => `<g class="marks">${list.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="27"/><text x="${x}" y="${y}">${i + 1}</text>`).join('')}</g>`;

const one = t => noted('one', [0, 0, 1800, 1060],
  /* The electromagnet on its own, pushing its core out */
  part(5, path('M691 14L680 38H688L684 56L698 32H689z', '#f3b26b'), coil(610, 66, 148), [597, 602, 606].map((x, i) => rect(x, 88 - i * 6, 4, 42 + i * 12, MID)).join(''), rect(758, 107, 50, 5, MID), rect(808, 103, 18, 13, MID, 4), `<g class="push">${fade(836, 98, 60, 18)}<path class="bare" d="M894 86L920 107L894 128z" fill="${SIGNAL}"/></g>`)
  + part(4, `<text class="volt" x="1400" y="296">24 V</text><path class="plus" d="M1436 326h14M1443 319v14"/><path class="minus" d="M1437 345h12"/>`)
  + '<g class="kick">'
  + part(4, wire('M833 326H645Q630 326 630 341V447', RED, 7), wire('M833 344H660Q648 344 648 356V447', GREY, 7), wire('M984 326H1425', RED, 7), wire('M984 345H1425', GREY, 7), go('power', 'M1425 326H984', 7, LIVE), go('power2', 'M833 326H645Q630 326 630 341V447', 7, LIVE))
  /* Gun */
  + rect(24, 534, 804, 94, ALU) + rect(24, 570, 804, 23, MID) + path('M725 628H828V730H807V709L746 649H725z', MID)
  + rect(995, 484, 236, 64, DARK) + rect(1231, 468, 385, 128, DARK) + path('M1231 581H1616') + slots([1257, 1369, 1481], 494, 72) + path('M1616 463H1654V746L1566 862L1560 855L1557 833L1616 754z', DARK)
  + path('M828 453H995V728C1012 800 1080 830 1120 856C1160 882 1190 903 1210 923L1236 1001L1026 1048C1038 930 978 868 921 815H850V730H828z', WOOD)
  + part(2, `<g class="spring" data-end="610" data-w="80">${spring(530, 489, 80, 30)}</g>`, `<g class="core" data-by="49">${rect(690, 484, 78, 11, MID)}${rect(768, 482, 11, 15, MID, 4)}</g>`, coil(610, 447, 148), '<path class="hit" d="M812 462L794 444M818 452L812 428M812 516L796 530"/>')
  + part(3, arduino('matrix(0 1 1 0 847 487)')) + part(1, module('translate(833 312)'))
  /* Signal wires, then the button */
  + wire('M847 378H830V582H850', '#000', 3) + wire('M966 378H987V582H968', SIGNAL, 3) + wire('M850 591H834V738H845', '#000', 3) + wire('M968 604H988V662H854V750H847', SIGNAL, 3)
  + go('ask', 'M847 750H854V662H988V604H968') + go('answer', 'M968 582H987V378H966')
  + part(0, rect(844, 732, 4, 82, '#000'), `<g class="press">${rect(839, 763, 5, 19, '#e8c54a')}${rect(819, 754, 14, 37, '#fff')}</g>`, rect(833, 752, 6, 41, '#fff'))
  + '</g>' + marks([[716, 800], [1040, 392], [490, 440]]),
  t.one, [[490, 748, 290], [950, 128, 420], [30, 318, 560], [1020, 612, 500], [1410, 100, 390], [130, 56, 450]], 3, [t.hold[0], t.hold[1], 798, 773]);

const two = t => noted('two', [30, 30, 1680, 890],
  /* Laptop. The orange ends of the two cables belong together. */
  part(1, rect(71, 42, 317, 188, MID, 4) + rect(83, 54, 293, 163, '#c9ecf4') + rect(109, 76, 112, 119, '#fff') + rect(109, 76, 112, 18, '#a7dcdc') + rect(109, 162, 112, 33, '#8f8f8f') + rect(119, 108, 92, 8, MID) + rect(119, 124, 46, 8, '#f6cdb9') + `<rect class="code bare" x="119" y="124" width="46" height="8" fill="${SIGNAL}"/>` + rect(119, 140, 46, 8, '#f6cdb9') + rect(239, 76, 112, 119, '#fff') + rect(239, 76, 112, 18, MID) + `<rect class="target bare" x="284" y="134" width="22" height="22" fill="#d8402c"/>` + rect(43, 230, 373, 14, ALU)
  + rect(416, 230, 44, 14, '#8f8f8f') + fade(460, 232, 34, 10) + go('out', 'M416 237H494', 14))
  + `<text class="volt" x="1274" y="248">24 V</text><path class="plus" d="M1308 267h14M1315 260v14"/><path class="minus" d="M1309 283h12"/>`
  + '<g class="kick">'
  /* Power */
  + wire('M869 267H828Q813 267 813 282V392', RED, 6) + wire('M869 281H838Q826 281 826 293V392', GREY, 6) + wire('M981 267H1298', RED, 6) + wire('M981 281H1298', GREY, 6)
  + go('power', 'M1298 267H981', 6, LIVE) + go('power2', 'M869 267H828Q813 267 813 282V392', 6, LIVE)
  /* Gun */
  + rect(83, 474, 927, 92, ALU) + rect(83, 510, 927, 21, MID) + rect(1014, 403, 286, 59, DARK) + rect(1300, 388, 359, 120, DARK) + path('M1300 433H1659M1300 493H1659') + slots([1325, 1429, 1533], 412, 66) + path('M1614 508H1659V552z', DARK) + path('M1659 384H1694V647L1611 755L1604 748V728L1659 654z', DARK) + path('M1659 401H1694M1659 421H1694')
  + `<g class="spring" data-end="784" data-w="72">${spring(712, 429, 72, 26)}</g>` + coil(784, 390, 131)
  + path('M715 469H890V441L949 387H968L975 376H993L1007 390H1014V470L1003 484H991L957 518V571H715z', '#fff') + path('M868 571V582H910L940 592L992 571') + rect(747, 572, 40, 6, ALU) + rect(758, 578, 18, 7, ALU)
  /* VR controller */
  + part(0, path('M846 642L982 569L986 577L852 649zM905 703L1034 630L1028 627L900 697z', '#fff') + path('M812 673L984 574C1000 565 1016 571 1022 584C1030 600 1032 614 1025 622L845 731C829 719 815 700 812 673z', DARK),
    `<g class="press">${path('M830 715L838 722L862 740V785L843 787L838 780L819 773C825 755 829 735 830 715z', DARK)}</g>`, path('M832 716L845 731L870 709L973 738L984 748C1010 785 1038 830 1041 865C1043 895 1022 906 1000 904C960 899 940 870 925 840C912 815 900 785 880 783L843 787C855 760 850 735 832 716z', DARK) + path('M870 709L978 743') + `<ellipse cx="948" cy="796" rx="32" ry="19" fill="${MID}" transform="rotate(-14 948 796)"/>` + path('M893 703L926 709L928 718L900 712z', COIL))
  + module('translate(869 256) scale(.742)')
  + part(2, arduino('translate(796 436)'), rect(730, 511, 48, 28, '#8f8f8f') + wire('M730 525H694Q678 525 678 541V606', '#8f8f8f', 14) + `<g transform="rotate(90 678 606)">${fade(678, 600, 26, 13)}</g>`, go('in', 'M678 632V541Q678 525 694 525H730', 14))
  + wire('M879 305H862V418H891V442', SIGNAL, 3) + wire('M967 305H1055V573H890V556', '#000', 3) + go('answer', 'M891 442V418H862V305H879') + '</g>'
  + `<path class="air bare" d="M806 742C640 742 520 690 420 560S250 380 236 262" fill="none"/><g class="beads">${'<circle class="bare" r="8"/>'.repeat(7)}</g>`
  + marks([[716, 770], [430, 140], [640, 600]]),
  t.two, [[330, 786, 420], [420, 66, 420], [210, 598, 440]], 3, [t.hold[2], t.hold[3], 804, 754]);

/* A VR controller in outline, for the idea and its reference */
const quest = at => `<g transform="${at}">${path('M673 1498L742 1445C752 1438 764 1450 762 1462L690 1507C680 1508 674 1505 673 1498z', '#fff')}${path('M708 1500L766 1521L780 1541C795 1560 808 1575 810 1583C808 1598 795 1599 785 1594C770 1585 755 1560 745 1545L728 1538L714 1542L707 1538z', '#fff')}${rect(744, 1537, 22, 12, ALU, 6)}<path d="M710 1514L717 1539L709 1539z" fill="${SIGNAL}"/></g>`;
const stock = `${path('M862 1400H909V1446L947 1484V1527H907V1498L862 1446z', DARK)}${rect(947, 1496, 8, 24, DARK)}${path('M954 1487H1205V1643L1167 1680L1155 1684L1147 1674L1172 1629L1113 1568V1555L997 1552L986 1538H954z', DARK)}${path('M1176 1482L1190 1471L1205 1487V1527H1184L1190 1514L1184 1500z', DARK)}${path('M954 1510H1007V1522H1184')}${rect(1044, 1515, 48, 10, '#fff', 5)}${rect(1105, 1515, 48, 10, '#fff', 5)}${path('M1146 1548L1179 1544V1581L1172 1580L1146 1555zM1131 1568L1138 1563L1172 1595V1606L1163 1605L1131 1576z', '#fff')}`;
const tube = rect(382, 1406, 480, 27, DARK) + rect(304, 1402, 78, 36, DARK) + rect(682, 1400, 60, 39, DARK) + path('M742 1415H862');
const pad = '<g><path d="M30 10C60 3 140 3 170 10C187 14 200 60 200 108C200 132 178 138 168 116C160 99 150 92 138 92H62C50 92 40 99 32 116C22 138 0 132 0 108C0 60 13 14 30 10z" fill="#fff"/><path d="M62 6V38Q62 48 72 48H128Q138 48 138 38V6" fill="#efefef"/><path d="M32 34h8v-8h9v8h8v9h-8v8h-9v-8h-8z" fill="#efefef"/>' + [[160, 28], [160, 50], [149, 39], [171, 39]].map(p => dot(...p, 5, '#efefef')).join('') + dot(68, 70, 13, '#b9b9b9') + dot(132, 70, 13, '#b9b9b9') + `<path d="M22 11Q34 -3 50 5M178 11Q166 -3 150 5" fill="none" style="stroke:${SIGNAL}" stroke-width="3"/></g>`;
const idea = t => {
  const refs = [svg('-60 -12 320 160', pad), svg('290 1390 930 300', tube + stock + quest('translate(-190 24)') + quest(''))];
  return `<div class="sling idea"><div class="refs">${t.idea.refs.map(([h, p], i) => `<div><b class="key">${t.idea.keys[i]}</b>${refs[i]}<p><b>${h}</b><span>${p}</span></p></div>`).join('')}</div><i class="join"></i>`
    + noted('gun', [290, 1170, 940, 520],
      tube + path('M697 1439H725L738 1448L712 1460L699 1456z', DARK) + stock + quest('')
      + rect(625, 1356, 158, 41, '#fff', 6) + rect(631, 1361, 56, 31, MID) + fade(687, 1370, 36, 13) + rect(722, 1361, 55, 31, SIGNAL)
      + path('M787 1357L790 1367L797 1362L794 1371L803 1376L794 1381L797 1390L790 1385L787 1395z', '#f3c2ae') + fade(806, 1373, 106, 6) + `<path class="bare" d="M911 1366L930 1376L911 1386z" fill="${SIGNAL}"/>` + `<path class="press" d="M682 1523L700 1528M695 1523L700 1528L693 1531"/>`
      + path('M786 1351L1070 1278') + dot(1150, 1262, 82, '#fff') + `<g transform="translate(688 997.5) scale(.58)">${spring(690, 456, 60, 30)}${coil(750, 412, 130)}${rect(880, 450, 24, 12, MID)}</g>`,
      t.idea.notes, [[400, 1296, 216], [820, 1180, 240], [545, 1540, 130]], 0) + '</div>';
};

/* Five ages, each growing out of the one before */
const HUES = ['#c9c9c9', '#a9a9a9', '#8a8a8a', '#666', '#e05b32'];
const PADS = [
  rect(42, 6, 12, 52, '#fff', 3) + path('M36 58Q48 52 60 58V64H36z', '#fff') + rect(22, 64, 52, 10, '#fff') + rect(26, 74, 44, 8, '#fff'),
  rect(0, 24, 96, 42, '#fff') + rect(5, 31, 86, 30, '#efefef') + path('M10 42h6v-6h7v6h6v7h-6v6h-7v-6h-6z', '#fff') + rect(35, 47, 9, 4, '#fff', 2) + rect(48, 47, 9, 4, '#fff', 2) + dot(68, 48, 5) + dot(81, 48, 5),
  path('M20 20Q48 14 76 20Q88 22 96 62Q97 78 86 76Q78 74 68 56H28Q18 74 10 76Q-1 78 0 62Q8 22 20 20z', '#fff') + dot(22, 36, 12, '#efefef') + dot(74, 36, 12, '#efefef') + path('M19 28h6v5h5v6h-5v5h-6v-5h-5v-6h5z', '#fff') + [[74, 29], [74, 43], [67, 36], [81, 36]].map(p => dot(...p, 3)).join(''),
  path('M18 20Q48 15 78 20Q90 24 96 64Q96 80 86 76Q80 72 72 58H24Q16 72 10 76Q0 80 0 64Q6 24 18 20z', '#fff') + rect(32, 18, 32, 18, '#efefef', 3) + dot(34, 47, 8, '#efefef') + dot(62, 47, 8, '#efefef') + path('M15 28h5v5h5v5h-5v5h-5v-5h-5v-5h5z', '#efefef') + [[78, 28], [78, 42], [71, 35], [85, 35]].map(p => dot(...p, 3)).join(''),
  `<g fill="#fff"><path fill-rule="evenodd" d="M24 14C38 0 70 6 74 26C76 38 68 44 60 44C52 30 34 26 26 28C20 24 20 18 24 14zM31 17C42 8 64 14 68 28C69 34 65 37 62 36C54 26 40 21 30 22C28 20 29 18 31 17z"/><path d="M34 34Q48 28 60 40Q58 50 50 50Q44 62 36 76Q28 86 20 78Q16 72 24 58Q32 46 34 34z"/></g>`,
];
const shot = `<g class="shot"><linearGradient id="sl-trail"><stop stop-color="${SIGNAL}" stop-opacity="0"/><stop offset="1" stop-color="${SIGNAL}" stop-opacity=".75"/></linearGradient><path class="bare" d="M-210 75L-34 71V79z" fill="url(#sl-trail)"/><path class="bare" d="M-36 69.5H-16C-8 69.5 -2 72.5 0 75C-2 77.5 -8 80.5 -16 80.5H-36z" fill="${SIGNAL}"/><path d="M-30 69.5V80.5" style="stroke:#fff"/></g>`;   // its nose is at 0: js/ages.js flies it
const ages = t => {
  const shape = (i, id) => `<path class="bare" data-age="${i}" fill="url(#${id})" d="M${i * 200} 0C${i * 200 + 48} 2 ${i * 200 + 52} 30 ${i * 200 + 92} 33C${i * 200 + 248} 35 ${i * 200 + 372} 58 ${i * 200 + 372} 75C${i * 200 + 372} 92 ${i * 200 + 248} 115 ${i * 200 + 92} 117C${i * 200 + 52} 120 ${i * 200 + 48} 148 ${i * 200} 150z"/>`;
  const all = HUES.map((c, i) => { const id = `sl${++ids}`; return `<linearGradient id="${id}"><stop stop-color="${c}" stop-opacity=".12"/><stop offset="1" stop-color="${c}" stop-opacity=".8"/></linearGradient>${shape(i, id)}`; }).join('');
  return `<div class="sling ages" data-ages>${svg('0 -1 1173 152', all + `<path class="bare" d="M0 70H1145Q1163 71 1165 75Q1163 79 1145 80H0z" fill="#fff" opacity=".4"/>` + shot, 'grow')}<ol>${t.ages.map(([h, p], i) => `<li style="--hue:${HUES[i]}">${svg('-2 0 100 88', PADS[i])}<p><b>${h}</b><span>${p}</span></p></li>`).join('')}</ol></div>`;
};

/* How well a controller fits shooting: an even shape, or one stretched towards the gun */
const pistol = `<path class="bare" d="M78 3H121V7H124V14H118L122 28H111L108 18H102Q98 18 98 14H78z" fill="#777"/>`;
const radar = up => { const p = [0, 1, 2, 3, 4].map(i => { const a = i * 72 * Math.PI / 180, r = i ? (up ? 26 : 36) : up ? 66 : 36; return `${(100 + r * Math.sin(a)).toFixed(1)} ${(116 - r * Math.cos(a)).toFixed(1)}`; }).join('L');
  return svg('20 0 160 200', `${pistol}${dot(100, 116, 74, '#ececec')}<path class="bare" d="M${p}z" fill="${SIGNAL}"/><path stroke-dasharray="2 4" d="M100 42V116"/>`); };
const ways = t => `<div class="sling ways">${t.ways.map(([h, p], i) => { const n = `recoil-player-${i + 1}`; return `<div><img src="assets/img/${n}.webp" width="${SIZES[n][0]}" height="${SIZES[n][1]}" alt="" loading="lazy" decoding="async">${radar(i)}<p><b>${h}</b><span>${p}</span></p></div>`; }).join('')}</div>`;

/* The questionnaire. Shares of one whole are rings; the question with several answers gets one arc per answer. */
const point = (r, v) => `${(100 + r * Math.sin(v * 2 * Math.PI)).toFixed(2)} ${(100 - r * Math.cos(v * 2 * Math.PI)).toFixed(2)}`;
const arc = (r, a, b, colour, w, i = '') => `<path class="wire" fill="none" ${i === '' ? '' : `data-i="${i}" pathLength="1" `}style="stroke:${colour};--w:${w}" d="M${point(r, a)}A${r} ${r} 0 ${b - a > .5 ? 1 : 0} 1 ${point(r, b)}"/>`;
const SHARES = [[36, 19, 16, 16, 13], [74.24, 22.73, 3.03], [90.91, 9.09], [87.88, 56.06, 53.03]];
const INKS = [['#e05b32', '#8c8c8c', '#5c5c5c', '#b5b5b5', '#dadada'], ['#e05b32', '#9a9a9a', '#3c3c3c'], ['#e05b32', '#8c8c8c'], ['#e05b32', '#8c8c8c', '#b5b5b5']];
const survey = t => `<div class="sling survey" data-survey>${t.survey.map(([q, kind, words], k) => {
  const s = SHARES[k], ink = INKS[k]; let from = 0, body = dot(100, 100, 96, '#f8f8f8');
  if (k === 3) body += s.map((v, i) => arc(80 - i * 17, 0, .9999, '#ececec', 9) + arc(80 - i * 17, 0, v / 100, ink[i], 9, i)).join('');
  else if (k === 1) { const n = 132; body += Array.from({ length: n }, (_, i) => { const v = (i + .5) / n * 100, j = v < s[0] ? 0 : v < s[0] + s[1] ? 1 : 2; return `<path data-i="${j}" data-tick style="stroke:${ink[j]}" d="M${point(62, v / 100)}L${point(88, v / 100)}"/>`; }).join(''); }
  else body += s.map((v, i) => { const a = from; from += v / 100; return arc(i ? 80 : 74, a + .003, from - .003, ink[i], i ? 10 : 22, i); }).join('');
  body += `<text class="share" x="102" y="100">${Math.round(s[0])}%</text>`;
  return `<div><h3>${q}</h3><small>${kind}</small>${svg('0 0 200 200', body)}<dl>${words.map((w, i) => `<div data-i="${i}"><dt><i style="background:${ink[i]}"></i>${w}</dt><dd>${Math.round(s[i])}%</dd></div>`).join('')}</dl></div>`;
}).join('')}</div>`;

/* The sketches, cut out one by one. Within a row they keep the sizes they had to each other: --w is the width in the original drawing. */
const DRAWN = [['turn', 2], ['gun', 9], ['body', 5], ['coil', 7], ['grip', 7], ['side', 3]];
const sketch = t => `<div class="sling sheet">${DRAWN.map(([name, n], k) => `<section class="of-${name}"><p><b>${t.sketch[k][0]}</b><span>${t.sketch[k][1]}</span></p><div>${Array.from({ length: n }, (_, i) => { const f = `recoil-draw-${name}-${i + 1}`, [w, h] = SIZES[f]; return `<img src="assets/img/${f}.webp" width="${w}" height="${h}" style="--w:${w}" alt="" loading="lazy" decoding="async">`; }).join('')}</div></section>`).join('')}</div>`;

const ALL = { ages, ways, survey, idea, one, two, sketch };
export const slingshot = (name, lang) => ALL[name](T[lang] || T.en);
