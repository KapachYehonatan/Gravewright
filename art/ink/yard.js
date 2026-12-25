// Backdrops for the battle in the courtyard of Bostorre, before it is light: the house with five towers, the chapel, and snow. node yard.js <velmar/public> [proof]
const fs=require('fs');const L=require('./lib'),P=require('./parts');const out=process.argv[2]||'out';const{g,shape,line,rect,dot,rr,srand,pick}=L;const{poly,shade}=P;L.setInk('#170f24');L.setWM(1);
// court: the last hour of the night. count: a strip of red light behind the towers, once every door stands open.
const PAL={court:{sky:['#1b2350','#232d62','#2d3a76','#3a4a89'],star:'#eef2fa',glow:'#4c609e',tower:'#38346a',tower2:'#2d2a58',roof:'#5e2a52',roof2:'#4a2044',win:'#f6b04a',wall:'#4a4580',wall2:'#3b376e',chap:'#6b629a',chap2:'#574f86',croof:'#7a2f52',door:'#5b3420',snow:'#c9d4ee',snow2:'#a3b2da',snow3:'#8496c6',fir:'#1f2b4d',fr:'#170f24',fr2:'#3a2f56',cream:'#f6e9c8',gold:'#e8b13c'},
 count:{sky:['#2a1f4a','#5a2c58','#a5404f','#e8794a'],star:'#ffe9c8',glow:'#f2a35c',tower:'#3f2450',tower2:'#321b42',roof:'#6d2444',roof2:'#551b38',win:'#ffd27a',wall:'#573260',wall2:'#46274f',chap:'#7d4a72',chap2:'#673a60',croof:'#8e2a44',door:'#4d2a1e',snow:'#f0cfc8',snow2:'#cfa0b0',snow3:'#a878a0',fir:'#2c1838',fr:'#1a0c20',fr2:'#4a2444',cream:'#fbe6c4',gold:'#f0b63c'}};
const wr=(n,w,h,b)=>{fs.writeFileSync(`${out}/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${b}</svg>`);return b};const keep={};
const petal=(x,y,r,a,b)=>dot(x,y,r+2,L.ink())+dot(x,y,r,b)+Array.from({length:6},(_,i)=>`<path transform="translate(${x} ${y}) rotate(${i*60+30})" d="M0 0Q${r*.42} ${-r*.26} ${r*.86} 0Q${r*.42} ${r*.26} 0 0Z" fill="${a}"/>`).join('');
for(const k in PAL){const p=PAL[k];srand(31);
 // the sky in four bands, and stars that are already going out
 let o=rect(0,0,1800,540,p.sky[0]);const band=(y,c,s)=>{const t=[[-10,y]];for(let x=0;x<=1800;x+=150)t.push([x,y+rr(-s,s)]);t.push([1810,y],[1810,560,1],[-10,560,1]);return shape(t,c,{w:1.6})};o+=band(150,p.sky[1],9)+band(262,p.sky[2],8)+band(352,p.sky[3],7)+band(412,p.glow,5);
 for(let i=0;i<(k=='court'?90:34);i++){const x=rr(0,1800),y=rr(8,k=='court'?300:130),r=rr(1,2.6);o+=i%9?dot(x,y,r,p.star):poly([[x,y-8],[x+2,y-2],[x+8,y],[x+2,y+2],[x,y+8],[x-2,y+2],[x-8,y],[x-2,y-2]],p.star,0)}
 // five towers, one for each house, each a little different in height
 for(const[x,h,s]of[[250,250,1],[520,320,1.1],[1010,370,1.2],[1330,300,1.05],[1590,250,1]]){const y=470,w=50*s;o+=poly([[x-w,y+80],[x-w,y-h+60],[x+w,y-h+60],[x+w,y+80]],p.tower,3)+poly([[x+w*.35,y+80],[x+w*.35,y-h+62],[x+w-2,y-h+62],[x+w-2,y+80]],p.tower2,0)
  +poly([[x-w-14,y-h+64],[x,y-h-46*s],[x+w+14,y-h+64]],p.roof,3)+poly([[x+6,y-h+62],[x,y-h-42*s],[x+w+10,y-h+62]],p.roof2,0)+shape([[x-w*.62,y-h+18],[x,y-h-46*s,1],[x+w*.6,y-h+18],[x+w*.2,y-h+6],[x-w*.2,y-h+14]],p.snow,{w:2.2})+line([[x,y-h-46*s],[x,y-h-74*s]],3)+dot(x,y-h-78*s,5.4,L.ink())+dot(x,y-h-78*s,3.6,p.gold);
  for(let j=0;j<3;j++){const Y=y-h+100+j*62,lit=(x+j*7)%3==0;o+=shape([[x-11,Y+34,1],[x-11,Y+8],[x,Y-6,1],[x+11,Y+8],[x+11,Y+34,1]],lit?p.win:p.tower2,{w:2.2,inside:line([[x,Y-6],[x,Y+34]],1.8)+line([[x-11,Y+14],[x+11,Y+14]],1.8)})}}
 keep['sky_'+k]=wr('sky_'+k,1800,540,o);
 // smoke from the chimneys, combed flat by the frost
 keep['cloud_'+k]=wr('cloud_'+k,450,100,shape([[6,62],[70,40],[150,46],[230,26],[320,36],[444,20],[380,50],[300,56],[210,60],[120,74],[60,68]],p.sky[k=='court'?2:1],{w:2,inside:line([[60,58],[150,54],[250,42],[360,38]],1.5,{col:p.sky[3]})}));
 // the wall of the yard with a snowy top, and the chapel in the middle of it
 srand(8);let h=poly([[-6,280],[-6,118],[1806,118],[1806,280]],p.wall,3);for(let y=0;y<4;y++)for(let x=-(y%2)*46;x<1800;x+=92)if(rr(0,1)<.55)h+=poly([[x+4,128+y*32],[x+86,128+y*32],[x+86,154+y*32],[x+4,154+y*32]],rr(0,1)<.5?p.wall2:shade(p.wall,.06),1.5);
 {const t=[[-8,122]];for(let x=0;x<=1800;x+=90)t.push([x,104+rr(-6,5)]);t.push([1808,122],[1808,130]);for(let x=1800;x>=0;x-=60)t.push([x,130+rr(-3,8)]);h+=shape(t,p.snow,{w:2.4})}
 for(let i=0;i<9;i++){const x=90+i*203;if(Math.abs(x-880)<170)continue;h+=petal(x,190,22,p.chap,p.wall2)}
 {const X=880;h+=poly([[X-116,280],[X-116,104],[X+116,104],[X+116,280]],p.chap,3.4)+poly([[X+62,280],[X+62,106],[X+113,106],[X+113,280]],p.chap2,0)+poly([[X-140,110],[X,14],[X+140,110]],p.croof,3.4)+shape([[X-120,96],[X,14,1],[X+120,96],[X+78,78],[X+34,70],[X-20,76],[X-74,84]],p.snow,{w:2.6})+line([[X,14],[X,2]],3.4)+petal(X,120,19,p.gold,p.wall2)
  +shape([[X-34,280,1],[X-34,182],[X,148,1],[X+34,182],[X+34,280,1]],p.door,{w:3.2,inside:[-17,0,17].map(q=>line([[X+q,150],[X+q,280]],2)).join('')+line([[X-33,196],[X+33,196]],4,{col:p.snow3})});
  // the small window level with the ground: the grating is broken, and it is dark
  h+=poly([[X+58,222],[X+58,190],[X+104,190],[X+104,222]],'#120b1c',2.8)+line([[X+72,190],[X+69,204],[X+60,212]],3.4,{col:p.snow3})+line([[X+90,190],[X+95,206],[X+108,214]],3.4,{col:p.snow3})}
 for(const x of[330,520,1180,1420,1660]){h+=line([[x,262],[x,150]],4)+shape([[x-13,150,1],[x-15,122],[x,108,1],[x+15,122],[x+13,150,1]],k=='court'?p.wall2:p.win,{w:2.6})+dot(x,136,4,k=='court'?p.wall:p.gold)}
 keep['hills_'+k]=wr('hills_'+k,1800,270,h);
 // snow with a crust, dug by many small feet in a line from the window
 srand(4);let f=rect(0,94,1800,360,p.snow)+line([[0,94],[1800,94]],3,{taper:[0,0]});for(let i=0;i<9;i++){const y=112+i*i*3.6+i*9;f+=shape([[rr(-40,500),y],[rr(560,900),y-rr(6,12)],[rr(1000,1700),y],[rr(560,1200),y+rr(7,14)]],i%2?p.snow2:shade(p.snow,.12),{w:0})}
 for(let i=0;i<64;i++){const x=rr(0,1790),y=102+Math.pow(rr(0,1),1.4)*330,w=rr(20,70);f+=line([[x-w,y],[x,y-rr(1,5)],[x+w,y+rr(-1,2)]],rr(1.2,2.2),{col:p.snow3,taper:[.5,.5]})}
 for(let i=0;i<16;i++){const u=i/15,x=970+Math.sin(i*1.9)*(12+u*46)-u*30,y=104+u*190,s=.5+u*.9;f+=shape([[x-15*s,y],[x,y-5*s],[x+16*s,y],[x,y+6*s]],p.snow3,{w:1.4})}
 keep['ground_'+k]=wr('ground_'+k,1800,440,f);
 // firs in tubs and a heap of shovelled snow, close to the eye and only at the edges
 let q='';for(const[x,s]of[[90,1.5],[280,1.05],[1880,1.15],[2070,1.6]])q+=g(x,312,s,poly([[-22,6],[-26,-26],[26,-26],[22,6]],p.fr,2.6,line([[-26,-14],[26,-14]],3,{col:p.fr2}))+[0,1,2].map(i=>shape([[-46+i*11,-26-i*30,1],[-20+i*6,-52-i*30],[0,-74-i*30,1],[20-i*6,-52-i*30],[46-i*11,-26-i*30,1],[20,-32-i*30],[0,-25-i*30],[-20,-32-i*30]],p.fir,{w:2.6,inside:shape([[-24+i*5,-42-i*30],[0,-74-i*30,1],[24-i*5,-42-i*30],[8,-50-i*30],[-8,-47-i*30]],p.fr2,{w:0})})).join(''));
 q+=shape([[-20,320],[60,282],[190,290],[330,274],[480,320]],p.fr2,{w:3})+shape([[1700,320],[1820,284],[1960,276],[2100,288],[2190,320]],p.fr2,{w:3});keep['front_'+k]=wr('front_'+k,2160,310,q)}
if(process.argv[3]=='proof'){fs.mkdirSync('/tmp/cv',{recursive:true});let b='';Object.keys(PAL).forEach((k,i)=>{const im=(n,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${keep[n+'_'+k]}</svg>`;b+=`<svg y="${i*540}" width="1200" height="540" viewBox="0 0 1200 540">${im('sky',-300,-130,1800,540)+im('cloud',60,30,450,100)+im('hills',-300,120,1800,270)+im('ground',-300,250,1800,440)+im('front',-480,286,2160,310)}</svg>`});fs.writeFileSync('/tmp/cv/y.html','<body style="margin:0">'+`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1080">${b}</svg>`);require('./shot')([{html:'/tmp/cv/y.html',w:1200,h:1080,out:'/tmp/cv/y.jpg'}])}
