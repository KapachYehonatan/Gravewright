"""Poseable stylised characters: IK skeleton + cloth lofts, rendered to sprite frames."""
from lib import *
def V(*a): return np.array(a,float)
def ik(a,b,l1,l2,bend):
    d=b-a; L=np.linalg.norm(d); m=(l1+l2)*.999
    if L>m: b=a+d/L*m; d=b-a; L=m
    u=d/L; c=np.clip((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1); n=bend-u*np.dot(bend,u); n/=np.linalg.norm(n)+1e-9
    return a+u*l1*c+n*l1*math.sqrt(1-c*c),b
def ell(c,rx,ry,n=28,fold=0,k=9,ph=0,tilt=0):
    a=np.linspace(0,2*np.pi,n,endpoint=False); f=1+fold*np.sin(a*k+ph)+fold*.5*np.sin(a*(k*2-3)+ph*2)
    p=np.c_[np.cos(a)*rx*f,np.sin(a)*ry*f,np.zeros(n)]; p[:,2]+=p[:,0]*tilt; return p+c
def blob(c,r,R3=None,n=16):
    u=np.linspace(0,2*np.pi,n,endpoint=False); w=np.linspace(-1,1,n//2+1)*.999
    v,f=loft(np.stack([np.stack([np.cos(u)*math.sqrt(1-k*k),np.sin(u)*math.sqrt(1-k*k),np.full(n,k)],-1) for k in w])); v=v*np.asarray(r)
    if R3 is not None: v=v@R3.T
    return v+c,f
def strip(rows):
    rows=np.asarray(rows,float); n,s,_=rows.shape; I=(np.arange(n-1)[:,None]*s+np.arange(s-1)[None]).ravel()
    return rows.reshape(-1,3),np.r_[np.c_[I,I+1,I+s+1],np.c_[I,I+s+1,I+s]]
def shade(v,c,g,amt=.18,dirt=0):
    n=noise3(v*4+7)[:,:1]; c=np.asarray(c)*(1+n*amt*2)
    if dirt: k=np.clip((.55-v[:,2:])/.55,0,1)*dirt; c=c*(1-k)+V(.09,.06,.035)*k
    return np.clip(c,.002,1)
BASE=dict(px=0,pz=0,lean=.06,head=0,fr=(.16,0),fl=(-.2,0),hand=(.32,-.18,1.05),wa=1.35,wy=0,off=None,sway=.12,bil=0,ph=0,glow=1,float=0)
def lerp(a,b,t):
    o={}
    for k in BASE:
        x,y=a.get(k,BASE[k]),b.get(k,BASE[k])
        if x is None or y is None: o[k]=y if t>.5 else x
        elif isinstance(x,tuple): o[k]=tuple(np.array(x)*(1-t)+np.array(y)*t)
        else: o[k]=x*(1-t)+y*t
    return o
def seq(keys,n,loop=False,ease=True):
    """keys: [(time0..1, pose)]"""
    out=[]
    for i in range(n):
        t=i/n if loop else i/(n-1)
        for (t0,a),(t1,b) in zip(keys,keys[1:]):
            if t0<=t<=t1+1e-9: u=(t-t0)/(t1-t0); u=u*u*(3-2*u) if ease else u; out.append(lerp(a,b,u)); break
    return out
class Mats:
    def __init__(s):
        s.cloth=mat_col('cloth',.95,.35,45,.12,6,.1); s.lea=mat_col('leather',.6,.4,30,.2,8,.4); s.met=mat_col('metal',.38,.35,14,.3,7,.5,.85); s.glow=mat_col('cglow',emit=7); s.wax=mat_col('wax',.5,.1,20)
def build(kind,p,M,yaw,loc=(0,0,0)):
    g=R(3); C,L,E,G,X=MB(),MB(),MB(),MB(),MB(); K=STY[kind]; s=K.get('s',1)
    pel=V(p['px'],0,.95+p['pz']+p['float']); up=V(math.sin(p['lean']),0,math.cos(p['lean'])); fw=V(up[2],0,-up[0]); Y=V(0,1,0)
    chest=pel+up*.42; neck=pel+up*.62; bw=K.get('bw',1)
    # legs
    if not K.get('robe'):
        for sd,f in((-1,p['fr']),(1,p['fl'])):
            h=pel+Y*sd*.1; a=V(f[0],sd*.12,f[1]+.1); k,a=ik(h,a,.47,.46,V(1,0,.15)); mb=E if K.get('plate') else L
            v,fc=tube([h,(h+k)/2,k],[.105*bw,.1*bw,.075*bw],10); C.add(v,fc,shade(v,K['leg'],g,dirt=.4))
            v,fc=tube([k+(h-k)*.12,k,(k+a)/2,a],[.08*bw,.085*bw,.082*bw,.06*bw],10); mb.add(v,fc,shade(v,K['boot'],g,dirt=.5))
            v,fc=loft([ell(a+V(-.02,0,.02),.075,.06,12),ell(a+V(.02,0,-.03),.11,.065,12),ell(a+V(.06,0,-.07),.16,.07,12),ell(a+V(.06,0,-.1),.16,.07,12)]); mb.add(v,fc,shade(v,K['boot'],g,dirt=.6))
    # torso + skirt
    ph=p['ph']; sw=p['sway']
    hem=K.get('hem',.5); rows=[ell(neck+up*.02,.07*bw,.08*bw),ell(chest+up*.12,.12*bw,.2*bw),ell(chest,.15*bw,.2*bw),ell(pel+up*.2,.125*bw,.155*bw),ell(pel+up*.08,.14*bw,.17*bw)]
    zz=np.linspace(pel[2],hem,7)
    for i,z in enumerate(zz):
        t=(i+1)/7; c=V(pel[0]-sw*.45*t*t+K.get('flare',.0)*0,0,z); r=K.get('flare',.16)*t; rows.append(ell(c,.145*bw+r+abs(p['fr'][0]-p['fl'][0])*.16*t,.17*bw+r*.8,fold=.09*t,ph=ph+t*1.2))
    v,f=loft(rows); C.add(v,f,shade(v,K['tunic'],g,dirt=.35))
    if K.get('trim'): v,f=loft([r*1.0+V(0,0,-.0) for r in [rows[-1]*V(1.01,1.02,1),rows[-1]*V(1.01,1.02,1)+V(0,0,.05)]]); C.add(v,f,K['trim'])
    v,f=loft([ell(pel+up*.14,.142*bw,.175*bw),ell(pel+up*.07,.15*bw,.182*bw)]); L.add(v,f,(.08,.04,.02)); E.add(*box(pel+up*.105+fw*.15*bw,(.03,.08,.08)),(.5,.38,.16))
    if K.get('apron'):
        n=12; an=np.linspace(-.85,.85,n); A=[]
        for r in rows[4:]: 
            c=r.mean(0); rx=(r[:,0].max()-r[:,0].min())/2+.012; ry=(r[:,1].max()-r[:,1].min())/2+.012; A.append(np.c_[c[0]+np.cos(an)*rx,c[1]+np.sin(an)*ry,np.full(n,c[2])])
        v,f=strip(A[:-1]); C.add(v,f,shade(v,(.60,.56,.49),g,dirt=.2))
    # weapon + arms
    if K.get('baby') and not p.get('nobaby'):
        bc=chest+fw*.2+up*.03+Y*.05; R3=rotm('y',-.5)@rotm('z',.9); v,f=blob(bc,(.17,.085,.085),R3); C.add(v,f,shade(v,(.66,.58,.44),g)); v,f=blob(bc+R3@V(.135,0,.02),(.045,.045,.045)); X.add(v,f,(.62,.44,.32))
        for sy in(-1,1): v,f=blob(bc+R3@V(.175,sy*.016,.03),(.006,.007,.006),n=6); G.add(v,f,V(1,.7,.15)*.5)
        for sy in(-1,1): v,f=tube([bc+R3@V(.14,sy*.022,.055),bc+R3@V(.145,sy*.034,.085)],[.011,.004],5); X.add(v,f,(.36,.26,.17))
        p=dict(p,off=tuple(bc+Y*-.0+V(.05,.02,-.07)-V(p['px'],0,p['pz']+p['float'])))
    hd=V(*p['hand'])+V(p['px'],0,p['pz']+p['float']); wd=V(math.cos(p['wa'])*math.cos(p['wy']),math.sin(p['wy']),math.sin(p['wa'])*math.cos(p['wy']))
    offp=hd-wd*K.get('grip',.5) if p['off'] is None else V(*p['off'])+V(p['px'],0,p['pz']+p['float'])
    for sd,t in((-1,hd),(1,offp)):
        sh=chest+up*.13+Y*sd*.2*bw; el,w=ik(sh,t,.31,.3,V(-.5,sd*.5,-1)); sl=K.get('sleeve',.06)
        v,f=tube([sh,(sh+el)/2,el,(el+w)/2,w-(w-el)*.12],[.085*bw,.078*bw,.068*bw,.062*bw+sl*.3,.055*bw+sl],12); (E if K.get('plate') else C).add(v,f,shade(v,K['arm'],g))
        v,f=blob(w,(.055,.05,.055)); L.add(v,f,K.get('glove',(.07,.04,.025)))
        if K.get('plate') or K.get('pauld'): v,f=blob(sh+up*.05+Y*sd*.03,(.13*bw,.13*bw,.1),n=18); E.add(v,f,shade(v,K['metal'],g,.4))
    WEAP[K['weapon']](hd,wd,E,L,G,X,K,p)
    # mantle, head
    hc=neck+up*.17+fw*.035; ha=p['head']+p['lean']*.6; HR=rotm('y',ha)
    def H(q): return np.asarray(q)@HR.T+hc
    HEAD[K['head']](H,C,L,E,G,X,K,g,p)
    if K.get('mantle'):
        m=K['mantle']; v,f=loft([ell(neck+up*.07,.09,.1),ell(neck+up*.0,.16*bw,.2*bw,fold=.02),ell(chest+up*.12,.21*bw,.29*bw,fold=.03,ph=1),ell(chest+up*-.0-fw*.01,.235*bw,.32*bw,fold=.06,ph=ph)]); C.add(v,f,shade(v,m,g))
    if K.get('cape'):
        n=34; rows=[]; bil=p['bil']
        for i in range(13):
            t=i/12; an=np.linspace(math.radians(78-20*t),math.radians(282+20*t),n); z=(neck[2]+.02)*(1-t)+K.get('capehem',.12)*t+bil*t*t*.5
            cx=neck[0]*(1-t)+(pel[0]-sw*2.2*t**1.4-.05)*t-.02; fo=.02+.11*t; q=1+fo*np.sin(an*11+ph+t*2.2)+fo*.6*np.sin(an*17-ph*1.3)
            rx=(.13+.2*t+abs(sw)*.35*t)*bw; ry=(.19+.17*math.sin(min(t*2.2,1.57))+.04*t)*bw; ragged=(.10*np.abs(np.sin(an*13))+.05*np.sin(an*31))*max(0,(t-.8)*5)*K.get('rag',1)
            rows.append(np.c_[cx+np.cos(an)*rx*q,np.sin(an)*ry*q,z+ragged+.03*np.sin(an*5+ph)*t])
        v,f=strip(rows); C.add(v,f,shade(v,K['cape'],g,dirt=.35))
    if K.get('lantern'):
        lp=pel+V(.02-sw*.3,-.26,-.18+.01*math.sin(ph)); E.add(*tube([pel+V(.0,-.2,.08),lp+V(0,0,.13)],.008,5),(.2,.15,.08)); G.add(*blob(lp,(.045,.045,.06)),V(1,.5,.13)*p['glow'])
        for dz in(-.08,.085): E.add(*tube([lp+V(0,0,dz-.012),lp+V(0,0,dz+.012)],[.07,.06],8),(.3,.2,.1))
        for a in range(4): q=V(math.cos(a*1.57+.7),math.sin(a*1.57+.7),0)*.06; E.add(*tube([lp+q+V(0,0,-.08),lp+q+V(0,0,.08)],.006,4),(.3,.2,.1))
    obs=[]; Rm=rotm('z',yaw)
    for mb,m in((C,M.cloth),(L,M.lea),(E,M.met),(G,M.glow),(X,M.wax)):
        if mb.v: mb.v=[(v*s)@Rm.T.astype(np.float32) for v in mb.v]; obs.append(mb.obj(kind,m,loc=loc))
    if K.get('light'):
        o,c,pw=K['light'](p,pel,hd,wd,hc); obs.append(point(tuple(Rm@(o*s)+np.array(loc)),c,pw,.08))
    return obs
# ---- weapons (h: main grip, d: direction) ----
def side(d): n=np.cross(d,V(0,1,0)); return n/np.linalg.norm(n)
def slab(h,d,pts,th,n=None):
    """flat blade in plane of weapon: pts (along, across)"""
    n=side(d) if n is None else n; o=np.cross(d,n); P=np.array([h+d*a+n*b for a,b in pts]); c=P.mean(0); m=len(P)
    v=np.r_[P,[c+o*th],[c-o*th]]; i=np.arange(m); j=(i+1)%m; return v,np.r_[np.c_[i,j,np.full(m,m)],np.c_[j,i,np.full(m,m+1)]]
def w_spade(h,d,E,L,G,X,K,p):
    L.add(*tube([h-d*.95,h+d*.75],[.021,.019],8),(.14,.075,.035))
    for a in(-.1,.0,-.5): L.add(*tube([h+d*(a-.05),h+d*(a+.05)],.027,8),(.05,.03,.02))
    n=side(d); E.add(*tube([h-d*.95-n*.1,h-d*.95+n*.1],.018,7),(.35,.3,.26)); E.add(*tube([h+d*.62,h+d*.8],[.028,.034],8),(.35,.3,.26))
    E.add(*slab(h,d,[(.76,.05),(.8,.14),(1.0,.155),(1.14,.12),(1.28,0),(1.14,-.12),(1.0,-.155),(.8,-.14),(.76,-.05)],.022),(.62,.6,.58))
    E.add(*slab(h,d,[(.8,.018),(1.2,.006),(1.2,-.006),(.8,-.018)],.034),(.75,.55,.25))
def w_great(h,d,E,L,G,X,K,p):
    L.add(*tube([h-d*.34,h+d*.1],.024,8),(.05,.03,.02)); n=side(d); E.add(*tube([h+d*.12-n*.2,h+d*.13,h+d*.12+n*.2],[.03,.024,.03],7),(.3,.22,.14)); E.add(*blob(h-d*.37,(.045,.045,.045)),(.3,.22,.14))
    E.add(*slab(h,d,[(.13,.05),(.5,.058),(.55,.045),(.8,.055),(1.2,.05),(1.45,0),(1.2,-.05),(1.05,-.05),(1.0,-.03),(.95,-.05),(.13,-.05)],.016),(.42,.36,.33)); G.add(*slab(h,d,[(.2,.008),(1.15,.004),(1.15,-.004),(.2,-.008)],.019),V(.12,.42,.62)*p['glow'])
def w_staff(h,d,E,L,G,X,K,p):
    L.add(*tube([h-d*1.0,h+d*.7],[.018,.022],8),(.10,.06,.04)); t=np.linspace(0,4.4,14); n=side(d); c=h+d*.86
    E.add(*tube([c-d*math.cos(a)*.17+n*math.sin(a)*.17 for a in t],.014,7),(.6,.42,.16)); G.add(*blob(c,(.06,.06,.075)),V(1,.52,.14)*p['glow'])
def w_claw(h,d,E,L,G,X,K,p):
    for k in(-1,0,1): n=side(d); E.add(*tube([h+n*.03*k,h+d*.15+n*.07*k,h+d*.34+n*.05*k],[.016,.012,.002],6),(.12,.1,.1))
def w_none(h,d,E,L,G,X,K,p): pass
def w_iron(h,d,E,L,G,X,K,p):
    E.add(*tube([h-d*.12,h+d*.7],[.016,.012],7),(.16,.14,.14)); E.add(*blob(h-d*.14,(.028,.028,.028)),(.5,.36,.15)); n=side(d); E.add(*tube([h+d*.56,h+d*.62-n*.07,h+d*.54-n*.11],[.012,.01,.004],6),(.16,.14,.14))
    G.add(*tube([h+d*.6,h+d*.72],[.013,.006],6),V(1,.3,.06)*p['glow']*.6)
WEAP=dict(none=w_none,iron=w_iron,spade=w_spade,great=w_great,staff=w_staff,claw=w_claw)
# ---- heads (H maps local head space, +x forward) ----
def h_hood(H,C,L,E,G,X,K,g,p):
    v,f=blob(V(.0,0,0),(.1,.085,.125)); L.add(H(v),f,(.02,.015,.015))
    v,f=blob(V(.045,0,-.055),(.078,.07,.075)); L.add(H(v),f,K.get('mask',(.12,.05,.04)))
    v,f=tube([V(.1,-.035,.022),V(.112,-.02,.02)],.007,5); G.add(H(v),f,V(.9,.5,.2)*.35); v,f=tube([V(.1,.035,.022),V(.112,.02,.02)],.007,5); G.add(H(v),f,V(.9,.5,.2)*.35)
    rows=[]; a=np.linspace(0,2*np.pi,26,endpoint=False)
    for x,ry,rz,dz in[(.135,.095,.15,.03),(.15,.115,.175,.025),(.09,.135,.185,.02),(0,.142,.18,.015),(-.09,.125,.155,.0),(-.17,.085,.1,-.02),(-.24,.04,.05,-.055),(-.29,.008,.01,-.09)]:
        q=1+.04*np.sin(a*5+1); xx=x+np.sin(a)*.045*(x>.05); rows.append(np.c_[xx,np.cos(a)*ry*q,dz+np.sin(a)*rz*q])
    v,f=loft(rows); v=H(v); C.add(v,f,shade(v,K['hood'],g))
def h_helm(H,C,L,E,G,X,K,g,p):
    v,f=loft([ell(V(.02,0,-.16),.115,.1),ell(V(.02,0,-.05),.135,.115),ell(V(.0,0,.06),.135,.115),ell(V(-.01,0,.15),.1,.085),ell(V(-.02,0,.2),.02,.02)]); E.add(H(v),f,shade(v,K['metal'],g,.5))
    for sy in(-1,1): v,f=tube([V(.15,sy*.012,.012),V(.118,sy*.085,.022)],.014,6); G.add(H(v),f,V(.2,.65,1)*p['glow'])
    v,f=box(V(.15,0,-.04),(.02,.02,.2)); E.add(H(v),f,V(*K['metal'])*1.4)
    for sy in(-1,1):   # antlers
        b=[V(0,sy*.09,.12),V(-.06,sy*.22,.26),V(-.03,sy*.33,.42),V(.05,sy*.36,.6),V(.12,sy*.32,.74)]; v,f=tube(b,[.026,.023,.019,.014,.004],7); X.add(H(v),f,(.34,.27,.19))
        for i,t in((1,V(.13,sy*.03,.13)),(2,V(.15,sy*.05,.12)),(3,V(-.09,sy*.08,.12)),(2,V(-.12,sy*.06,.12))): v,f=tube([b[i],b[i]+t*.6,b[i]+t],[.017,.012,.003],6); X.add(H(v),f,(.34,.27,.19))
def h_candle(H,C,L,E,G,X,K,g,p):
    v,f=blob(V(0,0,0),(.095,.08,.12)); X.add(H(v),f,(.5,.36,.28)); 
    v,f=loft([ell(V(.03,0,.2-.02),.02,.02,fold=.02),ell(V(0,0,.15),.1,.09,fold=.02),ell(V(0,0,.03),.135,.12,fold=.03),ell(V(-.02,0,-.14),.15,.15,fold=.06),ell(V(-.03,0,-.34),.19,.23,fold=.1,ph=p['ph'])]); v=H(v); C.add(v,f,shade(v,K['hood'],g))
    v,f=loft([ell(V(0,0,.09),.128,.115),ell(V(0,0,.13),.122,.109)]); E.add(H(v),f,(.7,.5,.2))
    for i in range(9):
        a=i/9*6.283+.2; q=V(math.cos(a)*.115,math.sin(a)*.102,.12); h=.09+.05*((i*5)%3)/2; v,f=tube([q,q+V(0,0,h)],.015,7); X.add(H(v),f,(.85,.74,.55)); v,f=blob(q+V(0,0,h+.032),(.011,.011,.028),n=8); G.add(H(v),f,V(1,.55,.16)*p['glow']*1.5)
def h_shroud(H,C,L,E,G,X,K,g,p):
    v,f=loft([ell(V(.02,0,.22),.02,.02),ell(V(0,0,.17),.09,.08),ell(V(0,0,.04),.13,.11,fold=.03),ell(V(.02,0,-.12),.12,.11,fold=.06),ell(V(.05,0,-.42),.15,.16,fold=.12,ph=p['ph']),ell(V(.02,0,-.7),.2,.22,fold=.16,ph=p['ph'])]); v=H(v); C.add(v,f,shade(v,K['hood'],g))
    for sy in(-1,1): v,f=blob(V(.108,sy*.04,.03),(.024,.02,.03),n=10); G.add(H(v),f,V(.35,.8,.9)*p['glow'])
def face(H,X,skin):
    v,f=blob(V(.0,0,-.01),(.088,.074,.112)); X.add(H(v),f,skin); v,f=blob(V(.083,0,-.02),(.018,.013,.022),n=8); X.add(H(v),f,skin); v,f=tube([V(-.02,0,-.1),V(-.03,0,-.2)],.045,8); X.add(H(v),f,skin)
    for sy in(-1,1): v,f=blob(V(.077,sy*.03,.012),(.01,.013,.008),n=8); X.add(H(v),f,(.03,.02,.02))
def h_maid(H,C,L,E,G,X,K,g,p):
    face(H,X,(.62,.42,.31)); v,f=blob(V(-.022,0,.03),(.097,.086,.108)); L.add(H(v),f,(.10,.045,.02))   # auburn hair
    v,f=loft([ell(V(.045,0,.07),.075,.098),ell(V(.0,0,.112),.1,.1,fold=.03),ell(V(-.06,0,.10),.075,.08,fold=.05),ell(V(-.12,0,.05),.02,.02)]); C.add(H(v),f,(.62,.58,.52))
    n=22; an=np.linspace(math.radians(62),math.radians(298),n); rows=[np.c_[np.cos(an)*rx+cx,np.sin(an)*ry,np.full(n,z)+.02*np.cos(an)] for rx,ry,cx,z in((.03,.03,-.05,.165),(.105,.105,-.02,.13),(.125,.122,-.02,.04),(.12,.12,-.03,-.09),(.15,.16,-.03,-.2),(.2,.24,-.02,-.29))]
    v,f=strip(rows); v=H(v); C.add(v,f,shade(v,K['hood'],g))
def h_lord(H,C,L,E,G,X,K,g,p):
    face(H,X,(.60,.41,.31)); v,f=blob(V(-.025,0,.035),(.1,.088,.108)); L.add(H(v),f,(.05,.03,.02)); v,f=tube([V(-.09,0,.0),V(-.13,0,-.08),V(-.12,0,-.2)],[.05,.045,.012],8); L.add(H(v),f,(.05,.03,.02)); v,f=blob(V(.06,0,-.085),(.035,.045,.03)); L.add(H(v),f,(.05,.03,.02))
HEAD=dict(maid=h_maid,lord=h_lord,hood=h_hood,helm=h_helm,candle=h_candle,shroud=h_shroud)
STY=dict(
 ilse=dict(head='maid',weapon='iron',robe=1,grip=.0,leg=(0,0,0),boot=(0,0,0),tunic=(.085,.10,.15),arm=(.085,.10,.15),glove=(.60,.40,.30),mantle=(.20,.17,.15),hood=(.20,.17,.15),hem=.05,flare=.17,s=.95,bw=.88,apron=1,baby=1,light=lambda p,pel,h,d,hc:(hc+V(.6,-.7,-.1),(1,.72,.45),5)),
 corvin=dict(head='lord',weapon='none',leg=(.05,.045,.05),boot=(.05,.035,.03),tunic=(.045,.10,.075),arm=(.045,.10,.075),glove=(.05,.035,.03),mantle=(.16,.12,.09),cape=(.035,.07,.06),hem=.5,capehem=.1,trim=(.6,.42,.14),bw=1.02,light=lambda p,pel,h,d,hc:(hc+V(.6,-.7,-.1),(1,.72,.45),5)),
 old=dict(head='hood',weapon='spade',grip=.5,leg=(.07,.06,.05),boot=(.06,.04,.03),tunic=(.13,.11,.09),arm=(.15,.13,.10),mantle=(.13,.12,.11),hood=(.13,.12,.11),mask=(.45,.42,.38),cape=(.11,.10,.09),hem=.45,lantern=1,s=.97,light=lambda p,pel,h,d,hc:(pel+V(.1,-.4,-.15),(1,.5,.18),9*p['glow'])),
 hero=dict(head='hood',weapon='spade',grip=.5,leg=(.07,.055,.045),boot=(.09,.05,.03),tunic=(.16,.10,.06),arm=(.20,.13,.08),mantle=(.25,.045,.03),hood=(.25,.045,.03),cape=(.21,.035,.028),hem=.55,lantern=1,trim=(.45,.3,.1),light=lambda p,pel,h,d,hc:(pel+V(.1,-.4,-.15),(1,.5,.18),9*p['glow'])),
 candle=dict(head='candle',weapon='staff',robe=1,grip=.45,leg=(0,0,0),boot=(0,0,0),tunic=(.42,.36,.27),arm=(.36,.30,.23),mantle=(.10,.12,.17),hood=(.50,.44,.35),cape=(.09,.11,.16),hem=.02,flare=.2,sleeve=.05,s=.95,bw=.9,trim=(.6,.42,.14),light=lambda p,pel,h,d,hc:(h+d*.86+V(.05,-.2,0),(1,.55,.2),14*p['glow'])),
 warden=dict(head='helm',weapon='great',plate=1,pauld=1,grip=.25,leg=(.05,.045,.05),boot=(.2,.16,.14),tunic=(.09,.11,.12),arm=(.2,.16,.14),metal=(.24,.19,.165),cape=(.07,.09,.10),hem=.42,rag=1.2,capehem=.3,bw=1.3,s=1.28,light=lambda p,pel,h,d,hc:(hc+V(.3,-.15,-.05),(.25,.6,1),16*p['glow'])),
 mourner=dict(head='shroud',weapon='claw',robe=1,leg=(0,0,0),boot=(0,0,0),tunic=(.30,.32,.33),arm=(.27,.29,.30),hood=(.42,.43,.42),glove=(.12,.10,.10),cape=(.24,.26,.28),hem=.12,capehem=.0,flare=.1,sleeve=.09,rag=1.2,bw=.85,s=1.08,light=lambda p,pel,h,d,hc:(hc+V(.3,-.2,.02),(.35,.8,.9),12*p['glow'])))
YAW=math.radians(-32)
def setup(px=512,m=3.2,cz=1.25,night=False):
    s=reset(); M=Mats()
    if night: world((.24,.32,.58),.95); sun(62,34,(.62,.78,1),4.2); sun(-120,24,(1,.62,.34),1.5,14); ortho(0,cz,m,px,px,8,30); return M
    world((.42,.45,.72),.75); sun(58,24,(1,.68,.40),6.5); sun(-60,38,(.95,.80,.70),1.5,12); ortho(0,cz,m,px,px,8,30); return M
def shoot(objs,path,spp=20):
    render(path,spp,100,bounces=3)
    for o in objs: bpy.data.objects.remove(o)
    for c in(bpy.data.meshes,bpy.data.lights):
        for d in list(c):
            if d.users==0: c.remove(d)
