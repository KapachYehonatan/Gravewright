// For playtests only: start from any quest, fight or part of the story. Built when TEST is true (see build.mjs), and absent from the final game.
// Every jump plays on a save of its own, so the real one is never touched.
import type { Valley } from './valley'; import type { Foe } from './fight'; import { TRUTHS } from './truths'; import { fresh } from './kit';
/** `at`: where Sava stands. `run`: what starts at once. `cards`: the tips that are shown again, because this part introduces them. */
export type Jump = { id: string; group: 'Story' | 'Side quests' | 'Battles'; name: string; note: string; far: number; at: [number, number]; run?: 'night' | 'marsh' | 'arrive' | 'crag' | 'city' | 'hill' | 'bridge' | Foe; flags?: Record<string, number>; without?: string[]; cards?: string[]; fresh?: boolean };
/** Everything up to the night on the ice. */
const NIGHT2: Record<string, number> = { city: 1, bread0: 1, bread: 2, mila: 1, oskar: 1, bruno: 1, wool: 1, b_marta: 1, b_lukas: 1, b_bruno: 1, b_ivka: 1, b_stefan: 1, b_nela: 1, b_oskar: 1, seal: 1, shirts: 1, basket: 1, eve: 1, code0: 1, code: 1, hill: 2, jakub: 1, boots: 1, ladders: 1, sacks: 1, board: 1, heard: 1, kaz: 1, noon: 1, hung: 1, hn: 3, hw: 1, hb: 2, tide: 1 };
export const JUMPS: Jump[] = [
  { id: 'journal', group: 'Story', name: 'The journal and the map', note: 'Halfway through, with much still open', far: 3, at: [900, 1700], flags: { rasked: 1, rtold: 1, masked: 1, mail: 1, smet: 1, hall0: 1, list: 1, mill0: 1 }, cards: ['journal', 'map'] },
  { id: 'night', group: 'Story', name: 'The night of the feast', note: 'The very beginning, as Milena', far: 0, at: [716, 2030], run: 'night', cards: ['star', 'light', 'stir', 'walk', 'act', 'book'] },
  { id: 'arrival', group: 'Story', name: 'Into the valley', note: 'Sava\u2019s first steps', far: 0, at: [716, 2030], run: 'arrive', cards: ['walk', 'book', 'journal', 'map', 'cloak'] },
  { id: 'bridge', group: 'Story', name: 'The guarded bridge', note: 'Three ways across', far: 0, at: [1090, 1640] },
  { id: 'purple-field', group: 'Story', name: 'The purple field', note: 'You meet Tur', far: 1, at: [1890, 1772] },
  { id: 'gate', group: 'Story', name: 'The locked gate', note: 'Inside the great house', far: 3, at: [2000, 476] },
  { id: 'walled-field', group: 'Story', name: 'The Walled Field', note: 'Rubbing the old stones', far: 4, at: [2100, 600], cards: ['rub'] },
  { id: 'stone', group: 'Story', name: 'The stone by the oak', note: 'What to do with the letter', far: 5, at: [1064, 294], cards: ['antlers', 'lull'] },
  { id: 'crag', group: 'Story', name: 'The climb down the rock', note: 'The first snow, and the end of chapter one', far: 7, at: [1000, 292], run: 'crag', cards: ['climb', 'slide', 'far', 'seize'] },
  { id: 'city', group: 'Story', name: 'The river city', note: 'Chapter two: four loaves for seven people', far: 8, at: [716, 2030], run: 'city', cards: ['chalk', 'seal'] },
  { id: 'seal', group: 'Story', name: 'The seal', note: 'Whose ring closed the letters?', far: 8, at: [716, 2030], run: 'city', flags: { city: 1, bread0: 1, bread: 2, mila: 1, oskar: 1, bruno: 1, wool: 1, b_marta: 1, b_lukas: 1, b_bruno: 1, b_ivka: 1, b_stefan: 1, b_nela: 1, b_oskar: 1 }, cards: ['seal'] },
  { id: 'lanterns', group: 'Story', name: 'What the washing says', note: 'Learn to read a line of washing, by lantern light', far: 8, at: [716, 2030], run: 'city', flags: { city: 1, bread0: 1, bread: 2, mila: 1, oskar: 1, bruno: 1, wool: 1, b_marta: 1, b_lukas: 1, b_bruno: 1, b_ivka: 1, b_stefan: 1, b_nela: 1, b_oskar: 1, seal: 1, shirts: 1, basket: 1, eve: 1 }, cards: ['washing', 'lift'] },
  { id: 'hill', group: 'Story', name: 'Up to the citadel', note: 'Past the soldiers, behind a basket', far: 8, at: [716, 2030], run: 'hill', flags: { city: 1, bread0: 1, bread: 2, mila: 1, oskar: 1, bruno: 1, wool: 1, b_marta: 1, b_lukas: 1, b_bruno: 1, b_ivka: 1, b_stefan: 1, b_nela: 1, b_oskar: 1, seal: 1, shirts: 1, basket: 1, eve: 1, code0: 1, code: 1 }, cards: ['lift'] },
  { id: 'under-the-ice', group: 'Story', name: 'Under the ice', note: 'Find out who is knocking, and why', far: 8, at: [716, 2030], run: 'city', flags: NIGHT2, cards: ['ice', 'knocks', 'answer'] },
  { id: 'bridge-at-noon', group: 'Story', name: 'Noon on the bridge', note: 'Carry their words, and let some of them fall', far: 8, at: [716, 2030], run: 'bridge', flags: { ...NIGHT2, v_lukas: 1, v_stefan: 1, v_oskar: 1, v_picket: 1, bell0: 1, knock0: 1, ferry: 2, accuse: 2, noon1: 1 }, cards: ['river'] },
  { id: 'marsh', group: 'Story', name: 'The One Who Calls', note: 'Voices in the mist. Which of them should you answer?', far: 8, at: [716, 2030], run: 'marsh', flags: { ...NIGHT2, v_lukas: 1, v_stefan: 1, v_oskar: 1, v_picket: 1, bell0: 1, knock0: 1, ferry: 2, accuse: 2, noon1: 1, round: 6, truce: 3, cap: 1, sleeve: 1 }, cards: ['voices'], fresh: true },
  { id: 'ring', group: 'Side quests', name: 'The Borrowed Ring', note: 'A bride has lost her ring', far: 1, at: [590, 1636], cards: ['carve'] },
  { id: 'wedding', group: 'Side quests', name: 'The wedding', note: 'Two dances', far: 3, at: [590, 1636], flags: { ring: 1 }, without: ['feast'], cards: ['dance', 'mirror'] },
  { id: 'friday-letter', group: 'Side quests', name: 'A Letter for No One', note: 'An old man waits for the post', far: 1, at: [1006, 1874] },
  { id: 'scarecrow', group: 'Side quests', name: 'The Extra Man', note: 'A scarecrow who wants to be a soldier', far: 2, at: [330, 1946], cards: ['echo', 'order'] },
  { id: 'noon', group: 'Side quests', name: 'Where It Is Always Noon', note: 'Lady Midday is thirsty', far: 2, at: [636, 904], cards: ['shadow', 'water'] },
  { id: 'falls', group: 'Side quests', name: 'The Hall under the Falls', note: 'Lanterns and broken pictures', far: 3, at: [1420, 1076], cards: ['shade', 'candles', 'gloom'] },
  { id: 'mill', group: 'Side quests', name: 'The mystery at the mill', note: 'Three people, and all of them lie', far: 3, at: [1840, 1524], cards: ['weigh'] },
  { id: 'fight-unburied', group: 'Battles', name: 'The Unburied', note: 'With every truth from the valley', far: 2, at: [2010, 1866], run: 'lord', cards: ['turns', 'strike', 'parry', 'stances', 'next', 'wary', 'answer', 'wise', 'repeat', 'hem', 'satchel'] },
  { id: 'fight-extra-man', group: 'Battles', name: 'The Extra Man', note: 'He copies your attacks', far: 2, at: [330, 1946], run: 'straw', flags: { smet: 1 }, cards: ['echo', 'order'] },
  { id: 'fight-midday', group: 'Battles', name: 'Lady Midday', note: 'Three bodies, one shadow', far: 2, at: [360, 950], run: 'noon', flags: { jug: 1 }, cards: ['shadow', 'water'] },
  { id: 'fight-host', group: 'Battles', name: 'The Last Host', note: 'Five candles in the dark', far: 3, at: [1420, 1076], run: 'host', flags: { hall0: 1, s0: 1, s1: 1, s2: 1 }, cards: ['candles', 'gloom'] },
  { id: 'fight-giant', group: 'Battles', name: 'The Unnamed', note: 'The giant at the end of the chapter', far: 6, at: [1064, 294], run: 'giant', cards: ['antlers', 'lull'] },
  { id: 'fight-collector', group: 'Battles', name: 'The Collector', note: 'He shoots from far away', far: 7, at: [1000, 292], run: 'rider', flags: { crag: 3, bag_elka: 1, bag_tomas: 1 }, cards: ['far', 'seize'] },
  { id: 'fight-ferryman', group: 'Battles', name: 'The Ferryman', note: 'On ice that can break, knowing the truth', far: 8, at: [716, 2030], run: 'ferry', flags: { ...NIGHT2, v_lukas: 1, v_stefan: 1, v_oskar: 1, bell0: 1, knock0: 1 }, cards: ['ice', 'knocks'] } ];
/** What the main story has left behind by the time it reaches each part. */
const ROAD: Record<string, number>[] = [{ words: 0, told: 1, looked: 1 }, { met: 1, open: 1, petr: 3 }, { tur: 1, named: 1, asked: 1 }, { asleep: 1 }, { house: 1, song: 1, given: 1, stones: 1, ring: 1, feast: 1, masked: 1, mail: 1, post: 1, reply: 1, bell: 1, brandy: 1 }, { field0: 1, gap: 1, field: 1, vera0: 1, vera: 1 }, { lost: 1, letter: 2 }, { giant: 2 }, { crag: 3, bag_elka: 1, bag_tomas: 1, bag_wit: 1, rider: 2, mercy: 2 }];
const SEEN = [[], [], ['Behind the Falls', 'The Horned Glade', 'The Mill'], ['The Unburied Field', 'The Ribbon Oak', 'Red Terrace'], ['The Closed Gate'], ['The Walled Field'], [], [], []];
/** Sets the valley as it would be for somebody who had played up to here. */
export function prepare(L: Valley, j: Jump) {
  L.flags = Object.assign({}, ...ROAD.slice(0, j.far + 1), j.flags); for (const k of j.without ?? []) delete L.flags[k]; L.seen = new Set(SEEN.slice(0, j.far + 1).flat()); L.clear = j.far > 2 ? 'rest' : ''; L.truths = new Set(j.far > 1 ? Object.keys(TRUTHS) : []); L.found = new Set(j.far > 1 ? ['l1', 'l2', 'l4'] : []);
  L.motifs = new Set(['wolf', 'wheat', ...(j.far > 1 ? ['river', 'sun', 'hare'] : []), ...(j.far > 2 ? ['thorn', 'owl'] : [])]); L.hem = j.far > 3 ? ['wolf', 'river', 'thorn', 'wheat', 'owl'] : j.far > 2 ? ['wolf', 'river', 'thorn', 'wheat'] : j.far > 1 ? ['wolf', 'river', 'wheat'] : ['wolf', 'wheat', '']; L.kit = fresh(); [L.px, L.py] = j.at; L.trod.clear(); if (j.far) L.retrace(); L.gained = false; L.near = null;
}
const $ = (i: string) => document.getElementById(i)!;
/** The list. `last` is the jump that was played before, which can be carried on. Resolves to a jump, 'last', or null when closed. */
export const choose = (last: string) => new Promise<Jump | 'last' | null>(ok => {
  const e = $('jump'), done = (x: Jump | 'last' | null) => { e.classList.remove('on'); ok(x); }, box = $('jumps'), was = JUMPS.find(j => j.id === last); box.replaceChildren();
  const add = (name: string, note: string, f: () => void, cls = '') => { const b = document.createElement('button'), s = document.createElement('small'); b.textContent = name; s.textContent = note; b.append(s); b.className = cls; b.onclick = f; return b; }; if (was) { const d = document.createElement('div'); d.append(add('Carry on', `Where you stopped after \u201c${was.name}\u201d`, () => done('last'))); box.append(d); }
  const fresh = JUMPS.filter(j => j.fresh); for (const [g, all] of [['New in this version', fresh], ...(['Story', 'Side quests', 'Battles'] as const).map(g => [g, JUMPS.filter(j => j.group === g)] as const)] as [string, Jump[]][]) { if (!all.length) continue; const h = document.createElement('h3'), d = document.createElement('div'); h.textContent = g; d.append(...all.map(j => add(j.name, j.note, () => done(j), g[0] === 'N' ? 'new' : ''))); box.append(h, d); }
  $('jumpx').onclick = () => done(null); box.scrollTop = 0; e.classList.add('on'); });
