// The seam: every attack sews its sign, and three signs in the right order wake a motif on Izen's cloak.
// Everything about it that is not the battle itself: patterns, signs of blows, drawings, and the page where you prepare.
import { MOTIFS, cells, patch } from './hem'; import { Sort, sign, SORT } from './glyph'; import { Pt, shape, line, lozenge, at, INK, ctx } from './pen'; import type { Kit, Hero, Arm } from './kit'; import { ARMS, FULL, WHERE, lacks, press } from './kit'; import { S } from './sound';
/** One stitch. A golden one, earned with the truth, counts as any sign. */
export type Stitch = Sort | 'gold';
export type Waking = { pat: [Sort, Sort, Sort]; text: string };
/** What an awake motif gives. None of them does damage of its own: they change what comes after. */
export const WAKE: Record<string, Waking> = {
  wolf: { pat: ['quick', 'heavy', 'quick'], text: 'The next ability that hits does double damage.' },
  antler: { pat: ['wile', 'heavy', 'quick'], text: 'Heavy abilities do 25% more damage for the rest of the battle. Adds up to 75%.' },
  cradle: { pat: ['quick', 'wile', 'quick'], text: 'Heals Izen and Bidaro by 45, and revives a fallen hero.' },
  thorn: { pat: ['heavy', 'wile', 'heavy'], text: 'The enemy does 15% less damage for the rest of the battle. Adds up to 45%.' },
  owl: { pat: ['wile', 'quick', 'wile'], text: 'In the enemy\u2019s next attack, you have much more time to parry, and there are no false starts.' },
  hare: { pat: ['quick', 'quick', 'quick'], text: 'Whoever uses the last ability of the pattern gets another turn at once.' } };
const fits = (seam: Stitch[], pat: Sort[]) => seam.length <= pat.length && seam.every((s, i) => s === 'gold' || s === pat[i]);
/** The motif that this seam wakes, if it is complete. When a golden stitch fits several, the first one on the hem wakes. */
export const woken = (hem: string[], seam: Stitch[]) => seam.length < 3 ? '' : hem.find(m => m in WAKE && fits(seam, WAKE[m].pat)) ?? '';
/** Whether the seam can still become this motif. */
export const open = (m: string, seam: Stitch[]) => m in WAKE && fits(seam, WAKE[m].pat);
// ---- normal blows, and the three special ones
export type Blow5 = 'cut' | 'grab' | 'wave' | 'great';
const K = 'stroke="#1f1613" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"', B: Record<Blow5, string> = {
  cut: `<path d="M5 27C8 14 16 6 28 4 23 13 17 22 5 27Z" fill="#f58a6c" ${K}/>`,
  grab: `<path d="M7 9 25 23M7 23 25 9M7 9Q16 14 25 9M7 23Q16 28 25 23" fill="none" stroke="#1f1613" stroke-width="5" stroke-linecap="round"/><path d="M7 9 25 23M7 23 25 9M7 9Q16 14 25 9M7 23Q16 28 25 23" fill="none" stroke="#e0543a" stroke-width="2" stroke-linecap="round"/><path d="M1.500 14 3 8 9 5 9.500 9 7 13 9.500 20 9 26 3 23ZM30.500 14 29 8 23 5 22.500 9 25 13 22.500 20 23 26 29 23Z" fill="#efe6cd" ${K}/>`,
  wave: `<path d="M1 27 8 24 12 28 18 24 24 28 31 25" fill="none" stroke="#1f1613" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 18 6 13 11 15 11 20 6 21ZM13 9 18 4 23 8 21 14 15 14ZM22 20 25 16 30 18 28 23 24 23Z" fill="#c77b4a" ${K}/>`,
  great: `<path d="M16 2 18.500 4 16.500 11 13.500 4ZM30 16 28 18.500 21 16.500 28 13.500ZM16 30 13.500 28 15.500 21 18.500 28ZM2 16 4 13.500 11 15.500 4 18.500Z" fill="#f9d560" ${K}/><path d="M16 11 21 16 16 21 11 16Z" fill="#e0543a" ${K}/>` };
export const blow = (k: Blow5) => `<svg class="sg" viewBox="0 0 32 32" aria-hidden="true">${B[k]}</svg>`;
// ---- what the player sees of it
const GOLD = '<svg class="sg" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 20 12 30 16 20 20 16 30 12 20 2 16 12 12Z" fill="#f6cf62" stroke="#1f1613" stroke-width="2.6" stroke-linejoin="round"/></svg>';
export const stitch = (s: Stitch) => s === 'gold' ? GOLD : sign(s);
export const says = (p: readonly Stitch[]) => p.map(s => s === 'gold' ? 'Golden' : SORT[s]).join(', ').toLowerCase().replace(/^./, c => c.toUpperCase());
/** A motif with its pattern. The signs that are already on the seam are bright. */
export const badge = (m: string, seam: Stitch[]) => { const live = open(m, seam); return `${patch(m)}<p>${WAKE[m].pat.map((s, i) => `<i class="${live && i < seam.length ? 'on' : ''}">${sign(s)}</i>`).join('')}</p>`; };
// ---- drawings in the battle
/** An embroidered animal in the air. `n` is how much of it has been sewn, `z` its size, both from 0 to 1 and beyond. */
export function beast(m: string, x: number, y: number, n: number, z: number, a = 1) {
  const all = cells(m).sort((p, q) => p[1] - q[1] || p[0] - q[0]), k = 23 * z, some = all.slice(0, Math.ceil(all.length * Math.min(1, n))), c = ctx(); if (!some.length || k < 1) return; c.save(); c.globalAlpha = a; c.lineCap = 'round';
  const pass = (w: number, col: string, way: number) => { c.lineWidth = w * z; c.strokeStyle = col; c.beginPath(); for (const [i, j] of some) { const X = x + (i - 6) * k, Y = y + (j - 5) * k, r = k * .34; if (way < 1) { c.moveTo(X - r, Y - r); c.lineTo(X + r, Y + r); } if (way) { c.moveTo(X + r, Y - r); c.lineTo(X - r, Y + r); } } c.stroke(); };
  /* a patch of dark cloth with a pale edge lies behind the stitches, so the shape reads against every enemy; the eyes are cut out of it and shine */
  const got = new Set(some.map(([i, j]) => i + ',' + j)), low = some[some.length - 1][1], eyes = holes(m).filter(([, j]) => j < low || n >= 1).filter(([i, j]) => got.has(i + ',' + (j - 1)) || got.has(i - 1 + ',' + j)), block = (l: number[][], g: number, col: string) => { c.fillStyle = col; c.beginPath(); for (const [i, j] of l) c.rect(x + (i - 6.5) * k - g, y + (j - 5.5) * k - g, k + g * 2, k + g * 2); c.fill(); };
  block(some, 11 * z, INK); block(some, 7.5 * z, '#f7ecd2'); block(some, 2.5 * z, INK); block(eyes, 1, '#f6cf62'); pass(7.6, MOTIFS[m].col, 0); pass(7.6, LIGHT[m] ?? '#e0543a', 1); c.restore();
}
/** The empty places that are closed in on every side: eyes, and the gaps in a weave. */
const HOLES: Record<string, number[][]> = {};
const holes = (m: string) => HOLES[m] ??= (() => { const full = new Set(cells(m).map(([i, j]) => i + ',' + j)), out = new Set<string>(), todo: number[][] = [[-1, -1]]; while (todo.length) { const [i, j] = todo.pop()!, q = i + ',' + j; if (i < -1 || j < -1 || i > 14 || j > 14 || out.has(q) || full.has(q)) continue; out.add(q); todo.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]); } const l: number[][] = []; for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++) if (!full.has(i + ',' + j) && !out.has(i + ',' + j)) l.push([i, j]); return l; })();
const LIGHT: Record<string, string> = { wolf: '#e0543a', antler: '#c79a5c', cradle: '#f0785e', thorn: '#7fae5a', owl: '#9a7fd0', hare: '#dfa05a' };
/** The thread that runs from the cloak to the place where the animal is sewn. */
export function thread(m: string, a: Pt, b: Pt, u: number) { const c = ctx(), n = 26; c.save(); c.lineCap = 'round'; const go = (w: number, col: string, dash: number[]) => { c.lineWidth = w; c.strokeStyle = col; c.setLineDash(dash); c.beginPath(); for (let i = 0; i <= n * u; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t - 120 * Math.sin(t * 3.1416) + 26 * Math.sin(t * 9.4); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }; go(9, INK, []); go(4.6, LIGHT[m] ?? '#e0543a', [15, 8]); c.restore(); }
/** Earth that rolls along the ground. Three crests, the first one the highest. */
export function surge(x: number, y: number, h: number, t: number, col = '#7c2f22', lit = '#d27a3c') { for (const [d, s] of [[150, .5], [78, .74], [0, 1]]) { const H = h * s, X = x + d, w = 92 * s; shape([[X + w, y + 12, 1], [X + w * .5, y - H * .5], [X + w * .05, y - H * .98], [X - w * .62, y - H * .86, 1], [X - w * .3, y - H * .62], [X - w * .5, y - H * .25], [X - w * .8, y + 12, 1]], col, 2.8, () => { line([[X + w * .7, y], [X + w * .2, y - H * .5], [X - w * .3, y - H * .8]], 3, 0, 0, lit); line([[X + w * .3, y + 4], [X, y - H * .34], [X - w * .34, y - H * .5]], 2.4, 0, 0, lit); }); for (let i = 0; i < 3; i++) { const q = t * 9 + i * 2.1 + d; lozenge(X - w * (.7 - i * .4) + Math.sin(q) * 7, y - H * (1.08 - i * .1) - 12 * Math.abs(Math.cos(q)), 10 * s, q, '#e9d3b0', '#a3251a'); } } }
// ---- the page before the battle
const $ = (i: string) => document.getElementById(i)!; type Signs = (id: string, arm: Arm) => Sort | null;
/** Whether these two can sew the pattern at all: they take turns, and nobody may repeat an ability. Points are left out. */
export function can(m: string, kit: Kit, of: Signs) { const own = (h: Hero) => [h === 'Izen' ? 'thrust' : 'chop', ...kit.pick[h]].map(id => [id, of(id, kit.arm[h])] as const), A = own('Izen'), Z = own('Bidaro'), [a, b, c] = WAKE[m].pat; return [[A, Z], [Z, A]].some(([p, q]) => q.some(k => k[1] === b) && p.some(k => k[1] === a && p.some(n => n[1] === c && n[0] !== k[0]))); }
/** Three motifs, two weapons, three abilities each. Resolves when the player is ready. */
export const ready = (hem: string[], kit: Kit, learned: Record<Hero, string[]>, of: Signs, tell: (id: string) => string) => new Promise<void>(ok => {
  const e = $('sew'), say = (t: string) => { $('sewt').textContent = t; }, button = (h: string, cls: string, label: string, f: () => void) => { const b = document.createElement('button'); b.innerHTML = h; b.className = cls; b.setAttribute('aria-label', label); b.onclick = () => { S.ui(); f(); }; return b; }; let tab = 0;
  const about = (m: string) => `${MOTIFS[m].name}: ${says(WAKE[m].pat)}. ${WAKE[m].text}${can(m, kit, of) ? '' : ' Your abilities cannot make this pattern.'}`;
  const draw = () => {
    $('sew1').classList.toggle('cur', !tab); $('sew2').classList.toggle('cur', !!tab); $('sewm').hidden = !!tab; $('sewk').hidden = !tab; $('sew1').textContent = `Motifs ${hem.length}/3`; $('sewgo').classList.toggle('wait', !!missing());
    const pressed = (b: HTMLElement, on: boolean) => { b.setAttribute('aria-pressed', String(on)); return b; };
    $('sewm').replaceChildren(...Object.keys(WAKE).map(m => { const on = hem.includes(m); return pressed(button(`${badge(m, [])}<span>${MOTIFS[m].name}</span>`, (on ? 'in' : '') + (can(m, kit, of) ? '' : ' no'), about(m), () => { const no = press(hem, m, 3, 'You already have 3 motifs. Press one of them to remove it.'); if (!no) S.stitch(); draw(); say(no || about(m).slice(about(m).indexOf('. ') + 2)); }), on); }));
    $('sewk').replaceChildren(...(['Izen', 'Bidaro'] as Hero[]).map(h => { const r = document.createElement('div'), n = document.createElement('b'), bar = document.createElement('i'); n.textContent = h; const mine = (h === 'Izen' ? ['spear', 'reap'] : ['axe', 'toll']) as Arm[]; r.append(n, ...mine.map(a => { const on = a === kit.arm[h]; return pressed(button(`<img src="a/i_${ARMS[a].icon}.svg" alt="" draggable="false"><span>${on ? 'equipped' : 'equip'}</span>`, on ? 'in' : '', ARMS[a].name, () => { kit.arm[h] = on ? '' as Arm : a; draw(); say(`${ARMS[a].name}. ${ARMS[a].text}`); }), on); }), bar, ...learned[h].map(id => { const [icon, name] = WHERE[id], on = kit.pick[h].includes(id), t = of(id, kit.arm[h]); return pressed(button(`<img src="a/i_${icon}.svg" alt="" draggable="false"><u>${t ? sign(t) : ''}</u><span>${name}</span>`, on ? 'in' : '', name, () => { const no = press(kit.pick[h], id, 3, FULL(h)); draw(); say(no || `${name}. ${tell(id)}`); }), on); })); return r; }));
  };
  const missing = () => hem.length < 3 ? `Pick ${3 - hem.length} more motif${hem.length < 2 ? 's' : ''}.` : lacks(kit), turn = (t: number, text: string) => { S.leaf(); tab = t; draw(); say(text); };
  $('sew1').onclick = () => turn(0, START); $('sew2').onclick = () => turn(1, 'Pick 1 weapon and 3 abilities for each hero.'); $('sewgo').onclick = () => { const no = missing(); if (no) return turn(hem.length < 3 ? 0 : 1, no); S.leaf(); e.classList.remove('on'); ok(); }; draw(); say(START); e.classList.add('on');
});
const START = 'Pick 3 motifs. Press one to equip it, and again to remove it.';
