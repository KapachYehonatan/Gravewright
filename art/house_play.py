import sys; from house_common import *
q=float(sys.argv[1]); spp=int(sys.argv[2]); g=R(33); reset()
bark=mat_col('bark',.95,.9,7); leaf=mat_leaf('leaf',.35); stone=mat_col('stone',.88,1.,3.2,.4,2.6); wood=mat_col('wood',.8,.6,14); soil=mat_col('snow',.8,.6,9,.12,1.5,.35); iron=mat_col('iron',.5,.3,20,.2,8,.4,.6); glow=mat_col('glow NOHAZE',emit=7); win=mat_col('win NOHAZE',emit=4.2)
gz=lambda x,y:float(ground(x,y)); ST=np.array([.21,.215,.235]); SN=np.array([.62,.68,.78])
nx,ny=640,320; X,Y=np.meshgrid(np.linspace(-1.5,W+1.5,nx),np.linspace(-20,14,ny),indexing='ij'); Z=ground(X,Y); pm=pathmask(X,Y)[...,None]; n1=fbm(X*.7,Y*.7,4)[...,None]
col=SN*(1+n1*.25); col=col*(1-pm*.8)+np.array([.15,.14,.15])*(1+n1)*pm*.8; bare=np.clip(n1*3-.55,0,1)*.7; col=col*(1-bare)+np.array([.11,.11,.09])*bare
Zd=Z+noise3(np.stack([X*2.2,Y*2.2,X*0],-1))[...,0]*.05+noise3(np.stack([X*7,Y*7,X*0],-1))[...,0]*.03*pm[...,0]
I=(np.arange(nx-1)[:,None]*ny+np.arange(ny-1)[None]).ravel(); b=MB(); b.add(np.stack([X,Y,Zd],-1).reshape(-1,3),np.r_[np.c_[I,I+ny,I+ny+1],np.c_[I,I+ny+1,I+1]],np.clip(col,.02,1).reshape(-1,3)); b.obj('ground',soil)
n=90000; x=g.uniform(-1,W+1,n); y=g.uniform(-19,11,n); k=(g.random(n)>pathmask(x,y)*2)&(g.random(n)<.25+fbm(x*.8,y*.8,3)*1.5); x,y=x[k],y[k]; b=MB(); b.add(*grass(np.c_[x,y,ground(x,y)-.02],.22,np.array([[.28,.29,.27]])*g.uniform(.6,1.5,(len(x),1)),g)); b.obj('grass',mat_leaf('gr',.3))
S=MB(); Wd=MB(); Ir=MB(); F=MB(); WN=MB()
def snowcap(x,y,z,w,d): S.add(*box((x,y,z),(w,d,.09),sub=5,jit=.05,rng=g),SN)
def ashlar(x0,x1,y,z0,z1,d=.5,hole=lambda x,z:False,bh=.46):
    z=z0;r=0
    while z<z1:
        x=x0-(r%2)*.35
        while x<x1:
            bw=g.uniform(.65,1.1); a=max(x,x0); e=min(x+bw,x1); c=(a+e)/2
            if e-a>.08 and not hole(c,z+bh/2): S.add(*box((c,y+g.normal(0,.012),z+bh/2),((e-a)*.985,d,bh*.98),sub=3,jit=.02,rng=g),ST*g.uniform(.75,1.3))
            x+=bw
        z+=bh;r+=1
# the great house: buttressed wall with tall lit windows
Y0=2.6; ashlar(-1,14.4,Y0+.25,-.4,9.6); S.add(*box((6.7,Y0-.08,.45),(15.6,.5,.3),sub=12,jit=.03,rng=g),ST*1.2)
for bx in(-.6,5.3,9.7,14.2):
    for h,(w,d) in zip((0,2.6,5.2),((1.0,1.5),(.85,1.1),(.7,.75))): ashlar(bx-w/2,bx+w/2,Y0-d/2,h-.3,h+2.6,d=d); snowcap(bx,Y0-d/2,h+2.66,w+.12,d+.1)
def gothic(cx,z,w,h,y):
    hs=h*.6; pts=[[-w/2,0],[w/2,0],[w/2,hs]]+[[w/2-w+w*math.cos(a),hs+w*math.sin(a)*(h-hs)/(w*.866)] for a in np.linspace(0,math.pi/3,8)]+[[-w/2+w-w*math.cos(a),hs+w*math.sin(a)*(h-hs)/(w*.866)] for a in np.linspace(math.pi/3,0,8)]+[[-w/2,hs]]
    P=np.array([[cx+a,y,z+b] for a,b in pts]); c=np.array([[cx,y,z+hs*.6]]); m=len(P); i=np.arange(m); WN.add(np.r_[P,c],np.c_[i,(i+1)%m,np.full(m,m)],np.r_[np.array([[1,.52,.17]])*np.linspace(.75,1.1,m)[:,None],[[1,.6,.24]]])
    arch(S,g,cx,y-.06,z-.05,w+.28,h+.22,t=.26,d=.3); S.add(*box((cx,y-.12,z-.12),(w+.7,.5,.2),sub=5,jit=.03,rng=g),ST*1.3); snowcap(cx,y-.16,z-.0,w+.6,.4)
    for k in(-1,0,1): Ir.add(*box((cx+k*w*.27,y-.05,z+hs*.55+(.0 if k else .12)),(.05,.05,hs*1.12+(.4 if k==0 else 0))),(.05,.05,.06))
    for k in range(5): Ir.add(*box((cx,y-.05,z+.45+k*h*.16),(w,.045,.045)),(.05,.05,.06))
    point((cx,y-1.0,z+h*.4),(1,.55,.2),110,.7)
for cx in(7.5,12.0): gothic(cx,1.75,1.5,4.6,Y0-.12)
gothic(1.0,3.9,1.1,2.6,Y0-.12)
# servants' door
arch(S,g,2.9,Y0-.12,-.05,1.5,2.75,t=.32,d=.5); Wd.add(*box((2.9,Y0-.04,1.05),(1.35,.12,2.3),sub=5,jit=.02,rng=g),(.12,.065,.04))
for k in range(5): Wd.add(*box((2.35+k*.275,Y0-.12,1.05),(.25,.06,2.25),sub=3,jit=.012,rng=g),np.array([.13,.075,.045])*g.uniform(.8,1.2))
for zz in(.55,1.6): Ir.add(*box((2.9,Y0-.17,zz),(1.25,.03,.08)),(.05,.05,.06))
S.add(*box((2.9,Y0-.75,.03),(2.1,1.2,.24),sub=6,jit=.04,rng=g),ST*1.2); L=lantern_post(Wd,F,g,3.95,1.2,gz(4,1.2),2.7); point((L[0],L[1]-.25,L[2]),(1,.5,.18),75,.12)
# cloister walk
for i in range(3): arch(S,g,16.2+i*2.5,2.9,-.1,2.1,3.7,t=.36,d=.5)
ashlar(14.6,22.6,3.0,3.75,4.7,d=.6); 
for i in range(9): snowcap(15.1+i*.88,2.9,4.76,.95,.8)
ashlar(14.6,22.6,6.4,-.4,4.4); 
for i,x in enumerate((16.2,18.7,21.2)): gothic(x,1.0,.8,1.9,6.02) if i!=1 else None
br=np.array([18.7,2.0,0]); br[2]=gz(18.7,2); Ir.add(*tube([br+[0,0,0],br+[0,0,.9]],[.16,.05],8),(.06,.06,.06)); Ir.add(*tube([br+[0,0,.85],br+[0,0,1.15]],[.16,.36],12),(.06,.06,.06))
for i in range(26): a=g.uniform(0,6.28); r=g.uniform(0,.24); F.add(*tube([br+[r*math.cos(a),r*math.sin(a),1.05],br+[r*.5*math.cos(a),r*.5*math.sin(a),1.3+g.uniform(0,.3)]],[.05,.004],5),(1,g.uniform(.25,.5),.07))
point(tuple(br+[0,-.4,1.6]),(1,.45,.13),170,.25)
# the family's graves
def statue(x,y,h=1.9,s=1.):
    z=gz(x,y); S.add(*box((x,y,z+.35),(1.0*s,.85*s,.9),sub=6,jit=.04,rng=g),ST*1.1); S.add(*box((x,y,z+.84),(1.15*s,1.0*s,.14),sub=5,jit=.03,rng=g),ST*1.3); b=np.array([x,y,z+.9]); c=ST*1.6
    v,f=loft([ellp(b+[0,0,k*h],r*s,r*.85*s,fo) for k,r,fo in((0,.33,.1),(.25,.29,.1),(.5,.22,.06),(.68,.25,.03),(.76,.17,.02),(.80,.07,0))]); S.add(v,f,c); u,f,_=rock(g,.15*s,c,14,1.25); S.add(u+b+[0,0,h*.88],f,c)
    for sg in(-1,1): S.add(*tube([b+[sg*.2*s,0,h*.72],b+[sg*.24*s,-.2,h*.55],b+[.02*sg,-.3,h*.62]],[.075,.065,.045],8),c); S.add(*tube([b+[sg*.07,0,h*.95],b+[sg*.15,0,h*1.03],b+[sg*.17,.0,h*1.06]],[.035,.032,.028],6),c*1.1)   # antlers, struck off short
    snowcap(x,y-.1,z+.93,.9*s,.4)
def ellp(c,rx,ry,fo): a=np.linspace(0,2*np.pi,26,endpoint=False); q=1+fo*np.sin(a*9); return np.c_[np.cos(a)*rx*q,np.sin(a)*ry*q,np.zeros(26)]+c
statue(24.0,1.6); statue(30.6,1.9,2.1)
cx,cz=27.4,gz(27.4,3.4)
arch(S,g,cx,2.7,cz-.1,1.7,3.0,t=.42,d=.7); ashlar(cx-2.1,cx-1.05,3.0,cz-.3,cz+3.1,d=.8); ashlar(cx+1.05,cx+2.1,3.0,cz-.3,cz+3.1,d=.8); ashlar(cx-1.05,cx+1.05,3.02,cz,cz+3.2,d=.7,bh=.36,hole=lambda x,z:abs(x-cx)<1.0*math.sqrt(max(0,1-max(0,(z-cz-1.5)/1.6)**2)))
ashlar(cx-1.9,cx+1.9,3.05,cz+3.1,cz+4.7,d=.7,bh=.26,hole=lambda x,z:abs(x-cx)>1.95-(z-cz-3.1)*1.32)
S.add(*box((cx,3.6,cz+1.4),(2.2,.3,3.2)),(.012,.014,.02))
for sg in(-1,1):
    for i in range(7): S.add(*box((cx+sg*(2.15-i*.33),2.9,cz+3.2+i*.24),(.44,1.05,.26),sub=3,jit=.03,rng=g),ST*g.uniform(.9,1.3)); snowcap(cx+sg*(2.15-i*.33),2.85,cz+3.37+i*.24,.4,.95)
for i in range(6): Ir.add(*tube([[cx-.6+i*.24,2.5,cz],[cx-.6+i*.24,2.5,cz+2.0+.35*math.sin((i+.5)/6*3.14)]],.022,6),(.05,.05,.06))
point((cx,3.1,cz+.8),(.3,.65,1),38,.3)
for i in range(11):
    x=[22.9,23.3,25.1,25.7,26.1,28.9,29.4,29.8,31.7,32.2,32.6][i]; y=[.9,2.6,.7,1.9,3.1,.8,2.2,3.3,.9,2.4,3.4][i]; s=.62 if i in(2,5,8) else 1
    v,f=box((0,0,.42),(.56,.16,1.1),sub=6,jit=.035,rng=g); v[:,0]*=1-.6*np.clip((v[:,2]-.6)/.37,0,1)**2; S.add((v*s)@rotm('y',g.normal(0,.09)).T+[x,y,gz(x,y)],f,ST*g.uniform(1,1.4)); snowcap(x,y,gz(x,y)+1.0*s,.26*s,.18)
for x,y in((25.1,.35),(28.9,.45)): candle(Wd,F,x,y,gz(x,y),.13,g); candle(Wd,F,x+.12,y-.04,gz(x,y),.09,g); point((x,y-.3,gz(x,y)+.35),(1,.5,.18),12,.05)
# boundary wall, iron gate, cart with a small coffin
ashlar(33.3,34.4,2.6,-.4,2.6); ashlar(38.9,42,2.6,-.4,2.6)
for i in range(3): snowcap(39.5+i*.9,2.55,2.72,.95,.6)
snowcap(33.85,2.55,2.72,1.2,.6)
for gx in(34.6,38.7): ashlar(gx-.45,gx+.45,2.4,-.4,3.5,d=.9); S.add(*box((gx,2.4,3.62),(1.15,1.15,.2),sub=5,jit=.03,rng=g),ST*1.3); snowcap(gx,2.4,3.76,1.1,1.1); u,f,_=rock(g,.32,ST*1.3,16,1); S.add(u+[gx,2.4,4.05],f,ST*1.3)
for sg,gx in((1,35.05),(-1,38.25)):
    for i in range(7): t=i/6; Ir.add(*tube([[gx+sg*t*.25,2.3-t*1.5,.1],[gx+sg*t*.25,2.3-t*1.5,2.7+.4*math.sin(t*1.57)]],.026,6),(.05,.05,.06))
    for zz in(.4,2.3): Ir.add(*tube([[gx,2.3,zz],[gx+sg*.25,.8,zz]],.03,6),(.05,.05,.06))
cx,cy=37.0,.9; cz=gz(cx,cy); br_=(.12,.075,.05)
for k in range(6): Wd.add(*box((cx,cy-.45+k*.18,cz+.86),(2.5,.17,.07),sub=3,jit=.015,rng=g),np.array(br_)*g.uniform(.8,1.3))
for sy in(-1,1):
    for zz in(1.02,1.22): Wd.add(*box((cx,cy+sy*.55,cz+zz),(2.5,.05,.15),sub=3,jit=.015,rng=g),np.array(br_)*g.uniform(.8,1.3))
    a=np.linspace(0,2*np.pi,25); Wd.add(*tube(np.c_[cx-.2+np.cos(a)*.56,np.full(25,cy+sy*.72),cz+.55+np.sin(a)*.56],.05,7),(.10,.06,.04))
    for k in range(8): aa=k*math.pi/4; Wd.add(*tube([[cx-.2,cy+sy*.72,cz+.55],[cx-.2+math.cos(aa)*.55,cy+sy*.72,cz+.55+math.sin(aa)*.55]],.026,6),(.13,.08,.05))
    Wd.add(*tube([[cx+1.2,cy+sy*.4,cz+.85],[cx+2.7,cy+sy*.35,cz+.45]],.045,6),br_)
v,f=box((0,0,0),(1.0,.42,.32),sub=6,jit=.012,rng=g); v[:,1]*=1-.3*np.abs(v[:,0]+.1); Wd.add(v+[cx-.45,cy-.05,cz+1.12],f,(.27,.17,.10)); Wd.add(*box((cx-.45,cy-.05,cz+1.3),(.9,.09,.02)),(.45,.3,.17)); Wd.add(*box((cx-.62,cy-.05,cz+1.305),(.08,.3,.02)),(.45,.3,.17))
L=lantern_post(Wd,F,g,38.35,.2,gz(38.3,.2),2.4); point((L[0],L[1]-.25,L[2]),(1,.5,.18),90,.12)
S.obj('stones',stone); Wd.obj('wooden',wood); Ir.obj('iron',iron); F.obj('flames',glow); WN.obj('windows',win)
# bare and evergreen trees
dead=[tree_objs('d%d'%i,bark,leaf,seed=40+i,h=8.5,r=.34,spread=1.1,leaves=0,gnarl=.32,bark=(.055,.055,.065)) for i in range(3)]
for i,(x,y,s) in enumerate([(23.6,6.5,1.05),(30.6,7.5,1.15),(33.0,5.6,1.),(35.9,8.5,1.),(40.2,4.8,1.1)]): put_tree(dead[i%3],x,y,gz(x,y)-.1,s,i*1.7)
def yew(s):
    q=R(s); w=MB(); w.add(*tube([[0,0,0],[0,0,5]],[.16,.03],6),(.05,.04,.04)); m=9000; t=q.random(m)**.8; a=q.uniform(0,6.283,m); r=.75*np.sin(np.clip(t*1.02+.1,0,1)*np.pi)**.6*(1+.2*noise3(np.c_[np.cos(a)*2,np.sin(a)*2,t*6])[:,0])*q.uniform(.75,1.05,m); p=np.c_[r*np.cos(a),r*np.sin(a),.3+t*4.9]; c=np.array([[.03,.055,.05]])*q.uniform(.6,1.7,(m,1)); sn=(q.random(m)<.16)[:,None]; c=np.where(sn,SN*.8,c); l=MB(); l.add(*leaf_cards(p,q.uniform(.1,.19,m),c,q)); return w.mesh('yw',bark),l.mesh('yl',leaf,False)
Yw=[yew(1),yew(2)]
for i,(x,y,s) in enumerate([(22.4,4.6,.95),(25.3,5.2,1.05),(29.7,5.0,1.1),(32.3,4.4,.9),(34.0,6.5,1.1),(39.7,5.5,1.05),(36.6,10,.9)]): put_tree(Yw[i%2],x,y,gz(x,y)-.1,s,i)
world((.20,.28,.55),.75); sun(62,33,(.62,.77,1),3.6); sun(-115,30,(.35,.5,.95),.55,20); haze(3,16,(.12,.19,.37),.42)
ortho(W/2,2.05,W,int(W*PPM),1080,10); print('built',flush=True); render('out/nplay%s.exr'%('' if q==1 else '_t'),spp,int(q*100))
