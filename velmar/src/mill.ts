// The mill at night. Moonlight, one stove, and a stone that has not stopped turning for forty years.
import { Night, Look } from './night'; import { Walker } from './walker'; import type { View } from './view'; import { Pt, shape, line } from './pen'; import land from './mill.json';
const LOOKS: Look[] = [
  { id: 'miller', x: 700, y: 656, r: 84, label: 'Talk', name: '', text: '' }, { id: 'hana', x: 306, y: 566, r: 84, label: 'Talk', name: '', text: '' }, { id: 'ondra', x: 1010, y: 588, r: 80, label: 'Talk', name: '', text: '' },
  { id: 'prints', x: 214, y: 690, r: 58, label: 'Look', name: '', text: '' }, { id: 'thread', x: 262, y: 868, r: 66, label: 'Look', name: '', text: '' }, { id: 'splinter', x: 470, y: 652, r: 74, label: 'Look', name: '', text: '' }, { id: 'tally', x: 910, y: 506, r: 60, label: 'Look', name: '', text: '' }, { id: 'apron', x: 772, y: 466, r: 60, label: 'Look', name: '', text: '' }, { id: 'mitten', x: 1100, y: 546, r: 56, label: 'Look', name: '', text: '' },
  { id: 'out', x: 660, y: 912, r: 60, label: 'Go out', name: '', text: '' }, { id: 'tur', x: 830, y: 846, r: 66, label: 'Talk', name: 'Bidaro', text: '' },
  { id: 'seals', x: 1140, y: 800, r: 62, label: 'Look', name: 'More sacks', text: 'All of them carry the seal of the great house, in red wax. These two have not been opened.' } ];
export class Mill extends Night {
  day = true; dir = 'm'; floor = 'm_ground'; looks = LOOKS; /** How fast the stone turns. It stops for good if the miller stops it. */ speed = 1; private want = 1; private turn = 0; private veil = document.createElement('canvas'); /** 0 night, 1 morning. */ dawn = 0; rise = 0;
  constructor(v: View) { super(v, land); this.folk = [['bartos', 700, 610, -1], ['hana', 306, 520, 1], ['ondra', 1010, 546, -1], ['tur', 830, 800, -1]]; this.people(); this.watch = []; this.title = false; this.flags = { out: 1 }; this.px = 660; this.py = 880; this.flakes = []; }
  protected names() { return ['mhd']; }
  protected walk() { return new Walker(this.img.mhd); }
  free(x: number, y: number) { const [a, b, c, d] = this.D.solid.length ? land.room : [0, 0, 0, 0]; if (x < a + 16 || x > c - 16 || y < b + 12 || y > d - 10) return false; for (const [p, q, r, s] of this.D.solid) if (x > p - 13 && x < r + 13 && y > q - 5 && y < s + 9) return false; for (const o of this.objs) if (/^(bartos|hana|ondra|tur)$/.test(o.n) && Math.hypot(x - o.x, (y - o.y) * 1.6) < 26) return false; return true; }
  /** Move somebody. Away from the room is far to the left. */
  post(n: string, x: number, y: number) { const o = this.who(n); o.x = x; o.y = y; this.objs.sort((p, q) => p.y - q.y); }
  still() { this.want = 0; }
  update(dt: number) { super.update(dt); this.speed += (this.want - this.speed) * Math.min(1, dt * .7); this.turn += dt * 1.5 * this.speed; this.dawn += (this.rise - this.dawn) * Math.min(1, dt * .8); if (this.prints.length > 90) this.prints.shift(); }
  draw() {
    super.draw(); const { v } = this, c = v.c, U = v.U, X = this.cx - v.W / 2, Y = this.cy - 270, w = v.cv.width, h = v.cv.height; c.setTransform(U, 0, 0, U, 0, 0); c.translate(-X, -Y);
    const behind = this.py < 622 && this.px > 330 && this.px < 590; if (!behind) { // grooves on the upper stone, seen at a slant
      const x = 460, y = 520; for (let i = 0; i < 9; i++) { const a = this.turn + i * .698, b = a + .35, p: Pt[] = [[x + Math.cos(a) * 20, y + Math.sin(a) * 6], [x + Math.cos((a + b) / 2) * 56, y + Math.sin((a + b) / 2) * 16], [x + Math.cos(b) * 91, y + Math.sin(b) * 25]]; if (Math.sin(a) < -.5) continue; line(p, 2.6, .2, .2, '#8d867c'); } if (this.speed > .3) line([[x, y - 58], [x + 1.4 * Math.sin(this.t * 30), y - 30], [x, y - 2]], 4.4, .1, .4, '#efe3c4'); }
    for (const [dx, hh, col] of [[-13, 26, '#bf3423'], [12, 24, '#bf3423'], [0, 36, '#e8812f'], [-5, 20, '#f6cf62'], [6, 17, '#f6cf62']] as [number, number, string][]) { const fx = 1110 + dx, k = 1 + .14 * Math.sin(this.t * 9 + dx), q = Math.sin(this.t * 6 + dx) * 3; shape([[fx - 8, 503], [fx - 7, 503 - hh * .5], [fx + q, 503 - hh * k, 1], [fx + 7, 503 - hh * .5], [fx + 8, 503]], col, 1.2); }
    // the dark is one flat colour with sharp edges, cut away where there is light
    const q = this.veil; if (q.width !== w || q.height !== h) { q.width = w; q.height = h; } const g = q.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'copy'; g.fillStyle = `rgba(24,18,58,${.6 * (1 - this.dawn)})`; g.fillRect(0, 0, w, h); g.setTransform(U, 0, 0, U, -X * U, -Y * U); g.globalCompositeOperation = 'destination-out';
    const hole = (x: number, y: number, rx: number, ry: number, a: number) => { g.fillStyle = `rgba(0,0,0,${a})`; g.beginPath(); for (let i = 0; i < 30; i++) { const b = i / 30 * 6.283, r = 1 + (i % 2 ? .03 : -.025) + .01 * Math.sin(this.t * 6 + i + x); g.lineTo(x + Math.cos(b) * rx * r, y + Math.sin(b) * ry * r); } g.closePath(); g.fill(); };
    for (const [x, y, a, b] of [[1050, 510, 250, 190], [300, 520, 170, 150], [this.px, this.py - 30, 130, 104]]) { hole(x, y, a * 1.3, b * 1.3, .5); hole(x, y, a, b, 1); } g.fillStyle = 'rgba(0,0,0,.75)'; g.beginPath(); g.moveTo(600, 420); g.lineTo(720, 420); g.lineTo(800, 590); g.lineTo(640, 590); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(660, 240, 64, 0, 7); g.fill();
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(q, 0, 0);
    if (this.dawn > .02) { c.setTransform(U, 0, 0, U, 0, 0); c.translate(-X, -Y); c.globalAlpha = Math.min(1, this.dawn); c.fillStyle = '#f2b45a'; for (const [x, y] of [[598, 178], [663, 178], [598, 243], [663, 243]]) { c.save(); c.beginPath(); c.arc(660, 240, 61, 0, 7); c.clip(); c.fillRect(x, y, 59, 59); c.restore(); } c.globalAlpha = 1; }
  }
}
