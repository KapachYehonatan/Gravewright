// The people who bring their quarrels to the kitchen king of Bostorre.
// node king.js <velmar/public>   Writes public/su/k_*.svg and adds their boxes to src/supper.json. The hall itself is drawn by supper.js, which must run before this.
const fs=require('fs');const L=require('./lib'),P=require('./parts');const out=process.argv[2];
const{g,flat,shape,line,rect,dot}=L;const{poly,puff}=P;L.setInk('#1d1420');L.setWM(1);
const file=`${out}/../src/supper.json`,land=JSON.parse(fs.readFileSync(file)),box=land.box;
const CREAM='#f6e9c8',GOLD='#e8b13c',RED='#b8352c',WOOD='#7a4a2c';
const B=(n,x,y,w,h,b)=>{fs.writeFileSync(`${out}/su/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`);box[n]=[w,h,-x,-y]};
const K=1.14,Man=(n,o,extra='')=>B(n,-44,-160,92,170,g(0,0,K,P.person({walk:0,...o})+extra));
const chalk=[[-5.4,-14],[5,-14]].map(([x,y])=>flat(puff(x,y,2.7,3.2,7,.2),'#fbf7ea')+dot(x+1,y+7,.9,'#fbf7ea')+dot(x-2,y-7,1,'#fbf7ea')).join('');
Man('k_kostas',{coat:'#4f7a4a',coat2:'#2f5230',hair:'#a8623a',beard:'#a8623a',trim:GOLD,seed:31},chalk);
Man('k_petras',{coat:'#35477a',coat2:'#232f57',hair:'#a8623a',trim:RED,seed:32});
Man('k_ramune',{skirt:'#6b4a78',coat:'#8d6a9c',coat2:CREAM,head:'kerchief',kc:CREAM,hair:'#5b2f22',trim:RED,seed:33});
const list=poly([[14,-60],[30,-63],[33,-40],[17,-37]],CREAM,2,[0,1,2,3].map(i=>line([[18,-56+i*4.6],[28,-58+i*4.6]],1.1)).join(''));
const seam=line([[-10,-9],[-4,-5]],2,{col:RED,taper:[0,0]})+[0,1,2].map(i=>line([[-10+i*2.6,-11+i*1.6],[-8+i*2.6,-5+i*1.4]],1.3,{col:RED,taper:[0,0]})).join('');
Man('k_teofil',{coat:'#8f7d5c',coat2:'#6d5d42',hair:'#3a2a24',hat:'fur',trim:'#5d6675',seed:34},list+shape([[14,-44],[15,-39],[20,-39],[21,-43],[17,-46]],'#f0d3ae',{w:1.1})+poly([[-9,-40],[-2,-41],[-1,-33],[-8,-32]],'#b09b74',1.2,line([[-8,-38],[-3,-36]],1))+seam);
// gloves lined with fur, which no washerwoman has
const glove=[-14,15].map(x=>shape([[x-3.4,-44],[x-3,-37],[x+3,-37],[x+3.4,-44]],'#2f3642',{w:1.2})+shape(puff(x,-45,4.6,2.4,7,.15),CREAM,{w:1})).join('');
Man('k_grey',{skirt:'#6a7078',coat:'#8a9098',coat2:'#5b6169',head:'kerchief',kc:'#a9adb3',hair:'#7d8791',trim:'#8a9098',seed:12},glove);
fs.writeFileSync(file,JSON.stringify(land));
// Gabija also stands beside the road in Medune
{const m=`${out}/../src/lhotka.json`,l=JSON.parse(fs.readFileSync(m));l.box.gabija=box.gabija;l.from.gabija='su';fs.writeFileSync(m,JSON.stringify(l))}
