"""EXR -> graded, painterly RGBA."""
import OpenEXR, numpy as np, cv2, sys
def load(p):
    ch=OpenEXR.File(p).channels(); g=lambda s:next(ch[k].pixels for k in ch if k.lower().endswith(s))
    ks=list(ch)
    out=None; mist=None
    for k in ks:
        a=ch[k].pixels.astype(np.float32); kl=k.lower()
        if 'combined' in kl: out=a if a.ndim==3 else out; 
        if 'mist' in kl: mist=a if a.ndim==2 else a[...,0]
    if out is None:
        out=np.stack([next(ch[k].pixels for k in ks if 'combined' in k.lower() and k.endswith(c)) for c in 'RGBA'],-1).astype(np.float32)
    return out,mist
def tonemap(x,exp=1.):
    x=np.maximum(x*exp,0); a,b,c,d,e=2.51,.03,2.43,.59,.14
    y=np.clip(x*.6*(a*x*.6+b)/(x*.6*(c*x*.6+d)+e),0,1); return y**(1/2.2)
def kuwahara(img,r=4,q=6.):
    """8-sector generalised Kuwahara on float RGBA (premultiplied)."""
    k=2*r+1; y,x=np.mgrid[-r:r+1,-r:r+1]; rad=np.hypot(x,y); an=np.arctan2(y,x); g=np.exp(-rad**2/(2*(r*.55)**2))*(rad<=r+.3)
    num=0; den=0
    for i in range(8):
        da=np.abs((an-i*np.pi/4+np.pi)%(2*np.pi)-np.pi); w=g*np.clip(1.25-da/(np.pi/8)*.6,0,1); w[r,r]=g[r,r]*.4; w=(w/w.sum()).astype(np.float32)
        m=cv2.filter2D(img,-1,w,borderType=cv2.BORDER_REPLICATE); s=cv2.filter2D(img*img,-1,w,borderType=cv2.BORDER_REPLICATE)-m*m
        sd=np.sqrt(np.maximum(s[...,:3].sum(-1),0)); a=1/(1+(sd*24)**q); num=num+m*a[...,None]; den=den+a[...,None]
    return num/den
def finish(rgba,mist=None,haze=(.9,.6,.4),hz=0.,exp=1.,r=3,sat=1.1,contrast=1.):
    a=np.clip(rgba[...,3:],0,1); c=rgba[...,:3]
    if mist is not None and hz: h=np.clip(mist,0,1)[...,None]*hz; c=c*(1-h)+np.array(haze,np.float32)*h*a
    un=c/np.maximum(a,1e-4); t=tonemap(un,exp); l=t.mean(-1,keepdims=True); t=np.clip(l+(t-l)*sat,0,1); t=np.clip((t-.45)*contrast+.45,0,1)
    p=np.concatenate([t*a,a],-1).astype(np.float32)
    if r: p=kuwahara(p,r)
    a=p[...,3:]; return np.concatenate([np.clip(p[...,:3]/np.maximum(a,1e-4),0,1)*(a>.002),a],-1)
def save(p,x):
    x=(np.clip(x,0,1)*255+.5).astype(np.uint8); cv2.imwrite(p,cv2.cvtColor(x,cv2.COLOR_RGBA2BGRA if x.shape[-1]==4 else cv2.COLOR_RGB2BGR))
def over(bg,fg): return bg*(1-fg[...,3:])+fg[...,:3]*fg[...,3:]
if __name__=='__main__':
    c,m=load(sys.argv[1]); print(c.shape,None if m is None else (m.min(),m.max())); f=finish(c,m); bg=np.ones_like(f[...,:3])*np.array([.85,.68,.55]); save(sys.argv[2],over(bg,f))
