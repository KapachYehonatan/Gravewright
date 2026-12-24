"""Rendered EXRs -> graded, painterly, tiled WebP layers + trimmed sprite atlases + meta.json for the game."""
import sys,glob,json,os,math; sys.path.insert(0,'.')
from post import *
from PIL import Image
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../game/public/a/'); os.makedirs(OUT,exist_ok=True); s=sys.argv[1] if len(sys.argv)>1 else ''
meta=dict(files=[],layers={},sheets={},art={})
def webp(name,x,q=86):
    im=Image.fromarray((np.clip(x,0,1)*255+.5).astype(np.uint8)); im.save(OUT+name,quality=q,method=5,exact=False); meta['files'].append(name)
def bleed(x):  # extend colour under transparent pixels so filtered edges stay clean
    a=x[...,3:]; c=x[...,:3]*a; k=(9,9); b=cv2.blur(c,k)/np.maximum(cv2.blur(a,k)[...,None],1e-3); y=x.copy(); y[...,:3]=np.where(a>.02,x[...,:3],np.clip(b,0,1)); return y
def layer(k,x,mask=None,q=86):
    H,W=x.shape[:2]; tiles=[]; C=2032
    for i,x0 in enumerate(range(0,W,C)):
        a=max(0,x0-8); b=min(W,x0+C+8); n='%s%d.webp'%(k,i); webp(n,x[:,a:b],q); tiles.append(dict(f=n,src=[x0-a,0,min(C,W-x0),H],wx=x0,wy=0))
    L=dict(w=W,h=H,tiles=tiles)
    if mask is not None: webp(k+'_m.webp',cv2.resize(np.dstack([mask,mask[...,:1]*0]) if mask.shape[2]==2 else mask,(W//6,H//6),interpolation=cv2.INTER_AREA),80); L['mask']=k+'_m.webp'
    meta['layers'][k]=L
def full(x,h=1080):
    return x if x.shape[0]==h else cv2.resize(x,(round(x.shape[1]*h/x.shape[0]),h),interpolation=cv2.INTER_CUBIC)
def leafmask(x):
    h=cv2.cvtColor(x[...,:3].astype(np.float32),cv2.COLOR_RGB2HSV); m=((h[...,1]>.42)&(h[...,2]>.24)&((h[...,0]<58)|(h[...,0]>350))&(x[...,3]>.2)).astype(np.float32); return cv2.GaussianBlur(m,(0,0),7)
sky=cv2.cvtColor(cv2.imread('out/sky.png'),cv2.COLOR_BGR2RGB)/255.; layer('sky',sky.astype(np.float32),None,90)
far=full(finish(load('out/far%s.exr'%s)[0],r=3)); layer('far',bleed(far))
mid=full(finish(load('out/mid%s.exr'%s)[0],r=3)); m=leafmask(mid)*.8; layer('mid',bleed(mid),np.dstack([m,m*0]))
play=full(finish(load('out/play%s.exr'%s)[0],r=3)); H,W=play.shape[:2]; yy,xx=np.mgrid[0:H,0:W].astype(np.float32); m=leafmask(play)
m*=np.where(yy>650,.45,1); m[130:720,0:900]*=.0; m[380:800,1690:1880]=0; m*=np.clip((W-xx)/30,0,1)*np.clip(xx/30,0,1)
sys.argv=['x']; 
import importlib.util
src=open('amber_common.py').read().split('HAZE=')[1]; ns={}; lib=open('lib.py').read(); i=lib.index('# ---------- noise'); j=lib.index('# ---------- materials'); exec('import numpy as np\nR=np.random.default_rng\n'+lib[i:j]+'\nHAZE='+src,ns)
q=4; X=xx[::q,::q]/120; P=yy[::q,::q]; zw=-1.02; Y=((540-P)/120-(zw-2.05)*.985)/.1736; wat=ns['ground'](X,Y)<-1.0
zf=((540-P)/120+3.35*.1736)/.985+2.05; inarch=(np.abs(X-22)<2.0)&(zf<-1.4+1.55*np.cos((X-22)/2.05*np.pi/2)); wat&=(Y<-3.7)|(inarch&(Y<8)); wat&=(np.abs(X-22)<4)
wm=cv2.GaussianBlur(cv2.resize(wat.astype(np.float32),(W,H)),(0,0),5); layer('play',bleed(play),np.dstack([m*(1-wm),wm]),88)
# front parapet of the bridge, drawn over whoever crosses it
xm=xx/120; top=540-120*((ns['path_h'](xm)+.60-2.05)*.985-3.35*.1736); a=np.clip((yy-top+4)/5,0,1)*np.clip((xx-19.02*120)/4,0,1)*np.clip((24.96*120-xx)/4,0,1)*np.clip((top+78-yy)/14,0,1)
f=play.copy(); f[...,3]*=a; x0,x1=2240,3040; y0,y1=560,860; webp('front.webp',bleed(f)[y0:y1,x0:x1],88); meta['layers']['front']=dict(w=W,h=H,tiles=[dict(f='front.webp',src=[0,0,x1-x0,y1-y0],wx=x0,wy=y0)])
for k,b in(('bough',5),('grass',5)):
    if os.path.exists('out/%s.exr'%k):
        x=finish(load('out/%s.exr'%k)[0],exp=.5,r=2); x=cv2.copyMakeBorder(x,0 if k=='bough' else 24,0 if k=='grass' else 24,24,24,cv2.BORDER_CONSTANT); p=x.copy(); p[...,:3]*=p[...,3:]; p=cv2.GaussianBlur(p,(0,0),b,borderType=cv2.BORDER_REPLICATE); p[...,:3]/=np.maximum(p[...,3:],1e-3); p[...,:3]*=.62; webp(k+'.webp',p,80); meta['art'][k]=k+'.webp'
# sprite atlases
GEO=dict(hero=(512,3.2,1.32),candle=(512,3.2,1.32),mourner=(512,3.2,1.32),warden=(704,4.7,1.75))
for k,(px,mm,cz) in GEO.items():
    fs=sorted(glob.glob('out/fr/%s_*.exr'%k)); 
    if not fs: continue
    ppm=px/mm*(.8 if k=='warden' else 1); px*=.8 if k=='warden' else 1; ax,ay=px/2,px/2+cz*np.cos(np.radians(8))*ppm; it=[]
    for fn in fs:
        x=finish(load(fn)[0],r=2,exp=1.28); K=.8 if k=='warden' else 1; x=cv2.resize(x,None,fx=K,fy=K,interpolation=cv2.INTER_AREA) if K<1 else x; ys,xs=np.where(x[...,3]>.03); y0,y1,x0,x1=max(0,ys.min()-2),ys.max()+3,max(0,xs.min()-2),xs.max()+3; it.append((os.path.basename(fn)[len(k)+1:-4],bleed(x)[y0:y1,x0:x1],x0-ax,y0-ay))
    order=sorted(range(len(it)),key=lambda i:-it[i][1].shape[0]); AW=2048; cx=cy=rh=0; pos={}
    for i in order:
        h,w=it[i][1].shape[:2]
        if cx+w>AW: cx=0; cy+=rh+2; rh=0
        pos[i]=(cx,cy); cx+=w+2; rh=max(rh,h)
    A=np.zeros((cy+rh,AW,4),np.float32); an={}
    for i,(n,x,ox,oy) in enumerate(it):
        X0,Y0=pos[i]; h,w=x.shape[:2]; A[Y0:Y0+h,X0:X0+w]=x; an.setdefault(n.rsplit('_',1)[0],[]).append([X0,Y0,w,h,round(float(ox),1),round(float(oy),1)])
    webp(k+'.webp',A,88); print(k,A.shape,len(it)); meta['sheets'][k]=dict(f=k+'.webp',ppm=round(ppm,2),anims=an)
an={}
for ln in open('out/mid.log' if os.path.exists('out/mid.log') and s=='' else 'out/mid.t.log'):
    if ln.startswith('ANCHOR'): _,n,x,y=ln.split(); an[n]=[int(x),int(y)]
meta['mill']=an['mill']; meta['chimneys']=[an[k] for k in an if k!='mill']; meta['sail']=120
json.dump(meta,open(OUT+'meta.json','w'),separators=(',',':')); print(sum(os.path.getsize(OUT+f) for f in meta['files'])/1e6,'MB')
