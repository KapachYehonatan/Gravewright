// The five things in front of the king who never speaks. Press one, then the person it is meant for.
import { S, buzz } from './sound'; import { left31, Thing, THINGS } from './talk31';
const $ = (i: string) => document.getElementById(i)!, I = 'stroke="#1f1613" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const ART: Record<Thing, string> = {
  bread: `<path d="M7 40C4 24 16 15 32 15S60 24 57 40C56 48 48 50 32 50S8 48 7 40Z" fill="#c98a3e" ${I}/><path d="M20 22 26 34M32 20 38 33M44 23 48 34" stroke="#f6dba0" stroke-width="4" stroke-linecap="round"/>`,
  knife: `<path d="M10 50 26 34" stroke="#1f1613" stroke-width="12" stroke-linecap="round"/><path d="M10 50 26 34" stroke="#7a4a2c" stroke-width="6.500" stroke-linecap="round"/><path d="M23 31 48 8C54 14 52 24 33 41Z" fill="#dfe5ea" ${I}/>`,
  salt: `<path d="M16 34C20 24 26 18 32 14C38 18 44 24 48 34Z" fill="#fff" ${I}/><path d="M10 34H54L49 52H15Z" fill="#7a4a2c" ${I}/><path d="M20 43H44" stroke="#e8b13c" stroke-width="3" stroke-linecap="round"/>`,
  candle: `<path d="M24 28H40V50H24Z" fill="#f6e9c8" ${I}/><path d="M14 50H50" ${I}/><path d="M32 5C40 14 39 23 32 25C25 23 24 14 32 5Z" fill="#e8812f" ${I}/>`,
  cup: `<path d="M14 12H50C50 26 44 34 36 36V46H46V53H18V46H28V36C20 34 14 26 14 12Z" fill="#b8352c" ${I}/><path d="M17 19H47" stroke="#e8b13c" stroke-width="4"/>` };
const svg = (t: Thing) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="184" height="184">${ART[t]}</svg>`;
const kept: Partial<Record<Thing, HTMLImageElement>> = {};
/** The same drawing, for sliding across the table. */
export const picture31 = (t: Thing) => kept[t] ??= Object.assign(new Image(), { src: 'data:image/svg+xml,' + encodeURIComponent(svg(t)) });
/** Waits for a judgement. `null` means: let me hear it again. */
export function decide(f: Record<string, number>, who: [string, string][]): Promise<[Thing, string] | null> {
  const box = $('king'), row = box.children[0], to = box.children[1], have = left31(f).map(t => t.id); have.forEach(picture31); let on: Thing | '' = '';
  return new Promise(done => {
    const end = (r: [Thing, string] | null) => { box.classList.remove('on'); row.replaceChildren(); to.replaceChildren(); done(r); };
    const button = (text: string, go: () => void, cls = '') => { const b = document.createElement('button'); b.textContent = text; b.className = cls; b.onclick = go; return b; };
    const draw = () => {
      row.replaceChildren(...THINGS.map(t => { const b = button('', () => { on = on === t.id ? '' : t.id; S.ui(); buzz('tap'); draw(); }, on === t.id ? 'on' : ''); b.dataset.id = t.id; b.disabled = !have.includes(t.id); b.setAttribute('aria-pressed', String(on === t.id)); b.innerHTML = `${svg(t.id)}<b>${t.name}</b><small>${t.says}</small>`; return b; }));
      to.replaceChildren(...(on ? who.map(([id, name]) => button(`Give it to ${name[0].toLowerCase() === 'a' && name[1] === ' ' ? 'her' : name}`, () => end([on as Thing, id]), 'red')) : [button('Hear it again', () => { S.ui(); end(null); })]));
    };
    draw(); box.classList.add('on');
  });
}
