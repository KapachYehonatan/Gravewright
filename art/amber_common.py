from lib import *
SUN=dict(az=58,el=21,col=(1,.66,.36),power=7.5); SKY=((.42,.45,.72),.85)
HAZE=(1.0,.64,.38)
W=54; PPM=120
def path_h(x):  # height of the walked line, shared with the game runtime
    x=np.asarray(x,float); return .10*np.sin(x*.35)+.55*np.exp(-((x-22)/2.6)**2)+.35*np.exp(-((x-33.5)/5)**2)
def stream_x(y): return 22+.35*np.sin(y*.5)+ .10*y
def ground(x,y):
    x=np.asarray(x,float);y=np.asarray(y,float)
    n=fbm(x*.22,y*.3,4)
    h=path_h(x)*np.exp(-np.maximum(np.abs(y+2)-1.2,0)**2/10)+ n*.55*np.clip((np.abs(y+2)-1)/3,0,1)
    h=h+.10*np.clip(y,0,20)-.004*np.clip(y,0,30)**2 - .045*np.clip(-y-4,0,20)
    d=np.abs(x-stream_x(y)); bank=1/(1+np.exp((d-2.0-.25*np.sin(y*1.7))*3.2)); return h-bank*(1.75+path_h(x)*np.exp(-np.maximum(np.abs(y+2)-1.2,0)**2/10))
def pathmask(x,y): return np.clip(1.25-np.abs(y+2+.35*np.sin(np.asarray(x)*.6)+noise3(np.stack([x*.9,y*.9,x*0],-1))[...,0]*.7)/1.15,0,1)
