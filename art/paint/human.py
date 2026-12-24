"""Believable people. Body, face shapes and skeleton come from MakeHuman's CC0 base mesh; skin, eyes, hair, clothes and pose are made here."""
import sys; sys.path.insert(0,'/home/claude/game/art')
from lib import *
import json,gzip,glob,re
from mathutils import Vector
from mathutils.bvhtree import BVHTree
D='/home/claude/makehumancommunity/mpfb2/src/mpfb/data/'
def V(*a): return np.array(a,float)
def _load():
    v=[];uv=[];g={};cur=None
    for l in open(D+'3dobjs/base.obj'):
        if l.startswith('v '): v.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('vt '): uv.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('g '): cur=l.split()[1]
        elif l.startswith('f '): q=[tuple(int(x)-1 for x in p.split('/')[:2]) for p in l.split()[1:]]; g.setdefault(cur,[]).append(q)
    return np.array(v),np.array(uv),g
VO,UV,GR=_load(); _T={}
def target(n):
    if n not in _T:
        a=[l.split() for l in gzip.open(glob.glob(D+'targets/**/'+n+'.target.gz',recursive=True)[0],'rt') if l.strip() and l[0]!='#']; _T[n]=(np.array([int(x[0]) for x in a],int),np.array([[float(y) for y in x[1:4]] for x in a],float).reshape(-1,3))
    return _T[n]
def morph(t):
    v=VO.copy()
    for n,w in t.items():
        for m in ([n.replace('*',s) for s in 'lr'] if '*' in n else [n]): i,d=target(m); v[i]+=d*w
    return np.c_[v[:,0],-v[:,2],v[:,1]]*.1
RIG=json.load(open(D+'rigs/standard/rig.default.json')); RIG=RIG.get('bones',RIG); WTS=json.load(open(D+'rigs/standard/weights.default.json'))['weights']
VG=json.load(open(D+'mesh_metadata/basemesh_vertex_groups.json'))
def vg(n):
    r=VG[n]; return np.concatenate([np.arange(a,b+1) for a,b in r]) if isinstance(r[0],list) else np.array(r)
def jpos(v,s):
    if s['strategy']=='CUBE': return v[vg(s['cube_name'])].mean(0)
    if s['strategy']=='MEAN': return v[s['vertex_indices']].mean(0)
    return v[s.get('vertex_index',s.get('vertex_indices',[0]))].reshape(-1,3).mean(0)
def euler(r): return rotm('z',math.radians(r[2]))@rotm('y',math.radians(r[1]))@rotm('x',math.radians(r[0]))
class Skel:
    """Pose: bone -> (x,y,z) degrees about world axes at rest, applied down the chain."""
    def __init__(s,v,pose):
        s.head={b:jpos(v,RIG[b]['head']) for b in RIG}; s.M={}
        def m(b):
            if b in s.M: return s.M[b]
            p=RIG[b].get('parent'); P=m(p) if p else np.eye(4); h=s.head[b]; L=np.eye(4)
            if b in pose: L[:3,:3]=euler(pose[b]); L[:3,3]=h-L[:3,:3]@h
            s.M[b]=P@L; return s.M[b]
        for b in RIG: m(b)
        W=np.zeros(len(v)); A=np.zeros((len(v),4,4))
        for b,w in WTS.items():
            if b not in s.M or not w: continue
            w=np.array(w); i=w[:,0].astype(int); A[i]+=w[:,1][:,None,None]*s.M[b]; W[i]+=w[:,1]
        s.A=np.where(W[:,None,None]>0,A/np.maximum(W,1e-6)[:,None,None],np.eye(4)); 
        i=np.where(W==0)[0]; j=np.where(W>0)[0]; from scipy.spatial import cKDTree; s.A[i]=s.A[j[cKDTree(v[j]).query(v[i])[1]]]
    def skin(s,v): return np.einsum('nij,nj->ni',s.A[:,:3,:3],v)+s.A[:,:3,3]
    def at(s,b,p=None): M=s.M[b]; p=s.head[b] if p is None else p; return M[:3,:3]@p+M[:3,3]
def qmesh(name,v,quads,mat,uv=True,sub=2,col=None):
    u,inv=np.unique(np.array([p[0] for q in quads for p in q]),return_inverse=True); m=bpy.data.meshes.new(name); n=0; F=[]
    for q in quads: F.append(inv[n:n+len(q)].tolist()); n+=len(q)
    m.from_pydata(v[u].tolist(),[],F); m.polygons.foreach_set('use_smooth',np.ones(len(F),bool))
    if uv: l=m.uv_layers.new(name='UV'); l.data.foreach_set('uv',UV[[p[1] for q in quads for p in q]].astype(np.float32).ravel())
    c=np.ones((len(u),4),np.float32)
    if col is not None: c[:,:3]=col[u]
    a=m.color_attributes.new('Col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',c.ravel())
    m.materials.append(mat); o=place(m)
    if sub: s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
    return o,u
def img(n): i=bpy.data.images.load(D+'textures/'+n,check_existing=True); i.colorspace_settings.name='Non-Color'; return i
def mat_skin(tone=(.62,.40,.29),flush=(.62,.16,.10),lips=(.45,.13,.11),rough=.46,fre=.0,dirt=0.,name='skin',cheeks=()):
    """cheeks: [(centre, radius, strength)] in world space, for blood under the skin."""
    m,t,o=_nt(name); N=t.nodes.new; L=t.links.new; b=N('ShaderNodeBsdfPrincipled'); g=N('ShaderNodeNewGeometry')
    def mix(a,bb,f,mode='MIX'):
        x=N('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type=mode
        for i,q in((0,f),(6,a),(7,bb)):
            if hasattr(q,'links') or hasattr(q,'is_linked'): L(q,x.inputs[i])
            else: x.inputs[i].default_value=q if i==0 else (*q,1)
        return x.outputs[2]
    def noise(sc,lo,hi,d=4):
        n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=sc; n.inputs['Detail'].default_value=d; L(g.outputs['Position'],n.inputs['Vector']); r=N('ShaderNodeMapRange'); r.inputs[1].default_value=.32; r.inputs[2].default_value=.68; r.inputs[3].default_value=lo; r.inputs[4].default_value=hi; L(n.outputs[0],r.inputs[0]); return r.outputs[0]
    def tex(n):
        i=N('ShaderNodeTexImage'); i.image=img(n); return i.outputs[0]
    def mul(a,k): x=N('ShaderNodeMath'); x.operation='MULTIPLY'; L(a,x.inputs[0]); x.inputs[1].default_value=k; return x.outputs[0]
    c=mix(tone,tuple(np.array(tone)*V(.74,.66,.62)),noise(9,0,.75)); c=mix(c,flush,noise(26,0,.16))
    for p,r,k in cheeks:
        d=N('ShaderNodeVectorMath'); d.operation='DISTANCE'; L(g.outputs['Position'],d.inputs[0]); d.inputs[1].default_value=tuple(p); r_=N('ShaderNodeMapRange'); r_.interpolation_type='SMOOTHERSTEP'; r_.inputs[1].default_value=r; r_.inputs[2].default_value=0; r_.inputs[3].default_value=0; r_.inputs[4].default_value=k; L(d.outputs['Value'],r_.inputs[0]); c=mix(c,flush,r_.outputs[0])
    c=mix(c,lips,mul(tex('mpfb_lips.jpg'),.75)); c=mix(c,flush,mul(tex('mpfb_ears.jpg'),.35)); c=mix(c,tuple(np.array(tone)*.45+V(.05,0,.01)),mul(tex('mpfb_eyelids.jpg'),.45))
    if fre: c=mix(c,(.28,.13,.07),mul(noise(420,-1.6,1.0,1),fre))
    if dirt: c=mix(c,(.09,.06,.04),noise(14,-.5*1,dirt))
    L(c,b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=.42
    b.inputs['Subsurface Weight'].default_value=.55; b.inputs['Subsurface Radius'].default_value=(1,.32,.16); b.inputs['Subsurface Scale'].default_value=.009
    n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=330; n.inputs['Detail'].default_value=5; L(g.outputs['Position'],n.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.22; bp.inputs['Distance'].default_value=.002; L(n.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal']); L(b.outputs[0],o.inputs[0]); return m
def eye(c,r,gaze,iris=(.20,.24,.20),glow=0,dead=False):
    m,t,o=_nt('eye'); N=t.nodes.new; L=t.links.new; b=N('ShaderNodeBsdfPrincipled'); a=N('ShaderNodeVertexColor'); a.layer_name='Col'; L(a.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.05; b.inputs['Specular IOR Level'].default_value=.6; b.inputs['Coat Weight'].default_value=1; b.inputs['Coat Roughness'].default_value=.02
    if glow: L(a.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=glow
    L(b.outputs[0],o.inputs[0]); gz=np.asarray(gaze,float); gz/=np.linalg.norm(gz); u=np.cross(gz,V(0,0,1)); u/=np.linalg.norm(u); w=np.cross(u,gz)
    th=np.r_[np.linspace(.001,.62,46),np.linspace(.66,math.pi-.001,34)]; ph=np.linspace(0,2*np.pi,96,endpoint=False)
    R3=r*(1+.055*np.exp(-(th/.42)**4)); P=np.stack([c+R3[i]*(math.cos(t_)*gz+math.sin(t_)*(np.cos(ph)[:,None]*u+np.sin(ph)[:,None]*w)) for i,t_ in enumerate(th)]); v,f=loft(P)
    T,Ph=np.meshgrid(th,ph,indexing='ij'); q=T/.49; ray=.5+.5*_lat(np.stack([np.cos(Ph)*7,np.sin(Ph)*7,q*1.5],-1),1)[...,0]
    ir=np.array(iris)[None,None]*(.45+1.3*ray[...,None])*(1.35-.55*q[...,None]); ir=ir+np.exp(-((q-.42)/.14)**2)[...,None]*V(.16,.09,.02)*.7
    lim=np.clip((q-.80)/.2,0,1)[...,None]; ir=ir*(1-.85*lim); pup=np.clip((q-.34)/.06,0,1)[...,None]; ir=ir*pup+.002
    vein=np.clip(_lat(np.stack([np.cos(Ph)*5,np.sin(Ph)*5,T*3],-1),1)[...,0:1],0,1); sc=V(.60,.55,.50)-vein*V(.02,.16,.16)-np.clip((T-.7)/.9,0,1)[...,None]*V(.1,.2,.2)
    if dead: sc=sc*.04; ir=np.array(iris)[None,None]*np.exp(-(q/.5)**2)[...,None]*1.6+.004
    k=np.clip((q-.98)/.08,0,1)[...,None]; col=ir*(1-k)+sc*k; mb=MB(); mb.add(v,f[:,::-1],np.clip(col.reshape(-1,3),0,1)); return mb.obj('eye',m)
def mat_hair(c=(.10,.045,.02),rough=.32,name='hair',melanin=None,gray=0):
    m,t,o=_nt(name); N=t.nodes.new; b=N('ShaderNodeBsdfHairPrincipled'); b.parametrization='MELANIN' if melanin is not None else 'COLOR'
    if melanin is not None: b.inputs['Melanin'].default_value=melanin[0]; b.inputs['Melanin Redness'].default_value=melanin[1]; b.inputs['Random Color'].default_value=.35
    else: b.inputs['Color'].default_value=(*c,1)
    b.inputs['Roughness'].default_value=rough; b.inputs['Radial Roughness'].default_value=.45; b.inputs['Random Roughness'].default_value=.3; t.links.new(b.outputs[0],o.inputs[0]); return m
def strands(name,P,r,mat):
    """P: (n,k,3) strand points; r: root radius (tapers to the tip)."""
    P=np.asarray(P,np.float32); n,k,_=P.shape; c=bpy.data.hair_curves.new(name); c.add_curves([k]*n); c.attributes['position'].data.foreach_set('vector',P.ravel())
    R_=np.broadcast_to(np.asarray(r,float).reshape(-1,1),(n,1))*np.linspace(1,.25,k)[None]; a=c.attributes.get('radius') or c.attributes.new('radius','FLOAT','POINT'); a.data.foreach_set('value',R_.astype(np.float32).ravel()); c.materials.append(mat); o=bpy.data.objects.new(name,c); bpy.context.scene.collection.objects.link(o); return o
def bvh(v,quads): return BVHTree.FromPolygons(v.tolist(),[[p[0] for p in q] for q in quads])
def cast(bv,p,d,dist=1.): h=bv.ray_cast(Vector(p),Vector(d),dist); return (np.array(h[0]),np.array(h[1])) if h[0] is not None else (None,None)
def near(bv,p): h=bv.find_nearest(Vector(p)); return np.array(h[0]),np.array(h[1])
def bez(P,n):
    """Smooth (n points) through control points, Catmull-Rom. P: (...,k,3)"""
    P=np.asarray(P,float); k=P.shape[-2]; Q=np.concatenate([2*P[...,:1,:]-P[...,1:2,:],P,2*P[...,-1:,:]-P[...,-2:-1,:]],-2); t=np.linspace(0,k-1-1e-6,n); i=t.astype(int); f=(t-i)[:,None]
    a,b,c,d=(Q[...,i+j,:] for j in range(4)); return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f**2+(3*b-a-3*c+d)*f**3)
YOUNGF={'caucasian-female-young':1,'universal-female-young-averagemuscle-averageweight':1}; YOUNGM={'caucasian-male-young':1,'universal-male-young-averagemuscle-averageweight':1}
class Human:
    def __init__(s,shape,pose={},loc=(0,0,0),yaw=0,skin={},iris=(.2,.24,.2),gaze=None,brow=(.05,.025,.012),face_detail=True,scale=1.,glow=0,dead=False,shod=False):
        s.rest=morph(shape); s.sk=Skel(s.rest,pose); v=s.sk.skin(s.rest); z0=v[:13380,2].min(); Rz=rotm('z',yaw); s.k=scale; s.G=lambda p:(np.asarray(p)-V(0,0,z0))@Rz.T*scale+np.asarray(loc,float); s.v=s.G(v); s.R=Rz
        s.body=GR['body']; s.bv=bvh(s.v,s.body); fw=Rz@s.sk.M['head'][:3,:3]@V(0,-1,0); s.fw=fw; s.up=Rz@s.sk.M['head'][:3,:3]@V(0,0,1); s.side=np.cross(s.fw,s.up)*-1  # side: towards the character's left
        s.eyes=[]; s.er=0
        for k in 'lr': e=s.v[vg('helper-%s-eye'%k)]; c=(e.max(0)+e.min(0))/2; r=np.linalg.norm(e-c,axis=1).mean(); s.eyes.append(c); s.er=r
        s.mid=(s.eyes[0]+s.eyes[1])/2; ck=[]
        for sd in(-1,1):
            p=s.mid+s.side*sd*.047-s.up*.036; h,_=near(s.bv,p+fw*.05); ck.append((h,.034,skin.get('cheek',.42)))
        nt,_=near(s.bv,s.mid-s.up*.036+fw*.09); ck.append((nt,.020,skin.get('nose',.40)))
        s.mat=mat_skin(**{k:q for k,q in skin.items() if k not in('cheek','nose')},cheeks=ck)
        az=s.sk.head['foot.L'][2]+.03; s.obj,_=qmesh('body',s.v,[q for q in s.body if not shod or s.rest[q[0][0],2]>az or abs(s.rest[q[0][0],0])>.26],s.mat)
        for c in s.eyes: eye(c-fw*.0006,s.er*.985,fw if gaze is None else np.asarray(gaze)-c,iris,glow,dead)
        if face_detail: s.brows(brow); s.lashes()
    def brows(s,c,n=460,seed=2):
        g=R(seed); m=mat_hair(c,.5,'brow'); P=[]
        for sd,e in((1,s.eyes[0]),(-1,s.eyes[1])):
            for i in range(n):
                t=g.random(); x=-.017+.046*t; h=.0205+.0065*math.sin(min(1,t*1.35)*1.9)-.007*max(0,t-.62)/.38; w=.0044*(1-.72*t)*g.uniform(-1,1)
                p=e+s.side*sd*x+s.up*(h+w)+s.fw*.06; q,nn=cast(s.bv,p,-s.fw,.1)
                if q is None: continue
                d=s.side*sd*(.35+1.1*t)+s.up*(1.0-1.35*t)+g.normal(0,.13,3); d-=nn*d.dot(nn); d/=np.linalg.norm(d); L=.0068*g.uniform(.65,1.1); P.append([q-nn*.0004,q+d*L*.5+nn*.0011,q+d*L+nn*.0007])
        strands('brow',bez(np.array(P),6),.00011,m)
    def lashes(s,seed=3):
        g=R(seed); m=mat_hair((.012,.008,.006),.4,'lash'); P=[]
        for sd,e in((1,s.eyes[0]),(-1,s.eyes[1])):
            for up,cnt,Ln in((1,95,.0085),(-1,55,.0045)):
                for i in range(cnt):
                    t=g.uniform(-1,1); x=t*.0135; last=None
                    for h in np.linspace(0,.013,40):   # climb the eyeball until the lid covers it
                        o=e+s.side*sd*x+s.up*up*h; q,nn=cast(s.bv,o+s.fw*.03,-s.fw,.05)
                        if q is not None and (q-e).dot(s.fw)>math.sqrt(max(0,s.er**2-x*x-h*h))+.0004: last=q; break
                    if last is None: continue
                    d=s.fw*.8+s.up*up*.25+s.side*sd*t*.7; d/=np.linalg.norm(d); L=Ln*g.uniform(.7,1.1)*(1+.25*t); P.append([last-s.fw*.0008,last+d*L*.55,last+d*L*.85+s.up*up*L*.42])
        if P: strands('lash',bez(np.array(P),6),.00006,m)
from lib import _nt,_lat
