// The dog of two armies, Eneko with his board, and the snowdrift under the bare tree.
// node dog.js <velmar/public>   Writes public/q/{dog0,dog1,dog2,dogl,eneko,f_game,f_drift,f_rest}.svg and adds their boxes to src/front.json. Run it again after front.js.
const fs=require('fs');const L=require('./lib'),P=require('./parts');const out=process.argv[2];const{g,line,shape,dot}=L;L.setInk('#1d1433');L.setWM(1);P.setShut('#4b3f86');const file=`${out}/../src/front.json`,land=JSON.parse(fs.readFileSync(file));
const B=(n,x,y,w,h,b)=>{fs.writeFileSync(`${out}/q/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`);land.box[n]=[w,h,-x,-y]};
const FUR='#b98a5a',DARK='#6b4a3a',PALE='#f2e2c4',ROSE='#e0628a',MINT='#8fe3c0',SNOW='#f3f0fa',SHADE='#c9c2e6',WOOD='#8a5a44';
const leg=(x,y,dx,c)=>shape([[x-4,y-3,1],[x+4,y-3,1],[x+3.5+dx,-3,1],[x+7+dx,0],[x-4+dx,0,1]],c,{w:2});
const head=(x,y,down=0)=>g(x,y,1,shape([[-10,8,1],[-11,-4],[-4,-12],[6,-11],[11,-5,1],[21,-2+down],[23,3+down],[19,7+down],[8,9]],FUR,{w:2.2})+shape([[4,1,1],[21,-1+down],[23,3+down],[19,7+down],[7,9]],PALE,{w:1.6})+shape([[-7,-9,1],[-12,-20],[-1,-13,1]],DARK,{w:2})+shape([[1,-12,1],[4,-22],[9,-16],[9,-10,1]],PALE,{w:2})+dot(8,-3,1.9,'#1d1433')+dot(22,1+down,2.8,'#1d1433')+line([[19,5+down],[12,5+down]],1.4));
const collar=(x,y,a=0)=>shape([[x-8,y-3+a,1],[x+6,y-7,1],[x+8,y-3,1],[x-6,y+2+a,1]],ROSE,{w:1.6})+shape([[x-6,y+1+a,1],[x+8,y-3,1],[x+9,y+1,1],[x-4,y+6+a,1]],MINT,{w:1.6});
const tail=(x,y,up)=>shape([[x+3,y-4,1],[x-10,y-6-up],[x-20,y-16-up],[x-17,y-3-up*.6],[x-6,y+4],[x+3,y+4,1]],DARK,{w:2});
const trunk=shape([[-24,-22,1],[-20,-34],[0,-35],[18,-36],[24,-26],[20,-15],[0,-13],[-18,-12]],FUR,{w:2.2,inside:shape([[-14,-38,1],[4,-38,1],[2,-26],[-8,-24]],DARK,{w:0})});
const walk=(a,b,down=0)=>tail(-20,-27,a?6:2)+leg(-14,-16,-a,DARK)+leg(12,-16,-b,DARK)+trunk+leg(-18,-16,a,FUR)+leg(17,-16,b,FUR)+collar(20,-33)+head(27,-42+down,down/2);
B('dog0',-48,-72,104,80,tail(-13,-8,-4)+shape([[-20,0,1],[-24,-14],[-12,-30],[2,-44],[14,-42],[18,-24],[17,-2,1],[8,0,1],[7,-12,1],[2,0,1]],FUR,{w:2.2,inside:shape([[-22,-20,1],[-4,-40,1],[2,-26],[-10,-12]],DARK,{w:0})})+shape([[10,-14,1],[18,-16,1],[20,-3,1],[24,0],[11,0,1]],PALE,{w:2})+collar(10,-41)+head(17,-51));
B('dog1',-48,-72,104,80,walk(8,-6));B('dog2',-48,-72,104,80,walk(-6,8,6));
B('dogl',-48,-44,104,52,tail(-24,-6,-6)+shape([[-28,0,1],[-30,-12],[-14,-21],[8,-19],[20,-12],[22,0,1]],FUR,{w:2.2,inside:shape([[-24,-20,1],[-2,-22,1],[-4,-10],[-18,-8]],DARK,{w:0})})+shape([[14,-5,1],[36,-4,1],[40,0],[14,0,1]],PALE,{w:2})+collar(18,-13)+head(28,-12,3));
const antlers=(k,c)=>[-1,1].map(q=>[[[[q*3,-92],[q*10,-103],[q*11,-118],[q*6,-130]],4],[[[q*10,-106],[q*19,-112],[q*22,-124]],3],[[[q*11,-117],[q*19,-126],[q*18,-136]],2.6]].map(([p,w])=>line(p.map(([x,y])=>[x*k,-92+(y+92)*k]),w+2.4,{taper:[0,.4]})+line(p.map(([x,y])=>[x*k,-92+(y+92)*k]),w,{taper:[0,.4],col:c})).join('')).join('');
B('eneko',-34,-150,72,160,antlers(.8,'#e9d5a8')+P.person({walk:0,coat:'#2f7f77',cloak:'#8a7a4a',hair:'#8f8aa0',beard:'#8f8aa0',trim:ROSE,seed:14}));
// a chest with a board scratched into its lid, and stones on it
const cell=(i,j)=>[-19+i*9.5,-42+j*4.6];
B('f_game',-40,-56,80,64,shape([[-29,-22,1],[29,-22,1],[27,0,1],[-27,0,1]],WOOD,{w:2.4})+line([[-28,-10],[28,-10]],1.6)+shape([[-30,-48,1],[30,-48,1],[34,-20,1],[-34,-20,1]],'#e8c98a',{w:2.4})+[0,1,2,3,4].map(i=>line([cell(i,0),cell(i,4)].map(([x,y])=>[x,y-2]),1)+line([cell(0,i),cell(4,i)].map(([x,y])=>[x,y-2]),1)).join('')+[[1,0,0],[1,1,0],[1,2,0],[3,4,0],[2,1,1],[2,2,1],[2,3,1],[3,2,1]].map(([i,j,w])=>{const[x,y]=cell(i,j);return dot(x,y-2,3.6,'#1d1433')+dot(x,y-2,w?2.7:2,w?'#f3f0fa':'#4b3f86')}).join('')+shape([[-31,-46,1],[-24,-51],[-14,-49],[-22,-45]],SNOW,{w:1.4}));
const drift=shape([[-46,2,1],[-40,-10],[-20,-19],[4,-22],[28,-15],[44,-6],[48,2,1]],SNOW,{w:2.2,inside:shape([[-50,6,1],[-20,-4],[14,-9],[50,-4],[52,6,1]],SHADE,{w:0})});
const arrow=(x,y)=>shape([[x-1.5,y,1],[x+1.5,y,1],[x-12,y-32,1],[x-15,y-31,1]],'#f6ecd6',{w:1.6})+shape([[x-9,y-20,1],[x-4,y-30,1],[x-11,y-41,1],[x-19,y-38,1]],ROSE,{w:1.6});
B('f_drift',-56,-70,112,80,drift+arrow(2,-17)+shape([[20,-12,1],[27,-18],[34,-14],[31,-7],[22,-6]],'#8e2f55',{w:1.8}));
// the grave beside the church: a board without a name yet, and stones on it
B('f_rest',-50,-70,100,78,shape([[-40,2,1],[-32,-10],[0,-15],[32,-10],[42,2,1]],SNOW,{w:2.2,inside:shape([[-44,6,1],[0,-4],[46,6,1]],SHADE,{w:0})})+shape([[-13,-12,1],[-12,-50],[0,-58],[12,-50],[13,-12,1]],WOOD,{w:2.4})+line([[-7,-42],[7,-42]],1.8)+line([[-7,-35],[5,-35]],1.8)+dot(-16,-12,4,'#1d1433')+dot(18,-11,4,'#1d1433')+dot(18,-11,2.7,'#f3f0fa'));
fs.writeFileSync(file,JSON.stringify(land));
