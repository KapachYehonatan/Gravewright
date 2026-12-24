import numpy as np, cv2, sys; sys.path.insert(0,'.')
from post import *
W,H=2700,1080; g=np.random.default_rng(4)
def nz(w,h,fx,fy,o=6,s=0):
    r=np.random.default_rng(s); z=np.zeros((h,w),np.float32);a=1
    for k in range(o):
        n=r.normal(size=(max(4,int(fy*2**k))+3,max(4,int(fx*2**k))+3)).astype(np.float32); z+=a*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC); a*=.52
    return z/1.6
y,x=np.mgrid[0:H,0:W].astype(np.float32); v=y/H
wx=nz(W,H,5,5,4,1)*70; wy=nz(W,H,5,5,4,2)*34
D=nz(W,H,5,9,7,3); D=cv2.remap(D,x+wx,y+wy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
band=np.exp(-((v-.30)/.24)**2); d=np.clip(D*.62+band*.62-.36,0,1); dn=np.clip(d*2.2,0,1)
sunx,suny=1500,190
dx,dy=sunx-x,suny-y; L=np.hypot(dx,dy)+1; occ=0
for s in(14,30,52,80): occ=occ+cv2.remap(d,x+dx/L*s,y+dy/L*s,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
lit=np.exp(-occ*1.15)[...,None]; near=np.exp(-L/620)[...,None]
stops=np.array([[.03,.05,.13],[.05,.09,.21],[.09,.15,.31],[.15,.23,.41],[.19,.28,.45]],np.float32); t=np.clip(v/.62,0,1)*4; i=np.floor(t).clip(0,3).astype(int); f=(t-i)[...,None]; f=f*f*(3-2*f); base=stops[i]*(1-f)+stops[i+1]*f
base=base+near*np.array([.10,.14,.20])
cl=np.array([.06,.09,.18])*(1-lit)+np.array([.26,.33,.47])*lit+near*lit*np.array([.5,.55,.6]); img=base*(1-dn[...,None])+cl*dn[...,None]
st=np.clip(nz(W,H,3,26,5,8)*.6-.2,0,1)[...,None]*np.exp(-((v-.12)/.12)**2)[...,None]*.55; img=img*(1-st)+np.array([.2,.27,.42])*st
star=np.zeros((H,W),np.float32); sr=np.random.default_rng(12)
for _ in range(620): sy_,sx_=int(sr.random()**1.3*620),int(sr.random()*W); star[sy_,sx_]=sr.random()**3*9+1.2
star=cv2.GaussianBlur(star,(0,0),1.15)[...,None]*(1-np.clip(dn[...,None]*1.6,0,1)); img=img+star*np.array([.9,.95,1.])
disk=1/(1+np.exp((L-52)/1.6))[...,None]; crater=(.86+.2*nz(W,H,60,24,4,5))[...,None]; img=img*(1-disk)+disk*crater*np.array([1.5,1.5,1.4])*(1-dn[...,None]*.5)+np.exp(-L/130)[...,None]*np.array([.20,.24,.30])
img=1-np.exp(-np.clip(img,0,9)*1.55); img=img/ (1-np.exp(-1.55)); img=np.clip(img,0,1).astype(np.float32)
save('out/nsky.png',kuwahara(np.concatenate([img,np.ones((H,W,1),np.float32)],-1),3)[...,:3])
