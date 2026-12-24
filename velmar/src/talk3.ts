// Two side quests of the valley. "The Borrowed Ring": two people hiding the same kindness from each other.
// "A Letter for No One": a dead son who still writes home every Friday.
import type { Stage } from './talk'; import { MOTIFS } from './hem'; import { carve } from './carve';
/** What is still open, for the page that says what to do next. */
export const SIDE = (f: Record<string, number>) => [f.rasked && !f.ring ? f.rgot ? 'Zorka is waiting for her ring.' : f.rtold ? 'Danek sold the ring to a pedlar, over the bridge.' : 'Zorka has lost her ring. Danek helped her look.' : '', f.masked && !f.post ? f.reply ? 'Bohdan\u2019s answer is for the postmaster, over the bridge.' : f.mail ? 'Bohdan is waiting for his Friday letter.' : '' : ''].filter(Boolean).join(' ');

// ---- The Borrowed Ring. ring: 1 the truth, 2 a kind lie, 3 whose it was, 4 the copy
export async function zorka(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, Z = 'Zorka';
  if (f.feast) return tell(Z, ['', 'I still laugh about the goat. Tell him that it was the best one we ever had.', 'We kept the lanterns up for one more night, in case you came back. Did he like the cake?', 'Some of them do not greet me at the well now. I have a husband and half a village. It is enough.'][f.feast]);
  if (f.ring) return tell(Z, ['', 'He told me himself. He shook the whole time. I am still angry, and I am still marrying him.', 'Tomorrow, by the well. You are invited, if couriers ever stay anywhere.', 'Vesna says it was always going to be lent to somebody. She was only waiting to be asked.', 'Yours turns my finger green. I am not taking it off.'][f.ring]);
  if (!f.rasked) {
    if (await ask(Z, 'You are a courier. You find people. Can you find a ring?', ['Tell me about it.', 'Not today.'])) return;
    await tell(Z, 'It was my grandmother\u2019s. I am marrying Danek tomorrow, and this morning the box was empty.'); await tell(Z, 'He helped me look. He looked very hard.'); await tell(Z, 'He even looked in places before I told him where they were.', 'Danek is by the haystacks, south of the road.'); f.rasked = 1; return;
  }
  if (!f.rgot) {
    if (!f.rtold) return tell(Z, 'Ask Danek where he looked. He is by the haystacks, turning over the same hay.');
    if (await ask(Z, 'You have talked to Danek. You have the face of somebody who has talked to Danek.', ['He sold it. Ask him why.', 'I am still looking.'])) return;
    return truth(s);
  }
  const copy = f.rgot === 2, c = copy ? await ask(Z, 'You have it. You have it, I can see your hand.', ['Here it is.', 'This is a copy. Danek sold the other.']) : await ask(Z, 'You have it. You have it, I can see your hand.', ['It had rolled under a board.', 'Danek sold it. Ask him why.', 'It has Vesna\u2019s stag inside.']);
  if (c === 1) return truth(s);
  if (copy) {
    await tell('', 'She turns it to the light, and looks inside the band.'); await tell(Z, f.carve ? 'This is good work. The stag is better than the real one.' : 'What is this? A goat?'); await tell(Z, 'It is not my grandmother\u2019s.'); await tell(Z, 'But then, neither was the other one. I borrowed it from Vesna, and forgot to tell her.');
    await tell(Z, 'He has a copy, and I had a loan. We deserve each other.'); await tell(Z, 'Leave it with me. This one was made for me, at least.'); f.ring = 4;
  } else if (c === 2) {
    await tell('', 'She closes her hand around it.'); await tell(Z, 'Then you know. There was no grandmother.'); await tell(Z, 'His family has land. I have a box. I wanted there to be something in it.'); await tell(Z, 'I will take it back to Vesna. And then I will tell him. Before the wedding, not after.'); f.ring = 3;
  } else { await tell(Z, 'Under a board.'); await tell(Z, 'We have an earth floor.'); await tell('', 'She puts the ring on, and looks across at the haystacks for a while.'); await tell(Z, 'Under a board. Yes. If he asks, that is where it was.'); f.ring = 2; }
  await dance(s);
}
async function truth(s: Stage) { const { L, tell } = s, f = L.flags, Z = 'Zorka'; await tell('', 'She does not say anything for a long time.'); await tell(Z, 'His brother\u2019s name was on the list last week. This week it is not.'); await tell(Z, 'I thought it was luck. I lit a candle for it.'); await tell(Z, 'He should have asked me. I would have given it to him. That is what I will not forgive before tomorrow.'); f.ring = 1; await dance(s); }
async function dance(s: Stage) { const { L, tell } = s; await tell('Zorka', 'Here. Mothers teach this to brides instead of giving advice. Four steps, and each one comes sooner.', 'Sava learned an ability: Dance.'); await tell('Zorka', 'Go and see Danek. He has something that nobody is going to use now.'); if (L.flags.ring > 1) L.stand('danek', 640, 1604); L.gained = true; }

export async function danek(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, D = 'Danek';
  if (f.ring) {
    if (!f.scythe) { await tell(D, f.ring === 1 ? 'She knows. I feel ill, and I feel better. Is that usual?' : 'I do not know what you told her. She kissed me, and then she hit me with a towel.'); await tell(D, 'This was my brother\u2019s scythe. He is over the hills by now, and he cannot come back for it. Take it.', 'New weapon for Sava: The brother\u2019s scythe.'); f.scythe = 1; L.gained = true; return; }
    return tell(D, 'If you ever carry a letter over the hills, his name is Oskar. It was Oskar. I do not know what it is now.');
  }
  if (!f.rasked) return tell(D, 'I am getting married tomorrow. Everything is fine. Why would you ask?'); if (f.rtold) return tell(D, 'The pedlar is over the bridge, on the mill road. Please.');
  if (await ask(D, 'I have looked everywhere. Here twice.', ['You looked before she told you where.', 'Good luck with it.'])) return;
  await tell('', 'He sits down in the hay.'); await tell(D, 'My brother\u2019s name was on the list for the front. For forty silver, the clerk writes a different one.'); await tell(D, 'I sold it to the pedlar. He is over the bridge, on the mill road.'); await tell('Sava', 'Whose name did he write?'); await tell(D, 'I did not ask.'); await tell(D, 'That is what I think about at night. Not the ring.'); f.rtold = 1;
}
export async function pedlar(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, P = 'The pedlar', first = !f.salt;
  if (first) { await tell(P, 'Buttons, needles, saints. And salt from the graves up north, for travellers with bad nights.'); await tell(P, 'Take a bag. No, nothing. You are going to the purple field, and I like it when my customers come back.', 'New in your satchel: Grave salt.'); f.salt = 1; L.gained = true; }
  if (!f.rtold || f.ring || f.rgot) { if (!first) await tell(P, f.ring || f.rgot ? 'I hear there will be a wedding. I sell ribbons, too.' : 'Still alive? Good. Buttons, needles, saints.'); return; }
  await tell(P, 'The ring? A boy sold it to me with his eyes shut. Look inside the band, before you tell me whose it is.'); await tell('', 'A small stag is scratched into the brass.'); await tell(P, 'Every family has a mark. That one belongs to Vesna, by the well. Nobody\u2019s grandmother but hers.');
  const own = [...L.motifs], c = await ask(P, 'I do not want silver. Needlework, that sells. One patch from your cloak, and the ring is yours.', ['Choose a patch to give.', 'Make a copy instead.', 'Keep it, for now.']); if (c === 2) return;
  if (c === 0) { const some = own.slice(-4), k = await ask(P, 'Which one can you live without?', [...some.map(id => `${MOTIFS[id].name}. ${MOTIFS[id].text}`), 'None of them.']); if (k === some.length) return; const id = some[k]; L.motifs.delete(id); L.hem = L.hem.map(q => q === id ? '' : q); f['sold_' + id] = 1; await tell(P, 'Somebody sat up late for this. I will find it a good back to go on.', `You have the ring. ${MOTIFS[id].name} is gone.`); f.rgot = 1; return; }
  await tell(P, 'Ha. I have brass, and I have a knife. What I do not have any more is a steady hand.', 'Follow the line with one finger.'); s.hide(); const q = await carve(); s.back(); f.carve = q > .6 ? 1 : 0; await tell(P, q > .6 ? 'Well. If the letters stop coming, there is a trade for you.' : 'It is round. That is the main thing with a ring.', 'You have a copy of the ring.'); f.rgot = 2;
}

// ---- A Letter for No One. post: 1 the postmaster stays with Bohdan, 2 he goes to the sea
export async function miro(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, M = 'The postmaster';
  if (f.post) return tell(M, 'I have put my bag down. I had forgotten that one could.');
  if (f.reply) {
    const c = await ask(M, 'You are back. Did he... How did he take it?', ['Give him the answer.', 'He took it well. Go to the sea.']);
    if (c) { await tell(M, 'Good. Good. That is what I wanted.'); await tell('', 'He looks at your bag for a moment too long.'); await tell(M, 'Here, the bell from the post house. There is nobody to ring it for.', 'New weapon for Tur: The post bell.'); f.post = 2; f.bell = 1; L.gained = true; s.later(() => L.stand('miro', -400, 0)); return; }
    await tell('The letter', 'To whoever you are. Ilya could not spell. You have never made one mistake.'); await tell('The letter', 'I knew by the second letter. I kept writing because you had begun to ask how I was.'); await tell('The letter', 'There is soup on Friday. Bring no letter. Bohdan.');
    await tell('', 'The postmaster reads it standing up. Then he reads it sitting down.'); await tell(M, 'Three years. He let me do that for three years.'); await tell(M, 'My sister will have to come and visit me instead. Take the bell from the post house. I am going to be late for soup.', 'New weapon for Tur: The post bell.'); f.post = 1; f.bell = 1; L.gained = true; s.later(() => L.stand('miro', 966, 1838)); return;
  }
  if (f.mail) return tell(M, 'He lives by the geese, back over the bridge. It is Friday. He will be at the door already.');
  if (!f.masked) {
    await tell(M, 'The post house is closed. I leave for my sister\u2019s tonight, by the sea.'); await tell(M, 'But you are a courier. There is one last letter. It is for old Bohdan, by the geese, from his son at the front.');
    if (await ask(M, 'He gets one every Friday.', ['When did his son write it?', 'I have enough letters.'])) return; await tell(M, 'His son has been dead for three years.'); await tell(M, 'The army\u2019s letter came on a Friday. I read it. I could not carry it down there. So I wrote a different one.'); await tell(M, 'And then he answered.'); f.masked = 1;
  }
  const c = await ask(M, 'This is the last one. I have started it nine times, and I cannot finish it.', ['Let me finish it.', 'I will take it as it is.', 'Go and tell him yourself.', 'Not now.']); if (c === 3) return;
  if (c === 2) { await tell(M, 'And say what? That I sat here every week and was his son?'); await tell(M, 'No. I can write it. I cannot be looked at while he reads it.'); return; }
  if (c === 1) { await tell(M, 'It says that he is well, and that he will not be able to write again. It is a coward\u2019s letter. Take it.', 'You have a letter for Bohdan.'); f.mail = 1; f.right = 0; f.lamp = 0; return; }
  await tell(M, 'Then you should know him. These are the real ones, from before.'); await tell('The letter', 'Father, I burnd the poridge agen. Tell General I miss him, even if he bit me. He is a bad goose.'); await tell('The letter', 'Do not sorry about my hand. It is only the right one, and I never did a thing with that.'); await tell(M, 'I always fixed the spelling. I do not know why. Habit.');
  const A = ['My left hand is tired tonight, so this is short.', 'My right hand is tired tonight, so this is short.'], B = ['Scratch General behind his ears for me.', 'Do not let General bite the new courier.'], E = ['Keep the lamp in the window. I will be home when I can.', 'I am not coming home, Father. You can put out the lamp.'];
  const a = await ask('The letter', 'Dear Father,', A), b = await ask('The letter', `Dear Father, ${A[a]}`, B), e = await ask('The letter', `${A[a]} ${B[b]}`, E); await tell('The letter', `Dear Father, ${A[a]} ${B[b]} ${E[e]} Your Ilya.`); f.right = (a ? 0 : 1) + b; f.lamp = e; await tell(M, e ? 'Yes. That is the one I could not write.' : 'He will wait, then. He is good at waiting.', 'You have a letter for Bohdan.'); f.mail = 1;
}
export async function bohdan(s: Stage) {
  const { L, tell, ask } = s, f = L.flags, B = 'Bohdan';
  if (f.post === 1) return tell(B, 'He snores, and he corrects my spelling. Best Friday I have had in three years.'); if (f.post) return tell(B, 'No letter this Friday. No. I did not think so. Sit a while, if you like.');
  if (f.reply) return tell(B, 'It is only a short answer. He will know what it means.'); if (!f.mail) return tell(B, 'Mind General. He is the big goose. My son raised him, and he bites like a clerk. Is there a letter? It is Friday.');
  await tell(B, 'Friday! Read it to me. My eyes are for geese now.'); await tell('', f.lamp ? 'You read it slowly. When you come to the lamp, he puts his hand up, and you stop.' : 'You read it to him. He nods at every line, a little too early.');
  await tell(B, f.lamp ? 'So. He said it, in the end.' : 'He is well. He is always well.'); if (f.right < 2) await tell(B, f.lamp ? 'He got some of it wrong. But it was kindly meant.' : 'He forgets things, though. You would think a man would remember his own goose.'); else await tell(B, 'And he remembered the goose, and which hand. Somebody took care with this.');
  await tell(B, 'My son could not spell, courier. He wrote \u201cporridge\u201d a different way every time.'); await tell(B, 'These have been perfect for three years. I am old. I am not stupid.');
  if (await ask(B, 'The man who writes them. Is he all right?', ['He leaves tonight, for the sea.', 'He is lonely.'])) await tell(B, 'Yes. I know. It is in every letter.'); else await tell(B, 'Tonight. Then I have to write fast, and I do not write fast.');
  await tell('', 'He writes four lines at the table. It takes him a long time.'); await tell(B, 'Take him this. And this is for you. I never touch it, and Ilya hated plums.', 'New in your satchel: Plum brandy.'); await tell(B, 'Watch how I hold the pen. You wait until they have said everything. Then you answer once.', 'Sava learned an ability: Reply.'); f.brandy = 1; f.reply = 1; L.gained = true;
}
