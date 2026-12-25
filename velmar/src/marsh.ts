// The marsh at dusk. The mist hides everything that is more than a few steps away, the wooden path forks, and voices call out of it.
// The one who calls has no words of its own. A voice that says something new belongs to somebody who is alive.
import { Night, Look } from './night'; import { Pt, use, line, dot, nib, INK } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './marsh.json';
type Isle = keyof typeof land.isles; type F = Record<string, number>;
const isle = (k: Isle) => land.isles[k], look = (id: string, x: number, y: number, r: number, label: string, name = '', text = ''): Look => ({ id, x, y, r, label, name, text });
/** A voice in the mist. `side` is where it comes from, as a share of the screen. `back` is where Izen comes to after following a false one. */
export type Call = { id: string; text: string; at: Pt; r: number; side: Pt; real: boolean; back: Isle };
/** Every voice on the path, and where the same words were said before. Only the shoe and the foot are new, and new words need somebody alive. */
export const CALLS = (f: F): Call[] => [
  { id: 'name', text: 'Izen!', at: [430, 716], r: 62, side: [84, 30], real: false, back: 'start' },
  { id: 'plank', text: 'Mind the third plank. It is rotten.', at: [622, 648], r: 60, side: [70, 30], real: false, back: 'one' },
  { id: 'shoe', text: 'Is somebody there? I have lost my shoe.', at: [1030, 768], r: 76, side: [70, 30], real: true, back: 'two' },
  { id: 'hand', text: 'Give me your hand. The wood is wet.', at: [1496, 800], r: 72, side: [77, 44], real: false, back: 'three' },
  { id: 'foot', text: 'Izen? Something is holding my foot, and it is not a plank.', at: [1604, 750], r: 52, side: [24, 52], real: true, back: 'three' },
  f.girl ? { id: 'again', text: 'I have lost my shoe.', at: [1812, 652], r: 58, side: [28, 36], real: false, back: 'three' } : { id: 'again', text: 'I can see your light. Please do not go away.', at: [1812, 652], r: 58, side: [28, 36], real: true, back: 'three' } ];
const LOOKS: Look[] = [look('road', 96, 772, 62, 'Go back'), look('boat', 330, 868, 84, 'Look', 'A boat', 'It is pulled up on the bank and tied twice. There is moss on the oars. Nobody has rowed it for a long time.'),
  look('shoe', 878, 466, 50, 'Take'), look('rag', 1108, 800, 40, 'Look', 'A white rag', 'The reed-cutters tie one to each island on the way to the village. There was none on the little island in the north.'),
  look('cart', 1698, 930, 62, 'Look', 'A pedlar\u2019s cart', 'It has sunk up to the board. The ribbons in it are still tied in rolls. Somebody heard a friendly voice down here and wanted to help.'),
  look('girl', 1250, 566, 74, 'Talk'), look('vit', 262, 770, 66, 'Talk'), look('radka', 2120, 586, 60, 'Talk'), look('jitka', 1994, 542, 62, 'Talk'), look('matous', 2180, 668, 60, 'Talk'), look('dorota', 2146, 510, 60, 'Talk'), look('havlik', 1995, 656, 54, 'Talk'), look('blanka', 2296, 616, 52, 'Talk'), look('turm', 1850, 568, 54, 'Talk'),
  look('tally', 2066, 498, 58, 'Look'), look('cradle', 1918, 524, 54, 'Look'), look('end', 2450, 852, 64, 'Listen')];
/** People from Hirubi, who come here later. */
const CITY = ['marta', 'mila', 'baker', 'stefan', 'folk1', 'folk3', 'folk4', 'folk5'];
export class Marsh extends Night {
  day = true; dir = 'w'; floor = 'w_ground'; from: Record<string, string> = { ...land.from, ...Object.fromEntries(CITY.map(n => [n, 'r'])) }; looks = LOOKS.map(s => ({ ...s }));
  /** The voice that is calling now, and how long it has been. */ call: (Call & { t: number }) | null = null; /** Seconds until the next one may begin. */ private rest = 0; private began: Pt = [0, 0]; onEnd: (c: Call, answered: boolean) => void = () => {};
  /** How far one can see. */ sight = 205; private far = 205; heard: F = {}; /** Reeds on fire on the horizon. */ fire = 0; /** The mist draws in for the last scene. */ close = false;
  constructor(v: View, public f: F) { super(v, { ...land, box: { ...land.box, ...Object.fromEntries(CITY.map(n => [n, [68, 150, 34, 140]])) } }); this.flakes = []; this.watch = []; this.title = false; this.flags = { out: 1 }; this.settle(); this.px = 150; this.py = 790; }
  protected names() { return ['mhd', ...(this.f.fled ? ['nojus'] : []), 'caller', 'tur', 'blanka', 'radka', 'jitka', 'matous', 'reeve1', 'reeve2', 'vit', ...CITY]; }
  protected walk() { return new Walker(this.img.mhd); }
  /** Who stands where, and what is left to look at. */
  settle() {
    const f = this.f; this.folk = [['reeve1', 2146, 498, -1], ['reeve2', 1995, 646, 1], ['radka', 2120, 576, -1], ['jitka', 1994, 532, 1], ['matous', 2180, 660, -1]]; if (!f.blat || f.night) this.folk.push(['vit', 262, 760, -1]); if (f.girl || f.village) this.folk.push(['blanka', 2296, 606, -1]); else this.folk.push(['blanka', 1250, 556, 1]); if (f.village) this.folk.push(['tur', 1850, 558, 1]); else if (!f.vit) this.folk.push(['tur', 116, 812, 1]);
    if (f.fled) this.folk.push(['marta', 2226, 508, -1], ['mila', 1912, 612, 1], ['baker', 2060, 640, 1], ['stefan', 2236, 640, -1], ['folk1', 2070, 540, 1], ['folk3', 2180, 556, -1], ['folk4', 1954, 586, -1], ['folk5', 2110, 690, -1]); if (f.one === 4 && f.oend === 1) this.folk.push(['nojus', 2180, 612, -1]); this.people(); if (f.shoe) this.objs = this.objs.filter(o => o.n !== 'w_shoe'); if (f.blat === 3) this.objs = this.objs.filter(o => o.n !== 'w_pile' && !(o.n.startsWith('w_reed') && o.x > 1500));
    const off = new Set<string>(); if (f.shoe) off.add('shoe'); if (f.girl || f.village) off.add('girl'); else off.add('blanka'); if (!f.village) { off.add('turm'); off.add('end'); } if (f.blat) off.add('end'); if (f.blat && !f.night) off.add('vit'); this.looks = LOOKS.filter(s => !off.has(s.id)).map(s => ({ ...s })); if (f.fled) for (const n of ['marta', 'mila', 'baker', 'stefan']) { const o = this.who(n); this.looks.push(look(n, o.x, o.y + 12, 58, 'Talk')); }
    if (f.fled && (f.one === 2 || f.one === 3)) this.looks.push(look('shadow', 2450, 852, 64, f.one === 2 ? 'Listen' : 'Whistle'));
  }
  who(n: string) { return this.objs.find(o => o.n === n)!; }
  at(k: Isle, dx = 0, dy = 0) { const [x, y] = isle(k); this.px = x + dx; this.py = y + dy; this.cx = this.px; this.cy = this.py; this.near = null; this.walker.back = false; }
  get village() { const [x, y, a, b] = isle('blatna'); return Math.hypot((this.px - x) / a, (this.py - y) / b) < 1.04; }
  free(x: number, y: number) {
    for (const [a, b, c, d] of this.D.solid) if (x > a - 9 && x < c + 9 && y > b - 3 && y < d + 6) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 8) return false; for (const o of this.objs) if (o.f !== undefined && Math.hypot(x - o.x, (y - o.y) * 1.6) < 21) return false;
    for (const [a, b, c, d] of Object.values(land.isles)) if (Math.hypot((x - a) / (c - 8), (y - b) / (d - 7)) < 1) return true;
    for (const [[a, b], [c, d]] of land.ways) { const X = c - a, Y = d - b, l = X * X + Y * Y, t = ((x - a) * X + (y - b) * Y) / l; if (t < -.06 || t > 1.06) continue; if (Math.hypot(x - a - t * X, (y - b - t * Y) * 1.1) < 20) return true; } return false;
  }
  answer() { const c = this.call; if (!c) return; this.call = null; this.rest = 3; this.heard[c.id] = 1; this.onEnd(c, true); }
  update(dt: number) {
    this.prints = []; super.update(dt); this.far += ((this.close || this.fire ? 215 : this.village || this.f.blat ? Math.max(this.sight, 430) : this.sight) - this.far) * Math.min(1, dt * 1.4); if (this.talking || this.frozen) return; this.rest -= dt;
    if (this.call) { this.call.t += dt; if (this.call.t > 7.5 || (this.call.t > .9 && Math.hypot(this.px - this.began[0], this.py - this.began[1]) > 125)) { const c = this.call; this.call = null; this.rest = .4; this.heard[c.id] = 1; this.onEnd(c, false); } return; }
    if (this.f.blat || !this.f.vit || this.rest > 0) return; for (const c of CALLS(this.f)) if (!this.heard[c.id] && Math.hypot(this.px - c.at[0], (this.py - c.at[1]) * 1.2) < c.r) { this.call = { ...c, t: 0 }; this.began = [this.px, this.py]; return; }
  }
  heads() { return super.heads().filter(h => h.d < this.far * .86 && !(h.n === 'caller')); }
  /** Mist in three flat layers with a drawn edge, open around Izen. Small lights go astray in it. */
  protected veil() {
    const { v } = this, c = v.c, W = v.W; use(c); c.setTransform(v.U, 0, 0, v.U, 0, 0); const x0 = this.px - this.cx + W / 2, y0 = this.py - this.cy + 240, warm = this.fire;
    const ring = (r: number, k: number): Pt[] => Array.from({ length: 72 }, (_, i) => { const a = i / 72 * 6.2832, b = 1 + .045 * Math.sin(a * 5 + this.t * .5 + k * 2) + .035 * Math.abs(Math.sin(a * 9 - this.t * .34 + k)) + .02 * Math.sin(a * 14 + this.t * .7); return [x0 + Math.cos(a) * r * 1.42 * b, y0 + Math.sin(a) * r * b]; });
    const cols = warm ? ['#8a5a5c', '#b9705a', '#dd9560'] : ['#3f7078', '#6c979a', '#9dbcb6'];
    for (const [k, col] of cols.entries()) { const p = ring(this.far + k * 52, k); c.beginPath(); c.rect(-10, -10, W + 20, 560); c.moveTo(p[0][0], p[0][1]); for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } c.closePath(); c.fillStyle = col; c.fill('evenodd'); c.strokeStyle = k ? '#23474f' : INK; c.lineWidth = k ? 1.5 : 2; c.save(); c.beginPath(); for (let i = 0; i <= p.length; i++) { const u = p[i % p.length], q = p[(i + 1) % p.length], m: Pt = [(u[0] + q[0]) / 2, (u[1] + q[1]) / 2]; if (!i) c.moveTo(m[0], m[1]); else c.quadraticCurveTo(u[0], u[1], m[0], m[1]); } c.stroke(); c.restore(); }
    // curls in the thick of it
    for (let i = 0; i < 15; i++) { const X = ((i * 197 + this.t * (7 + i % 3 * 3) - this.cx * .55) % (W + 200) + W + 200) % (W + 200) - 100, Y = ((i * 131 - this.cy * .55) % 560 + 560) % 560; if (Math.hypot((X - x0) / 1.42, Y - y0) < this.far + 128) continue; const l = 34 + i % 4 * 14; line([[X - l, Y + 5], [X - l * .3, Y - 4], [X + l * .4, Y + 2], [X + l, Y - 6], [X + l + 9, Y - 15], [X + l, Y - 21], [X + l - 7, Y - 14]], 2, .3, .3, warm ? '#8a4a40' : '#5f8d90'); }
    for (let i = 0; i < 7; i++) { const a = this.t * (.1 + i * .013) + i * 2.1, X = x0 + Math.cos(a) * (this.far * 1.42 + 60 + i * 34), Y = y0 + Math.sin(a * 1.3) * (this.far * .7 + i * 16); if (Math.hypot((X - x0) / 1.42, Y - y0) < this.far + 8) continue; const b = 4 + Math.sin(this.t * 3 + i); dot(X, Y, b + 2, INK); dot(X, Y, b, '#f6e79a'); }
    const q = this.call; if (q) { const X = q.side[0] / 100 * W, Y = q.side[1] / 100 * 540, a = Math.atan2(y0 - Y, x0 - X); for (let i = 0; i < 3; i++) { const r = 74 + ((this.t * 46 + i * 34) % 102), P: Pt[] = [-.4, -.2, 0, .2, .4].map(k => [X + Math.cos(a + k) * r * 1.5, Y + Math.sin(a + k) * r]); nib(P, 6, .3, .3); nib(P, 3, .3, .3, '#f6cf62'); } }
  }
  draw() { super.draw(); this.veil(); }
}
