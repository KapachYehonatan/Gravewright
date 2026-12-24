"""Hair and clothing. Cloth is draped on the posed body with Blender's cloth solver, then cached."""
from human import *
from lib import _nt,_lat
import hashlib,os
def inside_hair(H,p):
    q=p-H.mid; u=q@H.up; f=q@H.fw; x=np.abs(q@H.side); line=np.interp(-f,[-.03,.0,.025,.045,.060,.075,.092,.12,.16,.22],[.064,.060,.052,.036,.014,-.012,-.022,-.045,-.072,-.080])+.004*np.sin(q@H.side*160)+.003*np.sin(q@H.side*410+1); return (u>line)&~((x>.0735)&(u<.012)&(-f<.135)&(-f>.078))
def scalp(H,n,g):
    """n random points (with normals) on the hair-bearing skin."""
    T=np.array([[H.v[q[a][0]] for a in t] for q in H.body for t in((0,1,2),(0,2,3)) if H.v[q[0][0],2]>H.mid[2]-.12 and (H.v[q[0][0]]-H.mid)@H.fw<.03]); c=T.mean(1); T=T[inside_hair(H,c)]
    n_=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); A=np.linalg.norm(n_,axis=1); i=g.choice(len(T),n,p=A/A.sum()); a,b=g.random((2,n)); k=a+b>1; a[k],b[k]=1-a[k],1-b[k]
    return T[i,0]+a[:,None]*(T[i,1]-T[i,0])+b[:,None]*(T[i,2]-T[i,0]),n_[i]/A[i][:,None]
def swept(H,mat,n=13000,tie=(-.178,-.062),tail=None,seed=4,loose=70,r=.00011,puff=1.,part=0):
    """Hair drawn back over the skull to a tie at the nape, then a loose tail. A few strands always escape."""
    g=R(seed); P,N=scalp(H,n,g); C=H.mid-H.fw*.085+H.up*.035; T=H.mid+H.fw*tie[0]+H.up*tie[1]; d0=P-C; r0=np.linalg.norm(d0,axis=1); d0/=r0[:,None]; dT=(T-C)/np.linalg.norm(T-C)
    cl=g.integers(0,420,n); cj=g.normal(0,1,(420,4)); lay=g.random(n)**1.4
    # brushed up over the crown at the front, straight back at the sides
    k=(np.clip((d0@H.fw+.35)/.8,0,1)*np.clip((d0@H.up-.02)/.45,0,1))[:,None]; M=(d0+dT)/np.maximum(np.linalg.norm(d0+dT,axis=1),.2)[:,None]*(1-k)+(H.up*1.15-H.fw*.25+(d0@H.side)[:,None]*H.side*1.1)*k; M/=np.linalg.norm(M,axis=1)[:,None]; pts=[]
    for t in np.linspace(0,1,9):
        k=t**.92; d=(1-k)**2*d0+2*k*(1-k)*M*1.25+k*k*dT; d/=np.linalg.norm(d,axis=1)[:,None]
        hit=np.empty((n,3)); nn=np.empty((n,3))
        for i in range(n):
            h=H.bv.ray_cast(Vector(C+d[i]*.2),Vector(-d[i]),.2); hit[i]=h[0] if h[0] else C+d[i]*r0[i]; nn[i]=d[i]
        lift=(.0015+(.007+.016*lay*puff)*math.sin(min(1,t*2.6)*1.57))*(1-.55*t)+cj[cl,0]*.0024*math.sin(t*3.1); q=hit+nn*lift[:,None]+(H.up*cj[cl,1][:,None]+H.side*cj[cl,2][:,None])*.0040*math.sin(t*3.1)
        if t==1: q=T+(q-T)*.35+g.normal(0,.0035,(n,3))
        pts.append(q)
    if tail is not None:
        TL=bez(np.array(tail),7)[1:]
        for j,c in enumerate(TL):
            u=(j+1)/len(TL); pts.append(c+g.normal(0,1,(n,3))*(.010+.010*math.sin(u*2.6))+cj[cl][:,:3]*.007*u)
    o=strands('hair',bez(np.stack(pts,1),30),r,mat)
    if loose:
        P2,_=scalp(H,6000,g); q=P2-H.mid; f=q@H.fw; u=q@H.up; x=q@H.side; L=[]
        for sd,cnt in((1,4),(-1,3)):   # a few locks at the temples have worked free
            Q=P2[(f>-.070)&(f<-.012)&(u<.052)&(x*sd>.045)]
            for c in Q[g.choice(len(Q),cnt,replace=False)] if len(Q)>=cnt else Q:
                k=g.uniform(.6,1.2); w1=g.normal(0,.007,3); e=g.uniform(.004,.026); near_=Q[np.argsort(np.linalg.norm(Q-c,axis=1))[:loose//4]]
                for p in near_: n_=g.normal(0,.0016,3); L.append([p,p+H.fw*.010+H.up*.006+H.side*sd*.008,c+H.fw*.018*k-H.up*.040*k+H.side*sd*.018+w1+n_,c+H.fw*.006-H.up*.095*k+H.side*sd*.016+w1*2+n_*1.6,c-H.fw*.004-H.up*.150*k+H.side*sd*e+n_*3])
        strands('loose',bez(np.array(L),26),r*1.0,mat)
    # short new hairs soften the hairline
    P3,N3=scalp(H,9000,g); k=(P3-H.mid)@H.fw>-.10; P3,N3=P3[k][:1500],N3[k][:1500]; b=-H.fw*.7+H.up*.25+g.normal(0,.25,(len(P3),3)); b-=N3*(b*N3).sum(1)[:,None]; b/=np.linalg.norm(b,axis=1)[:,None]; strands('fuzz',bez(np.stack([P3,P3+b*.008+N3*.002,P3+b*.018+N3*.0025],1),6),r*.7,mat); return o
def mat_cloth(name,c,c2=None,rough=.9,weave=900,wear=.25,sheen=.35,bump=.35,scale=5,metal=0):
    m,t,o=_nt(name); N=t.nodes.new; L=t.links.new; b=N('ShaderNodeBsdfPrincipled'); g=N('ShaderNodeNewGeometry'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=7; n.inputs['Roughness'].default_value=.65; L(g.outputs['Position'],n.inputs['Vector'])
    r=N('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.34; e[1].position=.68; c=np.array(c); e[0].color=(*(c*(1-wear) if c2 is None else np.array(c2)),1); e[1].color=(*np.clip(c*(1+wear),0,1),1); L(n.outputs[0],r.inputs[0])
    # rubbed edges and dirt in the folds
    p=N('ShaderNodeMapRange'); p.inputs[1].default_value=.42; p.inputs[2].default_value=.6; p.inputs[3].default_value=.72; p.inputs[4].default_value=1.25; L(g.outputs['Pointiness'],p.inputs[0]); x=N('ShaderNodeVectorMath'); x.operation='SCALE'; L(r.outputs[0],x.inputs[0]); L(p.outputs[0],x.inputs['Scale']); L(x.outputs[0],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=.2; b.inputs['Sheen Weight'].default_value=sheen; b.inputs['Sheen Roughness'].default_value=.5; b.inputs['Metallic'].default_value=metal
    w=N('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=weave; w.inputs['Detail'].default_value=2; L(g.outputs['Position'],w.inputs['Vector']); w2=N('ShaderNodeTexNoise'); w2.inputs['Scale'].default_value=60; w2.inputs['Detail'].default_value=5; L(g.outputs['Position'],w2.inputs['Vector'])
    b1=N('ShaderNodeBump'); b1.inputs['Strength'].default_value=bump; b1.inputs['Distance'].default_value=.0015; L(w.outputs[0],b1.inputs['Height']); b2=N('ShaderNodeBump'); b2.inputs['Strength'].default_value=bump; b2.inputs['Distance'].default_value=.004; L(w2.outputs[0],b2.inputs['Height']); L(b1.outputs[0],b2.inputs['Normal']); L(b2.outputs[0],b.inputs['Normal']); L(b.outputs[0],o.inputs[0]); return m
def simulate(key,v,F,H,extra=(),frames=26,shrink=-.08,mass=.3,stiff=15,bend=.6,pin=None,sub=1,wind=None,thick=.004,fric=8,selfc=False):
    """Drape a mesh on a person. Returns (verts, faces)."""
    h=hashlib.md5(repr((key,np.round(v,4).tobytes(),frames,shrink,mass,stiff,bend,sub,wind,len(extra),selfc,np.round(H.v[::50],3).tobytes())).encode()).hexdigest()[:10]; fn='out/sim_%s_%s.npz'%(key,h)
    if os.path.exists(fn): d=np.load(fn,allow_pickle=True); return d['v'],[list(q) for q in d['f']]
    s=bpy.context.scene; tmp=[]
    def add(n,vv,ff): m=bpy.data.meshes.new(n); m.from_pydata(vv.tolist(),[],[list(map(int,q)) for q in ff]); o=place(m); tmp.append(o); return o
    for i,(cv,cf) in enumerate([(H.v,[[p[0] for p in q] for q in H.body]),*extra]): c=add('col%d'%i,cv,cf); c.modifiers.new('c','COLLISION'); c.collision.thickness_outer=thick; c.collision.cloth_friction=fric; c.collision.damping=.6
    o=add('cloth',v,F)
    if pin is not None: q=o.vertex_groups.new(name='pin'); q.add([int(i) for i in pin],1,'ADD')
    if sub: a=o.modifiers.new('s','SUBSURF'); a.levels=a.render_levels=sub
    c=o.modifiers.new('cl','CLOTH').settings; c.quality=6; c.mass=mass; c.tension_stiffness=c.compression_stiffness=stiff; c.shear_stiffness=stiff*.35; c.bending_stiffness=bend; c.shrink_min=shrink; c.air_damping=2
    if pin is not None: c.vertex_group_mass='pin'
    k=o.modifiers['cl'].collision_settings; k.collision_quality=3; k.distance_min=thick; k.use_self_collision=selfc; k.self_distance_min=.005; k.self_friction=4
    if wind: w=bpy.data.objects.new('w',None); bpy.ops.object.effector_add(type='WIND'); w=bpy.context.object; tmp.append(w); w.rotation_euler=Vector(wind[:3]).to_track_quat('Z','Y').to_euler(); w.field.strength=wind[3]; w.field.noise=wind[4] if len(wind)>4 else 2
    o.modifiers['cl'].point_cache.frame_end=frames+2; s.frame_start=1; s.frame_end=frames
    for f in range(1,frames+1): s.frame_set(f)
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()); m=e.to_mesh(); V_=np.empty(len(m.vertices)*3,np.float32); m.vertices.foreach_get('co',V_); V_=V_.reshape(-1,3).astype(float); F_=[list(p.vertices) for p in m.polygons]; e.to_mesh_clear()
    for q in tmp: bpy.data.objects.remove(q)
    s.frame_set(1); fa=np.empty(len(F_),object); fa[:]=F_; np.savez(fn,v=V_,f=fa); return V_,F_
def cloth_obj(name,v,F,mat,solid=.004,sub=1):
    m=bpy.data.meshes.new(name); m.from_pydata(np.asarray(v).tolist(),[],F); m.polygons.foreach_set('use_smooth',np.ones(len(F),bool)); m.materials.append(mat); o=place(m)
    if solid: a=o.modifiers.new('t','SOLIDIFY'); a.thickness=solid; a.offset=1
    if sub: a=o.modifiers.new('s','SUBSURF'); a.levels=a.render_levels=sub
    return o
def cut(H,part,sel):
    """Part of a helper garment (tights or skirt) as (verts, faces, rest verts); sel works on resting coordinates."""
    q=[[p[0] for p in f] for f in GR['helper-'+part]]; c=np.array([H.rest[f].mean(0) for f in q]); k=sel(c); q=[f for f,a in zip(q,k) if a]; u,inv=np.unique(np.concatenate(q),return_inverse=True); n=0; F=[]
    for f in q: F.append(inv[n:n+len(f)].tolist()); n+=len(f)
    return H.v[u].copy(),F,H.rest[u]
def normals(v,F):
    n=np.zeros_like(v)
    for f in F: a=np.cross(v[f[1]]-v[f[0]],v[f[2]]-v[f[0]]); n[f]+=a
    return n/(np.linalg.norm(n,axis=1)[:,None]+1e-9)
def rj(H,b): return H.sk.head[b]      # resting joint
def J(H,b): return H.G(H.sk.at(b))    # posed joint
def shirt(H,mat,infl=.016,key='shirt',low=-.10,neck=.015,shrink=-.10,sleeve=.0,**k):
    hz=rj(H,'upperleg01.L')[2]; nz=rj(H,'neck01')[2]; wx=abs(rj(H,'wrist.L')[0])-sleeve
    v,F,r=cut(H,'tights',lambda c:((c[:,2]>hz-low-.02)|(np.abs(c[:,0])>.24))&(c[:,2]<nz+neck)&(np.abs(c[:,0])<wx)); arm=np.clip((np.abs(r[:,0])-.2)/.12,0,1); v=v+normals(v,F)*(infl+arm*.012)[:,None]
    v,F=simulate(key,v,F,H,shrink=shrink,**k); return cloth_obj(key,v,F,mat),(v,F)
def cloak(H,mat,L=1.0,open_=62,key='cloak',lift=.03,extra=(),wind=None,flare=.62,**k):
    n0=J(H,'neck01'); a=np.radians(np.linspace(open_,360-open_,64)); m=max(12,int(L*34)); v=[]
    for i in range(m):
        t=i/(m-1); rr=.085+L*t*flare; z=n0[2]+lift+.02-L*t*.62; fold=1+.035*np.sin(a*13)*min(1,t*3); d=np.cos(a)[:,None]*H.R@V(0,-1,0)[None].T if 0 else None
        f=H.R@V(0,-1,0); sd=H.R@V(1,0,0); v.append(V(n0[0],n0[1],z)-f*.012+(np.cos(a)[:,None]*f+np.sin(a)[:,None]*sd)*rr*fold[:,None])
    v=np.concatenate(v); w=64; F=[[i*w+j,i*w+j+1,(i+1)*w+j+1,(i+1)*w+j] for i in range(m-1) for j in range(w-1)]
    v,F=simulate(key,v,F,H,extra=extra,pin=np.arange(w),wind=wind,**{**dict(shrink=-.02,mass=.45,stiff=12,bend=1.5,frames=34),**k}); return cloth_obj(key,v,F,mat,.006),(v,F)
def fur(H,mat,n=16000,open_=40,R0=.078,Lh=.030,seed=6,drop=.052,extra=(),r=.00019):
    """A heavy fur collar lying on the shoulders."""
    g=R(seed); n0=J(H,'neck01'); f=H.R@V(0,-1,0); sd=H.R@V(1,0,0); bv=[H.bv]+[BVHTree.FromPolygons(v.tolist(),F) for v,F in extra]; a=np.radians(g.uniform(open_,360-open_,n)); b=g.uniform(0,2*np.pi,n); q=np.abs(np.radians(180)-a)/np.pi
    P=[];cl=g.normal(0,1,(900,3))
    for i in range(n):
        d=math.cos(a[i])*f+math.sin(a[i])*sd; rr=R0+drop*.55; c=n0-f*.012+d*rr; z=-9
        for t in bv:
            h=t.ray_cast(Vector((c[0],c[1],n0[2]+.12)),Vector((0,0,-1)),.6)
            if h[0]: z=max(z,h[0][2])
        c[2]=(z if z>-9 else n0[2]-.05)+.022; o=d*math.cos(b[i])*drop+V(0,0,1)*math.sin(b[i])*.034; e=o/np.linalg.norm(o); L=Lh*g.uniform(.6,1.25); k=cl[(int(a[i]*30)*7+int(b[i]*6))%900]*.35; w=e*.8+V(0,0,-.55)+d*.25+k*.6
        P.append([c+o,c+o+(e+k*.2)*L*.45,c+o+(e*.6+w*.5)*L*.85,c+o+w*L*1.05])
    return strands('fur',bez(np.array(P),9),r,mat)
def strap(H,pts,w,mat,over,seed=0,th=.004,off=.004):
    """A leather strap: control points projected onto the outermost layer."""
    P=bez(np.array(pts),60); bv=[H.bv]+[BVHTree.FromPolygons(v.tolist(),F) for v,F in over]; T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]; ax=J(H,'spine03'); L=[]
    for p,t in zip(P,T):
        c=V(ax[0],ax[1],p[2]); d=p-c; d/=np.linalg.norm(d); best=0
        for b in bv:
            h=b.ray_cast(Vector(c+d*.7),Vector(-d),.7)
            if h[0]: best=max(best,(np.array(h[0])-c)@d)
        q=c+d*(best+off); s_=np.cross(t,d); s_/=np.linalg.norm(s_); L.append([q-s_*w/2,q+s_*w/2])
    L=np.array(L); L[1:-1]=(L[:-2]+2*L[1:-1]+L[2:])/4; v,f=strip(L); return cloth_obj('strap',v,f.tolist(),mat,th,1)
def strip(rows):
    rows=np.asarray(rows,float); n,s,_=rows.shape; I=(np.arange(n-1)[:,None]*s+np.arange(s-1)[None]).ravel(); return rows.reshape(-1,3),np.r_[np.c_[I,I+1,I+s+1],np.c_[I,I+s+1,I+s]]
def area(p,t,size,e,c):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=e; l.color=c; o=bpy.data.objects.new('a',l); o.location=p; o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.collection.objects.link(o); return o
def persp(p,t,deg,w,h):
    c=ortho(0,1.5,1,w,h); c.data.type='PERSP'; c.data.angle=math.radians(deg); c.location=p; c.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler(); return c

def scarf(H,mat,r0=.082,h=.12,key='scarf',extra=(),turns=9,**k):
    """A long loop of wool dropped around the neck until it crumples."""
    n=J(H,'neck01'); a=np.linspace(0,2*np.pi,72,endpoint=False); f=H.R@V(0,-1,0); sd=H.R@V(1,0,0); m=9; v=[]
    for i in range(m):
        t=i/(m-1); rr=r0+.052*t+.005*np.sin(a*5+t*6)+.004*np.sin(a*turns-t*9); v.append(n+V(0,0,.050-h*t)+f*.006+(np.cos(a)*rr)[:,None]*f+(np.sin(a)*rr*1.02)[:,None]*sd+V(0,0,1)*(np.sin(a*3+t*5)*.008)[:,None])
    v=np.concatenate(v); w=72; F=[[i*w+j,i*w+(j+1)%w,(i+1)*w+(j+1)%w,(i+1)*w+j] for i in range(m-1) for j in range(w)]
    v,F=simulate(key,v,F,H,extra=extra,**{**dict(shrink=.02,mass=.4,stiff=8,bend=14,frames=22,selfc=False),**k}); return cloth_obj(key,v,F,mat,.007),(v,F)
