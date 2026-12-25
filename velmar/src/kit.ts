// What Izen and Bidaro carry into battle: weapons, chosen abilities and the satchel.
import type { Valley } from './valley'; import { S } from './sound';
export type Hero = 'Izen' | 'Bidaro'; export type Arm = 'spear' | 'reap' | 'axe' | 'toll'; export type Item = 'bread' | 'brandy' | 'salt' | Find; /** Small things that the creatures of the road leave behind. Each one is gone once it has been used. */ export type Find = 'loaf' | 'straw' | 'splinter' | 'button' | 'water';
export const FINDS: Find[] = ['straw', 'splinter', 'button', 'water', 'loaf'];
export type Kit = { arm: Record<Hero, Arm>; pick: Record<Hero, string[]> };
export const fresh = (): Kit => ({ arm: { Izen: 'spear', Bidaro: 'axe' }, pick: { Izen: ['sweep', 'seal', 'horns'], Bidaro: ['ram', 'stand', 'fell'] } });
/** The first ability always comes from the weapon and costs nothing, so nobody can run dry. */
export const ARMS: Record<Arm, { name: string; icon: string; text: string; from: string }> = {
  spear: { name: 'Longroad', icon: 'spear', from: '', text: 'The weapon you started with. It does not change your abilities.' },
  reap: { name: 'The brother\u2019s scythe', icon: 'reap', from: '', text: 'It adds one more star to every blow, close behind the last one. All of Izen\u2019s attacks become quick, and do a little more damage.' },
  axe: { name: 'The woodcutter\u2019s axe', icon: 'axe', from: '', text: 'The weapon you started with. It does not change your abilities.' },
  toll: { name: 'The post bell', icon: 'toll', from: '', text: 'Every blow has just one slow star. All of Bidaro\u2019s attacks become heavy, and do a fifth more damage.' } };
export const ITEMS: Record<Item, { name: string; icon: string; n: number; text: string }> = {
  bread: { name: 'Honey bread', icon: 'bread', n: 2, text: 'Izen or Bidaro eats it, and gets 45 health back.' },
  brandy: { name: 'Widow\u2019s Plum', icon: 'brandy', n: 1, text: 'Izen or Bidaro drinks it, and gets 3 points to spend on abilities.' },
  salt: { name: 'Grave salt', icon: 'salt', n: 1, text: 'Throw it at the enemy. The enemy\u2019s next attack does half damage, and has no false starts.' },
  straw: { name: 'Twisted straw', icon: 'straw', n: 1, text: 'Throw it under the enemy\u2019s feet. The enemy slips, and is off balance.' },
  splinter: { name: 'Red splinter', icon: 'splinter', n: 1, text: 'Rub it along the blade. Your next ability this turn does a third more damage.' },
  button: { name: 'Soldier\u2019s button', icon: 'button', n: 1, text: 'Let it flash in the light. The enemy\u2019s next attack has no false starts, and one blow less.' },
  water: { name: 'Clean water', icon: 'water', n: 1, text: 'Everybody on your side drinks, and gets 35 health back.' },
  loaf: { name: 'Rimkus\u2019s loaf', icon: 'bread', n: 1, text: 'Morta baked it for her son. Izen or Bidaro eats it, and gets all health back.' } };
export const WHERE: Record<string, [string, string]> = { dance: ['dance', 'Dance'], reply: ['reply', 'Reply'], knock: ['knock', 'Knock'], sweep: ['sweep', 'Sweep'], seal: ['letter', 'Seal'], horns: ['horns', 'Horns'], ram: ['ram', 'Shoulder'], stand: ['stand', 'Stand fast'], fell: ['fell', 'Fell'], cover: ['cover', 'Cover'], claw: ['claw', 'Claw'] };
/** Everything learned follows from what happened, so there is nothing else to remember. */
export const learned = (L: Valley, h: Hero): string[] => { const f = L.flags; return h === 'Izen' ? ['sweep', 'seal', 'horns', ...(f.ring ? ['dance'] : []), ...(f.reply ? ['reply'] : []), ...(L.clear === 'rest' ? ['knock'] : [])] : ['ram', 'stand', 'fell', ...(f.asleep ? ['cover'] : []), ...(L.clear === 'won' ? ['claw'] : [])]; };
export const arms = (L: Valley, h: Hero): Arm[] => h === 'Izen' ? ['spear', ...(L.flags.scythe ? ['reap' as Arm] : [])] : ['axe', ...(L.flags.bell ? ['toll' as Arm] : [])];
export const satchel = (L: Valley): Item[] => ['bread', ...(L.flags.brandy ? ['brandy' as Item] : []), ...(L.flags.salt ? ['salt' as Item] : []), ...FINDS.filter(i => (L.finds[i] ?? 0) > 0)]; /** How many of each there are. */ export const stock = (L: Valley): Partial<Record<Item, number>> => Object.fromEntries(FINDS.map(i => [i, L.finds[i] ?? 0]));
/** True once there is something to choose between. */
export const choice = (L: Valley) => (['Izen', 'Bidaro'] as Hero[]).some(h => learned(L, h).length > 3 || arms(L, h).length > 1);
/** Mends a kit from an old save, or one that names something this road never taught. */
export function mend(L: Valley, k?: Partial<Kit>): Kit { const o = fresh(); for (const h of ['Izen', 'Bidaro'] as Hero[]) { const a = k?.arm?.[h]; if (a && arms(L, h).includes(a)) o.arm[h] = a; const all = learned(L, h), p = (k?.pick?.[h] ?? []).filter((q, i, z) => all.includes(q) && z.indexOf(q) === i); o.pick[h] = [...p, ...all.filter(q => !p.includes(q))].slice(0, 3); } return o; }
const $ = (i: string) => document.getElementById(i)!;
const button = (icon: string, name: string, cls: string, f: () => void) => { const b = document.createElement('button'); b.className = cls; b.innerHTML = `<img src="a/i_${icon}.svg" alt="" draggable="false"><span>${name}</span>`; b.onclick = f; return b; };
/** The second page of the cloak: weapon, three abilities each, and what is in the satchel. */
export function pack(L: Valley, tell: (id: string) => string, mark: (id: string, a: Arm) => string, saved: () => void) {
  const say = (t: string) => { $('kitt').textContent = t; }, again = () => { pack(L, tell, mark, saved); saved(); };
  $('kith').replaceChildren(...(['Izen', 'Bidaro'] as Hero[]).filter(h => h === 'Izen' || L.flags.tur).map(h => { const r = document.createElement('div'), n = document.createElement('b'), p = L.kit.pick[h]; n.textContent = h; r.append(n);
    for (const a of arms(L, h)) r.append(button(ARMS[a].icon, a === L.kit.arm[h] ? 'in hand' : 'carry', 'arm' + (a === L.kit.arm[h] ? ' in' : ''), () => { S.ui(); const was = L.kit.arm[h]; L.kit.arm[h] = a; if (was !== a) again(); say(`${ARMS[a].name}. ${ARMS[a].text}`); }));
    r.append(document.createElement('i')); for (const id of learned(L, h)) { const [icon, name] = WHERE[id], on = p.includes(id), bt = button(icon, name, on ? 'in' : '', () => { if (on) { S.ui(); return say(`${name}. ${tell(id)}`); } S.glint(); const out = p.shift()!; p.push(id); again(); say(`${name} takes the place of ${WHERE[out][1]}. ${tell(id)}`); }), g = document.createElement('u'); g.innerHTML = mark(id, L.kit.arm[h]); bt.append(g); r.append(bt); } return r; }));
  const r = document.createElement('div'), n = document.createElement('b'); r.className = 'wide'; n.textContent = 'Satchel'; r.append(n, ...satchel(L).map(i => { const find = FINDS.includes(i as Find); return button(ITEMS[i].icon, `${ITEMS[i].name} \u00d7${find ? L.finds[i as Find] : ITEMS[i].n}`, 'in', () => { S.ui(); say(`${ITEMS[i].name}. ${ITEMS[i].text} ${find ? 'You found this on the road. Once you use it, it is gone.' : 'You get back what you used before the next battle.'}`); }); })); $('kith').append(r);
  say(choice(L) ? 'Each of you takes a weapon and three abilities. Tap a faded one to take it along.' : 'What you both take into battle. People in the valley can teach you more.');
}
