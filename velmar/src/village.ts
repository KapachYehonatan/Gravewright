// Elurbide, a village of the Adarri, on a bright winter morning. Children skate on the pond, and every fence is hung with small blankets.
import { Night, Look } from './night'; import { Pt, line, dot, nib, stamp, ctx } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './village.json';
type F = Record<string, number>; const look = (id: string, x: number, y: number, r: number, label: string): Look => ({ id, x, y, r, label, name: '', text: '' });
/** Tracks in the snow while the children are hiding. Whose they are is never said: skates, bare feet, small boots, big boots, a goat. The toes point the way that somebody has walked. */
type Print = 'skate' | 'bare' | 'small' | 'big' | 'goat';
const TRACKS: [Print, Pt[], string][] = [
  ['skate', [[1204, 892], [1400, 936], [1600, 905], [1820, 878], [2004, 866], [2060, 846]], 'kid0'],
  ['bare', [[1092, 1186], [1040, 1150], [1010, 1080], [962, 1030], [946, 990]], 'rokas'],
  ['small', [[1130, 806], [1190, 760], [1262, 722], [1312, 698]], 'srna'],
  ['big', [[270, 960], [380, 1040], [470, 1140], [545, 1236]], ''], ['big', [[1890, 1082], [1700, 1096], [1560, 1130], [1420, 1210], [1352, 1268]], ''],
  ['goat', [[1446, 1024], [1376, 980], [1330, 880], [1236, 744], [1096, 640], [990, 596], [890, 560]], 'ekia']];
const PACE: Record<Print, number> = { skate: 34, bare: 17, small: 15, big: 25, goat: 17 };
/** One print after the other, with its direction, left and right of the way. */
const steps = (way: Pt[], pace: number) => { const o: [number, number, number][] = []; let left = 0, k = 0; for (let i = 1; i < way.length; i++) { const [x, y] = way[i - 1], [u, w] = way[i], d = Math.hypot(u - x, w - y), a = Math.atan2(w - y, u - x); for (; left < d; left += pace) { const q = k++ % 2 ? 1 : -1; o.push([x + (u - x) * left / d - Math.sin(a) * 5 * q, y + (w - y) * left / d + Math.cos(a) * 3.6 * q, a]); } left -= d; } return o; };
const PRINTS = TRACKS.map(([kind, way, who]) => ({ kind, who, at: steps(way, PACE[kind]) }));
function print(kind: Print) {
  stamp('hs' + kind, [-15, -8, 30, 16], () => { const g = ctx(), o = (x: number, y: number, a: number, b: number) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }; g.fillStyle = '#5f97a6';
    if (kind === 'skate') g.fillRect(-14, -1.3, 28, 2.6); else if (kind === 'goat') { o(1.5, -2.4, 5, 1.9); o(1.5, 2.4, 5, 1.9); } else if (kind === 'bare') { o(-1.5, 0, 5, 2.9); for (let i = -1; i < 2; i++) o(5.6 - Math.abs(i), i * 2.5, 1.3, 1.2); } else { const k = kind === 'big' ? 1.6 : 1; o(2 * k, 0, 4.4 * k, 2.5 * k); o(-4.6 * k, 0, 2.2 * k, 2 * k); } });
}
/** Where one can look, and who is there. */
export const SPOTS: [string, number, number][] = [['h_east', 2060, 846], ['h_north', 880, 566], ['h_fence', 552, 1238], ['h_fir', 1346, 1274], ['h_house', 1900, 1090], ['h_line', 930, 706]];
export class Village extends Night {
  day = true; snow = true; dir = 'j'; floor = 'm_ground'; from = land.from as Record<string, string>; looks: Look[] = []; private marks: [Pt, Pt, number][] = [];
  constructor(v: View, public f: F) { super(v, land); this.watch = []; this.title = false; this.flags = { out: 1 }; this.settle(); this.px = 130; this.py = 1186; }
  protected names() { return ['mhd', 'turb', 'zubr', 'srna', 'sova', 'vydra', 'bobr', 'rys', 'kid0', 'kid1', 'kid2', 'rokas', 'ekia']; }
  protected walk() { return new Walker(this.img.mhd); }
  /** Who stands where. After the long house the whole village is out in the snow. */
  settle() {
    const f = this.f, ice: [string, number, number, number][] = [['kid0', 860, 850, 1], ['kid1', 1010, 900, -1], ['kid2', 930, 930, 1]], end = !!f.wait;
    const hid = f.hid ?? 0, play = hid > 0 && hid < 4; if (play) ice.length = 0;
    this.folk = [...ice, ...(end ? [['sova', 1440, 708, 1], ['zubr', 1330, 690, 1], ['rys', 1624, 734, -1], ['vydra', 1540, 652, 1], ['turb', 1722, 700, -1], ['srna', 1812, 716, -1], ['bobr', 1910, 684, -1]] : [['vydra', 432, 588, -1], ['bobr', 806, 604, -1], ...(f.shut ? [['rys', 1640, 654, 1], ['turb', 1740, 656, -1]] : [['rys', 370, 990, -1], ['turb', 250, 1110, 1], ['srna', 306, 1126, 1]])]) as [string, number, number, number][]]; if (play) { this.folk = this.folk.filter(p => p[0] !== 'srna'); for (const [n, x, y, k] of [['srna', 1310, 934, -1], ['kid0', 1268, 908, 1], ['rokas', 1262, 962, 1]] as [string, number, number, number][]) if (f['h33_' + n]) this.folk.push([n, x, y, k]); }
    if (hid > 3) { this.folk.push(['rokas', 1268, 940, 1]); if (f.hend !== 3) this.folk.push(['ekia', 1312, 926, -1]); } this.people();
    const talk = (n: string) => { const o = this.who(n); return look(n, o.x, o.y + 10, 56, 'Talk'); };
    this.looks = [...this.folk.map(p => p[0]).filter(n => !n.startsWith('kid') && n !== 'rokas' && n !== 'ekia' && !(play && n === 'srna')).map(talk), look('pond', 930, 900, 200, 'Talk'), look('pass', 70, 1190, 70, 'Go back'), look('round', 1100, 524, 50, 'Go in'), look('long', 1690, 616, 46, f.shut && !end ? 'Go in' : 'Look'), look('goat', 1470, 1066, 58, 'Look'), look('oven', 1120, 1180, 56, 'Look'), ...(play ? SPOTS.map(([n, x, y]) => look(n, x, y, 50, 'Look')) : []), ...(hid > 3 || (play && (f.h33_srna || f.h33_kid0 || f.h33_rokas)) ? [look('bench', 1284, 944, 74, 'Talk')] : [])]; if (play) this.looks = this.looks.filter(l => l.id !== 'pond');
  }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.cx = x; this.cy = y; this.near = null; this.walker.back = false; this.walker.flip = flip; }
  free(x: number, y: number) {
    if (x < 42 || x > 2150 || y < 512 || y > 1286) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 9 && x < c + 9 && y > b - 3 && y < d + 7) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 8) return false; for (const o of this.objs) if (o.f !== undefined && !o.n.startsWith('kid') && Math.hypot(x - o.x, (y - o.y) * 1.6) < 21) return false; return true;
  }
  update(dt: number) {
    super.update(dt); if (this.frozen) return; const [a, b, r, q] = land.pond;
    for (const [i, n] of ['kid0', 'kid1', 'kid2'].entries()) { if (this.f.hid && this.f.hid < 4) break; const o = this.objs.find(z => z.n === n); if (!o) continue; if (this.talking && this.near?.id === 'pond') continue; const s = this.t * (.55 + i * .13) + i * 2.2, k = .42 + i * .17, x = a + Math.cos(s) * r * k, y = b + 14 + Math.sin(s) * q * k; if (Math.floor(this.t * 9) !== Math.floor((this.t - dt) * 9)) { this.marks.push([[o.x, o.y], [x, y], this.t]); if (this.marks.length > 60) this.marks.shift(); } if (Math.hypot(x - this.px, (y - this.py) * 1.6) > 30) { o.f = x > o.x ? 1 : -1; o.x = x; o.y = y; } }
    this.objs.sort((p, w) => p.y - w.y);
  }
  protected under() { line([[1512, 1034], [1500, 1046], [1484, 1040]], 2.6, 0, 0, '#9a5f3a'); line([[1512, 1036], [1512, 1016]], 5, 0, 0, '#12303b'); const h = this.f.hid; if (h === 1 || h === 2) { const g = ctx(), W = this.v.W / 2 + 30; for (const t of PRINTS) { if (t.who && this.f['h33_' + t.who]) continue; for (const [x, y, a] of t.at) { if (Math.abs(x - this.cx) > W || Math.abs(y - this.cy) > 330) continue; g.save(); g.translate(x, y); g.rotate(a); print(t.kind); g.restore(); } } }
    for (const [p, q, t] of this.marks) { const k = 1 - (this.t - t) / 6; if (k > 0) line([p, q], 1 + 1.6 * k, 0, 0, '#f6f8f1'); } }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270; c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    // smoke from every chimney but one
    for (const [x, y, s] of [[352, 408, 0], [738, 400, 1], [1482, 352, 2], [282, 806, 3], [1954, 930, 4], [1120, 1084, 5]]) for (let i = 0; i < 4; i++) { const k = (this.t * .13 + i / 4 + s * .19) % 1, r = 5 + k * 13, px = x + Math.sin(k * 6 + s) * 8 + k * 30, py = y - k * 92; c.globalAlpha = k > .8 ? (1 - k) * 5 : 1; dot(px, py, r + 1.7, '#5a94a2'); dot(px, py, r, k > .5 ? '#e6f3ee' : '#ffffff'); c.globalAlpha = 1; }
    if (this.f.hid === 2) { const k = (this.t % 3.2) / 1.5; if (k < 1) { c.globalAlpha = 1 - k; for (let i = 0; i < 3; i++) { const r = 2.4 + k * 6 + i, x = 896 + i * 8 + k * 14, y = 516 - k * 26 - i * 5; dot(x, y, r + 1.5, '#5a94a2'); dot(x, y, r, '#ffffff'); } c.globalAlpha = 1; } }
    // the great antler hums, and now and then one can nearly see it
    { const k = (this.t % 7) / 1.6; if (k < 1) for (const q of [-1, 1]) nib(Array.from({ length: 9 }, (_, i) => { const a = -1.57 + q * (.35 + i * .1), r = 170 + 60 * k; return [1100 + Math.cos(a) * r, 330 + Math.sin(a) * r * .9] as Pt; }), 3.4 * (1 - k), .3, .3, '#d2452f'); }
  }
}
