import sys; from amber_common import *
q=float(sys.argv[1]); spp=int(sys.argv[2]); g=R(5); reset()
PW=4240; WW=240.; PP=PW/WW
bark=mat_col('bark'); leaf=mat_leaf('leaf'); soil=mat_col('soil',.97,.6,1.5,.3,.2); wood=mat_col('wood'); glow=mat_col('glow NOHAZE',emit=14); wat=mat_water('water',(.05,.05,.05))
rx=lambda y: 92+16*np.sin(y*.045+.6)+y*.12
def H(x,y):
    n=fbm(x*.022,y*.022+4,5); h=n*9+np.clip(y-15,0,300)*.012+7*np.exp(-((x-52)/20)**2-((y-52)/20)**2)+10*np.exp(-((x-150)/24)**2-((y-75)/30)**2)
    vil=np.exp(-((x-118)/20)**2-((y-30)/14)**2); h=h*(1-.85*vil)+.6*vil
    k=np.exp(-((x-rx(y))/5.5)**2); return h*(1-k)-k*2.2-.75*np.clip(-y-6,0,99)
X,Y=np.meshgrid(np.linspace(-6,WW+6,900),np.linspace(-40,190,900),indexing='ij'); Z=H(X,Y); n=fbm(X*.12,Y*.12,4)[...,None]; n2=fbm(X*.03+9,Y*.03,3)[...,None]
c=np.array([.25,.19,.05])*(1+n*.9)+np.array([.16,.05,-.01])*np.clip(n2*2.5,0,1)+np.array([-.08,.02,0])*np.clip(-n2*2.5,0,1)
c=np.array([.34,.40,.50])*(1+n*.5)-np.array([.2,.22,.24])*np.clip(n2*2.5,0,1)
ny=900; I=(np.arange(899)[:,None]*ny+np.arange(899)[None]).ravel(); f=np.r_[np.c_[I,I+ny,I+ny+1],np.c_[I,I+ny+1,I+1]]
b=MB(); b.add(np.stack([X,Y,Z],-1).reshape(-1,3),f,np.clip(c,.01,1).reshape(-1,3)); b.obj('hills',soil)
b=MB(); b.add([[-10,-5,-1.1],[WW+10,-5,-1.1],[WW+10,190,-1.1],[-10,190,-1.1]],[[0,1,2],[0,2,3]],(.1,.1,.1)); b.obj('river',wat)
pals=[((.10,.13,.18),(.20,.25,.33),(.07,.09,.13)),((.14,.17,.23),(.27,.32,.40),(.08,.1,.14))]*2
_old=[((.75,.28,.03),(.85,.45,.05),(.55,.13,.02)),((.85,.5,.05),(.95,.68,.1),(.75,.32,.03)),((.5,.05,.02),(.75,.14,.02),(.8,.3,.04)),((.3,.3,.05),(.6,.42,.06),(.7,.35,.04))]
T=[tree_objs('t%d'%i,bark,leaf,seed=30+i,h=8,r=.3,levels=3,spread=.8,leaves=2600,lsize=.42,pal=pals[i%4]) for i in range(8)]
def pine(s):
    q=R(s); w=MB(); w.add(*tube([[0,0,0],[0,0,8]],[.16,.03],5),(.07,.05,.04)); m=2600; t=q.random(m)**.7; a=q.uniform(0,6.283,m); r=(1-t)*1.9*(0.55+.45*np.abs(np.sin(t*22)))*q.uniform(.5,1,m)
    l=MB(); l.add(*leaf_cards(np.c_[r*np.cos(a),r*np.sin(a),1+t*8-r*.35],.42,np.array([[.05,.075,.085]])*q.uniform(.6,1.5,(m,1)),q)); return w.mesh('pw',bark),l.mesh('pl',leaf,False)
P=[pine(1),pine(2)]
cnt=0
for i in range(4600):
    x,y=g.uniform(-4,WW+4),g.uniform(-14,100); z=float(H(x,y))
    if abs(x-rx(y))<7 or (abs(x-118)<24 and 12<y<46) or (abs(x-48)<11 and 38<y<62) : continue
    if float(fbm(np.array(x*.035),np.array(y*.035+2),3))+ (.1 if y>70 else -.02) + g.normal(0,.05)<.0: continue
    t=P[i%2] if (y>65 and g.random()<.6) or g.random()<.5 else T[g.integers(0,8)]; put_tree(t,x,y,z-.1,g.uniform(.5,.9),g.uniform(0,6.28)); cnt+=1
print('trees',cnt)
Wd=MB(); WN=MB()
for x,y,r,s in [(108,27,.2,1.1),(114,34,-.25,1.15),(120,25,.05,1.2),(126,33,.3,1.1),(131,26,-.15,1.1),(103,36,-.1,1.0),(122,41,.1,1.0),(137,35,.2,1.05)]: house(Wd,WN,g,x,y,float(H(x,y))-.3,w=g.uniform(4.5,6),rz=r,s=s,rows=9)
# chapel tower
z=float(H(116,40)); Wd.add(*box((117,42,z+6),(3,3,12),sub=5,jit=.1,rng=g),STONE*1.5); Wd.add(*tube([[117,42,z+12],[117,42,z+17.5]],[2.3,.03],4),(.14,.07,.05)); WN.add(*box((117,40.45,z+9.6),(.7,.1,1.6)),(1,.5,.14))
# windmill on the hill
mx,my=52,50; z=float(H(mx,my))
Wd.add(*tube([[mx,my,z-1],[mx,my,z+4],[mx,my,z+10]],[3.1,2.7,1.9],12),(.42,.35,.26)); Wd.add(*tube([[mx,my,z+10],[mx,my,z+11.2],[mx,my,z+12.6]],[2.2,1.9,.05],12),(.13,.065,.045)); WN.add(*box((mx+.2,my-2.62,z+4.6),(.7,.15,1.1)),(1,.5,.14))
Wd.obj('village',wood); WN.obj('win',glow)
world((.20,.28,.55),.85); sun(70,30,(.62,.76,1),3.6); haze(5,105,(.13,.20,.38),.74)
ortho(WW/2,-5.5,WW,PW,1080,2.5,200); print('built',flush=True); json=None
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as wv
s=bpy.context.scene; bpy.context.view_layer.update()
for nme,p in [('mill',(mx,my-2.8,z+10.6))]+[('chim%d'%i,(x+1.4*1.1,y,float(H(x,y))+6)) for i,(x,y) in enumerate([(108,27),(120,25),(131,26)])]:
    v=wv(s,s.camera,Vector(p)); print('ANCHOR',nme,round(v.x*PW),round((1-v.y)*1080))
render('out/nmid%s.exr'%('' if q==1 else '_t'),spp,int(q*100))
