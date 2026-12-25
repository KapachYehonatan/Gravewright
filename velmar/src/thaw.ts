// The river on the morning when the ice breaks. Izen walks and jumps from floe to floe; the floes drift, crack underfoot and break on the rocks.
import { Night, Look } from './night'; import { Cel, Pt, at, dot, lerp, line, shape } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './thaw.json'; import { S, buzz } from './sound';
type F = Record<string, number>; type Floe = { x: number; y: number; rx: number; ry: number; v: number; life: number; worn: number; gone: number; seed: number; lane: number; cel?: Cel };
const LANES = [336, 398, 460, 522], REACH = 104, HOP = .36, SPAN = 1500, look = (id: string, x: number, y: number, r: number, label: string): Look => ({ id, x, y, r, label, name: '', text: '' });
const rnd = (n: number) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
export class Thaw extends Night {
  day = true; snow = true; soot = '#8f7c94'; dir = 'th'; floor = 'f_ground'; from = land.from as Record<string, string>; looks: Look[] = []; floes: Floe[] = []; private on: Floe | null = null; private hop: { a: Pt; b: Pt; t: number; to: Floe | null } | null = null; private lift = 0; private n = Math.floor(Math.random() * 9000); /** The last solid ice under Izen's feet. */ home = 0;
  /** The bridge is in sight. */ over27 = false; private boy: { t: number; way: string } = { t: 0, way: '' }; private bag: { a: Pt; b: Pt; t: number } | null = null;
  onSplash: () => void = () => {}; onDam: () => void = () => {}; onBridge: () => void = () => {};
  constructor(v: View, public f: F) { super(v, land); this.watch = []; this.title = false; this.flags = { out: 1 }; this.folk = [['turh', 150, 262, 1], ['horse', 4186, 250, 1]]; this.people(); this.px = 200; this.py = 420; this.fill(); }
  protected names() { return ['mhd', 'turh', 'petr', 'horse', 't_dam']; }
  protected walk() { return new Walker(this.img.mhd); }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.on = null; this.hop = null; this.lift = 0; this.near = null; if (this.walker) { this.walker.back = false; this.walker.flip = flip; } this.lens(1); this.who('turh').x = Math.max(120, x - 40); }
  /** After a fall, back to the last solid ice. */
  back() { const [x, y] = land.shelf[this.home]; this.px = x; this.fill(); this.put(x, y); }
  settle() { const f = this.f; this.looks = f.dam27 ? [look('boards', 2262, 372, 92, 'Look'), look('crumbs', 2190, 520, 54, 'Look'), look('letter', 2350, 520, 54, 'Look')] : []; }
  private make(lane: number, x: number): Floe { const n = ++this.n, k = rnd(n), far = x > 2300 ? 1 : 0, big = k > .8 - far * -.06, small = k < .3 + far * .1; return { x, y: LANES[lane] + (rnd(n + .5) - .5) * 24, rx: (big ? 84 : small ? 42 : 62) + rnd(n + .2) * 10, ry: big ? 31 : small ? 22 : 27, v: 30 + lane % 2 * 16 + far * 10 + rnd(n + .7) * 6, life: (big ? 8 : small ? 2.8 : 4.8) * (1 + .12 * Math.min(5, this.f.wet27 ?? 0)), worn: 0, gone: 0, seed: n, lane }; }
  private fill() { this.floes = []; for (let l = 0; l < 4; l++) for (let x: number = this.px - SPAN / 2 + l * 70; x < this.px + SPAN / 2;) { const q = this.make(l, x); q.x += q.rx; this.floes.push(q); x = q.x + q.rx + 26 + rnd(this.n + .9) * 66; } }
  private shelf(x: number, y: number, k = .94) { return land.shelf.findIndex(([a, b, w, h]) => Math.pow(Math.abs(x - a) / w, 2.6) + Math.pow(Math.abs(y - b) / h, 2.6) < k); }
  private inside(q: Floe, x: number, y: number, k = .8) { return !q.gone && ((x - q.x) / q.rx) ** 2 + ((y - q.y) / q.ry) ** 2 < k; }
  free(x: number, y: number) { if (this.hop) return false; if (this.on) return this.inside(this.on, x, y); if (y < 402 && Math.abs(x - 2262) < 150) return false; return this.shelf(x, y) >= 0; }
  private lens(k: number) { const w = this.v.W / 2; this.cx += (Math.max(w, Math.min(land.W - w, this.px + 70)) - this.cx) * k; this.cy += ((this.over27 ? 330 : 386) - this.cy) * k; }
  /** Somewhere to land in the direction in which Izen is walking. */
  private aim(jx: number, jy: number): { p: Pt; to: Floe | null } | null {
    for (let d = 16; d < REACH; d += 6) for (const a of [0, .3, -.3]) { const X = this.px + (jx * Math.cos(a) - jy * Math.sin(a)) * d, Y = this.py + (jx * Math.sin(a) + jy * Math.cos(a)) * d * .86; const to = this.floes.find(q => q !== this.on && this.inside(q, X, Y, .5)); if (to) return { p: [X - to.x, Y - to.y], to }; if ((this.on || this.shelf(X, Y) !== this.shelf(this.px, this.py)) && this.shelf(X, Y, .82) >= 0 && !(Y < 402 && Math.abs(X - 2262) < 150)) return { p: [X, Y], to: null }; } return null;
  }
  private sink() { this.frozen = true; this.joy = [0, 0]; this.f.wet27 = (this.f.wet27 ?? 0) + 1; if (this.px > 2300) this.f.wet27b = (this.f.wet27b ?? 0) + 1; S.splash(); buzz('heavy'); this.onSplash(); }
  update(dt: number) {
    const still = this.frozen || this.talking;
    if (!still || this.over27) for (const q of this.floes) {
      if (q.gone) { q.gone += dt; if (q.gone > 2.2) { Object.assign(q, this.make(q.lane, this.upstream(q.lane))); } continue; }
      q.x += q.v * dt; if (q === this.on && !this.hop) { this.px += q.v * dt; q.worn += dt; const k = q.worn / q.life, was = (q.worn - dt) / q.life; for (const m of [.4, .72]) if (was < m && k >= m) { S.crack(); buzz(m > .5 ? 'heavy' : 'tap'); } }
      const hit = land.rock.some(([a, b]) => Math.hypot(q.x + q.rx * .8 - a, (q.y - b) * 1.7) < 46) || this.shelf(q.x + q.rx, q.y) >= 0; if (hit && q.worn < q.life - 1.7) { q.worn = q.life - 1.7; if (q === this.on) { S.crack(); buzz('heavy'); } } if (hit) q.v = Math.max(0, q.v - dt * 90); if (hit && q !== this.on) q.worn += dt * .6;
      if (q.worn >= q.life) { q.gone = .01; if (q === this.on && !this.hop) { this.on = null; if (!still) { super.update(dt); this.sink(); return; } } } else if (q.x - q.rx > this.px + SPAN / 2) Object.assign(q, this.make(q.lane, this.upstream(q.lane)));
    }
    if (!still) for (let l = 0; l < 4; l++) this.ahead(l);
    const h = this.hop; if (h) { h.t += dt / HOP; const k = Math.min(1, h.t), b: Pt = h.to ? [h.to.x + h.b[0], h.to.y + h.b[1]] : h.b; this.px = lerp(h.a[0], b[0], k); this.py = lerp(h.a[1], b[1], k); this.lift = Math.sin(k * Math.PI) * 24; if (k >= 1) { this.on = h.to; this.hop = null; this.lift = 0; S.step(); if (h.to) h.to.worn += .12; } }
    const j = this.joy, m = Math.hypot(j[0], j[1]); if (!still && !this.hop && m > .35) { const x = j[0] / m, y = j[1] / m; if (!this.free(this.px + x * 9, this.py + y * 8)) { const g = this.aim(x, y); if (g) { this.hop = { a: [this.px, this.py], b: g.p, t: 0, to: g.to }; this.walker.flip = Math.sign(x) || 1; S.whoosh(); } } }
    const keep: Pt = [this.px, this.py]; if (this.hop) this.joy = [0, 0]; super.update(dt); if (this.hop) { [this.px, this.py] = keep; this.joy = j; } this.prints.length = 0; this.lens(1 - Math.exp(-dt * 3.4));
    const t = this.who('turh'); if (t && !this.over27) { const go = Math.max(120, Math.min(4130, this.px - 50)), d = go - t.x; t.x += Math.max(-190 * dt, Math.min(190 * dt, d)); t.y = 262 - (Math.abs(d) > 6 ? Math.abs(Math.sin(this.t * 9)) * 5 : 0); if (Math.abs(d) > 6) t.f = Math.sign(d); }
    if (this.over27 && !this.fire && this.px < 4112) { this.px += 110 * dt; this.walker.flip = 1; this.walker.update(110, 0, dt, 12); }
    if (this.boy.way) this.boy.t += dt; if (this.bag) this.bag.t += dt; if (still || this.hop || this.on) return; const s = this.shelf(this.px, this.py); if (s < 0) return; this.home = Math.max(this.home, s); if (s === 2 && !this.f.dam27) { this.joy = [0, 0]; this.onDam(); } else if (s === 4 && !this.over27) { this.over27 = true; this.joy = [0, 0]; this.onBridge(); }
  }
  private upstream(l: number) { let x = 1e9; for (const q of this.floes) if (q.lane === l && !q.gone) x = Math.min(x, q.x - q.rx); return Math.min(x, this.px - 420) - 60 - rnd(this.n + .3) * 60; }
  /** Izen is faster than the water: whatever has fallen far behind comes back in front. */
  private ahead(l: number) { const lane = this.floes.filter(q => q.lane === l), far = Math.max(...lane.map(q => q.x + q.rx)), q = lane.reduce((a, b) => a.x < b.x ? a : b); if (q !== this.on && q.x < this.px - 380) { const e = this.make(l, 0); e.x = far + 26 + rnd(this.n + .4) * 60 + e.rx; Object.assign(q, e); } }
  /** The boy on his floe. crack: it breaks; gone: he lets go of the bag; bag: the bag comes to Izen; both: it goes to the bank. */
  act27(n: 'crack' | 'gone' | 'bag' | 'both') { S.crack(); buzz('heavy'); if (n === 'crack') { this.boy = { t: 0, way: 'crack' }; return; } const p: Pt = [4272, 408]; this.boy = { t: 0, way: n }; this.bag = { a: p, b: n === 'gone' ? [4500, 520] : n === 'bag' ? [this.px, this.py - 50] : [4190, 250], t: 0 }; if (n === 'bag') setTimeout(() => S.splash(), 700); }
  /** Everybody around the fire, on the bank. */
  camp() { this.over27 = true; this.floes = []; this.boy.way = 'home'; this.bag = null; this.folk = [['turh', 4092, 268, -1], ['petr', 4000, 270, 1], ['horse', 4196, 258, -1]]; this.people(); this.px = 3940; this.py = 272; this.on = this.hop = null; this.walker.flip = 1; this.lens(1); this.fire = true; } private fire = false;
  private paint(q: Floe) {
    const sag = q.gone ? Math.min(1, q.gone * 1.3) : 0, k = q.worn / q.life, c = this.v.c, sh = q === this.on && k > .72 ? Math.sin(this.t * 46) * 1.6 : 0, y0 = q.y + Math.sin(this.t * 1.3 + q.seed) * 1.6 + sag * 10; if (sag >= 1) return;
    const m = k < .4 ? 0 : k < .72 ? 3 : 6, W = q.rx * 1.25 + 8; at(q.x + sh, y0, 0, () => (q.cel ??= new Cel()).show(c, [-W, -q.ry * 1.25 - 5, W * 2, q.ry * 2.5 + 30], 0, 1, 'c' + m, () => this.face27(q, m)), 1 - sag * sag);
  }
  /** The floe that Linas stands on. */ private last27 = {} as Floe;
  /** One floe, seen from above, with 0, 3 or 6 cracks. */
  private face27(q: Floe, m: number) {
    const n = 11, ring = (dy: number): Pt[] => { const o: Pt[] = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283, r = .9 + .2 * rnd(q.seed * 3 + i); o.push([Math.cos(a) * q.rx * r * 1.06, Math.sin(a) * q.ry * r * 1.12 + dy, 1]); } return o; };
    line([[-q.rx * 1.15, q.ry * .5 + 12], [0, q.ry * 1.1 + 15], [q.rx * 1.15, q.ry * .5 + 12]], 2.4, .3, .3, '#a8d6cf'); shape(ring(9), '#7fb0bc', 2.2); shape(ring(0), m > 3 ? '#c3dfe4' : '#e4f3f3', 2.4, () => { for (let i = 0; i < 4; i++) { const x = (rnd(q.seed + i) - .5) * q.rx * 1.5, y = (rnd(q.seed + i * 7) - .5) * q.ry * 1.4; line([[x, y], [x + 16, y - 3], [x + 30, y + 2]], 1.4, .3, .5, '#a9d0d8'); } });
    for (let i = 0; i < m; i++) { const a = i * 1.1 + q.seed, r = q.rx * .9, e = q.ry * .95; line([[Math.cos(a) * 5, Math.sin(a) * 3], [Math.cos(a + .25) * r * .5, Math.sin(a + .25) * e * .5], [Math.cos(a) * r, Math.sin(a) * e]], m > 3 ? 3.2 : 2.2, .05, .3, '#1f5561'); }
  }
  protected under() {
    const X0 = this.cx - this.v.W / 2 - 110, X1 = this.cx + this.v.W / 2 + 110; for (const [x, y] of land.rock) if (x > X0 && x < X1) for (const k of [0, 1]) line([[x - 46 - k * 14, y + 6 + k * 8], [x - 20, y - 6 - k * 20], [x + 60 + k * 30, y - 12 - k * 10]], 3, .2, .6, '#a8d6cf');
    // the drifting ice goes under the solid ice, never over it
    const b = this.boy, c = this.v.c; if (!this.fire) { c.save(); c.beginPath(); c.rect(X0, 200, X1 - X0, 500); for (const [x, y, w, h] of land.shelf) if (x + w > X0 && x - w < X1) { const s = land.edge[land.shelf.findIndex(q => q[0] === x)]; c.moveTo(s[0][0], s[0][1]); for (const p of s) c.lineTo(p[0], p[1]); c.closePath(); } c.clip('evenodd'); for (const q of this.floes) if (q !== this.on && q.x + q.rx > X0 && q.x - q.rx < X1 && q.x + q.rx < 4240) this.paint(q); c.restore(); if (this.on) this.paint(this.on); } if (X1 > 4200 && b.way !== 'home') { const sink = b.way && b.way !== 'crack' ? Math.min(1, b.t / 1.4) : 0; this.paint(Object.assign(this.last27, { x: 4272, y: 446, rx: 62, ry: 30, v: 0, life: 1, worn: b.way ? .9 : .5, gone: sink * .6, seed: 7, lane: 0 })); if (sink < .5) { const i = this.img.petr, w = b.way ? Math.sin(this.t * 30) * 1.2 : 0; at(4272 + w, 448, b.way ? .09 : 0, () => c.drawImage(i.cv, -i.ax, -i.ay, i.w, i.h), -.96, .96); if (!this.bag) this.satchel(4264 + w, 408, 0); } }
    if (this.fire) { const x = 4046, y = 284; for (const s of [-1, 1]) line([[x + s * 22, y + 4], [x - s * 16, y - 8]], 7, .05, .05, '#6b4632'); for (const [dx, h, col] of [[-10, 28, '#bf3423'], [10, 25, '#bf3423'], [0, 40, '#e8812f'], [-3, 20, '#f6cf62']] as [number, number, string][]) { const k = 1 + .14 * Math.sin(this.t * 9 + dx), q = Math.sin(this.t * 6 + dx) * 4; shape([[x + dx - 9, y - 4], [x + dx - 8, y - h * .5], [x + dx + q, y - h * k, 1], [x + dx + 8, y - h * .5], [x + dx + 9, y - 4]], col, 1.4); } }
  }
  private satchel(x: number, y: number, r: number) { at(x, y, r, () => { shape([[-15, -8, 1], [15, -8, 1], [17, 12], [0, 17], [-17, 12]], '#8a4a2c', 2.4); shape([[-16, -9, 1], [16, -9, 1], [13, 3], [0, 7], [-13, 3]], '#a9623a', 2); dot(0, 5, 3.4, '#1f1613'); dot(0, 5, 2.2, '#bf3423'); }); }
  draw() { const y = this.py; this.py -= this.lift; super.draw(); this.py = y; const b = this.bag; if (b && b.t < 2.4) { const c = this.v.c, U = this.v.U; c.setTransform(U, 0, 0, U, 0, 0); c.translate(-(this.cx - this.v.W / 2), -(this.cy - 270)); const k = Math.min(1, b.t / (b.b[1] > 500 ? 1.6 : .7)); c.globalAlpha = b.b[1] > 500 && b.t > 1.4 ? Math.max(0, 1 - (b.t - 1.4) * 1.4) : 1; this.satchel(lerp(b.a[0], b.b[0], k), lerp(b.a[1], b.b[1], k) - (b.b[1] > 500 ? 0 : Math.sin(k * Math.PI) * 90), k * (b.b[1] > 500 ? .6 : 5)); c.globalAlpha = 1; } }
}
