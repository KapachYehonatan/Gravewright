// Every sound is synthesised at run time: plucked strings, bowed drones, drums, metal and wind.
let A: AudioContext | null = null, master: GainNode, music: GainNode, sfx: GainNode, verb: ConvolverNode, noiseB: AudioBuffer;
let mode: 'none' | 'night' | 'road' | 'fight' | 'boss' = 'none', next = 0, step = 0, muted = false; const plucks = new Map<number, AudioBuffer>();
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
export function startAudio() {
  if (A) { void A.resume(); return; }
  try { A = new AudioContext(); } catch { return; }
  const a = A; master = a.createGain(); master.gain.value = muted ? 0 : .8; const comp = a.createDynamicsCompressor(); master.connect(comp).connect(a.destination);
  music = a.createGain(); music.gain.value = .5; sfx = a.createGain(); sfx.gain.value = .9; music.connect(master); sfx.connect(master);
  const ir = a.createBuffer(2, a.sampleRate * 2.6, a.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2; }
  verb = a.createConvolver(); verb.buffer = ir; const w = a.createGain(); w.gain.value = .32; verb.connect(w).connect(master);
  noiseB = a.createBuffer(1, a.sampleRate * 3, a.sampleRate); const d = noiseB.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .96 + (Math.random() * 2 - 1) * .2; d[i] = l; }
  const wind = a.createBufferSource(); wind.buffer = noiseB; wind.loop = true; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = .6; const g = a.createGain(); g.gain.value = .22; const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = .07; lg.gain.value = .11; lfo.connect(lg).connect(g.gain); lfo.start(); wind.connect(f).connect(g).connect(master); wind.start();
  setInterval(tick, 90);
}
export function setMuted(m: boolean) { muted = m; if (A) master.gain.setTargetAtTime(m ? 0 : .8, A.currentTime, .05); }
export function setMusic(m: typeof mode) { if (m === mode) return; mode = m; step = 0; if (A) next = A.currentTime + .4; }
function pluck(m: number) {
  let b = plucks.get(m); if (b) return b; const a = A!, sr = a.sampleRate, N = Math.round(sr / hz(m)), len = sr * 2.4; b = a.createBuffer(1, len, sr); const d = b.getChannelData(0);
  for (let i = 0; i < N; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / N); for (let i = N; i < len; i++) d[i] = (d[i - N] * .5 + d[i - N + 1] * .5) * .9965; plucks.set(m, b); return b;
}
function lute(m: number, t: number, v: number, pan = 0) { const a = A!, s = a.createBufferSource(), g = a.createGain(), p = a.createStereoPanner(); s.buffer = pluck(m); g.gain.value = v; p.pan.value = pan; s.connect(g).connect(p); p.connect(music); p.connect(verb); s.start(t); }
function bow(m: number, t: number, len: number, v: number, bright = 700) { const a = A!, g = a.createGain(), f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = bright; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * .3); g.gain.linearRampToValueAtTime(0, t + len); for (const d of [-6, 5]) { const o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = d; o.connect(f); o.start(t); o.stop(t + len + .1); } f.connect(g); g.connect(music); g.connect(verb); }
function drum(t: number, f0: number, v: number, out: AudioNode = music) { const a = A!, o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(f0 * 2.2, t); o.frequency.exponentialRampToValueAtTime(f0, t + .07); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .45); o.connect(g); g.connect(out); g.connect(verb); o.start(t); o.stop(t + .5); }
function puff(t: number, f0: number, f1: number, len: number, v: number, q = 1.2) { const a = A!, s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = noiseB; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * .25); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(f).connect(g).connect(sfx); s.start(t, Math.random() * 2, len + .05); }
function metal(t: number, base: number, v: number, len: number) { const a = A!; [1, 1.52, 2.27, 2.94, 4.13, 5.4].forEach((r, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = base * r; g.gain.setValueAtTime(v / (i + 1.4), t); g.gain.exponentialRampToValueAtTime(.0005, t + len / (1 + i * .35)); o.connect(g); g.connect(sfx); g.connect(verb); o.start(t); o.stop(t + len); }); }
// D dorian road tune; the fight music sits a fifth lower with drums.
/** The lullaby. Milena hums it on the first night, so it belongs to Sava ever after. */
export const LULLABY = [69, 72, 71, 67, 69, 65, 67, 64, 62];
const TUNE = [62, 0, 69, 0, 67, 65, 64, 0, 65, 0, 64, 62, 60, 0, 0, 0, 57, 0, 62, 0, 64, 65, 67, 0, 69, 0, 72, 71, 69, 0, 0, 0, 74, 0, 72, 0, 69, 67, 69, 0, 65, 0, 67, 65, 64, 0, 0, 0, 62, 0, 60, 0, 57, 0, 60, 64, 62, 0, 0, 0, 0, 0, 0, 0];
const BASS = [38, 45, 43, 36, 38, 45, 41, 45, 46, 41, 43, 45, 38, 36, 38, 38];
function tick() {
  if (!A || A.state !== 'running' || mode === 'none') return; const a = A;
  while (next < a.currentTime + .35) {
    const t = Math.max(next, a.currentTime + .01), s = step++;
    if (mode === 'night') { const i = s % 64; if (i % 4 === 0 && i < 36) lute(LULLABY[i / 4] - 12, t, .2, .2); if (i % 16 === 0) bow([38, 41, 36, 38][(i >> 4) % 4], t, 7.4, .05, 420); if (i % 16 === 8) bow([53, 57, 52, 50][(i >> 4) % 4], t, 5, .018, 600); /* the feast, heard through walls */ if (s % 3 === 0) puff(t, 130, 90, .12, .10); next = t + .46; }
    else if (mode === 'road') { const i = s % 128, m = TUNE[i % 64]; if (m && (i < 64 || Math.random() < .55)) lute(m, t, .34, .15); if (i % 4 === 0) lute(BASS[(i >> 2) % 16], t, .3, -.25); if (i % 4 === 2) lute(BASS[(i >> 2) % 16] + 12 + (i % 8 === 2 ? 7 : 0), t, .14, -.1); if (i % 16 === 0) bow(BASS[(i >> 2) % 16] + 12, t, 5.2, .035); if (Math.random() < .035) { const f = 2400 + Math.random() * 1600; for (let k = 0; k < 3; k++) { const o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(f, t + k * .13); o.frequency.exponentialRampToValueAtTime(f * 1.25, t + k * .13 + .07); g.gain.setValueAtTime(.012, t + k * .13); g.gain.exponentialRampToValueAtTime(.0004, t + k * .13 + .1); o.connect(g).connect(verb); o.start(t + k * .13); o.stop(t + k * .13 + .11); } } next = t + .29; }
    else { const boss = mode === 'boss', i = s % 32, r = [38, 38, 41, 36][(s >> 5) % 4] - (boss ? 2 : 0); if ([0, 3, 6, 8, 11, 14].includes(i % 16)) drum(t, i % 16 === 0 ? 52 : 70, i % 16 === 0 ? .62 : .34); if (i % 2 === 0) puff(t, 5200, 3800, .05, .05); const ost = [0, 7, 12, 7, 10, 7, 12, 15][i % 8]; lute(r + 12 + ost, t, .2, i % 2 ? .3 : -.3); if (i % 16 === 0) { bow(r, t, 2.9, .075, 520); bow(r + 7, t, 2.9, .05, 800); if (boss) bow(r + 15, t, 2.9, .035, 1300); } next = t + (boss ? .155 : .17); }
  }
}
export const S = {
  step: () => A && puff(A.currentTime, 700, 260, .09, .22), ui: () => A && lute(74, A.currentTime, .2), open: () => { if (A) { lute(62, A.currentTime, .3); lute(69, A.currentTime + .09, .3); } },
  whoosh: () => A && puff(A.currentTime, 500, 2600, .2, .8), /** A blow on its way: the air rises until the moment it lands. */
  incoming: (d: number) => { if (!A) return; const t = A.currentTime, s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = noiseB; f.type = 'bandpass'; f.Q.value = 1.4; f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(3000, t + d); g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(1.3, t + d * .95); g.gain.exponentialRampToValueAtTime(.001, t + d + .06); s.connect(f).connect(g).connect(sfx); s.start(t, Math.random() * 2, d + .1); },
  windup: () => A && puff(A.currentTime, 180, 420, .4, .5), hit: () => { if (A) { drum(A.currentTime, 62, .95, sfx); puff(A.currentTime, 1800, 300, .16, 1.2); } },
  slash: () => { if (A) { puff(A.currentTime, 3200, 700, .15, 1.3); drum(A.currentTime, 85, .55, sfx); } }, parry: () => { if (A) { const t = A.currentTime; metal(t, 880, .34, 1.1); puff(t, 5200, 2600, .06, 1.2); drum(t, 95, .5, sfx); } },
  dodge: () => A && puff(A.currentTime, 1500, 380, .22, .8), glint: () => A && metal(A.currentTime, 2350, .045, .28), fire: () => { if (A) { puff(A.currentTime, 320, 1400, .5, 1.4, .7); drum(A.currentTime + .05, 48, .55, sfx); } },
  hum: (m: number) => { if (A) { const t = A.currentTime; bow(m - 12, t, 1.1, .16, 900); lute(m, t, .22); } }, fuss: () => { if (!A) return; const t = A.currentTime; for (let i = 0; i < 2; i++) { const o = A.createOscillator(), f = A.createBiquadFilter(), g = A.createGain(), q = t + i * .34; o.type = 'sawtooth'; o.frequency.setValueAtTime(420, q); o.frequency.linearRampToValueAtTime(540, q + .1); o.frequency.linearRampToValueAtTime(390, q + .28); f.type = 'bandpass'; f.frequency.value = 1050; f.Q.value = 2.5; g.gain.setValueAtTime(0, q); g.gain.linearRampToValueAtTime(.09, q + .06); g.gain.linearRampToValueAtTime(0, q + .3); o.connect(f).connect(g); g.connect(sfx); g.connect(verb); o.start(q); o.stop(q + .32); } },
  heal: () => { if (A) [62, 69, 74, 78].forEach((m, i) => lute(m, A!.currentTime + i * .08, .3)); }, bell: () => A && metal(A.currentTime, 196, .3, 4.5), perfect: () => { if (A) { lute(81, A.currentTime, .4); lute(86, A.currentTime + .05, .4); } }, sting: () => { if (A) { bow(38, A.currentTime, 2.2, .2, 900); bow(39, A.currentTime, 2.2, .12, 900); drum(A.currentTime, 44, .9, sfx); } },
  win: () => { if (A) [50, 57, 62, 66, 69, 74].forEach((m, i) => lute(m, A!.currentTime + i * .13, .4)); },
};
