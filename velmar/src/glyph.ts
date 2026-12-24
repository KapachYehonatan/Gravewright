// One sign for each type of ability. The same sign shows how an enemy stands: use an ability that carries it.
// Shape, colour and picture all differ, so nobody has to rely on colour alone.
export type Sort = 'quick' | 'heavy' | 'wile'; export type Stance = 'idle' | 'brace' | 'reach' | 'off';
const K = 'stroke="#1f1613" stroke-width="2.6" stroke-linejoin="round"';
const G: Record<Sort, string> = {
  quick: `<path d="M16 1.5 31 28.5H1Z" fill="#7fd0cf" ${K}/><path d="M16 9 19.4 20 16 25.5 12.6 20Z" fill="#1f1613"/>`,
  heavy: `<path d="M3 3H29V29H3Z" fill="#e0543a" ${K}/><path d="M8 8H24V15.5H18.4V25H13.6V15.5H8Z" fill="#1f1613"/>`,
  wile: `<circle cx="16" cy="16" r="14" fill="#f6cf62" ${K}/><path d="M16 16.5C16 14 19.4 13.6 19.8 16.6 20.2 20.4 14.6 21.6 12.4 18.2 9.8 13.6 14 8.6 18.6 9.6 23 10.6 25 15 23.8 19" fill="none" stroke="#1f1613" stroke-width="2.7" stroke-linecap="round"/>` };
export const sign = (s: Sort, no = false) => `<svg class="sg" viewBox="0 0 32 32" aria-hidden="true">${G[s]}${no ? '<path d="M4 28 28 4" stroke="#1f1613" stroke-width="8"/><path d="M4 28 28 4" stroke="#f7ecd2" stroke-width="3.6"/>' : ''}</svg>`;
export const SORT: Record<Sort, string> = { quick: 'Quick', heavy: 'Heavy', wile: 'Cunning' };
/** Which type an enemy is open to, by how it stands. */
export const FITS: Record<Stance, Sort | null> = { idle: null, reach: 'quick', off: 'heavy', brace: 'wile' };
export const STAND: Record<Stance, string> = { idle: 'Watching', reach: 'Reaching', off: 'Off balance', brace: 'Braced' };
