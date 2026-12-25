// "Nobody Told the Bees". A side quest in Medune, once the river has begun to move.
// 1 Before: the last letters, and the thaw (after27). Nothing later needs it, and it stays open after the end of the war. One has to know what the three hundred little candles were for: Izen does, since the vault.
// 2 Story: Bitute's bees have left their hive, because somebody in the village is keeping something to himself. Izen follows the swarm from door to door. The last one who has not told them everything is Izen.
//   Endings: Izen tells them who Izen is / what the candles were for / nothing, and the hive stays empty with its door open.
// 3 Explained: Bitute says why one tells bees the news, what a swarm wants, and what Izen has to do. Everybody else has been met with a letter.
// 4 Gain: a light, warm day before the last meeting, something to follow instead of something to fight, and Izen says it aloud for the first time, to somebody who cannot tell anybody.
// What they say                                  -> what shows it                                        -> what is true
//   Stogis: "There is no more straw"              -> cut straw, gone grey; a blanket on the ridge          -> from up there one can see the ford, and only as long as the roof is open
//   Aludis: "I am counting what they owe me"      -> hooked letters on the slate; a primer under the table -> he is learning to write, because his boy could not
//   Both sisters: "The wind takes the boards"     -> nails bent to both sides; boards behind both houses   -> each takes one board a night, and neither knows about the other
// bee 1 follow to the ladder / 2 there / 3 to the inn / 4 there / 5 to the fence / 6 there / 7 to the shrine / 8 there / 9 over. c30_<clue> seen. sting how often. beend 1 who Izen is / 2 the candles / 3 nothing
import type { Stage } from './talk'; import { S as Snd, buzz } from './sound';
type F = Record<string, number>; const S = 'Izen', T = 'Bidaro', LU = 'Bitute', SI = 'Stogis', HY = 'Aludis', AL = 'Rastis', BE = 'Birute', DO = 'Dovile';
export const beesOpen = (f: F) => !!f.after27 && !f.bee;
/** What there is to be found at each stop. */
export const CLUES: Record<number, string[]> = { 2: ['straw', 'ridge'], 4: ['slate', 'primer'], 6: ['nails', 'west', 'east'] };
export const found = (f: F) => (CLUES[f.bee] ?? []).filter(c => f['c30_' + c]).length;

export async function begin30({ tell, ask, L }: Stage): Promise<boolean> {
  await tell('', 'The straw hive by the door is silent. She knocks on it with one finger, and waits, and knocks again.'); await tell(LU, 'Gone. All of them, at noon, when it got warm. They are sitting up there in the gable and do not want to come in.');
  await tell(LU, 'You remember that one has to tell bees everything? Who is born, who has died, who has come. If somebody keeps a thing to himself, they notice it. Then they fly out and look for it.'); await tell(S, 'And you have told them everything?');
  await tell(LU, 'Everything that I know. So it is somebody else. Somebody in this village has some news, and is sitting on it.'); const n = await ask(LU, 'They will settle where it is. But I am seventy, and they are quick.', ['I will follow them.', 'And what do I do then?']);
  if (n) await tell(LU, 'Look around. Find out what is not being said. Then say it to them, quietly. If it is true, they fly on. If it is not, they sting.');
  await tell(LU, 'Do not run after them, that offends them. Leave them a few steps of room. And bring them home before it freezes.'); L.flags.bee = 1; return true;
}
export const LEAD: Record<string, (f: F) => string[]> = {
  ludmila: f => f.bee > 6 ? ['They are coming back? Then why are they not coming in?'] : ['The hive is swept, and I have rubbed it with balm. They only have to want to.'],
  turl: f => f.bee > 6 ? ['I counted three houses. There are two of us who do not live in one.'] : ['Where I come from, one tells it to the goats. They do not go anywhere. They only look at one until one is ashamed.'],
  simon: f => f.bee === 2 ? ['They are sitting on my ladder. Good. Then I cannot go up.', 'The roof? There is no more straw. That is all. When there is straw, I shall finish it.'] : f.bee > 2 ? ['I shall close it before the summer. Not today. Today there is such a clear view.'] : ['Bees? In that case I shall work down here today.'],
  hynek: f => f.bee === 4 ? ['Bees under my roof. As long as they do not order anything.', 'The slate? I am only counting up what they owe me. That takes the whole evening.'] : f.bee > 4 ? ['\u201cJug\u201d has three letters. I had always thought that it would need more.'] : ['I have work to do. In the evenings too. Especially in the evenings.'],
  beta: f => f.bee === 6 ? ['The fence is getting thinner. That is the wind. The wind does that, at night.', 'I would mend it. But it is her fence.'] : f.bee > 6 ? ['Tonight we are going to do it by daylight. I mean, tomorrow. You know what I mean.'] : ['If you see my sister, tell her that the wind has got worse.'],
  dora: f => f.bee === 6 ? ['The wind has taken another board. A strange wind. It only ever takes one.', 'I built it in one night. It may take a bit longer to blow away.'] : f.bee > 6 ? ['She had eleven. I had only nine. I want a second look at that.'] : ['I sleep badly. That is the wind.'],
  alois: f => f.bee === 4 ? ['I have a pupil in the evenings. I have promised him to say that I have none.'] : [] };

export async function look30({ tell, L }: Stage, id: string) {
  const f = L.flags; f['c30_' + id] = 1; Snd.leaf();
  if (id === 'straw') { await tell('', 'Straw, cut and tied in bundles. There is enough of it for half a roof. It has gone grey on the outside. It has been lying here since autumn.'); }
  if (id === 'ridge') { await tell('', 'Up on the ridge, exactly where the new roof stops, there is a folded blanket. Somebody sits there. Not for a moment, but for whole evenings.'); await tell('', 'You go to the place below it and look the same way. Between two hills something is glittering. It is the river, just where the ford is.'); }
  if (id === 'slate') { await tell('', 'The slate from the bar, full from top to bottom. No jugs, no strokes. Only one letter, over and over again, and every one of them is a little less crooked.'); await tell('', 'It is a k. It has a small hook that does not belong there.'); }
  if (id === 'primer') { await tell('', 'This is the table with the short leg. It is standing quite straight today. Somebody has pushed a thin book under it, in a hurry.'); await tell('', '\u201cMy First Letters\u201d, it says on the back. Between the pages there is chalk dust, and a print of a very large thumb.'); }
  if (id === 'nails') { await tell('', 'There are more gaps than boards. The wind breaks wood. Here somebody has pulled the nails out, and put them neatly on the post.'); await tell('', 'Half of them are bent to the left, and the other half to the right.'); }
  if (id === 'west') { await tell('', 'Behind Birute\u2019s firewood there are boards. They are covered with a cloth, as if they were asleep. You count eleven.'); }
  if (id === 'east') { await tell('', 'Dovile has nine boards standing behind her rain barrel. Beside them there is a pair of house shoes with mud on them, up to the ankle.'); }
}
const ASK30: Record<number, { q: string; o: [string, string, string]; ok: number }> = {
  2: { q: 'What is Stogis not telling?', o: ['He has run out of straw.', 'From his roof he can see the ford.', 'He is afraid of the ladder.'], ok: 1 },
  4: { q: 'What is Aludis not telling?', o: ['He is learning to write.', 'He wants the money for the four jugs.', 'He is going to close the inn.'], ok: 0 },
  6: { q: 'What is happening to the fence?', o: ['Birute is stealing it from her sister.', 'Dovile is sorry that she built it.', 'They are both taking it down, and neither knows.'], ok: 2 } };
/** Izen speaks to the swarm. True if it flies on. */
export async function tell30({ tell, ask, L }: Stage): Promise<boolean> {
  const f = L.flags, a = ASK30[f.bee]; if (found(f) < CLUES[f.bee].length) { await tell('', found(f) ? 'They hum, and wait. You know something, but not enough to say it aloud.' : 'They hum, and wait. You have nothing to tell them yet.'); return false; }
  const n = await ask(S, a.q, [...a.o, 'Say nothing yet.']); if (n === 3) return false;
  if (n !== a.ok) { f.sting = (f.sting ?? 0) + 1; Snd.dodge(); buzz('wrong'); await tell('', ['The humming goes up by one note. Then something hits your ear, small and hot.', 'This time it is the thumb. They are very exact.', 'The nose. Behind you, somebody is trying not to laugh.', 'You are stung again. By now there is not much of you left that has not been.'][Math.min(3, f.sting - 1)]); return false; }
  Snd.glint(); buzz('good');
  if (f.bee === 2) { await tell(S, 'He has enough straw. But when the roof is finished, he will not be able to see the ford any more.'); await tell('', 'The humming becomes deep and quiet. At the foot of the ladder somebody has stopped sorting nails.'); await tell(SI, 'He is lying down there. I know that one cannot see him. I can see where.'); const k = await ask(SI, 'One does not leave a roof open for that. It is unprofessional.', ['Put a window in it.', 'Leave it open until you are ready.']); if (k) await tell(SI, 'It is raining in on my bed, courier. Well. It is not raining very hard.'); else { await tell(SI, 'A window. In a straw roof.'); await tell('', 'He looks up for a long time. He is already measuring.'); f.pane = 1; } }
  if (f.bee === 4) { await tell(S, 'Aludis is learning to write.'); await tell('', 'Something falls over inside. Then he is standing in the door, and there is chalk on his sleeve, on his chin and on one of his ears.'); await tell(HY, 'So now the whole street knows. My Rokas could not write, because I needed him at the taps. He had to send me a picture.'); await tell(HY, 'I should like to answer him. I know that nobody will come and fetch it. I should like to have written it, that is all.'); await tell(S, 'How far have you got?'); await tell(HY, 'As far as k. Rastis says that I make the hook quite wonderfully.'); }
  if (f.bee === 6) { await tell(S, 'They are both taking the fence down. One board every night. Each of them thinks that nobody sees it.'); await tell('', 'On both sides a door opens. On both sides somebody is holding a pair of pliers behind her back.'); await tell(BE, 'You?'); await tell(DO, 'I? You!'); await tell(BE, 'I thought that it was the wind!'); await tell(DO, 'I told you that it was the wind so that you would not notice that it was me!'); await tell('', 'They look at what is left. It is four boards and a post.'); await tell(DO, f.sis19 === 1 ? 'He would have been so offended that he had to miss this.' : 'Do you still have plums?'); await tell(BE, 'Come in. No. Come through.'); }
  f.bee++; return true;
}
/** The bees come down on Izen's own head. */
export async function last30({ tell, ask, L }: Stage) {
  const f = L.flags; await tell('', 'They fly once round the shrine. Then the humming is very close, and the light turns brown. Something settles on your scarf, warm and heavy, like a hand.'); await tell('', 'It is all of them. They are sitting on the two places where nobody is allowed to touch you.');
  await tell(T, 'Do not move. Do not even think of moving.'); await tell(LU, 'So it is you. The one who brings everybody else their news.'); await tell('', 'She has come across the road with the empty hive in her arms. She stops, and turns round, so that she is looking at the pond.'); await tell(LU, 'I am rather deaf on this side. Go on. They only want to hear it once.');
  const o = ['\u201cI know who I am.\u201d', '\u201cI know what the candles were for.\u201d', 'Say nothing.'], n = await ask(S, 'What do you tell them?', o); f.beend = n + 1;
  if (n === 0) { await tell(S, 'Under this scarf there are two horns. I file them down on Sundays. I have done it since I was six.'); await tell('', 'The humming does not change at all.'); await tell(S, 'My mother washes other people\u2019s shirts, and my father writes letters to a stone. The stone is me. My name is Izen, and I am not dead.'); await tell('', 'You have never said it before. It is quite short.'); await tell(LU, 'Well. They have been sitting on it for some time now. I do not think that it was news to them.'); await tell('', 'She still has not turned round. But she holds the hive out behind her, and one after another they go in.'); }
  if (n === 1) { await tell(S, 'Three hundred candles, no thicker than a finger. The great houses burn one for every child whose antlers they have cut off. They light them once a year, and tell nobody. That is why nobody down here has ever heard a bell.'); await tell('', 'Her back becomes very straight.'); await tell(LU, 'I have poured them for thirty years. I thought that they were for something beautiful.'); await tell('', 'She sets down the hive. She needs both hands for her apron. Behind you they are already going in, one after another.'); await tell(LU, 'This year I shall make them as thick as an arm. And then they will stand down here, on the road, where one can see them.'); f.thick = 1; }
  if (n === 2) { await tell('', 'You say nothing. You are good at it. It is the first thing that you ever learned.'); await tell('', 'They wait for a while. Then your head becomes light, and cold. A brown cloud goes up over the roofs, over the hill, and gets smaller.'); await tell(LU, 'So. They are not angry. They only do not stay where nothing is said.'); await tell('', 'She puts the empty hive back beside the door, with the opening towards the road.'); await tell(LU, 'I shall leave it standing. One can always come and say it later.'); }
  if (n < 2) await tell(LU, (f.sting ?? 0) > 2 ? 'And now sit down. I have never seen an ear like that. I have vinegar.' : f.sting ? 'And hold still. You have a sting there. It looks good on you, but it has to come out.' : 'Not one sting. They must like you. They do not even like me.');
  f.bee = 9;
}
/** What people say when the swarm is home again. */
export const AFTER30: Record<string, (f: F) => string[]> = {
  ludmila: f => [f.beend === 1 ? 'I heard nothing, the other day. But whatever I did not hear, I should like you to know that there is always a bed here.' : f.beend === 2 ? 'I have written to the great house. No more wax. It was the shortest letter that Rastis has ever helped me with.' : 'Still empty. I knock every morning. It would be rude not to.'],
  simon: f => [f.pane ? 'A window in a straw roof. The whole village comes to laugh at it. Then they all want to look through it once.' : 'I am closing it, one row a week. One can get used to that, I think. He would laugh.'],
  hynek: () => ['I have got as far as \u201cDear Rokas\u201d. That is the hardest part. It is two words, and one of them has the hook.'],
  beta: () => ['We have made a table out of it. It wobbles. She hammered in the nails, one can see that.'], dora: () => ['The table wobbles because she sawed the legs. We have not had such a good quarrel for years.'] };
