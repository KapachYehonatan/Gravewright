const{chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');const D=__dirname;
const F=(n,f)=>{const d=D+'/node_modules/@fontsource/'+n+'/files/';return fs.readdirSync(d).filter(x=>x.endsWith('.woff2')&&/latin-(400|700)-normal/.test(x)&&!/ext/.test(x)).map(x=>`@font-face{font-family:${f};font-weight:${/700/.test(x)?700:400};src:url(file://${d+x})}`).join('')};
const U=n=>`file://${D}/${n}.png`,O=n=>`file://${D}/../out/${n}_f.png`;
const css=F('philosopher','Ph')+F('almendra','Al')+`*{box-sizing:border-box;margin:0}body{width:900px;height:405px;overflow:hidden;position:relative;font-family:Ph;color:#eadbbb}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.a{position:absolute}
.b{position:absolute;filter:drop-shadow(0 2px 5px #0009)}.b img{width:100%;display:block}
.lab{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:14px;text-shadow:0 1px 3px #000,0 0 8px #000}
.bar{position:relative;height:11px;margin-top:3px}.bar i{position:absolute;inset:0;background-size:100% 100%}
.nm{font-size:15px;text-shadow:0 1px 3px #000,0 0 7px #000}`;
const btn=(n,x,y,s,l='',c='',o=1)=>`<div class=b style="right:${x}px;bottom:${y}px;width:${s}px;opacity:${o}"><img src="${U(n)}">${l?`<div class=lab style="top:${s+1}px">${l}</div>`:''}${c?`<div class=a style="right:-3px;top:-4px;font:700 14px Ph;text-shadow:0 0 4px #000,0 0 4px #000,0 1px 2px #000">${c}</div>`:''}</div>`;
const bar=(w,p,c)=>`<div class=bar style="width:${w}px"><i style="background-image:url(${U('dark')});opacity:.75"></i><i style="background-image:url(${U(c)});width:${p}%;inset:1px auto 1px 2px"></i></div>`;
const pips=(n,m)=>`<div style="margin-top:3px">${[...Array(m)].map((_,i)=>`<span style="display:inline-block;width:9px;height:9px;margin-right:5px;transform:rotate(45deg);background:${i<n?'#e0a748':'#1a1411aa'};box-shadow:0 0 ${i<n?6:0}px #e0a748aa,0 0 0 1px #0007"></span>`).join('')}</div>`;
const P={
explore:`<img class=bg src="${O('village')}"><div class=a style="left:44px;bottom:36px;width:96px;height:96px;border-radius:50%;background:radial-gradient(#0d0a0800 52%,#e9d9b433 60%,#e9d9b40d 70%,#0000 72%)"></div><div class=a style="left:82px;bottom:78px;width:42px;height:42px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f1e2bf99,#b79b6a66 60%,#6b553655)"></div>${btn('i_talk',46,48,62,'Talk')}`,
battle:`<img class=bg src="${O('battle')}"><div class=a style="inset:0;background:linear-gradient(#0000 62%,#0a0807b8)"></div>
<div class=a style="left:34px;bottom:20px;display:flex;gap:26px"><div><div class=nm>Sava</div>${bar(128,78,'red')}${pips(4,6)}</div><div><div class=nm>Tur</div>${bar(128,56,'red')}${pips(2,6)}</div></div>
<div class=a style="right:120px;top:12px;width:200px;text-align:center"></div>
<div class=a style="left:50%;top:14px;transform:translateX(-50%);text-align:center"><div class=nm style="font-family:Al;font-size:19px">The Unburied</div>${bar(230,64,'bone')}</div>
${btn('i_parry',34,28,74,'')}${btn('i_dodge',122,24,56,'')}`,
turn:`<img class=bg src="${O('turn')}"><div class=a style="inset:0;background:linear-gradient(#0000 58%,#0a0807cc)"></div>
<div class=a style="left:34px;bottom:20px"><div class=nm>Sava</div>${bar(150,78,'red')}${pips(4,6)}</div>
${btn('i_thrust',262,34,62,'Thrust')}${btn('i_sweep',186,34,62,'Sweep','2')}${btn('i_mark',110,34,62,'Seal','3')}${btn('i_horn',34,34,62,'Horns','6',.5)}`,
menu:`<img class=bg src="${O('menu')}"><div class=a style="left:62px;top:min(40px,8vh);font-family:Al;font-size:46px;line-height:.95;color:#eedfbd;text-shadow:0 2px 12px #000">Blood of<br>Velmar</div>
<div class=a style="left:62px;top:min(156px,37vh);font-size:23px;line-height:min(41px,9.4vh)">${['Continue','Map','Letters','Abilities','Glossary'].map((t,i)=>`<div style="position:relative;color:${i?'#cdbd9a':'#fff0cd'}">${i?'':`<div class=a style="left:-22px;top:calc(50% - 16px);width:190px;height:33px;background:url(${U('red')}) 0 0/100% 100%;opacity:.9"></div>`}<span style="position:relative">${t}</span></div>`).join('')}</div>
<div class=a style="left:62px;bottom:16px;font-size:14px;color:#a89a7c">Settings</div>`};
(async()=>{const b=await chromium.launch();const out=process.argv[2];fs.mkdirSync(out,{recursive:true});await Promise.all(Object.keys(P).map(async k=>{const p=await b.newPage({viewport:{width:900,height:405},deviceScaleFactor:3});const f=`${D}/_${k}.html`;fs.writeFileSync(f,`<meta charset=utf8><style>${css}</style>${P[k]}`);await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${k}.jpg`,type:'jpeg',quality:91});await p.addStyleTag({content:'body{width:667px;height:375px}'});await p.setViewportSize({width:667,height:375});await p.screenshot({path:`${out}/_small_${k}.png`})}));await b.close()})()
