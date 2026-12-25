// The pass over the mountains, in the last light: three shelves of snow above a sea of cloud, and the painted poles of the Rohati.
// node pass.js <velmar/public> [proof]   Writes public/p/*.svg, src/pass.json and src/signs.json. Tur and Sava's head are borrowed from the city, so run that first.
const fs=require('fs');const L=require('./lib'),P=require('./parts'),S=require('./sava'),SIGNS=require('./signs');const out=process.argv[2]||'out/pass';fs.mkdirSync(out+'/p',{recursive:true});
const{g,flat,shape,line,rect,hatch,dot,rr,R,srand,pick,smooth,nibline}=L;const{poly,puff}=P;const{lozenge}=S;L.setInk('#1b1a33');L.setWM(1);P.setShut('#a8452f');
const W=2400,H=1480,box={},from={},obj=[],solid=[],round=[],SNOW='#fbe9e0',ROSE='#f3c3b8',BLUE='#a9b9de',DEEP='#7f8fc4',ROCK='#4a4574',ROCK2='#6a5f93',LIT='#ee9a6c',C='#f7ecd2',G='#f6c052',RED='#c8352b',WOOD='#8a5236';
const svg=(x,y,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
const B=(n,x,y,w,h,b)=>{fs.writeFileSync(`${out}/p/${n}.svg`,svg(x,y,w,h,b));box[n]=[w,h,-x,-y]};
const isles={start:[180,1330,130,66],shelf:[560,1282,112,56],warm:[960,1322,156,62],cold:[1420,1262,160,60],slope:[1880,1290,120,58],field:[1770,968,250,92],srna:[1230,892,158,66],ledge:[690,908,120,58],yard:[960,520,290,92]};
const planks=[['start','shelf'],['shelf','warm'],['warm','cold'],['cold','slope'],['cold','field'],['field','srna'],['srna','ledge'],['ledge','yard']];
const edge=(k,tx,ty)=>{const[x,y,a,b]=isles[k],d=Math.hypot((tx-x)/a,(ty-y)/b);return[x+(tx-x)/d*.8,y+(ty-y)/d*.8]};
const ways=planks.map(([a,b])=>{const A=isles[a],Z=isles[b];return[edge(a,Z[0],Z[1]),edge(b,A[0],A[1])]});
const near=(x,y)=>{let m=1e9;for(const[a,b]of ways){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x-a[0]-t*dx,(y-a[1]-t*dy)*1.2))}return m};
const inIsle=(x,y,k=1)=>Object.values(isles).some(([a,b,c,d])=>Math.hypot((x-a)/c,(y-b)/d)<k);
// a peak: a dark side, and a side on which the evening lies
const peak=(x,y,w,h,c,lit,s)=>{srand(s);const top=[x+rr(-.06,.06)*w,y-h],l=[],r=[];for(let i=1;i<5;i++){const t=i/5;l.push([top[0]-w*.5*t+rr(-9,9),y-h+h*t+rr(-7,7),1]);r.push([top[0]+w*.5*t+rr(-9,9),y-h+h*t+rr(-7,7),1])}
 const ridge=[[top[0],top[1],1],[top[0]+w*.05,y-h*.72,1],[top[0]-w*.03,y-h*.45,1],[top[0]+w*.09,y-h*.2,1],[top[0]+w*.03,y,1]];
 return shape([[top[0],top[1],1],...r,[x+w*.55,y,1],[x-w*.55,y,1],...l.reverse()],c,{w:2.6,inside:flat([...ridge,[x-w*.7,y,1],...l.map(p=>[p[0]-8,p[1],1])],lit)+hatch(top[0]+w*.06,y-h*.8,x+w*.4,y-h*.05,16,-w*.03,h*.13,1.5,{col:'#3d3a68'})+hatch(top[0]-w*.06,y-h*.7,x-w*.34,y-h*.06,8,-w*.05,h*.05,1.4,{col:'#c8795e'})})};
{srand(71);let o=rect(0,0,W,H,ROSE);
 // sky
 [['#3f4a86',0],['#6a5f9e',58],['#b06f9b',112],['#e8876f',158],['#f6b65f',200]].forEach(([c,y],i)=>{o+=rect(0,y,W,120,c);if(i)o+=line([[0,y],[W*.25,y+rr(-4,4)],[W*.6,y+rr(-4,4)],[W,y]],1.8,{col:L.ink()})});for(let i=0;i<46;i++){const x=rr(0,W),y=rr(4,96);o+=lozenge(x,y,rr(2,4.4),0,'#f7ecd2','#f6c052')}
 for(const[x,w,h,s]of[[120,420,190,1],[470,380,140,2],[1450,430,170,3],[1840,520,236,4],[2240,420,180,5],[1130,330,90,6]])o+=peak(x,300,w,h,'#6a63a0','#f4a884',s);
 for(const[x,w,h,s]of[[330,560,270,11],[1590,600,280,12],[2110,560,250,13],[20,420,250,14]])o+=peak(x,430,w,h,ROCK,'#f9cdb6',s);
 // the three shelves of snow, each ending in a cliff
 const shelf=(pts,cliff,s)=>{srand(s);const e=smooth(pts,false,10);let q='';const low=e.map(p=>[p[0]+rr(-3,3),p[1]+cliff+rr(-12,12),1]);
  let ins='';for(let i=0;i<e.length;i+=1){const p=e[i];if(R()<.62)ins+=line([[p[0],p[1]-4],[p[0]+rr(-7,7),p[1]+cliff*.4],[p[0]+rr(-14,14),p[1]+cliff*rr(.55,1)]],rr(1.5,3),{col:pick(['#2f2b55',ROCK2,'#8d79a8']),taper:[.05,.6]});}
  // broad faces of rock that catch the evening, and here and there a ledge with snow
  {const top=x=>e.reduce((m,p)=>Math.abs(p[0]-x)<Math.abs(m[0]-x)?p:m)[1];for(let x=rr(-10,40),n=0;x<W;x+=rr(84,170),n++){const w=rr(34,74),y=top(x);if(n%3!==2)ins+=poly([[x,y],[x+w,y],[x+w*.86,y+cliff*rr(.4,.6)],[x+w*.5,y+cliff*rr(.72,.92)],[x+w*.12,y+cliff*rr(.45,.6)]],n%3?ROCK2:LIT,1.8,hatch(x+w*.62,y,x+w*.95,y+cliff*.3,6,-5,cliff*.4,1.3,{col:n%3?'#4a4574':'#b5623f'}));else{const Y=y+cliff*rr(.42,.6);ins+=shape([[x-10,Y,1],[x+w*.3,Y-11],[x+w,Y-8],[x+w+26,Y+1,1],[x+w*.6,Y+6]],n%2?SNOW:ROSE,{w:1.8})}}}
  q+=`<path d="${L.dpath([[-30,e[0][1]],...e,[W+30,e[e.length-1][1]],[W+30,low[low.length-1][1]],...low.slice().reverse(),[-30,low[0][1]]])}" fill="${ROCK}"/>`+ins+nibline(low.map(p=>[p[0],p[1]]),2.4,{taper:[0,0]})+nibline(e,3.4,{taper:[0,0]});
  // a lip of snow that hangs over
  return q+shape([...e.map(p=>[p[0],p[1]-10]),...e.slice().reverse().map((p,i)=>[p[0],p[1]+6+7*Math.abs(Math.sin(i*.9))])],SNOW,{w:1.6})};
 const field=(y0,y1,s)=>{srand(s);let q=rect(0,y0,W,y1-y0,SNOW);for(let i=0;i<W*(y1-y0)/26000;i++){const x=rr(0,W),y=rr(y0+20,y1-8);q+=shape(puff(x,y,rr(60,190),rr(10,26),14,.08),pick([ROSE,'#f8d6ca','#cdd3ec',BLUE]),{w:0})}for(let i=0;i<W*(y1-y0)/3400;i++){const x=rr(0,W),y=rr(y0+14,y1-6),l=rr(14,66);q+=line([[x,y],[x+l*.4,y-2.4],[x+l,y+1]],1.4,{col:pick(['#c99aa6','#97a6d2','#dfa79a']),taper:[.4,.5]})}return q};
 // from the back to the front
 o+=field(414,640,1)+shape([[-20,430,1],[-20,398],[240,412],[520,398],[700,418],[760,430,1]],SNOW,{w:2})+shape([[1240,430,1],[1300,410],[1600,396],[2000,414],[W+20,400],[W+20,430,1]],SNOW,{w:2});
 o+=`<g>${shelf([[-20,650],[300,640],[520,628],[700,634],[1000,640],[1300,624],[1640,640],[2000,612],[2420,632]],128,2)}</g>`;
 o+=field(772,1090,3)+line([[-10,772],[W*.3,768],[W*.7,775],[W+10,770]],1.8);
 o+=shelf([[-20,1062],[400,1052],[900,1046],[1300,1066],[1700,1092],[2060,1080],[2420,1058]],112,4);
 o+=field(1180,1410,5)+line([[-10,1180],[W*.3,1176],[W*.7,1183],[W+10,1178]],1.8);
 o+=shelf([[-20,1420],[300,1416],[800,1412],[1200,1408],[1700,1390],[2100,1398],[2420,1380]],90,6);
 // the ramps that lead from one shelf to the next, cut into the rock and filled with snow
 const ramp=([a,b],w)=>{const n=16,A=[],Z=[];for(let i=0;i<=n;i++){const t=i/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,k=w*(1+.12*Math.sin(i*1.7));A.push([x-k,y]);Z.push([x+k,y])}let q=shape([...A.map(p=>[p[0]-24,p[1]]),...Z.slice().reverse().map(p=>[p[0]+24,p[1]])],'#5b5386',{w:2.6})+shape([...A,...Z.slice().reverse()],SNOW,{w:1.8});for(let i=1;i<n;i++){const t=i/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;q+=line([[x-w*.8,y+3],[x,y-2],[x+w*.8,y+3]],2.2,{col:i%2?'#c99aa6':'#97a6d2'})}return q};
 // the trodden way
 for(const[i,w]of ways.entries())if(![4,7].includes(i))o+=P.road([w[0],[(w[0][0]+w[1][0])/2,(w[0][1]+w[1][1])/2+rr(-5,5)],w[1]],()=>24,{base:'#e6b7a6',mark:'#b77f86',seed:20+i});
 for(const i of[4,7])o+=ramp(ways[i],38);
 for(const[k,[x,y,a,b]]of Object.entries(isles)){srand(x);o+=shape(puff(x,y,a,b,22,.05),k==='slope'||k==='field'?'#f6d3c6':'#edc3b2',{w:0});for(let i=0;i<a*b/420;i++){const t=rr(0,6.28),r=Math.sqrt(R())*.96,X=x+Math.cos(t)*a*r,Y=y+Math.sin(t)*b*r;o+=line([[X,Y],[X+rr(7,17),Y+rr(-1,1)]],1.4,{col:pick(['#c58f8e','#d9a696','#a99ac4'])})}}
 // the old road goes on, onto a white slope where only the tops of its poles can be seen
 {srand(8);o+=shape([[1990,1186,1],[2100,1200],[2240,1180],[2420,1184,1],[2420,1400,1],[2200,1396],[2060,1388],[2010,1300]],'#fff6ef',{w:2.2,inside:Array.from({length:26},()=>{const x=rr(2010,2400),y=rr(1200,1390);return line([[x,y],[x+16,y+10],[x+40,y+14]],1.5,{col:'#c3c8e6'})}).join('')});for(const[x,y,h]of[[2066,1290,26],[2132,1282,19],[2196,1290,14],[2262,1280,10],[2320,1288,7],[2368,1282,5]])o+=poly([[x-5,y],[x+5,y],[x+5,y-h],[x-5,y-h]],WOOD,1.8,rect(x-5,y-h,10,5,RED))+line([[x-14,y+1],[x,y-2],[x+14,y+1]],1.8,{col:DEEP})}
 // cloud below everything
 srand(61);for(const[y,c,r]of[[1440,'#8d79b4',46],[1462,'#c98fb0',52],[1486,'#f2b8a4',50]])o+=shape([[-60,1560,1],...Array.from({length:27},(_,i)=>[-50+i*96,y+(i%2?-r*.42:0)+rr(-6,6)]),[W+60,1560,1]],c,{w:2.4});
 // small wind-bitten plants and stones
 for(let i=0;i<230;i++){const x=rr(20,W-20),y=pick([rr(450,612),rr(800,1030),rr(1200,1390)]);if(inIsle(x,y,1.08)||near(x,y)<52||(x>1980&&y>1170))continue;o+=R()<.4?P.stone(x,y,rr(.7,1.6),pick(['#8d83b4','#6f6799','#c99aa6'])):P.tuft(x,y,rr(.9,1.5),pick(['#b5623f','#7a4a5c','#d98a4a']))}
 fs.writeFileSync(`${out}/p/w_ground.svg`,svg(0,0,W,H,o));box.w_ground=[W,H,0,0]}
// ---- signs on wood
const stroke=(p,w,c)=>line(p,w,{taper:[.04,.12],nib:.15,col:c});
const sign=(id,x,y,k=1,c=RED)=>`<g transform="translate(${x} ${y}) scale(${k})">`+SIGNS[id].map(p=>stroke(p,7.2,L.ink())).join('')+SIGNS[id].map(p=>stroke(p,4.2,c)).join('')+'</g>';
const board=(ids,o={})=>{const n=ids.length,w=n*34+14,h=48,y=o.y??-96;return poly([[-w/2,y],[w/2+3,y-3],[w/2,y+h],[-w/2-3,y+h+2]],C,2.4,hatch(-w/2,y+5,w/2-20,y+h-6,7,24,1,1,{col:'#d9bd92'}))+ids.map((s,i)=>sign(s,(i-(n-1)/2)*34,y+h/2,.86)).join('')};
const pole=(rows,h=112)=>poly([[-6,4],[6,4],[5,-h],[-5,-h]],WOOD,2.2)+shape([[-9,-h,1],[0,-h-15,1],[9,-h,1]],RED,{w:2})+line([[0,-h-8],[-14,-h-20],[-17,-h-36]],4.6)+line([[0,-h-8],[14,-h-20],[17,-h-36]],4.6)+line([[0,-h-8],[-14,-h-20],[-17,-h-36]],2.4,{col:C})+line([[0,-h-8],[14,-h-20],[17,-h-36]],2.4,{col:C})+rows.map((r,i)=>board(r,{y:-h+8+i*54})).join('')+shape([[-18,5],[-10,-5],[0,-8],[11,-5],[19,5]],SNOW,{w:1.6});
const put=(n,x,y,r=0)=>{obj.push({n,x,y});if(r)round.push([x,y-2,r])};
srand(5);B('w_p1',-70,-156,140,170,pole([['fire','give']]));put('w_p1',612,1262,10);
B('w_p2',-70,-156,140,170,pole([['home','fire']]));put('w_p2',1068,1300,10);
B('w_p3',-76,-156,152,170,pole([['home','not','fire']]));put('w_p3',1530,1246,10);
B('w_p4',-70,-204,140,218,pole([['road','not'],['snow','dead']],162));put('w_p4',1942,1268,10);
// the field of names: antlers hang on every pole but one
const rack=(k,c)=>{let s='';for(const q of[-1,1])for(const[p,w]of[[[[0,0],[q*16,-10],[q*24,-30],[q*18,-50]],5],[[[q*20,-20],[q*34,-28],[q*38,-42]],4],[[[q*24,-32],[q*34,-46],[q*32,-58]],3.6]])s+=line(p.map(v=>v.map(z=>z*k)),w*k+2.6,{taper:[0,.4]})+line(p.map(v=>v.map(z=>z*k)),w*k,{taper:[0,.4],col:c});return s};
const grave=(rows,k,c)=>{const h=62+rows*0;return poly([[-6,4],[6,4],[5,-h-46],[-5,-h-46]],WOOD,2.2)+(k?g(0,-h-44,1,rack(k,c)):'')+shape([[-16,5],[0,-8],[17,5]],SNOW,{w:1.6})};
B('w_g1',-60,-172,120,186,grave(1,1,'#e3c99a')+board(['name','dead'],{y:-96}));B('w_g2',-60,-150,120,164,grave(1,0)+board(['dead','not','name'],{y:-94}));B('w_g3',-66,-150,132,164,grave(1,.42,'#f1dfb6')+board(['child','name','dead'],{y:-94}));
B('w_g0',-46,-172,92,186,grave(1,.94,'#cdb891')+poly([[-15,-78],[15,-80],[14,-50],[-14,-48]],C,2,lozenge(0,-64,8,0,RED,G)));B('w_g4',-46,-172,92,186,grave(1,.8,'#ead9b4')+poly([[-15,-78],[15,-80],[14,-50],[-14,-48]],C,2,line([[-8,-56],[0,-72],[8,-56]],3,{col:RED})));
put('w_g1',1640,934,9);put('w_g3',1772,926,9);put('w_g2',1916,942,9);for(const[x,y,n]of[[1572,900,'w_g0'],[1706,888,'w_g4'],[1846,890,'w_g0'],[1984,906,'w_g4'],[2060,960,'w_g0'],[1510,950,'w_g4'],[2100,880,'w_g4'],[1450,872,'w_g0']])put(n,x,y,9);
// Srna's own pole: knee-high, crooked, with six strokes under the signs
B('w_p5',-60,-84,120,96,`<g transform="rotate(-5)">`+poly([[-5,4],[5,4],[4,-44],[-4,-44]],WOOD,2)+board(['road','home'],{y:-72})+[0,1,2,3,4,5].map(i=>line([[-20+i*8,-19],[-19+i*8,-6]],3,{col:RED})).join('')+'</g>');put('w_p5',634,890,8);
// the shelf in the rock with dry wood and a covered pot
{let s=shape([[-70,6,1],[-78,-50],[-50,-98],[6,-112],[58,-92],[80,-44],[72,6,1]],ROCK2,{w:2.8,inside:hatch(-60,-90,60,-96,14,-6,40,2,{col:ROCK})})+shape([[-52,4,1],[-54,-36],[-30,-66],[10,-72],[44,-56],[54,-20],[52,4,1]],'#2a2548',{w:2.2});for(let i=0;i<9;i++)s+=shape([[-46+(i%5)*13-(i>4?-6:0),-6-(i>4?11:0)],[-40+(i%5)*13+(i>4?6:0),-12-(i>4?11:0)],[-34+(i%5)*13+(i>4?6:0),-6-(i>4?11:0)],[-40+(i%5)*13+(i>4?6:0),0-(i>4?11:0)]],i%2?'#c98a55':'#a8623c',{w:1.7})+dot(-40+(i%5)*13+(i>4?6:0),-6-(i>4?11:0),1.6,L.ink());
 s+=shape([[22,-1,1],[17,-14],[22,-26],[40,-26],[46,-14],[41,-1,1]],'#7a3f52',{w:2})+line([[24,-26],[39,-26]],4,{col:'#f6c052'})+[26,32,37].map(x=>dot(x,-27,2.6,LIT)).join('')+shape([[-76,-52],[-52,-100],[6,-118],[60,-98],[80,-50],[56,-78],[10,-96],[-44,-80]],SNOW,{w:2});B('w_nook',-90,-126,180,138,s);put('w_nook',506,1240);solid.push([432,1200,582,1244])}
// two huts of the same make, one lived in, one empty
const hut=(warm)=>{srand(warm?3:4);let s=poly([[-86,4],[86,4],[78,-52],[-78,-52]],warm?'#a5573a':'#6f6799',2.8,[0,1,2,3].map(i=>line([[-86,-8-i*13],[86,-9-i*13]],1.8)).join('')+[0,1,2,3,4,5].map(i=>lozenge(-70+i*28,-46,6,0,warm?G:BLUE,warm?RED:ROCK)).join(''))+shape([[-104,-46,1],[-60,-112],[0,-142,1],[60,-112],[104,-46,1],[50,-56],[0,-60],[-50,-56]],SNOW,{w:2.8,inside:hatch(-80,-60,-10,-120,8,16,-3,1.7,{col:BLUE})+hatch(20,-120,90,-62,8,-14,4,1.7,{col:ROSE})})+line([[-12,-128],[12,-158]],5)+line([[12,-128],[-12,-158]],5)+line([[-12,-128],[12,-158]],2.6,{col:C})+line([[12,-128],[-12,-158]],2.6,{col:C});
 s+=shape([[-18,4,1],[-18,-34],[0,-46],[18,-34],[18,4,1]],warm?G:'#2a2548',{w:2.4,inside:warm?shape([[-9,4,1],[-10,-10],[0,-27,1],[9,-10],[8,4,1]],RED,{w:1.4})+shape([[-5,4,1],[-5,-5],[0,-15,1],[5,-5],[5,4,1]],LIT,{w:0}):line([[-10,0],[9,-2]],2.4,{col:DEEP})});if(!warm)s+=shape([[-26,5],[-12,-7],[6,-9],[24,5]],SNOW,{w:1.6})+line([[42,-26],[60,-26]],2)+line([[42,-33],[60,-19]],2);else s+=poly([[40,-18],[60,-18],[60,-38],[40,-38]],G,2)+line([[50,-38],[50,-18]],2);return s};
B('w_warm',-112,-166,224,176,hut(1));put('w_warm',936,1284);solid.push([846,1234,1026,1290]);B('w_cold',-112,-166,224,176,hut(0));put('w_cold',1325,1226);solid.push([1235,1176,1415,1232]);
// a sledge
B('w_sled',-44,-34,88,44,line([[-38,3],[30,3],[40,-8],[36,-18]],5)+line([[-38,3],[30,3],[40,-8],[36,-18]],2.6,{col:G})+[-22,14].map(x=>poly([[x-3,2],[x+3,2],[x+3,-10],[x-3,-10]],WOOD,1.6)).join('')+poly([[-36,-10],[26,-10],[30,-17],[-32,-17]],RED,2,[-24,-8,8].map(x=>lozenge(x,-13.5,4,0,C,RED)).join('')));put('w_sled',1306,872);round.push([1306,870,22]);
// a fire in a ring of stones, for the evening
B('w_ring',-36,-20,72,30,shape([[-30,0],[-20,-9],[0,-12],[20,-9],[30,0],[18,7],[-18,7]],'#5d5488',{w:2.4})+shape([[-20,-1],[0,-7],[20,-1],[0,4]],'#2a2548',{w:0})+line([[-14,1],[10,-6]],4.6)+line([[12,1],[-12,-6]],4.6)+line([[-14,1],[10,-6]],2.4,{col:'#c98a55'})+line([[12,1],[-12,-6]],2.4,{col:'#a8623c'}));put('w_ring',1080,548);round.push([1080,546,26]);
// ---- the gate: two carved stags, back to back, and a door as wide as a sledge
const beast=(q)=>{const X=x=>x*q;let s=shape([[X(70),6,1],[X(64),-150],[X(76),-204],[X(116),-232],[X(150),-196],[X(172),-90],[X(178),6,1]],WOOD,{w:3.2,inside:[0,1,2,3,4,5,6].map(i=>line([[X(66),-10-i*24],[X(178),-16-i*24]],2,{col:'#5e3426'})).join('')+[0,1,2,3].map(i=>lozenge(X(120),-34-i*34,12,0,i%2?G:RED,i%2?RED:C)).join('')});
 s+=shape([[X(76),-198,1],[X(52),-206],[X(40),-226,1],[X(54),-246],[X(82),-262],[X(110),-256],[X(124),-226],[X(108),-200,1]],'#a8623c',{w:3})+dot(X(80),-234,5,C)+dot(X(79),-234,2.6,L.ink())+line([[X(46),-222],[X(60),-218]],2.4)+shape([[X(112),-250,1],[X(136),-262],[X(140),-246,1],[X(122),-238]],'#a8623c',{w:2.4});
 for(const[p,w]of[[[[X(98),-256],[X(88),-290],[X(108),-330],[X(96),-366]],11],[[[X(92),-296],[X(64),-316],[X(58),-344]],8.5],[[[X(106),-326],[X(132),-344],[X(138),-372]],8]])s+=line(p,w+4,{taper:[0,.4]})+line(p,w,{taper:[0,.4],col:C});return s};
{const wall=q=>poly([[q*170,8],[q*330,10],[q*318,-96],[q*170,-104]],'#7a4636',3,Array.from({length:9},(_,i)=>line([[q*(186+i*17),8],[q*(184+i*17),-104]],2.2,{col:'#4b2a30'})).join(''))+Array.from({length:9},(_,i)=>shape([[q*(172+i*17.4),-98,1],[q*(180+i*17.4),-122,1],[q*(188+i*17.4),-97,1]],i%3?'#8a5236':RED,{w:2})).join('')+shape([[q*166,-100],[q*200,-111],[q*260,-104],[q*324,-108],[q*320,-92],[q*250,-94],[q*180,-90]],SNOW,{w:1.8});
 B('w_gate',-344,-392,688,410,wall(-1)+wall(1)+beast(-1)+beast(1)+poly([[-72,-150],[72,-150],[72,-176],[-72,-176]],'#8a5236',3,[-54,-27,0,27,54].map((x,i)=>lozenge(x,-163,9,0,i%2?C:G,RED)).join(''))+shape([[-78,-172],[-40,-188],[0,-183],[40,-190],[78,-172],[40,-176],[0,-172],[-40,-176]],SNOW,{w:1.8}))}
const doors=(open)=>open?poly([[-70,4],[-40,14],[-40,-138],[-70,-150]],'#c9713f',2.8,[0,1,2].map(i=>lozenge(-55,-28-i*40,10,0,G,RED)).join(''))+poly([[70,4],[40,14],[40,-138],[70,-150]],'#c9713f',2.8,[0,1,2].map(i=>lozenge(55,-28-i*40,10,0,G,RED)).join('')):[-1,1].map(q=>poly([[0,4],[q*70,4],[q*70,-150],[0,-150]],'#c9713f',3,Array.from({length:4},(_,i)=>line([[q*(14+i*16),4],[q*(14+i*16),-150]],1.8,{col:'#7a3a2c'})).join('')+[0,1,2].map(i=>lozenge(q*35,-28-i*46,15,0,i%2?RED:G,i%2?G:RED)).join(''))).join('');
B('w_shut',-76,-156,152,166,doors(false));B('w_open',-76,-156,152,176,doors(true));
{// what lies beyond: a valley of lights
 let s=rect(-70,-150,140,156,'#6a5f9e')+rect(-70,-96,140,30,'#e8876f')+shape([[-80,-70,1],[-30,-104,1],[8,-76,1],[40,-98,1],[84,-66,1],[84,8,1],[-80,8,1]],'#4a4574',{w:2});srand(3);for(let i=0;i<22;i++){const x=rr(-60,60),y=rr(-58,-8);s+=shape([[x-6,y,1],[x,y-8,1],[x+6,y,1]],SNOW,{w:1.2})+dot(x,y+2.6,2.3,G)}B('w_far',-72,-152,144,160,s)}
put('w_far',980,425);put('w_shut',980,431);put('w_gate',980,432);solid.push([636,300,1324,440]);
for(const[n,x,y,s]of[['w_fir0',90,1236,1],['w_fir1',300,1216,2],['w_fir0',760,1220,3],['w_fir1',1175,1206,4],['w_fir0',420,850,5],['w_fir1',330,960,6],['w_fir0',980,830,7],['w_fir1',1040,1010,8],['w_fir1',470,560,9],['w_fir0',560,490,1],['w_fir0',1440,480,2],['w_fir1',1560,560,3],['w_fir0',1680,470,4],['w_fir1',2230,900,5],['w_fir0',2300,1010,6],['w_fir0',180,860,7],['w_fir1',1900,520,8],['w_fir0',240,520,5],['w_fir1',2150,480,5]])put(n,x,y,9);
for(let i=0;i<2;i++)B('w_fir'+i,-60,-180,120,190,P.fir({h:150+i*22,seed:4+i*5,c:i?'#3f6f86':'#4a5f94',c2:'#2f3f70',snow:SNOW}));
// ---- people
const antlers=(k,c)=>[-1,1].map(q=>[[[[q*3,-92],[q*10,-103],[q*11,-118],[q*6,-130]],4],[[[q*10,-106],[q*19,-112],[q*22,-124]],3],[[[q*11,-117],[q*19,-126],[q*18,-136]],2.6]].map(([p,w])=>line(p.map(([x,y])=>[x*k,-92+(y+92)*k]),w+2.4,{taper:[0,.4]})+line(p.map(([x,y])=>[x*k,-92+(y+92)*k]),w,{taper:[0,.4],col:c})).join('')).join('');
const Man=(n,o,k=1,c='#e9d5a8',s=1)=>B(n,-34,-150,72,160,g(0,0,s,antlers(k,c)+P.person({walk:0,...o})));
Man('zubr',{coat:'#5b4a6e',cloak:'#3c3357',beard:'#c9c6cc',hair:'#b9b6c0',trim:RED,fur:true,item:'staff',seed:4},1.12,'#bdbac8');
Man('laska',{skirt:'#8e2f3c',coat:'#d98a4a',coat2:'#f7ecd2',hair:'#4a2b2a',braid:true,trim:'#3a6f86',item:'spear',seed:6},.86);
Man('kuna',{coat:'#3a6f86',hair:'#c9773f',beard:'#c9773f',trim:G,item:'spear',fur:true,seed:8},.96);
Man('turb',{coat:'#40604a',cloak:'#2c4038',hair:'#6f6a66',beard:'#8d8a80',trim:'#e3b04b',fur:true,seed:5},1,'#d8c49a');
Man('srna',{skirt:'#c8352b',coat:'#f0a83e',coat2:'#f7ecd2',hair:'#7a4326',braid:true,fur:true,trim:'#3a6f86',seed:9},.42,'#e9d5a8',.68);
// for the button and the book
fs.writeFileSync(`${out}/i_signs.svg`,svg(-60,-60,120,120,`<path d="M0-56 56 0 0 56-56 0Z" fill="#1f1613"/><path d="M0-50 50 0 0 50-50 0Z" fill="#f7ecd2"/>`+`<g transform="scale(1.35)">`+SIGNS.fire.map(p=>stroke(p,5.4,'#c8352b')).join('')+'</g>'));
const city=JSON.parse(fs.readFileSync(`${out}/../src/city.json`));for(const n of['tur','mhd']){box[n]=city.box[n];from[n]='r'}
obj.sort((a,b)=>a.y-b.y);
fs.writeFileSync(`${out}/../src/pass.json`,JSON.stringify({W,H,K:{x0:0,y0:0,x1:0,y1:0,d0:0,d1:0},box,from,obj,solid,round,wins:[],isles,ways}));fs.writeFileSync(`${out}/../src/signs.json`,JSON.stringify(SIGNS));
if(process.argv[3]=='proof'){fs.mkdirSync('/tmp/pv',{recursive:true});let n=0;const inl=(k,d='p')=>fs.readFileSync(`${out}/${d}/${k}.svg`,'utf8').replace(/id="c(\d+)"/g,(m,i)=>`id="${k}${i}"`).replace(/url\(#c(\d+)\)/g,(m,i)=>`url(#${k}${i})`).replace(/<svg[^>]*viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"[^>]*>/,(m,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">`);const all=[...obj,{n:'zubr',x:980,y:474},{n:'laska',x:880,y:480},{n:'kuna',x:1080,y:486},{n:'srna',x:1250,y:880},{n:'tur',x:240,y:1330},{n:'turb',x:1140,y:560}].sort((a,b)=>a.y-b.y);
 fs.writeFileSync('/tmp/pv/p.html',`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`+inl('w_ground')+all.map(o=>g(o.x,o.y,1,inl(o.n,o.n==='tur'?'r':'p'))).join('')+'</svg>');require('./shot')([{html:'/tmp/pv/p.html',w:W,h:H,out:'/tmp/pv/p.jpg'}])}
