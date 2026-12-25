// Vavrin, the ferryman of Rekava. He has been standing under the ice for forty-four days, and the grain has begun to grow on him.
import { C2, Pt, use, shape, limb, line, folds, lozenge, dot, at, ik, lerp, mixP, INK } from './pen'; import { Chain, Pose, Rig, FOE, Img } from './rig'; void (0 as unknown as Img);
const ICE = '#dff1f0', ICE2 = '#a9d3d8', DEEP = '#0b2230';
/** One ear of wheat, from its root to its tip. */
const ear = (x: number, y: number, a: number, h: number, t: number, col: string, dk: string) => at(x, y, a + Math.sin(t * 1.3 + x) * .05, () => {
  line([[0, 4], [3, -h * .5], [0, -h]], 3.6, 0, 0); line([[0, 4], [3, -h * .5], [0, -h]], 1.8, 0, 0, dk); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) shape([[0, -h + 4 + i * 10], [s * 9, -h - 6 + i * 10], [s * 7, -h - 16 + i * 10, 1], [0, -h - 6 + i * 10]], col, 1.3); shape([[-4, -h + 2], [0, -h - 20, 1], [4, -h + 2]], col, 1.3); });
export class Ferryman implements Rig {
  chains = [new Chain(6, 15, 30, 9), new Chain(6, 17, 32, 10), new Chain(5, 22, 46, 9), new Chain(5, 20, 48, 11)]; rage = 0; box: [number, number, number, number] = [-440, -600, 860, 680]; /** 0 he stands in the open water, 1 he is under the ice. */ sunk = 0;
  private T(p: Pose, x: number, y: number): Pt { const c = Math.cos(p.lean), s = Math.sin(p.lean); return [p.cx + c * x - s * y, p.cy + s * x + c * y]; }
  private H(p: Pose, x: number, y: number): Pt { const n = this.T(p, 0, -34), a = p.lean * .3 + p.hd, c = Math.cos(a), s = Math.sin(a); return [n[0] + c * x - s * y, n[1] + s * x + c * y]; }
  anchor(p: Pose): Pt[] { return [this.T(p, -34, 10), this.T(p, 30, 14), mixP([p.cx, p.cy], [p.ax, p.ay], .4), mixP([p.cx, p.cy], [p.bx, p.by], .4)]; }
  tip(p: Pose): [Pt, Pt] { const q = (d: number): Pt => [p.ax + Math.cos(p.aa) * d, p.ay + Math.sin(p.aa) * d + this.sunk * 430]; return [q(44), q(104)]; }
  draw(c: C2, p: Pose, t: number) {
    use(c); const X = p.x * .5, bob = Math.sin(t * 1.8) * 2;
    // the hole he stands in: black water, and the broken edge of the ice behind him
    const rim = (r: number, sy: number, n: number, k: number): Pt[] => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, q = r * (1 + ((i * 7 + k) % 5 - 2) * .045); return [X + Math.cos(a) * q, 8 + Math.sin(a) * q * sy, 1] as unknown as Pt; });
    if (this.sunk < .98) { shape(rim(150, .22, 18, 0), ICE, 2.6); shape(rim(132, .19, 16, 2), DEEP, 2); line([[X - 88, 2 + bob * .4], [X - 40, -4 + bob * .4], [X - 6, 0]], 2.4, .3, .4, '#4f8c92'); line([[X + 30, 20 - bob * .4], [X + 70, 16], [X + 100, 8]], 2.4, .3, .4, '#4f8c92'); }
    else { /* only a shadow, and what it breathes out */ shape(rim(120 + bob * 3, .17, 20, 1), 'rgba(11,34,48,.62)', 0); for (let i = 0; i < 6; i++) { const u = (t * .7 + i / 6) % 1; dot(X - 60 + i * 24 + Math.sin(t * 3 + i) * 5, 10 - Math.sin(i * 2) * 8, 2 + 5 * u, i % 2 ? ICE : ICE2); } }
    if (this.sunk > .98) return;
    c.save(); c.beginPath(); c.rect(-700, -1000, 1400, 1012); c.clip(); c.translate(0, this.sunk * 430); this.body(p, t); c.restore();
    // the near edge of the ice, in front of him
    const floe = (x: number, y: number, w: number, a: number) => at(X + x, y + bob * (x > 0 ? 1 : -1), a, () => { shape([[-w, 4, 1], [-w * .7, -9, 1], [w * .6, -11, 1], [w, 1, 1], [w * .8, 12, 1], [-w * .8, 14, 1]], ICE, 2.3, () => { line([[-w * .5, -4], [w * .3, -5]], 1.3, .3, .4, '#7fb4bd'); shape([[-w, 4, 1], [w, 1, 1], [w * .8, 14, 1], [-w * .8, 16, 1]], ICE2, 0); }); });
    floe(-92, 21, 46, -.08); floe(4, 32, 50, .03); floe(96, 23, 42, .1);
  }
  private body(p: Pose, t: number) {
    const coat = this.rage ? '#1f4a52' : '#2b4a66', dk = this.rage ? '#12303a' : '#1c3149', skin = this.rage ? '#a8d2b4' : '#a7c4be', red = '#a8322a', gold = '#e3b04b', wheat = this.rage ? '#bcd66a' : '#f0c659', stem = this.rage ? '#4f7f3a' : '#94611a', T = (x: number, y: number) => this.T(p, x, y), ch = this.chains.map(k => k.p), X = p.x * .5;
    // what grows on his back
    const S = T(0, 0); void S; for (const [x, y, a, h] of [[-62, -14, -.62, 74], [-46, -26, -.32, 104], [-24, -34, -.1, 88], [54, -20, .5, 92], [70, -8, .78, 66]]) { const q = T(x, y); ear(q[0], q[1], p.lean + a, h, t, wheat, stem); }
    // a ferryman's long coat, heavy with water, going straight down into the river
    const L: Pt = [lerp(p.cx, X, .62) - 74, lerp(p.cy, 0, .62)], R: Pt = [lerp(p.cx, X, .62) + 80, lerp(p.cy, 0, .62)], w0: Pt = [X - 98, 30], w1: Pt = [X + 100, 30];
    shape([T(-52, -20), T(-58, 30), L, w0, w1, R, T(60, 30), T(54, -20), T(0, -32)], coat, 2.9, () => {
      folds([T(-44, 0), L, w0], [T(50, 0), R, w1], 8, 1.5); line([T(4, -20), mixP(L, R, .52), mixP(w0, w1, .52)], 9, 0, 0, dk); line([T(4, -20), mixP(L, R, .52), mixP(w0, w1, .52)], 2, 0, 0);
      for (let i = 0; i < 5; i++) { const q = mixP(T(-4, 6), mixP(L, R, .46), i / 4); dot(q[0], q[1], 5.2, gold); }
      const y0 = -64; line([[X - 130, y0 + 12], [X - 40, y0 + 20], [X + 40, y0 + 20], [X + 130, y0 + 12]], 17, 0, 0, red); for (let i = 0; i < 11; i++) lozenge(X - 100 + i * 20, y0 + 18 - Math.abs(i - 5) * .8, 7.5, 0, gold, red);
      // frost has climbed up from the water
      shape([[X - 140, 40, 1], [X - 130, -26, 1], [X - 96, -8], [X - 76, -38, 1], [X - 44, -6], [X - 14, -30, 1], [X + 14, -4], [X + 46, -36, 1], [X + 74, -8], [X + 104, -30, 1], [X + 140, 40, 1]], ICE, 1.8); });
    // river weed
    ch.slice(0, 2).forEach((q, i) => limb(q, [5, 7, 6, 7, 5], i ? '#3f6f4a' : '#5c7f4f', 1.6, () => line(q, 1.2)));
    // a net over one shoulder, and the end of a rope where the bell used to hang
    limb([T(-50, -14), T(0, 14), T(54, 44)], [12, 14, 12], '#7a5a3a', 2, () => { for (let i = 0; i < 9; i++) { const q = mixP(T(-52, -16), T(56, 46), i / 8); line([[q[0] - 12, q[1] - 10], [q[0] + 12, q[1] + 10]], 1.4); line([[q[0] + 10, q[1] - 12], [q[0] - 10, q[1] + 12]], 1.4); } });
    const arm = (s: Pt, hx: number, hy: number, b: number, q: Pt[], i: number) => { const e = ik(s, [hx, hy], 104, 100, b); limb([mixP(s, e, .6), e, mixP(e, [hx, hy], .55), [hx, hy]], [11, 12, 10, 9], skin, 2.2, () => line([mixP(s, e, .7), e, mixP(e, [hx, hy], .8)], 1.2)); limb([s, mixP(s, e, .5), e, mixP(e, [hx, hy], .34)], [25, 23, 21, 23], coat, 2.4, () => folds([[s[0] - 14, s[1]], e], [[s[0] + 14, s[1]], [e[0] + 9, e[1] + 6]], 3, 1.2)); const u = mixP(e, [hx, hy], .3); at(u[0], u[1], Math.atan2(hy - e[1], hx - e[0]), () => { shape([[-9, -24, 1], [6, -23, 1], [6, 23, 1], [-9, 24, 1]], red, 2); lozenge(-1, -10, 6, 0, gold, red); lozenge(-1, 8, 6, 0, gold, red); }); for (let j = 0; j < 4; j++) { const z = mixP(s, e, .35 + j * .2), l = 16 + (j * 5 + i * 3) % 4 * 7; shape([[z[0] - 5, z[1] + 17, 1], [z[0] + 1, z[1] + 17 + l, 1], [z[0] + 6, z[1] + 17, 1]], ICE, 1.4); } limb(q, [4, 6, 5, 6], '#5c7f4f', 1.4); };
    const hand = (hx: number, hy: number, a: number) => at(hx, hy, a, () => { shape([[-13, -10], [2, -13], [13, -8], [14, 6], [2, 12], [-12, 9]], skin, 2); for (let i = 0; i < 3; i++) line([[0 + i * 5, -11 + i], [2 + i * 5, 10 - i]], 1.3); });
    arm(T(40, -8), p.bx, p.by, -1, ch[3], 1); at(p.bx, p.by, p.ba, () => shape([[4, -11], [22, -15], [38, -9], [24, -4], [41, 1], [23, 4], [34, 14], [13, 11]], skin, 1.8)); hand(p.bx, p.by, p.ba);
    arm(T(-40, -8), p.ax, p.ay, 1, ch[2], 0);
    // the ferry pole, with the hook that catches the far bank
    at(p.ax, p.ay, p.aa, () => { shape([[-176, -4.4, 1], [58, -5, 1], [58, 5, 1], [-176, 4.4, 1]], '#7a4a2c', 2, () => line([[-170, 0], [54, 0]], 1.2)); for (const x of [-150, -60, 30]) shape([[x, -7, 1], [x + 9, -7, 1], [x + 9, 7, 1], [x, 7, 1]], red, 1.6); for (let i = 0; i < 5; i++) shape([[-130 + i * 26, 4, 1], [-126 + i * 26, 15 + i * 5 % 9, 1], [-121 + i * 26, 4, 1]], ICE, 1.2);
      shape([[50, -9, 1], [74, -8, 1], [112, -2, 1], [74, 8, 1], [50, 9, 1]], '#c9d3cf', 2.2, () => line([[56, 0], [100, -1]], 1.3)); shape([[62, 5, 1], [74, 24], [66, 44], [44, 48, 1], [40, 40, 1], [56, 36], [60, 24], [50, 8, 1]], '#c9d3cf', 2.2); });
    hand(p.ax, p.ay, p.aa);
    // sheepskin collar, neck and face
    at(p.cx, p.cy, p.lean, () => { shape([[-62, -14], [-34, -34], [0, -38], [36, -34], [64, -12], [48, 10], [0, 18], [-46, 10]], '#e9dfc6', 2.4, () => { for (let i = 0; i < 12; i++) line([[-50 + i * 9, -14 + (i % 3) * 8], [-46 + i * 9, -8 + (i % 3) * 8], [-49 + i * 9, -3 + (i % 3) * 8]], 1.3); }); line([[8, 8], [14, 34], [6, 60], [12, 84]], 6.4, 0, 0); line([[8, 8], [14, 34], [6, 60], [12, 84]], 3.6, 0, 0, '#c9a56a'); for (const x of [-4, 1, 6]) line([[12, 82], [12 + x, 94]], 2, 0, .4, '#c9a56a'); });
    const N = T(0, -34), a = p.lean * .3 + p.hd, j = Math.max(0, p.jaw); at(N[0], N[1], a, () => {
      shape([[-26, -8], [-33, -34], [-26, -62], [0, -72], [27, -62], [32, -34], [25, -8], [0, 4]], skin, 2.5, () => folds([[12, -66], [22, -36], [12, 0]], [[30, -62], [33, -36], [24, 0]], 4, 1.1));
      // eyes that the river has washed out
      for (const x of [-13, 12]) { shape([[x - 9, -38], [x, -45], [x + 9, -38], [x, -31]], '#16303a', 1.7); dot(x, -38, this.rage ? 4.4 : 3.6, this.rage ? '#d6ff9a' : '#f3fbf6'); line([[x - 11, -47 - (x < 0 ? 4 : 0)], [x, -52], [x + 11, -47 - (x > 0 ? 4 : 0)]], 3.2, .2, .2); }
      shape([[-1, -36], [-8, -20], [2, -17], [6, -21]], skin, 1.7);
      if (j > .25) shape([[-11, -10], [0, -14], [11, -10], [8, -2 + j * 8], [-8, -2 + j * 8]], '#10222e', 1.7);
      // a beard of icicles
      const by = j * 7; for (let i = 0; i < 9; i++) { const u = (i - 4) / 4, x = u * 27, l = 48 - Math.abs(u) * 26 + (i * 5 % 3) * 5; shape([[x - 6, -13 + Math.abs(u) * -12 + by, 1], [x - 1 + Math.sin(t * 1.5 + i) * .8, l - 4 + by, 1], [x + 6, -13 + Math.abs(u) * -12 + by, 1]], i % 2 ? ICE2 : ICE, 1.6); } shape([[-24, -20], [-10, -17], [0, -20], [11, -17], [24, -20], [14, -9], [0, -13], [-14, -9]], ICE, 1.7);
      // the cap that the town gave him for thirty years on the river
      shape([[-34, -58, 1], [-36, -76], [0, -86], [36, -76], [35, -58, 1], [0, -66]], '#e9dfc6', 2.3, () => { for (let i = 0; i < 9; i++) line([[-30 + i * 8, -76], [-28 + i * 8, -69], [-31 + i * 8, -63]], 1.3); }); shape([[-30, -78, 1], [-32, -108], [-8, -124], [22, -118], [31, -100], [30, -78, 1], [0, -86]], red, 2.4, () => { for (let i = -2; i <= 2; i++) lozenge(i * 12, -97 + Math.abs(i) * 2, 7.5, 0, gold, red); }); shape([[-31, -108, 1], [-22, -134, 1], [-14, -113], [0, -142, 1], [8, -116], [22, -130, 1], [30, -103, 1], [0, -119]], ICE, 1.7);
    });
    void INK;
  }
}
export { FOE as FERRY };
