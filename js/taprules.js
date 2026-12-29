/* The rules of Tap & Trap, without any drawing: the board, the decks, what a move costs, and the team played by the computer.
   They follow the team's rulebook. Where the rulebook leaves something open, HOUSE says what this version does; change it there. */
export const HOUSE = {
  goalTaken: true,      // you may enter your goal although an opponent stands on it (it is also that opponent's start)
  stuckTurns: 2,        // "stuck for 1 round": the rest of this turn and the whole next one
  lavaClosed: true,     // nobody may walk into lava; whoever stands on a river when it turns to lava dies
  spaces: i => i < 3 ? 1 : 2,   // traps that kill cover one space, all others two
};
/* s start, m mountain, r river, e event, c chance, t trap pickup, p respawn */
export const BOARD = 's.t...em...c.s .......r...... c.mmm..r.mmm.t ..mp...r..pm.. ..m..rrm...m.. .....et.er.... mrrr..cctrm..e e..mrtcc..rrrm ....re.te..... ..m....rr..m.. ..mp..rm..pm.. t.mmm.r..mmm.c ......r....... s.c...me...t.s'.split(' ').join('');
export const N = 14, at = (r, c) => r * N + c, rc = i => [i / N | 0, i % N];
const inside = (r, c) => r >= 0 && c >= 0 && r < N && c < N;
const DIRS = [[-1, 0], [0, 1], [1, 0], [0, -1], [-1, 1], [1, 1], [1, -1], [-1, -1]];
/* Clockwise round the board. Team 0 is played by the visitor (tiles A to E), team 1 by the computer (F to J) */
const PAWNS = [['red', 1, at(0, 0), at(13, 13)], ['black', 1, at(0, 13), at(13, 0)], ['green', 0, at(13, 13), at(0, 0)], ['blue', 0, at(13, 0), at(0, 13)]];
const EVENTS = [{ corner: 2, for: 2 }, { corner: 3, for: 2 }, { centre: 1, for: 2 }, { lava: 1, for: 1 }, { lava: 1, for: 1 }, { ends: 'flood' }, { ends: 'lava' }];
export const JUMP1 = 0, JUMP2 = 1, DEATH = 4, SHIELD = 5, THAW = 6, BOAT = 7;
const TRAPS = [{ kill: 1 }, { kill: 1 }, { kill: 1 }, { stuck: 1 }, { stuck: 1, roll: 1 }, { stuck: 1 }, { lose: 3 }, { lose: 2 }, { lose: 2 }, { lose: 2, gain: 2 }, { gain: 2 }, {}];

export class Game {
  /* show: what happens on the table, each a function that may take its time */
  constructor(show = {}, random = Math.random) {
    this.show = async (name, ...a) => { if (this.stopped) throw Game.STOP; await show[name]?.(...a); if (this.stopped) throw Game.STOP; };
    this.random = random;
    this.pawns = PAWNS.map(([name, team, start, goal], id) => ({ id, name, team, start, goal, at: start, ap: 0, bonus: 0, stuck: 0, home: null, hand: [], boat: false, picked: false }));
    this.decks = { event: this.mix([0, 1, 2, 3, 4, 5, 6]), chance: this.mix([0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7]), trap: this.mix([...TRAPS.keys()]) };
    this.used = { event: [], chance: [], trap: [] };
    this.traps = []; this.secret = [[], []]; this.events = []; this.now = 0; this.winner = null; this.turns = 0;
  }
  static STOP = Symbol('stop');
  mix(a) { a = [...a]; for (let i = a.length; i > 1;) { const j = this.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
  die() { return 1 + (this.random() * 6 | 0); }
  get pawn() { return this.pawns[this.now]; }
  draw(deck) { if (!this.decks[deck].length) { this.decks[deck] = this.mix(this.used[deck]); this.used[deck] = []; } return this.decks[deck].pop(); }

  /* What a space is right now */
  flooded(i) {
    const [r, c] = rc(i), e = Math.min(r, N - 1 - r), f = Math.min(c, N - 1 - c);
    return this.events.some(({ card }) => { const { corner, centre } = EVENTS[card]; return corner ? e < corner && f < corner : centre && e === 6 && f === 6; });
  }
  get lava() { return this.events.some(e => EVENTS[e.card].lava); }
  kind(i) { const k = this.flooded(i) ? 'r' : BOARD[i]; return k === 'r' && this.lava ? 'l' : k; }
  on(i, but) { return this.pawns.find(p => p.at === i && p !== but); }
  trapAt(i) { return this.traps.find(t => t.cells.includes(i)); }
  cost(p, a, b) {
    const [r, c] = rc(a), [s, d] = rc(b), wet = k => k === 'r' || k === 'l', river = wet(this.kind(a)) || wet(this.kind(b));
    return (r !== s && c !== d ? 2 : 1) + (this.kind(b) === 'm' ? 2 : 0) + (river && !p.boat ? 1 : 0);
  }
  open(p, i) { return !(this.on(i, p) && !(HOUSE.goalTaken && i === p.goal)) && !(HOUSE.lavaClosed && this.kind(i) === 'l'); }
  around(i) { const [r, c] = rc(i); return DIRS.filter(([y, x]) => inside(r + y, c + x)).map(([y, x]) => at(r + y, c + x)); }
  /* Everywhere this pawn can get with the points it has: space -> { cost, from } */
  reach(p) {
    const out = new Map([[p.at, { cost: 0, w: 0 }]]), todo = [p.at], done = new Set(); if (p.stuck) return new Map();
    while (todo.length) {
      todo.sort((a, b) => out.get(b).w - out.get(a).w); const a = todo.pop(); if (done.has(a)) continue; done.add(a);
      const { cost, w } = out.get(a), t = this.trapAt(a); if (a !== p.at && (a === p.goal || t && t.team !== p.team)) continue;   // a walk ends on an opponent's trap
      for (const b of this.around(a)) {
        const k = this.cost(p, a, b), n = cost + k, v = w + k + (this.kind(b) === 'e' ? .01 : 0); if (n > p.ap || !this.open(p, b)) continue;
        if (!out.has(b) || out.get(b).w > v) { out.set(b, { cost: n, w: v, from: a }); todo.push(b); }
      }
    }
    out.delete(p.at); return out;
  }
  route(reach, to) { const way = []; for (let i = to; reach.has(i); i = reach.get(i).from) way.unshift(i); return way; }
  foes(p) { const near = this.around(p.at); return this.pawns.filter(q => q.team !== p.team && near.includes(q.at)); }

  /* A turn */
  async first() {   // everyone rolls, the highest begins
    let who = [...this.pawns]; while (who.length > 1) { const rolls = who.map(() => this.die()), top = Math.max(...rolls); await this.show('order', who, rolls); who = who.filter((_, i) => rolls[i] === top); }
    this.now = who[0].id;
  }
  async begin() {
    const p = this.pawn; this.turns++;
    Object.assign(p, { ap: 4 + p.bonus, bonus: 0, boat: false, picked: false });
    let gone = false; for (const e of this.events) if (e.by === p) { e.left--; gone ||= !e.left; }
    this.events = this.events.filter(e => e.left > 0 || (this.used.event.push(e.card), false));
    if (gone) await this.show('terrain');
    await this.show('turn', p);
  }
  async end() { const p = this.pawn; p.ap = 0; p.boat = false; if (p.stuck) p.stuck--; this.now = (this.now + 1) % 4; await this.show('rest', p); }

  async walk(p, way) {
    for (const i of way) {
      const c = this.cost(p, p.at, i); if (this.winner !== null || p.stuck || c > p.ap || !this.open(p, i) || !this.around(p.at).includes(i)) return;
      p.ap -= c; const from = p.at; p.at = i; await this.show('move', p, from, i); await this.enter(p); if (p.at !== i) return;
    }
  }
  async enter(p) {
    const i = p.at; if (i === p.goal) { this.winner = p.team; await this.show('win', p); return; }
    const t = this.trapAt(i); if (t && t.team !== p.team) await this.spring(p, t);
    if (p.at !== i) return;
    const k = this.kind(i);
    if (k === 'e') await this.event(p); else if (k === 'c') { const c = this.draw('chance'); p.hand.push(c); await this.show('card', 'chance', c, p); }
    else if (k === 't' && !p.picked && (this.decks.trap.length || this.used.trap.length)) { p.picked = true; const c = this.draw('trap'); this.secret[p.team].push(c); await this.show('card', 'trap', c, p); }
    else if (k === 'p' && p.home !== i && !this.pawns.some(q => q.home === i)) { p.home = i; await this.show('home', p); }
  }
  async event(p) {
    const card = this.draw('event'), e = EVENTS[card], was = new Set([...BOARD].map((_, i) => i).filter(i => this.kind(i) === 'l')); await this.show('card', 'event', card, p);
    if (e.ends) { this.events = this.events.filter(x => { const stay = e.ends === 'lava' ? !EVENTS[x.card].lava : !!EVENTS[x.card].lava; if (!stay) this.used.event.push(x.card); return stay; }); this.used.event.push(card); }
    else this.events.push({ card, by: p, left: e.for });
    await this.show('terrain');
    for (const q of this.pawns) if (this.kind(q.at) === 'l' && !was.has(q.at)) await this.kill(q, 'lava');
  }
  drop(p, card) { const i = p.hand.indexOf(card); if (i < 0) return false; p.hand.splice(i, 1); this.used.chance.push(card); return true; }
  async spring(p, t) {
    const e = TRAPS[t.card]; this.traps.splice(this.traps.indexOf(t), 1); this.used.trap.push(t.card);
    await this.show('spring', p, t);
    if (this.drop(p, SHIELD)) { await this.show('saved', p, SHIELD); return; }
    if (e.roll) { const d = this.die(); await this.show('roll', p, d); if (d > 3) return; }
    if (e.lose) p.ap = Math.max(0, p.ap - e.lose);
    if (e.gain) t.by.bonus += e.gain;
    if (e.stuck) p.stuck = HOUSE.stuckTurns;
    await this.show('state', p);
    if (e.kill) await this.kill(p, 'trap');
  }
  async kill(p, how) {
    if (this.drop(p, DEATH)) { await this.show('saved', p, DEATH); return; }
    const free = i => !this.on(i, p), from = p.at; let to = p.home !== null && free(p.home) ? p.home : p.start;
    if (!free(to)) { const [r, c] = rc(p.start), far = i => { const [y, x] = rc(i); return Math.hypot(y - r, x - c); }; to = [...BOARD].map((_, i) => i).filter(i => free(i) && this.kind(i) !== 'l' && !this.trapAt(i)).sort((a, b) => far(a) - far(b))[0]; }
    p.at = to; p.stuck = 0; await this.show('dead', p, from, to, how);
  }
  async fight(p, q) {
    if (p.ap < 1 || !this.foes(p).includes(q)) return; p.ap--;
    let a, b; do { a = this.die(); b = this.die(); await this.show('duel', p, q, a, b); } while (a === b);
    await this.kill(a > b ? q : p, 'fight');
  }
  /* Cards from the hand */
  landing(p, card) { const n = card === JUMP2 ? 2 : 1, [r, c] = rc(p.at); return p.stuck ? [] : DIRS.slice(0, 4).map(([y, x], d) => ({ d, r: r + y * n, c: c + x * n })).filter(o => inside(o.r, o.c)).map(o => ({ d: o.d, to: at(o.r, o.c) })).filter(o => this.open(p, o.to)); }
  can(p, card) { return card <= JUMP2 ? this.landing(p, card).length > 0 : card === 2 || card === 3 ? true : card === THAW ? p.stuck > 0 : card === BOAT ? !p.boat : false; }
  async play(p, card, d) {
    if (!this.can(p, card)) return;
    if (card <= JUMP2) { const o = this.landing(p, card).find(o => o.d === d); if (!o) return; this.drop(p, card); const from = p.at; p.at = o.to; await this.show('jump', p, from, o.to, d); await this.enter(p); return; }
    this.drop(p, card);
    if (card === 2) p.ap += 2; if (card === 3) p.ap += 3; if (card === THAW) p.stuck = 0; if (card === BOAT) p.boat = true;
    await this.show('used', p, card);
  }
  letter(team) { return [...(team ? 'FGHIJ' : 'ABCDE')].find(l => !this.traps.some(t => t.letter === l)); }
  mayTrap(i) { return BOARD[i] !== 's' && BOARD[i] !== 'p' && !this.trapAt(i) && !this.on(i); }
  /* The second space of a trap: next to the first, not diagonal */
  beside(i) { return this.around(i).slice(0).filter(j => { const [r, c] = rc(i), [y, x] = rc(j); return Math.abs(r - y) + Math.abs(c - x) === 1 && this.mayTrap(j); }); }
  async set(p, card, cells) {
    const letter = this.letter(p.team), i = this.secret[p.team].indexOf(card); if (!letter || i < 0 || !cells.every(c => this.mayTrap(c))) return;
    this.secret[p.team].splice(i, 1); const t = { letter, team: p.team, card, cells, by: p }; this.traps.push(t); await this.show('set', p, t);
  }

  /* The computer: how far every space is from a pawn's goal, with a little fear of traps */
  far(p) {
    const d = new Array(N * N).fill(1e9), todo = [p.goal], done = new Set(), boat = p.boat; p.boat = false; d[p.goal] = 0;
    while (todo.length) {
      todo.sort((a, b) => d[b] - d[a]); const b = todo.pop(); if (done.has(b)) continue; done.add(b);
      const t = this.trapAt(b), more = (t && t.team !== p.team ? 3.5 : 0) + (this.kind(b) === 'l' ? 5 : 0) + (b !== p.goal && this.on(b, p) ? 2 : 0);
      for (const a of this.around(b)) { const v = d[b] + this.cost(p, a, b) + more; if (v < d[a]) { d[a] = v; todo.push(a); } }
    }
    p.boat = boat; return d;
  }
  ahead(p, d = this.far(p)) { const way = []; let i = p.at; while (i !== p.goal && way.length < 60) { i = this.around(i).reduce((a, b) => d[b] + this.cost(p, i, b) < d[a] + this.cost(p, i, a) ? b : a); way.push(i); } return way; }
  worth(p, q) { const loss = x => { const d = this.far(x); return d[x.home ?? x.start] - d[x.at] + (d[x.at] < 6 ? 6 : 0); }; return loss(q) - loss(p); }
  async think() {
    const p = this.pawn, seen = new Set([p.at]);
    if (p.stuck && p.hand.includes(THAW)) await this.play(p, THAW);
    for (const c of [2, 3]) while (!p.stuck && p.hand.includes(c)) await this.play(p, c);
    for (const card of [...this.secret[p.team]]) {
      if (!this.letter(p.team)) break;
      const foe = this.pawns.filter(q => q.team !== p.team).map(q => ({ q, d: this.far(q) })).sort((a, b) => a.d[a.q.at] - b.d[b.q.at])[this.random() < .7 ? 0 : 1], way = this.ahead(foe.q, foe.d), k = 2 + (this.random() * 4 | 0);
      const one = way.slice(k).concat(way.slice(0, k)).find(i => this.mayTrap(i) && i !== p.at); if (one === undefined) continue;
      const two = this.beside(one).sort((a, b) => foe.d[a] - foe.d[b])[0]; await this.set(p, card, HOUSE.spaces(card) > 1 && two !== undefined ? [one, two] : [one]);
    }
    for (let n = 0; n < 40 && this.winner === null; n++) {
      const foe = this.foes(p).filter(q => p.ap > 0 && this.worth(p, q) > 3)[0]; if (foe) { await this.fight(p, foe); continue; }
      const d = this.far(p); if (p.stuck) break;
      const jump = [JUMP1, JUMP2].filter(c => p.hand.includes(c)).flatMap(c => this.landing(p, c).map(o => ({ c, ...o, win: d[p.at] - d[o.to] }))).sort((a, b) => b.win - a.win)[0];
      if (jump && (jump.win > (jump.c === JUMP2 ? 2.5 : 1.5) || jump.to === p.goal)) { await this.play(p, jump.c, jump.d); seen.add(p.at); continue; }
      if (p.hand.includes(BOAT) && !p.boat && this.ahead(p, d).slice(0, 3).some(i => this.kind(i) === 'r')) { await this.play(p, BOAT); continue; }
      const bonus = i => seen.has(i) ? -3 : this.kind(i) === 'c' ? .9 : this.kind(i) === 't' && !p.picked ? .9 : this.kind(i) === 'e' ? .2 : BOARD[i] === 'p' && p.home === null && !this.pawns.some(q => q.home === i) ? 1.9 : 0;
      const best = this.around(p.at).filter(i => this.open(p, i)).map(i => ({ i, c: this.cost(p, p.at, i), v: d[i] + this.cost(p, p.at, i) - bonus(i) + this.random() * .1 })).sort((a, b) => a.v - b.v)[0];
      if (!best || best.c > p.ap || d[best.i] > d[p.at] + 1.5) break;
      seen.add(best.i); await this.walk(p, [best.i]);
    }
  }
}
