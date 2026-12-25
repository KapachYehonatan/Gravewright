// Rekava by day: the square in front of the bakery, the wash-house, and the frozen river.
import { Night, Look } from './night'; import { Walker } from './walker'; import type { View } from './view'; import { LINE, One, SIGHTS } from './talk10'; import { Pt, shape, dot, INK } from './pen'; import land from './city.json';
const look = (id: string, x: number, y: number, r = 58, label = 'Look'): Look => ({ id, x, y, r, label, name: '', text: '' }), QX = (i: number) => 392 + i * 72, BACK = 580;
const CROWD: [string, number, number, number][] = [['folk1', 236, 690, 1], ['folk2', 318, 716, 1], ['folk3', 404, 700, -1], ['folk4', 476, 728, -1], ['folk5', 640, 704, -1], ['folk6', 716, 722, -1], ['folk4', 180, 726, 1], ['folk1', 560, 736, -1], ['folk2', 800, 700, -1], ['folk5', 268, 742, 1], ['folk3', 356, 752, 1], ['folk6', 446, 758, -1]];
/** Where everybody in the line goes once there is bread, or once there is none. */
const HOME: Record<One, [number, number]> = { marta: [620, 600], lukas: [1366, 980], bruno: [1252, 560], ivka: [830, 640], stefan: [1092, 660], nela: [1590, 700], oskar: [560, 890] };
export class City extends Night {
  day = true; snow = true; dir = 'r'; floor = 'r_ground';
  looks: Look[] = [...LINE.map((k, i) => look(k, QX(i), BACK + 46, 50, 'Talk')), look('baker', 296, 596, 62, 'Talk'), look('mila', 1440, 640, 66, 'Talk'), look('picket', 900, 610, 62, 'Talk'), look('tur', 330, 832, 66, 'Talk'), look('cart', 640, 896, 76), look('statue', 1010, 838, 66), look('fire', 1150, 664, 50), look('wires', 1660, 668, 70), look('boat', 560, 1052, 70), look('bench', 1400, 1030, 60), look('lamps', 1390, 868, 60), look('out', 120, 822, 60, 'Leave')];
  constructor(v: View) { super(v, land); this.folk = [...LINE.map((k, i) => [k, QX(i), BACK + (i % 2) * 5, -1] as [string, number, number, number]), ['baker', 296, 540, 1], ['mila', 1440, 588, -1], ['picket', 900, 560, 1], ['tur', 330, 800, -1]]; this.people(); for (const s of this.looks) if (SIGHTS[s.id]) [s.name, s.text] = SIGHTS[s.id]; this.watch = []; this.title = false; this.flags = { out: 1 }; this.px = 190; this.py = 850; }
  protected names() { return ['mhd', 'r_fire1', 'r_fire2', 'ghost', 'ghost2', 'havel', 'bared', 'jakub', ...CROWD.map(q => q[0])]; }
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
  settle(f: Record<string, number>) { this.eve = !!f.eve; this.ghosts(false); this.lamps.clear(); this.down = null; this.crowd(false); this.post('baker', 296, 540); this.looks.find(q => q.id === 'baker')!.y = 596; this.post('picket', 900, 560); this.looks.find(q => q.id === 'picket')!.y = 610; this.post('tur', 330, 800); this.looks.find(q => q.id === 'tur')!.y = 832; if (f.bread) { for (const k of LINE) this.post(k, ...HOME[k]); this.post('mila', 1440, 588); } for (let i = 0; i < 40 && !this.free(this.px, this.py); i++) this.py += 5; }
  /** The chalk crosses lie on the ground, under everybody's feet. */
  protected under() { if (this.down) { const c = this.v.c, i = this.img.stefan; c.save(); c.translate(this.down[0], this.down[1]); c.rotate(-1.5); c.drawImage(i.cv, -i.ax, -i.ay + 8, i.w, i.h); c.restore(); } const f = this.marks; if (!f || f.bread) return; for (const k of LINE) if (f['b_' + k]) { const o = this.who(k), x = o.x, y = o.y + 25, c = this.v.c; c.lineCap = 'round'; for (const [w, col] of [[12, '#1f1613'], [6.5, '#fffaf0']] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x - 19, y - 9); c.lineTo(x + 18, y + 9); c.moveTo(x + 19, y - 10); c.lineTo(x - 18, y + 8); c.stroke(); } } }
  marks: Record<string, number> | null = null;
  // ---- after dark
  /** The lanterns are lit. */ eve = false; /** Who is out on the ice, and who carries a light. */ private lamps = new Set<string>(); private shade: HTMLCanvasElement | null = null;
  private put(n: string, x: number, y: number, f = 1) { this.objs.push({ n, x, y, f, a: 1 }); }
  /** Soldiers under white sheets, out on the river. */
  ghosts(on: boolean) { this.objs = this.objs.filter(o => !/^(ghost|havel|bared|jakub)/.test(o.n)); if (on) { for (let i = 0; i < 15; i++) this.put(i % 3 ? 'ghost' : 'ghost2', 1190 + (i % 5) * 62 + (i > 4 ? 26 : 0) + (i > 9 ? 20 : 0), 1158 + Math.floor(i / 5) * 44, -1); this.put('havel', 1112, 1196, -1); } this.sort(); }
  private sort() { this.objs.sort((p, q) => p.y - q.y); }
  /** The lower town comes out with its lanterns: everybody, or only the few who heard. */
  town(all: boolean) { const P: [string, number, number, number][] = all ? [['marta', 800, 1150, 1], ['folk1', 740, 1172, 1], ['folk4', 864, 1184, 1], ['ivka', 930, 1158, 1], ['nela', 688, 1144, 1], ['folk2', 640, 1190, 1], ['lukas', 970, 1200, 1], ['folk5', 780, 1216, 1], ['oskar', 700, 1230, 1], ['folk3', 880, 1236, 1], ['baker', 590, 1160, 1], ['folk6', 600, 1236, 1], ['mila', 1010, 1140, 1], ['folk2', 520, 1184, 1], ['folk5', 548, 1250, 1], ['folk1', 662, 1268, 1], ['folk3', 744, 1274, 1], ['folk4', 826, 1270, 1], ['folk6', 946, 1262, 1], ['folk1', 1010, 1244, 1], ['folk2', 470, 1236, 1]] : [['mila', 930, 1150, 1], ['stefan', 1010, 1186, 1], ['folk1', 800, 1180, 1], ['lukas', 740, 1150, 1]]; for (const [n, x, y, f] of P) { const o = n.startsWith('folk') ? undefined : this.objs.find(q => q.n === n); if (o) { o.x = x; o.y = y; o.f = f; } else this.put(n, x, y, f); this.lamps.add(n); } this.sort(); }
  /** Some of the soldiers take off their sheets. */
  shed() { let i = 0; for (const o of this.objs) if (o.n.startsWith('ghost') && i++ % 2 === 0) o.n = i === 1 ? 'jakub' : 'bared'; }
  fall() { const o = this.objs.find(q => q.n === 'stefan'); if (o) { this.down = [o.x, o.y]; o.x = -300; } } private down: Pt | null = null;
  /** Tur has come running. */
  hurry() { const o = this.who('tur'); o.x = this.px - 64; o.y = this.py + 4; o.f = 1; this.sort(); }
  /** The river at the second bell. Everybody who is not needed has gone home. */
  onIce() { this.crowd(false); this.lamps.clear(); this.down = null; for (const k of [...LINE, 'mila', 'baker', 'picket']) { const o = this.who(k); o.x = -300; } this.who('mila').x = 930; this.who('mila').y = 1052; this.px = 1110; this.py = 1056; this.cx = this.px; this.cy = this.D.H - 270; this.walker.flip = 1; this.sort(); }
  draw() {
    super.draw(); if (!this.eve) return; const { v } = this, U = v.U, W = v.W, X = this.cx - W / 2, Y = this.cy - 270, s = this.shade ??= document.createElement('canvas'), w = v.cv.width, h = v.cv.height; if (s.width !== w || s.height !== h) { s.width = w; s.height = h; } const c = s.getContext('2d')!; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#6f6fb4'; c.fillRect(0, 0, w, h); c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    // light has an edge here, as in an old print: a pale pool, and a brighter one inside it
    const lights: [number, number, number][] = []; for (const [x, n, wd] of [[440, 7, 300], [1220, 7, 340]]) for (let i = 1; i < n; i++) { const t = i / n; lights.push([x + wd * t, (x < 1000 ? 807 : 843) - 172 + 136 * t * (1 - t) + 15, 0]); } const seen = (x: number) => x > X - 220 && x < X + W + 220;
    const pool = (x: number, y: number, a: number, b: number, col: string) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 26; i++) { const q = i / 26 * 6.2832, r = 1 + (i % 2 ? .05 : -.04) + .012 * Math.sin(this.t * 6 + i + x); c.lineTo(x + Math.cos(q) * a * r, y + Math.sin(q) * b * r); } c.closePath(); c.fill(); };
    const held = this.objs.filter(o => this.lamps.has(o.n) || (o.x > 0 && this.standing(o.n) && !/^(ghost|havel|bared|jakub|tur|picket)/.test(o.n) && o.y < 1070)).map(o => [o.x + 15 * (o.f ?? 1), o.y - 30, o.y] as [number, number, number]);
    const all = lights.filter(l => seen(l[0])); for (const [x] of all) pool(x, x < 1000 ? 800 : 838, 78, 40, '#c9a8c4'); for (const [x, , y] of held) if (seen(x)) pool(x, y, 84, 46, y > 1090 ? '#c4c0de' : '#c9a8c4'); pool(1150, 640, 130, 70, '#dfa890'); for (const [x, , y] of held) if (seen(x)) pool(x, y, 52, 28, y > 1090 ? '#fff4ea' : '#ffe0a8'); pool(1150, 640, 84, 46, '#ffd9a0');
    for (const [x, y] of all) pool(x, y, 25, 25, '#fff2c8'); for (const [x, y] of held) if (seen(x)) pool(x, y, 22, 24, '#fff2c8'); c.fillStyle = '#fffbe6'; for (const [x, y, a, b] of land.glow) if (seen(x)) c.fillRect(x - a / 2, y - b, a, b); pool(1150, 584, 21, 29, '#fffbe6');
    const g = v.c; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.drawImage(s, 0, 0); g.globalCompositeOperation = 'source-over'; g.setTransform(U, 0, 0, U, -X * U, -Y * U);
    for (const [x, y] of held) if (seen(x)) { dot(x, y, 8, INK); const q: Pt[] = [[x - 5, y - 6, 1], [x + 5, y - 6, 1], [x + 6, y + 6, 1], [x - 6, y + 6, 1]]; shape(q, '#f6cf62', 1.6); }
  }
}
