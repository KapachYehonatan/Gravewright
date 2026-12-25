// "King for One Night". A side quest in the hall of Bostorre, once the great houses have left for the front.
// 1 Before: the supper (Izen knows Gabija, the hall and the sixth chair) and the thaw (after27), so that the house is empty. Nothing later needs it, and it stays open after the end of the war.
// 2 Story: once a year, when her masters are away, the cook lets people in by the back door, to bring their quarrels to the king. There is no king. Her grandmother put a cousin on the chair, and it went on from there. This year's king is in bed with a cough, so Izen sits there.
//   Three cases, each with several outcomes. Endings: Gabija takes the chair herself / the chair stays empty, and people settle things in front of it / it goes on as before, in secret.
// 3 Explained by Gabija before the first case: why there is no king, why the king never speaks (a voice would give him away), and what the five things on the table mean.
// 4 Gain: a warm, funny night in a house that was only cold until now; judging without a word, with five things that can each be used only once; and Garazi, seen without her iron.
//
// What they say                                          -> what shows it                                  -> what is true
//   Kostas: "The line has always been there"             -> fresh chalk on both his knees                  -> he moves it every night, so that his brother will shout at him. Otherwise they never speak
//   Teofil: "The boots were lost at the front"           -> red thread in the left boot, on his own foot   -> he took them from the dead man's bundle, and wants to be paid for them as well
//   The woman in grey: "I wash linen"                    -> gloves indoors, soft hands, "my mountain"      -> Lady Garazi, who was cut in the fifteenth year of the war
// king31 1 agreed / 2 to 4 before case one to three / 5 all heard / 6 over. used31_<thing> spent. r31_<case> what was decided. kend 1 Gabija / 2 empty chair / 3 as before
import type { Stage } from './talk';
type F = Record<string, number>; const S = 'Izen', G = 'Gabija', K = 'Kostas', P = 'Petras', R = 'Skaiste', TE = 'Teofil', W = 'A woman in grey', Z = 'Lady Garazi';
export type Thing = 'bread' | 'knife' | 'salt' | 'candle' | 'cup';
export const THINGS: { id: Thing; name: string; says: string }[] = [
  { id: 'bread', name: 'Bread', says: 'Share' }, { id: 'knife', name: 'Knife', says: 'Divide' }, { id: 'salt', name: 'Salt', says: 'You are lying' },
  { id: 'candle', name: 'Candle', says: 'Come into the light' }, { id: 'cup', name: 'Cup', says: 'You owe something' }];
/** Who stands before the chair: the figure, and the name to press. */
export const CASES: { id: string; who: [string, string][] }[] = [
  { id: 'door', who: [['k_kostas', K], ['k_petras', P]] }, { id: 'boots', who: [['k_ramune', R], ['k_teofil', TE]] }, { id: 'grey', who: [['k_grey', W]] }];
export const kingOpen = (f: F) => !!f.after27 && !f.king31;
export const left31 = (f: F) => THINGS.filter(t => !f['used31_' + t.id]);

/** Gabija, beside the road in Medune. */
export async function ask31({ tell, ask, L }: Stage): Promise<boolean> {
  const over = !!L.flags.after29;
  await tell(G, 'There you are. The one who can carry a jug without spilling. Have you got anything to do tonight?'); await tell(S, 'What are you doing down here? Who is cooking up there?');
  await tell(G, (over ? 'Nobody. All five houses are sitting in the church and arguing about who was right.' : 'Nobody. All five houses have driven off to the front, with their hats and their candles.') + ' The hall is empty, and that happens on one night in the year at most. I need somebody who can sit still.'); await tell(S, 'Sit where?');
  await tell(G, 'You have seen the sixth chair. Velmar has had no king for a hundred and fifty years. Whoever has a quarrel has to take it to one of the great houses, and pay for being heard.');
  await tell(G, 'My grandmother thought that was a pity. So she put her cousin on the chair, let people in at the back door, and told them that the king would hear them. For nothing.'); await tell(S, 'And they believed that?');
  await tell(G, 'They got a judgement and a bowl of soup. Since then there has been a king once a year. For eleven years it has been my uncle, and now he is in bed with a cough. One cannot have a king who coughs.');
  if (await ask(G, 'So. Will you be king for one night?', ['Until morning. Then I must go on.', 'Not tonight.'])) { await tell(G, 'I shall stand here a little longer. A king is not found on every corner.'); return false; }
  L.flags.king31 = 1; await tell(G, 'Good. Wash your hands.'); return true;
}
/** In the hall, before the first knock. */
export async function rules31({ tell, ask, L }: Stage) {
  await tell('', 'The long table is bare. Gabija has wiped the dust off the finest chair, and hung a red curtain round your shoulders. The crown is made of pastry, and still warm.'); await tell(S, 'It smells of butter.'); await tell(G, 'Do not eat it before the end.');
  await tell(G, 'Now listen. The king never says a word. If he had a voice, somebody would know it. He has five things in front of him, and he pushes one of them across the table to somebody. I tell them what he means.');
  await tell(G, 'Bread means: share. The knife means: divide it. Salt means: you are lying. The candle means: come into the light, I want to see you. And the cup means: you owe something.');
  await tell(G, 'A thing that you have given away is gone for the night. There are three quarrels waiting outside. So think about what you may still need.');
  if (await ask(G, 'Is that clear, Your Majesty?', ['Let them in.', 'And if I am wrong?'])) { await tell(G, 'Then you are wrong. The great houses are too, only they charge for it. Listen well, look at them well, and nobody can ask for more than that.'); }
  L.flags.king31 = 2;
}
/** What is said before the king has to move his hand. */
export const HEAR: Record<string, (s: Stage) => Promise<void>> = {
  async door({ tell }) {
    await tell('', 'Two brothers come in. They leave so much room between them that a cow would fit in it.'); await tell(P, 'Your Majesty. When our father died, we divided the house with a line of chalk. That side is his, and this side is mine. That went well for a year.');
    await tell(P, 'Then the line began to walk. Every morning it is a thumb nearer to my bed. By now the front door is on his side, and I climb in through the window.'); await tell(K, 'The line has always been there. He has grown fatter.');
    await tell(P, 'You see how he is? In the morning I shout at him, and he shouts back, and then it is quiet again until the next morning.'); await tell('', 'Kostas is looking at the floor. There is white dust on both his knees, and he is trying to stand in such a way that nobody sees it.');
  },
  async boots({ tell }) {
    await tell(TE, 'Teofil, collector for the army. It is a simple matter. This woman\u2019s husband was given a pair of boots. The boots were lost at the front. She owes the army twenty zor.'); await tell(R, 'My husband was lost at the front. The boots were on him.');
    await tell(TE, 'I am very sorry about that. But it is not in the list.'); await tell(R, 'They sent me his bundle. A spoon, a shirt and a belt. No boots. And I would have known them anywhere. The left one was torn, and I had only red thread in the house.');
    await tell(TE, 'Then they were not even in good order. I could ask for twenty-five.'); await tell('', 'He puts his left foot behind the right one. They are good boots. They are much better than his coat.');
  },
  async grey({ tell }) {
    await tell('', 'The last one comes alone. A woman in a grey headscarf, very upright. She has kept her gloves on.'); await tell(W, 'I wash linen. I have no quarrel. I have only a question, and there is nobody whom I may ask.');
    await tell(W, 'Suppose a child had been born with something. And its own mother had it taken away, on the first night, out of fear. Nobody ever told the child. It grew up, and wore a hat, and thought that everybody had a scar there.');
    await tell(W, 'Now it is old. The mother is long dead, up on my mountain. Whom may it be angry with?'); await tell('', 'Gabija has stopped stirring the soup. The woman holds her hands folded. A washerwoman\u2019s gloves would be wet, and these are lined with fur.');
  }
};
type Rule = (s: Stage) => Promise<void>;
const open = async ({ tell }: Stage) => { await tell(G, 'The king asks you to step into the light.'); await tell('', 'Kostas steps forward. The candle shines on his knees, and on the chalk.'); await tell(P, 'It was you.'); };
const why = async ({ tell }: Stage) => { await tell(K, 'Every night. A thumb at a time.'); await tell(P, 'But why? You have more room than you can sweep!'); await tell(K, 'Because then you come over in the morning and shout. Since Father died, you have not said anything else to me.'); await tell('', 'For a while nobody says anything. It is a different kind of quiet.'); await tell(P, 'You could have knocked, you ox.'); };
const boots = async ({ tell }: Stage) => { await tell('', 'In the light one can see it from the chair. Across his left boot runs a crooked seam, in red thread.'); await tell(R, 'Take them off.'); await tell(TE, 'These are, there has been, I can explain it.'); await tell(R, 'I sewed that by the window. He held the lamp for me. Take them off.'); await tell('', 'He goes home through the slush in his socks. She holds the boots in her arms as one holds a child.'); };
/** What each thing does. r31: 2 it is mended, 1 it is settled, 3 it has gone wrong. */
const DOOR: Record<string, [number, Rule]> = {
  'bread': [1, async ({ tell }) => { await tell(G, 'The king says: share. One table, and one loaf on it, every evening.'); await tell(P, 'With him?'); await tell(K, 'With him?'); await tell('', 'They say it at the same moment, and both have to look away so as not to laugh. Nobody has mentioned the chalk.'); }],
  'knife': [3, async ({ tell }) => { await tell(G, 'The king says: divide it. Even the door.'); await tell(P, 'The door? How does one divide a door?'); await tell(K, 'With a saw.'); await tell('', 'They leave with one yard of cold air between them. From now on each of them will have half a door, and the wind will have the rest.'); }],
  'salt:k_kostas': [2, async s => { await s.tell(G, 'The king says that you are lying.'); await s.tell('', 'Kostas goes red, and then he rubs his knees. That does not help. It only makes his hands white as well.'); await why(s); }],
  'salt:k_petras': [3, async ({ tell }) => { await tell(G, 'The king says that you are lying.'); await tell(P, 'Me? I climb in through the window!'); await tell('', 'Kostas could say something now. He opens his mouth, and shuts it again. They leave by two different doors.'); }],
  'candle:k_kostas': [2, async s => { await open(s); await why(s); }],
  'candle:k_petras': [1, async ({ tell }) => { await tell(G, 'The king asks you to step into the light.'); await tell('', 'Petras steps forward. He has scratches on both hands, from the window frame.'); await tell(K, 'I did not know that it was so narrow.'); await tell(K, 'You can have the door. I will take the window.'); await tell(P, 'You would never fit through it.'); }],
  'cup:k_kostas': [1, async ({ tell }) => { await tell(G, 'The king says that you owe him something.'); await tell(K, 'A door. I know.'); await tell('', 'He says it very quietly. He does not say why he took it, and his brother does not ask.'); }],
  'cup:k_petras': [3, async ({ tell }) => { await tell(G, 'The king says that you owe him something.'); await tell(P, 'I owe him? I have no door left that I could give him!'); await tell('', 'He goes. Kostas stays standing there for a moment longer, and looks at the cup as if he had won the wrong thing.'); }]
};
const BOOTS: Record<string, [number, Rule]> = {
  'bread:k_ramune': [1, async ({ tell }) => { await tell(G, 'The king shares with you. He pays the twenty zor himself.'); await tell('', 'Gabija counts them out of the housekeeping box, very slowly, one by one. Teofil bows, and backs out of the room. He takes small steps, with the left foot always behind.'); await tell(R, 'I thank the king. But I would sooner have known where they are.'); }],
  'bread:k_teofil': [3, async ({ tell }) => { await tell(G, 'The king says: share. She pays ten, and you forget the other ten.'); await tell(TE, 'A wise king.'); await tell(R, 'Half of a wrong thing.'); await tell('', 'She lays ten zor on the table. One of them is a button.'); }],
  'knife': [3, async ({ tell }) => { await tell(G, 'The king says: divide it. Ten zor each.'); await tell(TE, 'I am to pay as well? For what?'); await tell('', 'He asks it a little too loudly. But nobody follows it up, and Skaiste pays for half a pair of boots that she will never see again.'); }],
  'salt:k_teofil': [2, async s => { await s.tell(G, 'The king says that you are lying.'); await s.tell(TE, 'I? Where? It is all in the list!'); await s.tell(G, 'The king is not looking at your list. He is looking at your feet.'); await boots(s); }],
  'salt:k_ramune': [3, async ({ tell }) => { await tell(G, 'The king says that you are lying.'); await tell('', 'Gabija says it so softly that she has to say it twice.'); await tell(R, 'Then he is a king like the others.'); await tell('', 'She puts the twenty zor on the table, turns round, and goes.'); }],
  'candle:k_teofil': [2, async s => { await s.tell(G, 'The king asks you to step into the light.'); await boots(s); }],
  'candle:k_ramune': [1, async ({ tell }) => { await tell(G, 'The king asks you to step into the light.'); await tell('', 'Skaiste steps forward. Her shoes are made of bark and string. Even the collector looks at them for a long time.'); await tell(TE, 'There may be a mistake in the list. I shall write that they were stolen.'); await tell(R, 'Were they?'); await tell(TE, 'Good night, Your Majesty.'); }],
  'cup:k_teofil': [1, async ({ tell }) => { await tell(G, 'The king says that you owe her something.'); await tell(TE, 'The army owes nobody anything.'); await tell(G, 'He did not mean the army.'); await tell('', 'The collector puts down his list, and counts twenty zor into her hand. He is in a great hurry to get out.'); }],
  'cup:k_ramune': [3, async ({ tell }) => { await tell(G, 'The king says that you owe it.'); await tell(R, 'He walked in them for forty days, and then he did not walk any more. That is half a zor a day.'); await tell('', 'She pays. She does not curse anybody, and that is worse.'); }]
};
const GREY: Record<string, [number, Rule]> = {
  'bread': [2, async ({ tell }) => { await tell(G, 'The king says: share.'); await tell(W, 'Share what?'); await tell(G, 'The question, I think. It sounds as if somebody had been carrying it about alone.'); await tell('', 'The woman looks at the bread. Then she takes off her gloves, breaks it, and gives Gabija the larger half. On her finger there is a ring made of plain iron.'); await tell(Z, 'I am surely not the only one who was never told. I shall go and ask the others.'); }],
  'knife': [3, async ({ tell }) => { await tell(G, 'The king says.'); await tell('', 'Gabija looks at the knife, and does not know what to say. She does not need to.'); await tell(W, 'Yes. That is what it was. A small one, with a handle of bone.'); await tell('', 'She pushes the knife back across the table with one finger, and leaves.'); }],
  'salt': [1, async ({ tell }) => { await tell(G, 'The king says that you are lying.'); await tell('', 'The woman takes off one glove. Her hand has never wrung out a sheet.'); await tell(Z, 'That is so. I do not wash linen. But the question was true.'); await tell('', 'That is so too. She waits a little longer, but the salt is all the answer that she gets.'); }],
  'candle': [2, async ({ tell }) => { await tell(G, 'The king asks you to step into the light.'); await tell('', 'She steps forward, and slowly unties the headscarf. It is Lady Garazi Burdinar. In her grey hair there are two smooth round scars.'); await tell(Z, 'Nobody has seen them since the midwife.'); await tell('', 'You would like to say something. But the king has no voice. So you lift the scarf from your own forehead, only a finger wide, and only for a moment.'); await tell(Z, 'Thank you, Your Majesty.'); }],
  'cup': [1, async ({ tell }) => { await tell(G, 'The king says that something is owed.'); await tell(W, 'By whom? By the mother, or by the child?'); await tell('', 'Gabija does not know. She fills the cup, and puts it into the woman\u2019s hands.'); await tell(W, 'So one can also simply say that. That something is owed.'); await tell('', 'She drinks it standing up, to the last drop.'); }]
};
const BOOK: Record<string, typeof DOOR> = { door: DOOR, boots: BOOTS, grey: GREY };
/** The king moves one thing towards somebody. */
export async function judge31(s: Stage, n: number, thing: Thing, who: string) {
  const c = CASES[n], f = s.L.flags, [r, go] = BOOK[c.id][`${thing}:${who}`] ?? BOOK[c.id][thing]; f['used31_' + thing] = 1; f['r31_' + c.id] = r; await go(s); f.king31 = n + 3;
}
/** All three have been heard. */
export async function end31({ tell, ask, L }: Stage) {
  const f = L.flags, good = CASES.filter(c => f['r31_' + c.id] === 2).length, bad = CASES.filter(c => f['r31_' + c.id] === 3).length;
  await tell('', 'The last footsteps go away across the yard. Gabija bolts the back door, and sits down on the edge of the table, which nobody has ever done.');
  await tell(G, good === 3 ? 'My uncle has done this for eleven years. He has never had a night like this one.' : bad > 1 ? 'Well. Some nights are like that. My uncle once gave a man\u2019s wife to his neighbour, by mistake. It took all winter to put that right.' : 'Not bad. I have seen kings who fell asleep.');
  if (f.r31_grey) await tell(G, 'And the woman in grey. I have poured wine for her for twenty years, and I did not know her until she took hold of the ' + (f.used31_bread ? 'table' : 'chair') + '. We say nothing about that, you and I.');
  await tell(S, 'What happens next year?'); await tell(G, 'That is what I ask myself. My uncle will not get any younger. And you will be somewhere on a road.');
  const k = await ask(G, 'What does the king say?', ['You take the chair, Gabija.', 'Leave the chair empty, and let them in all the same.', 'Find another cousin. It works.']); f.kend = k + 1;
  if (k === 0) { await tell(G, 'I? I am the cook.'); await tell(S, 'You told all of them what I meant. I only moved the bread.'); await tell('', 'She looks at the chair for a long time. Then she goes round the table, and tries it. Her feet do not reach the floor.'); await tell(G, 'It is hard. No wonder nobody wanted it.'); }
  if (k === 1) { await tell(G, 'And who judges?'); await tell(S, 'The brothers knew the answer. So did the collector. They only needed a room in which somebody listens.'); await tell(G, 'An empty chair that listens. And soup.'); await tell(G, 'We have had the chair for a hundred and fifty years. It would be the first time that it was any use.'); }
  if (k === 2) { await tell(G, 'There is one with a good back, and he hardly ever talks. He keeps geese.'); await tell('', 'She is already folding the red curtain. Next year it will hang over other shoulders, and the back door will be open again.'); }
  await tell('', 'Then the two of you eat the crown. It is filled with plums.'); f.king31 = 6;
}
/** Gabija afterwards, back on the road in Medune, and one line for whoever looks into the hall. */
export const LATER31 = (f: F) => f.kend === 1 ? 'I have had a cushion made for the chair. A king may have a cushion.' : f.kend === 2 ? 'Yesterday two people came in, shouted at the empty chair for an hour, and went home as friends. I gave them soup.' : 'The cousin with the geese is practising. He sits very well. He only must not bring the geese.';
