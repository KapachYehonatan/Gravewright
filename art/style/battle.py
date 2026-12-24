from base import *
s=reset(); g=R(5); B=Bag(); W=17.
def hf(x,y): x=np.asarray(x,float); y=np.asarray(y,float); return fbm(x*.2,y*.25,3)*.5*np.clip((np.abs(y-.2)-1.2)/2,0,1)+np.clip(y-9,0,40)*.05+np.clip((y-14)/14,0,1)*(fbm(x*.09+3,y*.05,3)*3)
n=360; X,Y=np.meshgrid(np.linspace(-26,26,n),np.r_[np.linspace(-5,10,170),np.linspace(10.2,46,110)]); v,f=strip(np.stack([X,Y,hf(X,Y)],-1))
rr=np.abs(Y-.2+fbm(X*.4,Y*.4,3)*.8); B['ground'].add(v,f,np.stack([np.clip((1.7-rr)/.5,0,1),np.ones_like(X),fbm(X*.35,Y*.35,3)*.5+.5],-1).reshape(-1,3))
h1=lambda x,y:float(hf(x,y))
for x,y,h in((-9.5,7.5,8.5),(-11.5,3,8),(-12.5,12,9),(11,5,8.5),(13,11,9),(10.2,14,8)): clump_tree(B,g,x,y,h1(x,y),h,'leafA',15,g.normal(0,.5),birch=True)
for i in range(46):
    x,y=g.uniform(-30,30),g.uniform(20,40)
    if abs(x+1.5)<7.5 and y<33: continue
    fir(B,g,x,y,h1(x,y),g.uniform(4,7.5))
izba(B,g,-5.2,22,h1(-5.2,22),4.4,3.8,2.2,3,rz=.3); chapel(B,g,-.8,26,h1(-.8,26),.95); izba(B,g,3.6,24,h1(3.6,24),4.2,3.6,2.2,2.9,rz=-.35)
idol(B,g,-7.2,5.0,h1(-7.2,5.0),2.6); 
for x,y in((-1.2,3.4),(.2,4.4),(-2.6,5.2),(-4.6,6.4),(-.6,7.0),(7.2,3.6)): grave(B,g,x,y,h1(x,y),1.0)
for i in range(16): x,y=g.uniform(-9,9),g.choice([-2.9,2.4])+g.normal(0,.4); v,f,_=rock(g,g.uniform(.15,.42)); B['rock'].add(v+[x,y,h1(x,y)],f,(g.random(),.5,.5))
P=np.c_[g.uniform(-9,9,260),np.r_[g.uniform(-3.6,-2.2,40),g.uniform(2.0,11,220)]]; plants(B,g,[(x,y,h1(x,y)) for x,y in P],.42)
monster(B,g,3.7,1.3,0,1.16); B.flush(); M=CM(); STY['sava']['s']=1.12; STY['tur']['s']=1.2
build('sava',dict(BASE,fr=(.42,0),fl=(-.42,.0),lean=.2,pz=-.08,hand=(.36,-.2,1.12),wa=.42,sway=.45,bil=.5,ph=1),M,math.radians(8),(-2.0,-2.3,0))
build('tur',dict(BASE,fr=(.3,0),fl=(-.3,0),lean=.12,pz=-.04,hand=(.42,-.24,1.0),wa=1.15,sway=.25,bil=.25,ph=2),M,math.radians(0),(-3.9,.9,0))
world((1,1,1),.55); sun(75,24,(1,1,1),2.6,3); sun(-125,40,(1,1,1),1.3,8); o=ortho(0,2.5,W,2880,1296,9,40); o.data.type='PERSP'; o.data.angle=math.radians(56)
from mathutils import Vector
o.location=(-3.2,-11.6,1.6); o.rotation_euler=(Vector((-.1,1.5,2.45))-o.location).to_track_quat('-Z','Y').to_euler()
go('out/battle.exr',int(sys.argv[2]) if len(sys.argv)>2 else 40,int(sys.argv[1]) if len(sys.argv)>1 else 100)
