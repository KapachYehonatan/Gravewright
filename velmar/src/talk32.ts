// "One Whistle Too Many". A side quest in the marsh, once the whole of Hirubi has fled to Urgau.
// 1 Before: the flight (fled). It closes when Izen goes up to the pass and never comes back this way. Nothing later needs it. One has to know the post with the names, and that the voice only has old words: the marsh quest has shown both.
// 2 Story: nobody in the marsh calls a name after dark, so every family whistles its own people home. Tonight there is one whistle that nobody answers. It belongs to Nojus, the ninth name on the post, whom everybody believes drowned. He is Mykol's younger brother.
//   Endings: Mykol whistles him home himself / Nojus leaves, and Mykol knows that he is alive / Izen says that it was an echo.
// 3 Explained by Old Pranas: why one whistles, and that the end shows who it is: up for the first-born, down for everybody after them. Whistles are heard and drawn at the same time, so nobody needs a good ear.
// 4 Gain: a riddle for the ear, and an answer that nobody has ever sung to Izen: it has to be worked out. And Mykol, who wanted to burn the reeds, seen from the other side.
//
// What they say                                     -> what shows it                                   -> what is true
//   Mykol: "That is the wind in the eel traps"       -> it comes back, exactly the same, three times    -> he knows it better than his own name
//   The post: Nojus answered the voice, and drowned  -> his own sign is cut beside his name, end down   -> it is the whistle out there. An echo has only what was shouted here, and nobody has whistled that for six years
//   Nojus: "I only wanted to hear whether it still works" -> a soldier's belt under a reed-cutter's coat -> he took service with the lords, showed them the way through the water, and was ashamed when they burned Lower Urgau
// one 1 asked by Pranas / 2 knows whose it is / 3 out on the last plank / 4 over. w32_<who> heard. miss32 wrong answers in the mist. oend 1 home / 2 gone, Mykol knows / 3 echo
import type { Stage } from './talk';
type F = Record<string, number>; const S = 'Izen', T = 'Bidaro', R = 'Jurate', M = 'Mykol', D = 'Daiva', H = 'Old Pranas', N = 'Nojus', J = 'Gile';
/** Four notes: 0 low, 1 middle, 2 high. */ export type Tune = [number, number, number, number];
/** Plays a whistle, and draws it. */ export type Whistle = (t: Tune, whose: string) => Promise<void>;
export const TUNES: Record<string, { name: string; t: Tune }> = { radka: { name: 'Jurate', t: [0, 1, 2, 2] }, dorota: { name: 'Daiva', t: [2, 0, 2, 0] }, havlik: { name: 'Old Pranas', t: [1, 1, 2, 0] }, tally: { name: 'On the post', t: [0, 2, 1, 0] } };
const LOST = TUNES.tally.t, HOME: Tune = [0, 2, 1, 2]; const same = (a: Tune, b: Tune) => a.every((n, i) => n === b[i]);
export const oneOpen = (f: F) => !!f.fled && !f.one;
export async function begin32(s: Stage, pipe: Whistle) {
  const { tell, ask, L } = s;
  await tell(H, 'Psst. Can you count, courier? Then sit down here and count with me. It is getting dark. They are beginning.'); await pipe(TUNES.havlik.t, 'Old Pranas'); await tell(H, 'That was me. That means: Pranas is at home, you can all stop looking.');
  await tell(S, 'You whistle for each other?'); await tell(H, 'Nobody shouts a name out here after dark, on account of the voice. So every house has its own whistle. You whistle, and whoever belongs to you whistles it back.');
  await tell(H, 'And the end tells you who it is. The first-born go up at the end. Everybody who came after them goes down. My sister used to go up. I go down. I have grey hair, and I am still the little one.');
  await tell('', 'One after another they come across the water, and every one of them gets an answer. Then it is quiet. And then there is one more.'); await pipe(LOST, 'Out in the mist');
  await tell(H, 'There! That is one too many. I have heard it for three evenings now. Nobody answers it, and everybody acts as if they had soup in their ears.'); await ask(H, 'Somebody is standing out there who wants to come home. Whose is it?', ['I will find out.', 'Is it the voice again?']);
  await tell(H, 'The voice only ever has what somebody has shouted already. And I have not heard this one for six years. Go and listen to them all. And look at the post, where the names are.'); L.flags.one = 1; L.flags.w32_havlik = 1;
}
/** While Izen is looking for the house. */
export const ASK32: Record<string, (s: Stage, pipe: Whistle) => Promise<void>> = {
  async radka({ tell, L }, pipe) { await tell(R, 'Mine? It is no secret. That is the point of it.'); await pipe(TUNES.radka.t, 'Jurate'); await tell(R, 'Like a heron getting up out of the reeds. I am the eldest, so it stays up there.'); await tell(R, 'And the one out there is nobody\u2019s. I have to find beds for four hundred people. I cannot have heard anything as well.'); L.flags.w32_radka = 1; },
  async dorota({ tell, L }, pipe) { await pipe(TUNES.dorota.t, 'Daiva'); await tell(D, 'High, low, high, low. A frog, Smilte says. I have a brother in Lazda, he is older. His frog jumps up at the end.'); await tell(D, 'I have heard the other one. Do not ask me. Ask somebody whose hands have begun to shake.'); L.flags.w32_dorota = 1; },
  async matous({ tell, L }) { await tell(M, 'That is the wind. It gets into the eel traps.'); await tell(S, 'Three evenings running, with the same four notes?'); await tell(M, 'It is a very regular wind.'); await tell('', 'He is stacking wood that was stacked already. A log slips out of his hands, and then another one.'); await tell(S, 'And what does your own house whistle?'); await tell(M, 'Nothing. For whom should I whistle? I am the only one left of it.'); L.flags.w32_matous = 1; },
  async tally({ tell, L }, pipe) { await tell('', 'The eleven names on the back of the post. Beside every name there are four small notches, some high, some low. You had taken them for decoration.'); await tell('', 'The ninth is called Nojus. You run your thumb along his notches, and whistle what they say.'); await pipe(LOST, 'On the post'); await tell('', 'It is quiet in Urgau for a moment. Behind you somebody drops a log.', 'Izen will remember: the ninth on the post is Nojus, and the whistle in the mist is his.'); L.flags.w32_tally = 1; },
  async jitka({ tell }) { await tell(J, 'Whistles! I had wool in my ears for forty-five winters. Do not ask me, I have only just begun to listen.'); await tell(J, 'But I can tell you one thing. If something calls you for so long, then it is not angry.'); },
  async vit({ tell }) { await tell('Vidas', 'I have counted everybody. Twice. We are one too few, for six years now, and one too many, for three days. That comes out even.'); }
};
/** Whoever has seen the post and listened to Pranas can say whose it is. Mykol does not want to know. */
export async function tell32(s: Stage): Promise<boolean> {
  const { tell, ask, L } = s, k = await ask(M, 'What are you still standing there for?', ['It is Nojus. Your brother is out there.', 'It is the voice. It is imitating him.', 'Nothing. I am going.']); if (k === 2) return false;
  if (k === 1) { await tell(M, 'The voice only has what was shouted here. Nobody has whistled that since he went. I would have heard it. I listen every evening.'); await tell('', 'He has said more than he wanted to.'); }
  await tell(M, 'My brother answered that thing, six years ago, in the fog. We found his cap. I cut his name into the post myself.'); await tell(S, 'You found a cap.'); await tell(M, L.flags.blat === 3 ? 'I burned every reed between here and Lazda for him. And you tell me that he is standing out there, in the ashes.' : 'I was going to burn every reed between here and Lazda for him. And you tell me that he is standing in them.');
  await tell(M, 'No. I will not go. If I go, and it is only the wind, then he will have died a second time.'); await tell('', 'So you go. Behind the last hut a plank leads out into the mist.', 'Go to the end of the path, in the east.'); L.flags.one = 2; return true;
}
export async function plank32({ tell, L }: Stage, pipe: Whistle) {
  await tell('', 'The planks end here. Bidaro has stayed ten steps behind you.'); await pipe(LOST, 'Out in the mist'); await tell('', `It is quite close now. A shadow, ${L.flags.blat === 3 ? 'where the reeds used to be' : 'between the reeds'}. When you lift your foot, it takes a step back.`);
  await tell(T, 'He is not waiting for you. He is waiting for a whistle.'); await tell(T, 'Not for his own. He knows that one. For the one that used to answer him.', L.flags.w32_havlik ? 'Whistle what his elder brother would whistle.' : undefined); L.flags.one = 3;
}
/** What the shadow does with the answer. True when it comes closer. */
export async function reply32({ tell, L }: Stage, t: Tune): Promise<boolean> {
  const f = L.flags; if (same(t, HOME)) { await tell('', 'The shadow stands still. Then it whistles once more, very fast, and the last note breaks. Somebody comes running through the water.'); return true; }
  const n = f.miss32 = (f.miss32 ?? 0) + 1; await tell('', same(t, LOST) ? 'The same four notes come back. Then nothing. That was his own whistle. Nobody can come home to himself.' : Object.values(TUNES).some(q => same(t, q.t)) ? 'It is quiet. That whistle belongs to somebody else\u2019s house. The shadow goes two steps further away.' : 'It is quiet. The shadow does not know that one. It goes two steps further away.');
  await tell(T, n === 1 ? 'A house has one whistle. Only the end is different, said the old man.' : n === 2 ? 'Mykol is the elder one. So how does his end?' : 'Take the one from the post. Leave the first three as they are, and let the last one go up.'); return false;
}
export async function meet32({ tell, ask, L }: Stage): Promise<number> {
  const f = L.flags; await tell('', 'It is a man of about thirty, wet up to his chest. He is looking past you, at the planks.'); await tell(N, 'Where is he?'); await tell(S, 'I am only the courier. Mykol did not dare to come.'); await tell(N, 'No. Of course not. He thinks that I am dead. That is better.');
  await tell('', 'Under his reed-cutter\u2019s coat there is a broad belt with a stag on the buckle.'); await tell(S, 'You did not drown.'); await tell(N, 'I followed the voice, and came out on the other side, on the dam. There were riders. They had bread. They asked whether I could row, and I said yes.');
  await tell(N, 'I wanted to stay for one summer, and come home with money. It turned into six. And this spring they burned Lower Urgau. I was not there. But I had shown them the way through the water.'); await tell(N, 'How does one come home after that? I threw my spear away three days ago. Since then I have been standing here, and I whistle, and I hope that nobody hears it.');
  const k = await ask(N, 'What would you do?', ['Stay here. I will fetch him.', 'Go on. But he has to know that you are alive.', 'Go on. I will say that it was an echo.']); f.oend = k + 1;
  if (k === 0) { await tell(N, 'And if he does not come?'); await tell(S, 'He dropped three logs when he heard you.'); }
  if (k === 1) { await tell(N, 'Yes. Tell him that. And tell him that I am sorry about the dam. I am going to Lazda. They need rowers there, and nobody asks.'); await tell('', 'He gives you his belt. It is heavy. By the time you have rolled it up, there is only mist.'); }
  if (k === 2) { await tell(N, 'That is kind.'); await tell('', 'He says it in the way in which one thanks somebody for a stone. Then he goes, and he does not whistle any more.'); }
  return k;
}
/** Mykol, on the last plank or beside his wood. */
export async function home32({ tell, L }: Stage, pipe: Whistle) {
  const f = L.flags; if (f.oend === 1) {
    await tell('', 'Mykol has come as far as the last plank. He is holding a log in his hand, and does not know why.'); await tell(M, 'I have not done it for six years. I do not know whether I still can.'); await pipe(HOME, 'Mykol');
    await pipe(LOST, 'Nojus'); await tell('', 'They stand in front of each other. Mykol looks at the coat, and at the belt under it, for a very long time.'); await tell(N, 'I showed them the way, Mykol. Through the water. That was me.'); await tell(M, (f.blat === 3 ? 'And I burned the reeds, with you standing out there.' : 'And I wanted to burn the reeds, with you in them.'));
    await tell(M, 'You are thin. Come in, the soup is on the table.'); await tell('', 'That is what one says here. It is the only sentence for it that they have.', 'Next morning there are ten names on the post.');
  } else if (f.oend === 2) { await tell('', 'You put the belt on the pile of wood. Mykol looks at the stag on the buckle.'); await tell(M, 'So that is where he was.'); await tell(S, 'He is going to Lazda. He is sorry about the dam.'); await tell(M, 'He was always sorry afterwards. Even when he was five.'); await tell('', 'He picks up the belt, walks to the edge of the water, and stops. Then he puts two fingers to his mouth.'); await pipe(HOME, 'Mykol'); await tell('', 'Far away, on the way to Lazda, something answers. Or it is the wind.', 'From now on Mykol whistles every evening.'); }
  else { await tell(S, 'It was an echo.'); await tell(M, 'I told you so. The wind, and the eel traps.'); await tell('', 'He nods several times. Then he goes on stacking wood. This evening it is quiet, and he looks up all the same.'); }
  f.one = 4;
}
export const AFTER32: Record<string, (f: F) => string[]> = {
  matous: f => f.oend === 1 ? ['He eats like three people. I have told him that he can work it off. He knows for how long. I know it too. We have not said it yet.'] : f.oend === 2 ? ['He answered yesterday. Lazda is a long way off, but at night the water carries.'] : ['It is quiet now. It is good that it is quiet. Is it not?'],
  havlik: f => f.oend === 1 ? ['Now it comes out even. One whistle, one answer. I can go to sleep.'] : f.oend === 2 ? ['Now it is Mykol who has one too many. But that is a better sort of too many.'] : ['It has stopped. An echo, you say. I have lived here all my life, and I have never heard of an echo that gives up.'] };
