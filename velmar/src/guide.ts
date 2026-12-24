// Everything that explains the game: the opening tale, the cards that pause it, and the book that keeps them.
import { S } from '../../game/src/audio';
import { patch } from './hem';
const $ = (i: string) => document.getElementById(i)!, pause = (n: number) => new Promise(r => setTimeout(r, n));
const read = (k: string): string[] => { try { const d = JSON.parse(localStorage.getItem(k) ?? '[]'); return Array.isArray(d) ? d : []; } catch { return []; } }, keep = (k: string, v: Iterable<string>) => { try { localStorage.setItem(k, JSON.stringify([...v])); } catch { /* private window */ } };

// ---- small moving pictures
const icon = (n: string, at = '') => `<img src="a/i_${n}.svg" alt="" draggable="false" style="${at}">`;
const STAR = '<svg class="gstar" viewBox="-60 -60 120 120"><circle r="56" fill="#1f1613"/><circle r="56" fill="none" stroke="#f7ecd2" stroke-width="3"/><path d="M0-25 7-7 25 0 7 7 0 25-7 7-25 0-7-7Z" fill="#f7ecd2"/>' + [0, 90, 180, 270].map(a => `<g transform="rotate(${a})"><path d="M0-12 9 0 0 12-9 0Z" fill="#f6cf62" stroke="#1f1613" stroke-width="3"/></g>`).join('') + '</svg>';
const FOLK = '<g fill="#6f86ad" stroke="#1f1613" stroke-width="3" stroke-linejoin="round"><path d="M-11-34 11-34 17 0-17 0Z"/><circle cy="-44" r="10" fill="#f0d3ae"/><path d="M-11-46C-11-60 11-60 11-46 4-52-4-52-11-46Z" fill="#e6d3a0"/></g>';
const svg = (b: string, v = '0 0 200 150') => `<svg viewBox="${v}">${b}</svg>`;
const PIC = {
  walk: svg(`<circle cx="100" cy="78" r="50" fill="none" stroke="#1f1613" stroke-width="7"/><circle cx="100" cy="78" r="50" fill="none" stroke="#f7ecd2" stroke-width="3"/><g class="gnub"><circle cx="100" cy="78" r="20" fill="#bf3423" stroke="#1f1613" stroke-width="4"/><path d="M100 68 108 78 100 88 92 78Z" fill="#f6cf62"/></g>`),
  act: icon('talk', 'width:62%') , star: STAR,
  light: svg(`<rect x="-60" y="96" width="320" height="140" fill="#dbe2f1"/><path d="M-60 95Q60 90 110 97T260 95" fill="none" stroke="#1f1613" stroke-width="3"/><g class="gpool"><ellipse cx="86" cy="120" rx="46" ry="17" fill="#f6cf62" stroke="#1f1613" stroke-width="3"/><g transform="translate(24 122)"><path d="M-12-42 12-42 18 0-18 0Z" fill="#a83a34" stroke="#1f1613" stroke-width="3"/><circle cy="-52" r="10" fill="#f0d3ae" stroke="#1f1613" stroke-width="3"/><path d="M14-30 26-30 27-14 13-14Z" fill="#f6cf62" stroke="#1f1613" stroke-width="3"/></g></g><g transform="translate(168 122)">${FOLK}</g>`),
  stir: svg(`<g transform="translate(66 128) scale(1.5)">${FOLK}<path d="M-13-24Q0-36 15-24L15-12Q0-4-13-12Z" fill="#fbf3dc" stroke="#1f1613" stroke-width="2.4"/></g><g class="gfuss" stroke="#f6cf62" stroke-width="6" stroke-linecap="round"><path d="M96 74 112 64M100 92 120 92M96 110 112 120"/></g>`) + icon('hum', 'width:34%;right:6%;bottom:8%;position:absolute'),
  book: '<img src="a/book.svg" alt="" style="width:62%">', cloak: `<div class="grow">${['wolf', 'wheat', 'river'].map(patch).join('')}</div>`,
  turns: `<div class="gtwo"><span>${icon('thrust')}<b>free</b></span><span>${icon('sweep')}<b><u></u><u></u></b></span></div>`,
  parry: svg('<path class="garc" d="M30 20Q120 6 132 92" fill="none" stroke="#f7ecd2" stroke-width="9" stroke-linecap="round" pathLength="100"/><path class="gburst" d="M132 62 139 86 164 78 146 98 164 118 139 110 132 134 125 110 100 118 118 98 100 78 125 86Z" fill="#f6cf62" stroke="#1f1613" stroke-width="4"/>') + icon('parry', 'width:36%;left:4%;bottom:4%;position:absolute'),
  stance: svg([[32, 0, 'M-13-46Q0-34 14-46M13-40Q0-30-13-40', 'Braced'], [95, -7, 'M-10-48Q-26-52-34-40M-10-42Q-24-40-32-30', 'Reaching'], [164, 15, 'M-11-48-26-62M11-48 26-60', 'Off balance']].map(([x, a, arms, w]) => `<g transform="translate(${x} 116) rotate(${a})" stroke="#1f1613" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M-8-74-15-90M8-74 15-90M-12-83-20-84M12-83 20-84" fill="none" stroke-width="7"/><path d="M-8-74-15-90M8-74 15-90M-12-83-20-84M12-83 20-84" fill="none" stroke="#eadcb6"/><path d="M-12-54 12-54 20 0-20 0Z" fill="#8e2233"/><circle cy="-64" r="12" fill="#eadcb6"/><circle cx="-6" cy="-64" r="2" fill="#1f1613"/><circle cx="3" cy="-64" r="2" fill="#1f1613"/><path d="${arms}" fill="none" stroke-width="9"/><path d="${arms}" fill="none" stroke="#eadcb6" stroke-width="4.5"/></g><text x="${x}" y="140" text-anchor="middle" font-size="13" fill="#f7ecd2">${w}</text>`).join('')),
  repeat: icon('thrust', 'width:58%') + svg('<path d="M4 20Q40-14 76 20 40 54 4 20Z" fill="#f3e3b8" stroke="#1f1613" stroke-width="5"/><circle cx="40" cy="20" r="11" fill="#8e2233"/>', '0 -4 80 48').replace('<svg', '<svg style="width:34%;height:auto;position:absolute;right:10%;top:12%"'),
  speak: icon('talk', 'width:62%'), hem: `<div class="grow wake">${['wolf', 'wheat', 'river'].map(patch).join('')}</div>`,
  antlers: svg('<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#1f1613" stroke-width="17"><path d="M60 138Q48 92 62 52M56 92 30 72M100 138V30M100 84 124 62M140 138Q152 92 138 52M145 92 170 72"/></g><g stroke="#d4552f" stroke-width="9"><path d="M60 138Q48 92 62 52M56 92 30 72"/><path d="M100 138V30M100 84 124 62"/><path class="gsnap" d="M140 138Q152 92 138 52M145 92 170 72"/></g></g>'),
  lull: icon('hum', 'width:62%') };

// ---- lessons: one new thing each, shown once, kept in the book
export type Lesson = { title: string; text: string[]; pic: string };
export const LESSONS: Record<string, Lesson> = {
  star: { title: 'Pressing in time', pic: PIC.star, text: ['Four diamonds close in on a star. Press it at the moment they touch.', 'You will hum like this, and later you will strike like this.'] },
  walk: { title: 'Walking', pic: PIC.walk, text: ['Put your thumb anywhere on the screen, and drag to walk.', 'Drag a little to go slowly.'] },
  act: { title: 'People and things', pic: PIC.act, text: ['This button appears when there is somebody to talk to, or something to look at.', 'Only the things worth your time have one.'] },
  light: { title: 'Staying out of the light', pic: PIC.light, text: ['The yellow patch is all that a servant with a lantern can see.', 'If it touches you, you are taken back. Wait until he turns, then cross.'] },
  stir: { title: 'The child is waking', pic: PIC.stir, text: ['Cold, haste and bright windows wake it. If it cries, the servants come to look.', 'Stand still and press Hum to calm it.'] },
  book: { title: 'Your book', pic: PIC.book, text: ['Everyone you meet and everything you learn is written here, in a few words.', 'If a name means nothing to you, look it up. These cards are kept in it too.'] },
  cloak: { title: 'The hem of your cloak', pic: PIC.cloak, text: ['Embroidered motifs give you strength in battle. Tap your cloak to sew them on.', 'They wake one at a time, from left to right, so their order matters.'] },
  turns: { title: 'Your turn', pic: PIC.turns, text: ['Tap an ability to use it. Hold it to read what it does.', 'The strong ones cost points, shown as diamonds under each name. The free one earns a point back.'] },
  strike: { title: 'Striking in time', pic: PIC.star, text: ['Press each star just as the four diamonds touch it.', 'In time, the blow hits harder. If you never press, it misses.'] },
  parry: { title: 'Its turn', pic: PIC.parry, text: ['Watch its body. Press Parry just as the blow reaches you.', 'Parry every blow of an attack, and you strike back. Dodge is easier, but earns nothing.'] },
  stance: { title: 'How it stands', pic: PIC.stance, text: ['Braced: heavy blows are wasted. Reaching: quick blows hurt more.', 'Off balance: heavy blows hurt more. The word is under its name.'] },
  speak: { title: 'What you know', pic: PIC.speak, text: ['The dead ask questions. Press Speak and answer with something you learned in the valley.', 'The right truth weakens it. The wrong one makes it angry.'] },
  repeat: { title: 'It is watching you', pic: PIC.repeat, text: ['The eye marks the ability you used last. Use it again at once, and it does a third less.', 'Change your mind often.'] },
  hem: { title: 'What is awake', pic: PIC.hem, text: ['The largest patch in the corner is the motif that is awake this turn. The next two stand beside it.', 'Tap one to read it, and plan your turn around it.'] },
  satchel: { title: 'Your satchel', pic: icon('bag', 'width:62%'), text: ['The satchel is on the right, under your motifs. Take one thing out of it each turn. It does not end your turn.', 'It is packed again before every battle.'] },
  pack: { title: 'What you carry', pic: `<div class="gtwo"><span>${icon('spear')}</span><span>${icon('dance')}</span></div>`, text: ['Sava and Tur each take one weapon and three abilities into battle. Tap a faded one to swap it in.', 'A weapon changes the rhythm of every ability. You can change your mind whenever you are not fighting.'] },
  carve: { title: 'A steady hand', pic: svg('<path d="M10 90Q40 20 75 80T140 80 190 60" fill="none" stroke="#fbe6a8" stroke-width="20" stroke-linecap="round"/><path class="garc" d="M10 90Q40 20 75 80T140 80 190 60" fill="none" stroke="#1f1613" stroke-width="7" stroke-linecap="round" pathLength="100"/>'), text: ['Put your finger on the knife, and draw it along the line.', 'You can lift your finger and rest. The closer you stay to the line, the better the ring.'] },
  antlers: { title: 'It grows', pic: PIC.antlers, text: ['Each red antler on its back is one more blow when it attacks.', 'Perfect presses, clean parries and Shoulder break them off.'] },
  echo: { title: 'He copies you', pic: `<div class="gtwo"><span>${icon('sweep')}</span><span style="transform:scaleX(-1)">${icon('sweep')}</span></div>`, text: ['He strikes back with the attack you have just shown him, blow for blow, in the same rhythm.', 'Two stars for you are two blows from him. Show him something that you can parry.'] },
  order: { title: 'He is listening', pic: icon('order', 'width:62%'), text: ['You parried every blow, and he is off balance. Now he will take an order.', 'Three orders end the drill, and nobody has to be broken.'] },
  shadow: { title: 'Three bodies, one shadow', pic: svg('<g stroke="#1f1613" stroke-width="3" stroke-linejoin="round"><ellipse cx="108" cy="124" rx="32" ry="9" fill="#1f1613"/>' + [36, 100, 164].map(x => `<path d="M${x - 9} 62 ${x + 9} 62 ${x + 20} 118 ${x - 20} 118Z" fill="#fdf3da"/><path d="M${x - 13} 62Q${x} 22 ${x + 13} 62Z" fill="#efc04a"/><circle cx="${x}" cy="52" r="9" fill="#f2cf92"/>`).join('') + '</g>'), text: ['Only one of them is real, and only the real one has a shadow. Look at the ground before you strike.', 'When they attack, do not parry the false ones. They make no sound, and leave no trail.'] },
  water: { title: 'She is thirsty', pic: icon('offer', 'width:62%'), text: ['You can give her water instead of striking. Tap the one with the shadow.', 'She needs three sips, and the jug holds four.'] },
  lull: { title: 'It can hear you', pic: PIC.lull, text: ['Nothing new grows on it now, so it is quiet enough to listen. Hum to it.', 'Three songs, and it will sleep.'] } };
const SEEN = 'velmar1t', OFF = '*';
export const lessons = new Set<string>(read(SEEN));
/** True while a card or the book is open. The game stands still behind it. */
export const held = () => open > 0; let open = 0, line: Promise<void> = Promise.resolve();
/** Test scripts that play by the clock ask for a game without cards. */
const mute = location.hash === '#valley' || location.hash === '#notips'; export const wanted = (id: string) => !mute && !lessons.has(OFF) && !lessons.has(id);
/** Stops the game and explains one thing. Resolves at once if the player has seen it, or has skipped them all. */
export function teach(id: string): Promise<void> {
  if (!wanted(id)) return Promise.resolve(); lessons.add(id); keep(SEEN, lessons); open++; const q = LESSONS[id];
  return (line = line.then(() => new Promise<void>(done => {
    if (lessons.has(OFF)) { open--; done(); return; } S.glint(); $('teachp').innerHTML = q.pic; $('teachh').textContent = q.title; $('teacht').replaceChildren(...q.text.map(t => { const p = document.createElement('p'); p.textContent = t; return p; })); const e = $('teach'), born = performance.now(); e.classList.add('on'); ($('teachok') as HTMLElement).focus({ preventScroll: true });
    const shut = (all: boolean) => { if (performance.now() - born < 400) return; /* a tap meant for the game must not turn the page */ if (all) { lessons.add(OFF); keep(SEEN, lessons); } S.ui(); e.classList.remove('on'); ($('teachok') as HTMLElement).blur(); $('teachok').onclick = $('teachno').onclick = null; void pause(160).then(() => { open--; done(); }); };
    $('teachok').onclick = () => shut(false); $('teachno').onclick = () => shut(true); }))); }

// ---- the opening tale
const TALE = ['For sixty years the kingdom of Velmar has been at war with the Rohati, the antlered people from beyond the mountains.', 'The great houses give the orders. Everybody else does the dying.', 'Milena is a maid in one of those houses. Kazimir is its heir. They love each other, and nobody may know.', 'This morning their child was born. It has two small antlers, and neither of them can explain it.', 'If anyone sees, they will call it the enemy, and kill it. So tonight, while the house is feasting, Milena must carry it out through the small door.'];
export async function tale() {
  const e = $('tale'), p = $('talep') as HTMLImageElement, t = $('talet'); let over = false; const pics = TALE.map((_, i) => { const q = new Image(); q.src = `a/t/t${i + 1}.svg`; return q; }); e.classList.add('on'); $('talen').replaceChildren(...TALE.map(() => document.createElement('i')));
  for (let i = 0; i < TALE.length && !over; i++) { await pics[i].decode().catch(() => {}); p.src = pics[i].src; t.textContent = TALE[i]; [...$('talen').children].forEach((d, k) => d.classList.toggle('f', k <= i)); if (i) S.open(); else S.bell(); e.classList.add('in'); await pause(420); await new Promise<void>(r => { e.onclick = () => r(); $('talex').onclick = q => { q.stopPropagation(); over = true; r(); }; }); e.onclick = null; S.ui(); e.classList.remove('in'); await pause(300); }
  e.classList.remove('on'); }

// ---- the book
/** What the player has lived through so far, whichever part of the story they are in. */
export type Known = { night: boolean; f: Record<string, number>; clear: string; seen: Set<string> };
type Entry = { id: string; name: string; when: (k: Known) => unknown; text: (k: Known) => string };
const e = (id: string, name: string, when: Entry['when'], text: string | Entry['text']): Entry => ({ id, name, when, text: typeof text === 'string' ? () => text : text });
const day = (k: Known) => !k.night;
const PEOPLE: Entry[] = [
  e('sava', 'Sava', day, 'You. A courier, nineteen years old, raised far from here by an old woman called Orsha. She taught you to file down the two small antlers under your hair, to keep a scarf over them, and to ask no questions about either.'),
  e('milena', 'Milena', () => 1, k => k.night ? 'You. A maid in the house of the Dravics. This morning you had a child, and by tomorrow nobody may know that you did.' : 'Sava\u2019s mother, a maid in the house of the Dravics. She was told that her child had died. Sava has never heard her name.'),
  e('kazimir', 'Kazimir Dravic', () => 1, k => k.night ? 'The heir to the house. He loves Milena in secret, because a lord may not marry a maid. He is waiting at the small door with a lantern.' : 'Sava\u2019s father, the heir to the house of the Dravics. He too was told that the child had died.'),
  e('child', 'The child', k => k.night, 'Yours and Kazimir\u2019s. One day old, with two small antlers. One of you must have Rohati blood, and neither of you knows which.'),
  e('orsha', 'Baba Orsha', () => 1, k => k.night ? 'The midwife. She has promised to take the child far away, to a place where nobody will look for it.' : 'The midwife who carried Sava away. She told both parents that the child was dead, and brought it up as her own. Nobody has asked her why.'),
  e('bozena', 'Bozena', k => k.night || k.f.house || k.f.song, k => k.night ? 'The cook. She helped you through the birth, and she is pretending that she did not.' : 'The cook of the great house. Her eyes are failing, but she knows more than she says.'),
  e('janek', 'Janek', k => k.night && k.f.janek, k => k.f.told ? 'The stable boy, and your friend. He has seen the child, and he let you go.' : 'The stable boy, and your friend. His brother is fighting at the front.'),
  e('payer', 'The one who sends the letters', day, 'Every autumn a stranger pays a courier to leave a letter on the same grave. This is the nineteenth. You were not told who sent it, or who it is for.'),
  e('goran', 'Sergeant Goran', k => day(k) && k.f.met, 'He keeps the bridge shut because the Dravics told him to, and he writes everything down.'),
  e('petr', 'Petr', k => day(k) && k.f.petr !== undefined, 'A young soldier at the bridge. He cannot write, so you wrote home for him.'),
  e('tur', 'Tur', k => day(k) && k.f.tur, 'A traveller who never takes his hood down. He is looking for a relative\u2019s grave, and he fights beside you.'),
  e('vesna', 'Vesna', k => day(k) && (k.f.rtold || k.f.ring), 'She sits by the well, and she misses very little. Her family scratches a small stag into everything it owns.'),
  e('zorka', 'Zorka', k => day(k) && k.f.rasked, k => k.f.ring ? 'A bride. She borrowed a ring so that her box would not look empty.' : 'A bride. She is getting married tomorrow, and her ring is missing.'),
  e('danek', 'Danek', k => day(k) && k.f.rasked, k => k.f.rtold ? 'Zorka\u2019s groom. He sold her ring to pay a clerk, so that his brother Oskar\u2019s name would leave the list for the front. Another name took its place.' : 'Zorka\u2019s groom. He helped her to look for the ring.'),
  e('miro', 'The postmaster', k => day(k) && k.f.masked, k => k.f.post === 1 ? 'He wrote to Bohdan as his dead son, every Friday for three years. Now he goes there for soup.' : k.f.post ? 'He wrote to Bohdan as his dead son, every Friday for three years. He has gone to the sea. Bohdan\u2019s answer is still in your bag.' : 'He could not bring himself to deliver the army\u2019s letter about Bohdan\u2019s son. So he writes in the son\u2019s place, every Friday.'),
  e('bohdan', 'Bohdan', k => day(k) && k.f.masked, k => k.f.reply ? 'He keeps geese. He has known for three years that his son was not the one writing, and he answered every letter.' : 'He keeps geese. His son Ilya went to the front, and a letter from him comes every Friday.'),
  e('lidka', 'Lidka', k => day(k) && k.f.smet, 'Eight years old. She looks after the scarecrow, and she has a brother who will soon be old enough for the list.'),
  e('extra', 'The Extra Man', k => day(k) && k.f.smet, k => ['A scarecrow in an army coat. He was counted as a soldier once, by mistake, and he has taken it seriously ever since.', 'A scarecrow who was counted as a soldier. You broke him, and the village is one man short again.', 'A scarecrow who was counted as a soldier. You sent him home. He keeps crows now.', 'A scarecrow who was counted as a soldier. You sent him to the front, in the place of somebody who can bleed.', 'A scarecrow who was counted as a soldier. You told him to do as he liked, and he went to look at the water.'][k.f.straw ?? 0]),
  e('agata', 'Agata', k => day(k) && k.f.jug, 'She was nine years old, and carried the water for the reapers. She has not forgiven herself for whom she gave it to.'),
  e('jagna', 'Jagna', k => day(k) && k.f.noon, k => k.f.noon === 2 ? 'People called her Lady Midday. She was a reaper who died of thirst, and the Dravics\u2019 book says that she was drunk. She has had her water now.' : 'People called her Lady Midday. She was a reaper who died of thirst on the red terrace. She is gone, and she is still thirsty.'),
  e('radovan', 'Radovan Dravic', k => day(k) && k.clear === 'rest', 'The dead man in the purple field. A Dravic lord, buried in secret with antlers on his head. His name was cut out of the family gate.'),
  e('vuk', 'Steward Vuk', k => day(k) && k.f.house, 'He runs the house of the Dravics, and asks questions for a Lady whom nobody sees.') ];
const WORLD: Entry[] = [
  e('velmar', 'Velmar', () => 1, 'The kingdom. A few great houses own the land and give the orders. Everyone else works it, or is sent to the front.'),
  e('rohati', 'The Rohati', () => 1, 'The people beyond the mountains. They look like us, but they have antlers. In Velmar, children are told that they are beasts.'),
  e('war', 'The war', () => 1, 'Velmar and the Rohati have been fighting for sixty years. Each says that the other began it, and hardly anyone alive remembers a time before.'),
  e('house', 'The house of the Dravics', () => 1, k => k.night ? 'One of the great houses. Upstairs they are drinking to the war. Downstairs people know better than to talk about it.' : 'One of the great houses. It rules this valley from the hill, behind a locked gate.'),
  e('antlers', 'A child with antlers', () => 1, k => k.night ? 'It means Rohati blood. Here that means death for the child, and shame or worse for its parents.' : 'It means Rohati blood. In Velmar, that is enough to be killed for. It is why Sava wears a scarf.'),
  e('valley', 'The autumn valley', day, 'Good soil, a river, and more graves than the people here can account for. Something in the purple field has begun to knock at night.'),
  e('list', 'The list', k => day(k) && k.f.rtold, 'Every village owes the war a number of names. Whoever has forty silver can have a name changed. The number stays the same.'),
  e('dead', 'The dead who wake', k => day(k) && (k.f.tur || k.clear), 'Some of the dead do not lie still. They were buried under a lie, and it will not let them rest. They can be broken by force. They can also be told the truth.'),
  e('stone', 'The stone by the oak', k => day(k) && k.f.giant, 'A small grave with no name on it. The date is your birthday. There was nobody in it, only a stone wrapped in a blanket.') ];
const TABS = { People: PEOPLE, World: WORLD, 'How to play': [] as Entry[] }; type Tab = keyof typeof TABS; let tab: Tab = 'People', at = '';
const READ = 'velmar1b'; let done = new Set<string>(read(READ)); export const forget = () => { done = new Set(); keep(READ, done); };
const list = (k: Known, t: Tab): { id: string; name: string; text: string; pic?: string }[] => t === 'How to play' ? Object.entries(LESSONS).filter(([id]) => lessons.has(id) || lessons.has(OFF)).map(([id, q]) => ({ id: 'how_' + id, name: q.title, text: q.text.join('\n'), pic: q.pic })) : TABS[t].filter(q => q.when(k)).map(q => ({ id: q.id + (k.night ? '' : '_19'), /* the same name means something else nineteen years later */ name: q.name, text: q.text(k) }));
/** Something is written that has not been read yet. */
export const news = (k: Known) => (['People', 'World'] as Tab[]).some(t => list(k, t).some(q => !done.has(q.id)));
export function book(k: Known): Promise<void> {
  open++; S.open(); return new Promise(ok => {
    const paint = () => { const all = list(k, tab), now = all.find(q => q.id === at) ?? all[0]; at = now?.id ?? ''; if (now && !now.id.startsWith('how_')) { done.add(now.id); keep(READ, done); }
      $('btabs').replaceChildren(...(Object.keys(TABS) as Tab[]).map(t => { const b = document.createElement('button'); b.textContent = t; b.className = (t === tab ? 'cur' : '') + (t !== 'How to play' && t !== tab && list(k, t).some(q => !done.has(q.id)) ? ' new' : ''); b.onclick = () => { S.ui(); tab = t; at = ''; $('blist').scrollTop = 0; paint(); }; return b; }));
      $('blist').replaceChildren(...all.map(q => { const b = document.createElement('button'); b.textContent = q.name; b.className = (q.id === at ? 'cur' : '') + (tab !== 'How to play' && !done.has(q.id) ? ' new' : ''); b.onclick = () => { S.ui(); at = q.id; paint(); }; return b; })); $('bpic').innerHTML = now?.pic ?? ''; $('bname').textContent = now?.name ?? ''; $('btext').textContent = now?.text ?? 'Nothing yet. What you learn about playing is kept here.'; $('btips').hidden = tab !== 'How to play'; };
    $('btips').textContent = 'Show the cards again'; $('btips').onclick = () => { S.glint(); lessons.clear(); keep(SEEN, lessons); $('btips').textContent = 'They will come back as you play'; }; paint(); $('book').classList.add('on'); $('bshut').onclick = () => { S.ui(); $('book').classList.remove('on'); open--; ok(); }; }); }
