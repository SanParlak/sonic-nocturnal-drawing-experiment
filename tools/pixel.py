"""Renders -> 16-bit frames: shrink, sharpen, then 15-bit colour (5 bits a channel, as on the old consoles) with an ordered dither."""
import sys,os,json
import numpy as np
from PIL import Image,ImageFilter,ImageEnhance
B=(np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])+.5)/16-.5
def grade(im,sat=1.18,con=1.12,bri=1,mid=None):
    a=im.getchannel('A');r=im.convert('RGB');r=ImageEnhance.Color(r).enhance(sat);r=ImageEnhance.Contrast(r).enhance(con) if mid is None else Image.blend(Image.new('RGB',r.size,(mid,)*3),r,con);r=ImageEnhance.Brightness(r).enhance(bri);r.putalpha(a);return r
def crunch(im,w,h,cut=True,sharp=90,dith=.75,colors=160):
    p=im.convert('RGBA');q=np.asarray(p).astype(float)/255;q[...,:3]*=q[...,3:];p=[Image.fromarray(q[...,i].astype('float32'),'F').resize((w,h),Image.LANCZOS if im.width>=w*1.4 else Image.BICUBIC) for i in range(4)];q=np.stack([np.asarray(x) for x in p],-1);A=np.clip(q[...,3],0,1);rgb=np.clip(q[...,:3]/np.maximum(A,.02)[...,None],0,1)
    r=Image.fromarray((rgb*255).astype('uint8')).filter(ImageFilter.UnsharpMask(1,sharp,2));rgb=np.asarray(r).astype(float)/255
    d=np.tile(B,(h//4+1,w//4+1))[:h,:w,None];rgb=np.clip(np.round(rgb*31+d*dith),0,31)*255/31;A=(A>.5).astype(float) if cut else A
    o=Image.fromarray(np.dstack([rgb,A*255]).astype('uint8'),'RGBA');
    return o
def pal(im,n=160):
    return im.quantize(n,method=Image.Quantize.FASTOCTREE,dither=0)
def gild(im,i,lo,hi,D):
    """The torch is gold leaf: whatever is pale and warm up there goes onto a gold ramp."""
    for p in D['props']:
        if p['k']!='statue' or i*512+512<p['c']-450 or i*512>p['c']-200:continue
        k=im.width/512;a=np.asarray(im).astype(float).copy();n=int((p['y']-2120-lo)*k);b=a[:n];X=np.arange(im.width)/k+i*512;m=(b[...,0]>b[...,2]+3)&(b[...,0]>150)&(abs(X-(p['c']-330))<130)
        L=np.clip((b[...,:3].mean(-1)-165)/78,0,1);y=np.linspace(1,0,n)[:,None];L=np.clip(L*.9+.12*y,0,1)
        for c in range(3):b[...,c]=np.where(m,np.interp(L,[0,.4,.75,1],((176,236,255,255),(78,140,206,244),(24,34,84,186))[c]),b[...,c])
        im=Image.fromarray(a.astype('uint8'),'RGBA')
    return im
def street(src,out,D):
    fl=D['fl'];ny=D.get('id') in('ny','rio','vice');rio=D.get('id')=='rio';W=len(fl)*8;base=[None]*W   # base: how far down a front is still in the light
    for p in D['props']:
        x0,l=int(p['x']),int(p.get('l',0))
        if p['k']=='bld':n=[f for f in(fl[max(0,x0//8-4)],fl[min(len(fl)-1,(x0+l)//8+4)]) if f<9e4];b=max(n+[p['y']+(200 if not ny else 0)]) if not ny else p['y']+150
        elif p['k']=='under':b=p['y']
        elif p['k']=='statue':b=p['y']+1000;x0-=40;l+=80
        elif p['k']=='cliff':
            for x in range(x0,min(W,x0+560)):base[x]=max(base[x] or 0,fl[x//8]+(p['y']-fl[x//8])*max(0,1-((x-x0)/560)**2))
            continue
        else:continue
        for x in range(x0,min(W,x0+l)):base[x]=max(base[x] or 0,b)
    os.makedirs(out,exist_ok=True);R=[]
    for f in sorted(x for x in os.listdir(src) if x.startswith('r') and x.endswith('.json')):
        i=int(f[1:-5]);lo,hi=json.load(open(f'{src}/{f}'));im=grade(Image.open(f'{src}/r{i:02d}.png').convert('RGBA'),mid=96 if D.get('id')=='vice' else None);im=gild(im,i,lo,hi,D);im=crunch(im,512,hi-lo);a=np.asarray(im).astype(float).copy()
        ys=np.arange(lo,hi)[:,None];g=np.array([(base[min(W-1,i*512+x)] or fl[min(len(fl)-1,(i*512+x)//8)]) for x in range(512)]);g=np.where(g>9e4,D.get('h',1700)-490,g)[None,:]
        k=np.clip((ys-g-44)/(430 if ny else 95),0,1)**(1 if ny else .8);d=np.array([0x2a,0x20,0x50] if D.get('id')=='vice' else [0x1f,0x4a,0x4c] if rio else [0x3a,0x34,0x58] if ny else [0x15,0x16,0x1f]);t=np.tile(B,((hi-lo)//4+1,129))[:hi-lo,:512];k=np.clip(np.round((k+t*.12)*12)/12,0,1);
        if g.min()<9e4:a[...,:3]=a[...,:3]*(1-k[...,None])+d*k[...,None]
        pal(Image.fromarray(a.astype('uint8'),'RGBA'),200).save(f'{out}/c{i:02d}.png',optimize=True);R.append([i,lo,hi])
    json.dump(R,open(f'{out}/chunks.json','w'));print(R[:3],sum(os.path.getsize(f'{out}/{x}') for x in os.listdir(out))//1024,'KB')
if __name__=='__main__':street(sys.argv[1],sys.argv[2],json.load(open(sys.argv[3])))
