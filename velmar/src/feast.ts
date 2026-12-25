// The wedding. A partner shows a few steps in time with the music, and you give them back with one finger.
import { View, Actor, GY } from './view'; import { Human, LOOK, SAVA, TUR, Key, Pose, Img } from './rig'; import { art } from './assets';
import { Pt, use, at, line, shape, lozenge, dot, INK } from './pen'; import { note, S, buzz } from './sound'; import type { Valley } from './valley';
/** Left, right, up, and a stamp of the foot. */
export type Step = 'l' | 'r' | 'u' | 's'; type Beat = [Step, number];
const FLIP: Record<Step, Step> = { l: 'r', r: 'l', u: 's', s: 'u' }, COL: Record<Step, string> = { l: '#2b6e73', r: '#bf3423', u: '#e3b04b', s: '#6a4a86' };
/** "l0 r1 s2.5" reads: left on the first beat, right on the second, a stamp between the third and the fourth. */
const bar = (t: string): Beat[] => t.split(' ').map(q => [q[0] as Step, +q.slice(1)]);
export type Partner = 'zorka' | 'bohdan' | 'lidka' | 'tur';
const STEPS: Record<Partner, Beat[][]> = { zorka: ['l0 r2', 'l0 r1 s2', 'l0 l1 r2 u3'].map(bar), bohdan: ['s1 r3', 's0 l3', 's1 s2 u3'].map(bar), lidka: ['u0 u1 l2 r3', 's0 s0.5 u1 l2', 'l0 r1 s2 s2.5 u3'].map(bar), tur: ['l0 r2', 'u0 l1 s2', 'l0 s1 r2 u3'].map(bar) };

// ---- bodies without weapons
const free = (o: Pose): Pose => ({ hx: 0, hy: -112, lean: 0, hd: 0, fx: 17, fy: 0, bx: -17, by: 0, gx: 0, gy: -122, ga: 0, d1: -32, d2: 34, face: 0, horns: 0, ...o });
const DANCE: Record<string, Key[]> = {
  idle: [[0, free({})], [1, free({ hy: -106, gy: -116, lean: .03 })]],
  l: [[0, free({})], [1, free({ hx: -30, hy: -104, lean: -.3, hd: .18, fx: 26, fy: -14, bx: -58, gx: -52, gy: -222, ga: .5, d1: -50, d2: 52 })], [2, free({})]],
  r: [[0, free({})], [1, free({ hx: 30, hy: -104, lean: .3, hd: -.18, fx: 62, bx: -24, by: -14, gx: 58, gy: -222, ga: -.5, d1: -50, d2: 52 })], [2, free({})]],
  u: [[0, free({ hy: -92 })], [1, free({ hy: -160, fx: 26, fy: -62, bx: -26, by: -48, gx: 2, gy: -286, d1: -54, d2: 56 })], [2, free({ hy: -98 })]],
  s: [[0, free({ fy: -34, fx: 34, hy: -114 })], [1, free({ hy: -88, lean: .14, hd: -.2, fx: 44, bx: -30, gy: -100 })], [2, free({})]] };
const BARE = { sava: { ...LOOK.sava, bare: true }, tur: { ...LOOK.tur, bare: true } };
type Doll = { n: string; img: Img; x: number; y: number; k: number; f: number; ph: number };
/** The tune, in half beats. The fiddle asks, and the flute answers. */
const TUNE = [74, 0, 74, 76, 78, 0, 74, 0, 79, 0, 78, 76, 74, 0, 69, 0, 72, 0, 72, 74, 76, 0, 72, 0, 76, 78, 76, 74, 72, 0, 69, 0, 74, 0, 74, 76, 78, 0, 81, 0, 83, 0, 81, 79, 78, 0, 74, 0, 72, 74, 76, 78, 79, 0, 76, 0, 74, 0, 78, 0, 74, 0, 0, 0], ROOTS = [50, 50, 48, 45, 50, 43, 48, 50], THIRD = [54, 54, 52, 52, 54, 47, 52, 54];
/** The same tune where Bidaro comes from: slower, lower, and only on the flute. */
const FAR = [69, 0, 0, 72, 74, 0, 0, 0, 72, 0, 69, 0, 67, 0, 0, 0, 65, 0, 0, 67, 69, 0, 0, 0, 67, 0, 64, 0, 62, 0, 0, 0];

export class Feast {
  beat = .56; t0 = 0; sung = 0; /** Who plays: 0 nobody, 1 the wedding, 2 far away. */ band = 0; asking = true; joy = .3; crowd: Doll[] = []; who: Doll | null = null; whoMove: { m: Step; t: number } | null = null; sava!: Actor; tur!: Actor; antlers = 0;
  slots: { m: Step; at: number; shown: boolean; res: '' | 'best' | 'ok' | 'off' }[] = []; turn: '' | 'show' | 'give' = ''; start = 0; open = false; log: { n: number; ok: number; best: number } = { n: 0, ok: 0, best: 0 }; leads: Partner = 'zorka'; road = false; dim = 0; private dolls: Record<string, Img> = {};
  constructor(public v: View, public L: Valley, public diff: number) { this.beat = [.66, .58, .53][diff] ?? .58; }
  /** Everybody the player has met, and who would come. */
  private hoods: Img[][] = [];
  /** Bidaro's hood, up or down. */ private hood(on: boolean) { (this.tur.rig as Human).heads = this.hoods[on ? 0 : 1]; }
  async load(heads: { sava: Img[]; tur: Img[]; bared: Img[]; antler: Img }) {
    const f = this.L.flags, px = this.v.U * 1.15; this.sava = new Actor(new Human(BARE.sava, heads.sava), { ...SAVA, ...DANCE }, 520, 0, px); this.tur = new Actor(new Human(BARE.tur, heads.tur, heads.antler), { ...TUR, ...DANCE }, 236, -26, px); this.hoods = [heads.tur, heads.bared]; this.sava.loop('idle', this.beat * 2); this.tur.loop('idle', 3);
    const names = ['danek', 'woman', 'elder', 'petr', 'zorka', 'bohdan', 'lidka', 'miller', ...(f.noon === 2 ? ['agata'] : []), ...(f.post === 1 ? ['miro'] : []), ...(f.salt ? ['pedlar'] : [])];
    await Promise.all(names.map(async n => { const q = this.L.img[n]; const scale = this.v.U * 2.1; this.dolls[n] = await art('v/' + n, q.w, q.h, scale, q.ax, q.ay); }));
    const back = names.filter(n => n !== 'elder'); this.crowd = back.map((n, i) => ({ n, img: this.shade(this.dolls[n]), x: 40 + i * 1120 / (back.length - 1), y: GY - 46 + (i % 2) * 15, k: 1.42, f: i % 2 ? 1 : -1, ph: i * .37 % 1 })); this.crowd.push({ n: 'elder', img: this.dolls.elder, x: 1010, y: GY - 2, k: 1.75, f: -1, ph: 0 }); this.crowd.sort((a, b) => a.y - b.y);
  }
  /** The guests stand outside the light, so that the dancers are easy to see. */
  private shade(m: Img): Img { const s = m.cv as HTMLCanvasElement, cv = document.createElement('canvas'); cv.width = s.width; cv.height = s.height; const c = cv.getContext('2d')!; c.drawImage(s, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(22,34,66,.46)'; c.fillRect(0, 0, cv.width, cv.height); return { ...m, cv }; }
  enter() { const v = this.v; v.actors = [this.tur, this.sava]; v.behind = () => this.back(); v.over = () => this.front(); v.each = () => this.tick(); this.t0 = v.time; this.sung = 0; this.band = 1; v.barsTo = 0; this.rest(true); v.cam.x = v.to.x; v.cam.y = v.to.y; v.cam.z = v.to.z; }
  leave() { const v = this.v; this.band = 0; v.behind = v.over = v.each = null; }
  /** The camera steps aside, so that the words never cover the people who say them. */
  rest(now = false) { this.v.shot(now ? 640 : Math.min(862, 330 + this.v.W * .446), now ? 1 : 1.12, 262, 0, 3); }
  get pulse() { return (this.v.time - this.t0) / this.beat; }
  private tick() {
    const p = this.pulse; if (this.band) { while (this.sung < (p + .24) * 2) { const k = this.sung++, wait = Math.max(0, (k / 2 - p) * this.beat); if (this.band === 1) this.party(k, wait); else { const q = FAR[k % 32]; if (q > 0) note('flute', q, wait, .2, this.beat * 1.5); if (k % 8 === 0) note('harp', [50, 45, 53, 48][k / 8 % 4 | 0], wait, .22, 3); if (k % 4 === 0) note('drum', 1, wait, .12, 1); } } } else this.sung = Math.ceil(p * 2);
    if (this.turn === 'show') for (const s of this.slots) if (!s.shown && this.v.time >= this.start + s.at * this.beat) { s.shown = true; this.lead(s.m); }
    if (this.turn === 'give') for (const s of this.slots) if (!s.res && this.v.time > this.start + s.at * this.beat + this.late) { s.res = 'off'; this.joy = Math.max(.1, this.joy - .08); }
  }
  private get late() { return [.32, .26, .22][this.diff]; } private get early() { return [.26, .2, .17][this.diff]; }
  private party(k: number, w: number) { const s = k % 64, b = s >> 3, q = s % 8, ask = (k >> 3) % 2 === 0, m = TUNE[s]; if (m > 0) { let n = 1; while (n < 3 && TUNE[(s + n) % 64] === 0) n++; note(ask ? 'viola' : 'flute', m, w, ask ? .36 : .3, n * this.beat * .5 + .08); } if (q === 0 || q === 4) note('harp', q ? ROOTS[b] + 7 - (ROOTS[b] > 47 ? 12 : 0) : ROOTS[b], w, .34, 1); if (q === 2 || q === 6) { note('harp', ROOTS[b] + 12, w, .2, .6); note('harp', THIRD[b] + 12, w + .012, .18, .6); } if (q % 2 === 0) note('drum', q === 0 ? 0 : q === 4 ? 0 : 2, w, q === 0 ? .5 : .28, 1); else if (this.joy > .55 && q === 7) note('drum', 1, w, .2, 1); }
  /** Whoever leads shows a step with the whole body. */
  private lead(m: Step) { if (this.leads === 'tur') this.pose(this.tur, m); else this.whoMove = { m, t: this.v.time }; note('drum', m === 's' ? 0 : 2, 0, .34, 1); }
  private pose(a: Actor, m: Step) { a.once(m, this.beat * .95); a.jolt(m === 'l' ? 5 : m === 'r' ? -5 : 0, m === 'u' ? 5 : -2); if (m === 's' || m === 'u') { const y = GY + a.dy; void this.v.wait(m === 'u' ? this.beat * .7 : .1).then(() => { this.v.dust(a.x + 16, y, 1); this.v.dust(a.x - 16, y, -1); }); } }
  /** One finger: a swipe to the left, to the right or up, or a tap. `ago` is how long the finger needed. */
  press(m: Step, ago = 0) {
    if (this.turn !== 'give') { if (this.open) this.pose(this.sava, m); return; } const t = this.v.time - ago, next = this.slots.filter(s => !s.res).sort((a, b) => Math.abs(this.start + a.at * this.beat - t) - Math.abs(this.start + b.at * this.beat - t))[0]; this.pose(this.sava, m); if (!next) return; const d = t - (this.start + next.at * this.beat); if (d < -this.early * 1.6) return; /* a nervous finger, long before the beat, costs nothing */
    const right = m === (this.leads === 'tur' ? FLIP[next.m] : next.m), ok = right && d > -this.early && d < this.late; next.res = !ok ? 'off' : d > -.1 && d < .15 ? 'best' : 'ok'; if (ok) { this.log.ok++; if (next.res === 'best') this.log.best++; this.joy = Math.min(1, this.joy + .07); S.glint(); buzz(next.res === 'best' ? 'perfect' : 'good'); this.v.stitch(this.sava.x, GY - 150, next.res === 'best' ? 9 : 4, 300, [COL[m], '#f7ecd2', '#e3b04b']); } else { this.joy = Math.max(.1, this.joy - .08); S.dodge(); }
  }
  private async until(t: number) { const d = t - this.v.time; if (d > 0) await this.v.wait(d); }
  private nextBar(k = 2) { return this.t0 + Math.ceil((this.pulse + .4) / 4 / k) * 4 * k * this.beat; }
  /** A whole dance with one partner. Resolves to how much of it was right, from 0 to 1. */
  async dance(p: Partner): Promise<number> {
    this.leads = p; this.open = true; const v = this.v, tur = p === 'tur'; if (!tur) this.partner(p); v.shot(600, 1.06, 262, 0, 3); this.log = { n: 0, ok: 0, best: 0 }; await v.wait(.5);
    for (const steps of STEPS[p]) for (let again = 0; again < 2; again++) {
      this.start = this.nextBar(); await this.until(this.start - this.beat * .6); this.slots = steps.map(([m, a]) => ({ m, at: a, shown: false, res: '' })); this.turn = 'show'; await this.until(this.start + this.beat * 3.62); for (const s of this.slots) s.shown = true; this.start += this.beat * 4; const was = this.log.ok; this.turn = 'give'; await this.until(this.start + this.beat * 4 - .02); await this.until(this.start + this.slots[this.slots.length - 1].at * this.beat + this.late + .03); this.turn = '';
      const got = this.log.ok - was; if (got * 2 < steps.length && !again) { this.log.ok = was; await v.wait(.5); this.slots = []; continue; } this.log.n += steps.length; if (got === steps.length) { v.rosette(this.sava.x + 90, GY - 180, 90, .7); S.perfect(); } await v.wait(.55); this.slots = []; break; }
    this.open = false; this.rest(); return this.log.n ? this.log.ok / this.log.n : 1;
  }
  partner(p: Exclude<Partner, 'tur'> | null) { if (this.who) { const o = this.crowd.find(d => d.n === this.who!.n); if (o) o.k = Math.abs(o.k); } this.who = p ? { n: p, img: this.dolls[p], x: 722, y: GY + 2, k: p === 'lidka' ? 2 : 2.02, f: -1, ph: 0 } : null; this.whoMove = null; }
  /** Ula has both of his hands, and he has stopped saying no. */
  async spin() { const v = this.v, a = this.tur; this.partner('lidka'); v.shot(640, 1.14, 262, 0, 3); await v.wait(.4); void v.move(this.sava, -120, 1); await v.move(a, 336, 1.1); this.joy = 1; for (const m of ['l', 'r', 's', 'u'] as Step[]) { const t = this.nextBeat(); await this.until(t); this.pose(a, m); this.whoMove = { m: m, t: v.time }; } await this.until(this.nextBeat()); await v.wait(.12); this.pose(a, 'u'); await v.wait(this.beat * .3); this.hood(false); this.antlers = 1; this.sway(1); this.band = 0; this.joy = 0; v.stop = .16; v.shake = 9; S.hit(); buzz('heavy'); v.leaf(a.x + a.ox, GY - 300); v.shot(Math.min(700, 310 + v.W * .367), 1.36, 232, -.01, 2.6); await v.wait(1.6); }
  private nextBeat() { return this.t0 + Math.ceil(this.pulse + .3) * this.beat; }
  /** The antlers belong to the pose, so every pose needs them. */
  private sway(on: number) { const K = this.tur.keys; for (const k of ['idle', 'l', 'r', 'u', 's']) K[k] = K[k].map(([u, p]) => [u, { ...p, horns: on }] as Key); this.tur.loop('down', 9); this.tur.loop('idle', 3); }
  cover(on: boolean) { this.hood(on); this.antlers = on ? 0 : 1; this.sway(on ? 0 : 1); }
  /** Two people on a dark road. The lanterns are far behind them. */
  away() { this.road = true; this.crowd = []; this.partner(null); this.band = 2; this.t0 = this.v.time; this.sung = 0; this.beat *= 1.12; this.pair(); }
  /** Bidaro stands where a partner stands, and turns to face Izen. */
  pair() { this.partner(null); this.sava.ox = 0; this.tur.x = 716; this.tur.ox = 0; this.tur.dy = 0; this.tur.flip = true; this.rest(); }
  /** Half of the guests go home, and it gets darker. */
  thin() { this.crowd = this.crowd.filter((d, i) => i % 2 === 0 || d.n === 'bohdan' || d.n === 'elder' || d.n === 'zorka' || d.n === 'lidka'); this.few = true; }
  few = false;
  light(b: number) { this.band = b; this.t0 = this.v.time; this.sung = 0; this.joy = .7; }

  // ---- the picture
  private back() {
    const v = this.v, c = v.c, p = this.pulse, w = (x: number) => 40 + 46 * (1 - ((x - 600) / 760) ** 2); if (this.road) return; use(c);
    /* ropes of lanterns, from one tree to the next */ for (const [y0, sag, n, o] of [[34, 70, 13, 0], [66, 96, 11, .5]] as const) { const q: Pt[] = []; for (let i = 0; i <= 24; i++) { const u = i / 24; q.push([-160 + u * 1520, y0 + sag * Math.sin((u * 3 + o) % 1 * Math.PI)]); } line(q, 2.6, 0, 0); for (let i = 0; i < n; i++) { if (this.few && i % 2) continue; const u = (i + .5) / n, x = -160 + u * 1520, y = y0 + sag * Math.sin((u * 3 + o) % 1 * Math.PI), col = ['#f6cf62', '#e2703f', '#f3e3b8'][i % 3]; at(x, y, Math.sin(v.time * 1.3 + i) * .08, () => { shape([[-9, 5, 1], [9, 5, 1], [15, 20], [9, 37, 1], [-9, 37, 1], [-15, 20]], col, 2, () => { line([[-6, 6], [-9, 20], [-6, 36]], 1.1); line([[6, 6], [9, 20], [6, 36]], 1.1); dot(0, 22, 5.5, '#fffdf0'); }); shape([[-10, 0, 1], [10, 0, 1], [9, 6, 1], [-9, 6, 1]], '#8e2233', 1.4); }); } } void w;
    /* the table */ const ty = GY - 74; for (const [x, W] of [[-40, 300], [930, 330]] as const) { shape([[x, ty, 1], [x + W, ty, 1], [x + W + 5, ty + 58, 1], [x - 5, ty + 58, 1]], '#f3e3b8', 2.2, () => { for (let i = 0; i < W / 26; i++) { lozenge(x + 13 + i * 26, ty + 42, 9, 0, '#bf3423', '#f3e3b8'); } line([[x - 5, ty + 28], [x + W + 5, ty + 28]], 2, 0, 0, '#bf3423'); }); for (let i = 0; i < 5; i++) { const X = x + 34 + i * W / 5.4; if (i % 2) shape([[X - 17, ty + 2], [X - 14, ty - 14], [X, ty - 20], [X + 14, ty - 14], [X + 17, ty + 2]], '#b9722c', 1.8, () => { line([[X - 7, ty - 17], [X - 3, ty - 6]], 1.3); line([[X + 3, ty - 19], [X + 7, ty - 7]], 1.3); }); else shape([[X - 9, ty + 2, 1], [X - 12, ty - 14], [X - 5, ty - 25, 1], [X + 5, ty - 25, 1], [X + 12, ty - 14], [X + 9, ty + 2, 1]], '#2b6e73', 1.8); } }
    for (const d of this.crowd) if (d.n !== this.who?.n && !(d.n === 'elder')) this.doll(d, p); const e = this.crowd.find(d => d.n === 'elder'); if (e) { this.doll(e, p); this.fiddle(e, p); } if (this.who) this.lady(this.who);
  }
  private doll(d: Doll, p: number) { const q = (p + d.ph * .12) % 1, j = this.joy, y = this.band ? Math.abs(Math.sin(q * Math.PI)) * 15 * j : 0, r = this.band ? Math.sin((p + d.ph) * Math.PI) * .05 * j : 0; this.put(d, d.x, d.y - y, r, 1, 1); }
  private put(d: Doll, x: number, y: number, r: number, sx: number, sy: number) { const m = d.img; at(x, y, r, () => this.v.c.drawImage(m.cv, -m.ax, -m.ay, m.w, m.h), d.k * d.f * sx, d.k * sy); }
  private fiddle(d: Doll, p: number) { const b = this.band ? Math.sin(p * Math.PI * 2) * 17 : 0; at(d.x - 22, d.y - 150, -.5, () => { shape([[-30, 0], [-22, -13], [-9, -8], [4, -13], [14, 0], [4, 13], [-9, 8], [-22, 13]], '#a8522a', 2, () => { line([[-24, 0], [10, 0]], 1.4); }); shape([[-28, -3, 1], [-66, -2.5, 1], [-66, 2.5, 1], [-28, 3, 1]], '#3b2219', 1.4); line([[-8 + b * .3, -36 + b], [-8 + b * .3, 38 + b]], 3, 0, 0, '#f3e3b8'); }); }
  /** A partner is one drawing, moved like a paper doll. */
  private lady(d: Doll) { const v = this.v, w = this.whoMove, u = w ? Math.min(1, (v.time - w.t) / (this.beat * .92)) : 1, k = Math.sin(u * Math.PI), idle = this.band ? Math.abs(Math.sin(this.pulse * Math.PI)) * 4 : 0; let x = d.x, y = d.y - idle, r = 0, sx = 1, sy = 1; if (w && u < 1) { if (w.m === 'l') { x -= 44 * k; r = -.26 * k; } else if (w.m === 'r') { x += 44 * k; r = .26 * k; } else if (w.m === 'u') { y -= 74 * k; sy = 1 + .05 * k; sx = 1 - .04 * k; } else { sy = 1 - .15 * k; sx = 1 + .08 * k; } } const W = 46; line([[d.x - W, d.y + 1], [d.x, d.y + 4], [d.x + W, d.y + 1]], 5, .4, .4, '#0c1a26'); this.put(d, x, y, r, sx, sy); }
  /** The ribbon at the top: what was shown, and what you gave back. Only the shapes of the beats stay while it is your turn. */
  private front() {
    if (!this.slots.length) return; const v = this.v, c = v.c, n = this.slots.length, w = 84, g = 14, X = v.W / 2 - (n * w + (n - 1) * g) / 2, Y = 16; c.setTransform(v.U, 0, 0, v.U, 0, 0); use(c); const give = this.turn !== 'show', now = (v.time - this.start) / this.beat;
    shape([[X - 34, Y + 8, 1], [X + n * (w + g) - g + 34, Y + 8, 1], [X + n * (w + g) - g + 20, Y + w / 2, 1], [X + n * (w + g) - g + 34, Y + w - 8, 1], [X - 34, Y + w - 8, 1], [X - 20, Y + w / 2, 1]], give ? '#8e2233' : '#1f1613', 2.4);
    this.slots.forEach((s, i) => { const x = X + i * (w + g) + w / 2, y = Y + w / 2, lit = give && !s.res ? Math.max(0, 1 - Math.abs(now - s.at) * 2.2) : 0, k = give ? 1 + lit * .16 : s.shown ? 1 : .82, see = s.shown && (!give || !!s.res || this.diff === 0), wrong = s.res === 'off', m = give && this.leads === 'tur' && s.res ? FLIP[s.m] : s.m;
      at(x, y, 0, () => { const h = w / 2 - 3; shape([[-h, -h, 1], [h, -h, 1], [h, h, 1], [-h, h, 1]], wrong ? '#6b5a50' : lit > .5 ? '#fff6dc' : '#f3e3b8', 2.4); if (s.res === 'best') { for (const [a, b] of [[-h, -h], [h, -h], [h, h], [-h, h]]) lozenge(a * .8, b * .8, 7, 0, '#e3b04b', '#8e2233'); } if (see) glyph(m, wrong ? '#3b302b' : COL[m]); else if (s.shown) lozenge(0, 0, 9 + lit * 7, 0, INK, '#f3e3b8'); }, k); });
  }
}
/** A foot for the stamp, and an arrow for everything else. */
function glyph(m: Step, col: string) { if (m === 's') { shape([[-15, -25, 1], [6, -25, 1], [5, 0], [24, 8], [27, 21, 1], [-17, 21, 1]], col, 2.4, () => { line([[-16, -14], [6, -14]], 2.2, 0, 0, '#f3e3b8'); }); return; } at(0, 0, m === 'l' ? Math.PI : m === 'u' ? -Math.PI / 2 : 0, () => shape([[-26, -9, 1], [2, -9, 1], [0, -25, 1], [28, 0, 1], [0, 25, 1], [2, 9, 1], [-26, 9, 1], [-17, 0, 1]], col, 2.4)); }
