// Icons for the battle with the wooden stag, and for scraping a letter. node stag.js <outdir>
const fs=require('fs'),out=process.argv[2],U=require('./ui');require('./lib').setInk('#1f1613');
for(const[k,c]of Object.entries({beat:'#2b6e73',wring:'#6a5a86',linen:'#5c7f4f',lye:'#a8623a',wedge:'#1c3a5a'}))fs.writeFileSync(`${out}/i_${k}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-48 -48 96 96" width="96" height="96">${U.btn(0,0,1,k,c)}</svg>`);
