from comp import *
o=rd('out/menu.exr') if 'rd' in globals() else None
if o is None:
    from view import rd; o=rd('out/menu.exr')
H=1296; W=2880; h,w=o.shape[:2]; pw=int(w*H/h); o=cv2.resize(o,(pw,H),interpolation=cv2.INTER_CUBIC); yy,xx=np.mgrid[0:H,0:W].astype(np.float32); n=mistmap(W,H,None,21,1.8)
# a dark studio ground, warm behind the lit cheek, letting the brushwork carry it
b=np.array([.016,.020,.026],np.float32)*(1+n[...,None]*1.6); wx=np.exp(-(((xx/W-.80)/.26)**2+((yy/H-.42)/.60)**2)); b=b+wx[...,None]*np.array([.085,.042,.020],np.float32)*(.4+n[...,None]*1.3)
x=b.copy(); X=W-pw-40; a=np.clip(o[...,3:],0,1); L=np.clip((np.arange(pw)/pw)/.05,0,1)[None,:,None]; s=np.s_[:,X:X+pw]; x[s]=x[s]*(1-a)+np.clip(o[...,:3],0,None)*1.45*np.where(a>1e-3,1,0)
g=np.random.default_rng(4)
for i in range(46):
    c=g.random(2)
    if abs(W*(.42+.58*c[0])-(X+pw*.5))<H*.27: continue
    x=glowadd(x,W*(.42+.58*c[0]),H*c[1],H*g.uniform(.0016,.0042),(1.3,.48,.10))
x=bloom(x,1.2,.012,.2); y=grade(x,1.0,1.06,(1.02,1,.98),(.010,.011,.016)).astype(np.float32)
fc=np.clip(1.3-np.hypot((xx-(X+pw*.5))/(H*.30),(yy-H*.40)/(H*.36)),0,1).astype(np.float32); p=paint(y,fc*.95,fine=.35,seed=3); cv2.imwrite('out/menu_f.png',(p[...,::-1]*255).astype('uint8'))
