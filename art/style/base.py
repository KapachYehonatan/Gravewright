"""Shared 3D for the look tests: white-clay shading + data passes (id, albedo, normal, position)."""
import sys; sys.path.insert(0,'/home/claude/game/art'); sys.path.insert(0,'.')
from char import *
ID=dict(ground=1,road=2,water=3,rock=4,trunk=5,leafA=6,leafB=7,wall=8,roof=9,trim=10,glow=11,prop=12,grass=13,cloth=20,lea=21,met=22,cglow=23,wax=24,snowtop=14,bone=15,mon=16,flower=17)
_m={}
def clay(name,trans=0):
    if name in _m: return _m[name]
    m,t,o=_nt(name); N=t.nodes.new; L=t.links.new
    d=N('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(.8,.8,.8,1); L(d.outputs[0],o.inputs[0])
    a=N('ShaderNodeVertexColor'); a.layer_name='Col'; q=N('ShaderNodeOutputAOV'); q.aov_name='Alb'; L(a.outputs[0],q.inputs[0]); _m[name]=m; return m
from lib import _nt
class Bag:
    def __init__(s): s.b={}
    def __getitem__(s,k): return s.b.setdefault(k,MB())
    def flush(s,smooth=lambda k:k not in('wall','roof','trim','prop')):
        for k,mb in s.b.items():
            if mb.v: o=mb.obj(k,clay(k),smooth(k)); o.pass_index=ID[k]
class CM:  # character materials
    def __init__(s): s.cloth=clay('cloth'); s.lea=clay('lea'); s.met=clay('met'); s.glow=clay('cglow'); s.wax=clay('wax')
def tag():
    for o in bpy.data.objects:
        if o.type=='MESH' and not o.pass_index:
            o.pass_index=ID.get(o.data.materials[0].name,0)
        if o.type=='LIGHT' and o.data.type=='POINT': o.data.energy=0
def go(path,spp=40,scale=100):
    tag(); s=bpy.context.scene; v=s.view_layers[0]
    v.use_pass_normal=v.use_pass_position=v.use_pass_object_index=v.use_pass_z=True
    a=v.aovs.add(); a.name='Alb'; a.type='COLOR'; render(path,spp,scale,bounces=3)
# ---- weapons / characters ----
def w_spear(h,d,E,L,G,X,K,p):
    L.add(*tube([h-d*1.0,h+d*.95],[.02,.018],8),(.16,.09,.04)); n=side(d)
    for a in(-.08,.02,.86): L.add(*tube([h+d*(a-.05),h+d*(a+.05)],.028,8),(.5,.08,.05))
    E.add(*slab(h,d,[(.95,.03),(1.08,.095),(1.22,.08),(1.52,0),(1.22,-.08),(1.08,-.095),(.95,-.03)],.02),(.7,.68,.64))
    E.add(*tube([h+d*.93-n*.13,h+d*.95,h+d*.93+n*.13],[.012,.02,.012],6),(.55,.4,.16))
def w_axe(h,d,E,L,G,X,K,p):
    L.add(*tube([h-d*.55,h+d*.95],[.026,.024],8),(.13,.08,.05)); n=side(d)
    E.add(*slab(h,d,[(.6,.02),(.66,.12),(.5,.27),(.72,.33),(.98,.3),(1.06,.2),(.9,.1),(.86,.02)],.02),(.6,.58,.56))
WEAP.update(spear=w_spear,axe=w_axe)
def antlers(H,X,s=1,c=(.62,.52,.38)):
    for sy in(-1,1):
        b=[V(-.02,sy*.07,.1),V(-.09,sy*.19*s,.1+.15*s),V(-.06,sy*.31*s,.1+.32*s),V(.05,sy*.36*s,.1+.5*s),V(.14,sy*.31*s,.1+.66*s)]
        v,f=tube(b,np.array([.026,.023,.02,.014,.004])*(.6+.4*s),7); X.add(H(v),f,c)
        for i,t in((1,V(.13,sy*.03,.13)),(2,V(.16,sy*.05,.12)),(3,V(-.09,sy*.1,.14)),(2,V(-.12,sy*.08,.12))):
            v,f=tube([b[i],b[i]+t*.6*s,b[i]+t*s],[.017,.012,.003],6); X.add(H(v),f,c)
def h_tur(H,C,L,E,G,X,K,g,p):
    face(H,X,(.50,.36,.27)); v,f=blob(V(-.03,0,.03),(.1,.09,.11)); L.add(H(v),f,(.72,.66,.56))
    for sy in(-1,1): v,f=tube([V(-.05,sy*.08,.0),V(-.04,sy*.12,-.14),V(.03,sy*.13,-.3)],[.035,.03,.012],7); L.add(H(v),f,(.72,.66,.56))
    v,f=loft([ell(V(0,0,.065),.108,.095),ell(V(0,0,.095),.105,.092)]); E.add(H(v),f,(.6,.42,.16)); antlers(H,X,1.05)
def h_sava(H,C,L,E,G,X,K,g,p):
    h_hood(H,C,L,E,G,X,K,g,p)
    for sy in(-1,1): v,f=tube([V(.04,sy*.08,.15),V(.03,sy*.11,.23),V(.07,sy*.13,.3)],[.014,.011,.003],6); X.add(H(v),f,(.62,.52,.38))
HEAD.update(tur=h_tur,sava=h_sava)
STY.update(
 sava=dict(head='sava',weapon='spear',grip=.55,leg=(.10,.09,.12),boot=(.16,.08,.04),tunic=(.62,.55,.42),arm=(.62,.55,.42),mantle=(.55,.06,.04),hood=(.55,.06,.04),mask=(.42,.27,.2),cape=(.55,.06,.04),hem=.55,trim=(.55,.06,.04)),
 tur=dict(head='tur',weapon='axe',grip=.3,leg=(.12,.10,.09),boot=(.2,.13,.08),tunic=(.10,.20,.22),arm=(.10,.20,.22),mantle=(.42,.36,.28),cape=(.10,.20,.22),hem=.42,trim=(.6,.42,.16),bw=1.18,s=1.1))
# ---- Slavic world kit ----
def clump_tree(B,g,x,y,z,h,kind='leafA',n=7,lean=0,birch=False):
    top=np.array([x+lean,y,z+h]); tr=[[x,y,z-.2],[x+lean*.3+g.normal(0,.08),y,z+h*.35],[x+lean*.7,y,z+h*.7],top]
    c=(.8,.78,.72) if birch else (.17,.1,.07); v,f=tube(tr,np.array([.24,.15,.1,.04])*h/6,8)
    cc=np.repeat(np.array([c]),len(v),0)
    if birch: cc=np.where((noise3(v*np.array([2,2,7.])+x)[:,:1]>.22),np.array([[.08,.07,.07]]),cc)
    B['trunk'].add(v,f,cc)
    for i in range(n):
        a=i*2.4+g.uniform(0,1); t=g.uniform(.42,1.02) if i else 1.02; r=(1.18-t)*h*.34+.12; p=np.array([x+lean*t+math.cos(a)*r,y+math.sin(a)*r*.8,z+h*t])
        B['trunk'].add(*tube([[x+lean*t*.8,y,z+h*(t-.22)],p],[.05*h/6,.02],5),c if birch else (.17,.1,.07))
        s=h*.15*g.uniform(.8,1.25)*(1.15-.3*t); v,f=blob(np.zeros(3),(s*1.25,s*1.15,s*.72),n=20); v=v*(1+noise3(v*2.2/s*.5+i+x)[:,:1]*.28)
        q=g.random(); B[kind].add(v+p,f,np.c_[np.full(len(v),q),(v[:,2]/s*.7+.5),np.full(len(v),g.random())])
def fir(B,g,x,y,z,h):
    B['trunk'].add(*tube([[x,y,z-.2],[x,y,z+h*.3]],h*.022,7),(.17,.1,.07)); q=g.random(); n=6
    for i in range(n):
        t=i/n; r=h*.23*(1-t*.86); zz=z+h*(.16+.8*t); k=22; a=np.linspace(0,2*np.pi,k,endpoint=False); st=1+.13*np.cos(a*11)
        ring=lambda R_,Z,w:np.c_[x+np.cos(a)*R_*w,y+np.sin(a)*R_*w,np.full(k,Z)-.05*h*(w-1)]
        v,f=loft([ring(r*.3,zz-h*.0,1+0*a),ring(r,zz-h*.035,st),ring(r*.55,zz+h*.07,1+0*a),ring(.01,zz+h*.2,1+0*a)]); B['leafB'].add(v,f,np.c_[np.full(len(v),q),np.full(len(v),t),np.full(len(v),.5)])
def izba(B,g,x,y,z,w=5,d=4.2,h=2.5,rh=3.4,rz=0,porch=True,tower=0):
    M=rotm('z',rz); T=lambda v:np.asarray(v)@M.T+[x,y,z]
    def ad(k,vf,c): B[k].add(T(vf[0]),vf[1],c)
    nl=9
    for i in range(nl):
        zz=.18+h*(i+.5)/nl; r=h/nl*.56; c=np.array([.42,.27,.15])*g.uniform(.8,1.15)
        for sy in(-1,1): ad('wall',tube([[-w/2-.3,sy*d/2,zz],[w/2+.3,sy*d/2,zz]],r,8),c)
        for sx in(-1,1): ad('wall',tube([[sx*w/2,-d/2-.3,zz+.06],[sx*w/2,d/2+.3,zz+.06]],r,8),c)
    H=h+.18
    for sy in(-1,1):   # gable faces the camera side (ridge along y)
        yy=sy*(d/2); v=np.array([[-w/2,yy,H],[w/2,yy,H],[0,yy,H+rh]]); ad('wall',(v,np.array([[0,1,2]]) if sy<0 else np.array([[1,0,2]])),(.36,.22,.12))
    ov=.75; rows=12; sl=math.hypot(w/2+.5,rh)
    for sx in(-1,1):
        for r in range(rows):
            u=(r+.5)/rows; n=int((d+2*ov)*3)
            for i in range(n):
                yy=-(d/2+ov)+(i+.5+(r%2)*.5)/n*(d+2*ov); xx=sx*(w/2+.55)*(1-u); zz=H-.35+(rh+.55)*u; an=math.atan2(rh+.55,w/2+.55)
                v,f=box((0,0,0),(sl/rows*1.6,(d+2*ov)/n*.95,.06)); v=v@rotm('y',sx*(an-.07)).T+[xx,yy,zz]; q=g.random(); ad('roof',(v,f),(q,u,g.random()))
    # carved bargeboards, horse-head finial, window frames, door
    yy=-d/2-ov-.02
    for sx in(-1,1):
        ad('trim',tube([[sx*(w/2+.75),yy,H-.55],[0,yy,H+rh+.3]],.13,6),(.85,.8,.66))
        for k in range(9): t=(k+.5)/9; ad('trim',blob(V(sx*(w/2+.7)*(1-t),yy,H-.62+(rh+.78)*t-.1),(.13,.05,.13),n=8),(.85,.8,.66))
    ad('trim',tube([[0,d/2+ov,H+rh+.22],[0,yy-.3,H+rh+.3],[0,yy-.55,H+rh+.75],[0,yy-.95,H+rh+.72]],[.13,.15,.13,.06],8),(.85,.8,.66))
    for xx in ((-w*.27,w*.27) if w>4 else (w*.2,)):
        ad('glow',box((xx,-d/2-.24,h*.6),(.62,.1,.78)),(1,.6,.2)); 
        for q in(-1,1): ad('trim',box((xx+q*.47,-d/2-.27,h*.6),(.24,.12,1.0)),(.85,.8,.66))
        ad('trim',box((xx,-d/2-.27,h*.6-.52),(1.25,.16,.16)),(.85,.8,.66)); v=np.array([[xx-.7,-d/2-.33,h*.6+.5],[xx+.7,-d/2-.33,h*.6+.5],[xx,-d/2-.33,h*.6+1.0]]); ad('trim',(v,np.array([[0,1,2]])),(.85,.8,.66))
        ad('trim',box((xx,-d/2-.29,h*.6),(.06,.08,.8)),(.85,.8,.66)); ad('trim',box((xx,-d/2-.29,h*.6+.05),(.62,.08,.06)),(.85,.8,.66))
    ad('glow',blob(V(0,-d/2-.05,H+rh*.36),(.2,.06,.2),n=10),(1,.6,.2))
def chapel(B,g,x,y,z,s=1,rz=.0):
    M=rotm('z',rz); 
    def ad(k,vf,c): B[k].add(np.asarray(vf[0])@M.T*s+[x,y,z],vf[1],c)
    def octo(r,z0,z1,r2,k,c,n=8):
        a=np.arange(n)*2*np.pi/n+np.pi/8; v,f=loft([np.c_[np.cos(a)*r,np.sin(a)*r,np.full(n,z0)],np.c_[np.cos(a)*r2,np.sin(a)*r2,np.full(n,z1)]]); ad(k,(v,f),c)
    for i in range(11): octo(1.75,.1+i*.3,.1+(i+1)*.3,1.72,'wall',np.array([.42,.27,.15])*g.uniform(.8,1.15))
    for j in range(16):
        u=j/16; u2=(j+1.35)/16; rr=lambda u:2.35*(1-u)**1.15+.34*u; n=22
        for i in range(n):
            a0=(i+(j%2)*.5)/n*2*np.pi; a1=a0+2*np.pi/n*.93; q=lambda a,u,o:[math.cos(a)*(rr(u)+o),math.sin(a)*(rr(u)+o),3.2+5.2*u]
            ad('roof',(np.array([q(a0,u,.1),q(a1,u,.1),q(a1,min(u2,1),.0),q(a0,min(u2,1),.0)]),np.array([[0,1,2],[0,2,3]])),(g.random(),u,g.random()))
    octo(.42,8.2,8.9,.36,'wall',(.42,.27,.15)); a=np.linspace(0,2*np.pi,16,endpoint=False)
    v,f=loft([np.c_[np.cos(a)*r,np.sin(a)*r,np.full(16,zz)] for r,zz in((.38,8.8),(.75,9.15),(.85,9.5),(.62,9.95),(.25,10.35),(.05,10.8),(.03,11.6))]); ad('roof',(v,f),(.9,1,.5))
    ad('trim',tube([[-.3,0,11.2],[.3,0,11.2]],.035,5),(.85,.8,.66))
    ad('glow',box((0,-1.7,1.7),(.6,.12,1.2)),(1,.6,.2)); 
    for q in(-1,1): ad('trim',box((q*.42,-1.74,1.7),(.2,.14,1.5)),(.85,.8,.66))
    ad('trim',box((0,-1.74,2.5),(1.2,.16,.18)),(.85,.8,.66))
def idol(B,g,x,y,z,h=2.2,horn=True):
    v,f=box((0,0,h/2),(.42,.36,h),sub=5,jit=.04,rng=g); B['prop'].add(v+[x,y,z],f,(.35,.25,.17)); B['prop'].add(*blob(V(x,y,z+h+.12),(.26,.24,.3),n=12),(.42,.3,.2))
    if horn:
        X=MB(); antlers(lambda q:np.asarray(q)@rotm('z',-1.57).T*1.6+[x,y,z+h+.12],X,1.0); 
        for a,b,c in zip(X.v,X.f,X.c): B['bone'].add(a,b-b.min(),c)
def grave(B,g,x,y,z,s=1):
    P=[(tube([[0,0,-.2],[0,0,1.5]],.08,7),(.33,.22,.14)),(box((-.38,0,1.45),(.95,.36,.07),ry=-.62),(.5,.34,.2)),(box((.38,0,1.45),(.95,.36,.07),ry=.62),(.5,.34,.2)),(box((0,-.05,1.0),(.62,.08,.1)),(.33,.22,.14))]
    for (v,f),c in P: B['prop'].add(v*s+[x,y,z],f,c)
def fence2(B,g,p0,p1,hf,n=None):
    p0,p1=map(np.array,(p0,p1)); L=np.linalg.norm(p1-p0); n=n or int(L/.42)
    for i in range(n):
        q=p0+(p1-p0)*(i+.5)/n; z=hf(*q); h=g.uniform(.75,1.05); B['prop'].add(*tube([[q[0],q[1],z-.1],[q[0]+g.normal(0,.04),q[1],z+h]],[.06,.045],6),np.array([.5,.38,.25])*g.uniform(.8,1.1))
    for h in(.35,.65):
        P=[[*(p0+(p1-p0)*t),0] for t in np.linspace(0,1,8)]; P=[[a,b,hf(a,b)+h] for a,b,_ in P]; B['prop'].add(*tube(P,.035,5),(.4,.3,.2))
def lamp(B,g,x,y,z,h=2.3):
    B['prop'].add(*tube([[x,y,z-.2],[x,y,z+h],[x+.35,y,z+h+.1]],[.07,.055,.04],7),(.3,.2,.13)); B['glow'].add(*blob(V(x+.4,y,z+h-.22),(.14,.14,.19),n=12),(1,.6,.2)); B['prop'].add(*tube([[x+.4,y,z+h-.02],[x+.4,y,z+h+.08]],[.16,.03],8),(.3,.2,.13)); return (x+.4,y,z+h-.2)
def plants(B,g,P,h=.45):
    for x,y,z in P:
        n=g.integers(5,8); t=g.random()
        for k in range(n):
            a=(k/(n-1)-.5)*2.0; H=h*g.uniform(.7,1.2); q=np.array([[0,0,0],[a*.12*H*2,-.02,H*.5],[a*.42*H*2,-.05,H]])+[x,y,z]; v,f=tube(q,[.022,.03,.004],4); B['grass'].add(v,f,(t,k/n,g.random()))
        if t>.62: B['flower'].add(*blob(V(x,y-.03,z+h*1.05),(.075,.06,.075),n=8),(t,0,0))
def monster(B,g,x,y,z,s=1,turn=.95):
    """The Buried: an earth giant grown from cut antlers, wearing a pale carved face."""
    def ad(k,vf,c): v=np.asarray(vf[0])*s; B[k].add(v+[x,y,z],vf[1],c)
    def limb(P,r,n=18):
        P=np.array(P); t=np.linspace(0,1,len(P)); u=np.linspace(0,1,22); Q=np.stack([np.interp(u,t,P[:,i]) for i in range(3)],-1); Q[1:-1]=(Q[:-2]+2*Q[1:-1]+Q[2:])/4; v,f=tube(Q,np.interp(u,t,r),n); v=v+noise3(v*1.7)*.2+noise3(v*4.5)*.07; ad('mon',(v,f),(.2,.13,.09)); return Q
    limb([V(.95,0,.7),V(.9,0,1.7),V(.55,0,2.8),V(-.2,0,3.35),V(-.75,0,3.3)],[.55,.95,1.2,.95,.5],26)
    for sd in(-1,1):
        limb([V(.1,sd*.85,3.2),V(-.6,sd*1.45,2.55),V(-1.15,sd*1.5,1.5),V(-1.9,sd*1.25,.35)],[.5,.42,.33,.3])
        for k in range(5): a=(k-2)*.3; p=V(-1.95,sd*1.25,.32); ad('bone',tube([p,p+V(-.3,a*.8,.08),p+V(-.62,a*1.3,-.3)],[.1,.075,.01],7),(.78,.7,.55))
        limb([V(.9,sd*.5,1.1),V(.35,sd*.75,.7),V(.75,sd*.75,.0)],[.55,.4,.42])
    # hanging roots
    for k in range(120):
        t=g.uniform(0,1); a=g.uniform(-np.pi,0) if g.random()<.75 else g.uniform(0,np.pi); r=np.interp(t,[0,.4,.7,1],[.85,1.12,.95,.5]); q=V(np.interp(t,[0,.4,.7,1],[.92,.6,-.1,-.7])+r*math.cos(a)*.95,r*math.sin(a)*.95,np.interp(t,[0,.4,.7,1],[1.5,2.7,3.25,3.2])-.1); L=g.uniform(.6,1.5); w=g.normal(0,.16,2); P=[q,q+V(w[0]*.5,w[1]*.5-.05,-.35*L),q+V(w[0]*1.6,w[1],-.75*L),q+V(w[0]*1.2,w[1],-L)]; ad('mon',tube(P,[.075,.06,.04,.006],5),np.array([.25,.17,.11])*g.uniform(.6,1.3))
    R3=rotm('z',turn)@rotm('y',.28)   # local -x is the face
    hd=V(-1.5,-.35,3.15); T=lambda q:np.asarray(q)@R3.T+hd
    n=30; u=np.linspace(0,2*np.pi,n,endpoint=False); rows=[]
    for zz,ry,rx in((-1.0,.1,.12),(-.86,.24,.26),(-.55,.38,.36),(-.1,.5,.44),(.3,.56,.46),(.6,.48,.4),(.8,.28,.26),(.88,.05,.05)): rows.append(np.c_[np.cos(u)*rx,np.sin(u)*ry,np.full(n,zz)])
    U=np.linspace(0,7,40); RR=np.array(rows); Q=np.stack([RR[int(k)]*(1-(k%1))+RR[min(int(k)+1,7)]*(k%1) for k in U]); v,f=loft(Q); fr=v[:,0]<0
    for sy in(-1,1):   # sockets, brow, cheek
        d=np.hypot((v[:,1]-sy*.21)/1.0,(v[:,2]-.12)/1.15); v[:,0]+=np.where(fr,.26*np.exp(-(d/.15)**2),0); d=np.hypot(v[:,1]-sy*.22,(v[:,2]-.36)*2.2); v[:,0]-=np.where(fr,.09*np.exp(-(d/.2)**2),0)
    v[:,0]-=np.where(fr,.13*np.exp(-(v[:,1]/.07)**2-((v[:,2]+.12)/.3)**2),0); v[:,0]+=np.where(fr,.16*np.exp(-(v[:,1]/.2)**4-((v[:,2]+.52)/.06)**2),0)
    ad('bone',(T(v),f),(.86,.8,.68))
    for sy in(-1,1):
        ad('mon',blob(T(V(-.24,sy*.21,.11)),(.11,.11,.13),n=12),(.03,.02,.02)); ad('cglow',blob(T(V(-.36,sy*.21,.1)),(.045,.045,.045),n=10),(1,.75,.3))
        ad('mon',tube([T(V(-.47,sy*.24,-.06)),T(V(-.42,sy*.25,-.3)),T(V(-.36,sy*.22,-.55))],[.022,.018,.004],5),(.3,.05,.04))
    ad('mon',box(T(V(-.33,0,-.52)),(.1,.26,.05),rz=turn),(.03,.02,.02))
    def grow(p,d,L,r,lv):
        pts=[p]; d=d/np.linalg.norm(d)
        for k in range(6): d=d+g.normal(0,.11,3)+V(0,0,.13); d/=np.linalg.norm(d); pts.append(pts[-1]+d*L/6)
        ad('bone',tube(pts,np.linspace(r,r*.22,7),8),(.72,.62,.46))
        if lv:
            for k in(1,2,3,4,5): e=d*.35+V(g.normal(0,.45),g.normal(0,.45),.8); grow(pts[k],e,L*g.uniform(.28,.48),r*.5,lv-1)
    side_=R3@V(0,1,0)
    for sy in(-1,1): grow(T(V(.05,sy*.3,.68)),side_*sy*1.25+V(0,0,.45),2.1,.12,2)
    for q,dd in((V(.6,.2,3.7),V(.5,.2,1)),(V(1.2,-.3,3.2),V(1,-.4,.8)),(V(1.6,.2,2.4),V(1,.3,.4)),(V(.1,-.6,3.9),V(.2,-.5,1))): grow(q,dd,1.25,.085,1)
