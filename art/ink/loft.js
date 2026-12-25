// The hayloft above the post house, before dawn: Izen without the scarf, Izen dressed, and Vilte with a bowl of soup. node loft.js <outdir>
const L=require('./lib'),P=require('./parts'),S=require('./sava');const fs=require('fs');const out=process.argv[2];
const{g,flat,shape,line,rect,hatch,dot,rr,srand}=L;const{poly,ring}=P;const{lozenge,strands}=S;L.setInk('#1f1613');L.setWM(1);
const INK='#1f1613',GOLD='#e3b04b',RED='#bf3423',CREAM='#f3e3b8';
const save=(n,w,h,b)=>fs.writeFileSync(`${out}/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${b}</svg>`);
// the loft: a roof of thatch and beams, a gable window with the blue hour in it, hay, and the hatch where the ladder comes up
{srand(11);let o=rect(0,0,1200,540,'#5b3a3f');
 for(let i=0;i<16;i++){const x=i*80-20;o+=poly([[x,0],[x+78,0],[x+78,400],[x,400]],i%2?'#63414a':'#573742',1.6)+line([[x+18+i%3*9,0],[x+24+i%4*6,180],[x+20,400]],1.4,{col:'#432a33'})+line([[x+52,40],[x+48,220],[x+54,400]],1.2,{col:'#432a33'})}
 // window
 o+=poly([[520,70],[700,70],[700,268],[520,268]],'#7f5a45',2.8)+poly([[536,86],[684,86],[684,252],[536,252]],'#3f5f9a',2.4)+shape([[536,206,1],[575,190],[620,208],[684,190,1],[684,252,1],[536,252,1]],'#a8623a',{w:2,inside:hatch(546,214,676,222,9,10,22,1.2,{col:'#6e3a24'})})+[552,574,664].map((x,i)=>g(x,214+i*4,.42,P.fir({seed:i+3,h:150,c:'#2f5a5c',c2:'#1f3f4a'}))).join('')+dot(648,118,13,'#f8ecc4')+Array.from({length:24},()=>dot(rr(542,680),rr(92,196),rr(1.4,2.8),'#f4f7fb')).join('')+poly([[606,86],[614,86],[614,252],[606,252]],'#7f5a45',1.8)+poly([[536,160],[684,160],[684,168],[536,168]],'#7f5a45',1.8)+poly([[508,268],[712,268],[712,282],[508,282]],'#8a5a3c',2.4);
 // beams
 o+=poly([[-20,18],[1220,18],[1220,54],[-20,54]],'#8a5a3c',3)+line([[0,30],[500,34],[1200,28]],1.5,{col:'#5d3a28'})+line([[0,44],[600,42],[1200,46]],1.3,{col:'#5d3a28'});
 for(const x of[402,810])o+=poly([[x,54],[x+34,54],[x+34,440],[x,440]],'#8a5a3c',2.8)+line([[x+10,60],[x+13,240],[x+9,430]],1.4,{col:'#5d3a28'})+poly([[x+(x<600?34:0),110],[x+(x<600?98:-64),54],[x+(x<600?72:-38),54],[x+(x<600?34:0),86]],'#8a5a3c',2.2);
 for(let i=0;i<5;i++){const x=842+i*18;o+=line([[x,54],[x+3,84]],2)+shape([[x-9,84,1],[x-13,120],[x+2,150,1],[x+16,122],[x+12,84,1]],i%2?'#7d8a5a':'#a86a4a',{w:1.7,inside:strands([[x-8,88],[x-6,120],[x,146]],[[x+11,88],[x+9,120],[x+4,146]],4,1)})}
 // a lantern on its hook, with a drawn ring of light
 o+=line([[470,54],[470,96]],2.6,{taper:[0,0]})+Array.from({length:14},(_,i)=>`<g transform="translate(470 142) rotate(${i*360/14+9})">${line([[0,-58],[0,i%2?-72:-84]],3,{col:'#f6cf62'})}</g>`).join('')+shape([[446,112,1],[470,94,1],[494,112,1],[488,176,1],[452,176,1]],'#f6cf62',{w:2.4,inside:shape([[463,172,1],[460,154],[470,130,1],[480,154],[477,172,1]],'#fdf3cf',{w:1.4})+line([[470,94],[470,176]],1.6)});
 // hay
 const hay=(y,c,c2,n)=>{o+=shape([[-20,y,1],[120,y-34],[300,y-12],[470,y-44],[640,y-14],[800,y-34],[980,y-10],[1220,y-30,1],[1220,560,1],[-20,560,1]],c,{w:2.6,inside:Array.from({length:n},()=>{const x=rr(-10,1210),q=rr(y-40,550),a=rr(-.6,.6);return line([[x,q],[x+Math.cos(a)*22,q+Math.sin(a)*16],[x+Math.cos(a)*46,q+Math.sin(a)*20]],1.7,{col:c2})}).join('')})};
 hay(392,'#d39a3e','#9c6424',190);hay(462,'#e8b84e','#b57a2c',200);
 for(let i=0;i<70;i++){const x=rr(0,1200),y=rr(352,384);o+=line([[x,y+10],[x+rr(-14,14),y-12]],2.2,{col:'#e8b84e',taper:[0,.7]})}
 // the ladder
 o+=poly([[1010,300],[1024,300],[1034,560],[1018,560]],'#7a4a2f',2.4)+poly([[1120,300],[1134,300],[1130,560],[1114,560]],'#7a4a2f',2.4)+[330,384,438,492].map(y=>poly([[1012,y],[1130,y-3],[1130,y+9],[1012,y+12]],'#a5703f',2)).join('');
 save('back',1200,540,o)}
// Izen in the looks of izens2.js. Her box starts 60 to the left of and 30 above the place where she stands. loft.ts draws the antlers she files.
const izen=(n,o)=>fs.writeFileSync(`${out}/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -30 590 590" width="590" height="590">${L.apart(1,()=>g(200-402*1.37,22-123*1.37,1.37,require('./izens2').IZ.night.draw(o)))}</svg>`);
izen('izen',{});izen('bare',{bare:1,stubs:0});
// Vilte, the postwoman: broad and warm, sixty winters, a mustard kerchief, a post horn, and soup
{const sk='#eabf94',ss='#a5533a';let o=S.portrait({bust:1,bare:1,col:{cloak:'#7a3f4c',cloakS:'#562a36',tunic:'#40604a',scarf:'#e3b04b',fur:'#b98a5a',strap:'#3a2a24',skin:sk,skinS:ss}});srand(21);
 // the kerchief behind the head
 o+=shape('118,150 128,86 172,48 232,46 284,78 304,140 300,210 284,268 252,300! 210,316 168,300! 136,250',"#d99a35",{w:2.8,inside:strands('286,92 292,190 256,290','300,120 298,220 262,298',7,1.3,{col:'#9c6424'})});
 // face: round, wind-burnt
 o+=shape('150,106 136,134 134,160 128,186 132,214 142,244 166,268 196,276 226,266 252,238 262,198 260,150 244,112 204,92 170,94',sk,{w:2.5,inside:hatch(258,160,226,258,24,-16,6,.9,{col:ss})+hatch(202,200,232,214,11,8,10,1,{col:'#c0573d'})+hatch(138,196,154,210,6,6,8,1,{col:'#c0573d'})+line('158,122 184,116 214,122',1.1,{col:ss})+line('164,131 188,126 210,131',1,{col:ss})});
 // hair at the temple, grey
 o+=shape('150,112! 176,92 220,90 252,116! 236,110 206,104 178,106 160,120! 146,140 142,150! 142,126','#cfc8ba',{w:2,inside:strands('156,112 200,96 246,114','156,122 200,104 246,116',5,1,{col:'#7a746a'})});
 const eye=(x,y,w,h,ix)=>flat([[x-w,y+2,1],[x-w*.3,y-h*.7],[x+w*.45,y-h*.6],[x+w,y+3,1],[x+w*.3,y+h*.7],[x-w*.4,y+h*.7]],'#f7ecd2')+dot(x+ix,y+.3,h*.7,'#6b4a2a')+dot(x+ix,y+.3,h*.36,'#1c1410')+dot(x+ix-1.6,y-1.8,1.1,'#fff8e6')+line([[x-w-2,y+3],[x-w*.3,y-h*.8],[x+w*.5,y-h*.7],[x+w+3,y+5]],3.2,{taper:[.25,.3]})+line([[x-w*.7,y+h*1.2],[x,y+h*1.7],[x+w,y+h*1.1]],1.2,{col:ss})+line([[x-w*.5,y+h*2],[x+w*.2,y+h*2.4],[x+w,y+h*1.8]],1,{col:ss});
 o+=eye(152,170,9,6,-2)+eye(204,170,15,6.8,-3.5)+line('226,164 238,160',1.2,{col:ss})+line('226,170 240,170',1.2,{col:ss})+line('226,176 238,180',1.2,{col:ss});
 o+=shape('138,152! 150,143 166,148! 165,154 151,150 139,159!','#bdb5a6',{w:1.5})+shape('180,149! 204,139 230,150! 229,157 204,147 182,156!','#bdb5a6',{w:1.5});
 // a short round nose and a mouth that is used to talking
 o+=line('170,166 164,184 148,198 146,208 156,214 172,210',2.5,{taper:[.45,.15]})+line('176,200 184,208 176,214',1.8)+hatch(158,204,170,210,5,5,5,.9,{col:'#c0573d'});
 o+=flat('150,235 162,229 172,231 186,229 202,238 186,241 164,242','#a8483a')+line('148,235 160,233 172,236 188,234 205,238',2.2)+line('162,249 174,251 186,248',1.2)+line('138,212 142,226 146,234',1.4,{col:ss})+line('212,212 216,228 210,242',1.6,{col:ss})+line('160,262 184,268 208,262',1.2,{col:ss});
 // the kerchief over the brow, knotted under the chin
 o+=shape('142,132! 146,100 178,72 222,72 254,100 266,150 262,206 246,248 220,280! 250,268 284,226 298,160 282,90 232,48 172,50 130,92 122,136! 130,140',"#e3b04b",{w:2.6,inside:Array.from({length:14},(_,i)=>{const a=-2.85+i*.27;return lozenge(208+Math.cos(a)*76,160+Math.sin(a)*98,7,a*57+90,RED,CREAM)}).join('')+strands('150,96 210,58 276,112','146,88 212,50 290,120',3,1.1,{col:'#9c6424'})});
 o+=shape('196,276! 222,272 236,284 226,298 204,298 192,288','#e3b04b',{w:2.2})+shape('204,296! 190,330 162,352! 190,356 214,334 220,298!','#e3b04b',{w:2.2,inside:line('208,304 198,330 180,348',1.2)})+shape('218,296! 236,326 262,344! 234,352 214,336 210,300!','#d99a35',{w:2.2,inside:line('220,304 230,326 244,340',1.2)});
 // the post horn on its strap
 o+=shape('268,374! 286,384! 154,560! 124,560!','#3a2a24',{w:2});o+=shape('300,392! 330,404 350,440 346,478! 332,476 334,444 318,418 292,404!',GOLD,{w:2.4,inside:line('306,400 332,424 340,470',1.3,{col:'#9c6424'})})+shape('328,474! 352,476 366,506! 312,502!',GOLD,{w:2.4})+shape('322,502! 356,504! 350,512 330,511','#6e4a1e',{w:1.6});
 // both hands round the bowl
 o+=shape('72,560! 78,506 104,474 138,462! 158,480 150,506 122,528 116,560!','#7a3f4c',{w:2.6,inside:strands('90,556 96,508 134,472','112,556 116,520 148,490',4,1.1)})+shape('270,560! 262,520 236,500 226,478! 246,462 282,476 306,512 312,560!','#7a3f4c',{w:2.6,inside:strands('282,556 272,512 240,476','304,556 292,514 262,480',4,1.1)});
 o+=shape('104,462! 262,462! 254,506 222,528 144,528 112,506','#a5703f',{w:2.8,inside:line('112,488 182,496 254,488',1.6,{col:'#6e4526'})+Array.from({length:9},(_,i)=>lozenge(120+i*16,478+Math.sin(i/8*3.14)*5,5,0,GOLD,RED)).join('')})+shape('104,462 140,450 226,450 262,462 226,473 140,473','#8a5a2c',{w:2.4,inside:flat('114,462 144,454 222,454 252,462 222,470 144,470','#d9772f')+dot(150,462,5,'#e8b84e')+dot(196,459,6,'#f0d070')+dot(222,464,4,'#7d8a3a')+dot(172,466,4,'#7d8a3a')});
 for(const[x,y,f]of[[116,482,1],[250,482,-1]])o+=g(x,y,1,[0,1,2,3].map(i=>shape([[-12,-12+i*10,1],[8,-15+i*10],[20-i*2,-10+i*10],[8,-5+i*10],[-12,-3+i*10,1]],sk,{w:1.7})).join(''),f);
 save('vilte',420,560,o)}
if(0)fs.writeFileSync('out/loft.html',`<body style="margin:0;position:relative"><img src="../${out}/back.svg" style="position:absolute;left:0;top:0"><img src="../${out}/izen.svg" style="position:absolute;left:40px;top:10px"><img src="../${out}/vilte.svg" style="position:absolute;left:720px;top:10px"><img src="../${out}/bare.svg" style="position:absolute;left:380px;top:10px">`);
