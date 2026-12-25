// Who somebody is, seen before a word is spoken: a name above the head of whoever is close by, with what they do under it.
import { INK } from './pen';
/** What the speaker does, in few words. */
export const ROLE: Record<string, string> = { Bozena: 'the cook', Marta: 'a mother of three', 'Old Lukas': 'fought at the Long Ford', Bruno: 'the seal-cutter', Ivka: 'waiting for a child', Stefan: 'a soldier from the citadel', Nela: 'looks after the sick', Oskar: 'has a big voice', Mila: 'the laundress', Janek: 'the stable boy', Jakub: 'throws snowballs', 'Captain Havel': 'gives the orders here', Kazimir: 'the heir', 'Baba Orsha': 'the midwife', Marek: 'a servant', 'Old Luka': 'a servant', Petr: 'a young soldier', Hana: 'the miller\u2019s daughter', Ondra: 'the carter', Stana: 'sweeps the graves', Zorka: 'a bride', Danek: 'her groom', Bohdan: 'an old farmer', Lidka: 'eight years old', Agata: 'carried the water', Ignat: 'lives in the rock', 'The Collector': 'burns the letters', 'Sergeant Goran': 'guards the bridge', 'Steward Vuk': 'runs the great house', Vesna: 'lives by the well', 'Old Radim': 'a fisherman' };
const WHO: Record<string, string> = { marta: 'Marta', lukas: 'Old Lukas', bruno: 'Bruno', ivka: 'Ivka', stefan: 'Stefan', nela: 'Nela', oskar: 'Oskar', baker: 'The baker', picket: 'A soldier', jakub: 'Jakub', sewer: 'A soldier with a needle', havel: 'Captain Havel', serg: 'A sergeant', bozena: 'Bozena', boz: 'Bozena', janek: 'Janek', orsha: 'Baba Orsha', kaz: 'Kazimir', kazd: 'Kazimir', vuk: 'Steward Vuk', hana: 'Hana', ondra: 'Ondra', bartos: 'The miller', miller: 'The miller', stana: 'Stana', woman: 'Vesna', elder: 'Old Radim', guard: 'Sergeant Goran', petr: 'Petr', zorka: 'Zorka', danek: 'Danek', pedlar: 'The pedlar', miro: 'The postmaster', bohdan: 'Bohdan', lidka: 'Lidka', agata: 'Agata', ignat: 'Ignat', rider: 'The Collector' };
/** Tur keeps his name to himself until he is asked for it. */
export const called = (n: string, f: Record<string, number>) => n === 'tur' ? (f.named ? 'Tur' : 'The hooded man') : n === 'kaz' && f.here ? (f.kaz ? 'Kazimir' : 'A man at the wall') : n === 'jakub' ? (f.jakub ? 'Jakub' : 'A young soldier') : n === 'mila' ? (f.mila ? 'Mila' : 'A laundress') : WHO[n];
/** Kazimir was the heir on the first night. Nineteen years later he commands the citadel. */
export const roleOf = (who: string, f: Record<string, number>) => who === 'Kazimir' && f.here ? 'the commander' : ROLE[who] ?? '';
/** Somebody on the screen: x and y are the top of the head, d is how far away Sava stands. */
export type Head = { n: string; x: number; y: number; d: number };
const FAR = 175, shown = new Map<string, number>();
/** Draws the names of everybody who is close. The nearest comes first, and a name that would cover another one waits its turn. */
export function plates(c: CanvasRenderingContext2D, U: number, W: number, heads: Head[], flags: Record<string, number>, dt: number) {
  const taken: [number, number, number, number][] = [], seen = new Set<string>(); c.save(); c.setTransform(U, 0, 0, U, 0, 0); c.textAlign = 'center'; c.lineJoin = 'round';
  for (const h of heads.filter(q => q.d < FAR && called(q.n, flags)).sort((a, b) => a.d - b.d)) {
    const name = called(h.n, flags), role = roleOf(name, flags); c.font = '25px Ku'; let w = c.measureText(name).width; c.font = '18px Ku'; if (role) w = Math.max(w, c.measureText(role).width); const x = Math.max(w / 2 + 12, Math.min(W - w / 2 - 12, h.x)), y = Math.max(role ? 48 : 30, h.y - 12), r: [number, number, number, number] = [x - w / 2 - 8, y - (role ? 44 : 26), x + w / 2 + 8, y + 6];
    if (taken.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])) continue; taken.push(r); seen.add(h.n); const k = Math.min(1, (shown.get(h.n) ?? 0) + dt * 6); shown.set(h.n, k); const lift = (1 - k) * 8; c.globalAlpha = k;
    const put = (t: string, px: number, col: string, yy: number) => { c.font = `${px}px Ku`; c.strokeStyle = INK; c.lineWidth = 5; c.strokeText(t, x, yy + lift); c.fillStyle = col; c.fillText(t, x, yy + lift); };
    put(name, 25, '#f7ecd2', role ? y - 20 : y); if (role) put(role, 18, '#f6cf62', y);
  }
  for (const n of shown.keys()) if (!seen.has(n)) shown.delete(n); c.restore();
}
