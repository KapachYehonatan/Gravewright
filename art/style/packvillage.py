import sys,json,os,glob; from style import *
h=hexc; gold=h('#F2C66B')
def lac_char(d):
    H,W=d['id'].shape; al=d['alb']; sh=np.clip(blur(d['sh'],.8)/1.0,0,1); idd=d['id']; ch=np.isin(idd,(20,21,22,24)); r,g,b=al[...,0],al[...,1],al[...,2]; mu=al.mean(-1); cc=np.where(r>2.2*g,1,np.where(b>r*1.1,2,np.where(mu>.40,3,np.where(mu<.12,4,5))))*ch; C=np.zeros((H,W,3),np.float32)
    for v,(lo,mi,hi) in((1,('#3A0508','#D1241C','#FF6A3D')),(2,('#04202C','#12708A','#58C6CF')),(3,('#4C3420','#E8CB96','#FFF6DC')),(4,('#0C0A10','#2E2738','#6F5F7C')),(5,('#24110A','#8E5029','#E0A462'))):
        m=cc==v; t=sh[m][:,None]; u=ss(.05,.4,t); q=ss(.4,.85,t); C[m]=(h(lo)*(1-u)+h(mi)*u)*(1-q)+h(hi)*q
    C[idd==23]=h('#FFD98A'); n=d['n']; z=np.where(idd==0,1e3,np.minimum(d['z'],1e3)).astype(np.float32); de=np.abs(cv2.Laplacian(z,cv2.CV_32F))>.12; c=np.zeros((H,W),bool); c[1:]|=(1-(n[1:]*n[:-1]).sum(-1))>.3; e=np.zeros((H,W),bool); e[1:]|=cc[1:]!=cc[:-1]; e[:,1:]|=cc[:,1:]!=cc[:,:-1]
    lit=np.clip(n[...,2]*.7-n[...,0]*.35+.35,0,1); G=((de|e|c)&ch)*(.35+.75*lit); sy,sx=np.mgrid[0:H,0:W]; G=np.maximum(G,ch*(tri((sx*.8+sy*.35)/8)<.14)*ss(.5,.8,sh)*.8); rim=ch&~cv2.erode(ch.astype(np.uint8),np.ones((4,4),np.uint8)).astype(bool); G=np.maximum(G,rim*.95)
    G=np.clip(cv2.GaussianBlur(G.astype(np.float32),(0,0),.6)*1.15,0,1)[...,None]; C=C*(1-G)+gold*G; a=np.clip(d['a'],0,1)[...,None]; return np.concatenate([C*a,a],-1)
def sheets(out):
    meta={}
    for k in('sava','orsha','smith','bride'):
        fr={}; items=[]
        for f in sorted(glob.glob(f'out/ch/{k}_*.exr')):
            _,a,d,i=os.path.basename(f)[:-4].split('_'); x=lac_char(load(f)); x=cv2.resize(x,(316,316),interpolation=cv2.INTER_AREA); ys,xs=np.nonzero(x[...,3]>.02); y0,y1,x0,x1=ys.min()-1,ys.max()+2,xs.min()-1,xs.max()+2; items.append((a,int(d),x[y0:y1,x0:x1],x0,y0,int(i)))
        items.sort(key=lambda t:-t[2].shape[0]); W=2048; px=py=rh=0; pos=[]
        for a,d,x,x0,y0,i in items:
            hh,ww=x.shape[:2]
            if px+ww+2>W: px=0; py+=rh+2; rh=0
            pos.append((px,py)); px+=ww+2; rh=max(rh,hh)
        A=np.zeros((py+rh,W,4),np.float32)
        ppu=316/3.4; ax=158; ay=158+1.02*math_c(math_rad(44))*ppu
        for (a,d,x,x0,y0,i),(px,py) in zip(items,pos): A[py:py+x.shape[0],px:px+x.shape[1]]=x
        an={}
        for (a,d,x,x0,y0,i),(px,py) in zip(items,pos): an.setdefault(f'{a}{d}',{})[i]=[int(px),int(py),x.shape[1],x.shape[0],float(x0-ax),float(y0-ay)]
        meta[k]=dict(ppu=ppu,f=f'{k}.webp',anims={q:[v[i] for i in sorted(v)] for q,v in an.items()})
        save4(f'{out}/{k}.webp',A)
    return meta
import math; math_rad=math.radians
def save4(p,A): a=A[...,3:]; u=np.where(a>1e-3,A[...,:3]/np.maximum(a,1e-3),0); x=(np.clip(np.concatenate([u[...,::-1],a],-1),0,1)*255+.5).astype(np.uint8); cv2.imwrite(p,x,[cv2.IMWRITE_WEBP_QUALITY,92])

def village(out):
    import scipy.ndimage as nd
    s=Sc.__new__(Sc); s.__init__('village'); C=lacquer(s); H,W=s.shape; w,hh=int(W/1.5),int(H/1.5); I=cv2.resize(np.clip(C,0,1),(w,hh),interpolation=cv2.INTER_AREA); u8=(I[...,::-1]*255+.5).astype(np.uint8); T=1024; tiles=[]
    for y in range(0,hh,T):
        for x in range(0,w,T): f=f'v_{x//T}_{y//T}.webp'; cv2.imwrite(f'{out}/{f}',u8[y:y+T,x:x+T],[cv2.IMWRITE_WEBP_QUALITY,90]); tiles.append(dict(f=f,x=x,y=y,w=min(T,w-x),h=min(T,hh-y)))
    z=cv2.resize(np.minimum(s.z,1e3),(w//2,hh//2),interpolation=cv2.INTER_NEAREST); z0,z1=float(z.min()),float(z[z<900].max()); q=(np.clip((z-z0)/(z1-z0),0,1)*65535).astype(np.uint16); wat=cv2.resize((s.id==3).astype(np.uint8)*255,(w//2,hh//2),interpolation=cv2.INTER_AREA); leaf=0
    cv2.imwrite(f'{out}/depth.png',np.dstack([wat,(q&255).astype(np.uint8),(q>>8).astype(np.uint8)]))
    n=load('out/nav.exr'); i=n['id']; p=n['pos'][...,2]; J=json.load(open('out/village.json')); ok=np.isin(i,(1,))&(p>-.22); gy,gx=np.mgrid[0:270,0:300]; X=-30+(gx+.5)*.2; Y=1+27-(gy+.5)*.2
    hgt=p.copy(); block=~ok; block=nd.binary_dilation(block,iterations=1)|nd.binary_dilation(~ok&np.isin(i,(8,4)),iterations=2)
    for x0,x1,y0,y1 in J['bridges']:
        t=(X-x0)/(x1-x0); m=(t>-.06)&(t<1.06)&(np.abs(Y-(y0+(y1-y0)*np.clip(t,0,1)))<.72); block[m]=False; hgt[m]=np.where((t>0)&(t<1),.2+.42*np.sin(np.clip(t,0,1)*np.pi),hgt)[m]
    hgt=np.where(np.isin(i,(1,))|~block,hgt,0); hgt=cv2.GaussianBlur(hgt.astype(np.float32),(3,3),0)
    lim=(np.abs(X)>26.6)|(Y>19.5)|(Y<-19.6); block|=lim; lab,_=nd.label(~block); c=lab[int((28-(-2.2))/.2),int((30+.2)/.2)]; block=lab!=c; print('walkable cells',(~block).sum())
    cv2.imwrite(f'{out}/nav.png',np.dstack([np.zeros_like(i,np.uint8),np.clip((hgt+1.5)/4*255,0,255).astype(np.uint8),(~block).astype(np.uint8)*255])); cv2.imwrite('out/nav_p.png',(~block).astype(np.uint8)*255)
    return dict(w=w,h=hh,ppu=93/1.5,cy=.6,z0=z0,z1=z1,tiles=tiles,lamps=J['lamps'],T=T)
if __name__=='__main__':
    out=sys.argv[1]; os.makedirs(out,exist_ok=True); m=json.load(open(out+'/meta.json')) if os.path.exists(out+'/meta.json') else {}
    if 'v' in sys.argv[2]: m['map']=village(out)
    if 'c' in sys.argv[2]: m['sheets']=sheets(out)
    json.dump(m,open(out+'/meta.json','w')); print(os.popen(f'du -sh {out}').read())
