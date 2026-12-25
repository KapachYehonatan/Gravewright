// The main characters as they stand in the scenes: the drawings of cast.js, made small, with heavier lines so that they sit beside the villagers.
const L=require('./lib');const{CAST}=require('./cast');
const K=.108,WM=2.3;
/** Saves one of them with a scene's own B(name, x, y, w, h, body). The feet stand at 0,0. */
const role=(B,n,who,o={},k=K)=>B(n,-48,-132,96,144,L.apart(WM,()=>L.g(-(o.cx??410)*k,-1120*k,k,CAST[who].draw(o))));
module.exports={role};
