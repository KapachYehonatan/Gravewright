// Elurbide, a village of the Adarri, on a bright winter morning. Children skate on the pond, and every fence is hung with small blankets.
import { Night, Look } from './night'; import { Pt, line, dot, nib } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './village.json';
type F = Record<string, number>; const look = (id: string, x: number, y: number, r: number, label: string): Look => ({ id, x, y, r, label, name: '', text: '' });
export class Village extends Night {
  day = true; snow = true; dir = 'j'; floor = 'm_ground'; from = land.from as Record<string, string>; looks: Look[] = []; private marks: [Pt, Pt, number][] = [];
  constructor(v: View, public f: F) { super(v, land); this.watch = []; this.title = false; this.flags = { out: 1 }; this.settle(); this.px = 130; this.py = 1186; }
  protected names() { return ['mhd', 'turb', 'zubr', 'srna', 'sova', 'vydra', 'bobr', 'rys', 'kid0', 'kid1', 'kid2']; }
  protected walk() { return new Walker(this.img.mhd); }
  /** Who stands where. After the long house the whole village is out in the snow. */
  settle() {
    const f = this.f, ice: [string, number, number, number][] = [['kid0', 860, 850, 1], ['kid1', 1010, 900, -1], ['kid2', 930, 930, 1]], end = !!f.wait;
    this.folk = [...ice, ...(end ? [['sova', 1440, 708, 1], ['zubr', 1330, 690, 1], ['rys', 1624, 734, -1], ['vydra', 1540, 652, 1], ['turb', 1722, 700, -1], ['srna', 1812, 716, -1], ['bobr', 1910, 684, -1]] : [['vydra', 432, 588, -1], ['bobr', 806, 604, -1], ...(f.shut ? [['rys', 1640, 654, 1], ['turb', 1740, 656, -1]] : [['rys', 370, 990, -1], ['turb', 250, 1110, 1], ['srna', 306, 1126, 1]])]) as [string, number, number, number][]]; this.people();
    const talk = (n: string) => { const o = this.who(n); return look(n, o.x, o.y + 10, 56, 'Talk'); };
    this.looks = [...this.folk.map(p => p[0]).filter(n => !n.startsWith('kid')).map(talk), look('pond', 930, 900, 200, 'Talk'), look('pass', 70, 1190, 70, 'Go back'), look('round', 1100, 524, 50, 'Go in'), look('long', 1690, 616, 46, f.shut && !end ? 'Go in' : 'Look'), look('goat', 1470, 1066, 58, 'Look'), look('oven', 1120, 1176, 56, 'Look')];
  }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.cx = x; this.cy = y; this.near = null; this.walker.back = false; this.walker.flip = flip; }
  free(x: number, y: number) {
    if (x < 42 || x > 2150 || y < 512 || y > 1286) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 9 && x < c + 9 && y > b - 3 && y < d + 7) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 8) return false; for (const o of this.objs) if (o.f !== undefined && !o.n.startsWith('kid') && Math.hypot(x - o.x, (y - o.y) * 1.6) < 21) return false; return true;
  }
  update(dt: number) {
    super.update(dt); if (this.frozen) return; const [a, b, r, q] = land.pond;
    for (const [i, n] of ['kid0', 'kid1', 'kid2'].entries()) { const o = this.objs.find(z => z.n === n); if (!o) continue; if (this.talking && this.near?.id === 'pond') continue; const s = this.t * (.55 + i * .13) + i * 2.2, k = .42 + i * .17, x = a + Math.cos(s) * r * k, y = b + 14 + Math.sin(s) * q * k; if (Math.floor(this.t * 9) !== Math.floor((this.t - dt) * 9)) { this.marks.push([[o.x, o.y], [x, y], this.t]); if (this.marks.length > 60) this.marks.shift(); } if (Math.hypot(x - this.px, (y - this.py) * 1.6) > 30) { o.f = x > o.x ? 1 : -1; o.x = x; o.y = y; } }
    this.objs.sort((p, w) => p.y - w.y);
  }
  protected under() { for (const [p, q, t] of this.marks) { const k = 1 - (this.t - t) / 6; if (k > 0) line([p, q], 1 + 1.6 * k, 0, 0, '#f6f8f1'); } }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270; c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    // smoke from every chimney but one
    for (const [x, y, s] of [[352, 408, 0], [738, 400, 1], [1482, 352, 2], [282, 806, 3], [1954, 930, 4], [1120, 1084, 5]]) for (let i = 0; i < 4; i++) { const k = (this.t * .13 + i / 4 + s * .19) % 1, r = 5 + k * 13, px = x + Math.sin(k * 6 + s) * 8 + k * 30, py = y - k * 92; c.globalAlpha = k > .8 ? (1 - k) * 5 : 1; dot(px, py, r + 1.7, '#5a94a2'); dot(px, py, r, k > .5 ? '#e6f3ee' : '#ffffff'); c.globalAlpha = 1; }
    // the great antler hums, and now and then one can nearly see it
    { const k = (this.t % 7) / 1.6; if (k < 1) for (const q of [-1, 1]) nib(Array.from({ length: 9 }, (_, i) => { const a = -1.57 + q * (.35 + i * .1), r = 170 + 60 * k; return [1100 + Math.cos(a) * r, 330 + Math.sin(a) * r * .9] as Pt; }), 3.4 * (1 - k), .3, .3, '#d2452f'); }
  }
}
