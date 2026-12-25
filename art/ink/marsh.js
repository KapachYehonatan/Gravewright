// The marsh at dusk: wooden paths that fork in the mist, dead ends, and the village of Blatna on its stilts.
// node marsh.js <velmar/public>   Writes public/w/*.svg and src/marsh.json. Tur and Sava's head are borrowed from the city, so run that first.
const fs=require('fs');const L=require('./lib'),P=require('./parts'),S=require('./sava');const out=process.argv[2]||'out/marsh';fs.mkdirSync(out+'/w',{recursive:true});
const{g,flat,shape,line,rect,hatch,dot,rr,R,srand,pick,smooth,nibline}=L;const{poly,puff,at}=P;const{lozenge}=S;L.setInk('#0f1c26');L.setWM(1);P.setShut('#a8452f');
const W=2960,H=1040,box={},from={},obj=[],solid=[],round=[],WATER='#1e5560',DEEP='#143f4b',GLINT='#4f8f92',MOSS='#6f8a4c',MOSS2='#4d7a5c',C='#f1e2bd',G='#e3b04b',RED='#bf3423';
const svg=(x,y,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
const B=(n,x,y,w,h,b)=>{fs.writeFileSync(`${out}/w/${n}.svg`,svg(x,y,w,h,b));box[n]=[w,h,-x,-y]};
// ---- where one can walk: islands, and planks between them
const isles={start:[190,770,170,92],one:[610,650,84,50],shoe:[850,452,98,56],two:[1040,770,104,58],girl:[1250,560,82,46],three:[1500,800,100,56],sunk:[1690,930,92,46],blatna:[2110,520,300,164],end:[2450,850,92,50]};
const planks=[['start','one'],['one','shoe'],['one','two'],['two','girl'],['two','three'],['girl','three'],['three','sunk'],['three','blatna'],['blatna','end']];
const edge=(k,tx,ty)=>{const[x,y,a,b]=isles[k],d=Math.hypot((tx-x)/a,(ty-y)/b);return[x+(tx-x)/d*.82,y+(ty-y)/d*.82]};
const ways=planks.map(([a,b])=>{const A=isles[a],Z=isles[b];return[edge(a,Z[0],Z[1]),edge(b,A[0],A[1])]});
const near=(x,y)=>{let m=1e9;for(const[a,b]of ways){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x-a[0]-t*dx,(y-a[1]-t*dy)*1.2))}return m};
const inIsle=(x,y,k=1)=>Object.values(isles).some(([a,b,c,d])=>Math.hypot((x-a)/c,(y-b)/d)<k);
{srand(31);let o=rect(0,0,W,H,WATER);
 // still water in long drawn lines, with deeper pools of violet
 for(let i=0;i<16;i++){const x=rr(0,W),y=rr(40,H-30);o+=shape(puff(x,y,rr(90,230),rr(18,44),18,.06),i%3?'#1a4a58':'#2c3f63',{w:0})}
 for(let i=0;i<520;i++){const x=rr(-20,W),y=rr(6,H-4),l=rr(20,96);o+=line([[x,y],[x+l*.3,y-2.5],[x+l*.7,y+2],[x+l,y]],i%4?1.5:2.2,{col:i%4?DEEP:GLINT,taper:[.5,.5]})}
 const isl=(k,c)=>{const[x,y,a,b]=isles[k],n=a>200?18:12,q=Array.from({length:n},(_,i)=>{const t=i/n*6.283,r=rr(.99,1.09);return[x+Math.cos(t)*a*r,y+Math.sin(t)*b*r]}),p=smooth(q,true);let s='';
  // the water answers the shore with its own outline, again and again
  ['#7fb3ac',GLINT,'#3c7a82','#2f6a74'].forEach((col,i)=>{const d=9+i*10,r=p.map(v=>{const l=Math.hypot(v[0]-x,v[1]-y);return[v[0]+(v[0]-x)/l*d,v[1]+(v[1]-y)/l*d*.75+7]});let j=0;while(j<r.length-4){const l=Math.floor(rr(9,26));s+=nibline(r.slice(j,j+l),2-i*.25,{col,taper:[.4,.4]});j+=l+Math.floor(rr(1,4+i*2))}});
  let m='';for(let Y=y-b;Y<y+b+10;Y+=14)for(let X=x-a-20+(Math.round(Y/14)%2)*12;X<x+a+20;X+=24){const u=X+rr(-2,2),v=Y+rr(-2,2);m+=line([[u-3.5,v-6],[u-1.5,v-2],[u,v]],1.4,{col:P.shade(c,-.32),taper:[.6,0]})+line([[u+3.5,v-6],[u+1.5,v-2],[u,v]],1.4,{col:P.shade(c,-.32),taper:[.6,0]})}
  return s+g(0,9,1,shape(q,'#12343f',{w:0}))+shape(q,c,{w:2,inside:m})};
 const order=Object.keys(isles).sort((a,b)=>isles[a][1]-isles[b][1]);for(const[i,k]of order.entries())o+=isl(k,['start','two','blatna','three'].includes(k)?MOSS:MOSS2);
 // trodden earth in the village
 {const[x,y]=isles.blatna;o+=shape(puff(x,y+34,196,58,22,.08),'#a98a5c',{w:0,inside:Array.from({length:40},()=>{const X=x+rr(-190,190),Y=y+34+rr(-54,54);return line([[X,Y],[X+rr(8,20),Y+rr(-1,1)]],1.4,{col:'#7d6340'})}).join('')})}
 // planks: every board laid across the way, on posts, no two alike
 for(const[a,b]of ways){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),n=Math.round(l/13),ux=dx/l,uy=dy/l,nx=-uy*21,ny=ux*17,c=t=>[a[0]+dx*t,a[1]+dy*t];let s='';
  for(let i=0;i<=n;i+=4)for(const k of[-1,1]){const q=c(i/n);s+=poly([[q[0]+nx*k-3.4,q[1]+ny*k],[q[0]+nx*k+3.4,q[1]+ny*k],[q[0]+nx*k+3.4,q[1]+ny*k+22],[q[0]+nx*k-3.4,q[1]+ny*k+22]],'#7a5a44',1.3)+line([[q[0]+nx*k-9,q[1]+ny*k+24],[q[0]+nx*k+9,q[1]+ny*k+24]],1.6,{col:'#7fb3ac',taper:[.4,.4]})}
  for(let i=0;i<n;i++){const p=c(i/n),q=c((i+.84)/n),e=rr(-.13,.13),f=rr(-.13,.13);s+=poly([[p[0]+nx*(1+e),p[1]+ny*(1+e)],[q[0]+nx*(1+e),q[1]+ny*(1+e)],[q[0]-nx*(1+f),q[1]-ny*(1+f)],[p[0]-nx*(1+f),p[1]-ny*(1+f)]],pick(['#c9ad82','#bb9c70','#d6bd94','#a98a68']),1.2)}o+=s}
 // moon in the water beside the last island
 o+=shape(puff(2250,930,60,22,20,.02),'#f1e3a2',{w:0});for(let i=0;i<6;i++)o+=line([[2186+rr(-6,6),914+i*7],[2230,912+i*7],[2270,916+i*7],[2316+rr(-6,6),914+i*7]],2.4,{col:WATER,taper:[.4,.4]});
 for(let i=0;i<70;i++){const x=rr(20,W-20),y=rr(30,H-20);if(inIsle(x,y,1.3)||near(x,y)<44)continue;o+=shape([[x-13,y],[x-6,y-6],[x+7,y-6],[x+13,y,1],[x+3,y,1],[x+9,y+5],[x-5,y+6]],'#6f9a5c',{w:1.3})+(R()<.5?P.flower(x-4,y+3,'#c9b3df',1.1):'')}
 fs.writeFileSync(`${out}/w/w_ground.svg`,svg(0,0,W,H,o));box.w_ground=[W,H,0,0]}
// ---- things that stand up
const put=(n,x,y,r=0,ry)=>{obj.push({n,x,y});if(r)round.push([x,y-2,r])};
const reeds=(n,c)=>{let o='';for(let i=0;i<n;i++){const a=(i-n/2)*4.8,h=rr(30,58),b=a*1.5+rr(-3,3);o+=line([[a,0],[a*1.1,-h*.5],[b,-h]],3.2,{taper:[0,.4],nib:.2})+line([[a,0],[a*1.1,-h*.5],[b,-h]],1.5,{taper:[0,.4],nib:.2,col:c});if(i%2)o+=shape([[b-2.6,-h+1],[b,-h-14],[b+2.6,-h+1],[b,-h+3]],'#7a4326',{w:1.1})}return o};
for(let i=0;i<4;i++){srand(40+i);B('w_reed'+i,-40,-80,80,86,reeds(6+i%3*2,i%2?'#93ad5a':'#6f9a6a'))}
for(let i=0;i<3;i++)B('w_dead'+i,-90,-190,180,198,P.dead({seed:[3,9,12][i],h:150+i*14,c:'#4a3f5c'}));
srand(77);{let n=0;for(let i=0;i<900&&n<88;i++){const x=rr(20,W-20),y=rr(60,H-10),e=inIsle(x,y,1.12)&&!inIsle(x,y,.9),far=!inIsle(x,y,1.3);if(near(x,y)<44||!(e||(far&&R()<.13)))continue;if(Math.abs(x-2110)<270&&y>560&&y<720)continue;put('w_reed'+n++%4,x,y)}}
for(const[x,y,i]of[[80,722,0],[790,430,2],[905,470,0],[1104,742,1],[1210,540,2],[1562,822,0],[1720,908,1],[1000,300,2],[1420,420,0],[640,980,1],[1870,250,2],[420,420,0]])put('w_dead'+i,x,y,inIsle(x,y)?8:0);
const hut=(n,x,y,o)=>{srand(o.seed);B(n,-30,-178,250,214,P.house({h:48,gh:80,w:108,win:1,wall:'#8a6a58',stilts:22,...o}));obj.push({n,x,y});solid.push([x-6,y-34,x+184,y+16])};
hut('w_hut0',1872,474,{seed:3,roof:'#5f4a78',roof2:'#8470a2'});hut('w_hut1',2056,430,{seed:6,roof:'#3f6a5c',roof2:'#5e8c74'});hut('w_hut2',2226,486,{seed:8,roof:'#7a3f52',roof2:'#a3687f'});
// a post with forty-nine notches, a rack of eels, the piled fire, a boat, a cradle of reeds
{let s=poly([[-9,4],[9,4],[8,-104],[-8,-104]],'#9a7a56',2.2)+shape([[-12,-102,1],[0,-122,1],[12,-102,1]],C,{w:2});for(let i=0;i<30;i++)s+=line([[-6+(i%2)*2,-96+i*3.1],[5,-97+i*3.1]],1.5);B('w_tally',-20,-128,40,136,s);put('w_tally',2066,488,9)}
{let s=line([[-44,4],[-40,-64]],5,{taper:[0,0]})+line([[44,4],[40,-64]],5,{taper:[0,0]})+line([[-52,-60],[52,-60]],5,{taper:[0,0]});for(let i=0;i<7;i++){const x=-34+i*11.5;s+=shape([[x-3,-59],[x-4,-36],[x-1,-16],[x+1,-10,1],[x+3,-20],[x+3.4,-40],[x+3,-59]],i%2?'#5a4a5c':'#6d5a4a',{w:1.4,inside:line([[x,-54],[x,-20]],1)})}B('w_eels',-58,-72,116,80,s);put('w_eels',2316,556);solid.push([2270,544,2362,560])}
{srand(5);let s='';for(let r=0;r<5;r++)for(let i=0;i<7-r;i++){const x=-39+i*13+r*6.5,y=-6-r*12;s+=dot(x,y,7.6,'#0f1c26')+dot(x,y,6.2,pick(['#c79a5c','#a5683a','#b9854a']))+dot(x,y,2.6,'#7d4a2a')}for(let i=0;i<9;i++)s+=line([[rr(-40,40),-rr(4,40)],[rr(-30,30),-rr(56,82)]],2,{col:'#93ad5a',taper:[0,.6]});B('w_pile',-54,-88,108,94,s);put('w_pile',2110,634);solid.push([2062,616,2158,638])}
{const s=shape([[-56,-14,1],[-30,-4],[30,-4],[58,-16,1],[36,14],[-34,14]],'#8a5a3a',{w:2,inside:line([[-46,0],[0,6],[46,0]],1.3)})+line([[-60,20],[-20,24],[40,22],[70,18]],1.9,{col:GLINT});B('w_boat',-74,-24,150,54,s);put('w_boat',1760,640);put('w_boat',330,900)}
{const s=shape([[-26,0],[-31,-16],[-22,-22],[24,-22],[32,-15],[25,0]],'#c79a5c',{w:2,inside:hatch(-28,-20,28,-20,12,0,20,1.2)+hatch(-30,-16,-30,-2,4,58,0,1)})+shape([[-24,-20],[-26,-36],[-10,-42],[-4,-22]],'#a5683a',{w:1.8,inside:hatch(-22,-36,-8,-38,4,2,14,1)})+shape([[-8,-22,1],[0,-27],[18,-26],[24,-20,1]],C,{w:1.5});B('w_cradle',-38,-48,76,54,s);put('w_cradle',1918,512)}
{const s=shape([[-9,-1,1],[-8,-8],[-1,-9],[2,-5],[10,-3],[11,0,1]],RED,{w:1.5})+line([[-4,-6],[3,-3]],1.3,{col:C});B('w_shoe',-14,-12,28,16,s);put('w_shoe',878,466)}
B('w_rag',-10,-74,40,80,poly([[-3,4],[3,4],[3,-66],[-3,-66]],'#9a7a56',1.8)+shape([[3,-62,1],[20,-60],[26,-52,1],[15,-50],[22,-42,1],[3,-46,1]],C,{w:1.6}));for(const[x,y]of[[664,628],[1108,798],[1566,772]])put('w_rag',x,y);
{const s=poly([[-30,8],[30,8],[27,-18],[-27,-18]],'#7a5a44',2)+line([[-24,-18],[-30,-46]],3)+line([[24,-18],[31,-50]],3)+shape([[-34,-44,1],[0,-54],[35,-49,1],[30,-40,1],[0,-45],[-32,-36,1]],'#93ad5a',{w:1.6})+[-14,0,14].map(x=>dot(x,-6,3,'#f6cf62')).join('');B('w_cart',-40,-60,80,72,s);put('w_cart',1698,930,16)}
// ---- people
const Man=(n,o)=>B(n,-34,-140,72,150,P.person(o));
Man('vit',{walk:0,coat:'#7a6a44',cloak:'#4a5a3f',head:'hat',hat:'#93ad5a',beard:'#7a4326',item:'staff',seed:3,trim:'#dba63f'});
Man('radka',{walk:0,skirt:'#5f4a78',coat:'#a3687f',coat2:'#e8cf98',head:'kerchief',kc:'#2b6e73',seed:4});
Man('jitka',{walk:0,skirt:'#33445e',coat:'#8a5a4a',coat2:'#f1e2bd',head:'kerchief',kc:'#a8452f',cloak:'#4b3b68',seed:5});
Man('matous',{walk:0,coat:'#a8452f',head:'hair',hair:'#2f2622',beard:'#2f2622',item:'staff',seed:6,trim:'#f6cf62'});
Man('reeve1',{walk:0,skirt:'#4d6a58',coat:'#c79a5c',head:'kerchief',kc:'#8470a2',item:'basket',seed:7});
Man('reeve2',{walk:0,coat:'#5f7b86',head:'hat',hat:'#6b4a33',beard:'#cfc4a8',seed:8});
{const b=box.radka;fs.writeFileSync(`${out}/w/blanka.svg`,svg(-34,-140,72,150,g(0,0,.68,P.person({walk:0,skirt:'#bf3423',coat:'#e2a548',coat2:'#f7ecd2',hair:'#d9a05a',braid:true,seed:9}))));box.blanka=[...b]}
// ---- the one who calls: reeds, water and moss, bent like somebody looking under a bed; two small lights where the cuttings are
{srand(9);let s='';const stem=(p,w,c)=>line(p,w+2.4,{taper:[.1,.5]})+line(p,w,{taper:[.1,.5],col:c}),cs=['#93ad5a','#6f9a6a','#b3bd72','#4d7a5c'];
 for(let i=0;i<34;i++){const a=(i-17)*2.6;s+=stem([[a*1.6+rr(-5,5),0],[a*.9,-60],[a*.62+8,-128],[a*.5+26,-176+Math.abs(a)*.4]],3,cs[i%4])}
 s+=shape([[-30,-104],[-24,-140],[4,-178],[34,-186],[52,-168],[44,-134],[24,-104],[0,-92]],'#3f6a5c',{w:2.4,inside:Array.from({length:40},()=>{const x=rr(-28,48),y=rr(-184,-96);return line([[x,y],[x-3,y+7],[x-1,y+14]],1.6,{col:pick(['#6f9a6a','#93ad5a','#2b4f45'])})}).join('')});
 for(const[p]of[[[[-20,-124],[-44,-92],[-34,-52],[-46,-30]]],[[[36,-132],[70,-108],[82,-66],[74,-44]]]])for(let i=0;i<6;i++)s+=stem(p.map(([x,y],k)=>[x+rr(-4,4)+(k===3?(i-2.5)*5:0),y+(k===3?rr(0,12):0)]),2.4,cs[i%4]);
 // head: a water-filled hollow with no face
 s+=shape([[32,-178],[30,-206],[48,-228],[72,-226],[86,-204],[82,-178],[62,-164],[44,-166]],'#4d7a5c',{w:2.6,inside:Array.from({length:22},()=>{const x=rr(32,84),y=rr(-224,-170);return line([[x,y],[x+3,y+8]],1.5,{col:'#93ad5a'})}).join('')})+shape([[52,-184],[50,-204],[64,-216],[78,-204],[77,-184],[64,-174]],'#0f1c26',{w:0})+line([[56,-186],[60,-198],[70,-198],[73,-188],[66,-180]],1.6,{col:'#2f6a74'})+line([[62,-188],[66,-192],[68,-187]],1.4,{col:'#4f8f92'})+Array.from({length:15},(_,i)=>{const x=34+i*3.6;return stem([[58+(i-7)*1.6,-228],[x,-206],[x+(i-7)*.7,-186+rr(-8,8)],[x+(i-7)*.9,-160+rr(-14,10)]],2.2,cs[i%4])}).join('');
 for(const[x,y]of[[46,-226],[74,-226]])s+=line([[x,y],[x-1,y-10],[x+(x>60?5:-5),y-17]],6,{taper:[0,.2]})+line([[x,y],[x-1,y-10],[x+(x>60?5:-5),y-17]],3.4,{taper:[0,.2],col:C});
 for(let i=0;i<9;i++){const x=rr(-30,76),y=rr(-150,-50);s+=line([[x,y],[x+rr(-2,2),y+rr(12,26)]],1.8,{col:'#7fb3ac'})}
 B('caller',-64,-256,164,264,s)}
const city=JSON.parse(fs.readFileSync(`${out}/../src/city.json`));for(const n of['tur','mhd']){box[n]=city.box[n];from[n]='r'}
obj.sort((a,b)=>a.y-b.y);
fs.writeFileSync(`${out}/../src/marsh.json`,JSON.stringify({W,H,K:{x0:0,y0:0,x1:0,y1:0,d0:0,d1:0},box,from,obj,solid,round,wins:[],isles,ways}));
