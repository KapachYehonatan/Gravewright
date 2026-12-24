import sys,os; sys.path.insert(0,'.')
from char import *
D=lambda b,**k: dict(BASE,**{**b,**k})
tau=2*math.pi
def loopf(n,f): return [f(i/n*tau,i/n) for i in range(n)]
def walk(b,n=12,st=.36,lift=.14,robe=False):
    def f(a,t):
        def foot(p):
            p%=1
            if p<.55: return (st*(1-2*p/.55)*1.0,0)
            q=(p-.55)/.45; return (st*(-1+2*q),lift*math.sin(q*math.pi))
        return D(b,fr=foot(t),fl=foot(t+.5),pz=-.045+.03*math.cos(2*a),lean=b.get('lean',.06)+.07,hand=(b['hand'][0]+.05*math.sin(a),b['hand'][1],b['hand'][2]+.02*math.cos(2*a)),wa=b['wa']+.05*math.sin(a),sway=.30+.04*math.sin(2*a),bil=.10+.04*math.sin(2*a+1),ph=a)
    return loopf(n,f)
def idle(b,n=8,amp=.02):
    return loopf(n,lambda a,t:D(b,pz=b.get('pz',0)+amp*math.sin(a)-.01,float=b.get('float',0)*(1+.25*math.sin(a)),lean=b.get('lean',.06)+.015*math.sin(a+.5),hand=(b['hand'][0],b['hand'][1],b['hand'][2]+amp*1.2*math.sin(a-.6)),wa=b['wa']+.025*math.sin(a-.8),sway=b.get('sway',.14)+.03*math.sin(a),ph=a,glow=1+.15*math.sin(a*2)))
H0=dict(hand=(.30,-.18,1.05),wa=1.35)                                   # exploring
HB=dict(hand=(.34,-.16,1.02),wa=.62,fr=(.34,0),fl=(-.30,0),pz=-.09,lean=.14,sway=.18)  # battle stance
CB=dict(hand=(.32,-.2,1.05),wa=1.45,off=(.26,.18,1.2),sway=.12)
C0=dict(hand=(.30,-.2,1.05),wa=1.45)
WB=dict(hand=(.34,-.12,.92),wa=.75,fr=(.34,0),fl=(-.32,0),pz=-.08,lean=.1,sway=.16)
MB_=dict(hand=(.40,-.2,1.12),wa=-.35,off=(.36,.25,1.0),float=.22,sway=.2,bil=.1)
IB=dict(hand=(.36,-.24,1.0),wa=.75,fr=(.2,0),fl=(-.2,0),lean=.1)
I0=dict(hand=(.10,-.27,.80),wa=-1.25,lean=.05)
N0=dict(hand=(.22,-.16,.96),wa=1.2,off=(.24,.10,.98),lean=.03,sway=.1)
A=dict(
 ilse=dict(idle=idle(IB),stand=idle(I0,8,.012),walk=walk(I0,12,.2),
  atk=seq([(0,D(IB)),(.35,D(IB,hand=(-.05,-.3,1.5),wa=2.3,lean=-.12,ph=1)),(.6,D(IB,hand=(.55,-.18,1.1),wa=-.1,lean=.32,px=.18,ph=3)),(.75,D(IB,hand=(.5,-.15,.95),wa=-.5,lean=.3,px=.18,ph=3.6)),(1,D(IB,ph=6.28))],10),
  parry=seq([(0,D(IB)),(.35,D(IB,hand=(.44,-.2,1.28),wa=1.9,lean=-.05,ph=.7)),(.6,D(IB,hand=(.5,-.2,1.32),wa=2.05,lean=.05,px=.04,glow=3,ph=1.5)),(1,D(IB,ph=2))],7),
  hit=seq([(0,D(IB)),(.35,D(IB,px=-.16,lean=-.25,head=-.1,hand=(.25,-.25,.9),wa=.4,ph=1)),(1,D(IB,ph=2))],6),
  dodge=seq([(0,D(IB)),(.4,D(IB,px=-.5,lean=-.16,ph=2)),(.65,D(IB,px=-.5,lean=-.02,ph=3)),(1,D(IB,ph=4))],7)),
 corvin=dict(stand=idle(N0,8,.012)), old=dict(stand=idle(H0,8,.012)),
 hero=dict(
  idle=idle(HB), stand=idle(H0,8,.012), walk=walk(H0),
  atk=seq([(0,D(HB)),(.35,D(HB,hand=(-.08,-.2,1.42),wa=2.5,lean=-.12,px=-.08,sway=.1,ph=1)),(.5,D(HB,hand=(.2,-.2,1.62),wa=1.5,lean=.15,px=.12,fr=(.55,.05),sway=.3,bil=.2,ph=2)),(.62,D(HB,hand=(.58,-.15,.95),wa=-.35,lean=.42,px=.25,fr=(.72,0),pz=-.2,sway=.5,bil=.45,ph=3)),(.75,D(HB,hand=(.5,-.15,.85),wa=-.6,lean=.42,px=.25,fr=(.72,0),pz=-.2,sway=.4,bil=.2,ph=3.6)),(1,D(HB,ph=tau))],10),
  parry=seq([(0,D(HB)),(.35,D(HB,hand=(.42,-.2,1.25),wa=1.95,lean=-.02,sway=.05,ph=.7)),(.6,D(HB,hand=(.5,-.18,1.3),wa=2.05,lean=.12,px=.06,sway=.32,bil=.3,ph=1.5)),(1,D(HB,ph=2))],7),
  hit=seq([(0,D(HB)),(.35,D(HB,px=-.2,lean=-.3,head=-.3,hand=(.22,-.2,.95),wa=1.1,sway=-.1,ph=1)),(1,D(HB,ph=2))],6),
  dodge=seq([(0,D(HB)),(.4,D(HB,px=-.55,lean=-.18,pz=-.28,fr=(-.05,0),fl=(-.85,0),wa=1.2,sway=-.25,bil=.35,ph=2)),(.65,D(HB,px=-.55,lean=-.05,pz=-.25,fr=(-.05,0),fl=(-.85,0),wa=1.0,sway=.1,bil=.1,ph=3)),(1,D(HB,ph=4))],7)),
 candle=dict(
  idle=idle(CB), walk=walk(C0,12,.2), stand=idle(C0,8,.012),
  atk=seq([(0,D(CB)),(.4,D(CB,hand=(.12,-.22,1.35),wa=1.75,off=(.1,.3,1.45),lean=-.1,glow=1.8,ph=1)),(.65,D(CB,hand=(.5,-.2,1.3),wa=.75,off=(.55,.2,1.35),lean=.2,px=.08,glow=3,sway=.3,bil=.3,ph=2)),(1,D(CB,ph=4))],9),
  parry=seq([(0,D(CB)),(.4,D(CB,hand=(.45,-.2,1.2),wa=1.57,off=(.42,.15,1.35),lean=.02,glow=2.5,sway=.05,ph=1)),(.6,D(CB,hand=(.48,-.2,1.22),wa=1.6,off=(.46,.15,1.38),lean=.05,glow=2.5,sway=.3,bil=.2,ph=1.5)),(1,D(CB,ph=2))],7),
  hit=seq([(0,D(CB)),(.35,D(CB,px=-.16,lean=-.28,head=-.25,glow=.4,sway=-.05,ph=1)),(1,D(CB,ph=2))],6),
  dodge=seq([(0,D(CB)),(.45,D(CB,px=-.5,lean=-.15,sway=-.2,bil=.35,ph=2)),(.65,D(CB,px=-.5,lean=0,sway=.1,ph=3)),(1,D(CB,ph=4))],7)),
 warden=dict(
  idle=idle(WB,8,.025),
  atkA=seq([(0,D(WB)),(.38,D(WB,hand=(-.05,-.12,1.62),wa=2.3,lean=-.16,px=-.1,glow=2,sway=.05,ph=1)),(.6,D(WB,hand=(-.08,-.12,1.68),wa=2.45,lean=-.2,px=-.12,glow=2.4,sway=.02,ph=1.6)),(.72,D(WB,hand=(.62,-.12,.95),wa=-.35,lean=.42,px=.28,fr=(.78,0),pz=-.2,sway=.5,bil=.35,glow=2,ph=3)),(.84,D(WB,hand=(.6,-.12,.85),wa=-.5,lean=.42,px=.28,fr=(.78,0),pz=-.2,sway=.4,bil=.1,ph=3.5)),(1,D(WB,ph=5))],13),
  atkB=seq([(0,D(WB)),(.3,D(WB,hand=(-.25,-.25,.95),wa=2.95,lean=.05,px=-.12,glow=1.8,ph=1)),(.45,D(WB,hand=(-.28,-.25,.92),wa=3.05,lean=.02,px=-.14,glow=2.2,ph=1.4)),(.62,D(WB,hand=(.6,-.3,1.12),wa=.25,wy=-.35,lean=.22,px=.2,fr=(.65,0),sway=.45,bil=.3,ph=3)),(.75,D(WB,hand=(.5,-.1,1.4),wa=1.1,lean=.1,px=.2,fr=(.65,0),sway=.3,ph=3.6)),(1,D(WB,ph=5))],12),
  hit=seq([(0,D(WB)),(.35,D(WB,px=-.14,lean=-.2,head=-.25,wa=1.0,glow=.4,ph=1)),(1,D(WB,ph=2))],6)),
 mourner=dict(
  idle=idle(MB_),
  atkA=seq([(0,D(MB_)),(.42,D(MB_,hand=(.05,-.25,1.55),wa=1.4,off=(.1,.3,1.5),lean=-.2,px=-.15,glow=2.2,ph=1)),(.6,D(MB_,hand=(.7,-.12,1.15),wa=-.5,off=(.66,.1,1.05),lean=.45,px=.3,sway=.55,bil=.4,glow=2,ph=3)),(.75,D(MB_,hand=(.6,-.1,.9),wa=-.9,off=(.6,.1,.85),lean=.45,px=.3,sway=.4,bil=.2,ph=3.6)),(1,D(MB_,ph=5))],11),
  hit=seq([(0,D(MB_)),(.35,D(MB_,px=-.18,lean=-.3,head=-.3,glow=.4,ph=1)),(1,D(MB_,ph=2))],6)))
if __name__=='__main__':
    kind=sys.argv[1]; spp=int(sys.argv[2]) if len(sys.argv)>2 else 14; only=sys.argv[3:] 
    big=kind=='warden'; M=setup(704 if big else 512,4.7 if big else 3.2,1.75 if big else 1.32,kind in('ilse','corvin','old'))
    yaw=math.pi-YAW if kind in('warden','mourner','corvin','old') else YAW; os.makedirs('out/fr',exist_ok=True)
    for a,fs in A[kind].items():
        for i,p in enumerate(fs):
            fn='out/fr/%s_%s_%02d.exr'%(kind,a,i)
            if only and '%s%d'%(a,i) not in only: continue
            if os.path.exists(fn) and not only: continue
            shoot(build(kind,p,M,yaw),fn,spp)
