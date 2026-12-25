// Hirubi by evening. "What the Washing Says": Dana teaches Izen to read the lines, and Izen carries a basket up to the citadel.
// eve 1 the lanterns are lit; code 1 Izen can read the lines; hill 1 has been inside the citadel; jakub, boots, ladders, sacks, board, heard, bell0 what was noticed there
// kaz 1 has spoken with Aritz; noon 1 will carry his wish to talk; hung 1 the line was right, 2 it was wrong somewhere, 3 it said that nobody would come; hn, hw, hb: what it said; tide 1 the night on the ice is over
//
// What the captain really plans, what shows it, and what is meant to mislead:
//   how many   a hundred and fifty   three rows of boots, fifty pairs to a row       Jokas was told to say "a hundred", if somebody asks
//   come down  yes                   the captain: "He never says no, either"         Aritz: "I have not sealed it"
//   where      over the ice          white cloaks, sacks tied round the boots        the captain has the bridge gate oiled, loudly; the ladders have snow on them
//   when       the second bell       "when the second watch comes in", and the board: the second watch lasts until the second bell
import type { Stage } from './talk'; import type { City } from './city'; import type { Citadel, Trouble } from './citadel'; import type { Line } from './lines';
const T = 'Bidaro', S = 'Izen', M = 'Dana', Z = 'Aritz', V = 'Captain Kardas', G = 'A sergeant', J = 'Jokas';
export const PLAN: Line = { n: 3, down: true, where: 'ice', bells: 2 };
type F = Record<string, number>;

// ---- before the hill
export async function dusk({ ask }: Stage): Promise<boolean> { return (await ask(M, 'The lanterns are not lit yet. Sit down, if you want to wait.', ['Wait until evening.', 'I will look around first.'])) === 0; }
export async function lit({ tell }: Stage) { await tell('', 'Nobody has decided whether there will be a Lantern Night. But one child has lit one lantern, and after that nobody wants to be the only dark house in the street.'); }
/** Resolves to true when the lines are to be read. */
export async function lesson({ L, tell, ask }: Stage): Promise<boolean> {
  const f = L.flags;
  if (f.code) { await tell(M, 'The basket is ready, and you have it on your arm. The soldier at the barricade will let you through.'); return (await ask(M, 'Do you want to see the three lines again?', ['Yes.', 'No. I know them.'])) === 0; }
  if (!f.code0) {
    f.code0 = 1; await tell(M, 'Sixty shirts, folded. It is heavier than it looks.'); await tell(M, 'I want something for it.'); await tell(S, 'I have some zor.'); await tell(M, 'Keep it. You have eyes. Something is going on up there. They have asked me for forty sheets this week, and none of them came back.');
    await tell(M, 'On the terrace there is a line. Look around on your way up. Then hang the line, in the way that I show you. I can see it from the river.'); await tell(S, 'You want me to spy.');
    await tell(M, await ask(M, 'I want to know if eleven sick people can sleep through the night. Call it what you like.', ['I carry things. I can carry that.', 'And if they catch me?']) ? 'Then they will ask you what a line of washing means. It means washing.' : 'Good. It weighs less than the shirts.');
    await tell(M, 'By day there is a lot of nonsense on the lines, so that they get used to it. After dark, every piece means something.'); await tell(M, 'I will show you three lines, and I will tell you what happened on those three nights. The rest you have to see for yourself. What you are told, you forget on the stairs.');
  }
  return (await ask(M, 'Come and look.', ['Show me the lines.', 'Give me a moment.'])) === 0;
}
export async function taught({ L, tell }: Stage, wrong: number) {
  L.flags.code = 1; await tell(M, wrong ? 'Yes. Now you have it. Do not go faster than you can read.' : 'Yes. The baker\u2019s boy needed three evenings for that.'); await tell(M, 'That one hangs on the balcony across the river. Fifty men by the ice. They are always there, and they are always cold. It is the others that I want to know about.');
  await tell(M, 'I need four things from you. How many men. Whether they come down or stay up there. Where. And at which bell.', 'Find out how many soldiers will move tonight, where, and when. Then hang the washing on the terrace.'); await tell(M, 'And carry the basket in front of your face when somebody looks. You will not see anything then. When you want to see, put it down. Nobody can do both.');
}
export async function picketUp({ L, ask }: Stage): Promise<boolean> { return (await ask('A soldier', L.flags.hill ? 'Did you forget something? Go on, then.' : 'The washing. Go on up. Mind the step, everybody falls over it.', ['Go up the hill.', 'Not yet.'])) === 0; }
export async function turEve({ L, tell }: Stage) {
  const f = L.flags; if (f.tide) return tell(T, 'Forty-four days he waited for somebody to open. I will remember the sound longer than that.');
  if (!f.code) return tell(T, 'They hang small lights over the street, for no reason. I like these people more than I expected to.'); await tell(T, 'I cannot come with you. A hood on a man this tall is a question.'); await tell(T, 'Where I come from, we count a herd like this. Never believe the one who tells you the number. Look at the tracks.');
}
export async function milaAfter({ L, tell }: Stage) { const f = L.flags; await tell(M, f.hung === 1 ? 'Nobody was hurt. I have been standing here for some time, and I still do not know what to do with that.' : 'I read what I saw. You hung what you believed. We will both have to sleep with that.'); await tell(M, 'And now the river is knocking. It does not stop when I ask it to.'); if (f.noon && !f.noon1) { f.noon1 = 1; await tell(S, 'He wants to talk. The commander. On the bridge, tomorrow at noon.'); await tell('', 'She wrings out a sheet that was already dry.'); await tell(M, 'Then somebody will have to wash.'); } }
/** What the people in the square say after dark. Most of it is about the ferryman. */
export const EVE: Record<string, (f: F) => string[]> = {
  marta: () => ['They wanted to hang up their lanterns. I said that there is nothing to celebrate. The seven-year-old said that this is why.'],
  lukas: () => ['Keltas the ferryman? They say that he took the grain barge upriver and sold it. I crossed with that man for thirty years.', 'Once he ran after me through the whole market, to give me back a button.'],
  nela: f => [f.bread === 1 && !f.b_nela ? 'Ten. I have put a lantern in the window for them. It is the wrong time to save oil.' : 'Eleven. I have put a lantern in the window for them. They argue about whose it is, and that is a good sign.'],
  oskar: () => ['It was Keltas, friend! The ferryman! Forty sacks of our grain on his barge, and in the morning he was gone. The captain himself came down and told us. Would a captain lie?'],
  stefan: f => [f.stefan ? 'My head? It is still on, thank you. I would say the same thing again. I would only say it from further away.' : 'I was on the wall that night, when the ferry went.', 'I heard its bell. It rang very fast, and then it did not ring any more. I told the captain. He said that I had been asleep.'],
  baker: () => ['Forty sacks. Do you know how many loaves that is? I do. I know it every night, at about the same time.'], bruno: () => ['I have hung out a lantern in the shape of a seal. Two children have asked me whether it is a turnip.'],
  ivka: f => [f.jakub ? 'He said that? He aims for the roof? Then I was right. I told the midwife that nobody can miss so badly for a whole winter.' : 'No snowballs today. I have been looking up since noon. My neck hurts, and it is his fault.'] };

// ---- in the citadel
export async function inside({ tell }: Stage) { await tell('', 'The street ends at a gate, and the gate is open. It smells of wet wool, of torches, and of somebody else\u2019s goose.'); await tell(S, 'Up through both yards, to the terrace. And on the way I have to count men who do not want to be counted.'); }
export async function trouble({ tell }: Stage, why: Trouble, n: number) {
  if (why === 'bump') { await tell('A porter', ['Mind your feet! Now I have soup in both boots.', 'You again! There is a whole yard here. Why do you need the piece that I am standing on?', 'I have counted. That is my third soup today, and I have not eaten one of them.'][Math.min(2, n)]); return tell('A porter', 'Go back and let me pass. Look first, and lift the thing afterwards.'); }
  await tell('A soldier', ['Halt. I do not know you. The washing has no face. It has never had a face.', 'There is that face again. Back to the gate, and carry it properly.', 'I dream of this basket, do you know that? Up. In front. Like everybody else.'][Math.min(2, n)]); if (!n) await tell('A soldier', 'Go back to the gate, and come again with the basket up where it belongs. The captain does not like strangers in his yard, and I do not like the captain when he shouts.');
}
export async function jakub({ L, tell, ask }: Stage) {
  const f = L.flags; if (f.jakub) return tell(J, 'Go on. If you stand here any longer, somebody will ask what we are talking about, and I am a very bad liar.');
  await tell('', 'A young soldier is pressing snow into a ball. He weighs it in his hand, and throws it over the wall, towards the lower town.'); await tell(J, 'Do not look at me. Look at the basket. Are you from down there?'); await tell(J, 'There is a woman. Ieva. By now it would... one would be able to see it.');
  if (await ask(J, 'Have you seen her?', ['It kicks when the oven door opens.', 'She knows about the snowballs.'])) { await tell(J, 'She knows that they are mine? Good. I was never sure. I aim for the roof, so that I do not hit anybody.'); } else { await tell('', 'He turns to the wall. It takes him a long time to make the next snowball.'); await tell(J, 'It kicks. Tell her that I aim for the roof. Tell her that it is on purpose.'); }
  if (f.bread === 1 && !f.b_ivka) { await tell(J, 'Did she get some of the bread?'); await tell(S, 'No. There were four loaves. I chose.'); await tell(J, 'You chose. I see. Somebody has to, I suppose.'); }
  await tell(S, 'What happens here tonight?'); await tell(J, 'They tell us nothing. We have to sleep in our boots. A hundred men, the captain says, if somebody asks. He was very clear about the part with the asking.', 'If somebody asks, it is a hundred men.'); f.jakub = 1;
}
export async function sewer({ L, tell, ask }: Stage) {
  const f = L.flags, N = 'A soldier with a needle'; if (f.sacks) return tell(N, 'Thirty-eight cloaks, and two more to do. I never want to see a sheet again. No offence.'); await tell(N, 'Go on, laugh. I was a saddler. Now I sew bed sheets into cloaks, by lantern light, for men who snore in them.');
  await tell(N, await ask(N, 'And when I have finished with that, there are the sacks.', ['Why does a cloak have to be white?', 'What are the sacks for?']) ? 'For the boots. We tie them round the soles, so that nobody slips. I have walked on streets all my life, and I have never needed a sack for it.' : 'So that nobody sees us. Against what, I asked him. He told me to sew. Then come the sacks, to tie round our boots, so that nobody slips.');
  f.sacks = 1; await tell('', 'White cloaks, and sacks around the boots. He bites off the thread, and reaches for the next sheet.', 'White cloaks, and boots that must not slip.');
}
const NOTE: Record<string, [string[], string]> = {
  boots: [['Three rows of boots stand in front of the door, freshly greased. You count one row. Fifty pairs. The other two are just as long.', 'Somebody has taken care that they all point outwards.'], 'Three rows of boots, and fifty pairs in each.'],
  ladders: [['Long ladders, for climbing a wall. There is a hand of snow on every rung. Nobody has touched them for weeks.'], 'Nobody has moved the ladders.'],
  board: [['The watch board. \u201cFirst watch: until the first bell. Second watch: until the second bell.\u201d', 'The line for the third watch has been rubbed out, and no names have been written there.'], 'The second watch ends at the second bell.'],
  bell0: [['Two horses, and neither of them has a saddle. Nobody is going to ride tonight.', 'A small brass bell hangs on a nail beside them, the kind that a ferry has. \u201cKeltas\u201d is scratched into the rim. Its rope has not worn through. It has been cut.'], 'The bell of the Hirubi ferry hangs in the soldiers\u2019 stable.'] };
export async function note({ L, tell }: Stage, id: string) { const [t, fx] = NOTE[id], was = L.flags[id]; L.flags[id] = 1; for (const [i, q] of t.entries()) await tell('', q, !was && i === t.length - 1 ? fx : undefined); }
export async function overheard({ L, tell }: Stage) {
  const f = L.flags; if (f.heard) return tell(V, 'And somebody bring me another cup of that wine, before the goose is finished.'); await tell('', 'You kneel down behind the barrels, as if a shirt had fallen out. Two men are bent over a map.');
  await tell(G, 'When, captain?'); await tell(V, 'Not while they are still walking about with their little lanterns. You do not shoot at a hare that is looking at you. When the second watch comes in, we go.'); await tell(G, 'And the bridge?'); await tell(V, 'Send somebody to oil the hinges of the bridge gate. He should do it loudly, and swear a little. I want all of them down there to look at that gate.');
  await tell(G, 'The commander has not sealed the order.'); await tell(V, 'He never says yes. But he never says no, either. I have lived very well on that for three winters.', 'The captain wants the lower town to watch the bridge. He leaves when the second watch comes in.'); f.heard = 1;
}
export async function terrace({ L, tell }: Stage, c: Citadel) { L.flags.hill = 2; await tell('', 'There are no guards up here. A man is standing at the wall, and looking down at the town. He does not turn round.'); await tell('A man at the wall', 'You can put it down beside the line. Thank you.'); c.empty = true; }
export async function kazimir({ L, tell, ask, later }: Stage, c: Citadel) {
  const f = L.flags; await tell(Z, 'Is she well? The one who washes.'); await tell(S, 'She is tired.'); await tell(Z, 'Yes. Of course. She folds the sleeves inwards. I knew somebody who... Most people fold them behind.'); await tell(Z, 'I have never asked. After eight years of clean shirts, one cannot suddenly begin to ask.');
  await tell('', 'He turns round. He looks at the empty basket, and then at the bag on your shoulder.'); await tell(Z, 'That is a courier\u2019s bag.'); await tell(Z, 'There was a letter, in the autumn. To the valley. I paid a man to find a courier, so that I would not have to know who it was. One does it like that, if one is not very brave.'); await tell(S, 'It was me.');
  await tell('', 'He puts one hand on the wall. It is the hand with the ring.'); await tell(Z, 'And did you...');
  if (f.letter === 1) { await tell(S, 'I left it at the stone.'); await tell(Z, 'Then it is there. Good. That is... Thank you.'); } else if (f.letter === 3) { await tell(S, 'I burned it.'); await tell(Z, 'Ah. How long did it take?'); await tell(S, 'Long. It is good paper.'); await tell(Z, 'Yes. I always buy the good paper.'); } else { await tell(S, 'I read it.'); await tell(Z, 'All of it? Then you know about the wheat.'); await tell(S, 'It was a good year.'); await tell(Z, 'It was not, really. I only wanted to have something to tell.'); }
  await tell(S, 'There is nobody under that stone. The box is empty.'); await tell(Z, 'I carried it up there myself. I know how light it was. I told myself that a child is light.'); await tell(Z, 'I could have opened it. I had the lid in my hands. I thought, as long as I do not look...');
  if (f.birds) {
    await tell(S, 'There was a river stone in it. It was wrapped in a child\u2019s blanket, with a red border, and a row of small birds.'); await tell(Z, 'Birds. Yes. She sewed them at night. She never had enough red, so the last one has...'); await tell(S, 'The last one has no feet.'); await tell('', 'You did not see that on the blanket. You have known it since you were small. It is on the inside of your scarf.');
    if (await ask('', 'He is waiting for you to go on.', ['Open the scarf, only as far as the birds.', 'Say nothing more about it.'])) { f.shown = 2; await tell(S, 'The blanket was old. One sees what one expects to see.'); await tell(Z, 'Yes. I have done that too. For nineteen years.'); }
    else { f.shown = 1; await tell('', 'You turn the edge outwards. It is only a hand wide. He does not touch it. He holds his own hand still with the other one.'); await tell(Z, 'That is... I believe that it is quite a common pattern.'); await tell(S, 'That is what I told my friend.'); await tell(Z, 'And did he believe you?'); await tell(S, 'No.'); await tell('', 'He nods several times. There is one question that would end this, and each of you waits for the other to ask it.'); }
  }
  await tell('', 'He looks at you, a little too long. Then at your scarf. Then, very quickly, back at the town.'); await tell(Z, await ask(Z, 'How old are you?', ['Nineteen.', 'Old enough to be paid.']) ? 'Yes. Forgive me. It was eleven zor, I believe. I had told them to give you twenty.' : 'That was a hard winter. I am glad that somebody came out of it.');
  await tell(Z, 'There is a paper on that table. My family wants the lower town back. All that it needs is my seal, and I have not sealed it.'); await tell(Z, 'I said yes once in my life. To a girl, in a garden. She paid for it, and somebody very small paid for it, and I got a city. Since then I find it difficult. Both of the words.'); await tell(S, 'Then your men will stay up here tonight.'); await tell(Z, 'I have not sealed it.');
  await tell(Z, await ask(Z, 'That is all that I can say.', ['Then say no. Out loud.', 'Does your captain know that?']) ? 'Captain Kardas listens very carefully to everything that I have not said.' : 'One would think that it is easy. It is one word. I have had it ready since the autumn.', 'The order to attack has not been sealed.');
  await tell(Z, 'Would you carry something for me? Not a letter. I would only write it five times. Tell whoever speaks for them that I would like to... that somebody should talk. On the bridge, tomorrow, at noon.'); await tell(Z, await ask(Z, 'Would you do that?', ['I will tell them.', 'That is twenty zor.']) ? 'Yes. Yes, of course. Please.' : 'Thank you. If they laugh, you do not have to tell me.');
  await tell(Z, 'I will go inside. The line is over there. I have always liked to look at it, in the evening. I do not know why.', 'Izen will carry Aritz\u2019s wish to talk down to the lower town.'); f.kaz = 1; f.noon = 1; later(() => { c.objs = c.objs.filter(o => o.n !== 'kaz'); c.looks = c.looks.filter(s => s.id !== 'kaz'); });
}
export async function hung({ L, tell }: Stage, q: Line) { const f = L.flags; f.hn = q.n; f.hw = q.where === 'ice' ? 1 : q.where === 'street' ? 2 : 3; f.hb = q.bells; f.hung = !q.down ? 3 : q.n === PLAN.n && q.where === PLAN.where && q.bells === PLAN.bells ? 1 : 2; await tell('', 'The wind takes hold of the sleeves. From down there it must look like people waving.'); await tell('', 'Far below, beside the river, somebody lifts a lantern and lowers it again. Twice. She has read it.'); await tell(S, 'Now down, before somebody counts the shirts.'); }

// ---- on the ice
export async function tide({ L, tell }: Stage, c: City) {
  const f = L.flags, right = f.hung === 1; await tell('', 'The second bell. The river lies there white and empty.'); c.ghosts(true); await tell('', 'Then the snow under the bridge begins to move. A hundred and fifty pieces of it stand up, and come towards the quay without a sound.');
  if (right) {
    c.town(true); await tell('', 'And the whole lower town lights its lanterns.'); await tell('', 'They have been standing behind the boats, all of them. Nobody has brought a stick. Everybody has brought a lantern, and some have brought drums.');
    await tell(V, 'Clear the ice! By order of the commander!'); await tell('Milda', 'It is Lantern Night. We are taking a walk on our own river. Where is your lantern?'); await tell('Ieva', 'Jokas? You are the third from the left. You still stand like that.'); c.shed(); await tell('', 'One of the white shapes takes off its cloak. Then the one beside it does the same, and then five more.');
    await tell(V, 'Who told them? Who...'); await tell('', 'He looks up at the terrace. The washing is still hanging there, in the light of the moon.');
  } else if (f.hung === 2) {
    await tell('', f.hw === 2 ? 'And nobody is there. The whole lower town is standing at the barricade, with lanterns, and watching the street.' : f.hw === 3 ? 'And nobody is there. The whole lower town is standing at the bridge gate, with lanterns, and listening to somebody swear at a hinge.' : f.hb === 1 ? 'And hardly anybody is there. They stood on the ice at the first bell, with their lanterns, and nobody came. Then they went home to get warm.' : f.hb === 3 ? 'And hardly anybody is there. Dana has told them to come at the third bell. They are still looking for their boots.' : `And there are too few people. Dana has asked for enough to stop ${f.hn === 1 ? 'fifty' : 'a hundred'} men.`);
    c.town(false); await tell('Simas', 'Stop! I know you. I know all of you. These are my people too, both of... all of you are.'); c.fall(); f.stefan = 1; await tell('', 'He is still saying it when the shaft of a spear knocks him down.'); await tell(V, 'Forward. First the wash-house, then the bakery.');
  } else {
    await tell('', 'And nobody is there. You have told them that nobody would come.'); await tell('', 'Only Dana is standing on the quay, with a wooden paddle in her hand. The eleven sick people are asleep behind her.'); await tell(M, 'You hung out that they would stay.'); await tell(S, 'He said that he had not sealed it.'); await tell(M, 'And you took that for a no. Yes. I know how that happens.'); await tell(V, 'One washerwoman. Forward.');
  }
  await tell('', 'Then the ice speaks. It is a low sound, as long as the river, and everybody hears it with their feet.'); c.hurry(); await tell(T, 'Izen. Come off the ice. That is not the cold.'); await tell('', 'Something is knocking. It knocks from below, slowly, like somebody who has been waiting at a door for forty-four days.'); await tell(M, 'Forty-four days. That is when the ferry went down... when the ferry left. Keltas?');
}
