// The hall under the falls. A wedding was laid here sixty years ago, and somebody has kept the candles burning.
import { Night, Look } from './night'; import { Walker } from './walker'; import type { View } from './view'; import { Pt, shape, line, dot, at, INK } from './pen'; import land from './cave.json';
/** What stands in the hall. The three broken pictures come first. */
const LOOKS: Look[] = [
  { id: 'p0', x: 290, y: 676, r: 92, label: 'Shine a light', name: '', text: '' }, { id: 'p1', x: 1210, y: 676, r: 92, label: 'Shine a light', name: '', text: '' }, { id: 'p2', x: 752, y: 366, r: 92, label: 'Shine a light', name: '', text: '' },
  { id: 'host', x: 750, y: 782, r: 84, label: 'Look', name: '', text: '' }, { id: 'list', x: 912, y: 780, r: 78, label: 'Read', name: '', text: '' }, { id: 'out', x: 752, y: 1214, r: 70, label: 'Go out', name: '', text: '' },
  { id: 'table', x: 560, y: 780, r: 70, label: 'Look', name: 'The table', text: 'Forty plates, and forty folded cloths. The bread has turned to stone. Nobody ever sat down.' },
  { id: 'steps', x: 1010, y: 850, r: 60, label: 'Look', name: 'Marks on the floor', text: 'Somebody painted steps on the rock, in a ring. It is for a dance. Whoever did it wanted to be sure that both sides would know how.' },
  { id: 'pool', x: 1046, y: 880, r: 60, label: 'Look', name: 'The pool', text: 'The falls leak in here, one drop at a time. Forty cups stand on the bottom, washed and never used.' },
  { id: 'left', x: 250, y: 780, r: 66, label: 'Look', name: 'The wall', text: 'People and people with antlers, all walking the same way. They are carrying dishes.' } ];
/** Flames on the candle stones, and how far each one lights its corner. */
const ROOMS: [number, number, number, number, number, number][] = [[200, 706, 300, 610, 330, 240], [1296, 706, 1200, 610, 330, 240], [640, 316, 752, 300, 260, 220]];
export class Cave extends Night {
  day = true; dir = 'c'; floor = 'c_ground'; looks = LOOKS; /** Which of the three pictures have been put together. */ whole = [false, false, false]; /** The one at the table has gone. */ empty = false; private pit: Pt[] = land.floor as Pt[]; private veil = document.createElement('canvas'); glow = 0;
  constructor(v: View) { super(v, land); this.folk = [['host', 750, 690, 1], ['tur', 798, 1108, -1]]; this.people(); this.watch = []; this.title = false; this.flags = { out: 1 }; this.px = 752; this.py = 1168; this.flakes = []; }
  protected names() { return ['mhd']; }
  protected walk() { return new Walker(this.img.mhd); }
  private inside(x: number, y: number) { const p = this.pit; let k = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) k = !k; return k; }
  free(x: number, y: number) { if (y > 1214) return false; for (const [a, b] of [[-16, 0], [16, 0], [0, -10], [0, 8]]) if (!this.inside(x + a, y + b)) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 13 && x < c + 13 && y > b - 5 && y < d + 9) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.6) < r + 10) return false; for (const o of this.objs) if ((o.n === 'tur' || o.n === 'host') && Math.hypot(x - o.x, (y - o.y) * 1.6) < 26) return false; return true; }
  /** Bidaro goes ahead, to where he can see what Izen sees. */
  post(x: number, y: number) { const o = this.who('tur'); o.x = x; o.y = y; this.objs.sort((a, b) => a.y - b.y); }
  /** Whoever kept the candles is at rest, or gone. */
  leave() { this.empty = true; const o = this.objs.find(q => q.n === 'host'); if (o) o.x = -900; }
  update(dt: number) { super.update(dt); this.glow += ((this.whole.every(Boolean) ? 1 : 0) - this.glow) * Math.min(1, dt * 1.5); if (this.prints.length > 40) this.prints.shift(); }
  private flame(x: number, y: number, k: number) { const s = Math.sin(this.t * 7 + x) * 1.6 * k; shape([[x - 5 * k, y - 3 * k], [x - 5.4 * k, y - 10 * k], [x + s, y - 24 * k, 1], [x + 5.4 * k, y - 10 * k], [x + 5 * k, y - 3 * k], [x, y]], '#f6cf62', 1.4); shape([[x - 2.4 * k, y - 3 * k], [x + s * .5, y - 13 * k, 1], [x + 2.4 * k, y - 3 * k]], '#fff8dc', 0); }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270, w = v.cv.width, h = v.cv.height;
    c.setTransform(U, 0, 0, U, 0, 0); c.translate(-X, -Y);
    this.whole.forEach((on, i) => { if (on) for (let k = 0; k < 7; k++) this.flame(ROOMS[i][0] - 45 + k * 15, ROOMS[i][1] - 22 - (k * 5 % 4) * 4, .72); });
    if (this.glow > .4) for (const x of [600, 750, 900]) for (const k of [-11, 0, 11]) this.flame(x + k, 742 - 60 - (k ? 46 : 54), .6);
    // the dark: one flat colour with a sharp edge, cut away wherever there is light
    const q = this.veil; if (q.width !== w || q.height !== h) { q.width = w; q.height = h; } const g = q.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'copy'; g.fillStyle = `rgba(22,12,34,${.93 - .5 * this.glow})`; g.fillRect(0, 0, w, h); g.setTransform(U, 0, 0, U, -X * U, -Y * U); g.globalCompositeOperation = 'destination-out';
    const hole = (x: number, y: number, rx: number, ry: number, a: number) => { g.fillStyle = `rgba(0,0,0,${a})`; g.beginPath(); for (let i = 0; i < 30; i++) { const b = i / 30 * 6.283, r = 1 + (i % 2 ? .03 : -.025) + .01 * Math.sin(this.t * 6 + i + x); g.lineTo(x + Math.cos(b) * rx * r, y + Math.sin(b) * ry * r); } g.closePath(); g.fill(); };
    const L: [number, number, number, number][] = [[this.px, this.py - 34, 186, 150], [752, 1210, 118, 96]]; if (!this.empty) L.push([750, 640, 96, 84]); this.whole.forEach((on, i) => { if (on) L.push([ROOMS[i][2], ROOMS[i][3], ROOMS[i][4], ROOMS[i][5]]); }); if (this.glow > .03) L.push([750, 740, 600 * this.glow, 340 * this.glow]); for (const [x, y, a, b] of L) hole(x, y, a * 1.32, b * 1.32, .52); for (const [x, y, a, b] of L) hole(x, y, a, b, 1);
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(q, 0, 0);
    // the lantern in Izen's hand
    c.setTransform(U, 0, 0, U, 0, 0); c.translate(-X, -Y); const f = this.walker.flip || 1, lx = this.px + f * 21, ly = this.py - 46 + Math.sin(this.t * 3) * 1.2; at(lx, ly, Math.sin(this.t * 2.2) * .07, () => { line([[0, -9], [-3, -14], [0, -18], [3, -14], [0, -9]], 1.8, 0, 0); shape([[-7, -6, 1], [0, -12, 1], [7, -6, 1]], '#8e2233', 1.5); shape([[-5.5, -6, 1], [5.5, -6, 1], [6.5, 8, 1], [-6.5, 8, 1]], '#fff3c4', 1.6); shape([[-7.5, 8, 1], [7.5, 8, 1], [7.5, 11, 1], [-7.5, 11, 1]], '#8e2233', 1.4); }); shape([[lx - 2.4, ly + 6], [lx, ly - 4, 1], [lx + 2.4, ly + 6]], '#e2703f', 1);
    if (!this.empty) { const p = 1 + .1 * Math.sin(this.t * 5); dot(750, 594, 2.4 * p, '#f6cf62'); void INK; }
  }
}
