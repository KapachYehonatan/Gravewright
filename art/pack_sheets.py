"""Rebuilds only the named character atlases (attacks from out/fr2) and updates meta.json. usage: pack_sheets.py kind..."""
import sys,glob,json,os; sys.path.insert(0,'.')
from post import *
from PIL import Image
OUT=os.environ.get('OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'../game/public/a/'); meta=json.load(open(OUT+'meta.json'))
def webp(name,x,q=86):
    im=Image.fromarray((np.clip(x,0,1)*255+.5).astype(np.uint8)); im.save(OUT+name,quality=q,method=5,exact=False); pass
def bleed(x):  # extend colour under transparent pixels so filtered edges stay clean
    a=x[...,3:]; c=x[...,:3]*a; k=(9,9); b=cv2.blur(c,k)/np.maximum(cv2.blur(a,k)[...,None],1e-3); y=x.copy(); y[...,:3]=np.where(a>.02,x[...,:3],np.clip(b,0,1)); return y
GEO=dict(hero=(512,3.2,1.32),candle=(512,3.2,1.32),mourner=(512,3.2,1.32),warden=(704,4.7,1.75))
for k,(px,mm,cz) in GEO.items():
    if k not in sys.argv[1:]: continue
    tips=json.load(open('out/tips_%s.json'%k)) if os.path.exists('out/tips_%s.json'%k) else {}
    fs=sorted(f for f in glob.glob('out/fr/%s_*.exr'%k)+glob.glob('out/fr2/%s_*.exr'%k) if '/fr2/' in f or os.path.basename(f)[len(k)+1:-7] not in tips)
    if not fs: continue
    ppm=px/mm*(.8 if k=='warden' else 1); px*=.8 if k=='warden' else 1; ax,ay=px/2,px/2+cz*math.cos(math.radians(8))*ppm if False else px/2+cz*np.cos(np.radians(8))*ppm; it=[]
    for fn in fs:
        x=finish(load(fn)[0],r=2,exp=1.28); K=.8 if k=='warden' else 1; x=cv2.resize(x,None,fx=K,fy=K,interpolation=cv2.INTER_AREA) if K<1 else x; ys,xs=np.where(x[...,3]>.03); y0,y1,x0,x1=max(0,ys.min()-2),ys.max()+3,max(0,xs.min()-2),xs.max()+3; it.append((os.path.basename(fn)[len(k)+1:-4],bleed(x)[y0:y1,x0:x1],x0-ax,y0-ay))
    order=sorted(range(len(it)),key=lambda i:-it[i][1].shape[0]); AW=4096 if k=='warden' else 2048; cx=cy=rh=0; pos={}
    for i in order:
        h,w=it[i][1].shape[:2]
        if cx+w>AW: cx=0; cy+=rh+2; rh=0
        pos[i]=(cx,cy); cx+=w+2; rh=max(rh,h)
    A=np.zeros((cy+rh,AW,4),np.float32); an={}
    for i,(n,x,ox,oy) in enumerate(it):
        X0,Y0=pos[i]; h,w=x.shape[:2]; A[Y0:Y0+h,X0:X0+w]=x; an.setdefault(n.rsplit('_',1)[0],[]).append([X0,Y0,w,h,round(float(ox),1),round(float(oy),1)])
    webp(k+'.webp',A,88); print(k,A.shape,len(it)); meta['sheets'][k]=dict(f=k+'.webp',ppm=round(ppm,2),anims=an,**(dict(tips=tips) if tips else {}))
json.dump(meta,open(OUT+'meta.json','w'),separators=(',',':'))
