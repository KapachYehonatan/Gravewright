// The embroidered hem of Sava's cloak. One motif is awake each turn, in the order they were sewn.
export type Motif = { id: string; name: string; text: string; twice: string; col: string; half: string[] };
const m = (id: string, name: string, col: string, text: string, twice: string, half: string): Motif => ({ id, name, col, text, twice, half: half.split('/') });
/** Each pattern is half a cross-stitch chart. It is mirrored on its last column, as folk patterns are. */
export const MOTIFS: Record<string, Motif> = Object.fromEntries([
  m('wolf', 'The wolf', '#8e2233', 'Hits 30% harder if your last turn also drew blood.', 'Hits 60% harder if your last turn also drew blood.', '.#...../.##..../.###..#/.######/.######/.##.###/..#####/..#####/...##.#/....###/.....##'),
  m('wheat', 'The wheat', '#a86a12', 'An ability that costs points gives 1 back.', 'An ability that costs points gives 2 back.', '......#/.....##/...#..#/...##.#/....###/.#...##/.##...#/..##..#/...####/.....##/......#'),
  m('river', 'The river', '#1f6a74', 'Seals and staggers last 1 turn longer.', 'Seals and staggers last 2 turns longer.', '...#.../..###../.##.##./##...##/......./...#.../..###../.##.##./##...##/......#/.......'),
  m('thorn', 'The thorn', '#3f5f35', 'Until your next turn, every parry wounds the enemy for 18.', 'Until your next turn, every parry wounds the enemy for 36.', '......#/.....##/.#....#/..#..##/...####/.#....#/..#...#/...#.##/....###/......#/.....##'),
  m('sun', 'The sun', '#c2452a', 'A perfect press is worth much more.', 'A perfect press is worth twice as much.', '......#/.#....#/..#..../...####/...#.../##.#..#/...#.../...####/..#..../.#....#/......#'),
  m('hare', 'The hare', '#5a3524', 'Repeating an ability makes it 25% stronger, not weaker.', 'Repeating an ability makes it 50% stronger, not weaker.', '..##.../..##.../..##.../..##.../...####/..#####/..#.###/..#####/..####./...####/....###'),
  m('owl', 'The owl', '#4b3a78', 'Until your next turn, parrying is easier.', 'Until your next turn, parrying is much easier.', '.#...../.##.###/.######/.#..###/.#.#.##/.#..##./.#####./.######/.##.#.#/..#####/...#.#.'),
  m('cradle', 'The cradle', '#bf3423', 'Sava and Tur each heal 10 when it wakes.', 'Sava and Tur each heal 20 when it wakes.', '......./#....../##...../.######/.#.#.##/.##.#.#/.#.#.##/.######/..#####/.#...../..#####'),
  m('antler', 'The antler', '#4a3a24', 'Heavy abilities hit 30% harder.', 'Heavy abilities hit 60% harder.', '#...#../#.#.#../###.#.#/..###.#/...#.##/...####/....###/.....##/......#/.....##/....###'),
  m('straw', 'The extra man', '#35477a', 'A careless press counts as a good one.', 'A careless press counts as good, and a good one as perfect.', '...####/...####/.....##/#######/#######/.....##/....###/....###/....#.#/....#../...##..'),
  m('ribbon', 'The ribbon', '#bf3423', 'Sava and Tur each gain 1 point when it wakes.', 'Sava and Tur each gain 2 points when it wakes.', '.###.../#####../##.###./##..###/.##.###/..#####/....###/...###./..###../.###.../###....'),
  m('jug', 'The jug', '#a8472a', 'Until your next turn, you both take a quarter less harm.', 'Until your next turn, you both take half as much harm.', '..#####/....###/....###/...####/.######/#.#####/#.#####/.######/..#####/...####/..#####')].map(q => [q.id, q]));
export const cells = (id: string) => { const q = MOTIFS[id], out: [number, number][] = []; q?.half.forEach((r, y) => { for (let x = 0; x < 7; x++) if (r[x] === '#') { out.push([x, y]); if (x < 6) out.push([12 - x, y]); } }); return out; };
/** A square of linen with the motif stitched on it, or a chalk mark where nothing is sewn yet. */
export const patch = (id: string) => { const q = MOTIFS[id]; let s = '<svg viewBox="0 0 17 17" aria-hidden="true"><rect x=".5" y=".5" width="16" height="16" fill="#f3e3b8" stroke="#1f1613" stroke-width=".7"/>'; if (q) s += `<path fill="${q.col}" d="${cells(id).map(([x, y]) => `M${x + 2.08} ${y + 3.08}h.86v.86h-.86z`).join('')}"/>`; else s += '<path d="M8.5 5.5 11.5 8.5 8.5 11.5 5.5 8.5Z" fill="none" stroke="#b79f74" stroke-width=".5" stroke-dasharray="1 .6"/>'; return s + '</svg>'; };
/** What is awake on a given turn. An empty place lends its strength to the next motif. */
export const awake = (hem: string[], turn: number) => { const n = hem.length, i = turn % n; return { id: hem[i], twice: !!hem[i] && turn > 0 && !hem[(i + n - 1) % n] }; };
