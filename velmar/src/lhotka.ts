// Lhotka, in a false spring: eight doors along a wet road. People stand in front of their houses and wait for a bag to be opened.
import { Night, Look } from './night'; import { Pt, line, dot, lozenge, nib } from './pen'; import type { View } from './view'; import { Walker } from './walker'; import land from './lhotka.json';
type F = Record<string, number>; const look = (id: string, x: number, y: number, r: number, label: string): Look => ({ id, x, y, r, label, name: '', text: '' });
export class Lhotka extends Night {
  day = true; soot = '#7d8f52'; dir = 'lh'; floor = 'f_ground'; from = land.from as Record<string, string>; looks: Look[] = []; /** How far the evening has come. */ dusk = 0; falling = false; private bees = Array.from({ length: 9 }, (_, i) => i * 1.7);
  constructor(v: View, public f: F) { super(v, land); this.watch = []; this.title = false; this.flags = { out: 1 }; this.settle(); this.px = 110; this.py = 800; }
  protected names() { return ['mhd', 'turh', 'ludmila', 'simon', 'hynek', 'alois', 'rosa', 'katka', 'beta', 'dora', 'anna', 'vojta']; }
  protected walk() { return new Walker(this.img.mhd); }
  settle() {
    const f = this.f, near = !!f.l19_pear; this.folk = [['turh', 200, 850, 1], ['ludmila', 424, 690, -1], ['simon', 700, 694, 1], ['hynek', 1262, 682, 1], ['alois', 1770, 672, -1], ['rosa', 2072, 676, 1], ['katka', 2292, 706, -1], ['beta', near ? 742 : 600, near ? 1120 : 1146, 1], ['dora', near ? 838 : 1050, near ? 1120 : 1146, -1], ['anna', 1890, 1160, -1], ['vojta', f.vojta ? 1950 : 2150, f.vojta ? 1164 : 1156, -1]]; this.people();
    this.looks = [...this.folk.map(([n, x, y]) => look(n === 'turh' ? 'turl' : n, x, y + 10, 56, 'Talk')), look('shrine', 980, 884, 60, 'Look'), look('back', 34, 780, 56, 'Go back'), look('on', 2350, 790, 60, 'Look'), look('pond', 1290, 960, 60, 'Look'), look('nest', 1640, 640, 46, 'Look')];
  }
  put(x: number, y: number, flip = 1) { this.px = x; this.py = y; this.cx = x; this.cy = y; this.near = null; this.walker.back = false; this.walker.flip = flip; }
  free(x: number, y: number) { if (x < 24 || x > 2372 || y < 470 || y > 1184) return false; for (const [a, b, c, d] of this.D.solid) if (x > a - 9 && x < c + 9 && y > b - 3 && y < d + 7) return false; for (const [a, b, r] of this.D.round) if (Math.hypot(x - a, (y - b) * 1.5) < r + 8) return false; for (const o of this.objs) if (o.f !== undefined && Math.hypot(x - o.x, (y - o.y) * 1.6) < 21) return false; return true; }
  update(dt: number) { super.update(dt); if (this.falling) this.dusk = Math.min(1, this.dusk + dt * .16); }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270, t = this.t; c.setTransform(U, 0, 0, U, -X * U, -Y * U);
    // smoke from every chimney but one: nobody has lit a fire at the inn
    for (const [x, y] of [[400, 398], [740, 374], [1712, 372], [2164, 416], [502, 872], [1058, 872], [2030, 892]] as Pt[]) for (let i = 0; i < 4; i++) { const k = (t * .13 + i / 4 + x * .01) % 1, r = 4 + k * 12; dot(x + k * 34 + Math.sin(k * 5 + x) * 5, y - k * 74, r + 1.6, '#2b1d1a'); dot(x + k * 34 + Math.sin(k * 5 + x) * 5, y - k * 74, r, k > .6 ? '#fdeed0' : '#f3dcc0'); }
    // the first bees, too early as well
    for (const b of this.bees) { const x = 300 + Math.sin(t * .9 + b * 3) * 78 + Math.sin(t * 3.1 + b) * 14, y = 622 + Math.cos(t * 1.3 + b * 2) * 26; dot(x, y, 3.2, '#2b1d1a'); dot(x, y, 2, '#efb23e'); const w = Math.sin(t * 40 + b) * 2; line([[x, y - 2], [x - 4, y - 6 - w]], 1.4, 0, .4, '#fbf0d3'); line([[x, y - 2], [x + 4, y - 6 + w]], 1.4, 0, .4, '#fbf0d3'); }
    // rings on the pond, and water that runs off the road
    for (let i = 0; i < 3; i++) { const k = (t * .28 + i / 3) % 1, x = 1350 + i * 46, y = 926 + (i % 2) * 14; nib(Array.from({ length: 13 }, (_, j) => [x + Math.cos(j / 12 * 6.283) * k * 26, y + Math.sin(j / 12 * 6.283) * k * 8] as Pt), 2 * (1 - k) + .3, 0, 0, '#d8ecea'); }
    const s = .5 + .5 * Math.sin(t * 6); lozenge(980, 764, 3 + s, 0, '#fbe39a', '#efb23e');
    if (this.dusk > 0) { c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = this.dusk; c.fillStyle = '#7f78b8'; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.restore(); }
  }
}
