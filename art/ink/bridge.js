// The bridge of Rekava at noon: the lower town on the left, the lords' gate on the right, and a red ribbon in the middle that nobody may cross.
// node bridge.js <velmar/public>   Writes public/b/*.svg and src/bridge.json. Houses and people are borrowed from the city and the citadel, so run those first.
const fs=require('fs');const L=require('./lib'),P=require('./parts'),S=require('./sava');const out=process.argv[2]||'out/bridge';fs.mkdirSync(out+'/b',{recursive:true});
const{g,flat,shape,line,rect,hatch,dot,rr,srand,pick}=L;const{poly,puff}=P;const{lozenge}=S;L.setInk('#1f1613');L.setWM(1);
const W=1900,H=680,box={},from={},C='#f7ecd2',G='#e3b04b',RED='#bf3423',SNOW='#fdf6ea',SNOW2='#c9d3dc',ICE='#b9dedb',ICE2='#86bcc2',DEEP='#1f4f63',DEEP2='#2f6f80',STONE='#d8b48c',STONE2='#bb9270',STONE3='#e8cda6',PAVE='#e3c9ae',SKY='#f6d98a',SKY2='#f3c46e',E0={taper:[0,0],nib:.1};
const svg=(x,y,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
const B=(n,x,y,w,h,b)=>{fs.writeFileSync(`${out}/b/${n}.svg`,svg(x,y,w,h,b));box[n]=[w,h,-x,-y]};
const cap=(p,w=1.8)=>shape(p,SNOW,{w});const obj=[],solid=[],round=[];
const TOP=318,LOW=458,X0=330,X1=1570,MID=950;
{srand(12);let o=rect(0,0,W,140,SKY)+rect(0,0,W,34,SKY2);
 // noon: a small hard sun with folk rays, straight above the ribbon
 for(let i=0;i<24;i++){const a=i*.2618,r=i%2?46:58;o+=line([[MID+Math.cos(a)*32,82+Math.sin(a)*32],[MID+Math.cos(a)*r,82+Math.sin(a)*r]],3,{col:RED,taper:[0,.7]})}o+=dot(MID,82,26,'#1f1613')+dot(MID,82,23.4,'#fff3c4')+dot(MID,82,15,G)+lozenge(MID,82,8,0,RED,'#fff3c4');
 // far hills, and the citadel on its rock
 o+=shape([[-10,150,1],[-10,104],[180,86],[420,108],[700,92],[930,112],[1160,108],[1310,102],[1400,98],[1580,98],[1700,100],[1910,92,1],[1910,150,1]],'#8fb3b8',{w:2.2,inside:Array.from({length:30},()=>{const x=rr(0,W),y=rr(96,140);return line([[x,y],[x+rr(16,40),y+rr(-4,4)]],1.3,{col:'#6d979f'})}).join('')});
 for(const[x,h,c]of[[1352,30,'#8a5a78'],[1396,40,'#a3687f'],[1444,28,'#8a5a78'],[1488,46,'#a3687f'],[1534,30,'#8a5a78']])o+=poly([[x,104],[x+36,104],[x+36,102-h],[x,102-h]],c,2,rect(x+14,92-h*.6,7,10,'#4a2f4a'))+shape([[x-5,103-h,1],[x+18,80-h,1],[x+41,103-h,1]],'#2b6e73',{w:2});
 for(let i=0;i<13;i++){const x=330+i*78+rr(-14,14);if(Math.abs(x-MID)<80)continue;const h=rr(14,26),w=rr(30,44);o+=poly([[x,142],[x+w,142],[x+w,142-h],[x,142-h]],pick(['#d97b72','#e2a548','#6b8fba','#7a4a72','#4d9a98']),1.6,rect(x+w*.4,142-h*.7,5,7,'#4a2f3a'))+shape([[x-4,143-h,1],[x+w/2,143-h-rr(14,20),1],[x+w+4,143-h,1]],SNOW,{w:1.6})}
 // the river: ice, and the dark water that has been open since the night of the ferryman
 const river=(y0,y1,n)=>{let s=rect(0,y0,W,y1-y0,ICE);for(let i=0;i<n;i++){const x=rr(0,W),y=rr(y0+8,y1-4);s+=shape(puff(x,y,rr(34,110),rr(5,14),14,.12),i%3?SNOW:ICE2,{w:1.2})}for(let i=0;i<n*.8;i++){let x=rr(0,W),y=rr(y0+6,y1-6);const p=[[x,y]];for(let k=0;k<4;k++){x+=rr(16,44);y+=rr(-8,8);p.push([x,Math.max(y0+3,Math.min(y1-3,y))])}s+=line(p,1.6,{col:'#5b9aa5'})}return s};
 o+=river(140,TOP,22)+line([[0,140],[W,140]],2.4,{taper:[0,0]});
 const water=(pts)=>shape(pts,DEEP,{w:2.8,inside:Array.from({length:44},()=>{const x=rr(MID-190,MID+190),y=rr(140,H);return line([[x,y],[x+rr(10,26),y+rr(-3,3)],[x+rr(30,54),y]],2.2,{col:DEEP2})}).join('')+Array.from({length:14},()=>{const x=rr(MID-170,MID+170),y=rr(160,H);return shape(puff(x,y,rr(12,26),rr(4,8),9,.2),SNOW,{w:1.4})}).join('')});
 o+=water([[MID-34,139,1],[MID-54,180],[MID-40,214],[MID-76,250],[MID-66,290],[MID-92,TOP+4,1],[MID+88,TOP+4,1],[MID+70,282],[MID+80,240],[MID+44,204],[MID+52,170],[MID+34,139,1]]);
 o+=rect(0,LOW,W,H-LOW,ICE)+river(LOW,H,26);o+=water([[MID-120,LOW-4,1],[MID-128,520],[MID-160,560],[MID-150,610],[MID-190,H+4,1],[MID+180,H+4,1],[MID+168,620],[MID+130,570],[MID+138,520],[MID+116,LOW-4,1]]);
 // the banks
 const bank=(a,b)=>{let s=rect(a,TOP-26,b-a,LOW+36-TOP,SNOW)+line([[a,TOP-26],[b,TOP-26]],2.4,{taper:[0,0]});for(let i=0;i<4;i++)s+=shape(puff(a+(b-a)*rr(.25,.75),rr(350,430),rr(60,110),rr(16,28),18,.1),PAVE,{w:0});for(let y=TOP+10;y<LOW;y+=17)for(let x=a+8+(Math.round(y/17)%2)*17;x<b-14;x+=34)if(rr(0,1)<.6)s+=shape([[x-13,y+1],[x-9,y-6],[x+8,y-7],[x+14,y],[x+9,y+6],[x-8,y+6]],pick([PAVE,'#d9b89c',PAVE,STONE3]),{w:1.1});s+=poly([[a,LOW+10],[b,LOW+10],[b,LOW+78],[a,LOW+78]],STONE2,2.4,Array.from({length:4},(_,r)=>Array.from({length:12},(_,i)=>poly([[a+i*46+(r%2)*22,LOW+12+r*17],[a+i*46+42+(r%2)*22,LOW+12+r*17],[a+i*46+42+(r%2)*22,LOW+26+r*17],[a+i*46+(r%2)*22,LOW+26+r*17]],pick([STONE,STONE2,'#a97f62']),1.2)).join('')).join(''));return s+cap([[a-6,LOW+16,1],[a,LOW+4],[(a+b)/2,LOW-1],[b,LOW+4],[b+6,LOW+16,1],[(a+b)/2,LOW+11]],2)};
 o+=bank(-10,X0)+bank(X1,W+10);
 // the side of the bridge: three arches with their dark undersides, and pillars like boats
 let side=poly([[X0,LOW-4],[X1,LOW-4],[X1,LOW+58],[X0,LOW+58]],STONE,2.6,Array.from({length:4},(_,r)=>Array.from({length:32},(_,i)=>poly([[X0+i*42+(r%2)*20,LOW-2+r*16],[X0+i*42+38+(r%2)*20,LOW-2+r*16],[X0+i*42+38+(r%2)*20,LOW+11+r*16],[X0+i*42+(r%2)*20,LOW+11+r*16]],pick([STONE,STONE,STONE2,STONE3]),1.1)).join('')).join(''));
 for(const x of[540,MID,1360]){const w=x===MID?150:128;side+=shape([[x-w-10,LOW+62,1],[x-w*.8,LOW+34],[x,LOW+12],[x+w*.8,LOW+34],[x+w+10,LOW+62,1]],C,{w:2.2})+shape([[x-w,LOW+62,1],[x-w*.76,LOW+40],[x,LOW+20],[x+w*.76,LOW+40],[x+w,LOW+62,1]],x===MID?'#143a4b':'#4c8794',{w:2.2})}
 for(const x of[745,1155])side+=shape([[x-46,LOW+56,1],[x-40,LOW+8,1],[x+40,LOW+8,1],[x+46,LOW+56,1],[x,LOW+84,1]],STONE2,{w:2.4,inside:[0,1,2].map(r=>line([[x-46,LOW+24+r*14],[x+46,LOW+24+r*14]],1.4)).join('')+lozenge(x,LOW+34,13,0,RED,G)})+cap([[x-46,LOW+12,1],[x-34,LOW+1],[x,LOW-3],[x+34,LOW+1],[x+46,LOW+12,1],[x,LOW+7]],1.8);
 o+=side;
 // the deck
 let deck=rect(X0-30,TOP,X1-X0+60,LOW-TOP,SNOW);srand(17);deck+=shape(puff((X0+X1)/2,388,650,42,40,.05),PAVE,{w:0});for(let y=TOP+14;y<LOW;y+=17)for(let x=X0-16+(Math.round(y/17)%2)*17;x<X1+20;x+=34){const q=Math.abs(y-388)/44;if(rr(0,1)<.12+q*.5)continue;deck+=shape([[x-13,y+1],[x-9,y-6],[x+8,y-7],[x+14,y],[x+9,y+6],[x-8,y+6]],pick([PAVE,'#d9b89c','#eedbc4',STONE3]),{w:1.1})}
 for(let i=0;i<60;i++){const x=rr(X0,X1),y=pick([rr(324,346),rr(430,452)]);deck+=line([[x,y],[x+rr(14,36),y+rr(-2,2)]],1.5,{col:SNOW2})}
 // the ribbon across the middle lies on the stones
 deck+=poly([[MID-7,TOP+4],[MID+5,TOP+4],[MID+7,LOW],[MID-6,LOW]],RED,2,Array.from({length:9},(_,i)=>lozenge(MID,TOP+16+i*15.5,5,0,C,RED)).join(''));
 o+=deck;
 // the far parapet
 o+=poly([[X0-30,TOP+6],[X1+30,TOP+6],[X1+30,TOP-22],[X0-30,TOP-22]],STONE,2.4,Array.from({length:32},(_,i)=>line([[X0-20+i*41,TOP+6],[X0-20+i*41,TOP-22]],1.2)).join('')+Array.from({length:26},(_,i)=>lozenge(X0+i*50,TOP-9,6,0,i%2?RED:'#2b6e73',C)).join(''))+cap(Array.from({length:42},(_,i)=>[X0-34+i*32.5,TOP-22-(i%2?8:4)]).concat([[X1+34,TOP-17,1],[X0-34,TOP-17,1]]),2);
 fs.writeFileSync(`${out}/b/b_ground.svg`,svg(0,0,W,H,o));box.b_ground=[W,H,0,0]}
// the near parapet, in five pieces, low enough to look over
{const n=5,w=(X1-X0+40)/n;for(let k=0;k<n;k++){srand(60+k);B('b_par'+k,-2,-40,w+4,50,poly([[0,6],[w,6],[w,-26],[0,-26]],STONE3,2.4,Array.from({length:7},(_,i)=>line([[i*w/6,6],[i*w/6,-26]],1.2)).join('')+rect(0,-2,w,8,STONE2)+Array.from({length:5},(_,i)=>lozenge(w*(i+.5)/5,-13,7,0,i%2?RED:'#2b6e73',C)).join(''))+cap([[0,-22,1],[0,-29],[w*.2,-34],[w*.42,-30],[w*.66,-36],[w*.86,-31],[w,-33],[w,-22,1]],2));obj.push({n:'b_par'+k,x:X0-20+k*w,y:LOW+2})}}
// posts for the ribbon
for(const y of[TOP+8,LOW-2]){obj.push({n:'b_post',x:MID,y});round.push([MID,y,7])}
B('b_post',-16,-92,32,100,poly([[-5,4],[5,4],[4,-74],[-4,-74]],C,2.2,[0,1,2,3].map(i=>flat([[-6,-4-i*20,1],[6,-14-i*20,1],[6,-6-i*20,1],[-6,4-i*20,1]],RED)).join(''))+dot(0,-80,8,'#1f1613')+dot(0,-80,6,G));
// the lords' gate, open one hand wide
{const h=170;let s='';for(const x of[-96,96])s+=poly([[x-34,0],[x+34,0],[x+30,-h],[x-30,-h]],'#a3687f',2.8,Array.from({length:22},()=>{const X=x+rr(-32,14),Y=-rr(8,h-12);return poly([[X,Y],[X+18,Y],[X+18,Y-10],[X,Y-10]],pick(['#8a5a78','#b97d90']),1)}).join('')+lozenge(x,-h*.6,14,0,G,RED))+shape([[x-40,-h+4,1],[x-40,-h-20],[x,-h-66,1],[x+40,-h-20],[x+40,-h+4,1]],'#2b6e73',{w:2.6,inside:hatch(x-30,-h-10,x+20,-h-40,6,6,10,1.3)})+cap([[x-42,-h-14],[x-18,-h-46],[x,-h-68,1],[x+16,-h-48],[x-4,-h-38],[x-24,-h-14]],1.8)+dot(x,-h-70,6,G);
 s+=poly([[-64,-96],[64,-96],[64,-150],[-64,-150]],'#8a5a78',2.6,Array.from({length:7},(_,i)=>lozenge(-54+i*18,-108,6,0,i%2?G:C,'#6a3f5c')).join(''))+shape([[-26,-114,1],[-26,-130],[-8,-146,1],[8,-146,1],[26,-130],[26,-114,1]],C,{w:2,inside:line([[0,-118],[0,-134]],2.6)+line([[0,-126],[-10,-132],[-12,-141]],2.4)+line([[0,-126],[10,-132],[12,-141]],2.4)});
 s+=poly([[-62,0],[-8,0],[-8,-94],[-62,-94]],'#7d4a2a',2.4,[-50,-36,-22].map(x=>line([[x,0],[x,-94]],1.4)).join('')+rect(-62,-30,54,7,'#1f1613')+rect(-62,-72,54,7,'#1f1613'))+poly([[18,0],[62,0],[62,-94],[18,-94]],'#7d4a2a',2.4,[30,44].map(x=>line([[x,0],[x,-94]],1.4)).join('')+rect(18,-30,44,7,'#1f1613')+rect(18,-72,44,7,'#1f1613'));
 B('b_gate',-140,-246,280,252,s);obj.push({n:'b_gate',x:1716,y:TOP})}
// baskets of firewood on one side, empty bread trays on the other
{let s='';for(const[x,y]of[[-22,0],[0,0],[22,0],[-11,-16],[11,-16],[0,-31]])s+=dot(x,y-8,11,'#1f1613')+dot(x,y-8,9,'#c79a5c')+dot(x,y-8,5,'#a5683a')+dot(x,y-8,2.4,'#c79a5c');B('b_wood',-40,-56,80,62,s);obj.push({n:'b_wood',x:120,y:352});solid.push([84,336,156,358])}
{let s=line([[-26,4],[-20,-30]],4.4,E0)+line([[26,4],[20,-30]],4.4,E0)+poly([[-40,-28],[40,-28],[36,-38],[-36,-38]],'#a5683a',2.2)+[-22,0,22].map(x=>shape([[x-10,-38,1],[x-8,-46],[x+8,-46],[x+10,-38,1]],'#d99a4e',{w:1.6,inside:line([[x-4,-44],[x-2,-39]],1.2)})).join('');B('b_tray',-44,-50,88,58,s)}
// borrowed houses and people
const city=JSON.parse(fs.readFileSync(`${out}/../src/city.json`)),hill=JSON.parse(fs.readFileSync(`${out}/../src/citadel.json`)),take=(n,d,src)=>{box[n]=src.box[n];from[n]=d};
for(const[n,x]of[['r_h8',-30],['r_h4',92],['r_h3',226]]){take(n,'r',city);obj.push({n,x,y:TOP-24})}
for(const n of['marta','lukas','bruno','ivka','stefan','nela','oskar','baker','mila','folk1','folk2','folk3','folk4','folk5','folk6','tur','bared','mhd'])take(n,'r',city);for(const n of['jakub','havel','serg'])take(n,'k',hill);
B('kazd',-34,-140,68,150,P.person({walk:0,coat:'#6e2140',cloak:'#2c2a52',head:'hair',hair:'#8d8a92',beard:'#8d8a92',fur:true,trim:G,seed:8}));
const ico=(b)=>dot(0,0,46,'#1f1613')+dot(0,0,43.6,'#dba63f')+Array.from({length:28},(_,i)=>dot(Math.cos(i*.2244)*40.2,Math.sin(i*.2244)*40.2,1.9,'#1f1613')).join('')+dot(0,0,36,'#1f1613')+dot(0,0,34,'#1f4f63')+b;
fs.writeFileSync(`${out}/i_words.svg`,svg(-48,-48,96,96,ico(line([[-26,18],[-14,13],[-2,18],[10,13],[26,18]],3,{col:'#86bcc2'})+line([[-20,26],[-8,22],[6,26],[18,22]],2.6,{col:'#86bcc2'})+g(0,-6,1,shape([[-22,-10,1],[-12,-14],[0,-8],[12,-13],[22,-9,1],[20,5,1],[10,0],[0,6],[-12,1],[-20,5,1]],C,{w:2,inside:line([[-14,-6],[-4,-4]],1.8)+line([[2,-3],[14,-6]],1.8)}),1,-.2))));
obj.sort((a,b)=>a.y-b.y);solid.push([0,0,W,TOP+12]);
fs.writeFileSync(`${out}/../src/bridge.json`,JSON.stringify({W,H,K:{x0:0,y0:0,x1:0,y1:0,d0:0,d1:0},box,from,obj,solid,round,wins:[],top:TOP,low:LOW,mid:MID}));
