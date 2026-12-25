// The front line on the longest night. Nobody shoots while the bells sound. When they are silent, both sides shoot at whatever moves in the open.
import { Night, Look } from './night'; import { Pt, line, dot, nib, shape, lozenge, at } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './front.json'; import { S, buzz } from './sound'; import { FIRST } from './talk18';
type F = Record<string, number>; const look = (id: string, x: number, y: number, r: number, label: string): Look => ({ id, x, y, r, label, name: '', text: '' });
export const WEST = 505, EAST = 1895, PEAL = 5.4, HUSH = 3.4; const STROKE = .66;
/** Where the dog sits. */ export type Spot = 'cart' | 'eneko' | 'kuba' | 'drift' | 'rest'; export const SPOTS34: Spot[] = ['cart', 'eneko', 'kuba', 'drift', 'rest'];
const DOGS: Record<Spot, Pt> = { cart: [696, 1062], eneko: [540, 1016], kuba: [2170, 984], drift: [1446, 1122], rest: [1052, 660] };
export class Front extends Night {
  day = true; snow = true; soot = '#5b4a94'; dir = 'q'; floor = 'f_ground'; from = land.from as Record<string, string>; looks: Look[] = [];
  /** Where in the ringing we are: below `ring` the bells sound. */ beat = 0; ring = PEAL; seen = 0; hits = 0; grace = 0; /** The last place behind which Izen could hide. */ hide: Pt = [330, 812]; private arrows: { x: number; y: number; q: number; t: number }[] = []; private strokes = 0; /** The song itself is being rung, or the night is over: nobody shoots any more. */ peace = false; onHit: () => void = () => {};
  constructor(v: View, public f: F) { super(v, land); this.watch = []; this.title = false; this.flags = { out: 1 }; this.settle(); this.px = 60; this.py = 822; }
  protected names() { return ['mhd', 'turb', 'jasan', 'osika', 'kuba', 'blazek', 'vilem', 'matej', 'prokop', 'tekla', ...(this.f?.after18 ? ['eneko', 'dog0', 'dog1', 'dog2', 'dogl', 'f_game', 'f_drift', 'f_rest'] : []), ...(this.f?.straw === 3 ? ['straw', 'strawl'] : [])]; }
  protected walk() { return new Walker(this.img.mhd); }
  settle() {
    const f = this.f, w = f.front; this.peace = !!w; const met = w === 1 || w === 4;
    this.folk = met ? [['tekla', 1200, 646, 1], ['jasan', 1070, 694, 1], ['osika', 1346, 772, 1], ['vilem', 1424, 752, -1], ['kuba', 990, 760, -1], ['blazek', 1310, 652, -1], ['matej', 1500, 690, -1], ['prokop', 2070, 800, -1], ['turb', 900, 720, 1]] : [['tekla', 1200, 646, 1], ['jasan', 330, 742, 1], ['osika', 150, 914, 1], ['turb', 110, 760, 1], ['kuba', 2280, 966, -1], ['blazek', 2224, 676, -1], ['vilem', 2070, 690, -1], ['matej', 2040, 890, -1], ['prokop', 2310, 780, -1]]; if (f.straw === 3) this.folk.push(met ? ['strawl', 1150, 806, 1] : ['straw', 2262, 600, -1]); const hund = f.hund ?? 0, d = this.dog;
    if (f.after18) { if (!d.way.length) { d.at = SPOTS34[f.dogat ?? 0]; [d.x, d.y] = DOGS[d.at]; d.f = d.at === 'drift' || d.at === 'eneko' || d.at === 'rest' ? -1 : 1; } this.folk = this.folk.filter(p => p[0] !== 'kuba' && !(hund > 4 && p[0] === 'jasan' && met)); if (hund > 4 && met) this.folk.push(['jasan', 1110, 762, 1]); this.folk.push(['kuba', 2280, 966, -1], ['eneko', 470, 1006, 1]); }
    this.people(); if (f.after18) { this.objs.push({ n: 'f_game', x: 772, y: 1068, a: 1 }, { n: hund > 4 ? 'dogl' : 'dog0', x: d.x, y: d.y, f: d.f, a: 1 }); if (hund < 5) this.objs.push({ n: 'f_drift', x: 1348, y: 1114, a: 1 }); else this.objs.push({ n: 'f_rest', x: 986, y: 654, a: 1 }); this.objs.sort((a, b) => a.y - b.y); }
    const talk = (n: string) => { const o = this.who(n); return look(n.replace('strawl', 'straw'), o.x, o.y + 12, 58, n.startsWith('straw') ? 'Look' : 'Talk'); }; this.looks = [...this.folk.map(p => talk(p[0])), look('spears', 250, 1040, 74, 'Look'), look('boxes', 2060, 984, 48, 'Look'), look('pass', 30, 822, 60, 'Go back'), ...(f.after18 ? [look('east', 2350, 832, 62, 'Go on')] : []), ...(f.after18 ? [look('dog', d.x, d.y + 8, 54, hund > 1 && hund < 5 ? 'Let him smell' : 'Look'), look('game', 776, 1084, 56, 'Look'), hund > 4 ? look('rest', 986, 668, 46, 'Look') : look('drift', 1348, 1128, 58, d.at === 'drift' && hund === 2 ? 'Dig' : 'Look')] : []), look('manl', 640, 860, 44, 'Look'), look('manr', 1770, 860, 44, 'Look')];
  }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.cx = x; this.cy = y; this.near = null; this.walker.back = false; this.walker.flip = flip; if (this.inside(x, y)) this.hide = [x, y]; }
  free(x: number, y: number) { if (x < 24 || x > 2370 || y < 440 || y > 1176) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 9 && x < c + 9 && y > b - 3 && y < d + 7) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 8) return false; if (this.f.after18 && ((x > 728 && x < 816 && y > 1046 && y < 1076) || (this.f.hund > 4 ? x > 942 && x < 1030 && y > 636 && y < 662 : x > 1296 && x < 1400 && y > 1096 && y < 1120))) return false; for (const o of this.objs) if (o.f !== undefined && !o.n.startsWith('dog') && Math.hypot(x - o.x, (y - o.y) * 1.6) < 21) return false; return true; }
  /** The dog, and the way that he is following. */
  dog = { x: 696, y: 1062, f: 1, at: 'cart' as Spot, way: [] as Pt[], still: 0 }; onDog: (at: Spot) => void = () => {}; onBark: () => void = () => {};
  /** A way round everything that stands in the field. */
  private route([x0, y0]: Pt, [x1, y1]: Pt): Pt[] {
    const G = 20, k = (x: number, y: number) => x * 1000 + y, bad = (x: number, y: number) => this.D.solid.some(([a, b, c, d]) => x > a - 16 && x < c + 16 && y > b - 6 && y < d + 14) || this.D.round.some(([a, b, r]) => Math.hypot(x - a, (y - b) * 1.5) < r + 16);
    const s: Pt = [Math.round(x0 / G), Math.round(y0 / G)], e: Pt = [Math.round(x1 / G), Math.round(y1 / G)], from = new Map<number, Pt | null>([[k(s[0], s[1]), null]]), line = [s];
    for (let i = 0; i < line.length; i++) { const [x, y] = line[i]; if (x === e[0] && y === e[1]) { const way: Pt[] = [[x1, y1]]; for (let p = from.get(k(x, y)); p; p = from.get(k(p[0], p[1]))) way.unshift([p[0] * G, p[1] * G]); return way; } for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const u = x + a, w = y + b; if (u < 2 || u > 118 || w < 23 || w > 58 || from.has(k(u, w)) || ((u !== e[0] || w !== e[1]) && bad(u * G, w * G))) continue; from.set(k(u, w), [x, y]); line.push([u, w]); } } return [[x1, y1]];
  }
  /** He has smelled something, and knows where it comes from. */
  lead(at: Spot) { this.dog.way = this.route([this.dog.x, this.dog.y], DOGS[at]); this.dog.at = at; this.dog.still = 0; this.looks = this.looks.filter(l => l.id !== 'dog'); this.near = null; }
  private trot(dt: number) {
    const d = this.dog, o = this.objs.find(q => q.n.startsWith('dog')); if (!o || !d.way.length) return; const near = Math.hypot(this.px - d.x, (this.py - d.y) * 1.3) < 190;
    if (!near) { d.still += dt; o.n = 'dog0'; o.f = d.f = this.px > d.x ? 1 : -1; if (d.still > 2.6) { d.still = 0; this.onBark(); } return; } d.still = 1.6;
    let left = 148 * dt; while (left > 0 && d.way.length) { const [x, y] = d.way[0], n = Math.hypot(x - d.x, y - d.y); if (n <= left) { d.x = x; d.y = y; left -= n; d.way.shift(); continue; } if (Math.abs(x - d.x) > 3) d.f = x > d.x ? 1 : -1; d.x += (x - d.x) / n * left; d.y += (y - d.y) / n * left; left = 0; }
    o.x = d.x; o.y = d.y; o.f = d.f; o.n = Math.floor(this.t * 7) % 2 ? 'dog1' : 'dog2'; this.objs.sort((a, b) => a.y - b.y); if (!d.way.length) { o.n = 'dog0'; this.f.dogat = SPOTS34.indexOf(d.at); this.settle(); this.onDog(d.at); }
  }
  /** Behind the shields, behind the stakes, or beside something that stops arrows. */
  inside(x = this.px, y = this.py) { return x < WEST || x > EAST || land.cover.some(([a, b, r]) => Math.hypot(x - a, (y - b) * 1.45) < r); }
  get sounds() { return this.beat < this.ring; }
  update(dt: number) {
    const ox = this.px, oy = this.py; super.update(dt); if (!this.frozen && !this.talking) this.trot(dt); for (const a of this.arrows) a.t += dt; this.arrows = this.arrows.filter(a => a.t < 14); if (this.frozen || this.peace || this.talking) return;
    this.grace = Math.max(0, this.grace - dt); const was = this.beat; this.beat += dt; if (this.beat > this.ring + HUSH) { this.beat = 0; this.strokes = 0; this.ring = PEAL + Math.min(3, this.hits) * .8; }
    if (this.sounds) { const n = Math.floor(this.beat / STROKE); if (n >= this.strokes && (n + .6) * STROKE < this.ring) { const far = Math.abs(this.px - 1200) / 1200; S.toll(FIRST[this.strokes % 8], .34 * (1 - far * .7)); this.strokes = n + 1; } } else if (was < this.ring) { S.toll(62, .3); if (this.open) buzz('tap'); }
    const safe = this.inside(); if (safe) { this.hide = [this.px, this.py]; this.seen = 0; return; } const go = Math.hypot(this.px - ox, this.py - oy) / dt;
    // a moment to stand still in, and nobody shoots twice at once
    if (!this.sounds && this.beat > this.ring + .5 && go > 30 && !this.grace) { this.seen += dt; if (this.seen > .28) { this.seen = 0; this.hits++; this.grace = 9; this.frozen = true; this.joy = [0, 0]; this.arrows.push({ x: this.px + 26 * (this.px < 1200 ? -1 : 1), y: this.py + 5, q: this.px < 1200 ? 1 : -1, t: 0 }); S.arrow(); buzz('heavy'); this.onHit(); } } else this.seen = Math.max(0, this.seen - dt);
  }
  /** Izen is out in the open. */
  get open() { return !this.peace && !this.inside(); }
  protected behind() { for (const a of this.arrows) if (a.y <= this.py) this.shaft(a); }
  protected over() { for (const a of this.arrows) if (a.y > this.py) this.shaft(a); }
  private shaft(a: { x: number; y: number; q: number; t: number }) { const s = a.t < .5 ? Math.sin(a.t * 60) * 5 * (.5 - a.t) : 0, k = Math.min(1, a.t / .08), x = a.x + a.q * 60 * (1 - k), y = a.y - 90 * (1 - k); at(x, y, 0, () => { line([[0, 0], [a.q * 22 + s, -34]], 4.6, 0, 0); line([[0, 0], [a.q * 22 + s, -34]], 2.4, 0, 0, '#f6ecd6'); shape([[a.q * 13 + s, -24, 1], [a.q * 18 + s, -42, 1], [a.q * 29 + s, -36, 1]], a.q > 0 ? '#e0628a' : '#8fe3c0', 1.6); }); }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270; c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    // sparks over the fires
    for (const [x, y] of [[236, 600], [2150, 580], [2230, 900]]) for (let i = 0; i < 6; i++) { const k = (this.t * .3 + i / 6) % 1; lozenge(x + Math.sin(k * 7 + i * 2) * 14, y - k * 90, 3.4 * (1 - k) + 1, 0, i % 2 ? '#ee7d38' : '#fbe39a', '#fbe39a'); }
    // every stroke leaves the tower as a ring that one can see
    if (!this.peace && this.sounds && !this.frozen) for (let i = 0; i < 9; i++) { const a = this.beat - i * STROKE; if (a < 0 || a > 1.5 || (i + .6) * STROKE > this.ring) continue; const r = 70 + a * 330, k = 1 - a / 1.5; for (const q of [-1, 1]) nib(Array.from({ length: 11 }, (_, j) => { const w = (q > 0 ? 0 : Math.PI) + (j / 10 - .5) * 1.5; return [1200 + Math.cos(w) * r, 372 + Math.sin(w) * r * .8] as Pt; }), 5 * k + 1, .3, .3, i % 2 ? '#f5b04a' : '#8fe3c0'); }
    if (!this.peace && !this.frozen && !this.talking) this.gauge(c, U, v.W);
  }
  /** Eight strokes above the field. They go out one after another, and then it is time to stand still. */
  private gauge(c: CanvasRenderingContext2D, U: number, W: number) {
    if (!this.open && (this.px < 380 || this.px > 2010)) return; c.setTransform(U, 0, 0, U, 0, 0); const n = 8, left = this.sounds ? Math.ceil((1 - this.beat / this.ring) * n) : 0, back = this.sounds ? 0 : (this.beat - this.ring) / HUSH, w = 26, x0 = W / 2 - (n - 1) * w / 2, y = 34, low = this.sounds && left < 3;
    shape([[x0 - 26, y, 1], [x0 - 12, y - 19, 1], [x0 + (n - 1) * w + 12, y - 19, 1], [x0 + (n - 1) * w + 26, y, 1], [x0 + (n - 1) * w + 12, y + 19, 1], [x0 - 12, y + 19, 1]], this.sounds ? '#2a1d55' : '#8e2233', 2.6);
    for (let i = 0; i < n; i++) { const X = x0 + i * w, on = i < left; if (!on && !this.sounds) { dot(X, y, 3 + (i < back * n ? 2.4 : 0), i < back * n ? '#f6ecd6' : '#5e1424'); continue; } if (!on) { dot(X, y, 3, '#6f5fa8'); continue; } const s = low ? 1 + .12 * Math.sin(this.t * 14) : 1; at(X, y, 0, () => { shape([[-9, 6, 1], [-6.5, 2], [-5.5, -5], [0, -9], [5.5, -5], [6.5, 2], [9, 6, 1]], low ? '#ee7d38' : '#f5b04a', 1.8); dot(0, 8, 2.4, '#f6ecd6'); }, s, s); }
  }
}
