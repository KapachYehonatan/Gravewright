// The corridor in front of Irati's door. Guests come from both ends, and Izen has to meet them before they reach it.
import { Night } from './night'; import { at, lozenge, shape } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './attic.json'; import { S, buzz } from './sound'; import { GUESTS24 } from './talk24';
const PACE = 44, MEET = 58, ENDS = 470;
export type Come = { id: string; x: number; from: -1 | 1; wait: number; off: boolean; tried: number[] };
export class Attic extends Night {
  day = true; soot = '#7a4526'; dir = 'at'; floor = 'f_ground'; from = land.from as Record<string, string>; looks = []; guests: Come[] = []; private step23 = 0;
  /** Izen stands in front of somebody. */ onGuest: (g: Come) => void = () => {}; /** Somebody has reached the door. */ onDoor: (g: Come) => void = () => {};
  constructor(v: View, public f: Record<string, number>) { super(v, land); this.watch = []; this.flakes = []; this.title = false; this.flags = { out: 1 }; this.folk = []; this.people(); this.px = land.DOOR; this.py = 372; }
  protected names() { return ['a_open', 'mhd', 'isil', 'vuk', ...GUESTS24.map(g => g.id)]; }
  protected walk() { return new Walker(this.img.mhd); }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.near = null; if (this.walker) { this.walker.back = false; this.walker.flip = flip; } this.lens(1); }
  /** Somebody sets out from one end of the corridor. `late`: seconds before they can be seen. */
  send(id: string, late = 0) { const from = GUESTS24.find(g => g.id === id)!.from; this.guests.push({ id, from, x: land.DOOR + from * (ENDS + late * PACE), wait: 0, off: false, tried: [] }); this.stand(); }
  private stand() { this.folk = this.folk.filter(q => q[0] === 'isil' || q[0] === 'vuk'); this.people(); for (const g of this.guests) this.objs.push({ n: g.id, x: g.x, y: 392, f: -g.from, a: 1 }); }
  last() { this.guests = []; this.folk = [['isil', land.DOOR + 96, 392, -1], ['vuk', land.DOOR + 164, 380, -1]]; this.people(); }
  /** The door stands open, and the whole corridor can see in. */
  open() { this.objs.push({ n: 'a_open', x: land.DOOR, y: 300, a: 1 }); this.objs.sort((a, b) => a.y - b.y); S.leaf(); buzz('right'); this.put(land.DOOR - 84, 372); this.face(land.DOOR); }
  /** The houses have come up the stairs. */
  all() { for (const [n, x, y, f] of [['garazi', -168, 376, 1], ['ander', -232, 390, 1], ['nekane', 236, 390, -1], ['oihan', 300, 376, -1]] as [string, number, number, number][]) this.objs.push({ n, x: land.DOOR + x, y, f, a: 1 }); this.objs.sort((a, b) => a.y - b.y); }
  free(x: number, y: number) { return x > 40 && x < land.W - 40 && y > 318 && y < 560; }
  private lens(k: number) { const w = this.v.W / 2, x = Math.max(w, Math.min(land.W - w, this.px)); this.cx += (x - this.cx) * k; this.cy = 352; }
  update(dt: number) {
    super.update(dt); this.prints.length = 0; this.lens(1 - Math.exp(-dt * 4)); if (this.talking || this.frozen) return; this.step23 += dt;
    for (const g of this.guests) { const o = this.objs.find(q => q.n === g.id); if (!o) continue; if (g.off) { g.x += g.from * PACE * 2.6 * dt; o.f = g.from; } else { g.wait -= dt; if (g.wait <= 0 && Math.hypot(g.x - this.px, (392 - this.py) * .8) < MEET) { this.joy = [0, 0]; this.face(g.x); this.onGuest(g); return; } g.x -= g.from * PACE * dt; o.f = -g.from; if ((g.x - land.DOOR) * g.from < 34) { g.x = land.DOOR + g.from * ENDS; g.wait = 0; this.onDoor(g); return; } } o.x = g.x; o.y = 392 - Math.abs(Math.sin(this.step23 * 6 + g.from)) * 2.4; }
    const gone = this.guests.filter(g => g.off && Math.abs(g.x - land.DOOR) > ENDS + 240); if (gone.length) { this.guests = this.guests.filter(g => !gone.includes(g)); this.stand(); }
  }
  /** A step closer to the door, past Izen's arm. */
  nudge(g: Come) { g.x -= g.from * 34; g.wait = 1.1; S.rap(); buzz('wrong'); }
  leave(g: Come) { g.off = true; S.glint(); buzz('right'); }
  get waiting() { return this.guests.some(g => !g.off); }
  draw() { // whoever is still out of sight is announced at the edge of the page
    super.draw(); const { v } = this, c = v.c, U = v.U; if (this.talking || this.frozen) return; c.setTransform(U, 0, 0, U, 0, 0); for (const g of this.guests) { const x = g.x - this.cx + v.W / 2; if (g.off || (x > 20 && x < v.W - 20) || Math.abs(g.x - land.DOOR) > ENDS + 40) continue; const q = x < 20 ? -1 : 1, X = q < 0 ? 40 : v.W - 40, k = 1 + .08 * Math.sin(this.t * 6); at(X, 270, 0, () => { lozenge(0, 0, 19, 0, '#f6cf62', '#f6cf62'); shape([[q * -5, -8, 1], [q * 7, 0, 1], [q * -5, 8, 1]], '#8e2233', 2); }, k); }
  }
}
