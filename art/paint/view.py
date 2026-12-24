import sys; sys.path.insert(0,'/home/claude/game/art')
import OpenEXR,numpy as np,cv2
def rd(p):
    q=OpenEXR.File(p).parts[0].channels; a=next(iter(q.values())).pixels if len(q)==1 else np.stack([next(c.pixels for n,c in q.items() if n.endswith(x)) for x in 'RGBA'],-1); return a.astype(np.float32)
def tone(x): x=np.clip(x,0,None); return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)**(1/2.2)
if __name__=='__main__':
    a=rd(sys.argv[1]); e=float(sys.argv[3]) if len(sys.argv)>3 else 1; x=tone(a[...,:3]*e); x=x*a[...,3:]+(1-a[...,3:])*np.array([.16,.17,.18]); cv2.imwrite(sys.argv[2],(x[...,::-1]*255).astype('uint8'))
