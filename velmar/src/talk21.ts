// The job: a hayloft above a post house, before dawn. Everything that the valley needs is shown here first: the antlers, Mother Esku's rules, the letter, and the seven who did not come back.
import type { Stage } from './talk'; import type { Loft } from './loft';
const V = 'Vilte', S = 'Izen';
export async function job({ L, tell: say, ask: put, hide }: Stage, R: Loft) {
  const tell = (w: string, t: string, n?: string) => { R.voice(w); return say(w, t, n); }, ask = (w: string, t: string, o: string[]) => { R.voice(w); return put(w, t, o); };
  await R.file(0); await tell(S, 'Every Sunday, since I was old enough to hold a file. Mother Esku says that it is like cutting your nails.'); hide();
  await R.file(1); await tell(S, 'Nobody has ever been hanged for their nails.');
  await tell('A voice below', 'Courier! Are you awake? I have work, and it is not good work!'); hide(); R.dress(); await new Promise(r => setTimeout(r, 900)); R.climb(); await new Promise(r => setTimeout(r, 1700));
  await tell(V, 'One letter. Eleven tines now, and eleven more when you come back.', 'A tine is a coin of Velmar.'); await tell(S, 'I carry a full bag for two. Who is it for?');
  await tell(V, await ask(V, 'A dead child.', ['The dead do not get letters.', 'Who writes to a dead child?']) ? 'The father. That is all I know. A rider leaves the letter on my table at night, with the money, and he never stays for soup.' : 'This one does. Every autumn, for nineteen years. The father writes them.');
  await tell(V, 'It goes on a grave in the valley of the Odolars, past their bridge. There is no name on the stone. And you must not open it.'); await tell(S, 'Why does nobody else want it?');
  await tell('', 'She looks into the soup.');
  await tell(V, 'For eleven years the father took his letters there himself. Since then he pays for a courier, a new one every autumn.');
  await tell(V, await ask(V, 'That makes seven couriers, and not one of them came back. I still have the other half of the money for all seven.', ['You could have said that first.', 'Then why do you send an eighth?']) ? 'Because he goes on writing. And because every year I think that this one will come back, and tell me that the road was only long.' : 'I am saying it now. I should have said it sooner, and to more of you.'); await tell(V, 'I did not say it to the second one. Her name was Elze. She laughed like a goose, and I let her go.');
  await tell(S, 'Mother Esku brought me up on three rules. Keep the scarf on. File on Sundays. And never take a road that leads to the Odolars.'); await tell(V, 'Did she say why?');
  await tell(S, 'She said that a good courier does not ask. But she coughs all night now, and the healer wants to be paid before the snow.'); await tell('', 'You take the letter. It is heavier than it looks.', 'You carry the letter for the nameless grave.');
  await tell(V, 'Come back for the other half. Please. I am tired of counting it.'); L.flags.job = 1;
}
