// Two fighters from the harvest fields: a scarecrow who learns by watching, and a reaper with three bodies and one shadow.
import { C2, Pt, use, shape, limb, line, folds, lozenge, dot, at, ik, lerp, mixP, INK } from './pen'; import { Chain, Human, Img, Key, Look, Pose, Rig, SAVA, TUR, FOE } from './rig';
const K = 1.28, COAT: Look = { cloak: '#35477a', cloak2: '#26345c', tunic: '#35477a', trim: '#e3b04b', trim2: '#f7ecd2', trim3: '#8e2233', boot: '#c9962f', boot2: '#d9a93c', skin: '#e0b448', fur: '#f0cf6a', sleeve: '#35477a', sleeve2: '#26345c', k: K };
const tuft = (x: number, y: number, a: number, n: number, l: number) => at(x, y, a, () => { for (let i = 0; i < n; i++) { const t = (i / (n - 1) - .5) * 1.5, L = l * (.75 + (i * 5 % 4) * .12), q: Pt[] = [[0, 0], [Math.cos(t) * L * .5, Math.sin(t) * L * .5], [Math.cos(t) * L, Math.sin(t) * L + 2]]; line(q, 4.2, .05, .3); line(q, 2.3, .05, .3, i % 2 ? '#f6d873' : '#d9a32c'); } });
const none = { cv: null as unknown as CanvasImageSource, w: 0, h: 0, ax: 0, ay: 0 } as Img;
/** The Extra Man. He is built like the people he watches, turned the other way round, so every attack he copies is the very one you made. */
export class Straw extends Human {
  rage = 0; private mood = 0;
  constructor() { super(COAT, [none, none, none]); this.box = [-430, -470, 860, 520]; }
  tip(p: Pose): [Pt, Pt] { const q = (d: number): Pt => [-(p.gx + Math.cos(p.ga) * d) * K, (p.gy + Math.sin(p.ga) * d) * K]; return [q(112), q(162)]; }
  draw(c: C2, p: Pose, t: number) { this.mood = p.face > .5 || this.rage ? 1 : 0; c.save(); c.scale(-K, K); super.draw(c, p, t); use(c); const a = (x: number, y: number): Pt => [p.hx + Math.cos(p.lean) * x - Math.sin(p.lean) * y, p.hy + Math.sin(p.lean) * x + Math.cos(p.lean) * y]; for (let i = 0; i < 4; i++) { const q = a(2, -22 - i * 16); dot(q[0], q[1], 4, INK); dot(q[0], q[1], 2.6, '#e3b04b'); } tuft(p.fx + 2, p.fy - 16, 1.2, 5, 17); tuft(p.bx + 2, p.by - 16, 1.5, 5, 17); c.restore(); }
  /** A sack with a face drawn on it by somebody in a hurry, under an army hat. */
  img() {
    tuft(0, -4, 1.7, 8, 24); shape([[-25, -10], [-30, -34], [-18, -62], [8, -66], [28, -46], [27, -14], [8, 2], [-12, 2]], '#dcc08a', 2.4, () => { folds([[-22, -58], [-26, -30], [-14, 2]], [[-6, -62], [-14, -30], [-4, 2]], 4, 1.1); line([[-28, -24], [0, -18], [28, -27]], 1.2); });
    const e = this.mood; dot(2, -34, e ? 6.4 : 5, INK); dot(20, -35, e ? 6 : 4.6, INK); if (this.rage) { dot(2, -34, 2.8, '#ffb52e'); dot(20, -35, 2.6, '#ffb52e'); } line(e ? [[-3, -13], [10, -20], [24, -14]] : [[-4, -18], [10, -12], [25, -20]], 2.6, .05, .05); for (let i = 0; i < 4; i++) line([[1 + i * 7, -22], [2 + i * 7, -10]], 1.7, 0, 0);
    shape([[-46, -50, 1], [0, -60], [44, -53, 1], [27, -64], [21, -92], [-18, -92], [-26, -64]], '#35477a', 2.4, () => { line([[-28, -66], [0, -72], [28, -68]], 7, 0, 0, '#e3b04b'); line([[-16, -90], [-22, -68]], 1.3); }); lozenge(4, -80, 7.5, 0, '#e3b04b', '#8e2233'); line([[-22, -76], [-34, -98], [-30, -116]], 4.6, .05, .4); line([[-22, -76], [-34, -98], [-30, -116]], 2.6, .05, .4, '#d9a32c');
  }
  /** A hay fork, held the way he has seen a spear held. */
  weapon(p: Pose) { at(p.gx, p.gy, p.ga, () => { shape([[-108, -3.4, 1], [104, -3, 1], [104, 3, 1], [-108, 3.4, 1]], '#a8703c', 1.8); for (const s of [-1, 0, 1]) { const q: Pt[] = [[102, 0], [112, s * 13], [130, s * 15], [162, s * 12]]; limb(q, [4.4, 4, 3.4, 1], '#d8dacf', 1.7); } shape([[94, -6, 1], [108, -7, 1], [108, 7, 1], [94, 6, 1]], '#8e2233', 1.5); shape([[60, 3, 1], [84, 3, 1], [80, 25, 1], [66, 21, 1]], '#fbf3dc', 1.4, () => { line([[65, 9], [78, 10]], 1); line([[66, 14], [77, 15]], 1); }); }); }
}
const sb = SAVA.idle[0][1], s = (o: Pose): Pose => ({ ...sb, ...o });
export const STRAW: Record<string, Key[]> = { ...SAVA, chop: TUR.chop, fell: TUR.chop, ram: TUR.ram,
  brace: [[0, s({ hy: -114, lean: 0, fx: 14, bx: -16, gx: 34, gy: -128, ga: -1.54, d1: -10, d2: 22, hd: -.02 })], [1, s({ hy: -113, lean: .02, fx: 14, bx: -16, gx: 34, gy: -126, ga: -1.54, d1: -10, d2: 22, hd: .02 })]],
  reach: [[0, s({ hx: 16, hy: -92, lean: .5, fx: 84, bx: -70, gx: 92, gy: -140, ga: -.06, hd: -.24, face: 1 })], [1, s({ hx: 20, hy: -88, lean: .54, fx: 84, bx: -70, gx: 104, gy: -134, ga: -.04, hd: -.26, face: 1 })]],
  off: [[0, s({ hx: -18, hy: -100, lean: -.42, hd: -.3, fx: 44, fy: -10, bx: -56, gx: 22, gy: -96, ga: .7 })], [1, s({ hx: -10, hy: -94, lean: -.2, hd: .3, fx: 40, bx: -52, gx: 26, gy: -84, ga: .86 })]],
  /** The salute, a little too fast. */
  roar: [[0, s({ hy: -58, lean: .7, hd: .5, gx: 40, gy: -60, ga: .2 })], [1, s({ hy: -118, lean: -.06, fx: 12, bx: -14, gx: 30, gy: -190, ga: -1.5, d1: -16, d2: 16, hd: -.08 })], [2, s({ hy: -112, lean: .02, fx: 14, bx: -16, gx: 34, gy: -150, ga: -1.54, d1: -10, d2: 22 })]],
  fall: [[0, s({ hx: -20, hy: -92, lean: -.5, hd: -.4, gx: 10, gy: -120, ga: .6 })], [1, s({ hx: -24, hy: -26, lean: -1.2, hd: -.5, fx: 50, bx: -30, gx: 20, gy: -20, ga: .1 })]] };
/** Mistress Thirst. Linen, wheat and heat, and a sickle. She moves like the dead lord, but she weighs nothing. */
export class Noon implements Rig {
  /** One of the harvesters who would not look at her. */ away = false;
  chains = [new Chain(6, 22, 20, 26), new Chain(6, 20, 16, 34), new Chain(6, 21, 24, 18), new Chain(4, 24, 40, 16), new Chain(4, 24, 40, 18)]; rage = 0; box: [number, number, number, number] = [-420, -560, 780, 600];
  private neck(p: Pose): Pt { return this.T(p, 2, -34); }
  private T(p: Pose, x: number, y: number): Pt { return [p.cx + Math.cos(p.lean) * x - Math.sin(p.lean) * y, p.cy + 14 + Math.sin(p.lean) * x + Math.cos(p.lean) * y]; }
  anchor(p: Pose): Pt[] { const [x, y] = this.neck(p); return [[x + 16, y - 52], [x + 20, y - 40], [x + 12, y - 30], mixP([p.cx, p.cy], [p.ax, p.ay], .5), mixP([p.cx, p.cy], [p.bx, p.by], .5)]; }
  tip(p: Pose): [Pt, Pt] { const q = (x: number, y: number): Pt => [p.ax + Math.cos(p.aa) * x - Math.sin(p.aa) * y, p.ay + Math.sin(p.aa) * x + Math.cos(p.aa) * y]; return [q(34, 12), q(96, 34)]; }
  draw(c: C2, p: Pose, t: number) {
    use(c); const linen = this.rage ? '#fff8e2' : '#fdf3da', red = '#bf3423', skin = this.rage ? '#ffe7a0' : '#f2cf92', ch = this.chains.map(k => k.p), T = (x: number, y: number) => this.T(p, x, y), hair = '#efc04a';
    const arm = (a: Pt, hx: number, hy: number, b: number, rag: Pt[]) => { const e = ik(a, [hx, hy], 98, 98, b); limb([mixP(a, e, .5), e, mixP(e, [hx, hy], .5), [hx, hy]], [8, 8, 6.5, 6], skin, 2); shape([[hx - 9, hy - 7], [hx + 7, hy - 9], [hx + 10, hy + 4], [hx, hy + 10], [hx - 10, hy + 5]], skin, 1.7); limb([a, mixP(a, e, .5), mixP(a, e, .96)], [17, 17, 20], linen, 2.1, () => { line([mixP(a, e, .2), mixP(a, e, .85)], 1.2); }); shape([mixP(a, e, .5), [...rag[3], 1] as unknown as Pt, [rag[2][0] + 17, rag[2][1] + 3, 1], mixP(e, a, .02)], linen, 1.9, () => folds(rag.slice(0, 3), rag.slice(0, 3).map(q => [q[0] + 14, q[1]] as unknown as Pt), 3, 1.1)); };
    // hair behind, three heavy locks of wheat
    for (const i of [0, 2, 1]) { const q = ch[i]; limb(q, [12, 17, 16, 15, 10, 2], i === 1 ? '#d9a32c' : hair, 2.1, () => { for (const d of [-6, 0, 6]) line(q.map(z => [z[0] + d, z[1]] as unknown as Pt), 1.1); }); }
    // a dress that does not reach the ground
    const n = 9, H = Array.from({ length: n }, (_, i): Pt => { const u = i / (n - 1); return [p.x - 62 + u * 146 + (p.cx + 22) * .16 + Math.sin(t * 1.6 + u * 4) * 7, (i % 2 ? -34 : -8 - (i % 4) * 5) + Math.sin(t * 2.1 + i) * 4, i % 2 ? 0 : 1]; }), m: Pt = [lerp(p.cx, p.x, .5), lerp(p.cy, 0, .46)];
    shape([T(-24, -16), T(-22, 30), [m[0] - 38, m[1]], ...H, [m[0] + 46, m[1]], T(24, 30), T(26, -16), T(0, -26)], linen, 2.7, () => { folds([T(-20, 10), [m[0] - 32, m[1]], H[0]], [T(22, 10), [m[0] + 40, m[1]], H[8]], 10, 1.4); const up = H.map(q => [q[0], q[1] - 30] as unknown as Pt); line(up.map(q => [q[0], q[1] - 3] as unknown as Pt), 11, 0, 0, red); for (let i = 0; i < 8; i++) { const q = mixP(up[i], up[i + 1], .5); lozenge(q[0], q[1] - 3, 7, 0, '#f6cf62', red); } if (this.away) return folds([T(-6, -20), T(-4, 28)], [T(8, -20), T(6, 28)], 3, 1.2); limb([T(0, -24), T(0, 28)], [11, 11], red, 1.4); for (let i = 0; i < 4; i++) { const q = T(0, -16 + i * 13); lozenge(q[0], q[1], 7, p.lean, '#f6cf62', red); } });
    limb([T(-25, 30), T(0, 35), T(26, 30)], [6, 7, 6], red, 1.8);
    if (this.away) for (const q of [-1, 1]) { limb([T(0, 34), T(q * 9, 56), T(q * 13, 88)], [5, 7, 8], red, 1.5); shape([T(0, 33), T(q * 13, 20), T(q * 24, 28), T(q * 13, 40)], red, 1.5); }
    arm(T(24, -10), p.bx, p.by, -1, ch[4]); arm(T(-24, -10), p.ax, p.ay, 1, ch[3]);
    at(p.ax, p.ay, p.aa, () => { shape([[-16, -4, 1], [24, -4, 1], [24, 4, 1], [-16, 4, 1]], '#8a5a33', 1.7); shape([[20, -5, 1], [48, -26], [84, -20], [104, 8], [98, 42, 1], [90, 14], [74, -4], [50, -8], [27, 5, 1]], '#eef0e6', 2.3, () => { line([[30, -4], [54, -18], [82, -10], [97, 20]], 1.4); for (let i = 0; i < 6; i++) line([[46 + i * 8, -9 + i * i * .8], [48 + i * 8, -14 + i * i * .9]], 1); }); });
    const k = this.neck(p), a = p.lean * .3 + p.hd; limb([T(0, -18), k, [k[0], k[1] - 10]], [10, 9, 9], skin, 1.8);
    at(k[0], k[1], a, () => { shape([[-20, -14], [-25, -36], [-17, -58], [2, -64], [20, -56], [24, -34], [16, -12], [0, -1]], skin, 2.3, () => folds([[14, -58], [20, -34], [10, -4]], [[25, -58], [28, -34], [20, -4]], 4, 1));
      if (this.away) { shape([[-27, -30, 1], [-26, -52], [0, -66], [27, -52], [29, -28, 1], [22, -8], [12, 6], [-2, 9], [-14, 4], [-23, -10]], hair, 2.1, () => folds([[-24, -34], [-12, -20], [-3, 8]], [[27, -32], [14, -18], [2, 8]], 6, 1)); }
      else { if (this.rage) for (const x of [-12, 5]) { shape([[x - 6, -34], [x, -39], [x + 7, -34], [x, -29]], '#fffdf0', 1.6); dot(x, -34, 2, INK); } else for (const x of [-12, 5]) { line([[x - 6, -34], [x, -30], [x + 7, -34]], 2.3, .1, .1); }
      const j = Math.max(0, p.jaw); if (j > .25) shape([[-9, -16], [-3, -19], [4, -16], [2, -9 + j * 3], [-5, -9 + j * 3]], '#5a1a1a', 1.5); else line([[-8, -15], [-3, -13.5], [4, -15.5]], 2, .1, .1); }
      shape([[-26, -30, 1], [-24, -52], [-8, -58], [6, -52], [22, -56], [28, -28, 1], [31, -56], [14, -74], [-12, -73], [-30, -54]], hair, 2.1, () => folds([[-26, -34], [-20, -58], [0, -72]], [[28, -34], [24, -58], [4, -72]], 6, 1));
      for (let i = 0; i < 9; i++) { const u = i / 8 - .5; at(u * 48 + 1, -65 + Math.abs(u) * 18, u * 1.15 + Math.sin(t * 1.5 + i) * .03, () => { const h = 44 - Math.abs(u) * 16; line([[0, 4], [1, -h * .5], [0, -h]], 4, 0, .1); line([[0, 4], [1, -h * .5], [0, -h]], 2.2, 0, .1, '#d9a32c'); for (let q = 0; q < 4; q++) for (const s of [-1, 1]) lozenge(s * 4, -h + 2 + q * 6.5, 5.6, s * .5, '#a8741a', '#f6d873'); }); }
      line([[-28, -54], [0, -66], [28, -55]], 7, 0, 0); line([[-28, -54], [0, -66], [28, -55]], 4.4, 0, 0, red); });
  }
}
export { FOE as NOON };
