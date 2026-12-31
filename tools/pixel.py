"""Renders -> 16-bit frames: shrink, sharpen, then 15-bit colour (5 bits a channel, as on the old consoles) with an ordered dither."""
import sys,os,json
import numpy as np
from PIL import Image,ImageFilter,ImageEnhance
B=(np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])+.5)/16-.5
def grade(im,sat=1.18,con=1.12,bri=1):
    a=im.getchannel('A');r=im.convert('RGB');r=ImageEnhance.Color(r).enhance(sat);r=ImageEnhance.Contrast(r).enhance(con);r=ImageEnhance.Brightness(r).enhance(bri);r.putalpha(a);return r
def crunch(im,w,h,cut=True,sharp=90,dith=.75,colors=160):
    p=im.convert('RGBA');q=np.asarray(p).astype(float)/255;q[...,:3]*=q[...,3:];p=[Image.fromarray(q[...,i].astype('float32'),'F').resize((w,h),Image.LANCZOS if im.width>=w*1.4 else Image.BICUBIC) for i in range(4)];q=np.stack([np.asarray(x) for x in p],-1);A=np.clip(q[...,3],0,1);rgb=np.clip(q[...,:3]/np.maximum(A,.02)[...,None],0,1)
    r=Image.fromarray((rgb*255).astype('uint8')).filter(ImageFilter.UnsharpMask(1,sharp,2));rgb=np.asarray(r).astype(float)/255
    d=np.tile(B,(h//4+1,w//4+1))[:h,:w,None];rgb=np.clip(np.round(rgb*31+d*dith),0,31)*255/31;A=(A>.5).astype(float) if cut else A
    o=Image.fromarray(np.dstack([rgb,A*255]).astype('uint8'),'RGBA');
    return o
def pal(im,n=160):
    return im.quantize(n,method=Image.Quantize.FASTOCTREE,dither=0)
def street(src,out,fl):
    os.makedirs(out,exist_ok=True);R=[]
    for f in sorted(x for x in os.listdir(src) if x.startswith('r') and x.endswith('.json')):
        i=int(f[1:3]);lo,hi=json.load(open(f'{src}/{f}'));im=grade(Image.open(f'{src}/r{i:02d}.png').convert('RGBA'));im=crunch(im,512,hi-lo);a=np.asarray(im).astype(float).copy()
        ys=np.arange(lo,hi)[:,None];g=np.array([fl[min(len(fl)-1,(i*512+x)//8)] for x in range(512)]);g=np.where(g>9e4,1210,g)[None,:]
        k=np.clip((ys-g-44)/95,0,1)**.8;d=np.array([0x15,0x16,0x1f]);t=np.tile(B,((hi-lo)//4+1,129))[:hi-lo,:512];k=np.clip(np.round((k+t*.12)*12)/12,0,1);
        if g.min()<9e4:a[...,:3]=a[...,:3]*(1-k[...,None])+d*k[...,None]
        pal(Image.fromarray(a.astype('uint8'),'RGBA'),200).save(f'{out}/c{i:02d}.png',optimize=True);R.append([i,lo,hi])
    json.dump(R,open(f'{out}/chunks.json','w'));print(R[:3],sum(os.path.getsize(f'{out}/{x}') for x in os.listdir(out))//1024,'KB')
if __name__=='__main__':street(sys.argv[1],sys.argv[2],json.load(open(sys.argv[3]))['fl'])
