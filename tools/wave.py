"""The wave: a face, the lace that slides over it, a lip, a curtain and everything coming down behind.   python wave.py assets/vice"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image,ImageFilter
from pixel import crunch,pal
OUT=sys.argv[1];rng=np.random.default_rng(11)
def per(w,h,nx,ny,seed):                # smooth noise that joins up with itself both ways
    q=np.random.default_rng(seed).random((ny,nx)).astype('float32');X=np.arange(w)/w*nx;Y=np.arange(h)/h*ny;x0=X.astype(int);y0=Y.astype(int);u=X-x0;v=Y-y0;u=u*u*(3-2*u);v=(v*v*(3-2*v))[:,None];a=q[y0%ny][:,x0%nx];b=q[y0%ny][:,(x0+1)%nx];c=q[(y0+1)%ny][:,x0%nx];d=q[(y0+1)%ny][:,(x0+1)%nx];return (a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v
def fbm(w,h,nx,ny,seed,o=4):return sum(per(w,h,nx*2**i,ny*2**i,seed+i)*.5**i for i in range(o))/sum(.5**i for i in range(o))
def shift(a,dx):                        # slide every row by its own amount
    h,w=a.shape;X=(np.arange(w)[None]+dx[:,None])%w;x0=X.astype(int);f=X-x0;R=np.arange(h)[:,None];return a[R,x0]*(1-f)+a[R,(x0+1)%w]*f
ramp=lambda t,st:np.stack([np.interp(t,[s[0] for s in st],[s[1][c] for s in st]) for c in range(3)],-1)
def save(n,rgb,a,w,h,col=120,sharp=60):
    im=Image.fromarray(np.dstack([np.clip(rgb,0,255),np.clip(a,0,1)*255]).astype('uint8'),'RGBA');pal(crunch(im,w,h,sharp=sharp),col).save(f'{OUT}/{n}.png',optimize=True)
S=2;W,H=512*S,384*S;t=np.linspace(1,0,H);T=t[:,None]          # t: 1 at the lip, 0 at the foot
bend=(t**1.9)*230*S                                           # water is dragged up the face and thrown forward
f1=shift(fbm(W,H,26,3,3),bend);f2=shift(fbm(W,H,60,5,9),bend);f3=shift(fbm(W,H,7,2,21),bend)
ridge=f1*.6+f2*.4;gy=np.gradient(ridge,axis=1)*S*26           # sun from the left catches one side of every fold
base=ramp(T.repeat(W,1)+(f3-.5)*.26,[(0,(10,70,108)),(.16,(12,104,132)),(.42,(20,150,160)),(.66,(52,196,184)),(.84,(128,232,206)),(.94,(214,246,214)),(1,(255,236,206))])
L=np.clip(.5+gy,0,1)[...,None];c=base*(.66+.62*L);glow=np.clip((T-.55)/.45,0,1)[...,None]*np.clip((ridge-.5)*5,0,1)[...,None];c=c+glow*np.array([90,40,16])
spec=(np.clip((f2-.66)*9,0,1)*np.clip(1-abs(T-.5)*2.2,0,1))[...,None];c=c*(1-spec*.7)+np.array([255,226,206])*spec*.7
dark=np.clip((f1-.62)*6,0,1)[...,None]*(1-T[...,None]*.6);c=c*(1-dark*.34);save('face',c,np.ones((H,W)),512,384,150,80)
# lace: old foam pulled into nets
def cells(w,h,n,seed,sy=1.7):
    r=np.random.default_rng(seed);P=r.random((n,2))*[w,h];Y,X=np.mgrid[0:h,0:w].astype('float32');a=np.full((h,w),1e9,'float32');b=a.copy()
    for x,y in P:
        dx=np.abs(X-x);dx=np.minimum(dx,w-dx);dy=np.abs(Y-y);dy=np.minimum(dy,h-dy);d=np.hypot(dx,dy/sy);b=np.where(d<a,a,np.minimum(b,d));a=np.minimum(a,d)
    return b-a
w,h=512,384;E=cells(w,h,240,4,1.9);t1=np.linspace(1,0,h);q=t1**1.9*230;wx=(fbm(w,h,9,7,81)-.5)*52;wy=(fbm(w,h,9,7,87)-.5)*44;Yi,Xi=np.mgrid[0:h,0:w];E=E[(Yi+wy).astype(int)%h,(Xi+wx).astype(int)%w];E=shift(E,q);M=shift(fbm(w,h,5,3,31),q);t1=t1[:,None];th=2.1*np.clip((M-.4)*4.6,0,1)*(.35+.9*np.clip(1-t1*2.6,0,1)+1.0*np.clip((t1-.62)*2.6,0,1));A=(E<th*1.35).astype(float)*(th>.35);save('lace',np.where((E<th*.8)[...,None],np.array([255,255,255]),np.array([188,244,236])),A,w,h,16,0)
# the lip: thick, bright, already letting go
w,h=512,112;X=np.arange(w);top=26+18*(per(w,1,9,1,41)[0]-.5)*2+9*(per(w,1,31,1,42)[0]-.5)*2;bot=66+30*(per(w,1,13,1,43)[0]-.5)*2+26*(per(w,1,57,1,44)[0]-.4)*2;Y=np.arange(h)[:,None];a=((Y>top)&(Y<bot)).astype(float);n=fbm(w,h,24,6,45);n2=fbm(w,h,52,12,49);u=np.clip((Y-top)/(bot-top),0,1);c=ramp(u*.8+(n-.5)*.9,[(0,(255,252,244)),(.35,(255,232,222)),(.6,(206,244,238)),(1,(120,214,208))]);gx=(np.gradient(n2,axis=1)+np.gradient(n,axis=0))*7;c=c*(1+np.clip(gx,-.25,.2))[...,None]
for i in range(420):
    x=int(rng.random()*w);y=int(rng.random()**1.5*h);r=1+int(rng.random()*2.4);near=min(abs(y-top[x]),abs(y-bot[x]))
    if near<22:
        for j in range(-r,r+1):
            for k in range(-r,r+1):
                if j*j+k*k<=r*r and 0<=y+j<h:a[y+j,(x+k)%w]=1;c[y+j,(x+k)%w]=(255,250,244) if j<=0 else (196,240,234)
save('lip',c,a,w,h,60,30)
# the curtain
w,h=108,256;X=np.arange(w)/w;n=fbm(w,h,16,2,61);n2=fbm(w,h,34,3,66);s=n*.55+n2*.45;c=ramp((s-.5)*2.6+.5,[(0,(20,132,152)),(.3,(52,178,184)),(.55,(130,224,214)),(.78,(222,250,242)),(1,(255,255,250))]);g=np.gradient(s,axis=1)*9;c=c*(1+np.clip(g,-.3,.22))[...,None];ed=6+7*per(h,1,9,1,70)[0];ed2=6+7*per(h,1,11,1,71)[0];x=np.arange(w)[None];a=((x>ed[:,None])&(x<w-ed2[:,None])).astype(float);rim=np.minimum(x-ed[:,None],w-ed2[:,None]-x);c=np.where((rim<4)[...,None],np.array([255,255,252]),c);save('curtain',c,a,w,h,60,30)
# and the rest of it, on its way
w,h=360,440;c=np.zeros((h,w,3));a=np.zeros((h,w));Y,X=np.mgrid[0:h,0:w].astype('float32');N=[]
for i in range(620):
    y=rng.random()*h;q=y/h;edge=w-150+110*q**1.5-60*(1-q)**2+24*np.sin(y*.05);x=rng.random()**.6*edge;N.append((x+rng.random()*0,y,12+rng.random()*26*(1 if x<edge-30 else .5)))
N.sort(key=lambda p:p[0]*.7+p[1]*.35+rng.random()*60)
for x,y,r in N:
    y0,y1,x0,x1=max(0,int(y-r)),min(h,int(y+r)+1),max(0,int(x-r)),min(w,int(x+r)+1);yy,xx=Y[y0:y1,x0:x1],X[y0:y1,x0:x1];d=np.hypot(xx-x,yy-y)/r;m=d<1;l=np.clip(.62-(xx-x)/r*.32*-1*.6-(yy-y)/r*.5,0,1.1);col=ramp(l,[(0,(96,188,198)),(.4,(176,230,228)),(.7,(238,250,246)),(1,(255,246,236))]);c[y0:y1,x0:x1][m]=col[m];a[y0:y1,x0:x1][m]=1
save('foam',c,a,w,h,60,20);print({f:os.path.getsize(f'{OUT}/{f}.png')//1024 for f in('face','lace','lip','curtain','foam')})
