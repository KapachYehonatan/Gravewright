import type { Line } from './data';
import { S } from './audio';
export const $ = (id: string) => document.getElementById(id)!;
export const el = (tag: string, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
export const show = (id: string, on: boolean) => $(id).classList.toggle('on', on);
/** Plays lines one at a time; a tap finishes the typing, the next tap moves on. */
export function say(lines: Line[]): Promise<void> {
  return new Promise(done => {
    let i = -1, shown = 0, full = '', timer = 0; const box = $('talk'); show('talk', true);
    const next = () => { if (shown < full.length) { shown = full.length; $('said').textContent = full; return; } if (++i >= lines.length) { clearInterval(timer); box.onclick = null; removeEventListener('keydown', key); show('talk', false); done(); return; } full = lines[i].text; shown = 0; $('who').textContent = lines[i].who ?? ''; box.classList.toggle('narr', !lines[i].who); };
    const key = (e: KeyboardEvent) => { if (!e.repeat && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); next(); } };
    timer = window.setInterval(() => { if (shown < full.length) { shown = Math.min(full.length, shown + 2); $('said').textContent = full.slice(0, shown); } }, 28);
    box.onclick = next; addEventListener('keydown', key); next();
  });
}
export function choose(opts: string[], prompt = ''): Promise<number> {
  return new Promise(done => { const c = $('choice'); c.replaceChildren(); if (prompt) c.append(el('p', '', prompt)); opts.forEach((o, i) => { const b = el('button', '', o); b.onclick = () => { S.ui(); show('choice', false); done(i); }; c.append(b); }); show('choice', true); (c.querySelector('button') as HTMLElement).focus({ preventScroll: true }); });
}
let tt = 0; export function toast(t: string, ms = 2600) { $('toast').textContent = t; show('toast', true); clearTimeout(tt); tt = window.setTimeout(() => show('toast', false), ms); }
