// Two more children for Elurbide: Rokas, in a sack with holes for the arms, and Ekia, with goat feet under her boots.
// node hide.js <velmar/public>   Writes public/j/rokas.svg and ekia.svg and adds their boxes to src/village.json. Run it again after village.js.
const fs=require('fs');const L=require('./lib'),P=require('./parts');const out=process.argv[2];const{g,line,shape,dot}=L;L.setInk('#12303b');L.setWM(1);P.setShut('#d2452f');const file=`${out}/../src/village.json`,land=JSON.parse(fs.readFileSync(file));
const B=(n,b)=>{fs.writeFileSync(`${out}/j/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-34 -150 72 160" width="72" height="160">${b}</svg>`);land.box[n]=[72,160,34,150]};
const antlers=(k,c)=>[-1,1].map(q=>[[[[q*3,-92],[q*10,-103],[q*11,-118],[q*6,-130]],4],[[[q*10,-106],[q*19,-112],[q*22,-124]],3]].map(([p,w])=>line(p.map(([x,y])=>[x*k,-92+(y+92)*k]),w+2.4,{taper:[0,.4]})+line(p.map(([x,y])=>[x*k,-92+(y+92)*k]),w,{taper:[0,.4],col:c})).join('')).join('');
const patch=shape([[-9,-42,1],[3,-43,1],[4,-31,1],[-8,-30,1]],'#d9b26a',{w:1.6})+line([[-11,-38],[-7,-38]],1.2)+line([[2,-35],[6,-35]],1.2);
B('rokas',g(0,0,.6,P.person({walk:0,coat:'#c9a46a',coat2:'#a9834c',hair:'#3a2a24',trim:'#8b6a3c',scarf:'#d2452f',boots:'#8d8a84',seed:23})+patch));
B('ekia',g(0,0,.52,antlers(.26,'#e9d5a8')+P.person({walk:0,skirt:'#6a9a4c',coat:'#fbf3d8',coat2:'#f4b63f',hair:'#2f2a2a',braid:true,trim:'#d2452f',seed:12})+[-6,9].map(x=>shape([[x-6,-3,1],[x+6,-3,1],[x+7,5,1],[x+1,5,1],[x,1,1],[x-1,5,1],[x-7,5,1]],'#9a5f3a',{w:1.6})).join('')));
fs.writeFileSync(file,JSON.stringify(land));
