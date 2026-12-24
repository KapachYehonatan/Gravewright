"""The people of Velmar."""
from wear import *
ARMS={'upperarm01.L':(0,36,0),'upperarm01.R':(0,-36,0)}
def mixf(f): return {'caucasian-female-young':f,'caucasian-male-young':1-f,'universal-female-young-averagemuscle-averageweight':f,'universal-male-young-averagemuscle-averageweight':1-f}
SAVA={**mixf(.72),'head-oval':.35,'*-cheek-bones-incr':.7,'nose-hump-incr':.45,'nose-scale-horiz-decr':.15,'mouth-scale-horiz-incr':.15,'chin-jaw-drop-decr':.1,'eyebrows-trans-down':.3,'*-eye-height2-decr':.15,'head-fat-decr':.35}
def sava(pose={},loc=(0,0,0),yaw=0,gaze=None,L=1.0,wind=None,hair=13000,detail=True,cape=True,key='sv',tail_side=1):
    H=Human(SAVA,{**ARMS,**pose},loc,yaw,gaze=gaze,iris=(.30,.20,.08),brow=(.016,.008,.005),skin=dict(tone=(.56,.36,.26),cheek=.38,nose=.45,dirt=.22),face_detail=detail)
    linen=mat_cloth('linen',(.50,.43,.32),wear=.3,scale=7); wool=mat_cloth('wool',(.035,.075,.085),(.018,.035,.045),scale=4,weave=500,bump=.6,sheen=.5); lea=mat_cloth('leather',(.16,.07,.032),(.05,.022,.012),rough=.5,weave=240,sheen=0,bump=.5,scale=9)
    tunic=mat_cloth('tunic',(.115,.078,.048),(.06,.04,.026),scale=6,weave=700,bump=.6,sheen=.4); red=mat_cloth('madder',(.24,.045,.026),(.12,.020,.014),scale=8,weave=420,bump=.9,sheen=.6)
    _,sh=shirt(H,tunic,infl=.009,shrink=-.13,key=key+'shirt',sub=2,frames=18)
    _,sc=scarf(H,red,key=key+'scarf',extra=[sh])
    if cape: _,ck=cloak(H,wool,L,extra=[sh,sc],wind=wind,key=key+'cloak',open_=44); fur(H,mat_hair((.045,.028,.018),.6,'fur'),extra=[ck,sc])
    n=J(H,'neck01'); sd=H.R@V(1,0,0); f=H.R@V(0,-1,0)
    strap(H,[n+V(0,0,-.03)-sd*.13+f*.02,n+V(0,0,-.16)-sd*.05+f*.15,n+V(0,0,-.32)+sd*.07+f*.15,n+V(0,0,-.48)+sd*.17+f*.06],.042,lea,[sh])
    t0=H.mid-H.fw*.178-H.up*.062; swept(H,mat_hair(name='savahair',melanin=(.62,.55)),hair,tail=[t0,t0-H.fw*.015-H.up*.03+H.side*tail_side*.02,t0+H.side*tail_side*.055-H.up*.075+H.fw*.03,t0+H.side*tail_side*.085-H.up*.15+H.fw*.10,t0+H.side*tail_side*.08-H.up*.25+H.fw*.135]); return H
