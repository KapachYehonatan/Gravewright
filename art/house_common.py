from lib import *
W=40; PPM=120
def path_h(x): x=np.asarray(x,float); return .06*np.sin(x*.4)
def ground(x,y):
    x=np.asarray(x,float);y=np.asarray(y,float); n=fbm(x*.25,y*.3+40,4)
    return path_h(x)+n*.35*np.clip((np.abs(y+2)-1.3)/3,0,1)+.07*np.clip(y-2,0,12)*np.clip((x-20)/4,0,1)-.045*np.clip(-y-4,0,20)
def pathmask(x,y): return np.clip(1.3-np.abs(y+2+.2*np.sin(np.asarray(x)*.5)+noise3(np.stack([x*.9,y*.9,x*0],-1))[...,0]*.5)/1.2,0,1)
