import sys,OpenEXR,numpy as np,cv2
def load(p):
    o={}
    for q in OpenEXR.File(p).parts:
        n=q.name().split('.')[1]; ch=q.channels; k=list(ch)
        if len(k)==1: a=ch[k[0]].pixels.astype(np.float32); o[n]=a
        else: o[n]=np.stack([next(ch[c].pixels for c in k if c.endswith('.'+x)) for x in 'XYZ'],-1).astype(np.float32)
    return dict(sh=o['Combined'][...,:3].mean(-1),a=o['Combined'][...,3],z=o['Depth'],pos=o['Position'],n=o['Normal'],id=np.rint(o['Object Index']).astype(int),alb=np.nan_to_num(o['Alb'][...,:3]))
if __name__=='__main__':
    for k in sys.argv[1:]:
        d=load(f'out/{k}.exr'); print(k,d['sh'].max(),np.unique(d['id']))
        x=np.concatenate([np.repeat(np.clip(d['sh'],0,1)[...,None],3,-1),np.clip(d['alb'],0,1)],0)**.6; cv2.imwrite(f'out/{k}_p.png',(x*255)[...,::-1].astype('uint8'))
