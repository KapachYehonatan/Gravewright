// The Collector: a courier once, who now waits at the foot of the rock with a crossbow and a lantern.
import { C2, Pt, use, shape, limb, line, folds, lozenge, dot, at, INK } from './pen'; import { Human, Img, Key, Look, Pose, SAVA } from './rig';
const K = 1.24, COAT: Look = { cloak: '#2f2a44', cloak2: '#1f1b30', tunic: '#6b5a73', trim: '#e3b04b', trim2: '#f7ecd2', trim3: '#2f2a44', boot: '#2b2024', boot2: '#3a2b30', skin: '#e6c39c', fur: '#8d8494', sleeve: '#4a4163', sleeve2: '#352e4a', k: K };
const none = { cv: null as unknown as CanvasImageSource, w: 0, h: 0, ax: 0, ay: 0 } as Img;
export class Collector extends Human {
  rage = 0; /** What Sava has pulled away from him: 1 the bolts, 2 the string as well, 3 the hood. */ lost = 0; /** A bolt lies in the groove. */ loaded = true; private hurt = false;
  constructor() { super(COAT, [none, none, none]); this.box = [-430, -470, 860, 520]; }
  tip(p: Pose): [Pt, Pt] { const q = (d: number): Pt => [-(p.gx + Math.cos(p.ga) * d) * K, (p.gy + Math.sin(p.ga) * d) * K]; return [q(70), q(126)]; }
  draw(c: C2, p: Pose, t: number) {
    this.hurt = p.face > 1.5; c.save(); c.scale(-K, K); super.draw(c, p, t); use(c); const a = (x: number, y: number): Pt => [p.hx + Math.cos(p.lean) * x - Math.sin(p.lean) * y, p.hy + Math.sin(p.lean) * x + Math.cos(p.lean) * y];
    const b = a(6, -58); at(b[0], b[1], p.lean, () => { shape([[-8, -9], [0, -12], [8, -9], [7, 5], [0, 12], [-7, 5]], '#e3b04b', 1.6); lozenge(0, -1, 5, 0, '#8e2233', '#e3b04b'); });
    if (this.lost < 1) { const q = a(-20, -6); at(q[0], q[1], p.lean + .3, () => { shape([[-9, -16, 1], [9, -16, 1], [7, 30, 1], [-7, 30, 1]], '#8a4a2a', 2, () => line([[-10, -6], [10, -6]], 5, 0, 0, '#e3b04b')); for (const x of [-5, 0, 5]) { line([[x, -14], [x * 1.4, -34]], 3.4, 0, 0); shape([[x * 1.4 - 4, -36, 1], [x * 1.4, -46, 1], [x * 1.4 + 4, -36, 1], [x * 1.3, -26, 1]], '#bf3423', 1.3); } }); }
    c.restore();
  }
  img() {
    if (this.lost < 3) { shape([[-32, 12, 1], [-46, -14], [-40, -54], [-16, -88], [14, -92], [38, -66], [40, -34], [30, 4, 1]], '#2f2a44', 2.6, () => { line([[-30, -4], [-34, -40], [-14, -74]], 1.6); line([[-20, 6], [-24, -34], [-4, -66]], 1.4); }); shape([[2, 0], [-6, -30], [6, -62], [28, -62], [37, -34], [28, 0]], '#120d1c', 2, () => { /* only as much of a face as he cannot hide */ shape([[-2, 6], [2, -16], [18, -22], [37, -18], [34, 4]], '#6d6f8a', 1.8); line([[4, -12], [18, -16], [36, -12]], 1.4); line([[4, -4], [18, -8], [34, -4]], 1.4); }); line([[-2, 4], [-9, -30], [4, -66], [28, -68]], 3.4, 0, 0, '#e3b04b'); if (this.rage) { dot(17, -34, 3, '#ffb52e'); dot(30, -35, 2.6, '#ffb52e'); } return; }
    shape([[-22, 4], [-27, -26], [-22, -58], [2, -72], [24, -62], [28, -40], [31, -28], [26, -20], [25, -6], [10, 6]], '#e6c39c', 2.3, () => { line([[4, -36], [10, -39], [15, -36]], 1.7); line([[20, -37], [25, -38]], 1.7); line([[24, -34], [31, -26], [24, -23]], 1.6); line(this.hurt ? [[13, -13], [19, -11], [24, -14]] : [[13, -11], [19, -14], [24, -12]], 1.8); for (let i = 0; i < 6; i++) line([[2 + i * 4, -4 + i % 2 * 2], [3 + i * 4, 1]], 1, 0, .5); });
    dot(11, -33, 2.6, INK); dot(23, -34, 2.3, INK); line([[-2, -44], [8, -48], [15, -44]], 2.4, .1, .3); shape([[-29, -16], [-36, -44], [-24, -72], [4, -84], [28, -70], [24, -56], [6, -62], [-6, -46], [-12, -22], [-20, -6]], '#4a3a3a', 2.2, () => { for (let i = 0; i < 5; i++) line([[4 - i * 4, -80 + i * 3], [-12 - i * 4, -56 + i * 6], [-20 - i, -24 + i * 3]], 1.2, .1, .3, i % 2 ? '#8d8494' : INK); }); shape([[-40, 18], [-54, -2], [-44, -18], [-24, -10], [-4, 8], [6, 16], [-14, 22]], '#2f2a44', 2.2);
  }
  /** A crossbow with a blade under the front of it, for those who come too close. */
  weapon(p: Pose) { if (this.L.bare) return; at(p.gx, p.gy, p.ga, () => {
    const s = this.lost > 1, back = this.loaded ? 6 : 58; shape([[72, 6, 1], [92, 8, 1], [126, 16, 1], [92, 20], [72, 14, 1]], '#d8dacf', 1.7);
    shape([[-66, -4, 1], [-40, -6], [96, -5, 1], [98, 5, 1], [-20, 6], [-40, 16], [-68, 14, 1]], '#8a4a2a', 2, () => { line([[-30, 0], [90, 0]], 1.3); for (let i = 0; i < 4; i++) lozenge(-52 + i * 9, 4, 5, 0, '#e3b04b', '#8e2233'); });
    if (this.loaded) { line([[8, -7], [104, -7]], 5, 0, 0); line([[8, -7], [104, -7]], 2.6, 0, 0, '#c79a5c'); shape([[100, -11, 1], [118, -7, 1], [100, -3, 1]], '#d8dacf', 1.4); shape([[2, -13, 1], [18, -7, 1], [2, -2, 1]], '#bf3423', 1.2); }
    limb([[60, -60], [84, -38], [92, 0], [84, 34], [60, 52]], [3, 5, 6.5, 5, 3], '#5d6470', 2); if (s) { line([[60, -60], [50, -40], [54, -22], [44, -8]], 2.4, .1, .4, '#f7ecd2'); line([[60, 52], [52, 66], [56, 80]], 2.4, .1, .4, '#f7ecd2'); } else { line([[60, -60], [back, -7], [60, 52]], 4, 0, 0); line([[60, -60], [back, -7], [60, 52]], 2, 0, 0, '#f7ecd2'); }
  }); }
}
const sb = SAVA.idle[0][1], s = (o: Pose): Pose => ({ ...sb, hy: -115, lean: .04, fx: 30, bx: -30, gx: 34, gy: -116, ga: .46, d1: -30, d2: 34, ...o });
export const RIDER: Record<string, Key[]> = { ...SAVA, idle: [[0, s({})], [1, s({ hy: -112, gy: -112, ga: .5 })]],
  /** Up to the shoulder, a breath, and then the kick of the string. */
  shoot: [[0, s({})], [1, s({ hx: -6, hy: -106, lean: .05, fx: 48, bx: -52, gx: 62, gy: -172, ga: .02, hd: .02, face: 1 })], [2, s({ hx: -16, hy: -106, lean: -.1, fx: 48, bx: -52, gx: 46, gy: -182, ga: -.2, face: 1 })], [3, s({ hx: -10, hy: -108, lean: -.02, fx: 48, bx: -52, gx: 52, gy: -160, ga: .1 })]],
  brace: [[0, s({ hy: -96, lean: .22, fx: 40, bx: -46, gx: 42, gy: -150, ga: -1.2, hd: .1 })], [1, s({ hy: -94, lean: .24, fx: 40, bx: -46, gx: 42, gy: -147, ga: -1.2, hd: .12 })]],
  reach: [[0, s({ hx: 14, hy: -94, lean: .4, fx: 80, bx: -64, gx: 84, gy: -152, ga: .04, hd: -.18, face: 1 })], [1, s({ hx: 18, hy: -90, lean: .44, fx: 80, bx: -64, gx: 92, gy: -146, ga: .06, hd: -.2, face: 1 })]],
  off: [[0, s({ hx: -18, hy: -100, lean: -.4, hd: -.3, fx: 44, fy: -10, bx: -56, gx: 22, gy: -100, ga: .9 })], [1, s({ hx: -10, hy: -94, lean: -.2, hd: .3, fx: 40, bx: -52, gx: 26, gy: -90, ga: 1 })]],
  roar: [[0, s({ hy: -112, lean: .1, hd: .2 })], [1, s({ hx: -4, hy: -108, lean: .02, fx: 44, bx: -48, gx: 60, gy: -176, ga: -.5, hd: -.06, face: 1 })], [2, s({})]],
  fall: [[0, s({ hx: -20, hy: -92, lean: -.5, hd: -.4, gx: 10, gy: -120, ga: .6, face: 2 })], [1, s({ hx: -24, hy: -26, lean: -1.2, hd: -.5, fx: 50, bx: -30, gx: 20, gy: -16, ga: .1, face: 2 })]],
  /** On one knee, with the bow laid across the snow. */
  kneel: [[0, s({})], [1, s({ hx: -8, hy: -58, lean: .34, hd: .4, fx: 40, bx: -56, gx: 44, gy: -30, ga: .1, d1: -16, d2: 14 })]] };
/** One bolt on its way. */
export function bolt(x: number, y: number, a: number) { at(x, y, a, () => { line([[60, 0], [190, 0]], 7, 0, .5, '#ffffff'); line([[60, 0], [130, 0]], 3, 0, .5, '#bf3423'); line([[-40, 0], [52, 0]], 9, 0, 0); line([[-40, 0], [52, 0]], 5, 0, 0, '#f0cf8a'); shape([[-40, -10, 1], [-66, 0, 1], [-40, 10, 1]], '#f3f1e6', 2); shape([[34, -4, 1], [58, -15, 1], [66, -13, 1], [56, 0, 1], [66, 13, 1], [58, 15, 1], [34, 4, 1]], '#bf3423', 2); }); }
