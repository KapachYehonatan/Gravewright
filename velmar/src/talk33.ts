// "Not Found Yet". A side quest in Elurbide, once the long house is quiet again.
// 1 Before: after17. It is open for as long as Izen is in the village. Nothing later needs it.
// 2 Story: Oreina's game of hide and seek. Izen has never played: Mother Esku always called the game off before somebody could touch Izen's head. Three children are found by their tracks. The fourth, Ekia, has never been found by anybody,
//   and it is not a game for her: her father Katamo has told her about the thieves, and she has slept inside the woodpile since autumn, so that her bed is already empty when they come.
//   Endings: Izen says that nobody is coming, and she asks her father / her father crawls in and finds her himself / she keeps the place, and one person knows it. Then Izen hides, and is found.
// 3 Explained: Oreina says how the game goes, and that the snow tells everything. Which track belongs to whom is never said, it can be seen. A wrong place costs a snowball, and the laughing shows the direction.
// 4 Gain: a light hour between two dark quests, a new thing to read in the landscape, and Katamo as a father.
//
// What they believe                                   -> what shows it                                             -> what is true
//   "Somebody has come FROM the oven"                 -> bare toes in the direction of the pond, nobody at the end  -> Vakaris has walked backwards
//   Zahar: "I have seen nobody"                       -> small prints go to him and end; four boots under one fur  -> Oreina is under his fur
//   "That is only the goat"                           -> the goat is tied, and its rope is four steps long         -> Ekia wears the goat feet from the winter dance
//   Katamo: "Ekia sleeps at Igara's"                  -> Igara: "She sleeps at home", and her daughter's bowl is empty every morning -> she sleeps in neither
// hid 1 seeking / 2 only Ekia is missing / 3 Ekia is found / 4 over. h33_<who> found; a33_<who> asked; miss33 snowballs; hend 1 told / 2 her father finds her / 3 her secret
import type { Stage } from './talk';
type F = Record<string, number>; const S = 'Izen', T = 'Bidaro', R = 'Oreina', K = 'Katamo', E = 'Ekia', I = 'Igara';
export const hideOpen = (f: F) => !!f.after17 && !f.hid;
export async function begin33({ tell, ask, L }: Stage) {
  const f = L.flags;
  await tell(R, 'You. Can you count to thirty?'); await tell(S, 'Yes. Why?'); await tell(R, 'Then you are the seeker. We hide, you find us. Everybody else here is too old, or has bad knees, or is my father.');
  const n = await ask(R, 'Why are you making that face?', ['I have never played it.', 'I know how it goes.']);
  if (n) await tell(R, 'You have just gone red.'); await tell('', 'The children of Amberlow used to play it behind the church. Mother Esku always called you in just before it was your turn to hide. If somebody pulls you out of a bush, he pulls you by the hair.');
  await tell(R, 'It is easy. We are four: Xabi, who never takes his skates off. Vakaris, who came over the pass with you. Ekia. And me.'); await tell(R, 'It has snowed, so the snow tells you everything. If you look in the wrong place, you get a snowball. That is the law.');
  await tell(R, 'And it is not over before everybody is found. That is the law too. Now shut your eyes. Properly!'); f.hid = 1;
}
/** The snowball for a wrong place. The laughing comes from where somebody really is. */
export async function wrong33({ tell, L }: Stage, what: string, side: string) {
  const f = L.flags; f.miss33 = (f.miss33 ?? 0) + 1; await tell('', what);
  await tell('', f.hid === 1 ? `A snowball hits you in the neck. Somebody is laughing, over in the ${side}.` : 'A snowball hits you in the neck. That was Oreina. She is not even hiding any more.');
}
export const FOUND33: Record<string, (s: Stage) => Promise<void>> = {
  kid0: async ({ tell }) => { await tell('Xabi', 'That is not fair! You heard me breathing!'); await tell(S, 'You have cut two lines through the whole village.'); await tell('', 'He looks down at his skates, and then along the way that he has come. One can see him understand something.'); },
  rokas: async ({ tell }) => { await tell('', 'It is warm behind the oven. Between the stones and the wall sits a boy in a sack with holes for the arms.'); await tell('Vakaris', 'But I walked backwards!'); await tell(S, 'It was very good. Only, nobody comes from an oven.'); await tell('Vakaris', 'I learned it when we fled from Hirubi. So that they think we have gone the other way.'); },
};
export async function zahar33({ tell, ask, L }: Stage): Promise<boolean> {
  await tell('Zahar', 'Good day. I am standing here. I have seen nobody.'); const n = await ask('Zahar', 'A chief does not lie, courier.', ['Then I will look somewhere else.', 'You have four boots today, Zahar.']); if (!n) { await tell('', 'His fur coat giggles.'); return false; }
  await tell('', 'It is quiet for a moment. Then the fur coat says a very bad word, and Oreina crawls out from under it.'); await tell(R, 'You moved, Father!'); await tell('Zahar', 'I had an itch. I led six hundred people over the pass, and nobody ever forbade me to scratch.'); L.flags.h33_srna = 1; return true;
}
export async function three33({ tell, ask, L }: Stage) {
  const f = L.flags; await tell(R, 'Three! And only ' + (f.miss33 ? f.miss33 === 1 ? 'one snowball.' : 'a few snowballs.' : 'dry ears. Nobody has ever had dry ears.')); await tell('Xabi', 'Good. Now we will slide down behind the houses.'); await tell(S, 'Ekia is still missing.');
  await tell(R, 'Oh, Ekia. Nobody ever finds her. She comes out by herself when it is dark.'); await ask(R, 'We always stop after three.', ['You said that there is a law.', 'And if she is waiting?']); await tell('', 'The children look at each other. It seems that nobody has thought of that.');
  await tell(R, 'She has not left any tracks. She never does. You can ask Katamo, he is her father. Or Igara, who lives beside them.'); f.hid = 2;
}
/** Whom one can ask about her. */
export const ASK33: Record<string, (s: Stage) => Promise<void>> = {
  rys: async ({ tell, L }) => { await tell(K, 'Ekia? She will be at Igara\u2019s. She has slept there since autumn. Igara has a bed too many, and Ekia is seven. She likes it when somebody sings.'); await tell(S, 'You do not go and fetch her?'); await tell(K, 'I stand guard on the pass at night. So that nobody gets her.'); L.flags.a33_rys = 1; },
  vydra: async ({ tell, L }) => { await tell(I, 'Ekia sleeps at home. Where else? Katamo would not let her out of the house after dark. He counts her three times before he goes on guard.'); await tell(I, 'I will tell you something, but you must not laugh. I still put a bowl on the step for my daughter every evening. Since autumn it has been empty in the morning. And washed.'); await tell(S, 'I am not laughing.'); L.flags.a33_vydra = 1; },
  bobr: async ({ tell, L }) => { await tell('Kastor', 'If you are looking for somebody small: my goat feet are gone. Carved ones, to tie under your boots. We wear them at the winter dance, and stamp.'); await tell('Kastor', 'And somebody is taking logs from my woodpile. Not from the top, like a decent person. From the middle.'); L.flags.a33_bobr = 1; },
  sova: async ({ tell }) => { await tell('Hontza', 'At night something small goes past my door. On two feet, but they are a goat\u2019s. I have wished it a good night. It said \u201cgood night\u201d too.'); },
  zubr: async ({ tell }) => { await tell('Zahar', 'Katamo\u2019s girl? She is a good child. One never hears her. I used to think that this was the same thing.'); },
  turb: async ({ tell }) => { await tell(T, 'I was the best at this game. I once hid for a whole day. In the evening it turned out that they had gone to eat at noon.'); },
  bench: async ({ tell }) => { await tell(R, 'We are not helping you. That is the law as well.'); await tell('Vakaris', 'The goat is tied up, did you know that? I only mean it.'); await tell(R, 'Vakaris!'); },
};
/** At the woodpile. True: she lets Izen in. */
export async function knock33({ tell, ask, L }: Stage): Promise<boolean> {
  const f = L.flags, both = f.a33_rys && f.a33_vydra;
  if (!f.k33) { await tell('', 'The prints of the goat end in front of the woodpile. A goat does not walk into wood. Between two logs there is a little steam, as if the pile were breathing.'); f.k33 = 1; } await tell(E, 'There is nobody here.');
  const say = ['Come out. It is warm in the house.', 'You have won. The game is over.', ...(both ? ['Your father believes that you sleep at Igara\u2019s.'] : ['I will ask in the village first.'])], n = await ask(E, 'What do you want from nobody?', say);
  if (n === 2 && !both) return false;
  if (n < 2) { f.miss33 = (f.miss33 ?? 0) + 1; await tell(E, n ? 'It is not a game. Go away.' : 'That is just what they say. The thieves. Father says so. Go away!'); await tell('', 'Snow comes out between the logs, quite a lot of it, and very well aimed.'); if (!both) await tell(S, 'Where does she sleep, when it is dark? Somebody in the village must know that.'); return false; }
  await tell(S, 'And Igara believes that you sleep at home.'); await tell('', 'For a long time nothing happens. Then a log moves, and another. Behind them is a hole, just big enough for somebody of seven.'); await tell(E, 'You are the first who has asked both of them.'); return true;
}
/** Inside. Returns what Izen does. */
export async function inside33({ tell, ask, L }: Stage): Promise<number> {
  const f = L.flags; await tell('', 'It is a room. There is a blanket in it, half a loaf, two goat feet made of wood, and a soup spoon that has been washed. Somebody has cut lines into the log beside the door.'); await tell(S, 'How many are those?');
  await tell(E, 'Sixty-eight nights. I have worked it out. The thieves come at night, and take the children out of their beds. If my bed is empty, they think that they have been here already.'); await tell('', 'She says it as somebody else would explain how to tie a shoe.');
  await tell(E, 'It is a good plan. It only gets cold towards the morning.'); await tell(S, 'I hid as well when I was seven. Not in wood. Under a cap. Nobody was allowed to know what I look like.'); await tell(E, 'And did they find you?'); await tell(S, 'No. Nobody. For nineteen years.');
  await tell(E, 'Then it was a good place.'); await tell('', 'You think about that for longer than you wanted to.');
  const n = await ask(E, 'Will you tell on me?', ['Nobody is coming, Ekia. There are no thieves.', 'Let your father find you.', 'No. But one person has to know it.']); f.hend = n + 1; f.hid = 3; return n;
}
export async function told33({ tell }: Stage) {
  await tell(E, 'He says that they are kept in a mine.'); await tell(S, 'I have asked everybody about that mine. Everybody has it from somebody else. Nobody has ever stood in front of it.'); await tell('', 'She thinks. Then she takes the spoon, and the goat feet, and crawls out past you.');
}
export async function father33({ tell }: Stage) {
  await tell(E, 'Father. Have you ever seen a thief?'); await tell(K, 'Why are you not at Igara\u2019s?'); await tell(E, 'Have you ever seen one?'); await tell('', 'Katamo looks at the goat feet, and the spoon, and the bark in her hair. He is a man who can read tracks.'); await tell(K, 'No.');
  await tell(E, 'Grandfather?'); await tell(K, 'No. He neither.'); await tell(E, 'Then I would like to have my bed back.'); await tell('', 'He picks her up as if she were made of glass, although she is quite heavy and full of splinters.'); await tell(K, 'I was up there every night so that nobody would fetch you. And you were lying out here because of me.');
}
export async function finds33({ tell }: Stage) {
  await tell('', 'You only say one sentence to Katamo. He walks past you while you are still saying it.'); await tell('', 'He has to lie down on his stomach. One shoulder goes in, and the other does not. So he stays like that, half in the wood and half in the snow.');
  await tell(E, 'You are too big, Father.'); await tell(K, 'Yes.'); await tell(E, 'If they come now, they will see your legs.'); await tell(K, 'Let them. Then they will know that somebody is here already.'); await tell('', 'Nobody says anything for a while. Then one can hear that he is counting the lines beside the door, very quietly, and starts again from the beginning.');
  await tell(K, 'I built this. Not you. I built it, with one story every evening.'); await tell(E, 'It is still a good place.'); await tell(K, 'It is the best one I have ever seen. Will you show me how one gets out again?');
}
export async function secret33({ tell }: Stage) {
  await tell(E, 'Who?'); await tell(S, 'Somebody who puts a bowl of soup on her step every evening, and is glad when it is empty.'); await tell(E, 'Igara is not allowed to say it to Father.'); await tell(S, 'I do not think that she tells him everything.');
  await tell('', 'Igara says nothing at all when you tell her. She goes inside, and comes out with two blankets, the thick ones. They have hung on the fence every morning for thirty-one years.'); await tell(I, 'They were cut for a girl of six. That will do. One just has to pull up one\u2019s feet.'); await tell('', 'Katamo does not know anything. He goes up to the pass in the evening, to guard an empty bed.');
}
const WHERE = ['Behind Bidaro.', 'Behind the oven.', 'Beside the goat.'];
export async function hide33({ tell, ask, L }: Stage, go: (place: number) => Promise<void>, come: () => Promise<void>) {
  const f = L.flags; await tell(R, f.hend === 3 ? 'You have found Ekia? And you are not going to say where. Good.' : 'You have really found her. I shall have to make up a new law.'); await tell(R, 'And now you hide. We count.'); await tell(S, 'I?'); await tell('Vakaris', 'Everybody gets a turn.');
  const n = await ask('', 'They have shut their eyes already. Thirty is not much. Where do you go?', WHERE); await go(n); await tell('', n === 0 ? 'Bidaro does not say a word. He only makes himself a little broader.' : n === 1 ? 'It is warm there, and it smells of bread. Only your spear sticks up over the roof, like a flagpole.' : 'The goat looks at you. Then it eats a corner of your scarf, slowly, with its eyes shut.');
  await tell('', 'Twenty-eight. Twenty-nine. You notice that your heart is beating as if you were running from somebody. It has never done that before for fun.'); await come(); await tell(E, 'Found!'); await tell('', 'Eight hands pull you out by your sleeves, by your coat and by your hair. By your hair too. Nobody finds anything strange about it.');
  await tell(R, 'That was the worst hiding place I have ever seen.'); await tell(E, 'Izen has never been found before. One has to practise that too.'); await tell('', f.miss33 ? 'You are wet down to your shirt. You would not have wanted to miss it.' : 'You do not know what to say. So you laugh, and it comes out much too loud, and the goat takes a step back.', 'Ekia breaks a honey bun in two. She had saved it up for the thieves.'); f.hid = 4;
}
export const AFTER33: Record<string, (f: F) => string[]> = {
  bench: f => ['Vakaris is teaching the others to walk backwards. Soon nobody in this village will be found any more.', ...(f.hend === 3 ? [] : ['Ekia is the seeker now. She is terribly good at it. She knows all the places.'])],
  rys: f => f.hend === 1 ? ['She asked me three questions, and I had no answer to any of them. I have not gone on guard tonight.', 'She snores. I had not known that.'] : f.hend === 2 ? ['I have splinters in places that I will not name. I have asked Kastor to leave that pile as it is.', 'I will not tell her that story any more. I am looking for another one. Do you know one in which nobody gets lost?'] : ['Ekia says that she is very well at Igara\u2019s. She has grown fond of her. That is good. Then I can stand guard in peace.'],
  vydra: f => f.hend === 3 ? ['I lie awake, and listen to the wood. When it coughs, I bring out some tea. We have never said a word about it.', 'It is not right. I know. But for sixty-eight nights nobody knew, and now somebody does.'] : ['The bowl was full this morning, for the first time since autumn. I stood there and was sad, and then I was glad. It took a while until I had the right order.', 'Ekia came at noon, through the door. She wanted a second helping.'] };
