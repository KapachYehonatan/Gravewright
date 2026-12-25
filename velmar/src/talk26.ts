// "Hirubi Against the Goose". A side quest in the river city, after the talk on the bridge.
// 1 Before: the truce. It closes when the last night on the bridge begins. Nothing later needs it.
// 2 Story: the citadel's goose has walked down into the hungry town. The town puts it on trial, and Izen speaks for it. The baker fed it all winter with bread, because it laid eggs for the town, and he is ashamed that he never said so.
//   Endings: the baker says it himself / Izen names him / nobody learns it / the goose loses, and the baker buys it back with the fat purse.
// 3 Explained: Milda says what a trial of an animal is, why the town wants one, and how it is decided. Everybody who is asked for a proof has been met in the bread line.
// 4 Gain: a joke after a heavy evening, a trial in which the crowd walks from one side to the other, and a kind secret instead of a cruel one.
// Lie or half-truth -> clue that breaks it -> line that hints at it
//   "It gave nothing back"       -> eggshells in the baker's ashes    -> Old Benas: his bread was yellow every second day
//   "It cried out to warn them"  -> it cries at every white sheet     -> Dana: it cries at her washing; the soldier: they lay under sheets and cursed it
//   "Nobody here fed it"         -> crusts behind the barricade, cut  -> the baker: the ends of a loaf belong to the baker
// goose 1 Izen speaks for it / 2 the baker said it himself / 3 Izen named him / 4 the secret is kept / 5 the goose lost. gz_shell, gz_crust, gz_yolk, gz_sheet, gz_man: found or heard. gz_own the baker will say it, gz_keep Izen promised silence
import type { Stage } from './talk'; import { LINE, One, CALLED } from './talk10';
type F = Record<string, number>; const S = 'Izen', T = 'Bidaro', H = 'The baker', B = 'Domas', M = 'Milda', D = 'Dana';
/** The quest is there from the truce until the last night. */
export const goosing = (f: F) => !!f.truce && !f.night;
export const knows = (f: F) => !!(f.gz_shell && f.gz_crust);

export async function charge({ L, tell, ask }: Stage): Promise<boolean> {
  const f = L.flags;
  if (!f.goose) {
    await tell('', 'A goose is sitting at the foot of the statue. Somebody has tied it to the stag with a scarf. It looks at you as if you were late.'); await tell(M, 'You. You carried words for a whole town. Can you carry a few more for a goose?');
    await tell(M, 'This morning it walked down from the citadel, all by itself, forty steps. That is the soldiers\u2019 goose. It was fat all winter, and we were not. So the town is going to put it on trial.');
    const k = await ask(M, 'You may laugh. Everybody else has.', ['A trial, for a goose?', 'Who had this idea?']);
    if (k) await tell(M, 'I did.'); else await tell(M, 'My grandmother saw a pig hanged for a theft. It had a very good speaker, she said, but no friends.');
    await tell(M, 'Listen. For forty-four days they were hungry, and now it is over, and they are looking at each other. Who got thin, and who did not. By Sunday they will have found somebody.'); await tell(M, 'I would rather that he had feathers.');
    await tell(M, 'Domas accuses. The seven from the bread line decide. They all start on his side of the statue. Whoever changes his mind walks over to the goose. Four of them, and it goes free.');
    if (await ask(M, 'It needs somebody to speak for it, and it has to be a stranger. Will you?', ['I will speak for the goose.', 'Not today.'])) { await tell(M, 'It has nowhere to go. Nor have I.'); return false; }
    f.goose = 1; await tell(B, 'Three charges! It ate our bread and gave nothing for it. It cried out in the night to warn the soldiers. And somebody in this town helped it.'); await tell(M, 'Ask around, before you begin. People talk to you. Come to me when you are ready.'); return false;
  }
  const n = ['gz_shell', 'gz_crust', 'gz_yolk', 'gz_sheet', 'gz_man'].filter(k => f[k]).length;
  return (await ask(M, n > 3 ? 'You look like somebody who knows something. Shall I call them?' : n ? 'Shall I call them? Domas has practised his speech twice.' : 'You have not asked anybody anything. Shall I call them all the same?', ['Call them.', 'Not yet.'])) === 0;
}
/** The goose itself. */
export async function bird({ L, tell }: Stage) {
  const f = L.flags; if (f.goose === 1) { await tell('', f.gz_sheet ? 'The goose looks at your scarf, and decides that it is not white enough to shout at.' : 'The goose hisses. Then it lays its head on your boot, in case there is bread in it.'); return; }
  await tell('', f.goose === 4 ? 'The goose walks behind you, as if somebody had paid it to.' : 'The goose is sitting on the warm step of the bakery. It has stopped looking at the citadel.');
}
/** What can be found in the square while the town waits. */
export async function find({ L, tell }: Stage, id: 'ash' | 'grate') {
  const f = L.flags; if (id === 'ash') { const was = f.gz_shell; f.gz_shell = 1; await tell('', 'The bucket for the baker\u2019s ashes. There is something white between the cinders: pieces of shell, thick ones, from very large eggs.'); await tell(S, 'Nobody in this town has seen a hen since autumn.', was ? undefined : 'The eggshells can be shown at the trial.'); return; }
  const was = f.gz_crust; f.gz_crust = 1; await tell('', 'A gap at the bottom of the barricade, just wide enough for a neck. The snow in front of it is trodden flat by feet with three toes.'); await tell('', 'Bread lies there, frozen hard. Only crusts, the two ends of a loaf, and always cut off straight, with a good knife.'); await tell(S, 'So it was not stolen. Somebody brought this.', was ? undefined : 'Somebody fed the goose with the ends of loaves.');
}
/** What people say between the summons and the trial. False: they have nothing to add. */
export async function ask26({ L, tell, ask }: Stage, id: string): Promise<boolean> {
  const f = L.flags; if (f.goose !== 1) return false; const say = async (who: string, flag: string, lines: string[], note: string) => { const was = f[flag]; f[flag] = 1; for (const [i, q] of lines.entries()) await tell(who, q, i === lines.length - 1 && !was ? note : undefined); return true; };
  if (id === 'lukas') return say('Old Benas', 'gz_yolk', ['A trial! At my age one is grateful for any theatre.', 'I will tell you something odd. All winter, every second day, my slice of bread was yellow. Yellow, like at a wedding. I thought that it was my eyes, so I did not mention it.'], 'Old Benas ate yellow bread every second day.');
  if (id === 'mila') return say(D, 'gz_sheet', ['It hates my sheets. Whenever I hang up something white and the wind gets into it, I can hear that bird up there, screaming.', 'Take a pillowcase. You can test it. Not too close.'], 'The goose screams at white cloth. You have a pillowcase.');
  if (id === 'picket') return say('A soldier', 'gz_man', ['Our goose? She has a name, but the captain does not like it when we use it.', 'On your Lantern Night we lay out there on the ice, under bed sheets, and she stood on the wall and screamed at us. The whole time. We threw a boot at her.'], 'On Lantern Night the goose screamed at the soldiers.');
  if (id === 'baker') {
    if (f.gz_own) return tell(H, 'I am coming. I only have to take off my apron. No. I will keep it on.').then(() => true); if (f.gz_keep) return tell(H, 'You have promised. I heard it. I have been listening to it ever since.').then(() => true);
    if (!f.gz_crust) { await tell(H, 'Everybody wants an end of the loaf today. The ends belong to the baker. That is the rule in every town.'); await tell(H, 'What I do with them is my own business.'); return true; }
    if (!f.gz_shell) { await tell(S, 'Somebody feeds that goose with the ends of loaves.'); await tell(H, 'Does he?'); await tell('', 'He turns to the oven. Behind him, his foot pushes the bucket with the ashes a little further into the corner.'); return true; }
    await tell(S, 'The ends of a loaf belong to the baker. And there are eggshells in your ashes.'); await tell('', 'He puts down the bread shovel. It takes him a long time to find the right place for it.');
    await tell(H, 'It put its head through the gap on the third morning. I gave it a crust, because it was the only one in this town who did not ask me how many were left.'); await tell(H, 'On the next day there was an egg. So I brought another crust. Two crusts, one egg, every second day. The eggs went into your bread. Into everybody\u2019s.');
    await tell(H, 'One egg, for a whole town. If I had said it aloud, they would have fought over it. So I said nothing. And then I had said nothing for so long that it was a secret.'); await tell(H, 'I took bread from hungry people, and I gave it to a bird of the citadel. That is how it will sound.');
    const k = await ask(H, 'What are you going to do?', ['You should tell them yourself.', 'They will not hear it from me.', 'I do not know yet.']);
    if (k === 0) { f.gz_own = 1; await tell(H, 'In front of all of them.'); await tell(S, 'I will stand next to you. I am quite good at standing next to things.'); await tell(H, 'When Domas asks who it was. Then I will come. If my feet do.', 'The baker will speak at the trial.'); } else if (k === 1) { f.gz_keep = 1; await tell(H, 'Thank you. I have counted a lot of loaves this winter. I never counted how many people would have forgiven me.'); } else await tell(H, 'No. I do not know either. I have had forty-four days to think about it.');
    return true;
  }
  const small: Record<string, string> = { nela: 'My eleven patients would like to know how it ends. Two of them have placed a bet. One has bet on the goose.', ivka: 'If it is a girl, it will hear one day that its town went to court against a goose. I hope that I can say it was a fair trial.', stefan: 'I am only glad that it is not me. I have already caught myself being grateful to a goose.', oskar: 'I want it to go free, friend. If they hang everybody who had something under his coat this winter, I would be next!', bruno: 'I have cut a seal for the judgement. A goose, looking to the left. It is my best work this year.', tur: 'Where I come from, one asks an animal for its pardon. Nobody has ever asked it for an answer.' };
  if (!small[id]) return false; await tell(id === 'tur' ? T : CALLED[id as One], small[id]); return true;
}
/** The trial. `move` lets somebody walk over to the goose, `honk` is the goose itself. */
export async function trial({ L, tell, ask, hide }: Stage, move: (who: (One | 'baker')[]) => Promise<void>, honk: () => void) {
  const f = L.flags, over = new Set<One>(); const come = async (...who: One[]) => { const w = who.filter(k => !over.has(k)); if (!w.length) return; w.forEach(k => over.add(k)); hide(); await move(w); };
  const pick = async (who: string, q: string, o: [string, string | boolean][]) => { const a = o.filter(x => x[1]).slice(0, 4); return a[await ask(who, q, a.map(x => x[0]))][1] as string; };
  await tell(M, 'Quiet. Quiet, all of you. The town of Hirubi against a goose. The goose is here. The town is mostly here.'); await tell(B, 'The first charge! For forty-four days this animal has eaten bread that belonged to us. And what did it give us for it? Nothing!');
  switch (await pick(M, 'What does the goose say to that?', [['Show the eggshells.', f.gz_shell ? 'shell' : false], ['Ask Old Benas what colour his bread was.', f.gz_yolk ? 'yolk' : false], ['It is only a goose.', 'only'], ['Who here has not taken bread this winter?', 'who']])) {
    case 'shell': await tell(S, 'These were in the ashes of the bakery. Goose eggs. Somebody baked them into your bread.'); await tell('', 'The shells go from hand to hand. People who have not seen an egg since autumn hold them very carefully, although they are broken.'); if (f.gz_yolk) await tell('Old Benas', 'Yellow! I said that it was yellow! My eyes are excellent!'); else await tell('Old Benas', 'That is why it was yellow. I thought that it was my eyes.'); await come('lukas', 'ivka'); await tell('Neringa', 'My sick got better in the second week. I have never understood why.'); await come('nela'); break;
    case 'yolk': await tell('Old Benas', 'Yellow, every second day! I have eaten bread for seventy years. Bread is only yellow when somebody has put an egg into it.'); await tell(B, 'And who says that it was an egg of this goose?'); await tell('', 'Nobody has an answer to that. But two people look at the goose in a new way.'); await come('lukas', 'ivka'); break;
    case 'only': await tell(B, 'Only a goose! Then why does it need a speaker?'); await tell('', 'Everybody laughs, also the ones who did not want to. Nobody moves.'); break;
    default: await tell('', 'It becomes quiet. Several people look at their shoes.'); await tell('Kestas', 'Well. When you put it like that.'); await come('oskar'); await tell(M, 'That was true. It was not clever. Go on.');
  }
  await tell(B, 'The second charge! On Lantern Night, when the soldiers came over the ice, this animal stood on the wall and screamed. It wanted to warn them! It is a spy!'); await tell('Simas', 'That is so. I have heard it. I was awake. I am usually awake.');
  switch (await pick(M, 'Did it warn them?', [['Shake out the pillowcase.', f.gz_sheet ? 'sheet' : false], ['Call the soldier from the barricade.', f.gz_man ? 'man' : false], ['It cannot speak. How can it be a spy?', 'mute'], ['So it has a loud voice. So has Domas.', 'loud']])) {
    case 'sheet': await tell('', 'You take the pillowcase by two corners, and let the wind have it.'); honk(); await tell('', 'The goose stands up to its full height and screams at the pillowcase as if it owed it eleven zor.'); await tell(S, 'It screams at white cloth. And what were the soldiers wearing, on that night?'); await tell('Simas', 'Sheets. They were wearing sheets. It was screaming at them.'); await tell('Simas', 'It was on our side. It was the only one who was awake, apart from me.'); await come('stefan', 'oskar'); break;
    case 'man': await tell('A soldier', 'Do I have to swear on something? We lay on the ice, under bed sheets, and she screamed at us. We threw a boot at her.'); await tell('A soldier', 'It was my boot. I would like to have it back.'); await tell('Simas', 'So it was screaming at them. And not for them.'); await come('stefan', 'oskar'); break;
    case 'mute': await tell(B, 'It can scream! A bell cannot speak either, and we all know what a bell means.'); await tell('Old Benas', 'There he is right, I am afraid.'); break;
    default: await tell('', 'Even Milda has to look at the river for a moment.'); await tell(B, 'I do not scream! I raise my voice!'); await tell('Kestas', 'Louder, friend, the goose has not heard you!'); await come('oskar');
  }
  await tell(B, 'And the third charge. This one is not funny.'); await tell(B, 'Somebody helped it. There is bread behind the barricade. Bread, cut with a knife. While your children were licking the tray, somebody in this town has fed a goose.'); await tell('', 'Now nobody is laughing. People look to the left and to the right. It is the look that Milda was afraid of.');
  if (f.gz_own) {
    hide(); await move(['baker']); await tell(H, 'That was me.'); await tell('', 'He has kept his apron on. There is flour on his hands, and he holds them in front of him, as if they were the proof.'); await tell(H, 'Two crusts for an egg. Every second day. They were the ends, they were mine, and I should have told you. The eggs were in your bread.'); await tell(H, 'I was ashamed. First of the crusts, and then of the silence.');
    await tell('', 'Nobody says anything. Then Milda takes off her glove, and wipes the flour from his sleeve. It does not need wiping.'); f.goose = 2; await come(...LINE);
  } else {
    switch (await pick(M, 'Does the goose know who it was?', [['It was the baker.', knows(f) ? 'name' : false], ['Whoever did it paid you back, with eggs.', f.gz_shell ? 'paid' : false], ['Who ate the yellow bread? Put up your hands.', f.gz_yolk ? 'hands' : false], ['The goose does not say.', 'silent']])) {
      case 'name': await tell('', f.gz_keep ? 'The baker does not look angry. He looks like somebody who has counted, and got the number that he expected.' : 'All the heads turn. The baker is standing at the back, with flour on his hands, and he does not try to hide them.'); hide(); await move(['baker']); await tell(H, 'The eggs were in your bread. I wanted to say it on Sunday.'); f.goose = 3; await come(...LINE); await tell('', 'They walk over to the goose, all of them. But they walk around him, and they leave a lot of room.'); break;
      case 'paid': await tell(S, 'You have seen the shells. Somebody gave a crust and got an egg, and put the egg into your bread, and did not tell you. I think that he was afraid of this. Of how you are looking now.'); await tell('', 'It takes a while. Then, one after another, they stop looking.'); await come('marta', 'ivka', 'nela'); break;
      case 'hands': await tell('', 'Old Benas puts up his hand. Then Ieva. Then a boy who is sitting on the cart, and then the whole square, slowly, as if in church.'); await tell(S, 'Then you were all in it.'); await tell(M, 'I have never heard a better defence. Or a worse one.'); await come('marta', 'lukas', 'ivka'); break;
      default: await tell('', 'The goose really does not say. It has found something between two stones.'); await tell(M, 'Then we do not know it. That happens. It has happened to better courts.');
    }
  }
  const n = over.size; hide(); if (n >= 4) {
    if (f.goose === 1) f.goose = 4; await tell(M, n === 7 ? 'All seven of them. The goose is free.' : `${['', '', '', '', 'Four', 'Five', 'Six'][n]} of seven. The goose is free.`); honk(); await tell(B, 'I accept the judgement. I want to say that I thought so from the beginning.');
    if (f.goose === 2) { await tell(M, 'Then the town owes it two crusts a day, and it owes us an egg. Domas, put your seal on that. And the baker gets the first slice, for once.'); await tell(T, 'In my country that is called a treaty.'); }
    else if (f.goose === 3) { await tell('', 'The baker goes home. A little later you can hear the shutter coming down. It is the middle of the day.'); await tell(M, 'He would have said it himself, you know. He only needed somebody to hold the door open.'); }
    else if (knows(f)) { await tell('', 'When the square is empty, the baker presses something into your hand. It is the end of a loaf.'); await tell(H, 'It belongs to the baker. So he can give it to whom he likes.'); }
    else await tell(M, 'I believe that I know who it was. I have a nose, and I buy my bread every day. I am going to say nothing. That is what neighbours are for.');
  } else { f.goose = 5; await tell(M, `${['Nobody', 'One', 'Two', 'Three'][n]} of seven. That is not enough. The goose goes back up to the kitchen it came from.`); await tell('', 'A soldier carries it up the steps under his arm. It looks back over his elbow, as if it wanted to remember the way.'); await tell('', 'In the evening you see the baker going up the same forty steps. He is carrying the fat purse that he got for the loaf with the poppy seed.'); await tell('', 'He comes down without the purse, and he is walking slowly, because somebody with short legs is walking beside him.'); }
}
/** The town afterwards. */
export const LATER: Record<string, (f: F) => string[]> = {
  baker: f => f.goose === 2 ? ['I sleep again. It is strange. It was only a goose, and I sleep.', 'They come in and ask for the yellow one. I say: the day after tomorrow. She cannot be hurried.'] : f.goose === 3 ? ['They buy their bread. They say good morning. They look at the scales.', 'It will pass. I would have liked to say it myself.'] : f.goose === 4 ? ['Good morning. Two ends today. I do not know where they always go.'] : ['I needed feathers. For a pillow. That is what I have told everybody. She is standing behind me, is she not?'],
  marta: f => f.goose === 3 ? ['You have won, and it was true. I still wish that you had looked at him before you said it.'] : ['For three days they have talked about nothing except a goose. Do you know how good that is?'],
  bruno: () => ['The goose looks to the left. I should have let it look to the right. One learns that only when the wax is cold.'] };
