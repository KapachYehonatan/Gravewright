// The gift: a stag as high as a house, on four wheels, painted like a toy. Men are inside, and they push.
import { C2, Pt, use, shape, limb, line, lozenge, dot, at, INK } from './pen'; import { Chain, Key, Pose, Rig } from './rig';
const sb: Pose = { x: 0, tilt: 0, hd: 0, nx: 0, leg: 0, open: 0, tk: 0, wob: 0 }, Q = (o: Pose): Pose => ({ ...sb, ...o });
/** `tilt` lifts the front off the ground, `hd` lifts the head, `nx` stretches the neck, `open` pulls the shutters up. */
export const STAG: Record<string, Key[]> = {
  idle: [[0, sb], [1, Q({ hd: .05, wob: 1 })]],
  brace: [[0, Q({ hd: -.62, nx: 10 })], [1, Q({ hd: -.66, nx: 8, wob: 1 })]],
  reach: [[0, Q({ hd: .1, nx: -34, open: .8, x: -10 })], [1, Q({ hd: .05, nx: -40, open: 1, x: -16, wob: 1 })]],
  off: [[0, Q({ tilt: -.07, hd: .5, open: .35, x: 16, wob: 1 })], [1, Q({ tilt: -.1, hd: .42, open: .5, x: 18 })]],
  claw: [[0, sb], [1, Q({ x: 40, tilt: .34, hd: .2, leg: 1, tk: 1 })], [1.5, Q({ x: 10, tilt: .38, hd: .1, leg: 1.15, tk: 1 })], [2, Q({ x: -46, tilt: -.03, hd: -.3, nx: -16, leg: .1, tk: 1 })], [3, Q({ x: -46, tilt: 0, hd: -.36, nx: -10, tk: 1 })]],
  sweep: [[0, sb], [1, Q({ x: 26, hd: .55, nx: 22, tilt: .05 })], [1.5, Q({ x: 4, hd: .2, nx: -14, tilt: .02 })], [2, Q({ x: -34, hd: -.72, nx: -52, tilt: -.05 })], [3, Q({ x: -34, hd: -.86, nx: -44, tilt: -.05 })]],
  gore: [[0, sb], [1, Q({ x: 96, hd: -.3, nx: 26, open: 1 })], [2, Q({ x: -92, hd: -.55, nx: -30, open: 1, tilt: -.04 })], [3, Q({ x: -84, hd: -.4, nx: -14, open: 1 })]],
  hit: [[0, Q({ x: 22, tilt: .07, hd: .3, open: .7 })], [1, Q({ x: 10, tilt: -.03, hd: .1, open: .3 })], [2, sb]],
  roar: [[0, Q({ hd: -.4, nx: 10, open: 0 })], [1, Q({ tilt: .16, hd: .5, leg: .5, open: 1.1 })], [2, Q({ open: .5 })]],
  fall: [[0, Q({ x: 20, tilt: .1, hd: .5, open: 1 })], [1, Q({ x: 34, tilt: -.2, hd: -.8, nx: -20, open: 1.2 })]] };
const WOOD = '#b9793f', WOOD2 = '#9a5f30', RED = '#a8322a', BLUE = '#2b6e73', CREAM = '#f3e3b8', GOLD = '#e3b04b', DARK = '#1b1016';
export class Stag implements Rig {
  chains = [new Chain(6, 14, 34, 9), new Chain(6, 14, 36, 11)]; rage = 0; box: [number, number, number, number] = [-470, -700, 900, 740]; /** Wheels that do not turn any more. */ jammed = 0; private roll = 0; private was = 0; /** The men have climbed out. */ empty = false;
  private B(p: Pose, x: number, y: number): Pt { const a = p.tilt, c = Math.cos(a), s = Math.sin(a), X = x - 120, Y = y + 34; return [120 + p.x + c * X - s * Y, -34 + s * X + c * Y]; }
  private H(p: Pose, x: number, y: number): Pt { const n = this.B(p, -168 + p.nx, -392 + Math.abs(p.nx) * .3), a = p.tilt + p.hd, c = Math.cos(a), s = Math.sin(a); return [n[0] + c * x - s * y, n[1] + s * x + c * y]; }
  anchor(p: Pose): Pt[] { return [this.B(p, -138, -250), this.B(p, -120, -246)]; }
  tip(p: Pose): [Pt, Pt] { const f = (a: Pt, b: Pt): Pt => [a[0] + (b[0] - a[0]) * p.tk, a[1] + (b[1] - a[1]) * p.tk]; return [f(this.H(p, -70, -80), this.hoof(p, 26)), f(this.H(p, -108, -132), this.hoof(p, -14))]; }
  private hoof(p: Pose, d: number): Pt { const k = p.leg, q = this.B(p, -150 - 58 * k, -92 - 46 * k); return [q[0] - d * .2, q[1] + d]; }
  private wheel(p: Pose, x: number, r: number, far: boolean, stuck: boolean) {
    const q = this.B(p, x, -r + 2); q[1] = Math.min(q[1], -r + 2); const a = stuck ? .4 : this.roll / r;
    at(q[0], q[1], a, () => { const ring: Pt[] = Array.from({ length: 24 }, (_, i) => { const u = i / 24 * 6.283; return [Math.cos(u) * r, Math.sin(u) * r]; }); shape(ring, far ? '#5e2a26' : RED, 2.6); shape(ring.map(z => [z[0] * .78, z[1] * .78] as unknown as Pt), far ? '#3a2430' : CREAM, 1.8); for (let i = 0; i < 6; i++) at(0, 0, i * 1.0472, () => { shape([[-4, 0, 1], [4, 0, 1], [6, r * .78, 1], [-6, r * .78, 1]], far ? '#5a3524' : BLUE, 1.5); if (!far) lozenge(0, r * .5, 5, 0, GOLD, RED); }); dot(0, 0, r * .24, INK); dot(0, 0, r * .18, far ? '#6a4a2a' : GOLD); });
    if (stuck) at(q[0] - r * .7, -4, -.5, () => shape([[-34, -7, 1], [30, -6, 1], [30, 7, 1], [-34, 8, 1]], '#8a5a33', 2, () => { line([[-28, 0], [24, 1]], 1.2); }));
  }
  draw(c: C2, p: Pose, t: number) {
    use(c); this.roll += p.x - this.was; this.was = p.x; const B = (x: number, y: number) => this.B(p, x, y), jig = p.wob * Math.sin(t * 5.2) * 1.5, rg = this.rage, wood = rg ? '#c2703a' : WOOD, night = '#2a1822';
    const J = this.jammed; this.wheel(p, -96, 40, true, J > 2); this.wheel(p, 176, 40, true, J > 3);
    // hind legs, far foreleg, and the board that everything stands on
    const leg = (pts: Pt[], col: string, w: number[]) => { limb(pts, w, col, 2.4, () => line([pts[0], pts[1], pts[2]], 1.2)); };
    leg([B(150, -210), B(178, -150), B(162, -96)], '#7a4a28', [30, 20, 13]); leg([B(-104, -214), B(-108, -150), B(-104, -96)], '#7a4a28', [24, 17, 12]);
    shape([[...B(-196, -96), 1], [...B(238, -96), 1], [...B(238, -62), 1], [...B(-196, -62), 1]] as unknown as Pt[], WOOD2, 2.8, () => { line([B(-190, -84), B(230, -84)], 1.4); for (let i = 0; i < 13; i++) { const q = B(-176 + i * 33, -73); lozenge(q[0], q[1], 9, p.tilt, i % 2 ? GOLD : CREAM, RED); } });
    // the barrel of the body: planks, a painted blanket, and four shutters that should not be there
    shape([B(-150, -262), B(-128, -318), B(-40, -338), B(80, -330), B(178, -326), B(222, -282), B(226, -218), B(190, -168), B(60, -156), B(-70, -158), B(-138, -196)], wood, 3, () => {
      for (let i = 0; i < 6; i++) line([B(-150, -190 - i * 26), B(20, -182 - i * 26), B(226, -188 - i * 24)], 1.4); shape([B(-58, -346), B(134, -340), B(142, -160), B(40, -150), B(-62, -152)], RED, 2.2); for (const y of [-166, -318]) { line([B(-60, y - 6), B(140, y - 4)], 12, 0, 0, CREAM); line([B(-60, y - 6), B(140, y - 4)], 7, 0, 0, BLUE); for (let i = 0; i < 9; i++) { const q = B(-52 + i * 23, y - 6); lozenge(q[0], q[1], 8, p.tilt, GOLD, CREAM); } }
      for (const X of [-116, 190]) for (let i = 0; i < 8; i++) at(...(B(X, -250) as [number, number]), i * .7854 + p.tilt, () => shape([[0, -5], [7, -17], [0, -30, 1], [-7, -17]], i % 2 ? CREAM : GOLD, 1.4)); for (const X of [-116, 190]) { const q = B(X, -250); dot(q[0], q[1], 7, INK); dot(q[0], q[1], 5, RED); } });
    const open = Math.max(0, Math.min(1.1, p.open)); for (let i = 0; i < 4; i++) { const x = -32 + (i % 4) * 38, y = -244 + (i % 2) * 4; at(...(B(x, y) as [number, number]), p.tilt, () => {
      shape([[-15, -23, 1], [15, -23, 1], [15, 23, 1], [-15, 23, 1]], DARK, 2.2); if (!this.empty) { const b = Math.sin(t * 1.3 + i * 2) > -.94; if (open > .1 && b) for (const s of [-5, 5]) { dot(s, 4 + jig * .4, 3.4, '#ffe9a8'); dot(s - 1, 4 + jig * .4, 1.5, INK); } if (open > .65) { const l = 62 * (open - .55) / .5; shape([[-6, 11, 1], [-6 - l * 1.3, 11 + l * .34, 1], [-6 - l * 1.3, 16 + l * .34, 1], [-4, 17, 1]], '#a8703c', 1.6); at(-6 - l * 1.3, 13 + l * .34, 2.9, () => shape([[0, -7, 1], [28, 0, 1], [0, 7, 1]], '#d8dacf', 1.7)); } }
      const h = 46 * (1 - Math.min(1, open)); shape([[-17, -25, 1], [17, -25, 1], [17 + open * 4, -21 + h, 1], [-17 - open * 4, -21 + h, 1]], i % 2 ? BLUE : CREAM, 2, () => { if (h > 20) { lozenge(0, -23 + h / 2, 10, 0, i % 2 ? GOLD : RED, CREAM); } }); }); }
    leg([B(192, -212), B(206, -150), B(196, -96)], wood, [34, 22, 14]); this.wheel(p, -128, 46, false, J > 0); this.wheel(p, 206, 46, false, J > 1);
    // neck and head
    const n0 = B(-118, -300), n1 = this.H(p, 4, 6); limb([B(-100, -250), n0, [(n0[0] + n1[0]) / 2 - 6, (n0[1] + n1[1]) / 2], n1], [60, 48, 36, 30], wood, 2.8, () => { for (let i = 0; i < 4; i++) { const u = (i + .6) / 4.4, q: Pt = [n0[0] + (n1[0] - n0[0]) * u, n0[1] + (n1[1] - n0[1]) * u]; line([[q[0] - 44, q[1] + 14], [q[0], q[1] + 20], [q[0] + 44, q[1] + 2]], 8, 0, 0, i % 2 ? BLUE : RED); } });
    for (const [k, col] of [[0, RED], [1, GOLD]] as [number, string][]) limb(this.chains[k].p, [5, 7, 6, 8, 9], col, 1.7);
    // the foreleg that comes down
    { const h = this.hoof(p, 0), s = B(-128, -218), m: Pt = [(s[0] + h[0]) / 2 - 34 * p.leg - 6, (s[1] + h[1]) / 2 - 30 * p.leg]; leg([s, m, [h[0], h[1] - 4]], wood, [32, 21, 14]); at(h[0], h[1], p.leg * .3, () => shape([[-17, -10, 1], [15, -10, 1], [20, 12, 1], [-22, 12, 1]], night, 2.2)); }
    const O = this.H(p, 0, 0); at(O[0], O[1], p.tilt + p.hd, () => {
      const horn = (k: number, col: string, dk: number) => { for (const [q, w] of [[[[6, -30], [30, -92], [16, -150], [-22, -196]], 13], [[[24, -84], [66, -112], [84, -168]], 11], [[[25, -118], [-16, -128], [-52, -112]], 10], [[[20, -146], [48, -170], [50, -214]], 10], [[[4, -168], [-32, -166], [-62, -182]], 9]] as [number[][], number][]) { const z = q.map(v => [v[0] * k + dk, v[1]] as unknown as Pt); line(z, w + 4.6, 0, .35); line(z, w, 0, .35, col); } if (rg) for (const [x, y] of [[-22, -200], [84, -172], [50, -218], [-62, -186]]) { const f = Math.sin(t * 11 + x) * 4; shape([[x * k + dk - 11, y + 6], [x * k + dk - 4, y - 18 + f], [x * k + dk + 2, y - 40 - f, 1], [x * k + dk + 9, y - 14], [x * k + dk + 10, y + 5], [x * k + dk, y + 11]], '#f07a2a', 1.8); shape([[x * k + dk - 5, y + 5], [x * k + dk, y - 16 - f, 1], [x * k + dk + 5, y + 4]], '#ffe9a0', 0); } };
      horn(.92, '#a87a2a', 22); shape([[34, -26], [70, -48], [84, -40, 1], [58, -14], [34, -6]], wood, 2.2); shape([[36, -44], [44, -14], [30, 26], [-14, 34], [-62, 34], [-94, 26], [-104, 6], [-94, -10], [-52, -18], [-26, -44], [6, -54]], wood, 2.8, () => { shape([[-112, -14], [-82, -12], [-76, 36], [-112, 36]], CREAM, 1.6); line([[-22, -44], [-8, -8], [-12, 34]], 7, 0, 0, BLUE); line([[-6, -52], [8, -8], [4, 34]], 7, 0, 0, RED); });
      line([[-102, 16], [-80, 20], [-58, 14]], 2.2); dot(-96, 0, 4.2, INK); lozenge(-34, -14, 17, 1.57, CREAM, INK); dot(-34, -14, 5, rg ? '#e8361c' : INK); horn(1, GOLD, 0); });
    if (!this.empty && p.wob > .2 && !rg) for (let i = 0; i < 3; i++) { const u = (t * .45 + i / 3) % 1, q = this.H(p, -108 - u * 46, -2 - u * 26); dot(q[0], q[1], 3 + u * 8, `rgba(243,240,228,${.75 * (1 - u)})`); }
  }
}
