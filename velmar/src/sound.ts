// Music and sound. The instruments are real recordings (samples/), and the music is arranged while you play:
// a score is a set of short sections with different instruments, tunes and rests, in an order that never settles.
type Inst = 'harp' | 'cello' | 'viola' | 'flute' | 'spic' | 'drum' | 'big' | 'bell';
/** Where the player is, or whom they are fighting. */
export type Score = 'none' | 'night' | 'road' | 'glade' | 'graves' | 'noon' | 'house' | 'fight' | 'boss' | 'giant' | 'snow' | 'drill' | 'march' | 'heat' | 'blaze' | 'hall' | 'mill' | 'field' | 'vigil' | 'wake' | 'crag' | 'hunt' | 'dawn';
type Note = { t: number; i: Inst; m: number; d: number; v: number; p?: number; drum?: boolean }; type Part = { len: number; notes: Note[] };
let A: BaseAudioContext | null = null, master: GainNode, music: GainNode, sfx: GainNode, verb: ConvolverNode, noiseB: AudioBuffer; let muted = false, quiet = false;
const bank = new Map<Inst, { m: number; b: AudioBuffer; at: number }[]>(); let loading = false;
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12), rnd = Math.random, some = <T,>(a: readonly T[]) => a[Math.floor(rnd() * a.length)];

function wire(a: BaseAudioContext) {
  A = a; master = a.createGain(); master.gain.value = muted ? 0 : .85; const comp = a.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; master.connect(comp).connect(a.destination);
  music = a.createGain(); music.gain.value = quiet ? 0 : 1.05; sfx = a.createGain(); sfx.gain.value = .9; /* a phone cannot play the lowest notes, and they would only drown the rest */ const floor = a.createBiquadFilter(); floor.type = 'highpass'; floor.frequency.value = 95; music.connect(floor).connect(master); sfx.connect(master);
  /* a wooden hall: the echo loses its brightness as it fades */ const ir = a.createBuffer(2, a.sampleRate * 2.8, a.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < d.length; i++) { const q = i / d.length, k = .55 - .47 * Math.min(1, q * 2.2); l += k * ((rnd() * 2 - 1) - l); d[i] = l * (1 - q) ** 3; } }
  verb = a.createConvolver(); verb.buffer = ir; const w = a.createGain(); w.gain.value = .5; verb.connect(w).connect(master);
  noiseB = a.createBuffer(1, a.sampleRate * 3, a.sampleRate); const d = noiseB.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .96 + (rnd() * 2 - 1) * .2; d[i] = l; }
}
async function decode() {
  const src = (globalThis as unknown as { SND?: Record<string, string> }).SND; if (!src || loading || !A) return; loading = true;
  await Promise.all(Object.entries(src).map(async ([k, v]) => { const [i, m] = k.split('_'), raw = atob(v), u = new Uint8Array(raw.length); for (let q = 0; q < raw.length; q++) u[q] = raw.charCodeAt(q); try { const b = await A!.decodeAudioData(u.buffer), d = b.getChannelData(0); let at = 0; while (at < d.length && Math.abs(d[at]) < .012) at++; if (!bank.has(i as Inst)) bank.set(i as Inst, []); bank.get(i as Inst)!.push({ m: +m, b, at: Math.max(0, at / b.sampleRate - .004) }); } catch { /* one note fewer */ } }));
  delete (globalThis as unknown as { SND?: unknown }).SND;
}
export function startAudio() {
  if (A) { void (A as AudioContext).resume(); return; } let a: AudioContext; try { a = new AudioContext(); } catch { return; } wire(a);
  const wind = a.createBufferSource(); wind.buffer = noiseB; wind.loop = true; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = .6; const g = a.createGain(); g.gain.value = .2; const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = .07; lg.gain.value = .1; lfo.connect(lg).connect(g.gain); lfo.start(); wind.connect(f).connect(g).connect(master); wind.start();
  /* nothing plays on while the phone is in a pocket */ document.addEventListener('visibilitychange', () => void (document.hidden ? a.suspend() : a.resume())); setInterval(tick, 120);
}
const glide = (g: AudioParam, v: number, k: number) => { if (A) g.setTargetAtTime(v, A.currentTime, k); };
export function setMuted(m: boolean) { muted = m; if (A) glide(master.gain, m ? 0 : .85, .05); }
export function setQuiet(q: boolean) { quiet = q; if (A) glide(music.gain, q ? 0 : 1.05, .2); }

// ---- instruments
const SOFT: Record<Inst, number> = { harp: 4200, cello: 3200, viola: 4600, flute: 5200, spic: 2600, drum: 3200, big: 1600, bell: 4200 }, LOUD: Record<Inst, number> = { harp: 1.75, cello: .62, viola: 1.25, flute: 1.5, spic: .95, drum: 1, big: .72, bell: 1.1 }, WET: Record<Inst, number> = { harp: .5, cello: .45, viola: .55, flute: .7, spic: .25, drum: .3, big: .3, bell: .8 };
type Bus = { out: GainNode; drums: GainNode; via: Map<Inst, AudioNode> };
function bus(to: AudioNode): Bus { const out = A!.createGain(), drums = A!.createGain(); drums.connect(out); out.connect(to); return { out, drums, via: new Map() }; }
/** Each instrument passes through its own soft filter, so nothing in the music is ever sharp. */
function strip(b: Bus, i: Inst) { let n = b.via.get(i); if (!n) { const f = A!.createBiquadFilter(), w = A!.createGain(); f.type = 'lowpass'; f.frequency.value = SOFT[i]; f.Q.value = .3; f.channelCount = 2; w.gain.value = WET[i]; f.connect(i === 'drum' || i === 'big' ? b.drums : b.out); f.connect(w); w.connect(verb); b.via.set(i, f); n = f; } return n; }
function play(b: Bus, { t, i, m, d, v, p = 0 }: Note) {
  v *= LOUD[i] * (i === 'harp' && m < 56 ? .6 : 1);   const set = bank.get(i); if (!set || !A) return; const beat = i === 'drum' || i === 'big', q = beat ? set.find(s => s.m === m) ?? set[0] : set.reduce((x, y) => Math.abs(y.m - m) < Math.abs(x.m - m) ? y : x), s = A.createBufferSource(), g = A.createGain(), rate = beat ? .97 + rnd() * .06 : 2 ** ((m - q.m) / 12), room = (q.b.duration - q.at) / rate, long = i === 'cello' || i === 'viola' || i === 'flute';
  s.buffer = q.b; s.playbackRate.value = rate; if (long) { const up = Math.min(i === 'flute' ? .12 : .55, d * .35), end = Math.min(d, room - .1), off = i === 'flute' ? .25 : .9; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + up); g.gain.setValueAtTime(v, t + Math.max(up, end - off * .4)); g.gain.setTargetAtTime(0, t + Math.max(up, end - off * .4), off / 3); s.start(t, q.at); s.stop(t + Math.min(room, end + off)); } else { g.gain.value = v; s.start(t, q.at); }
  let last: AudioNode = s.connect(g); if (p) { const o = A.createStereoPanner(); o.pan.value = p; last = last.connect(o); } last.connect(strip(b, i));
}

// ---- tunes. A step is half a beat, 0 holds the note before it, and -1 is silence.
/** The lullaby. Milena hums it on the first night, so it belongs to Sava ever after. */
export const LULLABY = [69, 72, 71, 67, 69, 65, 67, 64, 62];
const T: Record<string, number[]> = {
  road: [62, 0, 69, 0, 67, 65, 64, 0, 65, 0, 64, 62, 60, 0, 0, -1, 57, 0, 62, 0, 64, 65, 67, 0, 69, 0, 72, 71, 69, 0, 0, -1, 74, 0, 72, 0, 69, 67, 69, 0, 65, 0, 67, 65, 64, 0, 0, -1, 62, 0, 60, 0, 57, 0, 60, 64, 62, 0, 0, 0, 0, 0, -1, 0],
  hill: [69, 0, 0, 72, 74, 0, 72, 0, 71, 0, 69, 0, 67, 0, 0, -1, 65, 0, 0, 67, 69, 0, 67, 0, 64, 0, 0, 0, 0, -1, 0, 0, 69, 0, 0, 72, 74, 0, 76, 0, 77, 0, 76, 0, 74, 0, 72, 0, 71, 0, 72, 71, 69, 0, 67, 0, 69, 0, 0, 0, 0, 0, -1, 0],
  far: [-1, 0, 0, 0, 74, 0, 0, 0, 72, 0, 69, 0, 0, 0, 0, -1, -1, 0, 67, 0, 69, 0, 0, 0, 65, 0, 64, 0, 0, 0, -1, 0, -1, 0, 0, 0, 65, 0, 67, 0, 69, 0, 0, 0, 72, 0, 0, 0, 71, 0, 67, 0, 69, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0],
  lull: [69, 0, 0, 0, 72, 0, 71, 0, 67, 0, 0, 0, -1, 0, 0, 0, 69, 0, 0, 0, 65, 0, 67, 0, 64, 0, 0, 0, -1, 0, 0, 0, 69, 0, 0, 0, 72, 0, 74, 0, 71, 0, 67, 0, 0, 0, -1, 0, 69, 0, 65, 0, 67, 0, 64, 0, 62, 0, 0, 0, 0, 0, -1, 0],
  iron: [62, 0, 0, 0, 65, 0, 64, 0, 62, 0, 0, 0, 57, 0, 0, 0, 62, 0, 0, 0, 69, 0, 67, 0, 65, 0, 64, 0, 65, 0, 0, 0, 70, 0, 0, 0, 69, 0, 65, 0, 67, 0, 0, 0, 64, 0, 0, 0, 65, 0, 64, 0, 62, 0, 61, 0, 62, 0, 0, 0, 0, 0, -1, 0],
  blood: [74, 0, 0, 0, 0, 0, 72, 0, 70, 0, 0, 0, 69, 0, 0, 0, 67, 0, 0, 0, 70, 0, 69, 0, 65, 0, 0, 0, 0, 0, -1, 0, 74, 0, 0, 0, 77, 0, 76, 0, 74, 0, 0, 0, 70, 0, 0, 0, 69, 0, 67, 0, 65, 0, 64, 0, 62, 0, 0, 0, 0, 0, -1, 0],
  drill: [62, 0, 62, 64, 65, 0, 62, 0, 67, 0, 65, 64, 62, 0, -1, 0, 65, 0, 65, 67, 69, 0, 65, 0, 72, 0, 71, 69, 67, 0, -1, 0, 69, 0, 72, 71, 69, 0, 67, 0, 65, 0, 69, 67, 65, 0, 64, 0, 62, 0, 65, 64, 60, 0, 64, 0, 62, 0, 0, 0, 62, 0, -1, 0] };
/** One chord for each bar of eight steps. */
const CH: Record<string, string[]> = { road: ['D', 'G', 'D', 'F', 'B', 'G', 'D', 'D'], hill: ['D', 'G', 'F', 'C', 'D', 'C', 'G', 'A'], far: ['D', 'A', 'C', 'F', 'B', 'F', 'G', 'D'], lull: ['D', 'G', 'F', 'C', 'D', 'G', 'F', 'D'], iron: ['D', 'D', 'D', 'B', 'G', 'C', 'B', 'D'], blood: ['D', 'B', 'G', 'D', 'D', 'G', 'A', 'D'], drill: ['D', 'D', 'F', 'C', 'F', 'B', 'C', 'D'], low: ['D', 'D', 'B', 'B', 'G', 'G', 'A', 'A'], dread: ['D', 'D', 'E', 'D', 'D', 'D', 'B', 'A'] };
const PC: Record<string, [number, number]> = { D: [2, 3], A: [9, 3], G: [7, 4], C: [0, 4], F: [5, 4], B: [10, 4], E: [3, 4] };
const near = (pc: number, lo: number) => lo + ((pc - lo) % 12 + 12) % 12, root = (c: string, lo: number) => near(PC[c][0], lo), third = (c: string, lo: number) => near(PC[c][0] + PC[c][1], lo), fifth = (c: string, lo: number) => near(PC[c][0] + 7, lo);

/** Collects the notes of one section. Times are in steps of `u` seconds, and no two notes fall exactly together. */
class Sheet {
  notes: Note[] = []; constructor(public u: number, public up = 0) {}
  add(i: Inst, s: number, m: number, d: number, v: number, p = 0) { this.notes.push({ t: Math.max(0, s * this.u + (rnd() - .5) * (i === 'harp' ? .03 : .012)), i, m: i === 'drum' || i === 'big' || i === 'bell' ? m : m + this.up, d: d * this.u, v: v * (.86 + rnd() * .28), p }); return this; }
  /** A tune, played by one instrument. `keep` leaves out some of the passing notes, so that it is never quite the same. */
  tune(k: string, i: Inst, v: number, o = 0, p = 0, keep = 1, from = 0, to = 64, at = 0) { const q = T[k]; for (let s = from; s < to; s++) { if (q[s] <= 0 || (s % 4 && rnd() > keep)) continue; let e = s + 1; while (e < to && (q[e] === 0 || (q[e] > 0 && e % 4 && keep < .5))) e++; this.add(i, at + s - from, q[s] + o, Math.min(e - s, 9), v * (s % 8 ? .88 : 1), p); } return this; }
  /** Long held chords in the low strings. */
  pad(c: string[], v: number, full = true, each = 8) { for (let b = 0; b < c.length;) { let n = 1; while (c[b + n] === c[b] && n < 2) n++; const s = b * each, d = n * each + .8; this.add('cello', s, root(c[b], 38), d, v, -.2); if (full) { this.add('viola', s, fifth(c[b], 53), d, v * .62, .25); this.add('viola', s + .4, third(c[b], 57), d, v * .5, .4); } b += n; } return this; }
  /** Broken chords on the harp, in one of a few shapes. */
  roll(c: string[], v: number, shape: number[], each = 8) { c.forEach((h, b) => shape.forEach((s, k) => { if (s >= 0 && (k < 1 || rnd() < .86)) { const set = [root(h, 38), fifth(h, 45), root(h, 50), third(h, 55), fifth(h, 57), root(h, 62)]; this.add('harp', b * each + k * each / shape.length, set[s], 4, v * (k ? .72 : 1), -.3 + .1 * s); } })); return this; }
  /** Short bowed notes that keep a battle moving. */
  drive(c: string[], v: number, beat: string) { c.forEach((h, b) => [...beat].forEach((q, k) => { if (q === '.') return; const m = q === 'r' ? root(h, 38) : q === 'f' ? fifth(h, 43) : q === 'o' ? root(h, 50) : third(h, 45); this.add('spic', b * 8 + k * 8 / beat.length, m, 1, v * (k ? .75 : 1), k % 2 ? .18 : -.18); })); return this; }
  /** B and b: the great drum. x and o: the frame drum, struck and muted. t: the small one. */
  beat(bars: number, v: number, pat: string[]) { for (let b = 0; b < bars; b++) [...pat[b % pat.length]].forEach((q, k, a) => { const [i, m, w] = ({ B: ['big', 0, 1], b: ['big', 1, .7], x: ['drum', 0, .8], o: ['drum', 1, .5], t: ['drum', 2, .5] } as Record<string, [Inst, number, number]>)[q] ?? []; if (i) this.add(i, b * 8 + k * 8 / a.length, m, 1, v * w, i === 'drum' ? .15 : 0); }); return this; }
  end(steps: number, rest = 0): Part { return { len: steps * this.u + rest, notes: this.notes.sort((a, b) => a.t - b.t) }; }
}
const SHAPES = [[0, 2, 3, 4], [0, -1, 4, 3], [0, 1, 2, 3, 4, 3, 2, 1], [0, -1, -1, 2, 4, -1, 3, -1], [2, 4, 5, 4]], ROOM = () => 3.5 + rnd() * 5.5;
type Make = () => Part;
/** Battles: how fast, how high, which tunes, and which beats. */
const war = (bpm: number, up: number, tunes: string[], low: string[], beats: string[][], drives: string[], v = 1): Make[] => {
  const u = 30 / bpm, c = () => CH[some(low)], sh = () => new Sheet(u, up);
  return [() => sh().drive(c(), .42 * v, some(drives)).beat(8, .75 * v, some(beats)).end(64), () => { const k = some(tunes); return sh().tune(k, 'viola', .5 * v, 0, .2).drive(CH[k], .36 * v, some(drives)).beat(8, .7 * v, some(beats)).end(64); }, () => { const k = some(tunes); return sh().tune(k, 'cello', .55 * v, -12, -.1).pad(CH[k], .2 * v).beat(8, .62 * v, some(beats)).end(64); },
    () => { const k = some(tunes); return sh().tune(k, 'flute', .3 * v, 0, .3, .5).pad(CH[k], .34 * v).beat(8, .5 * v, ['B.......', 'b...b...']).end(64); }, () => { const h = c().slice(0, 4); return sh().pad(h, .4 * v).beat(4, .85 * v, some(beats)).add('bell', 0, 62, 8, .22).end(32); }, () => { const k = some(tunes); return sh().tune(k, 'viola', .46 * v, 0, .3).tune(k, 'cello', .42 * v, -12, -.2).drive(CH[k], .34 * v, some(drives)).beat(8, .8 * v, some(beats)).end(64); }]; };
const SCORES: Record<Exclude<Score, 'none'>, { parts: Make[]; vol: number; fade: number }> = {
  road: { vol: .62, fade: 1.6, parts: [
    () => new Sheet(.3).tune('road', 'harp', .5, 0, .15).roll(CH.road, .26, [0, -1, 1, -1]).pad(CH.road, .13, false).end(64, ROOM()), () => new Sheet(.34).tune('road', 'flute', .3, 0, .2, .7).pad(CH.road, .22).roll(CH.road, .2, SHAPES[3]).end(64, ROOM()), () => new Sheet(.33).tune('hill', 'viola', .36, -12, .2).roll(CH.hill, .3, some(SHAPES)).end(64, ROOM()), () => new Sheet(.36).tune('hill', 'flute', .28, 0, .25).tune('hill', 'cello', .2, -24, -.2, .3).roll(CH.hill, .22, SHAPES[1]).end(64, ROOM()),
    () => new Sheet(.42).tune('far', 'harp', .42, 0, .2).pad(CH.far, .2).end(64, ROOM()), () => new Sheet(.4).pad(CH.far.slice(0, 4), .24).tune('far', 'flute', .22, 0, .4, 1, 0, 32).end(32, 5 + ROOM()), () => new Sheet(.32).tune('road', 'cello', .36, -12, -.1, .6).roll(CH.road, .28, SHAPES[4]).beat(8, .22, ['o...o.o.', 'o...o...']).end(64, ROOM()), () => new Sheet(.3).tune('hill', 'harp', .46, 0, .1).tune('hill', 'viola', .16, -12, .4, .3).roll(CH.hill, .22, SHAPES[0]).beat(8, .2, ['o..o..o.', 'o...o...']).end(64, ROOM())] },
  glade: { vol: .8, fade: 2.4, parts: [() => new Sheet(.48).tune('lull', 'harp', .4, 0, .2).pad(CH.lull, .12, false).end(64, ROOM()), () => new Sheet(.5).tune('lull', 'flute', .24, 0, .3).roll(CH.lull, .2, [5, -1, 4, -1]).end(64, ROOM()), () => new Sheet(.5).pad(CH.far, .2).roll(CH.far, .24, [4, 5]).end(64, ROOM())] },
  graves: { vol: 1.5, fade: 2, parts: [() => new Sheet(.5).pad(CH.dread, .34, false).tune('iron', 'flute', .2, 0, .3, .5, 0, 32, 8).beat(6, .3, ['b.......', '........']).end(64, 3), () => new Sheet(.52).tune('iron', 'cello', .4, -12, -.1).beat(8, .25, ['b.......', '........', '........', '....b...']).end(64, 4), () => new Sheet(.5).pad(CH.dread, .24).add('bell', 4, 62, 8, .16).add('harp', 24, 62, 4, .3).add('harp', 26, 61, 4, .24).add('harp', 28, 57, 4, .26).end(64, 3)] },
  noon: { vol: 1.2, fade: 2.4, parts: [() => { const s = new Sheet(.5); for (let b = 0; b < 8; b++) s.add('viola', b * 8, 74, 9, .2, .3).add('viola', b * 8 + 1, b % 4 > 1 ? 70 : 69, 9, .15, -.3); for (let k = 0; k < 64; k += 4) if (rnd() < .7) s.add('harp', k, some([62, 69, 74]), 4, .2, .4); return s.end(64, 2); }, () => { const s = new Sheet(.52); for (let b = 0; b < 8; b++) s.add('viola', b * 8, 69, 9, .2, .3); return s.tune('drill', 'flute', .17, 0, .4, .3).end(64, 3); }] },
  house: { vol: .9, fade: 1.6, parts: [() => new Sheet(.44).tune('iron', 'viola', .32, 0, .2, .7).pad(CH.iron, .2, false).roll(CH.iron, .2, [0, -1, 3, -1]).end(64, 4), () => new Sheet(.46).tune('lull', 'cello', .36, -12, -.1).roll(CH.lull, .22, SHAPES[1]).end(64, 5), () => new Sheet(.44).pad(CH.low, .26).roll(CH.low, .22, [0, 3, 4, 3]).end(64, 4)] },
  night: { vol: .62, fade: 1.4, parts: [() => new Sheet(.44).tune('lull', 'harp', .34, -12, .2).pad(CH.lull, .15).beat(8, .14, ['b.b.b.b.', 'b.b.bb..']).end(64, 3), () => new Sheet(.46).tune('lull', 'flute', .2, 0, .3).pad(CH.lull, .2, false).end(64, 4), () => new Sheet(.44).roll(CH.low, .26, SHAPES[3]).pad(CH.low, .17).beat(8, .15, ['b.bbb.b.', 'b.b.b.b.']).end(64, 3), () => new Sheet(.44).tune('far', 'viola', .24, -12, .1).roll(CH.far, .2, [0, -1, 4, -1]).beat(8, .12, ['b.b.b.b.']).end(64, 4)] },
  fight: { vol: 1, fade: .5, parts: war(116, 0, ['iron', 'road'], ['iron', 'low'], [['B..x..x.', 'b..x..xo'], ['B.o.x.o.', 'b.o.x.oo'], ['B..b..x.', '..x..x.o']], ['r.rfr.r3', 'r.frr.fo', 'r..rr.f.']) },
  boss: { vol: 1, fade: .4, parts: war(134, 0, ['blood', 'iron'], ['blood', 'dread'], [['B.xBx.xx', 'b.xbx.xo'], ['B..Bx..x', 'B.xoB.xx'], ['BooxBoox', 'Booxbxxx']], ['rrfrorfr', 'r.rorrfo', 'rr3rrrf3'], 1.06) },
  giant: { vol: 1, fade: .6, parts: war(88, -2, ['lull', 'blood'], ['lull', 'dread'], [['B...b...', 'B...b.x.'], ['B.......', 'b.b.B...']], ['r...f...', 'r..rf..r']) }, snow: { vol: 1, fade: .5, parts: war(104, -2, ['blood', 'lull'], ['dread', 'low'], [['B..bB..x', 'B..bB.xx'], ['B.b.B.b.', 'B.b.Bxxx']], ['r.rfr.r3', 'r.rrf.rr']) },
  drill: { vol: .95, fade: .5, parts: war(108, 3, ['drill', 'road'], ['drill', 'road'], [['x.oox.oo', 'x.ooxoxo'], ['x.t.xtt.', 'x.t.xttt']], ['r.f.r.f.', 'r.o.f.o.'], .92) }, march: { vol: 1, fade: .5, parts: war(120, 3, ['drill', 'iron'], ['iron', 'drill'], [['BoxoBoxx', 'boxobxxx'], ['B.xxB.xx', 'B.xxBxtx']], ['rrf.rrf.', 'r.frr.fr']) },
  heat: { vol: .95, fade: .6, parts: war(100, 5, ['hill', 'blood'], ['hill', 'low'], [['t..t..t.', 't..t.tt.'], ['x..t..t.', 't.tt..t.']], ['r..f..o.', '..3..f..'], .9) }, blaze: { vol: 1, fade: .5, parts: war(126, 5, ['blood', 'hill'], ['blood', 'low'], [['B.txt.tx', 'b.txt.tt'], ['BttxBttx', 'bttxbtxx']], ['rrfrorfr', 'r.3fr.3o']) },
  field: { vol: .9, fade: 2.6, parts: [() => new Sheet(.52).tune('lull', 'harp', .34, 0, .2).pad(CH.far, .12, false).end(64, 5), () => new Sheet(.54).tune('far', 'cello', .3, -12, -.1, .6).roll(CH.far, .14, [4, -1, 5, -1]).end(64, 5), () => new Sheet(.52).pad(CH.lull, .15).add('bell', 0, 74, 8, .06).add('bell', 32, 69, 8, .05).tune('lull', 'flute', .16, 0, .3, .5, 0, 32, 16).end(64, 6)] },
  mill: { vol: 1, fade: 2, parts: [() => new Sheet(.46).pad(CH.lull, .16).roll(CH.lull, .15, [0, -1, 2, -1, 1, -1, 2, -1]).add('bell', 24, 69, 8, .05).end(64, 3), () => new Sheet(.46).roll(CH.far, .13, [0, -1, 1, -1, 0, -1, 3, -1]).tune('lull', 'cello', .22, -12, -.1, .6).end(64, 4)] },
  hall: { vol: 1, fade: 2.4, parts: [() => new Sheet(.54).pad(CH.lull, .2).add('bell', 8, 74, 8, .07).add('harp', 24, 62, 6, .24).add('harp', 28, 69, 6, .2).add('bell', 44, 69, 8, .06).end(64, 4), () => new Sheet(.5).tune('drill', 'harp', .26, 0, .3, .55).pad(CH.lull, .14, false).end(64, 4), () => new Sheet(.52).tune('lull', 'cello', .28, -12, -.1, .7).add('bell', 16, 69, 8, .06).add('bell', 48, 74, 8, .06).end(64, 5)] },
  crag: { vol: .95, fade: 1.8, parts: [() => new Sheet(.4).pad(CH.low, .2).roll(CH.low, .2, [0, -1, 2, -1, 3, -1, 2, -1]).beat(8, .16, ['b.......', '....b...']).end(64, 2), () => new Sheet(.42).tune('iron', 'cello', .32, -12, -.1, .7).roll(CH.iron, .18, SHAPES[3]).end(64, 3), () => new Sheet(.42).tune('far', 'flute', .2, 0, .3, .7).pad(CH.far, .18).beat(8, .14, ['b.......', '........']).end(64, 3)] },
  hunt: { vol: 1, fade: .6, parts: war(112, -3, ['iron', 'blood'], ['low', 'dread'], [['B..xb..x', 'b..x.txt'], ['B.t.x.t.', 'b.t.x.tt']], ['r.r.f.r.', 'rr.r.f.o', 'r..rf.r3']) }, dawn: { vol: 1, fade: .5, parts: war(128, -3, ['blood', 'road'], ['blood', 'low'], [['B.xBx.xx', 'b.xbx.xt'], ['BooxBoox', 'B.xxBxtx']], ['rrfrorfr', 'r.rorrfo']) },
  vigil: { vol: 1, fade: .6, parts: war(96, -2, ['lull', 'drill'], ['lull', 'low'], [['x..t.t..', 'x..t.tt.'], ['B..t..t.', 'b..t.xt.']], ['r..f..r.', 'r.f..fo.'], .92) }, wake: { vol: 1, fade: .5, parts: war(122, -2, ['blood', 'drill'], ['dread', 'lull'], [['B.txt.tx', 'b.txt.tt'], ['BooxBoox', 'B.xxBxtx']], ['r.rfr.r3', 'rrf.rrf.']) } };

// ---- the player: one section after another, a little ahead of time
let score: Score = 'none', now: { b: Bus; next: number; part: Part | null; i: number; last: number[] } | null = null, heat = 1;
export function setMusic(m: Score) { if (m === score) return; const was = score; score = m; if (!A) return; if (now) { const k = m === 'none' ? .6 : SCORES[m].fade * (was in SCORES ? .5 : 1), o = now.b.out; glide(o.gain, 0, k); setTimeout(() => o.disconnect(), k * 6000 + 7000); now = null; } }
/** How present the drums are: they step back while the player is thinking. */
export function setHeat(h: number) { heat = h; if (now) glide(now.b.drums.gain, h, .35); }
function pickPart(s: Exclude<Score, 'none'>, last: number[]) { const p = SCORES[s].parts, free = p.map((_, i) => i).filter(i => !last.includes(i)); const i = last.length ? some(free) : 0; last.push(i); if (last.length > Math.max(1, Math.floor(p.length * .6))) last.shift(); return p[i](); }
function ahead(until: number) {
  if (score === 'none' || !A) return; if (!now) { const b = bus(music); b.out.gain.value = 0; b.out.gain.setTargetAtTime(SCORES[score].vol, A.currentTime, .25); b.drums.gain.value = heat; now = { b, next: A.currentTime + .35, part: null, i: 0, last: [] }; }
  for (;;) { if (!now.part) { if (now.next > until) return; if (now.next < A.currentTime) now.next = A.currentTime + .1; now.part = pickPart(score, now.last); now.i = 0; } const n = now.part.notes; while (now.i < n.length && now.next + n[now.i].t < until) { const q = n[now.i++], t = now.next + q.t; if (t >= A.currentTime - .02) play(now.b, { ...q, t }); } if (now.i < n.length) return; now.next += now.part.len; now.part = null; }
}
let birds = 0; function tick() {
  if (!A || A.state !== 'running') return; void decode(); if (!bank.size) return; ahead(A.currentTime + .6);
  if ((score === 'road' || score === 'glade') && A.currentTime > birds) { if (birds) { const f = 2100 + rnd() * 1500, n = 2 + Math.floor(rnd() * 3); for (let k = 0; k < n; k++) { const o = A.createOscillator(), g = A.createGain(), q = A.currentTime + k * (.12 + rnd() * .05); o.frequency.setValueAtTime(f, q); o.frequency.exponentialRampToValueAtTime(f * (1.1 + rnd() * .25), q + .07); g.gain.setValueAtTime(0, q); g.gain.linearRampToValueAtTime(.014, q + .02); g.gain.exponentialRampToValueAtTime(.0004, q + .1); o.connect(g).connect(verb); o.start(q); o.stop(q + .12); } } birds = A.currentTime + 5 + rnd() * 14; }
}
/** For dev/listen.mjs: writes a stretch of music into a buffer, so that it can be measured. */
export async function render(m: Score, secs: number) { const a = new OfflineAudioContext(2, secs * 32000, 32000); wire(a); await decode(); score = m; now = null; heat = 1; ahead(secs); return a.startRendering(); }

// ---- sounds of the world
let fx: Bus | null = null; const real = (i: Inst, m: number, at = 0, v = .4, d = 1.2) => { if (!A) return; fx ??= bus(sfx); play(fx, { t: A.currentTime + at, i, m, d, v }); };
function puff(t: number, f0: number, f1: number, len: number, v: number, q = 1.2) { const a = A!, s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = noiseB; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * .25); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(f).connect(g).connect(sfx); s.start(t, rnd() * 2, len + .05); }
function thud(t: number, f0: number, v: number) { const a = A!, o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(f0 * 2.2, t); o.frequency.exponentialRampToValueAtTime(f0, t + .07); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .4); o.connect(g); g.connect(sfx); o.start(t); o.stop(t + .45); }
function metal(t: number, base: number, v: number, len: number) { const a = A!; [1, 1.52, 2.27, 2.94, 4.13, 5.4].forEach((r, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = base * r; g.gain.setValueAtTime(v / (i + 1.4), t); g.gain.exponentialRampToValueAtTime(.0005, t + len / (1 + i * .35)); o.connect(g); g.connect(sfx); g.connect(verb); o.start(t); o.stop(t + len); }); }
const go = (f: (t: number) => void) => () => { if (A) f(A.currentTime); };
/** One note of a dance, `at` seconds from now. */
export const note = (i: Inst, m: number, at: number, v: number, d: number) => real(i, m, at, v, d);
export const S = {
  step: go(t => puff(t, 700, 260, .09, .2)), /** Charcoal over paper. */ rub: go(t => puff(t, 2300, 1500, .11, .26)), ui: go(() => real('harp', 74, 0, .22)), open: go(() => { real('harp', 62, 0, .3); real('harp', 69, .09, .3); }), whoosh: go(t => puff(t, 500, 2600, .2, .8)),
  /** A blow on its way: the air rises until the moment it lands. */
  incoming: (d: number) => { if (!A) return; const t = A.currentTime, s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = noiseB; f.type = 'bandpass'; f.Q.value = 1.4; f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(3000, t + d); g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(1.3, t + d * .95); g.gain.exponentialRampToValueAtTime(.001, t + d + .06); s.connect(f).connect(g).connect(sfx); s.start(t, rnd() * 2, d + .1); },
  windup: go(t => puff(t, 180, 420, .4, .5)), hit: go(t => { real('big', 0, 0, .9); thud(t, 62, .5); puff(t, 1800, 300, .16, 1.1); }), slash: go(t => { puff(t, 3200, 700, .15, 1.2); real('drum', 0, 0, .7); }), parry: go(t => { metal(t, 880, .3, 1.1); puff(t, 5200, 2600, .06, 1.1); real('drum', 2, 0, .8); }),
  dodge: go(t => puff(t, 1500, 380, .22, .8)), glint: go(() => { real('harp', 86, 0, .24); real('harp', 81, .07, .16); }), fire: go(t => { puff(t, 320, 1400, .5, 1.4, .7); real('big', 1, .05, .6); }), hum: (m: number) => { real('flute', m, 0, .3, 1.15); real('viola', m - 12, 0, .3, 1.3); },
  fuss: go(t => { const a = A!; for (let i = 0; i < 2; i++) { const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(), q = t + i * .34; o.type = 'sawtooth'; o.frequency.setValueAtTime(420, q); o.frequency.linearRampToValueAtTime(540, q + .1); o.frequency.linearRampToValueAtTime(390, q + .28); f.type = 'bandpass'; f.frequency.value = 1050; f.Q.value = 2.5; g.gain.setValueAtTime(0, q); g.gain.linearRampToValueAtTime(.09, q + .06); g.gain.linearRampToValueAtTime(0, q + .3); o.connect(f).connect(g); g.connect(sfx); g.connect(verb); o.start(q); o.stop(q + .32); } }),
  heal: go(() => [62, 69, 74, 78].forEach((m, i) => real('harp', m, i * .09, .32))), bell: go(() => real('bell', 62, 0, .55)), perfect: go(() => { real('harp', 81, 0, .42); real('harp', 86, .05, .42); }), sting: go(() => { real('cello', 38, 0, .6, 2.4); real('cello', 39, .02, .42, 2.2); real('big', 0, 0, .95); }), win: go(() => { [50, 57, 62, 66, 69, 74].forEach((m, i) => real('harp', m, i * .15, .42)); real('viola', 57, .3, .3, 3); real('viola', 66, .5, .24, 3); }) };

// ---- vibration: short patterns, one for each thing worth feeling
let still = false; export const setStill = (s: boolean) => { still = s; if (s) try { navigator.vibrate?.(0); } catch { /* not allowed here */ } };
const PULSE = { perfect: [14], good: [7], parry: [24, 28, 34], counter: [18, 40, 60], hurt: [75], heavy: [38], roar: [50, 40, 60, 40, 120], right: [12, 90, 12, 90, 26], wrong: [60, 50, 60, 50, 90], down: [160] };
export const buzz = (k: keyof typeof PULSE) => { if (still) return; try { navigator.vibrate?.(PULSE[k]); } catch { /* not allowed here */ } };
