from cast2 import *; import kit; from kit import izba,chapel,grave,idol,Bag
Q=float(sys.argv[1]) if len(sys.argv)>1 else .3; SPP=int(sys.argv[2]) if len(sys.argv)>2 else 8
s=reset(); g=R(5); M=kit.mats(); B=Bag(); WIND=(-1,.25,.1,260,3)
def hf(x,y):
    x=np.asarray(x,float); y=np.asarray(y,float); fl=np.clip((np.abs(y-.2)-1.4)/2.5,0,1); h=fbm(x*.22,y*.22,3)*.7*fl+fbm(x*1.1,y*1.1,3)*.10+np.clip(y-7,0,60)*.045; rut=np.exp(-((y-.55+.25*np.sin(x*.4))/.16)**2)+np.exp(-((y+.75+.25*np.sin(x*.4))/.16)**2); return h-rut*.07*(1-fl)
def col(X,Y,Z):
    p=np.clip((2.2-np.abs(Y-.2+fbm(X*.5,Y*.5,3)*1.4))/.9,0,1)[...,None]; n=fbm(X*.6,Y*.6,4)[...,None]; return np.clip((np.array([.055,.040,.028])*(1+n*.8))*p+(np.array([.085,.075,.030])*(1+n)+np.array([.03,.008,0])*np.clip(n*2,0,1))*(1-p),0,1)
X,Y=np.meshgrid(np.linspace(-22,22,520),np.r_[np.linspace(-6,9,300),np.linspace(9.2,60,130)]); kit.terrain(X,Y,hf,col,kit.wet_mud()); z1=lambda x,y:float(hf(x,y))
mb=MB(); mb.add([[-22,-3,-.055],[22,-3,-.055],[22,3,-.055],[-22,3,-.055]],[[0,1,2],[0,2,3]],(0,0,0)); mb.obj('pool',kit.pool())
n=330000; x=g.uniform(-13,13,n); y=-4.5+(g.random(n)**1.6)*20; z=hf(x,y); w=np.abs(y-.2+fbm(x*.5,y*.5,3)*1.4); k=(w>1.9+g.normal(0,.35,n))&(g.random(n)<.35+fbm(x*.8,y*.8,3)*1.5+.2)&~((y<-2.6)&(g.random(n)<.8)); x,y,z=x[k],y[k],z[k]; hue=np.clip(.55+fbm(x*.35,y*.35,3)*1.6+g.normal(0,.15,len(x)),0,1)[:,None]; mb=MB(); mb.add(*grass(np.c_[x,y,z-.02],.16+.30*np.clip(fbm(x*.6,y*.6,2)+.45,0,1),np.array([.075,.085,.03])*(1-hue)+np.array([.26,.19,.075])*hue,g)); mb.obj('grass',M['grass'])
n=26000; x=g.uniform(-11,11,n); y=g.uniform(-4.5,12,n); z=hf(x,y)+.02; pal=np.array([[.42,.17,.03],[.5,.3,.05],[.3,.08,.02],[.2,.10,.04]]); v,f,c=leaf_cards(np.c_[x,y,z],g.uniform(.05,.10,n),pal[g.integers(0,4,n)]*g.uniform(.5,1.1,(n,1)),g,up=2.5); v[:,2]=np.repeat(z,4)+(v[:,2]-np.repeat(z,4))*.3; mb=MB(); mb.add(v,f,c); mb.obj('litter',M['leaf'],False)
T=kit.forest(M); fr=kit.fir2(M,g)
for t,x,y,sc in(('birch',-7.4,4.5,1),('birch2',-9.0,7.5,1.1),('birch',-5.9,9.5,1.),('oak',-12.5,11,1.),('dead',7.8,5.5,1.05),('birch2',10.2,8.5,1.1),('birch',8.6,12,1.15),('gold',14,14,1.),('dead',-1.9,15,1.0),('birch2',-8.2,1.9,1.)): put_tree(T[t],x,y,z1(x,y)-.1,sc,g.uniform(0,6))
for i in range(60):
    x,y=g.uniform(-34,34),g.uniform(24,58)
    if abs(x+3)<11 and y<49: continue
    put_tree(fr,x,y,z1(min(max(x,-22),22),y)-.2,g.uniform(.7,1.25),g.uniform(0,6))
izba(B,g,-9.5,40,z1(-9.5,40),5,4.2,2.4,3.2,rz=.35); chapel(B,g,-3.6,45,z1(-3.6,45),1.3); izba(B,g,3.2,43,z1(3.2,43),4.4,3.8,2.2,3,rz=-.35)
for x,y,q in((-4.6,4.6,1.),(-3.3,6.2,1.05),(-1.6,5.2,.95),(-.2,7.4,1.),(5.4,3.9,1.05),(6.8,6.8,1.),(3.9,7.6,.95),(1.6,9.6,1.),(-5.9,7.9,1)): grave(B,g,x,y,z1(x,y)-.05,q)
idol(B,g,-6.2,2.9,z1(-6.2,2.9),2.1)
for i in range(22): x,y=g.uniform(-9,9),g.choice([-2.7,2.7])+g.normal(0,.5); v,f,c=rock(g,g.uniform(.08,.28)); B['rock'].add(v+[x,y,z1(x,y)],f,c*.55)
for i in range(70): # broken grave earth thrown up around the enemy
    a=g.uniform(0,6.28); r=g.uniform(.5,1.5); v,f,c=rock(g,g.uniform(.05,.20)); B['rock'].add(v+[2.3+math.cos(a)*r,.4+math.sin(a)*r*.7,z1(2.3,.4)+.02],f,np.broadcast_to(np.array([.06,.042,.03]),c.shape))
B.flush(M)
# ---- the moment: Sava turns the claw aside
wp=V(1.55,.25,z1(1.55,.25)); sp=V(-1.25,-.55,z1(-1.25,-.55)+.02); tp=V(-3.0,1.15,z1(-3.0,1.15)+.02)
P=posed(SAVA,{'spine03':(12,0,-10),'spine01':(6,0,-8),'neck01':(-14,0,16),'head':(-6,0,6),'upperleg01.L':(-46,0,10),'lowerleg01.L':(48,0,0),'upperleg01.R':(26,0,-14),'lowerleg01.R':(22,0,0),'foot.R':(-20,0,0)},{'R':((-.24,-.26,1.02),(-.8,.5,-.5)),'L':((.20,-.50,1.46),(.9,.1,-.7))},{'R':(.46,-.26,.50),'L':(.46,-.26,.50)})
S=sava_full(P,sp,math.radians(62),gaze=wp+V(-.3,0,2.4),key='bs',wind=WIND); a,b=fist(S,'R'),fist(S,'L'); spear(a,b-a,.50,1.15,mat_hair((.22,.03,.02),.5,'redhair'))
hit=b+(b-a)/np.linalg.norm(b-a)*.62; wy=math.radians(-50); ws=1.55; bod=lambda p:rotm('z',-wy)@((np.asarray(p)-wp)/ws)
Pw=posed(WIGHT,{'spine03':(18,0,6),'spine01':(14,0,4),'neck01':(-24,0,14),'head':(-12,0,14),'upperleg01.L':(12,0,8),'lowerleg01.L':(24,0,0),'upperleg01.R':(-34,0,-6),'lowerleg01.R':(38,0,0)},{'R':(bod(hit+V(.10,-.02,.10)),(-.6,.3,.8)),'L':((.62,-.10,1.42),(.8,.5,-.5))})
for sd in 'LR': Pw['wrist.'+sd]=axang(V(1,0,0),-24 if sd=='R' else 18)*1.28
W=wight(Pw,wp,wy,gaze=sp+V(0,0,1.5),key='bw',scale=ws)
P=posed(TUR,{'spine03':(10,0,-6),'neck01':(-8,0,12),'upperleg01.L':(-26,0,10),'lowerleg01.L':(24,0,0),'upperleg01.R':(18,0,-10),'lowerleg01.R':(12,0,0)},{'R':((-.30,-.34,.86),(-.8,.6,-.2)),'L':((.26,-.46,1.06),(.8,.5,-.3))},{'R':(.62,-.50,.42),'L':(.62,-.50,.42)})
U=tur_full(P,tp,math.radians(72),gaze=W.mid,key='bt',wind=WIND); ua,ub=fist(U,'R'),fist(U,'L'); axe(ua,ub-ua,V(.3,0,-1),.25,.80)
# ---- light: a low sun behind the enemy, cold sky, a little warm fire on the near side
world((.34,.42,.56),.55); sun(58,13,(1,.58,.28),7.5,1.2); area((-3.2,-7,3.4),(-.8,0,1.3),2.4,430,(1,.78,.58)); area((4.8,-5.5,3.6),(1.6,.4,2.2),1.8,300,(.62,.74,1))
cam=persp((-.45,-9.6,1.15),(-.12,.4,1.66),41,1920,864); kit.save_passes(); 
from bpy_extras.object_utils import world_to_camera_view as wc; bpy.context.view_layer.update(); pj=lambda p:[float(q) for q in wc(s,cam,Vector(p))]
json.dump(dict(faces=[[*pj(h.mid-h.up*.03*h.k),(pj(h.mid+V(.13*h.k,0,0))[0]-pj(h.mid)[0])] for h in(S,U,W)],tip=pj(hit),claw=[pj(J(W,'finger%d-3.R'%i)) for i in(2,3,4,5)],eyes=[pj(e+W.fw*.03) for e in W.eyes],sun=pj((9,70,9))),open('out/battle.json','w')); render('out/battle.exr',SPP,int(Q*100),bounces=3)
