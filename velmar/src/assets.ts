import type { Img } from './rig';
/** The drawings of one place come in one script (see build.mjs). It is let go again a while after its last use, so that phones keep their memory. */
type Pack = Record<string, string>; const packs = new Map<string, Promise<Pack>>(), idle = new Map<string, ReturnType<typeof setTimeout>>(), shelf = () => (self as unknown as { PACK?: Record<string, Pack> }).PACK ?? {};
function pack(d: string): Promise<Pack> {
  let p = packs.get(d);
  if (!p) { p = new Promise<Pack>((ok, no) => { const s = document.createElement('script'); s.src = `a/${d}.js`; s.onload = () => { const m = shelf()[d]; delete shelf()[d]; s.remove(); ok(m); }; s.onerror = () => { s.remove(); packs.delete(d); no(new Error('drawings missing: ' + d)); }; document.head.append(s); }); packs.set(d, p); }
  clearTimeout(idle.get(d)); idle.set(d, setTimeout(() => packs.delete(d), 30000)); return p;
}
const LOOSE = /^(t\/|g\/wall|m\/e_|v\/v_ground)/, source = async (n: string) => { const c = n.indexOf('/'); if (c < 0 || LOOSE.test(n)) return `a/${n}.svg`; const t = (await pack(n.slice(0, c)))[n.slice(c + 1)]; if (!t) throw new Error('no drawing ' + n); return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(t); };
const cache = new Map<string, Promise<HTMLImageElement>>();
const raw = (n: string) => { let p = cache.get(n); if (!p) { p = (async () => { const i = new Image(); i.src = await source(n); await i.decode(); return i; })(); cache.set(n, p); } return p; };
/** A drawing turned into pixels at the size this screen needs. `scale` is pixels per drawing unit. */
export async function art(n: string, w: number, h: number, scale: number, ax = 0, ay = 0, k = 1): Promise<Img> { const i = await raw(n), s = Math.min(scale, 4000 / w), cv = document.createElement('canvas'); cv.width = Math.ceil(w * s); cv.height = Math.ceil(h * s); cv.getContext('2d')!.drawImage(i, 0, 0, cv.width, cv.height); cache.delete(n); return { cv, w: w * k, h: h * k, ax: ax * k, ay: ay * k }; }
/** A wide floor in strips, because one canvas can only be so large. Each strip keeps the full sharpness. */
export type Strip = { cv: HTMLCanvasElement; x: number; w: number };
export async function floor(n: string, w: number, h: number, scale: number): Promise<Strip[]> { const i = await raw(n), k = Math.ceil(w * scale / 3000), step = Math.ceil(w / k), out: Strip[] = []; for (let x = 0; x < w; x += step) { const cw = Math.min(step, w - x), cv = document.createElement('canvas'); cv.width = Math.ceil(cw * scale); cv.height = Math.ceil(h * scale); cv.getContext('2d')!.drawImage(i, -x * scale, 0, w * scale, h * scale); out.push({ cv, x, w: cw }); } cache.delete(n); return out; }
/** Heads are drawn facing left; this turns them to face right. */
export async function head(n: string, scale: number, k: number): Promise<Img> { const a = await art(n, 300, 470, scale * k), cv = document.createElement('canvas'), s = a.cv as HTMLCanvasElement; cv.width = s.width; cv.height = s.height; const c = cv.getContext('2d')!; c.translate(cv.width, 0); c.scale(-1, 1); c.drawImage(s, 0, 0); return { cv, w: 300 * k, h: 470 * k, ax: 148 * k, ay: 340 * k }; }
export async function cast(px: number) { const H = (n: string, k: number) => Promise.all([0, 1, 2].map(i => head(n + i, px, k))); const [sava, tur, bared, mila, antler, skull, jaw, claw] = await Promise.all([H('sava', .3), H('turh', .3), H('tur', .3), H('mila', .3), art('antler', 220, 180, px * .62, 104, 174, .62), art('skull', 300, 250, px, 150, 240), art('jaw', 80, 50, px, 40, 30), art('claw', 110, 136, px, 24, 64)]); return { sava, tur, /** Bidaro with his hood down. */ bared, mila, antler, skull, jaw, claw }; }
