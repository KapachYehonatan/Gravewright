// The church between the lines. Both sides sit in it, and Izen walks from one person to the next until somebody can answer.
import { Night, Look } from './night'; import { dot, shape, line, at } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './church.json';
import { room29 } from './talk29';
const CALL: Record<string, string> = { dana: 'Dana', aritz: 'Aritz', esku: 'Esku', hontza: 'Hontza', zenbar: 'Zenbar', garazi: 'Garazi', morta: 'Morta', vejas: 'Vejas', varpa: 'Varpa', bidaro: 'Bidaro' };
type F = Record<string, number>; type Seat = [number, number, number];
/** The drawing that belongs to a witness. */
export const BODY: Record<string, string> = { dana: 'mila', aritz: 'kaz', esku: 'orsha', hontza: 'sova', zenbar: 'vuk', garazi: 'garazi', morta: 'morta', vejas: 'vojta', varpa: 'tekla', bidaro: 'turh' };
/** Where they sit if they have come to speak, and where they stand if they would rather not. */
const SEAT: Record<string, [Seat, Seat]> = { dana: [[900, 580, -1], [1306, 352, -1]], aritz: [[606, 580, 1], [214, 352, 1]], esku: [[572, 338, 1], [160, 420, 1]], hontza: [[528, 424, 1], [120, 342, 1]], zenbar: [[972, 524, -1], [1372, 342, -1]], garazi: [[966, 424, -1], [1340, 420, -1]], morta: [[978, 624, -1], [1440, 392, -1]], vejas: [[1090, 624, -1], [1448, 470, -1]], varpa: [[892, 350, -1], [892, 350, -1]], bidaro: [[532, 524, 1], [532, 524, 1]] };
/** Everybody else. Nobody of them can be asked, but all of them listen. */
const CROWD: [string, number, number, number][] = [['rys', 236, 424, 1], ['zubr', 326, 424, 1], ['srna', 412, 424, 1], ['jasan', 252, 524, 1], ['osika', 344, 524, 1], ['bobr', 430, 524, 1], ['vydra', 300, 624, 1], ['prokop', 1262, 424, -1], ['blazek', 1170, 424, -1], ['kuba', 1072, 424, -1], ['matej', 1252, 524, -1], ['vilem', 1160, 524, -1], ['petr', 1216, 624, -1]];
export class Church extends Night {
  day = true; soot = '#837d9b'; dir = 'ch'; floor = 'f_ground'; from = land.from as Record<string, string>; looks: Look[] = []; /** How many candles are still burning. */ lights = 4; /** Whoever has just asked. */ asking = ''; /** After the battle people sit wherever there is room. */ mixed = false; private out: number[] = [0, 0, 0, 0];
  constructor(v: View, public f: F) { super(v, land); this.watch = []; this.flakes = []; this.title = false; this.flags = { out: 1 }; this.settle(); this.put(750, 690); }
  protected names() { return ['mhd', ...Object.values(BODY)]; }
  protected walk() { return new Walker(this.img.mhd); }
  settle() {
    const crowd = CROWD.map(q => [...q] as [string, number, number, number]); if (this.mixed) { const seats = crowd.map(q => [q[1], q[2], q[3]]); crowd.forEach((q, i) => { [q[1], q[2], q[3]] = seats[(i * 5 + 7) % seats.length]; }); }
    this.folk = [...crowd, ...room29(this.f).map(w => { const [x, y, k] = SEAT[w][!this.mixed && this.f['k28_' + w] === 1 ? 1 : 0]; return [BODY[w], x, y, k] as [string, number, number, number]; })]; this.people();
    this.looks = room29(this.f).map(w => { const o = this.who(BODY[w]); return { id: w, x: o.x, y: o.y + 6, r: 64, label: 'Ask ' + CALL[w], name: '', text: '' }; });
  }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.cx = Math.max(this.v.W / 2, Math.min(land.W - this.v.W / 2, x)); this.cy = Math.max(270, Math.min(land.H - 270, y)); this.near = null; if (this.walker) { this.walker.back = y > 500; this.walker.flip = flip; } }
  free(x: number, y: number) { if (x < 40 || x > land.W - 40 || y < 322 || y > land.H - 24) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 9 && x < c + 9 && y > b - 3 && y < d + 7) return false; for (const o of this.objs) if (o.f !== undefined && Math.hypot(x - o.x, (y - o.y) * 1.6) < 21) return false; return true; }
  update(dt: number) { super.update(dt); this.prints.length = 0; }
  /** One candle goes out. */
  snuff() { this.lights = Math.max(0, this.lights - 1); this.out[this.lights] = this.t; }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270, t = this.t; c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    for (let i = 0; i < 4; i++) { const x = 690 + i * 40, y = 304, on = i < this.lights; at(x, y, 0, () => { shape([[-5, 0, 1], [5, 0, 1], [5, -26, 1], [-5, -26, 1]], '#fbf0d3', 2); line([[0, -26], [0, -31]], 2); if (on) { shape([[-6, -34], [Math.sin(t * 7 + i) * 1.4, -50 - Math.sin(t * 9 + i * 2) * 2, 1], [6, -34], [0, -28]], '#efb23e', 2); shape([[-2.6, -34], [0, -42], [2.6, -34], [0, -31]], '#fffdf0', 0); } else { const a = t - this.out[i]; if (a < 3) for (let j = 0; j < 3; j++) { const k = (a * .7 + j / 3) % 1; dot(Math.sin(k * 6 + j) * 4, -34 - k * 30, 3.4 * (1 - k) + .6, '#8c7a98'); } } }); }
    if (this.asking) { const o = this.objs.find(q => q.n === this.asking); if (o) { const y = o.y - 128 + Math.sin(t * 5) * 3; shape([[o.x, y + 13, 1], [o.x - 10, y, 1], [o.x, y - 13, 1], [o.x + 10, y, 1]], '#bd3a2c', 2.4); dot(o.x, y, 3, '#fbf0d3'); } }
  }
}
