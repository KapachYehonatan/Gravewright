import {pg,step,shot,end} from './harness.mjs'; await pg.click('#go'); await step(1);
for(let i=0;i<90&&await pg.evaluate(()=>GW.state!=='walk');i++){await pg.keyboard.press('Space');await step(.1)}
await pg.evaluate(()=>{const f=GW.save.flags;f.job=f.tam=f.tamgate=f.m1=f.duo=1;GW.hero.x=45.3*120;GW.save.held.hero='embers';window.lose=location.hash==='#lose';
 window.bot=()=>{const B=GW.B,w=GW.w,m=document.getElementById('menu'); if(B.phase==='menu'&&m.classList.contains('on')){const bs=[...m.querySelectorAll('.abl')].filter(x=>x.getAttribute('aria-disabled')!=='true');bs[window.lose?0:bs.length-1].click()} if(B.phase==='strike'&&!B.press.length&&!window.lose){if(w.time>=B.landing-.02&&w.time<B.landing+.05)B.input('tap')} if(B.phase==='defend'&&w.time>B.incoming-.07&&w.time<B.incoming&&!window.lose&&Math.random()<.55)B.input('parry'); if(document.getElementById('talk').classList.contains('on'))document.getElementById('talk').click(); }});
if(process.argv[2]==='lose')await pg.evaluate(()=>{window.lose=true;GW.save.hp.hero=40;GW.save.hp.candle=30});
await pg.keyboard.down('ArrowRight'); for(let i=0;i<40&&await pg.evaluate(()=>GW.state==='walk');i++)await step(.1); await pg.keyboard.up('ArrowRight');
const until=async(f,m=30)=>{for(let i=0;i<m*20;i++){if(await pg.evaluate(f))return true;await pg.evaluate(()=>bot());await step(.05,.025)}return false};
await until(()=>GW.B.us.length&&GW.B.phase==='menu'); await step(.6); const P=process.argv[2]||'w'; await shot('c1'+P); await until(()=>GW.B.phase==='defend'&&GW.w.time>GW.B.incoming-.2&&GW.w.time<GW.B.incoming); await shot('c2'+P);
const ch=()=>document.getElementById('choice').classList.contains('on'); let i=0; for(;i<14;i++)if(await until(()=>document.getElementById('choice').classList.contains('on'),10))break; await shot('c3'+P);
console.log(await pg.evaluate(()=>JSON.stringify([GW.state,GW.B.us.map(u=>[u.id,Math.round(u.hp)]),GW.save.stats,GW.w.time|0]))); await pg.click('#choice button'); 
if(P==='w'){await until(()=>document.getElementById('end').classList.contains('on'));await step(.5);await shot('c4w')} else {await step(1.5);await shot('c4lose')} await end();
