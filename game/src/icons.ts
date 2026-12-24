// Ability icons, drawn as filled shapes on a 48 unit grid.
const I: Record<string, string> = {
  strike: '<path d="M8 7l3-3 20 21-3 3z"/><path d="M27 29l5-5c5 2 9 7 10 17-10 0-15-4-17-9z"/>',
  salt: '<path d="M14 10h20l-3 7H17z"/><path d="M17 19h14c5 6 7 10 7 15 0 6-6 9-14 9s-14-3-14-9c0-5 2-9 7-15z"/><path d="M20 28l4-4 4 4-4 4zM17 36l3-3 3 3-3 3zM27 36l3-3 3 3-3 3z" fill="#1a0c0a"/>',
  earth: '<path d="M4 38c4-9 10-13 17-9 4-7 13-8 17 0 3 1 5 5 6 9z"/><path d="M12 22L9 9l8 9zM24 19V4l5 13zM36 21l5-11 1 14z"/>',
  rites: '<path d="M21 3h6v9h9v6h-9v13h-6V18h-9v-6h9z"/><path d="M8 34c10-4 22-4 32 0l3 9H5z"/>',
  ember: '<path d="M25 4c2 9 12 13 12 25 0 9-6 15-13 15S11 38 11 30c0-6 3-9 6-13 0 4 1 6 3 7 0-8 1-14 5-20z"/><path d="M24 27c3 4 5 6 5 10 0 3-2 5-5 5s-5-2-5-5c0-4 3-6 5-10z" fill="#1a0c0a"/>',
  wick: '<path d="M18 22h12v22H18z"/><path d="M24 3c2 5 6 7 6 11a6 6 0 0 1-12 0c0-4 4-6 6-11z"/><path d="M8 40c-3-8 0-13 4-17-1 6 2 8 1 17zM40 40c3-8 0-13-4-17 1 6-2 8-1 17z"/>',
  vigil: '<path d="M7 24c0-11 8-19 17-19s17 8 17 19H35c0-7-5-13-11-13s-11 6-11 13z"/><path d="M24 16c2 5 6 7 6 11a6 6 0 0 1-12 0c0-4 4-6 6-11z"/><path d="M6 28c6 1 10 4 12 8h12c2-4 6-7 12-8-1 9-7 15-18 15S7 37 6 28z"/>',
  nine: '<path d="M22 20h4v24h-4zM12 26h4v18h-4zM32 26h4v18h-4zM4 32h3v12H4zM41 32h3v12h-3z"/><path d="M24 5c1 4 4 6 4 9a4 4 0 0 1-8 0c0-3 3-5 4-9zM14 12c1 4 4 5 4 8a4 4 0 0 1-8 0c0-3 3-4 4-8zM34 12c1 4 4 5 4 8a4 4 0 0 1-8 0c0-3 3-4 4-8z"/>',
};
export const icon = (id: string) => `<svg viewBox="0 0 48 48" aria-hidden="true">${I[id]}</svg>`;
