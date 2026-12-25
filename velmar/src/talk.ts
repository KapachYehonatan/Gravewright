// The first quest, written as it is played. tell() waits for a tap, ask() waits for a choice.
import type { Valley } from './valley';
export type Stage = { L: Valley; tell: (who: string, text: string, note?: string) => Promise<void>; ask: (who: string, text: string, options: string[]) => Promise<number>; /** Clear the words away for something to do with the hands, and bring them back. */ hide: () => void; back: () => void; /** Happens behind a dark page once the talk is over. */ later: (f: () => void) => void; /** Something changes behind a dark page, in the middle of a scene. */ fade?: (f: () => void) => Promise<void> };
export async function arrive({ tell }: Stage) {
  await tell('Izen', 'So this is the valley that I was never to walk into. It has geese.');
  await tell('Izen', 'A bridge, and then a grave with no name on it. I leave the letter there, and I go home to Vilte\u2019s other eleven zor.');
  await tell('Izen', 'And nobody here looks under my scarf.');
}
export async function sergeant(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, G = 'Sergeant Tauras';
  if (f.open) return tell(G, f.known ? 'I wrote it down. I had to. I wrote it very small.' : 'Move along. My feet are wet, my supper is cold, and it is still only a bridge.');
  if (L.px > 1172 || f.east) { await tell(G, 'Halt. You are on the wrong side of me.'); await ask(G, 'How are you on the wrong side of me?', ['I walked.', 'Ask the waterfall.']); await tell(G, 'Bread and buckets. So I have stood here three nights, guarding a bridge from nobody.'); await tell(G, 'Go on. Cross it as you like, before I start to feel like a fool.'); f.open = 1; f.slipped = 1; L.stand('guard', 1106, 1530); return; }
  f.met = 1; let asked = false;
  for (;;) {
    const o = [...(asked ? [] : ['Why is it shut?']), 'I have a letter to deliver.', 'Walk away.'], c = o[await ask(G, asked ? 'So. Turn around, courier.' : 'Halt. The bridge is shut, by order of the Odolars. Nobody goes over. And before you ask, nobody asks.', o)];
    if (c === 'Walk away.') return; if (c === 'Why is it shut?') { asked = true; await tell(G, 'There is a grave field on the other side, and at night something in it knocks. My orders are to say that nothing knocks.'); await tell(G, 'The boy hears it as well. I give him the early watch, so that he can sleep. Do not tell him that I said so.'); continue; }
    await tell(G, 'A letter to whom?'); await tell('Izen', 'To a grave.'); if (await ask(G, 'Then it can wait. That is the good thing about graves.', ['Show him the seal.', 'Put the letter away.'])) continue;
    await tell('', 'He looks at the wax for a long time. Then he looks at your face for longer.'); await tell(G, 'Go over. I never saw you.'); await tell(G, 'But I will have to write down that I did.', 'The Odolars will hear about you.'); f.open = 1; f.known = 1; L.stand('guard', 1106, 1530); return;
  }
}
export async function petr(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, P = 'Linas';
  if (f.mill && f.mill < 4 && !f.crumb) { f.crumb = 1; const c = await ask(P, 'Every loaf has red crumbs in it now. The sergeant says that it is good for the blood.', ['Do not eat it, Linas.', 'What does it taste of?']); if (c) return tell(P, 'Paint. And a bit of something else. Like a church.'); await tell(P, 'Why? What is it?'); await tell('Izen', 'It is somebody\u2019s name.'); await tell('', 'He puts the bread down on the rail, very carefully, as if it could wake up.'); return; }
  if (f.petr !== undefined) return tell(P, f.petr === 3 ? 'I keep thinking about her reading it. I slept, though.' : f.petr ? 'You have good handwriting. She will think I have learned.' : 'She will know that none of it is true. She will keep it by the bed anyway.');
  if (await ask(P, 'You carry letters? Real ones, with... yes, of course real ones. I never sent one. I cannot write. The sergeant laughs. Well, he does not laugh. He looks.', ['I can write it for you.', 'Not today.'])) return tell(P, 'No. Of course. I will be here.'); await tell(P, 'Wait, I must clean my hands. There was something red in my bread again. Like a splinter. The army\u2019s flour is terrible.');
  await tell(P, 'Now? Now. Good. It is for my mother. She keeps pigs. No, do not write that, she knows that.', 'Whatever you write will reach her.'); const L1 = ['I am warm, and they feed us well.', 'I am cold, and I count the nights.'], L2 = ['There is nothing here to be afraid of.', 'Something knocks under the field, and I hear it.'], L3 = ['I will be home for the wheat.', 'If I am not home for the wheat, Jonas can have my boots.'];
  const a = await ask('The letter', 'Dear Mother,', L1), b = await ask('The letter', `Dear Mother, ${L1[a]}`, L2), c = await ask('The letter', `${L1[a]} ${L2[b]}`, L3); f.petr = a + b + c; await tell('The letter', `Dear Mother, ${L1[a]} ${L2[b]} ${L3[c]} Your Linas.`);
  await tell(P, f.petr === 3 ? 'Yes. That is it. That is all of it. Take it before I change my mind.' : f.petr ? 'Some of that is true. She will have to guess which part.' : 'It sounds like somebody else. Somebody better off. Send it.');
  if (!f.open) { await tell(P, 'Listen. If anybody sees an Adarri at the upper ford, the sergeant has to go up there and look. He has to. It is an order.'); await tell(P, 'Sergeant! I saw an Adarri at the upper ford!'); await tell('Sergeant Tauras', 'Again?'); f.open = 1; f.gone = 1; L.stand('guard', -400, 0); }
}
export async function tur(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, T = f.named ? 'Bidaro' : 'The hooded man'; if (f.tur) return;
  await tell(T, 'Softly, please. What lies under this field is listening.'); const left = ['Who are you?', 'Take down your hood.', 'Are you afraid of it?'];
  for (let i = 0; i < 2; i++) { const q = left.splice(await ask('The hooded man', i ? 'You have another question. Ask it. I have time, and so has he.' : 'You have a letter for one of these graves. Then you will wake the one who knocks. I would rather that you did not do it alone.', left), 1)[0];
    if (q === 'Who are you?') { await tell('The hooded man', 'My name is Bidaro. I have come a long way to find a kinsman of mine, and take him home. He is buried somewhere in this valley.'); await tell('Izen', 'There are forty graves here.'); await tell('Bidaro', 'Forty-one. I have read them all, twice. He is not here. But one of them is not asleep.'); f.named = 1; }
    else if (q === 'Take down your hood.') { await tell('The hooded man', 'No.'); await tell('The hooded man', 'You wear a scarf over your ears, and the sun is shining. I did not ask about that. It would not have been polite.'); f.hood = 1; }
    else await tell('The hooded man', 'No. I am sorry for him. Where I come from, the dead knock only when somebody has told a lie about them.'); }
  const alone = await ask(f.named ? 'Bidaro' : 'The hooded man', 'So. Will you do this by yourself?', ['Walk with me.', 'I work alone.']); await tell(f.named ? 'Bidaro' : 'The hooded man', alone ? 'Of course. I will stand near you while you do it.' : 'Good. I would have come anyway, but it is nicer to be asked.', f.named ? 'Bidaro walks with you.' : 'His name is Bidaro. He walks with you.'); f.tur = 1; f.named = 1; f.asked = alone ? 0 : 1; L.follow();
}
export async function after({ L, tell, ask }: Stage) {
  const f = L.flags; f.asleep = 1;
  if (L.clear === 'rest') { await tell('Bidaro', 'You gave him his name back.'); await tell('Bidaro', 'Where I come from, that is all anybody asks for.'); await ask('Bidaro', 'It was well done.', ['Where do you come from?', 'He was an Odolar, with horns.']); await tell('Bidaro', 'Yes.'); await tell('Bidaro', 'Ask me again on the road. Here the walls belong to them.'); }
  else { await tell('Bidaro', 'He is down.'); const c = await ask('Bidaro', 'He was asking you something. Did you hear him?', ['He was trying to kill us.', 'I heard him.']); await tell('Bidaro', c ? 'Then you carry it now. Somebody should.' : 'Both can be true. They usually are.'); }
  await tell('Izen', 'I read the stones. None of these is the one on my letter.'); await tell('Bidaro', 'Then ask the people who own the field. Their gate is up on the hill.', 'Knock at the gate of the Odolars.'); await tell('Bidaro', 'And next time, stand behind me when I say so. I have been hit by worse.', L.clear === 'won' ? 'Bidaro learned two abilities: Cover, and Claw.' : 'Bidaro learned an ability: Cover. Izen learned one from the dead lord: Knock.'); L.gained = true;
}
