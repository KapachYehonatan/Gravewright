// What Izen learns on foot, and what can be said to the dead. Clues are what was seen or heard, never the answer itself:
// the player has to put them together. Some of them are only rumours.
export type Truth = { id: string; note: string };
export const TRUTHS: Record<string, Truth> = {
  miller: { id: 'gloves', note: 'He was buried in white gloves, with a ring on.' },
  gate: { id: 'name', note: 'A name was cut out of the Odolars\u2019 gate. It began with B and ended in ZAR.' },
  posts: { id: 'posts', note: 'The skulls around the field face inward, towards the graves.' },
  vesna: { id: 'stag', note: 'Liepa says that the white stag always knows where to go.' },
  radim: { id: 'captain', note: 'Ramas has heard that an Adarri captain lies in Knockmoor. He did not see it himself.' } };
/** One question. `key` is the clue without which the right words never come to mind. A half-truth costs only the turn. */
export type Ask = { ask: string; key: string; answer: string; say?: string; half?: [string, string]; wrong?: string[] };
/** What keeps the Unburied awake, in the order it can bear to hear it. */
export const ASKS: Ask[] = [
  { ask: 'Beast, they said. Bury the beast.', key: 'gloves', answer: 'A lord. Yes. These were hands.', say: 'You were a lord of this valley.', half: ['You were never a beast.', 'No? Then what was I?'], wrong: ['You were a captain of the Adarri.', 'You were the white stag.'] },
  { ask: 'Why will the field not let me go?', key: 'posts', answer: 'Afraid? Of me?', say: 'They were afraid that you would come back.', half: ['There are skulls all around you.', 'I can see them. But why?'], wrong: ['You are being punished for what you did.', 'You are guarding this place from us.'] },
  { ask: 'Then who is it that lies here?', key: 'name', answer: 'Beltzar. I was Beltzar.', say: 'Beltzar Odolar.', half: ['The ninth of the Odolars.', 'Nine of us. Yes. And my name?'], wrong: ['Bittor Odolar.', 'Baltasar Odolar.'] }];
/** The giant asks for nothing. It wants to be spoken to kindly, and it can only listen when nothing grows on it. A song does it, and so does the right line of the father's letter. */
export const CRIES: Ask[] = [
  { ask: 'The giant is crying. Nobody ever called for it.', key: '', answer: 'The giant stops to listen.', say: 'My child', wrong: ['The wheat was good', 'She said that you were dead', 'I did not ask to see you'] },
  { ask: 'The giant holds its head, where its antlers were cut.', key: '', answer: 'The giant takes its hands from its head.', say: 'I have been sorry for that every day since', wrong: ['I never know how to begin, so I begin with the wheat', 'The woman who carried you out came back alone', 'I never asked your mother what she had called you'] },
  { ask: 'The giant sits up straight, to show you how big it is.', key: '', answer: 'The giant is asleep.', say: 'You would be taller than I am by now', wrong: ['I thought that there would be a morning for that', 'It is the nineteenth autumn', 'She said that you were dead'] }];
/** What the scarecrow is told, and how he takes it. Ula knows the order that the soldiers use. */
export const VIGIL: Ask[] = [
  { key: '', ask: 'Welcome. Take any seat you like.', answer: 'They can still see the others' },
  { key: '', ask: 'Did you pass them on the road?', answer: 'I would have heard them singing' },
  { key: '', ask: 'I was told to keep them burning.', answer: 'Who will show them the way?' },
  { key: '', ask: 'Nobody comes to a dark house.', answer: 'I waited. Tell them that I waited' },
  { key: '', ask: 'I am so tired. Is it morning?', answer: 'Oh. How quiet it is' }];
/** What can be heard through the shutters, one wheel after the other. These are people Izen has met. */
export const CREW: Ask[] = [
  { key: '', ask: 'Push! It is only a courier and a washerwoman!', answer: 'Who has let go? I said push!' },
  { key: '', ask: 'My foot. Somebody is standing on my foot.', answer: 'I know that one, captain. We talked' },
  { key: '', ask: 'I have eaten their bread, captain.', answer: 'Then push it yourself, captain' },
  { key: '', ask: 'It is dark in here. I want to go home.', answer: 'Open the shutters. We are coming out' }];
/** The ferryman asks for three things, and each can only be answered by somebody who has listened in the city.
 *    what is said of him   he stole the grain   Benas: thirty years, and a button carried back through the whole market
 *    the bell              nobody heard it      Simas was on the wall and heard it; the captain said that he had been asleep
 *    the boat              the ice took it      the bell hangs in the soldiers' stable, and its rope has been cut */
export const DROWNED: Ask[] = [
  { ask: 'What do they call me now, up there?', key: 'button', answer: 'The button. It was a good button.', say: 'The man who carried a button back to Benas.', half: ['An honest man.', 'That is kind. Who says so?'], wrong: ['The man who sold forty sacks of grain.', 'Nobody talks about you any more.'] },
  { ask: 'I rang and rang. Did nobody hear?', key: 'rang', answer: 'Then I was not alone. Not quite.', say: 'Simas heard you, up on the wall.', half: ['Somebody must have heard it.', 'Must have. Yes. I said that too.'], wrong: ['Your bell had no rope. You never rang.', 'They were all asleep. Even the wall.'] },
  { ask: 'The water came from below. Why?', key: 'cut', answer: 'He stood there and held my lantern.', say: 'The captain sank you. He kept your bell.', half: ['Somebody made a hole in your boat.', 'I heard the axe. But whose axe?'], wrong: ['The ice pushed through the planks.', 'You had loaded too many sacks.'] }];
/** What keeps the figure in the long house on its feet. */
export const AWAKE: Ask[] = [
  { ask: 'It is late. When are they coming home?', key: 'grown', answer: 'Sixty? Then who is it that I tuck in?', say: 'They have grown up. The oldest is sixty.', half: ['They will not come any more.', 'You all say that. And in the morning you air the blankets.'], wrong: ['Tomorrow. They are already on the road.', 'They are still in the mine.'] },
  { ask: 'Why did nobody ever fetch them?', key: 'nobody', answer: 'Not ours. I have warmed them for nobody.', say: 'Nobody here had lost them.', half: ['Nobody knew where they were.', 'Then somebody should have asked.'], wrong: ['Everybody here had forgotten them.', 'The snow has closed the pass.'] },
  { ask: 'Who have I kept it warm for, then?', key: 'benches', answer: 'On benches? With their shoes on?', say: 'For the ones who sleep on benches tonight.', half: ['For any child that is cold.', 'I do not know any such child. Where?'], wrong: ['For Oreina. She is tired.', 'For the next one that is stolen.'] }];
/** What Izen has found out about him. Not on any map: it depends on who was asked. */
export const drowned = (f: Record<string, number>): Truth[] => [
  ...(f.v_lukas ? [{ id: 'button', note: 'Benas says that Keltas once ran after him through the whole market, to give back a button.' }] : []),
  ...(f.v_stefan ? [{ id: 'rang', note: 'Simas heard the ferry\u2019s bell from the wall. It rang very fast, and then it stopped. The captain told him that he had been asleep.' }] : []),
  ...(f.bell0 || f.v_picket ? [{ id: 'cut', note: 'The ferry\u2019s bell hangs in the soldiers\u2019 stable. Its rope has been cut.' }] : []),
  ...(f.v_oskar ? [{ id: 'sold', note: 'Kestas says that Keltas stole the grain. He has it from the captain.' }] : [])];
/** The Tally knows every child by its year, and nobody by name. */
export const YEARS: Ask[] = [
  { ask: 'Year one. Who?', key: 'zenbar', answer: 'Zenbar. So that is what they called him.', say: 'Zenbar. He holds the keys to this house.', half: ['A child of the Odolars.', 'That is written on the box. Who?'], wrong: ['Two hundred and forty-nine.', 'Year one. Nothing else.'] },
  { ask: 'Year twenty. Who?', key: 'aritz', answer: 'Aritz. He cried until it was light.', say: 'Aritz. He writes a letter every autumn.', half: ['Somebody\u2019s father.', 'Somebody\u2019s. Yes. That is not a name.'], wrong: ['It was a fever.', 'Blessed at home.'] },
  { ask: 'Year forty-one. Who?', key: 'izen', answer: 'Izen. You are here. Then nobody is missing.', say: 'Izen. That is me.', half: ['A courier.', 'Couriers are not kept here. Who?'], wrong: ['Year forty-one.', 'Nobody.'] }];
/** What the boxes under the chapel have told Izen. */
export const boxes = (f: Record<string, number>): Truth[] => [
  ...(f.b23_y1 ? [{ id: 'zenbar', note: 'The box from the first year belongs to Steward Zenbar.' }] : []), ...(f.b23_y20 ? [{ id: 'aritz', note: 'Your father Aritz lies in the box from year twenty. That is, his cap does.' }] : []), ...(f.b23_y41 ? [{ id: 'izen', note: 'The box from year forty-one is your own.' }] : [])];
export const DRILL: Ask[] = [
  { ask: 'He is watching your hands.', key: 'Ground arms!', answer: 'He puts the fork down. He looks at his hands.' },
  { ask: 'He is waiting to be told that this is right.', key: 'Stand easy!', answer: 'Nobody has told him that before.' },
  { ask: 'He is ready for the last one.', key: 'Dismissed!', answer: 'He salutes. He waits.' }];
export const ORDERS = ['Dismissed!', 'Forward, march!', 'Ground arms!', 'Stand easy!'];
/** Mistress Thirst has been thirsty for forty years. */
export const SIPS: Ask[] = [
  { ask: 'It is so hot. Is it still noon?', key: '', answer: 'Water. I had stopped asking.' },
  { ask: 'They told me the horses first.', key: '', answer: 'Who sent it? Was it the little one?' },
  { ask: 'I only sat down for a moment.', key: '', answer: 'Then I can stop now.' }];
/** What Izen can say about the couriers whose bags were found on the rock, and what the Collector answers. */
export const NAMES: Record<string, [string, string]> = { elka: ['Elze! She laughed like a goose!', 'Stop that.'], tomas: ['Tomas! You broke his buckle!', 'I do not remember.'], wit: ['Vitas! He was saving an apple!', 'He offered it to me.'] };
/** What the Collector still holds between himself and them. Each is taken from him, one after the other. */
export const HELD: Ask[] = [
  { key: '', ask: 'Stay where you are. It is easier.', answer: 'His bolts fall into the snow' },
  { key: '', ask: 'Do not tell me your name.', answer: 'His bowstring snaps' },
  { key: '', ask: 'Please. Not so close.', answer: 'You pull back his hood' }];
/** The Sixtieth Winter asks what nobody has ever answered. Each question can be answered by whoever knows it, in their own words: the first sentence is true, the other two are what people have always said. */
export type Said = { ask: string; key: string; answer: string; by: Record<string, [string, string, string]> };
export const WINTERS: Said[] = [
  { ask: 'Who sent us here?', key: '', answer: 'Five. We only ever heard one.', by: { izen: ['Five houses, with five seals.', 'The Adarri began it.', 'Nobody. It just happened.'], zenbar: ['My house did. I kept the books.', 'You all agreed to it.', 'The king sent you.'], garazi: ['We did. I sold the spears.', 'You were paid for it.', 'Your villages sent you.'] } },
  { ask: 'Who took the children?', key: '', answer: 'Nobody? We looked for them for sixty years.', by: { bidaro: ['Nobody. They were never ours.', 'Velmar did.', 'They are in a mine.'], hontza: ['Nobody. I said one word too many.', 'Your enemies did.', 'The snow did.'], esku: ['They were cut at home. By me.', 'It was only a fever.', 'The Adarri did.'] } },
  { ask: 'What was it for?', key: '', answer: 'Then we may stop.', by: { dana: ['For nothing. I washed your shirts.', 'For a better life.', 'Ask the commander.'], aritz: ['To hide what my family is', 'For Velmar', 'I cannot say'], esku: ['So that nobody would ask me.', 'For the good of the children.', 'Do not ask.'], hontza: ['For a mistake. I have tied it in.', 'For the stolen children.', 'For our dead.'], zenbar: ['For a number that was wrong.', 'The books are balanced.', 'For order.'], garazi: ['For iron. It paid well.', 'For our honour.', 'It made you heroes.'], morta: ['For nothing. His name was Rimkus.', 'He died for Velmar.', 'For forty zor.'], vejas: ['For nothing. That is why I ran.', 'Because we were brave.', 'For the men beside you.'] } }];
export const SPEAKER: Record<string, string> = { izen: 'Izen', bidaro: 'Bidaro', dana: 'Dana', aritz: 'Aritz', esku: 'Mother Esku', hontza: 'Hontza', zenbar: 'Zenbar', garazi: 'Lady Garazi', morta: 'Morta', vejas: 'Vejas' };
/** Who has come out of the church with Izen and is ready to speak. */
export const witnesses = (f: Record<string, number>) => ['izen', 'bidaro', ...Object.keys(SPEAKER).filter(k => f['k28_' + k] === 2)];
