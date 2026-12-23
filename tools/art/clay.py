# Makes the clay pictures for Treasure Below. Needs numpy and pillow. Run: python3 tools/art/clay.py
# Every object is a height map (like real clay), lit from the top left.
import numpy as np, os, sys
from PIL import Image
OUT=os.path.join(os.path.dirname(__file__),'../../games/treasure-below/art'); rng=np.random.default_rng(51)
def blur(a,s):
    h,w=a.shape; fy=np.fft.fftfreq(h)[:,None]; fx=np.fft.fftfreq(w)[None]
    return np.real(np.fft.ifft2(np.fft.fft2(a)*np.exp(-2*(np.pi*s)**2*(fx**2+fy**2))))
def noise(h,w,s): a=blur(rng.normal(0,1,(h,w)),s); return a/a.std()
class Clay:
    def __init__(s,w,h,ss=2):
        s.ss=ss; s.w,s.h=w*ss,h*ss; y,x=np.mgrid[0:s.h,0:s.w]; s.x,s.y=(x+.5)/ss,(y+.5)/ss
        s.z=np.zeros((s.h,s.w)); s.c=np.zeros((s.h,s.w,3)); s.a=np.zeros((s.h,s.w)); s.g=np.zeros((s.h,s.w))
        s.wx=noise(s.h,s.w,9*ss)*1.3; s.wy=noise(s.h,s.w,9*ss)*1.3 # wobble, so nothing is perfectly straight
    def circle(s,x,y,r,ry=None):
        ry=ry or r; dx,dy=(s.x+s.wx-x),(s.y+s.wy-y)*r/ry; return r-np.hypot(dx,dy)
    def box(s,x,y,w,h,r=4,rot=0):
        X,Y=s.x+s.wx-x,s.y+s.wy-y; c,n=np.cos(rot),np.sin(rot); X,Y=X*c+Y*n,-X*n+Y*c
        qx,qy=np.abs(X)-w/2+r,np.abs(Y)-h/2+r; return r-np.hypot(np.maximum(qx,0),np.maximum(qy,0))-np.minimum(np.maximum(qx,qy),0)
    def cap(s,x1,y1,x2,y2,r):
        X,Y=s.x+s.wx,s.y+s.wy; dx,dy=x2-x1,y2-y1; t=np.clip(((X-x1)*dx+(Y-y1)*dy)/(dx*dx+dy*dy+1e-6),0,1); return r-np.hypot(X-x1-t*dx,Y-y1-t*dy)
    def put(s,d,col,base=0,th=8,bev=8,gloss=.25,prints=.35,rough=.5):
        m=d>0; k=np.clip(d/bev,0,1); z=base+th*np.sqrt(1-(1-k)**2)
        z=z+noise(s.h,s.w,3.5*s.ss)*rough*.55+noise(s.h,s.w,1.1*s.ss)*rough*.12
        px,py=rng.uniform(.2,.8)*s.w/s.ss,rng.uniform(.2,.8)*s.h/s.ss
        fp=np.sin(np.hypot(s.x-px,(s.y-py)*1.3)*2.5+s.wx)*np.exp(-((s.x-px)**2+(s.y-py)**2)/260); z=z+fp*prints
        col=np.array(col,float); mot=1+noise(s.h,s.w,6*s.ss)*.035
        s.z=np.where(m,z,s.z); s.c=np.where(m[...,None],col*mot[...,None],s.c); s.g=np.where(m,gloss,s.g); s.a=np.maximum(s.a,np.clip(d*s.ss+.5,0,1)); return s
    def dent(s,d,depth,bev=8,col=None):
        k=np.clip(d/bev,0,1); s.z=s.z-depth*np.sqrt(1-(1-k)**2)
        if col is not None: s.c=np.where((d>0)[...,None],np.array(col,float)*(1+noise(s.h,s.w,4*s.ss)*.05)[...,None],s.c)
        return s
    def render(s,name,shadow=True,occl=1.0,q=86):
        z=blur(s.z,.5*s.ss); gy,gx=np.gradient(z*s.ss); n=np.dstack([-gx,-gy,np.ones_like(z)*1.25]); n/=np.linalg.norm(n,axis=2,keepdims=True)
        L=np.array([-.55,-.62,.56]); L/=np.linalg.norm(L); dif=np.clip((n*L).sum(2),0,1); fill=np.clip((n*np.array([.5,.4,.77])).sum(2),0,1)
        hv=L+np.array([0,0,1]); hv/=np.linalg.norm(hv); spec=np.clip((n*hv).sum(2),0,1)**26*s.g
        ao=np.clip(1-np.maximum(blur(z,5*s.ss)-z,0)*.075*occl,.35,1)
        sh=np.zeros_like(z) # cast shadow: look back toward the light
        for i in range(1,9): sh=np.maximum(sh,np.clip((np.roll(np.roll(z,int(i*1.1*s.ss),0),int(i*1.0*s.ss),1)-z-i*1.15)*.16,0,.42))
        lit=(.42+.62*dif*(1-sh)+.2*fill)*ao; warm=np.array([1.04,1.0,.93]); rgb=s.c*lit[...,None]*warm+spec[...,None]*255
        a=s.a.copy(); 
        if shadow:
            P=24*s.ss; e=np.pad(s.a,P,mode='edge'); b=blur(np.roll(np.roll(e,int(3.5*s.ss),0),int(3*s.ss),1),2.4*s.ss)[P:-P,P:-P]*.42; oa=a+b*(1-a); rgb=(rgb*a[...,None]+np.array([38,22,12])*(b*(1-a))[...,None])/np.maximum(oa,1e-4)[...,None]; a=oa
        im=np.dstack([rgb.clip(0,255),a.clip(0,1)*255]).astype(np.uint8); im=Image.fromarray(im).resize((s.w//s.ss,s.h//s.ss),Image.LANCZOS)
        im.save(f'{OUT}/{name}.webp',quality=q,method=6)
MOSS=(118,132,58); MOSS2=(136,146,66); OCH=(196,140,62); RUST=(166,82,44); SOIL=(118,72,44); DARK=(74,44,28); STEEL=(176,178,172); CREAM=(233,214,176); WET=(104,78,58); BLUE=(74,122,150); RED=(178,58,40); INK=(52,38,32)
T=120
def slab(c,col): c.put(c.box(T/2,T/2,T-5,T-5,13),col,0,11,9,gloss=.12,prints=.3); return c
def grass(i):
    c=slab(Clay(T,T),MOSS if i%2 else MOSS2)
    for _ in range(26):
        x,y=rng.uniform(13,T-13,2); a=rng.uniform(-.5,.5); l=rng.uniform(6,11); col=np.array(MOSS2 if rng.random()>.5 else MOSS)*rng.uniform(.9,1.18)
        c.put(c.cap(x,y,x+np.sin(a)*l,y-l,2.3),col,11,4,2.6,gloss=.1,prints=0)
    if i==2:
        for x,y in [(30,84),(88,34)]:
            for k in range(5): c.put(c.circle(x+6*np.cos(k*1.257),y+6*np.sin(k*1.257),4.6),CREAM,13,5,4,prints=0)
            c.put(c.circle(x,y,3.8),OCH,17,4,3,prints=0)
    if i==3: c.put(c.circle(84,80,11,8),(158,146,128),11,8,8); c.put(c.circle(70,90,7,5),(140,128,112),11,6,5)
    return c
def soil(c,n,m=13,lo=5,hi=11,cols=(SOIL,RUST,OCH,DARK)):
    for _ in range(n):
        x,y=rng.uniform(m,T-m,2); c.put(c.circle(x,y,rng.uniform(lo,hi),rng.uniform(lo*.8,hi*.9)),cols[rng.integers(len(cols))],rng.uniform(1,5),6,6,gloss=.06,prints=.1)
def hole(stage):
    c=slab(Clay(T,T),MOSS); r=[0,30,42,51][stage]
    for k in range(18): # crumbs pushed to the rim
        a=k*.349+rng.uniform(-.1,.1); c.put(c.circle(T/2+np.cos(a)*(r+2),T/2+np.sin(a)*(r+2)*.94,rng.uniform(6,10)),[SOIL,OCH,RUST][k%3],10,7,6,gloss=.05,prints=.1)
    c.dent(c.box(T/2,T/2,r*2,r*1.9,r*.62),[0,14,24,34][stage],14,SOIL if stage<3 else DARK)
    for k in range(stage*5): x,y=T/2+rng.uniform(-r*.6,r*.6),T/2+rng.uniform(-r*.6,r*.6); d=c.circle(x,y,rng.uniform(4,8)); c.c=np.where((d>0)[...,None],np.array([RUST,OCH,SOIL][k%3])*.8,c.c); c.z=c.z+4*np.sqrt(np.clip(d/6,0,1))
    return c
def pipe(kind,col,r,rib):
    c=Clay(T,T); m=T/2
    if kind=='h': d=c.cap(-20,m,T+20,m,r)
    if kind=='v': d=c.cap(m,-20,m,T+20,r)
    if kind in('ne','nw','se','sw'):
        ex=T+20 if 'e' in kind else -20; ey=T+20 if 's' in kind else -20; d=np.maximum(c.cap(m,m,ex,m,r),c.cap(m,m,m,ey,r))
    c.put(d,col,2,r*1.25,r,gloss=.45)
    if rib and kind=='h': c.put(c.box(m,m,13,r*2+9,4),np.array(col)*.86,4,r*1.3,6,gloss=.4)
    if rib and kind=='v': c.put(c.box(m,m,r*2+9,13,4),np.array(col)*.86,4,r*1.3,6,gloss=.4)
    return c
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    for i in range(4): grass(i).render(f'grass{i}',False)
    for i in range(2):
        c=slab(Clay(T,T),WET)
        for _ in range(5): x,y=rng.uniform(26,T-26,2); c.dent(c.circle(x,y,rng.uniform(8,16),rng.uniform(5,9)),4,6,(88,66,50))
        c.g[:]=.75; c.render(f'mud{i}',False)
    for i in (1,2,3): hole(i).render(f'hole{i}',False)
    c=slab(Clay(T,T),MOSS); 
    for k in range(10): a=k*.628; c.put(c.circle(60+np.cos(a)*21,60+np.sin(a)*20,rng.uniform(4,7)),[SOIL,OCH,RUST][k%3],10,6,5,gloss=.05,prints=.1)
    c.dent(c.circle(60,60,18),30,9,DARK); c.render('peek',False)
    for nm,col,r,rib in (('iron',(150,104,82),15,1),('wire',(66,58,58),8,0),('blue',BLUE,13,0)):
        for k in ('h','v','ne','nw','se','sw'): pipe(k,col,r,rib).render(f'{nm}-{k}')
    # tiffin box: three round tins and a handle
    c=Clay(T,T)
    c.put(np.maximum.reduce([c.cap(30,96,30,22,4),c.cap(90,96,90,22,4),c.cap(30,20,90,20,4),c.cap(50,16,70,16,6)]),(140,142,138),0,8,4,gloss=.6)
    for i,y in enumerate((88,64,40)): c.put(c.box(60,y,56,23,7),STEEL if i%2 else OCH,4,13,10,gloss=.8); c.put(c.box(60,y-9,60,6,3),CREAM if i%2 else STEEL,12,6,3,gloss=.7)
    c.put(c.circle(60,42,6),RED,17,6,5); c.render('box')
    # marks
    c=Clay(T,T); c.put(c.cap(52,94,52,28,3.4),(150,104,66),0,7,3.4); c.put(c.box(74,40,42,28,5),RED,2,8,6); c.put(c.circle(52,98,10,6),SOIL,1,7,6); c.render('flag')
    c=Clay(T,T); [c.put(c.circle(x,y,r,r*.8),(206,196,172),0,9,r) for x,y,r in((50,66,13),(72,72,10),(64,52,8))]; c.render('pebble')
    # things you can see on the surface
    c=Clay(T,T); c.put(c.circle(60,60,38),(120,116,108),0,10,10,gloss=.4); c.put(c.circle(60,60,29),(94,90,84),6,7,5,gloss=.4); [c.put(c.box(60,60+k*13,38,5,2),(130,126,118),13,4,2,prints=0) for k in(-1,0,1)]; c.render('valve')
    c=Clay(T,T); c.put(c.cap(60,106,60,44,9),(150,104,82),0,14,9,gloss=.5); c.put(np.maximum(c.cap(60,44,88,44,8),c.cap(88,44,88,58,7)),(170,120,92),5,13,8,gloss=.5); c.put(c.cap(42,26,78,26,6),RED,12,9,6,gloss=.4); c.put(c.cap(60,28,60,42,5),(150,104,82),9,9,5); c.render('tap')
    c=Clay(T,T); c.put(c.box(60,58,58,74,8),CREAM,0,14,8); c.put(c.box(60,46,40,26,5),INK,13,5,4); [c.put(c.box(46+k*14,46,9,14,2),CREAM,16,4,2,prints=0) for k in range(3)]; c.put(c.cap(60,95,60,116,5),INK,0,8,5); c.put(c.circle(60,76,6),RED,13,6,5); c.render('meter')
    c=Clay(T,T); c.put(c.cap(60,108,60,46,11),BLUE,0,14,10,gloss=.5); c.put(c.circle(60,40,21,16),(96,146,172),6,14,12,gloss=.5); c.render('bluecap')
    # tools
    c=Clay(T,T); c.put(c.cap(30,102,84,30,5),(150,104,66),0,9,5); c.put(c.circle(90,24,17,13),OCH,3,13,11); c.put(c.circle(92,22,10,7),INK,14,3,4); c.put(c.circle(27,106,7),(120,82,50),1,9,6); c.render('stick')
    c=Clay(T,T); c.put(c.cap(82,28,66,50,8),RUST,0,13,8); c.put(c.cap(66,50,56,64,4),STEEL,2,8,4,gloss=.7); d=np.minimum(c.circle(40,84,34),c.box(42,82,34,56,14,.62)); c.put(d,STEEL,1,10,10,gloss=.8); c.render('trowel')
    c=Clay(T,T); c.put(c.cap(88,20,56,66,5),(150,104,66),0,9,5); c.put(c.cap(76,12,100,28,6),RUST,3,10,6); c.put(np.minimum(c.box(40,88,44,54,12,.62),c.circle(44,82,34)),(120,122,120),2,11,9,gloss=.7); c.render('spade')
    # granny
    c=Clay(200,200); c.put(c.box(100,186,130,70,30),(92,120,96),0,20,20); c.put(c.box(118,180,34,80,10,.4),OCH,18,8,8); c.put(c.circle(100,104,70,64),(214,208,196),2,24,30); c.put(c.circle(100,38,28,22),(206,200,188),8,24,20)
    c.put(c.circle(100,112,52,55),(172,116,80),18,30,36); c.put(np.maximum(c.box(70,72,50,18,9,-.35),c.box(130,72,50,18,9,.35)),(214,208,196),44,8,8)
    for x in (78,122): c.put(c.circle(x,108,17),(60,46,40),44,6,4,gloss=.5); c.put(c.circle(x,108,13),CREAM,46,6,6); c.put(c.circle(x+1,109,5),INK,52,5,4,gloss=.9,prints=0)
    c.put(c.cap(94,108,106,108,2.5),(60,46,40),46,5,2.5,prints=0); c.put(c.circle(100,126,9,8),(182,122,84),48,12,8); c.put(np.maximum(c.cap(82,142,100,149,3.4),c.cap(100,149,118,142,3.4)),(128,50,40),46,5,3.4,prints=0); c.put(c.circle(100,86,4.5),RED,48,4,4,prints=0)
    for x in(46,154): c.put(c.circle(x,126,7),OCH,30,9,6,gloss=.7)
    c.render('granny')
    c=Clay(200,200) # hen
    c.put(c.circle(92,122,56,44),CREAM,0,34,40); c.put(c.circle(146,74,26),CREAM,14,26,24); [c.put(c.circle(134+i*13,50-(i%2)*6,9),RED,20,14,8) for i in range(3)]; c.put(np.minimum(c.circle(174,80,14),c.circle(168,90,20)),OCH,24,10,7); c.put(c.circle(152,70,4.5),INK,42,5,4,gloss=.9,prints=0); c.put(c.circle(162,98,7,10),RED,26,10,6)
    c.put(c.circle(84,122,32,22),OCH,28,12,16); [c.put(c.circle(40-i*5,92+i*13,15,11),(196,170,120),10,14,10) for i in range(3)]; [c.put(c.cap(x,160,x,184,4),OCH,0,8,4) for x in(80,106)]; c.render('hen')
    c=Clay(260,220); [c.put(c.circle(x,y,r,r*.9),np.array(MOSS)*k,b,26,24) for x,y,r,k,b in((80,80,58,.8,6),(180,84,60,.85,6),(130,62,60,.95,14),(110,110,46,.9,18),(166,116,44,.88,18))]
    [c.put(c.circle(x,y,12,15),OCH,42,14,11,gloss=.5) for x,y in((78,92),(126,52),(176,100),(140,118),(206,70))]; c.render('tree')
    c=Clay(420,150); c.put(c.box(210,86,400,120,8),(206,164,112),0,16,10) # house front
    for x in(70,350): c.put(c.box(x,82,72,64,5),RUST,14,8,5); c.put(c.box(x,82,54,48,3),INK,18,4,3); c.put(c.box(x,82,5,48,2),RUST,21,5,2); 
    c.put(c.box(210,96,76,100,8),(92,120,96),14,9,6); c.put(c.circle(236,98,5),OCH,22,7,5); [c.put(c.box(15+i*39,22,37,34,9),RUST if i%2 else (186,98,54),14,14,10) for i in range(11)]; c.render('house')
    # seamless soil for the background
    n=256; z=noise(n,n,10)*2.2+noise(n,n,3)*.9+noise(n,n,1)*.25; gy,gx=np.gradient(z); l=np.clip(.92-(gx+gy)*.42,.45,1.4); m=noise(n,n,26)*.06+1; base=np.array([134,84,52]); Image.fromarray((base*(l*m)[...,None]).clip(0,255).astype(np.uint8)).save(f'{OUT}/soil.webp',quality=78)
    z=noise(n,n,8)*2+noise(n,n,2.4)*.9; gy,gx=np.gradient(z); l=np.clip(.94-(gx+gy)*.4,.45,1.4); Image.fromarray((np.array([124,136,62])*l[...,None]).clip(0,255).astype(np.uint8)).save(f'{OUT}/moss.webp',quality=78)
