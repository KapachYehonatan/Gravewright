// What Izen and Bidaro carry into battle: weapons, chosen abilities and the satchel.
import type { Valley } from './valley'; import { S } from './sound';
export type Hero = 'Izen' | 'Bidaro'; export type Arm = 'spear' | 'reap' | 'axe' | 'toll'; export type Item = 'bread' | 'brandy' | 'salt' | Find; /** Small things that the creatures of the road leave behind. Each one is gone once it has been used. */ export type Find = 'loaf' | 'straw' | 'splinter' | 'button' | 'water';
export const FINDS: Find[] = ['straw', 'splinter', 'button', 'water', 'loaf'];
export type Kit = { arm: Record<Hero, Arm>; pick: Record<Hero, string[]> };
export const fresh = (): Kit => ({ arm: { Izen: 'spear', Bidaro: 'axe' }, pick: { Izen: ['sweep', 'seal', 'horns'], Bidaro: ['ram', 'stand', 'fell'] } });
/** The first ability always comes from the weapon and costs nothing, so nobody can run dry. */
export const ARMS: Record<Arm, { name: string; icon: string; text: string; from: string }> = {
  spear: { name: 'Longroad', icon: 'spear', from: '', text: 'The weapon you started with. It does not change your abilities.' },
  reap: { name: 'The brother\u2019s scythe', icon: 'reap', from: '', text: 'It adds one more star to every blow. All of Izen\u2019s attacks become quick, and do a little more damage.' },
  axe: { name: 'The woodcutter\u2019s axe', icon: 'axe', from: '', text: 'The weapon you started with. It does not change your abilities.' },
  toll: { name: 'The post bell', icon: 'toll', from: '', text: 'Every blow has just one star. All of Bidaro\u2019s attacks become heavy, and do a fifth more damage.' } };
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
/** Whether everything has been chosen: a weapon and three abilities for each. Otherwise, what is missing. */
export function lacks(k: Kit, who: Hero[] = ['Izen', 'Bidaro'], full = 3) { for (const h of who) { if (!k.arm[h]) return `${h} needs a weapon.`; const n = full - k.pick[h].length; if (n > 0) return `${h} needs ${n} more ${n > 1 ? 'abilities' : 'ability'}.`; } return ''; }
export const copy = (k: Kit): Kit => ({ arm: { ...k.arm }, pick: { Izen: [...k.pick.Izen], Bidaro: [...k.pick.Bidaro] } });
/** One press equips, the next one removes. Returns what to tell the player if there was no room. */
export function press<T>(l: T[], x: T, max: number, full: string) { const i = l.indexOf(x); if (i >= 0) { l.splice(i, 1); return ''; } if (l.length >= max) return full; l.push(x); return ''; }
export const FULL = (h: string) => `${h} already has 3 abilities. Press one of them to remove it.`;
/** The second page of the cloak: weapon, three abilities each, and what is in the satchel. `k` is a draft: nothing counts until it is locked. */
export function pack(L: Valley, k: Kit, tell: (id: string) => string, mark: (id: string, a: Arm) => string, changed: () => void) {
  const say = (t: string) => { $('kitt').textContent = t; }, again = (t: string) => { pack(L, k, tell, mark, changed); changed(); say(t); };
  $('kith').replaceChildren(...(['Izen', 'Bidaro'] as Hero[]).filter(h => h === 'Izen' || L.flags.tur).map(h => { const r = document.createElement('div'), n = document.createElement('b'), p = k.pick[h]; n.textContent = h; r.append(n);
    for (const a of arms(L, h)) { const on = a === k.arm[h], b = button(ARMS[a].icon, on ? 'equipped' : 'equip', 'arm' + (on ? ' in' : ''), () => { S.ui(); k.arm[h] = on ? '' as Arm : a; again(`${ARMS[a].name}. ${ARMS[a].text}`); }); b.setAttribute('aria-pressed', String(on)); r.append(b); }
    r.append(document.createElement('i')); for (const id of learned(L, h)) { const [icon, name] = WHERE[id], on = p.includes(id), bt = button(icon, name, on ? 'in' : '', () => { const no = press(p, id, 3, FULL(h)); if (no) S.ui(); else S.glint(); again(no || `${name}. ${tell(id)}`); }), g = document.createElement('u'); g.innerHTML = mark(id, k.arm[h]); bt.append(g); bt.setAttribute('aria-pressed', String(on)); r.append(bt); } return r; }));
  const r = document.createElement('div'), n = document.createElement('b'); r.className = 'wide'; n.textContent = 'Satchel'; r.append(n, ...satchel(L).map(i => { const find = FINDS.includes(i as Find); return button(ITEMS[i].icon, `${ITEMS[i].name} \u00d7${find ? L.finds[i as Find] : ITEMS[i].n}`, '', () => { S.ui(); say(`${ITEMS[i].name}. ${ITEMS[i].text} ${find ? 'You can use it only once.' : 'It comes back after every battle.'}`); }); })); $('kith').append(r);
  say(choice(L) ? 'Pick 1 weapon and 3 abilities for each hero.' : 'People in the valley can teach you more abilities.');
}
