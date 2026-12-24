from cast import *
s=reset(); H=sava(gaze=None)
world((.40,.44,.52),.6); c=H.mid; area(c+V(1.0,-1.0,.55),c,.5,20,(1,.80,.60)); area(c+V(-1.1,.8,.4),c,.6,9,(.55,.7,1))
persp(c+V(.40,-1.35,.02),c-V(0,0,.09),24,512,608); render('out/sava.exr',20,100,bounces=4)
