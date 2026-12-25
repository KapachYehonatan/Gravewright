// Pen and flat colour. Every shape is drawn from points: "x,y x,y! x,y" where ! marks a sharp corner.
let seed=1;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const srand=s=>{seed=s*7919+13;for(let i=0;i<5;i++)R()};const rr=(a,b)=>a+(b-a)*R(),pick=a=>a[Math.floor(R()*a.length)];
let WM=1;const setWM=w=>WM=w;let INK='#1f1613';const setInk=c=>INK=c;let uid=0;const f=n=>Math.round(n*100)/100;
function parse(s){return Array.isArray(s)?s.map(p=>({x:p[0],y:p[1],c:!!p[2]})):s.trim().split(/\s+/).map(t=>{const c=t.endsWith('!');const[x,y]=t.replace('!','').split(',').map(Number);return{x,y,c}})}
function smooth(s,closed,step=9){const p=parse(s),n=p.length,o=[];if(n<3&&!closed){return p.map(q=>[q.x,q.y])}
 const N=closed?n:n-1;for(let i=0;i<N;i++){const b=p[i],c=p[(i+1)%n];let a=p[(i-1+n)%n],d=p[(i+2)%n];if(b.c||(!closed&&i==0))a=null;if(c.c||(!closed&&i==n-2))d=null;
  const L=Math.hypot(c.x-b.x,c.y-b.y),k=.5;const m=(u,v,w)=>{const l1=Math.hypot(v.x-u.x,v.y-u.y)||1,l2=Math.hypot(w.x-v.x,w.y-v.y)||1;let tx=(v.x-u.x)/l1*l2/(l1+l2)+(w.x-v.x)/l2*l1/(l1+l2),ty=(v.y-u.y)/l1*l2/(l1+l2)+(w.y-v.y)/l2*l1/(l1+l2);return[tx,ty]};
  let t0=a?m(a,b,c):null,t1=d?m(b,c,d):null;const u=[(c.x-b.x)/(L||1),(c.y-b.y)/(L||1)];if(!t0&&!t1){t0=u;t1=u}else if(!t0)t0=[2*u[0]-t1[0],2*u[1]-t1[1]];else if(!t1)t1=[2*u[0]-t0[0],2*u[1]-t0[1]];
  const st=Math.max(2,Math.min(40,Math.ceil(L/step)+2)),h=L*1.0;for(let j=0;j<st;j++){const t=j/st,t2=t*t,t3=t2*t;o.push([(2*t3-3*t2+1)*b.x+(t3-2*t2+t)*h*t0[0]+(3*t2-2*t3)*c.x+(t3-t2)*h*t1[0],(2*t3-3*t2+1)*b.y+(t3-2*t2+t)*h*t0[1]+(3*t2-2*t3)*c.y+(t3-t2)*h*t1[1],j==0&&b.c?1:0])}}
 if(!closed)o.push([p[n-1].x,p[n-1].y]);return o}
// draws something apart from the rest: its clip ids, line weight and random numbers leave no trace in what follows
const apart=(w,fn)=>{const k=[uid,WM,seed];uid+=900000;WM=w;const r=fn();[uid,WM,seed]=k;return r};
const dpath=(q,z=1)=>'M'+q.map(p=>f(p[0])+' '+f(p[1])).join('L')+(z?'Z':'');
// a nib held at 40 degrees: thick and thin come from the direction of the line
function nibline(q,w,{taper=[.25,.25],nib=.45,ang=-.7,col=INK,closed=false,a=1}={}){w*=WM;const n=q.length,A=[],B=[];if(n<2)return'';let L=[0];for(let i=1;i<n;i++)L.push(L[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const T=L[n-1]||1;
 for(let i=0;i<n;i++){const p=q[closed?(i-1+n)%n:Math.max(0,i-1)],r=q[closed?(i+1)%n:Math.min(n-1,i+1)];let tx=r[0]-p[0],ty=r[1]-p[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const th=Math.atan2(ty,tx);let k=(1-nib)+nib*Math.abs(Math.sin(th-ang));const t=L[i]/T;if(!closed){if(taper[0]&&t<taper[0])k*=.18+.82*Math.sin(t/taper[0]*1.571);if(taper[1]&&t>1-taper[1])k*=.18+.82*Math.sin((1-t)/taper[1]*1.571)}
  k*=1+.09*Math.sin(L[i]*.05+q[0][0]);const h=w*k/2;A.push([q[i][0]-ty*h,q[i][1]+tx*h]);B.push([q[i][0]+ty*h,q[i][1]-tx*h])}
 if(closed)return`<path d="${dpath(A)}${dpath(B.reverse())}" fill="${col}" fill-rule="evenodd" ${a<1?`opacity="${a}"`:''}/>`;return`<path d="${dpath(A.concat(B.reverse()))}" fill="${col}" ${a<1?`opacity="${a}"`:''}/>`}
const line=(s,w=1.6,o={})=>nibline(smooth(s,false),w,o);
function shape(s,fill,{w=2,ink=INK,inside='',nib=.45,closedInk=true}={}){const q=smooth(s,true),d=dpath(q),id='c'+(uid++);return`<path d="${d}" fill="${fill}"/>`+(inside?`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inside}</g>`:'')+(w?nibOutline(q,w,ink,nib):'')}
// split outlines at corners so that points stay crisp
function nibOutline(q,w,ink,nib){const c=[];q.forEach((p,i)=>{if(p[2])c.push(i)});if(!c.length)return nibline(q,w,{closed:true,col:ink,nib});let o='';for(let k=0;k<c.length;k++){const a=c[k],b=c[(k+1)%c.length];const seg=[];let i=a;do{seg.push(q[i]);i=(i+1)%q.length}while(i!=b);seg.push(q[b]);if(c.length==1&&seg.length<3)seg.push(...q);o+=nibline(seg,w,{taper:[0,0],col:ink,nib})}
 o+=c.map(i=>`<circle cx="${f(q[i][0])}" cy="${f(q[i][1])}" r="${f(w*WM*.36)}" fill="${ink}"/>`).join('');return o}
const g=(x,y,s,c,flip=1,rot=0)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s*flip)} ${f(s)})">${c}</g>`;
const flat=(s,fill,o=1)=>`<path d="${dpath(smooth(s,true))}" fill="${fill}" ${o<1?`opacity="${o}"`:''}/>`;
const dot=(x,y,r,c)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/>`;
const rect=(x,y,w,h,c)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c}"/>`;
const hatch=(x0,y0,x1,y1,n,dx,dy,w=1,o={})=>{let s='';for(let i=0;i<n;i++){const t=n>1?i/(n-1):0,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,k=.75+.25*R();s+=nibline([[x,y],[x+dx*k*.5,y+dy*k*.5],[x+dx*k,y+dy*k]],w,{taper:[.05,.7],...o})}return s};
const svg=(body,W=1200,H=540)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;display:block">${body}</svg>`;
module.exports={R,srand,rr,pick,setInk,setWM,apart,ink:()=>INK,smooth,nibline,line,shape,g,flat,dot,rect,hatch,svg,f,dpath};
