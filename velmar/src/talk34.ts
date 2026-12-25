// "The Dog of Two Armies". A side quest at the front line, on the day after the longest night.
// 1 Before: after18, when one can walk upright in the field. It never closes. One has to know that both armies are tired, and that nobody there asks for names: "Half a Song Each" has shown it.
// 2 Story: a dog that eats in both camps has eaten nothing for six days. He sits beside an overturned cart, where Eneko, an Adarri archer, and Arnas, a soldier of Velmar, met every night over a board. Neither knew the other's name.
//   Arnas has not come for six nights. Eneko is offended, the clerk has written "deserted". He lies under the snow, on the way to the board, with his next stone in his hand. The arrow is Eneko's.
//   Endings: Eneko hears whose arrow it was / hears of an arrow, but not whose / believes that Black has been sent away. In all three he gets the last move.
// 3 Explained: that the dog follows whatever one lets him smell is said by Lerzu or found out by trying. The rule of the board (four in a row) is said by Eneko before it is needed.
// 4 Gain: something new to do (hold out the right thing, and follow the dog), and the war seen from as close as possible, in one afternoon.
//
// What people say                                       -> what shows it                                          -> what is true
//   Eneko: "He is losing, that is why he stays away"     -> on Arnas's cloth the winning move is not marked       -> he saw it, and wanted to lose, so that there would be another evening
//   The clerk: "Deserted, six nights ago"                -> the strap leads out into the field, but not away      -> he lies half way to the cart, with a stone in his hand
//   Eneko: "We all shot into the dark"                   -> the arrow, held out to the dog, leads back to Eneko  -> it was his
// hund 1 seen the dog / 2 seen the board / 3 Arnas is found / 4 Eneko has been told / 5 over. b34_<thing>: mitt, strap, stone, arrow. a34_eneko, a34_kuba, a34_osika; pfeil 1 the dog has shown whose arrow it is
// dend 1 his arrow / 2 an arrow / 3 sent away. zug 1 the winning move / 2 the marked one / 3 another. dname 1 Crumb / 2 General / 3 both
import type { Stage } from './talk';
type F = Record<string, number>; const S = 'Izen', E = 'Eneko', Q = 'Virtis', B = 'Blazas', J = 'Lizar', O = 'Lerzu';
export type Thing = 'mitt' | 'strap' | 'arrow';
export const THINGS: Record<Thing, string> = { mitt: 'The grey mitten.', strap: 'The strap of the bread bag.', arrow: 'The arrow.' };
export async function dog34({ tell, ask, L }: Stage) {
  const f = L.flags; if (!f.hund) { f.hund = 1; await tell('', 'A dog is sitting in the snow, very straight, like a guard. He wears two ribbons round his neck, a pink one from the west and a green one from the east.'); await tell('', 'Somebody has put a sausage in front of him, and somebody else a piece of cheese. Both are frozen. He has not touched them.');
    await ask('', 'He looks at you, and then at the overturned cart.', ['What are you guarding?', 'Eat something, you.']); await tell('', 'His ears move. The rest of him stays where it is.'); return; }
  await tell('', f.hund < 2 ? 'He does not take his eyes off the cart.' : f.hund > 4 ? 'He puts his nose into your hand, and leaves it there for a while.' : 'He looks at your hands, one after the other. He seems to think that you are carrying something.');
}
export async function game34({ tell, L }: Stage) {
  const f = L.flags; if (f.hund > 1) { await tell('', f.hund > 4 ? 'The board is empty. Somebody has swept the snow off it.' : 'Four black stones and four white ones. It is Black\u2019s turn.'); return; }
  await tell('', 'Behind the cart, where nobody can see it from either camp, stands a chest with a board scratched into the lid. There are stones on it. Two people have been sitting here, and not only once: the snow on both sides is worn down to the grass.');
  await tell('', 'The game is not finished. It has snowed on it.'); await tell(S, 'Four black, four white. Black should move.'); await tell('', 'Beside the board lie a grey mitten, on the western side, and on the eastern side a bread bag with a torn strap.', 'You take the mitten and the strap with you.'); f.hund = 2; f.b34_mitt = f.b34_strap = 1;
}
/** What does Izen hold out to him? null: nothing. */
export async function smell34({ tell, ask, L }: Stage): Promise<Thing | null> {
  const f = L.flags, all = (['mitt', 'strap', 'arrow'] as Thing[]).filter(t => f['b34_' + t]), n = await ask('', 'The dog looks at your hands. What do you let him smell?', [...all.map(t => THINGS[t]), 'Nothing.']); if (n >= all.length) return null;
  await tell('', all[n] === 'arrow' ? 'He smells it from the point to the feathers, and then once more. He lays back his ears.' : 'He smells it for a long time. Then he gets up.'); return all[n];
}
/** The dog has arrived somewhere. */
export async function there34({ tell, L }: Stage, at: 'eneko' | 'kuba' | 'drift', thing: Thing) {
  const f = L.flags;
  if (at === 'eneko' && thing === 'arrow') { f.pfeil = 1; await tell('', 'The dog walks up to Eneko, as he has done a hundred times. He lays his head on Eneko\u2019s boot. Then he looks back at you, and at the arrow in your hand.'); await tell('', 'You put the arrow under your coat before Eneko turns round.', 'It is Eneko\u2019s arrow.'); return; }
  if (at === 'eneko') { await tell('', 'The dog sits down in front of an old archer who is wearing one grey mitten.'); return; }
  if (at === 'kuba') { await tell('', 'The dog stops beside the big pot, and puts one paw on it.'); return; }
  await tell('', 'The dog stops at a bare tree in the middle of the field. He does not dig. He sits down beside a drift, exactly as he sat beside the cart.');
}
export async function eneko34({ tell, ask, L }: Stage) {
  const f = L.flags; if (f.hund > 4) { for (const t of LATER34.eneko(f)) await tell(E, t); return; }
  if (f.a34_eneko) { await tell(E, f.hund < 3 ? 'If you should meet a man from over there with one wet foot and a bad conscience, tell him that it is his turn.' : 'You have been out there with the dog. You are walking differently from before.'); return; }
  if (f.hund < 2) { await tell(E, 'I am not here. I am on guard. That is the same thing.'); return; }
  f.a34_eneko = 1; await tell(E, 'My mitten! So you have been behind the cart. Then you can be hanged together with me. Sit down.'); await tell(S, 'With whom do you play there?'); await tell(E, 'With Black. He is from over there. I am White. We have never told each other more than that.');
  await ask(E, 'If one of us knew the other\u2019s name, he would have to think of it whenever he draws the bow.', ['How long have you been playing?', 'And you talk?']); await tell(E, 'Since the winter before last. Four in a row wins. We sit there, and he complains about his feet, and I about my back. Eighty-one games.');
  await tell(E, 'And now he has stayed away for six nights! It is his turn, and he is losing. He could at least come and lose decently.'); await tell(S, 'Was there anything special, six nights ago?'); await tell(E, 'An alarm. Somebody shouted that something was moving in the field. We all shot into the dark, and then it was a hare. It is always a hare.');
  await tell(E, 'The dog is ours, by the way. He is called Crumb. In case they claim anything else over there.', 'Four in a row wins the game.');
}
export async function kuba34({ tell, L }: Stage) {
  const f = L.flags; f.a34_kuba = 1; await tell(Q, 'That is our dog! General! Come here, General, there is... He does not want any. He has not wanted any for six days.'); await tell(S, 'Whose strap is this?'); await tell(Q, 'Show me. That is Arnas\u2019s. I sewed it on for him myself, with a fish-hook. Where did you get it?');
  await tell('', 'He looks round. Then he stirs his pot very loudly.'); await tell(Q, 'He has run away. The clerk has written it down: deserted, six nights ago. His mother will not get any money, and his name will be read out in the square.'); await tell(S, 'And what do you think?');
  await tell(Q, 'He took two pieces of bread that evening. He always took two. And who runs away without his good shoes? They are standing in the tent.'); await tell('', 'He cuts off the end of the strap, where the soup has got into it.', 'The strap smells only of Arnas now.');
}
export async function osika34({ tell, L }: Stage) { L.flags.a34_osika = 1; await tell(O, 'That dog can find anybody. I once let him smell my brother\u2019s sock. He found him in the hay, and then he found the girl who was with him.'); await tell(O, 'He is ours. Half of the time.'); }
export async function drift34({ tell, L }: Stage) {
  const f = L.flags; await tell('', 'An arrow with pink feathers is sticking out of the snow. You kneel down, and begin with your hands.'); await tell('', 'He is not very old. He is lying on his side with his knees drawn up, like somebody who only wanted to wait for a moment. In his bag there are two pieces of bread.');
  await tell('', 'He was not going west, and he was not going home. He was going to the cart. It is sixty steps from here.'); await tell(S, 'Arnas.'); await tell('', 'His right hand is closed. There is a black stone in it. And round the stone is a piece of cloth, with a board drawn on it in charcoal, and one cross.');
  await tell(S, 'He had thought about his move all day.'); await tell('', 'The dog lies down, with his back against him.', 'You take the black stone, the cloth and the arrow with you.'); f.hund = 3; f.b34_stone = f.b34_arrow = 1; f.b34_strap = 0; f.b34_mitt = 0;
}
/** Izen tells Eneko. */
export async function tell34({ tell, ask, L }: Stage): Promise<boolean> {
  const f = L.flags; if (!f.a34_eneko) { await tell(E, 'What do you want? I am on guard.'); await tell(S, 'You are wearing only one mitten.'); await eneko34({ tell, ask, L } as Stage); }
  if (!f.asked34) { f.asked34 = 1; await tell('', 'You open your hand. On it lies a black stone.'); await tell(E, 'That is his. Where is he? Has he sent you, because he is ashamed?'); }
  const say = [f.pfeil ? 'It was your arrow, Eneko.' : 'He was on his way to you. An arrow hit him.', ...(f.pfeil ? ['He was on his way to you. An arrow hit him.'] : []), 'He has been sent to another place.', 'I need another moment.'];
  const n = await ask(E, 'Well? Where is Black?', say), what = say[n]; if (n === say.length - 1) return false; f.dend = what.includes('your arrow') ? 1 : what.includes('hit him') ? 2 : 3;
  if (f.dend === 1) { await tell('', 'He holds out his hand for the arrow. He turns it round, and looks at the third feather. It is sewn on the wrong way round, as only a left-handed man does it.'); await tell(E, 'The hare.'); await tell('', 'He says nothing more for so long that the dog gets up and leans against his knee.'); await tell(E, 'I was proud of that shot. In the dark, at a hundred and fifty steps. I told everybody that I had nearly got the hare.');
    await tell(S, 'His name was Arnas.'); await tell(E, 'No. Do not...'); await tell(E, 'Arnas. All right. Arnas. Now I have it.'); }
  else if (f.dend === 2) { await tell(E, 'On his way?'); await tell(S, 'Sixty steps from the cart. He had your bread with him, and his stone in his hand.'); await tell(E, 'And I have been sitting here for six days, and calling him a coward.');
    if (f.pfeil) { await tell(E, 'Whose arrow?'); await tell('', 'The dog looks at you.'); await tell(S, 'It was dark. Everybody shot.'); await tell('', 'He nods. He does not ask again. He does not ask in such a way that you know he will do it every night from now on.'); } else { await tell(E, 'Whose arrow?'); await tell(S, 'I do not know.'); await tell(E, 'We all shot. So did I.'); }
    await tell(S, 'His name was Arnas.'); }
  else { await tell(E, 'Sent away. To the south, I suppose. Where it is warm. Then his feet will be better.'); await tell('', 'He is so relieved that he has to look at his boots.'); await tell(E, 'I had been thinking all sorts of things, courier. At night one thinks nonsense.'); await tell(S, 'He asked me to make his move for him.'); }
  await tell(E, f.dend === 3 ? 'Then come, before it gets dark! I want to see his face. Yours will have to do.' : 'He still has a move. Will you make it for him? I do not want to put his stone down myself.'); f.hund = 4; return true;
}
export async function board34({ tell }: Stage) { await tell('', 'You sit where Arnas used to sit. The place fits you quite well. Eneko wipes the snow off the board, very carefully, so that no stone moves.'); await tell(E, 'Four in a row. If he does not stop me now, I have won. I can finish mine at either end.'); await tell('', 'You unfold the cloth. The cross is in the upper right corner, all by itself.'); }
export async function move34({ tell, L }: Stage) {
  const f = L.flags, z = f.zug, alive = f.dend === 3;
  if (z === 1) { await tell('', 'Four black stones, one below the other. Eneko bends over the board. He counts them with his finger.'); await tell(E, 'He has won. It was there all the time, and I did not see it.'); await tell(E, alive ? 'The scoundrel! Forty-one to forty. I shall have to practise until he comes back.' : 'Forty-one to forty. That is right. He should be the one who is ahead.'); await tell('', 'You keep the cloth in your pocket. The cross was somewhere else. That is between you and Arnas.'); }
  else if (z === 2) { await tell('', 'You put the stone where the cross is. It does nothing there. It stops nobody.'); await tell(E, 'What is he doing? He has three in a row himself. He only had to... A child would see that.'); await tell('', 'Then he sees it too, and he takes his hand off the board.'); await tell(E, 'He did see it.'); await tell(S, 'I think that he did not want to win. Whoever loses has to come back the next evening.'); await tell(E, alive ? 'Then he will come back. He owes me a game now.' : 'He always said that he was only bad at it. Eighty-one games, and I never noticed.'); }
  else { await tell('', 'Eneko looks at the stone, and then at you.'); await tell(E, 'That was not his move, that was yours. It does not matter. You play as badly as he did.'); await tell('', 'He puts down the fourth white stone, but he does not look like somebody who has won.'); await tell(E, 'Forty-one to forty. I would rather have waited.'); }
}
export async function grave34({ tell, ask, L }: Stage) {
  const f = L.flags;
  if (f.dend === 3) { await tell('', 'In the evening Blazas goes out into the field with you, with a spade and a covered lantern. He asks no questions before you have dug him out.'); await tell(B, 'The clerk has written \u201cdeserted\u201d. I will tell him that he has blotted it. With this spade, if I have to.'); await tell(B, 'And the one over there? Does he know it?'); await tell(S, 'He believes that Arnas is in the south, and that his feet are warm.'); await tell(B, 'Hm. That is a kind present. I only hope that he never comes to say thank you for it.'); }
  else { await tell('', 'In the evening they carry him to the church, two from the west and two from the east. Nobody has given an order. Lizar walks in front, and holds the arrows of his people down with his bare hand.'); await tell(B, 'The clerk has written \u201cdeserted\u201d. I have explained to him that a man with two pieces of bread is not running away, he is going to supper.'); await tell(J, 'We do not write anything down. But we have a word for somebody who shares bread with you. It is the same word as for \u201chouse\u201d.');
    await tell(E, f.dend === 1 ? 'I am the one who shot him. I want to say that here, so that nobody has to whisper it. And I am the one who will miss him. I do not know which of the two is heavier.' : 'His feet were always cold. Give him my other mitten.'); if (f.dend === 1) await tell('', 'It is very quiet. Then Virtis puts the ladle into Eneko\u2019s hand, because it is the only thing that he has with him. Eneko holds on to it.'); }
  await tell('', 'You cut the name into the board yourself. Five letters. Until this morning no one on this field had known all of them and him as well.'); await tell(Q, 'And the dog? General has still not eaten.'); if (f.dend !== 3) await tell(E, 'Crumb.'); await tell(Q, 'General.');
  const n = await ask('', 'Everybody looks at the dog. The dog looks at you.', ['He is called Crumb.', 'He is called General.', 'He has two names. He needs them both.']); f.dname = n + 1;
  await tell('', n === 2 ? 'The dog thinks about it. Then he gets up, and eats the sausage from the east, and then the cheese from the west.' : 'The dog gets up, and eats the sausage from the east, and then the cheese from the west. He does not care about the rest.'); await tell('', 'And then he lies down on the snow in front of the board, and sleeps.', 'Arnas is no longer on the list of deserters.'); f.hund = 5;
}
export const LATER34: Record<string, (f: F) => string[]> = {
  eneko: f => f.dend === 1 ? ['I have taken all the feathers off my arrows. One can still shoot them. They only do not arrive.', 'I go over there in the evenings. I tell him who is winning.'] : f.dend === 2 ? ['I count the arrows. One is missing. One is missing from everybody, that means nothing at all.', 'Arnas. It is a good name. One can say it even when one\u2019s lips are frozen.'] : ['When he comes back from the south, he is to bring me a lemon. I have never seen one.', 'If you meet him, tell him: White is keeping his place free of snow.'],
  kuba: f => [f.dend === 3 ? 'I have sent his good shoes to his mother. I wrote that he did not need them in the south. I cannot lie, my ears turn red. It is good that one does not see that in a letter.' : 'I have sent his good shoes to his mother, and the clerk had to write the letter. I told him every word. He asked me how one spells \u201cfriend\u201d.', f.dname === 1 ? 'Crumb! I ask you. A general, and he has to be called Crumb.' : 'General has eaten two bowls. He is fit for service again.'] };
