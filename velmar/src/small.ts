// The small creatures of the road: forgotten things that have taken the shape of an animal. None of them has a human face.
// The same figures are used in battle and, drawn smaller with a thicker pen, on the map.
import { C2, Pt, use, shape, limb, line, lozenge, dot, at, ik, lerp, mixP, INK } from './pen'; import { Chain, Key, Pose, Rig } from './rig';
type Box = [number, number, number, number];
/** How much thicker the pen is than in battle. */ let W = 1;
const rot = (o: Pt, a: number, x: number, y: number): Pt => [o[0] + Math.cos(a) * x - Math.sin(a) * y, o[1] + Math.sin(a) * x + Math.cos(a) * y];
abstract class Small implements Rig {
  chains: Chain[] = []; rage = 0; /** Pen weight. */ pen = 1; abstract box: Box;
  anchor(_: Pose): Pt[] { return []; } abstract tip(p: Pose): [Pt, Pt]; abstract body(p: Pose, t: number): void;
  draw(c: C2, p: Pose, t: number) { use(c); W = this.pen; this.body(p, t); W = 1; }
}
const s2 = (p: Pt[], f: string, w = 2, i?: () => void) => shape(p, f, w * W, i), l2 = (p: Pt[], w = 1.4, col = INK, a = .15, b = .3) => line(p, w * (col === INK ? W : 1), a, b, col), m2 = (p: Pt[], ws: number[], f: string, w = 2, i?: () => void) => limb(p, ws, f, w * W, i);

// ---- Stubblehares: hares of cut straw, bound with red cord. They stand up and box.
const STRAW = '#e6bb4c', STRAW2 = '#f6d873', STRAW3 = '#b97f22', CORD = '#bf3423';
const hb: Pose = { hx: 22, hy: -44, cx: -4, cy: -100, nx: -20, ny: -140, e: -1.3, fx: -2, fy: 0, bx: 44, by: 0, gx: -44, gy: -96, kx: -30, ky: -84 }, H = (o: Pose): Pose => ({ ...hb, ...o });
export const HARE: Record<string, Key[]> = {
  idle: [[0, hb], [1, H({ cy: -95, ny: -134, e: -1.42, gx: -46, gy: -88, kx: -28, ky: -92 })]],
  run: [[0, H({ hx: 34, hy: -46, cx: -34, cy: -58, nx: -66, ny: -82, e: -.35, fx: 66, fy: -14, bx: 78, by: -6, gx: -84, gy: -16, kx: -72, ky: -8 })], [1, H({ hx: 24, hy: -64, cx: -30, cy: -62, nx: -60, ny: -92, e: -.7, fx: -20, fy: -6, bx: -4, by: 0, gx: 10, gy: -18, kx: 22, ky: -10 })]],
  brace: [[0, H({ hx: 24, hy: -32, cx: -10, cy: -54, nx: -34, ny: -72, e: -.18, gx: -40, gy: -6, kx: -26, ky: -2 })], [1, H({ hx: 24, hy: -30, cx: -10, cy: -50, nx: -34, ny: -66, e: -.12, gx: -40, gy: -6, kx: -26, ky: -2 })]],
  reach: [[0, H({ hx: 10, cx: -34, cy: -96, nx: -58, ny: -130, e: -.9, gx: -92, gy: -108, kx: -84, ky: -84 })], [1, H({ hx: 8, cx: -38, cy: -92, nx: -62, ny: -124, e: -.8, gx: -96, gy: -92, kx: -88, ky: -106 })]],
  off: [[0, H({ hx: 16, cx: 24, cy: -92, nx: 34, ny: -128, e: -.2, fx: 6, bx: 58, gx: -6, gy: -126, kx: 44, ky: -70 })], [1, H({ hx: 18, cx: 14, cy: -88, nx: 16, ny: -126, e: -2.4, fx: 6, bx: 58, gx: -14, gy: -104, kx: 34, ky: -62 })]],
  // one straight punch
  claw: [[0, hb], [1, H({ hx: 34, hy: -40, cx: 26, cy: -94, nx: 20, ny: -134, e: -1, gx: 30, gy: -112, kx: -14, ky: -104 })], [1.5, H({ hx: 14, hy: -52, cx: -20, cy: -108, nx: -40, ny: -144, e: -.8, gx: -28, gy: -124, kx: -40, ky: -100 })], [2, H({ hx: -26, hy: -52, cx: -76, cy: -108, nx: -98, ny: -144, e: -.4, fx: -70, bx: 12, gx: -156, gy: -140, kx: -78, ky: -100 })], [3, H({ hx: -22, cx: -62, cy: -100, nx: -84, ny: -136, e: -.7, fx: -64, bx: 12, gx: -112, gy: -112, kx: -70, ky: -92 })]],
  // round, and out with both hind feet
  sweep: [[0, hb], [1, H({ hx: 30, hy: -34, cx: 4, cy: -48, nx: -14, ny: -70, e: -.2, gx: -14, gy: -6, kx: 0, ky: -2 })], [1.5, H({ hx: -16, hy: -84, cx: 24, cy: -60, nx: 48, ny: -60, e: .5, fx: -30, fy: -50, bx: -22, by: -44, gx: 44, gy: -10, kx: 54, ky: -4 })], [2, H({ hx: -66, hy: -116, cx: -10, cy: -78, nx: 18, ny: -72, e: .7, fx: -150, fy: -146, bx: -144, by: -124, gx: 14, gy: -8, kx: 26, ky: -2 })], [3, H({ hx: -40, hy: -76, cx: 4, cy: -64, nx: 26, ny: -66, e: .4, fx: -80, fy: -50, bx: -72, by: -36, gx: 24, gy: -8, kx: 34, ky: -2 })]],
  hit: [[0, H({ hx: 34, cx: 40, cy: -94, nx: 56, ny: -124, e: -.3, gx: 0, gy: -134, kx: 14, ky: -120 })], [1, H({ hx: 26, cx: 14, cy: -92, nx: 10, ny: -128, e: -.8 })], [2, hb]],
  roar: [[0, H({ cy: -60, ny: -74, cx: -14, nx: -34, e: -.3 })], [1, H({ hy: -60, cy: -122, ny: -164, e: -1.6, gx: -40, gy: -150, kx: -14, ky: -146 })], [2, hb]],
  fall: [[0, H({ cx: 26, cy: -80, nx: 44, ny: -104, e: -.2 })], [1, H({ hx: 26, hy: -18, cx: 60, cy: -20, nx: 94, ny: -20, e: .1, fx: -16, fy: -14, bx: -6, gx: 90, gy: -4, kx: 74, ky: -2 })]] };
export class Hare extends Small {
  box: Box = [-190, -250, 340, 275]; tip(p: Pose): [Pt, Pt] { const k = p.fy < -100; return k ? [[p.fx + 26, p.fy + 8], [p.fx - 12, p.fy - 4]] : [[p.gx + 26, p.gy], [p.gx - 12, p.gy]]; }
  body(p: Pose, t: number) {
    const h: Pt = [p.hx, p.hy], ch: Pt = [p.cx, p.cy], n: Pt = [p.nx, p.ny], ear = (d: number, col: string) => { const a = p.e + d + Math.sin(t * 2.3 + d * 9) * .05, b: Pt = rot(n, 0, 8, -10), q: Pt[] = [b, rot(b, a, 34, 3), rot(b, a, 76, -2 + d * 16)]; m2(q, [7, 12, 3], col, 2, () => { l2([b, q[1], q[2]], 1.2); }); for (const k of [-6, 0, 6]) l2([rot(b, a, 66, k * .5), rot(b, a, 88 - Math.abs(k), k * 1.5)], 2.6, STRAW3, 0, .5); };
    const paw = (x: number, y: number, s: Pt, dark: boolean) => { const e = ik(s, [x, y], 32, 34, x < s[0] ? 1 : -1); m2([s, e, [x, y]], [9, 7, 8], dark ? STRAW3 : STRAW, 1.9); s2([[s[0] - 11, s[1] + 2], [s[0] - 2, s[1] - 11], [s[0] + 10, s[1] - 4], [s[0] + 8, s[1] + 9], [s[0] - 4, s[1] + 12]], dark ? STRAW3 : STRAW, 1.7); at(x, y, 0, () => s2([[-9, -6], [2, -9], [9, -2], [6, 7], [-6, 8]], dark ? STRAW3 : STRAW2, 1.7)); };
    const leg = (x: number, y: number, dark: boolean) => { const k = ik(h, [x + 12, y - 8], 38, 40, 1); m2([h, k, [x + 12, y - 8]], [20, 13, 7], dark ? STRAW3 : STRAW, 2, dark ? undefined : () => l2([h, k], 1.2)); { const a = Math.atan2(k[1] - h[1], k[0] - h[0]), q = (u: number, v: number) => rot(h, a, u, v); s2([q(-22, 0), q(-12, -21), q(12, -20), q(34, -9), q(34, 9), q(12, 20), q(-12, 21)], dark ? STRAW3 : STRAW, 2, dark ? undefined : () => { for (const d of [-9, 0, 9]) l2([q(-14, d), q(8, d * 1.1), q(32, d * .5)], 1.1, d ? STRAW3 : INK); }); } s2([[x - 20, y - 5], [x - 6, y - 12], [x + 18, y - 13], [x + 20, y], [x - 16, y + 1]], dark ? STRAW3 : STRAW2, 1.9); };
    leg(p.bx, p.by, true); paw(p.kx, p.ky, rot(ch, 0, 2, 8), true); ear(.26, STRAW3);
    // a tail that is only the end of the sheaf
    for (let i = 0; i < 6; i++) { const a = .1 + i * .22 - .5; l2([rot(h, 0, 16, -2), rot(h, a, 48 - (i % 2) * 8, 0)], 4.4, INK, 0, .4); l2([rot(h, 0, 16, -2), rot(h, a, 47 - (i % 2) * 8, 0)], 2.4, i % 2 ? STRAW2 : STRAW, 0, .4); }
    const mid = mixP(h, ch, .5); m2([h, mid, ch], [30, 24, 23], STRAW, 2.4, () => { const a = Math.atan2(ch[1] - h[1], ch[0] - h[0]) + 1.571; for (const d of [-20, -12, -4, 4, 12, 20]) l2([rot(h, a, d * 1.2, 0), rot(mid, a, d * .8, 0), rot(ch, a, d, 0)], 1.2, d % 8 ? INK : STRAW3); });
    { const a = Math.atan2(ch[1] - h[1], ch[0] - h[0]) + 1.571; m2([rot(mid, a, -25, 2), rot(mid, a, 0, 5), rot(mid, a, 25, 2)], [4.6, 5, 4.6], CORD, 1.5); m2([rot(mid, a, -20, 4), rot(mid, a, -30, 16), rot(mid, a, -26, 30)], [2.6, 2.4, 1], CORD, 1.1); }
    leg(p.fx, p.fy, false); m2([ch, mixP(ch, n, .6), n], [17, 13, 13], STRAW, 2); { const a = Math.atan2(n[1] - ch[1], n[0] - ch[0]) + 1.571, q = mixP(ch, n, .42); m2([rot(q, a, -14, 0), rot(q, a, 14, 0)], [3.6, 3.6], CORD, 1.3); }
    ear(-.12, STRAW); s2([[n[0] + 18, n[1] + 1], [n[0] + 10, n[1] - 15], [n[0] - 8, n[1] - 15], [n[0] - 28, n[1] + 1], [n[0] - 27, n[1] + 9], [n[0] - 6, n[1] + 14], [n[0] + 13, n[1] + 12]], STRAW2, 2.1, () => { l2([[n[0] + 14, n[1] - 8], [n[0] - 4, n[1] - 3], [n[0] - 26, n[1] + 4]], 1.1); l2([[n[0] + 14, n[1] + 6], [n[0] - 6, n[1] + 5], [n[0] - 24, n[1] + 7]], 1.1); });
    dot(n[0] - 5, n[1] - 5, 3.9 * Math.min(W, 1.4), INK); dot(n[0] - 6.4, n[1] - 6.2, 1.2, '#f7ecd2'); for (const k of [-1, 1]) l2([[n[0] - 24, n[1] + 6], [n[0] - 42, n[1] + 4 + k * 7]], 1.8, STRAW3, 0, .5); paw(p.gx, p.gy, rot(ch, 0, -8, 6), false);
  }
}
// ---- Boardback: a beetle under the name boards of somebody nobody remembers
const bb: Pose = { x: 0, y: 0, a: 0, h: 0, open: 0, w: 0, shut: 0 }, B = (o: Pose): Pose => ({ ...bb, ...o });
export const BOARD: Record<string, Key[]> = {
  idle: [[0, bb], [1, B({ y: -4, h: .3, w: .5 })]], run: [[0, B({ w: -1 })], [1, B({ w: 1, y: -3 })]],
  brace: [[0, B({ shut: 1, y: 9 })], [1, B({ shut: 1, y: 7 })]], reach: [[0, B({ h: 1, x: -16, a: -.05 })], [1, B({ h: 1.2, x: -22, a: -.07, w: 1 })]],
  off: [[0, B({ a: .13, x: 10, h: .5, w: 1 })], [1, B({ a: .19, x: 14, h: .8, w: -1 })]],
  claw: [[0, bb], [1, B({ a: .5, x: 46, h: .8, w: 1 })], [1.5, B({ a: .56, x: 6, h: 1, w: -1 })], [2, B({ a: -.1, x: -74, h: 1.3, y: 4 })], [3, B({ a: 0, x: -70, h: .7, y: 6 })]],
  sweep: [[0, bb], [1, B({ x: 66, a: -.06, shut: .8, w: 1 })], [1.5, B({ x: 20, a: -.12, h: .3, w: -1 })], [2, B({ x: -96, a: -.12, h: 1, w: 1 })], [3, B({ x: -84, a: 0, h: .6 })]],
  gore: [[0, bb], [1, B({ x: 90, a: .1, shut: 1, w: 1 })], [2, B({ x: -110, a: -.1, h: .6, shut: .4, w: -1 })], [3, B({ x: -96, h: .5 })]],
  hit: [[0, B({ x: 14, a: .1, shut: .6 })], [1, B({ x: 6, a: .03, h: .2 })], [2, bb]], roar: [[0, B({ shut: 1, y: 8 })], [1, B({ a: .3, h: 1.2, x: 10 })], [2, bb]],
  fall: [[0, B({ a: .2, h: .5 })], [1, B({ y: 22, h: 0, shut: 1 })]] };
/** The name that is painted on its shell, one letter on each board, and the order in which they were nailed on. */
export const NAME5 = 'JONAS', MIXED = [3, 0, 4, 2, 1];
export class Board extends Small {
  box: Box = [-240, -260, 460, 290]; /** 0 shut, 1 the boards stand open. */ open = 0; /** How many letters have been struck. */ lit = 0; tip(p: Pose): [Pt, Pt] { const o: Pt = [p.x + 80, -30]; return [rot(o, p.a, -196, 4), rot(o, p.a, -236, -8)]; }
  /** The middle of each board, for the finger. */
  spots(p: Pose): Pt[] { return [0, 1, 2, 3, 4].map(i => { const x = -72 + i * 36; return rot([p.x + 80, p.y - 24], p.a, x - 80, -74 * Math.sqrt(1 - (x / 124) ** 2) + 2); }); }
  body(p: Pose, t: number) {
    at(p.x + 80, p.y - 24, p.a, () => { at(-80, 0, 0, () => {
      const h = Math.max(0, p.h) * (1 - p.shut), o = this.open; // six legs of kindling
      for (const [i, x] of [-60, 8, 70].entries()) for (const f of [0, 1]) { const k = Math.sin(t * 2 + i * 2 + f * 3) * 2 + (i % 2 ? 1 : -1) * p.w * 7 * (f ? 1 : -1), X = x - 16 + f * 12, sh = 1 - p.shut * .5, fy = 24 - p.y - Math.sin(p.a) * (x - 80); m2([[X, -8], [X - 24 * sh, -14 * sh], [X - 30 * sh + k, fy]], [7, 5.4, 3.4], f ? '#8a5a33' : '#5a3524', 1.8); }
      // the head: an iron kettle lid, two bent nails, and pincers
      const hx = -104 - h * 26 + p.shut * 34, hy = -30 + h * 2; for (const d of [-1, 1]) { const q: Pt[] = [[hx - 10, hy - 18], [hx - 30, hy - 44 + d * 7], [hx - 52 - d * 6, hy - 46 + d * 12 + Math.sin(t * 2.4 + d) * 3]]; l2(q, 6, INK, 0, .1); l2(q, 2.8, '#8d9aa0', 0, .1); dot(q[2][0], q[2][1], 5 * Math.min(W, 1.4), INK); dot(q[2][0], q[2][1], 3, '#8d9aa0'); }
      for (const d of [1, -1]) m2([[hx - 14, hy + 8 * d + 6], [hx - 40, hy + 13 * d + 6], [hx - 58, hy + 3 * d + 6 + Math.sin(t * 3) * 2 * d]], [6.5, 6, 1.4], d > 0 ? '#59666c' : '#8d9aa0', 1.8);
      s2([[hx + 40, hy + 26], [hx + 34, hy - 22], [hx + 4, hy - 32], [hx - 22, hy - 16], [hx - 26, hy + 12], [hx - 8, hy + 28]], '#46525a', 2.3, () => { l2([[hx - 18, hy - 12], [hx + 6, hy - 22], [hx + 30, hy - 18]], 2.6, '#7d8b92'); }); dot(hx - 6, hy - 4, 6.4 * Math.min(W, 1.3), INK); dot(hx - 6, hy - 4, 3.4, '#f6cf62');
      // what is under the boards: a nest of wood shavings, and somebody\u2019s cap
      s2([[-116, -2, 1], [-104, -50], [-60, -92], [0, -106], [62, -92], [106, -50], [118, -2, 1]], '#4a2a1e', 2.6, () => { for (let i = 0; i < 16; i++) l2([[-100 + i * 13, 0], [-92 + i * 12, -46 - (i * 7 % 5) * 7], [-104 + i * 14, -84]], 2.2, i % 2 ? '#c79a5c' : '#8a5a33'); });
      if (o > .2) { at(-4, -70 - o * 22, .06, () => { s2([[-30, 8, 1], [-26, -14], [-2, -24], [24, -14], [32, 8, 1]], '#2b6e73', 2, () => l2([[-30, 1], [0, -4], [32, 1]], 4, '#e3b04b', 0, 0)); }); }
      // five boards, red once
      for (const i of [0, 4, 1, 3, 2]) { const x = -72 + i * 36, H = 118 * Math.sqrt(1 - (x / 124) ** 2) + 10, d = (i - 2), on = this.lit > MIXED[i]; at(x, 0, d * (.09 + o * .34), () => { at(0, -o * 24, 0, () => {
        s2([[-20, 2, 1], [-20.5, -H * .55], [-18 + d * 2, -H + 6, 1], [2 + d * 2, -H - 7, 1], [20 + d * 2, -H + 5, 1], [20.5, -H * .5], [20, 3, 1]], on ? '#e0543a' : i % 2 ? '#a8322a' : '#bf3a2c', 2.3, () => { for (const q of [-12, -3, 9]) l2([[q, 0], [q + 2, -H * .5], [q - 1, -H]], 1.1, '#7a1e1c'); l2([[-22, -13], [22, -14]], 3, '#f7ecd2', 0, 0); }); for (const y of [-7, -H + 13]) dot(d * (y < -20 ? 2 : 0), y, 2.7, INK);
        const n = MIXED[i], c = NAME5[n]; at(d * .8, -H * .5, 0, () => letter(c, n ? 15 : 21, on ? '#ffe9a0' : '#f7ecd2')); }); }); } }); });
  }
}
/** Brushed capitals, only the ones that are needed. */
const GLYPH: Record<string, Pt[][]> = { J: [[[.35, -1], [.35, .6], [0, 1], [-.5, .55]], [[-.3, -1], [.75, -1]]], O: [[[0, -1], [-.65, -.2], [-.45, .85], [.25, .95], [.68, .1], [.4, -.85], [-.05, -1]]], N: [[[-.55, 1], [-.55, -1]], [[-.55, -.95], [.55, .95]], [[.55, 1], [.55, -1]]], A: [[[-.7, 1], [0, -1]], [[0, -1], [.7, 1]], [[-.42, .3], [.42, .3]]], S: [[[.6, -.7], [0, -1], [-.55, -.55], [.05, 0], [.6, .5], [0, 1], [-.65, .7]]] };
const letter = (c: string, r: number, col: string) => { for (const [w, k] of [[r * .52, INK], [r * .3, col]] as [number, string][]) for (const q of GLYPH[c]) line(q.map(([x, y]) => [x * r * .8, y * r] as Pt), w, 0, 0, k); };

// ---- Pocket Jay: torn coat pockets, two brass buttons, and other people\u2019s things
const jb: Pose = { x: 0, y: -148, a: 0, w: -.5, h: 0, l: 0 }, J = (o: Pose): Pose => ({ ...jb, ...o });
export const JAY: Record<string, Key[]> = {
  idle: [[0, J({ w: -.95 })], [1, J({ y: -136, w: .75 })]], run: [[0, J({ a: -.12, w: -1 })], [1, J({ a: -.12, y: -138, w: .8 })]],
  brace: [[0, J({ a: .26, w: .95, y: -140, h: -.55 })], [1, J({ a: .26, w: .8, y: -134, h: -.5 })]], reach: [[0, J({ x: -24, a: -.3, w: -.9, h: -.2, l: 1 })], [1, J({ x: -30, y: -136, a: -.34, w: .5, h: -.2, l: 1 })]],
  off: [[0, J({ x: 20, y: -120, a: .3, w: -.9, h: .6, l: 1 })], [1, J({ x: 10, y: -96, a: -.2, w: .3, h: .7, l: 1 })]],
  claw: [[0, jb], [1, J({ x: 62, y: -232, a: .3, w: -1, h: .2 })], [1.5, J({ x: 4, y: -224, a: -.36, w: -1.1, h: 0 })], [2, J({ x: -104, y: -142, a: -.5, w: -.75, h: .24, l: 1 })], [3, J({ x: -84, y: -150, a: -.1, w: .5, l: 1 })]],
  sweep: [[0, jb], [1, J({ x: 44, y: -120, a: .26, w: .9, h: -.1 })], [1.5, J({ x: -20, y: -158, a: .4, w: -.8, l: 1 })], [2, J({ x: -92, y: -166, a: .5, w: .9, l: 1.3 })], [3, J({ x: -70, y: -160, a: .2, w: -.4, l: 1 })]],
  hit: [[0, J({ x: 30, y: -156, a: .7, w: -1, h: .5, l: 1 })], [1, J({ x: 16, y: -132, a: .3, w: .7, h: .2, l: 1 })], [2, jb]], roar: [[0, J({ y: -120, w: 1, h: .4 })], [1, J({ y: -186, w: -1.1, h: -.4, a: .2 })], [2, jb]],
  fall: [[0, J({ x: 20, a: .6, w: -1, h: .5, l: 1 })], [1, J({ x: 30, y: -40, a: .5, w: .25, h: .5, l: 1 })]] };
export class Jay extends Small {
  box: Box = [-240, -360, 460, 385]; /** Something in its beak: 1 a button from the cloak, 2 something from the satchel. */ loot = 0; /** Sitting on a post, on the map. */ sit = false; tip(p: Pose): [Pt, Pt] { const o: Pt = [p.x, p.y]; return [rot(o, p.a, -66, -10), rot(o, p.a, -100, -2)]; }
  body(p: Pose, t: number) {
    at(p.x, p.y, p.a, () => {
      const wing = (far: boolean) => { const a = far ? p.w * .85 - .12 : p.w, col = far ? '#26345c' : '#35477a', o: Pt = [far ? 6 : 10, -14], u = (x: number, y: number): Pt => [o[0] + x, o[1] + y * a * 1 - Math.abs(a) * 0]; if (this.sit) return;
        const q: Pt[] = [[o[0] - 22, o[1] + 4], u(-14, 62), [...u(4, 128), 1] as unknown as Pt, [...u(22, 104), 1] as unknown as Pt, [...u(32, 122), 1] as unknown as Pt, [...u(46, 88), 1] as unknown as Pt, [...u(60, 100), 1] as unknown as Pt, u(58, 40), [o[0] + 34, o[1] + 8]]; s2(q, col, 2.4, () => { if (far) return; for (let i = 0; i < 5; i++) { const y = 34 + i * 9; l2([u(-24, y), u(14, y + 5), u(60, y - 3)], 5.4, i % 2 ? '#1f1613' : '#6fb0d8', 0, 0); } l2([u(-22, 26), u(14, 30), u(62, 22)], 2, '#f7ecd2', 0, 0); }); for (let i = 0; i < 5 && !far; i++) l2([u(-10 + i * 13, 80), u(-8 + i * 13, 88)], 2.2, '#f7ecd2', 0, 0); };
      // the tail is a torn lining
      s2([[34, 2], [66, 10], [108, 8 + Math.sin(t * 3) * 3, 1], [96, 20, 1], [112, 28 + Math.sin(t * 3 + 1) * 3, 1], [90, 34, 1], [40, 24]], '#26345c', 2.2, () => { l2([[40, 14], [70, 19], [104, 20]], 1.3, '#f7ecd2'); });
      wing(true); for (const d of [0, 14]) { const y = p.l ? 46 : 36, x = p.l ? -6 - p.l * 10 : 14; l2([[2 + d, 22], [x + d, y]], 5.4, INK, 0, 0); l2([[2 + d, 22], [x + d, y]], 2.6, '#c79a5c', 0, 0); for (const k of [-7, 0, 7]) l2([[x + d, y], [x + d + k - 3, y + 11]], 3.6, INK, 0, .4); }
      // a breast pocket with its flap, stuffed too full
      s2([[-40, -18], [-34, 14], [-6, 32], [30, 26], [50, 8], [42, -16], [6, -30], [-24, -30]], '#b8806a', 2.5, () => { s2([[-14, 34, 1], [-18, -4, 1], [36, -8, 1], [40, 32, 1]], '#c9957c', 1.7); for (let i = 0; i < 7; i++) l2([[-14 + i * 8, 1], [-10 + i * 8, 0]], 1.8, '#f7ecd2', 0, 0); }); s2([[-20, -6, 1], [-18, -22], [32, -26], [38, -10, 1], [10, 6]], '#35477a', 1.9, () => l2([[-16, -9], [10, 1], [35, -12]], 1.4, '#f7ecd2', 0, 0)); button(10, -6, 5.4);
      if (this.sit) s2([[-14, -20], [10, -26], [44, -12], [84, 14, 1], [52, 16], [14, 10]], '#35477a', 2.2, () => { for (let i = 0; i < 4; i++) l2([[14 + i * 8, -26], [10 + i * 8, 14]], 4.6, i % 2 ? '#1f1613' : '#6fb0d8', 0, 0); });
      at(-34, -22, p.h, () => { // head: the corner of a coat, with a crest of thread
        for (let i = 0; i < 4; i++) l2([[-2 + i * 5, -22], [8 + i * 8, -40 + i * 5]], 3.4, i % 2 ? '#35477a' : INK, 0, .5); s2([[18, 10], [20, -16], [0, -28], [-22, -20], [-30, -2], [-18, 12], [0, 16]], '#b8806a', 2.3, () => { s2([[-34, -2, 1], [-14, 2], [-2, 14], [-24, 20, 1]], '#1f1613', 0); }); s2([[-24, -13], [-66, 2, 1], [-28, 4]], '#2f2a44', 1.9); l2([[-26, -4], [-60, 1]], 1.4, '#8d9aa0', 0, .4); button(-10, -9, 8);
        if (this.loot) at(-62, 8, Math.sin(t * 5) * .2, () => { if (this.loot === 1) { l2([[0, -6], [2, 4]], 2, '#bf3423'); button(2, 12, 8); } else s2([[-13, 0], [-8, 14], [8, 15], [13, 0], [0, -5]], '#d9982b', 1.9); }); });
      wing(false);
    });
  }
}
const button = (x: number, y: number, r: number) => { dot(x, y, r + 1.6 * W, INK); dot(x, y, r, '#e3b04b'); for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) dot(x + i * r * .32, y + j * r * .32, r * .17 + .3, INK); };

// ---- Ladle Heron: a well bucket on two ladles, with a neck of ladles
const lb: Pose = { x: 0, y: -112, a: 0, nx: -58, ny: -238, ha: .12, k: 0, up: 0 }, E = (o: Pose): Pose => ({ ...lb, ...o });
export const HERON: Record<string, Key[]> = {
  idle: [[0, lb], [1, E({ y: -108, nx: -54, ny: -232, ha: .2 })]], run: [[0, E({ k: -1, nx: -50 })], [1, E({ k: 1, y: -106, nx: -62 })]],
  brace: [[0, E({ y: -100, a: .1, nx: -4, ny: -196, ha: .5, up: .5 })], [1, E({ y: -97, a: .1, nx: -2, ny: -191, ha: .55, up: .5 })]], reach: [[0, E({ a: -.14, nx: -110, ny: -196, ha: .05 })], [1, E({ a: -.16, nx: -116, ny: -188, ha: .1 })]],
  // empty: it has to bend all the way down
  off: [[0, E({ y: -92, a: -.42, nx: -128, ny: -60, ha: .9, k: .5 })], [1, E({ y: -90, a: -.44, nx: -122, ny: -54, ha: 1, k: .5 })]],
  shoot: [[0, lb], [1, E({ x: 14, a: .16, nx: 34, ny: -206, ha: 1.35, up: .7 })], [1.5, E({ x: 6, a: .04, nx: 2, ny: -262, ha: .9, up: .4 })], [2, E({ x: -14, a: -.16, nx: -124, ny: -216, ha: -.2, k: .6 })], [3, E({ x: -10, a: -.1, nx: -104, ny: -206, ha: .15, k: .4 })]],
  hit: [[0, E({ x: 14, a: .24, nx: 8, ny: -234, ha: -.5, up: 1 })], [1, E({ x: 8, a: .08, nx: -34, ny: -226, ha: .3 })], [2, lb]], roar: [[0, E({ nx: -90, ny: -120, ha: .8 })], [1, E({ y: -120, nx: -40, ny: -270, ha: -.7, up: 1 })], [2, lb]],
  fall: [[0, E({ a: .2, nx: -10, ny: -220, ha: .6 })], [1, E({ x: 10, y: -50, a: -1.4, nx: -128, ny: -18, ha: .05, k: 1 })]] };
HERON.claw = HERON.sweep = HERON.gore = HERON.shoot;
export class Heron extends Small {
  box: Box = [-230, -330, 400, 355]; /** Three ladles full. */ water = 3; tip(p: Pose): [Pt, Pt] { return [rot([p.nx, p.ny], -p.ha, -40, 4), rot([p.nx, p.ny], -p.ha, -78, 10)]; }
  body(p: Pose, t: number) {
    const IR = '#59666c', IR2 = '#8d9aa0', o: Pt = [p.x, p.y], T = (x: number, y: number) => rot(o, p.a, x, y), hd: Pt = [p.nx, p.ny];
    const leg = (x: number, d: number) => { const h = T(x, 34), f: Pt = [x + p.x * .3 + d * p.k * 26, 0], k = ik(h, f, 52, 50, -1); l2([h, k, f], 9, INK, 0, 0); l2([h, k, f], 5, d > 0 ? IR2 : IR, 0, 0); dot(k[0], k[1], 5.6, INK); dot(k[0], k[1], 3.6, '#e3b04b'); for (const q of [-22, -8, 12]) { l2([f, [f[0] + q, 2]], 6, INK, 0, .2); l2([f, [f[0] + q * .9, 1.4]], 2.8, IR2, 0, .2); } };
    leg(16, -1); leg(-10, 1);
    // the tail: two broken staves
    for (const [x, y, a] of [[44, -14, .3], [40, 4, .62]]) { const q = T(x, y); at(q[0], q[1], p.a + a, () => s2([[-6, -8, 1], [46, -7, 1], [54, 1, 1], [45, 8, 1], [-6, 8, 1]], '#7d5230', 1.9)); }
    // the neck hangs together from hooks
    const b = T(-26, -30), c1: Pt = [lerp(b[0], hd[0], .4) + 26 + p.up * 34, lerp(b[1], hd[1], .36)], c2: Pt = [lerp(b[0], hd[0], .8) + 16 + p.up * 14, lerp(b[1], hd[1], .74)]; const seg = (u: Pt, w: Pt) => { l2([u, w], 11, INK, 0, 0); l2([u, w], 6.6, IR2, 0, 0); };
    seg(b, c1); seg(c1, c2); seg(c2, hd); for (const q of [c1, c2]) { dot(q[0], q[1], 9.6, INK); dot(q[0], q[1], 7, IR); dot(q[0], q[1], 2.8, '#e3b04b'); }
    at(p.x, p.y, p.a, () => { // the bucket, with what is left in it
      const n = this.water; s2([[-50, -36], [0, -48], [50, -36], [0, -25]], n ? '#4f8f9c' : '#3a2318', 2.2, () => { if (n) l2([[-34, -36 + Math.sin(t * 2)], [-6, -40], [28, -36]], 2.6, '#dff1f0'); });
      s2([[-51, -36, 1], [-20, -27], [20, -27], [51, -36, 1], [40, 40, 1], [0, 48], [-40, 40, 1]], '#a8703c', 2.6, () => { for (const x of [-30, -11, 9, 29]) l2([[x * 1.25, -36], [x, 46]], 1.7); for (const [y, k] of [[-14, 1], [22, .86]]) { l2([[-52 * k, y - 4], [0, y + 7], [52 * k, y - 4]], 11, INK, 0, 0); l2([[-52 * k, y - 4], [0, y + 7], [52 * k, y - 4]], 7, IR, 0, 0); } });
      l2([[-50, -36], [-22, -27], [22, -27], [50, -36]], 3.2, INK, 0, 0); for (let i = 0; i < 3; i++) lozenge(-24 + i * 24, 6 + (i === 1 ? 3 : 0), 7.5, 0, i < n ? '#a9d3d8' : '#5a3524', i < n ? '#2b6e73' : '#3a2318'); });
    // a last ladle for the head. The bowl holds water, the lip is the beak
    at(hd[0], hd[1], -p.ha, () => { s2([[18, -8], [-2, -17], [-24, -13], [-44, 0, 1], [-86, 10, 1], [-42, 14], [-20, 19], [4, 15], [17, 5]], IR2, 2.4, () => { l2([[-40, 7], [-84, 10]], 1.6); l2([[-14, 14], [-32, 9]], 2.2, '#dfe8ea'); }); for (const d of [0, 7]) l2([[12, -8 + d], [44, -16 + d * 1.6], [62, -10 + d * 2]], 3.6, d ? CORD : INK, 0, .5); dot(-7, -3, 6.2, INK); dot(-7, -3, 3.8, '#f6cf62'); dot(-8, -3, 1.7, INK); });
  }
}

/** Water in the air: one long drop, and small ones behind it. */
export function splash(x: number, y: number, k: number) { const a = -.5 + k; at(x, y, a, () => { shape([[-46, 0, 1], [-14, -17], [20, -16], [34, 0], [20, 15], [-12, 13]], '#a9d3d8', 2.6); line([[-20, -5], [4, -9], [22, -5]], 4, .3, .4, '#f4fbfa'); }); for (let i = 1; i < 4; i++) dot(x + 46 + i * 22, y - 8 * i + 14 * Math.sin(k * 9 + i), 7 - i * 1.4, '#a9d3d8'); }
