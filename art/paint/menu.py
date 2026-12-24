"""Sava by firelight, for the menu."""
from cast import *
import cast
Q=float(sys.argv[1]) if len(sys.argv)>1 else .5; SPP=int(sys.argv[2]) if len(sys.argv)>2 else 10
s=reset(); H=sava(pose={'spine03':(3,0,-6),'neck01':(4,0,8),'head':(3,0,10)},yaw=math.radians(26),gaze=(1.2,-3.0,1.35),hair=15000,key='mn',wind=(-1,.2,.05,70,2))
c=H.mid; world((.20,.26,.36),.42); area(c+V(1.1,-1.05,.05),c-V(0,0,.05),.45,19,(1,.62,.33)); area(c+V(-1.0,.9,.55),c,.5,15,(.50,.66,1)); area(c+V(-1.2,-1.4,.7),c,1.2,5,(.6,.72,1))
persp(c+V(.10,-1.75,.0),c+V(.02,0,-.12),26,1100,1296); render('out/menu.exr',SPP,int(Q*100),bounces=4)
