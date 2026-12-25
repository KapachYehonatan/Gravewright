// The pass over the mountains. Three shelves of snow, painted poles, and a gate between two carved stags.
import { Night, Look } from './night'; import { at, use, Pt, shape, line, dot, nib } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './pass.json';
type F = Record<string, number>; const look = (id: string, x: number, y: number, r: number, label: string): Look => ({ id, x, y, r, label, name: '', text: '' });
const LOOKS: Look[] = [look('down', 96, 1344, 62, 'Go back'), look('nook', 590, 1274, 72, 'Look'), look('warm', 1046, 1314, 66, 'Look'), look('cold', 1508, 1258, 66, 'Look'), look('slope', 1926, 1280, 66, 'Look'), look('big', 1640, 958, 58, 'Look'), look('small', 1772, 952, 58, 'Look'), look('bare', 1912, 966, 60, 'Look'), look('srna', 1250, 892, 66, 'Talk'), look('low', 640, 902, 66, 'Look'), look('gate', 980, 486, 84, 'Greet')];
export class Pass extends Night {
  day = true; snow = true; dir = 'p'; floor = 'w_ground'; from = land.from as Record<string, string>; looks = LOOKS.map(s => ({ ...s })); /** After sunset, with a fire. */ dark = false; private trail: Pt[] = []; private sheet = document.createElement('canvas');
  constructor(v: View, public f: F) { super(v, land); this.watch = []; this.title = false; this.flags = { out: 1 }; this.settle(); this.px = 150; this.py = 1340; }
  protected names() { return ['mhd', 'tur', 'turb', 'zubr', 'laska', 'kuna', 'srna', 'w_open', 'w_shut']; }
  protected walk() { return new Walker(this.img.mhd); }
  /** Who stands where, and what is left to look at. */
  settle() {
    const f = this.f; this.dark = !!f.spoke; this.trail = []; this.folk = f.spoke ? [['zubr', 960, 494, 1], ['laska', 800, 500, 1], ['kuna', 1210, 496, -1], ['srna', 1152, 556, -1], ['turb', 1010, 562, 1]] : [['zubr', 980, 462, 1], ['laska', 884, 470, 1], ['kuna', 1076, 474, -1], ['srna', 1250, 880, -1], ['tur', this.px - 46, this.py + 14, 1]]; this.people(); if (f.spoke) this.open();
    this.looks = f.spoke ? ['zubr', 'laska', 'kuna', 'srna', 'turb'].map(n => { const o = this.who(n); return look(n, o.x, o.y + 10, 54, 'Talk'); }).concat(LOOKS.filter(s => !['srna', 'gate'].includes(s.id)).map(s => ({ ...s }))) : LOOKS.map(s => ({ ...s }));
  }
  /** The doors stand open. */
  open() { const d = this.objs.find(o => o.n === 'w_shut'); if (d) d.n = 'w_open'; }
  /** Bidaro takes his hood off, the doors open, and Oreina has come up the path. */
  home() { this.open(); const t = this.objs.find(o => o.n === 'tur'), s = this.who('srna'); if (t) { t.n = 'turb'; t.x = this.px - 52; t.y = this.py + 6; t.f = 1; } s.x = this.px - 118; s.y = this.py + 24; this.objs.sort((a, b) => a.y - b.y); }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.cx = x; this.cy = y; this.near = null; this.trail = []; this.walker.back = false; this.walker.flip = flip; const t = this.objs.find(o => o.n === 'tur'); if (t) { t.x = x - 46 * flip; t.y = y + 10; } }
  free(x: number, y: number) {
    if (x < 62 || (this.dark && Math.hypot(x - 1080, (y - 548) * 1.7) < 42)) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 9 && x < c + 9 && y > b - 3 && y < d + 6) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 8) return false; for (const o of this.objs) if (o.f !== undefined && o.n !== 'tur' && Math.hypot(x - o.x, (y - o.y) * 1.6) < 21) return false;
    for (const [a, b, c, d] of Object.values(land.isles)) if (Math.hypot((x - a) / (c - 6), (y - b) / (d - 5)) < 1) return true;
    for (const [[a, b], [c, d]] of land.ways) { const X = c - a, Y = d - b, l = X * X + Y * Y, t = ((x - a) * X + (y - b) * Y) / l; if (t < -.08 || t > 1.08) continue; if (Math.hypot(x - a - t * X, (y - b - t * Y) * 1.1) < 28) return true; } return false;
  }
  update(dt: number) {
    super.update(dt); const t = this.objs.find(o => o.n === 'tur'); if (!t || this.talking || this.frozen) return;
    // Bidaro walks in Izen's footsteps, a few paces behind
    const l = this.trail[this.trail.length - 1]; if (!l || Math.hypot(l[0] - this.px, l[1] - this.py) > 7) this.trail.push([this.px, this.py]); if (this.trail.length > 9) { const [x, y] = this.trail[0], d = Math.hypot(x - t.x, y - t.y), s = Math.min(d, 190 * dt); if (d < 8) this.trail.shift(); else { t.x += (x - t.x) / d * s; t.y += (y - t.y) / d * s; this.objs.sort((a, b) => a.y - b.y); } }
  }
  protected under() {
    if (this.dark) { const q = (r: number, n: number, k: number): Pt[] => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, w = 1 + (i % 2 ? .045 : -.04) + .012 * Math.sin(this.t * 7 + i + k); return [1080 + Math.cos(a) * r * 1.5 * w, 552 + Math.sin(a) * r * .72 * w]; }); shape(q(172, 40, 0), '#f0a77c', 0); shape(q(104, 30, 2), '#f9cf85', 0); }
  }
  /** Whoever stands in front of the fire is drawn again on top of the flames, in the same evening tint. */
  private before() {
    const near = (x: number, y: number) => Math.abs(x - 1080) < 70 && y > 548 && y < 690, who = this.objs.filter(o => o.f !== undefined && near(o.x, o.y)).map(o => [o.y, () => this.obj(o)] as [number, () => void]);
    if (near(this.px, this.py)) who.push([this.py, () => at(this.px, this.py, 0, () => this.walker.draw(this.v.c))]); if (!who.length) return; who.sort((a, b) => a[0] - b[0]);
    const { v } = this, c = v.c, U = v.U, s = this.sheet, k = s.getContext('2d')!, w = v.cv.width, h = v.cv.height, X = this.cx - v.W / 2, Y = this.cy - 270; if (s.width !== w || s.height !== h) { s.width = w; s.height = h; }
    const paint = () => { v.c = k; use(k); k.setTransform(U, 0, 0, U, -X * U, -Y * U); for (const q of who) q[1](); k.setTransform(1, 0, 0, 1, 0, 0); };
    k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, w, h); try { paint(); } finally { v.c = c; use(c); }
    k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgba(70,58,130,.36)'; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'source-over';
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(s, 0, 0); c.restore();
  }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270; if (this.dark) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#9d95cf'; c.fillRect(0, 0, v.cv.width, v.cv.height); c.restore(); } c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    // smoke from the hut below, and breath in the cold
    for (let i = 0; i < 5; i++) { const k = (this.t * .12 + i / 5) % 1, x = 936 + Math.sin(k * 7 + i) * 9 + k * 34, y = 1130 - k * 120, r = 7 + k * 17; dot(x, y, r + 1.8, '#5b5386'); dot(x, y, r, k > .5 ? '#cbb9d6' : '#efdcdf'); }
    if (this.dark) for (const [x, h, col] of [[-13, 34, '#c8352b'], [13, 30, '#c8352b'], [0, 46, '#ee7f35'], [-6, 25, '#f6c052'], [7, 22, '#f6c052']] as [number, number, string][]) { const k = 1 + .14 * Math.sin(this.t * 9 + x), q = Math.sin(this.t * 6 + x) * 4; shape([[1080 + x - 10, 548], [1080 + x - 8, 548 - h * .5], [1080 + x + q, 548 - h * k, 1], [1080 + x + 8, 548 - h * .5], [1080 + x + 10, 548]], col, 1.4); }
    if (this.dark) this.before();
    // an eagle over the cloud
    { const a = this.t * .13, x = 1250 + Math.cos(a) * 900, y = 700 + Math.sin(a * 2) * 260, w = 8 * Math.sin(this.t * 2.2); line([[x - 34, y - 6 - w], [x - 14, y - 9], [x, y], [x + 14, y - 9], [x + 34, y - 6 - w]], 5, .4, .4, '#1b1a33'); nib([[x - 3, y + 1], [x + 9 * Math.sign(-Math.sin(a) || 1), y + 3]], 5, .1, .5, '#1b1a33'); }
  }
}
