// The One Who Waits Up. For sixty winters it has warmed forty empty beds, and it is sewn together from everything that was ever laid on them.
import { C2, Pt, use, shape, limb, line, folds, lozenge, dot, at, ik, lerp, mixP } from './pen'; import { Chain, Pose, Rig, FOE } from './rig'; import type { Sort } from './glyph';
const INK = '#12303b', CREAM = '#fbf3d8', RED = '#d2452f', TEAL = '#1f7a80', GOLD = '#f4b63f', PINK = '#ec9384', GREEN = '#6a9a4c', PLUM = '#6d3f68';
/** The three signs, tied into a cord. The same shapes and colours as on the ability buttons. */
export const tied = (s: Sort | null, x: number, y: number, r: number) => { if (!s) { dot(x, y, r * .42, INK); dot(x, y, r * .26, '#e3c792'); return; } dot(x, y, r * 1.22, INK); dot(x, y, r * 1.08, CREAM); if (s === 'quick') shape([[x, y - r * .8, 1], [x + r * .78, y + r * .56, 1], [x - r * .78, y + r * .56, 1]], '#7fd0cf', 1.6); else if (s === 'heavy') shape([[x - r * .62, y - r * .62, 1], [x + r * .62, y - r * .62, 1], [x + r * .62, y + r * .62, 1], [x - r * .62, y + r * .62, 1]], '#e0543a', 1.6); else { dot(x, y, r * .74, INK); dot(x, y, r * .62, '#f6cf62'); } };
export class Waiter implements Rig {
  chains = [new Chain(5, 20, 38, 8), new Chain(5, 20, 40, 9), new Chain(5, 18, 44, 7), new Chain(4, 15, 40, 8)]; rage = 0; box: [number, number, number, number] = [-460, -640, 880, 700];
  /** What has been knotted into the cord at its waist. */ ties: Sort[] = []; /** 1 it has gone to pieces: only blankets on the floor. */ fold = 0;
  private T(p: Pose, x: number, y: number): Pt { const c = Math.cos(p.lean), s = Math.sin(p.lean); return [p.cx + c * x - s * y, p.cy - 26 + s * x + c * y]; }
  private H(p: Pose, x: number, y: number): Pt { const n = this.T(p, -4, -44), a = p.lean * .3 + p.hd, c = Math.cos(a), s = Math.sin(a); return [n[0] + c * x - s * y, n[1] + s * x + c * y]; }
  anchor(p: Pose): Pt[] { return [this.H(p, -44, -20), this.H(p, 46, -18), mixP(this.T(p, -40, 0), [p.ax, p.ay], .55), mixP(this.T(p, 40, 0), [p.bx, p.by], .55)]; }
  tip(p: Pose): [Pt, Pt] { const q = (d: number): Pt => [p.ax + Math.cos(p.aa) * d, p.ay + Math.sin(p.aa) * d]; return [q(60), q(138)]; }
  draw(c: C2, p: Pose, t: number) {
    use(c); this.pen = c; const k = this.fold; if (k > .98) return this.heap(p); c.save(); if (k) { c.translate(0, 8); c.scale(1 + k * .35, 1 - k * .86); c.translate(0, -8); } this.body(p, t); c.restore();
  }
  private heap(p: Pose) { const X = p.x * .5, C = [TEAL, CREAM, RED, PINK, GOLD]; C.forEach((q, i) => shape([[X - 150 + i * 14, 12 - i * 11, 1], [X - 120 + i * 14, -14 - i * 11], [X - 10, -20 - i * 11], [X + 120 - i * 12, -14 - i * 11], [X + 150 - i * 12, 12 - i * 11, 1]], q, 2.6, () => { for (let j = -4; j < 5; j++) lozenge(X + j * 26, -2 - i * 11, 6, 0, q === CREAM ? RED : CREAM, q); })); }
  private body(p: Pose, t: number) {
    const rg = this.rage, X = p.x * .5, T = (x: number, y: number) => this.T(p, x, y), ch = this.chains.map(q => q.p), skin = rg ? '#f3d9a8' : CREAM, night = rg ? '#c4544a' : PINK;
    // a long nightgown of blankets, sewn together in rows; every row is another winter
    const B = (u: number, v: number): Pt => { /* u across, v from the shoulders to the floor */ const top = T(lerp(-58, 58, u), -8), mid: Pt = [lerp(p.cx, X, .55) + lerp(-86, 92, u), lerp(p.cy, 0, .55)], low: Pt = [X + lerp(-128, 134, u), 16 + Math.sin(u * 19 + t) * 3]; return v < .5 ? mixP(top, mid, v * 2) : mixP(mid, low, v * 2 - 1); };
    const C1 = (q: Pt): Pt => [q[0], q[1], 1]; const ring = (a: number, b: number): Pt[] => [...Array.from({ length: 6 }, (_, i) => B(i / 5, a)), ...Array.from({ length: 6 }, (_, i) => B(1 - i / 5, b))];
    shape([T(-58, -8), T(0, -26), T(58, -8), B(1, .5), B(1, 1), B(.75, 1.02), B(.5, .99), B(.25, 1.03), B(0, 1), B(0, .5)], night, 3, () => {
      const C = [TEAL, CREAM, RED, GOLD, PLUM, GREEN]; for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) { const a = r / 5, b = (r + 1) / 5, l = i / 4 + (r % 2 ? .06 : -.04), m = l + .25, col = (r * 5 + i * 7) % 7; if (col > 5) continue; shape([C1(B(l, a)), C1(B(m, a)), C1(B(m, b)), C1(B(l, b))], C[col], 2); const q = B((l + m) / 2, (a + b) / 2), w = C[col] === CREAM ? RED : CREAM; if ((r + i) % 3 === 0) lozenge(q[0], q[1], 11, 0, w, C[col]); else if ((r + i) % 3 === 1) { line([[q[0] - 15, q[1] - 7], [q[0], q[1] + 2], [q[0] + 15, q[1] - 7]], 3, 0, 0, w); line([[q[0] - 15, q[1] + 5], [q[0], q[1] + 14], [q[0] + 15, q[1] + 5]], 3, 0, 0, w); } else for (const x of [-9, 0, 9]) dot(q[0] + x, q[1], 2.6, w); }
      folds([B(.1, .05), B(.06, .5), B(.02, 1)], [B(.9, .05), B(.94, .5), B(.98, 1)], 5, 1.5); shape(ring(.93, 1.08), CREAM, 1.8); });
    // little feet of the last child it carried are embroidered on the hem; fringe
    for (let i = 0; i < 17; i++) { const q = B(i / 16, 1); line([[q[0], q[1] - 2], [q[0] + Math.sin(t * 1.6 + i) * 2, q[1] + 11]], 2.6, 0, .3); }
    // the bands of its bonnet
    ch.slice(0, 2).forEach(q => { limb(q, [6, 7, 8, 9], RED, 1.8); });
    const arm = (s: Pt, hx: number, hy: number, b: number, col: string, q: Pt[]) => { const e = ik(s, [hx, hy], 116, 112, b); limb([s, mixP(s, e, .55), e, mixP(e, [hx, hy], .55), [hx, hy]], [27, 24, 21, 25, 31], col, 2.6, () => { folds([[s[0] - 14, s[1]], e], [[s[0] + 14, s[1]], [e[0] + 9, e[1] + 6]], 3, 1.3); for (const u of [.25, .5, .75]) { const z = mixP(s, e, u), w = mixP(e, [hx, hy], u); lozenge(z[0], z[1], 7, 0, CREAM, col); lozenge(w[0], w[1], 7, 0, CREAM, col); } }); /* a sleeve that is far too long */ limb(q, [15, 17, 19, 23], col, 2.2, () => line(q, 1.4)); const l = q[q.length - 1]; line([[l[0] - 21, l[1] - 3], [l[0], l[1] + 3], [l[0] + 21, l[1] - 3]], 5, 0, 0, CREAM); };
    const mitt = (hx: number, hy: number, a: number) => at(hx, hy, a, () => { shape([[-22, -14], [2, -18], [22, -12], [25, 4], [12, 17], [-16, 16]], RED, 2.4, () => { for (const x of [-12, 0, 12]) line([[x, -16], [x + 3, 0], [x, 16]], 1.4); lozenge(5, 0, 7, 0, CREAM, RED); }); shape([[-10, -13], [-4, -30], [10, -27], [9, -11]], RED, 2.2); });
    arm(T(48, 2), p.bx, p.by, -1, TEAL, ch[3]);
    // the lamp that says somebody is still awake
    at(p.bx, p.by, Math.sin(t * 1.5) * .07 + p.lean * -.2, () => { line([[0, 10], [0, 26]], 3); const g = 1 + Math.sin(t * 9) * .04; for (const [r, k] of [[62, .16], [42, .22]]) { const C = this.ctx; C.globalAlpha = k; dot(0, 58, r * g, rg ? '#ff9a3c' : '#ffe08a'); C.globalAlpha = 1; } shape([[-15, 34, 1], [0, 22, 1], [15, 34, 1]], INK, 1.6); shape([[-16, 34, 1], [16, 34, 1], [20, 78, 1], [-20, 78, 1]], rg ? '#ffb14a' : '#ffe9a0', 2.4); shape([[-6, 74], [-7, 60], [0, 44 - g * 4, 1], [7, 60], [6, 74]], rg ? RED : '#f28a3a', 1.6); line([[0, 34], [0, 44]], 1.6); line([[-10, 34], [-12, 78]], 1.8, 0, 0); line([[10, 34], [12, 78]], 1.8, 0, 0); shape([[-22, 77, 1], [22, 77, 1], [20, 86, 1], [-20, 86, 1]], INK, 1.6); });
    mitt(p.bx, p.by, p.ba);
    // the cord at its waist, where every blow leaves a knot
    { const a = B(.06, .36), b = B(.94, .36), m = mixP(a, b, .5), e: Pt = [m[0] - 18, m[1] + 104]; line([a, [m[0], m[1] + 14], b], 15, 0, 0, INK); line([a, [m[0], m[1] + 14], b], 10, 0, 0, '#e3c792'); line([[m[0], m[1] + 12], [m[0] - 12, m[1] + 60], e], 14, 0, 0, INK); line([[m[0], m[1] + 12], [m[0] - 12, m[1] + 60], e], 9, 0, 0, '#e3c792'); for (const x of [-7, 0, 7]) line([[e[0] + x * .4, e[1]], [e[0] + x, e[1] + 20]], 3, 0, .4); const at3: Pt[] = [[m[0] - 52, m[1] + 9], [m[0], m[1] + 14], [m[0] + 52, m[1] + 9]]; at3.forEach((q, i) => tied(this.ties[i] ?? null, q[0], q[1], 19)); }
    // bonnet, pillow and face
    const N = T(-4, -34); at(N[0], N[1], p.lean * .3 + p.hd, () => {
      // two rockers of a cradle, worn like antlers
      for (const s of [-1, 1]) { const w = '#a8683c'; limb([[s * 30, -96], [s * 52, -128], [s * 92, -146], [s * 116, -190]], [9, 9, 8, 4], w, 2.4, () => line([[s * 34, -100], [s * 56, -126], [s * 90, -144]], 1.3)); limb([[s * 56, -130], [s * 52, -164], [s * 66, -192]], [7, 6, 3], w, 2.2); limb([[s * 88, -146], [s * 94, -172], [s * 86, -200]], [6, 5, 3], w, 2.1); for (const [x, y, q] of [[60, -186, 0], [90, -196, 1], [114, -186, 2]]) { const sw = Math.sin(t * 2 + q + s) * 3; line([[s * x, y], [s * x + sw, y + 26]], 1.8, 0, 0); if (q === 1) lozenge(s * x + sw, y + 33, 9, 0, GOLD, RED); else shape([[s * x + sw - 7, y + 25, 1], [s * x + sw + 7, y + 25, 1], [s * x + sw + 8, y + 42], [s * x + sw - 8, y + 42]], q ? TEAL : RED, 1.6); } }
      shape([[-54, 4], [-70, -40], [-58, -92], [-18, -118], [22, -118], [60, -92], [72, -40], [56, 4], [0, 18]], night, 2.8, () => { for (let i = -4; i < 5; i++) line([[i * 15, -120], [i * 17, -60], [i * 13, 18]], 1.3); });
      const ruff = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 6.283, r = i % 2 ? 1.1 : .97; return [Math.sin(a) * 58 * r, -44 - Math.cos(a) * 58 * r] as Pt; }); shape(ruff, CREAM, 2.2);
      shape([[-42, -78, 1], [0, -86], [42, -78, 1], [47, -42], [41, -6, 1], [0, 2], [-41, -6, 1], [-47, -42]], skin, 2.6, () => { line([[-36, -72], [-40, -42], [-35, -12]], 1.2); line([[36, -72], [40, -42], [35, -12]], 1.2); });
      for (const x of [-18, 18]) dot(x * 1.62, -28, 8, rg ? '#e8583f' : '#f2b09c'); const j = Math.max(0, p.jaw);
      // eyes: sewn shut while it dreams, two buttons when it is awake
      for (const x of [-18, 18]) if (rg) { dot(x, -46, 12, INK); dot(x, -46, 9.6, '#ffe08a'); for (const [a, b] of [[-3, -3], [3, 3], [3, -3], [-3, 3]]) dot(x + a, -46 + b, 1.7, INK); line([[x - 13, -62 - (x < 0 ? 5 : -5)], [x + 13, -62 + (x < 0 ? 5 : -5)]], 3.6, .2, .2); } else { line([[x - 12, -48], [x, -40], [x + 12, -48]], 3.4, .2, .2); for (const a of [-8, 0, 8]) line([[x + a, -43 + (a ? -2 : 0)], [x + a * 1.35, -34]], 2, 0, .4); line([[x - 11, -61], [x, -65], [x + 11, -61]], 2.4, .3, .3); }
      if (j > .25) shape([[-13, -20], [0, -25], [13, -20], [10, -16 + j * 13], [-10, -16 + j * 13]], '#3b1c2c', 2); else line([[-12, -18], [0, -13], [12, -18]], 3, .3, .3); for (const x of [-13, -4, 5, 13]) line([[x, -23], [x + 1, -13 + (j > .25 ? 0 : 1)]], 1.5, 0, 0);
      shape([[-22, 6], [-4, 2], [0, 9], [4, 2], [22, 6], [24, 26], [4, 16], [0, 21], [-4, 16], [-24, 26]], RED, 2.2);
    });
    // a warming pan full of coals, on a stick as long as a bed
    arm(T(-44, 2), p.ax, p.ay, 1, PLUM, ch[2]);
    at(p.ax, p.ay, p.aa, () => { shape([[-128, -5, 1], [76, -6, 1], [76, 6, 1], [-128, 5, 1]], '#a8683c', 2.2, () => line([[-122, 0], [72, 0]], 1.3)); for (const x of [-116, -40, 40]) shape([[x, -8, 1], [x + 9, -8, 1], [x + 9, 8, 1], [x, 8, 1]], GOLD, 1.7); dot(108, 0, 37, INK); dot(108, 0, 34, rg ? '#e8683a' : '#d98a4a'); dot(108, 0, 24, INK); dot(108, 0, 22, rg ? '#f0884a' : '#e8a864'); for (let i = 0; i < 8; i++) { const a = i * .785; dot(108 + Math.cos(a) * 13, Math.sin(a) * 13, 3.6, rg ? '#ffe9a0' : '#7a2f1c'); } dot(108, 0, 4, rg ? '#ffe9a0' : '#7a2f1c'); if (rg) for (let i = 0; i < 5; i++) { const u = (t * 1.1 + i / 5) % 1; dot(92 + i * 9, -20 - u * 46, 4 * (1 - u) + 1, i % 2 ? GOLD : RED); } });
    mitt(p.ax, p.ay, p.aa);
  }
  private pen?: C2; private get ctx() { return this.pen!; }
}
export { FOE as WAITER };
