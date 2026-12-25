// The church between the lines, from the inside. Two doors, two sides, and a strip of blue tiles down the middle that nobody wants to step on.
// node church.js <velmar/public> [proof]   Writes public/ch/*.svg and src/church.json. All the people are borrowed.
const fs=require('fs');const L=require('./lib'),P=require('./parts');const out=process.argv[2]||'out/church';fs.mkdirSync(out+'/ch',{recursive:true});
const{g,shape,line,rect,dot,rr,srand}=L;const{poly,shade}=P;L.setInk('#1d1626');L.setWM(1);
const W=1500,H=740,WALL='#e9dcc0',LOW='#c9824e',STONE='#b7b2c6',S2='#a29cb6',CREAM='#fbf3dc',GOLD='#efb23e',RED='#bd3a2c',TEAL='#23707a',BLUE='#2f5c8f',WOOD='#8a5a3a',DARK='#54331f',SKY='#bfe0ea';
const svg=(x,y,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
const petal=(x,y,r,a,b,w=1.6)=>g(x,y,1,dot(0,0,r+w,L.ink())+dot(0,0,r,b)+Array.from({length:6},(_,i)=>`<path transform="rotate(${i*60+30})" d="M0 0Q${r*.42} ${-r*.26} ${r*.86} 0Q${r*.42} ${r*.26} 0 0Z" fill="${a}"/>`).join(''));
const loz=(x,y,r,a,b)=>poly([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],a,2,b?poly([[x,y-r*.45],[x+r*.45,y],[x,y+r*.45],[x-r*.45,y]],b,0):'');
srand(77);let o=rect(0,0,W,300,WALL);
// painted bands: circles on the side of the Adarri, lozenges on the side of the villages. In the middle they meet
o+=poly([[0,214],[W,214],[W,300],[0,300]],LOW,3);for(let i=0;i<26;i++){const x=30+i*58;if(Math.abs(x-750)<120)continue;o+=x<750?petal(x,257,20,CREAM,TEAL):loz(x,257,24,RED,CREAM)}
o+=line([[0,226],[W,226]],2)+line([[0,290],[W,290]],2);
for(let i=0;i<60;i++){const x=rr(0,W),y=rr(20,205);o+=line([[x,y],[x+rr(8,26),y+rr(-2,2)]],1.2,{col:'#cdb990',taper:[.3,.5]})}
// roof beams, and the holes that sixty years of arrows have left
o+=poly([[0,0],[W,0],[W,30],[0,30]],DARK,3)+Array.from({length:19},(_,i)=>i%2?loz(40+i*79,15,9,GOLD):petal(40+i*79,15,9,GOLD,RED,1.2)).join('');
for(const x of[300,560,940,1200])o+=poly([[x-14,300],[x-14,30],[x+14,30],[x+14,300]],WOOD,3,line([[x-5,36],[x-6,294]],1.6,{col:DARK})+line([[x+6,60],[x+5,220]],1.4,{col:DARK}))+poly([[x-14,86],[x-54,30],[x-30,30],[x-14,58]],WOOD,2.6)+poly([[x+14,86],[x+54,30],[x+30,30],[x+14,58]],WOOD,2.6);
for(const[x,y,q]of[[220,120,1],[405,168,1],[640,96,1],[1085,140,-1],[1290,104,-1],[875,176,-1]])o+=line([[x,y],[x-q*34,y-20]],4.6)+line([[x,y],[x-q*34,y-20]],2.2,{col:CREAM})+poly([[x-q*24,y-22],[x-q*40,y-34],[x-q*46,y-22],[x-q*32,y-12]],q>0?'#8fe3c0':'#e0628a',1.6);
// windows, with the thaw behind them
for(const x of[430,1070]){o+=poly([[x-46,196],[x-46,92],[x-26,66],[x+26,66],[x+46,92],[x+46,196]],WOOD,3)+poly([[x-37,189],[x-37,95],[x-22,75],[x+22,75],[x+37,95],[x+37,189]],SKY,2.4,shape([[x-40,192,1],[x-40,158],[x-10,150],[x+16,160],[x+40,152],[x+40,192,1]],CREAM,{w:1.8})+line([[x-28,176],[x-16,172],[x-4,176]],2,{col:'#6f8f5a'}))+line([[x,75],[x,189]],4)+line([[x-37,130],[x+37,130]],4);for(const q of[-1,1])o+=shape([[x+q*30,192],[x+q*33,205],[x+q*30,214],[x+q*27,205]],SKY,{w:1.4})}
// two doors, wide open. Daylight falls in from both sides
for(const[x,q,c]of[[120,1,TEAL],[1380,-1,RED]]){o+=poly([[x-66,300],[x-66,104],[x-40,64],[x+40,64],[x+66,104],[x+66,300]],DARK,3.4)+poly([[x-54,300],[x-54,108],[x-34,76],[x+34,76],[x+54,108],[x+54,300]],SKY,2.6,shape([[x-58,302,1],[x-58,214],[x-20,204],[x+22,216],[x+58,206],[x+58,302,1]],CREAM,{w:2.2})+shape([[x-30,302,1],[x-12,250],[x+16,226],[x+30,302,1]],'#b98a62',{w:1.8})+[0,1,2].map(i=>line([[x-44+i*40,246+i*12],[x-34+i*40,243+i*12]],2,{col:'#6f8f5a'})).join(''));
 o+=poly([[x-q*54,300],[x-q*54,96],[x-q*92,112],[x-q*92,322]],c,3,[-66,-80].map(k=>line([[x+q*k,108],[x+q*k,314]],1.6)).join(''))+(q>0?petal(x-73,200,13,CREAM,c):loz(x+73,200,15,CREAM,c))}
// the Doorkeeper: no face, only a door that stands ajar, and the light behind it
o+=dot(750,138,92,L.ink())+dot(750,138,88,BLUE)+Array.from({length:24},(_,i)=>g(750,138,1,line([[Math.cos(i*.2618)*62,Math.sin(i*.2618)*62],[Math.cos(i*.2618)*(i%2?80:74),Math.sin(i*.2618)*(i%2?80:74)]],3.4,{col:GOLD}))).join('')+poly([[712,196],[712,92],[728,74],[772,74],[788,92],[788,196]],DARK,3)+poly([[720,196],[720,95],[732,82],[768,82],[780,95],[780,196]],'#fbe39a',2.2)+poly([[720,196],[720,95],[752,84],[752,206]],WOOD,2.6,line([[731,96],[731,199]],1.5)+line([[742,92],[742,202]],1.5))+dot(746,150,3.4,GOLD);
// the floor: big stones, wet by the doors, and the blue strip
o+=rect(0,300,W,H-300,STONE)+line([[0,300],[W,300]],3.4);for(let r=0;r<9;r++){const y=300+r*50;o+=line([[0,y],[W,y]],1.8,{col:'#837d9b',taper:[0,0]});for(let x=(r%2)*50;x<W;x+=100)o+=line([[x+rr(-4,4),y],[x+rr(-4,4),y+50]],1.7,{col:'#837d9b',taper:[0,0]})}
for(let i=0;i<34;i++){const x=Math.floor(rr(0,15))*100+rr(8,20),y=300+Math.floor(rr(0,8))*50+rr(6,12);o+=poly([[x,y],[x+rr(40,74),y+1],[x+rr(40,70),y+rr(22,34)],[x+2,y+rr(20,32)]],S2,0)}
for(const[x,q]of[[120,1],[1380,-1]])o+=poly([[x-54,303],[x+54,303],[x+q*120+62,420],[x+q*120-90,420]],'#d9d3df',0)+[0,1,2,3].map(i=>shape([[x-30+i*q*34,330+i*18],[x-6+i*q*34,324+i*18],[x+18+i*q*34,331+i*18],[x-6+i*q*34,338+i*18]],SKY,{w:1.4})).join('');
o+=poly([[664,392],[836,392],[866,H+6],[634,H+6]],BLUE,3);for(let r=0;r<8;r++){const y=404+r*44,k=(y-392)/(H-392),x0=664-30*k,x1=836+30*k;o+=line([[x0+4,y+30],[x1-4,y+30]],1.6,{col:'#1f416a',taper:[0,0]});for(let i=0;i<4;i++){const x=x0+(x1-x0)*(i+.5)/4;o+=(i+r)%2?petal(x,y+8,11,SKY,'#254c79',1.3):loz(x,y+8,12,'#254c79',GOLD)}}
// the altar, on one step
o+=poly([[604,392],[896,392],[880,346],[620,346]],'#cfc9da',3)+poly([[668,372],[832,372],[832,316],[668,316]],WOOD,3)+poly([[660,322],[840,322],[846,304],[654,304]],CREAM,3,Array.from({length:12},(_,i)=>loz(668+i*15,315,5,i%2?RED:TEAL)).join(''))+[700,750,800].map(x=>loz(x,347,15,GOLD,RED)).join('');
// bell ropes, eight of them, worn dark where the hands go
for(const x of[596,614,632,868,886,904])o+=line([[x,30],[x+1,262]],5,{taper:[0,0]})+line([[x,30],[x+1,262]],2.6,{col:'#d9b56c',taper:[0,0]})+line([[x,196],[x+1,244]],2.6,{col:'#8a5a3a',taper:[0,0]})+dot(x+1,266,6,L.ink())+dot(x+1,266,4,RED);
fs.writeFileSync(`${out}/ch/f_ground.svg`,svg(0,0,W,H,o));
// a bench, seen from the front: whoever stands behind it seems to sit
const bench=c=>poly([[-196,-4],[-196,-38],[196,-38],[196,-4]],WOOD,3,line([[-190,-15],[190,-15]],2)+Array.from({length:9},(_,i)=>c?petal(-168+i*42,-29,6,CREAM,TEAL,1.2):loz(-168+i*42,-29,8,RED,CREAM)).join(''))+poly([[-203,-36],[203,-36],[200,-46],[-200,-46]],shade(WOOD,.14),2.8)+[-186,186].map(x=>poly([[x-8,8],[x-8,-46],[x+8,-46],[x+8,8]],DARK,2.6)).join('');
fs.writeFileSync(`${out}/ch/h_west.svg`,svg(-210,-70,420,84,bench(1)));fs.writeFileSync(`${out}/ch/h_east.svg`,svg(-210,-70,420,84,bench(0)));
const box={f_ground:[W,H,0,0],h_west:[420,84,210,70],h_east:[420,84,210,70]},from={},small=[72,160,34,150],big=[96,144,48,132];
for(const n of['jasan','osika','kuba','blazek','vilem','matej','prokop','tekla']){box[n]=small;from[n]='q'}
for(const n of['rys','sova','vydra','bobr']){box[n]=n=='sova'?big:small;from[n]='j'}for(const n of['zubr','srna']){box[n]=small;from[n]='p'}
Object.assign(box,{turh:big,vuk:big,garazi:[92,170,44,160],kaz:big,orsha:big,vojta:small,mila:[68,150,34,140],morta:[64,150,32,140],petr:[64,150,32,140]});Object.assign(from,{turh:'su',vuk:'su',garazi:'su',kaz:'k',orsha:'va',vojta:'lh',mila:'r',petr:'lh',morta:'v',mhd:'r',bared:'r'});
const pass=JSON.parse(fs.readFileSync(`${out}/../src/pass.json`));box.mhd=pass.box.mhd;
const obj=[],solid=[[640,300,860,386]];for(const y of[436,536,636])for(const[x,n]of[[388,'h_west'],[1112,'h_east']]){obj.push({n,x,y});solid.push([x-190,y-16,x+190,y+2])}
fs.writeFileSync(`${out}/../src/church.json`,JSON.stringify({W,H,K:{x0:0,y0:0,x1:0,y1:0,d0:0,d1:0},box,from,obj,solid,round:[],wins:[]}));
if(process.argv[3]=='proof'){fs.mkdirSync('/tmp/pv',{recursive:true});const inl=k=>fs.readFileSync(`${out}/${from[k]??'ch'}/${k}.svg`,'utf8').replace(/id="([\w]+)"/g,(m,i)=>`id="${k}${i}"`).replace(/url\(#(\w+)\)/g,(m,i)=>`url(#${k}${i})`).replace(/<svg[^>]*viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"[^>]*>/,(m,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">`);
 const all=[...obj,...[['rys',240,424],['zubr',330,424],['srna',420,424],['sova',530,424],['jasan',260,524],['osika',360,524],['turh',540,524],['kuba',1150,424],['blazek',1060,424],['garazi',960,424],['kaz',620,600],['mila',885,600],['orsha',610,330],['tekla',880,350]].map(([n,x,y])=>({n,x,y}))].sort((a,b)=>a.y-b.y);
 fs.writeFileSync('/tmp/pv/ch.html',`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`+inl('f_ground')+all.map(q=>g(q.x,q.y,1,inl(q.n))).join('')+'</svg>');require('./shot')([{html:'/tmp/pv/ch.html',w:W,h:H,out:'/tmp/pv/ch.jpg'}])}
