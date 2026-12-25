// "What the Snow Covers". The church between the lines, on the morning when the river is free of ice. The last quest of the main story.
// 1 Needs: "Five Seals" (after28). Who sits in the church was decided there, and by the whole game before it.
// 2 Story: both armies sit on two sides of one room and ask five questions. Izen walks to whoever can answer. While the truth is being said, the snow outside melts, and the dead of sixty years get up to carry out the last order. After the battle there is one more question: who is the courier? Four endings.
// 3 New to a player: the rules of the room (Varpa says them: one question, one answer, and the candles), who everybody is (names above their heads; each witness says who they are in the first words).
// 4 Gain: every person whom the player won over is needed here, with what only they know. And the end of the story.
//
// a29_<question> who answered it; wrong29 how many wrong people were asked; loud29 1 the candles went out once, and the room got out of hand
// winter 1 the dead were broken / 2 they are at rest; end 1 the hood comes off / 2 the hood stays on / 3 the last letter / 4 the twentieth letter; after29 1 done
//
// Question                                 who can answer                      where the player learned it
//   Who took our children?                 Hontza; Bidaro                      Nobody Missed Them: nobody did, nobody was ever missed
//   Whose children are on the cord?        Mother Esku; Varpa (church book)    Two Hundred and Fifty Caps; Two Voices
//   Which houses? Who says so?             Lady Garazi; Zenbar                 A Fever, They Say
//   Who killed Lord Beltzar?               Zenbar; Aritz                       A Fever, They Say: Lady Isil has said it herself
//   What is that to us?                    Morta; Vejas; Dana                  Flour from the Dead; Ten, and One; the washing
import type { Stage } from './talk'; import { WHO28 } from './talk28';
type F = Record<string, number>; const S = 'Izen', T = 'Bidaro', K = 'Varpa', Z = 'Aritz', D = 'Dana', E = 'Mother Esku', P = 'Linas', ZA = 'Zahar', O = 'Oreina', G = 'Lady Garazi', V = 'Steward Zenbar', B = 'Blazas', J = 'Lizar';
/** Who is in the room and can be asked. */
export const room29 = (f: F) => ['dana', 'aritz', ...WHO28.filter(w => !w.must && f['k28_' + w.id]).map(w => w.id), 'varpa', 'bidaro'];
/** Everybody who came to speak. */
export const ready29 = (f: F) => WHO28.filter(w => f['k28_' + w.id] === 2).map(w => w.id);
type Line = [string, string]; export type Ask29 = { id: string; by: string; text: string; right: Record<string, Line[]>; /** Nobody who knows it has come: Izen has to say it, and is believed less. */ none: Line[] };
export const ASKS29: Ask29[] = [
  { id: 'took', by: 'Katamo', text: 'My father died for the stolen children. So who took them?', right: {
    hontza: [['Hontza', 'I count for eleven villages. Nine children are missing in sixty years. Two fell through the ice. The others we buried.'], ['Hontza', 'There is a twelfth cord, with hundreds on it. I said \u201cchildren\u201d, and somebody heard \u201cours\u201d. I did not correct it.'], ['', 'She holds up the cord. It takes two people. On both sides of the room they are looking at the knots.']],
    bidaro: [[T, 'Nobody took them, Katamo. We have hundreds of empty beds, and not one mother who misses a child.'], [T, 'I have asked myself for six winters why that is. I did not like the answer.']] }, none: [] },
  { id: 'whose', by: J, text: 'Then whose are they? Somebody cut hundreds of children, and we heard every one.', right: {
    esku: [[E, 'I am the midwife of the great houses. Two hundred and forty-nine. That was me. Before me it was the woman who taught me.'], [E, 'They are born with two small bumps, here and here. One has to do it on the first night. Later it bleeds too much.'], ['', 'She says it as one says where the towels are. Then she sits down, because her knees have given way.']],
    varpa: [[K, 'I have read it to the end, every page. The ones with an ear of corn were brought here. The ones with an antler were brought here.'], [K, 'Only the children of five houses never were. \u201cBlessed at home. By the midwife.\u201d Sixty years long I thought that they were too proud for our cold water.']] }, none: [[S, 'I have seen the caps. Two hundred and fifty of them, in cupboards, under a chapel. With names.'], ['', 'They look at your empty hands. A courier can say many things.']] },
  { id: 'lords', by: B, text: 'The great houses? You are telling me that our lords have antlers?', right: {
    garazi: [[G, 'Garazi, of the house of Burdinar. Every spear in this room comes out of my mountain.'], ['', 'She takes off her iron hat. Nobody has ever seen her without it. She takes Blazas\u2019s hand, and lays two of his fingers on her forehead. Here, and here.'], [B, 'There is something there.'], [G, 'There was.']],
    zenbar: [[V, 'Zenbar, steward of the Odolars. First box, first year. One boy.'], ['', 'He puts a cap on the altar. It is as small as a pear. Then he lifts his hair away from his temples, and for the first time his hands are not steady.'], [V, 'One finds it in the books, if one knows what it is that one is not finding.']] }, none: [[S, 'All five. They have hidden it for so long that some of them do not know it themselves.'], ['', 'Somebody laughs. It does not sound happy.']] },
  { id: 'eve', by: 'Virtis', text: 'And Lord Beltzar? The Adarri murdered him on the evening before his wedding. That is why we are here!', right: {
    zenbar: [[V, 'He was my father. He wanted to tell everybody what he was, at his own wedding.'], [V, 'His sister paid a man for it. I have found the sum. Eleven zor. For sixty years it was entered under \u201cFlowers\u201d.']],
    aritz: [[Z, 'My mother rode out to meet him that night, and came home alone, and burned her gloves'], [Z, 'I found that out as a boy, and she said that I had dreamed it, and it was easier to have dreamed it'], ['', 'Everybody is waiting for the rest. He looks across the room at the laundress, and then he finishes his sentence.'], [Z, 'She had him killed.']] }, none: [[S, 'His own sister had him killed, so that he would not tell. She said it to me herself.'], ['', 'It is true. It sounds like something that one says about a lady.']] },
  { id: 'us', by: 'Lieutenant Kovas', text: 'So the lords have lied. What is that to us? Tomorrow there will be a new order.', right: {
    morta: [['Morta', 'I bake bread in Amberlow. My son Rimkus lay under your mill, Lieutenant, as a board. They ground him into the flour, so that nobody would count him.'], ['Morta', 'His name was Rimkus. I would like to hear it from everybody who has eaten that bread.'], ['', 'It takes a moment. Then somebody says it, at the back, and after him the whole eastern side.']],
    vejas: [['Vejas', 'I was one of eleven, from Medune. We were sent through the ford because a line on a map was crooked.'], ['Vejas', 'I carried Tadas out, and then I went on walking. I am not brave. I am only the one who can still tell you about it.'], ['', 'Lankas takes his bow from his shoulder and pushes it under the bench with his foot.']],
    dana: [[D, 'I am the laundress. For eight years I washed for your army. I know you all by your buttons.'], [D, 'When a shirt came back with a hole in it I mended it, and gave it to the next one. There are shirts here that have had five owners. Five!'], ['', 'All along the eastern bench, men are looking down at their own sleeves.']] }, none: [] },
];
/** Somebody who was asked the wrong thing. */
export const NOT29: Record<string, Line> = { dana: [D, 'I can tell you about shirts. Not about that.'], aritz: [Z, 'I could only say what I was told, and I do not believe that any more'], esku: [E, 'That is not mine to answer, child. Look around you.'], hontza: ['Hontza', 'I cannot count that. Ask somebody who was there.'], zenbar: [V, 'There is no entry for that. Not in my books.'], garazi: [G, 'I know about iron. That is not iron.'], morta: ['Morta', 'I do not know that. I am sorry. I bake.'], vejas: ['Vejas', 'I was not there. I ran away from somewhere else.'], varpa: [K, 'That is not in the church book.'], bidaro: [T, 'I would like to know that myself.'] };
/** Those who only stand beside the door have to be asked twice, with a look. */
export const SHY29 = 'has been standing beside the door the whole time, one hand on the latch. Now everybody is looking. The hand lets go of the latch.';
export async function start29({ tell, ask, L }: Stage) {
  const f = L.flags; f.q29 = 1; await tell('', 'The church between the lines. This morning both doors are open, and it is draughty.'); await tell('', 'The Adarri have come in from the west, and the army from the east. They have sat down on two sides, and everybody is looking at the floor in the middle, as if it were a river.');
  await tell(K, 'I ring here, so I make the rules. A spear stays outside. One question at a time, one side and then the other. And whoever knows the answer gets up and says it.'); await tell(K, 'I have lit four candles. If there is shouting, I blow one out. When it is dark, you can all go back to your war.');
  await tell(T, 'You called them here. You know who knows what.'); const n = ready29(f).length; await tell('', n > 4 ? 'Five letters, five people. They are sitting very upright.' : n ? 'Not everybody has come. Those who are here are looking at you.' : 'Those who have come are standing close to the doors.');
  await ask(S, 'You are standing in the middle. There is no bag that one could hold on to.', ['Ask.', 'I will find you somebody who knows.']);
}
export async function answer29({ tell, L }: Stage, q: Ask29, who: string) {
  const f = L.flags; if (f['k28_' + who] === 1) await tell('', `${WHO28.find(w => w.id === who)!.name} ${SHY29}`); for (const [a, b] of q.right[who]) await tell(a, b); f['a29_' + q.id] = 1 + room29(f).indexOf(who);
}
export async function none29({ tell }: Stage, q: Ask29) { await tell('', 'You look along the benches. The person who could answer this has not come.'); for (const [a, b] of q.none) await tell(a, b); }
export async function wrong29({ tell }: Stage, who: string, left: number) { await tell(...NOT29[who]); await tell('', left ? `On both sides they are beginning to talk at once. Varpa blows out a candle. ${['', 'One is', 'Two are', 'Three are'][left]} still burning.` : 'Now everybody is on their feet. A bench falls over.'); }
export async function loud29({ tell, L }: Stage) { L.flags.loud29 = 1; await tell('', 'It is dark. Somebody has a knife after all. Then there is a noise so loud that everybody ducks.'); await tell(K, 'That was the big bell. I am deaf, I can do that all day. Sit DOWN.'); await tell('', 'She lights two candles again. Her hands are shaking. There will not be another time.'); }
/** The answers have all been given. Outside, the snow is going. */
export async function rise29({ tell, L }: Stage) {
  const f = L.flags; await tell('', 'Nobody says anything. It is so quiet that one can hear it dripping from the roof.'); await tell(P, 'Izen? The snow is going. There is something under it.'); await tell('', 'You go to the door. The whole field between the lines is moving. First come the boots. Then the hands.');
  await tell(T, 'Those are ours.'); await tell(B, 'Those are ours, too.'); await tell('', 'Sixty years of them, in two colours of coat. They get up, and they lean against one another, because alone they cannot stand any more. And then it is only one, as high as the tower, with a gap down the middle.');
  await tell('The dead', 'Everybody goes across. On one morning.'); await tell(S, 'They have heard the order. They are the only ones who still obey it.'); await tell(T, 'It is coming here. Into the only room in which the two sides are sitting together.');
  await tell(S, f.loud29 ? 'It has heard us shouting. Come.' : 'Somebody owes them an answer. Come.');
}
/** Which endings are open. Two always are. */
export const ways29 = (f: F) => ({ last: (f.order ?? 0) > 1, twentieth: f.winter === 2 && f.k28_esku === 2 && f.k28_dana === 2 && f.k28_aritz === 2 });
export async function who29({ tell, ask, L }: Stage): Promise<1 | 2 | 3 | 4> {
  const f = L.flags, w = ways29(f); if (f.winter === 2) { await tell('', 'They have lain down, side by side, and nobody could say any more which coat belongs to which side. The snow water runs between them, quite clear.'); await tell(J, 'We will need a great many shovels.'); await tell(B, 'We have some.'); }
  else { await tell('', 'It has broken apart, along the gap. The field is full of coats. It is quiet, and nobody dares to breathe out.'); await tell(T, 'They have stopped. Nobody has answered them.'); }
  await tell('', 'Back in the church the benches are no longer standing where they stood. People have sat down wherever there was room.'); await tell(O, 'And who are you?'); await tell('', 'She has asked it quite quietly. But she is ten years old, and it is a church, and everybody has heard it.'); await tell('Lieutenant Kovas', 'Yes. Who says all this? A courier. Whose courier?');
  await tell('', 'Your hand is on your scarf. On the left stands a man with a silver ring, who has never yet finished a letter. On the right stands a laundress who has turned quite white.'); await tell('', 'Nineteen years. You could simply say it.');
  const o: [string, 1 | 2 | 3 | 4][] = [['Take off the scarf.', 1], ['\u201cOnly a courier.\u201d', 2]]; if (w.last) o.push(['Hand the war order to the soldiers.', 3]); if (w.twentieth) o.push(['Take out the letter that you wrote last night.', 4]); return o[await ask(S, 'Who am I?', o.map(q => q[0]))][1];
}
const WORDS = ['Stay warm. Stay quiet. Stay alive.', 'There is nothing wrong with you.', 'I will come and find you.'];
/** `look`: Izen's face, close up and without the scarf, with a few lines beside it. */
export async function end29({ tell, L, ask, hide }: Stage, end: 1 | 2 | 3 | 4, look: (lines: string[]) => Promise<void>) {
  const f = L.flags, said = WORDS[f.words ?? 0]; f.end = end;
  if (end === 1) {
    hide(); await look(['The knot is old, and it takes a while.', 'Then the scarf is lying on the floor. The air on your forehead is cold. You had forgotten that.']); await tell(S, 'I was born in the great house of the Odolars. I have carried a letter to my own grave.'); await tell('', 'Two stumps, filed down before dawn, every seventh day. Somebody screams. Somebody else says: \u201cBut that is the courier!\u201d, as if that were an answer. And it is one.');
    await tell(Z, 'The box was so light. I thought that all children were so light'); await tell(D, said); await tell('', 'This time she hears it herself. She does not run away.'); await tell('', 'It is a great noise, and it goes on for a long time. Two men leave through the eastern door, and one through the western one. Everybody else stays.');
    await tell(B, 'So one of them has brought us our letters all this time.'); await tell(J, 'So one of THEM has.'); await tell('', 'They look at each other. It is not peace. But it is the same sentence.');
  } else if (end === 2) {
    await tell(S, 'I am a courier. It does not matter whose.'); await tell('', 'It is the sentence that you know best. You have been saying it since you could walk. It fits as well as ever.'); await tell('Lieutenant Kovas', 'Then we have the word of a cook, a bell-ringer and a nobody.'); await tell('', 'The benches scrape. They leave as they came, through two doors. They do not shoot. Not today.');
    await tell('', 'The laundress stays behind until the end. She opens her mouth. You tie your scarf tighter, and she closes it again, and nods, as one nods to somebody else\u2019s child.'); await tell(Z, 'I should like to go on writing to that grave, if that is all right'); await tell(S, 'I will come by for it. In spring.'); await tell(T, 'You could have told them.'); await tell(S, 'Yes.');
  } else if (end === 3) {
    await tell('', 'You give Blazas the sheet with the five seals. He cannot read. He passes it on. It goes along the whole bench, from hand to hand, and wherever it has been, it grows quiet.'); await tell('Lankas', '\u201cEverybody goes across.\u201d That is written about us.'); await tell(J, 'We have one like that, too. In knots. Our elders sent it down last night.'); await tell('', 'Zahar looks at the floor.');
    await tell('', 'They lay the two orders side by side on the altar. They say the same thing. Lieutenant Kovas reaches for his sword, and finds that four of his own men are holding the sheath.'); await tell(B, 'I am going home now. I have been here for forty winters. Is anybody coming in my direction?'); await tell('', 'By noon both camps are empty. Nobody has signed anything. On the road to Bostorre there are four thousand men, and they are not in a hurry.');
    await tell(O, 'But you have not told us who you are.'); await tell(S, 'No. That was the last letter in my bag. Now I have got time to find out.'); await tell('', 'The laundress is waiting beside one door, and the commander beside the other. You have never yet seen a morning on which you did not have to be anywhere.');
  } else {
    await tell('', 'It is a small sheet. Rastis gave it to you, \u201cfor mistakes\u201d. There is not one crossed-out word on it.'); await tell(S, 'I have a letter here. It is the answer to nineteen others. It should have been read at a grave, but the grave is empty.');
    await tell('The letter', '\u201cDear Father. All your letters have arrived. I was not at home. I was in a village with a woman who made me file my forehead and eat my soup.\u201d'); await tell('The letter', '\u201cI am well. I have good boots. I have learned to walk on ice, and to be quiet, and what it is called when somebody has nobody to miss them.\u201d');
    await tell('The letter', `\u201cSomebody once told me: ${said} I have not forgotten it. I only did not know who had said it.\u201d`); await tell('The letter', '\u201cI do not need anything. I only wanted you to know. Izen.\u201d'); await tell('', 'You fold it up. You have not touched your scarf.');
    await tell('', 'It is Lady Garazi who gets up first. She puts her iron hat down on the floor. Then Zenbar takes off his. Then a groom, a drummer, a woman from the last bench. Bidaro pushes back his hood. Lizar takes off his cap, although there is nothing under it but hair.'); await tell('', 'In the end the whole church is sitting there bareheaded, and nobody looks at whose head it is.');
    await tell(E, 'I told them both that you were dead. I would like to have that written down.'); await tell(D, 'Later.'); await tell('', 'She comes over. She takes one end of your scarf, and looks at the last bird. She has a needle in her sleeve. Laundresses always do.'); await tell(D, 'I did not get to the feet. There was a knock at the door.'); await tell(Z, 'Yes.', 'With a full stop.');
    const n = await ask(S, 'It is quite warm in here.', ['Take off the scarf, and hold it for her.', 'Hold still until she is done.']); hide();
    if (!n) await look(['You take it off, and hold it for her, so that she can see better.', 'Nobody in the whole church turns round. One of the children is eating an apple.', 'It takes her nineteen stitches.']); else { await tell('', 'It takes her nineteen stitches. You feel every one of them, very lightly, beside your ear.'); await tell(D, 'There. Now it can stand.'); }
  }
  f.after29 = 1;
}
/** What becomes of everybody: lines on a dark page. */
export const epilogue = (f: F): string[] => {
  const e = f.end, o = (x: unknown, ...t: string[]) => x ? t : []; return [
    e === 1 ? 'The war did not end on that day. It ended in the autumn, slowly, like a cold. People argued about it until it was over.' : e === 2 ? 'In May a new order came, with five new seals. It was a small war that summer. People had got used to talking across the field, and they aimed badly.' : e === 3 ? 'The war ended because nobody turned up for it.' : 'The war ended on a Friday, before lunch. For a long time nobody could say who had won it, and then they forgot to ask.',
    f.winter === 2 ? 'The dead of the field lie in one row. There was an argument about the order, until Rastis said: by the alphabet.' : 'The dead of the field were buried on two sides. Sometimes, when it thaws, somebody knocks. Then Varpa goes out and talks to them.',
    ...o(f.mboard || f.mill === 1, 'In Amberlow the mill grinds barley again. On the first loaf of every baking there is a name. The children fight over who gets the crust.'),
    f.fled ? e === 2 ? 'Hirubi stood empty until the summer. The baker went back first. He said that an oven cannot be left alone for so long.' : 'Four hundred people came home to Hirubi, over the ice they had left by, only that now it was a river, and somebody had to build a bridge. The Adarri still knew how.' : '',
    ...o(f.goose === 4 && e !== 2, 'The goose came, too. It bit the new commander.'),
    f.twelve ? e === 2 ? 'In Elurbide the forty beds are still made every evening. Kastor has stopped building new ones.' : 'In Elurbide the forty beds are taken. They belong to children who want to see the mountains, and who snore.' : '',
    ...o(f.beend, f.beend === 2 ? 'Bitute pours candles as thick as an arm. On the Eve they stand along the whole road in Medune, and the bell rings for every one of them.' : f.beend === 1 ? 'Bitute\u2019s bees were told about the peace first, before anybody else. They slept through it.' : 'In May a swarm moved into the empty hive beside Bitute\u2019s door. She says that they are different bees. She knocks, and tells them everything.'),
    ...o(f.after19, f.vgo === 2 ? 'In Medune, Vejas mends nets. Old Ona calls him by his own name now.' : 'In Medune eleven tables are too few. Linas teaches the L.'),
    e === 2 ? 'In Bostorre a midwife knocks at the back door. She is young, and has never been told what the box is for. The cook sends her away.' : 'In Bostorre they have opened the windows of the chapel. ' + (f.girl25 === 1 ? 'Elne' : f.girl25 === 2 ? 'Little Daina' : 'Irati\u2019s daughter') + ' is learning to walk there, holding on to six empty cupboards. She has two small bumps on her forehead, and bumps into everything.',
    f.end === 4 ? 'On a hill above Amberlow there is a stone under an oak. It still has only a date on it. Somebody celebrates there every year, with too much cake.' : e === 2 ? 'Every year, on the same day, a letter is brought to a stone under an oak. And every year, now, there is one waiting there for him.' : 'On a hill above Amberlow there is a stone under an oak. Somebody has scratched a name on it, and crossed it out again. It is not needed.',
    'Blood of Velmar',
  ].filter(Boolean);
};
