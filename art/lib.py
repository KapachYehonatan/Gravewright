"""Shared Blender helpers: numpy mesh building, materials, trees, props, render."""
import bpy, numpy as np, math, os
R = np.random.default_rng

# ---------- mesh building ----------
class MB:
    """Accumulates triangle geometry with per-vertex colour, then becomes one mesh."""
    def __init__(s): s.v=[]; s.f=[]; s.c=[]; s.n=0
    def add(s,v,f,c):
        v=np.asarray(v,np.float32); f=np.asarray(f,np.int32); c=np.asarray(c,np.float32)
        if c.ndim==1: c=np.broadcast_to(c,(len(v),3))
        s.v.append(v); s.f.append(f+s.n); s.c.append(c); s.n+=len(v); return s
    def arrays(s): return np.concatenate(s.v),np.concatenate(s.f),np.concatenate(s.c)
    def mesh(s,name,mat,smooth=True):
        v,f,c=s.arrays(); m=bpy.data.meshes.new(name)
        m.vertices.add(len(v)); m.vertices.foreach_set('co',v.ravel())
        m.loops.add(f.size); m.loops.foreach_set('vertex_index',f.ravel())
        m.polygons.add(len(f)); m.polygons.foreach_set('loop_start',np.arange(0,f.size,3,dtype=np.int32))
        m.update(calc_edges=True)
        m.polygons.foreach_set('use_smooth',np.full(len(f),smooth))
        a=m.color_attributes.new('Col','FLOAT_COLOR','POINT')
        a.data.foreach_set('color',np.c_[c,np.ones(len(c),np.float32)].astype(np.float32).ravel())
        m.materials.append(mat); m.update(); return m
    def obj(s,name,mat,smooth=True,loc=(0,0,0)):
        return place(s.mesh(name,mat,smooth),loc)

def place(mesh,loc=(0,0,0),rot=(0,0,0),scale=1):
    o=bpy.data.objects.new(mesh.name,mesh); o.location=loc; o.rotation_euler=rot
    o.scale=(scale,)*3 if np.isscalar(scale) else scale
    bpy.context.scene.collection.objects.link(o); return o

def tube(p,r,sides=8,cap=True):
    p=np.asarray(p,float); r=np.broadcast_to(np.asarray(r,float),(len(p),))
    t=np.gradient(p,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9
    ref=np.array([0,0,1.]) if abs(t[0,2])<.9 else np.array([1.,0,0])
    u=np.cross(t,ref); u/=np.linalg.norm(u,axis=1,keepdims=True)+1e-9; w=np.cross(t,u)
    a=np.linspace(0,2*np.pi,sides,endpoint=False)
    v=(p[:,None]+r[:,None,None]*(np.cos(a)[None,:,None]*u[:,None]+np.sin(a)[None,:,None]*w[:,None])).reshape(-1,3)
    n=len(p); i=np.arange(n-1)[:,None]*sides; j=np.arange(sides)[None]; k=(j+1)%sides
    A,B,C,D=(i+j).ravel(),(i+k).ravel(),(i+sides+k).ravel(),(i+sides+j).ravel()
    f=np.r_[np.c_[A,B,C],np.c_[A,C,D]]
    if cap:
        v=np.r_[v,p[:1],p[-1:]]; e=n*sides; j=j.ravel();k=k.ravel(); b=(n-1)*sides
        f=np.r_[f,np.c_[np.full(sides,e),k,j],np.c_[np.full(sides,e+1),b+j,b+k]]
    return v,f

def loft(rings):
    """rings: (n,s,3) closed rings -> tris"""
    rings=np.asarray(rings,float); n,s,_=rings.shape
    i=np.arange(n-1)[:,None]*s; j=np.arange(s)[None]; k=(j+1)%s
    A,B,C,D=(i+j).ravel(),(i+k).ravel(),(i+s+k).ravel(),(i+s+j).ravel()
    return rings.reshape(-1,3),np.r_[np.c_[A,B,C],np.c_[A,C,D]]

def box(c,s,rz=0,ry=0,sub=1,jit=0,rng=None):
    """box centre c, full size s; subdivided + jittered for hand-hewn stone"""
    faces=[]; vs=[]; n=0; g=np.linspace(-.5,.5,sub+1)
    for ax in range(3):
        for sg in(-.5,.5):
            U,V=np.meshgrid(g,g,indexing='ij'); P=np.zeros((U.size,3)); o=[(1,2),(2,0),(0,1)][ax]
            P[:,ax]=sg; P[:,o[0]]=U.ravel(); P[:,o[1]]=V.ravel()
            I=np.arange(sub)[:,None]*(sub+1)+np.arange(sub)[None]; I=I.ravel()
            q=np.r_[np.c_[I,I+sub+1,I+sub+2],np.c_[I,I+sub+2,I+1]]
            if sg<0:q=q[:,::-1]
            vs.append(P); faces.append(q+n); n+=len(P)
    v=np.concatenate(vs)*np.asarray(s,float); f=np.concatenate(faces)
    if jit: v=v+noise3(v*1.7+ (rng.uniform(0,50) if rng is not None else 0))*jit
    if ry: v=v@rotm('y',ry).T
    if rz: v=v@rotm('z',rz).T
    return v+np.asarray(c,float),f

def rotm(ax,a):
    c,s=math.cos(a),math.sin(a)
    return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])

# ---------- noise ----------
_P=R(7).random((64,64,64,3)).astype(np.float32)*2-1
def _lat(p,ch):
    i=np.floor(p).astype(int); f=p-i; f=f*f*(3-2*f); o=0
    for dx in(0,1):
        for dy in(0,1):
            for dz in(0,1):
                w=np.abs(1-dx-f[...,0])*np.abs(1-dy-f[...,1])*np.abs(1-dz-f[...,2])
                o=o+w[...,None]*_P[(i[...,0]+dx)&63,(i[...,1]+dy)&63,(i[...,2]+dz)&63,:ch]
    return o
def noise3(p): return _lat(np.asarray(p,float),3)
def fbm(x,y,oct=5,z=0.):
    s=0;a=.5
    x=np.asarray(x,float);y=np.asarray(y,float)
    for k in range(oct):
        s=s+a*_lat(np.stack([x*2**k+k*9.1,y*2**k+k*4.7,np.full(x.shape,z+k*3.3)],-1),1)[...,0]; a*=.5
    return s

# ---------- materials ----------
def _nt(name):
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; t.nodes.clear()
    o=t.nodes.new('ShaderNodeOutputMaterial'); return m,t,o
def mat_col(name,rough=.85,bump=0,bscale=8,var=.25,vscale=3,spec=.25,metal=0,emit=0):
    m,t,o=_nt(name); N=t.nodes.new; L=t.links.new
    b=N('ShaderNodeBsdfPrincipled'); a=N('ShaderNodeVertexColor'); a.layer_name='Col'
    b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=spec; b.inputs['Metallic'].default_value=metal
    g=N('ShaderNodeNewGeometry'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=vscale; n.inputs['Detail'].default_value=6
    L(g.outputs['Position'],n.inputs['Vector'])
    r=N('ShaderNodeMapRange'); r.inputs[1].default_value=.3; r.inputs[2].default_value=.7; r.inputs[3].default_value=1-var; r.inputs[4].default_value=1+var
    L(n.outputs[0],r.inputs[0]); mu=N('ShaderNodeVectorMath'); mu.operation='SCALE'
    L(a.outputs[0],mu.inputs[0]); L(r.outputs[0],mu.inputs['Scale']); L(mu.outputs[0],b.inputs['Base Color'])
    if emit:
        L(a.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    if bump:
        n2=N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=bscale; n2.inputs['Detail'].default_value=8
        L(g.outputs['Position'],n2.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.08
        L(n2.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    L(b.outputs[0],o.inputs[0]); return m
def mat_leaf(name,trans=.55):
    m,t,o=_nt(name); N=t.nodes.new; L=t.links.new
    a=N('ShaderNodeVertexColor'); a.layer_name='Col'; d=N('ShaderNodeBsdfDiffuse'); s=N('ShaderNodeBsdfTranslucent')
    x=N('ShaderNodeMixShader'); x.inputs[0].default_value=trans
    L(a.outputs[0],d.inputs[0]); L(a.outputs[0],s.inputs[0]); L(d.outputs[0],x.inputs[1]); L(s.outputs[0],x.inputs[2]); L(x.outputs[0],o.inputs[0]); return m
def mat_water(name,col=(.02,.035,.03)):
    m,t,o=_nt(name); N=t.nodes.new; L=t.links.new
    b=N('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=.06; b.inputs['Specular IOR Level'].default_value=1
    g=N('ShaderNodeNewGeometry'); v=N('ShaderNodeVectorMath'); v.operation='MULTIPLY'; v.inputs[1].default_value=(1,3.5,1); L(g.outputs['Position'],v.inputs[0])
    n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.6; n.inputs['Detail'].default_value=4; L(v.outputs[0],n.inputs['Vector'])
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.25; bp.inputs['Distance'].default_value=.05; L(n.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    L(b.outputs[0],o.inputs[0]); return m

# ---------- vegetation ----------
def leaf_cards(pos,size,col,rng,up=.35,shape=(.5,1.0)):
    n=len(pos); d=rng.normal(size=(n,3)); d[:,2]-=.25; d/=np.linalg.norm(d,axis=1,keepdims=True)
    q=rng.normal(size=(n,3)); q[:,2]+=up; s=np.cross(d,q); s/=np.linalg.norm(s,axis=1,keepdims=True)+1e-9
    size=np.broadcast_to(size,(n,))[:,None]; a=pos; e=pos+d*size*shape[1]; mid=pos+d*size*.45; nn=np.cross(d,s)*size*.12
    v=np.stack([a,mid+s*size*shape[0]*.5+nn,e,mid-s*size*shape[0]*.5+nn],1).reshape(-1,3)
    i=np.arange(n)*4; f=np.r_[np.c_[i,i+1,i+2],np.c_[i,i+2,i+3]]
    return v,f,np.repeat(col,4,axis=0)

def tree(seed,h=9,r=.38,spread=1.,levels=4,bark=(.09,.065,.05),pal=((.75,.28,.03),(.85,.45,.05),(.55,.13,.02)),leaves=16000,lsize=.17,first=.3,droop=.0,white=False,gnarl=.25):
    """Returns (wood MB, leaf MB)."""
    g=R(seed); W=MB(); tips=[]
    def br(p,d,L,rad,lv):
        n=max(4,int(7-lv)); pts=[p]; ds=[d]
        for k in range(n):
            d=d+g.normal(0,gnarl*(.45 if lv==0 else 1),3); d[2]+=(.12 if lv==0 else .06-droop*lv); d/=np.linalg.norm(d)
            pts.append(pts[-1]+d*L/n); ds.append(d)
        pts=np.array(pts); t=np.linspace(0,1,n+1); rr=rad*(1-t*.72)
        if lv==0: rr=rr*(1+1.1*np.exp(-t*9))
        c=np.array(bark)*g.uniform(.8,1.2)
        v,f=tube(pts,rr,sides=[14,8,6,4,3][min(lv,4)])
        if lv==0: v=v+noise3(v*1.3)*rad*.35
        cc=np.repeat(c[None],len(v),0)
        if white and lv<2:
            st=(noise3(v*np.array([1.5,1.5,7.]))[:,0]>.28)[:,None]; cc=np.where(st,np.array([.05,.045,.04]),np.array([.62,.58,.5]))
        W.add(v,f,cc)
        if lv>=levels-1: tips.extend(pts[1:]); return
        m=g.integers(6,9) if lv==0 else g.integers(3,6)
        for j in range(m):
            u=g.uniform(first if lv==0 else .25,1.) if j else 1.
            i=min(int(u*n),n-1); q=pts[i]+(pts[i+1]-pts[i])*(u*n-i)
            az=g.uniform(0,2*np.pi) if lv else j*2.4+g.uniform(-.4,.4)
            side=np.array([math.cos(az),math.sin(az)*.8,g.uniform(.1,.7)])
            nd=ds[i]*.55+side*spread*(1 if lv==0 else .8); nd/=np.linalg.norm(nd)
            br(q,nd,L*g.uniform(.5,.72)*(1.1-.35*u if lv==0 else 1),rad*(1-.72*u)*g.uniform(.5,.75)+.008,lv+1)
    br(np.zeros(3),np.array([g.normal(0,.05),0,1.]),h*.72,r,0)
    tips=np.array(tips); LB=MB()
    if leaves:
        k=g.integers(0,len(tips),leaves); pos=tips[k]+g.normal(0,1,(leaves,3))*np.array([.42,.42,.28])*h/9
        pal=np.array(pal); cl=noise3(pos*.55+seed*3.1); mix=np.clip(.5+cl[:,:1]*1.1+g.normal(0,.18,(leaves,1)),0,1)*(len(pal)-1)
        a=np.floor(mix).astype(int).ravel().clip(0,len(pal)-2); fr=mix-a[:,None]; col=pal[a]*(1-fr)+pal[a+1]*fr
        col=col*g.uniform(.7,1.25,(leaves,1)); LB.add(*leaf_cards(pos,lsize*g.uniform(.7,1.3,leaves),col,g))
    return W,LB

def tree_objs(name,mw,ml,**k):
    w,l=tree(**k); a=w.mesh(name+'_w',mw); b=l.mesh(name+'_l',ml,False) if l.v else None; return a,b
def put_tree(t,x,y,z,s=1,rz=0,tilt=0):
    for m in t:
        if m: place(m,(x,y,z),(tilt,0,rz),s)

def grass(pos,h,col,rng,blades=1,w=.012,lean=.35):
    """pos (n,3) blade roots -> tapered bent blades, 3 tris each"""
    n=len(pos); az=rng.uniform(0,2*np.pi,n); h=np.broadcast_to(h,(n,))*rng.uniform(.6,1.3,n)
    d=np.c_[np.cos(az),np.sin(az),np.zeros(n)]; s=np.c_[-np.sin(az),np.cos(az),np.zeros(n)]*w
    L=rng.uniform(.1,1,n)*lean; up=np.array([0,0,1.])
    m=pos+up*(h*.55)[:,None]+d*(h*L*.35)[:,None]; e=pos+up*(h*(1-.2*L))[:,None]+d*(h*L)[:,None]
    v=np.stack([pos-s,pos+s,m-s*.7,m+s*.7,e],1).reshape(-1,3); i=np.arange(n)*5
    f=np.r_[np.c_[i,i+1,i+3],np.c_[i,i+3,i+2],np.c_[i+2,i+3,i+4]]
    sh=np.array([.45,.45,.9,.9,1.25]); c=(col[:,None]*sh[None,:,None]).reshape(-1,3); return v,f,c

# ---------- scene / render ----------
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; return bpy.context.scene
def world(col,strength=1.):
    b=[n for n in bpy.context.scene.world.node_tree.nodes if n.type=='BACKGROUND'][0]; b.inputs[0].default_value=(*col,1); b.inputs[1].default_value=strength
def sun(az,el,col,power,soft=2.5):
    """az: degrees from +X toward +Y (where the sun sits); el: elevation"""
    from mathutils import Vector
    l=bpy.data.lights.new('sun','SUN'); l.energy=power; l.color=col; l.angle=math.radians(soft); o=bpy.data.objects.new('sun',l)
    a,e=math.radians(az),math.radians(el); d=Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e)))
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); bpy.context.scene.collection.objects.link(o); return o
def point(loc,col,power,rad=.1):
    l=bpy.data.lights.new('p','POINT'); l.energy=power; l.color=col; l.shadow_soft_size=rad; o=bpy.data.objects.new('p',l); o.location=loc; bpy.context.scene.collection.objects.link(o); return o
def ortho(cx,z0,width,px,py,pitch=10,dist=80):
    """Ortho camera whose image centre passes through world point (cx,0,z0)."""
    s=bpy.context.scene; c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=width if px>=py else width*py/px
    c.clip_end=5000; o=bpy.data.objects.new('c',c); a=math.radians(pitch)
    o.location=(cx,-math.cos(a)*dist,z0+math.sin(a)*dist); o.rotation_euler=(math.pi/2-a,0,0)
    s.collection.objects.link(o); s.camera=o; s.render.resolution_x=px; s.render.resolution_y=py; return o
def render(path,samples=48,scale=100,mist=(75,60),bounces=4,transparent=True):
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=.03
    c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=bounces; c.transparent_max_bounces=4; c.sample_clamp_indirect=4
    s.render.film_transparent=transparent; s.render.resolution_percentage=scale; s.render.use_persistent_data=True
    vl=s.view_layers[0]; vl.use_pass_mist=True; s.world.mist_settings.start,s.world.mist_settings.depth=mist; s.world.mist_settings.falloff='LINEAR'
    im=s.render.image_settings
    if hasattr(im,'media_type'): im.media_type='MULTI_LAYER_IMAGE'
    im.file_format='OPEN_EXR_MULTILAYER'; im.color_depth='16'; s.render.filepath=os.path.abspath(path); bpy.ops.render.render(write_still=True)

def haze(y0,y1,col,mx,z0=None,z1=None):
    """Aerial perspective baked into every material (camera rays only), by depth and optionally low altitude."""
    for m in bpy.data.materials:
        if not m.node_tree or 'NOHAZE' in m.name: continue
        t=m.node_tree; o=[n for n in t.nodes if n.type=='OUTPUT_MATERIAL'][0]
        if not o.inputs[0].links: continue
        src=o.inputs[0].links[0].from_socket; N=t.nodes.new; L=t.links.new
        g=N('ShaderNodeNewGeometry'); x=N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'],x.inputs[0])
        r=N('ShaderNodeMapRange'); r.inputs[1].default_value=y0; r.inputs[2].default_value=y1; r.inputs[3].default_value=0; r.inputs[4].default_value=mx; L(x.outputs[1],r.inputs[0]); f=r.outputs[0]
        if z0 is not None:
            q=N('ShaderNodeMapRange'); q.inputs[1].default_value=z0; q.inputs[2].default_value=z1; q.inputs[3].default_value=1; q.inputs[4].default_value=.35; L(x.outputs[2],q.inputs[0])
            k=N('ShaderNodeMath'); k.operation='MULTIPLY'; L(f,k.inputs[0]); L(q.outputs[0],k.inputs[1]); f=k.outputs[0]
        lp=N('ShaderNodeLightPath'); k=N('ShaderNodeMath'); k.operation='MULTIPLY'; L(f,k.inputs[0]); L(lp.outputs['Is Camera Ray'],k.inputs[1])
        e=N('ShaderNodeEmission'); e.inputs[0].default_value=(*col,1); s=N('ShaderNodeMixShader'); L(k.outputs[0],s.inputs[0]); L(src,s.inputs[1]); L(e.outputs[0],s.inputs[2]); L(s.outputs[0],o.inputs[0])

# ---------- props ----------
STONE=np.array([.23,.21,.19])
def rock(g,s,c=STONE,n=18,squash=.7):
    u=np.linspace(0,2*np.pi,n,endpoint=False); w=np.linspace(-1,1,n//2+1)*.995
    P=np.stack([np.stack([np.cos(u)*math.sqrt(1-k*k),np.sin(u)*math.sqrt(1-k*k),np.full(n,k)],-1) for k in w])
    v,f=loft(P); v=v*(1+noise3(v*1.1+g.uniform(0,40))[:,:1]*.55+noise3(v*2.9+g.uniform(0,40))[:,:1]*.22)
    v=v*np.array([1,.85,squash])*s; col=np.asarray(c)*g.uniform(.8,1.2)
    moss=np.clip(noise3(v*1.8+3)[:,:1]*2+ (v[:,2:]/s)*.5,0,1)*.6
    return v,f,col*(1-moss)+np.array([.13,.15,.04])*moss
def menhir(mb,g,x,y,z,h,w,tilt=0):
    v,f=box((0,0,h/2-.25),(w,w*.6,h+.5),sub=9,jit=.13*w+.05,rng=g); v[:,0]*=1-.28*np.clip(v[:,2]/h,0,1)**2; v=v@rotm('y',tilt).T@rotm('z',g.uniform(-.5,.5)).T
    moss=np.clip(noise3(v*1.5)[:,:1]*1.6+.2-(v[:,2:]/h)*.5,0,1)*.75; c=STONE*g.uniform(.85,1.2)
    mb.add(v+[x,y,z],f,c*(1-moss)+np.array([.14,.16,.045])*moss)
def candle(mb,fl,x,y,z,h,g):
    mb.add(*tube([[x,y,z],[x,y,z+h]],[.035,.03],8),(.75,.66,.48)); a=np.linspace(0,1,6)
    fl.add(*tube(np.c_[np.full(6,x),np.full(6,y),z+h+.02+a*.1],.018*np.sin(a*np.pi*.9+.25)+.002,6),(1,.55,.16))
def arch(mb,g,x,y,z,w,h,t=.5,d=.6,upto=1.,rz=0):
    """pointed gothic arch of separate voussoirs, optionally broken (upto<1)"""
    hs=h*.5; V=[]
    for sx in(-1,1):
        k=0; zz=0
        while zz<hs:
            bh=g.uniform(.28,.42); V.append((box((sx*w/2+g.normal(0,.015),g.normal(0,.02),zz+bh/2),(t*(1.25 if k==0 else 1),d,bh*.97),rz=g.normal(0,.02),sub=4,jit=.045,rng=g))); zz+=bh; k+=1
        Rr=w; cx=-sx*w/2; am=math.acos(.5); n=9
        for i in range(n):
            if sx>0 and i/n>upto: continue
            a=(i+.5)/n*am; px=cx+sx*Rr*math.cos(a); pz=hs+Rr*math.sin(a)*(h-hs)/(w*.866)
            V.append(box((px,0,pz),(t*.95,d*.95,Rr*am/n*1.02*(h-hs)/(w*.866)),ry=-sx*a,sub=4,jit=.04,rng=g))
    for v,f in V:
        v=v@rotm('z',rz).T; moss=np.clip(noise3(v*1.4+x)[:,:1]*1.8-.1,0,1)*.6; c=STONE*g.uniform(.8,1.25); mb.add(v+[x,y,z],f,c*(1-moss)+np.array([.13,.15,.04])*moss)
def house(mb,win,g,x,y,z,w=5,d=4,h=2.6,rh=2.8,rz=0,s=1,roofc=(.16,.075,.045),wall=(.5,.41,.28),rows=17):
    P=[]
    P.append((*box((0,0,h/2),(w,d,h),sub=6,jit=.03,rng=g),wall))
    P.append((*box((0,0,.25),(w+.2,d+.2,.7),sub=8,jit=.08,rng=g),STONE))
    tb=(.06,.035,.022)
    for xx in np.linspace(-w/2,w/2,5): P.append((*box((xx,-d/2-.03,h/2),(.17,.14,h),jit=.02,sub=3,rng=g),tb))
    for zz in(.75,h*.55,h-.05): P.append((*box((0,-d/2-.04,zz),(w+.15,.14,.16),jit=.02,sub=4,rng=g),tb))
    for sx in(-1,1): P.append((*box((sx*w*.375,-d/2-.05,h*.4),(.13,.12,h*.62),ry=sx*.5,jit=.02,sub=3,rng=g),tb))
    # gable ends + shingled roof
    for sx in(-1,1):
        v=np.array([[sx*w/2,-d/2,h],[sx*w/2,d/2,h],[sx*w/2,0,h+rh]]); P.append((v,np.array([[0,1,2]]),wall))
    sl=math.hypot(d/2+.5,rh*1.15); an=math.atan2(rh,d/2)
    for sy in(-1,1):
        for r in range(rows):
            u=(r+.5)/rows; n=int(w*4.2)
            for i in range(n):
                xx=(i+.5+(r%2)*.5)/n*(w+1)-(w+1)/2; sag=-.22*math.cos(xx/(w+1)*np.pi)*(1-u*.3)
                P.append((*box((xx,sy*(d/2+.5)*(1-u),h-.35+(rh+.45)*u+sag),((w+1)/n*.96*g.uniform(.85,1.05),sl/rows*1.7,.045),rz=0),np.array(roofc)*g.uniform(.65,1.5)+np.array([.0,.035,0])*g.uniform(0,1)))
                v=P[-1][0]; c0=v.mean(0); q=(v-c0)@rotm('x',-sy*an+sy*g.normal(-.06,.04)).T; P[-1]=(q+c0+[0,0,g.normal(0,.018)],P[-1][1],P[-1][2])
    P.append((*box((w*.28,.3,h+rh*.75),(.65,.65,2.2),sub=5,jit=.07,rng=g),STONE*.9))
    M=rotm('z',rz)
    for v,f,c in P: mb.add((v*s)@M.T+[x,y,z],f,np.array(c)*1.)
    for xx in(-w*.25,w*.25) if w>3 else (0,):
        v,f=box((xx,-d/2-.05,h*.36+.45),(.62,.06,.8)); win.add((v*s)@M.T+[x,y,z],f,(1,.5,.14))
        for q in(-.0,): 
            v,f=box((xx,-d/2-.09,h*.36+.45),(.05,.05,.8)); mb.add((v*s)@M.T+[x,y,z],f,tb); v,f=box((xx,-d/2-.09,h*.36+.45),(.62,.05,.05)); mb.add((v*s)@M.T+[x,y,z],f,tb)
        v,f=box((xx,-d/2-.09,h*.36),(.8,.16,.1)); mb.add((v*s)@M.T+[x,y,z],f,tb)
def fence(mb,g,x0,x1,y,hf,step=1.1):
    xs=np.arange(x0,x1,step); prev=None
    for x in xs:
        z=float(hf(x,y)); t=g.normal(0,.06); mb.add(*box((x,y,z+.45),(.11,.1,1.15),ry=t,sub=3,jit=.03,rng=g),np.array([.13,.095,.07])*g.uniform(.8,1.2))
        if prev is not None:
            for k in(.4,.78):
                if g.random()<.88: mb.add(*tube([[prev[0]-.1,y-.06,prev[1]+k+g.normal(0,.04)],[(x+prev[0])/2,y-.07,(z+prev[1])/2+k-.03],[x+.1,y-.06,z+k+g.normal(0,.04)]],.04,6),np.array([.15,.11,.08])*g.uniform(.8,1.2))
        prev=(x,z)
def lantern_post(mb,fl,g,x,y,z,h=2.6):
    mb.add(*tube([[x,y,z-.2],[x+.03,y,z+h*.5],[x,y,z+h]],[.07,.055,.05],7),(.09,.06,.045)); mb.add(*tube([[x-.05,y,z+h-.1],[x+.35,y,z+h+.06],[x+.6,y,z+h-.02]],.03,6),(.09,.06,.045))
    lx,lz=x+.55,z+h-.42; fl.add(*box((lx,y,lz),(.13,.13,.2)),(1,.5,.14)); 
    for dz in(-.14,.14): mb.add(*box((lx,y,lz+dz),(.22,.22,.04)),(.05,.045,.04))
    for a in(-1,1):
        for b in(-1,1): mb.add(*box((lx+a*.09,y+b*.09,lz),(.02,.02,.28)),(.05,.045,.04))
    mb.add(*tube([[lx,y,lz+.14],[lx,y,lz+.4]],.01,4),(.05,.045,.04)); return lx,y,lz
