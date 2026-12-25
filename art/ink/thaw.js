// The river below Bostorre on the first warm morning: a long band of open water between two banks, seen from above. The floes themselves are drawn by the game.
// node thaw.js <velmar/public>   Writes public/th/f_ground.svg, the ice dam and the bridge, and src/thaw.json. People are borrowed.
const fs=require('fs');const L=require('./lib'),P=require('./parts');const out=process.argv[2]||'out/thaw';fs.mkdirSync(out+'/th',{recursive:true});
const{g,shape,line,rect,dot,rr,R,srand,pick,hatch}=L;const{poly,puff}=P;L.setInk('#1f1d2e');L.setWM(1);
const W=4700,H=700,TOP=296,LOW=598,SNOW='#f7e6dc',LIT='#fff6ec',SHADE='#dcb9bd',DEEP='#a9849a',SKY='#f0a678',WATER='#2c6f78',DARK='#1f5561',FOAM='#a8d6cf',ICE='#d9eef0',ICE2='#a9d0d8',RED='#bf3423',GOLD='#e8b13c',WOOD='#8a5a3c',STONE='#8b7f8c',ST2='#6d6273';
const svg=(x,y,w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
const box={f_ground:[W,H,0,0]},from={petr:'v',turh:'su',mhd:'r',horse:'g'},obj=[];const put=(n,x,y,f)=>obj.push(f?{n,x,y,f}:{n,x,y});
const B=(n,x,y,w,h,b)=>{fs.writeFileSync(`${out}/th/${n}.svg`,svg(x,y,w,h,b));box[n]=[w,h,-x,-y]};
/** Solid ice at the bank, or across the whole river: x, y, half width, half height. */ const shelf=[[200,420,190,150],[1130,384,120,74],[2260,447,170,156],[3330,372,124,66],[4070,400,116,84]];
/** Rocks that break a floe. The last ones stand close together, before the bridge. */ const rock=[[1560,470],[1900,372],[2640,404],[2900,520],[3060,356],[3560,480],[3690,372],[3850,520]];
srand(27);let o=rect(0,0,W,H,WATER);
// the current: long strokes that all run the same way
for(let i=0;i<720;i++){const x=rr(-40,W),y=rr(TOP,LOW),l=rr(40,190);o+=line([[x,y],[x+l*.5,y+rr(-4,4)],[x+l,y+rr(-2,2)]],rr(1.2,3),{col:R()<.3?FOAM:DARK,taper:[.4,.5]})}
// the far bank, and the hill behind it in the first light
const edge=(y,a,s)=>{srand(s);const p=[];for(let i=0;i<=94;i++)p.push([i*50,y+Math.sin(i*.7)*a+Math.sin(i*.23+s)*a*1.4+rr(-3,3)]);return p};
const top=edge(TOP-12,5,3),low=edge(LOW+18,6,8);
o+=shape([[-20,-20,1],...top.map((p,i)=>i%94?p:[i?W+20:-20,p[1],1]),[W+20,-20,1]],SNOW,{w:3.2});
o+=line(top.map(([x,y])=>[x,y+7]),6,{col:FOAM,taper:[0,0]});
srand(12);o+=shape([[-20,-20,1],[-20,92],...Array.from({length:40},(_,i)=>[60+i*120,80+Math.sin(i*.9)*22+Math.sin(i*.37)*18]),[W+20,90],[W+20,-20,1]],SKY,{w:2.6});
for(let i=0;i<46;i++){const x=rr(0,W),y=rr(6,60);o+=line([[x,y],[x+rr(50,120),y+rr(-5,3)],[x+rr(150,260),y+2]],rr(2,5),{col:pick(['#f7c48e','#e08a6c']),taper:[.4,.5]})}
for(let i=0;i<150;i++){const x=rr(0,W),y=rr(120,TOP-30);o+=shape(puff(x,y,rr(30,120),rr(5,13),12,.08),pick([SHADE,LIT,'#efcfc6']),{w:0})}
for(let i=0;i<300;i++){const x=rr(0,W),y=rr(116,TOP-24),l=rr(12,50);o+=line([[x,y],[x+l*.5,y-2],[x+l,y+1]],1.4,{col:pick([DEEP,SHADE]),taper:[.4,.5]})}
// the wood on the far bank: dark firs behind, birches in front
srand(31);const wood=[];for(let x=20;x<W;x+=rr(38,92)){const y=rr(112,150);wood.push([y,()=>g(x,y,1,P.fir({h:rr(80,132),c:pick(['#35636a','#2d5660','#41707a']),c2:'#234650',seed:Math.floor(x),snow:LIT}))])}
for(let x=140;x<W;x+=rr(170,420)){const y=rr(196,226);if(rock.some(()=>0)||(x>4180&&x<4660))continue;wood.push([y,()=>{const h=rr(110,150);let b='';for(const[a,l]of[[-.8,.3],[.7,.34],[-.4,.44],[.5,.46],[0,.4],[-.95,.2]])b+=line([[0,-h*.5],[Math.sin(a)*h*l*.6,-h*.5-h*l*.6],[Math.sin(a)*h*l*1.2,-h*.5-h*l]],3,{taper:[0,.6],col:'#5a3d48'});b+=poly([[-5,2],[-3,-h],[2,-h],[6,2]],LIT,2.2,Array.from({length:8},(_,i)=>line([[(i%2?-6:1),-h*(.08+i*.11)],[(i%2?-1:6),-h*(.08+i*.11)+1]],2.6)).join(''));return g(x,y,1,b)}])}
for(const[,f]of wood.sort((a,b)=>a[0]-b[0]))o+=f();
// ice that has stayed at the bank
const rims=[];const icy=(x,y,w,h,s)=>{srand(s);const p=[],n=18;for(let i=0;i<n;i++){const a=i/n*6.283,k=rr(.93,1.06),q=2.6,c=Math.cos(a),d=Math.sin(a),r=1/Math.pow(Math.pow(Math.abs(c),q)+Math.pow(Math.abs(d),q),1/q);p.push([x+c*r*w*k,y+d*r*h*k,1])}rims.push(p.map(([a,b])=>[Math.round(a),Math.round(b>y?b+13:b)]));return shape(p.map(([a,b])=>[a,b+13,1]),'#7fb0bc',{w:3})+shape(p,ICE,{w:3,inside:Array.from({length:Math.round(w/9)},()=>{const a=rr(x-w,x+w),b=rr(y-h,y+h),l=rr(18,60);return line([[a,b],[a+l*.5,b+rr(-9,9)],[a+l,b+rr(-14,14)]],1.5,{col:ICE2,taper:[.3,.5]})}).join('')+Array.from({length:Math.round(w/26)},()=>shape(puff(rr(x-w,x+w),rr(y-h,y+h),rr(18,52),rr(6,12),10,.08),'#f7fbfa',{w:0})).join('')})};
shelf.forEach(([x,y,w,h],i)=>{o+=icy(x,y,w,h,50+i)});
// the hoofprints that led here, and go on
srand(9);for(const[a,b,c,d,n]of[[60,180,150,400,9],[2170,470,2380,452,6]])for(let i=0;i<n;i++){const t=i/n,x=a+(c-a)*t+(i%2?7:-7),y=b+(d-b)*t;o+=shape([[x-5,y+4],[x-6,y-3],[x,y-6],[x+6,y-3],[x+5,y+4],[x,y]],'#8a96ac',{w:1.2})}
// the near bank, with reeds
o+=line(low.map(([x,y])=>[x,y-7]),6,{col:FOAM,taper:[0,0]})+shape([...low.map((p,i)=>i%94?p:[i?W+20:-20,p[1],1]),[W+20,H+20,1],[-20,H+20,1]],SNOW,{w:3.2});
srand(77);for(let i=0;i<90;i++){const x=rr(0,W),y=rr(LOW+40,H);o+=shape(puff(x,y,rr(30,110),rr(5,12),12,.08),pick([SHADE,LIT]),{w:0})}
for(let i=0;i<230;i++){const x=rr(0,W),y=LOW+rr(18,40),h=rr(18,44),a=rr(-6,9);o+=line([[x,y],[x+a*.4,y-h*.6],[x+a,y-h]],2.4,{col:pick(['#8a5a3c','#a9744a','#6b4632']),taper:[0,.4]});if(R()<.35)o+=line([[x+a*.8,y-h*.78],[x+a,y-h-3]],6,{col:'#5a3422',taper:[.1,.1]})}
fs.writeFileSync(`${out}/th/f_ground.svg`,svg(0,0,W,H,o));
// a rock with a cap of snow
{srand(4);B('t_rock',-44,-58,88,74,shape([[-38,6,1],[-34,-18],[-16,-40],[8,-46],[28,-26],[38,4,1],[20,12],[-20,13]],ST2,{w:3,inside:shape([[2,20,1],[8,-50,1],[50,-40,1],[50,20,1]],'#51485a',{w:0})+hatch(-30,-20,20,-4,7,4,14,1.6)})+shape([[-34,-18],[-16,-42],[8,-49],[30,-27],[16,-31],[4,-24],[-10,-32],[-20,-20]],LIT,{w:2.4}));rock.forEach(([x,y])=>put('t_rock',x,y))}
// the wall of ice, with sixty years of red boards in it
{srand(15);let b='';for(let i=0;i<22;i++){const x=rr(-128,120),y=-rr(0,34),a=rr(-26,26),h=rr(34,58);b+=i%2?g(x,y,1,poly([[-15,8],[-9,-h],[7,-h-9],[17,6]],pick([ICE,ICE2,'#c3e2e6']),2.6,line([[-4,-h],[1,4]],1.6,{col:'#7fb0bc'})),1,a):g(x,y,1,poly([[-9,8],[-9,-h],[9,-h],[9,8]],RED,2.6,line([[-5,-h+9],[5,-h+9]],2,{col:LIT})+line([[-5,-h+16],[4,-h+16]],2,{col:LIT})+line([[-5,-h+23],[2,-h+23]],2,{col:LIT})),1,a*.8)}B('t_dam',-156,-112,312,136,b);put('t_dam',2262,344)}
// three pillars, and what is left of the planks
const pier=(h,plank)=>{srand(h);return(plank?poly([[-70,-h+2],[62,-h-8],[74,-h+6],[-64,-h+16]],WOOD,3,hatch(-60,-h,60,-h-8,9,-3,18,1.6)):'')+poly([[-26,8],[-22,-h+8],[22,-h+8],[27,8],[0,18]],STONE,3,Array.from({length:Math.round(h/9)},()=>{const x=rr(-24,8),y=rr(-h+10,0);return poly([[x,y],[x+16,y-1],[x+16,y+9],[x,y+9]],pick(['#a094a2',ST2]),1.3)}).join(''))+shape([[-28,-h+12],[-20,-h-4],[4,-h-9],[24,-h-2],[28,-h+12],[10,-h+7],[-8,-h+13]],LIT,{w:2.4})+(plank?poly([[-6,-h-6],[-4,-h-54],[4,-h-54],[6,-h-6]],WOOD,2.4)+shape([[0,-h-76,1],[-13,-h-62],[0,-h-48,1],[13,-h-62]],GOLD,{w:2.4}):'')};
B('t_pier1',-90,-190,180,214,pier(104,1));B('t_pier2',-90,-190,180,214,pier(84,0));put('t_pier1',4350,300);put('t_pier2',4352,470);put('t_pier2',4346,622);
const bx=f=>JSON.parse(fs.readFileSync(`${out}/../src/${f}.json`)).box;box.petr=bx('valley').petr;box.turh=bx('vault').turh;box.mhd=bx('vault').mhd;box.horse=bx('crag').horse;
fs.writeFileSync(`${out}/../src/thaw.json`,JSON.stringify({W,H,TOP,LOW,shelf,rock,edge:rims,K:{x0:0,y0:0,x1:0,y1:0,d0:0,d1:0},box,from,obj,solid:[],round:[],wins:[]}));
