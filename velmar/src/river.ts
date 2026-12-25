// In the middle of the bridge, Sava can let a sentence fall into the water. Two presses for each, so that nothing is lost by accident.
import { S, buzz } from './sound'; import type { Word } from './talk13';
const $ = (i: string) => document.getElementById(i)!, pause = (n: number) => new Promise(r => setTimeout(r, n));
/** Shows the words that Sava carries. `drop` is called for each one that falls. Resolves when the player walks on. */
export const river = (all: Word[], gone: Set<string>, most: number, to: string, drop: (id: string) => void) => new Promise<void>(ok => {
  const box = $('river'), list = $('riverw'), note = $('rivert'), go = $('rivery') as HTMLButtonElement, out = $('riverx') as HTMLButtonElement; let on: string | null = null, busy = false; const left = () => most - gone.size;
  const say = () => { note.textContent = !left() ? 'More than two would be noticed. The rest you have to carry.' : on ? 'Should this one fall into the river? It does not come back.' : `You can let ${left() === 2 ? 'two of these' : 'one more'} fall into the river, or none.`; go.disabled = !on || !left(); };
  $('riverh').textContent = `What you carry to ${to}`;
  const fill = () => { list.replaceChildren(...all.map(q => { const b = document.createElement('button'), n = document.createElement('b'), t = document.createElement('span'); n.textContent = q.by === 'Sava' ? 'Your own words' : q.by; t.textContent = q.text; b.append(n, t); b.dataset.id = q.id; b.className = gone.has(q.id) ? 'gone' : on === q.id ? 'cur' : ''; b.disabled = gone.has(q.id); b.onclick = () => { if (busy) return; S.ui(); on = on === q.id ? null : q.id; fill(); say(); }; return b; })); }; fill(); say();
  go.onclick = async () => { if (!on || busy || !left()) return; busy = true; go.disabled = true; const e = list.querySelector<HTMLElement>(`[data-id=${on}]`)!; e.classList.add('fall'); S.dodge(); await pause(900); S.splash(); buzz('good'); $('riverr').classList.add('on'); await pause(520); $('riverr').classList.remove('on'); gone.add(on); drop(on); on = null; busy = false; fill(); say(); };
  out.onclick = () => { if (busy) return; S.ui(); box.classList.remove('on'); ok(); }; box.classList.add('on');
});
