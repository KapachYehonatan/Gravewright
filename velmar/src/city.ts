// Rekava by day: the square in front of the bakery, the wash-house, and the frozen river.
import { Night, Look } from './night'; import { Walker } from './walker'; import type { View } from './view'; import { LINE, One, SIGHTS } from './talk10'; import land from './city.json';
const look = (id: string, x: number, y: number, r = 58, label = 'Look'): Look => ({ id, x, y, r, label, name: '', text: '' }), QX = (i: number) => 392 + i * 72, BACK = 580;
const CROWD: [string, number, number, number][] = [['folk1', 236, 690, 1], ['folk2', 318, 716, 1], ['folk3', 404, 700, -1], ['folk4', 476, 728, -1], ['folk5', 640, 704, -1], ['folk6', 716, 722, -1], ['folk4', 180, 726, 1], ['folk1', 560, 736, -1], ['folk2', 800, 700, -1], ['folk5', 268, 742, 1], ['folk3', 356, 752, 1], ['folk6', 446, 758, -1]];
/** Where everybody in the line goes once there is bread, or once there is none. */
const HOME: Record<One, [number, number]> = { marta: [620, 600], lukas: [1366, 980], bruno: [1252, 560], ivka: [830, 640], stefan: [1092, 660], nela: [1590, 700], oskar: [560, 890] };
export class City extends Night {
  day = true; snow = true; dir = 'r'; floor = 'r_ground';
  looks: Look[] = [...LINE.map((k, i) => look(k, QX(i), BACK + 46, 50, 'Talk')), look('baker', 296, 596, 62, 'Talk'), look('mila', 1440, 640, 66, 'Talk'), look('picket', 900, 610, 62, 'Talk'), look('tur', 330, 832, 66, 'Talk'), look('cart', 640, 896, 76), look('statue', 1010, 838, 66), look('fire', 1150, 664, 50), look('wires', 1660, 668, 70), look('boat', 560, 1052, 70), look('bench', 1400, 1030, 60), look('lamps', 1390, 868, 60), look('out', 120, 822, 60, 'Leave')];
  constructor(v: View) { super(v, land); this.folk = [...LINE.map((k, i) => [k, QX(i), BACK + (i % 2) * 5, -1] as [string, number, number, number]), ['baker', 296, 540, 1], ['mila', 1440, 588, -1], ['picket', 900, 560, 1], ['tur', 330, 800, -1]]; this.people(); for (const s of this.looks) if (SIGHTS[s.id]) [s.name, s.text] = SIGHTS[s.id]; this.watch = []; this.title = false; this.flags = { out: 1 }; this.px = 190; this.py = 850; }
  protected names() { return ['mhd', 'r_fire1', 'r_fire2', ...CROWD.map(q => q[0])]; }
  protected walk() { return new Walker(this.img.mhd); }
  private standing(n: string) { return n[1] !== '_'; }
  free(x: number, y: number) { const D = this.D; if (x < 26 || x > D.W - 26 || y < 502 || y > land.quay - 14) return false; for (const [a, b, c, d] of D.solid) if (x > a - 11 && x < c + 11 && y > b - 4 && y < d + 7) return false; for (const [a, b, r] of D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 9) return false; for (const o of this.objs) if (this.standing(o.n) && (Math.hypot(x - o.x, (y - o.y) * 1.6) < 25 || (Math.abs(x - o.x) < 25 && y > o.y && y < o.y + 36))) return false; return true; }
  /** Move somebody, with the place where you talk to them. */
  post(n: string, x: number, y: number) { const o = this.who(n), s = this.looks.find(q => q.id === n)!; o.x = x; o.y = y; s.x = x; s.y = y + 46; this.objs.sort((p, q) => p.y - q.y); this.near = null; }
  private blaze = 0;
  update(dt: number) { super.update(dt); const k = Math.floor(this.t * 5) % 3; if (k !== this.blaze) { this.blaze = k; const o = this.objs.find(q => q.n.startsWith('r_fire')); if (o) o.n = ['r_fire', 'r_fire1', 'r_fire2'][k]; } }
  /** Half the street comes running, and later it goes home. */
  crowd(on: boolean) { this.objs = this.objs.filter(o => !o.n.startsWith('folk')); if (on) for (const [n, x, y, f] of CROWD) this.objs.push({ n, x, y, f, a: 1 }); this.objs.sort((p, q) => p.y - q.y); }
  /** Puts everybody where the story has left them. Sava is moved aside if somebody now stands there. */
  settle(f: Record<string, number>) { this.crowd(false); if (f.bread) { for (const k of LINE) this.post(k, ...HOME[k]); this.post('mila', 1440, 588); } for (let i = 0; i < 40 && !this.free(this.px, this.py); i++) this.py += 5; }
  /** The chalk crosses lie on the ground, under everybody's feet. */
  protected under() { const f = this.marks; if (!f || f.bread) return; for (const k of LINE) if (f['b_' + k]) { const o = this.who(k), x = o.x, y = o.y + 25, c = this.v.c; c.lineCap = 'round'; for (const [w, col] of [[12, '#1f1613'], [6.5, '#fffaf0']] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x - 19, y - 9); c.lineTo(x + 18, y + 9); c.moveTo(x + 19, y - 10); c.lineTo(x - 18, y + 8); c.stroke(); } } }
  marks: Record<string, number> | null = null;
}
