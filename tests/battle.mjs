import {pg,step,shot,end} from './harness.mjs'; const boss=process.argv[2]==='boss';
await pg.evaluate(b=>{GW.w.wait; },boss); await pg.click('#go'); await step(1.2); for(let i=0;i<90&&await pg.evaluate(()=>GW.state!=='walk');i++){await pg.keyboard.press('Space');await step(.1)}
await pg.evaluate(b=>{const f=GW.save.flags; f.job=f.tam=f.tamgate=1; if(b){f.m1=f.duo=1;GW.hero.x=45.2*120}else GW.hero.x=27*120;
 window.bot=(skill)=>{const B=GW.B,w=GW.w; const m=document.getElementById('menu'); if(B.phase==='menu'&&m.classList.contains('on')&&!window.hold){const bs=[...m.children].filter(x=>!x.disabled);bs[bs.length-1].click()} if(B.phase==='strike'&&!B.press.length){const r=w.rings[w.rings.length-1]; if(r&&w.time>=r.t1-.02&&w.time<r.t1+.05)B.input('tap')} if(B.phase==='defend'&&B.incoming&&w.time>B.incoming-.07&&w.time<B.incoming&&!window.miss)B.input('parry'); if(document.getElementById('talk').classList.contains('on'))document.getElementById('talk').click(); }},boss);
const run=async(s)=>{for(let i=0;i<s*40;i+=2){await pg.evaluate(()=>bot());await step(.05,.025)}};
await pg.keyboard.down('ArrowRight'); for(let i=0;i<40&&await pg.evaluate(()=>GW.state==='walk');i++)await step(.1); await pg.keyboard.up('ArrowRight'); await pg.evaluate(()=>{hold=true}); 
const until=async(f,m=30)=>{for(let i=0;i<m*20;i++){if(await pg.evaluate(f))return true;await pg.evaluate(()=>bot());await step(.05,.025)}return false};
console.log(await until(()=>GW.B.phase==='menu')); await step(.5); await shot('b1menu'); await pg.evaluate(()=>{hold=false});
await until(()=>GW.B.phase==='strike'&&GW.w.rings.length&&GW.w.time>GW.w.rings[0].t1-.2); await shot('b2strike'); await until(()=>GW.w.stop>0); await shot('b3hit');
await until(()=>GW.B.phase==='defend'&&GW.w.time>GW.B.incoming-.18&&GW.w.time<GW.B.incoming); await shot('b4defend'); await until(()=>GW.save.stats.parry>0); await step(.12,.02); await shot('b5parry'); await until(()=>GW.save.stats.counter>0); await step(.45,.02); await shot('b6counter');
const st=()=>pg.evaluate(()=>JSON.stringify({s:GW.state,us:GW.B.us.map(u=>[u.id,Math.round(u.hp),u.ap]),st:GW.save.stats,f:GW.save.flags,t:GW.w.time|0})); console.log(await st());
for(let i=0;i<8;i++){ if(await until(()=>GW.state==='walk'||document.getElementById('choice').classList.contains('on'),12))break; } console.log(await st()); await shot('b7end'); await end();
