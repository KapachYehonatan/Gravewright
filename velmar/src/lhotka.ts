// Medune, in a false spring: eight doors along a wet road. People stand in front of their houses and wait for a bag to be opened.
import { Night, Look } from './night'; import { Pt, line, dot, lozenge, nib } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './lhotka.json'; import { Swarm } from './swarm'; import { CLUES } from './talk30';
type F = Record<string, number>; const look = (id: string, x: number, y: number, r: number, label: string): Look => ({ id, x, y, r, label, name: '', text: '' });
/** The ways of the swarm, from one stop to the next, and where it settles: ground, and height above it. */
const WAY: Record<number, Pt[]> = { 1: [[330, 720], [440, 780], [620, 780], [742, 716]], 3: [[742, 716], [900, 772], [1120, 772], [1236, 726]], 5: [[1236, 726], [1120, 790], [900, 800], [800, 900], [790, 960]], 7: [[790, 960], [820, 850], [930, 800], [1050, 850], [1010, 920]] };
const REST: Record<number, [number, number, number]> = { 2: [706, 642, 176], 4: [1158, 640, 116], 6: [800, 1016, 40], 8: [1010, 920, 74] };
/** Things that can be found while the swarm sits there: where Izen stands to look at them. */
const CLUE: Record<string, [number, number, number]> = { straw: [894, 660, 52], ridge: [806, 660, 50], slate: [1318, 660, 44], primer: [1424, 706, 50], nails: [764, 1172, 44], west: [508, 1108, 56], east: [1070, 1108, 56] };
/** What stands around the houses once the river has thawed. */
const PROPS = (f: F): [string, number, number, number][] => [['b_straw', 890, 640, 1], ['b_ridge', 790, 612, 1], ...(f.bee === 4 ? [['b_slate', 1322, 632, 1], ['b_primer', 1424, 684, 1]] as [string, number, number, number][] : []), ...(f.bee > 6 ? [['b_board', 780, 1080, 1]] as [string, number, number, number][] : [['b_west', 506, 1090, 1], ['b_east', 1068, 1090, 1]] as [string, number, number, number][])];
const LATER = ['hynek', 'alois', 'beta', 'dora'];
export class Medune extends Night {
  day = true; soot = '#7d8f52'; dir = 'lh'; floor = 'f_ground'; from = land.from as Record<string, string>; looks: Look[] = []; /** How far the evening has come. */ dusk = 0; falling = false; private bees = Array.from({ length: 9 }, (_, i) => i * 1.7);
  swarm: Swarm | null = null; /** Izen has come too close to the bees. */ onFright = () => {}; onRest = () => {};
  constructor(v: View, public f: F) { super(v, land); this.watch = []; this.title = false; this.flags = { out: 1 }; this.settle(); this.px = 110; this.py = 800; }
  protected names() { return ['mhd', 'turh', 'ludmila', 'simon', 'hynek', 'alois', 'rosa', 'katka', 'beta', 'dora', 'anna', 'vojta', 'o_wax', ...(this.f.after27 ? ['petr', ...['fence', 'west', 'east', 'straw', 'ridge', 'slate', 'primer', 'board'].map(n => 'b_' + n)] : [])]; }
  protected walk() { return new Walker(this.img.mhd); }
  /** After sunset on the last evening, until somebody has answered the company. */ get night() { return !!this.f.after19 && !this.f.after20; }
  /** Everybody is out on the road. Before that, only those who were outside anyway: a few faces first, and then the rest. */ get crowd() { const f = this.f; return f.after20 || ['ludmila', 'simon', 'rosa', 'katka', 'anna', 'vojta'].filter(n => f['v19_' + n]).length > 1; }
  settle() {
    if (this.night) { this.dusk = 1; this.folk = [['turh', 200, 850, 1], ['ludmila', 430, 706, -1], ['alois', 1770, 672, -1], ['rosa', 2086, 676, 1], ['anna', 2070, 1160, 1], ['vojta', 2130, 1158, -1]]; this.people(); this.looks = [...this.folk.map(([n, x, y]) => look(n === 'turh' ? 'turl' : n, x, y + 10, n === 'anna' || n === 'vojta' ? 40 : 56, 'Talk')), look('shrine', 980, 884, 60, 'Look'), look('ford', 40, 780, 62, 'Go out')]; return; }
    const f = this.f, near = !!f.l19_pear; this.folk = [['turh', 200, 850, 1], ['ludmila', 424, 690, -1], ['simon', 700, 694, 1], ['hynek', 1262, 682, 1], ['alois', 1770, 672, -1], ['rosa', 2072, 676, 1], ['katka', 2292, 706, -1], ['beta', near ? 742 : 600, near ? 1120 : 1146, 1], ['dora', near ? 838 : 1050, near ? 1120 : 1146, -1], ['anna', 1890, 1160, -1], ['vojta', f.vojta ? 2000 : 2150, f.vojta ? 1164 : 1156, -1]]; if (f.after20 && !f.sup) this.folk.push(['o_wax', 2290, 812, 1]); if (f.after27) this.folk.push(['petr', 1838, 684, -1], ...PROPS(f)); if (f.bee > 6 && f.bee < 9) this.folk = this.folk.map(q => q[0] === 'ludmila' ? ['ludmila', 1108, 838, -1] : q); if (!this.crowd) this.folk = this.folk.filter(([n]) => !LATER.includes(n)); this.people();
    if (f.after27) { this.objs = this.objs.filter(o => o.n !== 'o_fence' || !(f.bee > 6)); for (const o of this.objs) if (o.n === 'o_fence') o.n = 'b_fence'; } this.bees30();
    this.looks = [...(CLUES[f.bee] ?? []).filter(c => !f['c30_' + c]).map(c => look('c30_' + c, ...CLUE[c], 'Look')), ...(REST[f.bee] && f.bee < 8 ? [look('swarm', ...([[], [], [742, 700, 46], [], [1176, 716, 46], [], [800, 990, 46]][f.bee] as [number, number, number]), 'Tell the bees')] : []), ...this.folk.filter(q => !q[0].startsWith('b_')).map(([n, x, y]) => look(n === 'turh' ? 'turl' : n, x, y + 10, 56, 'Talk')), look('shrine', 980, 884, 60, 'Look'), look('back', 34, 780, 56, 'Go back'), look('on', 2350, 790, 60, 'Look'), look('pond', 1290, 960, 60, 'Look'), look('nest', 1640, 640, 46, 'Look')];
  }
  /** Puts the swarm where the story has got to. */
  bees30() { const b = this.f.bee ?? 0; if (WAY[b]) this.swarm = new Swarm(WAY[b]); else if (REST[b]) { if (!this.swarm?.home) { this.swarm = new Swarm(WAY[b - 1]); this.swarm.home = true; [this.swarm.x, this.swarm.y, this.swarm.up] = REST[b]; } this.swarm.rest = REST[b]; } else this.swarm = null; }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.cx = Math.max(this.v.W / 2, Math.min(land.W - this.v.W / 2, x)); this.cy = Math.max(270, Math.min(land.H - 270, y)); this.near = null; this.walker.back = false; this.walker.flip = flip; }
  free(x: number, y: number) { if (x < 24 || x > 2372 || y < 470 || y > 1184) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 9 && x < c + 9 && y > b - 3 && y < d + 7) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 8) return false; for (const o of this.objs) if (o.f !== undefined && Math.hypot(x - o.x, (y - o.y) * 1.6) < 21) return false; return true; }
  update(dt: number) { super.update(dt); if (this.falling) this.dusk = Math.min(1, this.dusk + dt * .16); const w = this.swarm; if (w) { if (this.f.bee === 8) w.rest = [this.px, this.py + 2, 88]; const was = w.home; if (w.update(this.frozen || this.talking ? (w.home ? dt : 0) : dt, this.px, this.py)) this.onFright(); if (w.home && !was) this.onRest(); } }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270, t = this.t; c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    // smoke from every chimney but one: nobody has lit a fire at the inn
    for (const [x, y] of [[400, 398], [740, 374], [1712, 372], [2164, 416], [502, 872], [1058, 872], [2030, 892]] as Pt[]) if (x > X - 70 && x < X + v.W + 30 && y > Y - 20 && y < Y + 640) for (let i = 0; i < 4; i++) { const k = (t * .13 + i / 4 + x * .01) % 1, r = 4 + k * 12; dot(x + k * 34 + Math.sin(k * 5 + x) * 5, y - k * 74, r + 1.6, '#2b1d1a'); dot(x + k * 34 + Math.sin(k * 5 + x) * 5, y - k * 74, r, k > .6 ? '#fdeed0' : '#f3dcc0'); }
    // the first bees, too early as well
    if (!this.night && !(this.f.bee > 0 && (this.f.bee < 9 || this.f.beend === 3)) && X < 420 && Y < 680) for (const b of this.bees) { const x = 300 + Math.sin(t * .9 + b * 3) * 78 + Math.sin(t * 3.1 + b) * 14, y = 622 + Math.cos(t * 1.3 + b * 2) * 26; dot(x, y, 3.2, '#2b1d1a'); dot(x, y, 2, '#efb23e'); const w = Math.sin(t * 40 + b) * 2; line([[x, y - 2], [x - 4, y - 6 - w]], 1.4, 0, .4, '#fbf0d3'); line([[x, y - 2], [x + 4, y - 6 + w]], 1.4, 0, .4, '#fbf0d3'); }
    // rings on the pond, and water that runs off the road
    if (X < 1500 && X + v.W > 1310 && Y + 540 > 900) for (let i = 0; i < 3; i++) { const k = (t * .28 + i / 3) % 1, x = 1350 + i * 46, y = 926 + (i % 2) * 14; nib(Array.from({ length: 13 }, (_, j) => [x + Math.cos(j / 12 * 6.283) * k * 26, y + Math.sin(j / 12 * 6.283) * k * 8] as Pt), 2 * (1 - k) + .3, 0, 0, '#d8ecea'); }
    const s = .5 + .5 * Math.sin(t * 6); lozenge(980, 764, 3 + s, 0, '#fbe39a', '#efb23e');
    this.swarm?.draw();
    if (this.dusk > 0) { // darkness with lights in it: flat, with a sharp edge, in two steps
      const L: [number, number, number][] = this.night ? [[430, 676, 120], [1770, 640, 120], [2100, 1130, 126], [2086, 640, 74], [980, 780, 84], [this.px, this.py - 30, 62]] : []; c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = this.dusk;
      const him = this.night && this.who('vojta'); if (him && him.x < 800) L.push([him.x, him.y - 30, 58]);
      for (const [k, col] of [[1.35, '#8f8bd0'], [1, '#7d79bf']] as [number, string][]) { // each light is cut out in turn, so that two lights that meet become one
        c.save(); for (const [x, y, r] of L) { const R = r * k; c.beginPath(); c.rect(X - 60, Y - 60, v.W + 120, 660); for (let i = 0; i <= 26; i++) { const a = i / 26 * 6.283, q = R * (1 + (i % 2 ? .025 : -.02) + .01 * Math.sin(t * 6 + i % 26)); if (i) c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * .8); else c.moveTo(x + q, y); } c.closePath(); c.clip('evenodd'); }
        c.fillStyle = col; c.fillRect(X - 60, Y - 60, v.W + 120, 660); c.restore(); } c.restore();
      if (this.night) { for (const [x, y] of L.slice(0, 3)) { const h = 1 + Math.sin(t * 8 + x) * .08, a = x + (x < 1000 ? 26 : -30), b = y + 38; line([[a, b], [a, b - 15]], 7, 0, 0); line([[a, b], [a, b - 14]], 4.4, 0, 0, '#fbf0d3'); dot(a, b - 21, 6.4 * h, '#2b1d1a'); dot(a, b - 21, 4.8 * h, '#ffb52e'); dot(a, b - 20, 2.2, '#fffdf0'); } } }
  }
}
