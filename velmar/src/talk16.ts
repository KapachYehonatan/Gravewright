// "Hushgate". Nobody speaks on the way over the mountains, because the snow hears it. Izen has to learn nine signs from the places where they stand, and then use them.
// here 6; high 1 been here; rule 1 Bidaro has explained; g_<sign>: what Izen believes it means (number in MEANS, plus 1); k_<sign> 1: it is certain; l6_<line> 1: the line has been read
// srna 1 met; turned: stones turned over by Zahar (4 and he has heard enough); at16: which question he is at; door 1 everybody may stay, 2 everybody may pass through, 3 only the huts below are heated, 4 the children and whoever carries them
// spoke 1: Zahar has shown that he speaks our language; cutby 1 Izen did it, 2 people made it necessary, 3 Izen does not know why; after3 1: that talk is over
//
// Sign    where it stands                                     what settles it
//   fire    hollow, warm hut, cold hut                          a covered pot of embers; the only sign that all three share
//   home    warm hut, cold hut, Oreina's pole                     both huts have it, the hollow does not
//   not     cold hut, old road, bare pole                       the same hut without a fire; a road that is none; a pole without antlers
//   give    hollow, Oreina                                        wood for whoever comes; she holds out her berries
//   road    old road, Oreina's pole                               poles that go on under the snow; a pole beside the path that points down it
//   snow    old road                                            only there, beside a slope that has come down
//   dead    old road, three poles with antlers and without      whatever the snow does to people; every grave
//   name    graves, Oreina                                        what the bare pole lacks; she says "Oreina" and shows it
//   child   small antlers, Oreina                                 antlers as long as a finger; she points at herself
import type { Stage } from './talk'; import type { Pass } from './pass'; import signs from './signs.json'; import { S as Snd, buzz } from './sound';
type F = Record<string, number>; const S = 'Izen', T = 'Bidaro', Z = 'Zahar'; export type Sign = keyof typeof signs;
export const SIGNS = Object.keys(signs) as Sign[];
/** What a sign may mean. The last three are not on the pass at all. */
export const MEANS = ['bread', 'child', 'dead', 'fire', 'give', 'home', 'name', 'no / not', 'road', 'snow', 'war', 'water'];
export const RIGHT: Record<Sign, number> = { child: 1, dead: 2, fire: 3, give: 4, home: 5, name: 6, not: 7, road: 8, snow: 9 };
/** Every line of signs that can be found, and what stands beside it. */
export const LINES: { id: string; at: string; signs: Sign[]; by: string }[] = [
  { id: 'nook', at: 'nook', signs: ['fire', 'give'], by: 'At the hollow in the rock. Dry wood, and a covered pot of embers.' },
  { id: 'warm', at: 'warm', signs: ['home', 'fire'], by: 'At the hut with smoke above it.' },
  { id: 'cold', at: 'cold', signs: ['home', 'not', 'fire'], by: 'At the hut with the empty hearth.' },
  { id: 'old1', at: 'slope', signs: ['road', 'not'], by: 'Where the row of poles goes on, under the snow.' },
  { id: 'old2', at: 'slope', signs: ['snow', 'dead'], by: 'On the same pole, below.' },
  { id: 'big', at: 'big', signs: ['name', 'dead'], by: 'On a pole with large antlers.' },
  { id: 'small', at: 'small', signs: ['child', 'name', 'dead'], by: 'On a pole with antlers as long as a finger.' },
  { id: 'bare', at: 'bare', signs: ['dead', 'not', 'name'], by: 'On the only pole without antlers.' },
  { id: 'low', at: 'low', signs: ['road', 'home'], by: 'On a crooked pole, knee-high. It faces the way we came.' },
  { id: 'girl1', at: 'srna', signs: ['child', 'give'], by: 'The girl drew this, and held out her berries.' },
  { id: 'girl2', at: 'srna', signs: ['child', 'name'], by: 'The girl drew this, tapped her chest, and whispered \u201cOreina\u201d.' } ];
export const sure = (f: F) => SIGNS.filter(k => f['k_' + k]).length;
/** Whenever three more guesses are right, they become certain. Returns those signs. */
export function settle(f: F): Sign[] { const ok = SIGNS.filter(k => !f['k_' + k] && f['g_' + k] === RIGHT[k] + 1); if (ok.length < 3) return []; for (const k of ok) f['k_' + k] = 1; return ok; }

export async function foot({ tell, ask, L }: Stage) {
  await tell(T, 'This is the last place where we may talk. From the first pole on, nobody says a word. The snow hears it.');
  await tell(T, 'It has come down on forty people because of one joke. Since then we write whatever we have to say.');
  await ask(T, 'You will see painted signs. They are read from the left, as yours are.', ['What do they say?', 'Then teach me quickly.']);
  await tell(T, 'I may not tell you. Whoever brings a stranger up may not speak for the stranger. If I help you, the gate stays shut.');
  await tell(T, 'But look at what stands beside each sign. We do not write for clever people. We write for people who are cold.');
  await tell(T, 'At the top is my father. He will ask you something. Answer him in our signs, or he will not hear you at all.', 'Work out what the nine signs mean, on the way up to the gate.'); L.flags.rule = 1;
}
/** What Izen thinks beside each pole. */
const LOOK: Record<string, string[]> = {
  nook: ['Dry wood, laid crosswise. In the pot there are embers under ash, still red. There is nobody here, and no box for money.', 'Somebody fills this up for people they will never meet.'],
  warm: ['Smoke, and a light in the window. Nobody opens. Through the gap I can see straw beds, and bowls for twelve.'],
  cold: ['The same hut, built by the same hands. The roof is sound. But there is snow in the doorway, and the hearth is swept clean.'],
  slope: ['The poles go straight on. Of the next one I see half, then a hand\u2019s breadth, then only the red tops.', 'All of this has come down from above, and not long ago. Bidaro has taken hold of my sleeve. He does not let go until I step back.'],
  big: ['Antlers on every pole, and below them a small mark, different each time. The people are not here. Only what they carried on their heads.'],
  small: ['These are no longer than my finger. I have to put my hand in my pocket.'],
  bare: ['The only pole with nothing on it. There is fresh fir at the foot of it all the same. Somebody is sorry, and does not know for whom.'],
  low: ['It stands no higher than my knee, and whoever painted it pressed too hard. It faces down the road, so that somebody coming up would see it.', 'Below are six strokes. The first is almost gone. The last is still wet.', 'Bidaro has stopped behind me. I can hear him breathing. Then I cannot hear him any more.'] };
export const PLACES = Object.keys(LOOK);
/** Reads the lines at one place. `paint` puts the signs under the words. */
export async function read({ tell, L }: Stage, id: string, paint: (k: Sign[][]) => void) { const all = LINES.filter(l => l.at === id), t = LOOK[id]; for (const [i, q] of t.entries()) { const w = tell(S, q); paint(i ? [] : all.map(l => l.signs)); await w; } for (const l of all) L.flags['l6_' + l.id] = 1; }
export async function girl({ tell, L }: Stage, paint: (k: Sign[][]) => void) {
  const f = L.flags; if (f.srna) { await tell('', 'The girl puts a finger to her lips, points at the slope above you, and lets both hands fall. Then she goes on pulling her sledge.'); return; }
  await tell('', 'A girl of about ten, with a sledge. She looks at Izen, and then at the man with the hood, for a long time.'); await tell('', 'Bidaro looks at the ground. His hands are shaking. He may not say a word, and he does not.');
  let w = tell('', 'She takes a stick, and draws in the snow. She points at herself. Then she holds out both hands, full of frozen berries.'); paint([['child', 'give']]); await w; await tell(S, 'They are so sour that my eyes water. She is delighted.');
  w = tell('', 'She draws once more, taps her chest, and whispers: \u201cOreina.\u201d'); paint([['child', 'name']]); await w; await tell(S, '\u201cIzen,\u201d I whisper, and tap mine.'); await tell('', '\u201cI-zen,\u201d she says without a sound, only with her lips. She waits, as if there should be more. Then she looks at the hood again.', 'Two new lines of signs are in your notes.'); f.srna = 1; f.l6_girl1 = f.l6_girl2 = 1;
}
/** The three things that Zahar writes in the snow. */
export type Ask = { signs: Sign[]; by: string; again: string; judge: (w: Sign[]) => number };
const has = (w: Sign[], ...k: Sign[]) => k.every(q => w.includes(q)), only = (w: Sign[], ...k: Sign[]) => w.every(q => k.includes(q));
/** \u201cNot\u201d stands in front of what it takes away. */ const no = (w: Sign[], k: Sign) => w.some((q, i) => q === 'not' && w[i + 1] === k);
export const ASKS: Ask[] = [
  { signs: ['dead', 'not', 'home'], by: 'The old man points his staff at the bundle on Bidaro\u2019s back. Then he writes this.', again: 'He is still pointing at the bundle.', judge: w => has(w, 'dead') && w.length > 1 && !w.includes('not') && only(w, 'dead', 'home', 'name', 'give', 'road') ? 1 : 0 },
  { signs: ['child', 'dead'], by: 'He points at the man with the hood, and does not look at him. Then he writes this.', again: 'His staff is still pointing at the hood.', judge: w => (no(w, 'dead') && only(w, 'child', 'not', 'dead')) || (has(w, 'child') && w.length > 1 && only(w, 'child', 'home', 'road', 'give', 'name')) ? 1 : 0 },
  { signs: ['road', 'not'], by: 'He looks down past you, to where four hundred people are waiting in the marsh. Then he writes this. Whatever you ask of him now, he will take at its word.', again: 'He is waiting. He will do what you write, and nothing else.', judge: plea } ];
/** 1 everybody may stay, 2 everybody may pass, 3 fires in the huts below, 4 only the children; 0 makes no sense to him. */
export function plea(w: Sign[]): number {
  const s = w.filter(q => q !== 'not'); if (!w.length) return 0; if (has(w, 'snow', 'dead') && !w.includes('not')) return 1; if (no(w, 'dead') && only(s, 'dead', 'child', 'road', 'home')) return 1; if (w.includes('not') || w.includes('dead')) return 0;
  if (w.includes('child') && w.some(q => ['home', 'road', 'give', 'fire'].includes(q))) return 4; if (w.includes('home')) return 1; if (w.includes('road')) return 2; if (w.includes('fire')) return 3; return 0;
}
export async function before({ tell, ask, L }: Stage): Promise<boolean> {
  const n = sure(L.flags); await tell('', 'Three people stand in front of the gate. The one in the middle has grey antlers. Four flat stones lie on the ground beside him.');
  if (n < 6) { await tell('', 'Bidaro shakes his head, very slightly. He looks at your notes, and then back down the path.'); return (await ask(S, `I am certain of ${n === 0 ? 'none' : n} of the nine signs.`, ['Not yet. I will look around once more.', 'Go to him all the same.'])) === 1; }
  return (await ask(S, n === 9 ? 'I am certain of all nine signs.' : `I am certain of ${n} of the nine signs.`, ['Go to him.', 'Not yet.'])) === 0;
}
export const WELL = ['The old man reads it. He reads it again. Then he holds out his arms, and Bidaro puts the bundle into them. A piece of antler, wrapped in a cloth. It has come all the way from Knockmoor.', 'The old man\u2019s staff sinks. For the first time he looks at the hood. The young woman with the spear has turned her face away.'];
export const TURNED = ['He looks at it for a while. Then he turns over one of the four stones.', 'The man with the red beard frowns. The old man turns over another stone.', 'He wipes it away with his boot, not angrily. The third stone is turned.', 'He turns over the last stone. He has heard enough.'];
const GRANT: Record<number, string[]> = {
  1: ['You did not ask for a road. You asked for a home, or you told me how they will die without one. It comes to the same.', 'Then they will stay for the winter. We have eleven villages, and we have empty beds in all of them. We have had them for sixty years.'],
  2: ['You wrote \u201croad\u201d. So they shall have a road. Over the pass, through the valley, and out on the other side. Nobody will touch them, and nobody will ask them to sit down.'],
  3: ['You wrote \u201cfire\u201d. So they shall have fire. We will heat every hut below the gate, and carry up the wood. But the gate stays shut.'],
  4: ['You wrote \u201cchild\u201d. So the children may come in, and whoever carries them. Ask your people quickly who wants to carry a child. It will be the first time that anybody has fought over it.'] };
export async function heard({ tell, ask, L, fade }: Stage, p: Pass) {
  const f = L.flags, bad = (f.turned ?? 0) >= 4; f.spoke = 1; Snd.glint(); await tell(Z, bad ? 'Stop. You will hurt yourself.' : 'You write like a goat. But you write.'); await tell('', 'It is only a whisper. But it is in your own language, and there is not one mistake in it.');
  await ask(Z, 'I have spoken your language for forty years, courier.', ['Then why all of this?', 'You could have said so.']); await tell(Z, 'Sixty years of war. In all that time your side has sent me eleven envoys. They all shouted at me, slowly.'); await tell(Z, bad ? 'You are the first who tried. It was dreadful. But I counted the poles where you stood still.' : 'You are the first who read what stands beside the road. I wanted to see whether there was one.');
  for (const t of GRANT[f.door]) await tell(Z, t); if (f.door > 1 && !bad) await tell(S, 'I could have written something else.'); if (f.door > 1 && !bad) await tell(Z, 'Yes. That is how it is with words. Now you know how we felt when we signed your treaties.');
  await tell('', 'He turns to the man with the hood. It takes him a long time.'); await tell(Z, 'You have grown thin.'); await tell(T, 'You have grown old, Father.'); await tell(Z, 'That was two words more than you may say. Take that thing off your head. You are at home.');
  await fade!(() => p.home()); await tell('', 'Bidaro puts back his hood. He has worn it for six winters.'); await reunion(tell); await tell(Z, 'Sit down by the fire. The wall holds back the snow here. One may talk, and laugh as well. Quietly.');
}
const reunion = async (tell: Stage['tell']) => { await tell('', 'Behind Izen a stick falls into the snow. The girl with the sledge has followed them up.'); await tell('Oreina', 'I painted you a pole. Every winter.'); await tell(T, 'I saw it. I read it twice. I was not allowed to say anything.'); await tell('Oreina', 'You are very bad at not saying anything.'); };
/** By the fire, after dark. Oreina means well. */
export async function hearth({ tell, ask, L }: Stage, p: Pass) {
  const f = L.flags; await tell('', 'Your scarf is wet through. Oreina unties it, as she would for anybody who comes in from the snow, and hangs it by the fire.'); await tell('', 'Nobody has told her not to. She looks at your head. She is not surprised at all.');
  await tell('Oreina', 'Yours are short.'); await tell('', 'Bidaro has put down his bowl. For a while there is only the fire.'); await tell(T, 'I have walked behind that scarf since autumn. I thought that you had a scar.'); await tell(T, 'Those are file marks. Old ones, and new ones on top of them. Who did that to you?');
  const n = await ask(T, 'Izen. Who cut you?', ['I did. Every Sunday, with a file.', 'People did. You see what they do to us.', 'I do not know. I was never told why.']); f.cutby = n + 1;
  if (n === 0) { await tell(T, 'With your own hand.'); await tell(S, 'She showed me how, when I was four. She said that it was like nails.'); await tell(T, 'It is not like nails. Whoever told you that knew it.'); await tell(T, 'I am not angry with you. I want to have said that aloud, so that you can remember it later, when I am angry.'); }
  else if (n === 1) { await tell(T, 'People. Yes.'); await tell('', 'He says it in the voice that he uses for the enemy. You have not heard it since Knockmoor.'); await tell(T, 'Then somebody will have to answer for it. I am going to ask you for a name one day, and you will give it to me.'); }
  else { await tell(T, 'You do not know.'); await tell(S, 'The woman who raised me filed them. Then I did. When I asked, she gave me something to do.'); await tell(T, 'That is an honest answer. I would have liked a different one. With that one, I do not know whom to hate.'); }
  await tell(T, 'We hang up our antlers when we die, so that our people can find us. If you had died on the road with me, I would have written \u201cno name\u201d on your pole.'); await tell('Oreina', 'Then Izen needs a sign. I will think of one. It must not look like a goat.'); await tell(Z, 'Leave it uncovered tonight. Nobody here will look twice. And tomorrow there is somebody whom you ought to meet.'); await tell('', 'Something hums, far down behind the gate. It is so low that you feel it in the bench. Nobody looks up.'); await tell(S, 'What is that?'); await tell(Z, 'That is the old antler, in the house of the woman I mean. It hums when one of our children is cut, wherever that is. It has never been quiet for long.'); await tell(Z, 'Her name is Hontza. She has kept count of the stolen children for sixty years. She will want to know in which winter you were born.', 'Zahar will open the gate for you when you are ready.'); f.after3 = 1; p.settle();
}
export const EVE16: Record<string, (f: F) => string[]> = {
  zubr: f => [f.door === 1 ? 'I have sent runners to the eleven villages. Every one of them asked the same thing. Whether the children like goat\u2019s milk.' : f.door === 2 ? 'They will walk past forty warm houses. I will see it every evening, and so will you. Words are heavy, courier.' : f.door === 3 ? 'The huts below will be warm by midnight. It is a small thing. I have said that to myself twice now.' : 'My guards are already arguing about who may carry the smallest ones.', 'I had three sons. I have two poles. For six winters I have been cutting the third, and I have never finished it.', 'And now there is this piece of antler. Beltzar. He ate at my father\u2019s table for fourteen winters. We always said that your people had caught him.'],
  laska: f => ['I was hoping that you would write nonsense. I had bet a knife on it.', (f.turned ?? 0) > 1 ? 'And you did, now and then. I have been given back half of the knife.' : f.turned ? 'He turned over one stone for you. For me he turned over two, at my own wedding.' : 'He has not turned over a single stone for you. He turned over one for me, at my own wedding.'],
  kuna: () => ['Is it true that you hang bells in your towers, and ring them? On purpose? Under mountains?', 'And that nobody dies of it? You must live in a very flat country.'],
  srna: () => ['He cannot plait. He has tried it twice now. I am letting him try it again tomorrow.', 'I-zen. In our language, that is only the word for \u201cname\u201d. When you said it up there, I thought that you had not understood me. Did he never tell you?'],
  turb: f => [f.cutby === 2 ? 'I have asked you for a name. I have time. But I have not forgotten.' : 'My head is cold. I had forgotten how good that is.', 'She has grown as tall as my elbow. I had been carrying her around with me at the height of my knee.'] };
export const buzzed = () => { Snd.sting(); buzz('wrong'); };
