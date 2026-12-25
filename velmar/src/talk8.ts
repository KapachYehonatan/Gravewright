// Smallrest: the smallest graves in the valley, the woman who sweeps them, and the one that is missing.
import type { Stage } from './talk'; import type { Field } from './field'; import type { Cut } from './rub';
const T = 'Bidaro', S = 'Izen', N = 'Egle';
export const CUTS: Record<string, Cut> = Object.fromEntries((([['a1', 'harvest', 'twenty-second', 'Paulius', 'He liked the geese.'], ['a2', 'snow', 'twenty-third', 'Two brothers', 'Do not part them.'], ['a3', 'thaw', 'twenty-fifth', 'Rasa', 'She laughed once.'], ['a4', 'summer', 'twenty-seventh', 'A son of the house', 'Two days old.', 1],
  ['b1', 'snow', 'twenty-ninth', 'Juozas', 'Leave him his hat.'], ['b2', 'thaw', 'thirtieth', 'Vaiva', 'Eleven days old.', 1], ['b3', 'thaw', 'thirty-first', 'Danius', 'He waited for his father.'], ['b4', 'harvest', 'thirty-third', 'Anele', 'She knew one word.'],
  ['c1', 'harvest', 'thirty-eighth', 'Jonas', 'Named for his brother.'], ['c2', 'snow', 'fortieth', 'A girl', 'Found at the mill.'], ['c4', 'thaw', 'forty-second', 'Lina', 'One week old.', 1],
  ['d1', 'snow', 'forty-ninth', 'Steponas', 'He was tired.'], ['d2', 'summer', 'fifty-first', 'A daughter of the house', 'One day old.', 1], ['d3', 'harvest', 'fifty-fourth', 'Ivas', 'It was a good harvest.'], ['d4', 'thaw', 'fifty-seventh', 'Nobody told me', 'The mason asks pardon.']] as [string, Cut['season'], string, string, string, number?][]).map(([id, season, y, name, line, mark]) => [id, { season, year: `the ${y} year`, name, line, mark: !!mark }])));
/** The stone that was carried up to Old Motherknot. */
export const LOST: Cut = { season: 'snow', year: 'the forty-first year', name: '', line: 'Not named.', mark: false };
const names = (f: Record<string, number>) => Object.keys(CUTS).filter(k => f['g_' + k]).length;
/** The low gate, seen from the valley. True when Izen goes in. */
export async function lychgate({ L, tell, ask }: Stage) {
  const f = L.flags; if (!f.house) { await tell('', 'A low wall, and a gate with a roof. Somebody inside is sweeping. I have no letter for that place yet.'); return false; }
  if (!f.field0) await tell('', 'The gate has a roof, but it is so low that you have to bow to go in. It is not the season yet, and still it is snowing on the other side.');
  return (await ask('', 'Smallrest.', ['Go in.', 'Not now.'])) === 0;
}
export async function first({ L, tell, ask }: Stage, c: Field) {
  const f = L.flags; c.face(1184); await tell(T, 'Small stones.'); await tell(S, 'Small graves.'); await tell(N, 'If you came to cry, there is a bench. If you came to work, there is a second broom.');
  await tell(S, 'I have a letter for somebody here. It does not say a name.'); await tell(N, 'Then it will feel at home. The frost has eaten the names. I used to read them with my fingers, and now the fingers are finished too.');
  if (await ask(N, 'There was a book, with every one of them in it. The great house sent a cart for the book.', ['Is there no other way to read them?', 'What did they want with it?'])) await tell(N, 'To copy it, they said. That was eight winters ago. It must be a very long book.');
  await tell(N, 'Take this. Paper, and a piece of charcoal from my fire. Lay the paper on the stone and rub. What the mason cut stays white.'); await tell(N, 'He cut the season, and the year of the war. They lie in order, too. The oldest are down here by the gate, and the newest are up by the rowans.');
  await tell(T, 'This is the nineteenth letter. One came every autumn. So the grave is nineteen years old.'); await tell(N, 'And this is the sixtieth year of the war. You can count. I never had to.', 'Find the stone that is nineteen years old. Each stone gives the year of the war, and this is the sixtieth year.'); f.field0 = 1;
}
/** What is said over a stone, the first time it is read. `sign` is true when the second sign has just been found. */
export async function over({ L, tell }: Stage, id: string, sign: boolean) {
  const f = L.flags;
  if (sign) {
    const n = Object.keys(CUTS).filter(k => f['g_' + k] === 2).length, both = f.g_a4 === 2 && f.g_d2 === 2;
    if (n === 1) { await tell('', 'In the corner of the paper, below the words, there are two small antlers.'); await tell(T, 'Who cuts that on a grave in Velmar?'); await tell(S, 'Somebody who wanted it known. Quietly.', 'Some stones carry a second sign, in the lower right corner.'); }
    else if (id === 'a4' || id === 'd2') { await tell(T, 'Read me the top line again.'); await tell(S, id === 'a4' ? 'A son of the house.' : 'A daughter of the house.'); await tell(T, both ? 'Twice, then. A mason does not make the same mistake twice.' : 'There is only one house here. And there are antlers under it.'); }
    else await tell('', 'The two small antlers again.');
  }
  if (id === 'c2') await tell(S, 'The fortieth year. That is twenty years ago. One too many.');
  else if (id === 'c4') await tell(S, 'The forty-second year. That is eighteen years ago. One too few.');
  else if (id === 'b2' && f.vera0 && !f.vera) await tell(S, 'The thaw, in the thirtieth year. This is Egle\u2019s.');
  else if (id === 'd4') await tell(T, 'I should like to meet this mason.');
}
/** The place between two stones where nothing stands. */
export async function gap({ L, tell }: Stage) {
  const f = L.flags; if (f.gap) return void await tell('', 'A square hole in the frozen ground, and the marks of a sledge.');
  if (!f.g_c2 || !f.g_c4) return void await tell('', 'Nothing stands here. The other rows have four stones, and this one has three.', 'The stones on the left and on the right may tell you which year is missing.');
  await tell(S, 'The fortieth on this side. The forty-second on that side.'); await tell(T, 'And in between, nothing.'); await tell('', 'You brush the snow away. Underneath there is a square hole with clean edges. A stone stood here, and somebody lifted it out with great care.'); await tell(T, 'Two lines in the ground. That was a sledge. It went up to the wall, and through it.'); await tell(S, 'It was here. Mine was here.'); await tell(T, 'Yours?'); await tell(S, 'The one I am looking for.', 'Ask Egle who took the stone away.'); f.gap = 1;
}
export async function stana(s: Stage, c: Field, lead: (f: () => void) => Promise<void>) {
  const { L, tell, ask } = s, f = L.flags;
  if (f.gap && !f.field) {
    await tell(N, 'So you found the hole. I was hoping that I had dreamed it.'); await tell(N, 'It was the autumn when they took the book. A man came in the night, with a sledge and two soldiers. He had very good boots, and no hat. In that snow.'); await tell(N, 'He went straight to it, as if he had been told which one. He lifted the stone himself. Then he dug, himself, and there was a box, as long as your arm. He would not let the soldiers touch the box.');
    await tell(N, await ask(N, 'I held the lantern for him. Somebody had to.', ['Did he say whose it was?', 'You did not stop him?']) ? 'You do not stop a man who is carrying a box like that. You open the gate.' : 'I asked him. He said, \u201cMine.\u201d Then he looked at the soldiers, and said that he meant the stone.');
    await tell(N, 'I asked why. He said that the house was tidying up. First the book, and in spring the stones without a name.'); await tell(N, 'I asked where he was taking it. He said, somewhere with a view.'); await tell(T, 'There is an oak with ribbons on it, on the crag. From there you can see every window of that house.'); await tell(N, 'He used to come here himself, every autumn, with a letter in his glove. After that night he never came again. The same week, the great house sent one of its sons away to the war. I do not say that it was him. I say that it was the same week.'); await tell(S, 'And since then, he sends couriers.'); await tell(N, 'The lines of the sledge go up to that oak. I followed them once. Then I came back. Somebody has to be here.', 'The stone was carried up to Old Motherknot.'); f.field = 1; if (!f.vera0) await tell(N, 'Come and see me before you go. I have a thing to ask, and I have to find the front end of it first.'); return;
  }
  if (!f.vera0) {
    await tell(N, 'You read well. I have been watching the paper.'); await tell(N, 'One of them is mine.'); await tell(N, 'It was the thaw, in the thirtieth year. A girl. I had the fever when they carried her here. When I could stand up again, there was snow on everything, and they all looked the same.');
    await tell(N, await ask(N, 'I cannot read. I was ashamed to ask which one.', ['For thirty years?', 'So you sweep all of them.']) ? 'So as not to miss her. Yes.' : 'At first it was one winter. After that it would have been a strange thing to ask.'); f.vera0 = 1; if (!f.g_b2) return void await tell(S, 'The thaw, in the thirtieth year.', 'Find the stone of Egle\u2019s daughter. The stones lie in order, from the gate to the rowans.');
  }
  if (!f.vera && !f.g_b2) return void await tell(N, 'The thaw, in the thirtieth year. There is no hurry. I have waited longer than you have been alive.');
  if (!f.vera) {
    if (await ask(N, 'You have a face like somebody holding a letter.', ['I found her.', 'Not yet.'])) return; await tell(N, 'Let me put the broom down.');
    await lead(() => { const b = c.looks.find(q => q.id === 'b2')!; c.post('stana', b.x - 64, b.y + 6); c.px = b.x + 46; c.py = b.y + 14; c.face(b.x - 64); });
    await tell('', 'You lead her by the sleeve. From the hut, it is thirty-one steps.'); await tell(N, 'This one? I always sweep this one last. The light is good here.'); await tell(S, 'Her name is on it. Vaiva.'); await tell('', 'She puts her whole hand over the word, and leaves it there until the snow on her glove has melted.'); await tell(N, 'I only told the mason. I thought that he had forgotten.');
    let told = false; if (f.g_b2 === 2) told = !(await ask('', 'Under the name there are two small antlers. Her hand is just above them, and she has not felt them.', ['Tell her what else is cut there.', 'Leave her with the name.'])); else await tell(S, 'It is cut very well.');
    if (told) { await tell(S, 'There is something under the name. Two small antlers.'); await tell('', 'The snow falls for a while.'); await tell(N, 'She had them. Like buds. I told nobody. The midwife said that she would only carry her to the window, for the light.'); await tell(N, 'She was not ill. I was ill. She was never ill.'); await tell(T, 'What will you do?'); await tell(N, 'First I will sit with her. Then I will learn to read, and then I will read all of them aloud, every day, at the gate of that house.', 'Egle knows the truth.'); f.vera = 1; }
    else { await tell(N, 'Vaiva. Eleven days. That is longer than I remembered.'); await tell(N, 'All these years I told her that I was looking for somebody. She must have thought that I was such a fool.'); await tell(T, f.g_b2 === 2 ? 'You saw what was under it.' : 'You read it kindly.'); await tell(S, f.g_b2 === 2 ? 'Yes.' : 'I read what was there.', 'Egle has found her daughter.'); f.vera = 2; }
    L.motifs.add('bud'); return void await tell(N, 'Wait. This was for her. I made it before, when there was still something to sew for. It should be on somebody who walks about.', 'New motif for your cloak: The snowdrop. Quick abilities do more damage.');
  }
  await tell(N, f.vera === 1 ? 'V. That is the first one. It looks like two people leaning on each other.' : f.field ? 'I still sweep all of them. The others would be hurt if I stopped.' : 'Now yours. Go on. I will hold the paper, if there is wind.');
}
export async function tur8({ L, tell }: Stage) {
  const f = L.flags, n = names(f); if (f.field) return void await tell(T, f.vera0 && !f.vera && f.g_b2 ? 'The oak can wait. Tell the old woman what you found.' : f.vera0 && !f.vera ? 'The oak can wait a little longer. So can I. She has waited thirty years.' : 'Up to the oak, then. I will walk behind you, so that you do not have to talk.');
  if (f.gap) return void await tell(T, 'Holes do not make themselves. The old woman must have heard something.');
  await tell(T, n === 0 ? 'Start anywhere. They are not going to hurry you.' : f.g_c2 || f.g_c4 ? 'You are very close. Look at the stones beside the one you just read.' : Object.keys(CUTS).some(k => f['g_' + k] && k[0] === 'd') ? 'The stones up by the rowans are too young. Go down a row.' : Object.keys(CUTS).some(k => f['g_' + k] && k[0] === 'b') ? 'Still too old. Go up a row, towards the rowans.' : 'These by the gate are far too old. Go up, towards the rowans.', 'The war is in its sixtieth year. Sixty less nineteen is the year you need.');
}
/** What people say about it afterwards: the first line when Egle knows the truth, the second when she only has the name. */
export const SWEPT: Record<string, string[]> = {
  radim: ['Egle was in the square this morning, asking the postmaster what an A looks like. She has not left that field in thirty years.', 'Egle laughed today. I heard it from here. I did not know who it was, at first.'],
  vesna: ['The old woman from Smallrest came for water. She asked my mother who her midwife was. My mother dropped the bucket.', 'Somebody has put a candle in Smallrest. You can see it from the well, if you know where to look.'] };
