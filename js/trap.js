/* The figures of Tap & Trap: the board with a key that picks out one kind of space, the cards, and what changed after the playtests.
   Board and card drawings come from the team's rulebook; the words on the cards are real text, so they exist in both languages. */
const T = {
  en: {
    kinds: { m: ['Mountain', '3 AP to enter, 4 diagonally'], r: ['River', '2 AP to enter or leave, 3 diagonally'], e: ['Event', 'Draw an Event card'], c: ['Chance', 'Draw a Chance card'], t: ['Trap pickup', 'Safe to enter. Draw a Trap card'], p: ['Respawn', 'Come back here after dying'], s: ['Start', 'The goal is the opposite corner'], '.': ['Plain', '1 AP, 2 diagonally'] },
    key: 'Choose a kind of space to find it on the board.',
    decks: { event: 'Event', chance: 'Chance', trap: 'Trap' },
    event: [['Flash Flood', 'The 2 × 2 area in each corner becomes river.', '2 rounds'], ['Extreme Flood', 'The 3 × 3 area in each corner becomes river.', '2 rounds'], ['Dam Break', 'The 2 × 2 area in the centre becomes river.', '2 rounds'], ['Volcanic Eruption', 'All rivers become lava.', '1 round'], ['Aftershock Eruption', 'All rivers become lava.', '1 round'], ['Receding Waters', 'Ends all floods.', 'Immediate'], ['Cooling Lava', 'Ends all lava.', 'Immediate']],
    chance: [['Small Jump Pad', 'Jump 1 space in the direction of the arrow.', '1 space'], ['Large Jump Pad', 'Jump 2 spaces in the direction of the arrow.', '2 spaces'], ['Small AP Potion', '', '+2 AP'], ['Big AP Potion', '', '+3 AP'], ['Death Shield', 'Cancels your next instant death.', 'Death protection'], ['Trap Shield', 'Cancels the next trap you step on.', 'Trap protection'], ['Thaw Potion', 'You can move again.', 'Free to move'], ['Folding Boat', 'Rivers cost nothing extra this turn.', 'River movement']],
    trap: [['Bear Trap', '', 'Instant death'], ['Landmine', '', 'Instant death'], ['Ambush', '', 'Instant death'], ['Tripwire', '', 'Stuck for 1 round'], ['Mist', 'Roll a die. 4 to 6: nothing happens.', 'Stuck for 1 round'], ['Broken Track', '', 'Stuck for 1 round'], ['Mud Pit', '', '−3 AP'], ['Slip Trail', '', '−2 AP'], ['Detour', '', '−2 AP'], ['Pickpocket', 'The owner of the trap gains 2 AP.', '−2 AP'], ['Signal Flare', 'The owner of the trap gains 2 AP.', '+2 AP for the owner'], ['Decoy Mine', '', 'No effect']],
    steps: [['Draw', 'Walk onto a purple Trap space and draw one card. The space itself is safe. Only your team may look at the card.'], ['Set', 'On your turn, put the trap anywhere on the board as a pink tile with a letter. It covers one or two spaces and costs no points. Start and respawn spaces stay free.'], ['Hide', 'The card lies face down with the same letter. Opponents see where the trap is, but not what it does.'], ['Spring', 'An opponent steps on it: the card is turned over, takes effect, and the trap is gone. Your own team can walk over it safely.']],
    turn: 'Turn a card over to see what the trap does.', all: 'Turn all over', back: 'Turn all back', hidden: n => `Trap ${n}, face down`,
    changes: [['Pace', 'We raised the Action Points from 3 to 4 a turn and removed the upper limit. Every time you enter an Event or Chance space, you draw again.'], ['Fights', 'Health points and leaving the game are gone. You die at once and come back at your respawn point, and you can fight as often as you can pay for it.'], ['Traps', 'Where a trap lies is open, what it does is secret. A team has at most five on the board, each one or two spaces long, and never on a start or respawn space.'], ['Keeping track', 'A Game Master looks after events and terrain. Tokens show the points you have left, a die on each Event card shows the rounds.']],
  },
  zh: {
    kinds: { m: ['山地', '进入 3 点，斜走 4 点'], r: ['河流', '进出 2 点，斜走 3 点'], e: ['事件', '抽一张事件卡'], c: ['机会', '抽一张机会卡'], t: ['陷阱领取', '走进去没有危险，抽一张陷阱卡'], p: ['复活点', '死后回到这里'], s: ['起点', '终点是对面的角'], '.': ['平地', '1 点，斜走 2 点'] },
    key: '选一种格子，看它在棋盘上的位置。',
    decks: { event: '事件', chance: '机会', trap: '陷阱' },
    event: [['山洪', '四个角各 2 × 2 格变成河流。', '2 轮'], ['特大洪水', '四个角各 3 × 3 格变成河流。', '2 轮'], ['溃坝', '中央 2 × 2 格变成河流。', '2 轮'], ['火山喷发', '所有河流变成岩浆。', '1 轮'], ['余震喷发', '所有河流变成岩浆。', '1 轮'], ['洪水退去', '结束所有洪水效果。', '立即生效'], ['岩浆冷却', '结束所有岩浆效果。', '立即生效']],
    chance: [['小跳板', '沿箭头方向跳 1 格。', '1 格'], ['大跳板', '沿箭头方向跳 2 格。', '2 格'], ['小行动药水', '', '+2 点'], ['大行动药水', '', '+3 点'], ['死亡护盾', '抵消下一次立即死亡。', '免死'], ['陷阱护盾', '抵消下一个踩到的陷阱。', '防陷阱'], ['解冻药水', '解除无法移动的状态。', '恢复移动'], ['折叠船', '本回合过河没有额外消耗。', '过河']],
    trap: [['捕兽夹', '', '立即死亡'], ['地雷', '', '立即死亡'], ['伏击', '', '立即死亡'], ['绊索', '', '停 1 轮'], ['迷雾', '掷骰子，4 到 6 点则没事。', '停 1 轮'], ['断轨', '', '停 1 轮'], ['泥坑', '', '−3 点'], ['滑坡', '', '−2 点'], ['绕路', '', '−2 点'], ['扒手', '陷阱主人得到 2 点。', '−2 点'], ['信号弹', '陷阱主人得到 2 点。', '主人 +2 点'], ['假地雷', '', '没有效果']],
    steps: [['抽卡', '走进紫色的 TRAP 格，抽一张陷阱卡。这个格子本身没有危险。卡只有自己的队伍能看。'], ['放下', '轮到自己时，把陷阱放到棋盘上，变成带字母的粉色版块。占一到两格，不花行动点，不能放在起点和复活点上。'], ['隐藏', '卡正面朝下，标上同一个字母。对手看得见陷阱在哪里，看不见它有什么作用。'], ['触发', '对手踩上去，卡就翻开并生效，然后陷阱移走。自己的队伍走过去不会触发。']],
    turn: '翻开一张卡，看看这个陷阱有什么作用。', all: '全部翻开', back: '全部翻回去', hidden: n => `陷阱 ${n}，正面朝下`,
    changes: [['节奏', '每回合的行动点从 3 点加到 4 点，也不再有上限。每次走进事件格或机会格，都可以再抽一张卡。'], ['战斗', '取消生命值和淘汰。死亡立即发生，然后回到复活点；只要付得起行动点，一回合可以打多次。'], ['陷阱', '陷阱的位置公开，效果保密。每队场上最多五个，每个占一到两格，不能放在起点和复活点上。'], ['记录局面', '由一名主持人管理事件和地形。代币表示剩下的行动点，事件卡上的骰子表示剩下的轮数。']],
  },
};
/* The starting board, row by row: s start, m mountain, r river, e event, c chance, t trap pickup, p respawn */
const BOARD = 's.t...em...c.s .......r...... c.mmm..r.mmm.t ..mp...r..pm.. ..m..rrm...m.. .....et.er.... mrrr..cctrm..e e..mrtcc..rrrm ....re.te..... ..m....rr..m.. ..mp..rm..pm.. t.mmm.r..mmm.c ......r....... s.c...me...t.s'.split(' ').join('');
const HUE = { m: '#a0a3a1', r: '#8ecbf0', e: '#c3e873', c: '#ffd14b', t: '#7663c6', p: '#a8e6f0', s: '#e84c55', '.': '#fafaf7' };

const board = t => `<div class="tap-board" data-tap-board><div class="field"><img src="assets/img/trap-board.webp" width="1500" height="1508" alt="" loading="lazy" decoding="async"><div class="veil">${[...BOARD].map(k => `<i data-k="${k}"></i>`).join('')}</div></div>
  <div class="legend"><p>${t.key}</p><ul>${Object.entries(t.kinds).map(([k, [name, what]]) => `<li><button type="button" data-k="${k}" aria-pressed="false"><i style="background:${HUE[k]}"></i><b>${name}</b><small>${[...BOARD].filter(c => c === k).length}</small><span>${what}</span></button></li>`).join('')}</ul></div></div>`;
const face = (t, deck, i) => { const [name, text, effect] = t[deck][i]; return `<span class="card-face ${deck}"><span class="card-top">${t.decks[deck]}<i>${String(i + 1).padStart(2, '0')}</i></span><span class="card-art"><img src="assets/img/trap-${deck}-${i + 1}.webp" width="348" height="316" alt="" loading="lazy" decoding="async"></span><b>${name}</b><span class="card-what">${text}</span><span class="card-bar">${effect}</span></span>`; };
const back = (t, deck) => `<span class="card-back ${deck}"><img src="assets/img/trap-${deck}-back.webp" width="432" height="290" alt="" loading="lazy" decoding="async"><b>${t.decks[deck]}</b></span>`;
const decks = t => `<div class="tap-decks" data-tap-decks><div class="piles">${['event', 'chance'].map((d, i) => `<button type="button" data-deck="${d}" aria-pressed="${!i}">${back(t, d)}</button>`).join('')}</div>${['event', 'chance'].map((d, i) => `<ul class="hand" data-deck="${d}"${i ? ' hidden' : ''}>${t[d].map((_, n) => `<li>${face(t, d, n)}</li>`).join('')}</ul>`).join('')}</div>`;
const traps = t => `<div class="tap-traps" data-tap-traps data-all="${t.all}" data-back="${t.back}"><div class="tell"><p>${t.turn}</p><button type="button" class="all">${t.all}</button></div><ul class="hand">${t.trap.map(([name, text, effect], i) => `<li><button type="button" class="flip" aria-label="${t.hidden(i + 1)}" data-down="${t.hidden(i + 1)}" data-up="${[name, text, effect].filter(Boolean).join('. ')}"><span class="turn-over">${back(t, 'trap')}${face(t, 'trap', i)}</span></button></li>`).join('')}</ul></div>`;
/* How a trap works, in four pictures: the tiles are drawn here, the cards are the real ones */
const chip = (k, word) => `<i class="chip ${k}">${word}</i>`, small = html => `<span class="wee">${html}</span>`;
const steps = t => { const art = [chip('pick', 'TRAP') + small(face(t, 'trap', 6)), chip('laid', 'A') + chip('laid', 'A'), chip('laid', 'A') + small(back(t, 'trap') + chip('laid tag', 'A')), chip('laid', 'A') + small(face(t, 'trap', 6))]; return `<ol class="tap-steps">${t.steps.map(([h, p], i) => `<li><div aria-hidden="true">${art[i]}</div><b>${i + 1}. ${h}</b><p>${p}</p></li>`).join('')}</ol>`; };
const changes = t => `<dl class="tap-changes">${t.changes.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

/* The board to play on is fetched when it comes near (js/tapgame.js). Until then, and without WebGL, the drawing of the board stands there. */
const game = (t, lang) => `<div class="tap-game" data-tap-game data-lang="${lang}"><div class="tap-stage"><img src="assets/img/trap-board.webp" width="1500" height="1508" alt="" loading="lazy" decoding="async"></div></div>`;
export const words = lang => T[lang] || T.en;
export const cardFace = (lang, deck, i) => face(words(lang), deck, i), cardBack = (lang, deck) => back(words(lang), deck);
export const trap = (name, lang) => ({ board, decks, traps, steps, changes, game })[name](words(lang), lang);

export const wireTrap = view => {
  const b = view.querySelector('[data-tap-board]'), d = view.querySelector('[data-tap-decks]'), t = view.querySelector('[data-tap-traps]');
  /* One kind of space: pointing shows it for a moment, a click keeps it */
  let kept = null; const keys = [...b.querySelectorAll('button')];
  const show = k => { b.classList.toggle('only', !!k); b.querySelectorAll('.veil i').forEach(i => i.classList.toggle('on', i.dataset.k === k)); keys.forEach(x => x.classList.toggle('on', x.dataset.k === k)); };
  for (const key of keys) {
    key.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(key.dataset.k); });
    key.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(kept); });
    key.addEventListener('click', () => { kept = kept === key.dataset.k ? null : key.dataset.k; keys.forEach(x => x.setAttribute('aria-pressed', x.dataset.k === kept)); show(kept); });
  }
  for (const pile of d.querySelectorAll('button')) pile.addEventListener('click', () => {
    d.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === pile));
    d.querySelectorAll('.hand').forEach(h => { h.hidden = h.dataset.deck !== pile.dataset.deck; });
  });
  const cards = [...t.querySelectorAll('.flip')], all = t.querySelector('.all');
  const turn = (c, up) => { c.classList.toggle('up', up); c.setAttribute('aria-label', up ? c.dataset.up : c.dataset.down); };
  const word = () => { all.textContent = cards.every(c => c.classList.contains('up')) ? t.dataset.back : t.dataset.all; };
  cards.forEach(c => c.addEventListener('click', () => { turn(c, !c.classList.contains('up')); word(); }));
  all.addEventListener('click', () => { const up = !cards.every(c => c.classList.contains('up')); cards.forEach((c, i) => { c.style.setProperty('--wait', `${i * 45}ms`); turn(c, up); }); setTimeout(() => cards.forEach(c => c.style.removeProperty('--wait')), 1200); word(); });
};
