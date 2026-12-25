// The room under the chapel of Bostorre: six cupboards, ten years in each. And the courtyard above it, in the snow, without a moon.
// node vault.js <velmar/public> [proof]   Writes public/va/*.svg and src/vault.json. Run it after supper.js: people are borrowed from there.
// The first year stands farthest from the stairs, because that is where the room began. It has been dug longer twice.
const fs=require('fs');const{role}=require('./roles');const L=require('./lib'),P=require('./parts');const out=process.argv[2]||'out/vault';fs.mkdirSync(out+'/va',{recursive:true});
const{g,shape,line,rect,dot,rr,srand}=L;const{poly,puff,shade}=P;L.setInk('#1d1420');L.setWM(1);
const W=2760,H=640,IN=1560,box={},from={},obj=[],solid=[];
const STONE='#a3968c',STONE2='#83756e',FLOOR='#bba997',WOOD='#7a4a2c',W2='#5b3420',CREAM='#f6e9c8',GOLD='#e8b13c',RED='#b8352c',NIGHT='#1f2850',SNOW='#c9d2ea',SNOW2='#a5b1d6';
const svg=(x,y,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
const B=(n,x,y,w,h,b)=>{fs.writeFileSync(`${out}/va/${n}.svg`,svg(x,y,w,h,b));box[n]=[w,h,-x,-y]};
const petal=(x,y,r,a,b,w=1.6)=>g(x,y,1,dot(0,0,r+w,L.ink())+dot(0,0,r,b)+Array.from({length:6},(_,i)=>`<path transform="rotate(${i*60+30})" d="M0 0Q${r*.42} ${-r*.26} ${r*.86} 0Q${r*.42} ${r*.26} 0 0Z" fill="${a}"/>`).join(''));
/** Left edge of the cupboard for a decade, 1 to 6. The first is farthest from the stairs, which are on the left. */
const BAY=d=>254+(6-d)*206,BW=184;
const HOUSE=[['#8e2233',(x,y)=>line([[x-5,y+5],[x,y-1],[x-5,y-6]],2,{col:CREAM})+line([[x+5,y+5],[x,y-1],[x+5,y-6]],2,{col:CREAM})],['#d9a02c',(x,y)=>dot(x,y,3.4,W2)],['#5d6675',(x,y)=>rect(x-5,y-3,10,5,CREAM)],['#e6ebe6',(x,y)=>poly([[x-5,y+4],[x,y-5],[x+5,y+4]],'#7aa0b4',1)],['#9fb2c6',(x,y)=>dot(x,y,3.6,'#f6f9fc')]];
srand(23);let o='';
// ---- below: the wall, dug in three goes, and the oldest stone is the roughest
o+=rect(0,0,IN,H,STONE)+rect(0,300,IN,H-300,FLOOR);
for(let y=0;y<300;y+=38)for(let x=-((y/38)%2)*34;x<IN;x+=68)o+=poly([[x+rr(1,3),y+2],[x+66,y+rr(1,3)],[x+66,y+36],[x+2,y+36]],shade(STONE,rr(-.1,.07)-(x>1080?.08:0)),1.7);
for(const x of[150,662,1074,1520])o+=poly([[x-13,300],[x-11,62],[x-38,2],[x+38,2],[x+11,62],[x+13,300]],STONE2,3,line([[x-4,66],[x-5,290]],1.8,{col:shade(STONE2,-.25)}))+petal(x,42,12,CREAM,shade(STONE2,-.2));
o+=line([[0,300],[IN,300]],3.4);for(let r=0;r<6;r++)for(let x=-((r%2)*46);x<IN;x+=92){const y=302+r*56;o+=poly([[x+3,y+3],[x+88,y+2],[x+89,y+53],[x+2,y+54]],shade(FLOOR,rr(-.07,.05)),1.7)}
// the stairs, and the six carved lines beside them
o+=shape([[12,300,1],[12,96],[66,52],[120,96],[120,300,1]],'#2b2036',{w:3.4,inside:Array.from({length:7},(_,i)=>poly([[18+i*5,300-i*24],[116-i*4,300-i*24],[116-i*4,276-i*24],[18+i*5,276-i*24]],shade(STONE2,-.05-i*.07),2)).join('')});
o+=poly([[172,120],[240,120],[240,206],[172,206]],shade(STONE,.16),2.6,Array.from({length:6},(_,r)=>line([[180,132+r*13],[232,132+r*13]],2)+Array.from({length:10},(_,i)=>line([[183+i*5,128+r*13],[183+i*5,136+r*13]],1.3)).join('')).join(''));
// six cupboards, and ten boxes in each. Every box carries the colour of a house
for(let d=1;d<=6;d++){const x=BAY(d),a=x+8;o+=poly([[x,306],[x,74],[x+BW,74],[x+BW,306]],d<3?shade(WOOD,-.22):d<5?WOOD:shade(WOOD,.14),3.4)+poly([[x-6,76],[x-6,60],[x+BW+6,60],[x+BW+6,76]],W2,2.8)+poly([[x+9,298],[x+9,88],[x+BW-9,88],[x+BW-9,298]],'#33222a',2.4);
 for(let i=0;i<d;i++)o+=dot(x+BW/2+(i-(d-1)/2)*14,68,4.2,GOLD);
 for(let r=0;r<4;r++){const y=136+r*53;o+=poly([[x+9,y],[x+BW-9,y],[x+BW-9,y+6],[x+9,y+6]],W2,2);
  for(let i=0;i<6;i++){const X=a+7+i*27,h=30+rr(-3,4),q=HOUSE[Math.floor(rr(0,5))];if(d===6&&i<3&&r<2)continue;o+=poly([[X,y-1],[X,y-h],[X+22,y-h],[X+22,y-1]],shade('#c99a62',rr(-.14,.1)),1.9,rect(X,y-h,22,6,'#a8753f'))+dot(X+11,y-h/2+2,8,L.ink())+dot(X+11,y-h/2+2,6.8,q[0])+q[1](X+11,y-h/2+2)}}
 o+=line([[x+BW/2,90],[x+BW/2,298]],5)+line([[x+BW/2,90],[x+BW/2,298]],2,{col:WOOD});solid.push([x,300,x+BW,310])}
// ---- above: the courtyard at night
o+=rect(IN,0,W-IN,H,NIGHT);for(let i=0;i<110;i++)o+=dot(rr(IN+10,W-10),rr(6,230),rr(.8,2.1),'#eef2fa');
const X0=2150;for(const[x,h]of[[1660,190],[1810,232],[2480,240],[2640,196]])o+=poly([[x-52,330],[x-52,330-h+44],[x+52,330-h+44],[x+52,330]],'#39366a',3.2)+poly([[x-64,330-h+46],[x,330-h-34],[x+64,330-h+46]],'#5a2a52',3.2)+shape([[x-30,330-h+18],[x,330-h-34,1],[x+30,330-h+18],[x+8,330-h+10],[x-8,330-h+14]],SNOW,{w:2})+shape([[x-11,330-h+104,1],[x-11,330-h+78],[x,330-h+66],[x+11,330-h+78],[x+11,330-h+104,1]],'#26224c',{w:2});
o+=poly([[IN,372],[IN,262],[W,262],[W,372]],'#494478',3)+poly([[IN-6,266],[1760,258],[1960,264],[2300,256],[2540,264],[W+6,258],[W+6,280],[2620,286],[2400,278],[1980,288],[1720,278],[IN-6,286]],SNOW,2.4)+Array.from({length:26},(_,i)=>line([[IN+20+i*46,300+(i%3)*12],[IN+44+i*46,300+(i%3)*12]],1.6,{col:'#37336a'})).join('');
o+=poly([[X0-120,372],[X0-120,176],[X0+120,176],[X0+120,372]],'#6b629a',3.6)+poly([[X0-142,180],[X0,38],[X0+142,180]],'#7a2f52',3.6)+shape([[X0-110,150],[X0,38,1],[X0+110,150],[X0+70,126],[X0+20,112],[X0-30,120],[X0-76,132]],SNOW,{w:2.6})+line([[X0,38],[X0,4]],4)+petal(X0,2,13,CREAM,'#7a2f52')+petal(X0,206,24,GOLD,'#3b3468',2.4);
o+=shape([[X0-36,372,1],[X0-36,290],[X0,248,1],[X0+36,290],[X0+36,372,1]],W2,{w:3.4,inside:[-18,0,18].map(q=>line([[X0+q,262],[X0+q,372]],1.8)).join('')+line([[X0-34,310],[X0+34,310]],4,{col:'#8f99a6'})+line([[X0-34,350],[X0+34,350]],4,{col:'#8f99a6'})})+dot(X0+22,330,5,L.ink())+dot(X0+22,330,3.4,GOLD);
o+=poly([[X0+66,368],[X0+66,342],[X0+104,342],[X0+104,368]],'#f6b04a',2.8)+[78,92].map(q=>line([[X0+q,342],[X0+q,368]],3)).join('');
o+=rect(IN,372,W-IN,H-372,SNOW)+line([[IN,372],[W,372]],3);for(let i=0;i<70;i++){const x=rr(IN+20,W-40),y=rr(384,H-8);o+=line([[x,y],[x+rr(16,60),y+rr(-3,3)]],1.6,{col:SNOW2})}
for(let i=0;i<13;i++)o+=`<ellipse cx="${X0+(i%2?9:-9)-i*3}" cy="${390+i*19}" rx="6.500" ry="3.400" fill="${SNOW2}"/>`;fs.writeFileSync(`${out}/va/f_ground.svg`,svg(0,0,W,H,o));box.f_ground=[W,H,0,0];
// ---- a stub of a candle on the floor in front of a cupboard
B('v_candle',-14,-34,28,40,`<ellipse cx="0" cy="0" rx="10" ry="3.600" fill="${L.ink()}"/><ellipse cx="0" cy="-.6" rx="8.400" ry="2.600" fill="${GOLD}"/>`+poly([[-3.6,-1],[-3.6,-19],[3.6,-19],[3.6,-1]],CREAM,1.8));
{const s=dot(0,0,46,'#1f1613')+dot(0,0,43.6,'#dba63f')+Array.from({length:28},(_,i)=>dot(Math.cos(i*.2244)*40.2,Math.sin(i*.2244)*40.2,1.9,'#1f1613')).join('')+dot(0,0,36,'#1f1613')+dot(0,0,34,'#35295a')+shape([[-14,-2],[0,-32,1],[14,-2],[0,8]],'#e8812f',{w:3})+shape([[-6,-2],[0,-18,1],[6,-2],[0,4]],'#fbe9a6',{w:0})+poly([[-7,28],[-7,5],[7,5],[7,28]],CREAM,3);fs.writeFileSync(`${out}/i_candle.svg`,svg(-48,-48,96,96,s))}
// Irati with her daughter on her arm, and the cupboards after the fight, standing about in the snow
{const P2=require('./parts');const base=fs.readFileSync(`${out}/su/irati.svg`,'utf8').replace(/<svg[^>]*>/,'').replace('</svg>','');B('irati_c',-44,-160,92,170,base+shape([[-4,-42],[-2,-60],[13,-66],[23,-56],[20,-42],[8,-38]],'#f7f0da',{w:1.8,inside:line([[2,-46],[10,-44],[18,-48]],1.2)})+shape([[5,-58],[6,-68],[13,-72],[20,-66],[19,-57],[12,-54]],'#f2c8a4',{w:1.6})+line([[9,-62],[11,-61]],1.3)+line([[15,-62],[17,-63]],1.3)+dot(8.5,-71,2.8,L.ink())+dot(8.5,-71,1.7,'#b98a58')+dot(17,-71,2.8,L.ink())+dot(17,-71,1.7,'#b98a58'));
 const cup=(x,y,h,q)=>g(x,y,1,poly([[-20,0],[-20,-h],[20,-h],[20,0]],q,2.8)+poly([[-24,-h],[-24,-h-7],[24,-h-7],[24,-h]],W2,2.4)+line([[0,-h+4],[0,-4]],2.6)+petal(0,-h*.62,8,CREAM,W2,1.4)+dot(-5,-h*.35,2.4,GOLD)+dot(5,-h*.35,2.4,GOLD)+shape([[-22,-h-6],[-14,-h-13],[4,-h-14],[20,-h-10],[22,-h-6]],SNOW,{w:1.8}));
 B('v_boxes',-90,-110,210,124,cup(96,2,66,shade(WOOD,-.06))+cup(-48,-8,74,shade(WOOD,-.2))+cup(52,-6,78,WOOD)+cup(2,-12,84,shade(WOOD,.1))+cup(-24,4,62,WOOD)+cup(30,4,58,shade(WOOD,-.12)))}
role(B,'orsha','esku');const su=JSON.parse(fs.readFileSync(`${out}/../src/supper.json`));for(const n of['turh','irati','vuk','gabija','garazi','mhd']){box[n]=su.box[n];from[n]=su.from[n]??'su'}
fs.writeFileSync(`${out}/../src/vault.json`,JSON.stringify({W,H,IN,BW,DOOR:X0,BAY:[1,2,3,4,5,6].map(BAY),K:{x0:0,y0:0,x1:0,y1:0,d0:0,d1:0},box,from,obj,solid,round:[],wins:[]}));
if(process.argv[3]=='proof'){fs.mkdirSync('/tmp/pv',{recursive:true});fs.writeFileSync('/tmp/pv/va.html',`<body style="margin:0">${svg(0,0,W,H,o)}`);require('./shot')([{html:'/tmp/pv/va.html',w:W,h:H,out:'/tmp/pv/va.jpg'}])}
