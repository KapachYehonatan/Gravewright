import sys,time; from painter import *
a=rd('out/sava.exr'); x=tone(a[...,:3]*1.25); H,W=x.shape[:2]; yy,xx=np.mgrid[0:H,0:W]/H
bg=np.array([.20,.21,.20])+(np.clip(1-np.hypot(xx-.30,yy-.35)*1.3,0,1)[...,None])*np.array([.30,.23,.14]); x=x*a[...,3:]+bg*(1-a[...,3:]); x=cv2.resize(x.astype(np.float32),None,fx=2.13,fy=2.13,interpolation=cv2.INTER_CUBIC); H,W=x.shape[:2]
yy,xx=np.mgrid[0:H,0:W]/H; d=np.clip(1.35-np.hypot((xx-.41)/.15,(yy-.37)/.19),0,1); t=time.time(); y=paint(x,d,fine=.35); print(time.time()-t); cv2.imwrite('out/sava_p.png',(y[...,::-1]*255).astype('uint8'))
