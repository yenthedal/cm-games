# Makes the table, wooden pieces and tea things for Parade of Trades. Needs numpy and pillow. Run: python3 tools/art/wood.py
import numpy as np, os
from PIL import Image
OUT=os.path.join(os.path.dirname(__file__),'../../games/parade-of-trades/art'); os.makedirs(OUT,exist_ok=True); rng=np.random.default_rng(27)
def blur(a,s,sx=None):
    sx=sx or s; h,w=a.shape; fy=np.fft.fftfreq(h)[:,None]; fx=np.fft.fftfreq(w)[None]
    return np.real(np.fft.ifft2(np.fft.fft2(a)*np.exp(-2*np.pi**2*((s*fy)**2+(sx*fx)**2))))
def noise(h,w,s,sx=None): a=blur(rng.normal(0,1,(h,w)),s,sx); return a/a.std()
def mix(a,b,t): return a+(np.array(b,float)-a)*t[...,None]
def wood(h,w,base,dark,ss=1,rings=9):
    y,x=np.mgrid[0:h,0:w]/ss; sx=min(90*ss,w/6); sy=min(14*ss,h/8); n=noise(h,w,sy,sx)*min(9,h/ss/14)+noise(h,w,5*ss,sx*.7)*2
    g=.5+.5*np.sin((y+n)*2*np.pi/rings); fine=noise(h,w,.6*ss,min(16*ss,w/10)); c=np.ones((h,w,3))*np.array(base,float); c=mix(c,dark,g**3*.45); return c*(1+fine*.045+noise(h,w,min(40*ss,h/6))*.04)[...,None]
def save(c,a,name,size,q=84):
    im=np.dstack([c.clip(0,255),a.clip(0,1)*255]).astype(np.uint8) if a is not None else c.clip(0,255).astype(np.uint8); Image.fromarray(im).resize(size,Image.LANCZOS).save(f'{OUT}/{name}.webp',quality=q,method=6)
def table():
    H,W=1000,1600; c=np.zeros((H,W,3)); z=np.zeros((H,W)); y=0
    for i,ph in enumerate([190,215,180,220,195]): 
        t=rng.uniform(.85,1.08); c[y:y+ph]=wood(ph,W,(122,72,42),(70,36,20),1,rng.uniform(13,22))*t; e=np.minimum(np.arange(ph),np.arange(ph)[::-1]); c[y:y+ph]*=(np.clip(e/4,0,1)*.65+.35)[:,None,None]; y+=ph
    Y,X=np.mgrid[0:H,0:W]
    for (x0,y0,r) in [(1390,830,82),(1462,770,82),(150,150,76),(1180,60,70)]: # rings left by tea glasses
        wob=np.arctan2(Y-y0,X-x0); d=np.hypot(X-x0,Y-y0)-r-np.sin(wob*3)*1.5; ring=np.exp(-(d/4.2)**2)*(.55+.35*np.sin(wob*2+x0))+np.where(d<0,.09,0); c=mix(c,(48,22,10),np.clip(ring,0,.8))
    c*=(1+noise(H,W,120)*.05)[...,None]; save(c,None,'table',(W,H),74)
def paper(): 
    n=256; c=np.ones((n,n,3))*np.array((236,221,186.)); c*=(1+noise(n,n,1)*.018+noise(n,n,10)*.018)[...,None]; f=noise(n,n,.6,5); c=mix(c,(190,160,110),np.clip(f-2,0,1)*.6); save(c,None,'paper',(n,n),80)
class Block:
    def __init__(s,w,h,ss=3): s.ss=ss; s.H,s.W=h*ss,w*ss; y,x=np.mgrid[0:s.H,0:s.W]; s.x,s.y=(x+.5)/ss,(y+.5)/ss; s.z=np.zeros((s.H,s.W)); s.c=np.zeros((s.H,s.W,3)); s.a=np.zeros((s.H,s.W)); s.g=np.zeros((s.H,s.W))
    def circle(s,x,y,r): return r-np.hypot(s.x-x,s.y-y)
    def box(s,x,y,w,h,r=2,rot=0): X,Y=s.x-x,s.y-y; c,n=np.cos(rot),np.sin(rot); X,Y=X*c+Y*n,-X*n+Y*c; qx,qy=abs(X)-w/2+r,abs(Y)-h/2+r; return r-np.hypot(np.maximum(qx,0),np.maximum(qy,0))-np.minimum(np.maximum(qx,qy),0)
    def poly(s,pts): # convex, clockwise on screen
        d=np.full_like(s.x,99.); 
        for (a,b),(c,e) in zip(pts,pts[1:]+pts[:1]): L=np.hypot(c-a,e-b); d=np.minimum(d,((c-a)*(s.y-b)-(e-b)*(s.x-a))/L)
        return d
    def put(s,d,col,base,th,bev,gloss=.25): m=d>0; k=np.clip(d/bev,0,1); s.z=np.where(m,base+th*np.sqrt(1-(1-k)**2),s.z); s.c=np.where(m[...,None],col,s.c); s.g=np.where(m,gloss,s.g); s.a=np.maximum(s.a,np.clip(d*s.ss+.5,0,1)); return s
    def render(s,name,q=86,sh=(4,5,3)):
        ss=s.ss; z=blur(s.z,.45*ss); gy,gx=np.gradient(z*ss); n=np.dstack([-gx,-gy,np.ones_like(z)*1.4]); n/=np.linalg.norm(n,axis=2,keepdims=True); L=np.array([-.5,-.6,.62]); L/=np.linalg.norm(L); dif=np.clip((n*L).sum(2),0,1); hv=L+np.array([0,0,1]); hv/=np.linalg.norm(hv); spec=np.clip((n*hv).sum(2),0,1)**30*s.g
        cast=np.zeros_like(z)
        for i in range(1,9): cast=np.maximum(cast,np.clip((np.roll(np.roll(z,int(i*ss*1.1),0),int(i*ss*.9),1)-z-i*1.1)*.15,0,.4))
        ao=np.clip(1-np.maximum(blur(z,4*ss)-z,0)*.06,.45,1); rgb=s.c*((.36+.78*dif*(1-cast))*ao)[...,None]*np.array([1.04,1,.93])+spec[...,None]*235
        b=blur(np.roll(np.roll(s.a,int(sh[1]*ss),0),int(sh[0]*ss),1),sh[2]*ss)*.5; oa=s.a+b*(1-s.a); rgb=(rgb*s.a[...,None]+np.array([25,12,6])*(b*(1-s.a))[...,None])/np.maximum(oa,1e-4)[...,None]; save(rgb,oa,name,(s.W//ss,s.H//ss),q)
def house(name,done):
    b=Block(72,72); pine=wood(b.H,b.W,(222,176,112),(170,116,60),b.ss,7); b.put(b.poly([(14,30),(52,30),(52,58),(14,58)]),pine if not done else mix(pine,(238,222,180),np.full((b.H,b.W),.75)),0,9,4)
    b.put(b.poly([(7,33),(33,8),(59,33)]),pine*.93 if not done else mix(pine,(190,52,34),np.full((b.H,b.W),.85)),0,12,5,.35)
    if done: b.put(b.box(33,50,10,15,1),mix(pine,(44,96,92),np.full((b.H,b.W),.9)),7,3,1.5); 
    else: b.put(b.circle(33,45,4.5),pine*.35,3,0.5,1,0)
    b.render(name)
def cup():
    b=Block(150,150); lea=np.ones((b.H,b.W,3))*np.array((128,58,34.))*(1+noise(b.H,b.W,2*b.ss)*.08)[...,None]; b.put(b.circle(72,72,62),lea,0,26,7,.4); r=np.hypot(b.x-72,b.y-72); b.put(b.circle(72,72,51),lea*.42,8,1,6,.05); 
    st=(abs(r-57)<1)&((np.arctan2(b.y-72,b.x-72)*28/np.pi)%1<.55); b.c=np.where(st[...,None],np.array((226,190,130.)),b.c); b.c=np.where((r<51)[...,None],b.c*(.55+.5*np.clip((b.x-72+b.y-72)/90+.4,0,1))[...,None],b.c)
    for (x,y,rot) in [(56,60,.4),(88,66,-.3),(68,90,.9)]:
        b.put(b.box(x,y,25,25,5,rot),np.array((240,228,200.)),14,10,4,.5)
        for (u,v) in [(-6,-6),(6,6),(0,0)]: c,n=np.cos(rot),np.sin(rot); b.put(b.circle(x+u*c-v*n,y+u*n+v*c,2.3),np.array((60,24,18.)),22,1,1,.1)
    b.render('cup',sh=(7,9,6))
def chai():
    b=Block(150,150); b.put(b.circle(72,72,64),np.array((226,222,212.))*(1+noise(b.H,b.W,20)*.02)[...,None],0,7,5,.6); r=np.hypot(b.x-72,b.y-72); b.z-=np.where(r<50,3*np.clip((50-r)/6,0,1),0); b.c=np.where((abs(r-58)<1.6)[...,None],np.array((52,92,120.)),b.c)
    b.put(b.circle(72,72,37),np.array((205,196,176.)),7,26,3,1.0); tea=np.ones((b.H,b.W,3))*np.array((178,104,52.)); f=np.clip(noise(b.H,b.W,2.5*b.ss)-.9+np.clip(r-26,0,8)*.16,0,1); b.put(b.circle(72,72,32),mix(tea,(226,170,110),f*.8),23,.8,1,.35)
    b.render('chai',sh=(8,10,6))
def biscuit(bites):
    b=Block(110,80); col=np.array((214,152,84.))*(1+noise(b.H,b.W,3*b.ss)*.06)[...,None]; d=b.box(52,38,84,54,5)+.8*np.sin(b.x*1.1)*np.sin(b.y*1.1)
    for i in range(bites): d=np.minimum(d,-(b.circle(94-i*24,18+i*13,17)))
    edge=np.clip(d/9,0,1); b.put(d,mix(col,(160,92,40),1-edge),0,7,4,.12)
    for x in range(22,86,12):
        for y in range(24,56,14): b.z-=np.where((b.circle(x,y,1.8)>0)&(d>3),3,0)
    b.render(f'biscuit{bites}')
def light(): # window light: bright panes, shade elsewhere
    H,W=300,480; Y,X=np.mgrid[0:H,0:W]; u=X+Y*.45; m=np.zeros((H,W))
    for i in range(3):
        for j in range(2): m[(u>90+i*122)&(u<200+i*122)&(Y>22+j*134)&(Y<146+j*134)]=1
    m=blur(m,7); a=.34*(1-m); save(np.ones((H,W,3))*np.array((38,18,24.)),a,'light',(W,H),70)
if __name__=='__main__': table(); paper(); house('house',0); house('done',1); cup(); chai(); light(); [biscuit(i) for i in range(3)]
