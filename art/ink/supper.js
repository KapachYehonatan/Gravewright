// The long hall of Bostorre: five great houses at one table, a sixth chair that nobody may use, and portraits that all wear hats.
// node supper.js <velmar/public> [proof]   Writes public/su/*.svg and src/supper.json. Izen's head is borrowed from the city and Bidaro from the pass.
// Everything here is carved: circles and petals, and somebody has tried to cover them with straight cloth.
const fs=require('fs');const{role}=require('./roles');const L=require('./lib'),P=require('./parts');const out=process.argv[2]||'out/supper';fs.mkdirSync(out+'/su',{recursive:true});
const{g,flat,shape,line,rect,hatch,dot,rr,R,srand,pick}=L;const{poly,puff,shade}=P;L.setInk('#1d1420');L.setWM(1);
const W=1560,H=640,box={},from={},obj=[],solid=[];
const WALL='#24595a',WALL2='#1b4648',FLOOR='#c98a4e',FLOOR2='#b3743d',PLUM='#6e2449',CREAM='#f6e9c8',GOLD='#e8b13c',WAX='#f4d58a',IRON='#5d6675',SALT='#eef0ea',SILVER='#c3d0dc',RED='#b8352c',WOOD='#7a4a2c',W2='#5b3420',NIGHT='#26305c';
const svg=(x,y,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
const B=(n,x,y,w,h,b)=>{fs.writeFileSync(`${out}/su/${n}.svg`,svg(x,y,w,h,b));box[n]=[w,h,-x,-y]};
const put=(n,x,y)=>obj.push({n,x,y});
const line2=(p,w,c,t=[0,0])=>line(p,w+2.6,{taper:t})+line(p,w,{taper:t,col:c});
/** Six petals inside a ring: the carved sign that belongs to the Adarri, and to the five houses. */
const petal=(x,y,r,a,b,w=1.6)=>g(x,y,1,dot(0,0,r+w,L.ink())+dot(0,0,r,b)+Array.from({length:6},(_,i)=>`<path transform="rotate(${i*60+30})" d="M0 0Q${r*.42} ${-r*.26} ${r*.86} 0Q${r*.42} ${r*.26} 0 0Z" fill="${a}"/>`).join(''));
const SEAT={isil:330,ander:470,garazi:690,irati:826,oihan:1046,nekane:1186,king:1352},T0=252,T1=1430,YB=344,YF=398,YE=452;
// ---- the wall and the floor
{srand(6);let o=rect(0,0,W,H,WALL);
 for(let x=20;x<W;x+=52)for(let y=22;y<196;y+=46)o+=petal(x+((y-22)/46%2?26:0),y,9,shade(WALL,-.18),WALL,0);
 o+=rect(0,0,W,16,WOOD)+line([[0,16],[W,16]],2.6)+rect(0,196,W,50,WOOD)+line([[0,196],[W,196]],2.6)+line([[0,246],[W,246]],3);for(let x=18;x<W;x+=40)o+=petal(x,221,13,GOLD,W2,1.4);
 // three tall windows, and the night outside
 for(const x of[580,938,1268]){o+=shape([[x-38,196,1],[x-38,84],[x-26,48],[x,32,1],[x+26,48],[x+38,84],[x+38,196,1]],NIGHT,{w:3.4,inside:Array.from({length:12},()=>dot(rr(x-34,x+34),rr(50,130),rr(.9,1.9),CREAM)).join('')+shape([[x-44,200,1],[x-44,160],[x-14,146],[x+12,158],[x+44,144],[x+44,200,1]],'#e6e4ee',{w:2})})+line2([[x,34],[x,196]],3.6,WOOD)+line2([[x-38,104],[x+38,104]],3.6,WOOD);
  for(const q of[-1,1])o+=shape([[x+q*40,24,1],[x+q*64,24,1],[x+q*66,110],[x+q*58,198,1],[x+q*44,198,1],[x+q*50,110]],PLUM,{w:2.6,inside:line([[x+q*50,26],[x+q*56,110],[x+q*50,196]],1.8,{col:shade(PLUM,-.35)})})+dot(x+q*54,140,5,GOLD)}
 // portraits: five of the family, all of them with something on their heads
 const face=(x,hat,coat,b)=>poly([[x-39,172],[x-39,50],[x+39,50],[x+39,172]],GOLD,3.2)+poly([[x-31,164],[x-31,58],[x+31,58],[x+31,164]],shade(PLUM,-.28),2.2,shape([[x-30,170,1],[x-25,136],[x,126],[x+25,136],[x+30,170,1]],coat,{w:2})+shape([[x-11,96],[x-10,114],[x,127],[x+10,114],[x+11,96],[x,86]],'#ecd0a8',{w:1.8})+dot(x-4,104,1.4,L.ink())+dot(x+5,104,1.4,L.ink())+line([[x-3,116],[x+4,116]],1.3)+(b?shape([[x-10,110,1],[x,115],[x+10,110,1],[x+6,130],[x,137,1],[x-6,130]],b,{w:1.5}):'')+hat(x))+[-1,1].map(q=>dot(x+q*35,54,2.6,W2)+dot(x+q*35,168,2.6,W2)).join('');
 const h1=x=>shape([[x-17,98,1],[x-20,72],[x,62],[x+20,72],[x+17,98,1],[x,90]],RED,{w:2,inside:line([[x-18,90],[x,82],[x+18,90]],3,{col:GOLD})}),h2=x=>shape([[x-22,94],[x-14,90],[x-12,66],[x+12,66],[x+14,90],[x+22,94],[x,99]],L.ink(),{w:1.6,inside:line([[x-14,87],[x+14,87]],3,{col:SILVER})}),h3=x=>shape([[x-14,100,1],[x-22,82],[x-12,64],[x+12,64],[x+22,82],[x+14,100,1],[x,88]],SALT,{w:2}),h4=x=>shape([[x-13,97,1],[x-13,74],[x,59,1],[x+13,74],[x+13,97,1],[x,90]],IRON,{w:2,inside:hatch(x+2,70,x+12,94,5,-2,5,1.2)}),h5=x=>shape([[x-24,90],[x-10,78],[x-6,64],[x+10,66],[x+12,80],[x+24,88],[x+10,98],[x-10,98]],'#6b7a3c',{w:2})+line([[x+8,72],[x+24,62]],3,{col:CREAM});
 o+=face(330,h1,'#35477a')+face(452,h3,RED,'#c9c2b4')+face(760,h2,'#7a4a34','#4e2d20')+face(1104,h4,'#3f5e58')+face(1424,h5,PLUM,'#a8703c');
 // the door to the kitchen, on the left
 o+=shape([[52,246,1],[52,92],[98,62],[144,92],[144,246,1]],W2,{w:3.4})+shape([[62,246,1],[62,98],[98,74],[134,98],[134,246,1]],'#f0a24a',{w:2.4,inside:rect(60,200,80,50,'#d9803a')+line([[70,120],[126,120]],3)+[78,96,114].map(x=>shape([[x-7,124,1],[x-6,140],[x+6,140],[x+7,124,1]],'#a8703c',{w:1.6})).join('')});
 // the floor: boards that run towards us
 o+=rect(0,246,W,H-246,FLOOR);for(let i=-9;i<=38;i++){const x=i*56;o+=line([[W/2+(x-W/2)*.94,247],[W/2+(x-W/2)*1.16,H]],2,{col:'#7d4a24',taper:[0,0]})}
 for(let i=0;i<120;i++){const x=rr(0,W),y=rr(256,H);o+=line([[x,y],[x+rr(-2,2),y+rr(10,26)]],1.3,{col:FLOOR2,taper:[.3,.6]})}
 for(let i=0;i<26;i++){const x=rr(0,W),y=rr(260,H);o+=dot(x,y,2,'#7d4a24')}
 // the carpet in front of the table
 o+=poly([[120,478],[1470,478],[1530,606],[60,606]],PLUM,3,poly([[142,489],[1450,489],[1500,595],[92,595]],RED,2.4)+poly([[158,499],[1434,499],[1476,585],[118,585]],PLUM,1.8)+Array.from({length:18},(_,i)=>petal(172+i*74,542,22,GOLD,shade(PLUM,-.2),1.6)).join(''));
 for(let i=0;i<54;i++)o+=line([[61+i*27.7,607],[60+i*27.8,617]],2,{col:CREAM});
 fs.writeFileSync(`${out}/su/f_ground.svg`,svg(0,0,W,H,o));box.f_ground=[W,H,0,0]}
// ---- chairs. Five are as different as the houses. The sixth is the finest, and there is dust on it
const chair=(c,c2,top,h=94)=>shape([[-25,0,1],[-26,-h+16],[-16,-h],[0,-h-8],[16,-h],[26,-h+16],[25,0,1]],c,{w:3,inside:line([[-17,0],[-18,-h+20],[0,-h+6],[18,-h+20],[17,0]],2,{col:c2})})+top;
const C=(n,id,c,c2,t,y=364,h)=>{B('c_'+n,-40,-138,80,142,chair(c,c2,t,h));put('c_'+n,SEAT[id],y)};
C('isil','isil','#7d2036',GOLD,petal(0,-99,12,GOLD,'#4d1023')+dot(-25,-80,5,GOLD)+dot(25,-80,5,GOLD));C('wax','ander',WAX,'#b07a2c',shape([[0,-128],[-6,-114],[0,-106],[6,-114]],GOLD,{w:1.8}));C('iron','garazi',IRON,'#2f3642',[-18,0,18].map(x=>poly([[x-4,-94],[x,-112],[x+4,-94]],'#8f99a6',1.8)).join(''));C('plain','irati',WOOD,W2,'');C('salt','oihan',SALT,'#93a3a5',[-12,0,12].map((x,i)=>poly([[x-7,-98],[x,-112-(i%2)*7],[x+7,-98]],'#fff',1.8)).join(''));C('silver','nekane',SILVER,'#6d7f92',[-14,0,14].map(x=>dot(x,-104,7.2,L.ink())+dot(x,-104,5.6,'#eef3f7')).join(''));
{const h=112;B('c_king',-50,-170,100,176,shape([[-34,0,1],[-36,-h+14],[-22,-h-4],[0,-h-14],[22,-h-4],[36,-h+14],[34,0,1]],GOLD,{w:3.2,inside:shape([[-24,2,1],[-25,-h+20],[0,-h+4],[25,-h+20],[24,2,1]],RED,{w:2.2})})+petal(0,-h-22,15,RED,GOLD)+[-1,1].map(q=>line2([[q*28,-h+2],[q*40,-h-18],[q*36,-h-36]],5,GOLD,[0,.5])+line2([[q*37,-h-14],[q*47,-h-26]],4,GOLD,[0,.5])).join('')+line([[-20,-60],[0,-52],[20,-60]],1.6,{col:CREAM})+line([[-20,-60],[-6,-40],[12,-26]],1.2,{col:CREAM}));put('c_king',SEAT.king,364)}
// ---- the table: one long board of old wood. On the left somebody has sawn it off
{srand(12);let b='';const bk=[];const cy=YE;
 b+=poly([[T0+8,YF-cy],[T1-8,YF-cy],[T1-8,-4],[T0+8,-4]],CREAM,3,Array.from({length:30},(_,i)=>line([[T0+22+i*40,YF-cy+4],[T0+18+i*40,-6]],1.5,{col:'#cdb98e'})).join('')+flat([[T0,-18,1],[T1,-18,1],[T1,-10,1],[T0,-10,1]],PLUM)+Array.from({length:59},(_,i)=>dot(T0+20+i*20,-14,2.2,GOLD)).join(''));
 b+=poly([[T0,YB-cy],[T1,YB-cy],[T1+10,YF-cy],[T0-10,YF-cy]],WOOD,3.2,poly([[T0+30,YB-cy+5],[T1-10,YB-cy+5],[T1,YF-cy],[T0+26,YF-cy]],CREAM,2,flat([[T0+30,-82,1],[T1,-82,1],[T1,-73,1],[T0+30,-73,1]],PLUM))+[0,1,2].map(i=>line([[T0-4,-96+i*14],[T0+28,-97+i*14]],1.6,{col:W2})).join(''));
 b+=poly([[T0-10,YF-cy],[T0+14,YF-cy],[T0+14,YF-cy+11],[T0-10,YF-cy+11]],'#d9a066',2.4,hatch(T0-8,-54,T0+12,-54,7,-3,12,1.4));for(const x of[T0+4,T1-14])b+=poly([[x-7,YF-cy+11],[x+9,YF-cy+11],[x+7,4],[x-5,4]],W2,2.6);
 const plate=(x,c)=>`<ellipse cx="${x}" cy="-92" rx="24" ry="7.600" fill="${L.ink()}"/><ellipse cx="${x}" cy="-92.600" rx="21.600" ry="6" fill="${c}"/>`;
 for(const[k,x]of Object.entries(SEAT))b+=plate(x,k==='king'?GOLD:SALT);
 const cand=(x,h=26)=>`<ellipse cx="${x}" cy="-66" rx="12" ry="4" fill="${L.ink()}"/><ellipse cx="${x}" cy="-66.700" rx="10" ry="2.800" fill="${GOLD}"/>`+poly([[x-4.4,-67],[x-4.4,-67-h],[x+4.4,-67-h],[x+4.4,-67]],CREAM,1.8);
 for(const x of[400,580,760,936,1116,1270])b+=cand(x,24+(x%5)*2);
 // what stands in front of each house, so that one can tell them apart
 b+=shape(puff(300,-66,19,9,10,.05),'#c98a3e',{w:2,inside:line([[290,-72],[300,-64],[310,-72]],2,{col:W2})})+line([[294,-74],[288,-84],[290,-92]],2.4,{taper:[0,.5]})+line([[306,-74],[312,-84],[310,-92]],2.4,{taper:[0,.5]});
 b+=[0,1,2,3].map(i=>line2([[496+i*8,-61],[496+i*8,-79]],3.4,WAX)).join('')+line2([[492,-66],[524,-66]],2.4,RED);
 b+=line2([[664,-62],[702,-70]],4.6,'#dfe5ea',[0,.4])+line2([[652,-59],[664,-62]],5.6,W2);
 b+=shape([[1008,-58,1],[1004,-72],[1034,-72],[1030,-58,1]],WOOD,{w:2})+shape([[1005,-72,1],[1012,-82],[1020,-86],[1028,-80],[1034,-72,1]],'#fff',{w:1.8});
 b+=[0,1,2].map(i=>`<ellipse cx="${1226}" cy="${-62-i*5}" rx="10" ry="4" fill="${SILVER}" stroke="${L.ink()}" stroke-width="1.700"/>`).join('')+`<ellipse cx="1206" cy="-60" rx="9" ry="3.600" fill="${SILVER}" stroke="${L.ink()}" stroke-width="1.700"/>`;
 b+=shape(puff(860,-64,40,8,16,.06),'#5f7f3c',{w:2})+[830,846,862,878,892].map((x,i)=>dot(x,-67-(i%2)*3,5.4,L.ink())+dot(x,-67-(i%2)*3,4,[RED,GOLD][i%2])).join('');
 B('t_table',T0-20,-126,T1-T0+40,136,b);put('t_table',0,YE)}
// the sideboard with the jugs, beside the kitchen door
{const jug=(x,c)=>shape([[x-9,-52,1],[x-13,-66],[x-7,-80],[x+7,-80],[x+13,-66],[x+9,-52,1]],c,{w:2.2,inside:petal(x,-66,6,CREAM,c,0)})+line([[x+11,-76],[x+20,-70],[x+12,-60]],2.8);B('o_side',-62,-96,124,102,poly([[-52,0],[-52,-46],[52,-46],[52,0]],WOOD,3,petal(-26,-22,13,GOLD,W2)+petal(26,-22,13,GOLD,W2)+line([[0,-46],[0,0]],2.4))+poly([[-58,-44],[58,-44],[58,-53],[-58,-53]],W2,2.6)+jug(-28,RED)+jug(6,'#35477a')+jug(38,PLUM));put('o_side',206,268);solid.push([148,240,264,272])}
// ---- people. Everybody of the five houses keeps something on the head. Irati was born somewhere else, and does not
const K=1.14,Man=(n,o,hat='',extra='')=>B(n,-44,-160,92,170,g(0,0,K,P.person({walk:0,...o})+extra+hat));
Man('isil',{skirt:'#3b2140',coat:'#4d2a55',coat2:'#2c1732',hair:'#e9e4dc',trim:GOLD,cloak:'#8a1f33',fur:true,seed:3},shape([[-10,-86,1],[-13,-98],[-5,-112],[2,-116,1],[8,-110],[12,-97],[8,-89,1],[4,-95],[-3,-94]],'#2c1732',{w:1.6,inside:line([[-11,-93],[-2,-99],[9,-93]],3,{col:GOLD})})+petal(1,-105,4.6,CREAM,'#8a1f33',1),petal(0,-65,5.4,CREAM,'#8a1f33',1.2));
Man('ander',{coat:'#d9a441',cloak:'#f0cf83',hair:'#cbbfa6',trim:'#8a5a24',seed:8},shape([[-10,-88,1],[-12,-96],[-2,-102],[9,-98],[10,-89,1],[2,-94]],'#fbf3da',{w:1.6}),shape([[-9,-76,1],[9,-76,1],[11,-66],[0,-61],[-11,-66]],CREAM,{w:1.5}));
Man('garazi',{skirt:'#3a424f',coat:'#59636f',coat2:'#2f3642',hair:'#7d8791',trim:RED,cloak:'#2f3642',seed:12},shape([[-10,-80,1],[-12,-94],[-3,-104],[7,-101],[11,-90,1],[4,-95],[-3,-91],[-6,-82,1]],'#8f99a6',{w:1.7,inside:line([[-10,-90],[-2,-97],[8,-95]],2.4,{col:RED})}));
Man('irati',{skirt:'#d9742f',coat:'#ee9f4a',coat2:CREAM,hair:'#5b2f22',braid:true,trim:'#2f7f86',scarf:'#2f7f86',seed:14},'',shape(puff(3,-46,12,10,12,.03),'#ee9f4a',{w:1.6,inside:line([[-4,-48],[4,-42],[13,-46]],1.2)}));
Man('oihan',{coat:'#dfe6e2',cloak:'#f7f8f2',hair:'#b98e5a',beard:'#c9a46c',trim:'#4a78b0',fur:true,seed:17},shape([[-16,-91],[-8,-95],[-7,-108],[6,-109],[8,-96],[16,-92],[0,-87]],'#4a78b0',{w:1.7,inside:line([[-9,-96],[8,-96]],2.8,{col:SALT})}));
Man('nekane',{skirt:'#51677c',coat:SILVER,coat2:'#f2f6f9',hair:'#2f2a3a',trim:'#2d4660',cloak:'#7b91a8',seed:19},shape([[-10,-88,1],[-9,-99],[0,-122,1],[8,-100],[10,-89,1],[2,-94]],'#dfe8ef',{w:1.7,inside:[-104,-98,-110].map((y,i)=>dot([0,-4,1][i],y,1.8,'#51677c')).join('')})+line([[0,-121],[-12,-112],[-15,-90]],2.6,{col:'#f7ecd2',taper:[0,.5]}));
Man('gabija',{skirt:'#8a3b24',coat:CREAM,coat2:'#dfe6e2',head:'kerchief',kc:GOLD,hair:'#a8623a',trim:RED,seed:23});
role(B,'vuk','zenbar');role(B,'turh','bidaro',{hood:1});
{const s=dot(0,0,46,'#1f1613')+dot(0,0,43.6,'#dba63f')+Array.from({length:28},(_,i)=>dot(Math.cos(i*.2244)*40.2,Math.sin(i*.2244)*40.2,1.9,'#1f1613')).join('')+dot(0,0,36,'#1f1613')+dot(0,0,34,PLUM)+g(3,-2,1,shape([[-11,18,1],[-16,4],[-9,-12],[9,-12],[16,4],[11,18,1]],RED,{w:3,inside:petal(0,3,8,CREAM,RED,0)})+line([[14,-8],[25,0],[13,12]],4)+shape([[-9,-11,1],[-17,-18,1],[8,-17,1],[9,-11,1]],RED,{w:2.6}),1,-26)+line([[-18,0],[-23,12],[-21,24]],5,{col:'#f2b7a6',taper:[0,.5]});fs.writeFileSync(`${out}/i_jug.svg`,svg(-48,-48,96,96,s))}
const pass=JSON.parse(fs.readFileSync(`${out}/../src/pass.json`));box.mhd=pass.box.mhd;from.mhd='r';
obj.sort((a,b)=>a.y-b.y);fs.writeFileSync(`${out}/../src/supper.json`,JSON.stringify({W,H,SEAT,T0,T1,K:{x0:0,y0:0,x1:0,y1:0,d0:0,d1:0},box,from,obj,solid,round:[],wins:[]}));
if(process.argv[3]=='proof'){fs.mkdirSync('/tmp/pv',{recursive:true});const inl=(k)=>fs.readFileSync(`${out}/su/${k}.svg`,'utf8').replace(/id="([\w]+)"/g,(m,i)=>`id="${k}${i}"`).replace(/url\(#(\w+)\)/g,(m,i)=>`url(#${k}${i})`).replace(/<svg[^>]*viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"[^>]*>/,(m,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">`);
 const all=[...obj,...['isil','ander','garazi','irati','oihan','nekane'].map(n=>({n,x:SEAT[n],y:372})),{n:'gabija',x:150,y:330},{n:'vuk',x:1490,y:340},{n:'turh',x:560,y:310}].sort((a,b)=>a.y-b.y);
 fs.writeFileSync('/tmp/pv/su.html',`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`+inl('f_ground')+all.map(o=>g(o.x,o.y,1,inl(o.n))).join('')+'</svg>');require('./shot')([{html:'/tmp/pv/su.html',w:W,h:H,out:'/tmp/pv/su.jpg'}])}
