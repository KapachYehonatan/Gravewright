from fig import *
import cast
from cast import SAVA,mixf
YOLD={'caucasian-male-old':.45,'caucasian-male-young':.55,'universal-male-young-maxmuscle-averageweight':.55,'universal-male-old-maxmuscle-averageweight':.45}
TUR={**YOLD,'head-square':.35,'chin-width-incr':.4,'nose-hump-incr':.6,'nose-scale-horiz-incr':.3,'eyebrows-trans-down':.6,'forehead-nubian-incr':.3,'*-cheek-bones-incr':.8,'*-eye-bag-incr':.6}
WIGHT={'caucasian-male-old':1,'universal-male-old-minmuscle-minweight':1.1,'head-fat-decr':1,'*-cheek-inner-decr':1,'*-cheek-volume-decr':1,'*-cheek-bones-incr':1,'nose-compression-compress':.7,'nose-scale-depth-decr':.6,'head-scale-vert-incr':.7,'mouth-scale-horiz-incr':.8,'chin-jaw-drop-incr':1,'*-eye-scale-incr':.4,'eyebrows-trans-forward':.5}
def cloth_set():
    return dict(tunic=mat_cloth('tunic',(.115,.078,.048),(.06,.04,.026),scale=6,weave=700,bump=.6,sheen=.4),wool=mat_cloth('wool',(.035,.075,.085),(.018,.035,.045),scale=4,weave=500,bump=.6,sheen=.5),red=mat_cloth('madder',(.24,.045,.026),(.12,.020,.014),scale=8,weave=420,bump=.9,sheen=.6),lea=mat_cloth('leather',(.16,.07,.032),(.05,.022,.012),rough=.5,weave=240,sheen=0,bump=.5,scale=9),dark=mat_cloth('darkwool',(.050,.044,.042),(.026,.022,.022),scale=5,weave=500,bump=.6,sheen=.4),linen=mat_cloth('linen',(.42,.36,.27),(.24,.19,.13),scale=7,weave=800))
def sava_full(pose,loc,yaw,gaze=None,key='svf',L=1.15,wind=None,hair=9000,weapon=None,detail=True,cape=True,scale_hair=1.):
    M=cloth_set(); H=Human(SAVA,pose,loc,yaw,gaze=gaze,iris=(.30,.20,.08),shod=True,brow=(.016,.008,.005),skin=dict(tone=(.56,.36,.26),cheek=.38,nose=.45,dirt=.22),face_detail=detail)
    trousers(H,M['dark']); boots(H,M['lea']); _,sh=shirt(H,M['tunic'],infl=.009,shrink=-.13,key=key+'shirt',sub=1,frames=18); _,sk=skirt(H,M['tunic'],.36,key+'skirt',flare=.10); belt(H,M['lea'],brass(),[sh,sk]); _,sc=scarf(H,M['red'],key=key+'scarf',extra=[sh]); X=[sh,sc]
    if cape: _,ck=cloak(H,M['wool'],L,extra=[sh,sk,sc],wind=wind,key=key+'cloak',open_=44); fur(H,mat_hair((.045,.028,.018),.6,'fur'),n=9000,r=.00026,extra=[ck,sc]); X.append(ck)
    t0=H.mid-H.fw*.178-H.up*.062; sd=H.side; swept(H,mat_hair(name='savahair',melanin=(.62,.55)),hair,r=.00013*scale_hair,tail=[t0,t0-H.fw*.03-H.up*.03,t0-H.fw*.035-H.up*.09+sd*.02,t0-H.fw*.03-H.up*.17+sd*.03,t0-H.fw*.02-H.up*.24+sd*.03]); H.M=M; return H
def tur_full(pose,loc,yaw,gaze=None,key='tur',wind=None,detail=True):
    M=cloth_set(); H=Human(TUR,pose,loc,yaw,gaze=gaze,iris=(.10,.12,.12),shod=True,brow=(.030,.024,.020),skin=dict(tone=(.42,.27,.20),cheek=.40,nose=.5,dirt=.35,rough=.42),face_detail=detail)
    trousers(H,M['dark'],.014); boots(H,M['lea'],k=1.1); _,sh=shirt(H,M['dark'],infl=.014,shrink=-.12,key=key+'shirt',frames=18); _,sk=skirt(H,M['dark'],.34,key+'skirt',flare=.12); belt(H,M['lea'],brass(),[sh,sk],w=.075)
    hide=mat_cloth('hide',(.10,.062,.036),(.05,.03,.018),scale=6,weave=220,bump=.9,sheen=.6); _,ck=cloak(H,hide,.85,extra=[sh,sk],wind=wind,key=key+'cloak',open_=66); fur(H,mat_hair((.060,.040,.028),.6,'turfur'),n=16000,Lh=.060,R0=.105,drop=.085,r=.0003,open_=34,extra=[ck])
    hm=mat_hair(name='turhair',melanin=(.93,.35)); t0=H.mid-H.fw*.178-H.up*.07; swept(H,hm,8000,r=.00014,puff=1.6,tail=[t0,t0-H.fw*.02-H.up*.04,t0-H.up*.10-H.fw*.02,t0-H.up*.16-H.fw*.01]); beard(H,hm); horned(H,bone(),.50,.020); H.M=M; return H
def ragged(v,F,seed,edge,amt=.5):
    """Tear holes and tatters: drop faces where noise wins, more towards the hem."""
    c=np.array([v[f].mean(0) for f in F]); n=noise3(c*7+seed)[:,0]*.7+noise3(c*19+seed)[:,1]*.4; return [f for f,k in zip(F,n<amt-edge(c)) if k]
def ribbon(p,d,L,w,mat,g,sway=.06):
    t=np.linspace(0,1,16); a=g.uniform(0,6); s=V(math.cos(a),math.sin(a),0); P=p+np.outer(t*L,V(0,0,-1)+d*.25)+np.outer(np.sin(t*7+a)*sway*t,s); v,f=strip(np.stack([P-s[None]*w/2*np.cos(t*4+a)[:,None]-V(0,.004,0),P+s[None]*w/2*np.cos(t*4+a)[:,None]+V(0,.004,0)],1)); return cloth_obj('ribbon',v,f.tolist(),mat,.002,1)
def wight(pose,loc,yaw,gaze=None,key='wt',wind=None,scale=1.5,seed=5):
    """The Unburied: an old lord of Velmar, put in the ground with his antlers sawn off. They kept growing."""
    g=R(seed); arm=1.22; P=dict(pose)
    H=Human(WIGHT,P,loc,yaw,gaze=gaze,iris=(1.,.42,.06),glow=7,dead=True,scale=scale,brow=(.1,.1,.1),skin=dict(tone=(.29,.27,.225),flush=(.12,.055,.06),lips=(.10,.05,.05),cheek=.5,nose=.8,dirt=1.0,rough=.38),face_detail=False)
    lin=mat_cloth('shroud',(.20,.17,.125),(.065,.050,.037),scale=3,weave=420,bump=1.,wear=.4); red=mat_cloth('ribbon',(.30,.035,.022),(.14,.02,.014),scale=10,weave=500); earth=mat_cloth('earth',(.10,.07,.045),(.04,.028,.018),scale=6,weave=60,bump=1.,sheen=0)
    k=scale; _,(v,F)=skirt(H,lin,.62,key+'skirt',infl=.006,flare=.16,wave=.14,wind=wind); o=bpy.data.objects[-1] if 0 else None
    for ob in [q for q in bpy.data.objects if q.name.startswith(key+'skirt')]: bpy.data.objects.remove(ob)
    z0,z1=v[:,2].min(),v[:,2].max(); cloth_obj('sk',v,ragged(v,F,3,lambda c:np.clip((z0+.45*k*.6-c[:,2])/(.45*k*.6),0,1)*.75),lin,.004)
    _,(v,F)=cloak(H,lin,1.05,key=key+'shroud',open_=58,wind=wind,flare=.7,lift=.02)
    for ob in [q for q in bpy.data.objects if q.name.startswith(key+'shroud')]: bpy.data.objects.remove(ob)
    n=J(H,'neck01'); cloth_obj('sh',v,ragged(v,F,11,lambda c:np.clip((n[2]-.35-c[:,2])/(1.0*k),0,1)*.7),lin,.005)
    an=horned(H,bone((.36,.27,.17),(.09,.055,.035)),1.02*k/1.0,.030*k,seed=9,spread=.052*k,lv=2)
    # roots grown over the shoulders and arms
    W=[]
    for i in range(46):
        b=['clavicle.L','clavicle.R','upperarm01.L','upperarm01.R','spine01','neck02'][i%6]; p=J(H,b)+g.normal(0,.10*k,3); d=g.normal(0,1,3); q=[]; 
        for j in range(12): h,nn=near(H.bv,p); q.append(h+nn*.010*k); d=d*.8+g.normal(0,.45,3); d-=nn*(d@nn); d/=np.linalg.norm(d); p=h+d*.040*k
        W.append((tube(q,np.linspace(.0085,.002,12)*k*g.uniform(.6,1.3),6),(1,1,1)))
    mesh('roots',W,earth)
    # claws
    C=[]
    for s in 'LR':
        for i in range(1,6):
            a,b=J(H,'finger%d-2.%s'%(i,s)),J(H,'finger%d-3.%s'%(i,s)); d=b-a; d/=np.linalg.norm(d); e=b+d*.024*k; C.append((tube([e-d*.012*k,e+d*.016*k,e+d*.050*k+V(0,0,-.010*k)],np.array([.0085,.0075,.001])*k,8),(1,1,1)))
    mesh('claws',C,bone((.16,.12,.08),(.05,.035,.025)))
    strands('whair',bez(np.array([[p,p+q*.02*k,p-H.fw*.06*k+V(0,0,-.10*k)+g.normal(0,.02,3),p-H.fw*.05*k+V(0,0,-.30*k*g.uniform(.4,1.2))+g.normal(0,.04,3)] for p,q in zip(*scalp(H,1500,g))]),14),.00035*k,mat_hair((.30,.27,.22),.6,'whair'))
    co=np.concatenate([np.array([x.co[:] for x in an.data.vertices])]); hi=co[(co[:,2]>H.mid[2]+.25*k)&(co[:,2]<H.mid[2]+.8*k)]
    for i in range(9): ribbon(hi[g.integers(len(hi))],V(.2,.0,0),g.uniform(.25,.6)*k*.8,.022*k,red,g)
    return H
