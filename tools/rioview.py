"""The view over Rio: real ground (Terrain Tiles on AWS, zoom 12), the statue on its mountain at its real coordinates, a painted hillside, and the carnival.
   python rioview.py dem_dir out_dir far|town|float0|float1|float2|stand|tram      then   python rioview.py - out_dir finish assets/rio"""
import sys,os
HERE=os.path.dirname(os.path.abspath(__file__));DEM,OUT,WHAT=sys.argv[1:4];os.makedirs(OUT,exist_ok=True)
SPR={'float0':(260,270),'float1':(260,270),'float2':(240,280),'stand':(300,150),'tram':(176,84)}
if WHAT=='finish':
    sys.path.insert(0,HERE);dst=sys.argv[4];os.makedirs(dst,exist_ok=True)
    import numpy as np
    from PIL import Image
    from pixel import *
    W,H=1200,760;y=np.linspace(0,1,H);st=[(0,(28,104,196)),(.35,(58,150,224)),(.65,(120,200,236)),(.88,(190,232,238)),(1,(236,246,232))];a=np.stack([np.interp(y,[s[0] for s in st],[s[1][c] for s in st]) for c in range(3)],-1)[:,None].repeat(W,1)
    from PIL import ImageFilter
    r=np.random.default_rng(8);cl=np.zeros((H,W));sh=np.zeros((H,W));Y,X=np.mgrid[0:H,0:W].astype(float)
    def nz(s,seed):
        q=np.random.default_rng(seed).random((H//s+3,W//s+3)).astype('float32');return np.asarray(Image.fromarray(q,'F').resize((W,H),Image.BICUBIC))*2-1
    U=nz(26,1)*15+nz(11,2)*8+nz(5,3)*4;V=nz(26,4)*13+nz(11,5)*8+nz(5,6)*4   # puffs have puffs on them
    for _ in range(12):                    # fair weather, piled up
        cx,cy,s=r.random()*W,H*(.2+r.random()*.6),24+r.random()*62
        for k in range(34):
            u=r.normal();ex=cx+u*s*1.7;ey=cy-abs(r.normal())*s*.7*np.exp(-u*u*.45);R=s*(.24+r.random()*.34);D=((X+U-ex)**2+((Y+V-ey)*1.1)**2)**.5/R;f=np.clip((cy+s*.18+V*.5-Y)/(s*.16),0,1);d=np.clip((1-D)*3.2,0,1)*f;lit=np.clip(.62+(ey-Y-V)/R*.34+(ex-X-U)/R*.24+(cy-Y)/s*.12,0,1);sh=np.where(d>.5,lit,np.where(d>cl,lit,sh));cl=np.maximum(cl,d)
    c=np.array([150,182,214])*(1-sh[...,None])+np.array([255,253,244])*sh[...,None];a=a*(1-cl[...,None])+c*cl[...,None]
    pal(crunch(Image.fromarray(np.clip(a,0,255).astype('uint8')).convert('RGBA'),W,H,sharp=0,dith=1),80).save(f'{dst}/sky.png',optimize=True)
    for f,w,h,s_,c_,p in(('far',1400,330,1.35,1.12,128),('town',2000,620,1.25,1.12,170)):
        im=crunch(grade(Image.open(f'{OUT}/{f}.png').convert('RGBA'),s_,c_),w,h)
        if f=='town':
            b=np.asarray(im).astype(float).copy();k=np.clip((np.arange(h)-h*.5)/(h*.5),0,1)[:,None]**1.3;t=np.tile(B,(h//4+1,w//4+1))[:h,:w];k=np.clip(np.round((k+t*.12)*12)/12,0,1)[...,None];b[...,:3]=b[...,:3]*(1-k)+np.array([0x1f,0x4a,0x4c])*k;im=Image.fromarray(b.astype('uint8'),'RGBA')
        pal(im,p).save(f'{dst}/{f}.png',optimize=True)
    for f,(w,h) in SPR.items():pal(crunch(grade(Image.open(f'{OUT}/{f}.png').convert('RGBA'),1.2,1.1),w,h,sharp=70),110).save(f'{dst}/{f}.png',optimize=True)
    print(sum(os.path.getsize(f'{dst}/{x}') for x in os.listdir(dst))//1024,'KB');sys.exit()
sys.argv=['x','/dev/null','x']
src=open(f'{HERE}/city.py').read().replace("D=json.load(open(sys.argv[1]))","D={'id':'rio','fl':[0]*999,'w':99,'props':[],'surf':[]}").replace("OUT=sys.argv[2];C0,C1=int(sys.argv[3]),int(sys.argv[4]);SCL=float(sys.argv[5]) if len(sys.argv)>5 else 2","SCL=1.4").split("if __name__")[0]
exec(src);exec(open(f'{HERE}/rio.py').read())
import numpy as np
R=random.Random(5)
def haze(k,col,st):
    for m in bpy.data.materials:
        if not m.node_tree or 'Material Output' not in m.node_tree.nodes:continue
        N=m.node_tree.nodes;L=m.node_tree.links;o=N['Material Output'];b=o.inputs[0].links[0].from_socket;c=N.new('ShaderNodeCameraData');e=N.new('ShaderNodeMath');e.operation='MULTIPLY';e.inputs[1].default_value=-1/k;x=N.new('ShaderNodeMath');x.operation='EXPONENT';L.new(c.outputs['View Distance'],e.inputs[0]);L.new(e.outputs[0],x.inputs[0]);E=N.new('ShaderNodeEmission');E.inputs[0].default_value=(*col,1);E.inputs[1].default_value=st;M=N.new('ShaderNodeMixShader');L.new(x.outputs[0],M.inputs[0]);L.new(E.outputs[0],M.inputs[1]);L.new(b,M.inputs[2]);L.new(M.outputs[0],o.inputs[0])
if WHAT=='far':
    from PIL import Image
    import mathutils as mu
    n=4096;X0,Y0=1555,2315;S=35.2
    H=np.concatenate([np.concatenate([(lambda a:a[...,0]*256.+a[...,1]+a[...,2]/256.-32768)(np.asarray(Image.open(f'{DEM}/{x}_{y}.png').convert('RGB')).astype(float)) for x in(1555,1556,1557)],1) for y in(2315,2316,2317)],0)
    ll=lambda lat,lon:(((lon+180)/360*n-X0)*256*S,-(((1-math.asinh(math.tan(radians(lat)))/pi)/2*n-Y0)*256*S))
    at=lambda p:float(H[int(-p[1]/S),int(p[0]/S)])
    h,w=H.shape;Z=1.25;gy,gx=np.gradient(H);sl=np.hypot(gx,gy)/S;rn=np.random.default_rng(3).random(H.shape)
    V=[(i*S,-j*S,float(H[j,i])*Z if H[j,i]>1.5 else -40) for j in range(h) for i in range(w)];F=[(j*w+i,(j+1)*w+i,(j+1)*w+i+1,j*w+i+1) for j in range(h-1) for i in range(w-1) if H[j:j+2,i:i+2].max()>1.5]
    me=bpy.data.meshes.new('land');me.from_pydata(V,[],F);A=me.color_attributes.new('Col','FLOAT_COLOR','POINT');g,d,k,b=(np.array(lin(c)) for c in('#4f8a3c','#2c5f30','#94806c','#d8ccb4'));t=np.clip((sl-.55)*1.7,0,1).ravel()[:,None];r=rn.ravel()[:,None];low=np.clip((14-H)/8,0,1).ravel()[:,None]
    c=(g*(1-r)+d*r)*(1-t)+k*t;c=c*(1-low*.7)+b*low*.7;A.data.foreach_set('color',c.astype('f').ravel());me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool));me.materials.append(MATS['leaf']);sc.collection.objects.link(bpy.data.objects.new('land',me));MATS['leaf'].node_tree.nodes['Noise Texture'].inputs['Scale'].default_value=.006
    m=bpy.data.materials.new('sea');m.use_nodes=True;q=m.node_tree.nodes['Principled BSDF'];q.inputs['Base Color'].default_value=(.02,.24,.32,1);q.inputs['Roughness'].default_value=.3;me=bpy.data.meshes.new('sea');Q=9e4;me.from_pydata([(-Q,-Q,0),(Q,-Q,0),(Q,Q,0),(-Q,Q,0)],[],[(0,1,2,3)]);me.materials.append(m);sc.collection.objects.link(bpy.data.objects.new('sea',me))
    # the city fills every flat piece of ground between the mountains
    q=random.Random(4);k=0
    while k<5200:
        i,j=q.randrange(2,w-2),q.randrange(2,h-2)
        if 2.5<H[j,i]<34 and sl[j,i]<.28:x,y,z=i*S+q.random()*30,-j*S,H[j,i]*Z;s=26+q.random()*34;box('plain',q.choice(['#f4efe4','#e8dcc8','#f0e8e0','#d8c4b0','#c8d4dc']),x-s/2,x+s/2,y-s/2,y+s/2,z-5,z+30+q.random()**3*110);k+=1
    # arms wide open, up there
    C=ll(-22.9519,-43.2105);T_=max((H[int(-C[1]/S)+a,int(C[0]/S)+b],a,b) for a in range(-9,10) for b in range(-9,10));cz=T_[0]*Z-14;C=((int(C[0]/S)+T_[2])*S,-(int(-C[1]/S)+T_[1])*S);W_='#fbf8f0';u=9.
    E=(C[0]+0,C[1]);V_=lambda x,z:(E[0],E[1]+x*u,cz+z*u)   # seen from the east, so his arms run north to south
    for a,b,r_ in((V_(0,0),V_(0,8),2.6*u),(V_(0,8),V_(0,24),2.3*u),(V_(0,24),V_(0,30),2.0*u),(V_(-14,26.6),V_(14,26.6),1.35*u),(V_(0,30),V_(0,32.4),1.0*u)):tube('trim',W_,a,b,r_,8)
    blob('trim',W_,*V_(0,34),1.75*u,1.2,q,8)
    # the wire from Urca to Sugarloaf
    P1,P2=ll(-22.9515,-43.1655),ll(-22.9493,-43.1563);z1,z2=at(P1)*Z+15,at(P2)*Z+10;tube('plain','#30343c',(*P1,z1),(*P2,z2),4,4)
    flush();haze(80000,(.50,.72,.90),1.0);lights()
    eye=ll(-22.9385,-43.1200);eye=(*eye,330);look=(*ll(-22.9465,-43.1800),380);ca=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',ca);sc.collection.objects.link(o);o.location=eye;o.rotation_euler=(mu.Vector(look)-mu.Vector(eye)).to_track_quat('-Z','Y').to_euler();ca.angle=radians(50);ca.clip_end=2e5;ca.shift_y=.02;sc.camera=o;camera_=0
    sc.render.engine='CYCLES';sc.cycles.samples=int(os.environ.get('SPP',40));sc.cycles.use_denoising=True;sc.cycles.max_bounces=3;sc.render.film_transparent=True;sc.render.resolution_x=2100;sc.render.resolution_y=495;sc.render.image_settings.color_mode='RGBA';sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.45
elif WHAT=='town':
    W=200.;per=lambda x,a:sin((x/W)*2*pi*a)
    for d in range(5,-1,-1):
        y=d*11;H_=lambda x:9+d*5.0+4.5*per(x+d*31,2)+3*per(x-d*17,3)+1.4*per(x+d*7,7);town=lambda x:per(x+d*43,2)+.6*per(x-d*11,5)>-.1
        x=-W/2
        while x<W/2:
            h=H_(x)
            if town(x):
                w=2.2+R.random()*1.6
                for l in range(9):
                    z=h-l*1.75+R.random()*.3;yy=y-l*.9;c=R.choice(HOT+['#f0e2c4','#e8d8c0']);w2=w*(.8+R.random()*.35);X=x+R.random()*.5;m='hollow' if R.random()<.2 else 'stucco';box(m,'#b8653f' if m=='hollow' else c,X,X+w2,yy,yy+3,z-2.4,z);box('trim','#efe6d2',X-.05,X+w2+.05,yy-.08,yy+.1,z-.1,z+.02)
                    for k in range(max(1,int(w2/1.1))):face('glass','#1c2c3a',[(X+.35+k*1.1,yy-.02,z-1.15),(X+.85+k*1.1,yy-.02,z-1.15),(X+.85+k*1.1,yy-.02,z-.5),(X+.35+k*1.1,yy-.02,z-.5)])
                    if R.random()<.25:cyl('car','#3f7fd0',X+w2*.5,yy+1,z,z+.7,.42,.45,9)
                    if R.random()<.16:blob('leaf',R.choice(LEAF),X,yy-.4,z-1,.9,.9,R,5)
                x+=w*.95
            else:
                for l in range(8):X=x+R.random()*2;z=h-l*2.1+R.random();blob('leaf',R.choice(LEAF),X,y-l*.9,z,1.5+R.random()*.6,.8,R,6);leaves(R,X,y-l*.9-.6,z,1.7,1.2,60,LEAF,.24)
                if R.random()<.35:palm(x+1,y-.5,h-.5,4+R.random()*2,int(x*7+d))
                x+=1.9
        strip('leaf','#24552e',-W/2*20-90,W/2*20+90,y+1.6,-3,y+1.7,4) if 0 else None
    box('leaf','#1f4a2c',-W/2-5,W/2+5,58,59,-30,20)
    flush();haze(1000,(.55,.76,.86),1.0);lights();camera(0,0,2000,620,int(os.environ.get('SPP',40)));sc.view_settings.exposure=.45
    o=bpy.data.objects['c'];ca=o.data;ca.ortho_scale=W;p=radians(12);zc=27.5;o.location=(0,-150*cos(p),zc+150*sin(p));o.rotation_euler=(pi/2-p,0,0);ca.clip_end=900
else:
    w,h=SPR[WHAT];SCL=3
    def base(w_,c1,c2):
        box('car',c1,-w_,w_,-2,2,.3,1.5);box('car',c2,-w_-.2,w_+.2,-2.2,2.2,1.5,1.9)
        for i in range(int(w_*2/.55)+1):blob('hot','#ffe08a' if i%2 else '#ff8ac0',-w_+i*.55,-2.3,1.7,.14,1,R,5)
        for i in range(9):u=-w_+i*w_*2/9;prism('sail',HOT[i%12],[(u,1.5),(u+w_*2/9,1.5),(u+w_/9,.5)],-2.12,-2.06)
    def plume(x,y,z,a,L,c,wd=.5):
        q=None
        for i in range(8):
            t=i/7;p=(x+cos(a)*L*t,y,z+sin(a)*L*t-.5*t*t*abs(cos(a)))
            if q:n=(-sin(a),cos(a));k=wd*sin(min(1,t*1.15)*pi)**.6+.05;j=wd*sin(min(1,(t-.14)*1.15)*pi if t>.14 else 0)**.6+.05 if t>.15 else .08;face('sail',c,[(q[0]-n[0]*j,y,q[2]-n[1]*j),(p[0]-n[0]*k,y,p[2]-n[1]*k),(p[0]+n[0]*k,y,p[2]+n[1]*k),(q[0]+n[0]*j,y,q[2]+n[1]*j)])
            q=p
        blob('gold','#ffd45c',x+cos(a)*L*.96,y-.05,z+sin(a)*L*.96-.5*abs(cos(a)),wd*.42,1,R,6)
    def dancer(x,y,z,c):
        blob('plain','#7a4a30',x,y,z+1.62,.17,1.1,R,6);cyl('sail',c,x,y,z+.85,z+1.4,.2,.24,7);tube('plain','#7a4a30',(x-.1,y,z),(x-.08,y,z+.9),.09,5);tube('plain','#7a4a30',(x+.22,y,z+.1),(x+.08,y,z+.9),.09,5);tube('plain','#7a4a30',(x+.2,y,z+1.35),(x+.6,y,z+1.8),.06,5);tube('plain','#7a4a30',(x-.2,y,z+1.35),(x-.6,y,z+1.75),.06,5);[plume(x,y+.15,z+1.5,pi*(.15+.7*i/6),1.05,c,.16) for i in range(7)]
    if WHAT=='float0':     # a macaw as tall as a house
        base(5.6,'#1f6f8f','#f2b632')
        for i in range(13):plume(0,1,4.6,pi*(-.02+1.04*i/12),6.2,['#e8303c','#f2b632','#2f8fd0','#3fa75a'][i%4],.8)
        blob('sail','#e8303c',0,0,5.2,2.1,1.35,R,14);blob('sail','#e8303c',0,-.4,8.4,1.5,1,R,14);[blob('trim','#fffaf0',s*.75,-1.5,8.5,.55,1.1,R,9) for s in(-1,1)];[blob('plain','#101018',s*.72,-1.98,8.55,.2,1,R,6) for s in(-1,1)];prism('car','#23242c',[(-.55,8.4),(.55,8.4),(.4,7.6),(0,7.0),(-.4,7.6)],-2.5,-1.4);prism('trim','#f4ead0',[(-.5,8.75),(.5,8.75),(.5,8.35),(-.5,8.35)],-2.3,-1.4)
        for s in(-1,1):
            for i in range(6):plume(s*1.4,-1.2,6.2-i*.5,pi/2-s*(pi*(.42+i*.09)),4.2-i*.3,['#e8303c','#f2b632','#f2b632','#2f8fd0','#2f8fd0','#3fa75a'][i],.5)
        [dancer(x,-1.6,1.9,HOT[i*3]) for i,x in enumerate((-4.3,4.3))]
    elif WHAT=='float1':   # the sun, who has been up since five
        base(5.6,'#8a2a6a','#ffb030')
        for i in range(24):a=i/24*2*pi;L=5.6 if i%2 else 4.7;P=[(cos(a-.13)*3,7+sin(a-.13)*3),(cos(a+.13)*3,7+sin(a+.13)*3),(cos(a)*L,7+sin(a)*L)];prism('sail',['#ff7a28','#ffd045'][i%2],P,-.1,.3)
        disc('gold','#ffc83c',0,-.6,7,3.2,.7,30);disc('sail','#ffe07a',0,-.8,7,2.75,.2,30);[blob('trim','#ffffff',s*1,-.85,7.7,.5,.8,R,9) for s in(-1,1)];[blob('plain','#3a1a28',s*1,-1.25,7.65,.22,1.1,R,7) for s in(-1,1)]
        q=None
        for i in range(13):
            t=i/12;p=(-1.7+3.4*t,-1.0,6.2-sin(t*pi)*.95)
            if q:tube('car','#c8303c',q,p,.17,6)
            q=p
        [blob('sail','#ff9a50',s*1.85,-.85,6.5,.42,1,R,8) for s in(-1,1)];[dancer(x,-1.6,1.9,HOT[i*2+1]) for i,x in enumerate((-4.4,-2.6,2.6,4.4))]
    elif WHAT=='float2':   # a fountain of feathers with somebody on every step
        base(5,'#3a2f8f','#4fd8b8')
        for l,(w_,z) in enumerate(((4,1.9),(2.9,4.1),(1.8,6.3))):cyl('car',['#e84a90','#f2b632','#3fa7a0'][l],0,0,z,z+2.2,w_,w_*.86,18);[blob('hot','#fff0c0',cos(i/14*pi)*w_*.98,-sin(i/14*pi)*w_*.98,z+.3,.13,1,R,5) for i in range(15)]
        for i in range(15):plume(0,.4,8.4,pi*(-.05+1.1*i/14),4.6,HOT[i%12],.55)
        for x,z in((-3.4,4.1),(3.4,4.1),(-2.3,6.3),(2.3,6.3),(0,8.5)):dancer(x,-1.2,z,HOT[int(x*3+z)%12])
    elif WHAT=='stand':    # everybody
        for l in range(6):
            box('conc','#d8d0c4',-7.4,7.4,l*.9-2,4,l*.95,l*.95+.6)
            for i in range(24):x=-7+i*.6+R.random()*.2;z=l*.95+.6;c=R.choice(HOT+['#ffffff']);blob('plain',c,x,l*.9-1.6,z+.38,.24,1.35,R,5);blob('plain',R.choice(['#7a4a30','#a87048','#5a3424','#e0b088']),x,l*.9-1.6,z+.88,.17,1,R,5);R.random()<.4 and tube('plain',R.choice(['#7a4a30','#a87048']),(x+.15,l*.9-1.6,z+.6),(x+.35,l*.9-1.7,z+1.25),.06,4);R.random()<.12 and box('sail',R.choice(['#f2d02c','#2f9a4a']),x+.3,x+1.1,l*.9-1.75,l*.9-1.7,z+1.2,z+1.7)
        box('car','#2f6fa0',-7.5,7.5,-2.2,-2,-.1,1.1);[box('sail',HOT[i*2%12],-7.3+i*2.1,-5.4+i*2.1,-2.26,-2.2,.1,.95) for i in range(7)]
    elif WHAT=='tram':
        for x in(-2,2):disc('metal','#4a4a50',x,-1.1,.34,.34,.2);disc('metal','#4a4a50',x,1,.34,.34,.2)
        box('plain','#23242a',-3.6,3.6,-1,1,.3,.6);box('car','#f2b81c',-3.7,3.7,-1.15,1.15,.6,1.12);box('trim','#2f4f9a',-3.72,3.72,-1.18,-1.14,.94,1.06)
        for i in range(8):x=-3.5+i;cyl('trim','#f2b81c',x,-1.05,1.1,2.12,.05);i<7 and box('wood','#8a5a34',x+.25,x+.75,-.9,.9,1.1,1.45)
        for x,c in((-2.6,'#d84a7a'),(-.7,'#3fa7a0'),(1.3,'#f4efe4')):blob('plain','#8a5a3c',x,-.5,1.86,.15,1.1,R,6);cyl('plain',c,x,-.5,1.35,1.72,.17,.19,7)
        box('trim','#fff6dc',-3.8,3.8,-1.3,1.3,2.1,2.2);prism('car','#f2b81c',[(-3.7,2.2),(3.7,2.2),(3.4,2.4),(-3.4,2.4)],-1.2,1.2);text('SANTA TERESA',0,-1.2,.68,.22,'white');tube('metal','#3a3e46',(0,0,2.4),(-.9,0,3.7),.04)
    flush();lights();ox=88 if WHAT=='tram' else w/2;oy=72 if WHAT=='tram' else h-14;camera(w/2-ox,h/2-oy,w,h,int(os.environ.get('SPP',48)))
if WHAT in('far','town'):[setattr(m.cycles,'emission_sampling','NONE') for m in bpy.data.materials]
sc.render.filepath=f'{OUT}/{WHAT}.png';bpy.ops.render.render(write_still=True)
