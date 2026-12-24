// Shared world state: clock, camera, actors, layers, particles, lights and the frame draw.
import { GL, Tex } from './gl';
export type Frame = [number, number, number, number, number, number]; // x y w h, offset from anchor
export type Sheet = { img: HTMLImageElement; tex: Tex; ppm: number; anims: Record<string, Frame[]>; tips?: Record<string, number[][]> };
type Tile = { tex: Tex; src: number[]; wx: number; wy: number };
type Layer = { w: number; h: number; tiles: Tile[]; mask: Tex };
export const PPM = 120, WORLD = 6480;
export const pathH = (x: number) => .10 * Math.sin(x * .35) + .55 * Math.exp(-(((x - 22) / 2.6) ** 2)) + .35 * Math.exp(-(((x - 33.5) / 5) ** 2));
export const groundY = (px: number) => 824 - 118 * pathH(px / PPM);
export class Actor {
  anim = 'idle'; t = 0; dur = 1; loop = true; u: number | null = null; ox = 0; oy = 0; flash = 0; dissolve = 0; alpha = 1; depth = 0; flip = false; scale = 1; tint = [1, 1, 1]; trail: { a: string; from: number; to: number; k: number; col: number[] } | null = null;
  constructor(public kind: string, public x: number) {}
  play(a: string, dur: number, loop = false) { this.anim = a; this.t = 0; this.dur = dur; this.loop = loop; this.u = null; }
  set(a: string, u: number) { this.anim = a; this.u = u; }
  get y() { return groundY(this.x) + this.depth + this.oy; }
}
type P = { x: number; y: number; vx: number; vy: number; g: number; life: number; max: number; size: number; col: number[]; rot: number; vr: number; kind: 'dot' | 'leaf' | 'streak' | 'smoke'; drag: number };
export const LIGHTS: [number, number, number, number[], number][] = []; // world px x,y radius colour flicker
const light = (m: number, z: number, y: number, r: number, c: number[], f: number) => LIGHTS.push([m * PPM, 540 - 120 * ((z - 2.05) * .985 + y * .1736), r, c, f]);
const WARM = [1, .5, .16], COLD = [.25, .6, 1];
export class World {
  gl: GL; sheets: Record<string, Sheet> = {}; layers: Record<string, Layer> = {}; art: Record<string, Tex> = {};
  time = 0; slow = 1; stop = 0; actors: Actor[] = []; parts: P[] = [];
  cam = { x: 0, z: 1.05, fy: 790 }; to = { x: 0, z: 1.05, fy: 790, k: 3 }; shake = 0; /** How far the camera leans into a real blow, 0 to 1. */ lean = 0; leanX = 0; private kick = [0, 1]; cold = 0; dark = 0; still = false; W = 1920; sleepers: { t: number; f: () => void }[] = []; tweens: { t: number; d: number; f: (u: number) => void; r: () => void }[] = []; leafAcc = 0;
  constructor(cv: HTMLCanvasElement) { this.gl = new GL(cv); }
  async load(progress: (f: number) => void) {
    const meta = await (await fetch('a/meta.json')).json(); let n = 0; const files: string[] = [...meta.files]; const im: Record<string, HTMLImageElement> = {};
    await Promise.all(files.map(async f => { const i = new Image(); i.src = 'a/' + f; await i.decode(); im[f] = i; progress(++n / files.length); }));
    const cache: Record<string, Tex> = {}; const T = (f: string) => cache[f] ??= this.gl.tex(im[f]);
    for (const k in meta.layers) { const L = meta.layers[k]; this.layers[k] = { w: L.w, h: L.h, mask: L.mask ? T(L.mask) : this.gl.tex(blank()), tiles: L.tiles.map((t: any) => ({ tex: T(t.f), src: t.src, wx: t.wx, wy: t.wy })) }; }
    for (const k in meta.sheets) this.sheets[k] = { img: im[meta.sheets[k].f], tex: T(meta.sheets[k].f), ppm: meta.sheets[k].ppm, anims: meta.sheets[k].anims, tips: meta.sheets[k].tips };
    for (const k in meta.art) this.art[k] = T(meta.art[k]);
    light(2.6, 1.35, 1.6, 330, WARM, .1); light(5.3, 1.35, 1.6, 330, WARM, .1); light(8.55, 2.2, -.3, 260, WARM, .2); light(14.9, 1.9, .2, 300, WARM, .35); light(14.9, .6, 0, 170, WARM, .35); light(48.5, 1.1, 1.4, 520, COLD, .12); light(48.8, 2.6, 2.7, 620, [.1, .25, .5], .1);
  }
  wait(s: number) { return new Promise<void>(f => this.sleepers.push({ t: this.time + s, f })); }
  tween(d: number, f: (u: number) => void) { return new Promise<void>(r => this.tweens.push({ t: this.time, d, f, r })); }
  move(a: Actor, ox: number, d: number) { const s = a.ox; return this.tween(d, u => { const e = u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; a.ox = s + (ox - s) * e; }); }
  frame(a: Actor): Frame { const f = this.sheets[a.kind].anims[a.anim] ?? this.sheets[a.kind].anims.idle; const u = a.u ?? (a.loop ? (a.t / a.dur) % 1 : Math.min(a.t / a.dur, .9999)); return f[Math.min(f.length - 1, Math.floor(u * f.length))]; }
  toScreen(x: number, y: number): [number, number] { const c = this.cam; return [(x - c.x - this.W / 2) * c.z + this.W / 2, (y - c.fy) * c.z + c.fy]; }
  chest(a: Actor): [number, number] { const h = a.kind === 'warden' ? 190 : 140; return this.toScreen(a.x + a.ox, a.y - h); }
  update(raw: number) {
    if (this.stop > 0) { this.stop -= raw; this.camera(raw); return; }
    const dt = raw * this.slow; this.time += dt; this.gl.time = this.time;
    for (const a of this.actors) { a.t += dt; a.flash = Math.max(0, a.flash - dt * 5); if (a.trail && (a.trail.k -= dt * 5) <= 0) a.trail = null; }
    for (const t of [...this.tweens]) { const u = Math.min(1, (this.time - t.t) / t.d); t.f(u); if (u >= 1) { this.tweens.splice(this.tweens.indexOf(t), 1); t.r(); } }
    for (const s of [...this.sleepers]) if (this.time >= s.t) { this.sleepers.splice(this.sleepers.indexOf(s), 1); s.f(); }
    for (const p of this.parts) { p.life -= dt; const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy = p.vy * d + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; if (p.kind === 'leaf') p.x += Math.sin(this.time * 2.2 + p.max * 9) * 38 * dt; }
    this.parts = this.parts.filter(p => p.life > 0);
    if (!this.still) { this.leafAcc += dt * 9; while (this.leafAcc > 1) { this.leafAcc--; const r = Math.random; this.parts.push({ x: this.cam.x + r() * (this.W + 500), y: -40 + (r() < .4 ? r() * 500 : 0), vx: -60 - r() * 70, vy: 60 + r() * 55, g: 0, drag: 0, life: 11, max: 11 * r() + 1, size: 9 + r() * 12, col: [[.95, .5, .1, 1], [.86, .25, .07, 1], [1, .72, .2, 1]][Math.floor(r() * 3)], rot: r() * 6, vr: (r() - .5) * 5, kind: 'leaf' }); } }
    if (Math.random() < dt * 7) { const x = this.cam.x + Math.random() * this.W; this.parts.push({ x, y: 560 + Math.random() * 380, vx: (Math.random() - .5) * 24, vy: -8 - Math.random() * 14, g: 0, drag: 0, life: 5, max: 5, size: 5 + Math.random() * 5, col: x > 5300 ? [.4, .8, 1, 0] : [1, .75, .35, 0], rot: 0, vr: 0, kind: 'dot' }); }
    this.camera(raw);
  }
  private camera(dt: number) { const c = this.cam, t = this.to, k = 1 - Math.exp(-dt * t.k); c.x -= this.kick[0]; c.z /= this.kick[1]; c.x += (t.x - c.x) * k; c.z += (t.z - c.z) * k; c.fy += (t.fy - c.fy) * k; this.shake *= Math.exp(-dt * 9); const m = this.W / 2 - this.W / 2 / c.z; c.x = Math.max(-m, Math.min(WORLD - this.W + m, c.x)); this.lean *= Math.exp(-dt * 5); this.kick = [this.leanX * this.lean, 1 + .075 * this.lean]; c.x += this.kick[0]; c.z *= this.kick[1]; }
  burst(x: number, y: number, n: number, col: number[], sp = 420, kind: P['kind'] = 'streak', g = 500) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = sp * (.3 + Math.random()); this.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - sp * .2, g, drag: 2.4, life: .25 + Math.random() * .5, max: .7, size: kind === 'dot' ? 10 + Math.random() * 18 : 4 + Math.random() * 4, col, rot: 0, vr: 0, kind }); } }
  private layer(k: string, p: number, amp: number, dy = 0, tint = [1, 1, 1, 1]) {
    const L = this.layers[k], c = this.cam, z = 1 + (c.z - 1) * (.35 + .65 * p), sh = this.shk; const over = (L.w - this.W) / (WORLD - this.W), q = p === 1 ? 1 : Math.min(p, over);
    const m = this.W / 2 - this.W / 2 / z, ox = Math.max(-m, Math.min(L.w - this.W + m, c.x * q)); for (const t of L.tiles) { const x = (t.wx - ox - this.W / 2) * z + this.W / 2 + sh[0] * p, y = (t.wy + dy - c.fy) * z + c.fy + sh[1] * p, w = t.src[2] * z, h = t.src[3] * z; if (x > this.W || x + w < 0 || y > 1080 || y + h < 0) continue; this.gl.layer(t.tex, L.mask, x, y, w, h, t.src, t.wx, t.wy, L.w, L.h, amp, tint); }
  }
  private shk = [0, 0];
  draw() {
    const g = this.gl, c = this.cam, W = this.W, d = 1 - this.dark; g.begin(W); this.shk = [(Math.random() - .5) * this.shake, (Math.random() - .5) * this.shake]; const T = [d, d * (1 - .02 * this.cold), d + .06 * this.cold * d, 1];
    this.layer('sky', .05, 0, 0, T); g.air_('rays', [.10 * d, .07 * d, .035 * d, 0], c.x * .1); this.layer('far', .14, 0, 0, T);
    g.air_('mist', [.62 * d, .42 * d, .34 * d, 1], c.x * .2, .44, .11); this.layer('mid', .45, 1.4, 0, T); this.smoke(); g.air_('mist', [.5 * d, .35 * d, .25 * d, 1], c.x * .6, .47, .09);
    this.layer('play', 1, 3.2, 0, T); const [sx, sy] = this.shk;
    for (const [x, y, r, col, f] of LIGHTS) { const p = this.toScreen(x, y); if (p[0] < -r * 2 || p[0] > W + r * 2) continue; const n = 1 - f + f * Math.sin(this.time * 9 + x) * Math.sin(this.time * 5.3 + x * 2), R = r * c.z * 1.15; const a = .34 * n; g.sprite(g.dot, p[0] - R + sx, p[1] - R + sy, R * 2, R * 2, [col[0] * a, col[1] * a, col[2] * a, 0]); }
    const list = [...this.actors].sort((a, b) => a.depth - b.depth);
    for (const a of list) { if (a.alpha <= 0 || a.dissolve >= 1) continue; const p = this.toScreen(a.x + a.ox, groundY(a.x) + a.depth), z = c.z, s = (a.kind === 'warden' ? 1.5 : 1) * z, o = .5 * a.alpha * (1 - a.dissolve); g.sprite(g.dot, p[0] - 95 * s + sx, p[1] - 20 * s + sy, 170 * s, 44 * s, [.03 * o, .01 * o, .02 * o, o]); g.sprite(g.dot, p[0] - 150 * s + sx, p[1] - 12 * s + sy, 220 * s, 60 * s, [.02 * o, .01 * o, .02 * o, o * .5]); }
    for (const a of list) this.actor(a, sx, sy);
    this.layer('front', 1, 0, 0, T); g.air_('mist', [.30 * d, .20 * d, .15 * d, .8], c.x, .86, .10);
    for (const p of this.parts) { const [x, y] = this.toScreen(p.x, p.y), k = Math.min(1, p.life / p.max * 2.5, 1), s = p.size * c.z; if (x < -80 || x > W + 80) continue; const q = p.col, C = [q[0] * k * (q[3] ? d : 1), q[1] * k * (q[3] ? d : 1), q[2] * k * (q[3] ? d : 1), q[3] * k];
      if (p.kind === 'leaf') { const f = .35 + .65 * Math.abs(Math.sin(this.time * 3 + p.max * 5)), cs = Math.cos(p.rot), sn = Math.sin(p.rot); g.poly([x + cs * s, y + sn * s, x - sn * s * .5 * f, y + cs * s * .5 * f, x - cs * s, y - sn * s, x + sn * s * .5 * f, y - cs * s * .5 * f], C); }
      else if (p.kind === 'streak') { const v = Math.hypot(p.vx, p.vy) + 1, l = v * .045 * c.z + 3, dx = p.vx / v, dy = p.vy / v, h = s * .4 * k; g.poly([x + dx * l, y + dy * l, x - dy * h, y + dx * h, x - dx * l, y - dy * l, x + dy * h, y - dx * h], C); }
      else g.sprite(g.dot, x - s, y - s, s * 2, s * 2, C); }
    this.fore(d); g.air_('rays', [.17 * d, .105 * d, .05 * d, 0], c.x); g.flush();
  }
  private actor(a: Actor, sx: number, sy: number) {
    if (a.alpha <= 0 || a.dissolve >= 1) return; const S = this.sheets[a.kind], f = this.frame(a), s = PPM / S.ppm * this.cam.z * a.scale * 1.1, [x, y] = this.toScreen(a.x + a.ox, a.y), k = a.alpha * (1 - this.dark * .25), w = f[2] * s * (a.flip ? -1 : 1);
    this.gl.sprite(S.tex, x + f[4] * s * (a.flip ? -1 : 1) + sx, y + f[5] * s + sy, w, f[3] * s, [a.tint[0] * k, a.tint[1] * k, a.tint[2] * k, a.alpha], f as unknown as number[], 0, [a.flash, a.dissolve, a.x * .01, 0]);
    const tr = a.trail, tips = tr && S.tips?.[tr.a]; if (tr && tips) { // the path the striking edge has just travelled
      const at = (u: number) => { const q = Math.max(0, Math.min(tips.length - 1, u * tips.length - .5)), i = Math.floor(q), j = Math.min(tips.length - 1, i + 1), f = q - i; return tips[i].map((v, n) => (v + (tips[j][n] - v) * f) * this.sheetK(a) * s + (n % 2 ? y + sy : x + sx)); }, N = 18; let p = at(tr.from);
      for (let i = 1; i <= N; i++) { const q = at(tr.from + (tr.to - tr.from) * i / N), e = (i / N) ** 1.8 * Math.min(1, tr.k) * .55, m = (r: number[]) => [r[0] + (r[2] - r[0]) * .72, r[1] + (r[3] - r[1]) * .72], C = tr.col.map(v => v * e), D = C.map(v => v * .38), A = m(p), B = m(q); this.gl.poly([p[0], p[1], A[0], A[1], B[0], B[1], q[0], q[1]], [...D, 0]); this.gl.poly([A[0], A[1], p[2], p[3], q[2], q[3], B[0], B[1]], [...C, 0]); p = q; } }
    if (a.kind === 'hero') { const R = 190 * this.cam.z, n = .17 + .025 * Math.sin(this.time * 8); this.gl.sprite(this.gl.dot, x - R - 10, y - 95 * this.cam.z - R, R * 2, R * 2, [n, n * .5, n * .17, 0]); }
    if (a.kind === 'candle') { const R = 170 * this.cam.z, n = .17 + .03 * Math.sin(this.time * 7 + 2); this.gl.sprite(this.gl.dot, x - R, y - 215 * this.cam.z - R, R * 2, R * 2, [n, n * .55, n * .2, 0]); }
  }
  /** Blade paths are stored at render size; the boss atlas is packed smaller. */
  private sheetK(a: Actor) { return a.kind === 'warden' ? .8 : 1; }
  private smoke() { const L = this.layers.mid, c = this.cam, z = 1 + (c.z - 1) * .64, q = Math.min(.45, (L.w - this.W) / (WORLD - this.W)); for (const [ax, ay] of this.chimneys) for (let i = 0; i < 9; i++) { const u = (this.time * .07 + i / 9) % 1, x = (ax + u * 60 + Math.sin(u * 7 + ax) * 9 * u - c.x * q - this.W / 2) * z + this.W / 2, y = (ay - u * 130 - c.fy) * z + c.fy, s = 7 + u * 26, a = .16 * (1 - u) * Math.min(1, u * 6); this.gl.sprite(this.gl.dot, x - s, y - s, s * 2, s * 2, [a * .95, a * .8, a * .75, a]); }
    const [mx, my] = this.mill; for (let i = 0; i < 4; i++) { const a = this.time * .35 + i * 1.5708, x = (mx - c.x * q - this.W / 2) * z + this.W / 2, y = (my - c.fy) * z + c.fy, dx = Math.cos(a), dy = Math.sin(a), l = this.sail * z, w = l * .17; this.gl.poly([x, y, x + dx * l, y + dy * l, x + dx * l - dy * w, y + dy * l + dx * w, x + dx * l * .16 - dy * w, y + dy * l * .16 + dx * w], [.40, .27, .2, .92]); } }
  chimneys: [number, number][] = []; mill = [0, 0]; sail = 100;
  private fore(d: number) { // out-of-focus foreground, moving faster than the road
    const c = this.cam, z = 1 + (c.z - 1) * 1.5; const put = (k: string, wx: number, y: number, flip: boolean) => { const t = this.art[k]; if (!t) return; const sway = Math.sin(this.time * .8 + wx) * 5, x = (wx - c.x * 1.45 - this.W / 2) * z + this.W / 2 + sway, w = t.w * 1.5 * z, h = t.h * 1.5 * z; if (x > this.W + 50 || x + w < -50) return; this.gl.sprite(t, flip ? x + w : x, (y - c.fy) * z + c.fy, flip ? -w : w, h, [d, d, d, 1]); };
    if (c.z < 1.3) { [[-260, 0], [2250, 1], [4300, 0], [6000, 1], [8300, 0]].forEach(([x, f]) => put('bough', x, -160, !!f)); [[700, 0], [2900, 1], [5100, 0], [7300, 1], [9000, 0]].forEach(([x, f]) => put('grass', x, 800, !!f)); }
  }
}
function blank() { const c = document.createElement('canvas'); c.width = c.height = 2; const x = c.getContext('2d')!; x.fillStyle = '#000'; x.fillRect(0, 0, 2, 2); return c; }
