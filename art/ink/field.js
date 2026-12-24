// The walled field in the first snow: fifteen small stones, one gap, and a wall that keeps the wind off them.
// node field.js <velmar/public> [proof]   Writes public/f/*.svg, public/v/lych.svg and src/field.json, so the game walks on exactly what is drawn.
const fs=require('fs');const L=require('./lib'),P=require('./parts'),S=require('./sava');const out=process.argv[2]||'out/field';fs.mkdirSync(out+'/f',{recursive:true});fs.mkdirSync(out+'/v',{recursive:true});
const{g,flat,shape,line,rect,hatch,dot,rr,srand}=L;const{poly,puff,tuft}=P;const{lozenge}=S;L.setInk('#1f1613');L.setWM(1);
const W=1400,H=1080,box={},C='#f7ecd2',G='#e3b04b',RED='#bf3423',TEAL='#2b6e73',SNOW='#eef1ee',SNOW2='#c3cfe0',WALL='#8f8a9c',WALL2='#6d6880',EARTH='#b98d4a',EARTH2='#96692f',WOOD='#7d4a2a';
const svg=(x,y,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
const B=(n,x,y,w,h,b)=>{fs.writeFileSync(`${out}/f/${n}.svg`,svg(x,y,w,h,b));box[n]=[w,h,-x,-y]};
const X0=110,X1=1290,Y0=350,Y1=990,DOOR=700;
/** Where every stone stands. The rows run from the gate (oldest) to the rowans (newest). */
const ROWS=[['a',850,[330,540,860,1060]],['b',716,[300,520,760,1000]],['c',582,[350,560,790,1010]],['d',450,[320,540,770,990]]],stones=[];srand(5);
for(const[r,y,xs]of ROWS)xs.forEach((x,i)=>stones.push({id:r+(i+1),x,y:Math.round(y+rr(-9,9)),v:(i+r.charCodeAt(0))%4}));const gap=stones.find(s=>s.id==='c3');
// a wall of field stones, seen from the front, with snow along the top
function wall(x0,x1,y,h,seed){srand(seed);let s=rect(x0,y-h,x1-x0,h,WALL2);for(let r=0,Y=y-h+4;Y<y-6;r++,Y+=19){let x=x0-rr(0,20);while(x<x1){const w=rr(26,54),a=Math.max(x0+1,x+1.5),b=Math.min(x1-1,x+w-1.5);if(b-a>8)s+=shape([[a,Y+9],[a+4,Y+1],[(a+b)/2,Y-1],[b-3,Y+1],[b,Y+9],[b-4,Y+16],[(a+b)/2,Y+17],[a+3,Y+16]],r%2^(w>40)?WALL:'#a39dad',{w:1.3});x+=w}}
 const p=[[x0-3,y-h+7,1]];for(let x=x0;x<=x1;x+=34)p.push([x,y-h-rr(7,13)]);p.push([x1+3,y-h+7,1]);for(let x=x1-16;x>x0;x-=36)p.push([x,y-h+rr(3,10)]);return s+line([[x0,y],[x1,y]],3,{taper:[0,0]})+line([[x0,y-h],[x0,y]],3,{taper:[0,0]})+line([[x1,y-h],[x1,y]],3,{taper:[0,0]})+shape(p,SNOW,{w:2})}
function ground(){srand(31);let o=rect(0,0,W,H,'#d9b7a0');
 // the sky of a first snow: flat bands, no sun
 [['#8fa6bd',0],['#a9bac6',54],['#e6d3b4',104],['#f0b98a',148]].forEach(([c,y])=>o+=rect(0,y,W,80,c)+line([[0,y],[W*.3,y+rr(-3,3)],[W*.7,y+rr(-3,3)],[W,y]],1.6,{col:'#6d7f96'}));
 // hills, and the great house looking down
 o+=shape([[-20,240,1],[-20,186],[180,150],[420,176],[700,138],[980,120],[1220,140],[1430,176],[1430,240,1]],'#7d7197',{w:2.4,inside:Array.from({length:60},()=>{const x=rr(0,W),y=rr(150,230);return line([[x,y],[x+rr(10,26),y+rr(3,9)]],1.4,{col:'#5f5580'})}).join('')});
 for(const[x,w,h,k]of[[1010,30,62,1],[1052,44,92,1.3],[1100,30,58,1],[1140,24,44,.8]]){o+=poly([[x-w/2,146],[x+w/2,146],[x+w/2,146-h],[x-w/2,146-h]],'#3a3357',2)+shape([[x-w/2-3,146-h,1],[x-w*.52,136-h],[x-w*.2,122-h],[x,108-h*k,1],[x+w*.2,122-h],[x+w*.52,136-h],[x+w/2+3,146-h,1]],TEAL,{w:2})+rect(x-3,146-h*.6,6,11,'#f6cf62')}
 o+=shape([[-20,Y0,1],[-20,232],[240,206],[560,226],[860,204],[1160,222],[1430,206],[1430,Y0,1]],'#a8553a',{w:2.4,inside:flat([[-20,250],[300,222],[700,240],[1100,226],[1430,232],[1430,262],[900,250],[400,254],[-20,280]],SNOW)});
 for(let i=0;i<15;i++){const x=rr(20,W-20);if(x>960&&x<1190)continue;o+=g(x,262+rr(-10,22),rr(.42,.6),i%3?P.fir({h:150,seed:i+3,snow:SNOW,c:'#2f5d5e',c2:'#1f444c'}):P.dead({h:130,seed:i,c:'#4e3a4a'}))}
 // outside the wall
 o+=rect(0,Y0,W,H-Y0,EARTH);for(let i=0;i<150;i++){const x=rr(0,W),y=rr(Y0,H);if(x>X0&&x<X1&&y<Y1)continue;o+=tuft(x,y,rr(.7,1.1),EARTH2)}
 // the field: old grass, with the first snow lying in flat patches
 let f=rect(X0,Y0,X1-X0,Y1-Y0,'#c79d57');for(let i=0;i<420;i++){f+=tuft(rr(X0,X1),rr(Y0+10,Y1),rr(.55,1),i%4?EARTH2:'#7d6a3a')}
 srand(33);for(const[x,y,a,b]of[[250,420,130,34],[640,404,170,26],[1090,420,150,36],[200,640,86,40],[460,650,150,30],[930,652,150,30],[1190,640,90,60],[430,790,130,28],[700,786,96,26],[1010,790,140,30],[230,930,110,34],[930,930,150,30],[1190,780,60,30]])f+=shape(puff(x,y,a,b,16,.1),SNOW2,{w:0})+shape(puff(x-3,y-4,a-4,b-3,16,.1),SNOW,{w:1.6,inside:Array.from({length:6},()=>{const X=x+rr(-.6,.4)*a,Y=y+rr(-.5,.5)*b;return line([[X,Y],[X+rr(12,30),Y+rr(-2,2)]],1.4,{col:SNOW2})}).join('')});
 // the path from the gate, trodden by one person for thirty years
 f+=P.road([[DOOR,Y1+20],[704,900],[690,800],[676,650],[664,520],[650,440],[640,412]],t=>26*Math.min(1,(1-t)*7+.06),{base:'#dcc08a',mark:'#a9803f',seed:9});for(const y of[868,734,600,470])f+=P.road([[250,y+18],[480,y+24],[676,y+20],[880,y+25],[1090,y+18]],t=>13*Math.min(1,Math.sin(Math.PI*Math.min(.999,Math.max(.001,t)))*4),{base:'#dcc08a',mark:'#a9803f',seed:y});
 // where the missing stone stood, and the marks of a sledge going away from it, up to the wall
 for(const d of[-15,15])f+=line([[gap.x+30+d,gap.y+4],[gap.x+88+d,gap.y-50],[gap.x+104+d,gap.y-140],[gap.x+112+d,Y0+6]],5,{taper:[.1,0],col:EARTH2})+line([[gap.x+32+d,gap.y+4],[gap.x+90+d,gap.y-50],[gap.x+106+d,gap.y-140],[gap.x+114+d,Y0+6]],1.6,{taper:[.1,0],col:'#6b4722'});
 f+=shape(puff(gap.x,gap.y+3,38,15,11,.14),EARTH2,{w:1.8})+poly([[gap.x-20,gap.y-3],[gap.x+20,gap.y-3],[gap.x+22,gap.y+9],[gap.x-22,gap.y+9]],'#4a2f22',2.2,hatch(gap.x-16,gap.y,gap.x+16,gap.y,8,2,9,1.2,{col:'#6b4722'}));
 // long blue shadows, away from the low light in the west
 for(const s of stones)if(s!==gap)f+=flat([[s.x+14,s.y+4],[s.x+22,s.y-8],[s.x+92,s.y+2],[s.x+104,s.y+12],[s.x+84,s.y+15]],'#8a6f86',.75);for(const[x,y]of[[196,430],[1200,436],[1160,560]])f+=flat([[x-8,y-2],[x+10,y-7],[x+150,y+16],[x+230,y+18],[x+150,y+27]],'#8a6f86',.75);
 // a low mound in front of every stone
 for(const s of stones)if(s!==gap)f+=shape([[s.x-34,s.y+4],[s.x-24,s.y-8],[s.x,s.y-11],[s.x+24,s.y-8],[s.x+34,s.y+4],[s.x+20,s.y+15],[s.x-20,s.y+15]],'#b98d4a',{w:1.6,inside:flat([[s.x-30,s.y-10],[s.x+16,s.y-12],[s.x+4,s.y-1],[s.x-26,s.y+4]],SNOW)+hatch(s.x-4,s.y+10,s.x+26,s.y+2,6,6,-5,1.1,{col:EARTH2})});
 // leaves blown in from the valley
 for(let i=0;i<90;i++){const x=rr(X0,X1),y=rr(Y0+20,Y1-10);f+=P.leaf(x,y,rr(3.4,5.4),rr(0,180),i%3?'#bf4a2a':'#e9b23f')}
 o+=`<clipPath id="ff"><path d="M${X0} ${Y0}H${X1}V${Y1}H${X0}Z"/></clipPath><g clip-path="url(#ff)">${f}</g>`;
 // the back wall, with an opening where the sledge went through
 o+=wall(X0,X1,Y0+8,62,2)+poly([[gap.x+84,Y0+9],[gap.x+148,Y0+9],[gap.x+148,Y0-44],[gap.x+84,Y0-44]],WOOD,2.6,[0,1,2,3].map(i=>line([[gap.x+99+i*13,Y0-44],[gap.x+99+i*13,Y0+9]],1.5)).join('')+poly([[gap.x+84,Y0-34],[gap.x+148,Y0-34],[gap.x+148,Y0-27],[gap.x+84,Y0-27]],'#a5683a',1.4)+poly([[gap.x+84,Y0-8],[gap.x+148,Y0-8],[gap.x+148,Y0-1],[gap.x+84,Y0-1]],'#a5683a',1.4));
 // side walls, seen from above
 for(const x of[X0,X1]){o+=poly([[x-13,Y0-54],[x+13,Y0-54],[x+13,Y1+4],[x-13,Y1+4]],WALL,2.6);for(let y=Y0-30;y<Y1;y+=26)o+=line([[x-12,y],[x+12,y+3]],1.5);const p=[[x-10,Y0-56,1]];for(let y=Y0-20;y<Y1;y+=40)p.push([x-9+rr(-3,3),y]);p.push([x+1,Y1,1]);for(let y=Y1-30;y>Y0-40;y-=44)p.push([x+4+rr(-4,4),y]);o+=shape(p,SNOW,{w:1.4})}
 return o}
B('f_ground',0,0,W,H,ground());
B('f_wallw',-6,-70,DOOR-60-X0+24,84,wall(0,DOOR-60-X0+12,0,46,4));B('f_walle',-6,-70,X1-DOOR-60+24,84,wall(0,X1-DOOR-60+12,0,46,6));
// ---------- the gate: two posts and a small roof with snow on it
const lych=()=>{let s='';for(const k of[-1,1])s+=poly([[k*56-8,4],[k*56+8,4],[k*56+7,-112],[k*56-7,-112]],WOOD,2.6,[0,1,2].map(i=>lozenge(k*56,-24-i*30,8,0,i%2?TEAL:RED,C)).join(''));return s+poly([[-86,-104],[86,-104],[52,-146],[-52,-146]],'#5e3722',2.8,Array.from({length:9},(_,i)=>line([[-76+i*19,-104],[-46+i*11.5,-146]],1.5)).join(''))+shape([[-88,-106,1],[-70,-128],[-52,-150],[0,-156],[52,-150],[70,-130],[60,-124],[40,-134],[14,-128],[-14,-136],[-44,-122],[-66,-112]],SNOW,{w:2})};
B('f_gate',-94,-162,188,172,lych());
// ---------- the stones. Four shapes, all smaller than a person's knee is high, and each with something somebody left there
const mossy=(p,c,in_,extra='')=>shape(p,c,{w:2.6,inside:hatch(8,-50,20,-6,9,-9,8,1.3,{col:'#6d6880'})+in_})+extra,ST='#b7b0ba';
const cap=(p)=>shape(p,SNOW,{w:1.7});
B('f_st0',-34,-74,68,82,mossy([[-21,3,1],[-22,-34],[-14,-54],[0,-60],[14,-54],[22,-34],[21,3,1]],ST,line([[-10,-34],[8,-34]],2)+line([[-11,-24],[4,-24]],2)+line([[-8,-14],[9,-14]],2),cap([[-18,-49],[-9,-61],[2,-66],[13,-59],[19,-46],[8,-52],[-4,-50]]))+line([[-22,-20],[0,-17],[22,-20]],3.6,{col:RED,taper:[0,0]})+line([[14,-18],[18,-8],[15,0]],2.8,{col:RED}));
B('f_st1',-34,-74,68,82,mossy([[-24,3,1],[-20,-50,1],[20,-52,1],[24,3,1]],'#a8a0b4',lozenge(0,-34,10,0,'#8f8a9c','#b7b0ba')+line([[-10,-16],[8,-16]],2),cap([[-23,-48],[-14,-58],[4,-60],[20,-58],[23,-49],[10,-46],[-6,-49]]))+shape([[16,2],[14,-10],[20,-16],[28,-11],[28,1]],'#e08a34',{w:1.8})+line([[21,-16],[22,-23]],2));
B('f_st2',-34,-84,68,92,mossy([[-15,3,1],[-15,-42,1],[15,-42,1],[15,3,1]],ST,line([[-7,-30],[7,-30]],2)+line([[-7,-20],[5,-20]],2),poly([[-26,-40],[26,-40],[0,-70]],'#8e4a35',2.4,line([[-13,-42],[0,-60]],1.4)+line([[13,-42],[0,-60]],1.4))+cap([[-28,-42],[-14,-58],[0,-76],[12,-62],[4,-58],[-8,-50],[-16,-42]])));
B('f_st3',-34,-74,68,82,mossy([[-23,3,1],[-24,-22],[-17,-42],[-6,-44],[0,-56],[7,-43],[18,-41],[24,-20],[22,3,1]],'#a8a0b4',line([[-10,-26],[10,-26]],2)+line([[-8,-15],[6,-15]],2),cap([[-22,-36],[-14,-48],[-4,-49],[0,-62],[8,-48],[19,-45],[21,-35],[8,-38],[-8,-37]]))+[[-19,-1],[-13,-4],[-7,0]].map(([x,y])=>dot(x,y,3.4,'#1f1613')+dot(x,y,2.3,RED)).join(''));
B('f_candle',-8,-20,16,24,shape([[-4,2,1],[-4,-12,1],[4,-12,1],[4,2,1]],'#f3e3b8',{w:1.8}));
// ---------- the rowans, the hut and the fire of the woman who looks after them
{srand(12);const tree=(seed)=>{srand(seed);let s=P.dead({h:172,seed,c:'#5a4338'});for(let i=0;i<17;i++){const a=rr(-2.75,-.4),r=rr(48,86),x=Math.cos(a)*r,y=-96+Math.sin(a)*r*.86;for(let k=0;k<6;k++)s+=dot(x+rr(-6,6),y+rr(-4,6),3.3,'#1f1613')+dot(x+rr(-6,6),y+rr(-4,6),2.6,k%3?RED:'#e0573a');if(i%4===0)s+=shape([[x-10,y-7],[x,y-13],[x+10,y-7],[x+3,y-4],[x-4,y-3]],SNOW,{w:1.2})}return s};B('f_rowan1',-110,-216,220,226,tree(12));B('f_rowan2',-110,-216,220,226,tree(17))}
{let s=poly([[-70,4],[70,4],[70,-74],[-70,-74]],'#a5683a',2.8,[0,1,2,3].map(i=>line([[-70,-14-i*18],[70,-14-i*18]],1.7)).join(''))+poly([[-24,4],[14,4],[14,-56],[-24,-56]],'#3a2338',2.4)+poly([[-28,-56],[18,-56],[18,-64],[-28,-64]],C,1.8,[-20,-8,4].map(x=>lozenge(x,-60,5,0,RED,G)).join(''))+poly([[30,-28],[56,-28],[56,-54],[30,-54]],'#f6cf62',2.2)+line([[43,-54],[43,-28]],2,{taper:[0,0]})+line([[30,-41],[56,-41]],2,{taper:[0,0]});
 s+=poly([[-90,-70],[90,-70],[58,-126],[-58,-126]],'#5e3722',2.8)+shape([[-94,-72,1],[-76,-102],[-58,-130],[0,-136],[58,-130],[78,-100],[94,-72,1],[70,-78],[46,-70],[20,-80],[-10,-72],[-40,-80],[-66,-71]],SNOW,{w:2.2,inside:Array.from({length:6},(_,i)=>line([[-60+i*20,-100+(i%2)*10],[-44+i*20,-102+(i%2)*10]],1.5,{col:SNOW2})).join('')})+poly([[34,-128],[50,-128],[50,-152],[34,-152]],WALL,2.2);B('f_hut',-98,-158,196,166,s)}
B('f_fire',-34,-30,68,38,shape([[-26,-14,1],[26,-14,1],[20,4],[-20,4]],'#3a3357',{w:2.6})+line([[-18,3],[-22,8]],3.4)+line([[18,3],[22,8]],3.4)+[-14,-4,6,15].map((x,i)=>dot(x,-15,5,'#1f1613')+dot(x,-15,3.6,i%2?'#e8812f':RED)).join(''));
B('f_bench',-50,-32,100,38,poly([[-40,4],[-32,4],[-32,-16],[-40,-16]],WOOD,2)+poly([[32,4],[40,4],[40,-16],[32,-16]],WOOD,2)+poly([[-46,-16],[46,-16],[46,-23],[-46,-23]],'#a5683a',2.2)+shape([[-46,-22],[-24,-29],[10,-27],[30,-23],[0,-20]],SNOW,{w:1.4}));
const PP=(n,o)=>B(n,-34,-140,68,150,P.person({walk:0,...o}));
PP('stana',{skirt:'#4a3a5e',coat:'#8f4a2c',coat2:C,head:'kerchief',kc:C,trim:RED,hair:'#d8d2c4',fur:true,seed:22,item:'staff'});PP('tur',{coat:'#40604a',cloak:'#2c4038',head:'hood',kc:'#2c4038',beard:'#8d8a80',trim:G,fur:true,seed:5});B('mhd',-16,-110,32,42,P.sava({only:'head'}));
// ---------- the way in, as it stands in the valley
fs.writeFileSync(`${out}/v/lych.svg`,svg(-110,-160,220,172,wall(-104,-52,2,50,8)+wall(52,104,2,50,9)+lych().replace(/$/,'')));
const obj=[['f_rowan1',196,430],['f_rowan2',1200,436],['f_rowan1',1160,560],['f_hut',1186,800],['f_fire',1120,880],['f_bench',210,560],['f_wallw',X0,Y1+22],['f_walle',DOOR+60,Y1+22],['f_gate',DOOR,Y1+20]].map(([n,x,y])=>({n,x,y})).concat(stones.filter(s=>s!==gap).map(s=>({n:'f_st'+s.v,x:s.x,y:s.y})));obj.sort((a,b)=>a.y-b.y);
const solid=[[1110,740,1262,804],[1092,866,1148,884],[164,544,256,564],...stones.filter(s=>s!==gap).map(s=>[s.x-22,s.y-6,s.x+22,s.y+5])],round=[[196,426,14],[1200,432,14],[1160,556,14]];
fs.writeFileSync(`${out}/../src/field.json`,JSON.stringify({W,H,K:{x0:0,y0:0,x1:0,y1:0,d0:0,d1:0},box,obj,solid,round,wins:[],room:[X0,Y0,X1,Y1],stones:stones.map(({id,x,y})=>({id,x,y}))}));
if(process.argv[3]=='proof'){fs.mkdirSync('/tmp/fv',{recursive:true});const inl=(n,d='f')=>fs.readFileSync(`${out}/${d}/${n}.svg`,'utf8').replace(/<svg[^>]*viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"[^>]*>/,(m,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">`);const all=[...obj,{n:'stana',x:1184,y:912},{n:'tur',x:600,y:940}].sort((a,b)=>a.y-b.y);
 fs.writeFileSync('/tmp/fv/p.html',`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`+inl('f_ground')+all.map(o=>g(o.x,o.y,1,inl(o.n))).join('')+g(170,190,1,inl('lych','v'))+'</svg>');require('./shot')([{html:'/tmp/fv/p.html',w:W,h:H,out:'/tmp/fv/p.jpg'}])}
