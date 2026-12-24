// "Under the Falls": a wedding that was laid for forty, on the evening before the war.
// hall0 the hall has been entered; s0, s1, s2 the three pictures; host: 1 broken, 2 asleep; hall: 1 closed up again, 2 the village told, 3 left to Tur; own: 1 told Tur what the shadow showed, 2 did not
import type { Stage } from './talk'; import type { Cave } from './cave';
/** What is still open, for the page that says what to do next. */
export const HALL = (f: Record<string, number>) => f.hall0 && !f.host ? (f.s2 ? 'Whoever sits at the table under the falls is awake now.' : 'There are three broken pictures in the hall under the falls. A lantern might put them together.') : '';
const T = 'Tur', H = 'The host';

/** The way in, beside the fourth letter. Resolves to true when they go. */
export async function crack({ L, tell, ask }: Stage): Promise<boolean> {
  const f = L.flags; if (f.hall === 1) { await tell('', 'A stone, leaning against the rock. It looks as if it has been there for a hundred years.'); return false; } if (f.hall0) return (await ask('', f.host ? 'The way in behind the water. No light comes from it now.' : 'The way in behind the water. It smells of candles.', ['Go in.', 'Not now.'])) === 0;
  await tell('', 'There is a crack in the rock beside the water. Cold air comes out of it, and it smells of candles.');
  if (!f.tur || !f.asleep) { await tell('Sava', f.tur ? 'Somebody has been burning good wax in there. I will look when nothing is knocking under a field.' : 'It goes a long way in. I would like somebody behind me before I try it.'); return false; }
  await tell(T, 'That is beeswax. Church candles.'); await tell('Sava', 'One of the letters said that. He lit two candles behind the water, and somebody kept them burning.'); if (await ask(T, 'Letters. And who keeps candles for fifteen years?', ['Let us ask them.', 'Not today.'])) return false; await tell(T, 'I will take the lantern first. No. You take it. You are shorter.'); return true;
}
/** The first steps inside. */
export async function inside({ L, tell }: Stage, C: Cave) {
  L.flags.hall0 = 1; await tell('', 'It is not a cave. Somebody has swept it.'); await tell(T, 'Hold the light up.'); await tell('', 'On the wall there are people, painted in red. Every second one has antlers.'); await tell(T, 'They are walking together.'); await tell('Sava', 'Is that so strange?'); await tell(T, 'I am fifty-one years old. I have never seen it. Not even drawn.'); C.post(650, 850);
}
const PAGE = ['For the wedding of Danica, of Velmar, and Oren, of the Rohati. Forty guests. Twenty from her side of the mountains, and twenty from his.', 'The names are in two columns, in the same hand. Halfway down the left side is one that Sava can read without the lantern: Dravic.'];
export async function list({ L, tell, ask }: Stage) {
  const f = L.flags; await tell('The guest list', PAGE[0]); await tell('The guest list', PAGE[1]); if (f.list) return; f.list = 1;
  await tell(T, 'What is the date?'); await tell('Sava', 'The last day of October. Sixty years ago.'); await tell(T, 'The war began on the last day of October.'); if (await ask('', 'Nobody says anything for a while.', ['A Dravic, at a Rohati wedding.', 'They were on their way here.'])) await tell(T, 'Forty people on the road, dressed for dancing. Yes. That is how it would have begun.'); else await tell(T, 'Perhaps they were friends of the bride. Perhaps you should not say that name so loudly in this valley.');
}
export async function seated({ L, tell, ask }: Stage) {
  if (L.flags.host) return tell('', L.flags.host === 2 ? 'The chair is empty. Somebody has folded the napkin.' : 'The chair is empty. There is wax on the floor, and it is still warm.');
  if (await ask('', 'A figure sits at the head of the table. It has antlers, and it is made of wax. At least, it is covered with it.', ['Touch it.', 'Leave it alone.'])) return; await tell('', 'It is warm.'); await tell(T, 'Take your hand away. Slowly.'); await tell('', 'Its eyes stay shut. There are candles on its antlers, and every one of them has been trimmed today.');
}
/** Before a broken picture. Resolves to true when they want to try. */
export async function boards({ L, tell, ask }: Stage, n: number): Promise<boolean> {
  const f = L.flags; if (f['s' + n]) { await tell('', ['On the wall a stag stands, whole again.', 'On the wall two people hold hands under the sun. One of them has antlers.', 'On the wall there are two people, and between them a place for somebody small.'][n]); return false; }
  if (!f.s0 && !f.s1 && !f.s2) { await tell('', 'Pieces of carved wood stand on iron rods. Somebody has broken a picture with an axe. Somebody else has picked up every piece.'); await tell(T, 'Move the lantern again. Did you see that? The shadows moved.'); }
  else await tell('', n === 2 ? 'This one is broken into the smallest pieces. Whoever held the axe was angriest here.' : 'Another broken picture, set up piece by piece.');
  return (await ask('', 'The wall behind it is bare.', ['Move the lantern.', 'Leave it.'])) === 0;
}
/** What they make of each picture. */
export async function seen({ L, tell, ask }: Stage, n: number) {
  const f = L.flags; f['s' + n] = 1; const count = (f.s0 ?? 0) + (f.s1 ?? 0) + (f.s2 ?? 0);
  if (n === 0) { await tell('', 'The candles beside it light by themselves, one after another.'); await tell(T, 'The stag. My mother drew it on the bread.'); await tell('Sava', 'There is a woman in the village who scratches it into her spoons.'); await tell(T, 'Then somebody taught her grandmother to bake.'); }
  else if (n === 1) { await tell('', 'The candles light. Two people hold hands under the sun.'); if (await ask(T, 'That is a wedding. That is how we draw it.', ['Which of them is the bride?', 'Somebody did not like it.'])) await tell(T, 'Somebody with an axe. And then somebody with a great deal of patience.'); else await tell(T, 'You can see their hands. Does it matter?'); }
  else {
    await tell('', 'Two parents, and a child between them. The child in the picture was cut out long ago. The shadow in its place is Sava\u2019s own.'); await tell('', 'It has two small antlers.'); await tell('Sava', 'There were others.'); await tell('', 'Tur is at the other end of the hall, with his back to you. He heard something in your voice.');
    f.own = await ask(T, 'What did it show you?', ['A child with antlers, and two parents holding its hands.', 'Nothing. It is too badly broken.']) + 1; if (f.own === 1) await tell(T, 'A child of both. We were told that they do not live. We were told so very firmly.'); else { await tell(T, 'A pity.'); await tell('', 'He does not ask again. He looks at your scarf a little too long, and then at the floor.'); }
  }
  if (count === 3) await tell('', 'Every candle in the hall is burning. At the table, a chair is pushed back.'); else if (count === 2) await tell('', 'Something at the table has turned its head. It was facing the other way before.');
}
export async function risen({ tell, ask }: Stage): Promise<boolean> {
  await tell(H, 'You have come. Two of you. The others are behind you on the road?'); if (await ask(H, 'It has been such a long evening.', ['Nobody else is coming.', 'Who are you waiting for?'])) await tell(H, 'Everybody. They said to keep it bright, so that nobody would lose the way.'); else await tell(H, 'No. No, they are only late. It is the snow.');
  await tell(T, 'Old man. You can put out the candles.'); await tell('', 'The wax cracks along his arms as he stands up. He is much taller than the chair.'); return (await ask(H, 'Nobody puts out the candles.', ['Stand your ground.', 'Step back, for now.'])) === 0;
}
/** After it is quiet: who should know? */
export async function dark(s: Stage, C: Cave, won: 'rest' | 'won') {
  const { L, tell, ask } = s, f = L.flags; f.host = won === 'rest' ? 2 : 1; C.leave(); L.motifs.add('candle');
  if (won === 'rest') { await tell('', 'He sits down on the floor like somebody who has been on his feet all day. By the time Tur has taken off his cloak to cover him, there is only wax.'); await tell(T, 'He asked me if it was morning.'); await ask(T, 'I said yes. It is not, is it?', ['It is somewhere.', 'It was a kind thing to say.']); }
  else { await tell('', 'The wax breaks. There is nothing inside it at all, except a small folded card with the number forty.'); await tell(T, 'He laid a place for me. Did you see? He moved a chair.'); }
  await tell('', 'You take one candle from the table. The wick is black, and still warm.', 'New motif for your cloak: The candle. When it wakes, the enemy cannot pretend to strike until your next turn.');
  const c = await ask(T, 'Now there are two people alive who know that this was here. What do we do with it?', ['Close it up, and let it sleep.', 'Tell the village. They should see it.', 'It is yours as much as ours. You decide.']); f.hall = c + 1;
  if (c === 0) { await tell(T, 'People with axes have been here once. Yes.'); await tell('', 'You roll a stone in front of the crack. From outside it looks like any other rock.'); }
  else if (c === 1) { await tell(T, 'And when somebody brings another axe?'); await tell('Sava', 'Then there will be people standing in front of it.'); await tell(T, 'You have a high opinion of people. I hope that it is catching.'); }
  else { await tell('', 'It takes him a long time to answer.'); await tell(T, 'Then it stays open, and we tell nobody. Some night my daughter will walk in here, and see that wall.'); await tell(T, 'I would like to be the one who holds the lantern.'); }
}
/** What people say about it later, once each. */
export const TALKED: Record<string, [string, string, string]> = {
  vesna: ['You have candle wax on your sleeve. There is no church up at the falls. I will not ask, and you will not tell me, and we will both sleep.', 'I went up to the falls. I am seventy, and I climbed. My spoon is on that wall. My mother\u2019s stag, exactly. Who taught whom, do you think?', 'Your friend asked me how my mother made the stag. He knew the last line before I drew it.'],
  radim: ['A stone has moved, up behind the water. Sixty years I have fished there. Good. Leave it so.', 'Half the village has been up there. The other half says that it is a Rohati trick. They are the ones who came back crying.', 'Sixty years ago my father had an invitation. He burned it the next morning. He never told us to what.'] };
