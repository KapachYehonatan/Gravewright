const fs=require('fs');const n=fs.readdirSync('out').filter(f=>/^[1-7]-.*html$/.test(f));require('./shot')(n.map(f=>({html:'out/'+f,w:800,h:360,out:'out/_sm_'+f.replace('html','png')})))
