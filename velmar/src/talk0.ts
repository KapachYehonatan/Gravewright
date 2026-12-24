// The prologue, written as it is played.
import type { Night } from './night'; import type { Stage } from './talk';
const M = 'Milena', C = 'Bozena', J = 'Janek', Z = 'Kazimir', O = 'Baba Orsha';
export async function wake({ tell, ask }: Stage, N: Night) {
  await tell(C, 'You had a child this morning, Milena. You should be lying down.'); await tell(M, 'Is it asleep?'); await tell(C, 'Like a loaf. I have looked at the two little bumps on its head all evening. I have decided that they are bumps.');
  if (await ask(C, 'It has your chin. That is all anybody needs to know.', ['They are antlers, Bozena.', 'Thank you.'])) await tell(C, 'Do not thank me. Thank me by going.'); else await tell(C, 'Thirty years I have cooked in this house. I know what I am not saying.');
  await tell(C, 'They will dance up there until the wine is gone. Kazimir will be at the small door, past the garden, with the midwife.'); await tell(M, 'And if somebody sees its head?'); await tell(C, 'Then it is a Rohati, and it is dead, and so are you. So nobody sees its head.'); await tell('', 'You put the child under your cloak. It is heavier than it was this morning.'); N.wake = .55;
  await tell(C, 'It is stirring. Hum to it. The old one, that your mother had.');
}
export async function hushed({ tell }: Stage, good: boolean) { if (!good) return tell(C, 'Slower. It is not in a hurry, and neither is the song.', 'Wait until the four diamonds touch the star.'); await tell(C, 'There. It knows you.'); await tell(C, 'The cold will wake it, and running, and light. When it stirs, stop and hum. Now go, before I start crying into the bread.'); }
export async function outside({ tell }: Stage) { await tell(M, 'Marek has the lower path, and old Luka has the upper one. They are kind men, and they would carry me straight back to bed.'); await tell(M, 'So their light must not fall on me.'); }
export async function janek({ tell, ask }: Stage, N: Night) {
  const f = N.flags; await tell(J, 'Milena? They said you had a fever. You are standing in the snow.'); const c = await ask(J, 'What are you holding?', ['Laundry.', 'Nothing that concerns the stables.', 'Look, if you want to know.']); f.janek = 1;
  if (c === 0) { await tell(J, 'You are doing laundry. Tonight. With a fever.'); await tell(J, 'Take my scarf, at least. You can wash it if you like.', 'The child is warmer now. It will wake more slowly.'); f.scarf = 1; N.ease *= .6; }
  else if (c === 1) { await tell(J, 'No. Of course. I only thought that we were friends.'); await tell('', 'He goes back to the horses. He does not look round.'); }
  else { await tell('', 'He looks for a long time. The child looks back at him.'); await tell(J, 'That is a Rohati. My brother is at the front, killing those.'); await tell(J, 'It has hiccups.'); await tell(J, 'Marek! The grey mare is out! Down by the road, quick!', 'Marek leaves the lower path. Janek will remember tonight.'); f.told = 1; N.watch[0].gone = true; }
  const o = N.who('janek'); o.x = 1500; o.y = 1330;
}
const LINES: [string, string][] = [['Milena? You gave me a fright. What are you doing out of bed?', 'Come. Lean on me. Nobody has to hear about it.'], ['Again? You will catch your death, girl.', 'Back inside. I will say I saw a fox.'], ['I am too old to be this worried about you.', 'Come on. Slowly. Mind the step.']];
export async function caught({ tell }: Stage, N: Night, who: string) { const l = LINES[Math.min(2, N.caughtN)]; await tell(who, l[0]); await tell(who, l[1], N.caughtN === 1 ? 'Wait behind the hedge until the light has passed.' : ''); }
export async function smallDoor({ tell, ask }: Stage, N: Night) {
  const f = N.flags; await tell(Z, 'You are walking. You should not be walking.'); await tell(M, 'You said the small door. I came to the small door.'); await tell('', 'He holds the lantern so that its light falls on everything except the child.');
  if (await ask(M, 'Kazimir.', ['Look at your child.', 'You do not have to look.'])) { await tell(Z, 'I will. I want to. Not tonight.'); await tell(Z, 'Tell me it has your eyes.'); } else { await tell('', 'He looks. It is some time before he remembers to breathe.'); await tell(Z, 'They are so small. I thought they would be terrible, and they are so small.'); f.looked = 1; }
  const b = await ask(Z, 'There has to be somebody, Milena. A grandmother. Somebody who never said. Whose blood is it?', ['Mine, maybe. Nobody writes us down.', 'Yours, maybe.', 'It is ours.']); f.blood = b;
  await tell(Z, ['Then I never heard you say so. And nobody else will, either.', 'There has never been a Rohati in this house. I would know. There are portraits.', 'Yes. Yes, it is.'][b]);
  await tell(O, 'My horse is cold, and so am I. Give it here, girl.'); await tell(M, 'Where will you take it?'); await tell(O, 'Far away. Where nobody counts the children.'); await tell('', 'She holds out her arms. She has done this before.');
  f.words = await ask(M, 'You have time for one thing.', ['Stay warm. Stay quiet. Stay alive.', 'There is nothing wrong with you.', 'I will come and find you.']); await tell('', 'The child holds your finger. Then it holds the edge of the old woman\u2019s shawl instead.'); await tell(O, 'I heard it. I will remember it, if nobody else does.');
}
export const VERSES = ['Baba Orsha came back alone. She told Milena that the child had died in the snow. Then she told Kazimir.', 'It was a lie. She had hidden the child far away, and she raised it as her own. She called it Sava.', 'Sava grew up, learned to hide two small antlers, and became a courier. Sava was never told the rest.', 'Nineteen years later'];
