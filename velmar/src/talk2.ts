// The stone by the ribbon oak, the letter, and what was under it.
import type { Stage } from './talk';
const T = 'Tur', S = 'Sava', P = 'The letter';
/** What was done with the letter: 1 left on the grave, 2 opened, 3 burned. */
export async function stone({ L, tell, ask }: Stage) {
  const f = L.flags; await tell('', 'Every other grave in this valley is under leaves. This one has been swept, by hand, and not very well.'); await tell(S, 'There is no name on it.'); await tell(T, 'There is a day.'); await tell('', 'The first snow, nineteen years ago.'); await tell(S, 'That is my birthday.');
  await tell(T, await ask(T, 'Many people are born on every day of the year. Where I come from, it is thought to be bad manners to notice.', ['Not on that one. They still talk about that snow.', 'Yes. Of course they are.']) ? 'You said that very quickly.' : 'They talk about it where I come from, too.');
  await tell('', 'You kneel to put the letter down. The earth is soft. It has been moved, and not from above.');
  const c = await ask('', 'The letter is in your hand. The wax has gone warm in your bag.', ['Leave it on the grave.', 'Break the seal and read it.', 'Burn it.']); f.letter = c + 1;
  if (c === 0) { await tell('', 'You stand it against the stone, where others have stood before it. The wind lifts one corner, and puts it back.'); await tell(T, 'So. It is delivered.', 'Whoever wrote it will hear that it arrived.'); }
  else if (c === 1) {
    await tell(P, 'The nineteenth autumn. The wheat was good this year. I told you so all the way up the road, as if you were at home and waiting to hear it.'); await tell(P, 'I still do not know what she called you. I never asked her. I thought there would be a morning for that.'); await tell(P, 'You would be taller than me by now. I have decided that you are. Your father.');
    await tell(T, await ask(T, 'What does it say?', ['That somebody is sorry.', 'It is not addressed to me.']) ? 'No. But you have read it, so now it is yours as well.' : 'They usually are, by the time they write.', 'Only you know what it says.');
  } else { await tell('', 'It takes a long time to catch. It is very good paper.'); await tell(T, 'Somebody paid eleven silver for that.'); await tell(S, 'Then somebody can come and ask me for it.', 'Nobody but Tur knows there was a letter.'); }
  await tell('', 'It gets dark while neither of you says anything.'); await tell('', 'Then, under your knees, something turns over in its sleep.'); await tell(T, 'Sava. Please get up. Get up now.');
}
export async function climbed({ L, tell, ask }: Stage) {
  const f = L.flags, rest = f.giant === 2;
  if (rest) {
    await tell('', 'It lies down on its side, the way small children do. Then there is no giant. There are only a great many little antlers, and the snow coming down on them.'); await tell(T, 'You sang to it.');
    await tell(T, await ask(T, 'Who sang it to you?', f.song ? ['The cook at that house knows it too.', 'I have always known it.'] : ['I have always known it.', 'I do not want to talk about it.']) ? 'All right.' : f.song ? 'Then it did not come from the woman who raised you.' : 'Nobody has always known a song.');
  } else { await tell('', 'It comes apart slowly, as if it were still deciding. What is left is a great many little antlers, and the snow coming down on them.'); await tell(T, 'I would have liked to know what it was crying about.'); }
  await tell(T, 'Look at the size of them. These are from the first week of a life.'); await tell(T, await ask(T, 'Where I come from, nobody is buried without theirs.', ['Who would cut them from a child?', 'How many are there?']) ? 'I stopped counting. I have never stopped before. Tomorrow I will start again, and finish.' : 'Somebody with a steady hand. Somebody who was let in at the door.');
  await tell('', 'The grave is open. In it there is a box as long as your arm. In the box there is a stone, wrapped in a blanket, so that it would weigh enough.'); await tell(S, 'Nobody is buried here.'); await tell(S, 'Nobody ever was.');
  await tell(T, await ask(T, 'Whoever writes those letters does not know that.', ['Then somebody should tell them.', 'Or they know, and they write anyway.']) ? 'That would be worse. I hope you are wrong.' : 'You say that as if it were a small errand.');
  await tell('', ['The seal is lying in the snow, torn off clean. On the back of the wax there is a second mark: a bridge with three arches.', 'You turn the broken seal over. On the back of the wax there is a second mark: a bridge with three arches.', 'The wax did not burn. It lies in the snow like a red coin. On the back there is a second mark: a bridge with three arches.'][f.letter - 1] ?? ''); await tell(T, 'That is the river city. They press it there, by the weight.'); await tell(S, 'Is it far?'); await tell(T, 'Yes.');
  const m = rest ? 'cradle' : 'antler'; L.motifs.add(m); await tell('', rest ? 'You keep one small thing from the box. It is a strip of the blanket, with a pattern on it.' : 'You keep one small thing from the snow. It is no longer than your finger.', rest ? 'New motif for your cloak: The cradle. Sava and Tur each heal when it wakes.' : 'New motif for your cloak: The antler. Heavy abilities hit harder.');
}
/** The last page of the chapter remembers what was done. */
export const EPILOGUE = (f: Record<string, number>) => ['The first snow came early that year.', ['You saw his letter burn. You remember how it began.', 'You carried a stranger\u2019s sorrow down the hill, folded in four.', 'The ash blew east, over the river, toward the city.'][f.letter - 1] ?? '', f.giant === 2 ? 'Nothing knocked in the valley that night.' : 'Something went on knocking, very quietly. Nobody told you.', ...(f.rider ? [f.rider < 2 ? 'There was one more roof at the foot of the rock.' : f.mercy === 2 ? 'At the foot of the rock, somebody lit a lantern every evening.' : 'A man without a horse went west along the road, and nobody followed him.'] : []), 'The end of chapter one'];
