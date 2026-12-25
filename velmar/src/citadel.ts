// The citadel of Hirubi after dark. Izen goes in with a basket of washing.
// With the basket in front of the face, nobody looks twice at whoever carries it. But then the linen hides everything except the ground at Izen's feet.
import { Night, Look } from './night'; import { Walker } from './walker'; import type { View } from './view'; import { Pt, line, lozenge } from './pen'; import { S } from './sound'; import land from './citadel.json';
const look = (id: string, x: number, y: number, r = 58, label = 'Look', name = '', text = ''): Look => ({ id, x, y, r, label, name, text });
/** Somebody who carries things through the yard, and does not look where he is going. */
type Porter = { o: { n: string; x: number; y: number; f?: number; a?: number }; way: Pt[]; i: number; t: number };
const ARMS = 6.5, $ = (i: string) => document.getElementById(i)!;
export type Trouble = 'lit' | 'bump';
export class Citadel extends Night {
  day = true; snow = true; dir = 'k'; floor = 'k_ground';
  looks: Look[] = [look('jakub', 250, 1466, 62, 'Talk'), look('boots', 310, 1200, 60), look('ladders', 540, 1094, 56), look('sewer', 1180, 1386, 62, 'Talk'), look('fire', 560, 1266, 46, 'Look', 'A fire in the yard', 'Six men are asleep around it, sitting up. Somebody has put a blanket over all of them at once.'), look('stable', 1260, 1148, 62), look('goose', 236, 694, 66, 'Look', 'The officers\u2019 kitchen', 'Three officers and a goose. The men in the lower yard get their bread on paper.'), look('board', 700, 682, 58), look('well', 640, 898, 52, 'Look', 'The well', 'The bucket has frozen to the rope, and the rope to the wheel. They have been melting snow.'), look('hide', 1020, 912, 62, 'Listen'), look('kaz', 870, 446, 70, 'Talk'), look('hang', 380, 440, 90, 'Hang'), look('view', 640, 366, 52, 'Look', 'The lower town', 'From up here it is small enough to put in a pocket. You can see the river, the bridge, and every single washing line.'), look('out', 750, 1520, 66, 'Go down')];
  /** The basket is held in front of the face. */ up = false; /** How long the arms will still hold it, from 1 to 0. */ arms = 1; /** How far the linen covers the view. */ veil = 0; /** On the terrace the basket has been put down. */ empty = false; step: Pt = [750, 1470];
  porters: Porter[] = []; onTrouble: (t: Trouble) => void = () => {}; onTop: () => void = () => {};
  constructor(v: View) {
    super(v, land); this.folk = [['jakub', 250, 1420, 1], ['sewer', 1180, 1340, 1], ['havel', 1190, 852, 1], ['serg', 1280, 856, -1], ['kaz', 870, 412, -1]]; this.people(); this.title = false; this.flags = { out: 1 }; this.px = 750; this.py = 1500; this.safe = [750, 1470];
    const w = (x: number, y: number, x0: number, x1: number, f: number) => ({ n: 'gd', x, y, hy: y, x0, x1, f, wait: 0, sees: 0, hear: 0, gone: false });
    /* two walk in each yard, and in each gate one stands still and lights the way through */
    this.watch = [w(420, 1296, 380, 1080, 1), w(980, 1190, 640, 1000, -1), w(880, 1022, 880, 880, -1), w(300, 960, 240, 900, 1), w(1000, 760, 760, 1060, -1), w(1372, 556, 1372, 1372, -1)];
    for (const way of [[[770, 1440], [770, 900]], [[180, 780], [900, 800]], [[1100, 1420], [420, 1400]]] as Pt[][]) { const o = { n: 'pt', x: way[0][0], y: way[0][1], f: 1, a: 1 }; this.objs.push(o); this.porters.push({ o, way, i: 1, t: Math.random() * 2 }); }
  }
  protected names() { return ['mhd', 'basket', 'gd', 'gd1', 'gd2', 'pt', 'pt1', 'pt2', 'k_fire1', 'k_fire2']; }
  protected walk() { return new Walker(this.img.mhd); }
  /** Beyond the upper gate there are no guards, and nothing left to carry. */ get terrace() { return this.py < 520; }
  free(x: number, y: number) { const D = this.D; if (x < 82 || x > D.W - 82 || y < 354 || y > D.H - 26) return false; for (const [a, b, c, d] of D.solid) if (x > a - 11 && x < c + 11 && y > b - 4 && y < d + 7) return false; for (const [a, b, r] of D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 9) return false; for (const o of this.objs) if (/^(jakub|sewer|havel|serg|kaz)$/.test(o.n) && (Math.hypot(x - o.x, (y - o.y) * 1.6) < 25 || (Math.abs(x - o.x) < 25 && y > o.y && y < o.y + (o.n === 'kaz' ? 26 : 34)))) return false; return true; }
  lift(on = !this.up) { if (this.empty || on === this.up || (on && this.arms < .25)) return; this.up = on; S.step(); if (on) { this.near = null; $('act').classList.remove('on'); } }
  retreat() { [this.px, this.py] = this.step; this.up = false; this.arms = 1; this.veil = 0; this.caughtN++; for (const w of this.watch) { w.sees = 0; if (w.x0 !== w.x1 && Math.abs(w.x - this.px) < 300) w.x = Math.abs(w.x0 - this.px) > Math.abs(w.x1 - this.px) ? w.x0 : w.x1; } for (const p of this.porters) if (Math.hypot(p.o.x - this.px, p.o.y - this.py) < 200) { [p.o.x, p.o.y] = p.way[0]; p.i = 1; } this.cx = this.px; this.cy = this.py; this.prints = []; }
  private blaze = 0;
  update(dt: number) {
    const w = this.watch, joy = this.joy; this.watch = []; if (this.up) this.joy = [joy[0] * .62, joy[1] * .62]; super.update(dt); this.watch = w; this.joy = joy; const still = this.frozen || this.talking;
    const k = Math.floor(this.t * 5) % 3; if (k !== this.blaze) { this.blaze = k; for (const o of this.objs) if (o.n.startsWith('k_fire')) o.n = ['k_fire', 'k_fire1', 'k_fire2'][k]; }
    this.veil += ((this.up ? 1 : 0) - this.veil) * Math.min(1, dt * 14); if (still) return;
    if (this.up) { this.arms -= dt / ARMS; if (this.arms <= 0) { this.arms = 0; this.lift(false); } } else this.arms = Math.min(1, this.arms + dt / 3);
    if (this.terrace) { this.step = [1270, 500]; if (!this.empty) { this.up = false; this.onTop(); return; } } else if (this.py < 990 && this.py > 930 && this.px > 640 && this.px < 860) this.step = [750, 960];
    const pace = this.caughtN > 2 ? 48 : 66; this.objs.sort((a, b) => a.y - b.y);
    for (const g of w) { const on = this.lit(g); if (on && this.py < 1010 !== g.hy < 1024 && g.hy !== 1022) continue; g.sees = Math.max(0, g.sees + (on && !this.up && !this.empty ? dt : -dt * 1.2)); if (g.sees > .5) { g.sees = 0; this.onTrouble('lit'); return; } if (on && !this.up || g.x0 === g.x1) continue; if (g.wait > 0) { g.wait -= dt; if (g.wait <= 0) g.f *= -1; continue; } g.x += g.f * pace * dt; if ((g.f > 0 && g.x > g.x1) || (g.f < 0 && g.x < g.x0)) { g.x = Math.max(g.x0, Math.min(g.x1, g.x)); g.wait = 1.2; } }
    for (const p of this.porters) { const o = p.o, [x, y] = p.way[p.i], d = Math.hypot(x - o.x, y - o.y), near = Math.hypot(this.px - o.x, (this.py - o.y) * 1.3); if (near < 27 && this.up) { this.onTrouble('bump'); return; } if (p.t > 0) { p.t -= dt; o.n = 'pt'; if (p.t <= 0) p.i = 1 - p.i; continue; } if (d < 3) { p.t = 2.4; continue; } /* he stops for somebody he can see the face of */ if (near < 50 && !this.up) { o.n = 'pt'; continue; } o.x += (x - o.x) / d * 74 * dt; o.y += (y - o.y) / d * 74 * dt; if (Math.abs(x - o.x) > 5) o.f = Math.sign(x - o.x); o.n = ['pt1', 'pt', 'pt2', 'pt'][Math.floor(this.t * 6) % 4]; }
  }
  protected places() { if (this.up) return; super.places(); const n = this.near?.id; if (n && ((n === 'hang' && !this.flags.kaz) || (!this.terrace && /kaz|hang|view/.test(n)))) { this.near = null; $('act').classList.remove('on'); } }
  /** Where the basket is, against the middle of the feet. */
  private spot(): Pt { const w = this.walker; return this.up ? [w.flip * (w.back ? 1 : 5), -84] : [w.flip * (w.back ? 9 : 12), w.back ? -52 : -46]; }
  private drawBasket() { if (this.empty) return; const c = this.v.c, i = this.img.basket, [x, y] = this.spot(), b = this.walker.bob() + (this.up && this.arms < .3 ? Math.sin(this.t * 34) * 1.6 : 0); c.drawImage(i.cv, this.px + x - i.ax * .9, this.py + y + b - i.ay * .9, i.w * .9, i.h * .9); }
  /* seen from the back, the basket is on the far side of Izen */
  protected behind() { if (this.walker.back) this.drawBasket(); }
  protected over() { if (!this.walker.back) this.drawBasket(); }
  draw() {
    super.draw(); if (this.veil < .02) return; const { v } = this, c = v.c, U = v.U, W = v.W, k = this.veil, x = this.px - this.cx + W / 2, y = this.py - this.cy + 270 - 8; c.setTransform(U, 0, 0, U, 0, 0);
    // the linen: one sharp sheet over everything, with a hole at the feet
    const R = 128 + (1 - k) * 900, ry = R * .62, hole: Pt[] = Array.from({ length: 30 }, (_, i) => { const a = -i / 30 * 6.2832, q = 1 + .035 * Math.sin(a * 5 + this.t * 1.4) + .02 * Math.sin(a * 11 - this.t * 2); return [x + Math.cos(a) * R * q, y + Math.sin(a) * ry * q]; });
    const ring = () => { c.moveTo(hole[0][0], hole[0][1]); for (const p of hole.slice(1)) c.lineTo(p[0], p[1]); c.closePath(); }; c.beginPath(); c.rect(-10, -10, W + 20, 560); ring(); c.fillStyle = '#f2e7d2'; c.fill('evenodd'); c.save(); c.beginPath(); c.rect(-10, -10, W + 20, 560); ring(); c.clip('evenodd');
    for (let i = 0; i < 22; i++) { const a = i / 22 * 6.2832 + .1, r0 = R * (1.16 + .1 * (i % 3)), l = 130 + 90 * ((i * 7) % 5) / 4, s = Math.sin(this.t * 1.1 + i) * 5; line([[x + Math.cos(a) * r0, y + Math.sin(a) * r0 * .62], [x + Math.cos(a + .04) * (r0 + l * .5) + s, y + Math.sin(a + .04) * (r0 + l * .5) * .7], [x + Math.cos(a) * (r0 + l), y + Math.sin(a) * (r0 + l) * .74]], 2.6, .1, .7, '#c9b797'); }
    c.restore(); for (const [w, col] of [[15, '#1f1613'], [10, '#bf3423']] as const) { c.beginPath(); ring(); c.lineWidth = w; c.strokeStyle = col; c.lineJoin = 'round'; c.stroke(); } for (let i = 0; i < 30; i += 2) lozenge(hole[i][0], hole[i][1], 3.4, 0, '#f6cf62', '#1f1613');
    // the arms get tired: the thread runs out
    if (this.up) { const n = Math.ceil(this.arms * 30); c.beginPath(); c.moveTo(hole[0][0], hole[0][1]); for (const p of [...hole.slice(1), hole[0]].slice(0, n)) c.lineTo(p[0], p[1]); c.lineWidth = 3; c.strokeStyle = this.arms < .3 ? '#1f1613' : '#f6cf62'; c.stroke(); }
  }
}
