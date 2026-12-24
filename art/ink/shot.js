// node shot.js out.png scale width height file.html
const{chromium}=require('/opt/node22/lib/node_modules/playwright');const path=require('path');
module.exports=async jobs=>{const b=await chromium.launch();await Promise.all(jobs.map(async j=>{const p=await b.newPage({viewport:{width:j.w,height:j.h},deviceScaleFactor:j.s||1});await p.goto('file://'+path.resolve(j.html));await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:j.out,type:/jpg$/.test(j.out)?'jpeg':'png',...(/jpg$/.test(j.out)?{quality:93}:{})});await p.close()}));await b.close()};
