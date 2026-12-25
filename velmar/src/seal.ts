// Comparing seals. The broken wax from the letter lies on the left, and one print from the cutter's tray on the right.
// Both can be turned with a finger. What differs is always something that can be counted or seen.
import { S, buzz } from './sound';
const $ = (i: string) => document.getElementById(i)!, INK = '#1f1613', PALE = '#f6a58c';
type Ring = { l: number; r: number; rim: 'rope' | 'dots' | 'leaf'; eye: 'star' | 'moon' | 'cross'; chip: boolean; a: number };
export type Fault = 'left' | 'right' | 'rim' | 'eye' | 'chip';
export const TRAY: Ring[] = [
  { l: 4, r: 4, rim: 'rope', eye: 'star', chip: false, a: 30 }, { l: 3, r: 4, rim: 'rope', eye: 'star', chip: false, a: -50 }, { l: 4, r: 4, rim: 'dots', eye: 'star', chip: true, a: 80 }, { l: 5, r: 4, rim: 'leaf', eye: 'star', chip: false, a: -20 },
  { l: 4, r: 4, rim: 'rope', eye: 'moon', chip: true, a: -95 }, { l: 4, r: 4, rim: 'rope', eye: 'star', chip: true, a: -40 }, { l: 4, r: 5, rim: 'rope', eye: 'star', chip: true, a: 15 }, { l: 4, r: 3, rim: 'dots', eye: 'cross', chip: false, a: 120 } ];
export const RIGHT = 5, YOURS = TRAY[RIGHT];
/** The first thing that does not agree with the seal from the letter. */
export const fault = (q: Ring): Fault | null => q.l !== YOURS.l ? 'left' : q.r !== YOURS.r ? 'right' : q.rim !== YOURS.rim ? 'rim' : q.eye !== YOURS.eye ? 'eye' : q.chip !== YOURS.chip ? 'chip' : null;
const two = (d: string, w: number, col = PALE) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** One antler: a bow that leans outwards, with its points along the outer side. */
function antler(k: 1 | -1, n: number, chip: boolean) {
  const at = (t: number): [number, number] => { const u = 1 - t, x = u * u * 13 + 2 * u * t * 62 + t * t * 40, y = u * u * -8 + 2 * u * t * -30 + t * t * -78; return [k * x, y]; }; const p = Array.from({ length: 11 }, (_, i) => at(i / 10).map(v => v.toFixed(1)).join(' ')).join('L'); let d = 'M' + p;
  /* the end of the bow is the last point, so there are n - 1 along the side */ for (let i = 0; i < n - 1; i++) { const [x, y] = at(.2 + .62 * i / Math.max(1, n - 2)), len = chip && i === 1 ? 6 : 25; d += `M${x.toFixed(1)} ${y.toFixed(1)}l${(k * len * .86).toFixed(1)} ${(-len * .5).toFixed(1)}`; } return d;
}
function print(q: Ring, broken = false) {
  let s = '', rim = ''; const blob = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * 6.283, r = 138 + 7 * Math.sin(i * 2.3 + q.a) + 5 * Math.cos(i * 1.1); return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }); s += `<path d="M${blob.join('L')}Z" fill="#bf3423" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle r="118" fill="#a5281c" stroke="${INK}" stroke-width="3.5"/>`;
  const N = q.rim === 'rope' ? 30 : q.rim === 'dots' ? 24 : 18; for (let i = 0; i < N; i++) { const a = i * 360 / N; rim += `<g transform="rotate(${a}) translate(0 -104)">${q.rim === 'rope' ? '<path d="M-6 7 6-7" stroke="' + PALE + '" stroke-width="5" stroke-linecap="round"/>' : q.rim === 'dots' ? `<circle r="5.4" fill="${PALE}"/>` : `<path d="M-13 0Q0-11 13 0 0 11-13 0Z" fill="${PALE}"/>`}</g>`; }
  s += rim + `<circle r="90" fill="none" stroke="${INK}" stroke-width="2.6"/>` + '<g transform="translate(0 16)">' + two(antler(-1, q.l, q.chip) + antler(1, q.r, false), 7) + `<path d="M-15-12Q0-20 15-12L30-20 21-2Q19 20 11 40 0 54-11 40-19 20-21-2L-30-20Z" fill="${PALE}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/><path d="M-9 8h.1M9 8h.1" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-5 38Q0 43 5 38" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
  s += '<g transform="translate(0 -44)">' + (q.eye === 'star' ? `<path d="M0-17 4-5 16-5 7 3 10 15 0 8-10 15-7 3-16-5-4-5Z" fill="${PALE}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` : q.eye === 'moon' ? `<path d="M6-16A16 16 0 1 0 6 16 12 12 0 1 1 6-16Z" fill="${PALE}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` : `<path d="M-4-15H4V-4H15V4H4V15H-4V4H-15V-4H-4Z" fill="${PALE}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`) + '</g>';
  /* the lost piece: only paper is left there */ if (broken) s += `<path d="M10 152 24 96 6 74 34 58 62 62 78 30 112 40 158 22 170 170Z" fill="#fbf3dc"/><path d="M12 136 24 96 6 74 34 58 62 62 78 30 112 40 134 30" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-120-70-84-52-70-20" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`; return s;
}
/** For the test scripts. */
export const sealing = { open: false, right: RIGHT };
/** Resolves with the number of wrong guesses, or with null when the player steps back. */
export function match(hint: Record<Fault, string>): Promise<number | null> {
  return new Promise(ok => {
    const box = $('seal'), say = $('sealt'), yes = $('sealy') as HTMLButtonElement, no = $('sealx'), turn = [152, 0]; let on = -1, wrong = 0, busy = false; sealing.open = true;
    const faces = [$('seala'), $('sealb')], put = (i: number) => faces[i].firstElementChild!.setAttribute('transform', `rotate(${turn[i].toFixed(1)})`); faces[0].innerHTML = `<g>${print(YOURS, true)}</g>`; faces[1].innerHTML = '<g><circle r="124" fill="none" stroke="#8a6a48" stroke-width="4" stroke-dasharray="14 12"/></g>'; put(0); say.textContent = 'On the left is the seal from the letter. Choose a print from the tray.'; yes.disabled = true;
    const tray = () => $('sealr').replaceChildren(...TRAY.map((q, i) => { const b = document.createElement('button'); b.innerHTML = `<svg viewBox="-150 -150 300 300"><g transform="rotate(${q.a})">${print(q)}</g></svg>`; b.className = (i === on ? 'cur' : '') + (out.has(i) ? ' out' : ''); b.setAttribute('aria-label', `Print ${i + 1}`); b.onclick = () => { if (busy) return; S.leaf(); on = i; turn[1] = q.a; faces[1].innerHTML = `<g>${print(q)}</g>`; put(1); yes.disabled = false; say.textContent = 'Turn either seal with your finger, and compare the two.'; tray(); }; return b; })), out = new Set<number>(); tray();
    for (const i of [0, 1]) { let id = -1, was = 0; const f = faces[i], ang = (e: PointerEvent) => { const r = f.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 57.2958; }; f.onpointerdown = e => { if (id >= 0 || i && on < 0) return; id = e.pointerId; was = ang(e); f.setPointerCapture(id); }; f.onpointermove = e => { if (e.pointerId !== id) return; const a = ang(e); turn[i] += ((a - was + 540) % 360) - 180; was = a; put(i); }; f.onpointerup = f.onpointercancel = e => { if (e.pointerId === id) id = -1; }; }
    const end = (n: number | null) => { sealing.open = false; box.classList.remove('on'); yes.onclick = no.onclick = null; for (const f of faces) f.onpointerdown = f.onpointermove = f.onpointerup = f.onpointercancel = null; ok(n); };
    yes.onclick = async () => { if (busy || on < 0) return; const w = fault(TRAY[on]); if (w) { wrong++; out.add(on); S.sting(); buzz('wrong'); say.textContent = `Domas: \u201c${hint[w]}\u201d`; yes.disabled = true; tray(); return; }
      busy = true; yes.disabled = true; S.bell(); buzz('right'); say.textContent = 'They are the same, down to the broken point.'; /* both turn upright, side by side */ const from = turn.map(t => ((t + 540) % 360) - 180), t0 = performance.now(); const step = () => { const k = Math.min(1, (performance.now() - t0) / 900), e = 1 - (1 - k) ** 3; for (const i of [0, 1]) { turn[i] = from[i] * (1 - e); put(i); } if (k < 1) requestAnimationFrame(step); }; step(); await new Promise(r => setTimeout(r, 2300)); end(wrong); };
    no.onclick = () => { if (!busy) { S.ui(); end(null); } }; box.classList.add('on');
  });
}
