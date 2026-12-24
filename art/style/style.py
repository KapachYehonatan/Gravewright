import sys; from passes import *
from PIL import Image,ImageDraw,ImageFont
R=np.random.default_rng
def hexc(h): return np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def nz(sh,sc,seed=0,oct=4):
    h,w=sh; o=np.zeros(sh,np.float32); a=.5; g=R(seed)
    for k in range(oct):
        n=max(2,int(h/sc*2**k)),max(2,int(w/sc*2**k)); o+=a*cv2.resize(g.random(n,np.float32),(w,h),interpolation=cv2.INTER_CUBIC); a*=.5
    return o/(1-.5**oct)
def blur(x,s): return cv2.GaussianBlur(x,(0,0),s)
def tri(p): f=p-np.floor(p); return np.abs(f*2-1)
class Sc:
    def __init__(s,k):
        d=load(f'out/{k}.exr'); s.k=k; s.__dict__.update(d); s.shape=s.id.shape; s.sh=np.clip(blur(s.sh,1.2)/1.05,0,1); s.m=lambda *i:np.isin(s.id,i); s.f=.42 if k=='map' else 1.
        z=np.where(s.id==0,1e3,np.minimum(s.z,1e3)); gz=np.abs(cv2.Laplacian(z.astype(np.float32),cv2.CV_32F)); s.de=(gz>(.5 if k!='map' else .3)).astype(np.float32)
        i=s.id.astype(np.float32); e=np.zeros(s.shape,np.float32); e[1:]=np.maximum(e[1:],i[1:]!=i[:-1]); e[:,1:]=np.maximum(e[:,1:],i[:,1:]!=i[:,:-1]); s.ie=e
        n=s.n; c=np.zeros(s.shape,np.float32); c[1:]=np.maximum(c[1:],1-(n[1:]*n[:-1]).sum(-1)); c[:,1:]=np.maximum(c[:,1:],1-(n[:,1:]*n[:,:-1]).sum(-1)); s.ce=((c>.25)&(s.id>0)).astype(np.float32)
        if k!='map': lf=s.m(6,7); s.sh[lf]=np.clip(s.sh[lf]*1.05+.12,0,1)
        s.chars=s.m(20,21,22,24)
        a=s.alb; r,g,b=a[...,0],a[...,1],a[...,2]; mu=a.mean(-1); s.cc=np.where(r>2.2*g,1,np.where(b>r*1.1,2,np.where(mu>.40,3,np.where(mu<.12,4,5))))*s.chars
    def leaves(s,ids,n,seed,minsh=0):
        ys,xs=np.nonzero(s.m(*ids)); g=R(seed); k=g.integers(0,len(ys),n); y,x=ys[k],xs[k]; o=np.argsort(-s.z[y,x]); y,x=y[o],x[o]; q=s.n[y,x]; an=np.arctan2(-(q[:,2]*.8+.05),q[:,0])+g.normal(0,.45,n); return y,x,an,s.sh[y,x],s.alb[y,x],g
def leafpoly(x,y,a,l,w):
    c,s=np.cos(a),np.sin(a); P=[(0,0),(.3*l,w),(.65*l,w*.8),(l,0),(.65*l,-w*.8),(.3*l,-w)]; return np.array([[x+p*c-q*s,y+p*s+q*c] for p,q in P])
def stamp(img,x,y,a,l,w,col): cv2.fillPoly(img,[np.round(leafpoly(x,y,a,l,w)*16).astype(np.int32)],col,cv2.LINE_AA,4)
def fin(x,p,r=1.5): h,w=x.shape[:2]; x=cv2.resize(np.clip(x,0,1),(int(w/r),int(h/r)),interpolation=cv2.INTER_AREA); cv2.imwrite(p,(x[...,::-1]*255+.5).astype(np.uint8))
def warp(x,amp,sc,seed):
    h,w=x.shape[:2]; X,Y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32)); return cv2.remap(x,X+(nz((h,w),sc,seed,2)-.5)*amp,Y+(nz((h,w),sc,seed+1,2)-.5)*amp,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)

# ============ A: carved woodcut ============
def woodcut(s):
    H,W=s.shape; P={k:hexc(v) for k,v in dict(paper='#EBDDBE',ink='#1B1714',mad='#B8321F',och='#DD9A2B',ver='#5C8F78',ind='#2C4C6E',ros='#D9836A',brn='#A8693A').items()}
    al=s.alb; C=np.zeros((H,W,3),np.float32)+P['paper']; put=lambda m,c:C.__setitem__(m,P[c])
    if s.k=='battle': put(s.m(0),'och')
    g=s.m(1); road=al[...,0]>.5; 
    if s.k=='map': put(g,'paper'); put(g&(al[...,2]>.56),'och')
    else: put(g,'och')
    put(g&road,'paper'); put(s.m(3),'ind'); put(s.m(4),'ver'); put(s.m(5),'paper'); put(s.m(6),'mad'); put(s.m(6)&(al[...,0]>.62),'och'); put(s.m(6)&(al[...,0]>.62)&False,'ros'); put(s.m(7),'ver'); put(s.m(8),'brn'); put(s.m(9),'ind'); put(s.m(9)&(al[...,0]>.9),'ver'); put(s.m(10),'paper'); put(s.m(11,23),'paper'); put(s.m(12),'brn'); put(s.m(13),'ver'); put(s.m(15),'paper'); put(s.m(16),'brn'); put(s.m(17),'mad')
    if s.k!='map': put(s.m(6)&(al[...,0]>.62),'ros')
    for v,c in((1,'mad'),(2,'ind'),(3,'paper'),(4,'ink'),(5,'brn')): put(s.cc==v,c)
    # misregistered colour, uneven ink
    C=np.roll(C,(5,-6),(0,1)); g1=nz((H,W),7,1,3)[...,None]; g2=nz((H,W),240,2)[...,None]; C=C+(P['paper']-C)*(np.clip((g1-.66)*5,0,.75)+np.clip((g2-.55)*.8,0,.3))
    K=np.zeros((H,W),np.float32); x,y,z=[s.pos[...,i] for i in range(3)]; nw=nz((H,W),90,4,3); f=s.f; dk=1-s.sh
    scr=np.mgrid[0:H,0:W].astype(np.float32); sy,sx=scr
    def cut(m,ph,k,b=.0): K[m]=np.maximum(K[m],(tri(ph[m])<np.clip((dk[m]-b)*k,0,.96)).astype(np.float32))
    cut(g&~road,(sy+sx*.12)/(13)+nw*5,1.5,.18); cut(g&road,(sy)/(13)+nw*5,1.3,.25)
    rockp=(sy-sx*.7)/11+nw*3; cut(s.m(4),rockp,1.6,.12); cut(s.m(5),sy/9+nw*2,1.8,.1); cut(s.m(8),(sx*.9+sy*.25)/10+nw*2,1.25,.2); cut(s.m(12,16),(sx*.9-sy*.5)/11+nw*6,1.55,.05); cut(s.m(9),(sx*.4+sy)/9,1.2,.35); cut(s.m(10,15),(sx+sy)/9,1.4,.3); cut(s.m(7),(sx*.5+sy)/11+nw*4,1.6,.1); cut(s.chars&(s.cc!=4),(sx*.75+sy*.6)/8+nw*2,1.45,.3); cut(s.m(6),(sx*.3+sy)/12+nw*4,1.2,.45)
    if s.k!='map':  # shingles, monster bark
        rs=s.m(9); K[rs]=np.maximum(K[rs],s.ce[rs]*.0)
    w=s.m(3); wv=tri(sy/22+nw*4+np.sin(sx/40.)*.22); C[w&(wv>.8)]=P['paper']; K[w&(wv<.25)]=1
    E=np.maximum(np.maximum(s.ie,s.de),s.ce*(~s.m(1,3,6,13))); big=cv2.dilate(np.maximum(s.ie,s.de),np.ones((3 if s.k=='map' else 5,)*2,np.uint8)); sm=cv2.dilate(E,np.ones((2,2) if s.k=='map' else (3,3),np.uint8)); K=np.maximum(K,np.maximum(big,sm))
    if s.k!='map': K=np.maximum(K,cv2.dilate(s.ie*0+cv2.morphologyEx(s.chars.astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8)).astype(np.float32),np.ones((5,5),np.uint8)))
    K=warp(K,7*f+2,26,9); Ki=(np.clip(K,0,1)*255).astype(np.uint8).copy(); Ci=(np.clip(C,0,1)*255).astype(np.uint8).copy()
    # carved leaves
    n=2600 if s.k=='map' else 11000; y_,x_,a_,l_,al_,g=s.leaves([6],n,5); L=(9 if s.k=='map' else 34)
    for yy,xx,aa,ll,aq in zip(y_,x_,a_,l_,al_):
        q=g.uniform(.7,1.25)*L
        if ll<.5: stamp(Ki,xx,yy,aa,q,q*.24,255)
        else: stamp(Ki,xx,yy,aa,q*1.12,q*.34,255); stamp(Ki,xx,yy,aa,q,q*.21,0); 
        if ll>.72 and g.random()<.55: stamp(Ci,xx,yy,aa,q,q*.21,tuple(int(v*255) for v in P['paper']))
    y_,x_,a_,l_,al_,g=s.leaves([7],n//(4 if s.k!='map' else 1),6)
    for yy,xx,aa,ll in zip(y_,x_,a_,l_): stamp(Ki,xx,yy,1.57+g.normal(0,.35),L*.9,L*.1,255 if ll<.6 else 0)
    if s.k=='battle': suns(Ki,Ci,s,P)
    # gouge ticks on open ground
    m=(g:=R(8)); ys,xs=np.nonzero(s.m(1)&(s.sh>.6)); 
    for k in g.integers(0,len(ys),500 if s.k!='map' else 900): stamp(Ki,xs[k],ys[k],g.normal(0,.12),(34 if s.k!='map' else 16)*g.uniform(.5,1.2),2.2 if s.k!='map' else 1.3,255)
    K=Ki.astype(np.float32)/255; C=Ci.astype(np.float32)/255; worn=np.clip((nz((H,W),5,12,2)-.74)*6,0,.8)*np.clip((nz((H,W),160,13)-.35)*3,0,1); K=blur(K,.8)*(1-worn)
    out=C*(1-K[...,None])+P['ink']*K[...,None]; return out*(1-.07*nz((H,W),3,14,1)[...,None])
def suns(Ki,Ci,s,P):
    H,W=s.shape; sky=s.id==0; cx,cy,r=1330,330,170; Y,X=np.mgrid[0:H,0:W]; d=np.hypot(X-cx,Y-cy); an=np.arctan2(Y-cy,X-cx); m=sky&(d>r*1.05); ray=tri(an/(2*np.pi)*46)
    Ci[sky]=(P['och']*255).astype(np.uint8); Ci[m&(ray>.5)]=(P['paper']*255).astype(np.uint8); Ki[m&(ray<.16*np.clip(d/500,.5,1.5))&(d<1500)]=255; q=sky&(np.abs(d-r)<7); Ki[q]=255; Ci[sky&(d<r)]=(P['mad']*255).astype(np.uint8)
    T=np.zeros_like(Ki)
    for sx in(-1,1):
        cv2.ellipse(T,(cx+sx*42,cy-18),(22,11),0,0,360,255,4,cv2.LINE_AA); cv2.circle(T,(cx+sx*42,cy-18),6,255,-1,cv2.LINE_AA); cv2.ellipse(T,(cx+sx*42,cy-34),(30,14),0,200,340,255,6,cv2.LINE_AA); cv2.ellipse(T,(cx+sx*62,cy+26),(16,16),0,0,360,255,3,cv2.LINE_AA)
    cv2.polylines(T,[np.array([[cx-8,cy-30],[cx-12,cy+22],[cx+10,cy+24]])],False,255,5,cv2.LINE_AA); cv2.ellipse(T,(cx,cy+46),(26,10),0,10,170,255,6,cv2.LINE_AA); T[~sky]=0; Ki[:]=np.maximum(Ki,T)

# ============ B: lacquer miniature ============
def lacquer(s):
    H,W=s.shape; h=hexc; gold=h('#F2C66B'); al=s.alb; bk=h('#07080B'); C=np.zeros((H,W,3),np.float32)+bk; sh=s.sh; nw=nz((H,W),120,4,3); sy,sx=np.mgrid[0:H,0:W].astype(np.float32); f=s.f
    def glaze(m,lo,mid,hi,a=.12,b=.55,c=.95):
        t=sh[m][:,None]; u=ss(a,b,t); v=ss(b,c,t); C[m]=(h(lo)*(1-u)+h(mid)*u)*(1-v)+h(hi)*v
    g=s.m(1); road=al[...,0]>.5; glaze(g,'#050709','#0B1716','#17302A'); 
    if s.k=='map': glaze(g,'#0A1212','#1C3A33','#3C6350',.2,.6,1.)
    else: glaze(g&(al[...,2]>.5),'#050709','#0E1D22','#1D3B40')
    st=np.floor((cv2.resize(nz((H*3,W//3),110,21,3),(W,H))+sh*.35)*7)/7; q=g&road; C[q]=(h('#5E2A22')*(1-st[q][:,None])+h('#E9A777')*st[q][:,None])*(.35+.75*sh[q][:,None])
    glaze(s.m(3),'#06202B','#0E4A5C','#1E7C8A',.0,.4,1.); 
    lev=np.floor((al[...,1]+nw*.35)*5)/5; r=s.m(4); base=np.where((al[...,0]>.5)[...,None],h('#8F4B4F'),h('#3E6F7C')); C[r]=base[r]*(.16+1.0*lev[r][:,None])*(.35+.8*sh[r][:,None])+h('#F3C9A0')*np.clip(lev[r][:,None]-.62,0,1)*1.1*sh[r][:,None]
    glaze(s.m(5),'#160B0A','#5B3326','#C58B5C'); bi=s.m(5)&(al.mean(-1)>.4); glaze(bi,'#2A2A33','#A9A7A0','#FFF3DC')
    v=al[...,0]; m=s.m(6); glaze(m&(v<=.42),'#1C0407','#9C1D1B','#EC5A35'); glaze(m&(v>.42)&(v<=.74),'#1D0B04','#B35A16','#F6A93C'); glaze(m&(v>.74),'#031613','#0F6A5C','#4FC3A0')
    glaze(s.m(7),'#03100F','#0C4A47','#3B9C8A'); glaze(s.m(8),'#180A07','#7A3D20','#D98C4A'); glaze(s.m(9),'#1C0407','#A8201C','#EE5B3A'); rt=s.m(9)&(al[...,0]>.93); glaze(rt,'#062028','#12707A','#5BC4BD'); glaze(s.m(10),'#4B2B12','#E0A84E','#FFF0C4',.05,.45,.9); C[s.m(11,23)]=h('#FFD98A'); glaze(s.m(12),'#170A08','#6E3A22','#C98A52'); glaze(s.m(13),'#04100D','#17564A','#66B08A'); glaze(s.m(15),'#2C1D18','#C79A68','#FFF1CF',.05,.45,.95); glaze(s.m(16),'#0B0608','#3A1E2B','#8A4A55'); C[s.m(17)]=h('#F0503A')
    for v,c in((1,('#3A0508','#D1241C','#FF6A3D')),(2,('#04202C','#12708A','#58C6CF')),(3,('#4C3420','#E8CB96','#FFF6DC')),(4,('#0C0A10','#2E2738','#6F5F7C')),(5,('#24110A','#8E5029','#E0A462'))): glaze(s.cc==v,*c,a=.05,b=.4,c=.85)
    # soft light pools
    gm=s.m(11,23).astype(np.float32); q=cv2.resize(gm,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA); gl=np.minimum(cv2.resize(blur(q,14)*1.6+blur(q,45)*4,(W,H)),1.1)[...,None]; C=C*(1+np.minimum(gl,.5)*.5)+h('#FF9A3C')*gl*(.20 if s.k!='map' else .10)
    G=np.zeros((H,W),np.float32)
    def lines(m,ph,w,lo=.45): G[m]=np.maximum(G[m],((tri(ph[m])<w)*ss(lo,lo+.3,sh[m])))
    lines(s.chars,(sx*.8+sy*.35)/9+nw*3,.16,.5); lines(s.m(8),sy/1e9+s.pos[...,2]*(3.6 if s.k!='map' else 9),.10,.5); lines(s.m(16),(sx*.7-sy*.6)/17+nw*7,.13,.38); lines(s.m(4),(sx*.9+sy*.5)/(15)+nw*4,.12,.5)
    w=s.m(3); G[w]=np.maximum(G[w],(tri(sy[w]/26+nw[w]*4+np.sin(sx[w]/46.)*.28)<.11)*.75)
    if s.k!='map': G[g&~road]=np.maximum(G[g&~road],(tri(nw[g&~road]*9)<.045)*.28*sh[g&~road])
    lit=np.clip(s.n[...,2]*.7-s.n[...,0]*.35+.35,0,1); E=cv2.dilate(np.maximum(s.ie,np.maximum(s.de,s.ce*(~s.m(1,3,6,13)))),np.ones((2,2),np.uint8)); G=np.maximum(G,E*np.where(s.chars|s.m(9,10,15),.95,.6)*(.25+.75*lit)*np.where(s.m(1,3),.25,1))
    if s.k!='map': G=np.maximum(G,cv2.dilate(cv2.morphologyEx(s.chars.astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8)).astype(np.float32),np.ones((2,2),np.uint8))*.9)
    Ci=(np.clip(C,0,1)*255).astype(np.uint8).copy(); n=3200 if s.k=='map' else 17000; L=8 if s.k=='map' else 24
    y_,x_,a_,l_,al_,g_=s.leaves([6],n,5)
    for yy,xx,aa,ll in zip(y_,x_,a_,l_):
        q=g_.uniform(.7,1.3)*L; c=Ci[yy,xx].astype(float); k=.55+1.05*ll; c=np.clip(c*k+18*ll,0,255); stamp(Ci,xx,yy,aa,q,q*.2,tuple(int(t) for t in c))
        if ll>.42 and g_.random()<.62: stamp(Ci,xx,yy,aa+.1,q*.95,max(.7,q*.035),tuple(int(t) for t in gold*255*(.45+.55*ll)))
    y_,x_,a_,l_,al_,g_=s.leaves([7],n//(3 if s.k!='map' else 1),6)
    for yy,xx,aa,ll in zip(y_,x_,a_,l_):
        if ll>.35: stamp(Ci,xx,yy,1.57+(g_.normal(0,.5)),L*1.0,max(.7,L*.045),tuple(int(t) for t in (gold*.75+h('#7CE0C0')*.25)*255*(.3+.7*ll)))
    C=Ci.astype(np.float32)/255
    if s.k=='battle': C=lsky(C,s,gold)
    if s.k!='map':  # gold tufts
        ys,xs=np.nonzero(s.m(1)&~road&(sh>.45)); g_=R(9); T=np.zeros((H,W),np.uint8)
        for k in g_.integers(0,len(ys),1500):
            for a in(-.5,-.15,.2,.55): stamp(T,xs[k],ys[k],-1.57+a+g_.normal(0,.1),g_.uniform(9,20),1.1,150)
        G=np.maximum(G,T/255*.7)
    G=G[...,None]*(.8+.4*nz((H,W),40,30,2)[...,None]); C=C*(1-np.clip(G,0,1))+gold*np.clip(G,0,1); vg=cv2.resize(blur(cv2.resize(G[...,0],None,fx=.25,fy=.25),6),(W,H))[...,None]*.22; C=C+vg*h('#FFB45A')
    return C*(.97+.05*nz((H,W),6,31,2)[...,None])
def lsky(C,s,gold):
    H,W=s.shape; T=np.zeros((H,W,3),np.uint8); g=R(2); cx,cy=1330,330
    Y,X=np.mgrid[0:H,0:W].astype(np.float32); d=np.hypot(X-cx,Y-cy); base=np.stack([.03+.16*np.exp(-d/420),.045+.07*np.exp(-d/420),.10+.03*np.exp(-d/420)],-1)
    G=lambda k:tuple(int(v*255*k) for v in gold)
    for i in range(72):
        a=i/72*6.283; r1=250 if i%2 else 330
        cv2.line(T,(int(cx+math_c(a)*150),int(cy+math_s(a)*150)),(int(cx+math_c(a)*r1),int(cy+math_s(a)*r1)),G(.75),2 if i%2 else 3,cv2.LINE_AA)
    cv2.circle(T,(cx,cy),128,(222,70,36),-1,cv2.LINE_AA); cv2.circle(T,(cx,cy),128,G(1),4,cv2.LINE_AA); cv2.circle(T,(cx,cy),112,G(.8),2,cv2.LINE_AA)
    for i in range(24): a=i/24*6.283; cv2.ellipse(T,(int(cx+math_c(a)*88),int(cy+math_s(a)*88)),(18,7),np.degrees(a),0,360,G(.9),2,cv2.LINE_AA)
    for bx,by,sc,dr in((620,170,1.1,1),(1010,95,.8,-1),(2080,150,1.15,-1),(2420,330,.9,1),(300,330,.9,1),(1900,390,.7,1)):   # curled clouds
        for j in range(6):
            x0=bx+dr*j*62*sc; y0=by+(j%2)*26*sc; r=(58-j*5)*sc; cv2.circle(T,(int(x0),int(y0)),int(r),(22,48+j*4,66+j*6),-1,cv2.LINE_AA)
            t=np.linspace(0,5.2*np.pi/1.6,50); rr=r*(1-t/t[-1]*.86); P=np.stack([x0+np.cos(t*dr+2.6)*rr,y0+np.sin(t*dr+2.6)*rr],-1); cv2.polylines(T,[np.round(P*8).astype(np.int32)],False,G(.95),3,cv2.LINE_AA,3)
    for i in range(130): x,y=g.integers(0,W),int(g.random()**1.4*600); cv2.drawMarker(T,(int(x),y),G(g.uniform(.4,1)),cv2.MARKER_CROSS,int(g.uniform(5,14)),1,cv2.LINE_AA)
    t=T.astype(np.float32)/255; a=np.clip(t.max(-1,keepdims=True)*1.6,0,1); sk=base*(1-a)+t*a+0; m=blur((s.id==0).astype(np.float32),.8)[...,None]; return C*(1-m)+sk*m
from math import cos as math_c,sin as math_s

# ============ C: ink on old letters ============
TXT="My child, they tell me the snow has covered the stone again. I had a man clear it. I do not know your face, so I write to the one I made for you. You would be tall by now. You would argue with me. I kept the blue cup, and the key to the small door. The war is no nearer its end and no one here remembers how it began. If I were brave I would have asked her. I was not brave. I ask you instead, every winter, and the wind answers for you. Forgive the hand, my fingers are cold. There was a night with a lantern in the lower garden and she laughed at my boots. That is the whole of what I own. K.   ".replace('  ',' ')
def paper(H,W,seed=1,ta=.34,size=46):
    h=hexc; b=h('#E8D7B2')*(1-.0)+0; P=np.zeros((H,W,3),np.float32)+b; P*=(.90+.16*nz((H,W),500,seed)[...,None]); P*=(.96+.07*nz((H,W),6,seed+1,3)[...,None]); fb=cv2.resize(R(seed).random((H,W//14),np.float32),(W,H)); P*=(.985+.03*fb[...,None])
    im=Image.new('L',(W+600,H+500),0); d=ImageDraw.Draw(im); f=ImageFont.truetype('out/marck.ttf',size); words=(TXT*12).split(); y=10; i=0; g=R(seed)
    while y<H+440:
        x=20+g.integers(0,30); 
        while x<W+560: w=words[i%len(words)]+' '; d.text((x,y+g.normal(0,1.2)),w,font=f,fill=int(g.uniform(150,255))); x+=d.textlength(w,font=f); i+=1
        y+=int(size*1.32)
    T=np.array(im.rotate(-3,resample=Image.BICUBIC))[240:240+H,300:300+W].astype(np.float32)/255; P=P*(1-ta*T[...,None]*(1-h('#5A4030')))
    Y,X=np.mgrid[0:H,0:W].astype(np.float32)
    for q,ax in((W*.335,X),(W*.668,X),(H*.5,Y)):   # folds
        e=ax-q+(nz((H,W),300,int(q),2)-.5)*10; P*=(1-.13*np.exp(-np.abs(e)/7)-.05*np.exp(-np.maximum(e,0)/70)*(e>0))[...,None]; P+=(.05*np.exp(-np.abs(e+7)/4))[...,None]
    ed=np.minimum(np.minimum(X,W-X),np.minimum(Y,H-Y))+nz((H,W),160,8)*90; P*=(1-.32*np.exp(-ed/70))[...,None]*np.array([1,1,1]); return P
def letters(s):
    H,W=s.shape; h=hexc; al=s.alb; sh=s.sh; f=s.f; P=paper(H,W,ta=.20 if s.k!='map' else .12); sy,sx=np.mgrid[0:H,0:W].astype(np.float32); nw=nz((H,W),110,4,3)
    A=np.zeros((H,W,3),np.float32)+1; D=np.zeros((H,W),np.float32)   # transmittance colour, density
    def wash(m,c,d): A[m]=h(c); D[m]=d
    g=s.m(1); road=al[...,0]>.5; wash(g,'#B9A871',.42); wash(g&(al[...,2]>.52),'#A79A5E',.55); wash(g&road,'#E7CFA0',.25); wash(s.m(3),'#5E8C99',.95); wash(s.m(4),'#8D8A8C',.75); wash(s.m(5),'#7B5B45',.7); wash(s.m(5)&(al.mean(-1)>.4),'#F0E6D0',.15)
    v=al[...,0]; m=s.m(6); wash(m,'#C9822F',.95); wash(m&(v<=.4),'#A9512C',.95); wash(m&(v>.78),'#C7A544',.9); wash(s.m(7),'#4F6B5E',.95); wash(s.m(8),'#8C6444',.85); wash(s.m(9),'#5B6470',.95); wash(s.m(9)&(v>.7),'#78706C',.9); wash(s.m(10),'#F1E6CC',.1); wash(s.m(11,23),'#F2B63C',1.); wash(s.m(12),'#7C5C44',.8); wash(s.m(13),'#7F8A55',.8); wash(s.m(15),'#E6D7B4',.3); wash(s.m(16),'#4A3A38',1.05); wash(s.m(17),'#B4231B',1.)
    for v_,c,d in((1,'#B3201A',1.15),(2,'#3F6A78',1.),(3,'#EFE2C4',.25),(4,'#3E3535',.95),(5,'#80573B',.9)): wash(s.cc==v_,c,d)
    lit=np.clip(1.32-sh,0.12,1.2); dens=D*(.42+.85*lit); T=(1-np.clip(dens,0,1.25)[...,None]*(1-A)); 
    q=.5; Ts=cv2.resize(T,None,fx=q,fy=q,interpolation=cv2.INTER_AREA); Ts=warp(Ts,9*f+2,60,40); Tb=blur(Ts,3.2*f+.6); T=cv2.resize(Ts*.62+Tb*.38,(W,H))
    gr=nz((H,W),5,41,3); pool=nz((H,W),170,42,4); T=1-(1-T)*np.clip(.62+.75*pool+.35*(gr-.5),.3,1.35)[...,None]
    e=blur(np.maximum(s.ie,s.de),2.4*f+.6); T*=(1-.5*np.clip(warp(e,8,50,43)*2,0,.5)*.6)[...,None]; shd=ss(.62,.18,sh)*(s.id>0); T*=(1-shd[...,None]*(1-h('#7D7A93'))*.62)
    # leaf dabs
    Ti=(np.clip(T,0,1)*255).astype(np.uint8).copy(); n=2600 if s.k=='map' else 12000; L=8 if s.k=='map' else 22; pal=[h(c)*255 for c in('#B85A2A','#D08F35','#A3402A','#CBA64B','#8E5A33')]; y_,x_,a_,l_,al_,g_=s.leaves([6],n,5)
    for yy,xx,aa,ll,aq in zip(y_,x_,a_,l_,al_): c=pal[int((aq[0]*3+g_.random()*2))%5]*(.55+.55*ll); c=c*.62+Ti[yy,xx]*.38; stamp(Ti,xx+g_.normal(0,5*f),yy+g_.normal(0,5*f),aa,L*g_.uniform(.6,1.2),L*.24,tuple(int(min(255,t)) for t in c))
    T=Ti.astype(np.float32)/255
    I=np.zeros((H,W),np.float32); pr=nz((H,W),60,50,3)
    big=cv2.dilate(np.maximum(s.ie,s.de),np.ones((2,2) if s.k=='map' else (3,3),np.uint8)); fine=s.ce*(~s.m(1,3,6,13)); I=np.maximum(big*np.clip(pr*2.1-.15,.35,1),fine*np.clip(pr*1.7-.3,0,.8)); I=np.where(s.m(1,3)&(s.ie==0),I*.5,I)
    def hat(m,ph,b,k=.9): I[m]=np.maximum(I[m],(tri(ph[m])<np.clip((1-sh[m]-b)*k,0,.42))*.75)
    hat(~s.m(0,1,3,11)&~s.chars,(sx+sy*.9)/9+nw*2,.42); hat(~s.m(0,1,3,11),(sx-sy)/9+nw*2,.62); hat(s.m(16),(sx*.7-sy*.8)/8+nw*7,.15,1.); w=s.m(3); I[w]=np.maximum(I[w],(tri(sy[w]/24+nw[w]*4)<.07)*.6*(pr[w]>.45))
    I=warp(I,5*f+1,30,51); Ii=(np.clip(I,0,1)*255).astype(np.uint8).copy(); y_,x_,a_,l_,al_,g_=s.leaves([6,7],n//3,7)
    for yy,xx,aa,ll in zip(y_,x_,a_,l_): stamp(Ii,xx,yy,aa,L*.8,.9,int(210*(1.1-ll*.6)))
    I=blur(Ii.astype(np.float32)/255,.7)
    # the world fades to unwritten paper
    Y,X=sy/H,sx/W; edge=np.minimum(np.minimum(X/.13,(1-X)/.13),np.minimum(Y/.16,(1-Y)/.13)) if s.k!='map' else np.minimum(np.minimum(X/.08,(1-X)/.08),np.minimum(Y/.05,(1-Y)/.08)); vis=ss(.12,.62,edge+(nz((H,W),190,60,5)-.5)*1.5)
    if s.k=='map': pass
    vis=np.where(s.id==0,0,vis) if s.k!='battle' else vis; ink=h('#2A1A14')
    if s.k=='battle':
        T[s.id==0]=1; cx,cy=1330,330; d=np.hypot(sx-cx,sy-cy)+(nz((H,W),80,61)-.5)*26; ring=np.exp(-((d-150)/9)**2)*.75+.42*(d<150); sk=(s.id==0); T=np.where(sk[...,None],1-ring[...,None]*(1-h('#B3341F')),T); cl=ss(.52,.7,nz((H,W),330,62,5))*sk; T*=(1-cl[...,None]*(1-h('#8FA0A8'))*.8); 
    v=vis[...,None]; out=P*(1-v*(1-T)); iv=np.clip(vis*1.2+ss(.0,.3,edge+(nz((H,W),190,60,5)-.5)*1.5)*.45,0,1); a=(I*iv)[...,None]*.92; out=out*(1-a)+ink*a
    for i in range(60):   # ink spatter
        g=R(100+i); x,y,r=g.integers(0,W),g.integers(0,H),g.exponential(3)+1; 
        if min(x,W-x,y*1.6,(H-y)*1.6)<420: cv2.circle(out,(int(x),int(y)),int(r),tuple(float(t) for t in ink*1.2),-1,cv2.LINE_AA)
    return out
if __name__=='__main__':
    for k in sys.argv[2:]:
        s=Sc(k)
        for n,fn in(('a',woodcut),('b',lacquer),('c',letters)):
            if n in sys.argv[1]: fin(fn(s),f'out/{n}_{k}.png'); print(n,k,flush=True)
    
