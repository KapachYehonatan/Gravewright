// The board behind the cart. Five by five, four in a row wins, and one black stone is still to come.
import { S, buzz } from './sound'; const $ = (i: string) => document.getElementById(i)!;
const BLACK = ['10', '11', '12', '34'], WHITE = ['21', '22', '23', '32']; export const WIN = '13', MARK = '40';
const svg = (inner: string, n: number) => `<svg viewBox="0 0 100 100" width="${n}" height="${n}">${inner}</svg>`, grid = [0, 1, 2, 3, 4].map(i => `M${10 + i * 20} 10V90M10 ${10 + i * 20}H90`).join('');
/** Izen puts down the last black stone. 1 the winning place, 2 the marked one, 3 any other. */
export function board(): Promise<number> {
  const box = $('board'); let at = ''; return new Promise(done => {
    const draw = () => {
      const cells = document.createElement('div'); cells.className = 'cells'; cells.innerHTML = svg(`<path d="${grid}" stroke="#1f1613" stroke-width="1.4" fill="none"/>`, 100);
      for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const k = `${i}${j}`, b = document.createElement('button'), taken = BLACK.includes(k) ? 'black' : WHITE.includes(k) ? 'white' : ''; b.className = taken || (at === k ? 'black new' : ''); b.dataset.at = k; b.disabled = !!taken; b.setAttribute('aria-label', taken ? `${taken} stone` : `Column ${i + 1}, row ${j + 1}`); b.onclick = () => { at = at === k ? '' : k; if (at) S.ui(); buzz('tap'); draw(); }; cells.append(b); }
      const side = document.createElement('div'), go = document.createElement('button'); side.className = 'side'; side.innerHTML = svg(`<path d="M2 6L96 2L98 95L5 98Z" fill="#efe3c6" stroke="#1f1613" stroke-width="2"/><g transform="translate(9 9) scale(.82)"><path d="${grid}" stroke="#4a3b35" stroke-width="1.8" fill="none"/><path d="M83 3L97 17M97 3L83 17" stroke="#bd3a2c" stroke-width="5" stroke-linecap="round"/></g>`, 100); go.textContent = 'Place'; go.className = 'red'; go.disabled = !at; go.onclick = () => { buzz('good'); box.classList.remove('on'); done(at === WIN ? 1 : at === MARK ? 2 : 3); }; side.append(go); box.replaceChildren(cells, side); };
    draw(); box.classList.add('on');
  });
}
