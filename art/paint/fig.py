"""Full figures: arm and hand posing, boots, belts, weapons, beards, antlers."""
from wear import *
import human
def align(a,b):
    a=a/np.linalg.norm(a); b=b/np.linalg.norm(b); v=np.cross(a,b); c=a@b
    if c<-.9999: return -np.eye(3)
    K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
def axang(ax,deg):
    ax=ax/np.linalg.norm(ax); a=math.radians(deg); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+math.sin(a)*K+(1-math.cos(a))*K@K
human.euler=(lambda f:lambda r:r if isinstance(r,np.ndarray) and r.shape==(3,3) else f(r))(human.euler)
def posed(shape,base,arms={},grip={},curl=(70,85,50)):
    """arms: side -> (wrist target, elbow pole); grip: side -> direction the closed fist points a shaft. Targets are metres from the ground under the body, facing -Y, +X is the character's left."""
    v=morph(shape); g0=v[:13380,2].min(); P=dict(base)
    for s,(tg,pole) in arms.items():
        sk=Skel(v,P); par=sk.M[RIG['upperarm01.'+s]['parent']]; Rp=par[:3,:3]; S=sk.at('upperarm01.'+s); E0,W0=(sk.at(b+s) for b in('lowerarm01.','wrist.')); l1=np.linalg.norm(E0-S); l2=np.linalg.norm(W0-E0); T=np.asarray(tg,float)+V(0,0,g0); d=T-S; L=min(np.linalg.norm(d),(l1+l2)*.995); u=d/np.linalg.norm(d); W=S+u*L
        c=(l1*l1+L*L-l2*l2)/(2*l1*L); pl=np.asarray(pole,float); n=pl-u*(pl@u); n/=np.linalg.norm(n); E=S+u*l1*c+n*l1*math.sqrt(max(0,1-c*c)); A1=align(E0-S,E-S); Rt=A1@Rp; P['upperarm01.'+s]=Rp.T@A1@Rp@(np.eye(3)); w1=A1@(W0-E0); A2=align(w1,W-E); P['lowerarm01.'+s]=Rt.T@A2@Rt
    for s,ax in grip.items():
        sk=Skel(v,P); f=lambda b:sk.at(b+'.'+s); wr,ix,pk=f('wrist'),f('finger2-1'),f('finger5-1'); a=np.asarray(ax,float); a/=np.linalg.norm(a); k=ix-pk; hand=(ix+pk)/2-wr; R1=sk.M['wrist.'+s][:3,:3]
        A=align(k,a); P['wrist.'+s]=R1.T@A@R1
        sk=Skel(v,P); r=lambda b:sk.head[b+'.'+s]; pn=np.cross(r('finger2-1')-r('wrist'),r('finger5-1')-r('wrist'))*(1 if s=='L' else -1); pn/=np.linalg.norm(pn)
        # the palm side is the one the thumb leans to
        if pn@(r('finger1-3')-r('finger1-1')+.6*(r('finger1-1')-(r('finger2-1')+r('finger5-1'))/2))<0: pn=-pn
        for i in(2,3,4,5):
            dr=r('finger%d-2'%i)-r('finger%d-1'%i); x=np.cross(dr,pn)
            for j,c in enumerate(curl): P['finger%d-%d.%s'%(i,j+1,s)]=axang(x,c)
        dr=r('finger1-3')-r('finger1-2'); P['finger1-2.'+s]=axang(np.cross(dr,pn+.5*(r('finger4-1')-r('finger2-1'))/np.linalg.norm(r('finger4-1')-r('finger2-1'))),42); P['finger1-3.'+s]=axang(np.cross(dr,pn),35)
    return P
def fist(H,s): return (J(H,'finger2-2.'+s)+J(H,'finger5-2.'+s)+J(H,'finger2-3.'+s)+J(H,'finger5-3.'+s)+J(H,'finger3-1.'+s)+J(H,'finger4-1.'+s))/6
def mesh(name,parts,mat,smooth=True):
    b=MB(); [b.add(v,f,c) for (v,f),c in parts]; return b.obj(name,mat,smooth)
def solid(name,c,rough=.5,metal=0,bump=.5,scale=30,emit=0):
    return mat_col(name,rough,bump,scale,.35,8,.5,metal,emit)
def frame(d,up=V(0,0,1)): d=d/np.linalg.norm(d); n=np.cross(d,up); n/=np.linalg.norm(n); return d,n,np.cross(n,d)
def ringed(P,rx,ry,up,n=20):
    P=np.asarray(P,float); T=np.gradient(P,axis=0); a=np.linspace(0,2*np.pi,n,endpoint=False); out=[]
    for p,t,x,y in zip(P,T,rx,ry): d,s,w=frame(t,up); out.append(p+np.cos(a)[:,None]*s*x+np.sin(a)[:,None]*w*y)
    return loft(out)
def boots(H,mat,top=.62,k=1.):
    W=[]
    for s in 'LR':
        kn,an,to=J(H,'lowerleg01.'+s),J(H,'foot.'+s),J(H,'toe2-1.'+s); fw=to-an; fw/=np.linalg.norm(fw); t=np.linspace(0,1,9); P=[an+(kn-an)*top*(1-q)+fw*(.004+.012*math.sin(q*3)) for q in t]; r=np.interp(t,[0,.35,.8,1],[.070,.068,.050,.050])*k; r=r*(1+.05*np.sin(t*23)); W.append((ringed(P,r,r*1.06,fw),(1,1,1))); W.append((ringed([P[0]+(kn-an)*.012,P[0]-(kn-an)*.03,P[0]-(kn-an)*.07],[.076*k,.082*k,.071*k],[.08*k,.086*k,.074*k],fw),(.7,.7,.7)))
        q=np.linspace(0,1,10); S=[an-fw*.055+fw*.205*u*k+V(0,0,.004-.034*math.sin(min(1,u*1.6)*1.57)) for u in q]; W.append((ringed(S,np.interp(q,[0,.12,.4,.75,.93,1],[.012,.038,.040,.050,.036,.008])*k,np.interp(q,[0,.12,.35,.75,.93,1],[.016,.052,.056,.034,.024,.008])*k,V(0,0,1)),(1,1,1)))
        L=[V(p[0],p[1],an[2]-.066*k) for p in S]; W.append((ringed(L,np.interp(q,[0,.1,.4,.75,.93,1],[.014,.041,.040,.053,.038,.01])*k,np.full(10,.011),V(0,0,1)),(.35,.35,.35)))
    return mesh('boots',W,mat)
def trousers(H,mat,infl=.010):
    hz=rj(H,'upperleg01.L')[2]; v,F,r=cut(H,'tights',lambda c:(c[:,2]<hz+.12)&(c[:,2]>rj(H,'lowerleg01.L')[2]-.20)&(np.abs(c[:,0])<.24)); v=v+normals(v,F)*(infl+.004*noise3(r*14)[:,0])[:,None]; return cloth_obj('trousers',v,F,mat,.002,1)
def skirt(H,mat,length=.42,key='skirt',infl=.008,wave=.10,extra=(),flare=0.,wind=None,ragged=0,**k):
    top=rj(H,'spine04')[2]-.02; hz=rj(H,'upperleg01.L')[2]; v,F,r=cut(H,'skirt',lambda c:(c[:,2]>hz-length)&(c[:,2]<top+.2)); d=np.clip((top-r[:,2])/.4,0,1.6); a=np.arctan2(r[:,1],r[:,0]); c=J(H,'spine04'); o=v-V(c[0],c[1],0); o[:,2]=0; v=v+normals(v,F)*infl*1.0+o*(d*(flare+wave*np.sin(a*11)))[:,None]; pin=np.where(r[:,2]>r[:,2].max()-.03)[0]
    if ragged: v[:,2]+=np.where(r[:,2]<r[:,2].min()+.03,ragged*np.abs(np.sin(a*23)),0)
    v,F=simulate(key,v,F,H,pin=pin,extra=extra,wind=wind,**{**dict(shrink=-.05,mass=.35,stiff=12,bend=.8,frames=20,sub=1),**k}); return cloth_obj(key,v,F,mat,.004),(v,F)
def belt(H,mat,brass,over,z=0.,w=.05):
    c=J(H,'spine04')+V(0,0,z); a=np.linspace(0,2*np.pi,40); f=H.R@V(0,-1,0); sd=H.R@V(1,0,0); bv=[H.bv]+[BVHTree.FromPolygons(v.tolist(),F) for v,F in over]; R_=[]
    for q in a[:-1]:
        d=math.cos(q)*f+math.sin(q)*sd; best=.1
        for b in bv:
            h=b.ray_cast(Vector(c+d*.5),Vector(-d),.5)
            if h[0]: best=max(best,(np.array(h[0])-c)@d)
        R_.append(best)
    R_=np.array(R_); R_=np.minimum(R_,np.median(R_)*1.25); R_=(np.roll(R_,1)+2*R_+np.roll(R_,-1))/4; D_=np.cos(a[:-1])[:,None]*f+np.sin(a[:-1])[:,None]*sd; v,f_=loft([c+D_*(R_+e)[:,None]+V(0,0,y) for e,y in((.002,-w/2),(.010,-w/2),(.012,0),(.010,w/2),(.002,w/2))]); cloth_obj('belt',v,f_.tolist(),mat,0,0)
    q=c+f*(R_[0]+.016); B=[]
    for s,t in(((-1,-1),(1,-1)),((1,-1),(1,1)),((1,1),(-1,1)),((-1,1),(-1,-1))): B.append((tube([q+sd*s[0]*.028+V(0,0,s[1]*.03),q+sd*t[0]*.028+V(0,0,t[1]*.03)],.0055,6),(1,1,1)))
    mesh('buckle',B,brass)
def brass(): m=mat_cloth('brass',(.55,.36,.14),(.22,.13,.05),rough=.35,weave=300,sheen=0,bump=.3,scale=30,metal=1); return m
def steel(): return mat_cloth('steel',(.46,.45,.43),(.20,.17,.15),rough=.32,weave=260,sheen=0,bump=.25,scale=22,metal=1)
def wood(c=(.17,.095,.05)): return mat_cloth('shaft',c,rough=.6,weave=160,sheen=0,bump=.5,scale=16)
def blade(p,d,n,pts,th):
    o=np.cross(d,n); P=np.array([p+d*a+n*b for a,b in pts]); c=np.array([p+d*a for a,b in pts]); m=len(P); v=np.r_[P,c+o*th*np.clip(np.abs(np.array([b for a,b in pts]))*18,0,1)[:,None],c-o*th*np.clip(np.abs(np.array([b for a,b in pts]))*18,0,1)[:,None]]; i=np.arange(m); j=(i+1)%m; return v,np.r_[np.c_[i,j,j+m],np.c_[i,j+m,i+m],np.c_[j,i,i+2*m],np.c_[j,i+2*m,j+2*m]]
def spear(p,d,back=.75,fwd=1.15,red=None,face=V(0,0,1)):
    d,n,w=frame(d,face); mesh('shaft',[(tube([p-d*back,p,p+d*fwd],[.014,.0155,.0135],10),(1,1,1))],wood()); q=p+d*fwd; mesh('head',[(blade(q,d,n,[(-.02,.012),(.05,.018),(.10,.040),(.16,.036),(.36,0),(.16,-.036),(.10,-.040),(.05,-.018),(-.02,-.012)],.010),(1,1,1)),(tube([q-d*.10,q+d*.03],[.019,.017],10),(1,1,1)),(tube([p-d*back,p-d*(back+.06)],[.017,.006],8),(1,1,1))],steel(),False)
    if red is not None:
        g=R(4); P=[]
        for i in range(500): a=g.uniform(0,6.28); o=(math.cos(a)*n+math.sin(a)*w); L=g.uniform(.07,.14); r=q-d*.10; P.append([r+o*.018,r+o*.034-V(0,0,L*.3),r+o*.036-V(0,0,L*.8),r+o*.03-V(0,0,L)])
        strands('tassel',bez(np.array(P),8),.0006,red)
def axe(p,d,edge,back=.35,fwd=.50):
    d=d/np.linalg.norm(d); n=np.asarray(edge,float); n=n-d*(n@d); n/=np.linalg.norm(n); mesh('haft',[(tube([p-d*back,p,p+d*fwd],[.018,.017,.016],10),(1,1,1)),(tube([p-d*(back-.02),p-d*(back+.03)],[.023,.02],10),(.8,.8,.8))],wood((.11,.06,.035))); q=p+d*(fwd-.07)
    mesh('axehead',[(blade(q,d,n,[(-.045,-.035),(-.035,.03),(-.10,.12),(-.20,.185),(-.09,.225),(.04,.215),(.12,.175),(.065,.10),(.045,.03),(.05,-.035)],.016),(1,1,1))],steel(),False)
def antler(root,out,up,back,L,r,g,mat,lv=2,wob=.10):
    """One antler as a list of tapering tubes."""
    W=[]
    def beam(p,d,L,r,lv,k):
        pts=[p]; ds=[]; d=d/np.linalg.norm(d); n=14
        for i in range(n): u=i/n; d=d+(up*.16*(1 if k else 1.25)-out*(.10*u if k==0 else .03)+(-back)*(.07*u if k==0 else .0))+g.normal(0,wob*.45,3); d/=np.linalg.norm(d); pts.append(pts[-1]+d*L/n); ds.append(d)
        P=np.array(pts); t=np.linspace(0,1,n+1); rr=r*(1-t*.80)*(1+.10*np.sin(t*40+r*999)*(1-t)); rr[-1]*=.15
        if k==0: rr[:2]*=(1.5,1.2)
        v,f=tube(P,rr,14); v=v+noise3(v*38)*r*.16; W.append(((v,f),(1,1,1)))
        if lv:
            for u in((.06,.30,.52,.72,.86) if k==0 else (.5,)):
                i=int(u*n); e=-back*(1.05 if u<.2 else .75)*(1 if k==0 else .3)+up*(.35 if u<.2 else .85)+out*g.uniform(.05,.35); beam(P[i],e+ds[i]*.25,L*g.uniform(.30,.42)*(1-.35*u),rr[i]*.68,lv-1 if u>.4 else 0,k+1)
    beam(root,out*1.5+up*.40+back*.70,L,r,lv,0); return W
def horned(H,mat,L=.62,r=.021,seed=3,spread=.050,lv=2):
    g=R(seed); W=[]
    for sd in(-1,1):
        p=H.mid+H.up*.095-H.fw*.045+H.side*sd*spread; h=H.bv.ray_cast(Vector(p+H.up*.15),Vector(-H.up),.3); p=np.array(h[0])-H.up*.008 if h[0] else p; W+=antler(p,H.side*sd,H.up,-H.fw,L,r,g,mat,lv)
    return mesh('antlers',W,mat)
def bone(c=(.42,.31,.19),dark=(.12,.07,.04)): return mat_cloth('bone',c,dark,rough=.45,weave=120,sheen=0,bump=.8,scale=14)
def beard(H,mat,n=9000,L=.062,seed=8,r=.00016):
    g=R(seed); T=np.array([[H.v[q[a][0]] for a in t] for q in H.body for t in((0,1,2),(0,2,3)) if abs(H.v[q[0][0],2]-H.mid[2]+.08)<.075]); c=T.mean(1)-H.mid; u=c@H.up; f=c@H.fw; x=np.abs(c@H.side); nn=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); A=np.linalg.norm(nn,axis=1); nn=nn/A[:,None]
    mouth=((x/.030)**2+((u+.0665)/.0135)**2)<1; cheek=u<np.interp(x,[0,.015,.03,.05,.07],[-.047,-.049,-.060,-.058,-.030]); ok=cheek&(u>-.150)&(f>-.088)&~mouth&~((x<.007)&(u>-.052))&(nn@(-H.up)<.93)&~((u<-.125)&(f<-.02)); T,nn,A,u,f=T[ok],nn[ok],A[ok],u[ok],f[ok]; i=g.choice(len(T),n,p=A/A.sum()); a,b=g.random((2,n)); k=a+b>1; a[k],b[k]=1-a[k],1-b[k]; p=T[i,0]+a[:,None]*(T[i,1]-T[i,0])+b[:,None]*(T[i,2]-T[i,0]); N=nn[i]
    ln=L*g.uniform(.5,1.1,n)*np.clip(.35+(-.045-u[i])/.055,.25,1.); cl=g.normal(0,1,(160,3))[(p[:,0]*900).astype(int)%160]; d=-H.up*1.0+N*.55+H.fw*.12+cl*.10; q=p-H.mid; d-=H.side*(q@H.side)[:,None]*6
    return strands('beard',bez(np.stack([p,p+(N*.6+d*.4)*ln[:,None]*.3,p+d*ln[:,None]*.7,p+(d-N*.5)*ln[:,None]],1),8),r,mat)
