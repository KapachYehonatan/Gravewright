import { World, Actor, PPM, WORLD, groundY } from './world';
import { Battle, Save, DIFF, maxHp } from './battle';
import { TALK, VOWS, VowId, HEROES, HeroId } from './data';
import { $, el, say, choose, show, toast } from './ui';
import { S, startAudio, setMusic, setMuted } from './audio';
const KEY = 'gravewright1';
const fresh = (): Save => ({ x: 6.2, flags: {}, vows: ['narrow'], held: {}, hp: { hero: 130, candle: 95 }, stats: { parry: 0, dodge: 0, counter: 0, perfect: 0 }, diff: 1, mute: false });
let save = fresh(), had = false; const hot = (window as any).claude?.hot;
const read = (d: any) => { if (d?.flags) { save = { ...fresh(), ...d }; had = true; } }; try { read(JSON.parse(localStorage.getItem(KEY) ?? 'null')); } catch { /* storage may be unavailable */ }
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* same */ } };
hot?.snapshot?.(() => save);
const stage = $('stage'), cv = $('cv') as HTMLCanvasElement; let turned = false, scale = 1;
const w = new World(cv), hero = new Actor('hero', save.x * PPM), tam = new Actor('candle', 13.75 * PPM); let B: Battle; let state: 'title' | 'walk' | 'busy' = 'title', dir = 0, holds = 0, facing = 1, stepT = 0; const trail: number[] = [];
/** The game is always landscape: on an upright phone the whole stage is turned a quarter. */
function fit() { const a = innerWidth, b = innerHeight; turned = b > a * 1.05; let W = turned ? b : a, H = turned ? a : b; if (W / H > 2.3) W = H * 2.3; if (W / H < 1.5) H = W / 1.5; stage.style.width = W + 'px'; stage.style.height = H + 'px'; stage.style.rotate = turned ? '90deg' : '0deg'; stage.style.fontSize = H / 31.5 + 'px'; const h = Math.min(1080, H * Math.min(devicePixelRatio || 1, 2)) * scale; cv.height = Math.round(h); cv.width = Math.round(h * W / H); w.W = 1080 * W / H; }
addEventListener('resize', fit);
type Poi = { x: number; r: number; label: string; when?: () => boolean; run: () => Promise<void> };
const flag = (k: string) => save.flags[k];
const give = async (v: VowId) => { save.vows.push(v); S.open(); toast(VOWS[v].name + ' found. Swear it at the shrine.', 4200); };
const POIS: Poi[] = [
  { x: 4.4, r: 1.7, label: 'Knock', run: async () => { if (flag('job')) return say(TALK.doorAgain); await say(TALK.door); const c = await choose(['What will I find there?', 'What does it pay?']); await say(c ? TALK.doorPay : TALK.doorWhat); await say(TALK.doorTip); save.flags.job = 1; toast('Contract taken: close the saint\u2019s grave'); } },
  { x: 14.6, r: 1.5, label: 'Speak', when: () => !flag('tam'), run: async () => { await say(TALK.tam); save.flags.tam = 1; toast('Tamsin Wick joins you'); S.open(); } },
  { x: 14.9, r: 1.5, label: 'Rest and swear', when: () => !!flag('tam'), run: async () => { for (const h of ['hero', 'candle'] as HeroId[]) save.hp[h] = maxHp(h, save); S.heal(); await vows(); } },
  { x: 22, r: 1.5, label: 'Look under the bridge', when: () => !flag('bridge'), run: async () => { await say(TALK.bridge); save.flags.bridge = 1; await give('openhand'); } },
  { x: 33.6, r: 1.5, label: 'Read the altar', when: () => !flag('altar'), run: async () => { await say(TALK.altar); save.flags.altar = 1; await give('embers'); } },
  { x: 42.6, r: 1.6, label: 'Read the headstones', when: () => !flag('graves') && !!flag('duo'), run: async () => { await say(TALK.graves); save.flags.graves = 1; await give('unbowed'); } },
];
type Trig = { x: number; key: string; run: () => Promise<void> };
const TRIGS: Trig[] = [
  { x: 16.9, key: 'tamgate', run: async () => { if (!flag('tam')) { await POIS[1].run(); } save.flags.tamgate = 1; } },
  { x: 27.4, key: 'm1', run: async () => { if (await fight(['mourner'], 29, true)) save.flags.m1 = 1; } },
  { x: 38.4, key: 'duo', run: async () => { if (await fight(['mourner', 'mourner'], 40)) save.flags.duo = 1; } },
  { x: 45.6, key: 'boss', run: async () => { const a = new Actor('warden', 48.6 * PPM); a.alpha = 0; a.play('idle', 2.2, true); w.actors.push(a); w.to = { x: 48 * PPM - w.W / 2, z: 1.25, fy: 850, k: 2 }; S.bell(); void w.tween(1.4, u => { a.alpha = u; }); await w.wait(1.5); await say(TALK.warden); if (await fight(['warden'], 46.3, false, true)) { save.flags.boss = 1; await finale(); } } },
];
async function fight(f: ('mourner' | 'warden')[], xm: number, teach = false, boss = false) {
  hero.oy = tam.oy = 0; delete save.flags.rage; if (teach) await say(TALK.teach); const ok = await B.run(f, xm * PPM, [hero, tam], boss); hero.tint = [1, 1, 1]; tam.tint = [1, 1, 1]; w.actors = w.actors.filter(a => a === hero || a === tam); w.cold = 0;
  if (!ok) { setMusic('none'); await w.tween(1, u => { w.dark = u; }); await choose(['Get up, gravewright'], 'You wake at the shrine. The candles are still burning.'); for (const h of ['hero', 'candle'] as HeroId[]) save.hp[h] = maxHp(h, save); hero.x = 15.6 * PPM; w.cam.x = clampX(hero.x); void w.tween(1, u => { w.dark = 1 - u; }); }
  if (!boss || !ok) setMusic('road'); hero.ox = tam.ox = 0; trail.length = 0; store(); return ok;
}
async function finale() { w.to = { x: 48.4 * PPM - w.W / 2, z: 1.3, fy: 840, k: 1.4 }; await w.wait(1); await say(TALK.after); const c = await choose(['Close the grave, as you were paid to', 'Leave it open, and look down']); save.flags.end = c + 1; if (!c) w.still = true; await say(c ? TALK.open : TALK.seal); store(); S.bell(); await w.tween(1.6, u => { w.dark = u * .8; });
  const e = $('end'); e.querySelector('h2')!.textContent = c ? 'The grave stays open' : 'The grave is closed'; e.querySelector('p')!.textContent = c ? 'In the full game this road leads down, under Amberweald. The village will learn that you did not finish the job.' : 'In the full game you are forty crowns richer, and Amberweald has gone very still. Someone will ask you why.'; const d = e.querySelector('dl')!; d.replaceChildren(); for (const [k, v] of [['Parries', save.stats.parry], ['Dodges', save.stats.dodge], ['Counters', save.stats.counter], ['Perfect strikes', save.stats.perfect]] as const) { const x = el('div'); x.append(el('dd', '', String(v)), el('dt', '', k)); d.append(x); } show('end', true); }
function vows() { return new Promise<void>(done => { const draw = () => { const l = $('vowlist'); l.replaceChildren(); for (const v of Object.keys(VOWS) as VowId[]) { const has = save.vows.includes(v), c = el('div', 'vow'); if (has) { c.append(el('b', '', VOWS[v].name), el('span', '', VOWS[v].cost), el('span', '', VOWS[v].gift)); const r = el('div'); for (const h of ['hero', 'candle'] as HeroId[]) { const b = el('button', '', HEROES[h].name); b.setAttribute('aria-pressed', String(save.held[h] === v)); b.onclick = () => { S.ui(); if (save.held[h] === v) delete save.held[h]; else save.held[h] = v; save.hp[h] = maxHp(h, save); draw(); }; r.append(b); } c.append(r); } else { c.append(el('b', '', 'A vow not yet found'), el('span', '', 'Somewhere along this road.')); c.style.opacity = '.55'; } l.append(c); } }; draw(); show('vows', true); $('vowx').onclick = () => { show('vows', false); done(); }; }); }
const clampX = (x: number) => Math.max(0, Math.min(WORLD - w.W, x - w.W * .5 + facing * 110));
let poi: Poi | null = null;
async function busy(f: () => Promise<void>) { $('hint').style.visibility = 'hidden'; state = 'busy'; dir = 0; $('act').style.display = 'none'; hero.play('stand', 2, true); if (flag('tam')) tam.play('stand', 2.2, true); await f(); store(); if (!$('end').classList.contains('on')) { state = 'walk'; $('hint').style.visibility = ''; hero.play('stand', 2, true); } }
function walk(dt: number) {
  const max = flag('boss') ? 50 : 46.4, sp = 235; let nx = hero.x + dir * sp * dt; nx = Math.max(2 * PPM, Math.min(max * PPM, nx)); const moving = !!dir && Math.abs(nx - hero.x) > .01;
  if (moving && nx > 11.5 * PPM && !flag('job')) { void busy(() => POIS[0].run()); return; }
  if (moving) { $('hint').style.opacity = '0'; facing = dir; hero.flip = dir < 0; if (hero.anim !== 'walk') hero.play('walk', .92, true); stepT += dt; if (stepT > .46) { stepT = 0; S.step(); } hero.x = nx; } else if (hero.anim !== 'stand') hero.play('stand', 2, true);
  hero.depth += (0 - hero.depth) * Math.min(1, dt * 4);
  if (flag('tam')) { const want = hero.x - facing * 118, d = want - tam.x; if (Math.abs(d) > (tam.anim === 'walk' ? 6 : 34)) { const v = Math.sign(d) * Math.min(Math.abs(d) * 3.2, 262); tam.x += v * dt; if (Math.abs(v) > 40) tam.flip = v < 0; if (tam.anim !== 'walk') tam.play('walk', 1.0, true); } else if (tam.anim !== 'stand') { tam.play('stand', 2.2, true); tam.flip = hero.flip; } tam.depth += (-14 - tam.depth) * Math.min(1, dt * 3); } else { tam.depth = -26; if (tam.anim !== 'stand') tam.play('stand', 2.2, true); tam.flip = true; }
  save.x = hero.x / PPM; w.to = { x: clampX(hero.x), z: 1.05, fy: 790, k: 2.6 };
  const tr = TRIGS.find(t => !flag(t.key) && hero.x > t.x * PPM); if (tr) { void busy(tr.run); return; }
  const p = POIS.find(p => Math.abs(hero.x / PPM - p.x) < p.r && (!p.when || p.when())) ?? null; if (p !== poi || (p && $('act').style.display === 'none')) { poi = p; $('act').style.display = p ? 'block' : 'none'; if (p) $('act').textContent = p.label; }
}
let slowT = 0, last = 0;
function step(dt: number) { w.update(dt); if (state === 'walk' && !paused) walk(dt); else if (state === 'title') { w.to = { x: 500 + Math.sin(w.time * .05 - 1.2) * 480 + 480, z: 1.03, fy: 790, k: .8 }; hero.alpha = tam.alpha = 1; } }
let paused = false; const dbg = { manual: false, w, get save() { return save; }, get B() { return B; }, step, hero, get state() { return state; } }; (window as any).GW = dbg;
function loop(t: number) { requestAnimationFrame(loop); if (dbg.manual) return; const real = (t - last) / 1000; last = t; const dt = Math.min(.05, real); if (!paused && !document.hidden) step(dt); w.draw(); if (real > .024 && real < .2) { slowT += real; if (slowT > 4 && scale > .6) { scale -= .15; slowT = 0; fit(); } } else slowT = Math.max(0, slowT - real); }
function begin(cont: boolean, fightNow = false) { startAudio(); if (!cont) { const keep = { diff: save.diff, mute: save.mute }; save = Object.assign(fresh(), keep); } B = new Battle(w, save); setMuted(save.mute); if (fightNow) { Object.assign(save.flags, { job: 1, tam: 1, tamgate: 1 }); save.x = 26.2; w.cam.x = clampX(save.x * PPM); } hero.x = save.x * PPM; tam.x = flag('tam') ? hero.x - 120 : 13.75 * PPM; w.still = flag('end') === 1; w.dark = 0; show('title', false); show('end', false); show('hud', true); setMusic('road'); S.open(); state = 'walk'; $('hint').textContent = 'Hold the left or right side of the screen to walk'; if (!cont && !fightNow) void busy(async () => { await w.wait(.8); await say(TALK.intro); }); }
const pt = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); return turned ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; };
cv.addEventListener('pointerdown', e => { if (B?.phase === 'strike') { B.input('tap'); return; } if (state === 'walk') { holds = 1; dir = pt(e) > .5 ? 1 : -1; $('hint').style.opacity = '0'; } });
cv.addEventListener('pointermove', e => { if (holds && state === 'walk') dir = pt(e) > .5 ? 1 : -1; }); for (const n of ['pointerup', 'pointercancel', 'blur']) addEventListener(n, () => { holds = 0; dir = 0; });
addEventListener('keydown', e => { if (e.repeat) return; const k = e.code; if (state === 'walk') { if (k === 'ArrowRight' || k === 'KeyD') dir = 1; if (k === 'ArrowLeft' || k === 'KeyA') dir = -1; if (k === 'KeyE' || k === 'Enter') $('act').click(); } if (B?.phase === 'strike' && k === 'Space') { e.preventDefault(); B.input('tap'); } if (B?.phase === 'defend') { if (k === 'KeyQ') B.input('dodge'); if (k === 'KeyE' || k === 'Space') { e.preventDefault(); B.input('parry'); } } if (k === 'Escape') pause(!paused); });
addEventListener('keyup', e => { if (/Arrow|Key[AD]/.test(e.code)) dir = 0; });
$('act').onclick = () => { if (state === 'walk' && poi) { S.ui(); const p = poi; void busy(p.run); } }; for (const k of ['dodge', 'parry', 'tap'] as const) $(k).addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); B.input(k); });
const labels = () => { $('pD').textContent = 'Difficulty: ' + DIFF[save.diff].n; $('pM').textContent = 'Sound: ' + (save.mute ? 'off' : 'on'); };
function pause(on: boolean) { if (state === 'title') return; paused = on; labels(); show('pause', on); }
$('menuB').onclick = () => pause(true); $('pR').onclick = () => pause(false); $('pD').onclick = () => { save.diff = (save.diff + 1) % 3; labels(); store(); }; $('pM').onclick = () => { save.mute = !save.mute; setMuted(save.mute); labels(); store(); };
$('pF').onclick = () => { document.documentElement.requestFullscreen?.().then(() => (screen.orientation as any)?.lock?.('landscape')).catch(() => toast('Full screen is not available here')); };
const restart = () => { try { localStorage.removeItem(KEY); } catch { /* fine */ } if (hot?.snapshot) hot.snapshot(() => ({})); location.reload(); }; $('pN').onclick = async () => { show('pause', false); const c = await choose(['Start again', 'Keep going'], 'Your progress on this road will be lost.'); if (!c) restart(); else paused = false; }; $('again').onclick = restart;
async function boot(d: any) { if (d) read(d); fit(); w.actors = [tam, hero]; hero.play('stand', 2, true); tam.play('stand', 2.2, true); tam.flip = true; tam.depth = -26; $('go').hidden = $('cont').hidden = true; show('title', true);
  try { await w.load(f => { $('load').textContent = `Loading the forest, ${Math.round(f * 100)}%`; }); } catch (e) { $('load').textContent = 'The forest did not load. Check your connection and reopen the page.'; throw e; }
  const m = await (await fetch('a/meta.json')).json(); w.chimneys = m.chimneys; w.mill = m.mill; w.sail = m.sail; hero.x = 9.6 * PPM; $('load').textContent = ''; $('go').hidden = false; $('cont').hidden = !had || !!flag('end') || save.x < 6.4; $('go').onclick = () => begin(false); $('spar').hidden = false; $('spar').onclick = () => begin(false, true); $('cont').onclick = () => begin(true); requestAnimationFrame(t => { last = t; loop(t); }); }
hot?.ready ? hot.ready(boot) : void boot(null);
