// Whistles: four notes on three heights, heard and drawn at the same time.
import { S, buzz } from './sound'; import { Tune, TUNES } from './talk32';
const $ = (i: string) => document.getElementById(i)!, wait = (ms: number) => new Promise(r => setTimeout(r, ms));
/** The line that a whistle draws. */
const curve = (t: Tune) => { const p = t.map((n, i) => [14 + i * 24, 42 - n * 15]); return `<svg viewBox="0 0 100 54" width="100" height="54"><path d="M${p.map(q => q.join(' ')).join('L')}" fill="none" stroke="#bd3a2c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#1f1613"/>`).join('')}</svg>`; };
/** Plays a whistle under the name of whoever it belongs to. */
export async function whistle(t: Tune, whose: string) { const e = $('tune'); e.innerHTML = curve(t); const b = document.createElement('b'); b.textContent = whose; e.prepend(b); e.classList.add('on'); for (const n of t) { S.pipe(n); await wait(330); } await wait(900); e.classList.remove('on'); }
/** Izen whistles. One height for each of four notes. `null`: go back. */
export function blow(f: Record<string, number>): Promise<Tune | null> {
  const box = $('pipe'), [known, grid, foot] = [...box.children] as HTMLElement[], at: (number | null)[] = [null, null, null, null];
  known.replaceChildren(...Object.entries(TUNES).filter(([k]) => f['w32_' + k]).map(([, q]) => { const b = document.createElement('button'); b.innerHTML = curve(q.t); const n = document.createElement('small'); n.textContent = q.name; b.prepend(n); b.onclick = async () => { for (const x of q.t) { S.pipe(x); await wait(300); } }; return b; }));
  return new Promise(done => {
    const end = (t: Tune | null) => { box.classList.remove('on'); done(t); }, button = (text: string, cls: string, go: () => void) => { const b = document.createElement('button'); b.textContent = text; b.className = cls; b.onclick = go; return b; };
    const draw = () => {
      grid.replaceChildren(...[2, 1, 0].flatMap(n => at.map((v, i) => { const b = button('', v === n ? 'on' : '', () => { at[i] = v === n ? null : n; if (at[i] !== null) S.pipe(n); buzz('tap'); draw(); }); b.dataset.at = `${i}${n}`; b.setAttribute('aria-label', `Note ${i + 1}, ${['low', 'middle', 'high'][n]}`); return b; })));
      const go = button('Whistle', 'red', () => end(at as Tune)); go.disabled = at.includes(null); const back = button('Back', '', () => { S.ui(); end(null); }); back.id = 'pipeb'; foot.replaceChildren(back, go);
    };
    draw(); box.classList.add('on');
  });
}
