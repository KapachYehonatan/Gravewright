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
/** What the scarecrow is told, and how he takes it. `key` is the order Sava gives. */
export const DRILL: typeof ASKS = [
  { ask: 'He is watching your hands.', key: 'Ground arms!', answer: 'He puts the fork down. He looks at his hands.' },
  { ask: 'He is waiting to be told that this is right.', key: 'Stand easy!', answer: 'Nobody has told him that before.' },
  { ask: 'He is ready for the last one.', key: 'Dismissed!', answer: 'He salutes. He waits.' }];
/** Lady Midday has been thirsty for forty years. */
export const SIPS: typeof ASKS = [
  { ask: 'It is so hot. Is it still noon?', key: '', answer: 'Water. I had stopped asking.' },
  { ask: 'They told me the horses first.', key: '', answer: 'Who sent it? Was it the little one?' },
  { ask: 'I only sat down for a moment.', key: '', answer: 'Then I can stop now.' }];
