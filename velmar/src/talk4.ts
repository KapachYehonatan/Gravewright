// Two harvest quests. "The Extra Man": a scarecrow who was counted as a soldier, and heard about it.
// "Forty Years of Noon": a woman who died of thirst, and the girl who carried the water.
import type { Stage } from './talk';

// ---- The Extra Man. straw: 1 broken, 2 sent home, 3 sent to the front, 4 told to do as he likes
export async function lidka(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, N = 'Ula';
  if (f.feast && !f.lwed) { f.lwed = 1; return tell(N, ['', 'I know that goats do not have that kind. I have a goat. I did not tell anybody.', 'You left before the last dance. That is bad luck, but only for the shoes.', 'Uncle says I must not say what I saw. So I say it only to him. He says it back.'][f.feast]); }
  if (f.straw === 1) return tell(N, 'We are ten again. My brother is fifteen. When the clerk comes, he will say that my brother is sixteen.');
  if (f.straw === 2) return tell(N, 'I gave him my uncle\u2019s hat. The crows are not afraid of him at all. He is so proud of them.');
  if (f.straw === 3) return tell(N, 'The list is right now. Eleven owed, eleven sent. Uncle says that is the end of it.', 'She keeps looking at the empty field.');
  if (f.straw === 4) return tell(N, 'He went off to look at things. He came back to tell me about a waterfall. He told it with his arms.');
  if (!f.smet) {
    if (await ask(N, 'Do not wave at him. He waves back, and then he cannot stop.', ['Who is he?', 'I only carry letters.'])) return;
    await tell(N, 'That is the Extra Man. Our village owes the war eleven soldiers, and we only had ten.'); await tell(N, 'So Uncle put a coat on the scarecrow. The clerk was drunk. He counted eleven.'); await tell(N, 'Then a paper came, with the day he has to leave for the front. We read it out loud in the field. We thought it was funny.'); await tell(N, 'He heard it.', 'He drills every night now, and nobody has shown him how.'); f.smet = 1; return;
  }
  return tell(N, f.tur ? 'There are two of you. He has been waiting for two.' : 'He needs two people to drill with. He showed me. One to do it, and one to say that it was right.', 'He stands in the field, west of here.').then(() => tell(N, 'The soldiers always do it the same way. First the forks go down. Then they may stand easy. Only then they can go home.'));
}
/** Resolves to true when the drill begins. */
export async function recruit({ L, tell, ask }: Stage): Promise<boolean> {
  const f = L.flags;
  if (f.straw === 1) { await tell('', 'Straw, and a coat. Somebody has turned the face away from the road.'); return false; } if (f.straw === 2) { await tell('', 'A scarecrow in an apron. There is a crow on his shoulder. He is standing as still as he can, so that it will stay.'); return false; } if (f.straw === 4) { await tell('', 'He is looking at the water. When he sees you, he points at it, in case you had not noticed.'); return false; }
  if (!f.smet) { await tell('', 'A scarecrow in an army coat. When you look back at it, it is standing up straighter.'); return false; } if (!f.tur) { await tell('', 'He looks at you, and then at the empty place beside you. He holds up two straw fingers.'); return false; }
  if (await ask('', 'The Extra Man looks at your spear. Then he looks at his hay fork, and turns it round, so that it points the same way.', ['Show him how it is done.', 'Not now.'])) return false;
  await tell('Bidaro', 'There is a paper pinned to him. \u201cEleventh man. To the front, before the first snow.\u201d'); await tell('Bidaro', 'He was only straw. Then somebody wrote down that he was a man, and it was a lie, so he got up. It is the same with the dead.'); await tell('Bidaro', 'He will do whatever he is shown. So be careful what you show him.'); return true;
}
export async function drilled(s: Stage, won: 'rest' | 'won') {
  const { L, tell, ask } = s, f = L.flags, prize = 'New motif for your cloak: The extra man. While he is awake, a careless press counts as a good one.';
  if (won === 'won') { await tell('', 'He comes apart easily. He was only ever a coat, and a great deal of straw.'); await tell('Bidaro', 'He kept his guard up until the end. He learned that from you.'); await tell('', 'The paper is still pinned to the coat. On the back, a child has drawn eleven men. One of them is yellow.', prize); f.straw = 1; }
  else {
    await tell('', 'He stands with his arms at his sides, and waits. He would wait there until the winter.'); const c = await ask('Bidaro', 'He wants one more. Give him something he can do.', ['Go home.', 'March to the front.', 'Do whatever you like.']);
    if (c === 0) { await tell('', 'He turns round twice, looking for it. Then he goes and stands by the girl\u2019s fence, and does not move again.'); await tell('Bidaro', 'The clerk will come back and count.'); await tell('Izen', 'Then he can write down a scarecrow. It is the truest thing that will be on his list.'); f.straw = 2; }
    else if (c === 1) { await tell('', 'He salutes with the wrong hand. Then he goes north along the road, very straight, with his fork on his shoulder.'); await tell('Bidaro', 'They will put him in the first row. It will be weeks before anybody notices that he is straw.'); await tell('Izen', 'Then for weeks it will not be somebody else.'); f.straw = 3; }
    else { await tell('', 'He does not move for a long time. Nobody has ever given him that one.'); await tell('', 'Then he folds up the paper, very badly, and gives it to you. He walks off across the field to look at a bird.'); await tell('Bidaro', 'I have known generals who could not have done that.'); f.straw = 4; }
    await tell('', 'He has left something behind for you: a button, sewn on a scrap of blue.', prize);
  }
  L.motifs.add('straw'); s.later(() => L.settle());
}

// ---- Forty Years of Noon. noon: 1 cut down, 2 given water
export async function agata(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, A = 'Saule';
  if (f.noon) return tell(A, f.noon === 2 ? 'Look. My shadow has moved. I have been sitting here all day, only to watch it.' : 'It is evening. I had forgotten that it gets cold up here.');
  if (f.jug) return tell(A, 'I can see three of them, and I never could tell which one is her. She was the only one who cast a shadow. She was the only one who ever worked.');
  if (await ask(A, 'Do not go out there before the bell. It is noon.', ['It has been noon for a while.', 'I am only passing.'])) return;
  await tell(A, 'On this terrace it has been noon for forty years.'); await tell(A, 'We were cutting wheat for the Odolars. I was nine. I carried the water. Rugile asked me for some, and the foreman said: the horses first. They had guests that day.'); await tell(A, 'So I took it to the horses.'); await tell(A, 'Lords from all five great houses had come, because a son had been born up there. And a midwife in grey. Her horse was white with sweat. I remember thinking: the child is already here. What do they want with a midwife now?'); await tell(A, 'In the book they wrote that she was drunk, and fell asleep.');
  await tell(A, await ask(A, 'I carry this up every summer. I get as far as this stone, and then I am nine again.', ['It was not your fault.', 'Give it to me. I will take it to her.']) ? 'You would do that?' : 'I know. I was nine. But I also knew that she was thirsty.'); await tell('', 'She holds out the jug. It is very full, and her hands are perfectly steady.', 'You have a jug of water. It holds four sips.'); f.jug = 1;
}
export async function midday({ L, tell, ask }: Stage): Promise<boolean> {
  const f = L.flags; if (f.noon) { await tell('', f.noon === 2 ? 'Stubble, and long shadows. A sickle hangs on a nail, where somebody put it away after work.' : 'Stubble, and long shadows. The air smells burnt.'); return false; }
  await tell('', 'Three women in white are cutting wheat that is not there. The light comes from straight above. Only one of them has a shadow.'); if (!f.tur) { await tell('Izen', 'It is too hot to go out there alone.'); return false; }
  if (await ask('Bidaro', 'Do not look at the sun. Look at the ground.', f.jug ? ['Take her the water.', 'Not yet.'] : ['Step into the field.', 'Not yet.'])) return false; return true;
}
export async function evening(s: Stage, won: 'rest' | 'won') {
  const { L, tell, ask } = s, f = L.flags, prize = 'New motif for your cloak: The jug. When it wakes, you both take less harm until your next turn.'; f.noon = won === 'rest' ? 2 : 1;
  await tell('', 'Far below, a bell rings for noon. Up here, nobody has heard it for forty years.'); await tell('', 'The light moves. You had not noticed that it was standing still.');
  if (won === 'rest') {
    if (await ask('Saule', 'Did she drink?', ['All of it.', 'She asked if the little one had sent it.'])) { await tell('Saule', 'And what did you say?'); await tell('Izen', 'I said yes.'); await tell('', 'For a moment she is nine years old.'); } else { await tell('Saule', 'Good. Good.'); await tell('', 'She sits down on the stone. It is the first time that anybody has seen her sit.'); }
    await tell('Saule', 'Keep the jug. I have carried it far enough.', prize);
  } else if (f.jug) { await tell('Saule', 'It is quiet. You still have the jug.'); await tell('', 'She takes it from you, and pours it out over the stubble, slowly, until it is empty. Then she gives it back.', prize); }
  else { await tell('Bidaro', 'She had a cup on her belt. Did you see? It was dry.'); await tell('', 'An old woman stands at the edge of the field, with a full jug. She has watched all of it. She puts the jug down and goes home.', prize); f.jug = 1; }
  L.motifs.add('jug');
}
