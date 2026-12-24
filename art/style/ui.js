const fs=require('fs'),{chromium}=require('playwright');
const F=(n,w)=>`node_modules/@fontsource/${n}/files/${n}-latin-${w}-normal.woff2`;
const ff=[['ruslan-display',400],['philosopher',400],['philosopher',700],['grenze-gotisch',400],['grenze-gotisch',700],['marck-script',400],['kurale',400]].filter(([n,w])=>fs.existsSync(F(n,w))).map(([n,w])=>`@font-face{font-family:"${n}";font-weight:${w};src:url(${F(n,w)})}`).join('');
// icons on a 100x100 grid, solid silhouettes
const I={
 spear:'<path d="M12 82 66 28l6 6L18 88z"/><path d="M62 24 92 8 76 38 66 44 56 34z"/><path d="M50 32l18 18-5 4-17-17z"/>',
 antler:'<path d="M46 92C44 70 30 64 22 48 14 34 16 20 20 10c2 12 4 18 9 24 0-10 2-16 6-22 0 14 0 22 3 32 6 8 9 12 12 20 3-8 6-12 12-20 3-10 3-18 3-32 4 6 6 12 6 22 5-6 7-12 9-24 4 10 6 24-2 38-8 16-22 22-24 44z"/>',
 flask:'<path d="M40 8h20v8h-4v16c14 6 24 18 24 34 0 18-14 28-30 28S20 84 20 66c0-16 10-28 24-34V16h-4z"/><path class="cut" d="M30 62c8-6 14 4 20 0s12-6 20 0c0 14-8 22-20 22S30 76 30 62z"/>',
 axe:'<path d="M26 92 62 20l8 4-36 72z"/><path d="M58 14c16-8 30-2 36 8-10 2-14 14-8 26-14 0-28-6-36-18z"/>',
 eye:'<path d="M6 50C22 26 36 18 50 18s28 8 44 32C78 74 64 82 50 82S22 74 6 50z"/><circle class="cut" cx="50" cy="50" r="20"/><circle cx="50" cy="50" r="10"/>',
 letter:'<path d="M8 22h84v58H8z"/><path class="cut" d="M12 26l38 30 38-30v6L50 63 12 32z"/><circle class="cut" cx="50" cy="58" r="9"/>',
 map:'<path d="M8 22l28-10 28 10 28-10v66L64 88 36 78 8 88z"/><path class="cut" d="M34 18h4v58h-4zM62 24h4v58h-4z"/>',
 bag:'<path d="M20 38h60l8 52H12z"/><path d="M32 40c0-34 36-34 36 0h-7c0-24-22-24-22 0z"/><path class="cut" d="M20 52c20 14 40 14 60 0l1 7c-20 13-42 13-62 0z"/>',
 book:'<path d="M50 24C38 14 22 14 8 18v62c14-4 30-4 42 6 12-10 28-10 42-6V18c-14-4-30-4-42 6z"/><path class="cut" d="M48 28h4v50h-4z"/>'};
const ic=(n,s=60)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 100 100">${I[n]}</svg>`;
const T={
 a:{name:'Carved',title:"'grenze-gotisch'",body:"'grenze-gotisch'",css:`
  :root{--ink:#1B1714;--pa:#EBDDBE;--ac:#B8321F;--go:#DD9A2B}
  .btn{background:var(--pa);border:5px solid var(--ink);box-shadow:0 0 0 5px var(--pa),0 0 0 9px var(--ink);border-radius:14px 9px 16px 8px;color:var(--ink)}.btn .cut{fill:var(--pa)}
  .btn.on{background:var(--ac);color:var(--pa)}.btn.on .cut{fill:var(--ac)}
  .frame{background:#1B1714}.panel{background:var(--pa);color:var(--ink)}.bar i{background:var(--ac)}.bar{background:var(--ink);border:3px solid var(--ink);outline:3px solid var(--pa);border-radius:2px}
  .stick{border:6px solid var(--ink);outline:4px solid var(--pa)}.stick b{background:var(--pa);border:5px solid var(--ink)}
  .lab{color:var(--ink);background:var(--pa);border:3px solid var(--ink);padding:0 14px 3px}.pip{background:var(--pa);border:3px solid var(--ink)}.pip.f{background:var(--go)}
  h1{font-weight:700;color:var(--ac)}.tab{color:var(--pa)}.tab.on{background:var(--pa);color:var(--ink)}.tab.on .cut{fill:var(--pa)}.tab .cut{fill:#1B1714}.orn{color:var(--pa)}.me{color:var(--ac)}`},
 b:{name:'Lacquer',title:"'ruslan-display'",body:"'philosopher'",css:`
  :root{--ink:#07080B;--pa:#F7E6BF;--ac:#D9361F;--go:#F2C66B}
  .btn{border-radius:50%;color:#F9D88A;background:radial-gradient(circle at 35% 28%,#3a4a55 0,#10161c 34%,#050608 75%);border:3px solid var(--go);box-shadow:0 0 0 5px #07080B,0 0 0 7px #b98a3c,0 14px 26px #000a,inset 0 0 0 5px #07080B,inset 0 0 0 6px #b98a3c}.btn .cut{fill:#0b0e13}
  .btn.on{background:radial-gradient(circle at 35% 28%,#ff8a5c 0,#c4281a 38%,#5c0b0a 90%);color:#FFF0C4}.btn.on .cut{fill:#a5201a}
  .frame{background:radial-gradient(ellipse at 40% 30%,#141b22,#06070a 70%)}.panel{background:linear-gradient(160deg,#5c0f0d,#2c0606);color:var(--pa);border:2px solid var(--go);box-shadow:inset 0 0 0 8px #2a0505,inset 0 0 0 9px #b98a3c}
  .bar{background:#07080Bcc;border:1.5px solid var(--go);border-radius:20px}.bar i{background:linear-gradient(#ff7a4d,#c4281a);border-radius:20px}
  .stick{border:2px solid #F2C66Bcc;box-shadow:inset 0 0 0 6px #07080B66,inset 0 0 0 7px #F2C66B88}.stick b{background:radial-gradient(circle at 35% 28%,#ff8a5c,#c4281a 45%,#5c0b0a);border:2px solid var(--go)}
  .lab{color:#FBE3A6;text-shadow:0 2px 6px #000,0 0 14px #000}.pip{background:#07080B;border:2px solid var(--go)}.pip.f{background:radial-gradient(circle at 35% 30%,#fff3c9,#e2a63c)}
  h1{color:#FFD98A;font-weight:400}.tab{color:#c79a55}.tab.on{color:#FFE7AE;border-bottom:3px solid var(--go)}.tab .cut{fill:#0b0e13}.orn{color:#d9a94e}.me{color:#ff5a35}`},
 c:{name:'Ink',title:"'marck-script'",body:"'kurale'",css:`
  :root{--ink:#2A1A14;--pa:#EAD9B4;--ac:#A81E18;--go:#C9902F}
  .btn{border-radius:47% 53% 50% 50%/52% 48% 54% 46%;color:#4d0806;background:radial-gradient(circle at 38% 30%,#e0584a 0,#b3231c 30%,#8c1512 68%,#6d0d0c);box-shadow:0 0 0 7px #9c1a16,0 5px 14px #2a1a1488,inset 0 0 0 5px #7b100e,inset 5px 6px 10px #ffb9a055}.btn .ic{filter:drop-shadow(0 1.5px 0 #f08a78)}.btn .cut{fill:#a81f19}
  .btn.off{background:radial-gradient(circle at 38% 30%,#6d5a4c,#46352b 45%,#2e211b);box-shadow:0 0 0 7px #3a2a22,0 5px 14px #2a1a1488,inset 0 0 0 5px #2a1c16;color:#1c110d}.btn.off .ic{filter:drop-shadow(0 1.5px 0 #9a8370)}.btn.off .cut{fill:#46352b}
  .frame{background:#3b2a20 radial-gradient(ellipse at 50% 40%,#5a4232,#2a1c15)}.panel{background:var(--pa) url(../out/paper.png);color:var(--ink);box-shadow:0 10px 30px #0008}
  .bar{background:none;border-bottom:2px solid var(--ink)}.bar i{background:var(--ac);border-radius:30% 60% 40% 70%/60% 90% 40% 80%;opacity:.9}
  .stick{border:3px solid #2A1A14;border-radius:49% 51% 52% 48%/51% 49% 51% 49%!important}.stick b{background:#2A1A14cc;border-radius:47% 53% 50% 50%/52% 48% 54% 46%}
  .lab{color:var(--ink);font-size:36px!important;text-shadow:0 0 8px #EAD9B4,0 0 8px #EAD9B4,0 0 3px #EAD9B4}.pip{border:2.5px solid var(--ink);background:none}.pip.f{background:var(--ink)}
  h1{color:var(--ac);font-weight:400}.tab{color:#cdb68c}.tab.on{color:#f6e7c4}.tab .cut{fill:#3b2a20}.tab.on::after{content:"";display:block;height:5px;background:#A81E18;border-radius:50% 40% 60% 30%;margin-top:4px}.orn{color:#EAD9B455}.me{color:var(--ac)}`}};
const base=`*{box-sizing:border-box;margin:0}body{width:1920px;height:864px;overflow:hidden;position:relative;background:#000}.bg{position:absolute;inset:0;width:1920px;height:864px}.ic{fill:currentColor;display:block}.btn{position:absolute;display:grid;place-items:center}.stick{position:absolute;border-radius:50%}.stick b{position:absolute;border-radius:50%}.bar{height:14px;position:relative}.bar i{position:absolute;inset:0 auto 0 0}.abs{position:absolute}.pip{display:inline-block;width:20px;height:20px;border-radius:50%;margin-right:9px}`;
const orn=(w,h)=>{let s='';for(let x=20;x<w-20;x+=80)s+=`<path d="M${x} ${h/2}q20-${h*.45} 40 0t40 0" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="${x+20}" cy="${h/2+5}" r="4.5"/><circle cx="${x+60}" cy="${h/2-5}" r="4.5"/><path d="M${x+20} ${h*.18}l5 6-5 6-5-6z"/><path d="M${x+60} ${h*.68}l5 6-5 6-5-6z"/>`;return `<svg class="orn" style="fill:currentColor" width="${w}" height="${h}">${s}</svg>`};
const btn=(x,y,s,i,c='')=>`<div class="btn ${c}" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px">${ic(i,s*.56)}</div>`;
const page=(t,k)=>{const C=T[t],off=t=='c'?'off':'';let b=`<img class="bg" src="../out/${t}_${k}.png">`;
 if(k=='explore')b+=`<div class="stick" style="left:120px;top:570px;width:210px;height:210px;opacity:.8"><b style="left:88px;top:44px;width:92px;height:92px"></b></div>${btn(1676,640,112,'eye','on')}`;
 if(k=='battle')b+=`<div class="abs" style="left:92px;bottom:42px;width:560px;display:flex;gap:44px"><div style="width:270px"><div class="bar"><i style="width:74%"></i></div><div style="margin-top:14px"><span class="pip f"></span><span class="pip f"></span><span class="pip f"></span><span class="pip"></span><span class="pip"></span></div></div><div style="width:190px;opacity:.85"><div class="bar"><i style="width:91%"></i></div></div></div>${btn(1722,650,132,'spear','on')}${btn(1580,712,100,'antler',off)}${btn(1748,520,100,'flask',off)}`;
 if(k=='map'){const L=[['The Autumn Valley',330,566],['The Great Houses',250,100],['The River City',905,395],['The Marsh Villages',1130,560],['The Front Line',1115,215],['Beyond the Mountains',600,8]];const S=1390/1920;
  b=`<div class="frame abs" style="inset:0"></div><div class="abs" style="left:40px;top:14px;display:flex;gap:26px">${[['map','Map'],['letter','Letters'],['antler','Blood'],['bag','Satchel'],['book','Glossary']].map(([i,n],j)=>`<div class="tab ${j?'':'on'}" style="padding:12px 20px"><div style="display:flex;gap:14px;align-items:center;font:${t=='c'?38:32}px ${C.title}">${ic(i,36)}${n}</div></div>`).join('')}</div>
  <div class="abs" style="left:40px;top:112px;width:1390px;height:${Math.round(864*S)}px;overflow:hidden;${t=='b'?'border:2px solid #F2C66B;box-shadow:0 0 0 7px #07080B,0 0 0 9px #b98a3c':t=='a'?'border:6px solid #EBDDBE':'box-shadow:0 12px 34px #000a;transform:rotate(-.5deg)'}"><img src="../out/${t}_map.png" style="width:1390px;display:block">${L.map(([n,x,y])=>`<div class="lab abs" style="left:${x}px;top:${y}px;transform:translateX(-50%);white-space:nowrap;font:${t=='b'?25:28}px ${C.title}">${n}</div>`).join('')}
  <svg class="me abs" style="left:512px;top:392px;fill:currentColor" width="60" height="60" viewBox="0 0 60 60"><path d="M30 2l28 28-28 28L2 30z" fill="${t=='b'?'#F9D88A':t=='a'?'#1B1714':'#EAD9B4'}"/><path d="M30 9l21 21-21 21L9 30z"/><g transform="translate(14 12) scale(.32)" fill="${t=='b'?'#F9D88A':'#EBDDBE'}">${I.antler}</g></svg></div>
  <div class="abs" style="left:40px;top:768px">${orn(1390,64)}</div>
  <div class="panel abs" style="left:1480px;top:${t=='c'?86:112}px;width:400px;height:712px;padding:46px 42px;${t=='c'?'transform:rotate(1.1deg)':''}"><h1 style="font:${t=='c'?50:t=='a'?'700 48':38}px/1.05 ${C.title}">To the child under the stone</h1><p style="font:${t=='a'?30:26}px/1.42 ${C.body};margin-top:26px">A nobleman's seal. No name on the outside, only a place: the graves past the bridge.</p><p style="font:${t=='a'?30:26}px/1.42 ${C.body};margin-top:20px">He paid three times the fee and would not look at you.</p><div style="position:absolute;left:42px;bottom:52px;display:flex;gap:26px;align-items:center"><div style="position:relative;width:96px;height:96px">${btn(0,0,96,'letter','on')}</div><span style="font:${t=='c'?38:t=='a'?34:28}px ${C.title}">Follow</span></div></div>`}
 return `<meta charset=utf8><style>${ff}${base}${C.css}</style>${b}`};
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1920,height:864}});
 for(const t of 'abc')for(const k of ['explore','battle','map']){fs.writeFileSync(`p_${t}_${k}.html`,page(t,k));await p.goto('file://'+__dirname+`/p_${t}_${k}.html`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);await p.screenshot({path:`../out/ui_${t}_${k}.jpg`,type:'jpeg',quality:92})}
 await br.close()})();
