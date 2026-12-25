// The night in Lhotka. Ten dead men come up the road from the ford and count. They were eleven.
// n20 1 the night has begun; v20_<who> visited at night (anna, ludmila, alois are what Sava can answer with; rosa, turl colour it)
// roll 1 broken by force / 2 they lay down; vgo what Vojta does 1 goes home to Rosalie / 2 stays with Anna / 3 will speak at the great house when Sava sends for him; after20 1
// How many are on their feet when it begins: ten, less one for every letter that came to the right door whole (five of the six writers are dead), and one more if the list says "fallen" behind Vojta.
//
// What they ask              what is true                                              where Sava hears it at night            what sounds right and is not enough
//   where is the eleventh?   Vojta carried Tobias to the bank, and then ran            the barn: Vojta and Old Anna            "He is alive" (then why does he not answer?)
//   nobody answers us        all six letters were read aloud in the village today      Ludmila at the hives, telling the bees  "They lay in the river" (they know: they lay beside them)
//   who counts, when we stop Alois reads their names every evening from his slate      the school                              "Nobody has to" (then they are only a field)
import type { Stage } from './talk'; import type { Truth, Ask } from './truths';
type F = Record<string, number>; const S = 'Sava', T = 'Tur', LU = 'Ludmila', RO = 'Rosalie', AN = 'Old Anna', AL = 'Alois', VO = 'Vojta';
export const rows = (f: F) => { const burnt = ['bees', 'roof', 'pear', 'mit', 'jug'].filter(k => f['b19_' + k]).length; return Math.min(10, 10 - Math.max(0, 5 - burnt - (f.w19 ?? 0)) + (f.list19 === 1 ? 1 : 0)); };
export const MISSING: Ask[] = [
  { ask: 'Ten. Where is the eleventh?', key: 'bank', answer: 'To the bank? Then he did not leave us.', say: 'He carried Tobias to the bank.', half: ['He is alive.', 'Alive? Then why does he not answer?'], wrong: ['He is dead, like all of you.', 'He ran away before the ford.'] },
  { ask: 'We have written. Nobody answers.', key: 'aloud', answer: 'Aloud? Even the one with the jugs?', say: 'Your letters were read aloud today.', half: ['The letters lay in the river.', 'We know. We were lying beside them.'], wrong: ['The post has not come yet.', 'Nobody has written anything.'] },
  { ask: 'Who counts us, when we stop?', key: 'slate', answer: 'By our names. Then we can lie down.', say: 'Alois. By your names, every evening.', half: ['Nobody has to count any more.', 'Then we are only a field.'], wrong: ['The great house has the list.', 'Vojta must do it now.'] }];
export const answers = (f: F): Truth[] => [
  ...(f.v20_anna ? [{ id: 'bank', note: 'Vojta carried Tobias out of the water on his back. When he reached the bank, Tobias was dead.' }] : []),
  ...(f.v20_ludmila ? [{ id: 'aloud', note: 'Ludmila has heard all the letters today, some of them through the wall. She has told her bees everything, word for word.' }] : []),
  ...(f.v20_alois ? [{ id: 'slate', note: 'Alois has written ten names on his slate. He wants to read them out every evening, so that somebody does it properly.' }] : [])] as Truth[];
/** Out of the inn, into the dark. */
export async function out20({ tell, L }: Stage) {
  L.flags.n20 = 1; await tell(T, 'They come no closer than the last house. They stand on the road and begin again.'); await tell(S, 'How long has this been going on?'); await tell(T, 'Ask somebody who is still awake. I can see three lights. At the hives, at the school, and down at the barn.'); await tell('', 'The road to the ford lies in the west, where the snow has melted least. Nobody has bolted that end of the village. Perhaps one cannot.');
}
export const NIGHT: Record<string, (s: Stage) => Promise<void>> = {
  async ludmila({ tell, L }) {
    if (L.flags.v20_ludmila) return tell(LU, 'Speak low. They have only just gone quiet.'); await tell('', 'Ludmila has laid her own blanket over the hives. She is sitting on the ground and speaking to them.');
    await tell(LU, '\u2026and Dora read hers at the fence, so loudly that the geese ran away. And \u0160imon read his on the roof. And Hynek has shown everybody the picture with the jugs. There. Now you know it all.'); await tell(S, 'You have told them every letter?');
    await tell(LU, 'Every one. All six have been read aloud today. The walls are thin here, and I am not ashamed of my ears. When something has been told aloud, it is true, and one can sleep.'); await tell(LU, 'Out there they do not know that. They are still waiting for the post.'); L.flags.v20_ludmila = 1;
  },
  async alois({ tell, L }) {
    if (L.flags.v20_alois) return tell(AL, 'Ten names. I have never kept a shorter register, or one that weighed more.'); await tell('', 'The big slate leans against the school wall. Everything that was on it has been wiped off. Now there are ten names on it, in a very careful hand.');
    await tell(AL, 'I have heard them every evening since autumn. They count like boys who are afraid of leaving one behind in the wood. I taught them that. On every walk: count, and count again.'); await tell(AL, 'But one does not call a boy \u201cseven\u201d. So I shall stand here every evening and read them out. By their names. Then nobody else has to do it.');
    await tell(S, 'There are only ten.'); await tell(AL, L.flags.list19 === 1 ? 'You wrote \u201cfallen\u201d behind the eleventh. I have left him off here all the same. They will notice, I am afraid. They could always do sums.' : 'The eleventh can read his name for himself. He only has to come here.'); L.flags.v20_alois = 1;
  },
  async vojta({ tell, ask, L }) {
    const f = L.flags; if (f.v20_anna) return tell(VO, 'Seven. Eight. Now comes Tobias. He always said \u201cnine\u201d as if it were a joke.'); await tell('', 'Vojta is sitting against the wall of the barn with both hands over his ears. Old Anna is sitting beside him, and is holding one of the hands away.');
    await tell(AN, 'Listen to it, boy. It is only counting.'); await tell(VO, 'They are waiting for me. I was the last one, always. One, two, and so on, and then I had to shout \u201celeven\u201d from the back, because my legs are so short.');
    const n = await ask(VO, 'They think that I ran away.', ['Did you?', 'What happened at the ford?']); if (!n) await tell(VO, 'Afterwards. Yes. Not before.'); await tell(VO, 'Tobias could not swim. I had him on my back, all the way across, and I talked to him about the horse. At the bank I put him down, and he was dead. I do not know since when.'); await tell(VO, 'Then I walked. I did not decide it. My feet did not stop.');
    await tell(AN, 'You brought him out of the water. That is the only thing that I wanted to know, and it has taken you ten weeks.'); await tell(VO, 'I cannot go out there.'); await tell(S, 'Then I will tell them.'); f.v20_anna = 1;
  },
  async anna(s) { return NIGHT.vojta(s); },
  async rosa({ tell, L }) { const f = L.flags; await tell('', 'Rosalie\u2019s door stands open by a hand\u2019s breadth. She is sitting behind it with a poker across her knees.'); await tell(RO, f.v20_rosa ? 'Ten. Every night ten. I have never been so glad of a wrong number.' : 'I count with them. Every night. And when they stop at ten, I breathe out, and I am ashamed of it.'); f.v20_rosa = 1; },
  async turl({ tell, L }) { const f = L.flags, k = ['anna', 'ludmila', 'alois'].filter(w => f['v20_' + w]).length; await tell(T, k > 2 ? 'You have something to say to them now. That is more than most people bring to the dead.' : k ? 'One light more is still burning. The dead have time. It is the only thing they have.' : 'I would not go down there with empty hands. They will ask you something. The dead always ask.'); }
};
/** The last house in the west. True when Sava goes. */
export async function ford20({ tell, ask, L }: Stage): Promise<boolean> {
  const f = L.flags, k = answers(f).length, n = rows(f); await tell('', 'Out on the road something is standing that is much too wide for one man. \u201c\u2026eight. Nine. Ten.\u201d And nothing. And again: \u201cOne.\u201d');
  if (n < 8) await tell(T, 'Some of them are lying down already. Look. The ones whose letters have arrived whole.'); else await tell(T, 'They are all on their feet. Not every letter arrived the way it was meant to.');
  return (await ask(T, k > 2 ? 'Shall we?' : 'You do not have an answer to everything that they could ask.', ['Go out to them.', 'Not yet.'])) === 0;
}
export async function eleven({ tell, ask, L }: Stage) {
  const f = L.flags, rest = f.roll === 2;
  if (rest) { await tell('', 'They lie in a row beside the road, as one lies in a barn on a march: close together, with their boots to the outside. Only at the end is there room.'); await tell('', 'Somebody has come out of the village without a coat. He stops where the row ends. He says it so quietly that one could miss it.'); await tell(VO, 'Eleven.'); await tell('', 'It is the first night since autumn on which nobody begins again from the front.'); }
  else { await tell('', 'The blanket is lying on the road. There is nothing under it. Ten pairs of boots are standing around it, and none of them is pointing the same way.'); await tell('', 'Somebody has come out of the village without a coat. He is too late, and he can see it.'); await tell(VO, 'Eleven.'); await tell('', 'Nobody answers him. He says it once more, louder. Then he begins to put the boots together in pairs.'); }
  await tell(VO, f.list19 === 1 ? 'I am dead now, with a signature. I could go anywhere. I do not know where people go.' : f.list19 === 2 ? 'I am missing. If somebody finds me, that is over. What do I do until then?' : 'There is an empty place behind my name. What do I write into it?');
  f.vgo = 1 + await ask(VO, 'You always know where something belongs.', ['Go home. Rosalie\u2019s door is open.', 'Stay with Anna. She needs a boy.', 'You were at the ford. Somebody up there should hear it from you.']);
  if (f.vgo === 1) { await tell(VO, 'And when they come and count the plates?'); await tell(S, 'Then there are eight doors here, and every one of them is thin.'); await tell('', 'He walks as if the road were ice. Halfway there he begins to run.'); }
  else if (f.vgo === 2) { await tell(VO, 'She has known it all along, you know. She has knitted me mittens that fit ten fingers.'); await tell('', 'He goes back to the barn. On the way he passes Rosalie\u2019s house, and looks at the horse for a long time.'); }
  else { await tell(VO, 'They would hang me before I had finished.'); await tell(S, 'Then I will go first. When I need you, I will send you a letter. A yellow seal.'); await tell(VO, 'I shall come. I have already run away once. It does not help.'); }
}
export async function morning20({ tell, L }: Stage) {
  const f = L.flags; await tell('', f.roll === 2 ? 'In the morning ten long patches beside the road are green, and full of snowdrops. The rest of the village is white again.' : 'In the morning Alois has carried the boots into the school. They stand under the benches, in the places where the boys used to sit.');
  await tell(AL, 'A cart from the great house comes through here at every new moon. It fetches Ludmila\u2019s candles. Three hundred little ones, for a chapel in which nobody is ever married or buried.'); await tell(S, 'What does one need three hundred candles for?'); await tell(AL, 'I taught sums. One candle for each, I should think. The question is: for each what?');
  await tell(S, 'The road goes on up the hill.', 'This is where the story stops for now. The great houses come next.'); f.after20 = 1; f.after19 = 1;
}
/** On the days after that night. */
export const AFTER: Record<string, (f: F) => string[]> = {
  ludmila: () => ['They slept through. All of them. Do you know what it means when bees sleep through?'], simon: () => ['Dora\u2019s boy held the ladder for me this morning. He holds it wrongly. I did not say anything.'],
  dora: f => [f.roll === 2 ? 'Lud\u011bk is one of the ten. I have picked two of the snowdrops. One for her. Do not say that I said so.' : 'I heard it stop. Not like when somebody falls asleep. Like when somebody shuts a door.'], beta: f => [f.roll === 2 ? 'There is a snowdrop on my windowsill. I do not know who put it there. I do know it, of course.' : 'It was so quiet afterwards. I had got used to it, imagine. To the counting.'],
  rosa: f => [f.vgo === 1 ? 'There are three spoons on the table. If anybody asks, one of them is for a guest.' : f.vgo === 2 ? 'He stood in front of the house last night. I saw his feet. I left the door open, and he did not come in. Not yet.' : 'He says that he will have to go up there one day and say it. I have sewn a pocket for bread into his coat. I would rather have sewn the coat shut.'],
  katka: f => [f.vgo === 1 ? 'The man from the barn eats with us now. \u0160iml likes him. I like him too, but I am not allowed to say why.' : '\u0160iml looked out of the window all night. He says that somebody was there who knows about legs.'],
  hynek: f => [f.roll === 2 ? 'I put eleven jugs out on the wall last night. In the morning ten of them were empty. I do not want to know.' : 'I have taken all the chairs down now. It looks as if everybody were just about to come.'], alois: f => ['I read them out yesterday. Ten names. It takes less time than one thinks, and more.'],
  anna: f => [f.vgo === 1 ? 'He comes by every morning and holds the wool for me. One does not lose somebody just because he lives three houses further on.' : 'He sleeps now. I hear it. He even snores like Tobias, God forgive him.'],
  vojta: f => [f.vgo === 1 ? 'I only come for the nets. And to be scolded. At home nobody dares to yet.' : f.vgo === 2 ? 'I am carving the horse a saddle. I shall put it in front of the door. That is a beginning, is it not?' : 'A yellow seal. I look out for it every morning. I hope that it will not come, and I am ready.'],
  turl: f => [f.roll === 2 ? 'On our side of the mountains nobody would believe it. Soldiers of Velmar, who go to sleep when somebody tells them the truth.' : 'They were tired men with a wrong number. I am not proud of last night.']
};
