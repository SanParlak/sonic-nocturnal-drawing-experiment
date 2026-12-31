"""The view from the roofs: a skyline of invented towers at dusk, near and far, and the tower tops that pass by on the climb.
   python manhattan.py out_dir far|town|top0|top1|top2      then   python manhattan.py out_dir finish assets/ny"""
import sys,os
HERE=os.path.dirname(os.path.abspath(__file__));OUT,WHAT=sys.argv[1:3];os.makedirs(OUT,exist_ok=True)
if WHAT=='finish':
    sys.path.insert(0,HERE);dst=sys.argv[3];os.makedirs(dst,exist_ok=True)
    import numpy as np
    from PIL import Image
    from pixel import *
    W,H=1200,760;y=np.linspace(0,1,H);st=[(0,(26,22,66)),(.3,(52,42,104)),(.52,(110,66,130)),(.68,(196,96,116)),(.8,(248,146,96)),(.9,(255,196,118)),(1,(255,214,140))];a=np.stack([np.interp(y,[s[0] for s in st],[s[1][c] for s in st]) for c in range(3)],-1)[:,None].repeat(W,1)
    def noise(w,h,ox,oy,oc,seed):
        q=np.random.default_rng(seed);t=np.zeros((h,w));amp=1
        for o in range(oc):t+=np.asarray(Image.fromarray(q.random((max(2,oy*2**o),max(2,ox*2**o))).astype('float32'),'F').resize((w,h),Image.BICUBIC))*amp;amp*=.55
        return (t-t.min())/(t.max()-t.min())
    n=noise(W,H,3,34,6,5);m=noise(W,H,3,6,4,9);yy=np.arange(H)[:,None]/H;c=np.clip((n*.8+m*.5-.74)*3.6,0,1)*np.clip((yy-.12)*5,0,1);under=np.clip((n-np.roll(n,9,0))*9+.5,0,1)[...,None];dark=np.stack([np.interp(yy,[0,.5,1],v).repeat(W,1) for v in([40,96,170],[34,58,90],[84,104,110])],-1);hot=np.stack([np.interp(yy,[0,.5,1],v).repeat(W,1) for v in([90,240,255],[60,110,190],[130,120,120])],-1);k=(c*.82)[...,None];a=a*(1-k)+(dark*(1-under)+hot*under)*k
    r=np.random.default_rng(2)
    for _ in range(90):
        q=int(r.random()**1.6*H*.4);x=int(r.random()*W)
        if c[q,x]<.2:a[q,x]=(255,250,230) if r.random()<.4 else (170,160,220)
    pal(crunch(Image.fromarray(np.clip(a,0,255).astype('uint8')).convert('RGBA'),W,H,sharp=0,dith=1.1),72).save(f'{dst}/sky.png',optimize=True)
    for f,w,h,s_,c_,p in(('far',1400,330,1.3,1.1,110),('town',2000,620,1.3,1.15,150)):
        im=crunch(grade(Image.open(f'{OUT}/{f}.png').convert('RGBA'),s_,c_),w,h);b=np.asarray(im).astype(float).copy();k=np.clip((np.arange(h)-h*.42)/(h*.55),0,1)[:,None]**1.2;t=np.tile(B,(h//4+1,w//4+1))[:h,:w];k=np.clip(np.round((k+t*.12)*12)/12,0,1)[...,None];b[...,:3]=b[...,:3]*(1-k)+np.array([0x3a,0x34,0x58] if f=='town' else [0x5c,0x48,0x72])*k;pal(Image.fromarray(b.astype('uint8'),'RGBA'),p).save(f'{dst}/{f}.png',optimize=True)
    for f in('top0','top1','top2'):
        im=Image.open(f'{OUT}/{f}.png').convert('RGBA');pal(crunch(grade(im,1.2,1.1),im.width//3,im.height//3,sharp=70),96).save(f'{dst}/{f}.png',optimize=True)
    print(sum(os.path.getsize(f'{dst}/{x}') for x in os.listdir(dst))//1024,'KB');sys.exit()
sys.argv=['x','/dev/null','x']
src=open(f'{HERE}/city.py').read().replace("D=json.load(open(sys.argv[1]))","D={'id':'ny','fl':[0]*99,'w':99,'props':[],'surf':[]}").replace("OUT=sys.argv[2];C0,C1=int(sys.argv[3]),int(sys.argv[4]);SCL=float(sys.argv[5]) if len(sys.argv)>5 else 2","SCL=1.4").split("if __name__")[0]
exec(src);exec(open(f'{HERE}/newyork.py').read())
def haze(k,col,st):
    for m in bpy.data.materials:
        if not m.node_tree:continue
        N=m.node_tree.nodes;L=m.node_tree.links;o=N['Material Output'];b=o.inputs[0].links[0].from_socket;c=N.new('ShaderNodeCameraData');e=N.new('ShaderNodeMath');e.operation='MULTIPLY';e.inputs[1].default_value=-1/k;x=N.new('ShaderNodeMath');x.operation='EXPONENT';s=N.new('ShaderNodeMath');s.operation='SUBTRACT';s.inputs[1].default_value=60;L.new(c.outputs['View Distance'],s.inputs[0]);L.new(s.outputs[0],e.inputs[0]);L.new(e.outputs[0],x.inputs[0]);E=N.new('ShaderNodeEmission');E.inputs[0].default_value=(*col,1);E.inputs[1].default_value=st;M=N.new('ShaderNodeMixShader');L.new(x.outputs[0],M.inputs[0]);L.new(E.outputs[0],M.inputs[1]);L.new(b,M.inputs[2]);L.new(M.outputs[0],o.inputs[0])
MATS['lit'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=2.2
R=random.Random(11);COL=['#8f7a68','#a08c74','#6a6478','#7a5a50','#5a6480','#94866e','#4e5670','#83607a']
def panes(x0,x1,y,z0,z1,q,cw=.5,ch=.62,lit=.36,style=0):
    n=max(2,int((x1-x0)/cw));m=max(1,int((z1-z0)/ch));w=(x1-x0)/n
    for l in range(m):
        dark=q.random()<.12
        for j in range(n):
            on=not dark and q.random()<lit;a=x0+j*w+w*.2;z=z0+l*ch+.12
            if on or style:face('lit' if on else 'glass',q.choice(['#ffb85c','#ffd08a','#ffa850','#ffe6b8','#c8dcff']) if on else '#26304c',[(a,y,z),(a+w*.6,y,z),(a+w*.6,y,z+ch*.62),(a,y,z+ch*.62)])
def tower(x,y,w,h,kind,q):
    c=q.choice(COL)
    if kind==0:box('plain',c,x-w/2,x+w/2,y,y+w,-30,h);panes(x-w/2+.1,x+w/2-.1,y-.03,-14,h-.4,q)
    elif kind==1: # steps
        z=-30;ww=w;H=h*.55
        for k in range(4):box('plain',c,x-ww/2,x+ww/2,y+(w-ww)/2,y+w-(w-ww)/2,z,H);panes(x-ww/2+.1,x+ww/2-.1,y+(w-ww)/2-.03,max(-14,z),H-.3,q,style=0);z=H;H+=(h-H)*(.45 if k<2 else 1);ww*=.72
        cyl('metal','#b8bcc8',x,y+w/2,h,h+h*.2,.16,.04,6);blob('hot','#ff5040',x,y+w/2,h+h*.2,.13,1,q,4)
    elif kind==2: # glass
        box('glass','#33406a',x-w/2,x+w/2,y,y+w,-30,h);panes(x-w/2+.05,x+w/2-.05,y-.03,-14,h,q,.7,.5,.3);box('hot','#8fd8ff',x-w/2,x+w/2,y-.05,y,h-.1,h)
    elif kind==3: # a crown of arches
        tower(x,y,w,h*.7,0,q);tower(x,y+w*.15,w*.7,h*.86,0,q)
        for k in range(5):
            r_=w*.36*(1-k*.17);z=h*.86+k*w*.13;P=[(x+cos(i/12*pi)*r_,y+w*.1+k*.1,z+sin(i/12*pi)*r_*1.3) for i in range(13)];face('metal','#c4c8d4',P);[blob('hot','#ffd890',x+cos(i/5*pi)*r_*.74,y+w*.08+k*.1,z+sin(i/5*pi)*r_*.95,.09,1,q,3) for i in range(1,5)]
        cyl('metal','#e0e4ec',x,y+w*.4,h*.9,h*1.26,.25,.03,8)
    elif kind==4: # slab with a sign on it
        box('plain',c,x-w/2,x+w/2,y,y+w,-30,h);panes(x-w/2+.1,x+w/2-.1,y-.03,-14,h-2.2,q);n=q.choice(['#ff5a8a','#5fe6ff','#ffb040','#7affc0']);box('plain','#181428',x-w*.44,x+w*.44,y-.2,y,h-1.9,h-.3);box('neon',n,x-w*.4,x+w*.4,y-.26,y-.2,h-1.75,h-1.6);[box('neon',n,x-w*.36+i*w*.12,x-w*.36+i*w*.12+w*.07,y-.26,y-.2,h-1.4,h-.55) for i in range(6)]
    if kind in(0,4) and q.random()<.6:u=x+w*(q.random()-.5)*.5;cyl('wood','#7a5a44',u,y+w/2,h+.5,h+1.6,.5,.5,9);cyl('tar','#4a4048',u,y+w/2,h+1.6,h+2.1,.58,.05,9);[tube('timber','#3a2c28',(u+o,y+w/2,h),(u+o,y+w/2,h+.5),.05) for o in(-.35,.35)]
if WHAT in('far','town'):
    far=WHAT=='far';W=200.
    for d in range(4 if far else 5):
        x=-W/2-4;y=d*16
        while x<W/2+4:
            w=R.choice([3,3.6,4.4,5] if far else [7,8.5,10,12]);t=.55+.45*sin(x*.05+d*1.7)*sin(x*.021+1);h=(9+t*12+R.random()*7+d*2.4) if far else (10+t*15+R.random()*9+d*5.5)
            tower(x+w/2,y+R.random()*3,w*.96,h,R.choice([0,0,1,2,0,4,1]),R);x+=w+(R.random()*2.2 if R.random()<.4 else .1)
    for x,h,k in(((-52,38,3),(22,44,1),(74,33,3)) if far else ((-60,56,1),(34,60,3))):tower(x,34 if far else 70,6 if far else 13,h,k,R)
    flush();haze(95 if far else 150,(.50,.30,.42) if far else (.26,.20,.38),1);lights();W_,H_=(1400,330) if far else (2000,620);camera(0,0,W_,H_,44)
    o=bpy.data.objects['c'];ca=o.data;ca.ortho_scale=W;p=radians(6 if far else 9);zc=20 if far else 24;o.location=(0,-120*cos(p),zc+120*sin(p));o.rotation_euler=(pi/2-p,0,0);ca.clip_end=900;sc.render.filepath=f'{OUT}/{WHAT}.png'
else:
    k=int(WHAT[-1]);R=random.Random(k+3);K=20.;SCL=3
    tower(0,0,[7,6.4,7.4][k],[17,15,13][k],[1,3,4][k],R);flush();lights();camera(0,-140,190,470,50);sc.render.filepath=f'{OUT}/{WHAT}.png'
bpy.ops.render.render(write_still=True)
