// The ferryman under the ice: what the town says before, and what it finds afterwards.
// ferry 1 broken by force, 2 laid to rest; grain: sacks brought up; accuse 1 Izen told them about the captain, 2 Izen waits for the bridge
// v_lukas, v_stefan, v_oskar, v_picket: who has spoken with Izen about Keltas. bell0: Izen saw the bell in the stable
import type { Stage } from './talk'; import type { City } from './city';
const T = 'Bidaro', S = 'Izen', M = 'Dana', V = 'Keltas', B = 'The baker';
type F = Record<string, number>;
const knows = (f: F) => !!(f.bell0 || f.v_picket);
/** Resolves to true when Izen walks out onto the ice. */
export async function onto({ L, tell, ask }: Stage): Promise<boolean> {
  const f = L.flags;
  if (!f.knock0) { f.knock0 = 1; await tell('', 'The ice is as thick as a table here. Under it something pale moves along, and stops exactly below your feet.'); await tell('', 'It knocks. Three times, politely, as one knocks at a neighbour\u2019s door.'); await tell(T, 'In my country we would ask the dead what they want. Before, and not afterwards.'); }
  if (!(f.v_lukas && f.v_stefan && knows(f))) await tell(T, f.v_lukas || f.v_stefan || knows(f) ? 'You know a little about the ferryman. I think that somebody in this town knows more.' : 'You know nothing about him yet. Somebody here must have known the ferryman.');
  return (await ask(S, 'Forty-four days is a long time to knock.', ['Walk out on the ice.', 'Not yet.'])) === 0;
}
export async function ashore({ L, tell, ask }: Stage, c: City) {
  const f = L.flags, rest = f.ferry === 2;
  if (rest) {
    await tell('', 'The ferryman lays his pole down on the ice, carefully, as something that belongs to the town.'); await tell(V, 'Forty sacks. I counted them twice. They are lying under me, and I tied them well.'); await tell(V, 'On the outside it has turned to dough. But a sack of grain closes itself, in cold water. Inside it is dry. Ask the baker. He knows.');
    await tell(V, 'And somebody has to ring, when a ferry comes in. Otherwise people do not come down to the river.'); const gone = c.sink(); await tell('', 'He goes under. This time the ice closes over him without a sound.'); await gone;
    await tell('', 'They saw the hole in the place where he stood, and work until the lanterns burn low. Thirty-four sacks lie on the quay.', 'The lower town has thirty-four sacks of grain.'); await tell(B, 'Porridge on the outside. Two fingers deep. And then... put your hand in. Go on. It is dry. It is dry!'); await tell('', 'He sits down on a sack, and for once he does not count anything.');
  } else {
    await tell('', 'The river is quiet. Nobody has found out what he wanted.'); await tell(T, 'He was holding something down with his feet. Look. Now it is coming up.'); await tell('', 'Between the pieces of ice there are sacks. The current already has most of them. The lower town pulls out eleven, with boat hooks and with bare hands.', 'The lower town has eleven sacks of grain.'); await tell(B, 'Eleven. Out of forty. I am not complaining. This morning I had none. I am only saying the number.');
  }
  await tell('Milda', 'So he never sold it. He was here all the time, with our grain, and we cursed him at supper. In front of the children.');
  if (knows(f)) {
    await tell('Milda', 'The captain told us that he had stolen it. Why would he say that? You were up there. Do you know something?');
    if (await ask(S, 'The whole quay has stopped working, and is looking at you.', ['The captain cut that bell off himself.', 'Ask me again after noon, on the bridge.'])) { f.accuse = 2; await tell('Milda', 'That is not an answer. But you say it as if it were heavy. Well. I can wait until noon.', 'You have kept to yourself what you know about the captain.'); }
    else { f.accuse = 1; await tell('', 'Nobody shouts. That is what frightens you. One after the other they turn round, and look up at the hill.'); await tell('Simas', 'Then I did hear it. I heard it, and he told me that I had been asleep.'); await tell(M, 'Tomorrow they will all want to come to the bridge. And they will not bring lanterns.', 'The lower town knows what the captain did.'); }
  }
  if (knows(f)) { if (f.accuse === 1) { await tell(B, 'But it was food! Who sinks food?'); await tell(M, 'Somebody who is waiting for us to open the barricade. A town with forty sacks can wait until spring. A town with none cannot.'); } else { await tell(T, 'Why does a man sink bread?'); await tell(S, 'Because a hungry town opens its gates sooner. I will tell them. But not tonight, with so many stones lying about.'); } }
  await tell(M, 'Go to bed, all of you. The dead are asleep, and so are my eleven. Tomorrow at noon somebody wants to talk.', 'Dana will wake Izen before noon.'); f.noon1 = 1;
}
/** What people say on the quay once the river is quiet. */
export const QUIET: Record<string, (f: F) => string[]> = {
  baker: f => [f.ferry === 2 ? 'Thirty-four sacks. I have already fired the oven. In the morning you will smell it as far as the citadel, and I hope that the wind is right.' : 'Eleven sacks. That is nine days, if nobody has a birthday.'],
  lukas: f => [f.ferry === 2 ? 'I have put the button on the ice, in the place where he was. It is a good button. He will find me if he thinks that I have lost it.' : 'I would have liked to tell him that I still have it. The button. I am wearing it now.'],
  stefan: f => [f.accuse === 1 ? 'I was not asleep. I have said it eleven times tonight, and each time it is a little more true.' : 'It has stopped knocking. I keep listening for it. Is that not strange?'],
  marta: f => [f.accuse === 1 ? 'I will go to that bridge tomorrow. I will wear my good kerchief. And I will ask him how he slept.' : 'The seven-year-old wants to know if the ferryman is cold. I said no. I say a lot of things.'],
  oskar: () => ['I always said that he was an honest man, friend! Always! Well. Not always. Not out loud.'], nela: () => ['There will be soup tomorrow. With something in it. I had to tell them twice, because they thought that I had the fever too.'],
  ivka: f => [f.hung === 1 ? 'He has taken off that silly white sheet. He is down here, and he does not dare to come into the house. So now I throw the snowballs.' : 'It kicked when the ice broke. Three times. I think that it was answering.'], bruno: () => ['I shall cut him a stone. A small one, with a bell. I will not ask anybody for money. You may tell people that.'],
  picket: () => ['He really has stopped. Listen. No, you cannot go up. Nobody wants clean shirts tonight.'],
  mila: f => [f.accuse === 1 ? 'You told them. I would have done the same, at your age. At mine, I would have waited until I knew what they were going to carry.' : 'You know something, and you are waiting with it. That is hard work. I have done it for years.', 'Sleep now. I will wash something for tomorrow. I do not know what one wears to such a thing.'],
  tur: f => [f.ferry === 2 ? 'You asked, and he answered. Most wars that I know would have been shorter like that.' : 'We were stronger than he was. I did not like how that felt.'] };
