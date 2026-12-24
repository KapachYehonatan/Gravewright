"""Attacks sampled where the eye needs them: many frames in the strike itself, so a blow is one continuous motion.
Also writes out/tips.json, the path of the striking edge in sprite space, for the blade trail.
usage: anim_dense.py kind [spp]"""
import sys,os,json; sys.path.insert(0,'.')
from anim import *
import anim, ast, inspect
# (end of wind-up, contact) in the key timeline, then frames for wind-up, strike and follow-through
SPLIT={('mourner','atkA'):(.42,.59,9,10,6),('warden','atkA'):(.6,.715,10,10,6),('warden','atkB'):(.45,.61,10,10,6),('hero','atk'):(.36,.62,8,9,6)}
EDGE=dict(mourner=(-.05,.36),warden=(.35,1.45),hero=(.70,1.28))
def times(k):
    uw,uc,a,b,c=SPLIT[k]; return list(np.linspace(0,uw,a))+list(uw+(uc-uw)*np.arange(1,b+1)/b)+list(uc+(1-uc)*np.arange(1,c+1)/c)
def pose(keys,t):
    for (t0,a),(t1,b) in zip(keys,keys[1:]):
        if t0<=t<=t1+1e-9: u=(t-t0)/(t1-t0); return lerp(a,b,u*u*(3-2*u))
    return keys[-1][1]
# anim.py builds its poses through seq(); capture the keys by re-evaluating the table with a recording seq
class Keys(list): pass
src=open('anim.py').read(); i=src.index('A=dict('); j=src.index("if __name__"); ns=dict(vars(anim)); ns['seq']=lambda keys,n,**k:Keys(keys); exec(src[i:j],ns); T=ns['A']
def edge(kind,p,yaw,ppm):
    s=STY[kind].get('s',1); o=V(p['px'],0,p['pz']+p['float']); h=V(*p['hand'])+o; d=V(math.cos(p['wa'])*math.cos(p['wy']),math.sin(p['wy']),math.sin(p['wa'])*math.cos(p['wy'])); Rm=rotm('z',yaw); e=math.radians(8); r=[]
    for q in EDGE[kind]: x=Rm@((h+d*q)*s); r+=[round(float(x[0]*ppm),1),round(float(-(x[2]*math.cos(e)+x[1]*math.sin(e))*ppm),1)]
    return r
if __name__=='__main__':
    kind=sys.argv[1]; spp=int(sys.argv[2]) if len(sys.argv)>2 else 14; big=kind=='warden'; px,mm=(704,4.7) if big else (512,3.2)
    M=setup(px,mm,1.75 if big else 1.32); yaw=math.pi-YAW if kind in('warden','mourner') else YAW; os.makedirs('out/fr2',exist_ok=True); tips={}
    for (k,a) in SPLIT:
        if k!=kind: continue
        P=[pose(T[k][a],t) for t in times((k,a))]; tips[a]=[edge(k,p,yaw,px/mm) for p in P]
        json.dump(tips,open('out/tips_%s.json'%kind,'w'))
        for i,p in enumerate(P):
            fn='out/fr2/%s_%s_%02d.exr'%(k,a,i)
            if not os.path.exists(fn): shoot(build(k,p,M,yaw),fn,spp)
