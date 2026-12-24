"""Interface pieces made with the same brushes as the world."""
import sys; sys.path.insert(0,'/home/claude/game/paint'); import os; os.chdir('/home/claude/game/paint')
from painter import *; import subprocess
g=np.random.default_rng(5)
def stroke(name,c,w=900,h=110,n=5,seed=1,var=.10,taper=True):
    """One loaded brush pulled across: the health bars and highlights."""
    r=np.random.default_rng(seed); can=np.zeros((h,w,3),np.float32); al=np.zeros((h,w),np.float32); hg=np.zeros((h,w),np.float32)
    for i in range(n):
        t=cv2.resize(TEX[r.integers(len(TEX))],(int(w*r.uniform(.94,1.0)),int(h*r.uniform(.55,.9)))); y=int(r.uniform(0,h-t.shape[0])); x=int(r.uniform(0,w-t.shape[1]+1)); a=t*.95; k=np.array(c)*(1+r.normal(0,var)); s=np.s_[y:y+t.shape[0],x:x+t.shape[1]]; can[s]=can[s]*(1-a[...,None])+k*(.8+.35*t[...,None])*a[...,None]; al[s]=1-(1-al[s])*(1-a); hg[s]=np.maximum(hg[s],t)
    e=cv2.Sobel(cv2.GaussianBlur(hg,(0,0),1),cv2.CV_32F,0,1)*.22; can=np.clip(can/np.maximum(al,1e-3)[...,None]*(1+e[...,None]),0,1); cv2.imwrite(f'ui/{name}.png',(np.dstack([can[...,::-1],np.clip(al*1.1,0,1)])*255).astype('uint8'))
stroke('red',(.62,.13,.08),seed=2); stroke('bone',(.80,.70,.52),seed=3); stroke('dark',(.07,.055,.05),seed=4,n=7); stroke('ochre',(.80,.52,.18),seed=6); stroke('teal',(.10,.27,.30),seed=7); stroke('plate',(.075,.06,.055),900,300,16,seed=9)
def disc(name,svg,base,S=420,ring=None):
    open('ui/_i.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{S}" height="{S}" viewBox="0 0 100 100">{svg}</svg>'); subprocess.run(['node','ui/rast.js','ui/_i.svg','ui/_i.png',str(S)],check=True); x=cv2.cvtColor(cv2.imread('ui/_i.png'),cv2.COLOR_BGR2RGB).astype(np.float32)/255
    p=paint(x,np.full(x.shape[:2],.55,np.float32),radii=(70,42,24,14,8),fine=.2,jit=.05,seed=len(name),relief=1.5); yy,xx=np.mgrid[0:S,0:S]/S-.5; an=np.arctan2(yy,xx); r=np.hypot(xx,yy); e=.445+.012*np.sin(an*3+len(name))+.007*np.sin(an*11)+.006*cv2.GaussianBlur(np.random.default_rng(len(name)).normal(0,1,(S,S)).astype(np.float32),(0,0),5)*9; a=np.clip((e-r)*S/5,0,1)
    if ring is not None: b=np.exp(-((r-.415)/.018)**2)*(.55+.45*np.sin(an*1+2.2))*(.75+.25*np.sin(an*23+3*np.sin(an*7))); p=p*(1-b[...,None])+np.array(ring)*b[...,None]
    cv2.imwrite(f'ui/{name}.png',(np.dstack([np.clip(p,0,1)[...,::-1],a])*255).astype('uint8'))
open('ui/rast.js','w').write("const{chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const S=+process.argv[4];const p=await b.newPage({viewport:{width:S,height:S}});await p.setContent('<body style=\"margin:0;background:#15110f\">'+fs.readFileSync(process.argv[2],'utf8'));await p.screenshot({path:process.argv[3]});await b.close()})()")
G='<defs><radialGradient id="b" cx=".36" cy=".28" r=".9"><stop offset="0" stop-color="{0}"/><stop offset="1" stop-color="{1}"/></radialGradient></defs><rect width="100" height="100" fill="url(#b)"/>'
steel='#cfc9ba'; w='#8a5a33'; R=(.80,.56,.24)
disc('i_thrust',G.format('#3f5a62','#141d22')+f'<path d="M14 88L60 40" stroke="{w}" stroke-width="5"/><path d="M55 45L62 24 86 13 77 38 58 47z" fill="{steel}"/><path d="M60 41L86 13" stroke="#7f7b70" stroke-width="2"/><path d="M50 50q-9 3-13 14q9-2 16-9z" fill="#b2301e"/>',0,ring=R)
disc('i_sweep',G.format('#6d4a2a','#1d130d')+f'<path d="M12 66A42 42 0 0 1 82 26" stroke="#e9d9b4" stroke-width="9" fill="none" opacity=".9"/><path d="M17 72A40 40 0 0 1 80 34" stroke="#c98a3a" stroke-width="4" fill="none"/><path d="M34 86L74 34" stroke="{w}" stroke-width="5"/><path d="M70 40L74 20 90 14 86 32z" fill="{steel}"/>',0,ring=R)
disc('i_mark',G.format('#6e241a','#1f0b09')+f'<path d="M22 34H78V72H22z" fill="#d9c49a"/><path d="M22 34L50 56 78 34" fill="none" stroke="#8a7146" stroke-width="3"/><circle cx="50" cy="56" r="11" fill="#a3251a"/><path d="M50 50v12M45 54q5 5 10 0" stroke="#5e120c" stroke-width="2.4" fill="none"/>',0,ring=R)
disc('i_horn',G.format('#4b3a5a','#17111d')+'<path d="M50 88C44 66 26 62 22 40 20 28 26 18 30 12 30 30 40 34 46 48L50 58 54 48C60 34 70 30 70 12 74 18 80 28 78 40 74 62 56 66 50 88z" fill="#e2d2ac"/><path d="M27 34L14 26M73 34L86 26M36 40L36 24M64 40L64 24" stroke="#e2d2ac" stroke-width="5"/>',0,ring=(.42,.36,.30))
disc('i_parry',G.format('#7a5524','#20150b')+f'<path d="M20 84L80 18" stroke="{steel}" stroke-width="8"/><path d="M22 22L78 82" stroke="#caa25a" stroke-width="7"/><path d="M50 50l-4-22 4-10 4 10zM50 50l22 4 10-4-10-4zM50 50l-22 4-10-4 10-4zM50 50l4 22-4 10-4-10z" fill="#ffe9ae"/>',0,ring=(.93,.70,.30))
disc('i_dodge',G.format('#3d5057','#12191c')+'<path d="M24 66C24 40 42 24 66 26" stroke="#d8ccb2" stroke-width="9" fill="none"/><path d="M60 10L86 28 58 44z" fill="#d8ccb2"/><path d="M38 80C38 62 48 50 64 50" stroke="#8fa7ab" stroke-width="5" fill="none"/><path d="M54 88C54 78 60 70 70 68" stroke="#5f787d" stroke-width="4" fill="none"/>',0,ring=(.72,.70,.62))
disc('i_talk',G.format('#4a4032','#17130f')+'<path d="M18 28C18 20 26 16 50 16S82 20 82 34 74 56 54 56L36 74V56C24 55 18 48 18 40z" fill="#dccba4"/><path d="M34 32H66M34 42H58" stroke="#7a6444" stroke-width="4"/>',0,ring=R)
