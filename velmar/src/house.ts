// The Dravic house by day, nineteen years after the prologue. The player has walked this garden before. Sava does not know that.
import { Night, Look } from './night'; import { Walker } from './walker'; import type { View } from './view'; import land from './house.json';
const LOOKS: Look[] = [
  { id: 'vuk', x: 620, y: 650, r: 84, label: 'Talk', name: '', text: '' }, { id: 'boz', x: 480, y: 1136, r: 116, label: 'Talk', name: '', text: '' }, { id: 'small', x: 1400, y: 610, r: 72, label: 'Look', name: 'A small door', text: 'Locked, and older than the wall around it. Somebody has oiled the hinges.' },
  { id: 'cot', x: 220, y: 1170, r: 64, label: 'Look', name: 'A servant\u2019s bed', text: 'Nobody sleeps here. The quilt has been washed so often that the pattern is nearly gone, and it is folded for somebody.' },
  { id: 'well', x: 1010, y: 1326, r: 66, label: 'Look', name: 'The well', text: 'A gentleman\u2019s glove is nailed to the post, stiff with old water. It must be a joke. I do not know whose.' },
  { id: 'roses', x: 1420, y: 1190, r: 76, label: 'Look', name: 'The rose bushes', text: 'Nineteen of them. The ground is too good for roses. No dog has ever dug here, and there are dogs.' },
  { id: 'statue', x: 1604, y: 1030, r: 62, label: 'Look', name: 'The first Dravic', text: 'Somebody has smoothed the broken places on his forehead with new plaster. Badly, and more than once.' } ];
export class House extends Night {
  day = true; dir = 'd'; looks = LOOKS;
  constructor(v: View) { super(v, land); this.folk = [['bozena', 470, 1130, 1], ['vuk', 620, 632, 1]]; this.people(); this.watch = []; this.title = false; this.flags = { out: 1 }; this.safe = [640, 1246]; this.px = 1200; this.py = 1420; }
  protected names() { return ['man', 'man1', 'man2', 'mhd']; }
  protected walk() { return new Walker(this.img.mhd); }
  /** The steward goes about his business. */
  leave() { this.who('vuk').x = -400; this.looks[0].x = -400; }
  /** The steward has called the soldiers in. */
  alarm() { const w = (x: number, y: number, x0: number, x1: number, f: number) => ({ n: 'man' as const, x, y, hy: y, x0, x1, f, wait: 0, sees: 0, hear: 0, gone: false }); this.watch = [w(1500, 992, 900, 1540, -1), w(940, 824, 900, 1590, 1)]; this.leave(); }
}
