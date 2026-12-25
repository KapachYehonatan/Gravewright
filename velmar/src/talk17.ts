// "The Twelfth Cord". A blind woman counts on knotted cords, one for each village. Eleven of them agree with what people say. The twelfth hangs in the dark, and nobody has been told about it for sixty years.
// here 7; vil 1 been here; felt 1 Hontza has touched Izen's head; v17_<who> 1 talked; c1 1 found Igara's winter; c2 1 felt the twelfth cord; c3 1 found the winter of Izen's birth; told17 1 Izen said it, 2 kept silent
// shut 1 Oreina is shut in; wait 1 the figure was broken, 2 it lay down; twelve 1 everybody was told by Izen, 2 Hontza told them herself, 3 Izen carries the cord away; after17 1
//
// What is false or missing                               what shows it                                             where it can be felt or heard
//   "The stolen children are ours" (everybody)            eleven cords hold nine loops, the twelfth holds hundreds   Hontza says nine; the twelfth cord itself
//   "Somebody must miss them"                             the twelfth cord has no round knot: nobody there was born  the cord; Katamo was never given a single name
//   "They are children, and they are cold" (the beds)     the oldest would be sixty                                  Kastor builds the beds, and has done the sum
//   "The beds are for them"                               other children are sleeping on benches tonight             the skaters on the pond
//   "They are kept in a mine" (Katamo)                       a rumour. Nobody has ever seen it                          Katamo has it from a man who has it from a man
// Winter of Igara's daughter: the one AFTER the twins. The cord is felt from this winter backwards, so it comes BEFORE them under the finger.
import type { Stage } from './talk'; import { S as Snd } from './sound'; import type { Truth } from './truths';
type F = Record<string, number>; const S = 'Izen', T = 'Bidaro', O = 'Hontza';
/** What a winter on a cord may hold: r a birth, l a death, o a child that was taken, t the small tight knots. */
export type Winter = string;
/** The cord of Elurbide, from this winter backwards. */
export const OURS: Winter[] = ['r', 'l', 'rl', '', 'r', 'll', 'r', 'l', 'r', 'o', 'rl', 'l', 'r', '', 'lr', 'r', 'll', 'r', 'l', 'rl', 'r', 'l', '', 'rl', 'l', 'r', 'lll', 'l', 'r', 'l', 'r', 'lo', 'rr', 'o', 'l', 'rl', 'r', 'l', '', 'r'];
export const VYDRA = 31;
/** The cord of no village. */
export const TWELFTH: Winter[] = Array.from({ length: 40 }, (_, i) => (i < 20 ? 't' : '') + 'o'.repeat([4, 6, 5, 3, 7, 5, 4, 6, 5, 5][(i * 7) % 10])); TWELFTH[19] = 'oooot';
export const BORN = 19;

export async function morning({ tell, L }: Stage) {
  L.flags.vil = 1; await tell('Oreina', 'This is Elurbide. That is our house, that is the pond, and that goat bites.'); await tell(S, 'What are the small blankets for?');
  await tell(T, 'They are aired every morning, in all eleven villages. For the stolen children. If they come home, the beds should be dry.'); await tell(T, 'I helped to carry them out when I was five. I never asked for how many.');
  await tell(T, 'Hontza is waiting for you in the round house. She is blind, and older than my father. Let her touch your face. Everybody here has had to.');
}
/** The first time in the round house. */
export async function sova({ tell, ask, L }: Stage) {
  const f = L.flags; f.felt = 1; await tell('', 'It is dark inside, and warm. There is no lamp. Something hums, so deep that you feel it in your teeth rather than hear it.');
  await tell(O, 'No, there is no lamp. I have no use for one, and lamps cost oil. Come here. Mind the third step, it is not there.'); await tell('', 'Two dry hands find your forehead, your cheeks, your chin. Then they move up under your hair, and stop.');
  await tell(O, 'Hm.'); await tell(S, 'What is it?'); await tell(O, 'In which winter were you born, child of nobody-has-told-me?'); await tell(S, 'Nineteen winters ago.');
  await tell('', 'The hands are taken away, very gently, as if from a hot stove.'); await tell(O, 'I am the one who counts. Each village has its cord, and everything that happens to it is a knot. I will show you something. But first you have to learn to read with your fingers.');
  await tell(O, 'Igara lives in the red house. Her daughter is on the cord of this village. Ask her in which winter it was, and then come and find it for me.', 'Igara lives in the red house in the west of the village.'); 
  await ask(O, 'And do not let her give you soup. You will be there until evening.', ['I will ask her.', 'Is the soup bad?']); await tell(O, 'She lays a bowl for the girl as well. Go.');
}
export async function vydra({ tell, L }: Stage) {
  const f = L.flags; if (f.v17_vydra) { await tell('Igara', f.after17 ? 'I still hang it out. It is a blanket, it needs air. And so do I.' : 'The winter after the twins. Mind the word \u201cafter\u201d. Kastor\u2019s uncle went in the winter before them, and Hontza\u2019s pupils always find him instead.'); return; }
  await tell('Igara', 'You are the one with the short ones. Come in, there is soup. No? Hontza has warned you.'); await tell(S, 'She wants me to find your daughter on the cord. In which winter was it?');
  await tell('Igara', 'Winters have no numbers here. They have what happened in them. There was one with twins, two births in one winter, and we baked for a week. Nobody has managed it since.'); await tell('Igara', 'And in the winter after the twins, Izpi went over the river to look at the lights on your side.');
  await tell(S, 'I am sorry.'); await tell('Igara', 'She would be thirty-seven. I always cut the blanket for a girl of six. I know that it is silly. Do you know how one stops?', 'The winter after the twins.'); f.v17_vydra = 1;
}
export async function bobr({ tell, ask, L }: Stage) {
  const f = L.flags; if (f.after17) { await tell('Kastor', f.wait === 2 ? 'I have orders for forty chairs. Chairs! For people who are going to sit on them!' : 'I am mending what is left of the beds. Longer, this time.'); return; }
  await tell('Kastor', 'Hold this. No, the other end. I am building a bed for the long house. One every winter. My father built them before me.'); await tell(S, 'It is short.');
  await ask('Kastor', 'It is a bed for a child.', ['How old would the oldest be now?', 'It is a beautiful bed.']); await tell('Kastor', 'Sixty. Do not look at me like that. I am a carpenter. I can measure, and I can count.'); await tell('Kastor', 'I told Hontza once that we ought to build them longer. She said nothing for so long that I went home.', f.v17_bobr ? undefined : 'You will remember what Kastor said.'); f.v17_bobr = 1;
}
export async function rys({ tell, L }: Stage) {
  const f = L.flags; if (f.after17) { await tell('Katamo', f.twelve === 1 ? 'Do not talk to me. I have to put forty years in a different order.' : f.twelve === 2 ? 'She held my face while she said it. If she had not, I would have thrown something.' : 'You are leaving with something of hers under your coat. I can see it. When you know what it is, you will tell me first.'); return; }
  await tell('Katamo', 'So that is what they do to them. I have never seen one before.'); await tell(S, 'I am not one of them.'); await tell('Katamo', 'You have been sawn off like a table. Whose are you, if not ours?');
  await tell('Katamo', 'My father died for the stolen children. His father too. When I was ten I asked Hontza for their names, so that I would know for whom. She told me that nobody had given her any.'); await tell('Katamo', 'They are kept in a mine. I have it from a man who had it from one of your soldiers. When we find that mine, the war is over.', f.v17_rys ? undefined : 'You will remember what Katamo said.'); f.v17_rys = 1;
}
const SLEPT: Record<number, string> = { 1: 'The new children came in through the gate last night. They slept on benches.', 2: 'New children are walking through the valley today. They slept in the snow behind the gate.', 3: 'There are new children in the huts below the gate. I saw them. They sleep on straw, four under one coat.', 4: 'The new children came in last night, with the grown-ups who carry them. They slept on benches.' };
export async function skaters({ tell, L }: Stage) {
  const f = L.flags, D = 'Children on the ice'; if (f.after17) { await tell(D, f.wait === 2 ? 'A boy from your side is asleep in the long house, and he snores! In a real bed!' : 'We carried the beds down that were not broken. They are full already.'); return; }
  await tell(D, SLEPT[f.door || 3]); await tell(D, 'There are forty beds in the long house, but nobody may touch them. They are for the stolen ones.'); await tell(D, 'One boy wore a sack with holes for the arms. He asked whether he may skate too. We have said yes. That is not a bed.', f.v17_kids ? undefined : 'You will remember what the children said.'); f.v17_kids = 1;
}
export async function early({ tell }: Stage) { await tell(O, 'Your steps are too quick. You have not been to Igara yet. Without her you will only feel string.', 'Igara lives in the red house in the west of the village.'); }
export async function wrong1({ tell }: Stage, n: number) { await tell(O, n === 33 ? 'That is Kastor\u2019s uncle. He went in the winter before the twins. You have read past them. Under your finger, time runs backwards.' : n === 9 ? 'That one was found again, in spring, at his aunt\u2019s. I am too proud to undo knots. Look for the twins first.' : n === 32 ? 'Those are the twins themselves. You are close enough to smell the baking.' : 'There is no open loop in that winter, or it is not hers. Look for two births in one winter. Then go one winter further, towards today.'); }
export async function right1({ tell, L }: Stage) {
  L.flags.c1 = 1; Snd.glint(); await tell(O, 'That is Izpi. I made that loop with cold hands. I leave them open, so that they can be pulled out when the child comes home.');
  await tell(O, 'Each village has lost one or two, in sixty years. All eleven cords together hold nine loops. Remember that number, courier. Nine.'); await tell(S, 'Nine? They have forty beds here alone.'); await tell(O, 'Yes.');
  await tell('', 'She gets up, and takes something down from behind the great antler. It is as thick as your arm.'); await tell(O, 'This is the twelfth cord. My pupils do not know of it. Zahar does not know of it. Feel it. Then tell me which village it belongs to.', 'Feel the twelfth cord, and then let go of it.');
}
export async function twelfth({ tell, ask, L }: Stage) {
  let n = await ask(O, 'Well? What is wrong with it?', ['There are far too many loops.', 'There are no births on it.', 'It has been tied by somebody else.']);
  while (n !== 1) { await tell(O, n === 0 ? 'Yes. More than two hundred in the part that you are holding. But that is only sad. It is not wrong. What does each of the other cords have, that this one does not?' : 'It has not. I know my own hands. What does each of the other cords have, that this one does not?'); n = await ask(O, 'What is missing?', ['Large beads for the tens.', 'Births. Nobody on it was ever born.', 'Open loops.']); }
  L.flags.c2 = 1; Snd.glint(); await tell(O, 'You are quicker than I was. It took me four years.'); await tell(O, 'This antler is older than the village. When a child of our blood is cut, anywhere under the sky, it hums. I hear it, and I tie a loop. That is what I was taught.');
  await tell(O, 'So I tied. And in spring I sent to the eleven villages, and asked who had lost a child. Nobody had. Not that year, and not the next one.'); await tell(S, 'Then whose are they?'); await tell(O, 'I do not know. But by then we already had a war, because I had said \u201cstolen\u201d. I was twenty years old. It is a short word.');
  await tell(O, 'It was the Eve of Empty Chairs. There was to be a wedding on your side, behind a waterfall. Twenty of ours were already on the road, dressed for dancing. My word was faster than they were.');
  if (L.flags.hall) { await tell(S, 'The table is still laid. I have seen it. Forty plates, and nobody came.'); await tell(O, 'Forty. Yes. That weighs what I thought it would weigh.'); }
  else await tell(S, 'What happened to them?'), await tell(O, 'They turned round, and put on other clothes.');
  await tell(O, 'Now give me your hand. Find the winter in which you were born. This winter is at the thick end. Count nineteen beads back.', 'Every tenth bead is a large one.');
}
export async function wrong2({ tell }: Stage, n: number) { await tell(O, n > 19 && n < 23 ? 'Too far. Two large beads are twenty winters, and you are nineteen.' : n < 19 ? 'Not far enough. Count the large beads for the tens. After one of them you still need nine small ones.' : 'You were in a hurry. This winter lies before the first bead. Count nineteen beads, and stop behind the last one.'); }
export async function right2({ tell, ask, L }: Stage) {
  const f = L.flags; f.c3 = 1; await tell('', 'Four loops, like in any other winter. And then something else. Knots as small as a grain of barley, one beside the other. They go on from here, through every winter, up to the thick end.'); await tell(S, 'What are the small ones?');
  await tell(O, 'I had hoped that you would ask that. They are not a cut. They are a scraping. It is so faint that I have to put my forehead against the horn. Every seventh day. I tie one small knot for each moon.');
  await tell(O, 'For nineteen winters I have been thinking that somewhere a child is being hurt, always the same one, and nobody makes it stop. I used to get up at night and listen, so that it would not be alone.'); await tell(S, 'When was the last time?'); await tell(O, 'On Sunday, before it was light. It had always come from far away, from your side of the mountains. This time it came from the pass. It was so loud that I had to sit down.');
  await tell('', 'On Sunday, before it was light, you stood behind a rock on the pass, with your back to Bidaro.'); await tell('', 'Mother Esku had a file with a wooden handle. Every Sunday, for as long as you can remember. It is in your bag now.');
  const n = await ask(O, 'You have stopped breathing, courier.', ['It was me. It did not hurt.', 'It is the smoke.']); f.told17 = n + 1;
  if (n === 0) { await tell('', 'She does not say anything. She finds your sleeve, and then your wrist, and holds it, as one holds somebody on a bridge.'); await tell(O, 'You are eating well enough. Your hands are warm. Somebody has mended this sleeve, not badly.'); await tell(O, 'Good. Then I can sleep on Sundays.'); }
  else { await tell(O, 'There is no fire in here.'); await tell('', 'She waits a little. Then she nods, as if you had answered.'); await tell(O, 'I have kept my mouth shut for sixty years. I will not scold anybody for one morning of it.'); }
  await tell('', 'A blow against the door. Then Katamo\u2019s voice, quite high.'); await tell('Katamo', 'Hontza! Oreina is in the long house! She only wanted to fetch a blanket for one of the new ones, and the door has shut, and it does not open!', 'The long house is the pink one in the east.'); f.shut = 1;
}
export async function atLong({ tell, ask, L }: Stage): Promise<boolean> {
  const f = L.flags, n = waiting(f).length; await tell(T, 'I can hear her. She is telling somebody that she is ten, and that she does not take naps.'); await tell('', 'Behind the small windows something tall goes from bed to bed, bending down to each of them.');
  if (n < 3) await tell(T, 'It is the thing that has kept those beds warm. I do not want to break it before I know what it wants. The others in the village might know something about these beds.');
  return (await ask(T, 'It has my daughter. Tell me when.', ['Now.', 'Give me a moment.'])) === 0;
}
/** What Izen knows about the beds. */
export const waiting = (f: F): Truth[] => [
  ...(f.v17_bobr ? [{ id: 'grown', note: 'Kastor says that the oldest of the stolen children would be sixty now.' }] : []),
  ...(f.c2 ? [{ id: 'nobody', note: 'Eleven villages have lost nine children. The twelfth cord holds hundreds, and nobody has missed them.' }] : []),
  ...(f.v17_kids ? [{ id: 'benches', note: 'The new children have no beds here. They sleep on benches and straw.' }] : []),
  ...(f.v17_rys ? [{ id: 'mine', note: 'Katamo has heard that the children are kept in a mine. He has never met anybody who saw it.' }] : [])];
export async function freed({ tell, L }: Stage) {
  const f = L.flags; if (f.wait === 2) { await tell('', 'The blankets have come down softly, one on each bed. Oreina is sitting on the edge of the last one, with her arms folded.'); await tell('Oreina', 'It sang. It did not know the end of the song, so I told it.'); await tell('Oreina', 'May the boy with the sack have this one? It said yes. It did not say it, but it said yes.'); }
  else { await tell('', 'Feathers, straw and rags. Half of the beds are broken. Oreina crawls out from under one of them.'); await tell('Oreina', 'It only wanted to tuck me in.'); await tell(T, 'I know.'); await tell('Oreina', 'You could have let it.'); }
  await tell('', 'The whole village is standing in the snow. Hontza has come too, holding on to Zahar\u2019s arm. She has the twelfth cord under her shawl.');
}
export async function verdict({ tell, ask, L }: Stage) {
  const f = L.flags; await tell('Katamo', 'Sixty years we have kept those beds. I want to know now for whom. Names, Hontza.'); await tell('', 'It has become very quiet. Hontza turns her face to you, not to him. She does not say anything.');
  const n = await ask(O, 'You carry messages, courier. What do you do with this one?', ['Tell the village myself.', '\u201cSay it yourself, Hontza.\u201d', 'Say nothing yet. Take the cord.']); f.twelve = n + 1;
  if (n === 0) { await tell(S, 'The eleven villages have lost nine children. All the others are on a cord that belongs to nobody. They were cut, but they were never stolen from you.'); await tell('', 'Igara sits down in the snow. Somebody laughs, and stops.'); await tell('Katamo', 'My father went over that pass for them.'); await tell(O, 'Yes. I tied his knot as well.'); await tell('', 'Katamo looks at his spear as if somebody else had put it into his hand. He leans it against the fence, between two blankets, and goes home.'); }
  else if (n === 1) { await tell('', 'She stands there for a long time. Then she lets go of Zahar\u2019s arm, and walks alone, without her stick, until she has found Katamo\u2019s face.'); await tell(O, 'I counted correctly, and I said the wrong word. They were cut. I said \u201cstolen\u201d. I have known it since before you were born.'); await tell('Katamo', 'And you let us...'); await tell(O, 'I let you. Every spring I wanted to say it, and every spring there were new poles on the pass, and then I could not say it to those either.'); await tell('', 'Nobody shouts. Zahar takes off his fur, and puts it around her shoulders. It would have been easier for her if he had shouted.'); }
  else { await tell(S, 'I do not know it yet. I am going to find out.'); await tell('', 'It is true, and it is not an answer. Katamo looks from you to her. He is not stupid.'); await tell(O, 'Then take it with you. All of it. A lie of sixty years weighs four pounds. I have weighed it.'); }
  await tell(O, 'The humming has a direction, courier. I have never told that to anybody either. It has always come from your side. From places where there are bells in towers, and thick walls.');
  await tell(S, 'We found a man in Knockmoor. He was buried with antlers on his head, among the lords of a great house.'); await tell(O, 'Beltzar. He learned to skate on this pond. His family sent him to us when he was six, and when he was twenty they fetched him home. He wept at the gate.'); await tell('', 'Bidaro turns around very slowly.'); await tell(T, 'His family. We were told that Velmar had caught him.'); await tell(O, 'I never said caught. I said that he had gone home. Nobody asked me where that was.'); await tell(S, 'So the lords of that house have antlers, like you.');
  await tell(O, f.told17 === 1 ? 'Then somebody over there knows why you were scraped, and not cut. Find out. And write to me on Sundays.' : 'There is one of them who was scraped, and not cut. Somebody over there was sorry for it. Find that one, courier. Whoever it may be.', 'Bidaro can take you down to the front line when you are ready.'); f.after17 = 1;
}
export const EVE17: Record<string, (f: F) => string[]> = {
  sova: f => [f.told17 === 1 ? 'It is quiet today. I keep putting my forehead against the horn, and there is nothing. I had not known how loud it was.' : 'I do not ask, and you do not say. We would have made good neighbours.', f.twelve === 1 ? 'You said it in three sentences. I have been looking for those three sentences for sixty years.' : f.twelve === 2 ? 'My hands are shaking. Do not tell anybody. They think that it is the cold.' : 'Keep it dry. And do not read it in bed.'],
  zubr: f => [f.twelve === 3 ? 'She has given you something, and you both think that I am the blind one.' : 'I have led six hundred people over that pass, for a word. I shall have to learn it again, from the beginning.', 'We are used to being right. It is a warm coat, and it does not come off easily.'],
  turb: f => [f.wait === 2 ? 'She sleeps in the long house tonight, she says. Somebody has to explain the goat to the new ones.' : 'She is not talking to me. She is right, but I would do it again.', 'I thought that your people had stolen them. Then I thought that your people had sawn you off. Now I do not know any more who \u201cyour people\u201d are.'],
  srna: f => [f.wait === 2 ? 'I have found a sign for you. It is \u201croad\u201d and \u201cchild\u201d, but the child is on top. Because you are always in a hurry.' : 'I have found a sign for you. But I am not telling you yet. I am still cross.'] };
export const waitTurb = (f: F) => f.shut ? '' : f.c1 ? 'Has she touched your face? She told me that I would lose my hood one day. I was four, and I did not have one.' : 'That pond was a lake when I was six. Somebody has made everything smaller while I was away.';
export const waitSrna = 'He promised to skate with me. He says \u201clater\u201d. I have six winters of \u201clater\u201d already.';
