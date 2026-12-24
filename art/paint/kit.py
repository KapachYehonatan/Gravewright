"""Velmar's places: log houses, chapel, graves, trees, mud, grass, with believable materials."""
import sys; sys.path.insert(0,'/home/claude/game/style'); sys.path.insert(0,'/home/claude/game/art')
import lib
from lib import *
import importlib.util,types
# reuse the shapes from the earlier study, not its look
_src=open('/home/claude/game/style/base.py').read(); _i=_src.index('def clump_tree'); _j=_src.index('def monster('); from fig import V
def blob(c,r,R3=None,n=16):
    u=np.linspace(0,2*np.pi,n,endpoint=False); w=np.linspace(-1,1,n//2+1)*.999; v,f=loft(np.stack([np.stack([np.cos(u)*math.sqrt(1-k*k),np.sin(u)*math.sqrt(1-k*k),np.full(n,k)],-1) for k in w])); v=v*np.asarray(r)
    if R3 is not None: v=v@R3.T
    return v+c,f
exec(_src[_src.index('def antlers'):_src.index('def h_tur')]); exec(_src[_i:_j])
class Bag:
    def __init__(s): s.b={}
    def __getitem__(s,k): return s.b.setdefault(k,MB())
    def flush(s,M):
        for k,mb in s.b.items():
            if not mb.v: continue
            for i,c in enumerate(mb.c):
                c=np.asarray(c,np.float32); q=noise3(mb.v[i]*1.3)[:,:1]
                if k=='wall': c=np.array([.085,.058,.038])*(c.mean(1,keepdims=True)/.27)*(1+q*.7)
                elif k=='roof': m=np.clip(q*1.7+.05+(c[:,1:2]<.35)*.25,0,1)*.8; c=np.array([.105,.088,.070])*(.55+c[:,:1]*.9)*(1-m)+np.array([.075,.085,.028])*m
                elif k=='trim': c=np.array([.26,.215,.155])*(1+q*.5)
                elif k=='prop': c=c*np.array([.42,.44,.46])*(1+q*.6)
                elif k=='bone': c=np.array([.40,.33,.23])*(1+q*.4)
                elif k=='glow': c=np.broadcast_to(np.array([1,.46,.12],np.float32),c.shape)
                mb.c[i]=np.clip(c,0,1).astype(np.float32)
            mb.obj(k,M.get(k,M['wood']),k in('ground','wall','rock','bone'))
def mats(): return dict(wood=mat_col('kwood',.85,.7,14,.35,3),wall=mat_col('kwall',.85,.9,16,.4,4),roof=mat_col('kroof',.88,.8,12,.35,3),trim=mat_col('ktrim',.8,.6,18,.3,4),prop=mat_col('kprop',.85,.7,14),bone=mat_col('kbone',.6,.6,14),glow=mat_col('kglow',emit=6),bark=mat_col('kbark',.95,.9,7),leaf=mat_leaf('kleaf'),stone=mat_col('kstone',.9,1.,3.2,.45,2.6),rock=mat_col('krock',.85,1.,3.2,.45,2.6),grass=mat_leaf('kgrass',.4),soil=mat_col('ksoil',.93,1.,6,.4,1.3))
def wet_mud():
    """Mud whose low places hold sky-bright water."""
    m,t,o=lib._nt('mud'); N=t.nodes.new; L=t.links.new; b=N('ShaderNodeBsdfPrincipled'); a=N('ShaderNodeVertexColor'); a.layer_name='Col'; L(a.outputs[0],b.inputs['Base Color']); g=N('ShaderNodeNewGeometry'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=2.2; n.inputs['Detail'].default_value=8; L(g.outputs['Position'],n.inputs['Vector']); r=N('ShaderNodeMapRange'); r.inputs[1].default_value=.42; r.inputs[2].default_value=.62; r.inputs[3].default_value=.95; r.inputs[4].default_value=.42; L(n.outputs[0],r.inputs[0]); L(r.outputs[0],b.inputs['Roughness']); n2=N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=9; n2.inputs['Detail'].default_value=8; L(g.outputs['Position'],n2.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.9; bp.inputs['Distance'].default_value=.06; L(n2.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal']); b.inputs['Specular IOR Level'].default_value=.5; L(b.outputs[0],o.inputs[0]); return m
def pool():
    m,t,o=lib._nt('pool'); N=t.nodes.new; b=N('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value=(.02,.018,.014,1); b.inputs['Roughness'].default_value=.06; b.inputs['Specular IOR Level'].default_value=1.; g=N('ShaderNodeNewGeometry'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=5; t.links.new(g.outputs['Position'],n.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.06; t.links.new(n.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal']); t.links.new(b.outputs[0],o.inputs[0]); return m
def terrain(X,Y,hf,colf,mat):
    Z=hf(X,Y); a,b=X.shape; I=(np.arange(a-1)[:,None]*b+np.arange(b-1)[None]).ravel(); f=np.r_[np.c_[I,I+1,I+b+1],np.c_[I,I+b+1,I+b]]; m=MB(); m.add(np.stack([X,Y,Z],-1).reshape(-1,3),f,colf(X,Y,Z).reshape(-1,3)); return m.obj('ground',mat)
AUT=dict(oak=dict(pal=((.42,.17,.03),(.50,.27,.05),(.26,.08,.02))),gold=dict(pal=((.55,.30,.04),(.62,.40,.08),(.38,.16,.02))),birch=dict(r=.14,spread=.55,pal=((.55,.34,.05),(.62,.44,.10),(.46,.22,.03)),white=True,first=.4,gnarl=.13))
def forest(M):
    T={}; T['oak']=tree_objs('oak',M['bark'],M['leaf'],seed=3,h=10.5,r=.5,leaves=15000,lsize=.19,**AUT['oak']); T['gold']=tree_objs('gold',M['bark'],M['leaf'],seed=17,h=9,r=.36,leaves=12000,lsize=.19,**AUT['gold'])
    T['birch']=tree_objs('birch',M['bark'],M['leaf'],seed=5,h=9,leaves=6500,lsize=.15,**AUT['birch']); T['birch2']=tree_objs('birch2',M['bark'],M['leaf'],seed=8,h=8.5,leaves=5200,lsize=.15,**AUT['birch']); T['dead']=tree_objs('dead',M['bark'],M['leaf'],seed=23,h=8,r=.42,spread=1.3,leaves=250,lsize=.14,gnarl=.42,bark=(.055,.047,.045),pal=((.25,.09,.03),(.3,.13,.03))); return T
def fir2(M,g,h=9):
    W,Lf=MB(),MB(); W.add(*tube([[0,0,-.3],[0,0,h*.97]],[.16*h/9,.02],8),(.07,.05,.04)); n=5200; t=g.random(n)**.75; zz=h*(.10+.90*t); r=h*.21*(1-t)**.9+.04; a=g.uniform(0,6.283,n); q=g.random(n)**.55; ti=np.floor(t*15)/15; droop=-q*r*.45; p=np.c_[np.cos(a)*r*q,np.sin(a)*r*q,zz+droop]; c=np.array([.030,.050,.028])*g.uniform(.5,1.7,(n,1))*(.55+.7*q[:,None]); Lf.add(*leaf_cards(p,g.uniform(.13,.26,n)*h/9,c,g,up=.2,shape=(.35,1.3))); return W.mesh('fir_w',M['bark']),Lf.mesh('fir_l',M['leaf'],False)
def save_passes():
    v=bpy.context.scene.view_layers[0]; v.use_pass_z=True; v.use_pass_position=True
def load(p):
    import OpenEXR; o={}
    for q in OpenEXR.File(p).parts:
        n=q.name().split('.')[-1]; ch=q.channels; k=list(ch)
        if len(k)==1: o[n]=ch[k[0]].pixels.astype(np.float32); continue
        for ax in('RGBA','XYZ'):
            l=[next((ch[c].pixels for c in k if c.split('.')[-1]==x or c==x),None) for x in ax]
            if all(e is not None for e in l): o[n]=np.stack(l,-1).astype(np.float32); break
        else:
            if 'RGBA' in ch: o[n]=ch['RGBA'].pixels.astype(np.float32)
    return o
