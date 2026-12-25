// The way down: a lantern on the road, a man who lives in the rock, and the one who collects the letters.
import type { Stage } from './talk';
const T = 'Bidaro', S = 'Izen', I = 'Kaspar', C = 'The Collector';
export const BAGS: Record<string, string> = { elka: 'Elze', tomas: 'Tomas', wit: 'Vitas' };
const bags = (f: Record<string, number>) => Object.keys(BAGS).filter(k => f['bag_' + k]).length;
/** From the edge, for players who walked away the first time. True when Izen goes over. */
export async function edge({ L, tell, ask }: Stage) { const f = L.flags; if (f.crag) return (await ask('', f.crag > 1 ? 'The rope still hangs over the edge. Somebody with a lantern is waiting at the bottom.' : 'The rope still hangs over the edge. There is smoke coming out of the rock.', ['Climb down.', 'Not now.'])) === 0; await tell('', 'Far below, a lantern is moving. It comes up the road to the oak, and it does not hurry.'); return true; }
export async function lantern({ tell }: Stage) { await tell('', 'Far below, a lantern is moving. It comes up the road to the oak, and it does not hurry.'); }
export async function top({ tell, ask }: Stage) {
  await tell(T, 'Who climbs a hill at night, in the first snow?');
  await tell(S, 'The postwoman sent seven couriers up here before me. Each of them brought a letter in autumn, and none of them came home.'); await tell(T, 'And you think that this is the reason.');
  await tell(S, 'I think that there is one road, and that he is on it.');
  await tell(T, await ask(T, 'Then we have to decide something, and quickly.', ['We could wait here and ask him.', 'Is there another way down?']) ? 'For a goat, yes. I grew up with goats.' : 'Seven people have met him. I would like to ask one of them first. No. We climb down the rock.');
  await tell('', 'Bidaro ties a rope around the oak, and the other end around you.'); await tell(T, 'You find a stone, and you trust it. Then you find the next one. If you fall, I hold you.'); await tell(S, 'And if you fall?'); await tell(T, 'Then you will hear about it.', 'Climb down the rock without being seen.');
}
const TAG: Record<string, string> = { elka: '\u201cElze.\u201d Vilte told me about her. She laughed like a goose.', tomas: '\u201cTomas.\u201d The buckle is broken. Somebody pulled this off him.', wit: '\u201cVitas.\u201d There is a dried apple in here. He was saving it for the way back.' };
export async function bag({ L, tell }: Stage, id: string) {
  const f = L.flags; f['bag_' + id] = 1; const n = bags(f), got = `You take the bag that belonged to ${BAGS[id]}.`;
  if (n === 1) { await tell('', 'A leather bag hangs from the rock by its strap. It is the same bag that you carry.'); await tell(S, 'A courier\u2019s bag. We sew our names inside, so that somebody can send it home.'); await tell(S, TAG[id], got); }
  else { await tell('', n === 2 ? 'Another courier\u2019s bag. It did not fall here on its own. Somebody threw it over the edge.' : 'A third bag, caught on a spike of rock.'); await tell(S, TAG[id], n === 2 ? got : 'You have found all three bags.'); }
}
export async function ledge({ L, tell, ask }: Stage) {
  const f = L.flags, M = 'The man in the rock';
  await tell('', 'There is a cave here, behind a curtain of old army coats. A man holds a soup ladle as if it were a sword.'); await tell(M, 'Stop there! Are you from the great house?'); await tell(S, 'I am a courier. I brought a letter to the grave.');
  await tell('', 'He lowers the ladle very slowly.'); await tell(M, 'A courier. And you came down the rock, not by the road.'); await tell(T, 'There was somebody on the road.'); await tell(M, 'Yes. There always is. Come in, quickly.'); await tell(I, 'My name is Kaspar. Nobody has asked me for it in eight years.');
  await tell(I, 'I was a soldier. Eight winters ago, two of us had to pull a sledge up to that oak at night, for a lord. There was a small stone on it, and a small box.'); await tell(I, 'He walked behind us, and he talked to the box the whole way. He told it about the wheat.');
  await tell(S, 'Do you know who he was?'); await tell(I, 'One of the Odolars. We were told not to look at his face. Then we were told to go home and forget it.'); await tell(I, 'My friend went home. In the morning they sent him to the front, and in a week he was dead. So I did not go home.');
  await tell(I, await ask(I, 'There was something wrong with that box. I have never told anybody.', ['It was empty. We opened it.', 'Why did you not tell him?']) ? 'He was crying. How do you say it to a man who is crying? \u201cMy lord, your child is a stone\u201d?' : 'I knew it! I have buried two of my own. I know what a child weighs in your arms. For eight years I thought that I was going mad.');
  await tell(S, 'Tell me about the couriers.'); await tell('', 'Kaspar stirs the pot for longer than it needs.');
  await tell(I, 'After that night the lord\u2019s family watched him, and he could not come here any more. So he began to send somebody. A young one, every autumn, with a bag, and very proud of the bag.'); await tell(I, 'They put the letter by the stone. And on the night of the first snow, a rider comes. He burns the letter. Then he waits on the road for the one who carried it.');
  await tell(T, 'Why does he wait for the snow?'); await tell(I, 'So that he can see their footprints.'); await tell('', 'Nobody eats.');
  await tell(I, 'I bury them at the foot of the rock. I made each of them a little roof. Six of them. I cannot read, so I never knew what to write.' + (bags(f) ? '' : ' He throws their bags away, up there on the rock.')); await tell(S, 'Six? The postwoman sent seven.');
  await tell(I, 'Six. I dug every one. The first year there was nobody to bury. A boy went up, and the steward of the great house was waiting for him at the bottom.'); await tell(I, 'They talked for as long as it takes to smoke a pipe. I never saw the boy again.');
  await tell(I, await ask(I, 'You are counting something. I can see it.', ['Then one of us got away.', 'You could have warned the others.']) ? 'Yes. Every autumn I say that this year I will climb up and wait for them. I am not a brave man. I am a man who lives in a hole.' : 'I have told myself that every winter. It helps a little.');
  await tell(I, 'Listen to me now, so that I have done it once. He shoots from far away, because he does not want to see your face. So go close to him, and let him see it.', 'The rider fights from a distance. Get close to him.');
}
export async function shelf({ tell }: Stage) {
  await tell('', 'There is an owl on this ledge. It opens one eye, looks at you, and closes it again. It has seen people fall past here before, and it is not worried.'); await tell(T, 'Do not stop there! The snow is coming loose above you!'); await tell(S, 'He says that as if it were my snow.', 'Snow may fall on you now. Move out of its way.');
}
export async function foot({ L, tell, ask }: Stage, hang: () => void, come: () => Promise<void>) {
  const f = L.flags, n = bags(f), again = f.crag > 2; if (!again) {
    await tell('', 'You look back up. The whole cliff is a stag, cut into the mountain, as tall as forty men. You have climbed down its face.'); await tell(T, 'My people made that. It is older than Velmar, and older than the war. My grandmother told me about it, and I called her a liar.');
    await tell('', 'Six wooden posts stand in the snow, each with a small roof. Beside them is a seventh hole. It is empty, and the earth is still soft.'); await tell(T, 'He digs before he has anybody to put in it.'); await tell(S, 'It is for me. He even has the size right.');
    if (n) { hang(); await tell('', n === 1 ? 'You hang the bag on one of the posts, with the name facing out.' : `You hang the ${n === 3 ? 'three' : 'two'} bags on the posts, with the names facing out.`); await tell(S, Object.keys(BAGS).filter(k => f['bag_' + k]).map(k => BAGS[k] + '.').join(' ') + ' I am sorry that it took so long. The road was bad.'); if (n === 3 && !L.motifs.has('knot')) { L.motifs.add('knot'); await tell('', 'One of the straps has been mended many times, with a knot you know. Every courier learns it on the first day. You keep it.', 'New motif for your cloak: The knot. For one turn, nobody can fall.'); } } }
  await come(); await tell(C, again ? 'You came back. I would have let you walk away.' : 'You should have come by the road. It is quicker there. You would not have heard anything.');
  if (!again) {
    if (f.letter === 1) await tell('', 'He has the letter that you left by the stone. He holds one corner of it in his lantern until it burns.');
    await tell(C, ['He writes better every year. It is a pity.', 'There was no letter by the stone. So you have it, and you have read it. The others never did.', 'By the stone there was only ash. In all these years, nobody has ever done my work for me.'][f.letter - 1] ?? 'It is a pity.');
    await tell(C, f.sold ? 'The steward wrote to me about both of you. The one with the hood is called Bidaro, he says. I would rather not have known that.' : (f.given ?? 0) > 2 ? 'The steward wrote me a whole page about you. You told him a great deal. It made this very easy, and I am sorry.' : 'The steward wrote only one line about you: a careful one. I have been looking for you since the harvest.');
    await tell(S, 'Why do you do this?'); await tell(C, 'A lord of that house writes to a dead child, and his family does not want anybody to know that there was a child.'); await tell(C, 'A letter can talk. So can a courier.');
    await tell(C, await ask(C, 'It is nothing that you did. You carried it very well.', ['Does he know what happens to us?', 'What were their names?']) ? 'I do not ask. Please do not tell me yours.' : 'He asks every spring whether the courier came home. They tell him yes. I am told that it makes him smile.'); await tell(T, 'He is walking backwards.'); await tell(S, 'Then we walk forwards.'); }
}
/** The one letter that he kept. The father never writes a full stop. */
const LETTER = async ({ tell }: Stage) => { const H = 'The thirteenth autumn'; await tell(H, 'I send this with a girl who laughed at my handwriting. I hope she sits down for a while and talks to you. You must be tired of only hearing from me'); await tell(H, 'They tell me that last year\u2019s boy got home before the snow. I was so glad. I had worried about his shoes'); await tell(H, 'Your father'); };
/** 2 when he gave himself up, 1 when he was beaten. `mercy`: 1 sent away, 2 told to stay and keep the graves. */
export async function collected(s: Stage) {
  const { L, tell, ask } = s, f = L.flags;
  if (f.rider === 2) {
    await tell('', 'Without the hood he is young. On his coat there is a courier\u2019s badge, the same as yours. It has been rubbed almost smooth.'); await tell(S, 'Six graves, and seven couriers. It was you. You were the boy in the first year.');
    await tell(C, 'The steward was waiting for me down here, with a purse. He said that this would have to be done every autumn. I could do it, or it could be done to me.'); await tell(C, 'He gave me until his pipe was finished.');
    await tell(T, 'And you took the purse.'); await tell(C, 'I was nineteen.'); await tell('', 'Nobody says anything. You are nineteen.'); await tell(C, 'I burned all the letters but one. She was singing when she came up the hill. I could hear it from here. I could not burn that one.'); await LETTER(s); await tell(C, 'They were bad shoes. He was right about that.');
    f.mercy = (await ask('', 'He waits for you to decide what happens to him. He looks as if he has been waiting for years.', ['Go. Never carry anything for them again.', 'Stay here, and learn their names.'])) + 1;
    if (f.mercy === 1) { await tell(C, 'The steward will ask me whether it is done.'); await tell(S, 'Tell him yes. Then I am dead, and nobody will look for me on the road.'); await tell('', 'He leaves you the horse. He walks away along the road, like somebody who has forgotten how it is done.'); }
    else { await tell(C, 'I cannot look at them.'); await tell(S, 'I know. Start with ' + (f.bag_elka ? 'Elze.' : f.bag_tomas ? 'Tomas.' : f.bag_wit ? 'Vitas.' : 'the first one.')); await tell('', 'After a while you hear him brushing the snow from the first of the small roofs, with his sleeve.'); }
  } else {
    await tell('', 'He falls beside the hole that he dug for you. The hood slips back, and he is young. On his coat there is a courier\u2019s badge, the same as yours, rubbed almost smooth.'); await tell(S, 'Six graves, and seven couriers. He was the boy in the first year.'); await tell(T, 'The steward finished his pipe, and the boy took the work.'); await tell('', 'Inside his coat there is one letter that he did not burn. It has been read many times.'); await LETTER(s);
    await tell(T, await ask(T, 'There is a hole here, and it is ready.', ['Bury him with the others.', 'Not beside the ones he killed.']) ? 'No. Then further off. But with a roof. My people would want him to have a roof.' : 'You are kinder than I am. I will dig, then. It will keep me warm.');
  }
  await tell('', 'In his purse there is not a single coin. There are six small black stones.'); await tell(S, 'I know these. Steward Zenbar puts one on his table for every lie he hears.'); await tell(T, 'Then he has paid this man with six lies.'); await tell(S, 'No. One for each of them. He was counting.');
  await tell(S, 'I came here to carry one letter. Now I have to tell a father that his grave is empty, and that every courier he sent has died for it.'); await tell(T, 'You do not have to be the one who tells him.'); await tell(S, 'If that child is alive, somebody should tell it, too.'); await tell('', 'Bidaro looks at you for a long moment.'); await tell(T, 'Yes. I think so, too.');
  await tell(S, 'The seal was pressed in Hirubi. Three days on foot.'); await tell(T, 'We have his horse. I do not ride. But I can walk beside it and complain.', 'Find the man who writes the letters, in the city of Hirubi.');
}
/** What people say about it afterwards: the first line when he was beaten, the second when he gave himself up. */
export const RIDDEN: Record<string, string[]> = {
  radim: ['They found a horse on the crag road, with nobody on it. It ate all of my turnips. I have decided to keep it, unless somebody asks.', 'There is a light at the foot of the crag, every evening. I went to look. Six little roofs, all swept. I did not know they were there. Sixty years I have fished here.'],
  vesna: ['My mother always said, never take the crag road in the first snow. I thought that it was about the ice.', 'Somebody asked me how to spell a name. He had it on a bag, and he wanted to cut it properly. I did not ask whose it was. He looked as if he would tell me.'] };
