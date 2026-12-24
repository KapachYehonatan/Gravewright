"""Sky, mist, light and paint, added over a render using its depth."""
import json,sys; from painter import *; import kit
from lib import fbm
def sky(W,H,hz,sun,top,mid,low,glow,seed=0,cover=.55,cloud=(.30,.30,.36)):
    q=3; yy,xx=np.mgrid[0:H//q,0:W//q].astype(np.float32); u=xx*q/H; v=yy*q/H; t=np.clip(v/hz,0,1)[...,None]; c=np.where(t<.6,np.array(top)*(1-t/.6)+np.array(mid)*t/.6,np.array(mid)*(1-(t-.6)/.4)+np.array(low)*(t-.6)/.4)
    d=np.hypot(u-sun[0],(v-sun[1])*1.25)[...,None]; p=1/(1.25-np.clip(v/hz,0,1)*.95); n=fbm(u*1.5*p+seed,p*3.1+seed,6)+.35*fbm(u*5*p+seed,p*9,4); k=np.clip((n+cover-.42)/.34,0,1)[...,None]; n2=fbm(u*1.5*p+seed+.05*(sun[0]-u)*3,p*3.1+seed+.09,5)[...,None]; lit=np.clip((n[...,None]-n2)*4+.35,0,1); cc=np.array(cloud)*(.55+.5*(1-t))+np.array(glow)*lit*np.exp(-d*1.3)*1.2
    c=c+np.array(glow)*(np.exp(-d*3.2)*.9+np.exp(-d*14)*1.6); c=c*(1-k*.88)+cc*k*.88; return cv2.resize(c.astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
def grade(x,exp=1.,sat=1.,warm=(1,1,1),lift=(0,0,0)):
    x=tone(x*exp*np.array(warm)); l=x.mean(2,keepdims=True); return np.clip(l+(x-l)*sat+np.array(lift)*(1-l),0,1)
def glowadd(x,cx,cy,r,c,p=2.): H,W=x.shape[:2]; yy,xx=np.mgrid[0:H,0:W].astype(np.float32); return x+np.array(c,np.float32)*np.exp(-(np.hypot(xx-cx,yy-cy)/r)**p)[...,None]
def bloom(x,thr=1.,r=.02,k=.5):
    H=x.shape[0]; h=np.clip(x-thr,0,4).astype(np.float32); s=cv2.resize(h,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA); s=cv2.GaussianBlur(s,(0,0),H*r/4)+.6*cv2.GaussianBlur(s,(0,0),H*r*3/4); return x+cv2.resize(s,(x.shape[1],H))*k
def mistmap(W,H,z,seed,sc=2.2): q=4; yy,xx=np.mgrid[0:H//q,0:W//q].astype(np.float32); return cv2.resize((.5+fbm(xx*q/H*sc+seed,yy*q/H*sc*2.6,5)*1.3).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC).clip(0,1.6)
def facemap(W,H,faces,k=1.):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); d=np.zeros((H,W),np.float32)
    for x,y,_,r in faces: R_=max(abs(r)*W*k,8); d=np.maximum(d,np.clip(1.5-np.hypot((xx-x*W)/R_,(yy-(1-y)*H)/(R_*1.25)),0,1))
    return d
