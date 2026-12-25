// The writing table. Five letters, and each of them needs somebody, a first line, and a thing that closes it. Everything is pressed, nothing is dragged.
import { S, buzz } from './sound'; import { here28, THINGS28, read28, ARRIVES, comes, Who28 } from './talk28';
type F = Record<string, number>; type Draft = { line: number; seal: string };
const $ = (i: string) => document.getElementById(i)!, INK = '#2b1d1a', SHEETS = 2, MAX = 5;
const svg = (s: string) => `<svg viewBox="0 0 64 52" aria-hidden="true"><g fill="none" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;
/** The nine things out of the bag. */
const THING: Record<string, string> = {
  thread: svg('<path d="M8 40C16 20 24 46 32 28 38 14 48 18 56 10" stroke-width="7"/><path d="M8 40C16 20 24 46 32 28 38 14 48 18 56 10" stroke="#bd4636" stroke-width="3"/><path d="M44 34 58 44" stroke="#2b1d1a"/><circle cx="43" cy="33" r="2" />'),
  stone: svg('<path d="M10 34C10 18 24 10 38 12 52 14 58 26 54 36 48 46 14 48 10 34Z" fill="#8f9bb0"/><path d="M20 26C26 20 34 19 40 21" stroke="#fbf0d3"/>'),
  plum: svg('<path d="M18 46C22 34 20 24 12 14 24 16 28 22 30 28 34 20 42 12 54 8 48 20 40 28 34 46Z" fill="#a4553f"/><path d="M27 42C29 34 30 30 31 28" stroke="#5e2a26"/>'),
  cord: svg('<path d="M32 2V18M32 34V50" stroke-width="8"/><path d="M32 2V18M32 34V50" stroke="#efb23e" stroke-width="4"/><ellipse cx="32" cy="26" rx="13" ry="10" fill="#efb23e"/><path d="M21 22C30 20 36 28 42 31M23 31C30 32 34 22 41 20"/>'),
  cap: svg('<path d="M12 36C10 16 24 8 32 8S54 16 52 36Z" fill="#fbf0d3"/><path d="M12 36H52" stroke="#efb23e" stroke-width="5"/><path d="M14 38 10 48M50 38 54 48M26 24 32 16 38 24M32 16V30"/>'),
  candle: svg('<path d="M20 24C24 20 40 20 44 24V44H20Z" fill="#fbf0d3"/><path d="M20 28V36M27 26V33M38 26V38" stroke="#b99a6b"/><path d="M12 45H52" stroke-width="5"/><path d="M32 22V15"/><path d="M32 3C38 9 37 15 32 15S26 9 32 3Z" fill="#efb23e"/>'),
  splinter: svg('<path d="M8 38 20 24 34 20 58 8 46 26 32 32 18 44Z" fill="#c2392b"/><path d="M20 34 44 20" stroke="#fbf0d3" stroke-width="2"/>'),
  yellow: svg('<path d="M32 6C42 4 54 12 54 25S44 48 32 46 9 38 10 26 20 7 32 6Z" fill="#efb23e"/><circle cx="32" cy="26" r="12"/><path d="M32 19 38 26 32 33 26 26Z" fill="#fbf0d3"/>'),
  coin: svg('<circle cx="32" cy="26" r="20" fill="#c9a24a"/><circle cx="32" cy="26" r="14"/><path d="M26 18V28C26 34 38 34 38 28V18M32 32V36"/>'),
};
const el = (tag: string, cls: string, text = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
const button = (cls: string, text: string, go: () => void) => { const b = el('button', cls, text) as HTMLButtonElement; b.onclick = () => { S.leaf(); go(); }; return b; };
const face = (id: string) => { const i = document.createElement('img'); i.src = `a/pe/${id}.svg`; i.alt = ''; i.draggable = false; return i; };
/** The three parts of the page: who, the paper, the things. Resolves with the letters that go out. */
export const desk = (f: F) => new Promise<{ who: Who28; n: number }[]>(ok => {
  const box = $('desk'), folk = here28(f), done = new Map<string, Draft>(); let sheets = SHEETS, said = '';
  const right = () => folk.filter(w => done.has(w.id) && done.get(w.id)!.line === w.right && done.get(w.id)!.seal === w.seal).length, musts = () => folk.filter(w => w.must && !done.has(w.id));
  const list = () => {
    const all = done.size === MAX, top = el('div', 'dtop'), say = el('p', 'dsay', said || (all ? 'All five are written.' : `Choose somebody to write to. ${done.size} of ${MAX} letters are written.`)), row = el('div', 'dfolk');
    top.append(say); if (all) { const ask = button('rib', 'Ask Rastis', () => { said = `Rastis: \u201c${read28(right())}\u201d`; list(); }); const go = button('rib gold', 'Send all five', () => { box.classList.remove('on'); ok(folk.filter(w => done.has(w.id)).map(who => { const d = done.get(who.id)!; return { who, n: comes(who, d.line, d.seal, f) }; })); }); top.append(ask, go); }
    for (const w of folk) { const d = done.get(w.id), b = button('dwho' + (d ? ' sealed' : ''), '', () => { if (!d && done.size + musts().filter(m => m !== w).length >= MAX) { said = done.size === MAX ? 'There are only five letters. Open one of them to write to somebody else.' : `One letter is for ${musts()[0].name}.`; list(); return; } said = ''; write(w); }); b.dataset.id = w.id; const pic = el('span', 'dpic'); pic.append(face(w.id)); if (d) { const s = el('i', 'dseal'); s.innerHTML = THING[d.seal]; pic.append(s); } b.append(pic, el('b', '', w.name), el('small', '', w.where)); row.append(b); }
    box.replaceChildren(top, row);
  };
  const write = (w: Who28) => {
    const old = done.get(w.id), d: Draft = old ? { ...old } : { line: -1, seal: '' }; const top = el('div', 'dtop'), mid = el('div', 'dmid'), who = el('div', 'dman'), paper = el('div', 'dpaper'), note = el('p', 'dnote', w.note(f)), tray = el('div', 'dtray');
    const shut = button('rib gold', old ? 'Close it again' : 'Close the letter', () => { if (old && (old.line !== d.line || old.seal !== d.seal)) sheets--; done.set(w.id, { ...d }); said = ''; buzz('good'); S.glint(); list(); }) as HTMLButtonElement;
    const fresh = () => { const changed = !!old && (old.line !== d.line || old.seal !== d.seal), broke = changed && !sheets; shut.disabled = d.line < 0 || !d.seal || broke; for (const [i, b] of [...paper.querySelectorAll('button')].entries()) b.classList.toggle('now', i === d.line); for (const b of tray.querySelectorAll('button')) b.classList.toggle('now', b.dataset.id === d.seal); spot.innerHTML = d.seal ? THING[d.seal] : ''; count.textContent = old ? broke ? 'No paper left for changes.' : changed ? 'This uses a spare sheet.' : `Spare sheets: ${sheets}` : `Spare sheets: ${sheets}`; };
    const spot = el('span', 'dspot'), count = el('p', 'dsay'); top.append(button('rib', 'Back', () => { said = ''; list(); }), count, ...(old && !w.must ? [button('rib', 'Take it away', () => { if (!sheets) { count.textContent = 'No paper left for another letter.'; return; } sheets--; done.delete(w.id); said = ''; list(); })] : []), shut);
    who.append(face(w.id)); paper.append(el('h3', '', w.name)); w.lines(f).forEach((l, i) => paper.append(button('dline', l, () => { d.line = d.line === i ? -1 : i; fresh(); }))); paper.append(spot);
    const taken = (id: string) => folk.find(q => q !== w && done.get(q.id)?.seal === id);
    for (const t of THINGS28) { const b = button('dthing', '', () => { const by = taken(t.id); note.textContent = `${t.name}. ${t.note}` + (by ? ` It closes the letter to ${by.name}.` : ''); if (!by) d.seal = d.seal === t.id ? '' : t.id; fresh(); }) as HTMLButtonElement; b.dataset.id = t.id; b.setAttribute('aria-label', t.name); b.innerHTML = THING[t.id]; b.classList.toggle('gone', !!taken(t.id)); tray.append(b); }
    mid.append(who, paper); box.replaceChildren(top, mid, note, tray); fresh();
  };
  list(); box.className = 'on';
});
/** One face, large, with a few lines beside it. */
export const picture = async (id: string, name: string, lines: string[]) => {
  const box = $('desk'), pic = el('div', 'dbig'), right = el('div', 'dtale'); pic.append(face(id)); right.append(el('h3', '', name)); box.className = 'on far'; box.replaceChildren(pic, right); S.leaf();
  for (const t of lines) { right.append(el('p', '', t)); await new Promise<void>(r => { const born = performance.now(); box.onclick = () => { if (performance.now() - born > 260) r(); }; }); }
  box.onclick = null; box.className = '';
};
/** Each letter arrives somewhere. Resolves when the last one has been read. */
export const arrivals = async (sent: { who: Who28; n: number }[], f: F) => {
  const box = $('desk'); box.className = 'on far'; for (const { who, n } of sent) {
    const text = ARRIVES[who.id](f)[n], pic = el('div', 'dbig'), right = el('div', 'dtale'); pic.append(face(who.id)); right.append(el('h3', '', who.name), el('small', '', who.where)); box.replaceChildren(pic, right); S.leaf(); if (n > 1) buzz('good');
    for (const [i, line] of [...text, ['Is not coming.', 'Is coming, but will stay beside the door.', 'Is coming, and will speak.'][n]].entries()) { const p = el('p', i === text.length ? 'dend' : '', line); right.append(p); if (i === text.length && n > 1) S.glint(); await new Promise<void>(r => { const born = performance.now(); box.onclick = () => { if (performance.now() - born > 260) r(); }; }); }
  }
  box.onclick = null; box.className = '';
};
