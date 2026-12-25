// "Two Hundred and Fifty Caps". The room under the chapel of Bostorre, on the night without a moon.
// 1 Needs: the supper (after22) and Bidaro’s question "Who cut you?" (cutby). It cannot be played earlier: Izen has to know the house and its habits first.
// 2 Story: Izen gets below the chapel, lights candles in the dark, finds three boxes, and meets Mother Esku, who has come for her tools. Forks: how the door opens (sup), what is asked, and what becomes of Esku.
// 3 New to a player: the room (Bidaro explains the candles), how the shelves are ordered (carved beside the door, and every box repeats it), the caps, the box with the tools (Esku opens it herself).
// 4 Gain: the secret of the whole game, seen and not told; and a search in the dark with few candles.
//
// after23 1 done; esku 1 let go / 2 to Elurbide with Bidaro’s sign / 3 will say it aloud; b23_<id> opened; ask23 1 why me / 2 how many
//
// What the houses say        what is true                          the clue
//   the child had a fever     Izen was carried away uncut           the antlers in the box of year 41 are plum wood, and too light
//   Zenbar came with the house he is Beltzar’s son, the first cut    the first box of all: a boy, the stag of Odolar, "named by his father"
//   Aritz knows nothing       Aritz was cut himself                 year 20, the stag again, and he was born in the harvest guests' year
import type { Stage } from './talk';
type F = Record<string, number>; const S = 'Izen', T = 'Bidaro', E = 'Mother Esku', R = 'Irati', V = 'Steward Zenbar';
/** How many candles Izen carries down. Whoever has to climb in through the window drops some. */
export const lights = (f: F) => f.sup === 4 ? 6 : 8;
/** The way down depends on what Izen did at the supper. */
export async function door23({ tell, L }: Stage) {
  const f = L.flags; await tell('', f.sup === 1 ? 'The third night, and no moon. In the house they are still copying out the order that you spilled the wine over.' : 'Night, and no moon. The chapel stands in the courtyard like something that has been put down and forgotten.');
  await tell(T, 'Your boxes are down there. Three hundred candles for a chapel where nobody is ever buried.');
  if (f.sup === 2) { await tell('', 'Ander’s key turns without a sound. Somebody oils this lock.'); }
  else if (f.sup === 3) { await tell(R, 'Wait. It is me. You told me to stay awake.'); await tell('', 'Irati is standing in the snow in her house shoes. She has one hand on her belly, and in the other a key.'); await tell(R, 'My husband’s mother has one too. She sleeps deeply, when her head aches. Go and look, and then come and tell me. Somebody has to tell me.'); }
  else if (f.sup === 1) { await tell('', 'Steward Zenbar is standing in front of the door. He unlocks it, and then he looks at the wall.'); await tell(V, 'I am counting the stones in this wall. There are a great many. I shall not be finished before midnight.'); await tell(V, 'I have never been down there. I was told that there is nothing to count.'); }
  else { await tell('', 'The door is locked. Bidaro lies down in the snow and pulls at the grating of the small window until it gives way.'); await tell(T, 'You will fit through. I will not. I never fit through anything here.'); await tell('', 'You drop, and land on the stairs. Two of your candles roll away into the dark, and you do not find them again.'); }
}
export async function below({ tell, L }: Stage) {
  await tell('', 'It smells of honey and cold stone. You can see your own hand, and nothing else.'); await tell('', 'Beside the last step something is carved into the wall. You read it with your fingers: six long lines, one above the other, with ten notches in each.');
  await tell(S, 'Six cupboards. Ten years in each. Sixty years. That is the war.'); await tell('', 'Beside the lowest line there is an arrow. The first year is the one farthest from the stairs.'); await tell(S, 'The war is sixty years old. My father is forty. I am nineteen.'); await tell('', `You have ${lights(L.flags)} candles. Each one lights half a cupboard, five years, and it goes on burning there.`);
}
/** What a box says when a candle burns beside it. The three that matter, and enough others to find them by. */
export const BOX: Record<string, { year: number; sign: string; text: string[]; who?: string }> = {
  y1: { year: 1, sign: 'the stag of Odolar', who: S, text: ['The first box. The wood is darker than the others, from being the first.', 'A linen cap, as small as a pear. Two antlers, no longer than a finger joint, with down on them still.', '"First year. A boy. Named by his father: Zenbar."', 'Zenbar means number. He came with the house, they say. He is the first one that was ever counted here.'] },
  y20: { year: 20, sign: 'the stag of Odolar', who: S, text: ['A cap with gold thread on the hem. Somebody was proud of this child.', '"Twentieth year. A boy. Aritz. His mother held him herself."', 'My father. She held him, and she knew what for.', 'He never says yes, and he never says no. Perhaps somebody cut that off as well, and nobody noticed.'] },
  y41: { year: 41, sign: 'the stag of Odolar', who: S, text: ['The cap has never been worn. The strings are still folded.', '"Forty-first year. A child. A fever."', 'It is the day on the stone by the oak. It is my box.', 'You take the two small antlers in your hand. They weigh nothing. You scratch one with your nail, and under the paint it is plum wood.', 'She carved these. She sat down somewhere and carved them, so that nobody would go looking for me.'] },
  y8: { year: 8, sign: 'the bee of Argizar', text: ['A cap, and two antlers that have been tied together with thread.', '"Eighth year. Twins. One cap was enough."', 'There is no second box.'] },
  y15: { year: 15, sign: 'the anvil of Burdinar', text: ['"Fifteenth year. A girl. Garazi."', 'Lady Garazi, whose head aches on both sides when it snows. Nobody has ever told her why.'] },
  y33: { year: 33, sign: 'the coin of Zilarte', text: ['"Thirty-third year. A boy. He bled for two days."', 'The cap has been washed many times. It has not come clean.'] },
  y48: { year: 48, sign: 'the salt cone of Gatzaro', text: ['"Forty-eighth year. A girl. She laughed."', 'Whoever wrote that pressed so hard that the pen went through the paper.'] },
  y60: { year: 60, sign: 'the anvil of Burdinar', text: ['A new box. The cap in it is ironed, and there is nothing else.', '"Sixtieth year." The rest of the line is empty.', 'Irati’s child.'] }
};
export const EMPTY = ['A cap, and two antlers. Under them a date, and no name.', 'A cap with blue strings. "A fever", says the paper. In this house that means something else.', 'This one is smaller than the others. You close it again, very quietly.'];
export const NEED = ['y1', 'y20', 'y41'];
/** Izen has lit the last candle, and has not found everything. It costs time, not the quest. */
export async function dark23({ tell }: Stage) { await tell('', 'That was your last candle. You stand still until your eyes have got used to it, and then you take three of the old stumps from the floor.'); await tell(S, 'The first year of the war. The year my father was born. And the year I was. They must be here.'); }
export async function esku({ tell, ask, L, hide }: Stage, join: () => void) {
  const f = L.flags; hide(); await tell('', 'Somebody is coming down the stairs, slowly, one hand on the wall. She does not need a light. She has been coming here for sixty years.'); await tell(E, 'You have put my candles in the wrong places.'); await tell('', 'Mother Esku. Her good coat, and the flat box under her arm, which you were never allowed to touch, not even to dust it.');
  await tell(E, 'I have always known that you would stand here one day. I hoped that I would be dead.'); await tell('', 'She sets the box down and opens it herself. A file. A saw, no longer than a hand. Clean linen, and thread.'); await tell(S, 'My file is from there.'); await tell(E, 'Yes. There were two.');
  const q = await ask(E, 'Ask. I am too old to lie on the stairs.', ['Why not me?', 'How many?']); f.ask23 = q + 1;
  const why = async () => { await tell(E, 'Because your mother would not let go of you. All the others were asleep when I came. She was standing at a door in the snow, and she talked to you.'); await tell(E, 'I had the saw in my pocket. I walked as far as the river with you. Then I went on walking.'); }, many = async () => { await tell(E, 'Two hundred and forty-nine. The boxes stand two deep. You would have been one more.'); await tell(E, 'The first one I did because the Lady said that they would kill him otherwise. That was true. The second one I did because I had done the first.'); };
  await (q ? many : why)(); await tell(S, q ? 'And me?' : 'And the others?'); await (q ? why : many)(); await tell(S, 'You told my mother that I was dead.'); await tell(E, 'I told both of them. Somebody who mourns does not search.'); await tell('', 'It is quiet. One of the candles spits.');
  await tell(E, 'Upstairs it has begun. The girl is having her child tonight, and they are waiting for me and for this box.');
  join(); if (f.sup !== 4) await tell(T, 'I have come down. I could not lie in the snow any longer and only listen.'); else { await tell('', 'Above you there is a crack, and then a curse in another language. The window is wider now than it was.'); await tell(T, 'I fit through after all.'); }
  await tell('', 'Bidaro looks at the shelves. He takes one cap down, and puts it back exactly as it was.'); await tell(T, f.cutby === 1 ? 'You told me that you did it yourself, every Sunday. Now I see who gave you the file.' : f.cutby === 2 ? 'You said that people did it. I thought you meant strangers.' : 'You did not know why. Now we both know.');
  await tell(T, 'Sixty years long my people have been looking for these children in the snow. They were never stolen. They were sitting at the table.'); await tell(E, 'Do with me what you like. But do it soon. She is screaming already.');
  const k = await ask(S, 'What shall happen to Mother Esku?', ['Go. But the box stays here.', 'Go to Elurbide, and tell their mothers.', 'Come upstairs, and say it aloud.']); f.esku = k + 1;
  if (k === 0) { await tell(E, 'Without the box I am only an old woman who can catch a child.'); await tell(S, 'Then catch it.'); if (f.cutby === 2) await tell(T, 'That was easier for her than for them.'); }
  else if (k === 1) { await tell('', 'Bidaro takes the wooden sign from his neck, and hangs it round hers.'); await tell(T, 'Nobody will touch you while you wear that. They will only ask. That is worse.'); await tell(E, 'Two hundred and forty-nine. I know every one of them. I will begin with the first.'); }
  else { await tell(E, 'They will not believe an old woman.'); await tell(S, 'They will believe the caps.'); await tell('', 'She takes the first box from the shelf, and the last. Her hands are shaking. It is the first time that you have ever seen it.'); }
  await tell('', k === 1 ? 'You are left with the box, and with nobody who can catch a child. Upstairs the girl screams, and Bidaro is already on the stairs.' : 'Upstairs the girl screams. Then all three of you are on the stairs.', 'This is where the story stops for now. Irati’s child comes next.'); f.after23 = 1;
}
