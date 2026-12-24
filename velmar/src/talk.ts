// The first quest, written as it is played. tell() waits for a tap, ask() waits for a choice.
import { FIELDS } from './talk4'; import { EVENING } from './talk5'; import type { Valley } from './valley'; import { SIDE } from './talk3';
import { HALL } from './talk6'; import { MILL } from './talk7';
export type Stage = { L: Valley; tell: (who: string, text: string, note?: string) => Promise<void>; ask: (who: string, text: string, options: string[]) => Promise<number>; /** Clear the words away for something to do with the hands, and bring them back. */ hide: () => void; back: () => void; /** Happens behind a dark page once the talk is over. */ later: (f: () => void) => void; /** Something changes behind a dark page, in the middle of a scene. */ fade?: (f: () => void) => Promise<void> };
export const NOW = (L: Valley) => `${MAIN(L)} ${SIDE(L.flags)} ${EVENING(L.flags)} ${FIELDS(L.flags)} ${HALL(L.flags)} ${MILL(L.flags)}`.replace(/ +/g, ' ').trim();
const MAIN = (L: Valley) => { const f = L.flags; return f.giant ? 'The wax was pressed in the river city. That is the next road. The valley is still mine to walk.' : f.letter ? 'Something is awake under the stone by the ribbon oak.' : f.field ? 'The stone I am looking for was carried up to the ribbon oak, on a sledge.' : f.gap ? 'One stone is missing from the walled field. Stana must know who took it.' : f.field0 ? 'The stones in the walled field lie in order, by the year of the war. This is the sixtieth year, and my letter is for a grave that is nineteen years old.' : f.house ? 'The cook sent me to the walled field, under the hill of the great house. The children without names lie there.' : f.asleep ? 'The dead lord is quiet. The great house will have noticed. I should knock at the gate, up on the hill.' : f.tur ? 'Something is knocking under the purple field. Tur and I should see what it wants.' : f.open ? 'I am over the river. The field past the mill is purple, they say, and full of graves.' : f.met ? 'The bridge is shut. There must be a way to talk past it, or around it.' : 'I have a letter for a grave past the bridge.'; };
export async function arrive({ tell }: Stage) {
  await tell('Sava', 'Eleven silver, half of it already spent. A stranger\u2019s money, for carrying one letter.');
  await tell('Sava', '\u201cLeave it on the grave past the bridge. Do not open it.\u201d They did not say whose grave.');
  await tell('Sava', 'Letters to the living pay worse. I will ask at the bridge, and be gone before anybody looks under my scarf.');
}
export async function sergeant(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, G = 'Sergeant Goran';
  if (f.open) return tell(G, f.known ? 'I wrote it down. I had to. I wrote it very small.' : 'Still here. Still a bridge.');
  if (L.px > 1172 || f.east) { await tell(G, 'Halt. You are on the wrong side of me.'); await ask(G, 'How are you on the wrong side of me?', ['I walked.', 'Ask the waterfall.']); await tell(G, 'So I am guarding this bridge from nobody. Wonderful.'); await tell(G, 'Go on. Cross it as you like, before I start to feel stupid.'); f.open = 1; f.slipped = 1; L.stand('guard', 1106, 1530); return; }
  f.met = 1; let asked = false;
  for (;;) {
    const o = [...(asked ? [] : ['Why is it shut?']), 'I have a letter to deliver.', 'Walk away.'], c = o[await ask(G, asked ? 'So. Turn around, courier.' : 'Bridge is shut. Dravic orders. Nobody goes over, and nobody asks.', o)];
    if (c === 'Walk away.') return; if (c === 'Why is it shut?') { asked = true; await tell(G, 'The field on the other side knocks at night. My orders are that it does not.'); await tell(G, 'The boy hears it too. He has not slept. Do not tell him I said so.'); continue; }
    await tell(G, 'A letter to whom?'); await tell('Sava', 'To a grave.'); if (await ask(G, 'Then it can wait. That is the good thing about graves.', ['Show him the seal.', 'Put the letter away.'])) continue;
    await tell('', 'He looks at the wax for a long time. Then he looks at your face for longer.'); await tell(G, 'Go over. I never saw you.'); await tell(G, 'But I will have to write down that I did.', 'The Dravics will hear about you.'); f.open = 1; f.known = 1; L.stand('guard', 1106, 1530); return;
  }
}
export async function petr(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, P = 'Petr';
  if (f.petr !== undefined) return tell(P, f.petr === 3 ? 'I keep thinking about her reading it. I slept, though.' : f.petr ? 'You have good handwriting. She will think I have learned.' : 'She will know that none of it is true. She will keep it by the bed anyway.');
  if (await ask(P, 'You carry letters? Real ones? I never sent one. I cannot write, and he laughs if I say so.', ['I can write it for you.', 'Not today.'])) return tell(P, 'No. Of course. I will be here.');
  await tell(P, 'Now? All right. Now. It is for my mother. You will know how to say it.', 'Whatever you write will reach her.'); const L1 = ['I am warm, and they feed us well.', 'I am cold, and I count the nights.'], L2 = ['There is nothing here to be afraid of.', 'Something knocks under the field, and I hear it.'], L3 = ['I will be home for the wheat.', 'If I am not home for the wheat, Jan can have my boots.'];
  const a = await ask('The letter', 'Dear Mother,', L1), b = await ask('The letter', `Dear Mother, ${L1[a]}`, L2), c = await ask('The letter', `${L1[a]} ${L2[b]}`, L3); f.petr = a + b + c; await tell('The letter', `Dear Mother, ${L1[a]} ${L2[b]} ${L3[c]} Your Petr.`);
  await tell(P, f.petr === 3 ? 'Yes. That is it. That is all of it. Take it before I change my mind.' : f.petr ? 'Some of that is true. She will have to guess which part.' : 'It sounds like somebody else. Somebody better off. Send it.');
  if (!f.open) { await tell(P, 'The sergeant always checks the upper ford, if somebody says they saw a Rohati there.'); await tell(P, 'Sergeant! I saw a Rohati at the upper ford!'); await tell('Sergeant Goran', 'Again?'); f.open = 1; f.gone = 1; L.stand('guard', -400, 0); }
}
export async function tur(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, T = f.named ? 'Tur' : 'The hooded man'; if (f.tur) return;
  await tell(T, 'Keep your voice down. It listens.'); const left = ['Who are you?', 'Take down your hood.', 'Are you afraid of it?'];
  for (let i = 0; i < 2; i++) { const q = left.splice(await ask('The hooded man', i ? 'You have another question. Couriers always do.' : 'You are going to wake it. People who bring letters always do.', left), 1)[0];
    if (q === 'Who are you?') { await tell('The hooded man', 'Tur. I am looking for the grave of a relative.'); await tell('Sava', 'There are forty graves here.'); await tell('Tur', 'I know. I have read them all. Twice.'); f.named = 1; }
    else if (q === 'Take down your hood.') { await tell('The hooded man', 'No.'); await tell('The hooded man', 'You have a scarf over your ears in good weather. I did not ask about that.'); f.hood = 1; }
    else await tell('The hooded man', 'I am afraid for it.'); }
  const alone = await ask(f.named ? 'Tur' : 'The hooded man', 'So. Will you do this by yourself?', ['Walk with me.', 'I work alone.']); await tell(f.named ? 'Tur' : 'The hooded man', alone ? 'Of course. I will stand near you while you do it.' : 'Good. I would have come anyway, but it is nicer to be asked.', f.named ? 'Tur walks with you.' : 'His name is Tur. He walks with you.'); f.tur = 1; f.named = 1; f.asked = alone ? 0 : 1; L.follow();
}
export async function after({ L, tell, ask }: Stage) {
  const f = L.flags; f.asleep = 1;
  if (L.clear === 'rest') { await tell('Tur', 'You gave him his name back.'); await tell('Tur', 'Where I come from, that is all anybody asks for.'); await ask('Tur', 'It was well done.', ['Where do you come from?', 'He was a Dravic, with horns.']); await tell('Tur', 'Yes.'); await tell('Tur', 'Ask me again when we are somewhere with fewer ears.'); }
  else { await tell('Tur', 'It is down.'); const c = await ask('Tur', 'It was asking you something. Did you hear it?', ['It was trying to kill us.', 'I heard it.']); await tell('Tur', c ? 'Then you carry it now. Somebody should.' : 'Both can be true. They usually are.'); }
  await tell('Sava', 'I read the stones. None of these is the one on my letter.'); await tell('Tur', 'Then ask the people who own the field. Their gate is up on the hill.', 'Knock at the gate of the Dravics.'); await tell('Tur', 'And next time, stand behind me when I say so. I have been hit by worse.', L.clear === 'won' ? 'Tur learned two abilities: Cover, and Claw.' : 'Tur learned an ability: Cover. Sava learned one from the dead lord: Knock.'); L.gained = true;
}
