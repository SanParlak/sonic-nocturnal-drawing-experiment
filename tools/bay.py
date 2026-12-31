"""The far view: Golden Gate from Russian Hill. Ground is real elevation (Terrain Tiles on AWS), the bridge stands at its real coordinates.
   python bay.py dem_dir out_dir far|north|town     (north = what is ahead while running over the bridge)"""
import sys,os,math,random
sys.argv=[sys.argv[0],'/dev/null']+sys.argv[1:]   # reuse the street's kit
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'city.py')).read().replace("D=json.load(open(sys.argv[1]))","D={'fl':[0]*99,'w':99,'props':[],'surf':[]}").replace("OUT=sys.argv[2];C0,C1=int(sys.argv[3]),int(sys.argv[4]);SCL=float(sys.argv[5]) if len(sys.argv)>5 else 2","SCL=1").split("if __name__")[0]
exec(src)
import numpy as np,mathutils
from PIL import Image
DEM,OUT,WHAT=sys.argv[2:5]
def haze(k,col=(.86,.62,.55),st=.95):   # air: things fade to the colour of the morning with distance
    for m in bpy.data.materials:
        N=m.node_tree.nodes;L=m.node_tree.links;o=N['Material Output'];b=o.inputs[0].links[0].from_socket;c=N.new('ShaderNodeCameraData');e=N.new('ShaderNodeMath');e.operation='MULTIPLY';e.inputs[1].default_value=-1/k;x=N.new('ShaderNodeMath');x.operation='EXPONENT';L.new(c.outputs['View Distance'],e.inputs[0]);L.new(e.outputs[0],x.inputs[0]);E=N.new('ShaderNodeEmission');E.inputs[0].default_value=(*col,1);E.inputs[1].default_value=st;M=N.new('ShaderNodeMixShader');L.new(x.outputs[0],M.inputs[0]);L.new(E.outputs[0],M.inputs[1]);L.new(b,M.inputs[2]);L.new(M.outputs[0],o.inputs[0])
def cam(loc,look,W,H,fov,spp,shift=0):
    ca=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',ca);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(mathutils.Vector(look)-mathutils.Vector(loc)).to_track_quat('-Z','Y').to_euler();ca.angle=radians(fov);ca.clip_end=2e5;ca.shift_y=shift;sc.camera=o;sc.render.engine='CYCLES';sc.cycles.samples=spp;sc.cycles.use_denoising=True;sc.cycles.max_bounces=3;sc.render.film_transparent=True;sc.render.resolution_x=int(W*1.5);sc.render.resolution_y=int(H*1.5);sc.render.image_settings.color_mode='RGBA';sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.2
os.makedirs(OUT,exist_ok=True)
if WHAT in('far','north'):
    z=12;n=2**z;X0,Y0=653,1580
    H=np.concatenate([np.concatenate([(lambda a:a[...,0]*256.+a[...,1]+a[...,2]/256.-32768)(np.asarray(Image.open(f'{DEM}/{x}_{y}.png').convert('RGB')).astype(float)) for x in(653,654,655)],1) for y in(1580,1581,1582,1583)],0);S=30.2
    def ll(lat,lon):return(((lon+180)/360*n-X0)*256*S,-(((1-math.asinh(math.tan(radians(lat)))/pi)/2*n-Y0)*256*S))
    C=ll(37.8035,-122.4300);h,w=H.shape;gy,gx=np.gradient(H);sl=np.hypot(gx,gy)/S;rn=np.random.default_rng(3).random(H.shape)
    V=[(i*S,-j*S,float(H[j,i]) if H[j,i]>1 else -30) for j in range(h) for i in range(w)];F=[(j*w+i,(j+1)*w+i,(j+1)*w+i+1,j*w+i+1) for j in range(h-1) for i in range(w-1) if H[j:j+2,i:i+2].max()>1]
    me=bpy.data.meshes.new('land');me.from_pydata(V,[],F);at=me.color_attributes.new('Col','FLOAT_COLOR','POINT');c=np.zeros((h*w,4),'f');t=np.clip(sl*1.6,0,1).ravel();r=rn.ravel()
    g=np.array(lin('#7d8450'));d=np.array(lin('#3f5236'));k=np.array(lin('#a08468'));mix=(np.clip((r-.35)*2,0,1)*(1-t))[:,None];c[:]=(g*(1-mix)+d*mix)*(1-t[:,None]**2)+k*t[:,None]**2;at.data.foreach_set('color',c.ravel());me.materials.append(MATS['leaf']);o=bpy.data.objects.new('land',me);sc.collection.objects.link(o)
    MATS['leaf'].node_tree.nodes['Noise Texture'].inputs['Scale'].default_value=.006
    m=bpy.data.materials.new('sea');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(.03,.10,.14,1);b.inputs['Roughness'].default_value=.18;t=m.node_tree.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=.018;t.inputs['Detail'].default_value=8;u=m.node_tree.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=.6;u.inputs['Distance'].default_value=6;q=m.node_tree.nodes.new('ShaderNodeNewGeometry');m.node_tree.links.new(q.outputs['Position'],t.inputs['Vector']);m.node_tree.links.new(t.outputs[0],u.inputs['Height']);m.node_tree.links.new(u.outputs[0],b.inputs['Normal'])
    me=bpy.data.meshes.new('sea');R=9e4;me.from_pydata([(-R,-R,0),(R,-R,0),(R,R,0),(-R,R,0)],[],[(0,1,2,3)]);me.materials.append(m);sc.collection.objects.link(bpy.data.objects.new('sea',me))
    T1,T2,A1,A2=ll(37.8141,-122.4778),ll(37.8256,-122.4795),ll(37.8079,-122.4756),ll(37.8318,-122.4813);IO='#d2452c'
    v=lambda p,q,t:(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t)
    import mathutils as mu
    a=mu.Vector((T2[0]-T1[0],T2[1]-T1[1]));a.normalize();nx=(-a.y,a.x)
    for T in(T1,T2) if WHAT=='far' else():
        for e in(-1,1):
            P=(T[0]+nx[0]*14*e,T[1]+nx[1]*14*e)
            for z0,z1,q in((0,70,9),(70,120,8),(120,170,7),(170,228,6)):cyl('car',IO,P[0],P[1],z0,z1,q*1.15,q*1.1,6)
        for z0 in(98,142,186,220):tube('car',IO,(T[0]-nx[0]*16,T[1]-nx[1]*16,z0),(T[0]+nx[0]*16,T[1]+nx[1]*16,z0),6,4)
        cyl('conc','#a9a29a',T[0],T[1],-5,14,34,34,14)
    B=v(A1,T1,-.6);E_=v(A2,T2,-.5);pts=[B,A1,T1,T2,A2,E_]
    for p,q in zip(pts,pts[1:]) if WHAT=='far' else():
        for e in(-1,1):tube('car',IO,(p[0]+nx[0]*12*e,p[1]+nx[1]*12*e,70),(q[0]+nx[0]*12*e,q[1]+nx[1]*12*e,70),4.5,4)
        L_=hypot(q[0]-p[0],q[1]-p[1]);k=int(L_/26)
        for i in range(k):x,y=v(p,q,i/k);x2,y2=v(p,q,(i+1)/k);tube('car',IO,(x,y,72 if i%2 else 61),(x2,y2,61 if i%2 else 72),1.1,4)
    for e in(-1,1) if WHAT=='far' else():
        O=(nx[0]*13*e,nx[1]*13*e)
        def cable(p,q,f,k):
            l=None
            for i in range(k+1):
                x,y=v(p,q,i/k);w=(x+O[0],y+O[1],f(i/k))
                if l:tube('car',IO,l,w,1.5,5)
                if 0<i<k:tube('car',IO,(w[0],w[1],72),w,.55,4)
                l=w
        cable(T1,T2,lambda t:80+146*(2*t-1)**2,42);cable(A1,T1,lambda t:74+152*t**1.5,12);cable(T2,A2,lambda t:74+152*(1-t)**1.5,12)
    for p in(A1,A2) if WHAT=='far' else():cyl('conc','#b8aca0',p[0],p[1],0,74,14,12,4)
    if WHAT=='north':
        c=v(T1,T2,-.1);flush();haze(26000,(.60,.62,.76),.8);lights((.75,-.5,.34));cam((c[0],c[1],95),(c[0]+a.x*1e4,c[1]+a.y*1e4,95),1400,260,84,48,shift=.03);sc.render.filepath=f'{OUT}/north.png';bpy.ops.render.render(write_still=True);sys.exit()
    flush();haze(26000,(.60,.62,.76),.8);lights((.75,-.5,.34));W_,Hh=1400,300;fov=39.2
    az=radians(294.2);loc=(C[0],C[1],150);cam(loc,(C[0]+sin(az)*1e4,C[1]+cos(az)*1e4,150),W_,Hh,fov,48,shift=-.062);sc.render.filepath=f'{OUT}/far.png';bpy.ops.render.render(write_still=True)
else:
    r=random.Random(8);W=200.;ridge=lambda x:9+7*sin(x*.055+1.2)+4*sin(x*.13)+3*sin(x*.021+2)
    PALE=['#e9dfcf','#d9cdb8','#cfd6d6','#e6c9a8','#c9b0a0','#b9c4c0','#efe6d4','#a8b4bc','#d8a890','#c8c09a']
    for d in range(15):
        y=d*7.;x=-W/2-6
        while x<W/2+6:
            w=r.choice([2.6,3,3.4]);t=max(0,1-d/13);zg=ridge(x)*(1-t**1.5)-1.5*t
            if r.random()<.17:
                for _ in range(2):blob('leaf',r.choice(['#4a6034','#5f7a3c','#3b5230']),x+w/2,y+r.random(),zg+1.4,1.5,1,r,5)
            else:
                h=r.choice([3.4,4.4,5.4,6.2]);c=r.choice(PALE);box('plain',c,x+.05,x+w-.05,y,y+4.5,zg-9,zg+h)
                if r.random()<.35:prism('tar','#6a5a54',[(x-.05,zg+h),(x+w+.05,zg+h),(x+w/2,zg+h+1.3)],y-.15,y+4.6)
                else:box('trim','#f0e8d8',x,x+w,y-.15,y+.1,zg+h-.2,zg+h+.12)
                for l in range(int(h/1.25)):
                    for j in(.28,.72):face('lit' if r.random()<.13 else 'glass','#ffc070' if r.random()<.5 else '#2a3644',[(x+w*j-.3,y-.03,zg+h-1.15-l*1.25),(x+w*j+.3,y-.03,zg+h-1.15-l*1.25),(x+w*j+.3,y-.03,zg+h-.45-l*1.25),(x+w*j-.3,y-.03,zg+h-.45-l*1.25)])
            x+=w
    # downtown behind the hill
    def tower(x,y,w,h,c,seed):
        q=random.Random(seed);box('plain',c,x,x+w,y,y+w,-5,h);
        for i in range(int(h/1.0)):
            for j in range(int(w/.8)):
                if q.random()<.8:face('lit' if q.random()<.16 else 'glass','#ffc878' if q.random()<.6 else '#33445a',[(x+j*.8+.12,y-.05,i*1.0+.2),(x+j*.8+.66,y-.05,i*1.0+.2),(x+j*.8+.66,y-.05,i*1.0+.85),(x+j*.8+.12,y-.05,i*1.0+.85)])
    for i in range(34):x=8+r.random()*48;u=1-abs(x-32)/30;tower(x,100+r.random()*30,r.choice([4,5,6]),12+u*15*r.random()+6*u,r.choice(['#8f98a8','#a89a90','#7c8698','#b8aea4','#6a7488']),i)
    prism('trim','#efe8dc',[(26,-2),(34,-2),(30.3,42),(29.7,42)],96,100);prism('plain','#9fb0c4',[(39,-2),(46,-2),(46,28),(45,33),(42.5,36),(40,33),(39,28)],98,104)
    cyl('trim','#efe6d2',-24,88,0,27,1.7,1.7,14);cyl('trim','#efe6d2',-24,88,27,29,1.9,1.9,14)
    flush();haze(420,(.58,.58,.74),.7);lights((-.6,-.66,.42));ca=2000,420;cam((0,-60,37),(0,60,12.5),*ca,82,40);sc.camera.data.type='ORTHO';sc.camera.data.ortho_scale=W;sc.render.filepath=f'{OUT}/town.png';bpy.ops.render.render(write_still=True)
