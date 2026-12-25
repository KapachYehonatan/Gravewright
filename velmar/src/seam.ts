// The seam: every attack sews its sign, and three signs in the right order wake a motif on Izen's cloak.
// Everything about it that is not the battle itself: patterns, signs of blows, drawings, and the page where you prepare.
import { MOTIFS, cells, patch } from './hem'; import { Sort, sign, SORT } from './glyph'; import { Pt, shape, line, lozenge, at, INK, ctx } from './pen'; import type { Kit, Hero, Arm } from './kit'; import { ARMS, WHERE } from './kit'; import { S } from './sound';
/** One stitch. A golden one, earned with the truth, counts as any sign. */
export type Stitch = Sort | 'gold';
export type Waking = { pat: [Sort, Sort, Sort]; dmg: number; text: string };
export const WAKE: Record<string, Waking> = {
  wolf: { pat: ['quick', 'heavy', 'quick'], dmg: 190, text: 'The wolf bites the enemy. If the enemy is off balance, the wolf bites a second time.' },
  antler: { pat: ['wile', 'heavy', 'quick'], dmg: 200, text: 'The antler strikes the enemy hard, and knocks the enemy off balance.' },
  cradle: { pat: ['quick', 'wile', 'quick'], dmg: 90, text: 'The cradle gives Izen and Bidaro 55 health each. If one of them has fallen, that one gets up again.' },
  thorn: { pat: ['heavy', 'wile', 'heavy'], dmg: 190, text: 'The thorn stings the enemy. During the enemy\u2019s next attack, every blow you parry does 70 damage to the enemy.' },
  owl: { pat: ['wile', 'quick', 'wile'], dmg: 190, text: 'The owl strikes the enemy. During the enemy\u2019s next attack there are no tricks, and you have much more time to parry.' },
  hare: { pat: ['quick', 'quick', 'quick'], dmg: 170, text: 'The hare kicks the enemy. Whoever sewed the last stitch has another turn at once.' } };
const fits = (seam: Stitch[], pat: Sort[]) => seam.length <= pat.length && seam.every((s, i) => s === 'gold' || s === pat[i]);
/** The motif that this seam wakes, if it is complete. When a golden stitch fits several, the first one on the hem wakes. */
export const woken = (hem: string[], seam: Stitch[]) => seam.length < 3 ? '' : hem.find(m => m in WAKE && fits(seam, WAKE[m].pat)) ?? '';
/** Whether the seam can still become this motif. */
export const open = (m: string, seam: Stitch[]) => m in WAKE && fits(seam, WAKE[m].pat);
// ---- the five kinds of blow
export type Blow5 = 'cut' | 'grab' | 'wave' | 'great' | 'trick';
export const BLOW: Record<Blow5, string> = { cut: 'Cut', grab: 'Grab', wave: 'Wave', great: 'Great blow', trick: 'Trick' };
const K = 'stroke="#1f1613" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"', B: Record<Blow5, string> = {
  cut: `<path d="M5 27C8 14 16 6 28 4 23 13 17 22 5 27Z" fill="#f58a6c" ${K}/>`,
  grab: `<path d="M8 29 5 17C4 13 8 12 9 15L10 18 9 7C9 3 13 3 13.5 7L14.5 15 15 4.500C15 1 19 1 19 5L19 15 21 7C22 4 26 5 25 9L23.500 18 26 15C28 13 31 15 29 18L23 29Z" fill="#c79bd6" ${K}/>`,
  wave: `<path d="M2 27C6 27 5 8 17 6 26 5 29 13 24 16 25 12 20 11 18 14 15 19 20 26 30 27Z" fill="#7fb6dc" ${K}/>`,
  great: `<path d="M16 1 20 11 31 16 20 21 16 31 12 21 1 16 12 11Z" fill="#e0543a" ${K}/><path d="M16 10 22 16 16 22 10 16Z" fill="#f7ecd2"/>`,
  trick: `<path d="M5 27C8 14 16 6 28 4 23 13 17 22 5 27Z" fill="#1f1613" stroke="#f6cf62" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="4 3.4"/>` };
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
export function surge(x: number, y: number, h: number, t: number) { for (const [d, s] of [[150, .5], [78, .74], [0, 1]]) { const H = h * s, X = x + d, w = 92 * s; shape([[X + w, y + 12, 1], [X + w * .5, y - H * .5], [X + w * .05, y - H * .98], [X - w * .62, y - H * .86, 1], [X - w * .3, y - H * .62], [X - w * .5, y - H * .25], [X - w * .8, y + 12, 1]], '#7c2f22', 2.8, () => { line([[X + w * .7, y], [X + w * .2, y - H * .5], [X - w * .3, y - H * .8]], 3, 0, 0, '#d27a3c'); line([[X + w * .3, y + 4], [X, y - H * .34], [X - w * .34, y - H * .5]], 2.4, 0, 0, '#d27a3c'); }); for (let i = 0; i < 3; i++) { const q = t * 9 + i * 2.1 + d; lozenge(X - w * (.7 - i * .4) + Math.sin(q) * 7, y - H * (1.08 - i * .1) - 12 * Math.abs(Math.cos(q)), 10 * s, q, '#e9d3b0', '#a3251a'); } } }
// ---- the page before the battle
const $ = (i: string) => document.getElementById(i)!; type Signs = (id: string, arm: Arm) => Sort | null;
/** Whether these two can sew the pattern at all: they take turns, and nobody may repeat an ability. Points are left out. */
export function can(m: string, kit: Kit, of: Signs) { const own = (h: Hero) => [h === 'Izen' ? 'thrust' : 'chop', ...kit.pick[h]].map(id => [id, of(id, kit.arm[h])] as const), A = own('Izen'), Z = own('Bidaro'), [a, b, c] = WAKE[m].pat; return [[A, Z], [Z, A]].some(([p, q]) => q.some(k => k[1] === b) && p.some(k => k[1] === a && p.some(n => n[1] === c && n[0] !== k[0]))); }
/** Three motifs, two weapons, three abilities each. Resolves when the player is ready. */
export const ready = (hem: string[], kit: Kit, learned: Record<Hero, string[]>, of: Signs, tell: (id: string) => string) => new Promise<void>(ok => {
  const e = $('sew'), say = (t: string) => { $('sewt').textContent = t; }, button = (h: string, cls: string, label: string, f: () => void) => { const b = document.createElement('button'); b.innerHTML = h; b.className = cls; b.setAttribute('aria-label', label); b.onclick = () => { S.ui(); f(); }; return b; }; let tab = 0;
  const about = (m: string) => `${MOTIFS[m].name}: ${says(WAKE[m].pat)}. ${WAKE[m].text}${can(m, kit, of) ? '' : ' With the abilities you carry now, you cannot sew this pattern.'}`;
  const draw = () => {
    $('sew1').classList.toggle('cur', !tab); $('sew2').classList.toggle('cur', !!tab); $('sewm').hidden = !!tab; $('sewk').hidden = !tab;
    $('sewm').replaceChildren(...Object.keys(WAKE).map(m => { const on = hem.includes(m); return button(`${badge(m, [])}<span>${MOTIFS[m].name}</span>`, (on ? 'in' : '') + (can(m, kit, of) ? '' : ' no'), about(m), () => { if (!on) { hem.shift(); hem.push(m); S.stitch(); draw(); } say(about(m)); }); }));
    $('sewk').replaceChildren(...(['Izen', 'Bidaro'] as Hero[]).map(h => { const r = document.createElement('div'), n = document.createElement('b'), bar = document.createElement('i'); n.textContent = h; const mine = (h === 'Izen' ? ['spear', 'reap'] : ['axe', 'toll']) as Arm[]; r.append(n, ...mine.map(a => button(`<img src="a/i_${ARMS[a].icon}.svg" alt="" draggable="false"><span>${a === kit.arm[h] ? 'in hand' : 'carry'}</span>`, a === kit.arm[h] ? 'in' : '', ARMS[a].name, () => { kit.arm[h] = a; draw(); say(`${ARMS[a].name}. ${ARMS[a].text}`); })), bar, ...learned[h].map(id => { const [icon, name] = WHERE[id], on = kit.pick[h].includes(id), t = of(id, kit.arm[h]); return button(`<img src="a/i_${icon}.svg" alt="" draggable="false"><u>${t ? sign(t) : ''}</u><span>${name}</span>`, on ? 'in' : '', name, () => { if (!on) { const out = kit.pick[h].shift()!; kit.pick[h].push(id); draw(); say(`${name} takes the place of ${WHERE[out][1]}. ${tell(id)}`); } else say(`${name}. ${tell(id)}`); }); })); return r; }));
  };
  $('sew1').onclick = () => { S.leaf(); tab = 0; draw(); say(START); }; $('sew2').onclick = () => { S.leaf(); tab = 1; draw(); say('One weapon and three abilities each. A weapon changes the signs of the abilities. Tap a faded one to take it along.'); }; $('sewgo').onclick = () => { S.leaf(); e.classList.remove('on'); ok(); }; draw(); say(START); e.classList.add('on');
});
const START = 'Three motifs come with you, and the bright ones are chosen. Tap a faded one to take it instead. The signs under a motif are its pattern.';
