// A letter that can only be changed by taking words away. A finger rubs over a word until it is gone, like a knife over good paper.
import { S, buzz } from './sound'; import { LETTER, PAPER } from './talk15';
const $ = (i: string) => document.getElementById(i)!, RUB = 96;
/** Shows the letter. `gone` holds the numbers of the words that have been scraped away. Resolves when the letter is folded. */
export const scrape = (gone: Set<number>, sheets: { left: number }) => new Promise<void>(ok => {
  const box = $('scrape'), page = $('scrapew'), note = $('scrapet'), fold = $('scrapex') as HTMLButtonElement, fresh = $('scrapey') as HTMLButtonElement; const worn = new Map<number, number>(); let at: [number, number] | null = null, sound = 0, warned = false;
  const say = (t = '') => { const n = PAPER - gone.size; note.textContent = t || (gone.size ? n ? `You can still scrape away ${n} ${n === 1 ? 'word' : 'words'}.` : 'The paper is so thin now that light comes through it. No more.' : `Rub a word with your finger to scrape it away. The paper can lose ${PAPER} words.`); fresh.disabled = !sheets.left || !gone.size; fresh.textContent = sheets.left ? 'Take the other sheet' : 'No other sheet'; };
  const fill = () => { page.replaceChildren(...LETTER.map((l, k) => { const p = document.createElement('p'); let i = LETTER.slice(0, k).reduce((n, q) => n + q.split(' ').length, 0); for (const t of l.split(' ')) { const e = document.createElement('span'); e.textContent = t; e.dataset.i = String(i); if (gone.has(i)) e.className = 'gone'; p.append(e, ' '); i++; } return p; })); }; fill(); say();
  const rub = (x: number, y: number, by: number) => {
    const e = document.elementFromPoint(x, y)?.closest<HTMLElement>('#scrapew span'); if (!e || e.classList.contains('gone')) return; const i = +e.dataset.i!; if (gone.size >= PAPER) { if (!warned) { warned = true; buzz('wrong'); } say(); return; }
    const w = (worn.get(i) ?? 0) + by; worn.set(i, w); e.style.opacity = String(Math.max(.12, 1 - w / RUB)); if (performance.now() - sound > 110) { sound = performance.now(); S.rub(); } if (w >= RUB) { e.style.opacity = ''; e.className = 'gone'; gone.add(i); buzz('good'); say(); }
  };
  page.onpointerdown = e => { e.preventDefault(); at = [e.clientX, e.clientY]; page.setPointerCapture(e.pointerId); rub(e.clientX, e.clientY, 8); }; page.onpointermove = e => { if (!at) return; const d = Math.hypot(e.clientX - at[0], e.clientY - at[1]); if (d < 2) return; at = [e.clientX, e.clientY]; rub(e.clientX, e.clientY, Math.min(d, 26)); }; page.onpointerup = page.onpointercancel = () => { at = null; };
  fresh.onclick = () => { if (!sheets.left || !gone.size) return; S.leaf(); sheets.left--; gone.clear(); worn.clear(); warned = false; fill(); say('Kazimir has written it out twice. This is the last one.'); };
  fold.onclick = () => { S.leaf(); box.classList.remove('on'); page.onpointerdown = page.onpointermove = null; ok(); }; box.classList.add('on');
});
