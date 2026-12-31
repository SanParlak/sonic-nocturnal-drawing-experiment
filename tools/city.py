"""Builds San Francisco, New York, Rio or Vice Coast from the exact path the player runs, lights it and renders it side on.
   python city.py level.json out_dir first last [scale]     (needs: pip install bpy numpy pillow)"""
import bpy,json,math,random,sys,os
from math import sin,cos,pi,radians,atan2,hypot
D=json.load(open(sys.argv[1]));OUT=sys.argv[2];C0,C1=int(sys.argv[3]),int(sys.argv[4]);SCL=float(sys.argv[5]) if len(sys.argv)>5 else 2
K=20.;PT=radians(15);c_,s_=cos(PT),sin(PT);FL=D['fl'];VOID=9e4;CW=512
NY=D.get('id')=='ny';RIO=D.get('id') in('rio','vice');VICE=D.get('id')=='vice';HMAX=D.get('h',1700)-40
UND=[p for p in D['props'] if p['k']=='under']
for p in UND:                              # the street that runs past far below a gap
    for i in range(int(p['x']//8),int((p['x']+p['l'])//8)):FL[i]=p['y']
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def fy(px):
    i=max(0,min(len(FL)-2,px/8));a=FL[int(i)];b=FL[int(i)+1]
    return a if abs(a-b)>40 else a+(b-a)*(i-int(i))
def gz(X):
    f=fy(X*K);return -f/(K*c_) if f<VOID else -200
def zs(S,d):return (-S/K-d*s_)/c_          # height that lands on screen row S at depth d
# ---- materials: everything carries its own colour, the shader only adds what the surface is made of ----
MATS={}
def mat(n,rough=.7,metal=0,noise=(0,1),bump=0,lines=None,emit=0,spec=.5,mortar=None,coat=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];a=N.new('ShaderNodeVertexColor');a.layer_name='Col'
    g=N.new('ShaderNodeNewGeometry');col=a.outputs[0];h=None
    b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=spec
    if coat:b.inputs['Coat Weight'].default_value=coat
    if noise[0]:
        t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=noise[1];t.inputs['Detail'].default_value=6;t.inputs['Roughness'].default_value=.7;L.new(g.outputs['Position'],t.inputs['Vector'])
        r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.25;r.inputs[2].default_value=.75;r.inputs[3].default_value=1-noise[0];r.inputs[4].default_value=1+noise[0]*.6;L.new(t.outputs[0],r.inputs[0])
        x=N.new('ShaderNodeVectorMath');x.operation='SCALE';L.new(col,x.inputs[0]);L.new(r.outputs[0],x.inputs['Scale']);col=x.outputs[0];h=t.outputs[0]
    if lines:
        s=N.new('ShaderNodeSeparateXYZ');L.new(g.outputs['Position'],s.inputs[0]);w=N.new('ShaderNodeMath');w.operation='FRACT';d=N.new('ShaderNodeMath');d.operation='DIVIDE';d.inputs[1].default_value=lines[1];L.new(s.outputs[lines[0]],d.inputs[0]);L.new(d.outputs[0],w.inputs[0])
        p=N.new('ShaderNodeMapRange');p.inputs[1].default_value=0;p.inputs[2].default_value=.3;p.inputs[3].default_value=lines[2];p.inputs[4].default_value=1;L.new(w.outputs[0],p.inputs[0]);x=N.new('ShaderNodeVectorMath');x.operation='SCALE';L.new(col,x.inputs[0]);L.new(p.outputs[0],x.inputs['Scale']);col=x.outputs[0];h=w.outputs[0]
    if mortar:
        t=N.new('ShaderNodeTexBrick');s=N.new('ShaderNodeSeparateXYZ');q=N.new('ShaderNodeCombineXYZ');L.new(g.outputs['Position'],s.inputs[0]);ad=N.new('ShaderNodeMath');L.new(s.outputs[0],ad.inputs[0]);L.new(s.outputs[1],ad.inputs[1]);L.new(ad.outputs[0],q.inputs[0]);L.new(s.outputs[2 if mortar[3]=='z' else 1],q.inputs[1]);L.new(q.outputs[0],t.inputs['Vector'])
        t.inputs['Scale'].default_value=1;t.inputs['Brick Width'].default_value=mortar[0];t.inputs['Row Height'].default_value=mortar[1];t.inputs['Mortar Size'].default_value=mortar[2];t.inputs['Color1'].default_value=(1,1,1,1);t.inputs['Color2'].default_value=(.72,.72,.72,1);t.inputs['Mortar'].default_value=(.42,.4,.4,1);x=N.new('ShaderNodeVectorMath');x.operation='MULTIPLY';L.new(col,x.inputs[0]);L.new(t.outputs[0],x.inputs[1]);col=x.outputs[0]
    L.new(col,b.inputs['Base Color'])
    if bump and h:
        u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.05;L.new(h,u.inputs['Height']);L.new(u.outputs[0],b.inputs['Normal'])
    if emit:L.new(a.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=emit
    MATS[n]=m
mat('clap',.75,noise=(.3,.9),lines=(2,.24,.62));mat('plain',.8,noise=(.14,1.7));mat('trim',.55,noise=(.06,3));mat('glass',.06,noise=(0,1),spec=1);mat('asph',.7,noise=(.6,.8),bump=.35);mat('paint',.7,noise=(.4,2.4))
mat('conc',.85,noise=(.2,.9),mortar=(1.5,1.5,.03,'y'));mat('wall',.9,noise=(.75,.45),mortar=(.8,.4,.03,'z'),bump=.4);mat('brick',.9,noise=(.2,1.1),mortar=(.5,.2,.025,'z'));mat('metal',.35,.8,noise=(.15,4));mat('leaf',.7,noise=(.75,2.2),bump=1)
mat('wood',.8,noise=(.35,1.2),lines=(0,.36,.45));mat('timber',.85,noise=(.4,1.3));mat('soil',1,noise=(.7,.9),bump=1);mat('car',.22,.15,coat=1);mat('lit',.5,emit=.75);mat('hot',.5,emit=9);mat('tar',.95,noise=(.3,1.5));mat('rust',.7,.4,noise=(.45,3))
# ---- mesh building ----
BUF={}
def lin(h):
    if not isinstance(h,str):return h
    v=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(((q+.055)/1.055)**2.4 if q>.04 else q/12.92 for q in v)+(1,)
def face(m,col,P):
    V,F,Cc=BUF.setdefault(m,([],[],[]));n=len(V);V.extend(P);F.append(tuple(range(n,n+len(P))));Cc.append(lin(col))
XF=None
def tr(p):
    if not XF:return p
    ox,oz,a=XF;x,y,z=p;return(ox+x*cos(a)-z*sin(a),y,oz+x*sin(a)+z*cos(a))
def box(m,col,x0,x1,y0,y1,z0,z1):
    v=[tr(p) for p in[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]]
    for f in((0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)):face(m,col,[v[i] for i in f])
def prism(m,col,pts,y0,y1,cap=None):   # side profile (x,z) pulled through depth
    n=len(pts);A=[tr((p[0],y0,p[1])) for p in pts];B=[tr((p[0],y1,p[1])) for p in pts];face(cap or m,col,A);face(m,col,B[::-1])
    for i in range(n):j=(i+1)%n;face(m,col,[A[j],A[i],B[i],B[j]])
def cyl(m,col,x,y,z0,z1,r,r2=None,n=10):
    r2=r if r2 is None else r2;P=[(cos(i/n*2*pi),sin(i/n*2*pi)) for i in range(n)]
    for i in range(n):a,b=P[i],P[(i+1)%n];face(m,col,[tr(q) for q in[(x+a[0]*r,y+a[1]*r,z0),(x+b[0]*r,y+b[1]*r,z0),(x+b[0]*r2,y+b[1]*r2,z1),(x+a[0]*r2,y+a[1]*r2,z1)]])
    face(m,col,[tr((x+a[0]*r2,y+a[1]*r2,z1)) for a in P])
def disc(m,col,x,y,z,r,w=.2,n=16):  # wheel, axis along depth
    prism(m,col,[(x+cos(i/n*2*pi)*r,z+sin(i/n*2*pi)*r) for i in range(n)],y,y+w)
def tube(m,col,a,b,r,n=5):
    import mathutils as mu
    a,b=mu.Vector(a),mu.Vector(b);d=(b-a).normalized();u=d.orthogonal().normalized();v=d.cross(u);R=[(u*cos(i/n*2*pi)+v*sin(i/n*2*pi))*r for i in range(n)]
    for i in range(n):j=(i+1)%n;face(m,col,[tuple(a+R[i]),tuple(a+R[j]),tuple(b+R[j]),tuple(b+R[i])])
def blob(m,col,x,y,z,r,sz=1,rnd=None,n=9):
    rnd=rnd or random;g=[[None]*(n*2) for _ in range(n+1)]
    for i in range(n+1):
        for j in range(n*2):
            t=i/n*pi;p=j/n*pi;q=r*(.82+rnd.random()*.36) if m=='leaf' else r;g[i][j]=tr((x+sin(t)*cos(p)*q,y+sin(t)*sin(p)*q,z+cos(t)*q*sz))
    for i in range(n):
        for j in range(n*2):k=(j+1)%(n*2);face(m,col,[g[i][j],g[i+1][j],g[i+1][k],g[i][k]])
# ---- the street, swept along the path ----
def strip(m,col,x0,x1,y0,z0,y1,z1,step=8,skirt=None):
    a=x0
    while a<x1:
        b=min(x1,a+step);A,B=gz((a+.01)/K),gz((b-.01)/K);face(m,col,[(a/K,y0,A+z0),(b/K,y0,B+z0),(b/K,y1,B+z1),(a/K,y1,A+z1)]);a=b
def road(x0,x1,back=14):
    strip('wall','#77706c',x0,x1,-4.6,-40,-4.6,.1);strip('trim','#d9d0c0',x0,x1,-4.75,-.15,-4.75,.16);strip('trim','#d9d0c0',x0,x1,-4.75,.16,-4.45,.16)
    strip('conc','#a9a29a',x0,x1,-4.45,.15,-3.2,.15);strip('trim','#cfc8bc',x0,x1,-3.2,.15,-3.05,.15);strip('trim','#8f8a84',x0,x1,-3.05,.15,-3.05,0)
    strip('asph','#4a4a52',x0,x1,-3.05,0,4,0);strip('trim','#8f8a84',x0,x1,4,0,4,.15);strip('trim','#cfc8bc',x0,x1,4,.15,4.15,.15);strip('conc','#b3aca2',x0,x1,4.15,.15,6.5,.15);strip('conc','#8d8a80',x0,x1,6.5,.15,back,.15)
    for y in(-.42,.42):strip('metal','#c9c4bc',x0,x1,y-.05,.02,y+.05,.02)
    strip('plain','#1c1c22',x0,x1,-.05,.018,.05,.018)
    for x in range(int(x0),int(x1),64):
        if 40<x-x0 and x+80<x1:strip('paint','#d9a13a',x,x+34,1.55,.015,1.68,.015)
PAL=['#7fa6b8','#e6c98a','#c9736a','#9db98c','#d9d2c2','#8f86b8','#e8a98a','#5f8f95','#d4b0b8','#efe3c4','#6f86a8','#c08a5a']
def window(x,z,w,h,y,rnd,arch=False,trim='#f4ecda'):
    box('trim',trim,x-w/2-.14,x+w/2+.14,y-.1,y,z-.12,z+h+.16);box('trim',trim,x-w/2-.24,x+w/2+.24,y-.22,y,z-.2,z-.08);box('trim',trim,x-w/2-.22,x+w/2+.22,y-.24,y,z+h+.14,z+h+.28)
    on=rnd.random()<.2;q=y-.11;face('lit' if on else 'glass','#ffb45c' if on else rnd.choice(['#1d2a38','#26323e','#18222e']),[(x-w/2,q,z),(x+w/2,q,z),(x+w/2,q,z+h),(x-w/2,q,z+h)])
    if not on and rnd.random()<.6:face('trim','#e9dfc8',[(x-w/2,q-.01,z+h*.55),(x+w/2,q-.01,z+h*.55),(x+w/2,q-.01,z+h),(x-w/2,q-.01,z+h)])
    box('trim',trim,x-w/2,x+w/2,q-.03,q,z+h*.5-.04,z+h*.5+.04)
def cornice(x0,x1,y,z,trim,rnd):
    box('trim',trim,x0-.1,x1+.1,y-.55,y+.2,z,z+.22);box('trim',trim,x0-.02,x1+.02,y-.38,y+.2,z-.18,z);n=max(3,int((x1-x0)/.7))
    for i in range(n+1):x=x0+.12+(x1-x0-.24)*i/n;box('trim',trim,x-.07,x+.07,y-.42,y,z-.62,z-.16)
def house(x0,x1,seed,col=None,open_=False,levels=None):
    r=random.Random(seed);a,b=x0/K,x1/K;Y=6.5;w=b-a;zb=max(gz(a+.1),gz(b-.1));zl=min(gz(a+.1),gz(b-.1));col=col or r.choice(PAL);tr_=r.choice(['#f6efdf','#efe2c6','#fbf8f0']);n=levels or r.choice([2,2,3]);H=2.75;g0=zb+.9;top=g0+n*H+.5
    box('clap',col,a+.03,b-.03,Y,Y+9,g0-.1,top);box('tar','#6c6866',a+.1,b-.1,Y+.3,Y+8.9,top,top+.24);box('brick','#8a6a58',a,b,Y-.02,Y+9,zl-1,g0-.1);box('trim',tr_,a,a+.18,Y-.07,Y,g0,top);box('trim',tr_,b-.18,b,Y-.07,Y,g0,top);box('trim',tr_,a,b,Y-.12,Y,g0+H-.1,g0+H+.1)
    left=r.random()<.5;bw=w*.5;bx=a+.35 if left else b-.35-bw;dx=(b-1.05) if left else (a+1.05)
    # the bay window, all the way up
    e=.55;pts=[(bx,Y),(bx+e,Y-.85),(bx+bw-e,Y-.85),(bx+bw,Y)];z1=top-.35
    for i in range(3):
        p,q=pts[i],pts[i+1];face('clap',col,[(p[0],p[1],g0),(q[0],q[1],g0),(q[0],q[1],z1),(p[0],p[1],z1)])
        for l in range(n):
            z=g0+l*H+.75
            if i==1:window((p[0]+q[0])/2,z,min(1.15,q[0]-p[0]-.3),1.55,Y-.85,r,trim=tr_)
            else:
                P0=lambda t,o=.03:(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t-o);A,B=P0(.24),P0(.76);A2,B2=P0(.12,.015),P0(.88,.015);face('trim',tr_,[(*A2,z-.12),(*B2,z-.12),(*B2,z+1.7),(*A2,z+1.7)]);face('glass','#1d2a38',[(*A,z),(*B,z),(*B,z+1.55),(*A,z+1.55)])
    for l in range(n+1):
        z=g0+l*H-(.25 if l else 0);Z=min(z,z1-.1);face('trim',tr_,[(p[0],p[1]-.06,Z) for p in pts]+[(p[0],p[1]-.06,Z+.22) for p in pts[::-1]][:0]) if 0 else None
        for i in range(3):p,q=pts[i],pts[i+1];face('trim',tr_,[(p[0],p[1]-.08,Z),(q[0],q[1]-.08,Z),(q[0],q[1]-.08,Z+.26),(p[0],p[1]-.08,Z+.26)])
    face('tar','#55504e',[(p[0],p[1],z1) for p in pts])
    # door, steps, garage
    box('trim',tr_,dx-.72,dx+.72,Y-.3,Y,g0+2.25,g0+2.5);box('trim',tr_,dx-.68,dx-.5,Y-.22,Y,g0,g0+2.3);box('trim',tr_,dx+.5,dx+.68,Y-.22,Y,g0,g0+2.3);box('plain',r.choice(['#7a2a22','#24443e','#2a3558','#5a3420']),dx-.5,dx+.5,Y-.06,Y,g0,g0+2.1);face('lit','#ffc070',[(dx-.3,Y-.07,g0+1.3),(dx+.3,Y-.07,g0+1.3),(dx+.3,Y-.07,g0+1.85),(dx-.3,Y-.07,g0+1.85)])
    zg=gz(dx);k=max(2,int((g0-zg)/.19))
    d_=min(.28,2.1/k)
    for i in range(k):box('conc','#c4bcae',dx-.65,dx+.65,Y-d_*(k-i),Y,zg,zg+(g0-zg)*(i+1)/k)
    if n>1:
        for l in range(1,n):window(dx,g0+l*H+.75,.85,1.5,Y,r,trim=tr_)
    if open_:
        z=g0+H+.7;box('trim','#ffffff',dx-.75,dx+.75,Y-.2,Y,z-.2,z+1.95);face('lit','#ffd890',[(dx-.55,Y-.22,z),(dx+.55,Y-.22,z),(dx+.55,Y-.22,z+1.7),(dx-.55,Y-.22,z+1.7)]);face('plain','#e8f0ff',[(dx+.5,Y-.24,z+1.7),(dx+1.3,Y-.7,z+1.3),(dx+1.2,Y-.6,z+.1),(dx+.5,Y-.24,z)])
    cornice(a,b,Y,top,tr_,r)
    if r.random()<.45:prism('clap',col,[(a+.3,top+.2),(b-.3,top+.2),((a+b)/2,top+.2+w*.38)],Y-.1,Y+8);prism('trim',tr_,[(a-.05,top+.2),(a+.35,top+.2),((a+b)/2,top+.12+w*.38),(b-.35,top+.2),(b+.05,top+.2),((a+b)/2,top+.42+w*.38)],Y-.4,Y+.05);window((a+b)/2,top+.55,.7,.95,Y-.1,r,trim=tr_)
    else:
        for i in range(2):q=a+.8+r.random()*(w-1.6);box('brick','#8a5444',q,q+.5,Y+2,Y+2.6,top,top+1.1)
def row(x0,x1,seed,**k):
    r=random.Random(seed);x=x0;i=0
    while x1-x>90:
        w=min(x1-x,r.choice([112,120,128,136]));
        if x1-x-w<90:w=x1-x
        house(x,x+w,seed*31+i,**k);x+=w;i+=1
def leaves(r,x,y,z,rx,rz,n,cols,s=.13):
    for _ in range(n):
        t=r.random()*2*pi;u=r.random()*2-1;q=.75+r.random()*.4;k=(1-u*u)**.5;p=(x+cos(t)*k*rx*q,y+sin(t)*k*rx*q,z+u*rz*q);a=[(r.random()-.5)*2*s for _ in range(6)]
        face('leaf',r.choice(cols),[p,(p[0]+a[0],p[1]+a[1],p[2]+a[2]),(p[0]+a[3],p[1]+a[4],p[2]+a[5])])
def tree(x,y,z,h,seed,kind=0):
    r=random.Random(seed)
    if kind==1: # wind-shaped cypress
        cyl('timber','#5a4636',x,y,z,z+h*.6,.2,.1)
        for i in range(9):q=r.random();blob('leaf',r.choice(['#2f4a30','#3d5a34','#27402c']),x+(r.random()-.3)*h*.7,y+(r.random()-.5)*1.6,z+h*(.55+q*.4),h*.14,.45,r,6);leaves(r,x+(r.random()-.3)*h*.7,y,z+h*(.55+q*.4),h*.24,h*.1,150,['#2f4a30','#4a6a3c','#27402c'],.2)
    elif kind==2: # palm
        for i in range(10):cyl('timber','#7a6248',x+sin(i*.12)*.3,y,z+h*i/10,z+h*(i+1)/10+.03,.2,.17,7)
        for i in range(17):
            a=i/17*2*pi;p=(x+sin(1.2)*.3,y,z+h)
            for j in range(5):
                t=(j+1)/5;q=(x+.28+cos(a)*2.2*t,y+sin(a)*1.8*t,z+h+.7*sin(t*2.4)-1.1*t*t);w=.22*(1.1-t);face('leaf',r.choice(['#5a7a3a','#48682f','#76904a']),[(p[0],p[1]-w,p[2]),(q[0],q[1]-w,q[2]),(q[0],q[1]+w,q[2]-.15),(p[0],p[1]+w,p[2]-.15)]);p=q
    else:
        cyl('timber','#5a4636',x,y,z,z+h*.55,.13,.08)
        for i in range(8):a=r.random()*6.3;q=r.random()*h*.2;blob('leaf',r.choice(['#4c6b2f','#5f8036','#3c5a2a','#76923c']),x+cos(a)*q,y+sin(a)*q,z+h*(.55+r.random()*.3),h*.12,.85,r,6)
        leaves(r,x,y,z+h*.72,h*.3,h*.27,900,['#5a7a34','#7f9c42','#48682c','#93a84c'],.15)
def car(p):
    global XF
    x,l=p['x']/K,p['l']/K;a=x+.3;b=x+l-.3;ang=atan2(gz(b)-gz(a),b-a);XF=(x,gz(x+.02) if abs(ang)>.02 else gz(x+l/2),ang);col=['#c8432f','#e9e4d6','#2f6f8f','#e0a92e','#5a6a52','#8e2f3c'][p.get('c',0)%6];y0,y1=1.95,3.7
    body=[(.1,.32),(.05,.62),(.18,.8),(1.15,.9),(3.95,.9),(4.62,.82),(4.75,.6),(4.7,.32)];cab=[(1.0,.88),(1.45,1.42),(1.75,1.5),(2.95,1.5),(3.25,1.42),(3.95,.88)]
    prism('car',col,body,y0,y1);prism('car',col,cab,y0+.14,y1-.14)
    for g in([(1.24,.93),(1.58,1.38),(2.28,1.38),(2.28,.93)],[(2.4,.93),(2.4,1.38),(3.12,1.38),(3.68,.93)]):face('glass','#141c26',[tr((q[0],y0+.12,q[1])) for q in g])
    face('glass','#1a2430',[tr(q) for q in[(.98,y0+.2,.9),(1.44,y0+.26,1.42),(1.44,y1-.26,1.42),(.98,y1-.2,.9)]])
    for wx in(.98,3.78):disc('plain','#121216',wx,y0-.05,.36,.37,.28);disc('metal','#d8d8dc',wx,y0-.07,.36,.21,.05);disc('plain','#121216',wx,y1-.2,.36,.37)
    box('metal','#d8d8dc',-.02,.16,y0-.02,y1+.02,.34,.48);box('metal','#d8d8dc',4.64,4.82,y0-.02,y1+.02,.34,.48);box('hot','#ff4030',.02,.12,y0,y0+.3,.58,.74);box('hot','#fff0c0',4.66,4.76,y0,y0+.3,.56,.74);box('trim','#d8d8dc',2.45,2.68,y0-.03,y0,.74,.78)
    if p.get('taxi'):box('lit','#ffd890',2.0,2.8,y0+.5,y1-.5,1.5,1.8);[box('plain','#17181d' if i%2 else '#f4efe4',.4+i*.26,.66+i*.26,y0-.03,y0,.62,.76) for i in range(15)]
    XF=None
def poles(x0,x1,y=4.75,h=7.2,gap=300):
    P=[];x=x0+30
    while x<x1:
        X=x/K;z=gz(X);cyl('timber','#4d3b30',X,y,z,z+h,.13,.09,7);box('timber','#4d3b30',X-.06,X+.06,y-.9,y+.9,z+h-.6,z+h-.45);P.append((X,z+h-.45));x+=gap
    for a,b in zip(P,P[1:]):
        for o in(-.8,.8):
            q=None
            for i in range(9):
                t=i/8;p=(a[0]+(b[0]-a[0])*t,y+o,a[1]+(b[1]-a[1])*t-sin(t*pi)*.55)
                if q:tube('plain','#15151a',q,p,.022,4)
                q=p
def rail(x0,x1,y,col='#d8d2c4',h=1.05):
    a=x0
    while a<x1:
        X=a/K;z=gz(X);box('trim',col,X-.06,X+.06,y-.06,y+.06,z,z+h);b=min(x1,a+30);z2=gz((b-.1)/K)
        for q in(.45,.75,h):tube('trim',col,(X,y,z+q),(b/K,y,z2+q),.045)
        a+=30
def shop(p):
    x0,l,n=p['x'],p['l'],p['n'];r=random.Random(int(x0));Y=6.2;tz=zs(p['s'],Y);w=l/n
    for i in range(n):
        a,b=(x0+i*w)/K,(x0+(i+1)*w)/K;z=gz(a+.1);col=r.choice(['#b06a50','#c9b48a','#8a4a3c','#a9a89a','#6f8a86']);br=r.random()<.6;box('brick' if br else 'clap',col,a,b,Y,Y+9,z+3.3,tz)
        box('trim','#e9dfc8',a-.02,b+.02,Y-.28,Y+.1,tz-.22,tz);box('trim','#d9cdb0',a,b,Y-.16,Y,tz-.7,tz-.5);face('tar','#6a6664',[(a,Y-.28,tz+.01),(b,Y-.28,tz+.01),(b,Y+9,tz+.01),(a,Y+9,tz+.01)])
        box('trim',r.choice(['#1f3a3a','#5a2020','#22304e','#3a2a1c']),a,b,Y-.02,Y+.6,z,z+3.3);ga,gb=a+.35,b-.35-1.1;q=Y-.04
        face('lit',r.choice(['#ffb868','#ffd9a0','#ff9f58']),[(ga,q,z+.6),(gb,q,z+.6),(gb,q,z+2.5),(ga,q,z+2.5)]);m=int((gb-ga)/.4)
        for j in range(m):h=.25+r.random()*.75;box('plain',r.choice(['#b84a30','#3a6a50','#e8d8b0','#40506a','#8a3a60','#d89030']),ga+j*.4+.05,ga+j*.4+.32,q-.02,q-.01,z+.6,z+.6+h)
        for j in range(3):x=ga+(gb-ga)*j/2;box('trim','#e9dfc8',x-.05,x+.05,q-.08,q,z+.5,z+2.6)
        box('glass','#26323e',b-1.25,b-.35,q-.02,q,z+.1,z+2.3);box('trim','#f2e8cc',a+.2,b-.2,Y-.14,Y,z+2.7,z+3.25);T=['CAFE','BOOKS','BAKERY','RECORDS','TACOS','NOODLES','FLOWERS','CHALK'];bpy.ops.object.text_add(location=((a+b)/2,Y-.17,z+2.78),rotation=(pi/2,0,0));o=bpy.context.object;o.data.body=T[(int(x0/97)+i*3)%8];o.data.size=.55;o.data.align_x='CENTER';o.data.extrude=.02;o.data.materials.append(MATS['ink'])
        k=max(1,int((tz-z-4.2)/2.6));u=max(2,int((b-a)/1.9))
        for l_ in range(k):
            for j in range(u):window(a+(j+.5)*(b-a)/u,z+3.9+l_*(tz-z-4.4)/k,.95,1.5,Y,r)
    for i in range(int(l/90)):x=(x0+40+i*90+r.random()*30)/K;y=Y+2.6+r.random()*3;(box('metal','#b9bcc0',x,x+1.3,y,y+1.1,tz,tz+.9) if i%2 else cyl('metal','#a8a49c',x,y,tz,tz+1.2,.16))
def awning(p,l=96):
    a=p['x0']/K;b=p['x1']/K;y0,y1=4.7,6.2;z=zs(p['y'],y0);n=10
    for i in range(n):
        u,v=a+(b-a)*i/n,a+(b-a)*(i+1)/n;c='#c8362c' if i%2 else '#f6efe0';h=lambda t:sin(t*pi)*.3
        A,B=z+h(i/n),z+h((i+1)/n);face('trim',c,[(u,y0,A),(v,y0,B),(v,y1,B+.95),(u,y1,A+.95)]);face('trim',c,[(u,y0,A-.32),(v,y0,B-.32),(v,y0,B),(u,y0,A)])
    for x in(a+.1,b-.1):tube('metal','#888888',(x,y0,z-.1),(x,y1,z-.7),.03)
def ibeam(x0,x1,y,z,hang=True,h=.5):
    box('rust','#b5492a',x0,x1,y-.45,y+.45,z-.1,z);box('rust','#a8402a',x0,x1,y-.07,y+.07,z-h,z-.1);box('rust','#b5492a',x0,x1,y-.45,y+.45,z-h-.1,z-h)
    if hang:
        m=(x0+x1)/2
        for x in(x0+.6,x1-.6):tube('plain','#22222a',(x,y+.3,z),(m,y+.3,z+3.4),.035)
        tube('plain','#22222a',(m,y+.3,z+3.4),(m,y+.3,z+40),.04)
def dig(p):
    a,b=p['x']/K,(p['x']+p['l'])/K;zt=gz(a-.5);zb=zt-p['d']/(K*c_);Y=6.4
    face('soil','#5d5148',[(a,Y,zb),(b,Y,zb),(b,Y,zt-1.2),(a,Y,zt-1.2)]);face('conc','#77726a',[(a,Y-.03,zt-1.2),(b,Y-.03,zt-1.2),(b,Y-.03,zt+.1),(a,Y-.03,zt+.1)])
    for x,s in((a,1),(b,-1)):face('soil','#6a5c50',[(x,-4.6,zb),(x,Y,zb),(x,Y,zt),(x,-4.6,zt)])
    face('soil','#4f453e',[(a,-4.6,zb+.01),(b,-4.6,zb+.01),(b,Y,zb+.01),(a,Y,zb+.01)])
    for i,(z,c,r) in enumerate(((zb+7.6,'#4f7f8f',.32),(zb+4.6,'#b06a3a',.45),(zb+2.2,'#8a8f94',.7))):
        import mathutils;tube('metal' if i!=1 else 'rust',c,(a,Y-.8,z),(b,Y-.8,z),r,12)
        for k in range(6):x=a+(b-a)*(k+.5)/6;tube('trim','#5a5e64',(x-.12,Y-.8,z),(x+.12,Y-.8,z),r+.1,12)
    x=a
    while x<b: # hoarding behind, striped barriers and warning lights in front of it
        w=min(2.4,b-x);box('plain','#4f7a6a' if int(x)%2 else '#456e60',x+.03,x+w-.03,Y+.5,Y+.6,zt+.1,zt+2.3);x+=2.4
    n=int((b-a)/2.3)
    for i in range(n):
        x=a+(i+.3)*(b-a)/n
        for q in range(5):box('trim','#e8622a' if q%2 else '#f4efe4',x+q*.32,x+q*.32+.32,Y-.12,Y-.06,zt+.55,zt+.85)
        box('hot','#ff9a30',x+.02,x+.18,Y-.16,Y-.02,zt+.9,zt+1.1)
    # the digger that made the hole
    x=b-7.6;y=Y+2.4;box('plain','#1c1c20',x,x+3.6,y-1.1,y+1.1,zt+.1,zt+.9);box('car','#e8a420',x+.3,x+3.3,y-1,y+1,zt+.95,zt+2.1);box('glass','#1a2430',x+.5,x+1.7,y-1.02,y+.2,zt+2.1,zt+3.3);box('car','#e8a420',x+.45,x+1.75,y-1,y+.2,zt+3.3,zt+3.45);prism('car','#e8a420',[(x+.4,zt+1.6),(x+.9,zt+2.1),(x-2.2,zt+4.9),(x-2.8,zt+4.5)],y-.9,y-.5);prism('car','#e8a420',[(x-2.9,zt+4.8),(x-2.4,zt+4.9),(x-3.4,zt+1.9),(x-3.8,zt+2.0)],y-.9,y-.5);prism('rust','#5a4a40',[(x-4.2,zt+2.1),(x-3.2,zt+2.0),(x-3.3,zt+1.2),(x-4.4,zt+1.1)],y-1.2,y-.2)
def pier(x0,x1,deck=True,y0=-4.6,y1=9):
    r=random.Random(int(x0));a=x0/K;b=x1/K;z=gz(a+.3)
    n=int((b-a)/.36)
    for i in range(n):x=a+i*.36;c=r.choice(['#a08a70','#8f7a62','#b09a7e','#84705a']);box('timber',c,x+.02,x+.35,y0,y1,z-.14,z+r.random()*.02)
    box('timber','#6a5444',a,b,y0-.05,y0+.2,z-.65,z-.12)
    x=a+.8
    while x<b:
        for y in(y0+.4,1.5,6):cyl('timber','#4a3c32',x,y,z-9,z-.1,.26,.24,9)
        tube('timber','#54443a',(x,y0+.4,z-.6),(min(b,x+3.4),y0+.4,z-3),.1);x+=3.4
def pierhouse(x0,l,seed):
    r=random.Random(seed);a=x0/K;w=l/K;z=gz(a+.1);Y=6;c=r.choice(['#7f8a86','#a8553c','#c9b48a','#5f7f8a']);box('wood',c,a,a+w,Y,Y+5,z,z+3.3);prism('wood','#5a4a44',[(a-.4,z+3.2),(a+w+.4,z+3.2),(a+w/2,z+5.3)],Y-.6,Y+5);box('lit','#ffbf70',a+.5,a+w*.55,Y-.05,Y,z+1,z+2.4);box('trim','#f0e6d0',a+.4,a+w*.55+.1,Y-.09,Y,z+2.4,z+2.55);box('plain','#2a3a4a',a+w*.68,a+w*.9,Y-.05,Y,z,z+2.2)
    for i in range(6):x=a+w*i/5;tube('plain','#222222',(x,Y-.6,z+3.4),(x,Y-.6,z+3.1),.02);blob('hot','#ffd080',x,Y-.6,z+3.05,.1,1,r,4)
def text(t,x,y,z,size,m='ink'):
    bpy.ops.object.text_add(location=(x,y,z),rotation=(pi/2,0,0));o=bpy.context.object;o.data.body=t;o.data.size=size;o.data.align_x='CENTER';o.data.extrude=.03;o.data.materials.append(MATS[m])
def simple(n,c,e=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(c);b.inputs['Emission Color'].default_value=lin(c);b.inputs['Emission Strength'].default_value=e;MATS[n]=m
simple('ink','#2a1c18');simple('white','#fff4dc',.4)
def flush():
    for m,(V,F,Cc) in BUF.items():
        me=bpy.data.meshes.new(m);me.from_pydata(V,[],F);at=me.color_attributes.new('Col','FLOAT_COLOR','CORNER');buf=[]
        for f,c in zip(F,Cc):buf.extend(c*len(f))
        at.data.foreach_set('color',buf);me.materials.append(MATS[m]);o=bpy.data.objects.new(m,me);sc.collection.objects.link(o)
    BUF.clear()
def lights(sun=(-.62,-.62,.47)):
    import mathutils
    l=bpy.data.lights.new('sun','SUN');l.energy=5.2;l.angle=radians(1.2);l.color=(1,.74,.48);o=bpy.data.objects.new('sun',l);o.rotation_euler=mathutils.Vector(sun).to_track_quat('Z','Y').to_euler();sc.collection.objects.link(o)
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N=w.node_tree.nodes;L=w.node_tree.links;t=N.new('ShaderNodeTexCoord');s=N.new('ShaderNodeSeparateXYZ');r=N.new('ShaderNodeValToRGB');L.new(t.outputs['Generated'],s.inputs[0]);L.new(s.outputs[2],r.inputs[0]);e=r.color_ramp.elements;e[0].position=.0;e[0].color=(1,.62,.42,1);e[1].position=.55;e[1].color=(.2,.36,.72,1);q=e.new(.2);q.color=(.72,.62,.68,1);L.new(r.outputs[0],N['Background'].inputs[0]);N['Background'].inputs[1].default_value=.85
def camera(cx,cy,W,H,spp=int(os.environ.get('SPP',72))):
    import mathutils
    ca=bpy.data.cameras.get('c') or bpy.data.cameras.new('c');o=bpy.data.objects.get('c')
    if not o:o=bpy.data.objects.new('c',ca);sc.collection.objects.link(o)
    ca.type='ORTHO';ca.ortho_scale=max(W,H)/K;ca.clip_end=400;z=-cy/(K*c_);o.location=(cx/K,-120*c_,z+120*s_);o.rotation_euler=(pi/2-PT,0,0);sc.camera=o
    sc.render.engine='CYCLES';sc.cycles.samples=spp;sc.cycles.use_denoising=True;sc.cycles.max_bounces=4;sc.render.film_transparent=True;sc.render.resolution_x=int(W*SCL);sc.render.resolution_y=int(H*SCL);sc.render.image_settings.color_mode='RGBA';sc.render.use_persistent_data=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.35;sc.cycles.pixel_filter_type='BLACKMAN_HARRIS';sc.cycles.filter_width=1.2
EXTRA={};LEDGE={};GROUND=None
def cliff(p):      # a retaining wall across the end of the street, with everything that tells you to turn round
    r=random.Random(int(p['x']));X=p['x']/K;zt=gz(X+.5);zb=gz(X-.5);Y=-4.6
    bare=p.get('bare')
    for i in range(0 if bare else 9):x=X+.35+i*2.9;box('wall','#8a8078',x-.32,x+.32,Y-.28,Y,zb-3,zt-.1);box('trim','#d9d0c0',x-.42,x+.42,Y-.36,Y,zt-.1,zt+.3)
    for i in range(0 if bare else 26):
        x=X+.3+r.random()*24;h=2+r.random()*7;w=.8+r.random()*1.3
        for j in range(int(h*70*w/1.2)):q=r.random();a=x+(r.random()-.5)*w*(1.1-q*.7);z=zt-.1-q*h;c=r.choice(['#4c6b2f','#3c5a2a','#6d8a3c','#2f4a28','#7f9640']);t=.1+r.random()*.09;face('leaf',c,[(a-t,Y-.32-r.random()*.2,z),(a+t,Y-.36-r.random()*.2,z-.04),(a+r.random()*.1,Y-.34,z-t*1.8)])
    if not bare:rail(p['x']+4,p['x']+560,-4.4,'#2f4a44',1.0)
    x=X-2.2;z=zb
    cyl('metal','#8a8e96',x,2.6,z,z+2.7,.05);prism('trim','#f0b820',[(x-.75,z+2.7),(x,z+1.95),(x+.75,z+2.7),(x,z+3.45)],2.5,2.55);text('DEAD',x,2.46,z+2.74,.4);text('END',x,2.46,z+2.4,.4)
    for i in range(4):q=X-.6;y=-3+i*1.9;box('trim','#e8622a' if i%2 else '#f4efe4',q-.1,q+.08,y,y+1.9,z+.75,z+1.05);box('trim','#d9d0c0',q-.06,q+.04,y+.9,y+1,z,z+.8)
def facade(a,b,zt,zb,Y,r,wall,col,trim,lit=.2,fl_=3.1,shops=True):
    zg=zb+(4.2 if shops else 0);n=max(1,int((zt-1.4-zg)/fl_));m=max(2,int((b-a)/2.25));box(wall,col,a,b,Y,Y+.5,zb-14,zt);dz=(zt-1.4-zg)/n
    for l in range(n):
        z=zg+l*dz+.75
        if l%3==0:box('trim',trim,a,b,Y-.13,Y,zg+l*dz-.06,zg+l*dz+.12)
        for j in range(m):
            x=a+(j+.5)*(b-a)/m;w=1.15;h=1.75;box('trim',trim,x-w/2-.16,x+w/2+.16,Y-.2,Y,z-.16,z);box('trim',trim,x-w/2-.14,x+w/2+.14,Y-.14,Y,z+h,z+h+.24)
            on=r.random()<lit;c=r.choice(['#ffb45c','#ffc878','#ffa648','#ffdca0']) if on else r.choice(['#1d2a38','#26323e','#18222e','#31445a']);face('lit' if on else 'glass',c,[(x-w/2,Y-.02,z),(x+w/2,Y-.02,z),(x+w/2,Y-.02,z+h),(x-w/2,Y-.02,z+h)])
            if r.random()<.5:q=.3+r.random()*.4;face('trim','#e9dfc8' if not on else '#d89a50',[(x-w/2,Y-.03,z+h*(1-q)),(x+w/2,Y-.03,z+h*(1-q)),(x+w/2,Y-.03,z+h),(x-w/2,Y-.03,z+h)])
            box('trim','#2a2c34',x-w/2,x+w/2,Y-.07,Y-.03,z+h*.5-.04,z+h*.5+.04)
            if r.random()<.1:box('metal','#b9bcc0',x-.4,x+.4,Y-.55,Y,z,z+.5)
    i=0;x=a+.3
    while shops and x<b-2:
        w=min(4.4,b-.3-x);box('trim',r.choice(['#1f3a3a','#5a2020','#22304e','#3a2a1c']),x,x+w-.2,Y-.16,Y,zb,zb+3.7);face('lit',r.choice(['#ffb868','#ffd9a0','#ff9f58']),[(x+.3,Y-.18,zb+.7),(x+w-1.4,Y-.18,zb+.7),(x+w-1.4,Y-.18,zb+2.6),(x+.3,Y-.18,zb+2.6)]);box('glass','#1d2a38',x+w-1.2,x+w-.4,Y-.19,Y,zb+.1,zb+2.4);c=r.choice(['#c8362c','#2f6f5f','#d89030','#3f5f9f'])
        for q in range(8):u=x+(w-.2)*q/8;v=u+(w-.2)/8;face('trim',c if q%2 else '#f6efe0',[(u,Y-1.1,zb+2.75),(v,Y-1.1,zb+2.75),(v,Y-.16,zb+3.5),(u,Y-.16,zb+3.5)])
        x+=w
def bld(p):        # a whole building standing in the way: he runs on its roof
    r=random.Random(int(p['x'])*7+3);a=p['x']/K+.02;b=(p['x']+p['l'])/K-.02;z=gz(a+1);near=[fy(p['x']-30),fy(p['x']+p['l']+30)];zb=min(-f/(K*c_) for f in near if f<VOID) if any(f<VOID for f in near) else z-19;zb=min(zb,z-10);n=p.get('n',0);Y=-4.6;col=['#a8553c','#c9b48a'][n%2];tr_=['#efe2c6','#f6efdf'][n%2]
    facade(a,b,z,zb,Y,r,'brick' if n%2==0 else 'clap',col,tr_);cornice(a,b,Y-.02,z-.1,tr_,r)
    box('tar','#77706c',a,b,Y+.05,9,z-.3,z);roofstuff(a,b,z,r,tr_)
def roofstuff(a,b,z,r,tr_,back=9,col='brick',c='#8a5444'):
    box(col,c,a,b,back,back+.4,z,z+1.0);box('trim',tr_,a-.05,b+.05,back-.1,back+.5,z+1,z+1.16)
    for i in range(int((b-a)/3)):x=a+1+i*3+r.random();face('asph','#5d5a5c',[(x,-4.4,z+.012),(x+.12,-4.4,z+.012),(x+.12,9,z+.012),(x,9,z+.012)])
    x=a+1.6;k=r.randrange(5)
    while x<b-3.4:
        y=4.2+r.random()*2.4;q=k%6
        if q==0:cyl('metal','#a8a49c',x,y,z,z+1.5,.2);cyl('metal','#c0bcb4',x,y,z+1.5,z+1.75,.42,.12);cyl('metal','#a8a49c',x+.9,y+.6,z,z+1,.15)
        elif q==1:
            box('metal','#a9adb2',x,x+2.4,y,y+1.6,z+.25,z+1.5);[box('plain','#3a3e46',x+.12+j*.3,x+.26+j*.3,y-.03,y,z+.4,z+1.3) for j in range(4)];disc('plain','#2a2d34',x+1.85,y-.04,z+.88,.42,.04);disc('metal','#8a8e94',x+1.85,y-.06,z+.88,.1,.04)
        elif q==2:box('brick','#8a5a48',x,x+1.1,y,y+1,z,z+2.3);box('trim',tr_,x-.08,x+1.18,y-.08,y+1.08,z+2.3,z+2.45);[cyl('timber','#b06a44',x+.3+j*.5,y+.5,z+2.45,z+2.95,.14) for j in range(2)]
        elif q==3:prism('glass','#ffcf90',[(x,z+.4),(x+2.6,z+.4),(x+1.3,z+1.35)],y,y+2.2);box('trim','#5a6068',x-.08,x+2.68,y-.05,y+2.25,z,z+.42);face('lit','#ffc070',[(x+.1,y-.02,z+.42),(x+2.5,y-.02,z+.42),(x+1.3,y-.02,z+1.25)])
        elif q==4:
            box('wood','#8a6a50',x,x+2,y+.6,y+2.6,z,z+2.5);prism('tar','#5a5450',[(x-.2,z+2.45),(x+2.2,z+2.75),(x+2.2,z+2.9),(x-.2,z+2.6)],y+.4,y+2.8);box('plain','#3a4a44',x+.55,x+1.45,y+.55,y+.6,z,z+2);blob('hot','#ffd080',x+1.0,y+.45,z+2.2,.09,1,r,5)
        else:
            for j in(0,2.6):cyl('metal','#8a8e96',x+j,y,z,z+2.1,.04)
            tube('plain','#ddd8cc',(x,y,z+2.05),(x+2.6,y,z+2.05),.015)
            for j in range(4):c2=r.choice(['#f4efe4','#c84a4a','#4a78b8','#e8b84a','#7ab08a']);u=x+.15+j*.62;face('trim',c2,[(u,y,z+1.1+r.random()*.3),(u+.5,y,z+1.1+r.random()*.3),(u+.48,y,z+2.04),(u,y,z+2.04)])
        k+=1+r.randrange(2);x+=3.6+r.random()*1.4
def under(p):
    x,l=p['x'],p['l']
    row(x+40,x+l-40,int(x));[tree((x+80+i*150)/K,4.75,gz((x+80+i*150)/K)+.15,4.4,i) for i in range(int((l-120)//150)+1)]
def build(lo,hi):
    near=lambda x,l=0:x+l>lo-500 and x<hi+300
    solid=[];a=None;W=D['w'];pr=[(p['x'],p['x']+p['l']) for p in D['props'] if p['k'] in('pier','dig','bld')];x=0
    while x<=W:
        ok=x<W and fy(x+4)<VOID and not any(p<=x<q for p,q in pr)
        if ok and a is None:a=x
        if not ok and a is not None:solid.append((a,x));a=None
        x+=8
    for a,b in solid:
        a2,b2=max(a,lo-300),min(b,hi+300)
        if b2>a2:(GROUND or road)(a2,b2);
    for i,p in enumerate(D['props']):
        k=p['k'];x=p['x'];l=p.get('l',100)
        if not near(x,l):continue
        if k=='row':row(x,x+l,i+7)
        elif k=='home':house(x,x+150,5,col='#3f78a8',open_=True,levels=3);house(x+150,x+l,17)
        elif k=='car':car(p)
        elif k=='shops':shop(p)
        elif k=='dig':dig(p)
        elif k=='cliff':cliff(p)
        elif k=='bld':bld(p)
        elif k=='under':under(p)
        elif k in EXTRA:EXTRA[k](p)
        elif k=='cross':
            for e in(14,l-46):
                for j in range(11):y=-2.9+j*.62;strip('paint','#e9e6dc',x+e,x+e+32,y,.016,y+.34,.016)
            X=x/K+.4;z=gz(X+2)
            for j in range(12):
                y=6.5+j*3;f=lambda y:z+.17-(y-6.5)**1.25*.13;face('asph','#54545c',[(X+.6,y,f(y)),(X+l/K-1.4,y,f(y)),(X+l/K-1.4,y+3,f(y+3)),(X+.6,y+3,f(y+3))])
        elif k in('trees','park'):
            q=x+20;j=0
            strip('leaf','#6f8a44',x,x+l,6.5,.2,13,.4)
            while q<x+l:tree(q/K,8+(j%3),gz(q/K),[5.5,6.5,4.6][j%3],int(q),1 if k=='trees' else (2 if j%2 else 1));q+=95 if k=='trees' else 150;j+=1
            rail(x+4,x+l-4,6.7)
            if k=='park':
                for q in range(int(x+90),int(x+l-60),190):X=q/K;z=gz(X)+.15;box('wood','#7a5a3c',X,X+2,5.7,6.1,z+.42,z+.5);box('wood','#7a5a3c',X,X+2,6.1,6.16,z+.55,z+1);[box('metal','#333338',X+o,X+o+.08,5.7,6.1,z,z+.45) for o in(.2,1.7)]
        elif k=='pier':
            pier(x,x+l);q=x+40;j=0
            while q+110<x+l:
                if j%3!=2:pierhouse(q,110,int(q))
                q+=130;j+=1
            rail(x,x+l,8.6,'#c9c0b0')
        elif k=='sign39':
            X=x/K;z=gz(X);[cyl('timber','#5a4a3e',X+o,5.2,z,z+5.4,.16) for o in(-2.6,2.6)];box('plain','#1f4f7a',X-3,X+3,5.1,5.35,z+3.9,z+5.5);text('PIER 39',X,5.05,z+4.35,1.25,'white')
        elif k=='approach':
            rail(x,x+l,-3.4,'#c0402a',1.0) if 0 else None;rail(x,x+l,6.4,'#c8452c',1.25)
            for q in range(int(x+60),int(x+l),190):X=q/K;z=gz(X);box('trim','#c8452c',X-.14,X+.14,6.2,6.5,z,z+5.6);box('trim','#c8452c',X-.1,X+.1,5,6.4,z+5.4,z+5.6);box('hot','#ffd890',X-.16,X+.16,4.9,5.3,z+5.15,z+5.4)
            for j in range(3):tree((x+l-60-j*70)/K,9+j,gz((x+l-60)/K),5.5,j+3,1)
    for s in D['surf']:
        if not near(s['x0'],s['x1']-s['x0']) or s['mv']:continue
        a,b=s['x0']/K,s['x1']/K;S=s['y'];k=s['k']
        if k in LEDGE:LEDGE[k](s)
        elif k=='awning':awning(s)
        elif k in('beam','girder'):ibeam(a,b,0,zs(S,-.45))
        elif k=='escape':
            y=5;z=zs(S,y);[box('metal','#2a2c34',a+j*.16,a+j*.16+.08,y,y+1.3,z-.06,z) for j in range(int((b-a)/.16))];box('metal','#2a2c34',a,b,y-.05,y+.03,z-.14,z)
            for j in range(9):X=a+(b-a)*j/8;tube('metal','#2a2c34',(X,y+1.2,z),(X,y+1.2,z+1),.03)
            tube('metal','#2a2c34',(a,y+1.2,z+1),(b,y+1.2,z+1),.04)
            for o in(0,.45):tube('metal','#2a2c34',(b-.8+o,y+.7,z),(b-.8+o,y+.7,z-2.8),.035)
            for j in range(8):tube('metal','#2a2c34',(b-.8,y+.7,z-.3*j-.2),(b-.35,y+.7,z-.3*j-.2),.025)
        elif k=='tank':
            y=7.8 if not NY else 5;z=zs(S,y-.1);m=(a+b)/2;r=(b-a)/2;cyl('wood','#8a6a50',m,y+r-.1,z-2.4,z-.12,r-.12,r-.18,16);cyl('metal','#5a5e64',m,y+r-.1,z-.12,z,r,r,16);[tube('timber','#4a3c32',(m+o*r*.7,y+.4+q,z-2.4),(m+o*r*.8,y+.3+q,z-3.6),.09) for o in(-1,1) for q in(0,1.8)]
            for q in(.5,1.2,1.9):cyl('metal','#3a3a40',m,y+r-.1,z-q,z-q+.07,r-.1,r-.1,16)
        elif k=='dock':
            z=zs(S,-1.3);n=int((b-a)/.4);[box('timber',['#a08a70','#8f7a62','#b09a7e'][j%3],a+j*.4+.02,a+j*.4+.38,-1.3,2.2,z-.12,z) for j in range(n)];box('timber','#5a4a3e',a,b,-1.35,-1.2,z-.5,z-.1);[cyl('plain','#22262c',a+.5+j*1.2,-.9,z-.9,z-.15,.42) for j in range(int((b-a)/1.2))];[cyl('timber','#4a3c32',X,2.4,z-6,z+1.9,.2) for X in(a+.3,b-.3)]
        elif k=='mast':
            z=zs(S,1.6);[box('timber','#8f7a62',a+j*.4,a+j*.4+.36,1.6,3,z-.12,z) for j in range(int((b-a)/.4))];cyl('timber','#4a3c32',(a+b)/2,2.6,z-14,z-.1,.3,.26);[tube('timber','#4a3c32',((a+b)/2,2.5,z-1.6),((a+b)/2+o*1.6,2.5,z-.15),.09) for o in(-1,1)]
    # wires over the flat, houses-only parts of town
    for p in D['props']:
        if p['k'] in('row','shops') and near(p['x'],p['l']):poles(p['x'],p['x']+p['l'],h=8.4 if p['k']=='row' else 6)
    r=random.Random(4)
    for p in D['props']:
        if p['k'] in('row','shops','home') and near(p['x'],p['l']):
            q=p['x']+55
            while q<p['x']+p['l']-30:
                X=q/K;z=gz(X)+.15;u=r.random()
                if u<.36:tree(X,4.75,z,3.6+r.random()*1.4,int(q))
                elif u<.55:cyl('metal','#7a7e86',X,4.4,z,z+1.05,.04);box('metal','#5a6068',X-.13,X+.13,4.3,4.5,z+1.05,z+1.45)
                elif u<.7:cyl('trim','#e8e4d8',X,4.5,z,z+.6,.15);cyl('trim','#3a6ab0',X,4.5,z+.6,z+.78,.17,.05)
                elif u<.8:box('plain','#2a4a8a',X-.3,X+.3,4.3,4.8,z,z+1.2)
                q+=62+r.random()*50
if __name__=='__main__':
    import time
    if NY or RIO:exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'newyork.py' if NY else 'vice.py' if VICE else 'rio.py')).read())
    build(C0*CW,(C1+1)*CW);flush();[setattr(m.cycles,'emission_sampling','NONE') for m in bpy.data.materials if RIO or NY and C0>19];(lights(True) if any(p['k']=='statue' and p['x']+p['l']+500>C0*CW and p['x']-1500<(C1+1)*CW for p in D['props']) else lights());os.makedirs(OUT,exist_ok=True);T=time.time()
    for i in range(C0,C1+1):
        xs=[f for f in FL[max(0,i*64-2):(i+1)*64+2] if f<VOID] or ([] if NY or RIO else [1200]);lo,hi=(min(xs)-330,min(max(xs)+130,HMAX)) if xs else (1e9,-1e9)
        for p in D['props']:
            if p['k']=='bld' and p['x']+p['l']>i*CW and p['x']<(i+1)*CW:lo=min(lo,p['y']-(420 if NY else 330));hi=max(hi,min(HMAX,p['y']+(640 if NY or RIO else 520)))
            if p['k']=='cliff' and p['x']<(i+1)*CW and p['x']+560>i*CW:hi=max(hi,min(HMAX,p['y']+130))
            if p['k']=='arches' and p['x']+p['l']>i*CW and p['x']<(i+1)*CW:hi=max(hi,p['y']+600)
            if p['k']=='loaf' and p['x']-310<(i+1)*CW and p['x']+p['l']>i*CW:lo=min(lo,p['y']-60);hi=max(hi,p['y']+640)
            if p['k']=='wire' and p['x']<(i+1)*CW and p['x1']+100>i*CW:
                for X in(max(p['x'],i*CW),min(p['x1']+100,(i+1)*CW)):q=-p['zq']*K*c_;q=q+70*max(0,(p['xg']-X)/900) if X<p['xg'] else q+(p['y1']-60-q)*(X-p['xg'])/(p['x1']+100-p['xg']);lo=min(lo,int(q-90));hi=max(hi,int(q+70))
            if p['k']=='crane':
                if p['x']+760>i*CW and p['x']-220<(i+1)*CW:lo=min(lo,p['top']-120);hi=max(hi,p['y']+(560 if p['x']+20>i*CW and p['x']-20<(i+1)*CW else 60))
            elif p['k']=='statue':
                if p['x']-120<(i+1)*CW and p['x']+p['l']+120>i*CW:lo=min(lo,p['top'])
            elif p['k']=='fort':
                if p['x']<(i+1)*CW and p['x']+p['l']>i*CW:hi=max(hi,p['y']+130)
            elif p['k']=='hoop':
                if p['x']-60<(i+1)*CW and p['x']+300>i*CW:lo=min(lo,min(q[1] for q in p['p'])-70)
            elif 'top' in p and p['x']+p.get('l',300)>i*CW and p['x']-(0 if 'l' in p else 300)<(i+1)*CW:lo=min(lo,p['top'])
        for s in D['surf']:
            if s['x1']+(190 if s['k']=='blimp' else 0)>i*CW and s['x0']-(190 if s['k']=='blimp' else 0)<(i+1)*CW and not s['mv'] and s['k']!='stone':lo=min(lo,s['y']-120);hi=max(hi,s['y']+{'blimp':290,'gondola':150,'canopy':760,'mast':320 if VICE else 90}.get(s['k'],90))
        if hi<lo:print('CHUNK',i,'nothing there',flush=True);continue
        lo,hi=int(lo),int(hi);camera((i+.5)*CW,(lo+hi)/2,CW,hi-lo);sc.render.filepath=f'{OUT}/r{i:02d}.png';bpy.ops.render.render(write_still=True);json.dump([lo,hi],open(f'{OUT}/r{i:02d}.json','w'));print('CHUNK',i,lo,hi,round(time.time()-T,1),flush=True)
