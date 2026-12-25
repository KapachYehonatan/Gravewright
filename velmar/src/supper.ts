// The long hall of Bostorre. Three conversations go on at one table at the same time, and Izen hears only the one beside the jug.
import { Night, Look } from './night'; import { INK, Pt, at, dot, line, lozenge, shape, nib } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './supper.json'; import { S, buzz } from './sound';
import { COURSES, END, NAME, Said } from './talk22';
const $ = (i: string) => document.getElementById(i)!, look = (id: string, x: number, y: number, r: number, label: string): Look => ({ id, x, y, r, label, name: '', text: '' });
const SEAT = land.SEAT as Record<string, number>, PAIRS = [['isil', 'ander'], ['garazi', 'irati'], ['oihan', 'nekane']], GUESTS = PAIRS.flat(), MID = PAIRS.map(([a, b]) => (SEAT[a] + SEAT[b]) / 2);
/** How far a voice carries, how long one may stand about with a full jug, and how long a guest waits. */
const COURT = ['k_kostas', 'k_petras', 'k_ramune', 'k_teofil', 'k_grey'], AT = [[1240], [1112, 1262]];
const EAR = 122, STAY = 13, WAIT = 11, HAND = 62;
const long = (t: string) => 1.7 + t.length * .056;
type Talk = { i: number; t: number; near: number; over: boolean };
export class Supper extends Night {
  day = true; soot = '#7d4a24'; dir = 'su'; floor = 'f_ground'; from = land.from as Record<string, string>; looks: Look[] = [];
  /** The course that is on the table, or -1. */ course = -1; private talk: Talk[] = []; private done: (() => void) | null = null; private clock = 0; private calls: number[] = [];
  /** Whoever has raised an empty cup, and how long they will go on doing so. */ thirst: { id: string; left: number } | null = null; topped = new Set<string>(); /** How long Izen has stood beside each pair without pouring. */ stay = [0, 0, 0]; hushed = [false, false, false]; /** Cups that nobody filled. */ slow = 0; kept: string[] = []; private pouring = 0; private said = '';
  /** The night when Izen sits on the sixth chair, and who is standing before it. */ king = false; private slide: { img: HTMLImageElement; x: number; t: number } | null = null;
  onHeard: (key: string) => void = () => {}; onHush: () => void = () => {}; onSlow: () => void = () => {};
  constructor(v: View, public f: Record<string, number>) { super(v, land); this.watch = []; this.flakes = []; this.title = false; this.flags = { out: 1 }; this.empty(); this.put(170, 300); }
  protected names() { return this.f.king31 ? ['mhd', 'gabija', ...COURT] : ['mhd', ...GUESTS, 'gabija', 'vuk', 'turh']; }
  protected walk() { return new Walker(this.img.mhd); }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.cx = x; this.cy = 300; this.near = null; if (this.walker) { this.walker.back = false; this.walker.flip = flip; } }
  /** Before the guests come: only the cook, and a laid table. */
  empty() { this.folk = [['gabija', 560, 330, -1]]; this.people(); this.looks = [look('gabija', 560, 336, 60, 'Talk'), look('hats', 390, 262, 64, 'Look'), look('king', SEAT.king, 336, 58, 'Look'), look('sawn', 214, 410, 56, 'Look'), look('window', 938, 262, 58, 'Look'), look('left', 96, 262, 48, 'Go out')]; }
  /** Izen on the sixth chair. Whoever has a quarrel stands on the near side of the table. */
  court(who: string[]) { this.king = true; this.slide = null; this.folk = [['gabija', SEAT.king + 92, 372, -1], ...who.map((n, i) => [n, AT[who.length - 1][i], 540, 1] as [string, number, number, number])]; this.people(); this.looks = []; this.put(SEAT.king, 366, -1); }
  /** Pushes one of the five things across the table, towards whoever it is meant for. */
  push(img: HTMLImageElement, who: string) { this.slide = { img, x: this.objs.find(o => o.n === who)!.x, t: 0 }; S.cup(); }
  seat() { this.walker.serve = true; this.folk = [...GUESTS.map(n => [n, SEAT[n], 372, 1] as [string, number, number, number]), ['gabija', 92, 268, 1], ['vuk', 1492, 340, -1]]; this.people(); this.looks = []; this.near = null; }
  free(x: number, y: number) { if (x < 44 || x > 1524 || y < 262 || y > 616) return false; if (x > 226 && x < 1462 && y > 338 && y < 470) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 9 && x < c + 9 && y > b - 3 && y < d + 7) return false; for (const o of this.objs) if (o.f !== undefined && !GUESTS.includes(o.n) && Math.hypot(x - o.x, (y - o.y) * 1.6) < 21) return false; return true; }
  /** One course, from the first word to the last. */
  serve(n: number): Promise<void> { this.course = n; this.clock = 0; this.talk = PAIRS.map((_, i) => ({ i: 0, t: -i * .5 - .6, near: 0, over: false })); this.stay = [0, 0, 0]; this.hushed = [false, false, false]; this.topped.clear(); this.thirst = null; this.calls = [5, 14, 23]; this.said = ''; return new Promise(r => { this.done = r; }); }
  /** Which conversation Izen is standing beside, if any. */
  get beside() { if (this.py > 520) return -1; return MID.findIndex(x => Math.abs(this.px - x) < EAR); }
  private hand() { if (this.py > 520) return ''; return GUESTS.filter(n => Math.abs(this.px - SEAT[n]) < HAND).sort((a, b) => Number(b === this.thirst?.id) - Number(a === this.thirst?.id) || Math.abs(this.px - SEAT[a]) - Math.abs(this.px - SEAT[b])).find(n => n === this.thirst?.id || !this.topped.has(n)) ?? ''; }
  /** Fill the nearest cup. It is also the only good reason to stand there. */
  pour() { const n = this.hand(); if (!n || this.course < 0) return; if (this.thirst?.id === n) this.thirst = null; else this.topped.add(n); const p = PAIRS.findIndex(q => q.includes(n)); this.stay[p] = 0; this.hushed[p] = false; this.pouring = .7; this.walker.back = false; this.walker.flip = Math.sign(SEAT[n] - this.px) || 1; S.pour(); buzz('tap'); }
  update(dt: number) { super.update(dt); this.prints.length = 0; this.cy = this.king ? 352 : 292; if (this.slide) this.slide.t = Math.min(1, this.slide.t + dt * 1.5); if (this.pouring > 0) this.pouring -= dt; if (this.course >= 0 && !this.talking && !this.frozen) this.meal(Math.min(dt, .05)); else if (this.said) this.hear(-1); }
  private meal(dt: number) {
    const near = this.beside, C = COURSES[this.course]; this.clock += dt;
    for (let p = 0; p < 3; p++) {
      const k = this.talk[p]; if (near === p && !this.hushed[p]) { this.stay[p] += dt; if (this.stay[p] > STAY) { this.hushed[p] = true; this.onHush(); } } else if (near !== p) { this.stay[p] = Math.max(0, this.stay[p] - dt * 4); if (!this.stay[p]) this.hushed[p] = false; }
      if (k.over) continue; k.t += dt; const s = C[p][k.i]; if (k.t > 0 && near === p && !this.hushed[p]) k.near += dt;
      if (k.t >= long(s.text)) { if (s.key && k.near > long(s.text) * .5) this.learn(s.key); k.i++; k.t = -.35; k.near = 0; if (k.i >= C[p].length) { k.over = true; } }
    }
    if (this.thirst) { this.thirst.left -= dt; if (this.thirst.left <= 0) { this.thirst = null; this.slow++; this.onSlow(); } }
    else if (this.calls.length && this.clock > this.calls[0]) { this.calls.shift(); /* never whoever Izen is already standing beside */ const far = GUESTS.filter(n => near < 0 || !PAIRS[near].includes(n)); this.thirst = { id: far[Math.floor(Math.random() * far.length)], left: WAIT }; S.cup(); }
    this.hear(near); if (this.talk.every(k => k.over)) { this.course = -1; this.thirst = null; this.hear(-1); $('act').classList.remove('on'); const d = this.done; this.done = null; d?.(); }
  }
  learn(key: string) { if (this.f['k22_' + key]) return; this.f['k22_' + key] = 1; this.kept.push(key); this.onHeard(key); }
  /** The words of the nearest voice, written on the wall above the speaker. */
  private hear(p: number) {
    const e = $('hear'), k = this.talk[p], s: Said | undefined = p >= 0 && k && !k.over && k.t > 0 ? COURSES[this.course][p][k.i] : undefined, quiet = p >= 0 && this.hushed[p], id = s ? `${this.course}${p}${k.i}${quiet}` : ''; if (id !== this.said) { this.said = id; e.className = s ? 'on' + (quiet ? ' quiet' : '') : ''; if (s) { e.firstElementChild!.textContent = quiet ? '' : NAME[s.who]; e.lastElementChild!.textContent = quiet ? 'They have lowered their voices.' : s.text; } }
    if (s) { const w = this.v.W, x = (MID[p] - this.cx + w / 2) / w * 100; e.style.left = Math.max(25, Math.min(75, x)) + '%'; }
  }
  protected places() {
    if (this.course < 0) { super.places(); return; } const n = this.hand(), id = n && 'pour_' + n; if ((this.near?.id ?? '') === id) return; this.near = n ? look(id, SEAT[n], 330, HAND, 'Pour') : null; const b = $('act'); if (n) { (b.firstElementChild as HTMLImageElement).src = 'a/i_jug.svg'; b.lastElementChild!.textContent = 'Pour'; b.classList.add('on'); } else b.classList.remove('on');
  }
  heads() { return this.king ? this.objs.filter(o => COURT.includes(o.n)).map(o => ({ n: o.n, x: o.x - this.cx + this.v.W / 2, y: o.y - this.cy + 270 - 112, d: 0 })) : this.course >= 0 ? [] : super.heads(); }
  protected over() { if (this.king) return void at(this.px, this.py, 0, () => { // a curtain for a robe, and a crown of pastry
      shape([[-7, -66], [-19, -58], [-25, -30], [-27, 0, 1], [-9, 0, 1], [-6, -34], [0, -58, 1], [6, -34], [9, 0, 1], [27, 0, 1], [25, -30], [19, -58], [7, -66]], '#b8352c', 2.4); for (const q of [-1, 1]) { line([[q * 10, -52], [q * 17, -28], [q * 19, -3]], 1.4, 0, .4, '#7f1f1c'); dot(q * 13, -47, 2, '#e8b13c'); }
      shape([[-11, -96, 1], [-15, -113, 1], [-7, -106, 1], [0, -119, 1], [7, -106, 1], [15, -113, 1], [11, -96, 1], [0, -93]], '#e3a653', 2.4); for (const x of [-6, 0, 6]) dot(x, -99.5, 1.7, '#6e2449'); }); if (!this.walker.serve) return; // the jug, held out while the wine runs
    const f = this.walker.flip, k = Math.max(0, this.pouring) / .7; at(this.px + f * 15, this.py - 47, f * (k > 0 ? .9 * Math.sin(k * 3.14) : 0), () => { shape([[-6, 11, 1], [-9, 1], [-5, -9], [5, -9], [9, 1], [6, 11, 1]], '#b8352c', 2.2); lozenge(0, 1, 4, 0, '#f6e9c8', '#e8b13c'); });
  }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270, t = this.t; c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    for (const x of [400, 580, 760, 936, 1116, 1270]) { const y = 385 - (24 + (x % 5) * 2) - 1, q = Math.sin(t * 7 + x) * 1.6; shape([[x - 5, y], [x + q, y - 17 - Math.sin(t * 9 + x) * 2, 1], [x + 5, y], [x, y + 3]], '#e8812f', 1.6); shape([[x - 2.4, y], [x + q * .5, y - 8, 1], [x + 2.4, y], [x, y + 2]], '#fbe9a6', 0); }
    if (this.slide) { const q = this.slide, e = 1 - (1 - q.t) ** 3; c.drawImage(q.img, SEAT.king + (q.x - SEAT.king) * e - 23, 372 + 14 * e - 34, 46, 46); }
    if (this.course < 0) return;
    // everybody else's words: ink that cannot be read from here
    const near = this.beside; for (let p = 0; p < 3; p++) { const k = this.talk[p]; if (k.over || k.t < 0 || (near === p && !this.hushed[p])) continue; const s = COURSES[this.course][p][k.i], x = SEAT[s.who], y = 214, w = 46; shape([[x - w, y - 20], [x, y - 24], [x + w, y - 20], [x + w + 4, y], [x + w, y + 16], [x + 10, y + 19, 1], [x, y + 31, 1], [x - 6, y + 19, 1], [x - w, y + 16], [x - w - 4, y]], '#f6e9c8', 2.4); const done = Math.min(1, k.t / long(s.text)); for (let r = 0; r < 2; r++) { const n = Math.floor(17 * Math.max(0, Math.min(1, done * 2 - r))), q: Pt[] = []; for (let j = 0; j <= n; j++) q.push([x - 38 + j * 4.6, y - 8 + r * 14 + Math.sin(j * 2.1 + r + k.i * 3) * 4.4]); if (q.length > 2) line(q, 2.2, 0, .2, '#5b4650'); } }
    // whoever is staring at the jug: two short strokes that grow
    if (near >= 0 && this.stay[near] > STAY * .55) for (const n of PAIRS[near]) { const k = (this.stay[near] / STAY - .55) / .45, x = SEAT[n]; for (const q of [-1, 0, 1]) nib([[x + q * 13, 244], [x + q * 19, 236 - 10 * Math.min(1, k)]], 3.6, .1, .5, this.hushed[near] ? '#e4553c' : '#f6cf62'); }
    if (this.thirst) { // a cup held up, and a ring that closes. If it is out of sight, it waits at the edge of the page
      const x0 = SEAT[this.thirst.id], x = Math.max(X + 34, Math.min(X + v.W - 34, x0)), y = 268 + Math.sin(t * 5) * 3, k = this.thirst.left / WAIT; dot(x, y, 25, INK); dot(x, y, 22.6, '#f6e9c8'); c.strokeStyle = k < .35 ? '#e4553c' : '#e8a02c'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 18.6, -1.571, -1.571 + 6.283 * k); c.stroke(); shape([[x - 8, y - 9, 1], [x + 8, y - 9, 1], [x + 5, y + 2], [x + 1.6, y + 5, 1], [x + 1.6, y + 9, 1], [x - 1.6, y + 9, 1], [x - 1.6, y + 5, 1], [x - 5, y + 2]], '#b8352c', 2); if (x !== x0) { const q = Math.sign(x0 - x); shape([[x + q * 28, y - 7, 1], [x + q * 38, y, 1], [x + q * 28, y + 7, 1]], '#f6cf62', 2); } }
  }
}
export { END };
