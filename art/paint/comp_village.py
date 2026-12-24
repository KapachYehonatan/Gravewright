from comp import *
o=kit.load('out/village.exr'); m=json.load(open('out/village.json')); a=o['Combined']; Po=o['Position']; h,w=a.shape[:2]; f=1296/h; W,H=round(w*f),round(h*f); a=cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC); P=cv2.resize(Po,(W,H),interpolation=cv2.INTER_LINEAR)
x=np.clip(a[...,:3],0,None)*1.5; L=x.max(-1,keepdims=True); hot=np.clip((L-1.1)/1.5,0,1); gr=(P[...,2:3]<.12)*hot; x=x*(1-gr)+np.array([.20,.12,.07],np.float32)*gr; lo=(P[...,2:3]<.12)*np.clip((x.max(-1,keepdims=True)-.30)/.2,0,1); x=x*(1-lo)+np.array([.24,.15,.09],np.float32)*lo; hot=hot*(P[...,2:3]>=.12); x=x*(1-hot)+np.array([1.75,.80,.24],np.float32)*(.75+.25*x/np.maximum(L,1e-3))*hot; yy,xx=np.mgrid[0:H,0:W].astype(np.float32); n=mistmap(W,H,None,11,2.6); lowz=np.clip((1.3-P[...,2])/1.6,0,1); riv=np.exp(-((P[...,0]-8.2)/2.6)**2); far=np.clip((P[...,1]-3)/13,0,1)
k=np.clip((n-.42)*1.3,0,1)*lowz*(.22+.55*riv)+far*.42*(.5+.6*n); k=np.clip(k,0,.8)[...,None]; ang=np.clip(1-np.hypot(xx/W-.02,yy/H+.05)/1.15,0,1)[...,None]; x=x*(1-k)+(np.array([.17,.20,.26],np.float32)*(1-ang)+np.array([.50,.29,.17],np.float32)*ang)*k
an=np.arctan2(yy/H+.45,xx/H+.35); r=np.clip(fbm(an*7+1,an*0+4,4)*2.0+.10,0,1)*np.clip(1.25-np.hypot(xx/H,yy/H)/1.9,0,1); x=x+r[...,None]*np.array([.13,.07,.03],np.float32)
for p in m['lamps']: x=glowadd(x,p[0]*W,(1-p[1])*H,H*.05,(.50,.20,.05),1.2)
for p in m['wins']: x=glowadd(x,p[0]*W,(1-p[1])*H,H*.10,(.10,.04,.01),1.4)
g=np.random.default_rng(3); sm=np.zeros((H//3,W//3),np.float32)
for c in m['chim'][:2]:
    for i in range(110): t=i/110; cv2.circle(sm,(int((c[0]*W+H*(.16*t+.018*math.sin(t*9+c[0]*9)))/3),int(((1-c[1])*H-H*.34*t)/3)),int(H*(.007+.034*t)/3)+1,float(.030*(1-t)),-1); 
sm=cv2.GaussianBlur(sm,(0,0),3); sm=cv2.resize(np.clip(sm,0,.5),(W,H))[...,None]; x=x*(1-sm)+np.array([.46,.40,.38],np.float32)*sm
x=bloom(x,1.5,.010,.16)
for i in range(7): # crows wheeling below the viewer
    X,Y=W*(.70+.03*i+.02*math.sin(i*5)),H*(.10+.05*math.sin(i*2.1)+.012*i); s=H*g.uniform(.009,.014); t=g.uniform(-.4,.4); b=g.uniform(.2,.8); R_=np.array([[math.cos(t),-math.sin(t)],[math.sin(t),math.cos(t)]]); q=np.array([[-2.1,-b],[-1.1,-b*.6-.25],[0,-.1],[1.1,-b*.6-.25],[2.1,-b],[.9,.12],[.3,.55],[-.3,.55],[-.9,.12]])@R_.T*s+[X,Y]; cv2.fillPoly(x,[(q*8).astype(np.int32)],(.02,.02,.025),cv2.LINE_AA,3)
v=np.clip(1.13-.40*np.hypot((xx/W-.5)*1.1,(yy/H-.52)*1.05)**1.8*2.4,.25,1)[...,None]; y=grade(x*v,1.0,1.08,(1.02,1,.98),(.012,.014,.024)).astype(np.float32); cv2.imwrite('out/village_c.png',(y[...,::-1]*255).astype('uint8'))
sx,sy=m['sava'][0]*W,(1-m['sava'][1])*H; dm=np.clip(1.4-np.hypot((xx-sx)/(H*.075),(yy-sy)/(H*.11)),0,1)*.85; near=np.clip(1.1-np.hypot((xx/W-.5)*1.3,(yy/H-.52))*1.3,0,1)*.45; dm=np.maximum(dm,near).astype(np.float32); p=paint(y,dm,fine=.25,seed=8); cv2.imwrite('out/village_f.png',(p[...,::-1]*255).astype('uint8'))
