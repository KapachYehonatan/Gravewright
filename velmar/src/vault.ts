// The room under the chapel. It is dark, and every candle that Izen puts down lights half a cupboard for good.
import { Night, Look } from './night'; import { Pt, at, dot, shape } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './vault.json'; import { S, buzz } from './sound';
import { Tally, TALLY } from './tally'; import { track } from './rig'; import { BOX, NEED, lights } from './talk23';
const $ = (i: string) => document.getElementById(i)!, look = (id: string, x: number, y: number, r: number, label: string): Look => ({ id, x, y, r, label, name: '', text: '' });
/** How far a candle reaches: on the wall, and in Izen's hand. */
const WALL = 116, HAND = 84;
/** Half a cupboard holds five years. In each cupboard the earlier half is on the right, because the years run towards the stairs. */
export const HALVES = [1, 2, 3, 4, 5, 6].flatMap(d => [0, 1].map(k => ({ id: `h${d}${k}`, from: (d - 1) * 10 + k * 5 + 1, x: land.BAY[d - 1] + land.BW * (k ? .25 : .75) })));
export const boxOf = (h: { from: number }) => Object.keys(BOX).find(k => BOX[k].year >= h.from && BOX[k].year < h.from + 5);
export class Vault extends Night {
  day = true; soot = '#6b5a54'; dir = 'va'; floor = 'f_ground'; from = land.from as Record<string, string>; looks: Look[] = []; /** In the courtyard, before the door is open. */ above = true; /** Halves with a candle in front of them. */ lit23: string[] = []; left = 8; private dark: HTMLCanvasElement | null = null; private glow = 0;
  constructor(v: View, public f: Record<string, number>) { super(v, land); this.watch = []; this.title = false; this.flags = { out: 1 }; this.court(); }
  protected names() { return ['mhd', 'turh', 'orsha', 'irati', 'vuk', 'gabija', 'garazi', 'irati_c', 'v_boxes', 'v_candle']; }
  protected walk() { return new Walker(this.img.mhd); }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.near = null; this.prints = []; if (this.walker) { this.walker.back = false; this.walker.flip = flip; } this.lens(1); }
  /** The courtyard. Whoever opens the door is standing beside it. */
  court() { const s = this.f.sup; this.above = true; this.folk = [['turh', land.DOOR - 92, 412, 1], ...(s === 3 ? [['irati', land.DOOR + 62, 406, -1]] : s === 1 ? [['vuk', land.DOOR + 62, 402, -1]] : [])] as [string, number, number, number][]; this.people(); this.looks = [look('door', land.DOOR, 396, 60, s === 4 ? 'Climb in' : 'Go down'), look('turh', land.DOOR - 92, 418, 46, 'Talk'), look('away', land.IN + 90, 440, 70, 'Go back')]; }
  /** Before dawn. Afterwards six cupboards stand in the snow, and people have come out. */
  dawn(after = false) { this.up = 0; const f = this.f, D = land.DOOR; this.above = this.dim = true; this.folk = [['turh', D - 150, 402, 1], ['irati_c', D - 40, 408, 1], ...(f.child === 3 ? [['vuk', D + 345, 404, -1]] : []), ...(after ? [f.esku === 1 || f.esku === 3 ? ['orsha', D + 70, 414, -1] : ['gabija', D + 70, 414, -1], ...(f.esku === 3 ? [['garazi', D + 122, 404, -1]] : []), ['v_boxes', D + 190, 416, 1]] : [])] as [string, number, number, number][]; this.people(); this.looks = []; }
  /** The cupboards, on their feet: 0 behind the chapel door, 1 out in the yard. */
  private up = 0; private giant: Tally | null = null;
  async rise() { S.sting(); for (let i = 1; i <= 50; i++) { this.up = i / 50; if (i % 16 === 0) S.knock(); await new Promise(r => setTimeout(r, 26)); } }
  /** The talks before dawn are long, so the view sits lower and leaves room for them. */
  private dim = false;
  below() { this.above = this.dim = false; this.left = lights(this.f); this.lit23 = []; this.folk = []; this.people(); this.looks = [look('rule', 206, 330, 46, 'Look'), look('stairs', 66, 330, 52, 'Look'), ...HALVES.map(h => look(h.id, h.x, 336, 52, 'Light'))]; }
  /** Put one candle down. Returns the box it shows, if there is one worth opening here. */
  light(id: string) { const h = HALVES.find(q => q.id === id)!; this.lit23.push(id); this.left--; this.looks.find(q => q.id === id)!.label = 'Look'; this.objs.push({ n: 'v_candle', x: h.x, y: 322, a: 1 }); this.objs.sort((a, b) => a.y - b.y); this.glow = 1; S.glint(); buzz('tap'); return boxOf(h); }
  get found() { return NEED.every(k => this.f['b23_' + k]); }
  /** Two people come down the stairs. */
  come() { this.folk = [['orsha', 330, 372, 1]]; const c = this.objs.filter(o => o.n === 'v_candle'); this.people(); this.objs.push(...c); this.looks = []; this.objs.sort((a, b) => a.y - b.y); }
  join() { this.objs.push({ n: 'turh', x: 236, y: 392, f: 1, a: 1 }); this.objs.sort((a, b) => a.y - b.y); }
  free(x: number, y: number) { if (this.above ? x < land.IN + 44 || x > land.W - 44 || y < 388 || y > 616 : x < 40 || x > land.IN - 40 || y < 316 || y > 600) return false; for (const o of this.objs) if (o.f !== undefined && Math.hypot(x - o.x, (y - o.y) * 1.6) < 22) return false; return true; }
  private lens(k: number) { const w = this.v.W / 2, [a, b] = this.above ? [land.IN, land.W] : [0, land.IN], x = Math.max(a + w, Math.min(b - w, this.px)); this.cx += (x - this.cx) * k; this.cx = Math.max(a + w, Math.min(b - w, this.cx)); this.cy = this.above ? this.dim ? 438 : 366 : 284; }
  update(dt: number) { super.update(dt); if (!this.above) this.prints.length = 0; this.lens(1 - Math.exp(-dt * 4)); if (this.glow > 0) this.glow -= dt * 1.6; }
  heads() { return this.above ? super.heads() : super.heads().filter(h => h.n !== 'v_candle' && h.n !== 'v_boxes'); }
  draw() {
    const fl = this.flakes, was = this.day; if (!this.above) this.flakes = []; else this.day = false; super.draw(); this.flakes = fl; this.day = was; const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270, t = this.t; c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    const flame = (x: number, y: number, k = 1) => { const q = Math.sin(t * 7 + x) * 1.6; shape([[x - 5 * k, y], [x + q, y - 17 * k - Math.sin(t * 9 + x) * 2, 1], [x + 5 * k, y], [x, y + 3]], '#e8812f', 1.6); shape([[x - 2.4 * k, y], [x + q * .5, y - 8 * k, 1], [x + 2.4 * k, y], [x, y + 2]], '#fbe9a6', 0); };
    // the drawing of the courtyard ends at 640. Below it the snow goes on, up to a drift in front
    if (this.above && this.up) { const r = this.giant ??= new Tally(), p = track(TALLY.idle, .5 + .5 * Math.sin(t * 1.4)), e = 1 - (1 - this.up) ** 3; r.anchor(p).forEach(([x, y], j) => r.chains[j].step(x, y, 1 / 60, 0)); c.save(); c.globalAlpha = Math.min(1, this.up * 4); c.translate(land.DOOR + 40 + 190 * e, 396 + 34 * e); c.scale(.26 + .16 * e, .26 + .16 * e); r.draw(c, p, t); c.restore(); }
    if (this.above) { if (this.dim) { c.fillStyle = '#c9d2ea'; c.fillRect(land.IN, 639, land.W - land.IN, 120); const p: Pt[] = [[land.IN - 20, 760]]; for (let i = 0; i <= 12; i++) p.push([land.IN - 20 + i * 104, 672 + Math.sin(i * 1.7) * 9]); p.push([land.W + 20, 760]); shape(p, '#a5b1d6', 2.4); } return; }
    const spots: [number, number, number][] = this.lit23.map(id => [HALVES.find(h => h.id === id)!.x, 226, WALL]); if (this.objs.some(o => o.n === 'orsha')) spots.push([300, 316, 134]);
    // the dark is one sheet of ink with holes in it. The edges are cut, not blurred
    const d = this.dark ??= document.createElement('canvas'), cv = c.canvas; if (d.width !== cv.width || d.height !== cv.height) { d.width = cv.width; d.height = cv.height; } const g = d.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, d.width, d.height); g.fillStyle = '#150f22'; g.fillRect(0, 0, d.width, d.height); g.setTransform(U, 0, 0, U, -X * U, -Y * U); g.globalCompositeOperation = 'destination-out';
    const hole = (x: number, y: number, r: number, a: number, sq: number) => { g.globalAlpha = a; g.beginPath(); for (let i = 0; i <= 36; i++) { const w = i / 36 * 6.283, q = r * (1 + (i % 2 ? .018 : -.018) + .012 * Math.sin(t * 6 + i * 2 + x)), p: [number, number] = [x + Math.cos(w) * q, y + Math.sin(w) * q * sq]; if (i) g.lineTo(...p); else g.moveTo(...p); } g.fill(); };
    const hand: [number, number, number] = [this.px + this.walker.flip * 12, this.py - 50, HAND]; for (const [x, y, r] of [...spots, hand]) hole(x, y, r * 1.42, .16, r >= WALL ? 1.1 : 1); for (const [x, y, r] of [...spots, hand]) hole(x, y, r * 1.16, .42, r >= WALL ? 1.1 : 1); for (const [x, y, r] of [...spots, hand]) hole(x, y, r * (1 + (r === WALL ? Math.max(0, this.glow) * .12 : 0)), 1, r >= WALL ? 1.1 : 1);
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(d, 0, 0); c.setTransform(U, 0, 0, U, -X * U, -Y * U); for (const id of this.lit23) flame(HALVES.find(h => h.id === id)!.x, 302);
    at(this.px + this.walker.flip * 15, this.py - 46, 0, () => { shape([[-3, 10, 1], [-3, -4, 1], [3, -4, 1], [3, 10, 1]], '#f6e9c8', 1.6); }); flame(this.px + this.walker.flip * 15, this.py - 52, .9);
    if (!this.talking && !this.frozen) for (let i = 0; i < this.left; i++) { const x = X + 26 + i * 17, y = Y + 40; shape([[x - 3.5, y + 14, 1], [x - 3.5, y - 6, 1], [x + 3.5, y - 6, 1], [x + 3.5, y + 14, 1]], '#f6e9c8', 1.8); dot(x, y - 11, 3, '#e8812f'); }
  }
  protected places() { super.places(); if (this.near && /^h\d/.test(this.near.id) && this.near.label === 'Light') ($('act').firstElementChild as HTMLImageElement).src = 'a/i_candle.svg'; }
}
