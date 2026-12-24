// "The Short Sack": a night in the mill. Three people, one locked door, and somebody who takes a handful out of every sack.
// mill0 the mill has been entered; e_* what has been found; w_miller, w_hana, w_ondra how many of their two stories have come apart; mwrong wrong weighings
// mill: 1 the miller knows, 2 nobody was named, 3 the carter took the blame, 4 morning came first
import type { Stage } from './talk';
export type Who = 'miller' | 'hana' | 'ondra'; export type Clue = 'prints' | 'splinter' | 'thread' | 'mitten' | 'tally' | 'apron';
const M = 'The miller', H = 'Hana', O = 'Ondra', T = 'Tur'; export const NAME: Record<Who, string> = { miller: M, hana: H, ondra: O };
/** What is still open, for the page that says what to do next. */
export const MILL = (f: Record<string, number>) => f.mill0 && !f.mill ? 'Somebody takes grain from the mill at night. One of the three people inside it is lying about more than that.' : '';
export const CLUES: Record<Clue, { name: string; text: string }> = {
  prints: { name: 'Small footprints', text: 'Bare feet in the flour, from the ladder to the sacks and back up. The flour was spread this evening.' },
  splinter: { name: 'A red splinter', text: 'It was stuck in a groove of the millstone. Painted wood, with letters on it.' },
  thread: { name: 'The sewn sack', text: 'One sack was cut open with a knife, and sewn up again with red thread.' },
  mitten: { name: 'A wet mitten', text: 'It was drying behind the stove. It is large, and it smells of horses.' },
  tally: { name: 'The tally board', text: 'The weight of every delivery. One sack has been short every Friday since October.' },
  apron: { name: 'Hana\u2019s apron', text: 'A long piece of red thread has been pulled out of its hem. The needle is still in the pocket.' } };
/** Two stories each, and the one thing that cannot be true at the same time. `near` is a good thought that proves nothing yet, and costs nothing. */
export const WORDS: Record<Who, { say: string; key: Clue; near?: [Clue, string][] }[]> = {
  miller: [{ say: 'The house sends me barley, and I grind barley. Nothing else has ever been under that stone.', key: 'splinter' },
    { say: 'It was one sack, on one night. A mistake. It never happened before, and it never happened again.', key: 'tally' }],
  hana: [{ say: 'I climbed up to bed before the flour was spread. I did not come down again until you knocked.', key: 'prints', near: [['apron', 'The apron shows that Hana has been sewing. It does not show when she was down here.']] },
    { say: 'I came down for a cup of water. I never went near a sack, and I never touched one.', key: 'apron', near: [['thread', 'Somebody sewed that sack with red thread. But whose thread was it?'], ['prints', 'She has already admitted that she came down.']] }],
  ondra: [{ say: 'I hand the sacks over at the door, and I drive home. I have never set foot in this mill.', key: 'mitten' },
    { say: 'Then it is the road. It is full of holes. A sack tears by itself, and a handful falls out behind the cart.', key: 'thread', near: [['tally', 'A bad road could explain that, if it were always the same bad road.']] }] };
export const done = (f: Record<string, number>) => f.w_miller === 2 && f.w_hana === 2 && f.w_ondra === 2;

/** By day, beside the mill. Resolves to true when they go in. */
export async function miller({ L, tell, ask }: Stage): Promise<boolean> {
  const f = L.flags;
  if (f.mill) { await tell(M, ['', 'Listen. You cannot hear anything, can you? Forty years I have lived inside that noise. I am going to leave it off for a while.', 'The sacks still come up short. I have bought better scales. They say the same thing.', 'The new carter is honest, and dull. Hana does not talk to me at breakfast.', 'Nothing has been taken since I sent him away. You see? Hana has been ill. It is the damp.'][f.mill]); return false; }
  if (f.mill0) return (await ask(M, 'It is still Friday, and there is still a thief. Are you coming back in?', ['Go in.', 'Not yet.'])) === 0;
  await tell(M, 'You are the one who put the knocking man to sleep. So you are not easily frightened, and you are not from here. That is what I need.');
  await tell(M, 'I grind barley for the great house. It comes on Fridays, in sealed sacks. And every Friday, one sack is a handful short.'); await tell(T, 'A handful. Somebody is hungry.');
  await tell(M, 'Then why not ask? There are three of us in there at night. My daughter Hana, Ondra who drives the cart, and me. And the door is locked.');
  if (await ask(M, 'Today is Friday. Come tonight, and tell me which of them it is.', ['We will come tonight.', 'Not today.'])) return false; return true;
}
export async function arrived({ L, tell }: Stage) {
  L.flags.mill0 = 1; await tell(M, 'The cart came an hour ago. That sack at the front was full when it left the house, and look at it now.'); await tell(M, 'Look around. Talk to them. I have nothing to hide.'); await tell(T, 'That is what he says before anybody has asked.');
  await tell(M, 'But be quick. The sacks go under the stone at sunrise.');
}
/** Something worth remembering. */
export async function clue({ L, tell }: Stage, c: Clue) { const f = L.flags, first = !f['e_' + c]; f['e_' + c] = 1; await tell(CLUES[c].name, CLUES[c].text, first ? 'You can use this to test what people tell you.' : ''); }
const FIRST: Record<Who, [string, string]> = { miller: [M, 'Me? It is my mill. But ask, if it helps you to be thorough.'], hana: [H, 'Father says that you are clever. I hope that you are kind as well.'], ondra: [O, 'I only drive the horses. Nobody tells me anything, and I like it that way.'] };
/** One of the three says something. Resolves to true when Sava wants to weigh it. */
export async function claim({ L, tell, ask }: Stage, w: Who): Promise<boolean> {
  const f = L.flags, n = f['w_' + w] ?? 0; if (n > 1) { await tell(NAME[w], { miller: 'I have said it. Do not make me say it twice.', hana: 'Not in front of him. Wait until you know all of it.', ondra: 'I have nothing left to lie about. It is quite restful.' }[w]); return false; }
  if (!f['m_' + w]) { f['m_' + w] = 1; await tell(...FIRST[w]); }
  return (await ask(NAME[w], WORDS[w][n].say, ['Weigh these words.', 'Leave it for now.'])) === 0;
}
/** A story has come apart. */
export async function broke({ L, tell, ask }: Stage, w: Who) {
  const f = L.flags, n = f['w_' + w] ?? 0; f['w_' + w] = n + 1;
  if (w === 'miller') { if (!n) { await tell('', 'You hold the splinter up to the lamp. There are letters on it, painted by hand.'); await tell(M, 'Old fence boards. One sack of them. Somebody at the house made a mistake.'); }
    else { await tell('', 'He looks at the board for a long time. The numbers are in his own hand.'); await tell(M, 'The top of the sack is barley. Under it is wood. The steward said that it was firewood.'); await ask(M, 'I can read, courier. So I stopped looking.', ['What does it say on the wood?', 'Every Friday since October.']); await tell(M, 'I grind what they send me. If I do not, there are other mills.'); } }
  else if (w === 'hana') { if (!n) { await tell(H, 'Those are mine. I was thirsty. Is that a crime now?'); await tell(T, 'Barefoot, in winter, past a warm stove. That is a great thirst.'); }
    else { await tell('', 'She puts her hand over the pocket, but she is too late.'); await tell(H, 'I sew badly. I knew that somebody would see it one day.'); await tell(H, 'It is not what you think. Please do not say it yet. Not while he is listening.'); } }
  else if (!n) { await tell(O, 'All right. All right! It is cold on that cart. She lets me sit by the stove until the horses have rested.'); await tell('', 'Hana is suddenly very busy with the lamp.'); }
  else { await tell(O, 'Cut with a knife. Yes. And then sewn up again. That is not how a road works.'); await tell('', 'He looks at Hana, and looks away a moment too late.'); await tell(O, 'I never open the sacks. I know what they weigh. Barley is heavier.'); }
  if (done(f)) await tell('', 'All three have run out of stories. The wind changes, and somewhere above you the sails begin to groan.');
  else if (f['w_' + w] === 1) await tell('', 'That was one story. There is already another one behind it.', 'Ask the same person again.');
}
/** What was taken, and why. `out` moves the miller outside. */
export async function names({ L, tell, ask, fade }: Stage, out: (gone: boolean) => void, halt: () => void) {
  const f = L.flags; await tell(M, 'The wind has turned. I have to set the sails, or it will tear them off. Nobody leaves.'); if (fade) await fade(() => out(true)); else out(true);
  await tell('', 'Hana kneels down in front of the chest, and moves a blanket.'); await tell('', 'The chest is full of small wooden boards. Each one is as long as a finger, and painted red.');
  await tell(T, 'I know these. Your soldiers wear them around their necks.'); await tell('Sava', '\u201cRadko, third spear. Jan, from the ferry. Pavel. Pavel.\u201d There is another Pavel under that one.');
  await tell(H, 'When a soldier dies, the board goes back to the great house. Then the house has to write to the family, and pay them.'); await tell(H, 'It costs less to send them here.');
  if (await ask(H, 'I cannot save all of them. He would notice. So I take one handful out of every sack, before it goes under the stone.', ['How many do you have?', 'People think that these men are still alive.'])) await tell(H, 'Yes. They set a place for them at the table. I hear them talk about it when they come for flour.'); else await tell(H, 'Four hundred and twelve. I say them in the evening, so that somebody does.');
  await tell('', 'At the very bottom, one board is wrapped in cloth. \u201cMatej, of the mill.\u201d'); await tell(H, 'My brother. It came in November.'); await tell(H, 'Father thinks that Matej is only bad at writing letters.');
  if (fade) await fade(() => out(false)); else out(false); await tell('', 'The door opens. The miller has frost in his beard.');
  const c = await ask(M, 'Well? You have had all night. Which of them is it?', ['Give him the board in the cloth.', 'Nobody. It is your scales.', 'It was the carter.']); f.mill = c + 1;
  if (c === 0) {
    await tell('', 'He reads it. He turns it over, as if there might be something else on the other side.'); await tell(M, 'November.'); await tell(M, 'I was angry with him in November. I said so, out loud, over the noise.'); await tell('', 'He walks to the wall and pulls a wooden lever. The stone turns more and more slowly.'); halt(); await tell('', 'You had not noticed how loud it was until it stopped.');
    await tell(M, 'Read them to me, Hana. All of them. I will hold the lamp.'); await tell(O, 'And on Friday, when I bring the next cart?'); await tell(M, 'Bring it. I will tell the house that the wind is bad this year.');
  } else if (c === 1) {
    await tell(M, 'My scales.'); await tell('', 'He looks at the chest, and at the blanket, which is lying on the floor. He looks for exactly as long as it takes to understand something.'); await tell(M, 'Yes. They are old scales.'); await tell('', 'He goes to the stone, and turns his back on all of you. The next sack goes in.');
    await tell(H, 'He knows. He will never say it, and he will never sleep.'); await tell(H, 'But next Friday I will have another handful. Thank you.');
  } else {
    await tell('', 'Ondra opens his mouth. Then he looks at Hana, and closes it.'); await tell(O, 'Yes. It was me. I was hungry.'); await tell(M, 'You ate wood?'); await tell(O, 'I was very hungry.'); await tell(M, 'Get out. Do not come back, and take that old chest with you. I do not want anything here that you have touched.');
    await tell('', 'Ondra picks up the chest as if it weighed nothing at all. In the doorway, he nods to you.'); await tell(H, 'He is taking them to the postmaster. Now somebody will write to the families.'); await tell(H, 'He could have had a warm stove all winter.');
  }
  L.motifs.add('mill'); await tell(H, c === 2 ? 'This was for him. I had nearly finished it. You take it.' : 'I stitched this on the nights when I was too afraid to go down. Take it.', 'New motif for your cloak: The mill.');
}
/** Too many wrong answers: the sun comes up, and the miller decides by himself. */
export async function sunrise({ L, tell }: Stage) {
  L.flags.mill = 4; await tell('', 'The window turns grey, and then yellow.'); await tell(M, 'It is morning. All night long you have been telling me what cannot be true. I still do not know what is.'); await tell(M, 'So I will do it the old way. Ondra. You are not family. Go.');
  await tell(O, 'I did not take anything.'); await tell(M, 'Then you will not have much to carry.'); await tell('', 'Behind you, Hana closes the lid of a chest. Something made of wood rattles inside it.'); await tell(T, 'We came here to find a thief. I think that we have just helped one.'); await tell('', 'The stone begins to turn.');
}
/** What people say about it later, once each. The order is that of `mill`. */
export const HEARD: Record<string, string[]> = {
  vesna: ['Hana comes to every house now, and reads one name at the door. Nobody closes it. I have baked for nine families since Sunday.', 'The miller buys his candles here. Forty in one week. He says that it is dark at the mill. It was always dark at the mill.', 'Three letters came today, all in the postmaster\u2019s writing. Three women read them on my step. It was bad news, and they thanked him for it.', 'The miller has sent that nice boy with the cart away. My cousin saw him walking over the pass, in his thin coat.'],
  radim: ['The mill is quiet. I lay awake all night because of it. Then I heard why, and I lay awake again.', 'I walked past the mill last night. He was talking to the stone. No, not talking. He was reading to it.', 'My sister\u2019s boy is dead. He has been dead since the spring. The letter came from a carter, of all people. At last I can stop looking at the road.', 'The bread tastes of paint this week. I told the miller, and he shouted at me. He has never shouted at anybody.'] };
