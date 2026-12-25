// Here Lies Nobody: the climb to the oak, the stone, the letter, what was listening, and the box that was too light for a grief of nineteen years.
import type { Stage } from './talk';
const T = 'Bidaro', S = 'Izen', P = 'The letter';
/** What was done with the letter: 1 left on the grave, 2 opened, 3 burned. `brush` sweeps the leaves from the stone. */
export async function stone({ L, tell, ask, hide }: Stage, brush: () => Promise<void>) {
  const f = L.flags;
  await tell(T, 'Tell me again what we know. I walk better when I count.');
  await tell(S, 'A rich man lost a child, nineteen years ago. It was buried in Smallrest, with the other small ones. Eight winters ago he came at night, dug up the box, and took the box and the stone up here.');
  await tell(T, 'Why here?'); await tell(S, 'Look down. You can see every window of the great house. So from every window, he can see the oak.');
  await tell(T, await ask(T, 'Then he lives there. Or he did. And you still want to stay?', ['Eleven tines. I want to be gone before dark.', 'Seven couriers never came back. I want to know why.']) ? 'Yes. I would also want to know that, if I were the eighth.' : 'That is a good reason. It is not the one you walked so fast for.');
  await tell('', 'A small stone stands between the roots. Somebody has swept it by hand, more than once. The leaves have come down again.');
  await tell(T, 'No name. In Velmar, is that an insult?'); await tell(S, 'It means that the child died before anybody could give it one.'); await tell(T, 'Then it has no answer at the door. When we die, the Doorkeeper asks for our name, and what we still owe.'); await tell(S, 'He asks us the same. I did not know that he was yours, too.'); await tell(S, 'There should be a date.'); hide(); await brush();
  await tell(S, '\u201cThe first snow, in the forty-first year of the war.\u201d'); await tell('', 'You do not get up.');
  if (await ask(T, 'What is it?', ['That is the day I was born.', 'Nothing. My knees are cold.'])) { await tell(T, 'You have read stones aloud all day, and your knees were never cold.'); await tell(S, 'It is my birthday. That is all.'); }
  await tell(T, 'Who told you the day?'); await tell(S, 'Mother Esku. She found me beside the road, that night, in the snow. She says that nobody came looking for me.');
  await tell(T, 'So on one night, one child was lost here, and one child was found.'); await tell(S, 'It snowed on a lot of children that night.'); await tell(T, 'I am sure that it did. I am only counting.');
  const c = await ask('', 'The letter is in your hand. The father asked for two things: put it on the grave, and do not open it.', ['Leave it on the grave.', 'Break the seal and read it.', 'Burn it.']); f.letter = c + 1;
  if (c === 0) await tell(S, 'There. It has arrived. Somebody should be able to say that, once in nineteen years.', 'You leave the letter against the stone.');
  else if (c === 1) {
    await tell(P, 'My child'); await tell(P, 'It is the nineteenth autumn, and the wheat was good. I never know how to begin, so I begin with the wheat');
    await tell(P, 'The woman who carried you out into the snow came back alone. She said that you were dead. I did not ask to see you. I have been sorry for that every day since');
    await tell(P, 'I never asked your mother what she had called you. I thought that there would be a morning for that'); await tell(P, 'You would be taller than I am by now. I have decided that you are'); await tell(P, 'Your father');
    if (await ask(T, 'What does he write?', ['That he is sorry.', 'It is not meant for me.'])) await tell(T, 'No. But you have read it to the end.', 'You will remember what the letter says.'); else { await tell(T, 'To whom?'); await tell(S, 'To nobody. That is the trouble with it.', 'You will remember what the letter says.'); }
  } else { await tell(S, 'Seven people carried this, and seven people are gone. I do not want there to be a ninth.'); await tell(T, 'And the father?'); await tell(S, 'He can be angry with me. I am easy to find. I am the one who came back.', 'You burn the letter without reading it.'); }
  await tell('', 'It gets dark. The ground under the stone begins to move.');
  await tell(T, 'Izen. Take your hand off the ground. Slowly.'); await tell(S, 'What is down there?');
  await tell(T, 'You saw the little antlers cut into those gravestones. Somebody sawed them off those children. Where I come from, a child is buried with its antlers. Without them it does not know who it is, and it cannot sleep.');
  await tell(S, 'But they lie down in Smallrest.'); await tell(T, 'They did. Then somebody began to bring kind words up here, every autumn, for one child. The others have heard it. They have come to listen.');
  await tell(S, 'How many?'); await tell('', 'The earth breaks open. Hundreds of antlers, none longer than a finger, climb over each other until they have the shape of one giant child.'); await tell(T, 'All of them.');
}
/** After the giant. `aloud` is set when it was the letter that let the children sleep. */
export async function climbed({ L, tell, ask }: Stage) {
  const f = L.flags, rest = f.giant === 2;
  if (rest) {
    await tell('', 'It lies down on its side, the way small children do. Then there is no giant. There are only a great many little antlers, and the snow coming down on them.');
    if (f.aloud) { await tell(T, 'You read it to them. It was written to somebody else.'); await tell(S, 'It says \u201cmy child\u201d. None of them had ever been called that.'); }
    else { await tell(T, 'You sang to it.'); await tell(T, await ask(T, 'Who sang it to you?', f.song ? ['The cook at the great house knows it too.', 'I have always known it.'] : ['I have always known it.', 'I do not want to talk about it.']) ? f.song ? 'Nobody has always known a song.' : 'All right.' : f.song ? 'Then it did not come from the woman who raised you.' : 'Nobody has always known a song.'); }
  } else { await tell('', 'It comes apart slowly, as if it were still deciding. What is left is a great many little antlers, and the snow coming down on them.'); await tell(T, 'They came to hear something kind. I would have liked to give them that.'); }
  await tell(T, 'I tried to count them. I stopped. I have never stopped before.');
  await tell('', 'The grave is open. In it there is a box as long as your arm.'); await tell(T, 'We should close it. It is not ours.'); await tell(S, 'It is too heavy on one side.');
  await tell('', 'You lift the lid. There is a round stone from a river, wrapped in a baby\u2019s blanket.'); await tell(S, 'There is no child in here. There never was.');
  await tell(T, 'Then somebody chose a stone that weighs as much as a child. And let the father bury it.');
  const c = await ask('', 'The blanket has a red border, with a row of small birds. Your scarf has the same birds on the inside, where nobody sees them.', ['Show Bidaro the scarf.', 'Pull the scarf tighter.']); f.birds = c + 1;
  if (c) { await tell(S, 'It is a common pattern.'); await tell(T, 'I did not ask.'); await tell(S, 'It is a very common pattern.'); }
  else { await tell(T, 'Where did you get this?'); await tell(S, 'Mother Esku says that she bought it at a fair.'); await tell(T, 'Then we should ask who else was at that fair.'); }
  await tell(S, 'He thinks that his child is in here. He has written to a river stone for nineteen years.'); await tell(T, 'Somebody should tell him.'); await tell(S, 'I carry letters. This is only the answer.');
  await tell('', ['The seal of the letter lies in the snow, torn off clean. A second mark is pressed into the back of the wax: a bridge with three arches.', 'You turn over the broken seal. A second mark is pressed into the back of the wax: a bridge with three arches.', 'The wax did not burn. It lies in the snow like a red coin. A second mark is pressed into the back: a bridge with three arches.'][f.letter - 1] ?? 'A second mark is pressed into the back of the wax: a bridge with three arches.');
  await tell(T, 'You have seen that before.'); await tell(S, 'Every letter from Hirubi has it. The river city. Three days on foot. That is a long way for eleven tines.');
  const m = rest ? 'cradle' : 'antler'; L.motifs.add(m); await tell('', rest ? 'You keep one small thing from the box. It is a strip of the blanket, with the birds on it.' : 'You keep one small thing from the snow. It is no longer than your finger.', rest ? 'New motif for your cloak: The cradle. Izen and Bidaro each heal when it wakes.' : 'New motif for your cloak: The antler. Heavy abilities hit harder.');
}
/** The last page of the chapter remembers what was done. */
export const EPILOGUE = (f: Record<string, number>) => ['The first snow came early that year.', ['You saw his letter burn, and you never learned what it said.', 'You carried a stranger\u2019s sorrow down the hill, folded in four.', 'The ash blew east, over the river, toward the city.'][f.letter - 1] ?? '', f.giant === 2 ? 'Nothing knocked in the valley that night.' : 'Something went on knocking, very quietly. Nobody told you.', ...(f.rider ? [f.rider < 2 ? 'There was one more roof at the foot of the rock.' : f.mercy === 2 ? 'At the foot of the rock, somebody lit a lantern every evening.' : 'A man without a horse went west along the road, and nobody followed him.'] : []), 'The end of chapter one'];
