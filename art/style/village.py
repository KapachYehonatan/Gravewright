"""The autumn valley hub: one large free-roaming area + depth + walkable map."""
from base import *
import json
s=reset(); g=R(11); B=Bag(); PX=93.; VW,VH=56.,33.
ROADS=[[(-32,-3),(-17,-3.2),(-9,-2.2),(-3.5,-1.6),(1.5,-2.6),(6.5,-1.2),(11.2,-.6),(16,.5),(21,-3),(24,-8),(22.5,-12.6)],[(-3.5,-1.6),(-2.4,2.4),(.8,6),(1.4,11),(-2,15),(-8,17.5)],[(-9,-2.2),(-12.5,-9.5),(-9,-14),(-1,-13),(3,-15.5)],[(16,.5),(19,6),(18,13)],[(-17,-3.2),(-21,3),(-19.5,9),(-14,14),(-8,17.5)],[(1.4,11),(7,11.6),(13.5,12.6),(18,13)],[(-19.5,9),(-24,13)]]
def rd(x,y):
    x=np.asarray(x,float); y=np.asarray(y,float); d=np.full(np.broadcast(x,y).shape,99.)
    for PL in ROADS:
        for (a,b),(c,e) in zip(PL,PL[1:]):
            t=np.clip(((x-a)*(c-a)+(y-b)*(e-b))/((c-a)**2+(e-b)**2),0,1); d=np.minimum(d,np.hypot(x-a-t*(c-a),y-b-t*(e-b)))
    return d
rcx=lambda y:9.6+1.1*np.sin(y*.33)+y*.12
def rv(x,y): return np.abs(x-rcx(np.asarray(y,float)))
CLR=[(22.3,-14.4,4.2),(-24.2,13.4,3.6),(-3,-2,2.5)]
def clr(x,y): d=99.; return np.min([np.hypot(x-a,y-b)-r for a,b,r in CLR],0)
def hf(x,y):
    x=np.asarray(x,float); y=np.asarray(y,float); h=fbm(x*.16,y*.16,3)*1.3; k=np.clip((np.minimum(rd(x,y),clr(x,y)+1)-.7)/1.8,0,1); h=h*k
    r=rv(x,y); return h*np.clip((r-1.6)/2,0,1)-1.1*np.clip((1.95-r)/.7,0,1)
h1=lambda x,y:float(hf(np.array(x),np.array(y)))
nx=900; ny=800; X,Y=np.meshgrid(np.linspace(-32,32,nx),np.linspace(-30,32,ny)); Z=hf(X,Y); v,f=strip(np.stack([X,Y,Z],-1)); rr=np.minimum(rd(X,Y),(clr(X,Y)+1.9)*.8)+fbm(X*.9,Y*.9,3)*.45
B['ground'].add(v,f,np.stack([np.clip((1.05-rr)/.25,0,1),np.clip(rv(X,Y)/4,0,1),fbm(X*.35,Y*.35,3)*.5+.5],-1).reshape(-1,3)); B['water'].add(*box((9,2,-.55),(16,66,.02)),(0,0,0))
H=[(-7.2,2.2,5.2,4.2,2.5,3.4,.18),(4.4,2.8,4.2,3.6,2.2,2.9,-.22),(-13.4,-6.9,4.4,3.8,2.2,3.0,.3),(-5.0,-8.6,4.4,3.6,2.2,3.0,-.15),(-13.6,4.2,4.4,3.8,2.2,3.0,-.2),(14.4,5.4,4.6,3.8,2.3,3.1,.2),(-17.6,-13.6,4.4,3.8,2.2,3.0,.25)]
for x,y,w,d,h,r,z in H: izba(B,g,x,y,h1(x,y),w,d,h,r,rz=z)
chapel(B,g,-3.9,8.6,h1(-3.9,8.6),.9,rz=.2)
BR=[]
def bridge(x0,x1,y0,y1):
    n=int((x1-x0)/.36); zz=lambda t:.12+.42*math.sin(t*math.pi); yy=lambda t:y0+(y1-y0)*t
    for i in range(n): t=(i+.5)/n; B['prop'].add(*box((x0+(x1-x0)*t,yy(t),zz(t)),(.33,2.1,.12),jit=.02,rng=g),np.array([.5,.36,.22])*g.uniform(.8,1.15))
    for sy in(-1,1):
        P=[[x0+(x1-x0)*i/8,yy(i/8)+sy*1.05,.83+zz(i/8)] for i in range(9)]; B['trim'].add(*tube(P,.06,6),(.85,.8,.66))
        for p in P[::2]: B['trim'].add(*tube([[p[0],p[1],p[2]-.95],[p[0],p[1],p[2]+.1]],.07,6),(.85,.8,.66))
    BR.append((x0,x1,y0,y1))
bridge(6.9,12.7,-1.1,-.4); bridge(8.0,13.4,11.75,12.6)
# the graveyard past the bridge
for x,y,q in((22.3,-15.4,1.25),(19.6,-13.6,1),(20.4,-15.9,1),(24.6,-15.6,1),(25.2,-13.4,1),(19.4,-17.2,.9),(23.6,-17.6,1),(21.4,-18.4,.9)): grave(B,g,x,y,h1(x,y),q)
for x,y in((-1.0,-5.4),(1.1,-6.1),(2.9,-5.2),(4.6,-6.0)): grave(B,g,x,y,h1(x,y))
for a in range(7): q=a/7*6.28+.3; x,y=-24.4+math.cos(q)*2.6,13.8+math.sin(q)*2.1; menhir_=box((0,0,1.1),(.7,.5,2.6),sub=6,jit=.12,rng=g); B['rock'].add(menhir_[0]+[x,y,h1(x,y)],menhir_[1],(g.random(),.5,.5))
for x,y,h in((-1.4,1.9,2.2),(-24.4,13.8,2.8),(17.0,-2.6,2.0),(20.6,8.6,2.0)): idol(B,g,x,y,h1(x,y),h)
fence2(B,g,(-1.9,-4.4),(5.6,-4.6),h1); fence2(B,g,(-10.6,-.6),(-10.4,4.2),h1); fence2(B,g,(17.9,-11.4),(21.0,-11.9),h1); fence2(B,g,(24.2,-11.7),(26.8,-11.2),h1); fence2(B,g,(11.6,2.6),(16.8,2.8),h1); fence2(B,g,(-9,-11.4),(-3,-11.0),h1)
LAMPS=[lamp(B,g,x,y,h1(x,y)) for x,y in((-4.8,-.2),(2.5,-1.3),(6.2,-2.9),(-10.4,-3.9),(13.4,-1.9),(20.8,-12.2),(.0,9.6),(-15.6,-1.8),(16.4,3.2),(-7.6,-12.4))]
# well
a=np.linspace(0,2*np.pi,14,endpoint=False); wx,wy=-1.0,-.4+1.0; wx,wy=-5.6,-3.9; v,f=loft([np.c_[wx+np.cos(a)*r,wy+np.sin(a)*r,np.full(14,h1(wx,wy)+z)] for r,z in((.7,-.1),(.72,.75),(.55,.75),(.52,.2))]); B['rock'].add(v,f,(.7,.6,.5))
for q in(-1,1): B['prop'].add(*tube([[wx+q*.62,wy,h1(wx,wy)],[wx+q*.62,wy,h1(wx,wy)+1.7]],.06,6),(.5,.38,.25)); B['prop'].add(*box((wx+q*.35,wy,h1(wx,wy)+1.85),(.95,1.0,.07),ry=q*.6),(.5,.34,.2))
rng=R(21); T=[]; tries=0
def ok(x,y,h,k):
    if rv(x,y)<2.6 or min(clr(x,y),clr(x,y+1.5),clr(x,y+3))<.6: return False
    if min(float(rd(x,y+q)) for q in(0,1.2,2.4,3.6))<(1.7 if k!='f' else 1.5): return False
    if any(abs(x-a)<w*.5+2.0 and -d*.5-3.4<y-b<d*.5+1.6 for a,b,w,d,*_ in H) or math.hypot(x+3.9,y-8.6)<4.2 or abs(x-1)<6 and -7.6<y<-3.6: return False
    return all(math.hypot(x-a,(y-b))>2.5+.12*h for a,b,*_ in T)
while len(T)<150 and tries<9000:
    tries+=1; x,y=rng.uniform(-30,30),rng.uniform(-26,28); e=max(abs(x)/28,abs(y-1)/24); q=rng.random()
    if e<.62 and q<.45: continue
    k='f' if (e>.85 and q<.7) or q<.18 else 'w' if q>.86 else 'A'; h=rng.uniform(5.2,8)*(1.05 if k=='f' else .82)
    if ok(x,y,h,k): T.append((x,y,h,k))
for x,y,h,k in T: fir(B,g,x,y,h1(x,y),h) if k=='f' else clump_tree(B,g,x,y,h1(x,y),h,'leafA',12,g.normal(0,.35),birch=k=='w')
for i in range(70):
    y=g.uniform(-24,28); x=float(rcx(y))+g.choice([-1,1])*g.uniform(1.8,2.7)
    if min(abs(y+.8),abs(y-12.2))<2.1: continue
    v,f,_=rock(g,g.uniform(.25,.7)); B['rock'].add(v+[x,y,h1(x,y)],f,(g.random(),.5,.5))
P=g.uniform([-30,-26],[30,28],(4200,2)); P=P[(rd(P[:,0],P[:,1])>1.2)&(rv(P[:,0],P[:,1])>2.3)&(clr(P[:,0],P[:,1])>-.6)&(fbm(P[:,0]*.4,P[:,1]*.4,3)>-.03)][:1500]; P=np.array([p for p in P if not any(abs(p[0]-a)<w*.5+.5 and abs(p[1]-b)<d*.5+.7 for a,b,w,d,*_ in H)]); plants(B,g,[(a,b,h1(a,b)) for a,b in P])
B.flush(); print('built',len(T),'trees',flush=True)
world((1,1,1),.55); sun(140,42,(1,1,1),3.2,3); sc=int(sys.argv[1]) if len(sys.argv)>1 else 100; spp=int(sys.argv[2]) if len(sys.argv)>2 else 24
cam=ortho(0,.6,VW,int(VW*PX),int(VH*PX),44,60); go('out/village.exr',spp,sc)
# walkable map, seen from straight above with canopies and roofs hidden
for o in bpy.data.objects:
    if o.type=='MESH' and o.data.materials[0].name in('leafA','leafB','roof','trim','grass','flower','glow','bone'): o.hide_render=True
cam.location=(0,1,60); cam.rotation_euler=(0,0,0); cam.data.ortho_scale=60; bpy.context.scene.render.resolution_x=300; bpy.context.scene.render.resolution_y=270; bpy.context.scene.render.use_persistent_data=False; bpy.context.scene.cycles.use_denoising=False
bpy.context.scene.render.filepath=os.path.abspath('out/nav.exr'); bpy.context.scene.cycles.samples=1; bpy.context.scene.render.resolution_percentage=100; bpy.ops.render.render(write_still=True)
json.dump(dict(bridges=BR,lamps=LAMPS,houses=[h[:2] for h in H]),open('out/village.json','w'))
