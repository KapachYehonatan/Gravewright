from base import *
s=reset(); g=R(11); B=Bag(); W,Hh=31.,14
def river(x): return 9.2+.9*math.sin(x*.0)+0
def rd(x,y):  # distance to road polyline
    P=[(-17,-3.2),(-9,-2.2),(-3.5,-1.6),(1.5,-2.6),(6.5,-1.2),(11.2,-.6),(18,1.8)]; Q=[(-3.5,-1.6),(-2.6,2.4),(.8,6),(1.2,13)]
    d=np.full(np.shape(x),99.)
    for PL in(P,Q):
        for (a,b),(c,e) in zip(PL,PL[1:]):
            t=np.clip(((x-a)*(c-a)+(y-b)*(e-b))/((c-a)**2+(e-b)**2),0,1); d=np.minimum(d,np.hypot(x-a-t*(c-a),y-b-t*(e-b)))
    return d
def rv(x,y): return np.abs(x-(9.6+1.1*np.sin(y*.33)+y*.12))
def hf(x,y):
    x=np.asarray(x,float); y=np.asarray(y,float); h=fbm(x*.16,y*.16,3)*1.3
    st=np.clip((y-4.5-1.2*np.sin(x*.5))/1.0,0,1); st=st*st*(3-2*st); h=h+st*1.5*np.clip((-x-1)/2,0,1)
    k=np.clip((rd(x,y)-.7)/1.8,0,1); h=h*k+.0
    r=rv(x,y); h=h*np.clip((r-1.6)/2,0,1)-1.1*np.clip((1.95-r)/.7,0,1); return h
n=420; X,Y=np.meshgrid(np.linspace(-19,19,n),np.linspace(-13,17,int(n*.8))); Z=hf(X,Y); v,f=strip(np.stack([X,Y,Z],-1))
r=rd(X,Y)+fbm(X*.9,Y*.9,3)*.45; road=np.clip((1.0-r)/.25,0,1); col=np.stack([road,np.clip(rv(X,Y)/4,0,1),fbm(X*.35,Y*.35,3)*.5+.5],-1).reshape(-1,3)
B['ground'].add(v,f[:,::-1] if 0 else f,col); B['water'].add(*box((9,2,-.55),(12,34,.02)),(0,0,0))
h1=lambda x,y:float(hf(np.array(x),np.array(y)))
izba(B,g,-7.2,1.6,h1(-7.2,1.6),5.2,4.2,rz=.18); izba(B,g,4.3,2.2,h1(4.3,2.2),4.2,3.6,2.2,2.9,rz=-.22); izba(B,g,-12.6,-6.4,h1(-12.6,-6.4),4.4,3.8,2.2,3.0,rz=.3)
chapel(B,g,-3.9,8.0,h1(-3.9,8.0),.82,rz=.2)
# bridge
for i in range(16): x=7.0+i*.36; z=.12+.42*math.sin((i+.5)/16*math.pi); B['prop'].add(*box((x,-1.0+(x-9.6)*.13,z),(.33,2.1,.12),jit=.02,rng=g),np.array([.5,.36,.22])*g.uniform(.8,1.15))
for sy in(-1,1):
    P=[[7+i*.72,-1.0+(7+i*.72-9.6)*.13+sy*1.05,.95+.42*math.sin(i/8*math.pi)] for i in range(9)]; B['trim'].add(*tube(P,.06,6),(.85,.8,.66))
    for p in P[::2]: B['trim'].add(*tube([[p[0],p[1],p[2]-.95],[p[0],p[1],p[2]+.1]],.07,6),(.85,.8,.66))
for x,y in((-1.0,-5.2),(1.1,-5.9),(2.9,-5.0),(4.6,-5.8)): grave(B,g,x,y,h1(x,y),1.0)
idol(B,g,-1.4,1.5,h1(-1.4,1.5)); idol(B,g,12.8,3.4,h1(12.8,3.4),1.8)
fence2(B,g,(-1.9,-4.2),(5.6,-4.4),h1); fence2(B,g,(-11.2,-1.1),(-9.9,3.4),h1); fence2(B,g,(1.5,.2),(1.7,3.8),h1)
L=[lamp(B,g,x,y,h1(x,y)) for x,y in((-4.8,-.2),(2.5,-1.3),(6.4,-2.9),(-10.4,-3.9))]
T=[(-15,3,7,'A'),(-12.2,6.2,8,'A'),(-9.2,8.4,7,'B'),(-15.5,-1.5,6,'A'),(-.6,10.5,7,'A'),(4.2,7.6,7.5,'A'),(6.6,9.6,8,'B'),(7.4,5.2,5.5,'w'),(14.2,6.6,8,'A'),(12.6,-4.6,6.5,'w'),(15.2,-1.8,6.5,'A'),(14.5,-7.4,6.5,'A'),(7.2,-7.6,6,'w'),(-6.8,-6.6,5.6,'w'),(-8.6,-8.4,6,'A'),(-16,-9,6.5,'f'),(-13.8,10.5,8.5,'f'),(-6.8,11.5,8,'f'),(2.2,11.8,8.5,'f'),(11.8,11,9,'f'),(16.5,10.5,8,'f'),(16.8,2.4,7.5,'f'),(1.0,-9.2,5,'w'),(12.4,-9.3,6,'f'),(-4,-9.6,5.6,'f'),(9.0,13.0,8,'A')]
for x,y,h,k in T:
    z=h1(x,y)
    if k=='f': fir(B,g,x,y,z,h)
    else: clump_tree(B,g,x,y,z,h*.8,'leafA',13,g.normal(0,.4),birch=k=='w')
for i in range(26):
    y=g.uniform(-11,14); sg=g.choice([-1,1]); x=9.6+1.1*math.sin(y*.33)+y*.12+sg*g.uniform(1.8,2.6)
    if abs(y+1)<2: continue
    v,f,_=rock(g,g.uniform(.25,.65)); B['rock'].add(v+[x,y,h1(x,y)],f,(g.random(),.5,.5))
P=g.uniform([-17,-11],[17,13],(900,2)); P=P[(rd(P[:,0],P[:,1])>1.25)&(rv(P[:,0],P[:,1])>2.3)&(fbm(P[:,0]*.4,P[:,1]*.4,3)>-.02)][:330]; plants(B,g,[(a,b,h1(a,b)) for a,b in P])
B.flush()
STY['sava']['s']=1.35
build('sava',dict(BASE,fr=(.24,0),fl=(-.28,.05),lean=.1,hand=(.34,-.2,1.1),wa=1.35,sway=.2,ph=1),CM(),math.radians(-30),(.2,-2.2,h1(.2,-2.2)))
world((1,1,1),.55); sun(140,42,(1,1,1),3.2,3); c=STY['sava']['s']=1.3; ortho(0,1.5,W,2880,1296,44,60)
go('out/explore.exr',int(sys.argv[2]) if len(sys.argv)>2 else 40,int(sys.argv[1]) if len(sys.argv)>1 else 100)
