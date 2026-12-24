import { Human, Unburied, SAVA, TUR, FOE, LOOK, track, Rig, Key } from '../src/rig'; import { cast } from '../src/assets';
(async () => { const K = await cast(2), cv = document.querySelector('canvas')!, c = cv.getContext('2d')!; cv.width = 2000; cv.height = 1500; c.fillStyle = '#d9925a'; c.fillRect(0, 0, 2000, 1500);
  const put = (r: Rig, keys: Key[], u: number, x: number, y: number, s: number) => { const p = track(keys, u); for (let i = 0; i < 40; i++) { const a = r.anchor(p); r.chains.forEach((k, j) => k.step(a[j][0], a[j][1], 1 / 20, 0)); } c.save(); c.translate(x, y); c.scale(s, s); r.draw(c, p, 0); c.restore(); };
  const s = () => new Human(LOOK.sava, K.sava, K.antler), t = () => new Human(LOOK.tur, K.tur), f = () => new Unburied(K.skull, K.jaw, K.claw);
  ([['idle', 0], ['thrust', 1], ['thrust', 2], ['sweep', 1], ['sweep', 1.5], ['sweep', 2], ['horns', 1.6]] as const).forEach(([a, u], i) => put(s(), SAVA[a], u, 150 + i * 275, 370, .95));
  ([['horns', 2], ['parry', 1], ['dodge', .8], ['hit', .3], ['down', 0], ['run', 0], ['run', 1]] as const).forEach(([a, u], i) => put(s(), SAVA[a], u, 150 + i * 275, 700, .95));
  ([['idle', 0], ['chop', 1], ['chop', 1.5], ['chop', 2], ['parry', 1], ['hit', .3], ['down', 0]] as const).forEach(([a, u], i) => put(t(), TUR[a], u, 150 + i * 275, 1040, .95));
  ([['idle', 0], ['claw', 1], ['claw', 2], ['sweep', 1], ['sweep', 2], ['gore', 1], ['gore', 2], ['roar', 1]] as const).forEach(([a, u], i) => put(f(), FOE[a], u, 150 + i * 245, 1470, .62)); document.title = 'ok'; })();
