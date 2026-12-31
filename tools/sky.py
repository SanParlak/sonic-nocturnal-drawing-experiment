"""Sunrise sky and drifting fog, then every loose picture turned into 16-bit.   python sky.py bg_dir sprite_dir out_dir"""
import sys,os,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from pixel import *
bg,sp,out=sys.argv[1:4];os.makedirs(out,exist_ok=True);r=np.random.default_rng(4)
def noise(w,h,ox,oy,oc=5,seed=0,wrap=False):
    q=np.random.default_rng(seed);a=np.zeros((h,w));amp=1
    for o in range(oc):
        n=(max(2,oy*2**o),max(2,ox*2**o));t=q.random(n)
        if wrap:t=np.concatenate([t,t,t],1)
        i=np.asarray(Image.fromarray(t.astype('float32'),'F').resize((w*(3 if wrap else 1),h),Image.BICUBIC));a+=(i[:,w:2*w] if wrap else i)*amp;amp*=.55
    return (a-a.min())/(a.max()-a.min())
W,H=1100,620
st=[(0,(58,74,128)),(.28,(98,112,168)),(.5,(164,150,190)),(.68,(228,170,176)),(.82,(252,196,162)),(1,(255,226,184))];y=np.linspace(0,1,H);a=np.stack([np.interp(y,[s[0] for s in st],[s[1][c] for s in st]) for c in range(3)],-1)[:,None].repeat(W,1)
n=noise(W,H,5,26,6,2);m=noise(W,H,3,7,4,8);yy,xx=np.mgrid[0:H,0:W];c=np.clip((n*.75+m*.45-.62)*3.4,0,1)*np.clip((yy-20)/120,0,1);lit=np.stack([np.interp(yy/H,[0,.5,1],[150,255,255]),np.interp(yy/H,[0,.5,1],[150,186,232]),np.interp(yy/H,[0,.5,1],[196,176,190])],-1)
shade=np.clip((np.roll(n,-7,0)-n)*9+.5,0,1)[...,None];a=a*(1-c[...,None]*.8)+(lit*(.72+.34*shade))*c[...,None]*.8
im=Image.fromarray(np.clip(a,0,255).astype('uint8'))
# the moon from the end of the dream, going down, asleep
mx,my,R=300,250,17;k=8;t=Image.new('RGBA',(R*2*k+8*k,)*2,(0,0,0,0));d=ImageDraw.Draw(t);c0=t.width/2;d.ellipse([c0-R*k,c0-R*k,c0+R*k,c0+R*k],fill=(255,244,226,190))
for x,yv,q in((-.4,-.45,.2),(.42,-.3,.13),(.1,-.62,.11),(-.5,.5,.12)):d.ellipse([c0+(x-q)*R*k,c0+(yv-q)*R*k,c0+(x+q)*R*k,c0+(yv+q)*R*k],fill=(222,204,214,190))
d.arc([c0-9*k,c0-7*k,c0+9*k,c0+5*k],20,160,fill=(96,84,130,255),width=k+3)
t=t.resize((R*2+8,)*2,Image.LANCZOS);im=im.convert('RGBA');im.alpha_composite(t,(mx-R-4,my-R-4));pal(crunch(im,W,H,sharp=0,dith=1.1),64).save(f'{out}/sky.png',optimize=True)
w,h=720,72;n=noise(w,h,4,3,5,5,True);yv=np.linspace(0,1,h)[:,None];al=np.clip((n*1.5-.35)*np.sin(np.pi*np.clip(yv*1.05,0,1))**1.3*1.3,0,1);t=np.tile(B,(h//4+1,w//4+1))[:h,:w];al=np.clip(np.round((al*.85+t*.16)*6)/6,0,1);col=np.zeros((h,w,3));col[:]=(244,214,206);col=col*(1-yv[...,None]*.12);Image.fromarray(np.dstack([col,al*255]).astype('uint8'),'RGBA').quantize(24,method=Image.Quantize.FASTOCTREE,dither=0).save(f'{out}/fog.png',optimize=True)
J=[('far',1400,300,1.5,1.12,120),('north',1400,260,1.5,1.12,120),('town',2000,420,1.35,1.2,140),('room',640,400,1.15,1.05,160),('shelf',1500,400,1.15,1.05,180)]
for f,w,h,s,c,p in J:
    if os.path.exists(f'{bg}/{f}.png'):pal(crunch(grade(Image.open(f'{bg}/{f}.png').convert('RGBA'),s,c),w,h),p).save(f'{out}/{f}.png',optimize=True)
for f in sorted(os.listdir(sp)):
    a=Image.open(f'{sp}/{f}').convert('RGBA');w,h=round(a.width/3),round(a.height/3)
    pal(crunch(grade(a,1.2,1.1),w,h,sharp=70),96).save(f'{out}/{f}',optimize=True)
print(sum(os.path.getsize(f'{out}/{x}') for x in os.listdir(out))//1024,'KB')
