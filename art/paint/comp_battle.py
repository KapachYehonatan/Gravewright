from comp import *
o=kit.load('out/battle.exr'); m=json.load(open('out/battle.json')); a=o['Combined']; Z=o['Depth']; h,w=a.shape[:2]; f=1296/h; CALM=len(sys.argv)>1; NM='turn' if CALM else 'battle'
W,H=round(w*f),round(h*f); a=cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC); Z=cv2.resize(np.minimum(Z,200),(W,H),interpolation=cv2.INTER_LINEAR); al=np.clip(a[...,3:],0,1); sx,sy=.735*W/H,.40
S=sky(W,H,.66,(sx,sy),(.030,.045,.080),(.105,.115,.150),(.50,.25,.125),(.85,.36,.12),seed=3,cover=.50)
x=np.clip(a[...,:3],0,None)*1.15; x=x+S*(1-al); n=mistmap(W,H,Z,7); yy,xx=np.mgrid[0:H,0:W].astype(np.float32); d=np.hypot(xx/H-sx,(yy/H-sy)*1.1); fc=np.array([.085,.098,.125],np.float32)+np.array([.55,.25,.09],np.float32)*np.exp(-d*2.6)[...,None]
fg=(1-np.exp(-np.clip(Z-10.5,0,90)/24*(.45+.75*n)))*al[...,0]; low=np.clip((yy/H-.42)/.16,0,1)*np.clip((.86-yy/H)/.2,0,1)*np.clip((Z-10.2)/3,0,1)*n*.38*al[...,0]; fg=1-(1-fg*.94)*(1-low); x=x*(1-fg[...,None])+fc*fg[...,None]
# light shafts from the sun
an=np.arctan2(yy/H-sy,xx/H-sx); r=np.clip(fbm(an*3.2+4,an*0+2,4)*1.6+.18,0,1)*np.exp(-d*1.5)*np.clip(d*4,0,1); x=x+r[...,None]*np.array([.20,.10,.04],np.float32)
# the blow: the claw's path and the sparks where it meets the spear
g=np.random.default_rng(4); c=np.array(m['claw'])[:,:2]*[W,-H]+[0,H]; t=np.array(m['tip'])[:2]*[W,-H]+[0,H]; ov=np.zeros((H,W,3),np.float32); c0=c.mean(0)
for i,p in enumerate(c):
    cen=np.array([p[0]+H*.26,p[1]+H*.20+i*3]); R0=np.hypot(*(p-cen)); a0=math.atan2(*(p-cen)[::-1]); q=[cen+R0*(1+.10*k)*np.array([math.cos(a0+k*1.15),math.sin(a0+k*1.15)]) for k in np.linspace(0,1,40)]
    for j in range(39): cv2.line(ov,tuple(int(v*8) for v in q[j]),tuple(int(v*8) for v in q[j+1]),tuple(float(v)*(1-j/39)**1.7 for v in(.42,.46,.55)),max(1,int(H*.0065*(1-j/39)+1)),cv2.LINE_AA,3)
ov=cv2.GaussianBlur(ov,(0,0),H*.0016)*.8+cv2.GaussianBlur(ov,(0,0),H*.008)*.7
hit=c0*.6+t*.4
for i in range(170):
    an_=g.normal(math.pi*.62,.75) if i%4 else g.uniform(0,6.28); L=H*g.gamma(1.3,.026); p0=hit+np.array([math.cos(an_),math.sin(an_)])*H*g.gamma(1.4,.03); p1=p0+np.array([math.cos(an_),math.sin(an_)+.25])*L; e=g.uniform(.6,3.2); cv2.line(ov,tuple(int(v*8) for v in p0),tuple(int(v*8) for v in p1),(2.2*e,1.15*e,.36*e),max(1,int(H*.0016*g.uniform(.7,2))),cv2.LINE_AA,3)
if not CALM: x=x+ov; x=glowadd(x,*hit,H*.018,(3.0,1.8,.8)); x=glowadd(x,*hit,H*.11,(.30,.15,.05),1.2)
x=bloom(x,1.2,.012,.35)

for e in m['eyes']: x=glowadd(x,e[0]*W,(1-e[1])*H,H*.0045,(4,1.7,.35)); x=glowadd(x,e[0]*W,(1-e[1])*H,H*.022,(.55,.20,.04),1.3)
v=np.clip(1.12-.42*np.hypot((xx/W-.52)*1.15,(yy/H-.5)*1.1)**1.6*2.2,.25,1)[...,None]; y=grade(x*v,1.0,1.12,(1.02,1,.97),(.010,.012,.022)).astype(np.float32); cv2.imwrite(f'out/{NM}_c.png',(y[...,::-1]*255).astype('uint8'))
dm=facemap(W,H,m['faces'],1.15); fig=np.clip((12.5-Z)/1.5,0,1)*al[...,0]*np.clip((Z-7.6)/.5,0,1); dm=np.maximum(dm,cv2.GaussianBlur(fig.astype(np.float32),(0,0),6)*.42); p=paint(y,dm,fine=.30,seed=3); cv2.imwrite(f'out/{NM}_f.png',(p[...,::-1]*255).astype('uint8'))
