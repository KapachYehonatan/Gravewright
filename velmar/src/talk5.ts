// "The Wedding": the one evening in the valley when nobody is afraid, and what happens to it.
import type { Stage } from './talk'; import type { Feast } from './feast'; import { teach } from './guide';
/** Ausra asks. Resolves to true when they stay. */
export async function invite({ ask, tell }: Stage): Promise<boolean> {
  if (await ask('Ausra', 'We are doing it tonight. Matas could not wait, and neither could the bread. Stay for one dance, and bring the tall one.', ['We will stay.', 'Not tonight.'])) return false;
  await tell('Bidaro', 'I will stand at the back.'); await tell('Ausra', 'There is no back. It is a circle.'); return true;
}
/** feast: 1 the wedding goat, 2 taken away, 3 the hand. */
export async function wedding(s: Stage, w: Feast) {
  const { L, ask } = s, f = L.flags, tell: Stage['tell'] = (...a) => s.tell(...a), hide = () => s.hide();
  await tell('', 'They have hung up every lantern in the village. There are not very many, so they have hung them close together.'); await tell('Old Ramas', 'I know four tunes. Three of them are the same one.');
  w.partner('zorka'); await tell('Ausra', 'The bride dances with a stranger first. It is for luck. I show you a step, and you give it back to me.'); hide(); await teach('dance'); const a = await w.dance('zorka');
  await tell('Ausra', a > .8 ? 'You have done this before.' : a > .5 ? 'Good. You looked at your feet only twice.' : 'You dance as if you were carrying something that must not spill.'); await tell('Izen', 'I have seen it before. Through windows, mostly.');
  w.partner(null); await tell('Matas', 'There is a plate for my brother, at the end of the table. Nobody has said whose it is.');
  w.partner('bohdan'); await tell('Gintas', 'I am slow, courier. The step is easy. It is the waiting that people get wrong.'); hide(); const b = await w.dance('bohdan');
  if (await ask('Gintas', b > .6 ? 'You can wait. Not many can, at your age.' : 'You were early. Everybody is early, at your age.', ['Who taught you?', 'It is a good step.'])) await tell('Gintas', 'It is an old one. It was made for people with bad knees.'); else { await tell('Gintas', 'My wife. She used to leave a gap in it, here, and look at me.'); await tell('Gintas', 'I still leave the gap.'); }
  w.partner('lidka'); await tell('Ula', 'Mine is the fast one. You may stop if you have to cry.'); hide(); const c = await w.dance('lidka');
  await tell('Ula', c > .75 ? 'Oh. You are good. I wanted to win.' : 'My brother cried too.'); await tell('Ula', 'Now him.'); await tell('Bidaro', 'I do not dance.'); await tell('Ula', 'You ate the bread. Everybody who eats the bread dances.'); hide(); await w.spin();
  // the hood
  await tell('', 'The music stops.'); await tell('', 'His hood is down. There are antlers under it. They have been there all evening.'); await tell('Ula', 'Are they heavy?'); await tell('', 'Linas\u2019s hand has gone to his belt. He looks more frightened than anybody.');
  const k = await ask('', 'Nobody has breathed yet. Whoever speaks first will decide what this is.', ['\u201cThat is the wedding goat.\u201d', 'Pull up his hood, and go.', 'Say nothing. Take his hand.']);
  if (k === 0) {
    await tell('Izen', 'What? Every wedding has a goat. Do you not have a goat here?'); await tell('', 'It is very quiet.'); await tell('Old Ramas', 'We had one in my grandfather\u2019s time. It was a better mask than this.'); await tell('', 'Ula reaches up and pulls. It does not come off.'); await tell('Ula', 'It is stuck on very hard.'); await tell('', 'She looks at you for slightly too long. Then she takes his hands again.'); await tell('Bidaro', 'Baa.');
    w.light(1); await tell('', 'Somebody laughs, and then everybody has to. Linas laughs the longest. He has to sit down.'); f.feast = 1; hide(); await s.fade!(() => w.pair()); await tell('Bidaro', 'Nobody has touched them since my daughter was small.'); 
  } else if (k === 1) {
    await tell('Izen', 'We have a long way to go. Thank you for the bread.'); await tell('', 'Nobody stops you. Nobody says good night, either.'); hide(); w.cover(true); await s.fade!(() => w.away()); await tell('Bidaro', 'You could have stayed. There was honey cake.'); await tell('', 'Somebody is running after you. It is the bride, with her shoes in one hand.'); await tell('Ausra', 'He did not finish his plate.', 'She gives you something warm, wrapped in a cloth. She does not look at the hood.'); f.feast = 2; await tell('Bidaro', 'Honey cake.');
  } else {
    await tell('', 'You take his hand. It is shaking. For a while, that is the only thing that happens.'); await tell('Matas', 'My brother is over the hills because of people like him.'); await tell('Ausra', 'Your brother is over the hills because of a list.'); await tell('', 'Half of the guests go home. They take their lanterns with them.'); hide(); w.thin(); await tell('Gintas', 'My son wrote that they sing at night, on the other side. He said it kept him company.'); await tell('', 'He breaks a loaf, and puts half of it into Bidaro\u2019s other hand.', 'The valley will not forget this evening.'); f.feast = 3; w.light(1); hide(); await s.fade!(() => w.pair()); await tell('Bidaro', 'I have crossed two battlefields. I was not as afraid as that.');
  }
  await tell('Bidaro', 'What you did with her was not a dance. It was copying.'); await tell('Bidaro', 'Where I come from, you are answered. I go left, and you go right. I jump, and you hold the ground. Come. I will show you.'); hide(); await teach('mirror'); const d = await w.dance('tur');
  await tell('Bidaro', d > .7 ? 'Yes. That is it. Now it needs two people.' : 'You are still copying. It took my daughter a whole winter.'); if (await ask('Bidaro', 'She was four when I taught her. She is ten now, if I have counted right.', ['Why did you leave?', 'She will remember it.'])) await tell('Bidaro', 'The step, yes. I am less sure about me.'); else { await tell('Bidaro', 'To bring somebody home. It has taken longer than I told her.'); }
  await tell('Izen', 'He never asked why I kept my scarf on all night, so close to the fire.'); await tell('', f.feast === 2 ? 'The cloth from the cake is tied with a red ribbon. It is from her hair.' : 'Ausra takes the ribbon out of her hair, and ties it round your wrist.', 'New motif for your cloak: The ribbon. When it wakes, Izen and Bidaro each gain a point.'); L.motifs.add('ribbon');
}
