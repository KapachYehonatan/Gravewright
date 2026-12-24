from cast2 import *; import kit; from kit import izba,chapel,grave,idol,fence2,lamp,Bag
Q=float(sys.argv[1]) if len(sys.argv)>1 else .3; SPP=int(sys.argv[2]) if len(sys.argv)>2 else 8
s=reset(); g=R(12); M=kit.mats(); B=Bag(); WD=22.; PITCH=41
def seg(x,y,P):
    d=np.full(np.shape(x),99.)
    for (a,b),(c,e) in zip(P,P[1:]): t=np.clip(((x-a)*(c-a)+(y-b)*(e-b))/((c-a)**2+(e-b)**2),0,1); d=np.minimum(d,np.hypot(x-a-t*(c-a),y-b-t*(e-b)))
    return d
R1=bez([[-16,-5.5,0],[-9,-3.6,0],[-3.4,-2.2,0],[1.0,-.4,0],[5.2,.3,0],[9.6,2.2,0],[17,3.2,0]],60)[:,:2]; R2=bez([[-1.6,-1.4,0],[-1.9,2.2,0],[-.2,6.0,0],[.6,11.5,0],[.2,17,0]],40)[:,:2]
def riv(y): return 8.2+1.2*np.sin(y*.32+.6)-y*.05
def rd(x,y): return np.minimum(seg(x,y,R1),seg(x,y,R2)+.25)
def hf(x,y):
    x=np.asarray(x,float); y=np.asarray(y,float); r=rd(x,y); h=fbm(x*.18,y*.18,3)*1.5+fbm(x*.9,y*.9,3)*.16+np.clip((y-3.5)/5,0,1.4)*1.1*np.clip((-x+1)/4+.4,0,1); h=h*np.clip((r-.8)/2,.0,1)+fbm(x*1.4,y*1.4,3)*.06
    h=h-.075*np.exp(-((r-.42)/.13)**2)-.03*np.clip(1-r,0,1); w=np.abs(x-riv(y)); br=np.exp(-((y-1.75)/1.0)**4); k=np.clip((2.4-w)/1.5,0,1); return h*(1-k)-k*k*(3-2*k)*1.05
def col(X,Y,Z):
    r=rd(X,Y)+fbm(X*.8,Y*.8,3)*.9; p=np.clip((1.45-r)/.6,0,1)[...,None]; n=fbm(X*.5,Y*.5,4)[...,None]; m2=fbm(X*1.7,Y*1.7,3)[...,None]; gr=np.array([.070,.066,.026])*(1+n*1.1)+np.array([.035,.012,0])*np.clip(n*2,0,1); mud=np.array([.070,.050,.034])*(1+m2*.8); c=gr*(1-p)+mud*p; wet=np.clip((-.25-Z)*3,0,1)[...,None]; return np.clip(c*(1-wet)+np.array([.035,.03,.022])*wet,0,1)
X,Y=np.meshgrid(np.linspace(-17,17,560),np.linspace(-13,22,560)); kit.terrain(X,Y,hf,col,kit.wet_mud()); z1=lambda x,y:float(hf(x,y))
mb=MB(); mb.add([[-17,-9,-.052],[5.8,-9,-.052],[5.8,18,-.052],[-17,18,-.052]],[[0,1,2],[0,2,3]],(0,0,0)); 
pl=mb.obj('puddles',kit.pool()); mb=MB(); mb.add([[4.5,-14,-.52],[13.5,-14,-.52],[13.5,22,-.52],[4.5,22,-.52]],[[0,1,2],[0,2,3]],(0,0,0)); mb.obj('river',kit.pool())
# houses with yards
H_=[(-7.8,2.4,5.2,4.4,2.5,3.3,.22),(4.0,5.0,4.6,3.9,2.3,3.0,-.28),(-12.6,-1.2,4.4,3.8,2.2,3.0,.45),(-5.2,9.8,4.4,3.8,2.2,3.0,-.1),(12.9,5.8,4.4,3.8,2.2,3.0,-.4)]
for x,y,w,d,h,rh,rz in H_: izba(B,g,x,y,z1(x,y)-.12,w,d,h,rh,rz=rz)
chapel(B,g,3.0,12.6,z1(3.0,12.6),1.0,rz=.2)
for i in range(17): x=5.6+i*.33; y=.95+(x-5.6)*.27; z=.06+.42*math.sin((i+.5)/17*math.pi); B['prop'].add(*box((x,y,z),(.30,2.0,.10),rz=.26,jit=.03,rng=g),np.array([.42,.33,.23])*g.uniform(.75,1.2))
for sy in(-1,1):
    Pn=[[5.6+i*.66-sy*.26,.95+i*.66*.27+sy*.98,.92+.42*math.sin(i/8*math.pi)] for i in range(9)]; B['trim'].add(*tube(Pn,.05,6),(1,1,1))
    for p in Pn[::2]: B['trim'].add(*tube([[p[0],p[1],p[2]-1.3],[p[0],p[1],p[2]+.12]],.06,6),(1,1,1))
for x,y in((-.2,8.2),(1.3,8.7),(-1.9,8.0),(2.6,8.0),(5.6,9.6),(6.4,8.2)): grave(B,g,x,y,z1(x,y)-.05,.85)
idol(B,g,-3.6,.6,z1(-3.6,.6),1.7); LP=[lamp(B,g,x,y,z1(x,y),2.1) for x,y in((-4.4,-1.0),(4.6,1.9),(-10.2,-2.6),(.9,2.7))]
fence2(B,g,(-10.9,-.6),(-5.0,-.35),z1); fence2(B,g,(1.6,2.6),(1.5,7.0),z1); fence2(B,g,(1.6,2.6),(6.2,3.0),z1); fence2(B,g,(-5.0,-.35),(-4.6,4.6),z1)
fence2(B,g,(-1.4,-3.3),(2.4,-2.2),z1); fence2(B,g,(2.4,-2.2),(5.0,-1.9),z1)
# firewood, barrels, a cart, washing
for k in range(5):
    for i in range(9-k%2): x=-10.6+i*.21+(k%2)*.1; y=3.2; B['prop'].add(*tube([[x,y-.35,z1(-10,3)+.12+k*.19],[x,y+.35,z1(-10,3)+.12+k*.19]],.095,8),np.array([.46,.34,.22])*g.uniform(.7,1.2))
def barrel(x,y,s=1): z=z1(x,y); a=np.linspace(0,2*np.pi,16,endpoint=False); v,f=loft([np.c_[np.cos(a)*r+x,np.sin(a)*r+y,np.full(16,z+h*s)] for r,h in((.24*s,0),(.30*s,.25),(.31*s,.42),(.29*s,.6),(.24*s,.82),(.22*s,.82),(.22*s,.76),(.01,.76))]); B['prop'].add(v,f,(.36,.26,.17))
for x,y in((-4.9,1.3),(-4.45,1.75),(2.2,3.3),(-10.4,-.1),(6.4,3.6)): barrel(x,y,g.uniform(.85,1.1))
cx,cy=-6.6,-3.9; cz=z1(cx,cy)
for i in range(6): B['prop'].add(*box((cx-1+i*.4,cy,cz+.62),(.38,1.15,.06),ry=.10,jit=.02,rng=g),np.array([.42,.31,.2])*g.uniform(.8,1.2))
for sy in(-1,1):
    B['prop'].add(*box((cx,cy+sy*.6,cz+.85),(2.4,.06,.4),ry=.10,jit=.02,rng=g),(.4,.3,.2)); a=np.linspace(0,2*np.pi,22); B['prop'].add(*tube(np.c_[cx-.1+np.cos(a)*.55,np.full(22,cy+sy*.72),cz+.52+np.sin(a)*.55],.045,7),(.3,.22,.15)); B['prop'].add(*tube([[cx+1.1,cy+sy*.45,cz+.52],[cx+2.7,cy+sy*.38,cz+.12]],.04,6),(.4,.3,.2))
    for q in range(8): B['prop'].add(*tube([[cx-.1,cy+sy*.72,cz+.52],[cx-.1+math.cos(q*.785)*.55,cy+sy*.72,cz+.52+math.sin(q*.785)*.55]],.022,5),(.35,.26,.17))
hay=[]; n=9000; p=np.c_[g.normal(cx,.55,n),g.normal(cy,.28,n),np.zeros(n)]; hh=.42*np.exp(-((p[:,0]-cx)/.8)**2-((p[:,1]-cy)/.42)**2); p[:,2]=cz+.66+hh*g.random(n); mb=MB(); mb.add(*grass(p,np.full(n,.16),np.array([.36,.27,.10])*g.uniform(.5,1.2,(n,1)),g,lean=2.)); mb.obj('hay',M['grass'])
B['prop'].add(*tube([[-9.6,-.3,z1(-9.6,-.3)-.1],[-9.6,-.3,z1(-9.6,-.3)+2.0]],.05,6),(.4,.3,.2)); B['prop'].add(*tube([[-6.0,-.2,z1(-6,-.2)-.1],[-6.0,-.2,z1(-6,-.2)+2.0]],.05,6),(.4,.3,.2))
t=np.linspace(0,1,20); B['prop'].add(*tube(np.c_[-9.6+3.6*t,-.3+.1*t,z1(-9.6,-.3)+1.95-.28*np.sin(t*np.pi)],.008,4),(.5,.45,.4))
for i,(q,cw,ch) in enumerate(((.16,.62,.8),(.38,.5,.66),(.60,.72,.95),(.82,.45,.6))):
    u,vv=np.meshgrid(np.linspace(0,1,14),np.linspace(0,1,12)); px=-9.6+3.6*q+(u-.5)*cw; pz=z1(-9.6,-.3)+1.94-.28*np.sin((q+(u-.5)*cw/3.6)*np.pi)-vv*ch; py=-.3+.1*q+vv*(.12+.06*np.sin(u*9+i*2)); v,f=strip(np.stack([px,py,pz],-1)); cloth_obj('wash',v,f.tolist(),mat_cloth('wash%d'%i,[(.42,.38,.31),(.20,.045,.03),(.40,.37,.30),(.07,.10,.13)][i],scale=6),.004)
for i in range(70):
    y=g.uniform(-11,20); sg=g.choice([-1,1]); x=riv(y)+sg*g.uniform(1.0,2.3)
    if abs(y-1.7)<1.5: continue
    v,f,c=rock(g,g.uniform(.12,.55)); B['rock'].add(v+[x,y,z1(x,y)],f,c*.6)
for i in range(60):
    x,y=g.uniform(-15,14,1)[0],g.uniform(-10,14)
    if rd(x,y)>1.2: v,f,c=rock(g,g.uniform(.05,.2)); B['rock'].add(v+[x,y,z1(x,y)],f,c*.6)
B.flush(M)
n=620000; x=g.uniform(-15.5,15.5,n); y=g.uniform(-11,18,n); r=rd(x,y)+fbm(x*.8,y*.8,3)*.9; z=hf(x,y); inh=np.zeros(n,bool)
for hx,hy,w,d,*_ in H_: inh|=(np.abs(x-hx)<w*.52)&(np.abs(y-hy)<d*.52)
k=(r>1.05+g.normal(0,.22,n))&(z>-.40)&~inh&(g.random(n)<.42+fbm(x*.7,y*.7,3)*1.4); x,y,z=x[k],y[k],z[k]; hue=np.clip(.5+fbm(x*.3,y*.3,3)*1.7+g.normal(0,.13,len(x)),0,1)[:,None]; mb=MB(); mb.add(*grass(np.c_[x,y,z-.02],.12+.24*np.clip(fbm(x*.55,y*.55,2)+.42,0,1),np.array([.060,.080,.026])*(1-hue)+np.array([.22,.165,.06])*hue,g,w=.016)); mb.obj('grass',M['grass'])
T=kit.forest(M); fr=kit.fir2(M,g); TR=[('birch',-3.2,5.4,.62),('oak',-11.6,6.4,.72),('gold',7.0,6.2,.55),('birch2',-9.0,-6.6,.55),('birch',12.6,-2.6,.62),('gold',13.6,-4.2,.62),('birch2',10.9,-5.6,.6),('dead',-13.8,-6.8,.62),('oak',.0,15.6,.8),('gold',-9.2,13.6,.8),('birch',9.4,12.2,.75),('birch2',-.6,10.6,.6)]
for t,x,y,sc in TR: put_tree(T[t],x,y,z1(x,y)-.1,sc,g.uniform(0,6))
for x,y,sc in((-14.4,8.6,.75),(-13,11.5,.85),(-10.4,16.4,.9),(-6.4,15.5,.85),(5.8,16.6,.95),(10.2,16.5,.9),(13.8,11.8,.85),(14.8,8.6,.75),(14.4,-7.6,.7),(-15.2,-3.4,.7),(-15.0,3.4,.7)): put_tree(fr,x,y,z1(x,y)-.1,sc,g.uniform(0,6))
n=30000; tx=np.array([[a,b] for t,a,b,c in TR if t!='dead']); q=tx[g.integers(0,len(tx),n)]; x=q[:,0]+g.normal(0,1.6,n); y=q[:,1]+g.normal(0,1.6,n); z=np.maximum(hf(x,y),-.52)+.02; pal=np.array([[.42,.17,.03],[.5,.3,.05],[.3,.08,.02],[.45,.33,.08]]); v,f,c=leaf_cards(np.c_[x,y,z],g.uniform(.04,.085,n),pal[g.integers(0,4,n)]*g.uniform(.5,1.1,(n,1)),g,up=2.5); v[:,2]=np.repeat(z,4)+(v[:,2]-np.repeat(z,4))*.25; mb=MB(); mb.add(v,f,c); mb.obj('litter',M['leaf'],False)
# people
WALK={'spine03':(6,0,-6),'neck01':(-4,0,4),'upperleg01.L':(-26,0,3),'lowerleg01.L':(14,0,0),'upperleg01.R':(20,0,-3),'lowerleg01.R':(22,0,0)}
sp=V(1.1,-.75,z1(1.1,-.75)); P=posed(SAVA,WALK,{'R':((-.30,-.30,1.10),(-.8,.6,-.3)),'L':((.26,-.12,.86),(.8,.5,0))},{'R':(.06,-.10,1.)})
S=sava_full(P,sp,math.radians(48),key='vs',wind=(-1,.2,0,150,3),hair=5000,detail=False,scale_hair=1.8); a=fist(S,'R'); spear(a,S.R@V(.06,-.10,1.),1.05,.85,mat_hair((.22,.03,.02),.5,'redhair'))
def villager(shape,pose,loc,yaw,cols,key,dress=True,kerchief=None,hood=False,old=False,apron=True):
    C=[mat_cloth(key+str(i),c,scale=6,weave=600) for i,c in enumerate(cols)]; H=Human(shape,pose,loc,yaw,skin=dict(tone=(.52,.34,.25),dirt=.25),shod=True,face_detail=False); lea=mat_cloth(key+'l',(.09,.05,.03),rough=.6); boots(H,lea,.4 if dress else .62)
    if not dress: trousers(H,C[1])
    _,sh=shirt(H,C[0],infl=.013,key=key+'shirt',frames=14); _,sk=skirt(H,C[1] if dress else C[0],.88 if dress else .34,key+'skirt',flare=.14,frames=16); belt(H,lea,brass(),[sh,sk],w=.035)
    if kerchief is not None:
        v,F=[],[]; q=[[p[0] for p in f] for f in H.body]; c=np.array([H.v[f].mean(0) for f in q]); d=c-H.mid; f_,u=d@H.fw,d@H.up; k=((u>.045)|((f_<-.045)&(u>-.11)))&(u>-.12); q=[f for f,e in zip(q,k) if e]; ix,inv=np.unique(np.concatenate(q),return_inverse=True); n=0
        for f in q: F.append(inv[n:n+len(f)].tolist()); n+=len(f)
        v=H.v[ix].copy(); v=v+normals(v,F)*(.016+.004*noise3(v*30)[:,:1]); cloth_obj('ker',v,F,mat_cloth(key+'k',kerchief,scale=9),.004)
    else: t0=H.mid-H.fw*.178-H.up*.062; swept(H,mat_hair(name=key+'h',melanin=(.8,.4)),3500,r=.0002,loose=0,tail=[t0,t0-H.up*.05-H.fw*.01,t0-H.up*.09])
    return H
F1=mixf(1.); O1={'caucasian-female-old':1,'universal-female-old-averagemuscle-maxweight':.7,'universal-female-old-averagemuscle-averageweight':.3}; M1={'caucasian-male-old':.6,'caucasian-male-young':.4,'universal-male-old-averagemuscle-averageweight':1}
ST={'upperleg01.L':(-4,0,3),'upperleg01.R':(4,0,-3),'neck01':(6,0,0)}
oy=(-4.1,-.95); villager(O1,posed(O1,{**ST,'spine03':(16,0,0)},{'R':((-.12,-.24,.98),(-.8,.5,-.2)),'L':((.12,-.24,.96),(.8,.5,-.2))}),(*oy,z1(*oy)),math.radians(62),[(.10,.085,.075),(.055,.05,.055)],'o1',kerchief=(.36,.31,.24))
my=(-9.0,2.0-3.1); villager(M1,posed(M1,{**ST,'spine03':(18,0,-10)},{'R':((-.10,-.50,1.0),(-.8,.5,-.2)),'L':((.14,-.46,1.12),(.8,.5,-.2))}),(*my,z1(*my)),math.radians(-20),[(.30,.26,.19),(.07,.06,.055)],'m1',dress=False)
wy=(5.0,1.15); wz=.35; villager(F1,posed(F1,WALK,{'R':((-.34,-.05,.80),(-.8,.5,-.2)),'L':((.36,-.02,.80),(.8,.5,-.2))}),(6.4,1.25,.30),math.radians(-72),[(.40,.35,.27),(.17,.05,.04)],'w1',kerchief=(.20,.045,.03))
# evening light
world((.24,.35,.56),.72); sun(-62,17,(1,.56,.27),4.6,1.6); sun(120,55,(.6,.72,1),.5,12)
for p in LP: point(p,(1,.42,.12),20,.12)
for x,y,w,d,h,rh,rz in H_: q=rotm('z',rz)@V(0,-d/2-.9,1.3)+V(x,y,z1(x,y)); point(tuple(q),(1,.42,.12),20,.35)
cam=ortho(1.3,1.3,WD,1920,864,PITCH,60); kit.save_passes()
from bpy_extras.object_utils import world_to_camera_view as wc; bpy.context.view_layer.update(); pj=lambda p:[float(q) for q in wc(s,cam,Vector(p))]
json.dump(dict(chim=[pj(V(x+.6,y+.6,z1(x,y)+h+rh+.3)) for x,y,w,d,h,rh,rz in H_],faces=[[*pj(S.mid),.13/WD]],lamps=[pj(p) for p in LP],sava=pj(sp+V(0,0,.9)),wins=[pj(rotm('z',h[6])@V(0,-h[3]/2,1.3)+V(h[0],h[1],z1(h[0],h[1]))) for h in H_]),open('out/village.json','w')); render('out/village.exr',SPP,int(Q*100),bounces=3)
