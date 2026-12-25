// "Flour from the Dead": a night in the mill. Three people, one locked door, and somebody who takes a handful out of every sack.
// morta: 1 Izen has met her, and knows what a red board is; mill0 the mill has been entered; e_* what has been found; w_miller, w_hana, w_ondra how many of their two stories have come apart; mwrong wrong weighings
// mill: 1 the miller knows, 2 nobody was named, 3 the carter took the blame, 4 morning came first
// afterwards. mboard: 1 Izen has brought Morta the board; loaf: she has given away some of the bread; mgate: 1 she has told Izen what happened at the gate; sent: 1 the soldiers were sent the wrong way, 2 they were told nothing
import type { Stage } from './talk';
export type Who = 'miller' | 'hana' | 'ondra'; export type Clue = 'prints' | 'splinter' | 'thread' | 'mitten' | 'tally' | 'apron';
const M = 'Gedas', H = 'Goda', O = 'Vytas', T = 'Bidaro', A = 'Morta'; export const NAME: Record<Who, string> = { miller: M, hana: H, ondra: O };
// How the lies and the clues fit together. Each clue is the only thing in the room that breaks its lie, and each has been hinted at before it is needed.
//   who      the lie                               the thing     why it cannot be true                               where it was hinted at before
//   Gedas 1  "only barley goes under my stone"     splinter      red painted wood, stuck in that stone                Morta describes the red boards; Linas finds red crumbs in his bread
//   Gedas 2  "one sack, one time"                  tally         one sack at half weight, every Friday since spring   he says that wood weighs half as much, and that he marks every sack
//   Goda 1   "in bed since dusk"                   prints        small bare feet in flour that was spread at dusk     he says so when Izen comes in
//   Goda 2   "I never touched the sacks"           apron         the red thread in the sack came out of her hem       the sack is sewn with red thread; Vytas admires her border
//   Vytas 1  "never past this door"                mitten        his other mitten, under weeks of flour dust          he wears one mitten, and says that a horse ate the other
//   Vytas 2  "it tore on a nail"                   thread        one straight cut, and sewn up again                  he complains about the nails when he unloads
export const CLUES: Record<Clue, { name: string; text: string }> = {
  prints: { name: 'Small footprints', text: 'Small bare feet in the flour. They go from the ladder to the sacks, and back up the ladder. This flour was only spread at dusk.' },
  splinter: { name: 'A red splinter', text: 'A splinter of wood, stuck in the groove of the millstone. It is painted red, and there is half a letter on it.' },
  thread: { name: 'The sewn sack', text: 'This sack was opened with a knife, in one straight cut. Then somebody sewed it up again with fine red thread. The other sacks are tied with grey twine.' },
  mitten: { name: 'A dusty mitten', text: 'A mitten on a nail behind the stove. It smells of horses. The flour dust on it is as thick as felt, so it has hung here for weeks.' },
  tally: { name: 'The tally board', text: 'Gedas makes a mark here for every sack that he grinds. Every Friday since spring, one sack has a cross beside it. That sack weighed only half as much as the others.' },
  apron: { name: 'Goda\u2019s apron', text: 'There is a red border sewn along the hem, and a long piece of its thread has been pulled out. A needle is still stuck in the cloth.' } };
/** Two stories each. `q` is what Izen asks. `key` is the one thing that cannot be true at the same time, and `why` says so in plain words.
 *  `near` is a good thought that does not prove it yet, and costs nothing. */
export type Story = { q: string; say: string; key: Clue; why: string; near?: [Clue, string][] };
export const WORDS: Record<Who, Story[]> = {
  miller: [{ q: 'What is in the sacks?', say: 'Barley! The great house sends barley, and I grind barley. Nothing else has ever been under that stone.', key: 'splinter', why: 'Painted wood has been under this stone. He grinds more than barley.', near: [['tally', 'One sack is much lighter than the others. That is strange, but it does not show what is inside it.']] },
    { q: 'So why was there painted wood under the stone?', say: 'One sack had wood in it. I noticed, because wood weighs half as much as barley, and I mark down every sack. But that was one sack, one time. A mistake at the house.', key: 'tally', why: 'His own marks show a sack at half weight every Friday since spring. It was not one sack, one time.', near: [['splinter', 'He has already admitted that there was wood. He only says that it was one time.']] }],
  hana: [{ q: 'Where were you tonight, before we came?', say: 'In bed. I went up at dusk, and I did not come down until you knocked.', key: 'prints', why: 'Gedas spread this flour after she had gone up. Small bare feet have walked through it since. She came down.', near: [['apron', 'Somebody has been sewing. But she could have done that in bed.']] },
    { q: 'What did you do when you came down?', say: 'I was thirsty. I drank some water, and I went back up. I never touched the sacks.', key: 'apron', why: 'The cut sack was sewn up with red thread, and that thread was pulled out of her own apron. She did touch it.', near: [['thread', 'Somebody sewed that sack with red thread. Where in this room is there red thread?'], ['prints', 'The footprints do go to the sacks. But she could say that she only walked past them.']] }],
  ondra: [{ q: 'Do you ever come in here at night?', say: 'Me? Never. I put the sacks down outside, and I take the horses home. I have never been past this door before tonight.', key: 'mitten', why: 'Vytas wears one mitten. This is the other one, and it has hung behind the stove for weeks. No horse ate it.', near: [['prints', 'These feet were small, and Vytas is not.']] },
    { q: 'Then you know that one sack was opened.', say: 'Opened? No. It tore, on one of those nails in my cart. A handful falls out on the road, and there you are.', key: 'thread', why: 'A nail tears cloth. It does not cut a straight line, and it does not sew the sack up again.', near: [['tally', 'That sack was light when it was filled. It does not tell us how the hole was made.'], ['apron', 'There is thread missing from that apron. What was it used for?']] }] };
export const done = (f: Record<string, number>) => f.w_miller === 2 && f.w_hana === 2 && f.w_ondra === 2;

/** A mother with a basket of flour. She tells Izen what a red board is, long before it matters. Later it depends on what happened in the mill. */
export async function morta(s: Stage): Promise<void> {
  const { L, tell, ask } = s, f = L.flags;
  if (!f.morta) {
    f.morta = 1; await tell('', 'A woman stands beside the mill road with a basket of flour. She is white up to the elbows. When she sees your bag, she stops.');
    await tell('The woman', 'A courier! Do you have anything for Morta? From Rimkus. He is my son. He is at the front, with the third spears.'); await tell('Izen', 'No. I am sorry.'); await tell(A, 'No, no. That is good news. If he were dead, they would have sent me his board.');
    if (await ask(A, 'And they have not sent it.', ['What board?', 'Then he is alive.'])) await tell(A, 'He must be. When a soldier falls, a bit of red wood comes home, as long as a finger, with his name on it. That, and forty zor from the great house.');
    else await tell(A, 'You have never seen one? Every soldier wears it around his neck. A bit of wood as long as a finger, painted red, with his name on it. If he falls, the great house sends it home to his mother, with forty zor.');
    await tell(A, 'I look at my door every morning, and there is no board. So he is alive, and he will be hungry. I am baking.'); if (f.tur) await tell(T, 'She counts the days by what does not come.'); return;
  }
  if (f.mill === 1 && !f.mboard) {
    await tell(A, 'You are early, courier. The bread is still in the oven.'); if (await ask('', 'She looks at your hand, and at what is in it.', ['Give her the board.', 'Close your hand. Not yet.'])) return tell(A, 'You look cold. Come back when it is baked.');
    f.mboard = 1; await tell('', 'She takes it. She reads it with her thumb first, and then with her eyes.'); await tell(A, 'It is so small. I thought that it would be bigger.'); await tell('Izen', 'He fell in the summer. The great house did not tell you. It owes you forty zor, and a letter. You can ask for both at the gate.');
    await tell('', 'Something in the house begins to smell of burning. She does not turn around.'); await tell(A, 'Will you eat something? I have made far too much.'); await tell('', 'You sit on her step, and you eat until she stops looking at the road.', 'Morta will not go to the gate alone.'); s.later(() => L.settle()); return;
  }
  if (f.mboard) {
    if (!f.mgate) { f.mgate = 1; if (!f.house) { await tell(A, 'There are eleven of us. We knock every hour. The steward says through the gate that he is counting something.'); return tell(A, 'He will have to open it one day. When he does, he must walk between us.'); }
      await tell(A, 'He came out this morning. He had to walk between us, and he looked at his shoes.'); await tell(A, 'I held the board up, and I said: Rimkus, third spears. Write it down where I can see it. And he wrote it down.'); return tell(A, 'I have my forty zor. I do not know what it is for.'); }
    return tell(A, 'I still bake on Fridays. The others eat it, and each of us says a name first.');
  }
  if (f.mill === 2) {
    if (!f.loaf) { f.loaf = 1; await tell(A, 'Nothing from Rimkus? Well. He never liked writing.'); await tell('', 'You know where his name is. It is in a chest, under a blanket, three hundred steps from here.'); if (await ask(A, 'You look as if you had seen something. Are you ill?', ['It is nothing.', 'Do not stop looking at the road.'])) await tell(A, 'I never do.'); else await tell(A, 'It is the cold. I know that face, I see it in the bucket every morning.'); L.finds.loaf = (L.finds.loaf ?? 0) + 1; return tell(A, 'Here. I baked for Rimkus, and there is too much. You take this one. I will bake him a fresh one.', 'New in your satchel: Rimkus\u2019s loaf.'); }
    return tell(A, 'No board today! I looked twice.');
  }
  if (f.mill === 3) return tell(A, f.mthank ? 'I have put it on the nail by the door, where he used to hang his cap.' : (f.mthank = 1, 'A young man brought it to me, with a chest on his back. He had only one mitten. He read me the name, and then he stood there and cried, and I had to give him soup.'));
  await tell(A, f.mill === 4 ? 'You again! Nothing from Rimkus? The mill has a new carter. He does not say good morning.' : 'Nothing from Rimkus? Then he is busy. Busy is good.');
}
/** Soldiers at the gate of the great house, who are looking for the man that Izen named. */
export async function watchman({ L, tell, ask }: Stage) {
  const f = L.flags, G = 'A soldier'; if (f.sent) return tell(G, f.sent === 1 ? 'We walked all the way to the falls. There was nobody there, and my boots are full of water.' : 'If you see one mitten, shout.');
  await tell(G, 'Halt! Show me your hands. Both of them.'); await tell(G, 'All right. We are looking for a carter with one mitten. He goes from door to door with a chest, and he tells people that their sons are dead.'); await tell('Izen', 'And are they?'); await tell(G, 'That is what the steward does not want people to ask.');
  if (await ask(G, 'Which way did he go?', ['Up to the falls.', 'I have not seen him.'])) { f.sent = 2; await tell(G, 'Nobody has seen him. The whole valley has gone blind this week.'); } else { f.sent = 1; await tell(G, 'The falls! I told you, Benas, the falls!'); if (f.tur) await tell(T, 'And where did he really go?'); if (f.tur) await tell('Izen', 'To the next door.'); }
}
/** By day, beside the mill. Resolves to true when they go in. */
export async function miller(s: Stage): Promise<boolean> {
  const { L, tell, ask } = s, f = L.flags;
  if (f.mill) { await tell(M, ['', 'Listen. You cannot hear anything, can you? For forty years I have lived inside that noise. I never knew that there were birds here.', 'Still a handful short. I have told the steward that my scales are old. He has not come to look at them. Perhaps he is afraid of what he would have to read.', 'The new carter is honest, and as dull as a post. Goda does not speak to me over the bread. She is sewing a mitten. Only one.', 'Not a grain has gone missing since I sent him away. You see? Goda is not well. It is the damp.'][f.mill]); return false; }
  if (f.mill0) return (await ask(M, 'The sun is not up yet, and I still have a thief! Are you coming back in?', ['Go in.', 'Not yet.'])) === 0;
  if (!f.morta) { await morta(s); await tell('', 'She walks on with her basket, humming. At the mill door, somebody drops a sack.'); }
  if (!f.job7) {
    await tell(O, 'Mind the cart! There are nails in it that bite. They have had my sleeve. My other mitten went to the horse.'); await tell(T, 'The horse ate a mitten?'); await tell(O, 'She is a very hungry horse.');
    await tell('', 'He unloads the sacks. Each one is closed with a wax seal, and the seal shows a stag. The miller comes out, and shouts, although nobody is far away.');
    await tell(M, 'You are the two who stopped the knocking in the field! Good! Then you can find things out! Speak up when you answer. I have stood beside a millstone for forty years!');
    await tell(M, 'I am Gedas! I grind for the great house. Every Friday the steward sends me sacks, sealed, with the weight written on the seal. I grind them, and the flour goes to the army.'); await tell(M, 'And every Friday, one sack weighs a handful less than its seal says!');
    if (await ask(M, 'Every Friday! A handful!', ['A handful of barley? Who cares about that?', 'Then somebody is hungry.'])) await tell(M, 'Then let him steal bread! Why cut open a sealed sack, and take so little?'); else await tell(M, 'The steward! He never cared about a handful before. Now he writes to me about it. I do not like it when that man writes.');
    await tell(M, 'If I have no name for him by tomorrow, he will send soldiers. They will find a thief, whether there is one or not.'); await tell(M, 'There are only three of us here at night. Vytas, who brings the cart. Me. And my daughter Goda.');
    await tell('Izen', 'I carry sealed things for a living. If one arrives open, somebody pays for it. It is seldom the one who opened it.'); await tell(M, 'Eh?'); f.job7 = 1;
  }
  if (await ask(M, 'Will you sit up with us tonight, and find out who it is?', ['We will come tonight!', 'Not today!'])) return false; return true;
}
export async function arrived({ L, tell }: Stage) {
  L.flags.mill0 = 1; await tell('', 'The miller puts a bar across the door.'); await tell(M, 'Nobody leaves before sunrise. That is when the sacks go under the stone, and then there is nothing left to look at.'); await tell('', 'He lifts the front sack onto the scales.'); await tell(M, 'The seal says forty. My scales say thirty-nine. There is your handful!');
  await tell(M, 'Vytas had the sacks on the road all day. Goda and I have had them in here since dusk. That is everybody.'); await tell(M, 'But I was clever! At dusk I sent Goda up the ladder to bed. Then I spread flour over the whole floor. Whoever has walked here since has left his feet behind.'); await tell(T, 'He is very sure that they are not his daughter\u2019s.');
  await tell(M, 'Look at whatever you like, and ask whatever you like!', 'Look around first. Then talk to all three of them.');
}
/** Something worth remembering. */
export async function clue({ L, tell }: Stage, c: Clue) { const f = L.flags, first = !f['e_' + c]; f['e_' + c] = 1; await tell(CLUES[c].name, CLUES[c].text, first ? 'You can use this to test what people tell you.' : ''); }
const FIRST: Record<Who, [string, string]> = { miller: [M, 'Me? It is my own mill! Who steals from his own scales? But ask. Nobody shall say that I was spared.'], hana: [H, 'Father says that you are clever. I had hoped that he would find somebody kind.'], ondra: [O, 'I only bring the cart. I stand by the door, you see. Like a guest.'] };
/** Izen asks, and one of the three answers. Resolves to true when Izen wants to weigh the answer. */
export async function claim({ L, tell, ask }: Stage, w: Who): Promise<boolean> {
  const f = L.flags, n = f['w_' + w] ?? 0; if (n > 1) { await tell(NAME[w], { miller: 'I have said it once. That is heavy enough.', hana: 'Please. Not while he is in the room.', ondra: 'I have no lies left. It is a great relief. I should have run out sooner.' }[w]); return false; }
  if (!f['m_' + w]) { f['m_' + w] = 1; await tell(...FIRST[w]); }
  await tell('Izen', WORDS[w][n].q); return (await ask(NAME[w], WORDS[w][n].say, ['Weigh these words.', 'Leave it for now.'])) === 0;
}
/** A story has come apart. */
export async function broke({ L, tell, ask }: Stage, w: Who) {
  const f = L.flags, n = f['w_' + w] ?? 0; f['w_' + w] = n + 1;
  if (w === 'miller') { if (!n) { await tell('', 'You hold the splinter up to the lamp. He knows what it is before he has looked at it.'); await tell('Izen', 'This is painted wood. It was under your stone.'); await tell(M, 'Wood, then. Yes.'); }
    else { await tell('', 'He looks at the board for a long time. Every cross on it was made by his own hand.'); await tell(M, 'Barley on top. Little red boards underneath. The steward called it old firewood. He said: grind it, and do not ask.');
      if (await ask(M, 'So I did not ask.', ['Why grind it? Firewood burns.', 'What is written on the boards?'])) await tell(M, 'I can read, courier. That is why I stopped looking.'); else await tell(M, 'They tried that in spring, in their own yard. The paint makes red smoke. Half the valley came to ask what was burning. Nobody asks a mill why it is dusty.');
      await tell(T, 'And the flour goes to the army.'); await tell(M, 'Into their bread. Yes.'); } }
  else if (w === 'hana') { if (!n) { await tell('Izen', 'Your father spread this flour after you had gone up.'); await tell(H, 'Then those are my feet. I was thirsty.'); await tell(T, 'The water stands by the door. Your feet went to the sacks.'); await tell('', 'She looks at the floor as if it had told on her.'); }
    else { await tell('', 'She puts her hand over the hem, but too late.'); await tell(H, 'Grey thread would have been wiser. But it was dark, and the red was there.'); await tell('Izen', 'You cut the sack open, and you sewed it up again. What did you take?'); await tell(H, 'Not barley. I cannot say it while he is listening. Ask the others, and then you will know why.'); } }
  else if (!n) { await tell('Izen', 'Your horse has been in here, then. This has hung behind the stove for weeks.'); await tell(O, 'All right. It is a cold road home. Goda lets me sit by the stove until the horses are rested. We do not even talk. She sews. She has that red border on her apron, and it is very well made.'); await tell('', 'At the other end of the room, Goda is suddenly very busy with the lamp.'); }
  else { await tell('Izen', 'A nail does not cut a straight line. And it does not sew.'); await tell(O, 'No.'); await tell('', 'He looks across at Goda. He looks away again, a moment too late.'); await tell(O, 'I lift those sacks every week. I know what barley weighs, and I know what wood weighs. I never said a word about it. And I did not see who cut that one.'); await tell(T, 'He says that he did not see. He does not say that he does not know.'); }
  if (done(f)) await tell('', 'Nobody in the room has a story left. Outside the wind turns, and somewhere above you the sails begin to groan.');
  else if (f['w_' + w] === 1) await tell('', 'That was the first story. There is another one behind it.', 'Talk to the same person again.');
}
/** What was taken, and why. `out` moves the miller outside. */
export async function names({ L, tell, ask, fade }: Stage, out: (gone: boolean) => void, halt: () => void) {
  const f = L.flags; await tell(M, 'The wind! If I do not turn the sails, it will tear them off! Nobody goes out until I am back!'); if (fade) await fade(() => out(true)); else out(true);
  await tell(H, 'You have found out everything except the reason. Come. Quickly, before he is back.'); await tell('', 'She kneels down in front of a chest, and pulls away a blanket.'); await tell('', 'The chest is full of small red boards. Each one is as long as a finger, and has a name on it.');
  await tell('Izen', '\u201cJonas, from the ferry.\u201d \u201cPaulius.\u201d There is another Paulius under this one.'); await tell(T, 'The mother with the basket spoke of these.');
  await tell(H, 'They come from the front. The great house should send each one home, with a letter and forty zor. That is a great deal of money, and a great many letters. So it sends them here.'); await tell(T, 'To be eaten.');
  await tell(H, 'There are about a hundred in a sack. I cut it open, I take as many as my hands can hold, and I put a little barley back. If I took more, it would show. That is the handful.');
  if (await ask(H, 'I have done it every Friday since spring.', ['How many have you saved?', 'Their families think that they are alive.'])) await tell(H, 'Yes. Their mothers buy flour from me. They tell me what they will bake. I weigh it for them, and I say nothing.'); else await tell(H, 'Four hundred and twelve. The steward knows how many there were. I know who they were. I read them aloud in the evening, so that somebody does.');
  await tell('', 'You pick up one more board.'); await tell('Izen', '\u201cRimkus. Third spears.\u201d'); await tell(H, 'Since harvest. Morta was here today. She bought the good flour.');
  await tell('', 'At the bottom of the chest, one board is wrapped in cloth.'); await tell('Izen', '\u201cMatis, of the mill.\u201d'); await tell(H, 'My brother. He was in the sack at midsummer. Father thinks that Matis is too lazy to write. I have not found the hour to tell him.');
  await tell('Izen', 'A board is a letter. It only says one thing, but it is addressed to somebody.'); await tell(H, 'Then tell me, courier. What do you do with a letter that nobody can bear to open?');
  if (fade) await fade(() => out(false)); else out(false); await tell('', 'The door bangs. The miller stamps the frost from his boots.');
  const c = await ask(M, 'Well? The sun is coming up! Give me a name for the steward!', ['Give him the board in the cloth.', 'Nobody. Your scales are old.', 'It was Vytas.']); f.mill = c + 1;
  if (c === 0) {
    await tell('', 'He reads it. He turns it over, as if there might be something else on the other side.'); await tell(M, 'Midsummer. At midsummer I cursed him for not writing. Out loud, with my hand on that stone.'); await tell('', 'He walks to the wall and pulls a wooden lever. The stone turns more and more slowly.'); halt(); await tell('', 'You had not noticed how loud it was until it stopped.');
    await tell(M, 'Read them to me, Goda. All of them. I will hold the lamp.'); await tell(O, 'And next Friday, when I bring the sacks?'); await tell(M, 'Bring them. Tell the steward that there is no wind.'); await tell('', 'Nobody shouts any more. Goda looks through the chest, and puts one board into your hand.'); await tell(H, 'This is Rimkus. His mother lives in the house by the mill road. I have weighed her flour all summer. I cannot do it.'); await tell('Izen', 'I can. It is what I am for.', 'You carry the board of Morta\u2019s son.');
  } else if (c === 1) {
    await tell('', 'He looks at the chest, and at the blanket on the floor. He looks for exactly as long as it takes to understand.'); await tell(M, 'My scales. Yes. They are old.'); await tell('', 'He turns his back on all of you. The first sack goes under the stone.');
    await tell(H, 'He knows. He will never say it. But next Friday I will have another handful. Thank you.');
  } else {
    await tell('', 'Vytas opens his mouth. Then he looks at Goda, and closes it.'); await tell(O, 'Yes. It was me. I was hungry.'); await tell(M, 'There was wood in that sack!'); await tell(O, 'I was very hungry.'); await tell(M, 'Then the steward has his name. Go, before his soldiers come. And take your old chest with you!'); await tell('', 'It is not his chest. Nobody says so.');
    await tell('', 'Vytas lifts the chest as if it weighed nothing at all. In the doorway, he nods to you.'); await tell(H, 'He will take them to the villages, one by one. He could have had a warm stove all winter.'); await tell(H, 'I never once looked up.');
  }
  L.motifs.add('mill'); await tell(H, c === 2 ? 'This was for him. I had nearly finished it. You take it.' : 'I stitched this on the nights when I was too afraid to go down. Take it.', 'New motif for your cloak: The mill.');
}
/** Too many wrong answers: the sun comes up, and the miller decides by himself. */
export async function sunrise({ L, tell }: Stage) {
  L.flags.mill = 4; await tell('', 'The window turns grey, and then yellow.'); await tell(M, 'It is morning. All night you have told me what cannot be true, and I still do not know what is.'); await tell(M, 'The steward wants a name, and I have only one that is not my own blood. Vytas. Go.');
  await tell(O, 'I did not take anything.'); await tell(M, 'Then you will not have much to carry.'); await tell('', 'Behind you, Goda closes the lid of a chest. Something made of wood rattles inside it.'); await tell(T, 'We came here to find a thief. I think that we have just helped one.'); await tell('', 'The stone begins to turn.');
}
/** What people say about it later, once each. The order is that of `mill`. */
export const HEARD: Record<string, string[]> = {
  vesna: ['Goda comes to every house now, and gives people a red board. Nobody shuts the door on her. The women have gone up to the great house with them. They want to be paid, and they want to be looked at.', 'The miller buys his candles here. Forty in one week. He says that it is dark at the mill. It was always dark at the mill.', 'A young man came to three doors today, with a chest on his back. He gave each of them a red board. It was bad news, and they thanked him for it.', 'The miller has sent that nice boy with the cart away. My cousin saw him walking over the pass, in his thin coat.'],
  radim: ['The mill is quiet. I lay awake all night because of it. Then I heard why, and I lay awake again.', 'I walked past the mill last night. He was talking to the stone. No, not talking. He was saying names to it.', 'My sister\u2019s boy is dead. He has been dead since the spring. A carter brought me his board, of all people. At last I can stop looking at the road.', 'The bread tastes of paint this week. I told the miller, and he shouted at me. He has never shouted at anybody.'] };
