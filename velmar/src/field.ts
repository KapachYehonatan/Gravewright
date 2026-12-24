// The walled field: fifteen small stones in the first snow. A candle burns wherever Sava has read one.
import { Night, Look } from './night'; import { Walker } from './walker'; import type { View } from './view'; import { shape } from './pen'; import land from './field.json';
const LOOKS: Look[] = [
  ...land.stones.map(s => ({ id: s.id, x: s.x, y: s.y + 20, r: 54, label: s.id === 'c3' ? 'Look' : 'Read', name: '', text: '' })),
  { id: 'stana', x: 1184, y: 926, r: 82, label: 'Talk', name: '', text: '' }, { id: 'tur', x: 590, y: 936, r: 66, label: 'Talk', name: '', text: '' }, { id: 'out', x: 700, y: 990, r: 50, label: 'Go out', name: '', text: '' },
  { id: 'bench', x: 210, y: 580, r: 60, label: 'Look', name: 'The bench', text: 'Somebody has carved lines into the seat, five at a time. It is one line for every day that nobody came. There is no room left.' },
  { id: 'hatch', x: 906, y: 372, r: 54, label: 'Look', name: 'Boards in the wall', text: 'A piece of the wall has been taken down here, and closed again with boards. It is just wide enough for a sledge.' } ];
export class Field extends Night {
  day = true; snow = true; dir = 'f'; floor = 'f_ground'; looks = LOOKS; /** Stones that have been read. */ read = new Set<string>();
  constructor(v: View) { super(v, land); this.folk = [['stana', 1184, 912, -1], ['tur', 590, 920, 1]]; this.people(); this.watch = []; this.title = false; this.flags = { out: 1 }; this.px = 700; this.py = 960; }
  protected names() { return ['mhd', 'f_candle']; }
  protected walk() { return new Walker(this.img.mhd); }
  free(x: number, y: number) { const [a, b, c, d] = land.room; if (x < a + 24 || x > c - 24 || y < b + 24 || y > d + 4 || (y > d - 14 && Math.abs(x - 700) > 40)) return false; for (const [p, q, r, s] of this.D.solid) if (x > p - 11 && x < r + 11 && y > q - 4 && y < s + 7) return false; for (const [p, q, r] of this.D.round) if (Math.hypot(x - p, (y - q) * 1.5) < r + 9) return false; for (const o of this.objs) if ((o.n === 'stana' || o.n === 'tur') && (Math.hypot(x - o.x, (y - o.y) * 1.6) < 25 || /* nobody is spoken to from right in front, where Sava would hide them */ (Math.abs(x - o.x) < 27 && y > o.y && y < o.y + 44))) return false; return true; }
  /** Move somebody, with the place where you talk to them. */
  post(n: string, x: number, y: number) { const o = this.who(n), s = this.looks.find(q => q.id === n)!; o.x = x; o.y = y; s.x = x; s.y = y + 14; this.objs.sort((p, q) => p.y - q.y); }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270; c.setTransform(U, 0, 0, U, 0, 0); c.translate(-X, -Y); const i = this.img.f_candle;
    const flame = (x: number, y: number, h: number, q: number) => { const k = 1 + .16 * Math.sin(this.t * 9 + q), m = Math.sin(this.t * 6 + q) * h * .14; shape([[x - h * .28, y], [x - h * .24, y - h * .5], [x + m, y - h * k, 1], [x + h * .24, y - h * .5], [x + h * .28, y]], '#f6a83c', 1.2); };
    for (const s of land.stones) if (this.read.has(s.id)) { const x = s.x - 32, y = s.y + 8; /* whoever stands in front of a candle hides it */ if (this.py > y && this.py - y < 92 && Math.abs(this.px - x) < 20) continue; c.drawImage(i.cv, x - i.ax, y - i.ay, i.w, i.h); flame(x, y - 12, 15, s.x); }
    for (const [d, h] of [[-13, 24], [11, 21], [0, 33]]) flame(1120 + d, 862, h, d);
  }
}
