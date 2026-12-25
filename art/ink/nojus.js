// Nojus, who has been standing in the marsh for three days: a reed-cutter's coat, and a soldier's belt under it.
// node nojus.js <velmar/public>   Writes public/w/nojus.svg and adds its box to src/marsh.json
const fs=require('fs');const L=require('./lib'),P=require('./parts');const out=process.argv[2];const{g,shape,line,dot}=L;L.setInk('#1d1420');L.setWM(1);
const file=`${out}/../src/marsh.json`,land=JSON.parse(fs.readFileSync(file));
const belt=shape([[-11.500,-55,1],[11.500,-55,1],[11.500,-47,1],[-11.500,-47,1]],'#5a3524',{w:1.4})+dot(0,-51,6,'#1d1420')+dot(0,-51,4.7,'#e8b13c')+line([[-1,-49],[-3,-53]],1.2)+line([[1,-49],[3,-53]],1.2);
const wet=[[-7,-20],[-1,-16],[6,-21],[-4,-27],[9,-28]].map(([x,y])=>line([[x,y-4],[x,y+3]],1.3,{col:'#2f4a4e'})).join('');
fs.writeFileSync(`${out}/w/nojus.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-44 -160 92 170" width="92" height="170">${g(0,0,1.14,P.person({walk:0,coat:'#5f7a52',coat2:'#3c5236',hair:'#3a2a24',beard:'#3a2a24',trim:'#3c5236',scarf:'#8a9098',boots:'#3b2a22',seed:41})+belt+wet)}</svg>`);
land.box.nojus=[92,170,44,160];fs.writeFileSync(file,JSON.stringify(land));
