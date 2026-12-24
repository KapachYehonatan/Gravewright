// What Sava learns on foot and can say aloud in battle. Rumours that do not fit are here too: choosing is the point.
export type Truth = { id: string; say: string; note: string };
export const TRUTHS: Record<string, Truth> = {
  miller: { id: 'lord', say: 'You were a lord.', note: 'The dead man was a lord' },
  gate: { id: 'name', say: 'Your name is Radovan.', note: 'A name was cut from the gate' },
  posts: { id: 'posts', say: 'They were afraid of you.', note: 'The skulls guard the graves' },
  vesna: { id: 'stag', say: 'The white stag is waiting.', note: 'The stag leads somewhere' },
  radim: { id: 'rich', say: 'A rich man brings letters.', note: 'A rich man brings letters' } };
/** What keeps the Unburied awake, in the order it can bear to hear it. */
export const ASKS: { ask: string; key: string; answer: string }[] = [
  { ask: 'Beast, they said. Bury the beast.', key: 'lord', answer: 'A lord. Yes. These were hands.' },
  { ask: 'Why will the field not let me go?', key: 'posts', answer: 'Afraid? Of me?' },
  { ask: 'Then who is it that lies here?', key: 'name', answer: 'Radovan. I was Radovan.' }];
/** The giant asks for nothing. It only wants to be sung to, and it can only listen when nothing grows on it. */
export const CRIES: typeof ASKS = [
  { ask: 'It is not roaring. It is crying.', key: '', answer: 'It has stopped to listen.' },
  { ask: 'It is waiting for the next line.', key: '', answer: 'It rocks the cradle in its chest.' },
  { ask: 'One more. Its eyes are closing.', key: '', answer: 'It is asleep.' }];
