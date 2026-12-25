// The Tally. Six cupboards that climbed out of the room under the chapel, one for every ten years of the war. They keep records, and one box is still empty.
import { C2, Pt, use, shape, limb, line, lozenge, dot, at, ik, lerp, mixP } from './pen'; import { Chain, Pose, Rig, Key } from './rig';
const INK = '#1d1420', WOOD = '#8a5432', WOOD2 = '#6b3d26', DARK = '#2a1a26', CREAM = '#fbf0d6', SHADE = '#d9c3a4', GOLD = '#e8b13c', RED = '#b8352c', TEAL = '#1f6a74';
/** x where it stands; up how far off the ground; lean; a and b the ends of its two sleeves; open the doors, 0 to 1; box how far the drawer is out; spill the lowest doors only. */
const rest: Pose = { x: 0, up: 0, lean: -.02, ax: -176, ay: -168, bx: 168, by: -150, open: 0, box: 0, spill: 0, look: 0, step: 0 }, K = (o: Pose): Pose => ({ ...rest, ...o });
export const TALLY: Record<string, Key[]> = {
  idle: [[0, K({ lean: -.045, ax: -182, ay: -160, step: -1 })], [1, K({ lean: .045, ax: -168, ay: -178, by: -164, step: 1 })]],
  brace: [[0, K({ x: 10, lean: .03, ax: -64, ay: -258, bx: 40, by: -196, look: -.6 })], [1, K({ x: 10, lean: .045, ax: -58, ay: -250, bx: 46, by: -204, look: -.6 })]],
  reach: [[0, K({ x: -22, lean: -.17, ax: -268, ay: -232, bx: -196, by: -120, open: .16, look: .6 })], [1, K({ x: -26, lean: -.2, ax: -282, ay: -218, bx: -206, by: -106, open: .24, look: .6 })]],
  off: [[0, K({ x: 24, lean: .2, ax: -120, ay: -330, bx: 214, by: -208, open: .4, step: 1 })], [1, K({ x: 20, lean: .13, ax: -140, ay: -300, bx: 204, by: -180, open: .3, step: 1 })]],
  // both sleeves come down from above
  claw: [[0, rest], [1, K({ x: 22, lean: .16, ax: -36, ay: -548, bx: 130, by: -430, look: .5 })], [1.5, K({ x: 4, lean: -.02, ax: -196, ay: -500, bx: 60, by: -400, look: .8 })], [2, K({ x: -30, lean: -.24, ax: -292, ay: -122, bx: -40, by: -210, look: 1, open: .2 })], [3, K({ x: -30, lean: -.22, ax: -262, ay: -34, bx: -30, by: -180, look: .7, open: .1 })]],
  // a door is thrown open, like a slap
  sweep: [[0, rest], [1, K({ x: 18, lean: .08, ax: -58, ay: -330, bx: 180, by: -230, look: -.4 })], [1.5, K({ x: 0, lean: -.04, ax: -120, ay: -300, bx: 180, by: -210, look: .3, open: .2 })], [2, K({ x: -46, lean: -.12, ax: -224, ay: -300, bx: 170, by: -180, look: 1, open: .8 })], [3, K({ x: -40, lean: -.1, ax: -230, ay: -270, bx: 170, by: -180, look: .8, open: .66 })]],
  // the whole weight of it leans back, and falls forward
  gore: [[0, rest], [1, K({ x: 46, up: 0, lean: .34, ax: -30, ay: -330, bx: 230, by: -90, look: .6 })], [1.5, K({ x: 20, up: 26, lean: .08, ax: -120, ay: -330, bx: 190, by: -190, look: .8 })], [2, K({ x: -70, up: 0, lean: -.4, ax: -330, ay: -40, bx: -190, by: -30, look: 1, open: .3 })], [3, K({ x: -60, lean: -.3, ax: -290, ay: -30, bx: -160, by: -26, look: .7, open: .1 })]],
  // one long sleeve goes past everybody, low, towards the child
  grab: [[0, rest], [1, K({ x: 20, lean: .1, ax: -90, ay: -60, bx: 190, by: -80, look: .4, spill: .3 })], [1.5, K({ x: 0, lean: -.1, ax: -230, ay: -96, bx: 150, by: -90, look: .8, spill: .6 })], [2, K({ x: -34, lean: -.26, ax: -420, ay: -150, bx: 90, by: -110, look: 1, spill: 1 })], [3, K({ x: -24, lean: -.16, ax: -300, ay: -190, bx: 110, by: -130, look: .6, spill: .5 })]],
  // the lowest doors spill everything they hold
  wave: [[0, rest], [1, K({ x: 24, up: 34, lean: .14, ax: -60, ay: -420, bx: 150, by: -430, look: .4 })], [1.5, K({ x: 0, up: 44, lean: 0, ax: -120, ay: -440, bx: 110, by: -440, look: .8, spill: .3 })], [2, K({ x: -14, up: 0, lean: -.1, ax: -230, ay: -60, bx: 170, by: -50, look: 1, spill: 1 })], [3, K({ x: -14, lean: -.07, ax: -220, ay: -80, bx: 170, by: -70, look: .8, spill: .8 })]],
  // a drawer shoots out
  shoot: [[0, rest], [1, K({ x: 26, lean: .07, ax: 60, ay: -224, bx: 130, by: -224, look: -.2, box: -.12 })], [1.5, K({ x: 0, lean: -.03, ax: -20, ay: -220, bx: 140, by: -220, look: .6, box: .1 })], [2, K({ x: -26, lean: -.08, ax: -150, ay: -330, bx: 170, by: -200, look: 1, box: 1 })], [3, K({ x: -18, lean: -.05, ax: -150, ay: -300, bx: 170, by: -180, look: .6, box: .7 })]],
  // all six doors, at the same moment
  throw: [[0, rest], [1, K({ x: 30, up: 0, lean: .12, ax: -20, ay: -300, bx: 24, by: -240, look: -1, open: -.02 })], [1.5, K({ x: 10, up: 30, lean: .02, ax: -110, ay: -420, bx: 120, by: -420, look: .4, open: .15 })], [2, K({ x: -40, up: 0, lean: -.2, ax: -290, ay: -380, bx: 200, by: -400, look: 1, open: 1, spill: 1, box: .6 })], [3, K({ x: -36, lean: -.16, ax: -280, ay: -340, bx: 200, by: -360, look: 1, open: .9, spill: .9, box: .5 })]],
  hit: [[0, K({ x: 24, lean: .2, ax: -90, ay: -330, bx: 220, by: -300, look: -.8, open: .5, spill: .3 })], [1, K({ x: 12, lean: .08, ax: -140, ay: -230, bx: 190, by: -200, open: .2 })], [2, rest]],
  roar: [[0, K({ x: 0, up: -40, lean: -.1, ax: -120, ay: -60, bx: 120, by: -60 })], [1, K({ x: 0, up: 20, lean: .06, ax: -250, ay: -470, bx: 250, by: -470, look: 1, open: 1, spill: 1 })], [2, K({ open: .1 })]],
  fall: [[0, K({ x: 10, lean: .16, ax: -120, ay: -260, bx: 180, by: -230, open: .6 })], [1, K({ x: -20, up: -70, lean: -.09, ax: -170, ay: -12, bx: 170, by: -12, open: 1, spill: 1 })]] };
/** A small cap with two strings. `s` 1 is as large as a fist. */
export const cap = (x: number, y: number, s: number, r = 0, trim = RED) => at(x, y, r, () => { shape([[-11, 7, 1], [-13, -3], [-6, -13], [5, -13], [13, -4], [12, 7, 1]], CREAM, 1.9, () => { line([[4, -13], [2, -4], [4, 8]], 1.1); line([[-4, -13], [-5, -4], [-4, 8]], 1.1); }); shape([[-12, 3, 1], [13, 3, 1], [14, 9], [-13, 9]], trim, 1.6); line([[-9, 9], [-12, 18], [-8, 25]], 1.5); line([[9, 9], [12, 17], [9, 25]], 1.5); }, s);
const petal = (x: number, y: number, r: number, a: string, b: string) => { dot(x, y, r + 2, INK); dot(x, y, r, b); for (let i = 0; i < 6; i++) at(x, y, i * 1.0472 + .52, () => shape([[r * .08, 0, 1], [r * .45, -r * .2], [r * .88, 0, 1], [r * .45, r * .2]], a, 0)); };
export class Tally implements Rig {
  chains = [new Chain(5, 17, 40, 8), new Chain(5, 17, 40, 10), new Chain(4, 15, 34, 9), new Chain(4, 15, 34, 7)]; rage = 0; box: [number, number, number, number] = [-520, -650, 860, 700];
  /** How many of its shelves have fallen silent, 0 to 3. */ still = 0; /** 1 it has sunk into the snow. */ sunk = 0;
  /** Points on the body, which stands on its feet and tips from there. */
  private T(p: Pose, x: number, y: number): Pt { const c = Math.cos(p.lean), s = Math.sin(p.lean), Y = y; return [p.x + c * x - s * Y, -44 - p.up + s * x + c * Y]; }
  anchor(p: Pose): Pt[] { return [[p.ax, p.ay], [p.bx, p.by], this.T(p, -118, -416), this.T(p, 118, -416)]; }
  tip(p: Pose): [Pt, Pt] { return [[p.ax + 26, p.ay], [p.ax - 34, p.ay + 6]]; }
  draw(c: C2, p: Pose, t: number) {
    use(c); c.save(); if (this.sunk) { c.beginPath(); c.rect(-520, -650, 1040, 656); c.clip(); c.translate(0, this.sunk * 330); }
    const T = (x: number, y: number) => this.T(p, x, y), ch = this.chains.map(q => q.p), hot = this.rage > 0, glow = hot ? '#ffcf5e' : '#f3d58a';
    // four carved feet that take turns
    for (const [x, k] of [[-84, 1], [-34, -1], [34, 1], [84, -1]]) { const a = T(x, 6), l = Math.max(0, p.step * k) * 9; shape([[a[0] - 15, a[1] - 8, 1], [a[0] + 15, a[1] - 8, 1], [a[0] + 9, a[1] + 16], [lerp(a[0], p.x + x, .7) + 17, -2 - p.up * .8 - l], [lerp(a[0], p.x + x, .7) - 17, -2 - p.up * .8 - l], [a[0] - 9, a[1] + 16]], WOOD2, 2.6); }
    const arm = (sx: number, hx: number, hy: number, bend: number, rag: Pt[]) => { const s = T(sx, -262), d = Math.hypot(hx - s[0], hy - s[1]), L = Math.max(84, d * .56), e = ik(s, [hx, hy], L, L, bend), n = 9; limb([s, mixP(s, e, .5), e, mixP(e, [hx, hy], .5), [hx, hy]], [30, 27, 23, 27, 33], CREAM, 2.8, () => { for (let i = 1; i < n; i++) { const u = i / n, q = u < .5 ? mixP(s, e, u * 2) : mixP(e, [hx, hy], u * 2 - 1); if (i % 2) lozenge(q[0], q[1], 9, 0, RED, CREAM); else { line([[q[0] - 26, q[1] - 20], [q[0], q[1] + 4], [q[0] + 24, q[1] + 22]], 1.5); } } });
      { const q = mixP(s, e, .06); dot(q[0], q[1], 25, INK); dot(q[0], q[1], 22, RED); dot(q[0], q[1], 11, CREAM); }
      // the cuff, with a row of notches, and long bands instead of fingers
      const a = Math.atan2(hy - e[1], hx - e[0]); limb(rag, [13, 12, 10, 6], CREAM, 2, () => line(rag, 1.3)); at(hx, hy, a, () => { for (const [y, r] of [[-20, -.24], [-7, -.07], [7, .07], [20, .24]]) at(12, y, r, () => shape([[-4, -6], [26, -5], [48, -3, 1], [50, 3, 1], [26, 6], [-4, 6]], CREAM, 2, () => line([[0, 0], [40, 0]], 1.1))); shape([[-14, -36, 1], [12, -34, 1], [14, 34, 1], [-14, 36, 1]], RED, 2.6, () => { for (let i = -3; i < 4; i++) line([[-8, i * 9], [8, i * 9]], 3, 0, 0, CREAM); }); }); };
    arm(96, p.bx, p.by, -1, ch[1]);
    // the frame
    const R = (x0: number, y0: number, x1: number, y1: number): Pt[] => ([[x0, y1], [x0, y0], [x1, y0], [x1, y1]] as Pt[]).map(q => { const z = T(q[0], q[1]); return [z[0], z[1], 1] as Pt; });
    shape(R(-112, -424, 112, 8), WOOD, 3.4); shape(R(94, -422, 110, 6), WOOD2, 0);
    // six cupboards. Counted from below: the first decade is the lowest on the left
    for (let r = 0; r < 3; r++) for (const s of [0, 1]) {
      const x0 = s ? 5 : -103, x1 = s ? 101 : -5, y1 = -10 - r * 136, y0 = y1 - 112, n = r * 2 + s + 1, off = n <= this.still * 2, o = Math.max(0, r ? p.open : Math.max(p.open, p.spill)) * (.86 + .14 * Math.sin(n * 2.3)), w = x1 - x0;
      if (o > .03) { shape(R(x0, y0, x1, y1), DARK, 2.4); if (!off) { const g = T((x0 + x1) / 2, y1 - 34); c.globalAlpha = .5; dot(g[0], g[1], 38, glow); c.globalAlpha = 1; }
        for (let j = 0; j < 2; j++) { const Y = y1 - j * 54; shape(R(x0 + 2, Y - 6, x1 - 2, Y), WOOD2, 1.8); for (let i = 0; i < 4; i++) { if (n === 6 && j && i === 3) continue; const q = T(x0 + 14 + i * 23, Y - 22 + Math.sin(t * 5 + i + n) * (off ? 0 : 1.4)); cap(q[0], q[1], .92, p.lean, [RED, GOLD, '#5d6675', TEAL, '#7aa0b4'][(i + n + j) % 5]); } } }
      // the door swings on its outer edge
      const k = Math.cos(Math.min(1, o) * 1.95), hx = s ? x1 : x0, dir = s ? -1 : 1, lift = Math.sin(Math.min(1, o) * 1.95) * 15, D = (u: number, y: number): Pt => { const q = T(hx + dir * w * u * k, y + (y < (y0 + y1) / 2 ? -1 : 1) * lift * u); return [q[0], q[1], 1]; };
      shape([D(0, y1), D(0, y0), D(1, y0), D(1, y1)], k < 0 ? WOOD2 : r % 2 ? '#94593a' : '#9b6340', 2.8, () => { if (k < 0) return; for (const u of [.09, .91]) line([D(u, y0 + 9), D(u, y1 - 9)], 1.8); line([D(.09, y0 + 9), D(.91, y0 + 9)], 1.8); line([D(.09, y1 - 9), D(.91, y1 - 9)], 1.8); });
      if (k > .12) { const m = D(.5, (y0 + y1) / 2); at(m[0], m[1], p.lean, () => { c.scale(k, 1); petal(0, -6, 31, off ? SHADE : CREAM, off ? '#5b4a4a' : [RED, TEAL, RED][r]); for (let i = 0; i < n; i++) line([[-(n - 1) * 5 + i * 10, 33], [-(n - 1) * 5 + i * 10, 46]], 4, 0, 0, off ? SHADE : GOLD); dot(dir * 41, 4, 5, INK); dot(dir * 41, 4, 3.4, GOLD); }); }
      else if (Math.abs(k) > .1 && k < 0) for (let i = 0; i < n; i++) { const u = .2 + i * .12; line([D(u, y0 + 40), D(u, y0 + 66)], 3, 0, 0, SHADE); }
    }
    // a drawer between the first row and the second
    { const y0 = -146, y1 = -124, b = p.box; for (const s of [1, -1]) { const x0 = s < 0 ? -103 : 5, x1 = s < 0 ? -5 : 101; if (s > 0 || Math.abs(b) < .02) { shape(R(x0, y0, x1, y1), '#a8693f', 2.2); const q = T((x0 + x1) / 2, (y0 + y1) / 2); dot(q[0], q[1], 5, INK); dot(q[0], q[1], 3.4, GOLD); } else { shape(R(x0, y0, x1, y1), DARK, 2); const X = x0 - Math.max(0, b) * 176 + Math.min(0, b) * -60; for (let i = 0; i < 5; i++) { const q = T(X + 16 + i * 20, y0 - 8); cap(q[0], q[1], .74, Math.sin(i * 3) * .4, i % 2 ? RED : TEAL); } shape(R(X, y0 - 2, x0 + 40, y1 + 4), '#a8693f', 2.6, () => { for (let i = 0; i < 24; i++) { const q = T(X + 12 + i * 9, y0 + 6), z = T(X + 12 + i * 9, y1 - 2); line([q, z], i % 5 === 4 ? 3 : 1.6, 0, 0, i % 5 === 4 ? RED : INK); } }); shape(R(X - 10, y0 - 10, X + 6, y1 + 12), '#c07a48', 2.8); const q = T(X - 2, (y0 + y1) / 2); dot(q[0], q[1], 8, INK); dot(q[0], q[1], 5.8, GOLD); } } }
    // cornice, gable, and a row of small antlers that were never given back
    shape(R(-128, -442, 128, -420), WOOD2, 2.8); for (let i = 0; i < 12; i++) { const q = T(-115 + i * 21, -431); lozenge(q[0], q[1], 7.5, p.lean, GOLD, RED); }
    for (let i = 0; i < 7; i++) { const u = (i - 3) / 3, x = u * 96, y = -512 + Math.abs(u) * 66, b = T(x, y + 10), s = 1.5 - Math.abs(u) * .3; at(b[0], b[1], p.lean + u * .5, () => { for (const d of [-1, 1]) { limb([[d * 3, 6], [d * 9, -16], [d * 6, -40]], [5, 4.4, 2.2], SHADE, 2); limb([[d * 8, -14], [d * 19, -22], [d * 21, -36]], [3.6, 3.2, 1.8], SHADE, 1.8); } }, s); }
    shape([T(-118, -442), T(-60, -486), T(0, -524), T(60, -486), T(118, -442)].map((q, i) => i % 2 ? q : [q[0], q[1], 1] as Pt), WOOD, 3.2, () => { line([T(-92, -450), T(0, -508), T(92, -450)], 2); });
    shape([T(-124, -444), T(-62, -492), [...T(0, -532).slice(0, 2), 1] as unknown as Pt, T(62, -492), T(124, -444), T(70, -474), T(34, -498), T(-8, -506), T(-40, -486), T(-78, -468)], '#eef2fb', 2.4);
    // two small windows with a candle behind each: they find you
    for (const s of [-1, 1]) { const q = T(s * 27, -462); at(q[0], q[1], p.lean, () => { shape([[-14, 14, 1], [-14, -5], [0, -20, 1], [14, -5], [14, 14, 1]], DARK, 2.6); const L = p.look * -5, k = 1 + Math.sin(t * 9 + s) * .06; if (this.still > 2) line([[-9, 2], [0, 7], [9, 2]], 3, .1, .1, SHADE); else { shape([[L - 6, 11], [L - 7.5, 0], [L, -14 * k, 1], [L + 7.5, 0], [L + 6, 11]], hot ? '#ff7a3a' : '#f6a93a', 0); shape([[L - 3, 11], [L - 3.4, 3], [L, -5 * k, 1], [L + 3.4, 3], [L + 3, 11]], '#fff3cf', 0); } line([[0, -20], [0, 14]], 1.6, 0, 0); if (hot) line([[-17, -20 + (s < 0 ? -2 : 7)], [17, -20 + (s < 0 ? 7 : -2)]], 5, 0, 0); }); }
    // ribbons at the corners
    [ch[2], ch[3]].forEach((q, i) => { limb(q, [5, 6, 7, 8], i ? TEAL : RED, 1.7); const l = q[q.length - 1]; cap(l[0], l[1] + 10, .8, 0, i ? TEAL : RED); });
    arm(-100, p.ax, p.ay, 1, ch[0]); c.restore();
  }
}
