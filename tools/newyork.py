# New York, run inside city.py when the level says so: same street kit, other city. Dusk, brick, limestone, neon and steel.
STY=[('brick','#8e4030','#d8c8a8',.42),('conc','#b9a88c','#e6d8b8',.46),('brick','#5a3a3c','#c8b894',.5),('conc','#7a7f8a','#a8acb4',.12),('conc','#c8b48c','#efe0b8',.5),('conc','#bfb49c','#f0e4c4',.55)]
def cliff(p):
    if p['x']<900:
        X=p['x']/K-2.4;z=gz(X);cyl('metal','#2f4a3c',X,3.4,z,z+3.2,.05);box('plain','#1f6a4a',X-1.1,X+.9,3.34,3.4,z+2.85,z+3.2);text('UP ST',X-.1,3.3,z+2.9,.32,'white')
def fire_escape(x,zt,zb,Y):
    w=3.4;z=zt-3.2;k=0
    while z>zb+4.5:
        for j in range(12):box('metal','#1c1e24',x+j*w/12,x+j*w/12+.09,Y-1.15,Y,z-.05,z)
        box('metal','#1c1e24',x,x+w,Y-1.2,Y-1.13,z-.14,z);tube('metal','#23262e',(x,Y-1.17,z+.95),(x+w,Y-1.17,z+.95),.035,4)
        for j in range(9):tube('metal','#23262e',(x+j*w/8,Y-1.17,z),(x+j*w/8,Y-1.17,z+.95),.018,4)
        a,b=(x+.4,x+w-.5) if k%2 else (x+w-.5,x+.4)
        for o in(-.95,-.5):tube('metal','#23262e',(a,Y+o,z),(b,Y+o,z-3.1),.035,4)
        for j in range(9):t=j/9;box('metal','#1c1e24',a+(b-a)*t-.14,a+(b-a)*t+.14,Y-.95,Y-.5,z-3.1*t-.03,z-3.1*t)
        z-=3.1;k+=1
def neon(m,col,P,r=.055):
    for a,b in zip(P,P[1:]):tube(m,col,a,b,r,6)
def sign(x0,x1,z0,z1,Y,title,col,back,r):
    box('plain',back,x0,x1,Y-.3,Y,z0,z1);neon('neon',col,[(x0+.15,Y-.36,z0+.15),(x1-.15,Y-.36,z0+.15),(x1-.15,Y-.36,z1-.15),(x0+.15,Y-.36,z1-.15),(x0+.15,Y-.36,z0+.15)],.05)
    L=title.split('|');h=(z1-z0-.8)/len(L);NC=bpy.data.materials.get('nt'+col) or None
    if not NC:simple('nt'+col,col,1.25)
    for i,t in enumerate(L):s=min(h*1.05,(x1-x0-.9)/(len(t)*.62));text(t,(x0+x1)/2,Y-.42,z1-.4-(i+1)*h+(h-s*.7)/2,s,'nt'+col)
def bulbs(x0,x1,z,Y,col='#ffd890',gap=.55):
    x=x0
    while x<x1:blob('hot',col,x,Y,z,.075,1,random,3);x+=gap
def bld(p):
    r=random.Random(int(p['x'])*7+3);n=p['n'];wall,col,tr_,lit=STY[n];a=p['x']/K+.02;b=(p['x']+p['l'])/K-.02;z=gz(a+1);zb=z-34;Y=-4.6;w=b-a
    if n==3: # still only bones: floors, columns, orange net, work lamps
        for l in range(9):
            q=z-.3-l*3.4;box('rust','#8a4a34',a,b,Y,Y+.35,q-.5,q);box('conc','#8f8a84',a,b,Y+.1,9,q,q+.3 if l==0 else q+.12)
            if l:
                for x in range(int(w/2.6)):
                    if r.random()<.25:face('plain','#e8622a',[(a+x*2.6,Y+.4,q),(a+x*2.6+2.4,Y+.4,q),(a+x*2.6+2.4,Y+.4,q+1.2),(a+x*2.6,Y+.4,q+1.2)])
                for x in range(int(w/6)):blob('hot','#ffc060',a+3+x*6,1,q+2.6,.13,1,r,4)
            box('plain','#141420',a,b,8,8.2,q-3.4,q)
        for x in range(int(w/5)+1):X=min(b-.4,a+x*5.3);box('rust','#7a3f2c',X,X+.4,Y-.05,Y+.4,z-34,z-.3);[tube('rust','#7a3f2c',(X,Y+.2,z-.8-l*6.8),(min(b,X+5.3),Y+.2,z-6.8-l*6.8),.09,4) for l in range(3)]
        rail(p['x']+6,p['x']+p['l']-6,8.6,'#e8622a',1.05)
        for x,k in((a+3,0),(a+9.5,1),(b-6,2)):
            if k==0:[cyl('metal','#c8a050',x+j*.35,5,z,z+.9,.16) for j in range(5)]
            elif k==1:[box('rust','#8a4a34',x,x+4,5+j*.5,5.3+j*.5,z+(j%2)*.3,z+.28+(j%2)*.3) for j in range(4)]
            else:box('plain','#e8b020',x,x+2,4.6,6.2,z,z+1.7);cyl('metal','#8a8e96',x+1,5.4,z+1.7,z+4.4,.06);blob('hot','#fff0d0',x+1,5.2,z+4.5,.3,1,r,6)
        return
    if n in(4,5): # the grown-ups' towers: tall ribs, gold, steps
        facade(a,b,z,zb,Y,r,wall,col,tr_,lit,2.9,False);m=max(2,int(w/2.25))
        for j in range(m+1):x=a+j*w/m;x=max(a+.2,min(b-.2,x));box('trim',tr_,x-.2,x+.2,Y-.42,Y,zb,z+.35);prism('gold','#e8b040',[(x-.2,z+.35),(x+.2,z+.35),(x,z+.95)],Y-.42,Y)
        for j in range(m):
            x=a+(j+.5)*w/m
            for q in range(3):neonY=Y-.24;tube('gold','#e8b040',(x-.5+q*.16,Y-.2,z-.25-q*.22),(x,Y-.2,z-.02-q*.22),.04,4);tube('gold','#e8b040',(x+.5-q*.16,Y-.2,z-.25-q*.22),(x,Y-.2,z-.02-q*.22),.04,4)
        box('trim',tr_,a,b,Y-.3,Y,z-1.0,z-.86)
        if n==4:
            for x in(a+.6,b-.6): # an eagle's worth of steel at each corner
                prism('metal','#b8bcc4',[(x-.35,z-1.3),(x+.35,z-1.3),(x+.5,z-.7),(x,z-.45),(x-.5,z-.7)],Y-1.9,Y);blob('metal','#c8ccd4',x,Y-2,z-.95,.36,1,r,8);prism('gold','#e8b040',[(x-.12,z-1.0),(x+.12,z-1.0),(x,z-1.3)],Y-2.5,Y-2.1)
    else:facade(a,b,z,zb,Y,r,wall,col,tr_,lit,3.1,False);cornice(a,b,Y-.02,z-.1,tr_,r)
    if n==0:
        fire_escape(a+2.2,z,zb,Y);fire_escape(b-7,z,zb,Y)
    box('tar','#4c4a54',a,b,Y+.05,9,z-.3,z)
    if n==5: # the observation deck
        for i in range(int(w/1.2)):
            for j in range(9):face('conc','#8f8470' if (i+j)%2 else '#6a6258',[(a+i*1.2,-4.5+j*1.5,z+.013),(a+i*1.2+1.2,-4.5+j*1.5,z+.013),(a+i*1.2+1.2,-3+j*1.5,z+.013),(a+i*1.2,-3+j*1.5,z+.013)])
        box('conc',col,a,b,8.6,9,z,z+1);x=a
        while x<b:box('metal','#6a6e78',x,x+.08,8.7,8.8,z+1,z+3);tube('metal','#6a6e78',(x+.04,8.75,z+3),(x+.04,8.2,z+3.4),.04);x+=1.5
        for q in(1.5,2,2.5,3):tube('metal','#6a6e78',(a,8.75,z+q),(b,8.75,z+q),.03,4)
        for i in range(int(w/9)):X=a+3+i*9;cyl('metal','#4a4e56',X,7.4,z,z+1.2,.12);blob('car','#8fa4b0',X,7.3,z+1.55,.38,.9,r,8);bulbs(X+3,X+4,z+2.6,7.6)
    else:roofstuff(a,b,z,r,tr_,9,wall,col)
    if n==2: # midtown: every wall is selling something
        T=[('WAKE UP|CAFE','#ff5a6a','#1a1024'),('CHALK|COLA','#5fe6ff','#101a34'),('DREAM|HOTEL','#ffd45c','#2a1024'),('OPEN|LATE','#8dffcf','#0c1a24')];x=a+1.2;i=0
        while x+6.4<b:t=T[i%4];sign(x,x+6.6,z-9.8-(i%2)*2.2,z-3.8-(i%2)*2.2,Y-.4,*t,r);x+=8.2;i+=1
        x=a+3
        for t in(('SLEEP|LATER','#ff9ac0','#1a1034'),('TWO|TAILS','#ffb45c','#101a34'),('NOODLES|24 HOURS','#8ff6ff','#24101e')):
            if x+9>b:break
            for o in(1,4.2,7.4):cyl('metal','#3a3e48',x+o,7.6,z,z+7,.09);tube('metal','#3a3e48',(x+o,7.6,z+5),(x+o,8.8,z),.06)
            sign(x,x+8.4,z+2.6,z+7.8,7.4,*t,r);bulbs(x+.2,x+8.3,z+7.95,7.2);x+=11
def block(p):      # tenements along the first street, tall enough to hide the sky
    r=random.Random(int(p['x'])+5);a=p['x']/K+.03;b=(p['x']+p['l'])/K-.03;z=gz(a+1);n=p['n'];wall,col,tr_,lit=STY[n];zt=z+p['h']/(K*c_);facade(a,b,zt,z+.15,6.5,r,wall,['#8e4030','#b9a88c','#6a4a44'][n%3],tr_,.45);cornice(a,b,6.48,zt-.1,tr_,r)
    if n==0:fire_escape(a+(b-a)/2-1.7,zt,z+3,6.5)
    box('tar','#4c4a54',a,b,6.5,15,zt-.3,zt+.05)
    for x in(a+1.5,b-1.8):cyl('metal','#33363e',x,4.5,z,z+.95,.05);box('metal','#5a6068',x-.12,x+.12,4.4,4.6,z+.95,z+1.35)
    x=(a+b)/2;cyl('trim','#c8362c',x+3,4.6,z+.15,z+.8,.16);blob('trim','#c8362c',x+3,4.6,z+.85,.17,.8,r,6);tree(x-3,4.75,z+.15,4.2,int(p['x'])+9)
def subway(p):
    x=p['x']/K;z=gz(x+.2);box('plain','#0c0c14',x,x+4.6,4.7,6.1,z+.16,z+.17);[box('conc','#8a8a90',x+.3+i*.45,x+.75+i*.45,4.75,6.05,z+.14-i*.02,z+.18-i*.01) for i in range(3)]
    for q in(4.62,6.15):[tube('car','#1f5a44',(x+i*.42,q,z+.15),(x+i*.42,q,z+1.2),.03,4) for i in range(12)];tube('car','#1f5a44',(x,q,z+1.2),(x+4.62,q,z+1.2),.05)
    for q in(4.62,6.15):cyl('car','#1f5a44',x,q,z+.1,z+2.7,.07);blob('hot','#58ffa0',x,q,z+2.9,.22,1,random,7)
    box('plain','#0c0c14',x+.8,x+4,6.1,6.2,z+1.25,z+1.95);text('SUBWAY',x+2.4,6.05,z+1.4,.6,'white')
def crane(p):
    x=p['x']/K;z0=-p['y']/(K*c_);top=-p['top']/(K*c_)-2;y=5.5
    for i in range(int((top-z0+40)/2)):
        z=z0-40+i*2
        for ax,ay in((-.7,-.7),(.7,-.7),(.7,.7),(-.7,.7)):tube('car','#e8b020',(x+ax,y+ay,z),(x+ax,y+ay,z+2),.07,4)
        s=1 if i%2 else -1;tube('car','#e8b020',(x-.7*s,y-.7,z),(x+.7*s,y-.7,z+2),.045,4);tube('car','#e8b020',(x-.7,y-.7,z),(x+.7,y-.7,z),.045,4)
    box('car','#e8b020',x-.9,x+.9,y-.9,y+.9,top,top+2);box('glass','#ffd890',x-.7,x+.3,y-.95,y-.9,top+.5,top+1.6)
    for i in range(26):
        q=x+i*1.4;t=(1-i/30);tube('car','#e8b020',(q,y,top+2),(q+1.4,y,top+2),.08,4);tube('car','#e8b020',(q,y,top+2+1.5*t),(q+1.4,y,top+2+1.5*(1-(i+1)/30)),.06,4);tube('car','#e8b020',(q,y,top+2),(q+.7,y,top+2+1.5*t),.04,4);tube('car','#e8b020',(q+.7,y,top+2+1.5*t),(q+1.4,y,top+2),.04,4)
    for i in range(8):tube('car','#e8b020',(x-i*1.2,y,top+2),(x-i*1.2-1.2,y,top+2),.1,4)
    box('conc','#6a6a70',x-10,x-7,y-.6,y+.6,top+.4,top+2);tube('plain','#15151a',(x,y,top+7),(x+30,y,top+2.6),.03);tube('plain','#15151a',(x,y,top+7),(x-9,y,top+2),.03);tube('car','#e8b020',(x,y,top+2),(x,y,top+7),.12);blob('hot','#ff3030',x,y,top+7.1,.16,1,random,5);blob('hot','#ff3030',x+36,y,top+2.4,.14,1,random,5)
def spire(p):      # everything narrows, everything shines, and there is one light left at the top
    x=p['x']/K;z0=-p['y']/(K*c_);r=random.Random(3);y=3.2;C='#c8b48c';T='#efe0b8'
    def tier(w,h,z,rib):
        box('conc',C,x-w,x+w,y-w*.8,y+w*.8,z,z+h);m=max(3,int(w*2/1.1))
        for j in range(m):
            u=x-w+(j+.5)*2*w/m
            for l in range(int(h/2.2)):
                on=r.random()<.72;face('lit' if on else 'glass','#ffc468' if on else '#26324a',[(u-.28,y-w*.8-.02,z+l*2.2+.4),(u+.28,y-w*.8-.02,z+l*2.2+.4),(u+.28,y-w*.8-.02,z+l*2.2+1.9),(u-.28,y-w*.8-.02,z+l*2.2+1.9)])
        for j in range(m+1):u=x-w+j*2*w/m;box('trim',T,u-.13,u+.13,y-w*.8-.22,y-w*.8,z,z+h+.3);prism('gold','#e8b040',[(u-.13,z+h+.3),(u+.13,z+h+.3),(u,z+h+.85)],y-w*.8-.22,y-w*.8)
        box('gold','#e8b040',x-w-.1,x+w+.1,y-w*.8-.26,y+w*.8,z+h-.12,z+h+.04)
    z=z0
    for w,h in((7.6,7),(6,8),(4.7,8.4),(3.6,7.4)):tier(w,h,z,1);z+=h
    for k in range(5): # the crown: arches inside arches, triangle windows
        R_=3.4-k*.56;q=None;zc=z+k*2.1
        for i in range(17):
            a=i/16*pi;pt=(x+cos(a)*R_,y-3+k*.45,zc+sin(a)*R_*1.15)
            if q:tube('metal','#d8dce4',q,pt,.17,6)
            q=pt
        F=[(x+cos(i/16*pi)*R_,y-2.95+k*.45,zc+sin(i/16*pi)*R_*1.15) for i in range(17)];face('metal','#a8b0c0',F)
        for i in range(1,6):
            a=i/6*pi;e=R_*.76;u,v=x+cos(a)*e,zc+sin(a)*e*1.15;face('hot','#ffd890',[(u-.16,y-3.0+k*.45,v-.14),(u+.16,y-3.0+k*.45,v-.14),(u,y-3.0+k*.45,v+.24)])
    z+=11.4;cyl('metal','#d8dce4',x,y-1,z-1.4,z+4,.55,.3,10);cyl('metal','#e8ecf4',x,y-1,z+4,z+11.5,.3,.05,8);[cyl('gold','#e8b040',x,y-1,z+q,z+q+.16,.5-q*.05,.5-q*.05,10) for q in(0,1.4,2.8,4)];blob('hot','#fff0c0',x,y-1,z+11.6,.2,1,r,6)
def girder(p):
    pass
def tank2(p):pass
EXTRA.update(block=block,subway=subway,crane=crane,spire=spire,girder=girder)
mat('neon',.5,emit=1.5);mat('gold',.3,.85,noise=(.1,2));MATS['lit'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=1.5
def lights():
    import mathutils
    def sun(v,e,col,ang):l=bpy.data.lights.new('s','SUN');l.energy=e;l.angle=radians(ang);l.color=col;o=bpy.data.objects.new('s',l);o.rotation_euler=mathutils.Vector(v).to_track_quat('Z','Y').to_euler();sc.collection.objects.link(o)
    sun((-.86,-.46,.2),3.4,(1,.46,.24),2);sun((.5,-.7,.6),.5,(.45,.55,1),30)
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N=w.node_tree.nodes;N['Background'].inputs[0].default_value=(.24,.26,.62,1);N['Background'].inputs[1].default_value=.75
