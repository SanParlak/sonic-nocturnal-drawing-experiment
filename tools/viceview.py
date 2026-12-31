"""The view over Vice Coast and everything there that moves.
   python viceview.py out_dir far|town|yacht|raft|gator|cradle|load|airboat|ball0|ball1|palm|isle|barrier|car0|car1|car2      then   python viceview.py out_dir finish assets/vice"""
import sys,os
HERE=os.path.dirname(os.path.abspath(__file__));OUT,WHAT=sys.argv[1:3];os.makedirs(OUT,exist_ok=True)
# name: width, height, where the origin sits
SPR={'yacht':(208,172,104,150),'raft':(128,80,64,60),'gator':(184,84,92,64),'cradle':(156,150,78,122),'load':(156,290,78,240),'airboat':(176,112,88,100),'ball0':(60,50,30,44),'ball1':(60,50,30,44),'palm':(120,170,60,164),'isle':(240,130,120,110),'barrier':(84,150,42,144),'car0':(88,70,44,66),'car1':(88,70,44,66),'car2':(88,70,44,66)}
if WHAT=='finish':
    sys.path.insert(0,HERE);dst=sys.argv[3];os.makedirs(dst,exist_ok=True)
    import numpy as np
    from PIL import Image
    from pixel import *
    W,H=1200,760;y=np.linspace(0,1,H);st=[(0,(44,30,104)),(.22,(92,44,142)),(.45,(176,66,152)),(.66,(240,104,132)),(.84,(255,158,112)),(1,(255,214,140))];a=np.stack([np.interp(y,[s[0] for s in st],[s[1][c] for s in st]) for c in range(3)],-1)[:,None].repeat(W,1);r=np.random.default_rng(21);Y,X=np.mgrid[0:H,0:W].astype(float)
    def nz(sx,sy,seed):
        q=np.random.default_rng(seed).random((H//sy+3,W//sx+3)).astype('float32');return np.asarray(Image.fromarray(q,'F').resize((W,H),Image.BICUBIC))*2-1
    for i in range(70):                                      # the first stars
        u,v=int(r.random()*W),int(r.random()**2*H*.4);a[v,u]=a[v,u]*.4+np.array([255,240,250])*.6
    F=nz(160,26,1)*.6+nz(70,12,2)*.4+nz(26,6,3)*.22;band=np.exp(-((Y/H-.56)/.24)**2);C=np.clip((F*1.5+band*.62-.42)*2.1,0,1)   # long flat clouds, lit from below
    lit=np.clip(.5+(F-np.roll(F,-7,0))*1.7+(Y/H-.45)*.7,0,1)[...,None];c=np.array([112,52,140])*(1-lit)+np.array([255,150,126])*lit;a=a*(1-C[...,None]*.86)+c*C[...,None]*.86
    pal(crunch(Image.fromarray(np.clip(a,0,255).astype('uint8')).convert('RGBA'),W,H,sharp=0,dith=1),96).save(f'{dst}/sky.png',optimize=True)
    for f,w,h,s_,c_,p in(('far',1400,330,1.15,1.1,140),('town',2000,620,1.2,1.12,180)):
        im=crunch(grade(Image.open(f'{OUT}/{f}.png').convert('RGBA'),s_,c_),w,h);b=np.asarray(im).astype(float).copy()
        if f=='town':
            k=np.clip((np.arange(h)-h*.45)/(h*.5),0,1)[:,None]**1.2;t=np.tile(B,(h//4+1,w//4+1))[:h,:w];k=np.clip(np.round((k+t*.12)*12)/12,0,1)[...,None];b[...,:3]=b[...,:3]*(1-k)+np.array([0x2a,0x20,0x50])*k
        else:                                                # water from the foot of the towers down, holding what is left of the sky
            z=232;g=np.linspace(0,1,h-z)[:,None,None];b[z:]=np.concatenate([np.array([232,132,150])*(1-g)**1.3+np.array([0x3a,0x4a,0x86])*(1-(1-g)**1.3)]*1,0).repeat(w,1) if 0 else np.dstack([(np.array([232,132,150])[c]*(1-g[...,0])**1.6+np.array([0x3a,0x4a,0x86])[c]*(1-(1-g[...,0])**1.6)).repeat(w,1) for c in range(3)]+[np.full((h-z,w),255.)])
            n=np.random.default_rng(5)
            for i in range(900):
                v=z+int(n.random()**1.4*(h-z));u=int(n.random()*w);l=3+int(n.random()*(6+(v-z)*.2));m=b[2*z-v-1 if 2*z-v-1>0 else 0,u];b[v,u:u+l,:3]=(m[:3]*.7+np.array([70,40,90])*.3) if m[3]>200 and v-z<70 else (255,176,150)
            im=Image.fromarray(b.astype('uint8'),'RGBA')
        pal(Image.fromarray(b.astype('uint8'),'RGBA'),p).save(f'{dst}/{f}.png',optimize=True)
    for f,(w,h,_,_) in SPR.items():pal(crunch(grade(Image.open(f'{OUT}/{f}.png').convert('RGBA'),1.2,1.12),w,h,sharp=70),110).save(f'{dst}/{f}.png',optimize=True)
    print(sum(os.path.getsize(f'{dst}/{x}') for x in os.listdir(dst))//1024,'KB');sys.exit()
sys.argv=['x','/dev/null','x']
src=open(f'{HERE}/city.py').read().replace("D=json.load(open(sys.argv[1]))","D={'id':'vice','fl':[0]*999,'w':99,'props':[],'surf':[]}").replace("OUT=sys.argv[2];C0,C1=int(sys.argv[3]),int(sys.argv[4]);SCL=float(sys.argv[5]) if len(sys.argv)>5 else 2","SCL=1.4").split("if __name__")[0]
_f=f'{HERE}/city.py';exec(src);__file__=f'{HERE}/vice.py';exec(open(f'{HERE}/vice.py').read())
R=random.Random(6);SPP=int(os.environ.get('SPP',32))
def haze(k,col):
    for m in bpy.data.materials:
        if not m.node_tree or 'Material Output' not in m.node_tree.nodes:continue
        N=m.node_tree.nodes;L=m.node_tree.links;o=N['Material Output'];b=o.inputs[0].links[0].from_socket;c=N.new('ShaderNodeCameraData');e=N.new('ShaderNodeMath');e.operation='MULTIPLY';e.inputs[1].default_value=-1/k;x=N.new('ShaderNodeMath');x.operation='EXPONENT';L.new(c.outputs['View Distance'],e.inputs[0]);L.new(e.outputs[0],x.inputs[0]);q=N.new('ShaderNodeEmission');q.inputs[0].default_value=(*col,1);s=N.new('ShaderNodeMixShader');L.new(x.outputs[0],s.inputs[0]);L.new(q.outputs[0],s.inputs[1]);L.new(b,s.inputs[2]);L.new(s.outputs[0],o.inputs[0])
def tower(x,y,w,d,h,c,k,z=0):       # five ways to sell a view
    g=['#3a4a78','#5a4a80','#4a6a98','#2f3a62'][int(x*7)%4];box('glass',g,x,x+w,y,y+d,z,z+h);n=int(h/3.1)
    if k%5==0:[box('trim',c,x-.25,x+w+.25,y-.35,y+d,z+i*3.1,z+i*3.1+.5) for i in range(n+1)]
    elif k%5==1:[box('trim',c,x+j*w/5-.18,x+j*w/5+.18,y-.3,y,z,z+h+1) for j in range(6)]
    elif k%5==2:
        [box('trim',c,x-.2+sin(i*.5)*.7,x+w+.2+sin(i*.5)*.7,y-.4,y+d,z+i*3.1,z+i*3.1+.45) for i in range(n+1)]
    elif k%5==3:box('stucco',c,x,x+w*.36,y-.3,y+d,z,z+h+3);[box('trim',c,x,x+w,y-.3,y,z+i*6.2,z+i*6.2+.5) for i in range(n//2+1)]
    else:box('stucco',c,x+w*.2,x+w*.8,y+.5,y+d,z+h,z+h+4);[box('trim',c,x-.1,x+w+.1,y-.25,y,z+i*3.1,z+i*3.1+1.1) for i in range(n+1)]
    for i in range(n):
        for j in range(4):
            if R.random()<.24:u=x+.3+j*(w-.4)/4;box('hot' if R.random()<.12 else 'lit',R.choice(['#ffc070','#ffdca0','#ff9fc0','#a0f0e8']),u,u+(w-.4)/4-.3,y-.42,y-.36,z+i*3.1+.8,z+i*3.1+2.4)
    if R.random()<.3:tube('metal','#c8c0d8',(x+w/2,y+1,z+h),(x+w/2,y+1,z+h+7+R.random()*5),.14,4);blob('hot','#ff3040',x+w/2,y+1,z+h+8,.35,1,R,5)
    if R.random()<.3:box('neon',R.choice(NEON),x-.2,x+w+.2,y-.5,y,z+h-.4,z+h+.1)
if WHAT in('far','town'):
    F=WHAT=='far';W=280. if F else 200.;per=lambda x,a:sin((x/W)*2*pi*a)
    rows=((30,0),(16,1),(0,2)) if F else ((36,0),(24,1),(12,2),(0,3))
    for y,l in rows:
        x=-W/2
        while x<W/2-1:
            m=.5+.32*per(x+l*37,2)+.18*per(x-l*13,5);w=min(W/2-x,(3.4 if F else 6)+R.random()*4)
            h=(6+max(0,m)**2.2*36*(1-.22*l)+R.random()*8) if F else (15+m*17+R.random()*9-l*5)
            if w>2.6:tower(x,y,w-.4,5,h,HOT[int(R.random()*8)],R.randrange(5),0 if F else -16)
            x+=w+(R.random()*2.4 if R.random()<.35 else .2)
        if F and l==2 or not F and l==3:
            for i in range(90 if F else 46):X=-W/2+1.6+i*(W-3)/(90 if F else 46)+R.random();(palm(X,y-1.5,-9,11+R.random()*7,i+l*99) if not F else blob('leaf',R.choice(LEAF),X,y-1.2,.4 if F else -1-l*1.5,1.2 if F else 2,.7,R,6))
    F and box('stucco','#e8c8c0',-W/2-3,W/2+3,-3,34,-1,.25);F or box('stucco','#3a2f60',-W/2-3,W/2+3,40,41,-30,6)
    flush();haze(900 if F else 1500,(.62,.24,.36));lights();w,h=(1400,330) if F else (2000,620);camera(0,0,w,h,SPP);o=bpy.data.objects['c'];ca=o.data;ca.ortho_scale=W;p=radians(3 if F else 9);zc=(232/1400*W-165/1400*W) if F else 8;o.location=(0,-150*cos(p),zc+150*sin(p));o.rotation_euler=(pi/2-p,0,0);ca.clip_end=900;sc.view_settings.exposure=.35 if F else .1;SCL=1.4;sc.render.resolution_x=int(w*1.4);sc.render.resolution_y=int(h*1.4);[setattr(m.cycles,'emission_sampling','NONE') for m in bpy.data.materials]
else:
    w,h,ox,oy=SPR[WHAT];SCL=3
    if WHAT=='yacht':       # deck at 3 units
        prism('car','#fffaf4',[(-4.3,2.95),(-3.9,.2),(2.4,.0),(5.0,3.05)],-1.6,1.6);prism('car','#ff7aa0',[(-4.05,1.1),(-3.98,.75),(3.2,.75),(3.5,1.1)],-1.64,1.64);prism('plain','#2a3a6a',[(-3.9,.35),(-3.88,-.2),(2.4,-.2),(2.75,.35)],-1.62,1.62);box('timber','#d8a878',-4.3,4.4,-1.5,1.5,2.86,3.0);[box('glass','#22304e',-3.2+i*1.2,-2.4+i*1.2,-1.66,-1.6,1.7,2.2) for i in range(5)]
        prism('car','#fff6ee',[(-3.2,3),(-3.2,4.6),(.6,4.6),(1.7,3)],.5,1.5);prism('glass','#2f4a78',[(-2.9,3.5),(-2.9,4.3),(.5,4.3),(1.05,3.5)],.44,.52);box('car','#fff6ee',-3.4,-.2,.3,1.5,4.6,4.8);[tube('metal','#e8e8f0',(o,1.2,4.8),(o+.3,1.2,6.2),.05) for o in(-2.6,-1.2)];box('car','#fff6ee',-2.6,-.7,.9,1.5,6.1,6.25);neon([(-3.7,-1.66,1.35),(3.6,-1.66,1.35)],'#30e8e0',.07);tube('metal','#e8e8f0',(2.4,1.2,3),(2.4,1.2,3.8),.04);tube('metal','#e8e8f0',(4.4,1.0,3),(4.4,1.0,3.8),.04);tube('metal','#e8e8f0',(2.4,1.2,3.8),(4.4,1.0,3.8),.04)
    elif WHAT=='raft':
        box('timber','#c89a70',-2.8,2.8,-1.4,1.4,.86,1.1);[box('timber',['#d8ac80','#b88a60'][i%2],-2.8+i*.4,-2.44+i*.4,-1.44,1.4,1.0,1.12) for i in range(14)];[cyl('car',['#ff7a90','#38b8c0'][i%2],-2.2+i*1.46,-1,-.1,.86,.56,.56,12) for i in range(4)];blob('hot','#ffc060',2.6,1.1,1.6,.16,1,R,6);cyl('metal','#e8e8f0',2.6,1.1,1.1,1.5,.05)
    elif WHAT=='gator':
        c='#6a9a58';d='#48743f';e='#e8e0a8'
        for i in range(22):t=i/21;x=-4.4+t*6.4;q=.12+.62*sin(min(1,t*1.12)*pi*.52)**1.3;blob('plain',c,x,0,.62,q*1.05,.62,R,9)
        for i in range(16):x=-3.9+i*.36;s=.12+.2*min(1,i/7);[prism('car',d,[(x-.16,.62+s*1.5+.12),(x,.62+s*1.5+.44+s*.3),(x+.16,.62+s*1.5+.12)],o-.1,o+.1) for o in(-.28,.2)]
        blob('plain',c,2.3,0,.75,.75,.72,R,10);prism('plain',c,[(2.2,.52),(4.3,.5),(4.4,.72),(4.1,.95),(2.7,1.15)],-.5,.5);prism('plain','#5a8a4c',[(2.2,.14),(4.2,.26),(4.3,.5),(2.2,.5)],-.46,.46)
        for i in range(8):prism('trim','#fffaf0',[(2.7+i*.2,.52),(2.8+i*.2,.34),(2.9+i*.2,.52)],-.54,-.5)
        for o in(-.4,.4):blob('plain',c,2.55,o,1.32,.27,1,R,8);blob('trim','#ffe88a',2.66,o-.16,1.38,.17,1,R,8);blob('plain','#161018',2.72,o-.3,1.4,.08,1.3,R,6)
        blob('plain',d,4.2,-.2,.98,.12,.7,R,6)
        for x in(-1.4,1.1):blob('plain',d,x,-.8,.3,.34,.7,R,7)
    elif WHAT=='cradle':    # the window washer's
        z=0;box('metal','#e8e8f0',-3.6,3.6,-.9,.9,-.2,0);neon([(-3.6,-.95,-.1),(3.6,-.95,-.1)],'#ffb030',.1);box('car','#ff6a88',-3.6,3.6,-.84,.84,-.5,-.2)
        for x in(-3.5,3.5):tube('metal','#c8c8d8',(x,.8,0),(x,.8,1.2),.06);tube('plain','#3a3450',(x,.8,1.2),(x,.8,9),.04)
        tube('metal','#c8c8d8',(-3.5,.8,1.1),(3.5,.8,1.1),.05);cyl('car','#38b8c0',-2.6,.3,0,.5,.28,.34,10);cyl('car','#ffb040',-1.8,.4,0,.5,.28,.34,10)
        [tube('metal','#c8c8d8',(-3.2+i,-.6,-.5),(-3.2+i,-.6,-1.2),.03) for i in range(0)]
    elif WHAT=='load':      # a box on its way up
        box('car','#38a8a8',-3.6,3.6,-1.2,1.2,-2.5,0);[box('car','#38a8a8',-3.5+i*.32,-3.34+i*.32,-1.28,-1.2,-2.35,-.15) for i in range(22)];neon([(-3.6,-1.32,-.08),(3.6,-1.32,-.08)],'#ffb030',.1);text('NORTHSTAR',0,-1.34,-1.75,1.15,'white');[box('metal','#d8d8e0',x-.08,x+.08,-1.3,-1.2,-2.5,0) for x in(-3.52,3.52)]
        [tube('plain','#3a3450',(x,.6,0),(0,.6,4.6),.05) for x in(-3.5,3.5)];box('car','#ffb030',-.7,.7,.3,.9,4.5,5.1);tube('plain','#3a3450',(0,.6,5),(0,.6,16),.06)
    elif WHAT=='airboat':   # 72 px from the water to nothing, deck at 44/20
        prism('metal','#c8ccd8',[(-3.6,2.1),(-3.4,1.2),(2.8,1.2),(3.8,2.1)],-1.3,1.3);box('timber','#b88a60',-3.6,3.6,-1.2,1.2,2.08,2.2);prism('car','#ff5f8a',[(-3.5,1.85),(-3.46,1.62),(3.3,1.62),(3.55,1.85)],-1.34,1.34);text('MUD HEN',0,-1.36,1.28,.42,'cream')
        x=-3.0;prism('metal','#e8e8f0',[(x-.12,3.05+1.0*0)]+[(x+cos(i/18*2*pi)*.0,3.1) for i in range(2)],0,.1) if 0 else None
        for i in range(20):a,b=i/20*2*pi,(i+1)/20*2*pi;tube('metal','#f0e8f0',(x+cos(a)*.42,.9*0+sin(a)*1.05,3.3+cos(a)*0),(x+cos(b)*.42,sin(b)*1.05,3.3),.04) if 0 else None
        for i in range(24):a,b=i/24*2*pi,(i+1)/24*2*pi;tube('metal','#f4ecf4',(x+cos(a)*1.12,.95,3.25+sin(a)*1.05),(x+cos(b)*1.12,.95,3.25+sin(b)*1.05),.06)
        [tube('metal','#b8b4c8',(x,1.0,3.25),(x+cos(i/8*2*pi)*1.1,1.0,3.25+sin(i/8*2*pi)*1.02),.025,4) for i in range(8)];[tube('car','#ffb040',(x,1.1,3.25),(x+cos(q)*.95,1.1,3.25+sin(q)*.9),.09,5) for q in(.6,.6+pi)];box('car','#3a3450',x-.3,x+.5,.7,1.2,2.2,2.9)
    elif WHAT in('ball0','ball1'):
        q=1 if WHAT[-1]=='0' else .56;n=16
        for i in range(n):
            for j in range(12):
                a,b=j/12*2*pi,(j+1)/12*2*pi;t,u=i/n*pi,(i+1)/n*pi;P=lambda t,a:(sin(t)*cos(a)*1.12*(2-q)**.7+.0,sin(t)*sin(a)*1.05,1.02*q+cos(t)*1.05*q);face('car',['#ff5f8a','#fff6ee','#38c0c0','#fff6ee','#ffc040','#fff6ee'][j//2],[P(t,a),P(u,a),P(u,b),P(t,b)])
    elif WHAT=='palm':palm(0,0,0,6.4,11);cyl('trim','#fff0e0',0,0,0,.3,.5,.4,10)
    elif WHAT=='isle':
        for i in range(9):blob('sand' if i<4 else 'leaf','#f0c49c' if i<4 else R.choice(LEAF),-4+i%5*2,.5*i,.0 if i<4 else .7,1.9,.4,R,8)
        [palm(x,1,.4,3+i%2,i+3) for i,x in enumerate((-3.5,-1.4,1.2,3.2))];box('stucco','#ffe0d0',-1.6,1.4,2,4,.4,1.9);box('trim','#ff8a70',-1.9,1.7,1.8,4.2,1.9,2.1)
    elif WHAT=='barrier':   # it is up because the bridge is up
        box('car','#fff0e0',-.55,.55,-.5,.5,0,1.5);box('neon','#ff1030',-.3,.3,-.56,-.5,1.0,1.35);[box('trim' if i%2 else 'car','#ffffff' if i%2 else '#ff3a58',-.14,.14,-.14,.14,1.5+i*.72,2.22+i*.72) for i in range(7)];[blob('neon','#ff1030',s*.5,-.2,2.0,.24,1,R,7) for s in(-1,1)];tube('metal','#3a3450',(-.5,-.2,1.95),(.5,-.2,1.95),.06)
    else:                   # seen from behind, which is all he ever sees of them
        c=['#ff5f8a','#38b8c0','#ffc048'][int(WHAT[-1])];prism('car',c,[(-1.75,.5),(-1.85,1.2),(-1.55,1.45),(1.55,1.45),(1.85,1.2),(1.75,.5)],-2,2);prism('car','#fff6ee',[(-1.4,1.42),(-1.1,2.1),(1.1,2.1),(1.4,1.42)],-1.1,1.4);face('glass','#22304e',[(-1.18,-1.14,1.5),(1.18,-1.14,1.5),(.96,-1.14,2.0),(-.96,-1.14,2.0)])
        for s in(-1,1):cyl_y=[disc('plain','#17131f',s*1.35,y,.42,.42,.5,14) for y in(-1.9,1.2)];box('neon','#ff0828',s*1.62-.28 if s>0 else s*1.62,s*1.62 if s>0 else s*1.62+.28,-2.05,-1.98,.9,1.2);box('neon','#ff0828',min(s*.7,s*1.25),max(s*.7,s*1.25),-2.05,-1.98,.95,1.12)
        box('metal','#e8e8f0',-1.75,1.75,-2.12,-1.95,.45,.66);box('trim','#fffaf0',-.42,.42,-2.1,-2.0,.72,.98);box('neon','#ff3f9e',-1.4,1.4,-1.8,-1.7,.16,.24)
    flush();lights();camera(w/2-ox,h/2-oy,w,h,SPP)
sc.render.filepath=f'{OUT}/{WHAT}.png';bpy.ops.render.render(write_still=True)
