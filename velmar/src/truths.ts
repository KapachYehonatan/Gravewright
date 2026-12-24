// What Sava learns on foot, and what can be said to the dead. Clues are what was seen or heard, never the answer itself:
// the player has to put them together. Some of them are only rumours.
export type Truth = { id: string; note: string };
export const TRUTHS: Record<string, Truth> = {
  miller: { id: 'gloves', note: 'He was buried in white gloves, with a ring on.' },
  gate: { id: 'name', note: 'A name was cut out of the Dravics\u2019 gate. It began with R and ended in VAN.' },
  posts: { id: 'posts', note: 'The skulls around the field face inward, towards the graves.' },
  vesna: { id: 'stag', note: 'Vesna says that the white stag always knows where to go.' },
  radim: { id: 'captain', note: 'Radim has heard that a Rohati captain lies in the purple field. He did not see it himself.' } };
/** One question. `key` is the clue without which the right words never come to mind. A half-truth costs only the turn. */
export type Ask = { ask: string; key: string; answer: string; say?: string; half?: [string, string]; wrong?: string[] };
/** What keeps the Unburied awake, in the order it can bear to hear it. */
export const ASKS: Ask[] = [
  { ask: 'Beast, they said. Bury the beast.', key: 'gloves', answer: 'A lord. Yes. These were hands.', say: 'You were a lord of this valley.', half: ['You were never a beast.', 'No? Then what was I?'], wrong: ['You were a captain of the Rohati.', 'You were the white stag.'] },
  { ask: 'Why will the field not let me go?', key: 'posts', answer: 'Afraid? Of me?', say: 'They were afraid that you would come back.', half: ['There are skulls all around you.', 'I can see them. But why?'], wrong: ['You are being punished for what you did.', 'You are guarding this place from us.'] },
  { ask: 'Then who is it that lies here?', key: 'name', answer: 'Radovan. I was Radovan.', say: 'Radovan Dravic.', half: ['The ninth of the Dravics.', 'Nine of us. Yes. And my name?'], wrong: ['Roman Dravic.', 'Ratimir Dravic.'] }];
/** The giant asks for nothing. It only wants to be sung to, and it can only listen when nothing grows on it. */
export const CRIES: Ask[] = [
  { ask: 'It is not roaring. It is crying.', key: '', answer: 'The giant stops to listen.' },
  { ask: 'It is waiting for the next line.', key: '', answer: 'The giant rocks the cradle in its chest.' },
  { ask: 'One more. Its eyes are closing.', key: '', answer: 'The giant is asleep.' }];
/** What the scarecrow is told, and how he takes it. Lidka knows the order that the soldiers use. */
export const VIGIL: Ask[] = [
  { key: '', ask: 'Welcome. Take any seat you like.', answer: 'They can still see the others' },
  { key: '', ask: 'Did you pass them on the road?', answer: 'I would have heard them singing' },
  { key: '', ask: 'I was told to keep them burning.', answer: 'Who will show them the way?' },
  { key: '', ask: 'Nobody comes to a dark house.', answer: 'I waited. Tell them that I waited' },
  { key: '', ask: 'I am so tired. Is it morning?', answer: 'Oh. How quiet it is' }];
export const DRILL: Ask[] = [
  { ask: 'He is watching your hands.', key: 'Ground arms!', answer: 'He puts the fork down. He looks at his hands.' },
  { ask: 'He is waiting to be told that this is right.', key: 'Stand easy!', answer: 'Nobody has told him that before.' },
  { ask: 'He is ready for the last one.', key: 'Dismissed!', answer: 'He salutes. He waits.' }];
export const ORDERS = ['Dismissed!', 'Forward, march!', 'Ground arms!', 'Stand easy!'];
/** Lady Midday has been thirsty for forty years. */
export const SIPS: Ask[] = [
  { ask: 'It is so hot. Is it still noon?', key: '', answer: 'Water. I had stopped asking.' },
  { ask: 'They told me the horses first.', key: '', answer: 'Who sent it? Was it the little one?' },
  { ask: 'I only sat down for a moment.', key: '', answer: 'Then I can stop now.' }];
/** What the Collector still holds between himself and them. Each is taken from him, one after the other. */
export const HELD: Ask[] = [
  { key: '', ask: 'Stay where you are. It is easier.', answer: 'His second string snaps' },
  { key: '', ask: 'Do not tell me your name.', answer: 'His arrows fall into the snow' },
  { key: '', ask: 'Please. Not so close.', answer: 'You pull back his hood' }];
