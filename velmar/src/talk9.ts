// The way down: a lantern on the road, a man who lives in the rock, and the one who collects the letters.
import type { Stage } from './talk';
const T = 'Bidaro', S = 'Izen', I = 'Kaspar', C = 'The Collector';
export const BAGS: Record<string, string> = { elka: 'Elze', tomas: 'Tomas', wit: 'Vitas' };
const bags = (f: Record<string, number>) => Object.keys(BAGS).filter(k => f['bag_' + k]).length;
/** From the edge, for players who walked away the first time. True when Izen goes over. */
export async function edge({ L, tell, ask }: Stage) { const f = L.flags; if (f.crag) return (await ask('', f.crag > 1 ? 'The rope still hangs over the edge. Somebody with a lantern is waiting at the bottom.' : 'The rope still hangs over the edge. There is smoke coming out of the rock.', ['Climb down.', 'Not now.'])) === 0; await tell('', 'Far below, a lantern is moving. It comes up the road to the oak, and it does not hurry.'); return true; }
export async function lantern({ tell }: Stage) { await tell('', 'Far below, a lantern is moving. It comes up the road to the oak, and it does not hurry.'); }
export async function top({ tell, ask }: Stage) {
  await tell(T, 'Nobody climbs up here at night.'); await tell(S, 'We did.'); await tell(T, 'There is one road, and he is on it.'); await tell(S, 'And behind us?'); await tell(T, 'Behind us there is a great deal of air.');
  await tell(T, await ask(T, 'I have a rope. I have been doing this since I was six.', ['In the snow?', 'Show me.']) ? 'You find a stone, and you trust it. Then you find another one.' : 'That is when the goats go. They are right about most things.'); await tell(T, 'You go first, and I hold you. If you fall, you will only fall a little.', 'Climb down the rock without being seen.');
}
export async function bag({ L, tell }: Stage, id: string) {
  const f = L.flags; f['bag_' + id] = 1; const n = bags(f);
  if (n === 1) { await tell('', 'A bag is hanging from the rock by its strap. It is a courier\u2019s bag, the same as yours. It has been here for years.'); await tell(S, `There is a tag sewn inside. \u201c${BAGS[id]}.\u201d`); await tell(S, 'Nobody throws away a bag like this.', `You take the bag that belonged to ${BAGS[id]}.`); }
  else if (n === 2) { await tell('', `Another bag. The buckle is broken, and the tag says \u201c${BAGS[id]}\u201d.`); await tell(S, 'It did not fall from up there on its own.', `You take the bag that belonged to ${BAGS[id]}.`); }
  else { await tell('', `A third bag, and a third name. \u201c${BAGS[id]}.\u201d There is an apple in it, or there was.`); await tell(S, 'Three of us.', 'You have found all three bags.'); }
}
export async function ledge({ L, tell, ask }: Stage) {
  const f = L.flags; await tell(I, 'If you have come to arrest me, wipe your feet.'); await tell(S, 'There is a man in the rock.'); await tell(T, 'There is soup in the rock.');
  await tell(I, 'You are the first ones who came down from there alive. Sit. Not on the cat.');
  await tell(I, await ask(I, 'That is not a cat. It is a hat. I am a little out of practice.', ['The first ones alive?', 'Who are you?']) ? 'Kaspar. I was a soldier. Now I am a man with a good view.' : 'I will come to that. It needs the beginning first.');
  await tell(I, 'Eight winters ago, two of us pulled a sledge up to that oak, for a lord. There was a stone on it, and a box. He dug the hole himself. Then he told us to go home and forget it.'); await tell(I, 'My friend went home. The next morning they sent him to the front, and by the end of the week he was dead. So I did not go home.');
  await tell(S, 'You carried the box.'); await tell(I, 'I buried two of my own, before the war took me. I know what a child weighs. That was not a child. That was a stone.'); await tell(I, await ask(I, 'I never told him. How would you say that to a man who is crying?', ['We opened it. You were right.', 'You should have told him.']) ? 'Yes. I say it to the soup, most evenings.' : 'So I am not mad. Eight winters. That is good to know.');
  await tell(I, 'After that night they watched him, and he could not come any more. So every autumn he sends a letter, and every autumn somebody brings it. A boy or a girl with a bag, and very proud of the bag.'); await tell(I, 'And on the night of the first snow, a rider comes. He takes the letter away again, and he burns it at the foot of this rock.'); await tell(T, 'And the one who brought it?');
  await tell('', 'He stirs the pot for longer than it needs.'); await tell(I, 'They go home by the road. There is only one road.'); await tell(S, 'How many?');
  await tell(I, await ask(I, 'Six. I bury them down there. I made each of them a small roof.', ['You could have warned them.', 'What were their names?']) ? 'I cannot read. There were tags on the bags, but he throws the bags away. If you find one on the rock, take it down with you.' : 'Yes. Every autumn I say, this year I will climb up and wait for them. I am not a brave man. I am a man who lives in a hole.');
  await tell(S, 'Seven were sent before me. Not six.'); await tell(I, 'I have made six roofs. I can count that far.'); await tell(I, 'You are the first one who did not take the road.'); await tell(I, 'Listen. He stays far away and shoots, because he does not like to see their faces. So get close to him. Let him see yours.', 'The one who waits below fights from a distance. Get close to him.'); if (bags(f)) await tell(I, 'You have found a bag. Good. Somebody will have a name.');
}
export async function shelf({ tell }: Stage) {
  await tell('', 'There is an owl on this ledge. It opens one eye, looks at you, and closes it again. It has seen people fall past here before, and it is not worried.'); await tell(T, 'Do not stop there! The snow is coming loose above you!'); await tell(S, 'He says that as if it were my snow.', 'Snow may fall on you now. Move out of its way.');
}
export async function foot({ L, tell, ask }: Stage, hang: () => void, come: () => Promise<void>) {
  const f = L.flags, n = bags(f), again = f.crag > 2; if (!again) {
    await tell('', 'You look back up. What you climbed down is a stag. Somebody cut it into the mountain, as tall as forty men, and you have come all the way down its face.'); await tell(T, 'We made that. Before there was a Velmar, and before anybody had to choose. My grandmother said that it was a story.'); await tell('', 'Six small roofs stand in the snow.');
    if (n) { hang(); await tell(S, n === 3 ? 'Elze. Tomas. Vitas.' : Object.keys(BAGS).filter(k => f['bag_' + k]).map(k => BAGS[k] + '.').join(' ')); await tell('', n === 3 ? 'You hang the three bags on three of the posts, with the names facing out.' : n === 2 ? 'You hang the two bags on two of the posts, with the names facing out.' : 'You hang the bag on one of the posts, with the name facing out.'); if (n === 3 && !L.motifs.has('knot')) { L.motifs.add('knot'); await tell('', 'One of the straps has been mended many times, with a knot you know. Every courier learns it on the first day. You keep it.', 'New motif for your cloak: The knot. For one turn, nobody can fall.'); } }
    await tell(T, 'There is a seventh hole. It is empty, and it is fresh.'); await tell(S, 'It is about my size.'); }
  await come(); await tell(C, 'You should have come by the road. I had everything ready.');
  if (!again) {
    await tell('', ['He holds up the letter that you left by the stone. He puts one corner of it into his lantern, and he waits until it burns.', 'He looks at your bag. He has been to the stone, and he found nothing there.', 'There is ash on his glove. He has been to the stone.'][f.letter - 1] ?? 'He has been to the stone.'); await tell(C, ['He writes better every year. It is a pity.', 'There was no letter by the stone. So you have it, and you have read it. They never read it.', 'Somebody had already burned it. In all these years, nobody has ever done my work for me.'][f.letter - 1] ?? 'It is a pity.');
    await tell(C, await ask(C, 'It is nothing that you did. You carried it very well.', ['Who pays you?', 'Did you ask any of them their names?']) ? 'No. I am careful about that.' : 'The same house that pays you. One hand writes, and the other hand burns. Neither of them looks at the other.'); await tell(T, 'He is stepping back.'); await tell(S, 'Then we step forward.'); }
}
const LETTER = async ({ tell }: Stage) => { await tell('The thirteenth autumn', 'They do not let me come any more. I send this with a girl who laughed at my handwriting. I hope that she stays a while, and talks to you. You must be tired of only hearing from me.'); await tell('The thirteenth autumn', 'I used to ask what your mother did, that night. This year I began to ask what I did. It is a shorter letter. Your father.'); };
/** 2 when he gave himself up, 1 when he was beaten. `mercy`: 1 sent away, 2 told to stay and keep the graves. */
export async function collected(s: Stage) {
  const { L, tell, ask } = s, f = L.flags;
  if (f.rider === 2) {
    await tell('', 'Without the hood, he is only a man, and not an old one. On his coat there is a courier\u2019s badge, the same as yours. It has been rubbed almost smooth.'); await tell(S, 'You are one of us.'); await tell(C, 'The twelfth letter. I was the first one he sent. The steward was waiting down here, with a purse in one hand.'); await tell(C, 'He said that somebody would have to do this every year. It could be me, or it could be done to me. He gave me until he had finished his pipe.');
    await tell(T, 'And you took the purse.'); await tell(C, 'I was nineteen.'); await tell('', 'Nobody says anything. You are nineteen.'); await tell(C, 'I kept one. I was supposed to burn all of them. She had been singing on the way up. I could hear it from here.'); await LETTER(s);
    f.mercy = (await ask('', 'He is waiting for you to decide something. He looks as if he has been waiting for years.', ['Go. And never carry anything for them again.', 'Stay here. Learn their names, and look after them.'])) + 1;
    if (f.mercy === 1) { await tell(C, 'He will ask me whether it is done.'); await tell(S, 'Tell him yes.'); await tell('', 'He leaves the horse. He walks away along the road, like somebody who has forgotten how it is done.'); }
    else { await tell(C, 'I cannot look at them.'); await tell(S, 'I know. Start with Elze.'.replace('Elze', f.bag_elka ? 'Elze' : f.bag_tomas ? 'Tomas' : f.bag_wit ? 'Vitas' : 'the first one')); await tell('', 'After a while you hear him brushing the snow from the first of the small roofs, with his sleeve.'); }
  } else {
    await tell('', 'He falls beside the hole that he dug for you. The hood slips back. He is not an old man. On his coat there is a courier\u2019s badge, the same as yours, rubbed almost smooth.'); await tell(S, 'He was one of us.'); await tell(T, 'He was. Then he was something else.'); await tell('', 'Inside his coat there is a letter that he did not burn. It has been read many times.'); await LETTER(s);
    await tell(T, await ask(T, 'There is a hole here, and it is ready.', ['Bury him with the others.', 'Not with them.']) ? 'No. Then further off. But with a roof. My people would want him to have a roof.' : 'You are kinder than I am. I will dig, then. It will keep me warm.');
  }
  await tell('', 'In the purse there is not a single tine. There are only six small black stones.'); await tell(S, 'I have seen these. The steward counts lies with them.'); await tell(T, 'Lies, and other things.');
  await tell(S, 'The man who writes does not know. He thinks that somebody is buried there. He thinks that the couriers go home.'); await tell(T, 'Then it is your turn to bring him something.'); await tell(S, 'The river city.'); await tell(T, 'We will take the horse. I do not ride, but I can walk beside it and complain.', 'Find the man who writes the letters, in the river city.');
}
/** What people say about it afterwards: the first line when he was beaten, the second when he gave himself up. */
export const RIDDEN: Record<string, string[]> = {
  radim: ['They found a horse on the crag road, with nobody on it. It ate all of my turnips. I have decided to keep it, unless somebody asks.', 'There is a light at the foot of the crag, every evening. I went to look. Six little roofs, all swept. I did not know they were there. Sixty years I have fished here.'],
  vesna: ['My mother always said, never take the crag road in the first snow. I thought that it was about the ice.', 'Somebody asked me how to spell a name. He had it on a bag, and he wanted to cut it properly. I did not ask whose it was. He looked as if he would tell me.'] };
