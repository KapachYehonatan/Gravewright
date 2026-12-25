// The Eleventh Company. Ten men under one long blanket, with an empty bier, and a count that never comes out right.
import { C2, Pt, use, shape, limb, line, folds, lozenge, dot, at, ik, lerp, mixP } from './pen'; import { Chain, Pose, Rig, FOE } from './rig';
const INK = '#1d1838', CREAM = '#fbf0d3', RED = '#d2503c', GOLD = '#efb23e', WOOD = '#a8703c';
/** Where the other nine walk: [across, how tall, rank]. The far rank is drawn first. */
const MEN: [number, number, number][] = [[96, 268, 0], [172, 282, 0], [248, 262, 0], [322, 274, 0], [58, 214, 1], [134, 226, 1], [210, 206, 1], [286, 220, 1], [360, 202, 1]];
/** The order in which they answer: the ones beside the first man, and then on towards the back. */
const TURN = [4, 0, 5, 1, 6, 2, 7, 3, 8];
export class Company implements Rig {
  chains = [new Chain(6, 17, 36, 9), new Chain(6, 17, 38, 10), new Chain(5, 18, 34, 12), new Chain(4, 15, 36, 9)]; rage = 0; box: [number, number, number, number] = [-440, -600, 960, 660];
  /** How many of them are on their feet. */ row = 10; /** Everybody has lain down. */ lie = 0; private up = MEN.map(() => 1); private nod = MEN.map(() => 0); private lead = 0;
  /** Number n answers, and lifts his head. */ answer(n: number) { if (n < 2) this.lead = 1; else this.nod[TURN[n - 2]] = 1; }
  private T(p: Pose, x: number, y: number): Pt { const c = Math.cos(p.lean), s = Math.sin(p.lean); return [p.cx + c * x - s * y, p.cy + s * x + c * y]; }
  private H(p: Pose, x: number, y: number): Pt { const n = this.T(p, -4, -40), a = p.lean * .3 + p.hd, c = Math.cos(a), s = Math.sin(a); return [n[0] + c * x - s * y, n[1] + s * x + c * y]; }
  anchor(p: Pose): Pt[] { return [this.T(p, 34, -6), this.T(p, 46, 12), this.H(p, 20, 6), mixP(this.T(p, 34, 0), [p.bx, p.by], .5)]; }
  tip(p: Pose): [Pt, Pt] { const q = (d: number): Pt => [p.ax + Math.cos(p.aa) * d, p.ay + Math.sin(p.aa) * d]; return [q(50), q(142)]; }
  draw(c: C2, p: Pose, t: number) {
    use(c); TURN.forEach((m, i) => { const w = this.row >= i + 2 && this.lie < (i + 1) / 10 ? 1 : 0; this.up[m] += (w - this.up[m]) * .14; this.nod[m] *= .9; }); this.lead *= .9; if (this.lie > 0) { c.save(); c.translate(0, 6); c.scale(1, 1 - this.lie * .84); c.translate(0, -6); } const rg = this.rage;
    this.rank(p, t, 0, rg ? '#53609a' : '#6d83b4', rg ? '#b23a3a' : RED); this.rank(p, t, 1, rg ? '#6674b0' : '#86a0cc', rg ? '#c9483c' : '#e06a4c'); this.first(p, t); if (this.lie > 0) c.restore();
  }
  /** One blanket over several heads. Where somebody has lain down, it hangs low. */
  private rank(p: Pose, t: number, r: number, wool: string, band: string) {
    const X = p.x * .7, men = MEN.map((m, i) => ({ x: m[0] + X, h: m[1], i })).filter((_, i) => MEN[i][2] === r), low = 58 + r * 4; const top = (m: typeof men[0]) => { const u = this.up[m.i], b = Math.sin(t * 2.2 + m.i * 1.7) * 3 * u; return lerp(low - 18, m.h, u) + b + this.nod[m.i] * 26; };
    // boots first: a pair for everybody who stands, and two soles for everybody who does not
    if (r) for (const m of men) { const u = this.up[m.i]; for (const s of [-1, 1]) if (u > .5) shape([[m.x + s * 13 - 11, 2, 1], [m.x + s * 13 - 15, -7], [m.x + s * 13 - 7, -14], [m.x + s * 13 - 6, -40, 1], [m.x + s * 13 + 9, -40, 1], [m.x + s * 13 + 9, 2, 1]], '#5a3a3c', 2, () => line([[m.x + s * 13 - 7, -22], [m.x + s * 13 + 9, -20]], 1.6)); else shape([[m.x + s * 9 - 7, 2], [m.x + s * 9 - 7, -14], [m.x + s * 9, -20], [m.x + s * 9 + 7, -14], [m.x + s * 9 + 7, 2]], '#7a4e42', 1.8); }
    const f = men[0], l = men[men.length - 1], roof: Pt[] = [[f.x - 74, -low * .5]]; for (const m of men) { const h = top(m), u = this.up[m.i], w = 27; roof.push([m.x - w - 8, -h + lerp(12, 64, u)], [m.x - w + 3, -h + lerp(4, 24, u)], [m.x, -h], [m.x + w - 3, -h + lerp(4, 24, u)], [m.x + w + 8, -h + lerp(12, 64, u)]); } roof.push([l.x + 48, -low * .5]);
    const n = men.length * 2 + 2, hem = Array.from({ length: n }, (_, i): Pt => [lerp(l.x + 58, f.x - 82, i / (n - 1)), -20 + (i % 2 ? 7 : -5) + Math.sin(t * 1.8 + i) * 2]);
    shape([...roof, ...hem], wool, 2.8, () => {
      const row = (k: number, w: number, col: string) => { const q: Pt[] = [[f.x - 90, -26 - k * 40]]; for (const m of men) q.push([m.x, -lerp(26, top(m), k)]); q.push([l.x + 70, -26 - k * 40]); line(q, w + 3, 0, 0, INK); line(q, w, 0, 0, col); return q; };
      row(.1, 9, band); row(.24, 5, CREAM); row(.38, 11, band); const q = row(.52, 4, CREAM); for (let i = 1; i < q.length - 1; i++) { const m = men[i - 1], u = this.up[m.i]; if (u > .4) lozenge(m.x, -lerp(26, top(m), .38), 9, 0, GOLD, band); }
      for (const m of men) { const h = top(m); for (const s of [-1, 1]) line([[m.x + s * 20, -h + 30], [m.x + s * 27, -h * .6], [m.x + s * 24, -30]], 1.7, .1, .4); line([[m.x - 4, -h + 72], [m.x - 2, -h * .5], [m.x - 8, -30]], 1.3, .2, .4); }
    });
    // two holes to look through, cut with a knife
    for (const m of men) { const u = this.up[m.i]; if (u < .45) continue; const h = top(m), g = this.nod[m.i]; for (const s of [-1, 1]) { shape([[m.x - 7 + s * 9 - 7, -h + 31], [m.x - 7 + s * 9, -h + 26], [m.x - 7 + s * 9 + 7, -h + 31], [m.x - 7 + s * 9, -h + 37]], INK, 1.4); dot(m.x - 8 + s * 9, -h + 31.5, 2.6 + g * 2, this.rage ? '#ff6a4a' : '#fbe39a'); } if (g > .2) shape([[m.x - 16, -h + 47], [m.x - 7, -h + 43], [m.x + 2, -h + 47], [m.x - 7, -h + 47 + g * 13]], INK, 1.2); }
  }
  /** The first man, who carries the bier and begins the count. */
  private first(p: Pose, t: number) {
    const rg = this.rage, T = (x: number, y: number) => this.T(p, x, y), ch = this.chains.map(q => q.p), X = p.x, wool = rg ? '#7886bd' : '#9db6da', band = rg ? '#c9483c' : '#e06a4c', coat = '#6b4a63';
    for (const s of [-1, 1]) { const f = X + s * 26, k = T(s * 16, 90); limb([k, [lerp(k[0], f, .6) - 6, -62], [f, -12]], [18, 15, 12], '#3c3558', 2.2); shape([[f - 24, 2, 1], [f - 27, -8], [f - 11, -17], [f - 10, -50, 1], [f + 13, -50, 1], [f + 13, 2, 1]], '#5a3a3c', 2.4, () => { line([[f - 12, -28], [f + 13, -25]], 1.8); line([[f - 12, -39], [f + 13, -37]], 1.8); }); }
    // his coat, and the end of the blanket over both shoulders
    const L: Pt = [lerp(p.cx, X, .6) - 48, lerp(p.cy, 0, .6)], R: Pt = [lerp(p.cx, X, .6) + 54, lerp(p.cy, 0, .6)]; shape([T(-38, -18), T(0, -30), T(38, -18), T(42, 40), R, [X + 52, -52, 1], [X + 4, -46], [X - 50, -50, 1], L, T(-42, 40)], coat, 2.8, () => { folds([T(-34, 0), L, [X - 46, -48]], [T(34, 0), R, [X + 46, -48]], 7, 1.5); for (let i = 0; i < 5; i++) { const q = mixP(T(-8, 4), [X - 4, -70], i / 5); dot(q[0], q[1], 4.6, INK); dot(q[0], q[1], 3.4, GOLD); } const a = T(-46, 52), b = T(46, 52); line([a, T(0, 58), b], 13, 0, 0, INK); line([a, T(0, 58), b], 9, 0, 0, WOOD); });
    const arm = (s: Pt, hx: number, hy: number, b: number) => { const e = ik(s, [hx, hy], 98, 96, b); limb([s, mixP(s, e, .5), e, mixP(e, [hx, hy], .5), [hx, hy]], [21, 19, 16, 15, 14], coat, 2.4, () => folds([[s[0] - 10, s[1]], e], [[s[0] + 10, s[1]], [e[0] + 8, e[1] + 6]], 3, 1.3)); }; const fist = (x: number, y: number, a: number) => at(x, y, a, () => shape([[-13, -12], [6, -14], [15, -6], [14, 8], [2, 14], [-13, 11]], '#cfd6d8', 2.2, () => { for (const k of [-5, 1, 7]) line([[1, k], [14, k - 1]], 1.3); }));
    // the tally: ten notches are cut, and one place is still smooth
    arm(T(32, -4), p.bx, p.by, -1); at(p.bx, p.by, p.ba - 1.35, () => { shape([[-10, 34, 1], [-10, -112, 1], [0, -122, 1], [10, -112, 1], [10, 34, 1]], WOOD, 2.4, () => line([[-3, 30], [-2, -110]], 1.2)); for (let i = 0; i < 11; i++) i < 10 ? line([[-8, 20 - i * 11], [8, 17 - i * 11]], 3, 0, 0) : lozenge(0, -99, 7, 0, CREAM, RED); }); fist(p.bx, p.by, p.ba);
    limb(ch[0], [30, 34, 34, 28], wool, 2.4, () => { line(ch[0], 9, 0, 0, band); line(ch[0], 3, 0, 0, CREAM); }); limb(ch[1], [20, 24, 26, 20], wool, 2.2, () => line(ch[1], 7, 0, 0, band));
    // the head: an iron hat over a hood of blanket, and frost in the beard
    const n = T(-4, -34), hop = this.lead * 10; at(n[0], n[1] - hop, p.lean * .3 + p.hd, () => {
      const j = Math.max(0, p.jaw); shape([[-46, 26], [-44, -22], [-32, -62], [0, -76], [34, -62], [46, -20], [50, 26], [22, 40], [-20, 40]], wool, 2.7, () => { line([[-46, 12], [0, 27], [50, 12]], 9, 0, 0, band); line([[-46, 1], [0, 15], [50, 1]], 3, 0, 0, CREAM); line([[36, -50], [40, -10], [34, 20]], 1.6); });
      shape([[-34, -6], [-30, -44], [-6, -54], [20, -44], [25, -8], [8, 10 + j * 6], [-18, 10 + j * 6]], rg ? '#4a3a62' : '#c3cfd4', 2.2, () => { for (const x of [-20, 8]) line([[x - 9, 0], [x - 6, 8]], 1.4, 0, .5); });
      for (const x of [-20, 7]) { shape([[x - 10, -26], [x, -32], [x + 9, -26], [x, -19]], INK, 1.2); dot(x - 1.5, -26, rg ? 5 : 4, rg ? '#ff6a4a' : '#fbe39a'); dot(x - 1.5, -26, 1.7, '#fffdf0'); } line([[-31, -36], [-12, -33]], 3.4, .2, .3); line([[0, -33], [18, -37]], 3.4, .3, .2); line([[-7, -24], [-12, -10], [-5, -9]], 2, .1, .2);
      if (j > .15) shape([[-20, 1], [-6, -4], [9, 1], [6, 7 + j * 15], [-16, 7 + j * 15]], INK, 1.6); shape([[-32, -4], [-18, -9], [-6, -5], [8, -9], [22, -4], [14, 2], [-6, 0], [-26, 2]], '#f4f8f6', 1.8); shape([[-22, 8 + j * 13], [-6, 5 + j * 13], [12, 8 + j * 13], [6, 34 + j * 13], [-2, 27 + j * 13], [-8, 38 + j * 13], [-14, 27 + j * 13]], '#f4f8f6', 1.8, () => { for (const x of [-12, -4, 4]) line([[x, 10 + j * 13], [x - 1, 28 + j * 13]], 1.1); });
      shape([[-60, -40], [-34, -51], [0, -56], [36, -51], [62, -40], [30, -34], [-28, -34]], '#8d97b5', 2.6); shape([[-33, -47], [-27, -76], [0, -90], [29, -76], [35, -47], [0, -52]], '#aab4cc', 2.6, () => { line([[0, -90], [3, -52]], 2.4); for (const x of [-20, 21]) dot(x, -57, 2.6, INK); line([[14, -80], [24, -64]], 3, .2, .3, CREAM); }); if (rg) for (let i = -2; i < 3; i++) shape([[i * 22 - 5, -39, 1], [i * 22 + 5, -39, 1], [i * 22, -18 - (i % 2 ? 0 : 7), 1]], '#e8f4f4', 1.4);
    });
    // the bier: two poles, a strip of linen, and nobody on it
    arm(T(-34, -2), p.ax, p.ay, 1); at(p.ax, p.ay, p.aa, () => { shape([[-86, -15, 1], [112, -17, 1], [112, 17, 1], [-86, 15, 1]], rg ? '#e2d3d6' : CREAM, 2.2, () => { for (let i = -3; i < 5; i++) { line([[i * 26, -18], [i * 26 + 4, 18]], 1.2); } line([[-88, 0], [114, 0]], 7, 0, 0, band); for (let i = -3; i < 5; i++) lozenge(i * 26 + 13, 0, 5, 0, CREAM, band); }); for (const y of [-18, 18]) shape([[-128, y - 5, 1], [142, y - 5, 1], [150, y, 1], [142, y + 5, 1], [-128, y + 5, 1]], WOOD, 2.2, () => line([[-124, y - 1], [140, y - 1]], 1.2)); for (const x of [-92, 114]) shape([[x - 5, -26, 1], [x + 5, -26, 1], [x + 5, 26, 1], [x - 5, 26, 1]], '#8a5a33', 2); }); fist(p.ax, p.ay, p.aa);
  }
}
export { FOE as COMPANY };
