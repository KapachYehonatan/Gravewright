import sys; from amber_common import *
q=float(sys.argv[1]) if len(sys.argv)>1 else 1; spp=int(sys.argv[2]) if len(sys.argv)>2 else 32
g=R(21); reset()
bark=mat_col('bark',.95,.9,7); leaf=mat_leaf('leaf'); stone=mat_col('stone',.9,1.,3.2,.45,2.6); wood=mat_col('wood',.85,.6,14); soil=mat_col('soil',.97,.9,7,.3,1.5); gr=mat_leaf('grass',.4); wat=mat_water('water'); glow=mat_col('glow NOHAZE',emit=9)
# ground
nx,ny=int(W*14)+40,int(34*9); X,Y=np.meshgrid(np.linspace(-1.5,W+1.5,nx),np.linspace(-20,14,ny),indexing='ij'); Z=ground(X,Y)
pm=pathmask(X,Y)[...,None]; n1=fbm(X*.5,Y*.5,4)[...,None]
gc=np.array([.13,.115,.035])*(1+n1*.9)+np.array([.10,.03,0])*np.clip(n1*2+.1,0,1); pc=np.array([.21,.145,.085])*(1+n1*.6)
col=gc*(1-pm)+pc*pm; wet=np.clip((-.55-Z)*2.2,0,1)[...,None]; col=col*(1-wet)+np.array([.06,.05,.035])*wet
I=(np.arange(nx-1)[:,None]*ny+np.arange(ny-1)[None]).ravel(); f=np.r_[np.c_[I,I+ny,I+ny+1],np.c_[I,I+ny+1,I+1]]
Zd=Z+noise3(np.stack([X*3,Y*3,X*0],-1))[...,0]*.035
b=MB(); b.add(np.stack([X,Y,Zd],-1).reshape(-1,3),f,col.reshape(-1,3)); b.obj('ground',soil)
b=MB(); b.add([[14,-20,-1.02],[30,-20,-1.02],[30,14,-1.02],[14,14,-1.02]],[[0,1,2],[0,2,3]],(.1,.1,.1)); b.obj('water',wat)
# grass and litter
def scatter(n,y0=-19,y1=11): return g.uniform(-1,W+1,n),g.uniform(y0,y1,n)
x,y=scatter(700000,-19,13.8); z=ground(x,y); den=.35+fbm(x*.8,y*.8,3)*1.2+.25; keep=(g.random(len(x))>pathmask(x,y)*2.0)&(z>-.75)&(g.random(len(x))<den); x,y,z=x[keep],y[keep],z[keep]
hue=np.clip(.5+fbm(x*.35,y*.35,3)*1.6+g.normal(0,.15,len(x)),0,1)[:,None]; c=np.array([.16,.19,.04])*(1-hue)+np.array([.48,.33,.07])*hue
b=MB(); b.add(*grass(np.c_[x,y,z-.02],(.14+.26*np.clip(fbm(x*.6,y*.6,2)+.45,0,1))*(1-.6*np.clip(pathmask(x,y)*2,0,1)),c,g)); b.obj('grass',gr)
OAKS=[(12.6,2.6),(-.5,4),(36.5,4.6),(17.2,6),(27.5,6.5),(43,7.5),(8.5,6.5),(31,8.5),(53,3.5)]
n=75000; x,y=scatter(n); k=g.random(n)<.7; o=np.array(OAKS)[g.integers(0,len(OAKS),n)]; x=np.where(k,o[:,0]+g.normal(0,3.2,n),x); y=np.where(k,o[:,1]-2+g.normal(0,3.2,n),y).clip(-19,11)
z=np.maximum(ground(x,y),-1.0)+.03; pal=np.array([[.75,.28,.03],[.85,.5,.06],[.55,.1,.02],[.4,.2,.06]]); c=pal[g.integers(0,4,n)]*g.uniform(.6,1.2,(n,1))
v,f,cc=leaf_cards(np.c_[x,y,z],g.uniform(.07,.14,n),c,g,up=2.5); v[:,2]=np.repeat(z,4)+(v[:,2]-np.repeat(z,4))*.25; b=MB(); b.add(v,f,cc); b.obj('litter',leaf,False)
# trees
T={}
T['oak']=tree_objs('oak',bark,leaf,seed=3,h=10.5,r=.5,leaves=26000,lsize=.17)
T['gold']=tree_objs('gold',bark,leaf,seed=17,h=9,r=.36,pal=((.85,.45,.04),(.92,.62,.08),(.7,.27,.02)),leaves=20000,lsize=.16)
T['red']=tree_objs('red',bark,leaf,seed=11,h=9.5,r=.5,spread=1.25,pal=((.45,.03,.015),(.72,.10,.02),(.82,.26,.03)),leaves=30000,lsize=.17)
T['birch']=tree_objs('birch',bark,leaf,seed=5,h=9,r=.15,spread=.55,pal=((.8,.5,.05),(.92,.68,.12),(.75,.35,.03)),leaves=10000,lsize=.13,white=True,first=.4,gnarl=.13)
T['birch2']=tree_objs('birch2',bark,leaf,seed=8,h=8,r=.13,spread=.6,pal=((.8,.5,.05),(.92,.68,.12),(.85,.45,.03)),leaves=9000,lsize=.13,white=True,first=.4,gnarl=.13)
T['dead']=tree_objs('dead',bark,leaf,seed=23,h=8,r=.42,spread=1.3,leaves=500,lsize=.13,gnarl=.42,bark=(.07,.06,.06),pal=((.4,.12,.03),(.5,.2,.03)))
gz=lambda x,y:float(ground(x,y))
for t,x,y,s,r in [('oak',12.6,2.6,1.05,.4),('gold',-.6,4.2,1,1),('birch',9.0,5.2,.95,0),('birch2',7.7,6.6,1,2),('gold',17.6,6.4,1.05,2.4),('birch',26.6,4.2,1,1.2),('birch2',28.0,5.6,1.05,.3),('birch',25.6,7.0,1.1,3),
    ('red',36.6,4.8,1.12,.6),('gold',31,9,1,4),('oak',42.2,8.6,.9,2),('dead',45.4,3.2,1.05,.5),('dead',52.8,2.6,.9,3.6),('birch2',40.3,6,.95,5),('red',55,8,.9,2),('oak',18.4,11.5,.8,1)]:
    put_tree(T[t],x,y,gz(x,y)-.12,s,r)
# undergrowth: small bushes along the back edge
b=MB()
for i in range(70):
    x=g.uniform(-1,W+1); y=g.uniform(3,10)
    if abs(x-stream_x(y))<2.6: continue
    m=420; p=np.c_[g.normal(0,.45,m),g.normal(0,.35,m),np.abs(g.normal(0,.35,m))]+[x,y,gz(x,y)]; hc=np.array([[.45,.13,.03],[.25,.2,.04],[.65,.36,.05]][i%3]); b.add(*leaf_cards(p,g.uniform(.09,.16,m),hc*g.uniform(.6,1.3,(m,1)),g))
b.obj('bush',leaf,False)
S=MB(); Wd=MB(); F=MB(); WN=MB()
# cottage, fence, lantern
house(Wd,WN,g,3.9,3.6,gz(3.9,2)-.15,w=5.4,d=4,h=2.6,rh=2.5,rz=.10)
fence(Wd,g,7.6,11.6,.7,ground); 
L1=lantern_post(Wd,F,g,8.0,-.3,gz(8,-.3)); point((L1[0],L1[1]-.25,L1[2]),(1,.5,.18),60,.12)
for i in range(3): Wd.add(*tube([[6.9+i*.45,.9,gz(7,1)+.0],[6.9+i*.45,.9,gz(7,1)+.55]],[.2,.21],10),(.14,.085,.05))
point((2.6,.9,gz(3,1)+1.2),(1,.5,.18),70,.3); point((5.3,1.2,gz(5,1)+1.2),(1,.5,.18),70,.3)
# wayside shrine under the oak
sx,sy=14.9,.5; sz=gz(sx,sy)
S.add(*box((sx,sy,sz+.15),(1.3,.9,.4),sub=6,jit=.06,rng=g),STONE); S.add(*box((sx,sy,sz+.8),(.62,.5,1.0),sub=7,jit=.05,rng=g),STONE*1.1); S.add(*box((sx,sy,sz+1.4),(1.0,.75,.2),sub=6,jit=.05,rng=g),STONE)
arch(S,g,sx,sy+.1,sz+1.45,.7,1.15,t=.17,d=.4); S.add(*box((sx,sy+.28,sz+1.95),(.75,.1,1.0),sub=5,jit=.03,rng=g),STONE*.8)
S.add(*tube(np.array([[0,0,0],[0,0,.32],[0,0,.5],[0,0,.58],[0,0,.7],[0,-.02,.78]])+[sx,sy+.02,sz+1.5],[.16,.12,.14,.06,.085,.03],10),STONE*1.5)
for i,(dx,h) in enumerate([(-.42,.2),(-.3,.12),(.33,.24),(.45,.14),(.2,.1)]): candle(Wd,F,sx+dx,sy-.28,sz+1.5,h,g)
for i in range(6): candle(Wd,F,sx+g.uniform(-.6,.6),sy-.42,sz+.35,g.uniform(.08,.2),g)
point((sx,sy-.6,sz+1.8),(1,.48,.16),55,.1); point((sx,sy-.7,sz+.6),(1,.48,.16),22,.1)
# stone bridge
def low(x): return -1.35+1.55*math.cos((x-22)/2.05*math.pi/2) if abs(x-22)<2.05 else -9
for side,yy in((-1,-3.35),(1,-.65)):
    for r in range(9):   # running-bond courses that follow the hump of the bridge
        xx=18.95+(r%2)*.2
        while xx<25.0:
            bw=g.uniform(.3,.56); cxx=xx+bw/2; zz=float(path_h(cxx))+.27-r*.27
            if zz>low(cxx)+.30 and zz>-1.5: S.add(*box((cxx,yy+g.normal(0,.02),zz),(bw*.965,.42,.262),ry=-math.atan(float(path_h(cxx+.1)-path_h(cxx-.1))/.2),sub=4,jit=.035,rng=g),STONE*g.uniform(.75,1.35)+np.array([-.04,.0,-.06])*np.clip(g.normal(.2,.5),0,1))
            xx+=bw
    for i in range(15):  # voussoirs around the arch
        a=(i+.5)/15*math.pi; S.add(*box((22-2.08*math.cos(a),yy-.03,-1.30+1.68*math.sin(a)),(.40,.48,.41),ry=-(math.pi/2-a),sub=4,jit=.03,rng=g),STONE*g.uniform(1.0,1.45))
    xx=18.95
    while xx<25.0: bw=g.uniform(.55,.8); cxx=xx+bw/2; S.add(*box((cxx,yy,float(path_h(cxx))+.47),(bw*.97,.56,.15),ry=-math.atan(float(path_h(cxx+.1)-path_h(cxx-.1))/.2),sub=5,jit=.035,rng=g),STONE*g.uniform(1.05,1.4)); xx+=bw
nx2=26; xs=np.linspace(18.9,25.1,nx2)
for i in range(nx2):
    for j in range(6): S.add(*box((xs[i]+(j%2)*.12,-3.1+j*.44,float(path_h(xs[i]))-.09),(.25,.42,.2),rz=g.normal(0,.05),sub=2,jit=.03,rng=g),np.array([.24,.19,.14])*g.uniform(.75,1.25))
for i in range(75):
    y=g.uniform(-18,9); sd=g.choice([-1,1]); x=float(stream_x(y))+sd*g.uniform(1.1,2.3); r=g.uniform(.1,.42); v,f,c=rock(g,r); 
    if -3.8<y<-.2 : continue
    S.add(v+[x,y,max(gz(x,y),-1.1)+r*.15],f,c)
for i in range(60):
    x,y=g.uniform(0,W),g.choice([g.uniform(-13,-4.2),g.uniform(.5,8)]); r=g.uniform(.06,.32); v,f,c=rock(g,r); 
    if abs(x-stream_x(y))>2: S.add(v+[x,y,gz(x,y)+r*.1],f,c)
# stone circle
for a in np.linspace(0,2*np.pi,9,endpoint=False)+.2:
    x=33.6+4.3*math.cos(a); y=1.6+3.0*math.sin(a)*(1 if math.sin(a)>0 else .55); 
    menhir(S,g,x,y,gz(x,y),g.uniform(1.9,3.3)*(1 if y>-.5 else .5),g.uniform(.65,.95),g.normal(0,.09))
S.add(*box((33.6,1.7,gz(33.6,1.7)+.35),(1.9,1.1,.35),sub=8,jit=.09,rng=g),STONE*1.05); S.add(*box((33.1,1.7,gz(33.6,1.7)+.08),(.4,.8,.4),sub=4,jit=.06,rng=g),STONE); S.add(*box((34.2,1.7,gz(33.6,1.7)+.08),(.4,.8,.4),sub=4,jit=.06,rng=g),STONE)
# the saint's open grave: ruined chapel, split slab, cold light
cx=48.8; cz=gz(cx,1.6)
arch(S,g,cx,3.4,cz-.1,3.0,5.4,t=.62,d=.8); arch(S,g,cx-3.7,3.5,cz-.1,2.3,3.9,t=.5,d=.7,upto=.35); arch(S,g,cx+3.7,3.5,cz-.1,2.3,3.9,t=.5,d=.7,upto=.75)
for i in range(16): 
    x=cx+g.uniform(-5,5); y=g.uniform(.3,3.0); S.add(*box((x,y,gz(x,y)+.12),g.uniform(.25,.6,3),rz=g.uniform(0,3),ry=g.uniform(-.4,.4),sub=4,jit=.06,rng=g),STONE*g.uniform(.8,1.2))
for k,(w,h) in enumerate([(4.4,.25),(3.7,.25)]): S.add(*box((cx,1.4,cz+.1+k*.25),(w,2.2-k*.4,h),sub=10,jit=.05,rng=g),STONE*1.05)
for dx,dy,w,d in[(0,-.62,2.6,.22),(0,.62,2.6,.22),(-1.3,0,.22,1.4),(1.3,0,.22,1.4)]: S.add(*box((cx+dx,1.4+dy,cz+.85),(w,d,.75),sub=7,jit=.045,rng=g),STONE*1.25)
v,f=box((0,0,0),(1.5,1.5,.2),sub=8,jit=.06,rng=g); S.add(v@rotm('y',.62).T+[cx-1.75,1.3,cz+.85],f,STONE*1.3); v,f=box((0,0,0),(1.25,1.5,.2),sub=8,jit=.06,rng=g); S.add(v@rotm('y',-.14).T+[cx+.85,1.45,cz+1.32],f,STONE*1.3)
F2=MB(); F2.add(*box((cx-.2,1.4,cz+.9),(2.2,1.0,.05)),(.25,.62,.9)); F2.obj('cold',mat_col('cold NOHAZE',emit=5)); point((cx-.3,1.3,cz+1.6),(.35,.7,1),130,.3); point((cx,2.7,cz+1.2),(.35,.7,1),60,.3)
# graves near the ruin
for i in range(7):
    x=40.2+i*.85+g.normal(0,.15); y=[1.0,2.3][i%2]+g.normal(0,.2)
    if x>45: x+=.4
    if 44.8<x<46.2: continue
    v,f=box((0,0,.4),(.5,.16,1.0),sub=6,jit=.04,rng=g); v[:,0]*=1-.6*np.clip((v[:,2]-.6)/.35,0,1)**2; S.add(v@rotm('y',g.normal(0,.13)).T+[x,y,gz(x,y)],f,STONE*g.uniform(.9,1.3))
S.obj('stones',stone); Wd.obj('wooden',wood); F.obj('flames',glow); WN.obj('windows',glow)
world(*SKY); sun(**SUN); haze(3,16,HAZE,.36)
ortho(W/2,2.05,W,int(W*PPM),1080,10); print('built',flush=True)
render('out/play.exr' if q==1 else 'out/play_t.exr',spp,int(q*100))
