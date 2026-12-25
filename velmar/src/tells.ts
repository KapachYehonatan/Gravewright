// What an enemy does before a special attack, so that a careful player can tell which one is coming. No words: only the movement.
import { INK, ctx, type Pt } from './pen';
/** Before a grab, a net of red thread is strung between two open hands. `n` is how much of it is there, from 0 to 1. */
export function snare(a: Pt, b: Pt, n: number, t: number) {
  if (n < .03) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, k = 9, h = 40 * Math.min(1, n * 1.3);
  const P = (i: number, s: number): Pt => { const u = i / k, sag = 16 * Math.sin(u * 3.1416) + 2.5 * Math.sin(t * 13 + i * 1.7), d = s * h * (.35 + .65 * Math.sin(u * 3.1416)) + sag; return [a[0] + ux * L * u - uy * d, a[1] + uy * L * u + ux * d]; };
  const m = Math.max(1, Math.round(k * n)), rows = [1, -1].map(w => Array.from({ length: m + 1 }, (_, i) => P(i, i % 2 ? w : -w))), edge = [1, -1].map(w => Array.from({ length: m + 1 }, (_, i) => P(i, w)));
  const c = ctx(); c.save(); c.lineCap = c.lineJoin = 'round'; for (const [w, col] of [[10, INK], [6.4, '#f7ecd2'], [3.6, '#c4281c']] as [number, string][]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); for (const r of [...rows, ...edge]) r.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); } c.restore();
}
/** The same net, pulled tight around whoever was caught. */
export function bound(x: number, y: number, k: number) { const w = 62 - 24 * Math.min(1, k * 3), c = ctx(); c.save(); c.globalAlpha = Math.min(1, (1 - k) * 3); c.lineCap = 'round'; for (const [lw, col] of [[9, INK], [5.6, '#f7ecd2'], [3.2, '#c4281c']] as [number, string][]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath(); for (let i = 0; i < 4; i++) { const Y = y - 54 + i * 30; c.moveTo(x - w, Y); c.quadraticCurveTo(x, Y + 26, x + w, Y - 12); } c.stroke(); } c.restore(); }
/** Before a wave, the ground between them breaks open and stones float up from it. */
export function heave(x0: number, x1: number, y: number, n: number, t: number) {
  if (n < .03) return; const N = 7, c = ctx(), tri = (k: number) => { c.beginPath(); for (let i = 0; i < N; i++) { const u = (i + .5) / N, q = Math.max(0, Math.min(1, n * 1.7 - (1 - u) * .7)); if (q < .04) continue; const s = 19 + i * 37 % 15, r = i * 1.3 + Math.sin(t * 3 + i) * .25, X = x0 + (x1 - x0) * u, Y = y - (44 + i * 53 % 84) * q - 5 * Math.sin(t * 5 + i * 2), cs = Math.cos(r), sn = Math.sin(r); STONE.forEach(([a, b], j) => { const p = a * s * k, w = b * s * k; c[j ? 'lineTo' : 'moveTo'](X + p * cs - w * sn, Y + p * sn + w * cs); }); c.closePath(); } };
  c.save(); c.lineJoin = 'round'; c.strokeStyle = c.fillStyle = INK; c.lineWidth = 9 * Math.min(1, n * 2); c.beginPath(); for (let i = 0; i <= 12; i++) { const x = x1 + 40 + (x0 - 30 - x1 - 40) * Math.min(1, n * 1.4) * i / 12, Y = y + (i % 2 ? 9 : -7); if (i) c.lineTo(x, Y); else c.moveTo(x, Y); } c.stroke();
  tri(1); c.fillStyle = '#c9824e'; c.lineWidth = 6; c.stroke(); c.fill(); tri(.45); c.fillStyle = '#eec08a'; c.fill(); c.restore(); }
const STONE = [[-1, -.3], [-.2, -.9], [.9, -.45], [.75, .65], [-.5, .75]];
/** Before a great blow, sparks are drawn in from all around to what the enemy strikes with. `n` is how strongly. */
export function gather(p: Pt, n: number, t: number) {
  if (n < .03) return; const N = Math.round(5 + 9 * n), R = 90 + 170 * n, c = ctx(), go = (g: number) => { c.beginPath(); for (let i = 0; i < N; i++) { const k = (t * (.45 + .9 * n) + i * .618) % 1, a = i * 2.4 + k * 1.1, r = R * (1 - k) ** 1.4 + 12, z = Math.min(1, k * 5) * (6 + 7 * n) * (1 - k * .45), x = p[0] + Math.cos(a) * r, y = p[1] + Math.sin(a) * r * .8, X = Math.cos(a), Y = Math.sin(a), tail = z * (1.6 + 3.4 * n) + g; c.moveTo(x - X * (z + g), y - Y * (z + g)); c.lineTo(x - Y * (z * .8 + g), y + X * (z * .8 + g)); c.lineTo(x + X * tail, y + Y * tail); c.lineTo(x + Y * (z * .8 + g), y - X * (z * .8 + g)); c.closePath(); } c.fill(); };
  c.fillStyle = INK; go(3); c.fillStyle = '#f9d560'; go(0); }
