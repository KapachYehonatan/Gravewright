// The Sixtieth Winter. The melting snow uncovers the dead of both armies, and they get up as one body that has not grown together: Velmar on the left, the Adarri on the right.
import { C2, Pt, ctx, use, shape, limb, line, lozenge, dot, at, ik, mixP, stamp } from './pen'; import { Chain, Pose, Rig, Key } from './rig';
const INK = '#1a1626', COAT = '#5f7391', COAT2 = '#43536f', CLOAK = '#3f6b5c', CLOAK2 = '#2b4a45', RED = '#b8352c', GOLD = '#e8b13c', BONE = '#efe3c6', BONE2 = '#cdbb95', SNOW = '#f4f7fd', SKIN = '#b9c0c6', WOOD = '#9a6a42';
/** x where it stands; up how far off the ground; lean; a the hand of the Velmar half, with a grave board; b the hand of the Adarri half, with an antler blade; aa and ba which way they point; gap how far apart the halves are; look; jaw. */
const rest: Pose = { x: 0, up: 0, lean: -.02, ax: -226, ay: -166, aa: -1.35, bx: 232, by: -176, ba: -1.2, gap: 0, look: 0, jaw: 0 }, K = (o: Pose): Pose => ({ ...rest, ...o });
export const WINTER: Record<string, Key[]> = {
  idle: [[0, K({ lean: -.03, ay: -168, gap: .1 })], [1, K({ lean: .025, ay: -184, by: -200, gap: -.06 })]],
  brace: [[0, K({ x: 12, lean: .05, ax: -120, ay: -196, aa: -1.6, bx: 20, by: -214, ba: -2.2, look: -.5, gap: -.3 })], [1, K({ x: 12, lean: .06, ax: -116, ay: -188, aa: -1.58, bx: 24, by: -206, ba: -2.2, look: -.5, gap: -.3 })]],
  reach: [[0, K({ x: -22, lean: -.15, ax: -270, ay: -226, aa: -2.6, bx: 60, by: -290, ba: -2, look: .6, jaw: .5, gap: .3 })], [1, K({ x: -26, lean: -.18, ax: -282, ay: -212, aa: -2.7, bx: 50, by: -282, ba: -2.1, look: .6, jaw: .8, gap: .4 })]],
  off: [[0, K({ x: 24, lean: .17, ax: -150, ay: -104, aa: .7, bx: 236, by: -250, ba: -.3, look: -.8, jaw: .7, gap: 1 })], [1, K({ x: 20, lean: .11, ax: -164, ay: -88, aa: .8, bx: 226, by: -226, ba: -.2, look: -.6, jaw: .4, gap: .85 })]],
  // Velmar: the board comes down from above, slow and heavy
  claw: [[0, rest], [1, K({ x: 26, lean: .17, ax: -40, ay: -470, aa: -.7, bx: 196, by: -170, look: .3, jaw: .3, gap: .5 })], [1.5, K({ x: 2, lean: -.02, ax: -200, ay: -440, aa: -2, bx: 190, by: -180, look: .7, jaw: .8, gap: .5 })], [2, K({ x: -34, lean: -.24, ax: -272, ay: -130, aa: -3.3, bx: 180, by: -230, look: 1, jaw: 1, gap: .3 })], [3, K({ x: -32, lean: -.22, ax: -250, ay: -62, aa: -3.6, bx: 176, by: -220, look: .7, jaw: .5, gap: .2 })]],
  // the Adarri: the antler blade cuts across, quick
  sweep: [[0, rest], [1, K({ x: 20, lean: .07, ax: -210, ay: -160, aa: -1.4, bx: 250, by: -280, ba: -.5, look: -.3, gap: .4 })], [1.5, K({ x: 0, lean: -.05, ax: -214, ay: -150, bx: 40, by: -330, ba: -1.8, look: .4, jaw: .5, gap: .2 })], [2, K({ x: -40, lean: -.17, ax: -190, ay: -120, aa: -1, bx: -196, by: -218, ba: -3, look: 1, jaw: .9, gap: -.2 })], [3, K({ x: -36, lean: -.14, ax: -196, ay: -120, aa: -1, bx: -190, by: -130, ba: -3.5, look: .8, jaw: .4, gap: -.1 })]],
  // all of them walk into you
  gore: [[0, rest], [1, K({ x: 52, lean: .24, ax: -84, ay: -240, aa: -1.4, bx: 214, by: -200, ba: -1, look: .4, gap: .2 })], [1.5, K({ x: 10, up: 16, lean: .04, ax: -170, ay: -250, aa: -2, bx: 120, by: -240, ba: -1.8, look: .8, jaw: .7 })], [2, K({ x: -76, lean: -.3, ax: -270, ay: -180, aa: -2.9, bx: -150, by: -170, ba: -2.8, look: 1, jaw: 1, gap: -.3 })], [3, K({ x: -66, lean: -.22, ax: -250, ay: -160, aa: -2.7, bx: -110, by: -170, ba: -2.6, look: .7, jaw: .5, gap: -.2 })]],
  // both hands go up, and the snow with them
  wave: [[0, rest], [1, K({ x: 20, up: 22, lean: .1, ax: -130, ay: -440, aa: -1.7, bx: 170, by: -446, ba: -1.4, look: .3, jaw: .8, gap: .7 })], [1.5, K({ x: 0, up: 26, lean: 0, ax: -170, ay: -430, aa: -2, bx: 120, by: -440, ba: -1.7, look: .7, jaw: 1, gap: .4 })], [2, K({ x: -16, lean: -.14, ax: -240, ay: -70, aa: -3.4, bx: -40, by: -90, ba: -3.4, look: 1, jaw: .6 })], [3, K({ x: -14, lean: -.1, ax: -230, ay: -80, aa: -3.3, bx: -30, by: -100, ba: -3.3, look: .8, jaw: .3 })]],
  // both weapons, crossed over the head
  throw: [[0, rest], [1, K({ x: 36, up: 8, lean: .16, ax: 26, ay: -456, aa: -.9, bx: 94, by: -452, ba: -2.1, look: .3, jaw: .4, gap: -.3 })], [1.5, K({ x: 4, up: 18, lean: 0, ax: -150, ay: -450, aa: -1.9, bx: -20, by: -450, ba: -2.2, look: .8, jaw: 1, gap: -.3 })], [2, K({ x: -48, lean: -.28, ax: -284, ay: -120, aa: -3.3, bx: -214, by: -150, ba: -3.1, look: 1, jaw: 1, gap: -.3 })], [3, K({ x: -44, lean: -.24, ax: -262, ay: -60, aa: -3.6, bx: -190, by: -80, ba: -3.4, look: .8, jaw: .6, gap: -.2 })]],
  hit: [[0, K({ x: 26, lean: .19, ax: -120, ay: -260, aa: -.6, bx: 236, by: -270, ba: -.5, look: -.8, jaw: 1, gap: 1.1 })], [1, K({ x: 12, lean: .08, ax: -170, ay: -200, bx: 200, by: -210, gap: .5 })], [2, rest]],
  roar: [[0, K({ up: -170, lean: -.06, ax: -150, ay: -40, aa: -1.6, bx: 140, by: -40, ba: -1.6 })], [1, K({ up: 14, lean: .04, ax: -250, ay: -390, aa: -1.9, bx: 250, by: -400, ba: -1.2, look: .6, jaw: 1.2, gap: .8 })], [2, rest]],
  fall: [[0, K({ x: 10, lean: .12, ax: -190, ay: -230, bx: 220, by: -230, jaw: .8, gap: 1.4 })], [1, K({ x: 0, up: -190, lean: 0, ax: -210, ay: -26, aa: 2.9, bx: 210, by: -26, ba: .2, gap: 2.2 })]] };
const eye = (x: number, y: number) => line([[x - 5, y - 1], [x, y + 2.5], [x + 5, y - 1]], 2, .1, .1, INK);
/** One of the dead, from the shoulders up, asleep on their feet. */
const velmar = (i: number) => stamp('w5v' + i, [-40, -62, 80, 90], () => { shape([[-34, 26, 1], [-31, 2], [-14, -9], [14, -9], [31, 2], [34, 26, 1]], [COAT, '#6d7f99', '#54678a'][i], 2.4, () => { line([[0, -8], [0, 26]], 2); for (const y of [4, 15]) dot(6, y, 2.6, GOLD); line([[-26, 8], [-20, 26]], 1.4); }); shape([[-13, -34], [13, -34], [13, -18], [0, -5], [-13, -18]], SKIN, 2.2); eye(-6, -24); eye(6, -24); line([[-4, -14], [4, -14]], 1.6); shape([[-26, -34, 1], [-15, -39], [-12, -52], [0, -57], [12, -52], [15, -39], [26, -34, 1], [0, -30]], i === 1 ? '#8d99a8' : '#7a8696', 2.4, () => line([[-14, -39], [0, -36], [14, -39]], 1.6)); shape([[-13, -50], [0, -60], [13, -50], [6, -49], [-2, -52]], SNOW, 1.4); });
const adarri = (i: number) => stamp('w5a' + i, [-40, -72, 80, 100], () => { for (const s of [-1, 1]) { limb([[s * 9, -44], [s * 17, -56], [s * 15, -69]], [4.6, 3.8, 1.6], BONE, 2); limb([[s * 16, -55], [s * 26, -60], [s * 28, -68]], [3.2, 2.6, 1.4], BONE, 1.7); } shape([[-34, 26, 1], [-29, 0], [-16, -14], [-19, -34], [0, -50], [19, -34], [16, -14], [29, 0], [34, 26, 1]], [CLOAK, '#4f7d68', '#365c56'][i], 2.4, () => { line([[-10, -8], [-14, 26]], 1.4); line([[12, -6], [15, 26]], 1.4); }); shape([[-12, -34], [0, -41], [12, -34], [11, -18], [0, -8], [-11, -18]], '#a9a58f', 2); eye(-5.5, -25); eye(5.5, -25); line([[-3, -15], [3, -15]], 1.6); dot(0, 4, 8, INK); dot(0, 4, 6, BONE); dot(0, 4, 2.6, [RED, GOLD, RED][i]); });
export class Winter implements Rig {
  chains: Chain[] = []; rage = 0; box: [number, number, number, number] = [-520, -650, 880, 700];
  /** How far they have grown together: 0 not at all, 3 one body. */ told = 0; /** Which half stands in front: 1 Velmar, -1 the Adarri. It turns slowly. */ front = 1; /** From 0 to 1: the great body sinks away, and what is left are people, lying side by side under the last of the snow. */ laid = 0;
  private side(p: Pose, s: number) { const near = (1 + s * -this.front) / 2, k = .95 + .1 * near, g = Math.max(-.25, p.gap * (1 - this.told * .3) + .42 - this.told * .2), x = p.x + s * (19 + g * 28 - near * 10), a = p.lean + s * g * .05; return { k, x, a, T: (u: number, v: number): Pt => { const c = Math.cos(a), q = Math.sin(a), U = u * k, V = v * k; return [x + c * U - q * V, -p.up + this.laid * 420 + q * U + c * V]; } }; }
  anchor(): Pt[] { return []; }
  tip(p: Pose): [Pt, Pt] { const v = this.front > 0, x = v ? p.ax : p.bx, y = v ? p.ay : p.by, a = v ? p.aa : p.ba; return [[x + Math.cos(a) * 20, y + Math.sin(a) * 20], [x + Math.cos(a) * 120, y + Math.sin(a) * 120]]; }
  draw(c: C2, p: Pose, t: number) {
    use(c); c.save(); /* only while they are partly under the snow */ if (p.up < 0 || this.laid) { c.beginPath(); c.rect(-560, -700, 1120, 706); c.clip(); } const hot = this.rage > 0, lit = hot ? '#ff7a3a' : '#f6c65a';
    const half = (s: number) => {
      const { T, a, k } = this.side(p, s), V = s < 0, main = V ? COAT : CLOAK, dark = V ? COAT2 : CLOAK2, I = (u: number, v: number, hard?: 1): Pt => { const q = T(u * s, v); return [q[0], q[1], hard]; };
      const arm = () => { const sh = I(108, -282), h: Pt = [V ? p.ax : p.bx, (V ? p.ay : p.by) + this.laid * 420], L = Math.max(88, Math.hypot(h[0] - sh[0], h[1] - sh[1]) * .56), e = ik(sh, h, L, L, V ? 1 : -1), W = V ? p.aa : p.ba;
        at(h[0], h[1], W, () => { if (V) { shape([[-52, -5, 1], [66, -5, 1], [66, 5, 1], [-52, 5, 1]], WOOD, 2.4); shape([[44, -36, 1], [142, -36, 1], [154, 0, 1], [142, 36, 1], [44, 36, 1]], RED, 3, () => { line([[46, -12], [146, -12]], 1.8); line([[46, 13], [146, 13]], 1.8); for (let i = 0; i < 6; i++) line([[60 + i * 13, -27], [60 + i * 13, -19]], 4, 0, 0, BONE); lozenge(98, 1, 13, 0, BONE, RED); for (let i = 0; i < 6; i++) line([[60 + i * 13, 20], [60 + i * 13, 28]], 4, 0, 0, BONE); }); } else { limb([[-54, 6], [10, 0], [84, -10], [142, -46], [166, -92]], [6, 8, 10, 8, 1.5], BONE, 2.6, () => line([[-40, 4], [84, -8], [140, -44]], 1.6)); limb([[62, -8], [92, -40], [98, -80]], [7, 6, 1.4], BONE, 2.2); limb([[104, -20], [150, -14], [184, -36]], [7, 5.5, 1.4], BONE, 2.2); for (const x of [14, 26, 38]) line([[x, -9], [x + 2, 9]], 5, 0, 0, RED); } });
        limb([sh, mixP(sh, e, .5), e, mixP(e, h, .5), h], [38, 33, 25, 21, 18], main, 2.8, () => { line([mixP(sh, e, .3), e, mixP(e, h, .7)], 1.6); }); const w = mixP(e, h, .84); at(w[0], w[1], Math.atan2(h[1] - e[1], h[0] - e[0]), () => shape([[-9, -20, 1], [9, -18, 1], [9, 18, 1], [-9, 20, 1]], V ? RED : BONE, 2.2)); at(h[0], h[1], W, () => shape([[-15, -15], [4, -18], [17, -9], [17, 10], [2, 17], [-15, 13]], V ? '#59483f' : '#8a8a74', 2.4, () => { for (const y of [-7, 1, 9]) line([[2, y], [16, y]], 1.5); })); };
      if (!V) arm();
      // the long coat they all share, torn along the middle
      shape([I(158, 8, 1), I(152, -90), I(146, -190), I(140, -276), I(104, -322), I(40, -338), I(-8, -330, 1), I(-22, -280, 1), I(-6, -230, 1), I(-24, -178, 1), I(-8, -128, 1), I(-26, -76, 1), I(-10, -32, 1), I(-22, 8, 1)], main, 3.6, () => { shape([I(170, 12), I(160, -120), I(150, -330), I(118, -320), I(126, -140), I(122, 12)], dark, 0); });
      // rows of the dead, shoulder to shoulder, the highest first
      for (const [y, n, w] of [[-240, 3, 47], [-156, 3, 50], [-68, 3, 53]] as [number, number, number][]) for (let i = 0; i < n; i++) { const q = I(14 + i * w, y + (i % 2 ? 9 : 0) + 2 * Math.sin(t * 1.6 + i * 2 + y)); at(q[0], q[1], a, () => V ? velmar((i + n + (y & 1)) % 3) : adarri((i + (y & 1)) % 3), k * 1.04); }
      // the hem, with the sign of whose hand made it: straight lines here, circles there
      shape([I(164, 10, 1), I(158, -30), I(-12, -30, 1), I(-22, 10, 1)], V ? RED : BONE, 2.8, () => { for (let i = 0; i < 12; i++) { const q = I(-10 + i * 15, -13); if (V) line([[q[0] - 4, q[1] - 7], [q[0] + 4, q[1] + 7]], 4, 0, 0, BONE); else { dot(q[0], q[1], 6, RED); dot(q[0], q[1], 2.6, BONE); } } });
      // one great face, and each half has its own
      const N = I(-4, -330); at(N[0], N[1], a + p.look * -.1, () => { const j = Math.max(0, p.jaw) * 13;
        if (V) {
          shape([[-4, -64, 1], [44, -62], [54, -30], [46, 2], [30, 30 + j], [2, 46 + j, 1], [-5, 20, 1], [5, -8, 1], [-4, -36, 1]], '#a9b4bd', 3, () => { shape([[60, -70], [40, -40], [44, 10], [24, 50 + j], [70, 40]], '#7f8c99', 0); });
          shape([[-4, 12, 1], [26, 6], [30, 14], [24, 22 + j], [2, 28 + j, 1]], INK, 0); for (let i = 0; i < 4; i++) { shape([[1 + i * 6.5, 11 - i, 1], [7 + i * 6.5, 10 - i, 1], [6 + i * 6.5, 18 - i, 1], [2 + i * 6.5, 19 - i, 1]], BONE, 1); shape([[2 + i * 6, 27 + j - i * 1.5, 1], [7 + i * 6, 26 + j - i * 1.5, 1], [6 + i * 6, 20 + j - i, 1], [2.500 + i * 6, 20 + j - i, 1]], BONE, 1); }
          shape([[-3, -120, 1], [36, -112], [64, -88], [68, -62], [100, -42, 1], [48, -46], [-3, -40, 1], [6, -66, 1], [-4, -98, 1]], '#6f7f95', 3.4, () => { shape([[70, -130], [44, -108], [50, -60], [100, -40]], '#54627a', 0); line([[0, -62], [32, -64], [60, -62]], 2.6); for (let i = 0; i < 4; i++) dot(10 + i * 14, -54, 3.2, GOLD); line([[14, -124], [26, -94], [28, -66]], 2); });
          shape([[-3, -126, 1], [28, -126], [56, -106], [68, -84], [50, -92], [36, -102], [16, -98], [-1, -108, 1]], SNOW, 2.2);
        } else {
          limb([[30, -84], [66, -116], [76, -168], [60, -222]], [15, 12.5, 9.5, 2], BONE, 3, () => { line([[34, -88], [66, -118], [73, -166]], 1.8); line([[26, -92], [58, -122]], 1.4); }); limb([[64, -114], [104, -130], [124, -172]], [10, 8, 2], BONE, 2.6); limb([[75, -156], [104, -178], [110, -212]], [8, 6, 1.6], BONE, 2.4); limb([[46, -98], [40, -126], [24, -146]], [7, 5.5, 1.6], BONE, 2.2);
          shape([[-3, -112, 1], [40, -98], [68, -54], [72, 0], [50, 44], [10, 58, 1], [-4, 20, 1], [5, -20, 1], [-4, -70, 1]], CLOAK2, 3.2, () => { for (let i = 0; i < 5; i++) dot(12 + i * 13, -96 + i * i * 3.2, 3.4, GOLD); });
          shape([[-4, -78, 1], [30, -70], [50, -34], [46, 6], [26, 34 + j], [2, 46 + j, 1], [-5, 20, 1], [5, -8, 1], [-4, -36, 1]], '#c9ab78', 3, () => { shape([[60, -80], [38, -46], [40, 10], [20, 50 + j], [70, 40]], '#a98852', 0); line([[0, -66], [22, -58], [36, -40]], 3, 0, .3, RED); line([[2, -56], [18, -50], [28, -40]], 2.4, 0, .3, RED); });
          for (const [R, col] of [[12, RED], [7.5, '#c9ab78'], [4, RED]] as [number, string][]) dot(35, 4, R * .8, col);
          shape([[-4, 14, 1], [18, 10], [22, 16], [16, 24 + j], [2, 28 + j, 1]], INK, 0);
        }
        // the eye: a hole with a light far inside it
        shape(V ? [[8, -30, 1], [24, -36], [42, -28, 1], [34, -12], [18, -10]] : [[7, -22, 1], [22, -38], [38, -34, 1], [36, -18], [20, -10]], INK, 0); if (this.told < 3) { dot(24 - p.look * 3 * s, -22, 6.5 + .6 * Math.sin(t * 6 + s), lit); dot(24 - p.look * 3 * s, -22, 2.8, '#fff6d8'); } else line([[12, -23], [24, -17], [36, -24]], 3.4, .1, .1, BONE2);
      }, s, 1);
      if (V) arm();
      // what is left of the snow
      const sn: Pt[] = [I(182, 10, 1), I(168, -10), I(140, -20), I(104, -6), I(70, -18), I(30, -4), I(-10, -14), I(-26, 10, 1)]; shape(sn, SNOW, 2.6); };
    for (const s of this.front > 0 ? [1, -1] : [-1, 1]) half(s);
    // where they have begun to grow together, somebody has sewn
    if (this.told && this.laid < .1) for (let i = 0; i < this.told * 3; i++) { const y = -46 - i * 31, l = this.side(p, -1).T(-4, y), r = this.side(p, 1).T(4, y); for (const [w, col] of [[9, INK], [5, i % 2 ? GOLD : RED]] as [number, string][]) { line([l, [r[0], r[1] - 15]], w, 0, 0, col); line([[l[0], l[1] - 15], r], w, 0, 0, col); } }
    c.restore(); if (this.laid) this.bed(t);
  }
  /** Eleven of them in one row, and the colours of the coats no longer sorted. */
  private bed(t: number) {
    const k = Math.max(0, Math.min(1, this.laid * 1.8 - .8)); if (!k) return; const c = ctx(); c.save(); c.beginPath(); c.rect(-460, -260, 920, 268); c.clip(); const dy = (1 - k) * 120, W = 330;
    for (let i = 0; i < 11; i++) at(-W + 30 + i * 60, -50 + dy + 1.6 * Math.sin(t * 1.2 + i) - (i % 2) * 8, 0, () => (i * 7 % 11) % 2 ? adarri(i % 3) : velmar(i % 3), 1.05);
    const top: Pt[] = Array.from({ length: 12 }, (_, i) => [-W + i * 60, -44 + dy + (i % 2 ? 7 : -3)]); shape([[-W - 34, 12, 1], [-W - 22, -26 + dy], ...top, [W + 22, -26 + dy], [W + 34, 12, 1]], SNOW, 3); for (let i = 0; i < 22; i++) { const x = -W + 14 + i * 30.5, y = -14 + dy; if (i % 2) line([[x - 6, y + 8], [x + 6, y - 8]], 5, 0, 0, RED); else { dot(x, y, 8, RED); dot(x, y, 3.6, SNOW); } } c.restore();
  }
}
