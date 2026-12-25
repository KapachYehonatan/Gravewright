// A swarm of bees: it flies ahead of Izen, waits if nobody follows, and turns back if somebody comes too close.
import { Pt, at, line, shape, stamp } from './pen';
const N = 46;
export class Swarm {
  x: number; y: number; /** How far above the ground they fly. */ up = 74; /** Where they are going to settle: ground, and height above it. */ rest: [number, number, number] | null = null; /** They have arrived. */ home = false; upset = 0; private s = 0; private long: number[] = [0]; private t = 0; private was: Pt = [0, 0]; private tight = 0;
  constructor(private way: Pt[]) { [this.x, this.y] = way[0]; for (let i = 1; i < way.length; i++) this.long.push(this.long[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1])); }
  private on(s: number): Pt { let i = 1; while (i < this.way.length - 1 && this.long[i] < s) i++; const a = this.way[i - 1], b = this.way[i], k = Math.max(0, Math.min(1, (s - this.long[i - 1]) / (this.long[i] - this.long[i - 1]))); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
  /** True in the moment when Izen has come too close. */
  update(dt: number, px: number, py: number): boolean {
    this.t += dt; if (this.home) { this.tight = Math.min(1, this.tight + dt * .8); if (this.rest) { const k = 1 - Math.exp(-dt * 2.4); this.x += (this.rest[0] - this.x) * k; this.y += (this.rest[1] - this.y) * k; this.up += (this.rest[2] - this.up) * k; } return false; }
    const d = Math.hypot(this.x - px, (this.y - py) * 1.3), near = d < Math.hypot(this.x - this.was[0], (this.y - this.was[1]) * 1.3) - dt * 50; /* only somebody who walks up to them, not somebody they fly past */ this.was = [px, py]; let hit = false; if (this.upset > 0) { this.upset -= dt; this.s = Math.max(0, this.s - dt * 210); } else if (d < 58 && near && this.s > 70) { this.upset = 1; hit = true; } else if (d < 250) this.s += dt * (d < 110 ? 168 : 122);
    [this.x, this.y] = this.on(this.s); if (this.s >= this.long[this.long.length - 1]) { this.home = true; this.upset = 0; } return hit;
  }
  draw() {
    const t = this.t, home = this.home, wide = (this.upset > 0 ? 1.7 : 1) * (1 - this.tight * .5), cx = this.x, cy = this.y - this.up; if (!home) at(this.x, this.y, 0, () => stamp('swarm_shade', [-32, -8, 64, 16], () => line([[-28, 0], [0, 2], [28, 0]], 9, .4, .4, 'rgba(31,22,19,.22)')));
    for (let i = 0; i < N; i++) { const a = i * 2.4, r = Math.sqrt((i + .5) / N), q = t * (home ? .7 : 2.1) + i, up = Math.sin(t * 34 + i) > 0, w = up ? -6.5 : -4; at(cx + (Math.cos(a + q * .35) * r * 30 + Math.sin(q * 2.3) * 6) * wide, cy + (Math.sin(a + q * .35) * r * 24 + Math.cos(q * 2.9) * 5) * wide * (home ? 1.35 : 1), 0, () => stamp(up ? 'bee_a' : 'bee_b', [-9, -10, 18, 16], () => { line([[0, -2], [up ? -4 : -7, w - 1]], 3.4, .1, .1, '#fdf5e2'); line([[1, -2], [up ? 5 : 7, w - 1]], 3.4, .1, .1, '#fdf5e2'); shape([[-6, 0], [-3, -3.6], [3, -3.6], [6, 0], [3, 3.6], [-3, 3.6]], '#efa51e', 1.8, () => { line([[-1.6, -4], [-1.6, 4]], 2, 0, 0); line([[2.6, -4], [2.6, 4]], 2, 0, 0); }); })); }
  }
}
