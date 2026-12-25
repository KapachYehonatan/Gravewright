// "The Short Sack": a night in the mill. Three people, one locked door, and somebody who takes a handful out of every sack.
// mill0 the mill has been entered; e_* what has been found; w_miller, w_hana, w_ondra how many of their two stories have come apart; mwrong wrong weighings
// mill: 1 the miller knows, 2 nobody was named, 3 the carter took the blame, 4 morning came first
import type { Stage } from './talk';
export type Who = 'miller' | 'hana' | 'ondra'; export type Clue = 'prints' | 'splinter' | 'thread' | 'mitten' | 'tally' | 'apron';
const M = 'The miller', H = 'Goda', O = 'Vytas', T = 'Bidaro'; export const NAME: Record<Who, string> = { miller: M, hana: H, ondra: O };
// How the lies and the clues fit together. Each clue is the only thing in the room that breaks its lie, and each has been hinted at before it is needed.
//   Miller 1  "only barley goes under the stone"      splinter  painted wood, caught in the groove of that stone
//   Miller 2  "one sack, one night, by mistake"       tally     his own marks: a light sack every Friday since the thaw
//   Goda 1    "I was in bed after dusk"               prints    small bare feet in flour that was spread at dusk (the miller says so when Izen comes in)
//   Goda 2    "I never touched a sack"                apron     the red thread in the sewn sack came out of her own hem
//   Vytas 1   "I never go past the door"              mitten    a carter's wet mitten, behind the stove at the far end of the room
//   Vytas 2   "the sack tore on the road"             thread    the cut is straight, and somebody sewed it up again
export const CLUES: Record<Clue, { name: string; text: string }> = {
  prints: { name: 'Small footprints', text: 'Small bare feet in the flour. They go from the ladder to the sacks, and back up the ladder. This flour was only spread at dusk.' },
  splinter: { name: 'A red splinter', text: 'A splinter of wood, caught in the groove of the millstone. It is painted red, and there is half a letter on it.' },
  thread: { name: 'The sewn sack', text: 'This sack was opened with a knife, in one straight cut. Then somebody sewed it up again with fine red thread. The other sacks are tied with grey twine.' },
  mitten: { name: 'A wet mitten', text: 'A mitten, hung up to dry behind the stove. It is far too big for Goda or the miller, and it smells of horses.' },
  tally: { name: 'The tally board', text: 'The miller\u2019s own marks for every delivery. Every Friday since the thaw, one sack has a cross beside it. That sack weighs only half as much as the others.' },
  apron: { name: 'Goda\u2019s apron', text: 'There is a red border sewn along the hem, and a long piece of its thread has been pulled out. A needle is still stuck in the cloth.' } };
/** Two stories each. `q` is what Izen asks. `key` is the one thing that cannot be true at the same time, and `why` says so in plain words.
 *  `near` is a good thought that does not prove it yet, and costs nothing. */
export type Story = { q: string; say: string; key: Clue; why: string; near?: [Clue, string][] };
export const WORDS: Record<Who, Story[]> = {
  miller: [{ q: 'What is in the sacks?', say: 'Barley. The great house sends barley, and I grind barley. Nothing else has ever gone under that stone.', key: 'splinter', why: 'Painted wood has been under this stone. He grinds more than barley.', near: [['tally', 'One sack is much lighter than the others. That is strange, but it does not show what is inside it.']] },
    { q: 'So why was there painted wood under the stone?', say: 'One bad sack, on one night. Somebody at the house had put old wood in it by mistake. It never happened before, and it has not happened since.', key: 'tally', why: 'His own marks show a light sack every Friday since the thaw. It was never only one night.', near: [['splinter', 'He has already admitted that there was wood. He only says that it was one time.']] }],
  hana: [{ q: 'Where were you tonight, before we came?', say: 'In bed. I climbed the ladder before dusk, and I did not come down again until you knocked.', key: 'prints', why: 'The flour was spread at dusk, and small bare feet have walked through it since. She came down.', near: [['apron', 'Somebody has been sewing. But she could have done that in bed.']] },
    { q: 'What did you do when you came down?', say: 'I drank some water, and I went back up. I did not touch the sacks. I never do.', key: 'apron', why: 'The cut sack was sewn up with red thread, and that thread was pulled out of her own apron. She did touch it.', near: [['thread', 'Somebody sewed that sack with red thread. Where in this room is there red thread?'], ['prints', 'The footprints do go to the sacks. But she could say that she only walked past them.']] }],
  ondra: [{ q: 'Do you ever come in here at night?', say: 'Me? No. I hand the sacks in at the door, and then I take my horses home. I have never been past that door before tonight.', key: 'mitten', why: 'A carter\u2019s mitten is drying behind the stove, at the far end of the room. He has been in here, and he has sat down.', near: [['prints', 'These feet were small, and Vytas is not.']] },
    { q: 'Then you know that one sack was opened.', say: 'Opened? No. It tore. The road is bad, and there are nails in my cart. A sack catches on one of them, and a handful falls out on the way.', key: 'thread', why: 'A nail tears cloth. It does not cut a straight line, and it does not sew the sack up again.', near: [['tally', 'That sack was light when it was filled. It does not tell us how the hole was made.'], ['apron', 'There is thread missing from that apron. What was it used for?']] }] };
export const done = (f: Record<string, number>) => f.w_miller === 2 && f.w_hana === 2 && f.w_ondra === 2;

/** By day, beside the mill. Resolves to true when they go in. */
export async function miller({ L, tell, ask }: Stage): Promise<boolean> {
  const f = L.flags;
  if (f.mill) { await tell(M, ['', 'Listen. You cannot hear anything, can you? Forty years I have lived inside that noise. I am going to let it sleep for a while.', 'Still a handful short. I have told the steward that my scales are old. He has not come to look. Perhaps he is afraid of what he would read.', 'The new carter is honest, and as dull as a post. Goda does not speak to me over the bread.', 'Not a grain has gone missing since I sent him away. You see? Goda is not well. It is the damp.'][f.mill]); return false; }
  if (f.mill0) return (await ask(M, 'The sun is not up yet, and I still have a thief. Are you coming back in?', ['Go in.', 'Not yet.'])) === 0;
  await tell(M, 'You are the ones who made the knocking stop. Speak up, both of you. Forty years beside that stone, and I hear only half of anything.');
  await tell(M, 'I grind for the great house. Every Friday the cart brings me sealed sacks. And every Friday, when I put them on the scales, one of them is a handful short.'); await tell(T, 'A handful. Then somebody is hungry.');
  await tell(M, 'The steward weighs what I send back, to the last spoon. He has noticed. If I cannot give him a name, he will send men who find one.');
  await tell('Izen', 'Who is in the mill at night?'); await tell(M, 'Three of us, behind a barred door. My daughter Goda. Vytas, who brings the cart. And me.');
  if (await ask(M, 'The sacks came today. Sit up with us tonight, and tell me which of them it is.', ['We will come tonight.', 'Not today.'])) return false; return true;
}
export async function arrived({ L, tell }: Stage) {
  L.flags.mill0 = 1; await tell(M, 'That is the one, at the front. Full when it left the house. Look at it now.'); await tell(M, 'I was clever tonight. At dusk I sent Goda up to bed, and then I spread flour on the floor, all of it. Whoever walked here has left feet.'); await tell(T, 'He is very sure that they are not his own.');
  await tell(M, 'Look at whatever you like, and ask whatever you like. But be done by sunrise. That is when the sacks go under the stone.', 'Look around first. Then talk to all three of them.');
}
/** Something worth remembering. */
export async function clue({ L, tell }: Stage, c: Clue) { const f = L.flags, first = !f['e_' + c]; f['e_' + c] = 1; await tell(CLUES[c].name, CLUES[c].text, first ? 'You can use this to test what people tell you.' : ''); }
const FIRST: Record<Who, [string, string]> = { miller: [M, 'Me? It is my own mill. Who steals from his own scales? But ask. I will not have it said that I was spared.'], hana: [H, 'Father says that you are clever. I had hoped that he would find somebody kind instead.'], ondra: [O, 'I only bring the cart. The horses know more than I do, and they are better company.'] };
/** Izen asks, and one of the three answers. Resolves to true when Izen wants to weigh the answer. */
export async function claim({ L, tell, ask }: Stage, w: Who): Promise<boolean> {
  const f = L.flags, n = f['w_' + w] ?? 0; if (n > 1) { await tell(NAME[w], { miller: 'I have said it once. That is heavy enough.', hana: 'Please. Not while he is in the room.', ondra: 'I have no lies left. It is a great relief. I should have run out sooner.' }[w]); return false; }
  if (!f['m_' + w]) { f['m_' + w] = 1; await tell(...FIRST[w]); }
  await tell('Izen', WORDS[w][n].q); return (await ask(NAME[w], WORDS[w][n].say, ['Weigh these words.', 'Leave it for now.'])) === 0;
}
/** A story has come apart. */
export async function broke({ L, tell, ask }: Stage, w: Who) {
  const f = L.flags, n = f['w_' + w] ?? 0; f['w_' + w] = n + 1;
  if (w === 'miller') { if (!n) { await tell('', 'You hold the splinter up to the lamp. He knows what it is before he has looked at it.'); await tell(M, 'Wood, then. Yes. There was wood in one of the sacks.'); }
    else { await tell('', 'He looks at the board for a long time. Every cross on it was made by his own hand.'); await tell(M, 'Barley on top. Under the barley, little red boards. The steward told me that it was kindling, and that I was to grind it, and not ask.'); await tell('Izen', 'What is written on them?'); await tell(M, 'I can read, courier. So I stopped looking.'); await tell(M, 'If I will not grind it, he has other mills. And then what do we eat?'); } }
  else if (w === 'hana') { if (!n) { await tell(H, 'Yes. Those are my feet. I was thirsty.'); await tell(T, 'The water stands by the door. Your feet went to the sacks.'); await tell('', 'She looks at the floor as if it had told on her.'); }
    else { await tell('', 'She puts her hand over the hem, but too late.'); await tell(H, 'Grey twine would have been wiser. It was dark, and I was in a hurry, and the red was there.'); await tell(H, 'It is not barley that I take. I cannot say more while he is listening. Ask the others, and then you will understand.'); } }
  else if (!n) { await tell(O, 'All right. All right! It is a cold road back, and the horses need their rest. She lets me sit by the stove until they have had it.'); await tell('', 'At the other end of the room, Goda is suddenly very busy with the lamp.'); }
  else { await tell(O, 'No. A nail does not sew.'); await tell('', 'He looks across at Goda. He looks away again, a moment too late.'); await tell(O, 'I lift those sacks, courier. I know what barley weighs, and I know what wood weighs. I have never said a word about it. And I did not see who cut that one.'); await tell(T, 'He says that he did not see. He does not say that he does not know.'); }
  if (done(f)) await tell('', 'Nobody in the room has a story left. Outside the wind turns, and somewhere above you the sails begin to groan.');
  else if (f['w_' + w] === 1) await tell('', 'That was the first story. There is another one behind it.', 'Talk to the same person again.');
}
/** What was taken, and why. `out` moves the miller outside. */
export async function names({ L, tell, ask, fade }: Stage, out: (gone: boolean) => void, halt: () => void) {
  const f = L.flags; await tell(M, 'The wind has turned. If I do not see to the sails, it will have them off. Nobody goes out until I am back.'); if (fade) await fade(() => out(true)); else out(true);
  await tell(H, 'You have found it all out except the reason. Come. Quickly, before he is down again.'); await tell('', 'She kneels in front of the chest, and pulls away a blanket.'); await tell('', 'The chest is full of small wooden boards. Each one is as long as a finger, and painted red.');
  await tell(T, 'I know these. Your soldiers wear them on a string around the neck, so that somebody can be told.'); await tell('Izen', '\u201cRimkus, third spear. Jonas, from the ferry. Paulius. Paulius.\u201d There is another Paulius under that one.');
  await tell(H, 'When a soldier falls, his board goes back to the great house. Then the house must write to his family, and pay them forty tines.'); await tell(H, 'It is cheaper to send the boards here, under the barley, and have them ground.');
  if (await ask(H, 'That is the handful that is missing. I cut the sack open, I save as many names as my hands can hold, and I sew it up again. More than that, and he would see it.', ['How many do you have?', 'Their families think that they are alive.'])) await tell(H, 'Yes. Mothers come here for flour, and tell me what they will cook when he is home. I weigh it for them, and I say nothing.'); else await tell(H, 'Four hundred and twelve. I say them in the evening, so that somebody does.');
  await tell('', 'At the very bottom, one board is wrapped in cloth. \u201cMatis, of the mill.\u201d'); await tell(H, 'My brother. He was in the sack at midsummer.'); await tell(H, 'Father thinks that Matis is too lazy to write. I have not found the hour to tell him.');
  if (fade) await fade(() => out(false)); else out(false); await tell('', 'The door opens. The miller stamps his feet, and there is frost in his beard.');
  const c = await ask(M, 'Well? The night is over. Give me a name for the steward. Which of them is it?', ['Give him the board in the cloth.', 'Nobody. Your scales are old.', 'It was Vytas.']); f.mill = c + 1;
  if (c === 0) {
    await tell('', 'He reads it. He turns it over, as if there might be something else on the other side.'); await tell(M, 'Midsummer.'); await tell(M, 'At midsummer I cursed him for not writing. Out loud, over the noise, with my hand on that stone.'); await tell('', 'He walks to the wall and pulls a wooden lever. The stone turns more and more slowly.'); halt(); await tell('', 'You had not noticed how loud it was until it stopped.');
    await tell(M, 'Read them to me, Goda. All of them. I will hold the lamp.'); await tell(O, 'And on Friday, when I bring the next cart?'); await tell(M, 'Bring it. I will send word to the steward that there has been no wind.');
  } else if (c === 1) {
    await tell(M, 'My scales.'); await tell('', 'He looks at the chest, and at the blanket, which is lying on the floor. He looks for exactly as long as it takes to understand something.'); await tell(M, 'Yes. They are old scales.'); await tell('', 'He goes to the stone, and turns his back on all of you. The next sack goes in.');
    await tell(H, 'He knows. He will never say it, and he will never sleep.'); await tell(H, 'But next Friday I will have another handful. Thank you.');
  } else {
    await tell('', 'Vytas opens his mouth. Then he looks at Goda, and closes it.'); await tell(O, 'Yes. It was me. I was hungry.'); await tell(M, 'There was wood in that sack.'); await tell(O, 'I was very hungry.'); await tell(M, 'Then the steward has his name. Get out of here before he comes for you. And take your old chest with you.'); await tell('', 'It is not his chest. Nobody says so.');
    await tell('', 'Vytas lifts the chest as if it weighed nothing at all. In the doorway, he nods to you.'); await tell(H, 'He will take them to the postmaster. Now somebody will write to the families.'); await tell(H, 'He could have had a warm stove all winter.');
  }
  L.motifs.add('mill'); await tell(H, c === 2 ? 'This was for him. I had nearly finished it. You take it.' : 'I stitched this on the nights when I was too afraid to go down. Take it.', 'New motif for your cloak: The mill.');
}
/** Too many wrong answers: the sun comes up, and the miller decides by himself. */
export async function sunrise({ L, tell }: Stage) {
  L.flags.mill = 4; await tell('', 'The window turns grey, and then yellow.'); await tell(M, 'It is morning. All night long you have been telling me what cannot be true. I still do not know what is.'); await tell(M, 'The steward wants a name, and I have only one that is not my own blood. Vytas. Go.');
  await tell(O, 'I did not take anything.'); await tell(M, 'Then you will not have much to carry.'); await tell('', 'Behind you, Goda closes the lid of a chest. Something made of wood rattles inside it.'); await tell(T, 'We came here to find a thief. I think that we have just helped one.'); await tell('', 'The stone begins to turn.');
}
/** What people say about it later, once each. The order is that of `mill`. */
export const HEARD: Record<string, string[]> = {
  vesna: ['Goda comes to every house now, and reads one name at the door. Nobody closes it. I have baked for nine families since Sunday.', 'The miller buys his candles here. Forty in one week. He says that it is dark at the mill. It was always dark at the mill.', 'Three letters came today, all in the postmaster\u2019s writing. Three women read them on my step. It was bad news, and they thanked him for it.', 'The miller has sent that nice boy with the cart away. My cousin saw him walking over the pass, in his thin coat.'],
  radim: ['The mill is quiet. I lay awake all night because of it. Then I heard why, and I lay awake again.', 'I walked past the mill last night. He was talking to the stone. No, not talking. He was reading to it.', 'My sister\u2019s boy is dead. He has been dead since the spring. The letter came from a carter, of all people. At last I can stop looking at the road.', 'The bread tastes of paint this week. I told the miller, and he shouted at me. He has never shouted at anybody.'] };
