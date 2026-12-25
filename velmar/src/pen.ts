// The same pen as art/ink/lib.js, drawing straight to a canvas so that figures can be posed live.
export type Pt = [number, number, number?]; export type C2 = CanvasRenderingContext2D;
export const INK = '#1f1613'; let c: C2; export const use = (x: C2) => (c = x); export const ctx = () => c;
export function smooth(p: Pt[], closed: boolean, step = 11): Pt[] {
  const n = p.length, o: Pt[] = []; if (n < 3 && !closed) return p; const N = closed ? n : n - 1;
  const m = (u: Pt, v: Pt, w: Pt) => { const a = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, b = Math.hypot(w[0] - v[0], w[1] - v[1]) || 1; return [(v[0] - u[0]) / a * b / (a + b) + (w[0] - v[0]) / b * a / (a + b), (v[1] - u[1]) / a * b / (a + b) + (w[1] - v[1]) / b * a / (a + b)]; };
  for (let i = 0; i < N; i++) { const b = p[i], d = p[(i + 1) % n], a = b[2] || (!closed && !i) ? null : p[(i - 1 + n) % n], e = d[2] || (!closed && i === n - 2) ? null : p[(i + 2) % n], L = Math.hypot(d[0] - b[0], d[1] - b[1]) || 1, u = [(d[0] - b[0]) / L, (d[1] - b[1]) / L]; let s = a && m(a, b, d), t = e && m(b, d, e); if (!s && !t) s = t = u; else if (!s) s = [2 * u[0] - t![0], 2 * u[1] - t![1]]; else if (!t) t = [2 * u[0] - s[0], 2 * u[1] - s[1]];
    const k = Math.max(2, Math.min(24, Math.ceil(L / step) + 1)); for (let j = 0; j < k; j++) { const q = j / k, q2 = q * q, q3 = q2 * q, A = 2 * q3 - 3 * q2 + 1, B = q3 - 2 * q2 + q, C = 3 * q2 - 2 * q3, D = q3 - q2; o.push([A * b[0] + B * L * s![0] + C * d[0] + D * L * t![0], A * b[1] + B * L * s![1] + C * d[1] + D * L * t![1], !j && b[2] ? 1 : 0]); } }
  if (!closed) o.push(p[n - 1]); return o;
}
export const path = (q: Pt[]) => { c.beginPath(); c.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length; i++) c.lineTo(q[i][0], q[i][1]); c.closePath(); };
export function nib(q: Pt[], w: number, t0 = .25, t1 = .25, col = INK, closed = false) {
  const n = q.length; if (n < 2) return; const A: Pt[] = [], B: Pt[] = [];
  for (let i = 0; i < n; i++) { const p = q[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], r = q[closed ? (i + 1) % n : Math.min(n - 1, i + 1)]; let x = r[0] - p[0], y = r[1] - p[1]; const l = Math.hypot(x, y) || 1; x /= l; y /= l; let k = .55 + .45 * Math.abs(Math.sin(Math.atan2(y, x) + .7)); const t = i / (n - 1); if (!closed) { if (t < t0) k *= .18 + .82 * Math.sin(t / t0 * 1.571); if (t > 1 - t1) k *= .18 + .82 * Math.sin((1 - t) / t1 * 1.571); } const h = w * k / 2; A.push([q[i][0] - y * h, q[i][1] + x * h]); B.push([q[i][0] + y * h, q[i][1] - x * h]); }
  c.fillStyle = col; c.beginPath(); A.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (closed) { c.closePath(); B.reverse().forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); } else for (let i = n - 1; i >= 0; i--) c.lineTo(B[i][0], B[i][1]); c.closePath(); c.fill();
}
export const line = (p: Pt[], w = 1.6, t0 = .25, t1 = .25, col = INK) => nib(smooth(p, false), w, t0, t1, col);
export function shape(p: Pt[], fill: string, w = 2, inside?: () => void, smoothed = false) { const q = smoothed ? p : smooth(p, true); path(q); c.fillStyle = fill; c.fill(); if (inside) { c.save(); path(q); c.clip(); inside(); c.restore(); } if (w) { c.strokeStyle = INK; c.lineWidth = w * .55; c.lineJoin = 'round'; path(q); c.stroke(); nib(q, w, 0, 0, INK, true); } }
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t; export const mixP = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** Fold lines running between two guide lines of equal length. */
export function folds(a: Pt[], b: Pt[], n: number, w = 1.1, t0 = .1, t1 = .55, col = INK) { for (let i = 0; i < n; i++) { const t = (i + .5) / n, s = i % 3 === 1 ? 1 : 0; line(a.map((p, j) => mixP(p, b[j], t)).slice(0, a.length - (a.length > 3 ? s : 0)), w * (i % 2 ? .8 : 1.15), t0, t1, col); } }
/** A limb: a centre line with a width at each joint. */
export function limb(p: Pt[], ws: number[], fill: string, w = 2, inside?: () => void) { const q = smooth(p, false, 8), n = q.length, A: Pt[] = [], B: Pt[] = []; for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[0] - a[0]) / l, y = (b[1] - a[1]) / l, t = i / (n - 1) * (ws.length - 1), k = Math.min(ws.length - 2, Math.floor(t)), W = lerp(ws[k], ws[k + 1], t - k); A.push([q[i][0] - y * W, q[i][1] + x * W]); B.push([q[i][0] + y * W, q[i][1] - x * W]); } shape([...A, ...B.reverse()], fill, w, inside, true); }
export function lozenge(x: number, y: number, r: number, a: number, c1: string, c2: string) { const s = Math.sin(a), k = Math.cos(a), P = (R: number) => { path([[x + s * R, y - k * R], [x + k * R * .8, y + s * R * .8], [x - s * R, y + k * R], [x - k * R * .8, y - s * R * .8]]); c.fill(); }; c.fillStyle = c1; P(r); c.fillStyle = c2; P(r * .45); }
export const dot = (x: number, y: number, r: number, col: string) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
export const at = (x: number, y: number, r: number, f: () => void, sx = 1, sy = sx) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(sx, sy); f(); c.restore(); };
/** Two bones from a to b. `bend` picks the side the joint folds to. */
export function ik(a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(l1 + l2 - .5, Math.max(Math.abs(l1 - l2) + 1, Math.hypot(dx, dy))), k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))), t = Math.atan2(dy, dx) + bend * k; return [a[0] + Math.cos(t) * l1, a[1] + Math.sin(t) * l1]; }
/** Pixels per unit of the picture. The view sets it whenever its size changes. */
let grain = 2, sheet: HTMLCanvasElement | null = null, ink: C2, sx = 0, sy = 0, row = 0; const places = new Map<string, [number, number, number, number]>(), SHEET = 1024;
export const setGrain = (u: number) => { if (u !== grain) { grain = u; sheet = null; } };
/** A small mark that is drawn once and then printed again and again: a shadow, a leaf, a drop. A phone prints hundreds of pictures more easily than it works out twenty shapes. The box is [left, top, width, height] around the origin. */
export function stamp(key: string, box: readonly [number, number, number, number], paint: () => void) {
  if (!sheet) { sheet = document.createElement('canvas'); sheet.width = sheet.height = SHEET; ink = sheet.getContext('2d')!; places.clear(); sx = sy = row = 0; }
  let p = places.get(key); if (!p) {
    const w = Math.ceil(box[2] * grain), h = Math.ceil(box[3] * grain); if (sx + w + 2 > SHEET) { sx = 0; sy += row + 2; row = 0; } if (sy + h > SHEET) { ink.setTransform(1, 0, 0, 1, 0, 0); ink.clearRect(0, 0, SHEET, SHEET); places.clear(); sx = sy = row = 0; }
    places.set(key, p = [sx, sy, w, h]); sx += w + 2; row = Math.max(row, h); const was = c; use(ink); ink.save(); ink.setTransform(1, 0, 0, 1, 0, 0); ink.beginPath(); ink.rect(p[0], p[1], w, h); ink.clip(); ink.setTransform(grain, 0, 0, grain, p[0] - box[0] * grain, p[1] - box[1] * grain); paint(); ink.restore(); use(was); }
  c.drawImage(sheet, p[0], p[1], p[2], p[3], box[0], box[1], p[2] / grain, p[3] / grain);
}
/** A figure that moves: it is drawn anew only a few times a second, like hand animation, and printed in between. */
export class Cel {
  private q: HTMLCanvasElement | null = null; private g!: C2; private last = 0; private key = '';
  show(to: C2, box: readonly [number, number, number, number], t: number, fps: number, key: string, paint: (c: C2) => void) {
    const w = Math.ceil(box[2] * grain), h = Math.ceil(box[3] * grain); let old = key !== this.key || t < this.last || t - this.last >= 1 / fps - .001;
    if (!this.q) { this.q = document.createElement('canvas'); this.g = this.q.getContext('2d')!; } if (this.q.width !== w || this.q.height !== h) { this.q.width = w; this.q.height = h; old = true; }
    if (old) { this.last = t; this.key = key; const was = c, g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(grain, 0, 0, grain, -box[0] * grain, -box[1] * grain); use(g); paint(g); use(was); }
    to.drawImage(this.q, box[0], box[1], w / grain, h / grain);
  }
}
const panes: HTMLCanvasElement[] = [];
/** Something tall stands in front of Izen. It stays whole and solid. `paint` draws everything that hides Izen, however many things there are. Where they do, only the outline of the figure is drawn on it, like a chalk line. `k` runs from 0, hidden, to 1. */
export function outline(c: CanvasRenderingContext2D, U: number, x: number, y: number, k: number, paint: (c: CanvasRenderingContext2D) => void, man: (c: CanvasRenderingContext2D) => void) {
  if (k < .03) return; const m = 96, s = Math.ceil(m * 2 * U);
  const sheet = (n: number) => { const q = panes[n] ??= document.createElement('canvas'); if (q.width < s || q.height < s) q.width = q.height = s; const g = q.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, q.width, q.height); g.setTransform(U, 0, 0, U, (m - x) * U, (m - y) * U); return g; };
  const flat = (g: CanvasRenderingContext2D, how: GlobalCompositeOperation, col: string) => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = how; g.fillStyle = col; g.fillRect(0, 0, s, s); };
  const body = sheet(0); man(body); flat(body, 'source-in', INK);
  const thing = sheet(1); paint(thing);
  // an ink line outside a pale one, so that it can be seen on dark leaves and on snow
  const line = sheet(2), round = (r: number) => { for (let i = 0; i < 8; i++) line.drawImage(panes[0], 0, 0, s, s, Math.cos(i * .7854) * r * U, Math.sin(i * .7854) * r * U, s, s); }; line.setTransform(1, 0, 0, 1, 0, 0);
  round(2.6); flat(line, 'source-in', '#fbf0d3'); line.globalCompositeOperation = 'destination-over'; round(4.2);
  line.globalCompositeOperation = 'destination-out'; line.drawImage(panes[0], 0, 0); line.globalCompositeOperation = 'source-over'; line.globalAlpha = .62; line.drawImage(panes[0], 0, 0); line.globalAlpha = 1;
  line.globalCompositeOperation = 'destination-in'; line.drawImage(panes[1], 0, 0);
  c.save(); c.globalAlpha *= Math.min(1, k); c.drawImage(panes[2], 0, 0, s, s, x - m, y - m, s / U, s / U); c.restore();
}
