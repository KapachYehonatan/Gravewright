import sys; from amber_common import *
q=float(sys.argv[1]); spp=int(sys.argv[2]); g=R(9); reset(); PW=3072; WW=1000.
soil=mat_col('soil',.97,.6,.12,.25,.03); st=mat_col('st',.9,.6,.3,.3,.1)
nx,ny=1400,700; X,Y=np.meshgrid(np.linspace(-30,1030,nx),np.linspace(-60,640,ny),indexing='ij')
def ridged(x,y,s):
    v=0;a=.5
    for k in range(6): n=1-np.abs(fbm(x*s*2**k+k*7,y*s*2**k+k*3,1)*2.6); v=v+a*np.clip(n,0,1)**2; a*=.5
    return v
wx=X+fbm(X*.012,Y*.012,4)*60; wy=Y+fbm(X*.012+9,Y*.012,4)*60; rg=ridged(wx,wy,.011)
Z=fbm(X*.008,Y*.008,5)*22
for px,py,h,w in[(70,470,170,190),(215,540,235,210),(330,430,135,150),(455,560,205,190),(575,470,150,150),(740,560,250,230),(880,450,170,170),(985,540,215,190),(150,330,85,130),(420,300,70,140),(840,310,80,140)]:
    d=np.hypot(wx-px,(wy-py)*.9)/w; Z=np.maximum(Z,.56*h*np.clip(1-d,0,1)**1.15*(.62+.62*rg)+fbm(X*.008,Y*.008,5)*22)
Z=Z+66*np.exp(-(np.hypot(X-655,(Y-215)*.8)/46)**2.4)*(.85+.3*rg)-1.2*np.clip(-Y,0,99)
n=fbm(X*.03,Y*.03,5)[...,None]; z=Z[...,None]; gx,gy=np.gradient(Z); slope=np.clip(np.hypot(gx,gy)[...,None]*1.1-.55,0,1)
snow=np.clip((z-18+n*34)/16,0,1)*(1-slope*.75); c=np.array([.30,.16,.05])*(1+n)+np.array([.1,.0,-.02])*np.clip(n*3,0,1); rk=np.clip((z-45+n*40)/40,0,1); rk=np.maximum(rk,slope)
c=c*(1-rk)+np.array([.20,.17,.19])*rk; c=c*(1-snow)+np.array([.85,.82,.86])*snow
I=(np.arange(nx-1)[:,None]*ny+np.arange(ny-1)[None]).ravel(); f=np.r_[np.c_[I,I+ny,I+ny+1],np.c_[I,I+ny+1,I+1]]
b=MB(); b.add(np.stack([X,Y,Z],-1).reshape(-1,3),f,np.clip(c,.01,1).reshape(-1,3)); b.obj('m',soil)
b=MB(); z0=float(Z[int((655+30)/1060*(nx-1)),int((215+60)/700*(ny-1))])-4; w=MB()
for dx,dy,r,h,cap in[(0,0,13,46,1),(-15,3,9,30,1),(14,2,10,36,0),(25,6,7,20,1),(-26,6,7,15,0),(6,8,30,17,0),(-10,8,26,12,0),(4,-3,5,60,1)]:
    b.add(*tube([[655+dx,215+dy,z0-26],[655+dx,215+dy,z0+h]],[r/2*1.1,r/2],10),(.24,.20,.19))
    if cap: b.add(*tube([[655+dx,215+dy,z0+h],[655+dx,215+dy,z0+h+r*1.5]],[r*.62,.1],10),(.12,.07,.07))
    w.add(*box((655+dx,215+dy-r/2-.3,z0+h*.7),(1.1,.6,2.6)),(1,.55,.2))
b.obj('castle',st); w.obj('win',mat_col('w NOHAZE',emit=5)); world((.20,.28,.55),.8); sun(70,30,(.62,.76,1),3.2); haze(-60,640,(.13,.20,.38),.72,-20,220)
ortho(WW/2,-42,WW,PW,1080,3,900); print('built',flush=True); render('out/nfar%s.exr'%('' if q==1 else '_t'),spp,int(q*100))
