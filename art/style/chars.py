"""Free-roaming characters: 8 facings x animation, seen from the village camera, with data passes."""
from base import *
sys.path.insert(0,'/home/claude/game/art'); import importlib; an=importlib.import_module('anim')
S0=dict(hand=(.34,-.2,1.08),wa=1.42,sway=.12)
N=dict(hand=(.22,-.16,.96),wa=1.2,off=(.24,.10,.98),lean=.03,sway=.1)
STY.update(
 orsha=dict(head='maid',weapon='none',robe=1,leg=(0,0,0),boot=(0,0,0),tunic=(.10,.20,.22),arm=(.10,.20,.22),glove=(.5,.36,.28),mantle=(.42,.36,.28),hood=(.62,.55,.42),hem=.03,flare=.18,s=1.12,bw=.95,apron=1),
 smith=dict(head='lord',weapon='none',leg=(.12,.10,.09),boot=(.2,.13,.08),tunic=(.62,.55,.42),arm=(.62,.55,.42),glove=(.5,.36,.28),mantle=(.42,.30,.2),hem=.5,trim=(.55,.06,.04),bw=1.12,s=1.2),
 bride=dict(head='maid',weapon='none',robe=1,leg=(0,0,0),boot=(0,0,0),tunic=(.55,.06,.04),arm=(.62,.55,.42),glove=(.5,.36,.28),mantle=(.62,.55,.42),hood=(.62,.55,.42),hem=.03,flare=.2,s=1.12,bw=.85,trim=(.6,.42,.16)))
STY['sava']['s']=1.3
W=an.walk(S0,12,.42,.2); ANI=dict(sava=dict(idle=an.idle(S0,8,.014),run=W),orsha=dict(idle=an.idle(dict(N,lean=.16,head=.1),8,.012)),smith=dict(idle=an.idle(N,8,.012)),bride=dict(idle=an.idle(N,8,.014)))
if __name__=='__main__':
    k=sys.argv[1]; dirs=[int(q) for q in sys.argv[2].split(',')]; reset(); M=CM(); world((1,1,1),.55); sun(140,42,(1,1,1),3.2,3); ortho(0,1.02,3.4,632,632,44,30)
    s=bpy.context.scene; v=s.view_layers[0]; v.use_pass_normal=v.use_pass_position=v.use_pass_object_index=v.use_pass_z=True; a=v.aovs.add(); a.name='Alb'; a.type='COLOR'; os.makedirs('out/ch',exist_ok=True)
    for d in dirs:
        for an_,fs in ANI[k].items():
            for i,p in enumerate(fs):
                fn=f'out/ch/{k}_{an_}_{d}_{i:02d}.exr'
                if os.path.exists(fn): continue
                o=build(k,p,M,d*math.pi/4); tag(); shoot(o,fn,8)
