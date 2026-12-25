// Reading and hanging a line of washing. Three old lines hang on the left, with what happened on those nights.
// Every line has the same grammar: shirts (how many men, fifty to a shirt), hung by the shoulders (they stay) or by the hem (they come down), then one cloth for the place, then the hose (which bell).
import { S, buzz } from './sound';
export type Place = 'street' | 'ice' | 'bridge'; export type Line = { n: number; down: boolean; where: Place; bells: number };
type Bit = 'shirt' | 'trihs' | Place | 'hose';
const $ = (i: string) => document.getElementById(i)!, INK = '#1f1613', J = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const SHIRT = `<path d="M-9 0H9L25 14 18 24 11 18 12 52H-12L-11 18-18 24-25 14Z" fill="#fffaf0" ${J}/><path d="M-6 0Q0 8 6 0" fill="none" ${J}/><path d="M-4 24V44M4 26V46" stroke="#c9b9a8" stroke-width="2.4" stroke-linecap="round"/><path d="M-13 47H13" stroke="#bf3423" stroke-width="4"/>`;
const PIECE: Record<Bit, string> = {
  shirt: SHIRT, trihs: `<g transform="translate(0 52) scale(1 -1)">${SHIRT}</g>`,
  street: `<path d="M-24 0H24V48L12 44 0 50-12 44-24 48Z" fill="#fffaf0" ${J}/><path d="M-12 1V43M0 1V48M12 1V43" stroke="#bf3423" stroke-width="7"/><path d="M-24 0H24V48L12 44 0 50-12 44-24 48Z" fill="none" ${J}/>`,
  ice: `<path d="M-26 0H26L4 46-4 46Z" fill="#4f8fb8" ${J}/><path d="M-15 9H15M-10 20H10" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/><path d="M-19 20-23 27M-13 31-18 38M19 20 23 27M13 31 18 38M-3 47-5 56M3 47 5 56" ${J}/>`,
  bridge: `<path d="M-13 0H13V16L22 22 20 50H-20L-22 22-13 16Z" fill="#e3b04b" ${J}/><path d="M-22 14-34 5M22 14 34 5" fill="none" ${J}/><path d="M-10 30H10V42H-10Z" fill="#f6cf62" ${J}/>`,
  hose: `<path d="M-7 0H7L6 28 15 42 9 52 1 46-6 32Z" fill="#7a4a72" ${J}/><path d="M-7 8H7" stroke="#f6cf62" stroke-width="4"/>` };
const NAME: Record<Bit, string> = { shirt: 'A shirt, hung by the shoulders', trihs: 'A shirt, hung by the hem', street: 'A striped sheet', ice: 'A blue shawl', bridge: 'A yellow apron', hose: 'A stocking' };
export const spell = (q: Line): Bit[] => [...Array(q.n).fill(q.down ? 'trihs' : 'shirt'), q.where, ...Array(q.bells).fill('hose')];
/** What a line says, or null if it says nothing. */
export function parse(b: Bit[]): Line | null { const t = b.map(q => q === 'shirt' ? 'u' : q === 'trihs' ? 'd' : q === 'hose' ? 'h' : 'w').join(''), m = /^(u{1,3}|d{1,3})w(h{1,3})$/.exec(t); return m ? { n: m[1].length, down: m[1][0] === 'd', where: b[m[1].length] as Place, bells: m[2].length } : null; }
/** One line, drawn on a rope. `cells` is how many pieces the rope has room for. */
function draw(b: Bit[], cells: number, live = false) { const W = cells * 58 + 20, y = (x: number) => 12 + 44 * (x / W) * (1 - x / W); return `<svg viewBox="0 ${live ? 0 : 6} ${W} ${live ? 92 : 82}" ${live ? '' : 'aria-hidden="true"'}><path d="M0 12Q${W / 2} 34 ${W} 12" fill="none" stroke="${INK}" stroke-width="4"/><path d="M0 12Q${W / 2} 34 ${W} 12" fill="none" stroke="#c79a5c" stroke-width="1.6"/>` + b.map((q, i) => { const x = 10 + 58 * (i + .5) + (cells - b.length) * 29; return `<g transform="translate(${x} ${y(x).toFixed(1)})"${live ? ` data-i="${i}"` : ''}>${live ? '<path d="M-29-10H29V66H-29Z" fill="transparent"/>' : ''}${PIECE[q]}<path d="M-9-5V7M9-5V7" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-9-4V6M9-4V6" stroke="#e3b04b" stroke-width="2.4" stroke-linecap="round"/></g>`; }).join('') + '</svg>'; }
const MEN = ['Fifty men', 'A hundred men', 'A hundred and fifty men'], BELL = ['at the first bell', 'at the second bell', 'at the third bell'];
export const PAST: [string, string, Line][] = [
  ['Sunday', 'Fifty men came down the street, at the second bell.', { n: 1, down: true, where: 'street', bells: 2 }],
  ['The night of the fog', 'A hundred men came over the ice, at the first bell.', { n: 2, down: true, where: 'ice', bells: 1 }],
  ['New moon', 'A hundred men stood by the bridge until the third bell, and stayed there.', { n: 2, down: false, where: 'bridge', bells: 3 }] ];
const TONIGHT: Line = { n: 1, down: false, where: 'ice', bells: 3 };
/** For the test scripts. */ export const wash = { open: '' as '' | 'read' | 'hang', tonight: TONIGHT };
const frame = () => { $('linesl').innerHTML = PAST.map(([d, t, q]) => `<div class="old">${draw(spell(q), 6)}<p><b>${d}.</b> ${t}</p></div>`).join(''); };
const shut = () => { wash.open = ''; $('lines').classList.remove('on'); $('linesy').onclick = $('linesx').onclick = null; };
/** Read tonight's line by putting its meaning together. Resolves with the number of mistakes, or with null when the player steps back. */
export function read(): Promise<number | null> {
  return new Promise(ok => {
    frame(); wash.open = 'read'; let wrong = 0, busy = false; const yes = $('linesy') as HTMLButtonElement, say = $('linest'), box = $('linesb'), at = [-1, -1, -1, -1], ALL = [MEN, ['come down', 'stay'], ['by the street', 'by the ice', 'by the bridge'], BELL];
    $('linesr').innerHTML = draw(spell(TONIGHT), 6); say.textContent = 'This line hangs across the river tonight. What does it say? Tap each word until the sentence is right.'; yes.textContent = 'That is what it says'; box.className = 'words';
    const paint = () => { box.replaceChildren(...ALL.map((a, i) => { const b = document.createElement('button'), t = a[at[i]] ?? ['How many men', 'Come down or stay', 'Where', 'Which bell'][i]; b.textContent = i === 3 && at[1] === 1 ? t.replace('at the', 'until the') : t; b.className = at[i] < 0 ? 'none' : ''; b.onclick = () => { if (busy) return; S.leaf(); at[i] = (at[i] + 1) % a.length; paint(); }; return b; })); yes.disabled = at.some(q => q < 0); }; paint();
    yes.onclick = async () => { if (busy) return; const good = [at[0] === TONIGHT.n - 1, at[1] === (TONIGHT.down ? 0 : 1), at[2] === 1, at[3] === TONIGHT.bells - 1], bad = good.indexOf(false); if (bad >= 0) { wrong++; S.sting(); buzz('wrong'); say.textContent = 'Dana: \u201c' + ['Look at the shirts again. On Sunday there was one, and in the fog there were two.', 'Look at how the shirts are hung. On two of those nights they came down. On one night they did not.', 'Look at the cloth in the middle. You have seen the same one on the left.', 'Count the stockings.'][bad] + '\u201d'; return; }
      busy = true; yes.disabled = true; S.bell(); buzz('right'); say.textContent = 'Fifty men stay by the ice, until the third bell.'; await new Promise(r => setTimeout(r, 2100)); shut(); ok(wrong); };
    $('linesx').textContent = 'Step back'; $('linesx').onclick = () => { if (!busy) { S.ui(); shut(); ok(null); } }; $('lines').classList.add('on');
  });
}
/** Hang a line of one's own. Resolves with what it says, or with null when the player steps back. Nobody says here whether it is true. */
export function hang(): Promise<Line | null> {
  return new Promise(ok => {
    frame(); wash.open = 'hang'; let b: Bit[] = [], sure = false; const yes = $('linesy') as HTMLButtonElement, say = $('linest'), box = $('linesb'), row = $('linesr'); box.className = 'heap'; const TAP = 'Tap a piece in the basket to hang it up. Tap it on the line to take it down again.';
    const paint = () => { row.innerHTML = draw(b, 7, true); row.querySelectorAll('[data-i]').forEach(g => { (g as SVGElement).onclick = () => { S.leaf(); b.splice(+(g as HTMLElement).dataset.i!, 1); sure = false; paint(); }; }); yes.disabled = !b.length; yes.textContent = sure ? 'Yes, leave it like this' : 'It is finished'; }; say.textContent = TAP;
    box.replaceChildren(...(['shirt', 'trihs', 'street', 'ice', 'bridge', 'hose'] as Bit[]).map(q => { const e = document.createElement('button'); e.innerHTML = `<svg viewBox="-36 -8 72 70">${PIECE[q]}</svg>`; e.setAttribute('aria-label', NAME[q]); e.onclick = () => { if (b.length > 6) { say.textContent = 'There is no room left on the line.'; return; } S.leaf(); sure = false; say.textContent = TAP; b.push(q); paint(); }; return e; })); paint();
    yes.onclick = () => { const q = parse(b); if (!q) { S.sting(); say.textContent = 'Nobody could read this. The three old lines all follow the same order: first the shirts, then one cloth for the place, then the stockings.'; return; } if (!sure) { sure = true; S.ui(); say.textContent = 'Dana will believe every word of it. Is this what you want to tell her?'; paint(); return; } S.ui(); buzz('good'); shut(); ok(q); };
    $('linesx').textContent = 'Step back'; $('linesx').onclick = () => { S.ui(); shut(); ok(null); }; $('lines').classList.add('on');
  });
}
