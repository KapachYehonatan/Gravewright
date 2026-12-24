// The Last Host. He was asked to keep the candles lit until the guests arrived, and nobody told him to stop.
import { C2, Pt, use, shape, limb, line, folds, lozenge, dot, at, ik, lerp, mixP, INK } from './pen'; import { Chain, Pose, Rig, FOE } from './rig';
/** Where the five candles stand on his antlers, seen from the root of his neck. */
const WICKS: Pt[] = [[-104, -150], [-56, -192], [0, -126], [60, -194], [108, -148]];
const flame = (x: number, y: number, t: number, k = 1) => { const s = Math.sin(t * 8 + x) * 3 * k; shape([[x - 7 * k, y], [x - 8 * k, y - 13 * k], [x + s, y - 34 * k, 1], [x + 8 * k, y - 13 * k], [x + 7 * k, y], [x, y + 3 * k]], '#f6a93a', 1.8); shape([[x - 3.6 * k, y], [x + s * .4, y - 19 * k, 1], [x + 3.6 * k, y]], '#fff6d4', 0); };
export class Host implements Rig {
  chains = [new Chain(6, 16, 30, 9), new Chain(6, 16, 30, 10), new Chain(4, 24, 52, 9), new Chain(4, 24, 52, 11)]; rage = 0; box: [number, number, number, number] = [-440, -600, 860, 640]; /** Which candles burn. */ lit = [true, true, true, true, true]; private last: Pose = FOE.idle[0][1]; private t = 0;
  private T(p: Pose, x: number, y: number): Pt { const c = Math.cos(p.lean), s = Math.sin(p.lean); return [p.cx + c * x - s * y, p.cy + s * x + c * y]; }
  private neck(p: Pose): Pt { return this.T(p, 0, -34); }
  private H(p: Pose, x: number, y: number): Pt { const n = this.neck(p), a = p.lean * .3 + p.hd, c = Math.cos(a), s = Math.sin(a); return [n[0] + c * x - s * y, n[1] + s * x + c * y]; }
  /** Every flame that is still burning, for the light they throw. */
  flames(): Pt[] { return WICKS.filter((_, i) => this.lit[i]).map(([x, y]) => this.H(this.last, x, y - 34)); }
  anchor(p: Pose): Pt[] { return [this.T(p, -20, 24), this.T(p, 14, 26), mixP([p.cx, p.cy], [p.ax, p.ay], .45), mixP([p.cx, p.cy], [p.bx, p.by], .45)]; }
  tip(p: Pose): [Pt, Pt] { const q = (d: number): Pt => [p.ax + Math.cos(p.aa) * d, p.ay + Math.sin(p.aa) * d]; return [q(40), q(98)]; }
  draw(c: C2, p: Pose, t: number) {
    use(c); this.last = p; this.t = t; const wax = this.rage ? '#f7d9a0' : '#efe0b8', deep = this.rage ? '#d98a4a' : '#c9ae78', red = '#8e2233', gold = '#e3b04b', T = (x: number, y: number) => this.T(p, x, y), ch = this.chains.map(k => k.p);
    // a robe that has been dripping for sixty years
    const X = p.x, w = Math.sin(t * 1.5) * 4, n = 11, hem = Array.from({ length: n }, (_, i): Pt => { const u = i / (n - 1); return [X - 104 + u * 236 + (p.cx + 22) * .1, i % 2 ? 6 : -13 - (i % 4) * 4, i === 0 || i === n - 1 ? 1 : 0] as unknown as Pt; }), L1: Pt = [lerp(p.cx, X, .5) - 46 + w, lerp(p.cy, 0, .48)], R1: Pt = [lerp(p.cx, X, .5) + 62 + w, lerp(p.cy, 0, .48)];
    shape([T(-34, -14), T(-40, 32), L1, ...hem, R1, T(42, 32), T(38, -14), T(0, -28)], wax, 2.8, () => {
      folds([T(-28, 8), L1, hem[0]], [T(32, 8), R1, hem[n - 1]], 9, 1.4);
      for (let i = 0; i < 9; i++) { const u = (i + .5) / 9, a = mixP(T(-34, 30), T(38, 30), u), b = mixP(L1, R1, u), l = .35 + (i * 7 % 5) * .13; limb([a, mixP(a, b, .55), mixP(b, hem[i + 1] ?? b, l)], [3, 4.5, 7.5], deep, 0); }
      const up = hem.map(q => [q[0], -46] as unknown as Pt); line(up, 15, 0, 0, red); for (let i = 0; i < 11; i++) lozenge(X - 96 + i * 22, -46, 8.5, 0, gold, red); });
    // the sash of the one who welcomes everybody
    limb([T(-36, -8), T(2, 18), T(42, 38)], [11, 12, 11], red, 2); for (let i = 0; i < 5; i++) { const q = mixP(T(-30, -5), T(36, 35), (i + .5) / 5); lozenge(q[0], q[1], 7.5, p.lean + .5, gold, '#f1e2bd'); }
    [ch[0], ch[1]].forEach((q, i) => limb(q, [6, 7, 7, 8], i ? red : '#bf3423', 1.6));
    const arm = (s: Pt, hx: number, hy: number, b: number, rag: Pt[]) => { const e = ik(s, [hx, hy], 100, 100, b); limb([mixP(s, e, .55), e, mixP(e, [hx, hy], .5), [hx, hy]], [9, 10, 7.5, 7], wax, 2.1, () => line([mixP(s, e, .7), e, mixP(e, [hx, hy], .8)], 1.2)); limb([s, mixP(s, e, .5), mixP(s, e, .9)], [20, 19, 20], wax, 2.1); shape([mixP(s, e, .4), [...rag[3], 1] as unknown as Pt, [rag[2][0] + 13, rag[2][1] - 9], [rag[3][0] + 27, rag[3][1] - 4, 1] as unknown as Pt, mixP(s, e, .94)], wax, 2, () => { folds(rag.slice(0, 3), rag.slice(0, 3).map(q => [q[0] + 15, q[1]] as unknown as Pt), 3, 1.1); }); for (let i = 0; i < 3; i++) { const q = mixP(e, [hx, hy], .25 + i * .28); limb([[q[0], q[1] + 5], [q[0], q[1] + 13 + i % 2 * 6]], [3, 3.6], wax, 1.3); } };
    const hand = (hx: number, hy: number, a: number) => at(hx, hy, a, () => { shape([[-11, -8], [2, -11], [11, -7], [12, 5], [2, 10], [-10, 7]], wax, 1.9); for (let i = 0; i < 3; i++) line([[1 + i * 4, -10 + i], [3 + i * 4, 8 - i]], 1.2); });
    arm(T(28, -8), p.bx, p.by, -1, ch[3]); at(p.bx, p.by, p.ba, () => { shape([[4, -9], [20, -12], [34, -7], [21, -3], [36, 1], [20, 3], [30, 11], [12, 9]], wax, 1.7); }); hand(p.bx, p.by, p.ba);
    arm(T(-30, -6), p.ax, p.ay, 1, ch[2]);
    // the snuffer: a brass bell on a long handle, with one coal still in it
    at(p.ax, p.ay, p.aa, () => { shape([[-58, -4, 1], [48, -3.6, 1], [48, 3.6, 1], [-58, 4, 1]], '#6b4029', 1.8); for (const x of [-52, -20, 34]) shape([[x, -6, 1], [x + 7, -6, 1], [x + 7, 6, 1], [x, 6, 1]], gold, 1.5); shape([[46, -6, 1], [56, -10], [78, -20], [98, -25, 1], [102, 0], [98, 25, 1], [78, 20], [56, 10], [46, 6, 1]], gold, 2.4, () => { line([[60, -8], [80, -15], [95, -19]], 1.4); line([[60, 9], [80, 16], [95, 20]], 1.4); line([[88, -22], [92, 0], [88, 22]], 3, 0, 0, red); }); shape([[96, -17], [103, -10], [105, 2], [102, 12], [96, 17], [93, 0]], '#f0642a', 1.6); dot(100, 0, 4.4, '#ffe9a0'); });
    hand(p.ax, p.ay, p.aa);
    // a collar, a neck, and a face that somebody modelled from memory
    at(p.cx, p.cy, p.lean, () => shape([[-48, -14], [-18, -30], [0, -33], [20, -30], [50, -14], [40, 4], [0, 14], [-40, 4]], '#f7ecd2', 2.2, () => { for (let i = -4; i <= 4; i++) lozenge(i * 10, -6 - Math.abs(i) * 1.2 + 6, 6.5, 0, red, '#f7ecd2'); }));
    const N = this.neck(p), a = p.lean * .3 + p.hd; limb([T(0, -20), N, this.H(p, 0, -10)], [12, 11, 12], wax, 1.8);
    at(N[0], N[1], a, () => {
      const horn = (s: number) => { limb([[s * 14, -66], [s * 44, -84], [s * 76, -108], [s * 104 + (s > 0 ? 4 : 0), -132]], [9, 8.5, 7.5, 8], wax, 2.1); limb([[s * 40, -84], [s * 50, -124], [s * 58, -174]], [7.5, 7, 7.5], wax, 2.1); for (const [x, y, l] of [[34, -78, 15], [62, -98, 21], [86, -114, 13]]) limb([[s * x, y + 5], [s * x, y + l]], [3.4, 4], wax, 1.3); }; horn(-1); horn(1);
      shape([[-23, -12], [-29, -38], [-22, -64], [0, -74], [23, -64], [30, -38], [24, -12], [10, 1], [-10, 1]], wax, 2.5, () => { folds([[13, -70], [22, -38], [13, 0]], [[30, -66], [32, -38], [24, 0]], 4, 1); });
      shape([[-26, -58, 1], [0, -70], [27, -58, 1], [25, -68], [0, -82], [-25, -68]], red, 1.8); for (let i = -2; i <= 2; i++) lozenge(i * 9.5, -72 + Math.abs(i) * 3, 6, i * .16, gold, '#f7ecd2');
      const wide = this.rage > 0; for (const x of [-12, 11]) { if (wide) { shape([[x - 7, -38], [x, -44], [x + 7, -38], [x, -32]], '#2a1626', 1.6); dot(x, -38, 2.6, '#ffb52e'); } else line([[x - 7, -39], [x, -35], [x + 7, -39]], 2.6, .1, .1); line([[x - 8, -48 - (wide ? 4 : 0)], [x, -51 - (wide ? 4 : 0)], [x + 8, -48]], 1.8, .2, .2); limb([[x + 1, -31], [x + 2, -20], [x + 1, -11 + Math.sin(t + x) * 2]], [1.8, 2.6, 4], deep, 1.1); }
      line([[0, -36], [-4, -25], [1, -24]], 1.7); const j = Math.max(0, p.jaw); if (j > .3) shape([[-9, -14], [0, -17], [9, -14], [6, -8 + j * 5], [-6, -8 + j * 5]], '#4a1626', 1.6); else line([[-8, -14], [0, -11.5], [9, -15]], 2, .1, .1);
      WICKS.forEach(([x, y], i) => { const h = i === 2 ? 66 : 26 + (i * 5 % 3) * 5; shape([[x - 9, y + h - 14, 1], [x - 8, y - 4, 1], [x + 8, y - 4, 1], [x + 9, y + h - 14, 1], [x, y + h - 9]], '#fbf1d2', 1.8, () => line([[x + 4, y], [x + 4, y + 10]], 1.2)); limb([[x - 6, y - 2], [x - 7, y + 9]], [2.4, 3.2], '#fbf1d2', 1.1); line([[x, y - 3], [x + 1, y - 11]], 2.2, 0, 0); if (this.lit[i]) flame(x, y - 8, t); else line([[x + 1, y - 13], [x + 7 + Math.sin(t * 2 + i) * 4, y - 28], [x + Math.sin(t * 1.6 + i) * 8, y - 48]], 2.6, .2, .7, '#b7a6b4'); });
    });
    void INK; void this.t;
  }
}
export { FOE as HOST };
