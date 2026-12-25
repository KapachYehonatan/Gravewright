// The bridge of Hirubi at noon. Two crowds stand too far apart to hear each other, and Izen walks between them with their words.
import { Night, Look } from './night'; import { Walker } from './walker'; import type { View } from './view'; import land from './bridge.json'; import { Stag, STAG } from './stag'; import { track } from './rig';
const look = (id: string, x: number, y: number, r = 58, label = 'Talk', name = '', text = ''): Look => ({ id, x, y, r, label, name, text });
type Post = [string, number, number, number];
const TOWN: Post[] = [['marta', 470, 384, 1], ['baker', 404, 410, 1], ['stefan', 428, 352, 1], ['oskar', 352, 432, 1], ['lukas', 352, 346, 1], ['mila', 236, 356, 1], ['nela', 334, 400, 1], ['folk1', 296, 338, 1], ['folk4', 236, 432, 1], ['folk5', 178, 372, 1], ['folk6', 160, 416, 1], ['tur', 556, 346, 1]];
const HILL: Post[] = [['kazd', 1420, 384, -1], ['havel', 1484, 356, -1], ['jakub', 1500, 420, -1], ['serg', 1566, 384, -1], ['bared', 1590, 344, -1], ['bared', 1604, 428, -1], ['bared', 1660, 400, -1]];
export class Bridge extends Night {
  day = true; snow = true; dir = 'b'; floor = 'b_ground'; from = land.from;
  looks: Look[] = [...[...TOWN, ...HILL].filter(p => /^(marta|baker|stefan|oskar|lukas|mila|nela|tur|kazd|havel|jakub)$/.test(p[0])).map(p => look(p[0], p[1], p[2] + 14, p[0] === 'marta' || p[0] === 'kazd' ? 78 : 62)), look('ribbon', land.mid, 392, 46, 'Look', 'A red ribbon', 'Somebody has tied it from one post to the other, exactly in the middle. Neither side may step over it. Nobody has said anything about couriers.')];
  // ---- at dusk, with the wooden stag standing across it
  dusk = false; private beast = new Stag();
  /** The evening on which the gift arrives. Everybody has a new place. */
  gift(cap: boolean) {
    void cap; this.dusk = true; this.aim = this.push = { t: 0, h: 0 }; this.moved.clear(); this.walks = []; this.folk = [['marta', 484, 392, 1], ['mila', 404, 418, 1], ['stefan', 384, 350, 1], ['baker', 306, 392, 1], ['folk1', 276, 344, 1], ['folk4', 236, 428, 1], ['folk5', 206, 372, 1], ['folk6', 160, 416, 1], ['tur', 552, 344, 1], ['serg', 590, 428, -1], ['kazd', 1420, 384, -1], ['havel', 1480, 356, -1], ['jakub', 1560, 420, -1], ['bared', 1610, 344, -1], ['bared', 1660, 400, -1]]; this.people(); this.objs = this.objs.filter(o => o.n !== 'b_post'); this.home = [];
    this.looks = [...['marta', 'mila', 'stefan', 'baker', 'tur', 'serg', 'kazd', 'havel', 'jakub'].map(n => { const o = this.who(n); return look(n, o.x, o.y + 14, n === 'marta' || n === 'kazd' ? 78 : 60); }), look('nose', 968, 392, 58, 'Look'), look('hatch', 1130, 398, 62, 'Look'), look('ruts', 1268, 412, 56, 'Look')];
  }
  protected under() { if (this.dusk) this.stag(); }
  /** What is left once the battle is over: the men beside the empty stag, or planks. */
  after(calm: boolean) { this.beast.empty = true; this.beast.jammed = calm ? 4 : 0; this.wrecked = !calm; if (calm) for (const [x, y, f] of [[880, 398, -1], [842, 430, 1], [934, 424, -1], [1262, 404, -1]]) this.objs.push({ n: 'bared', x, y, f, a: 1 }); this.objs = this.objs.filter(o => o.n !== 'havel' && o.n !== 'kazd' && o.n !== 'serg'); for (const [n, x, y] of [['mila', 806, 380], ['marta', 700, 424], ['tur', 668, 372], ['stefan', 724, 356]] as const) { const o = this.who(n); o.x = x; o.y = y; o.f = 1; } this.objs.sort((a, b) => a.y - b.y); this.night = true; } private wrecked = false; private night = false;
  private stag() { const c = this.v.c, p = track(STAG.idle, .5 + .5 * Math.sin(this.t * .9)); p.wob = Math.hypot(this.joy[0], this.joy[1]) > .1 ? 1 : 0; const q = this.beast.anchor(p); this.beast.chains.forEach((k, j) => k.step(q[j][0], q[j][1], 1 / 60, 0)); c.save(); c.translate(1110, 366); c.scale(.42, .42); if (this.wrecked) { c.beginPath(); c.rect(-700, -800, 1400, 812); c.clip(); c.translate(-10, 44); c.rotate(-.24); } this.beast.draw(c, p, this.t); c.restore(); }
  /** Evening falls as one flat colour, and every window and lantern keeps its own light. */
  draw() { super.draw(); if (!this.dusk) return; const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'multiply'; c.fillStyle = this.night ? '#7f7cc0' : '#b39bd0'; c.fillRect(0, 0, v.cv.width, v.cv.height); c.restore(); c.setTransform(U, 0, 0, U, -X * U, -Y * U); }
  /** How far each side has come forward in anger. */ private push = { t: 0, h: 0 }; private aim = { t: 0, h: 0 }; private home: Post[] = [];
  constructor(v: View) { super(v, land); this.folk = [...TOWN, ...HILL]; this.people(); this.home = this.objs.filter(o => o.f !== undefined).map(o => [o.n, o.x, o.y, o.f!]); this.watch = []; this.title = false; this.flags = { out: 1 }; this.px = 560; this.py = 404; }
  protected names() { return ['mhd']; }
  protected walk() { return new Walker(this.img.mhd); }
  /** Whether nobody on either side can see what Izen's hands are doing. */ get middle() { return this.dusk ? this.px > 690 && this.px < 1010 : this.px > 700 && this.px < 1200; }
  free(x: number, y: number) { if (this.dusk && x > 990 && x < 1232 && y < 380) return false; if (x < 60 || x > land.W - 60 || y < land.top + 18 || y > land.low - 12) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 11 && x < c + 11 && y > b - 4 && y < d + 7) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 9) return false; for (const o of this.objs) if (o.f !== undefined && Math.hypot(x - o.x, (y - o.y) * 1.6) < 23) return false; return true; }
  /** An angry crowd comes closer to the ribbon, and a calm one steps back from it. */
  mood(t: number, h: number, now = false) { const q = (n: number) => Math.max(-26, Math.min(54, -n * 13)); this.aim = { t: q(t), h: q(h) }; if (now) this.push = { ...this.aim }; this.stand(); }
  private stand() { if (this.dusk) return; const seen: Record<string, number> = {}; const left = this.objs.filter(o => o.f !== undefined); for (const [n, x, y, f] of this.home) { const i = seen[n] = (seen[n] ?? -1) + 1, o = left.filter(q => q.n === n)[i]; if (!o || o.a === undefined) continue; if (this.moved.has(n)) continue; o.x = x + (f > 0 ? this.push.t : -this.push.h); o.y = y; const s = this.looks.find(q => q.id === n); if (s) s.x = o.x; } }
  private moved = new Set<string>();
  /** Somebody stands in a new place from now on. */
  move(n: string, x: number, y: number) { this.moved.add(n); const o = this.who(n); if (!o) return; o.x = x; o.y = y; this.objs.sort((a, b) => a.y - b.y); }
  /** Somebody walks to a new place. */
  go(n: string, x: number, y: number) { this.moved.add(n); this.walks.push({ n, x, y }); } private walks: { n: string; x: number; y: number }[] = [];
  /** The captain has been sent inside. */
  gone(n: string) { this.objs = this.objs.filter(o => o.n !== n); this.looks = this.looks.filter(s => s.id !== n); }
  put(x: number, y: number, f: number) { this.px = x; this.py = y; this.cx = x; this.walker.flip = f; this.walker.back = false; this.near = null; this.prints = []; }
  update(dt: number) {
    let any = false; for (const k of ['t', 'h'] as const) { const d = this.aim[k] - this.push[k]; if (Math.abs(d) > .2) { const s = Math.sign(d) * Math.min(Math.abs(d), 44 * dt); this.push[k] += s; any = true; /* Izen is carried along when a crowd moves around her */ const x = this.px + (k === 't' ? s : -s); if (!this.dusk && (k === 't' ? this.px < 640 : this.px > 1330) && x > 80 && x < land.W - 80) this.px = x; } } if (any) this.stand();
    for (const w of this.walks) { const o = this.who(w.n); if (!o) continue; const d = Math.hypot(w.x - o.x, w.y - o.y); if (d < 2) { w.n = ''; continue; } o.x += (w.x - o.x) / d * Math.min(d, 90 * dt); o.y += (w.y - o.y) / d * Math.min(d, 90 * dt); any = true; } this.walks = this.walks.filter(w => w.n); if (any) this.objs.sort((a, b) => a.y - b.y);
    super.update(dt); this.cy = 296;
  }
}
