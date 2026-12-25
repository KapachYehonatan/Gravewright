// "Two Voices". Every midwinter both armies sing the same song, and each believes that the other gets it wrong on purpose. Each side has kept different pieces of it.
// here 8; q18 1 been here; v18_<who> 1 talked; s_osika s_kuba s_blazek s_vilem s_end strips of the second voice; tek 1 met Varpa; sig 1 Matis has told about the signal
// front 1 whole song, nobody shoots / 2 last stroke left out / 3 Lizar warned / 4 whole song, and one arrow; hits how well it was rung; after18 1
//
// What is false or missing                               what shows it                                          where it can be seen or heard
//   "They sing it wrong, to mock us" (both sides)          each side has kept a different piece of the same voice   Lerzu has the beginning, Blazas the middle, Izen the end
//   Virtis: "It begins with the goose"                       it wants a rope that Varpa is already pulling           Lerzu, whose horn has begun it for years; the ropes
//   Vilem: "In the middle comes the drum"                  the same                                                Blazek, who has sung it for forty winters; the ropes
//   "Nobody knows the end" (Lizar, Blazek)                 Mother Esku hummed the end, and nothing but the end      Izen, as soon as somebody says that it is missing
//   Kovas: "They will attack while they sing"             their spears have old snow on them                      the bank of spears in the western camp
//   Kovas: "It is a quiet night"                          boxes of new arrows, and an order that names a stroke   the boxes in the eastern camp; Matis
import type { Stage } from './talk'; import { S as Snd } from './sound';
type F = Record<string, number>; const S = 'Izen', T = 'Bidaro', J = 'Lizar', K = 'Varpa', B = 'Blazas';
/** What Varpa rings, and the song that Daina hummed on the first night. They share a bell only on the last stroke. */
export const FIRST = [62, 69, 67, 64, 65, 69, 71, 67, 62], SONG = [69, 72, 71, 67, 69, 65, 67, 64, 62], BELLS = [62, 64, 65, 67, 69, 71, 72];
export type Strip = { id: string; name: string; m: number[]; says: string };
const STRIPS: Strip[] = [
  { id: 'osika', name: 'Lerzu', m: SONG.slice(0, 3), says: 'Lerzu: \u201cI blow it to wake them. It is how the song begins.\u201d' },
  { id: 'kuba', name: 'Virtis', m: [69, 69, 67], says: 'Virtis: \u201cIt begins with the goose. Everybody knows that.\u201d' },
  { id: 'blazek', name: 'Blazas', m: SONG.slice(3, 6), says: 'Blazas: \u201cThat is the middle. One is allowed to sit down for it.\u201d' },
  { id: 'vilem', name: 'Bugnis', m: [64, 67, 69], says: 'Bugnis: \u201cIn the middle comes the drum. Ta, ta, tam!\u201d' },
  { id: 'end', name: 'Mother Esku', m: SONG.slice(6), says: 'Mother Esku hummed this when she put out the lamp.' } ];
export const RIGHT = ['osika', 'blazek', 'end'], strips = (f: F) => STRIPS.filter(s => f['s_' + s.id]);
/** How many strips are still out there. */
export const enough = (f: F) => !!(f.s_osika && f.s_blazek && f.s_end);

export async function arrive18({ tell, L }: Stage) {
  L.flags.q18 = 1; await tell(T, 'Here it ends, where I come from. On the other side of that field it begins, where you come from.'); await tell(S, 'It does not look very wide.');
  await tell(T, 'It has taken sixty years so far.'); await tell(T, 'I cannot go with you. My hood is a good hood, but not that good. Talk to Lizar, the one with the green cloak. He decides who walks here.');
}
export async function jasan({ tell, ask, L }: Stage) {
  const f = L.flags; if (f.v18_jasan) { await tell(J, f.s_end ? 'You know how it ends? Then go and tell the bells. We are not the ones who ring them.' : f.tek ? 'We never get to the end. My father always went quiet there, and his father before him. We hum, and look at our boots.' : 'Walk while the bells sound. When they stop, stand still like a post. And go to the church first, I beg you. My archers have cold fingers, and they are looking at you.');
    if (f.tek && !f.s_end) await ending({ tell, L } as Stage); return; }
  f.v18_jasan = 1; await tell(J, 'Zahar\u2019s courier. The short one who has turned eleven villages upside down.'); await tell(J, 'You want to cross. Tonight one can. It is the longest night of the year, and tonight nobody dies here. It is not written down anywhere.');
  await ask(J, 'You see the church in the middle? Somebody rings there tonight.', ['Who?', 'And why does nobody shoot?']);
  await tell(J, 'We do not know who. They think that it is one of us, and we think that it is one of them. But while the bells sound, nobody shoots. On neither side. When they are silent, both sides shoot at whatever moves.', 'Walk only while the bells sound.');
  await tell(J, 'At midnight we climb up on the shields and sing. An old song. And every year they sing it back at us, wrong from beginning to end, to mock us.'); await tell(S, 'Every year?'); await tell(J, 'For sixty years. You have to admire the patience.');
}
async function ending({ tell, L }: Stage) {
  L.flags.s_end = 1; await tell('', 'Nobody gets to the end. But you do know an end. Three notes, going down.'); await tell(S, 'Mother Esku hummed something when she put out the lamp. I thought that it was the sound the lamp made.'); Snd.glint();
  await tell('', 'You hum it. It fits like a key.', 'You have written down how the song ends.');
}
export async function osika({ tell, ask, L }: Stage) {
  const f = L.flags, O = 'Lerzu'; if (f.s_osika) { await tell(O, 'It goes up, and then one step back, as if it had forgotten its gloves. That is the beginning. After that I may have soup.'); return; }
  await tell(O, 'I am the horn. When the bells start for real, I blow the beginning, so that everybody wakes up.'); if (!f.tek) { await tell(O, 'I have to practise quietly. This is me being quiet.'); return; }
  const n = await ask(O, 'Why do you want to hear it?', ['The bells are missing a voice.', 'I collect beginnings.']); await tell(O, n ? 'I collect teeth. All right.' : 'I have always said that! There is a hole in it! Nobody listens to the horn!');
  Snd.phrase([69, 72, 71]); await tell('', 'Three notes. Two going up, and one stepping back.', 'You have written down Lerzu\u2019s beginning.'); f.s_osika = 1;
}
export async function spears({ tell, L }: Stage) { L.flags.spears = 1; await tell('', 'Forty spears, stuck into a bank of snow. Each one is wearing a cap of old snow, frozen hard. Nobody has touched them for days.'); await tell(S, 'Nobody attacks with a spear that has to be thawed first.'); }

export async function tekla({ tell, ask, L }: Stage) {
  const f = L.flags; f.tek = 1; await tell('', 'An old woman is hanging from a rope with her whole weight. Above you a bell strikes. She does not seem to notice that you are there.'); await tell(S, 'Good evening.'); await tell('', 'Nothing. You step into the light of her fire, and she lets go of the rope with one hand and points at her ear.');
  await tell(K, 'Face me when you talk. I have not heard a thing since I was twelve. I read it off your mouth.'); await tell(S, 'You ring the bells. And you cannot hear them?'); await tell(K, 'I feel them in my teeth. The big one goes down to the knees.');
  await tell(K, 'I pull a rope every little while, so that they do not freeze. The real ringing is at midnight. Every year, since I was ten.'); await ask(K, 'And every year I get only half of it done.', ['Half of what?', 'Which side are you on?']);
  await tell(K, 'My mother stood there, where you are standing. She rang one voice, and I rang the other. It is a song for two voices. People came here from the west and from the east, with one lantern between them, and sang it together.');
  await tell(K, 'Then the war began, and I was alone up here, with two hands. So I ring my own voice, and I leave holes for the other one.'); await tell('', 'You think of Lizar and his patient mockers.'); await tell(S, 'They answer you. Both sides. Each has kept other pieces of it, and each believes that the other gets it wrong.');
  await tell('', 'She watches your mouth for a long time after you have stopped.'); await tell(K, 'They answer?'); await tell(S, 'Every year.'); await tell(K, 'Nobody has ever told me that.');
  await tell(K, 'I do not remember my mother\u2019s voice any more. I was deaf two winters later, and one forgets. But if they are singing it, then it is still lying around out there, in pieces. Bring me the pieces, and we will ring it. Tonight. You have two hands.', 'Ask on both sides how the second voice goes. It has three parts.');
}
export async function teklaWait({ tell, L }: Stage) {
  const f = L.flags, n = strips(f).length; await tell(K, !n ? 'It has three parts, and each part has three strokes. Somebody over there hums it in his sleep, I am sure of it.' : !f.s_osika ? 'You do not have a beginning that I believe in. They used to blow it on a horn, in the west.' : !f.s_blazek ? 'The middle is missing. Look for somebody old. The young ones always want a drum.' : 'You have no end yet. Ask them where they stop. Perhaps it will come to you.');
}
export async function clash({ tell }: Stage, n: number) { await tell(K, n ? 'Look, here we would both have to pull the same rope. My mother and I never did that, not once. We would have knocked our heads together. Only on the very last stroke, there we both took the big one, and laughed.' : 'We do not get in each other\u2019s way like this. But it is lying crooked, my mother\u2019s hands went differently. Think about what they told you. Who begins, and who may sit down?'); }

export async function kuba({ tell, L }: Stage) {
  const f = L.flags, Q = 'Virtis'; if (f.s_kuba) { await tell(Q, 'The goose, I tell you. It begins with the goose. My brother can confirm it, but he is a liar.'); return; }
  await tell(Q, 'Where did you come from? There is nobody behind you. Never mind. Soup?'); if (!f.tek) { await tell(Q, 'We sing at midnight, up on the wall. Then they howl it back, all wrong. It is the best night of the year.'); return; }
  await tell(S, 'How does the song begin?'); await tell(Q, 'With the goose! \u201cGoose, goose, come\u201d. Everybody knows that. We always sing the goose first, and then the officers look the other way.'); Snd.phrase([69, 69, 67]); await tell('', 'Two notes that are the same, and one lower. He conducts with the ladle.', 'You have written down Virtis\u2019s beginning.'); f.s_kuba = 1;
}
export async function blazek({ tell, L }: Stage) {
  const f = L.flags; if (f.s_blazek) { await tell(B, f.s_end ? 'You have found an end? Do not sing it to me. I want to hear it from up there, once.' : 'And after that we stop. There used to be more of it. In forty winters I have not met anybody who knew it.'); if (!f.s_end) await ending({ tell, L } as Stage); return; }
  await tell(B, 'Sit down, courier. You have snow on your back, but none on your knees. So you walked upright. So somebody rang for you.'); if (!f.tek) { await tell(B, 'Go and see who it is. I have wanted to for forty years, and I have never had the courage. What if it is nobody?'); return; }
  await tell(S, 'It is a woman. She is called Varpa, and she is deaf. She needs the second voice.'); await tell('', 'He takes off his cap, and looks at the church, and puts it on again.'); await tell(B, 'I only know the middle properly. One is allowed to sit down for it, that is why.');
  Snd.phrase([67, 69, 65]); await tell('', 'It rocks. A little up, and further down than before.', 'You have written down Blazas\u2019s middle.'); f.s_blazek = 1; await tell(B, 'After that we stop. Nobody knows the end.'); if (!f.s_end) await ending({ tell, L } as Stage);
}
export async function vilem({ tell, L }: Stage) {
  const f = L.flags, Q = 'Bugnis'; if (f.s_vilem) { await tell(Q, 'Ta, ta, tam! In the middle! Blazas falls asleep there, so I had to do something about it.'); return; }
  await tell(Q, 'Password! Oh. You are not one of ours. You are not one of theirs either. What is the password for that?'); if (!f.tek) return; await tell(S, 'How does the middle of the song go?'); await tell(Q, 'That is where the drum comes in! I am the drum! Ta, ta, tam!'); Snd.phrase([64, 67, 69]); await tell('', 'It climbs like somebody running up a ladder.', 'You have written down Bugnis\u2019s middle.'); f.s_vilem = 1;
}
/** The Extra Man from Amberlow, if Izen sent him to the front. */
export async function straw18({ tell, L }: Stage) {
  const f = L.flags; if (f.v18_straw) { await tell('', 'He salutes, with the wrong hand. The crow holds on.'); return; } f.v18_straw = 1;
  await tell('', 'A soldier with a hay fork stands beside the wall, very straight. There is snow on his hat, and a crow on his shoulder. You know that coat.'); await tell(S, 'You marched all the way.'); await tell('', 'He salutes, with the wrong hand. Straw falls out of the sleeve, and he tucks it back in.');
  await tell('Bugnis', 'You know the Extra Man? He is the best of us! He never sleeps, he never complains, and he gives me his soup.'); await tell('Bugnis', 'He got four arrows in the chest in his first week. He brought them back to me in a bundle.'); await tell(S, 'Has nobody told you what he is?'); await tell('Bugnis', 'We all know. But nobody says it aloud. The clerk would want a real one.');
}
export async function boxes({ tell, L }: Stage) { L.flags.boxes = 1; await tell('', 'Three boxes of arrows, opened today. The feathers are still white. There are more arrows here than there are nights left in this winter.'); await tell(S, 'For a night on which nobody shoots.'); }
export async function matej({ tell, ask, L }: Stage) {
  const f = L.flags, Q = 'Lankas'; if (f.sig) { await tell(Q, 'On the last stroke. I keep hoping that I will go deaf before it comes.'); return; }
  await tell(Q, 'You should not stand here. This place has to be free at midnight.'); if (!f.boxes) { await tell(Q, 'It is nothing. It is an ordinary night. I am only cold.'); await tell('', 'He keeps looking at the boxes beside him.'); return; }
  const n = await ask(Q, 'Please, go somewhere else.', ['What are the new arrows for?', 'You are shaking.']); await tell(Q, n ? 'I have drawn a bow since I was nine. I have never shaken.' : 'You have seen them. So I have not told you, have I?');
  await tell(Q, 'When they sing, they stand on top of their shields. All of them, without weapons. Lieutenant Kovas came from the great houses a week ago, and he has an order. We wait until the bells are finished. When the last stroke has died away, we shoot.'); await tell(S, 'On the longest night.');
  await tell(Q, 'He says that they will attack while they are singing. That we are only quicker.'); f.sig = 1;
  if (f.spears) { await tell(S, 'I have seen their spears. They are frozen into the snow. Nobody has touched them for days.'); await tell('', 'He says nothing. But he takes the arrow from the string, looks at it, and wipes the snow off it, for much too long.'); f.sig = 2; }
  else await tell(Q, 'Have you seen their spears? Were they ready? No. You did not look. I would not have looked either.');
}
export async function prokop({ tell, ask, L }: Stage) {
  const f = L.flags, Q = 'Lieutenant Kovas'; if (f.v18_prokop) { await tell(Q, 'It is a quiet night, courier. Enjoy it. One does not get many.'); return; } f.v18_prokop = 1;
  await tell(Q, 'A courier, on foot, out of that field. Whom do you serve?'); await ask(Q, 'I should like to see a seal.', ['Whoever pays.', 'I serve the letter.']); await tell(Q, 'A good answer. I have learned it by heart as well. I have a letter myself, from the great houses, with five seals on it.');
  await tell(Q, 'They are troubled, you see. A war that stops singing for one night might get used to it.'); await tell(S, 'And what does the letter say?'); await tell(Q, 'That it is a quiet night.');
}
export type Way = 'ring' | 'short' | 'warn' | 'wait';
/** The three parts lie in the right order. What Izen does with them depends on what Izen knows. */
export async function ready18({ tell, ask, L }: Stage): Promise<Way> {
  const f = L.flags; if (!f.fits) { f.fits = 1; await tell('', 'She lays her finger on the strips, one after another. Then she puts both hands over her mouth.'); await tell(K, 'She had a wart on this thumb. I had forgotten that. I had forgotten that!'); await tell(K, 'Take the ropes on that side, courier. When the bead reaches the handle, you pull. I pull mine, and you do not look at me, or you will be lost.'); }
  if (!f.sig) { await tell(K, 'One thing. I am old, but I am not blind. They have carried boxes through the snow all day, in the east. They have never done that before.'); return (await ask(K, 'It is almost midnight. Shall we?', ['Ring the song, to the very end.', 'I will have a look at those boxes first.'])) ? 'wait' : 'ring'; }
  await tell(S, 'In the east they are waiting for the last stroke. Then they will shoot at whoever is standing on the shields.'); await tell('', 'She has understood every word. She looks up into the tower, at the biggest bell.');
  await tell(K, 'Then it is up to us how this ends. If I had ever got an answer in sixty years, I would know what to say.');
  const n = await ask(K, 'What do we do?', ['Ring it whole. They have never heard it whole.', 'Leave out the last stroke. No signal.', 'Warn Lizar first. Then ring.', 'I need a little more time.']); return (['ring', 'short', 'warn', 'wait'] as Way[])[n];
}
export async function again({ tell }: Stage) { await tell(K, 'Stop, stop. My teeth say that we were in two different villages just now. Blow on your fingers. We begin again, nobody has died of a false start.'); }
export async function warned18({ tell, L }: Stage) {
  await tell('', 'You run, while she pulls one rope after another for you, to the shields in the west and back.'); await tell(J, 'Tonight? They would not. Not tonight.'); await tell('', 'He looks at your face. Then he whistles through his teeth, once, and all along the line they climb down from the shields.'); L.flags.told_j = 1;
}
/** What happens on the field. */
export async function finale18({ tell, L }: Stage, how: 1 | 2 | 3 | 4) {
  const f = L.flags, well = (f.hits ?? 0) >= 7;
  if (how === 1 || how === 4) {
    await tell('', well ? 'The last stroke. Both of you have pulled the same rope. The tower hums, and goes on humming, and nobody on the whole field makes a sound.' : 'The last stroke. It was not beautiful, and you were late more than once. But it was whole.');
    await tell('', 'Then somebody in the west begins to sing, and somebody in the east. And for the first time in sixty years they are not singing against each other.');
    if (how === 1) { await tell('', 'In the eastern line an order is shouted. It is shouted a second time. Lankas has put his bow down in the snow, very carefully, as one puts down a child that is asleep. The man beside him does the same.'); }
    else { await tell('', 'In the eastern line an order is shouted. One bow answers. Only one, because the others are singing.'); await tell('', 'Lizar looks at the arrow in his shoulder. Then he goes on with the verse, because he has never got this far before.'); }
    await tell('', 'They come down from the shields, and over the wall, and they walk. Slowly, with their hands open. In the middle, by the church, they stop, because nobody knows what comes after the song.');
  } else if (how === 2) {
    await tell('', 'Eight strokes. The ninth one hangs in the air above the field, and it does not come.'); await tell('', 'In the east they are waiting with their bows drawn, until their arms begin to tremble. In the west they are standing on the shields and listening. Nobody sings. Nobody shoots.'); await tell('', 'After a long time they all go to bed.');
    await tell(K, 'That was the saddest thing I have ever rung. It was right. Do not ask me to do it again.');
  } else {
    await tell('', 'You ring the whole song, and in the east they climb up and sing. In the west nobody stands on the shields. There is only the dark, and a row of eyes.'); await tell('', 'When the last stroke has died away, a hundred arrows fly. They hit wicker, and snow, and the snowmen.'); await tell('', 'Then it is quiet, and somebody in the west says, loudly and clearly, in our language: \u201cThank you for the arrows.\u201d'); await tell(B, 'Tonight. They made us do it tonight.');
  }
  f.front = how;
}
export async function book18({ tell, ask, L }: Stage) {
  const f = L.flags; await tell(K, 'Wait. Something for your bag. It is the church book, from the years before the war. I cannot carry it any more, and I know it by heart.'); await tell('', 'Names and dates, and beside each name one of two small signs. An ear of corn, or an antler. On every page there are both.');
  await tell(S, 'And these here? They have no sign at all.'); await tell(K, 'Those are the children from the great houses. They never brought them to us. The priest had to write it down without having seen them. Look, there it says. \u201cBlessed at home, in the chapel. By the midwife.\u201d');
  const n = await ask(K, 'He asked them why, once. That was in the winter before the war. In spring we had a new priest.', ['Which midwife?', 'Every one of them?']); await tell(K, n ? 'All five houses, and every child. I learned to read from this book. I thought that chapels were for hiding things.' : 'There is no name. Only that she always came with her own box. And that it was a woman every time, the one after the other. They learn it from each other.');
  await tell('', 'A box. In Mother Esku\u2019s room there was one under the bed. You were never allowed to carry it.'); f.book18 = 1; await tell(S, 'I know where the chapels are.', 'The road to the great houses begins behind the eastern camp.'); f.after18 = 1;
}
/** What people say on the morning after. */
export const EVE18: Record<string, (f: F) => string[]> = {
  tekla: f => [f.front === 2 ? 'I lay awake. My knees were waiting for the big bell.' : 'I have slept until it was light. I have not done that since I was ten.', 'Next year I shall need somebody for the other ropes. Lerzu has asked already. She has asked four times.'],
  jasan: f => [f.front === 4 ? 'It is only a shoulder. I have another one. Did you hear the end? It goes down! I always thought that it would go up.' : f.front === 1 ? 'So they were not mocking us. Sixty years! I shall have to apologise to so many people. Most of them are dead.' : f.front === 2 ? 'No song this year. My people say that it is a bad sign. I have told them that we are all still here, and that this is a good sign.' : 'They shot on the longest night. I had forbidden my people to do that, and I shall go on forbidding it. But it has become heavier.'],
  osika: f => [f.front === 1 || f.front === 4 ? 'The man with the ladle knows a song about a goose. It is the best song in the world.' : 'I did blow the beginning. Quietly. Into my sleeve.'],
  blazek: f => [f.front === 1 || f.front === 4 ? 'So that is how it ends. It just goes home. I would have sung it to my wife.' : 'Another winter, then. I shall have to stay alive for it. It is tiresome.'],
  kuba: f => [f.front === 1 || f.front === 4 ? 'They brought dried mushrooms. For my soup. I did not know what to say, so I shouted at them for coming late.' : 'Soup? Nobody is hungry today.'],
  vilem: f => [f.front === 1 || f.front === 4 ? 'Their horn is a girl! She says that my drum is \u201cnot the worst\u201d. That is good, is it not?' : 'I never got to drum. Blazas says that I should be glad.'],
  matej: f => [f.front === 1 ? 'The lieutenant has written down my name. He has beautiful handwriting. I do not care.' : f.front === 4 ? 'I did not shoot. I wanted you to know that. I did not say anything either.' : f.front === 2 ? 'My arms hurt. I have never been so glad about anything.' : 'I aimed at the snowman. We all did, I think. Nobody talks about it.'],
  straw: f => [f.front === 1 || f.front === 4 ? 'He stands in the middle of the field, between the two lines, with his arms out. Somebody has hung a lantern on one of them.' : 'He is still on guard. The crow has gone to sleep.'],
  prokop: f => [f.front === 3 ? 'The houses will be content. I shall write that it was dark.' : 'I shall have to report this. Five seals, and not one of them knows what to do with a song.', 'Do you know what they will ask me? Not how many fell. They will ask who began it.'],
  turb: f => [f.front === 1 || f.front === 4 ? 'I went down there without my hood. A man asked me whether I would like a sausage. I have been thinking about it all morning.' : 'I heard the bells from up here. I knew that it was you. You always pull too hard.', 'When you go to those houses, you will not go alone. I have a hood.'] };
