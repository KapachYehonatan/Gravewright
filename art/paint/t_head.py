from human import *
s=reset()
H=Human({**YOUNGF,'head-oval':.4,'*-cheek-bones-incr':.5,'nose-hump-incr':.25,'mouth-scale-horiz-incr':.1},gaze=None,skin=dict(tone=(.60,.39,.28),fre=.25))
world((.30,.36,.48),.35)
def area(p,t,size,e,c):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=e; l.color=c; o=bpy.data.objects.new('a',l); o.location=p; o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler(); s.collection.objects.link(o)
c=H.mid; area(c+V(.9,-1.0,.5),c,.5,22,(1,.80,.60)); area(c+V(-1.1,.7,.4),c,.6,14,(.55,.7,1))
cam=ortho(0,1.5,1,640,760); cam.data.type='PERSP'; cam.data.angle=math.radians(20); p=c+V(.28,-1.05,.02); cam.location=p; cam.rotation_euler=(Vector(c-V(0,0,.03))-Vector(p)).to_track_quat('-Z','Y').to_euler()
s.view_settings.view_transform='AgX' if 0 else 'Standard'
render('out/head.exr',40,100,bounces=4)
