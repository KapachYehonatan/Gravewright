// The bridge of Rekava at noon. Two crowds stand too far apart to hear each other, and Sava walks between them with their words.
import { Night, Look } from './night'; import { Walker } from './walker'; import type { View } from './view'; import land from './bridge.json';
const look = (id: string, x: number, y: number, r = 58, label = 'Talk', name = '', text = ''): Look => ({ id, x, y, r, label, name, text });
type Post = [string, number, number, number];
const TOWN: Post[] = [['marta', 470, 384, 1], ['baker', 404, 410, 1], ['stefan', 428, 352, 1], ['oskar', 352, 432, 1], ['lukas', 352, 346, 1], ['mila', 236, 356, 1], ['nela', 334, 400, 1], ['folk1', 296, 338, 1], ['folk4', 236, 432, 1], ['folk5', 178, 372, 1], ['folk6', 160, 416, 1], ['tur', 556, 346, 1]];
const HILL: Post[] = [['kazd', 1420, 384, -1], ['havel', 1484, 356, -1], ['jakub', 1500, 420, -1], ['serg', 1566, 384, -1], ['bared', 1590, 344, -1], ['bared', 1604, 428, -1], ['bared', 1660, 400, -1]];
export class Bridge extends Night {
  day = true; snow = true; dir = 'b'; floor = 'b_ground'; from = land.from;
  looks: Look[] = [...[...TOWN, ...HILL].filter(p => /^(marta|baker|stefan|oskar|lukas|mila|nela|tur|kazd|havel|jakub)$/.test(p[0])).map(p => look(p[0], p[1], p[2] + 14, p[0] === 'marta' || p[0] === 'kazd' ? 78 : 62)), look('ribbon', land.mid, 392, 46, 'Look', 'A red ribbon', 'Somebody has tied it from one post to the other, exactly in the middle. Neither side may step over it. Nobody has said anything about couriers.')];
  /** How far each side has come forward in anger. */ private push = { t: 0, h: 0 }; private aim = { t: 0, h: 0 }; private home: Post[] = [];
  constructor(v: View) { super(v, land); this.folk = [...TOWN, ...HILL]; this.people(); this.home = this.objs.filter(o => o.f !== undefined).map(o => [o.n, o.x, o.y, o.f!]); this.watch = []; this.title = false; this.flags = { out: 1 }; this.px = 560; this.py = 404; }
  protected names() { return ['mhd']; }
  protected walk() { return new Walker(this.img.mhd); }
  /** Whether nobody on either side can see what Sava's hands are doing. */ get middle() { return this.px > 700 && this.px < 1200; }
  free(x: number, y: number) { if (x < 60 || x > land.W - 60 || y < land.top + 18 || y > land.low - 12) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 11 && x < c + 11 && y > b - 4 && y < d + 7) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 9) return false; for (const o of this.objs) if (o.f !== undefined && Math.hypot(x - o.x, (y - o.y) * 1.6) < 23) return false; return true; }
  /** An angry crowd comes closer to the ribbon, and a calm one steps back from it. */
  mood(t: number, h: number, now = false) { const q = (n: number) => Math.max(-26, Math.min(54, -n * 13)); this.aim = { t: q(t), h: q(h) }; if (now) this.push = { ...this.aim }; this.stand(); }
  private stand() { const seen: Record<string, number> = {}; const left = this.objs.filter(o => o.f !== undefined); for (const [n, x, y, f] of this.home) { const i = seen[n] = (seen[n] ?? -1) + 1, o = left.filter(q => q.n === n)[i]; if (!o || o.a === undefined) continue; if (this.moved.has(n)) continue; o.x = x + (f > 0 ? this.push.t : -this.push.h); o.y = y; const s = this.looks.find(q => q.id === n); if (s) s.x = o.x; } }
  private moved = new Set<string>();
  /** Somebody stands in a new place from now on. */
  move(n: string, x: number, y: number) { this.moved.add(n); const o = this.who(n); if (!o) return; o.x = x; o.y = y; this.objs.sort((a, b) => a.y - b.y); }
  /** Somebody walks to a new place. */
  go(n: string, x: number, y: number) { this.moved.add(n); this.walks.push({ n, x, y }); } private walks: { n: string; x: number; y: number }[] = [];
  /** The captain has been sent inside. */
  gone(n: string) { this.objs = this.objs.filter(o => o.n !== n); this.looks = this.looks.filter(s => s.id !== n); }
  put(x: number, y: number, f: number) { this.px = x; this.py = y; this.cx = x; this.walker.flip = f; this.walker.back = false; this.near = null; this.prints = []; }
  update(dt: number) {
    let any = false; for (const k of ['t', 'h'] as const) { const d = this.aim[k] - this.push[k]; if (Math.abs(d) > .2) { this.push[k] += Math.sign(d) * Math.min(Math.abs(d), 44 * dt); any = true; } } if (any) this.stand();
    for (const w of this.walks) { const o = this.who(w.n); if (!o) continue; const d = Math.hypot(w.x - o.x, w.y - o.y); if (d < 2) { w.n = ''; continue; } o.x += (w.x - o.x) / d * Math.min(d, 90 * dt); o.y += (w.y - o.y) / d * Math.min(d, 90 * dt); any = true; } this.walks = this.walks.filter(w => w.n); if (any) this.objs.sort((a, b) => a.y - b.y);
    super.update(dt); this.cy = 296;
  }
}
