// The corridor under the roof of Bostorre, in front of Irati's door. One warm door in the middle, and two ends in the dark.
// node attic.js <velmar/public> [proof]   Writes public/at/f_ground.svg and src/attic.json. Run it after vault.js: people are borrowed.
const fs=require('fs');const L=require('./lib'),P=require('./parts');const out=process.argv[2]||'out/attic';fs.mkdirSync(out+'/at',{recursive:true});
const{g,shape,line,rect,dot,rr,srand}=L;const{poly,shade}=P;L.setInk('#1d1420');L.setWM(1);
const W=1640,H=640,DOOR=820,WALL='#7d3450',W2='#5e2440',WOOD='#7a4a2c',DARK='#4e2d20',CREAM='#f6e9c8',GOLD='#e8b13c',NIGHT='#26305c',FLOOR='#a8683c',BLUE='#2f5f78';
const svg=(x,y,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
const petal=(x,y,r,a,b,w=1.6)=>g(x,y,1,dot(0,0,r+w,L.ink())+dot(0,0,r,b)+Array.from({length:6},(_,i)=>`<path transform="rotate(${i*60+30})" d="M0 0Q${r*.42} ${-r*.26} ${r*.86} 0Q${r*.42} ${r*.26} 0 0Z" fill="${a}"/>`).join(''));
srand(41);let o=rect(0,0,W,300,WALL);
for(let x=16;x<W;x+=44)for(let y=66;y<220;y+=40)o+=petal(x+((y-66)/40%2?22:0),y,7,shade(WALL,-.16),WALL,0);
o+=poly([[0,232],[W,232],[W,300],[0,300]],WOOD,3,Array.from({length:42},(_,i)=>line([[i*40,234],[i*40,299]],1.7,{col:DARK})).join(''));
// the roof comes down on both sides: beams, and a line of small carved signs that someone has painted over
o+=poly([[0,0],[W,0],[W,40],[0,40]],DARK,3)+Array.from({length:21},(_,i)=>petal(40+i*78,20,10,shade(WOOD,.1),DARK,1.2)).join('');
for(const x of[90,370,1270,1550])o+=poly([[x-13,300],[x-13,40],[x+13,40],[x+13,300]],WOOD,3,line([[x-5,46],[x-6,294]],1.6,{col:DARK}))+poly([[x-13,92],[x-50,40],[x-28,40],[x-13,66]],WOOD,2.6)+poly([[x+13,92],[x+50,40],[x+28,40],[x+13,66]],WOOD,2.6);
// windows with snow in front of them
for(const x of[230,1130,1410])o+=poly([[x-42,206],[x-42,74],[x+42,74],[x+42,206]],WOOD,3)+poly([[x-34,198],[x-34,82],[x+34,82],[x+34,198]],NIGHT,2.4,Array.from({length:16},()=>dot(rr(x-32,x+32),rr(86,170),rr(1,2.4),'#eef2fa')).join('')+shape([[x-36,200,1],[x-36,182],[x-8,172],[x+14,180],[x+36,170],[x+36,200,1]],'#dfe4f2',{w:1.8}))+line([[x,82],[x,198]],4)+line([[x-34,138],[x+34,138]],4);
// a closed door on each side, and the one that matters
const door=(x,c,k=1)=>poly([[x-46*k,300],[x-46*k,86],[x+46*k,86],[x+46*k,300]],DARK,3.2)+poly([[x-38*k,300],[x-38*k,95],[x+38*k,95],[x+38*k,300]],c,2.6,[-19,0,19].map(q=>line([[x+q*k,97],[x+q*k,299]],1.6)).join(''))+dot(x+28*k,206,5,L.ink())+dot(x+28*k,206,3.4,GOLD);
o+=door(500,shade(WOOD,-.1),.86)+door(970,shade(WOOD,-.1),.86);
o+=door(DOOR,BLUE,1.12)+petal(DOOR,140,22,CREAM,'#224a60')+shape([[DOOR-46,302],[DOOR+46,302],[DOOR+38,296],[DOOR-38,296]],'#ffd98a',{w:0});
const lamp=x=>line([[x,40],[x,112]],2.4)+shape([[x-10,142,1],[x-13,122],[x,110,1],[x+13,122],[x+10,142,1]],'#ffd98a',{w:2.6})+dot(x,130,4.6,'#e8812f');o+=lamp(710)+lamp(930)+lamp(300)+lamp(1340);
o+=rect(0,300,W,H-300,FLOOR)+line([[0,300],[W,300]],3.4);for(let r=0;r<9;r++){const y=300+r*38;o+=line([[0,y],[W,y]],1.8,{col:'#7a4526',taper:[0,0]});for(let x=(r%2)*90+rr(0,40);x<W;x+=rr(150,230))o+=line([[x,y],[x,y+38]],1.7,{col:'#7a4526',taper:[0,0]})}
for(let i=0;i<130;i++){const x=rr(0,W),y=rr(306,H);o+=line([[x,y],[x+rr(14,40),y]],1.2,{col:'#92572f',taper:[.3,.5]})}
o+=poly([[0,352],[W,352],[W,482],[0,482]],BLUE,3,poly([[-6,362],[W+6,362],[W+6,472],[-6,472]],CREAM,2)+poly([[-6,370],[W+6,370],[W+6,464],[-6,464]],BLUE,2)+Array.from({length:28},(_,i)=>petal(30+i*60,417,17,GOLD,shade(BLUE,-.2),1.6)).join(''));
o+=poly([[DOOR-42,303],[DOOR+42,303],[DOOR+64,351],[DOOR-64,351]],'#c98247',0);
fs.writeFileSync(`${out}/at/f_ground.svg`,svg(0,0,W,H,o));
const box={f_ground:[W,H,0,0]},from={},su=JSON.parse(fs.readFileSync(`${out}/../src/supper.json`));for(const n of['isil','ander','garazi','oihan','nekane','vuk','mhd']){box[n]=su.box[n];from[n]=su.from[n]??'su'}
// the open door: a bed, a lamp, and a child that nobody has cut
{const X=0,Y=0;const b=poly([[-43,0],[-43,-205],[43,-205],[43,0]],'#f0b25c',3,rect(-43,-60,86,60,'#b8743c')+line([[-43,-60],[43,-60]],2.4)
 +poly([[-22,-150],[-22,-194],[14,-194],[14,-150]],NIGHT,2.4)+line([[-4,-194],[-4,-150]],2.4)
 +poly([[-40,-6],[-40,-112],[-32,-112],[-32,-6]],WOOD,2.4)+shape([[-34,-84,1],[-30,-98],[4,-98],[8,-84,1]],CREAM,{w:2.2})
 +shape([[-20,-92],[-25,-112],[-14,-124],[0,-120],[4,-104],[2,-78,1],[-24,-74,1]],'#5b2f22',{w:2})+shape([[-15,-101],[-14,-114],[-5,-117],[2,-109],[0,-97],[-7,-93]],'#f2d3ab',{w:1.8})+line([[-9,-106],[-5,-105]],1.6)+line([[-1,-106],[1,-107]],1.5)+line([[-7,-99],[-2,-98]],1.4)
 +shape([[-26,-40,1],[-24,-82],[-8,-92],[12,-84],[22,-40,1]],CREAM,{w:2.2})
 +shape([[-42,-8,1],[-42,-56],[0,-64],[42,-54],[42,-8,1]],'#8e2233',{w:2.6,inside:[-26,0,26].map(x=>petal(x,-32,9,GOLD,W2)).join('')})
 +shape([[-6,-58],[-2,-78],[14,-82],[26,-70],[24,-56],[8,-52]],'#f7f0da',{w:2,inside:line([[2,-60],[12,-58],[22,-62]],1.4)})+shape([[4,-74],[5,-88],[15,-92],[24,-85],[23,-73],[13,-69]],'#f2c8a4',{w:1.8})+line([[9,-79],[12,-78]],1.5)+line([[17,-79],[20,-80]],1.5)+dot(15,-74,1.5,'#8e2233')+dot(9,-91,3.6,L.ink())+dot(9,-91,2.3,'#b98a58')+dot(20,-91,3.6,L.ink())+dot(20,-91,2.3,'#b98a58'));
 box.a_open=[96,214,48,210];fs.writeFileSync(`${out}/at/a_open.svg`,svg(-48,-210,96,214,b))}
fs.writeFileSync(`${out}/../src/attic.json`,JSON.stringify({W,H,DOOR,K:{x0:0,y0:0,x1:0,y1:0,d0:0,d1:0},box,from,obj:[],solid:[],round:[],wins:[]}));
