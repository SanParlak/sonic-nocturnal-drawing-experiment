"""His bedroom, and the shelf the whole dream came from.   python room.py out_dir room|shelf"""
import sys,os
A_=sys.argv[1:];sys.argv=[sys.argv[0],'x']+A_
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'city.py')).read().replace("D=json.load(open(sys.argv[1]))","D={'fl':[0]*999,'w':99,'props':[],'surf':[]}").replace("OUT=sys.argv[2];C0,C1=int(sys.argv[3]),int(sys.argv[4]);SCL=float(sys.argv[5]) if len(sys.argv)>5 else 2","SCL=1.6").split("if __name__")[0])
OUT,WHAT=A_[:2];os.makedirs(OUT,exist_ok=True);R=random.Random(5);QP=['#4a3596','#6a4fc0','#8c3a7c','#33267a','#2f8f86','#c05a8a']
def ring(m,col,x,y,z,r,t,n=28):
    q=None
    for i in range(n+1):
        p=(x+cos(i/n*2*pi)*r,y,z+sin(i/n*2*pi)*r)
        if q:tube(m,col,q,p,t,6)
        q=p
def clock(x,y,z,s):
    disc('car','#d8203c',x,y-.10*s,z+.2*s,.17*s,.12*s,36);disc('trim','#fff6e4',x,y-.115*s,z+.2*s,.14*s,.02*s,36)
    for i in range(12):a=i/12*2*pi;box('plain','#2a1420',x+cos(a)*.118*s-.006*s,x+cos(a)*.118*s+.006*s,y-.122*s,y-.114*s,z+.2*s+sin(a)*.118*s-.006*s,z+.2*s+sin(a)*.118*s+.006*s)
    tube('plain','#2a1420',(x,y-.125*s,z+.2*s),(x,y-.125*s,z+.29*s),.008*s);tube('plain','#2a1420',(x,y-.125*s,z+.2*s),(x-.05*s,y-.125*s,z+.155*s),.01*s)
    for e in(-1,1):blob('metal','#f0b838',x+e*.105*s,y-.04*s,z+.38*s,.068*s,.75,R,10);tube('metal','#d8d8dc',(x+e*.08*s,y-.04*s,z+.08*s),(x+e*.14*s,y-.05*s,z),.014*s);tube('metal','#d8d8dc',(x+e*.02*s,y-.04*s,z+.43*s),(x,y-.04*s,z+.35*s),.008*s)
    blob('metal','#e8e8ec',x,y-.04*s,z+.44*s,.024*s,1,R,7)
def book(x,y,z,s):
    for e in(-1,1):
        box('plain','#5a1f3c',*sorted((x,x+e*.27*s)),y-.2*s,y+.16*s,z,z+.012*s)
        for k in range(4):prism('trim','#f6ecd2' if k%2 else '#e8dcbc',[(x,z+.012*s),(x+e*.25*s,z+.014*s),(x+e*.24*s,z+(.03+k*.008)*s),(x+e*.1*s,z+(.055+k*.01)*s),(x,z+(.03+k*.008)*s)],y-.19*s,y+.15*s)
        for l in range(7):box('plain','#5a5f88',*sorted((x+e*.04*s,x+e*.2*s)),y+(-.15+l*.04)*s,y+(-.14+l*.04)*s,z+.066*s,z+.07*s)
def ink(x,y,z,s):
    cyl('glass','#16245c',x,y,z,z+.12*s,.075*s,.075*s,14);cyl('glass','#16245c',x,y,z+.12*s,z+.15*s,.075*s,.03*s,14);cyl('plain','#c8a050',x,y,z+.15*s,z+.19*s,.034*s,.034*s,12);box('trim','#f2e6c8',x-.05*s,x+.05*s,y-.08*s,y-.074*s,z+.03*s,z+.09*s)
    for a,b,r in((.13,-.05,.05),(.18,-.07,.035),(.23,-.03,.02)):blob('glass','#0c0a24',x+a*s,y+b*s,z,r*s,.12,R,8)
def boat(x,y,z,s):
    face('trim','#fff8e6',[(x-.2*s,y-.05*s,z+.13*s),(x-.11*s,y-.07*s,z),(x+.11*s,y-.07*s,z),(x+.2*s,y-.05*s,z+.13*s),(x,y-.1*s,z+.06*s)]);face('trim','#e8d8b4',[(x-.2*s,y-.05*s,z+.13*s),(x+.2*s,y-.05*s,z+.13*s),(x+.11*s,y+.05*s,z),(x-.11*s,y+.05*s,z)]);face('trim','#ff8a68',[(x-.09*s,y,z+.06*s),(x+.09*s,y,z+.06*s),(x,y,z+.27*s)]);face('trim','#f4694c',[(x,y-.004,z+.06*s),(x+.09*s,y-.004,z+.06*s),(x,y-.004,z+.27*s)])
def jelly(x,y,z,s):
    cyl('car','#3a2a7a',x,y,z,z+.05*s,.13*s,.12*s,18);cyl('glow',"#5fc0ff",x,y,z+.05*s,z+.36*s,.11*s,.11*s,22);cyl('car','#3a2a7a',x,y,z+.36*s,z+.41*s,.12*s,.1*s,18);blob('hot','#ff8ae0',x,y-.118*s,z+.26*s,.05*s,.8,R,10)
    for i in range(5):
        q=None
        for k in range(7):
            p=(x+(-.036+i*.018)*s+sin(k*1.1+i)*.008*s,y-.118*s,z+(.25-k*.024)*s)
            if q:tube('hot','#ff9ae8',q,p,.004*s,4)
            q=p
def light(x,y,z,s):
    blob('timber','#5a5a60',x,y,z+.02*s,.13*s,.35,R,8)
    for i in range(6):cyl('trim','#d8402c' if i%2 else '#f6f0e2',x,y,z+(.05+i*.045)*s,z+(.095+i*.045)*s,(.07-i*.005)*s,(.065-i*.005)*s,16)
    cyl('plain','#2a2c34',x,y,z+.32*s,z+.335*s,.055*s,.055*s,14);cyl('hot','#ffd070',x,y,z+.335*s,z+.39*s,.028*s,.028*s,12);cyl('trim','#d8402c',x,y,z+.39*s,z+.43*s,.045*s,.004*s,14)
def sprout(x,y,z,s,h=1):
    cyl('timber','#c06a44',x,y,z,z+.14*s,.07*s,.095*s,16);cyl('soil','#3a2a22',x,y,z+.13*s,z+.142*s,.085*s,.085*s,14);q=None
    for i in range(int(22*h)):
        t=i/22;p=(x+sin(t*9)*.05*s,y-.02*s+cos(t*9)*.02*s,z+(.14+t*.62)*s)
        if q:tube('plain','#4a9a4c',q,p,.012*s*(1.1-t*.5/h),6)
        if i%4==2:
            e=1 if i%8==2 else -1;w=.11*s;face('plain','#7ac84c' if e>0 else '#5aae44',[p,(p[0]+e*w*.5,p[1]-.02*s,p[2]+.05*s),(p[0]+e*w,p[1]-.03*s,p[2]+.02*s),(p[0]+e*w*.5,p[1]-.03*s,p[2]-.02*s)])
        q=p
def moonlamp(x,y,z,r,hang=2):
    blob('glow','#ffe0a0',x,y,z,r,1,R,24);tube('plain','#2a2430',(x,y,z+r),(x,y,z+r+hang),.006)
    for a,b,q in((-.4,.4,.2),(.42,.3,.13),(.1,.62,.11),(-.5,-.35,.12),(.35,-.5,.17)):disc('glow','#d8a878',x+a*r,y-r*(1-a*a-b*b)**.5-.004,z+b*r,q*r,.004,14)
    q=None
    for i in range(13):
        t=i/12;a=(t-.5)*1.1*r;b=-.12*r*sin(t*pi);p=(x+a,y-(max(.01,r*r-a*a-b*b))**.5-.012,z+b)
        if q:tube('plain','#4a2a3c',q,p,.022*r,6)
        if i%2==0:tube('plain','#4a2a3c',p,(p[0]+(t-.5)*.08*r,p[1]-.004,p[2]-.1*r),.014*r,4)
        q=p
def eraser(x,y,z,s):
    global XF;XF=(x,z+.03*s,.16);box('trim','#ff8fae',-.17*s,-.04*s,y-.07*s,y+.07*s,0,.11*s);box('trim','#3f68d8',-.04*s,.13*s,y-.075*s,y+.075*s,-.004,.114*s);box('trim','#ffffff',.0,.03*s,y-.077*s,y+.077*s,-.005,.116*s);box('trim','#ff8fae',.13*s,.17*s,y-.07*s,y+.07*s,0,.11*s);XF=None
def scribble(x,y,z,s):
    box('trim','#fffaf0',x-.17*s,x+.17*s,y-.01,y,z,z+.46*s);q=None
    for i in range(90):
        a=i*.31;r=(.05+.06*sin(a*2.7))*s;p=(x+cos(a)*r,y-.014,z+.23*s+sin(a)*r*1.2)
        if q:tube('plain','#2a2430',q,p,.004*s,4)
        q=p
    blob('hot','#ff4050',x,y-.015,z+.43*s,.016*s,1,R,6)
def gems(x,y,z,s):
    if WHAT=='room':return # in the room they are drawn live: they are about to leave
    for i,c in enumerate(['#1fd06a','#3f7cff','#b45cff','#ff4a5e','#ffd23c','#3fe8f0','#e8eef8']):q=x+(i-3)*.062*s;cyl('glass2',c,q,y,z,z+.03*s,.006*s,.026*s,6);cyl('glass2',c,q,y,z+.03*s,z+.044*s,.026*s,.015*s,6)
mat('glow',.6,emit=1.5);mat('glass2',.05,emit=.5,spec=1)
def area(loc,to,e,size,col):
    import mathutils
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=size;l.color=col;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(mathutils.Vector(to)-mathutils.Vector(loc)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
if WHAT=='shelf':
    K=210.;W,H=1500,400;L=W/K;box('timber','#6a4630',-1,L+1,-.32,.4,-.1,0);box('timber','#7a5238',-1,L+1,-.34,-.32,-.1,.004);box('clap','#46618a',-1,L+1,.4,.5,-1,3);box('timber','#5a3a28',-1,L+1,-.1,.4,1.42,1.52)
    x=.75;s=1.5;g=.86
    clock(x,0,0,s);book(x+g*1.05,0,0,s);ink(x+g*1.72,.02,0,s);boat(x+g*2.65,0,0,s);jelly(x+g*3.5,.02,0,s);light(x+g*4.35,0,0,s);sprout(x+g*5.2,.05,0,s,1.3);moonlamp(x+g*6.1,.05,.62,.3);eraser(x+g*6.75,-.1,0,s);scribble(x+g*7.05,.39,.35,s);gems(x+g*6.15,-.2,0,s)
    for i in range(9):h=.7+R.random()*.4;q=x+.36+i*.0;box('plain',R.choice(QP),x+.42+i*.085-.2,x+.5+i*.085-.2,.2,.38,0,h*.62) if i<3 else None
    flush();lights((-.75,-.6,.36));camera(W/2,-155,W,H,72)
else:
    K=48.;W,H=640,400;L=W/K;ZT=5.2
    box('wood','#8a6246',-1,L+1,-3,3,-.12,0)
    # wall with a real hole in it for the window
    wx0,wx1,wz0,wz1=1.25,3.75,1.35,4.1;c='#4a668e'
    for a,b,z0,z1 in((-1,wx0,0,ZT+3),(wx1,L+1,0,ZT+3),(wx0,wx1,0,wz0),(wx0,wx1,wz1,ZT+3)):box('clap',c,a,b,3,3.2,z0,z1)
    box('trim','#f4ecda',-1,L+1,2.93,3,0,.3)
    for a,b,z0,z1 in((wx0-.14,wx0,wz0-.14,wz1+.14),(wx1,wx1+.14,wz0-.14,wz1+.14),(wx0,wx1,wz1,wz1+.14),(wx0-.25,wx1+.25,wz0-.14,wz0)):box('trim','#fff6e2',a,b,2.75,3.2,z0,z1)
    box('trim','#fff6e2',wx0,wx1,2.95,3.05,2.95,3.03);gems((wx0+wx1)/2,2.82,wz0,3.2)
    for e,x in((1,wx0-.2),(-1,wx1+.2)):
        for i in range(6):q=x+e*i*.1;box('plain',['#d8d2ea','#c4bce0'][i%2],min(q,q+e*.1),max(q,q+e*.1),2.6+(i%2)*.06,2.7+(i%2)*.06,wz0-.5,wz1+.3)
    tube('timber','#5a3a28',(wx0-.5,2.65,wz1+.32),(wx1+.5,2.65,wz1+.32),.04)
    # the bed is where the quilt hills were
    bx,bl=5.1,3.7;box('timber','#6a4630',bx-.12,bx,0,2.4,0,2.0);box('timber','#6a4630',bx+bl,bx+bl+.12,0,2.4,0,1.15);box('timber','#6a4630',bx,bx+bl,0,2.4,.25,.5);box('trim','#efe8dc',bx,bx+bl,.05,2.35,.5,.8)
    n,m=11,7
    for i in range(n):
        for j in range(m):
            u=lambda i,j:(bx+.95+i*(bl-.95)/n,-.06+j*2.44/m,.86+.07*sin(i*1.1+j)+.05*sin(j*2.1)+(.18*math.exp(-((i-4)**2)/6)))
            face('plain',QP[(i*7+j*5+(i*j)%3)%6],[u(i,j),u(i+1,j),u(i+1,j+1),u(i,j+1)])
        a,b=bx+.95+i*(bl-.95)/n,bx+.95+(i+1)*(bl-.95)/n
        for k in range(2):face('plain',QP[(i*5+k*3+2)%6],[(a,-.07,.5-k*.32+.02),(b,-.07,.5-k*.32+.02),(b,-.06,.86-k*.34),(a,-.06,.86-k*.34)])
    blob('trim','#fff8ec',bx+.5,1.2,.98,.55,.34,R,14)
    # nightstand, desk, shelf
    box('timber','#7a5238',4.0,4.75,1.2,2.4,0,.95);box('timber','#8a6042',3.95,4.8,1.15,2.45,.95,1.02);clock(4.4,1.6,1.02,1.5)
    box('timber','#7a5238',9.6,12.9,1.5,2.9,1.25,1.36);[box('timber','#5a3a28',a,a+.14,1.6,1.74,0,1.25) for a in(9.7,12.65)];book(10.4,1.9,1.36,1.4);ink(11.1,1.9,1.36,1.5);eraser(11.9,1.8,1.36,1.6);scribble(10.6,2.98,2.0,1.9);boat(12.4,2.1,1.36,1.5)
    box('timber','#6a4630',9.5,13.2,2.4,3,3.55,3.65);jelly(10.0,2.7,3.65,1.6);light(11.0,2.7,3.65,1.7);sprout(12.0,2.7,3.65,1.6,.7);moonlamp(8.1,1.8,4.35,.52)
    prism('plain','#33267a',[(6.0,.012),(10.8,.012),(10.8,.02),(6.0,.02)],-2.6,-.7)
    for i in range(40):a=i/40*2*pi;b=(i+1)/40*2*pi;P=lambda a,r:(8.4+cos(a)*1.9*r,-1.65+sin(a)*.62*r,.04);face('plain','#5cf0bc' if i%2 else '#d85a94',[P(a,1),P(b,1),P(b,.72),P(a,.72)])
    for e in(-.25,.25):prism('car','#d8203c',[(9.4+e,0),(9.95+e,0),(9.95+e,.12),(9.7+e,.2),(9.58+e,.34),(9.4+e,.34)],-.2+e,.0+e)
    flush();lights((-.55,.62,.42))
    sc.world.node_tree.nodes['Background'].inputs[1].default_value=.45;area((6,-5,6),(7,1,1),160,5,(.62,.68,1));camera(W/2,-138,W,H,96)
sc.render.filepath=f'{OUT}/{WHAT}.png';bpy.ops.render.render(write_still=True)
