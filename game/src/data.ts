export type Line = { who?: string; text: string };
export type VowId = 'unbowed' | 'openhand' | 'embers' | 'narrow';
export const VOWS: Record<VowId, { name: string; cost: string; gift: string }> = {
  narrow: { name: 'Vow of the Narrow Gate', cost: 'Your parry window is a third shorter.', gift: 'Counterattacks deal double damage.' },
  unbowed: { name: 'Vow of the Unbowed', cost: 'You cannot dodge.', gift: 'Every parry heals 10% of your health.' },
  openhand: { name: 'Vow of the Open Hand', cost: 'Skills cost 1 more point.', gift: 'Your basic attack earns 3 points instead of 1.' },
  embers: { name: 'Vow of Embers', cost: 'Maximum health falls by a third.', gift: 'You deal 40% more damage.' },
};
export type Skill = { id: string; name: string; cost: number; text: string; power: number; hits: number; kind: 'melee' | 'cast' | 'heal' | 'ward'; beats?: [number, number][]; fx?: 'burn' | 'mark' | 'finish' };
export type HeroId = 'hero' | 'candle';
export const HEROES: Record<HeroId, { name: string; hp: number; skills: Skill[] }> = {
  hero: { name: 'Gravewright', hp: 130, skills: [
    { id: 'strike', name: 'Spade strike', cost: 0, power: 24, hits: 1, kind: 'melee', beats: [[.62, .14]], text: 'A plain blow. Earns action points.' },
    { id: 'salt', name: 'Grave salt', cost: 2, power: 26, hits: 1, kind: 'melee', beats: [[.40, .11]], fx: 'mark', text: 'Marks the target. It takes 35% more damage.' },
    { id: 'earth', name: 'Turned earth', cost: 3, power: 31, hits: 2, kind: 'melee', beats: [[.80, .18], [.36, .12]], text: 'Two heavy blows, two timings.' },
    { id: 'rites', name: 'Last rites', cost: 5, power: 105, hits: 1, kind: 'melee', beats: [[1.35, .11]], fx: 'finish', text: 'Doubled below a third of its health.' } ] },
  candle: { name: 'Tamsin Wick', hp: 95, skills: [
    { id: 'ember', name: 'Ember', cost: 0, power: 19, hits: 1, kind: 'cast', beats: [[.70, .30]], text: 'A thrown flame. Earns action points.' },
    { id: 'wick', name: 'Long burn', cost: 2, power: 22, hits: 1, kind: 'cast', beats: [[1.00, .50]], fx: 'burn', text: 'Sets the target alight for 3 turns.' },
    { id: 'vigil', name: 'Vigil', cost: 3, power: 48, hits: 1, kind: 'heal', text: 'Heals both of you, and raises the fallen.' },
    { id: 'nine', name: 'Nine candles', cost: 5, power: 38, hits: 3, kind: 'cast', beats: [[.75, .30], [.34, .22], [.80, .42]], text: 'Three waves of fire, three timings.' } ] },
};
// A swing, in seconds: wind-up, hold at the top, then the strike itself. A feint starts to fall, stops, and winds up again.
// Fair-play rule: a strike is never shorter than FAIR, so its start can always be seen and answered.
export type Swing = { a: 'atkA' | 'atkB'; w: number; h: number; s: number; dmg: number; feint?: number };
export const FAIR = .27;
export const swingTime = (q: Swing) => q.w + (q.feint ? q.feint + .22 : 0) + q.h + q.s;
export type Move = { name: string; swings: Swing[]; all?: boolean };
export type FoeId = 'mourner' | 'warden';
export const FOES: Record<FoeId, { name: string; hp: number; moves: Move[]; rage?: Move[] }> = {
  mourner: { name: 'Mourner', hp: 175, moves: [
    { name: 'One hand', swings: [{ a: 'atkA', w: .75, h: .12, s: .36, dmg: 18 }] },
    { name: 'Reach, and reach again', swings: [{ a: 'atkA', w: .7, h: .08, s: .34, dmg: 17 }, { a: 'atkA', w: .34, h: .0, s: .28, dmg: 17 }] },
    { name: 'Slow grief', swings: [{ a: 'atkA', w: .95, h: .75, s: .30, dmg: 27 }] },
    { name: 'The hand that stops', swings: [{ a: 'atkA', w: .55, h: .3, s: .32, feint: .24, dmg: 24 }] },
    { name: 'Snatch', swings: [{ a: 'atkA', w: .42, h: 0, s: .27, dmg: 15 }] } ] },
  warden: { name: 'The Antlered Warden', hp: 760, moves: [
    { name: 'Lid-breaker', swings: [{ a: 'atkA', w: .85, h: .5, s: .34, dmg: 34 }] },
    { name: 'Two for the road', swings: [{ a: 'atkB', w: .6, h: .02, s: .36, dmg: 20 }, { a: 'atkA', w: .42, h: .28, s: .30, dmg: 24 }] },
    { name: 'Harrow', all: true, swings: [{ a: 'atkB', w: 1.0, h: .12, s: .52, dmg: 24 }] },
    { name: 'Half a blow', swings: [{ a: 'atkA', w: .6, h: .42, s: .30, feint: .26, dmg: 30 }] } ],
    rage: [
    { name: 'Three nails', swings: [{ a: 'atkB', w: .42, h: 0, s: .28, dmg: 18 }, { a: 'atkB', w: .32, h: 0, s: .28, dmg: 18 }, { a: 'atkA', w: .5, h: .62, s: .27, dmg: 34 }] },
    { name: 'The long breath', swings: [{ a: 'atkA', w: .6, h: 1.25, s: .27, dmg: 42 }] },
    { name: 'Harrow the field', all: true, swings: [{ a: 'atkB', w: .5, h: .05, s: .48, dmg: 20 }, { a: 'atkB', w: .4, h: .36, s: .29, dmg: 24 }] },
    { name: 'Two lies and a blow', swings: [{ a: 'atkB', w: .4, h: .05, s: .30, feint: .2, dmg: 22 }, { a: 'atkA', w: .45, h: .18, s: .28, feint: .3, dmg: 34 }] } ] },
};
// Fraction of each attack animation: end of wind-up, moment of contact.
export const CONTACT: Record<string, [number, number]> = { 'mourner:atkA': [8.5 / 25, 18.5 / 25], 'warden:atkA': [9.5 / 26, 19.5 / 26], 'warden:atkB': [9.5 / 26, 19.5 / 26] };
const G = 'Gravewright', T = 'Tamsin Wick', D = 'Voice behind the shutter';
export const TALK: Record<string, Line[]> = {
  intro: [{ text: 'Amberweald, the ninth day of falling leaves.' }, { text: 'There is work here for someone who buries things twice.' }],
  door: [{ who: D, text: 'You are the gravewright? Stand where the lantern can see you. Good. You have a shadow.' }, { who: D, text: 'Nine nights ago the Saint of Leaves got up. Split her own slab and walked. The trees have not stopped shedding since, and our dead will not lie still.' }],
  doorWhat: [{ who: D, text: 'Past the bridge, past the stones. An arch with a tomb under it. Put the lid back on, whatever you hear.' }, { who: G, text: 'What would I hear?' }, { who: D, text: 'Forty crowns, gravewright. For not asking me that.' }],
  doorPay: [{ who: D, text: 'Forty crowns when the lid is shut. Ten more if you never tell me what was under it.' }],
  doorTip: [{ who: D, text: 'There is a mourner on the road. It reaches twice. People flinch from the first hand and die of the second.' }],
  doorAgain: [{ who: D, text: 'The lid, gravewright. Then the coin.' }],
  tam: [{ who: T, text: 'Mind the candles. I have lit them every dusk for eleven years, and since she left they burn sideways.' }, { who: T, text: 'Toward the stones. Always toward the stones. As if something there is breathing in.' }, { who: G, text: 'I am going that way.' }, { who: T, text: 'To fight a saint\u2019s guard with a shovel?' }, { who: G, text: 'It is a spade.' }, { who: T, text: 'Then I am certainly coming.' }],
  teach: [{ who: T, text: 'There. In the grass, not touching it.' }, { text: 'When it strikes, dodge is forgiving. Parry is tight, but earns an action point. Parry every blow of an attack and you strike back for free.' }],
  bridge: [{ text: 'You climb down to the water. Wedged between two stones is a bundle of coffin nails, wrapped in altar cloth.' }, { text: 'Every nail is bent the same way. Outward.' }],
  altar: [{ text: 'The leaves on this table have been swept aside recently. Beneath them, a line is cut in the stone.' }, { text: '\u201cWe closed the lid at noon. By evening she was still singing. We agreed not to have heard it.\u201d' }, { who: T, text: 'That is my order\u2019s hand. That is our script.' }],
  graves: [{ text: 'Eleven small headstones, all the same year. The last has no name, only a carved leaf.' }, { who: T, text: 'I always thought the saint had no children.' }],
  warden: [{ who: 'The Antlered Warden', text: 'I held the lid. A hundred years I held it, and I was told it was mercy.' }, { who: 'The Antlered Warden', text: 'No one will close it again.' }],
  after: [{ text: 'The Warden folds down among the leaves, and for a moment none are falling.' }, { text: 'The tomb is empty. The stone inside is worn smooth in the shape of two hands. From somewhere below it, faintly, a woman is singing.' }],
  seal: [{ text: 'You set your shoulder to the slab. It grinds home. The singing does not stop. It only gets quieter.' }, { who: T, text: 'Forty crowns. I hope it is heavy.' }, { text: 'Behind you, all at once, the leaves stop falling. It is much worse.' }],
  open: [{ text: 'You leave the slab where it fell and hold the lantern over the dark. There are stairs. They go down a long way.' }, { who: T, text: 'We are not being paid for this.' }, { who: G, text: 'No.' }, { text: 'Below, the singing stops, as if someone has turned to listen.' }],
};
// The player's melee animation: end of wind-up, moment of contact.
export const STRIKE: [number, number] = [7.5 / 23, 16.5 / 23];
