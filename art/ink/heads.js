// The heads the game poses live: Izen, Bidaro with and without his hood, and the small ones that walk. node heads.js <outdir>
// Drawn facing left like all heads in the game. The neck joint of a big head lies at 212,250 in its own box.
const L=require('./lib'),{apart,g}=L;const{bidaroHead,CAST,S:shp}=require('./cast');const I=require('./izens2');
const MOOD=[{},{brow:{in:10,out:-7,arch:1,t:8},mouth:{open:1}},{eye:{shut:1},brow:{in:-6,out:6,arch:4},mouth:{open:-1}}];
const neck=(sk,sh)=>shp('-46,40! -44,84 -50,128! -6,136 34,126! 22,92 24,60!',sk,2.6)+L.flat([[-46,50,1],[-44,92],[-49,116],[-6,108],[27,98],[24,66,1]],sh);
const big=(h,s=1,x=-14,y=82)=>apart(1.15,()=>g(212+x*s,250-y*s,s,h(),-1));
const izen=m=>big(()=>I.head({...MOOD[m],back:1,neck:neck('#f6dfc9','#e2b9a0')}),.98);
const bidaro=(m,hood)=>big(()=>bidaroHead({mood:m,hood,antlers:0}),.98);
/** A small head for a walking figure: feet at 0,0, chin at -78. */
const small=who=>apart(2.3,()=>who==='izen'?g(-.6,-88.2,.109,I.head({small:1})):g(-.6,-88.2,.109,CAST.daina.draw({only:1})));
module.exports={izen,bidaro,small};
if(require.main===module){const fs=require('fs'),out=process.argv[2],save=(n,b)=>fs.writeFileSync(`${out}/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 -90 300 470" width="300" height="470">${b}</svg>`);
for(const m of[0,1,2]){save('sava'+m,izen(m));save('turh'+m,bidaro(m,1));save('tur'+m,bidaro(m,0))}}
