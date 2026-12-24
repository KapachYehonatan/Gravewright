import { World, Actor, groundY, Sheet } from './world';
import { HEROES, FOES, VOWS, CONTACT, STRIKE, swingTime, HeroId, FoeId, Skill, VowId, Move } from './data';
import { $, el, show } from './ui';
import { S, setMusic } from './audio';
import { icon } from './icons';
export type Save = { x: number; flags: Record<string, number>; vows: VowId[]; held: Partial<Record<HeroId, VowId>>; hp: Record<HeroId, number>; stats: { parry: number; dodge: number; counter: number; perfect: number }; diff: number; mute: boolean };
export const maxHp = (h: HeroId, s: Save) => Math.round(HEROES[h].hp * (s.held[h] === 'embers' ? .67 : 1));
type U = { side: 'hero' | 'foe'; id: string; name: string; a: Actor; hp: number; max: number; ap: number; mark: number; burn: number; home: number; hud: HTMLElement; turn: number };
export const DIFF = [{ n: 'Story', w: 1.75, d: .7 }, { n: 'Standard', w: 1, d: 1 }, { n: 'Grim', w: .72, d: 1.3 }];
export class Battle {
  us: U[] = []; order: U[] = []; aim: U | null = null; press: { k: string; t: number }[] = []; phase: 'none' | 'menu' | 'strike' | 'defend' = 'none'; pick: ((s: Skill) => void) | null = null; guard: U[] = []; lock = 0; incoming = 0; landing = 0; last = -1; targets: U[] = []; landed = -9; cur: U | null = null;
  constructor(public w: World, public s: Save) {}
  input(k: 'dodge' | 'parry' | 'tap') {
    const w = this.w; if (this.phase === 'strike') { this.press.push({ k: 'tap', t: w.time }); return; }
    if (this.phase !== 'defend' || k === 'tap' || w.time < this.lock) return; if (k === 'parry' && w.time - this.landed < .22) { this.landed = -9; for (const u of this.guard) if (u.hp > 0) this.float(u, 'Late', 'miss'); return; } if (k === 'dodge' && this.guard.some(u => this.s.held[u.id as HeroId] === 'unbowed')) return;
    this.press.push({ k, t: w.time }); this.lock = w.time + (k === 'parry' ? .36 : .5); for (const u of this.guard) if (u.hp > 0) u.a.play(k, k === 'parry' ? .42 : .55); if (k === 'dodge') S.dodge(); else S.whoosh();
  }
  float(u: U, text: string, cls = '') { const [x, y] = this.w.chest(u.a), e = el('span', cls, text), st = $('stage'), k = st.clientHeight / 1080; e.style.left = x * k + (Math.random() - .5) * 30 * k + 'px'; e.style.top = (y - 60) * k + 'px'; $('float').append(e); setTimeout(() => e.remove(), 1000); }
  head(kind: string, cls = '') { const S: Sheet = this.w.sheets[kind], f = S.anims.idle[0], c = document.createElement('canvas'); c.width = c.height = 72; const q = f[3] * (kind === 'warden' ? .46 : .36); const cx = f[0] - f[4] + (kind === 'warden' ? -4 : kind === 'mourner' ? 0 : 6); c.getContext('2d')!.drawImage(S.img, cx - q / 2, f[1] + (kind === 'warden' ? q * .32 : 0), q, q, 0, 0, 72, 72); const i = el('i', cls); i.append(c); return i; }
  hud() {
    for (const u of this.us) { const [a, b] = u.hud.querySelectorAll<HTMLElement>('.hp i'), r = Math.max(0, u.hp / u.max); a.style.transform = b.style.transform = `scaleX(${r})`; u.hud.classList.toggle('cur', this.cur === u); u.hud.classList.toggle('aim', this.aim === u && this.us.filter(v => v.side === 'foe' && v.hp > 0).length > 1);
      if (u.side === 'hero') { u.hud.querySelector('small')!.textContent = `${Math.max(0, Math.ceil(u.hp))} / ${u.max}`; u.hud.querySelectorAll('.ap i').forEach((p, i) => p.classList.toggle('f', i < u.ap)); } else { u.hud.querySelector('small')!.textContent = [u.mark && 'Marked', u.burn && 'Burning'].filter(Boolean).join(', '); u.hud.style.opacity = u.hp > 0 ? '1' : '0'; } }
    const o = $('order'); o.replaceChildren(); const al = this.order.filter(u => u.hp > 0); if (al.length) for (let i = 0; i < 6; i++) { const u = al[i % al.length]; o.append(this.head(u.a.kind, u.side)); }
  }
  async run(foes: FoeId[], cx: number, party: [Actor, Actor], boss = false): Promise<boolean> {
    const w = this.w, s = this.s; this.us = []; this.last = -1; $('foes').replaceChildren(); $('party').replaceChildren(); $('menu').replaceChildren(); S.sting(); setMusic(boss ? 'boss' : 'fight');
    const mk = (side: 'hero' | 'foe', id: string, name: string, a: Actor, hp: number, max: number): U => { const h = el('div', side === 'hero' ? 'mem' : 'foe'); h.append(el('b', '', name)); if (side === 'hero') h.prepend(el('small')); else h.append(el('small')); const b = el('div', 'hp'); b.append(el('i'), el('i')); h.append(b); if (side === 'hero') { const p = el('div', 'ap'); for (let i = 0; i < 9; i++) p.append(el('i')); h.append(p); } $(side === 'hero' ? 'party' : 'foes').append(h); const u: U = { side, id, name, a, hp, max, ap: s.held[id as HeroId] === 'embers' ? 4 : 3, mark: 0, burn: 0, home: 0, hud: h, turn: 0 }; if (side === 'foe') h.onclick = () => { if (u.hp > 0) { this.aim = u; this.hud(); } }; this.us.push(u); return u; };
    for (const h of ['hero', 'candle'] as HeroId[]) s.hp[h] = Math.min(s.hp[h], maxHp(h, s));
    const H = mk('hero', 'hero', HEROES.hero.name, party[0], s.hp.hero, maxHp('hero', s)), C = mk('hero', 'candle', HEROES.candle.name, party[1], s.hp.candle, maxHp('candle', s));
    [[H, cx - 215, 26], [C, cx - 440, -26]].forEach(([u, x, d]) => { const q = u as U; q.a.flip = false; q.a.play('idle', 1.5, true); const x0 = q.a.x, d0 = q.a.depth; void w.tween(.8, k => { const e = 1 - (1 - k) ** 3; q.a.x = x0 + (x as number - x0) * e; q.a.depth = d0 + (d as number - d0) * e; }); });
    foes.forEach((f, i) => { let a = w.actors.find(v => v.kind === f && !v.dissolve); if (!a || this.us.some(u => u.a === a)) { a = new Actor(f, 0); w.actors.push(a); } a.play('idle', f === 'warden' ? 2.2 : 1.8, true); a.alpha = 0; const x0 = cx + (boss ? 270 : foes.length > 1 ? 190 + i * 165 : 250); a.x = x0; a.depth = foes.length > 1 ? (i ? -30 : 24) : 0; const q = a; void w.tween(.9, k => { q.alpha = k; q.ox = 90 * (1 - k) ** 2; }); mk('foe', f, FOES[f].name, a, FOES[f].hp, FOES[f].hp); });
    this.aim = this.us.find(u => u.side === 'foe')!; const F = this.us.filter(u => u.side === 'foe'); this.order = F.length > 1 ? [H, F[0], C, F[1]] : [H, C, F[0]];
    const view = (k = 1) => { w.to = { x: cx - w.W / 2 + (boss ? 25 : 0), z: (boss ? 1.32 : 1.48) * k, fy: 850, k: 3.2 }; }; view(); show('bars', true); show('fight', true); this.hud(); this.call(boss ? 'The Antlered Warden' : foes.length > 1 ? 'Two mourners' : 'A mourner'); await w.wait(1.4);
    while (true) {
      const u = this.order.find(v => v.hp > 0)!; while (this.order[0] !== u) this.order.push(this.order.shift()!); this.cur = u; if (this.aim!.hp <= 0) this.aim = F.find(f => f.hp > 0) ?? this.aim; this.hud();
      if (u.side === 'hero') await this.heroTurn(u, view); else { if (u.burn) { u.burn--; this.hurt(u, 13 + (boss ? 7 : 0), 'crit'); w.burst(u.a.x, u.a.y - 130, 16, [1, .5, .12, 0], 260, 'dot', -200); S.fire(); await w.wait(.5); } if (u.hp > 0) await this.foeTurn(u, view, boss); if (u.mark) u.mark--; }
      this.order.push(this.order.shift()!);
      if (F.every(f => f.hp <= 0)) { await w.wait(.7); S.win(); s.hp.hero = Math.max(H.hp, H.max * .35); s.hp.candle = Math.max(C.hp, C.max * .35); this.end(); return true; }
      if (H.hp <= 0 && C.hp <= 0) { await w.wait(1); this.end(); return false; }
      await w.wait(.18);
    }
  }
  end() { this.phase = 'none'; this.cur = null; show('fight', false); show('bars', false); $('fight').className = ''; }
  /** A thrown flame. When it reaches the target is the moment to press, so the flight is the only cue. */
  flame(u: U, t: U, d: number, big: boolean) { const w = this.w, x0 = u.a.x + u.a.ox + 60, y0 = u.a.y - 210, x1 = t.a.x + t.a.ox, y1 = t.a.y - (t.id === 'warden' ? 180 : 130); return w.tween(d, k => { const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 60; w.burst(x, y, big ? 9 : 5, [1, .55, .15, 0], 50, 'dot', -60); w.burst(x, y, 2, [1, .85, .5, 0], 90); }); }
  call(t: string) { $('call').textContent = t; show('call', true); void this.w.wait(1.5).then(() => { if ($('call').textContent === t) show('call', false); }); }
  hurt(u: U, d: number, cls = '') { d = Math.round(d); u.hp -= d; u.a.flash = .6; this.float(u, String(d), cls); if (u.hp <= 0) this.fall(u); this.hud(); }
  fall(u: U) { const w = this.w; u.hp = 0; if (u.side === 'foe') { S.bell(); void w.tween(1.5, k => { u.a.dissolve = k; if (Math.random() < .6) w.burst(u.a.x + (Math.random() - .5) * 110, u.a.y - Math.random() * 240, 1, [.4, .8, 1, 0], 90, 'dot', -160); }); } else { u.a.set('hit', .4); u.a.tint = [.45, .4, .5]; } }
  async heroTurn(u: U, view: (k?: number) => void) {
    const w = this.w, s = this.s, id = u.id as HeroId, vow = s.held[id]; u.a.play('idle', 1.5, true); view(1.03); w.to.x += 110; this.phase = 'menu'; const m = $('menu'); m.replaceChildren();
    const skill = await new Promise<Skill>(ok => { const tip = el('div', 'tip'); m.append(tip); const row = el('div', 'row'); m.append(row); let timer = 0, held = false;
      const tell = (k: Skill, cost: number) => { tip.replaceChildren(el('b', '', k.name), el('span', '', cost > u.ap ? `Needs ${cost} points. You have ${u.ap}.` : k.text)); tip.classList.add('on'); };
      for (const k of HEROES[id].skills) { const cost = k.cost ? k.cost + (vow === 'openhand' ? 1 : 0) : 0, b = el('button', 'abl'); const pips = el('div', 'c'), face = el('div', 'face'); for (let i = 0; i < cost; i++) pips.append(el('i')); face.innerHTML = icon(k.id); b.append(face, pips, el('span', '', k.name)); const can = cost <= u.ap; b.setAttribute('aria-disabled', String(!can)); b.setAttribute('aria-label', `${k.name}. ${k.text} Costs ${cost}.`);
        const off = () => { clearTimeout(timer); if (held) tip.classList.remove('on'); }; b.onpointerdown = () => { held = false; timer = window.setTimeout(() => { held = true; tell(k, cost); }, 320); }; b.onpointerup = b.onpointercancel = off; b.onpointerleave = () => { off(); tip.classList.remove('on'); }; b.onpointerenter = e => { if (e.pointerType === 'mouse') tell(k, cost); }; b.oncontextmenu = e => e.preventDefault();
        b.onclick = () => { if (held) { held = false; return; } if (!can) { tell(k, cost); return; } clearTimeout(timer); this.pick = null; S.ui(); u.ap -= cost; s.flags.tipped = 1; ok(k); }; row.append(b); }
      if (!s.flags.tipped) { tip.replaceChildren(el('span', '', 'Tap an ability to use it. Hold it to read what it does.')); tip.classList.add('on'); }
      this.pick = () => {}; show('menu', true); });
    show('menu', false); this.hud(); const t = this.aim!.hp > 0 ? this.aim! : this.us.find(v => v.side === 'foe' && v.hp > 0)!; view();
    const pow = skill.power * (vow === 'embers' ? 1.4 : 1); if (!skill.cost) { u.ap = Math.min(9, u.ap + (vow === 'openhand' ? 3 : 1)); }
    if (skill.kind === 'heal') { u.a.play('atk', .9); await w.wait(.5); S.heal(); for (const v of this.us.filter(v => v.side === 'hero')) { if (v.hp <= 0) { v.a.tint = [1, 1, 1]; v.a.play('idle', 1.5, true); } v.hp = Math.min(v.max, Math.max(0, v.hp) + skill.power); this.float(v, '+' + skill.power, 'heal'); w.burst(v.a.x, v.a.y - 90, 26, [1, .75, .3, 0], 190, 'dot', -300); } this.hud(); await w.wait(.7); u.a.play('idle', 1.5, true); return; }
    const melee = skill.kind === 'melee', reach = t.id === 'warden' ? 165 : 130; if (melee) { u.a.play('walk', .5, true); S.whoosh(); await w.move(u.a, t.a.x - u.a.x - reach, .38); }
    this.phase = 'strike'; $('fight').classList.add('strike');
    for (let i = 0; i < skill.hits && t.hp > 0; i++) {
      const big = skill.id === 'rites', [lead, st] = skill.beats![i], t0 = w.time, t1 = t0 + lead, [uw, uc] = STRIKE; this.press = []; this.landing = t1; if (melee) S.windup();
      if (melee) void w.tween(lead + .16, () => { const n = w.time, k = lead - st; u.a.set('atk', n < t0 + k ? (i ? .2 : 0) + (uw - (i ? .2 : 0)) * Math.sin(Math.min(1, (n - t0) / Math.min(k, .55)) * 1.5708) : n < t1 ? uw + (uc - uw) * (n - t0 - k) / st : uc + .1 * Math.min(1, (n - t1) / .16)); if (n > t0 + k && n < t1 + .02) u.a.trail = { a: 'atk', from: Math.max(uw, u.a.u! - .26), to: u.a.u!, k: 1.2, col: [1, .82, .55] }; });
      else { u.a.play('atk', lead * 1.5); void w.wait(lead - st).then(() => { S.whoosh(); void this.flame(u, t, st, big || skill.hits > 1 && i === 2); }); }
      await w.wait(lead + .09); const p = this.press[0], off = p ? Math.abs(p.t - t1) : 9; let mul = 1, cls = ''; if (off < .07) { mul = 1.4; cls = 'crit'; s.stats.perfect++; S.perfect(); this.float(u, 'Perfect', 'good'); } else if (off < .15) { mul = 1.18; this.float(u, 'Good', 'good'); }
      if (skill.fx === 'finish' && t.hp < t.max / 3) mul *= 2; if (t.mark) mul *= 1.35; const [X, Y] = [t.a.x + t.a.ox, t.a.y - (t.id === 'warden' ? 180 : 130)];
      if (melee) { S.slash(); w.burst(X - 20, Y, 22, [1, .85, .6, 0]); } else { S.fire(); w.burst(X, Y, 34, [1, .5, .12, 0], 330, 'dot', -160); w.burst(X, Y, 14, [1, .8, .4, 0]); }
      w.stop = cls || big ? .11 : .05; w.shake = big ? 34 : cls ? 20 : 11; t.a.play('hit', .5); this.hurt(t, pow * mul * (.94 + Math.random() * .12), cls);
      if (skill.fx === 'burn') t.burn = 3; if (skill.fx === 'mark') t.mark = 3; this.hud(); await w.wait(.24);
    }
    this.phase = 'none'; $('fight').classList.remove('strike'); if (t.hp > 0) void w.wait(.3).then(() => { if (t.hp > 0) t.a.play('idle', 2, true); }); if (melee) await w.move(u.a, 0, .36); else await w.wait(.25); u.a.play('idle', 1.5, true);
  }
  /** Never the same move twice in a row, so a rhythm has to be read and not remembered. */
  next(pool: Move[]) { let i = this.last < 0 ? 0 : Math.floor(Math.random() * pool.length); /* each fight opens with the enemy's plainest blow */ if (i === this.last) i = (i + 1) % pool.length; this.last = i; return pool[i]; }
  async foeTurn(u: U, view: (k?: number) => void, boss: boolean) {
    const w = this.w, s = this.s, F = FOES[u.id as FoeId], rage = !!F.rage && u.hp < u.max * .5; if (rage && !s.flags.rage) { s.flags.rage = 1; this.call('The Warden breathes in'); S.sting(); w.shake = 40; void w.tween(1, k => { w.cold = k; }); await w.wait(1.3); }
    const pool: Move[] = rage ? F.rage! : F.moves, mv = this.next(pool), live = this.us.filter(v => v.side === 'hero' && v.hp > 0), t = live[Math.floor(Math.random() * live.length)]; this.guard = mv.all ? live : [t]; const D = DIFF[s.diff];
    ($('dodge') as HTMLButtonElement).disabled = this.guard.some(v => s.held[v.id as HeroId] === 'unbowed'); $('fight').classList.add('defend'); this.phase = 'defend'; this.press = []; this.lock = 0; view(1.05); await w.wait(.35);
    const reach = boss ? 235 : 175, rest = u.a.depth; u.a.depth = Math.max(...live.map(v => v.a.depth)) + 8; /* in front, so its wind-up is never hidden */ await w.move(u.a, t.a.x - u.a.x + reach, .42); let clean = true;
    for (const sw of mv.swings) {
      const [uw, uc] = CONTACT[u.id + ':' + sw.a], t0 = w.time, tf = sw.feint ? sw.feint + .22 : 0, ts = t0 + sw.w + tf + sw.h, tc = ts + sw.s, from = sw === mv.swings[0] ? 0 : uw * .35; this.incoming = tc; S.windup(); const base = u.a.ox, col = boss ? [.45, .8, 1] : [.6, .9, 1]; w.leanX = t.a.x - u.a.x < 0 ? -26 : 26;
      void w.tween(sw.w + tf + sw.h + sw.s, () => { const n = w.time, a = n - t0, fake = uw + (uc - uw) * .38; u.a.set(sw.a, a < sw.w ? from + (uw - from) * Math.sin(a / sw.w * 1.5708) : a < sw.w + tf ? (q => q < .22 ? uw + (fake - uw) * (q / .22) : fake + (uw - fake) * Math.min(1, (q - .22) / (sw.feint! * .8)))(a - sw.w) : n < ts ? uw : uw + (uc - uw) * Math.min(1, (n - ts) / sw.s) ** 1.35);
        // The body never freezes: it coils back all through the wind-up and hold, then travels forward with the blow.
        const r = Math.max(0, Math.min(1, (n - ts) / sw.s)), coil = Math.min(1, a / (sw.w + tf + sw.h)); u.a.ox = base + (boss ? 30 : 22) * Math.sin(coil * 1.5708) * (1 - r) - (boss ? 62 : 48) * r ** 1.5;
        // The honest signs. Camera, light on the edge and rising air belong to real blows only, never to a feint.
        if (n >= ts) { w.lean = r ** 1.4; u.a.trail = { a: sw.a, from: Math.max(uw, u.a.u! - .3), to: u.a.u!, k: 1.4, col }; } });
      void w.wait(ts - t0).then(() => S.incoming(sw.s));
      await w.wait(swingTime(sw) + .055); const pr = this.press.filter(p => p.k === 'parry').some(p => p.t > tc - .15 * D.w && p.t < tc + .055), nar = this.guard.some(v => s.held[v.id as HeroId] === 'narrow'), prn = nar ? this.press.some(p => p.k === 'parry' && p.t > tc - .10 * D.w && p.t < tc + .055) : pr, dg = this.press.some(p => p.k === 'dodge' && p.t > tc - .28 * D.w && p.t < tc + .055);
      const first = this.guard.find(v => v.hp > 0); if (!first) break;
      if (prn) { s.stats.parry++; S.parry(); w.stop = .1; w.shake = 16; for (const v of this.guard) if (v.hp > 0) { v.ap = Math.min(9, v.ap + 1); const x = v.a.x + 62, y = v.a.y - 150; w.burst(x, y, 30, [1, .85, .45, 0], 620); w.burst(x, y, 5, [1, .8, .5, 0], 60, 'dot', 0); this.float(v, 'Parry', 'good'); if (s.held[v.id as HeroId] === 'unbowed') { v.hp = Math.min(v.max, v.hp + v.max * .1); } } this.lock = 0; }
      else if (dg) { clean = false; s.stats.dodge++; for (const v of this.guard) if (v.hp > 0) this.float(v, 'Dodged'); }
      else { clean = false; if (this.press.some(p => p.k === 'parry')) for (const v of this.guard) { if (v.hp > 0) this.float(v, 'Early', 'miss'); } else this.landed = w.time; S.hit(); w.stop = .07; w.shake = 26; for (const v of this.guard) if (v.hp > 0) { v.a.play('hit', .5); w.burst(v.a.x, v.a.y - 130, 18, [1, .35, .2, 0]); this.hurt(v, sw.dmg * D.d * (.93 + Math.random() * .14), 'hurt'); } }
      this.hud(); this.press = []; if (this.guard.every(v => v.hp <= 0)) break; void w.wait(.3).then(() => { for (const v of this.guard) if (v.hp > 0 && w.time > this.lock) v.a.play('idle', 1.5, true); });
      const s0 = w.time; void w.tween(.22, () => { u.a.set(sw.a, uc + (1 - uc) * .5 * Math.min(1, (w.time - s0) / .22)); }); await w.wait(.1);
    }
    this.phase = 'none'; $('fight').classList.remove('defend');
    if (clean) { const c = this.guard.find(v => v.hp > 0)!; await w.wait(.12); this.call('Counterattack'); s.stats.counter++; w.slow = .55; w.to.z *= 1.14; c.a.play('atk', .62); S.windup(); await w.wait(.37); w.slow = 1; S.slash(); S.perfect(); w.stop = .13; w.shake = 34; u.a.play('hit', .6); w.burst(u.a.x + u.a.ox - 30, u.a.y - 150, 40, [1, .8, .4, 0], 700); this.hurt(u, 44 * (s.held[c.id as HeroId] === 'narrow' ? 2 : 1) * (s.held[c.id as HeroId] === 'embers' ? 1.4 : 1) * (u.mark ? 1.35 : 1), 'crit'); await w.wait(.45); c.a.play('idle', 1.5, true); }
    if (u.hp > 0) { u.a.play('idle', 2, true); } view(); await w.move(u.a, 0, .45); u.a.depth = rest; for (const v of this.us) if (v.side === 'hero' && v.hp > 0) v.a.play('idle', 1.5, true);
  }
}
