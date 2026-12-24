"""Foreground pieces, blurred later: an overhanging bough and a grass bank."""
import sys; from lib import *; from amber_common import SUN,SKY
g=R(77)
def stage():
    reset(); m=mat_col('bark'); l=mat_leaf('leaf',.45); world(*SKY); sun(**SUN); return m,l
m,l=stage(); W=MB(); tips=[]
for k in range(6):
    p=V=np.array([-.3+k*.35,0,3.4+g.normal(0,.1)]); d=np.array([1.,0,-.12-k*.07]); pts=[p]
    for i in range(9): d=d+g.normal(0,.16,3)*[1,.3,1]+[0,0,-.05]; d/=np.linalg.norm(d); pts.append(pts[-1]+d*(.42-.02*k)); 
    W.add(*tube(pts,np.linspace(.075,.01,10),6),(.05,.035,.03)); tips+=pts[2:]
tips=np.array(tips); n=1500; pos=tips[g.integers(0,len(tips),n)]+g.normal(0,.2,(n,3)); pal=np.array([[.7,.2,.03],[.85,.42,.05],[.5,.09,.02]]); L=MB(); L.add(*leaf_cards(pos,g.uniform(.13,.26,n),pal[g.integers(0,3,n)]*g.uniform(.5,1.1,(n,1)),g)); W.obj('w',m); L.obj('l',l,False)
ortho(2,2.2,5,640,384,0); render('out/bough.exr',20)
m,l=stage(); n=5200; x=np.r_[g.uniform(0,5,n)]; b=MB(); h=.35+.75*np.sin(np.clip(x/5,0,1)*np.pi)**.7*(.75+.4*np.sin(x*2.3)); b.add(*grass(np.c_[x,g.normal(0,.35,n),np.zeros(n)],h,np.array([[.18,.15,.04]])*g.uniform(.5,1.5,(n,1)),g,w=.02,lean=.6)); b.obj('g',l)
n=260; x=g.uniform(.6,4.4,n); b=MB(); b.add(*leaf_cards(np.c_[x,g.normal(0,.3,n),g.uniform(.1,.7,n)],g.uniform(.12,.22,n),np.array([[.6,.2,.03]])*g.uniform(.4,1.2,(n,1)),g)); b.obj('l',l,False)
ortho(2.5,.62,5,640,192,0); render('out/grass.exr',20)
