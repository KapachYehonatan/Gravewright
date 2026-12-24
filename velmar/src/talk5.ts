// "The Wedding": the one evening in the valley when nobody is afraid, and what happens to it.
import type { Stage } from './talk'; import type { Feast } from './feast'; import { teach } from './guide';
/** What is still open, for the page that says what to do next. */
export const EVENING = (f: Record<string, number>) => f.ring && f.tur && !f.feast ? 'Zorka is getting married by the well, and we are both asked to come.' : '';
/** Zorka asks. Resolves to true when they stay. */
export async function invite({ ask, tell }: Stage): Promise<boolean> {
  if (await ask('Zorka', 'We are doing it tonight. Danek could not wait, and neither could the bread. Stay for one dance, and bring the tall one.', ['We will stay.', 'Not tonight.'])) return false;
  await tell('Tur', 'I will stand at the back.'); await tell('Zorka', 'There is no back. It is a circle.'); return true;
}
/** feast: 1 the wedding goat, 2 taken away, 3 the hand. */
export async function wedding(s: Stage, w: Feast) {
  const { L, ask } = s, f = L.flags, tell: Stage['tell'] = (...a) => s.tell(...a), hide = () => s.hide();
  await tell('', 'They have hung up every lantern in the village. There are not very many, so they have hung them close together.'); await tell('Old Radim', 'I know four tunes. Three of them are the same one.');
  w.partner('zorka'); await tell('Zorka', 'The bride dances with a stranger first. It is for luck. I show you a step, and you give it back to me.'); hide(); await teach('dance'); const a = await w.dance('zorka');
  await tell('Zorka', a > .8 ? 'You have done this before.' : a > .5 ? 'Good. You looked at your feet only twice.' : 'You dance as if you were carrying something that must not spill.'); await tell('Sava', 'I have seen it before. Through windows, mostly.');
  w.partner(null); await tell('Danek', 'There is a plate for my brother, at the end of the table. Nobody has said whose it is.');
  w.partner('bohdan'); await tell('Bohdan', 'I am slow, courier. The step is easy. It is the waiting that people get wrong.'); hide(); const b = await w.dance('bohdan');
  if (await ask('Bohdan', b > .6 ? 'You can wait. Not many can, at your age.' : 'You were early. Everybody is early, at your age.', ['Who taught you?', 'It is a good step.'])) await tell('Bohdan', 'It is an old one. It was made for people with bad knees.'); else { await tell('Bohdan', 'My wife. She used to leave a gap in it, here, and look at me.'); await tell('Bohdan', 'I still leave the gap.'); }
  w.partner('lidka'); await tell('Lidka', 'Mine is the fast one. You may stop if you have to cry.'); hide(); const c = await w.dance('lidka');
  await tell('Lidka', c > .75 ? 'Oh. You are good. That is annoying.' : 'My brother cried too.'); await tell('Lidka', 'Now him.'); await tell('Tur', 'I do not dance.'); await tell('Lidka', 'You ate the bread. Everybody who eats the bread dances.'); hide(); await w.spin();
  // the hood
  await tell('', 'The music stops.'); await tell('', 'His hood is down. There are antlers under it. They have been there all evening.'); await tell('Lidka', 'Are they heavy?'); await tell('', 'Petr\u2019s hand has gone to his belt. He looks more frightened than anybody.');
  const k = await ask('', 'Nobody has breathed yet. Whoever speaks first will decide what this is.', ['\u201cThat is the wedding goat.\u201d', 'Pull up his hood, and go.', 'Say nothing. Take his hand.']);
  if (k === 0) {
    await tell('Sava', 'What? Every wedding has a goat. Do you not have a goat here?'); await tell('', 'It is very quiet.'); await tell('Old Radim', 'We had one in my grandfather\u2019s time. It was a better mask than this.'); await tell('', 'Lidka reaches up and pulls. It does not come off.'); await tell('Lidka', 'It is stuck on really well.'); await tell('', 'She looks at you for slightly too long. Then she takes his hands again.'); await tell('Tur', 'Baa.');
    w.light(1); await tell('', 'Somebody laughs, and then everybody has to. Petr laughs the longest. He has to sit down.'); f.feast = 1; hide(); await s.fade!(() => w.pair()); await tell('Tur', 'Nobody has touched them since my daughter was small.'); 
  } else if (k === 1) {
    await tell('Sava', 'We have a long way to go. Thank you for the bread.'); await tell('', 'Nobody stops you. Nobody says good night, either.'); hide(); w.cover(true); await s.fade!(() => w.away()); await tell('Tur', 'You could have stayed. There was honey cake.'); await tell('', 'Somebody is running after you. It is the bride, with her shoes in one hand.'); await tell('Zorka', 'He did not finish his plate.', 'She gives you something warm, wrapped in a cloth. She does not look at the hood.'); f.feast = 2; await tell('Tur', 'Honey cake.');
  } else {
    await tell('', 'You take his hand. It is shaking. For a while, that is the only thing that happens.'); await tell('Danek', 'My brother is over the hills because of people like him.'); await tell('Zorka', 'Your brother is over the hills because of a list.'); await tell('', 'Half of the guests go home. They take their lanterns with them.'); hide(); w.thin(); await tell('Bohdan', 'My son wrote that they sing at night, on the other side. He said it kept him company.'); await tell('', 'He breaks a loaf, and puts half of it into Tur\u2019s other hand.', 'The valley will not forget this evening.'); f.feast = 3; w.light(1); hide(); await s.fade!(() => w.pair()); await tell('Tur', 'I have crossed two battlefields. I was not as afraid as that.');
  }
  await tell('Tur', 'What you did with her was not a dance. It was copying.'); await tell('Tur', 'Where I come from, you are answered. I go left, and you go right. I jump, and you hold the ground. Come. I will show you.'); hide(); await teach('mirror'); const d = await w.dance('tur');
  await tell('Tur', d > .7 ? 'Yes. That is it. Now it needs two people.' : 'You are still copying. It took my daughter a whole winter.'); if (await ask('Tur', 'She was six when I taught her. She is twelve now, if I have counted right.', ['Why did you leave?', 'She will remember it.'])) await tell('Tur', 'The step, yes. I am less sure about me.'); else { await tell('Tur', 'To bring somebody home. It has taken longer than I told her.'); }
  await tell('Sava', 'He never asked why I kept my scarf on all night, so close to the fire.'); await tell('', f.feast === 2 ? 'The cloth from the cake is tied with a red ribbon. It is from her hair.' : 'Zorka takes the ribbon out of her hair, and ties it round your wrist.', 'New motif for your cloak: The ribbon. When it wakes, Sava and Tur each gain a point.'); L.motifs.add('ribbon');
}
