"""Turns a render into a painting: layered bristle strokes laid along the forms, coarse to fine, with raised paint."""
import numpy as np,cv2,math
from numba import njit,prange
from view import rd,tone
@njit(cache=True,fastmath=True)
def lay(can,hgt,ref,X,Y,A,Ln,Wd,C,Sd,tex,tol,op,relief):
    H,W,_=can.shape; th,tw=tex.shape[1],tex.shape[2]
    for i in range(len(X)):
        c,s=math.cos(A[i]),math.sin(A[i]); L=Ln[i]; w=Wd[i]; ex=abs(c)*L+abs(s)*w; ey=abs(s)*L+abs(c)*w; x0=max(0,int(X[i]-ex));x1=min(W-1,int(X[i]+ex)+1);y0=max(0,int(Y[i]-ey));y1=min(H-1,int(Y[i]+ey)+1); t=tex[Sd[i]]; bend=((Sd[i]*7+i)%11-5)*.02
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                dx=x-X[i]; dy=y-Y[i]; u=(dx*c+dy*s)/L; v=(-dx*s+dy*c)/w+bend*(u*u-.4)*L/w
                if u<-1 or u>1 or v<-1 or v>1: continue
                q=t[int((v+1)*.5*(th-1)),int((u+1)*.5*(tw-1))]
                if q<=.01: continue
                d=0.
                for k in range(3): e=ref[y,x,k]-C[i,k]; d+=e*e
                a=q*op/(1+d/tol) if d<tol*9 else 0.
                if a<.02: continue
                for k in range(3): can[y,x,k]+=(C[i,k]*(0.93+.14*q)-can[y,x,k])*a
                hgt[y,x]+=(q*relief-hgt[y,x])*a
def bristles(n=24,seed=0):
    g=np.random.default_rng(seed); T=[]
    for i in range(n):
        h,w=64,192; b=g.random((h,1)); b=cv2.GaussianBlur(b,(1,0) if 0 else (1,5),0); b=(b-b.min())/(b.max()-b.min()); s=cv2.resize(g.random((h,10)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC); s=cv2.GaussianBlur(s,(31,1),0)
        v=np.linspace(-1,1,h)[:,None]; u=np.linspace(-1,1,w)[None]; rag=.12*cv2.GaussianBlur(g.random((h,1)),(1,3),0); start=np.clip((u+1-rag)/.10,0,1); end=np.clip((1-u-rag*2.6)/(.28+.25*b),0,1); side=np.clip((1-np.abs(v)**2.2)/.3,0,1)
        dry=np.clip(1.25-(u*.5+.5)*.8*(1-b)-(1-s)*.35,0,1); T.append((start*end*side*dry).astype(np.float32))
    return np.array(T)
TEX=bristles()
def orient(img,s1,s2):
    g=cv2.cvtColor(img,cv2.COLOR_RGB2GRAY); gx=cv2.Scharr(g,cv2.CV_32F,1,0); gy=cv2.Scharr(g,cv2.CV_32F,0,1); b=lambda x:cv2.GaussianBlur(x,(0,0),s2); a,c,d=b(gx*gx),b(gx*gy),b(gy*gy); return .5*np.arctan2(2*c,a-d)+np.pi/2,np.sqrt((a-d)**2+4*c*c)/(a+d+1e-5)
def paint(img,detail=None,dirs=None,radii=(46,24,12,6.5,3.6),seed=1,canvas=(.20,.15,.11),relief=1.,fine=.0,jit=.035):
    """img: float RGB 0..1. detail: 0..1 map, 1 = keep small brushes everywhere (faces). radii are for a 1296 px high picture."""
    H,W=img.shape[:2]; k=H/1296; g=np.random.default_rng(seed); img=img.astype(np.float32); can=np.empty_like(img); can[:]=canvas; hgt=np.zeros((H,W),np.float32); detail=np.zeros((H,W),np.float32) if detail is None else detail.astype(np.float32)
    n1=cv2.resize(g.random((7,14)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
    for li,r0 in enumerate(radii):
        r=r0*k; ref=cv2.GaussianBlur(img,(0,0),max(.6,r*.32)); a,coh=orient(cv2.GaussianBlur(img,(0,0),max(.7,r*.3)),1,max(2,r*.9)); st=r*(.62 if li<2 else .8); n=int(W*H/st/st); X=g.uniform(0,W-1,n).astype(np.float32); Y=g.uniform(0,H-1,n).astype(np.float32); xi,yi=X.astype(int),Y.astype(int)
        if li>=1:
            e=cv2.GaussianBlur(np.abs(can-ref).sum(2),(0,0),max(1,r*.5))[yi,xi]; thr=(.05,.06,.075,.12,.17)[min(li,4)]; d=detail[yi,xi]; keep=e>thr*(1-.86*d)
            if li>=3: keep&=(d>.25)|(e>thr*1.25)
            X,Y,xi,yi=X[keep],Y[keep],xi[keep],yi[keep]
        n=len(X)
        if not n: continue
        co=np.clip(coh[yi,xi]*1.6,0,1); an=a[yi,xi]; fl=(n1[yi,xi]-.5)*3.2; an=np.where(co>.22,an,fl)+g.normal(0,.16,n)*(1.3-co)
        L=r*(1.7+1.9*co)*g.uniform(.75,1.3,n); w=r*g.uniform(.62,1.0,n); C=ref[yi,xi]; d=detail[yi,xi]; lum=C.mean(1,keepdims=True); C=C+g.normal(0,1,(n,1))*jit*(1-.75*d)[:,None]*(lum+.12)+g.normal(0,1,(n,3))*jit*.5*(1-.7*d)[:,None]*(lum+.12); C=np.clip(C,0,1)
        o=np.argsort(C.mean(1)*.35+g.random(n)) if li else np.arange(n); f=lambda x:np.ascontiguousarray(x[o].astype(np.float32)); lay(can,hgt,ref,f(X),f(Y),f(an),f(L),f(w),f(C),g.integers(0,len(TEX),n)[o],TEX,(.30,.10,.05,.03,.02)[min(li,4)],(.95,.92,.9,.85,.8)[min(li,4)],r0**.5*(1-.65*0))
    if fine: # let the smallest forms of a face through, as a painter would with a rigger brush
        m=(detail*fine)[...,None]; can=can*(1-m)+cv2.GaussianBlur(img,(0,0),.7*k)*m
    # raised paint catches the light from upper left; canvas weave shows where the paint is thin
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); weave=(np.sin(xx/k*1.5)*np.sin(yy/k*1.5))*.35; h=cv2.GaussianBlur(hgt,(0,0),.8*k)+weave*np.exp(-hgt*.5)*.5; dx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8; dy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8; s=np.clip((dx+dy)*.16*relief,-.12,.12)*(1-.55*detail); return np.clip(can*(1+s[...,None]*1.1)+np.clip(s,0,1)[...,None]*.12,0,1)
