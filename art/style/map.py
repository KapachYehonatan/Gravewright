from base import *
s=reset(); g=R(3); B=Bag()
def coast(x,y): return 1-np.maximum(np.abs(x)/14.6,np.abs(y+.2)/8.6)**1.0+fbm(x*.22+5,y*.22,4)*.42
def riv(x): return -1.4+1.5*np.sin(x*.42+.6)-.04*x
def hf(x,y):
    x=np.asarray(x,float); y=np.asarray(y,float); c=coast(x,y); h=np.clip(c*5,-.6,.32)+fbm(x*.5,y*.5,3)*.12*(c>0)
    d=np.abs(y-riv(x)); h=h-.55*np.clip((.34-d)/.16,0,1)*(x<12)
    for a,b,r in((7.4,-5.0,.55),(8.6,-4.3,.45),(9.7,-5.4,.6),(6.4,-4.2,.35),(8.2,-6.1,.45)): h=h-.6*np.clip((r-np.hypot(x-a,y-b))/.15,0,1)
    return h
h1=lambda x,y:float(hf(x,y))
RD=[[(-10,-4.6),(-6.6,-3.8),(-2.2,-3.6),(1.6,-2.6),(3.6,.2)],[(1.6,-2.6),(6.8,-3.2),(9.6,-3.4)],[(-6.6,-3.8),(-7.4,.4),(-8.6,2.6)],[(3.6,.2),(2.0,2.8),(-1.5,3.2)],[(3.6,.2),(7.6,2.0),(9.2,4.2)]]
def rd(x,y):
    d=np.full(np.shape(x),99.)
    for PL in RD:
        for (a,b),(c,e) in zip(PL,PL[1:]):
            t=np.clip(((x-a)*(c-a)+(y-b)*(e-b))/((c-a)**2+(e-b)**2),0,1); w=.25*np.sin(t*np.pi); d=np.minimum(d,np.hypot(x-a-t*(c-a),y-b-t*(e-b)-w))
    return d
n=560; X,Y=np.meshgrid(np.linspace(-18,18,n),np.linspace(-12,13,int(n*.7))); Z=hf(X,Y); v,f=strip(np.stack([X,Y,Z],-1)); r=rd(X,Y)
B['ground'].add(v,f,np.stack([np.clip((.13-r)/.04,0,1),np.clip(coast(X,Y),0,1),fbm(X*.35,Y*.35,3)*.5+.5],-1).reshape(-1,3)); B['water'].add(*box((0,0,-.12),(60,40,.02)),(0,0,0))
def peak(x,y,h,snow=.6):
    k=16; a=np.linspace(0,2*np.pi,k,endpoint=False); q=g.uniform(.75,1.2,k); rows=[]; z0=h1(x,y)-.1; ox=0; m=6
    for i in range(m):
        t=i/m; r0=h*.62*(1-t)**.9; ox+=g.normal(0,.05)*h
        rows+= [np.c_[x+ox+np.cos(a)*r0*q,y+np.sin(a)*r0*q*.8,np.full(k,z0+h*t)],np.c_[x+ox+np.cos(a)*r0*q*.93,y+np.sin(a)*r0*q*.75,np.full(k,z0+h*(t+.8/m))]]
    rows.append(np.c_[x+ox+np.cos(a)*.01,y+np.sin(a)*.01,np.full(k,z0+h*1.04)]); v,f=loft(rows); B['rock'].add(v,f,np.c_[np.full(len(v),g.random()),(v[:,2]-z0)/h,np.full(len(v),snow)])
for i,x in enumerate(np.linspace(-12.6,12.8,17)): peak(x+g.normal(0,.2),5.0+g.normal(0,.35)+.5*math.sin(x*.5),g.uniform(1.5,2.5))
for x,y,h in((10.2,3.4,1.5),(11.6,2.2,1.3),(12.2,4.0,1.7),(-12,.8,1.2),(-12.8,-1.0,1.0)): peak(x,y,h)
def wood(cx,cy,rx,ry,n,h,k):
    P=sorted([(g.normal(cx,rx),g.normal(cy,ry)) for _ in range(n)],key=lambda p:-p[1])
    for x,y in P:
        z=h1(x,y)
        if z<.05 or rd(np.array(x),np.array(y))<.3: continue
        (fir(B,g,x,y,z,h*1.2*g.uniform(.8,1.2)) if k=='f' else clump_tree(B,g,x,y,z,h*1.45*g.uniform(.8,1.2),'leafA',4))
wood(-8.6,-5.6,2.0,.7,22,1.05,'A'); wood(-4.0,-5.2,1.4,.6,18,1.0,'A'); wood(-9.5,-2.6,1.0,.5,12,1.0,'A')
wood(-10,2.9,1.0,.5,12,1.0,'A'); wood(-5.0,1.6,.9,.5,12,1.0,'f'); wood(-3,6.9,5,.5,46,1.15,'f'); wood(7,6.9,3,.5,26,1.15,'f'); wood(10.6,-3.6,.8,.5,8,.9,'f'); wood(.3,.9,.9,.4,8,.9,'f')
for x,y,q,rz in((-6.9,-4.9,.24,.2),(-6.0,-4.7,.22,-.2),(-7.0,-3.2,.22,.1),(8.0,-3.6,.2,.2),(9.2,-4.1,.2,-.2),(7.2,-5.4,.2,.1)):
    b=Bag(); izba(b,g,0,0,0,rz=rz); 
    for k,mb in b.b.items():
        for v,f,c in zip(mb.v,mb.f,mb.c): B[k].add(v*q+[x,y,h1(x,y)],f-f.min(),c)
def tower(x,y,r,h,roof=True,broken=False):
    z=h1(x,y); a=np.linspace(0,2*np.pi,10,endpoint=False); top=z+h+ (g.uniform(-.3,.1,10) if broken else 0); v,f=loft([np.c_[x+np.cos(a)*r,y+np.sin(a)*r,np.full(10,z-.1)],np.c_[x+np.cos(a)*r*.92,y+np.sin(a)*r*.92,np.full(10,z+h)+(top-z-h if broken else 0)]]); B['wall'].add(v,f,(.62,.52,.42))
    if roof: v,f=loft([np.c_[x+np.cos(a)*r*1.3,y+np.sin(a)*r*1.3,np.full(10,z+h)],np.c_[x+np.cos(a)*.01,y+np.sin(a)*.01,np.full(10,z+h+r*3.2)]]); B['roof'].add(v,f,(g.random(),.5,.5))
def hall(x,y,w,d,h): z=h1(x,y); B['wall'].add(*box((x,y,z+h/2),(w,d,h)),(.62,.52,.42)); v=np.array([[x-w*.58,y-d*.6,z+h],[x+w*.58,y-d*.6,z+h],[x+w*.58,y+d*.6,z+h],[x-w*.58,y+d*.6,z+h],[x-w*.4,y,z+h+d*.9],[x+w*.4,y,z+h+d*.9]]); B['roof'].add(v,np.array([[0,1,5],[0,5,4],[1,2,5],[2,3,4],[2,4,5],[3,0,4]]),(g.random(),.5,.5)); [B['glow'].add(*box((x+q*w*.28,y-d*.51,z+h*.55),(.07,.03,.13)),(1,.6,.2)) for q in(-1,0,1)]
hall(-8.8,3.3,1.5,.6,.6); tower(-9.7,3.2,.2,1.1); tower(-7.9,3.2,.2,1.1); hall(-7.2,1.2,.9,.45,.45); tower(-6.6,1.2,.15,.8)
for x,y,r,h in((2.4,-.3,.2,.8),(4.8,-.2,.2,.8),(3.0,.9,.18,.7),(4.4,.95,.18,.7),(3.6,.55,.24,1.25)): tower(x,y,r,h)
for x,y in((2.9,.1),(3.5,-.15),(4.2,.15),(3.1,-.75),(4.0,-.7),(4.5,-.95),(2.6,-1.1)): hall(x,y,.5,.3,.3)
for x,y in((8.6,2.6),(9.8,2.2),(7.6,3.3),(10.4,1.0)): tower(x,y,.22,.7,False,True)
for i in range(40): x=g.uniform(6.6,11); y=1.9+.5*math.sin(x)+g.choice([0,.9])+g.normal(0,.05); B['prop'].add(*tube([[x,y,h1(x,y)],[x+.06,y-.08,h1(x,y)+.3]],[.03,.005],4),(.3,.2,.13))
for i in range(7): a=i/7*6.28; x,y=1.6+math.cos(a)*.7,7.6+math.sin(a)*.35; B['rock'].add(*box((x,y,h1(x,y)+.3),(.14,.1,.7),jit=.02,rng=g),(.5,.2,0))
grave(B,g,-1.7,-4.1,h1(-1.7,-4.1),.5); idol(B,g,-1.5,3.6,h1(-1.5,3.6),.7)
B.flush(); world((1,1,1),.55); sun(140,42,(1,1,1),3.2,3); ortho(0,.4,31,2880,1296,52,60)
go('out/map.exr',int(sys.argv[2]) if len(sys.argv)>2 else 40,int(sys.argv[1]) if len(sys.argv)>1 else 100)
