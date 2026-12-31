# Rio de Janeiro, run inside city.py when the level says so. Noon: wave mosaic, painted houses, white arches, wet forest, bare granite.
mat('granite',.8,noise=(.55,.35),bump=.5);mat('mosaic',.75,noise=(.12,3));mat('sand',.95,noise=(.16,1.4),bump=.3);mat('water',.12,noise=(.25,1.2),spec=1,emit=.35);mat('stucco',.85,noise=(.16,1.1));mat('hollow',.9,noise=(.2,1.1),mortar=(.55,.36,.03,'z'));mat('sail',.45,noise=(.05,2),emit=.12);mat('earth',1,noise=(.5,.9),bump=.8);mat('grass',.9,noise=(.5,1.2),bump=.6);mat('neon',.5,emit=1.2);mat('gold',.3,.85,noise=(.1,2))
HOT=['#f2b632','#e8603c','#3fa7a0','#d84a7a','#5f8fd0','#f0e2c4','#7fbf6a','#e88aa8','#c8503c','#4fb8d8','#f5d76a','#9a6ab8'];LEAF=['#2f6b34','#3f8038','#5a9a3c','#24552e','#7ab048'];BLOOM=['#ff5a8c','#ffb030','#ff7040','#e84ab0','#fff0d0']
ZONES=sorted([(p['x'],p['z']) for p in D['props'] if p['k']=='zone'])
def zone(x):
    z='calcada'
    for a,n in ZONES:
        if a<=x+4:z=n
    return z
def GROUND(x0,x1):
    cut=[x0]+[a for a,_ in ZONES if x0<a<x1]+[x1]
    for a,b in zip(cut,cut[1:]):{'calcada':calcada,'rock':rock,'arch':viaduct,'jungle':forest}[zone(a)](a,b)
def calcada(x0,x1):
    a,b=x0/K,x1/K;z=gz(a+.5);w=lambda x:.95*sin(x*.72)
    strip('mosaic','#f4efe2',x0,x1,-4.6,.1,2,.1);face('mosaic','#f4efe2',[(a,-4.62,z-40),(b,-4.62,z-40),(b,-4.62,z+.1),(a,-4.62,z+.1)])
    x=a
    while x<b-.01:                      # black stone, white stone, one long wave
        n=min(b,x+.2)
        for k in range(-1,3):
            lo=-4.6+k*2.7;f=lambda q,o:max(-4.6,min(2,lo+w(q)+o))
            if f(x,1.35)>f(x,0):face('plain','#23242c',[(x,f(x,0),z+.112),(n,f(n,0),z+.112),(n,f(n,1.35),z+.112),(x,f(x,1.35),z+.112)])
        for k in range(12):
            t=z-1.3-k*2.5;g=lambda q,o:min(z-.25,t+w(q+2.1)*.8+o);face('plain','#23242c',[(x,-4.64,g(x,0)),(n,-4.64,g(n,0)),(n,-4.64,g(n,1.2)),(x,-4.64,g(x,1.2))])
        x=n
    box('trim','#e8dfcc',a,b,-4.8,-4.6,z-.22,z+.14);box('trim','#d8cfbc',a,b,2,2.3,z,z+.3);strip('sand','#e2bd78',x0,x1,2.3,.02,26,-.6)
import mathutils as _mu
_N=lambda x,y,z=0:_mu.noise.noise((x,y,z))
def mix3(a,b,t):t=max(0,min(1,t));return tuple(a[i]+(b[i]-a[i])*t for i in range(3))+(1,)
def skin3(m,P,C,flip=False):
    """a grid of points with a colour at each, blended across: stone has no pixels in it"""
    n,k=len(P),len(P[0]);me=bpy.data.meshes.new('skin');me.from_pydata([q for r in P for q in r],[],[(i*k+j+1,(i+1)*k+j+1,(i+1)*k+j,i*k+j) for i in range(n-1) for j in range(k-1)]);A=me.color_attributes.new('Col','FLOAT_COLOR','POINT');A.data.foreach_set('color',[v for r in C for c in r for v in c]);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.materials.append(MATS[m]);sc.collection.objects.link(bpy.data.objects.new('skin',me))
def rough(x0,x1,col,m,seed,top=.05):
    """a cut face of the hill, weathered: it bulges, it cracks, and the rain has left long stains"""
    C=[lin(c) for c in col];st=.2;n=int((x1-x0)/K/st)+1;a=x0/K;w=(x1-x0)/K/n;H=130 if m=='granite' else 105;PP=[];CC=[]
    for i in range(n+1):
        X=a+i*w;z0=gz(min(max(X,x0/K+.02),x1/K-.02))+.08;r=[];c_l=[]
        for k in range(H):
            z=k*st*1.25;q=min(1,z*.9);cr=max(0,1-abs(_N(X*.07+.3*_N(X*.6,z*.5,8),z*.42,1))*11)*max(0,min(1,_N(X*.12,z*.2,12)*4+.2));r.append((X,-4.75-(1.5*abs(_N(X*.2,z*.13,seed%7))+.45*abs(_N(X*.55,z*.4,3))+.16*_N(X*2.2,z*1.7,6)-.3*cr)*q,z0-z))
            v=.5+.75*_N(X*.15,z*.1,9)+.35*_N(X*.9,z*.7,4);c=mix3(C[0],C[2],v);c=mix3(c,C[3],max(0,_N(X*1.3,z*.04,5)*2.6-.15));c=mix3(c,C[1],cr*.75)
            if m=='earth':c=mix3(c,C[2],max(0,sin(z*1.6+4*_N(X*.2,1))-.7)*2)
            c_l.append(c)
        PP.append(r);CC.append(c_l)
    skin3(m,PP,CC)
def rock(x0,x1):
    r=random.Random(int(x0));rough(x0,x1,['#8a7a68','#3c3a3c','#b3a088','#4c4744'],'granite',int(x0));strip('granite','#a89c8c',x0,x1,-5,.04,3,.1);strip('granite','#94897c',x0,x1,3,.1,14,.9)
    for i in range(int((x1-x0)/46)):
        x=(x0+20+i*46+r.random()*20)/K;y=3.4+r.random()*8;z=gz(x);q=r.random()
        if q<.45:blob('leaf',LEAF[i%5],x,y,z+.3,.7,.6,r,6);leaves(r,x,y,z+.35,1.3,.7,260,LEAF,.2)
        elif q<.7:blob('granite','#8d8378',x,y,z+.2,.5+r.random()*.9,.55,r,6)
        else:
            for j in range(9):t=j/9*pi;tube('leaf','#6f9a5a',(x,y,z),(x+cos(t)*1.1,y,z+sin(t)*1.2+.1),.07,4)
    for i in range(int((x1-x0)/70)):x=(x0+30+i*70+r.random()*30)/K;leaves(r,x,-5.1,gz(x)-.1,1.3,.55,230,LEAF,.2)
def forest(x0,x1):
    r=random.Random(int(x0)+1);rough(x0,x1,['#6a4a34','#5a3e2e','#7a573a','#4c3a30'],'earth',int(x0));strip('earth','#8a6444',x0,x1,-5,.05,2.4,.06);strip('grass','#4a7a38',x0,x1,2.4,.06,14,.4)
    for i in range(int((x1-x0)/26)):
        x=(x0+8+i*26+r.random()*16)/K;z=gz(x);leaves(r,x,-5.0,z-.15,.8,.35,70,LEAF,.17)
        if r.random()<.55:
            L=1.5+r.random()*6;q=None
            for j in range(7):
                p=(x+sin(j*1.3+x)*.18,-5.15,z-.2-L*j/6)
                if q:tube('leaf','#3f6a34',q,p,.05,4)
                if j:leaves(r,p[0],p[1],p[2],.22,.16,8,LEAF,.13)
                q=p
        if r.random()<.3:[blob('trim',r.choice(BLOOM),x+(r.random()-.5),-5.3,z-.2-r.random()*.5,.12,1,r,4) for _ in range(4)]
def viaduct(x0,x1):
    a,b=x0/K,x1/K;z=gz(a+.5);Y0,Y1=-4.6,.6;W='#f3ede0';S=4.7;n=max(1,round((b-a)/S));S=(b-a)/n
    box('stucco',W,a,b,Y0,Y1,z-1.7,z-.02);box('trim','#fffaf0',a,b,Y0-.2,Y1+.2,z-.35,z+.05);strip('conc','#b8ad9c',x0,x1,Y0+.1,.07,Y1,.07)
    for y in(-2.2,-1.1):strip('metal','#8a8e96',x0,x1,y-.05,.1,y+.05,.1)
    for i in range(n):
        u=a+i*S;c=u+S/2;R_=S/2-.75
        for t0,h in((z-1.7,7.4),(z-10.4,26)):
            P=[(c+cos(k/12*pi)*R_,t0-R_-.3+sin(k/12*pi)*R_) for k in range(13)]
            box('stucco',W,u-.001,u+.75,Y0,Y1,t0-h,t0);box('stucco',W,u+S-.75,u+S,Y0,Y1,t0-h,t0)
            for k in range(12):p,q=P[k],P[k+1];prism('stucco',W,[(p[0],p[1]),(p[0],t0),(q[0],t0),(q[0],q[1])],Y0,Y1)
        box('trim','#fffaf0',u,u+S,Y0-.12,Y1,z-10.4,z-9.1)
    for i in range(int((b-a)/9)):
        x=a+4+i*9;cyl('car','#26443c',x,.3,z,z+3.6,.07);tube('car','#26443c',(x,.3,z+3.6),(x,-1.7,z+3.7),.05)
    tube('plain','#22252c',(a,-1.7,z+3.65),(b,-1.7,z+3.65),.025)
def bld(p):         # not one building: thirty, each on somebody else's roof
    r=random.Random(int(p['x'])+p['n']*7);a=p['x']/K+.02;b=(p['x']+p['l'])/K-.02;zt=gz(a+1);z=zt;l=0
    while z>zt-37:
        h=2.9+r.random()*.5;x=a
        while x<b-.1:
            w=3+r.random()*2.6
            if b-x-w<2.4:w=b-x
            c=r.choice(HOT);m='hollow' if r.random()<.22 else 'stucco';c='#b8653f' if m=='hollow' else c;o=-4.6-(r.random()*.55 if l else 0);box(m,c,x,x+w-.02,o,5,z-h,z);box('trim','#efe6d2',x-.03,x+w+.01,o-.1,o+.2,z-.16,z+.02)
            q=r.random();X=x+w*.3;T=r.choice(['#ffffff','#2f6f8f','#f5d76a','#7a2a3a'])
            def win(X,Z,W_=.95,H_=1.15):
                on=r.random()<.12;box('trim',T,X-W_/2-.1,X+W_/2+.1,o-.08,o,Z-.1,Z+H_+.1);face('lit' if on else 'glass','#ffd48a' if on else '#1c2c3a',[(X-W_/2,o-.09,Z),(X+W_/2,o-.09,Z),(X+W_/2,o-.09,Z+H_),(X-W_/2,o-.09,Z+H_)]);box('trim',T,X-.04,X+.04,o-.11,o-.08,Z,Z+H_)
            if q<.6:win(x+w*.28,z-h+1);win(x+w*.72,z-h+1)
            elif q<.85:
                box('plain',T if T!='#ffffff' else '#3a6a5a',x+w*.62,x+w*.62+.85,o-.06,o,z-h+.08,z-h+2);win(x+w*.27,z-h+1)
                box('conc','#cfc6b6',x+w*.45,x+w-.1,o-1,o,z-h-.05,z-h+.08)
                for j in range(7):tube('metal','#2a3a44',(x+w*.45+j*(w*.55-.1)/6,o-.95,z-h+.08),(x+w*.45+j*(w*.55-.1)/6,o-.95,z-h+.95),.025,4)
                tube('metal','#2a3a44',(x+w*.45,o-.95,z-h+.95),(x+w-.1,o-.95,z-h+.95),.035,4)
            else:
                win(x+w*.5,z-h+.9,1.5,1.3)
            if r.random()<.2:X=x+w*.85;prism('trim','#e8e8e4',[(X+cos(i/10*2*pi)*.38,z-.9+sin(i/10*2*pi)*.38) for i in range(10)],o-.35,o-.27);tube('metal','#6a6e76',(X,o,z-.9),(X,o-.5,z-.9),.04)
            if r.random()<.22 and l:
                Z=z-.55;tube('plain','#efe8d8',(x,o-.5,Z),(x+w,o-.5,Z-.1),.02,4)
                for j in range(int(w/.62)):u=x+.15+j*.62;H_=.5+r.random()*.35;face('trim',r.choice(HOT+['#ffffff']),[(u,o-.5,Z-.06-H_),(u+.46,o-.5,Z-.06-H_),(u+.46,o-.5,Z-.03),(u,o-.5,Z-.03)])
            if r.random()<.15:leaves(r,x+w*.5,o-.3,z-.1,.7,.3,60,LEAF,.13)
            x+=w
        z-=h;l+=1
    strip('conc','#c2b5a0',p['x'],p['x']+p['l'],-4.55,.03,9,.03);box('stucco',r.choice(HOT),a,b,9,9.3,zt,zt+1.05);box('trim','#f4ecd8',a,b,8.9,9.4,zt+1.05,zt+1.2)
    x=a+1.8;k=r.randrange(5)
    while x<b-3:
        y=4+r.random()*3;q=k%5
        if q==0:cyl('car','#3f7fd0',x,y,zt+.5,zt+2,.85,.95,14);cyl('car','#2f68b4',x,y,zt+2,zt+2.3,1,.55,14);[box('conc','#a89c8a',x+o-.15,x+o+.15,y-.5,y+.5,zt,zt+.5) for o in(-.5,.5)]
        elif q==1:
            for j in(0,3):cyl('timber','#7a6248',x+j,y,zt,zt+2.3,.06)
            tube('plain','#efe8d8',(x,y,zt+2.25),(x+3,y,zt+2.2),.02,4);[face('trim',r.choice(HOT+['#ffffff']),[(x+.15+j*.7,y,zt+1.2),(x+.7+j*.7,y,zt+1.25),(x+.7+j*.7,y,zt+2.2),(x+.15+j*.7,y,zt+2.2)]) for j in range(4)]
        elif q==2:box('hollow','#b8653f',x,x+2.6,y,y+2,zt,zt+2.1);box('metal','#b0b4ba',x-.2,x+2.8,y-.3,y+2.2,zt+2.1,zt+2.22);box('plain','#2f7f8f',x+.4,x+1.2,y-.05,y,zt,zt+1.8)
        elif q==3:
            for j in(0,3.4):cyl('timber','#8a6a4c',x+j,y,zt,zt+2.6,.08)
            for j in range(4):u=x+j*.85;face('sail',['#f5d76a','#ffffff'][j%2],[(u,y-1,zt+2.3),(u+.85,y-1,zt+2.3),(u+.85,y+1.2,zt+2.7),(u,y+1.2,zt+2.7)])
            box('car','#e8603c',x+.6,x+2.6,y-.4,y+.3,zt+.55,zt+.65);[cyl('car','#ffffff',x+u,y-.7,zt,zt+.5,.22,.22,8) for u in(1,2.2)]
        else:prism('trim','#e8e8e4',[(x+cos(i/12*2*pi)*.8,zt+1.7+sin(i/12*2*pi)*.8) for i in range(12)],y-.1,y);cyl('metal','#6a6e76',x,y+.3,zt,zt+1.6,.07);tube('metal','#6a6e76',(x,y,zt+1.7),(x+.1,y-.8,zt+1.75),.04)
        k+=1+r.randrange(2);x+=4+r.random()*1.6
def cliff(p):pass
def parasol(x,y,z,c,r_=1.5):
    cyl('trim','#f4efe4',x,y,z,z+2.5,.05)
    for i in range(10):t,u=i/10*2*pi,(i+1)/10*2*pi;face('sail',c if i%2 else '#fffaf0',[(x+cos(t)*r_,y+sin(t)*r_,z+2.05),(x+cos(u)*r_,y+sin(u)*r_,z+2.05),(x,y,z+2.75)])
def palm(x,y,z,h,seed):
    r=random.Random(seed);lean=(r.random()-.5)*1.4;q=None
    for i in range(11):
        t=i/10;p=(x+lean*t*t,y,z+h*t)
        if q:tube('timber','#8a7050',q,p,.2-.07*t,7)
        q=p
    [blob('timber','#6a4a30',q[0]+cos(i*2.1)*.25,q[1]+sin(i*2.1)*.25,q[2]-.2,.2,1,r,5) for i in range(3)]
    for i in range(15):
        a=i/15*2*pi+r.random()*.3;L=2.6+r.random()*.8;o=q;c=r.choice(LEAF[:3]+['#6fa53c'])
        for j in range(1,7):
            t=j/6;n=(q[0]+cos(a)*L*t,q[1]+sin(a)*L*.7*t,q[2]+1.0*sin(t*2.2)-1.9*t*t);tube('leaf','#6f8a3c',o,n,.035,3)
            for s in(-1,1):d=.75*(1.15-t);face('leaf',c,[o,n,(n[0]-sin(a)*d*s*.8+.1,n[1]+cos(a)*d*s,n[2]-.5*d-.1)])
            o=n
def bigtree(x,y,z,h,seed):
    r=random.Random(seed);q=(x,y,z);b=(x+(r.random()-.5)*2,y,z+h*.72);cyl('timber','#6a5442',x,y,z-.2,z+.8,.8,.42,8);tube('timber','#6a5442',(x,y,z+.6),b,.38,8)
    for i in range(6):
        a=i/6*2*pi+r.random();e=(b[0]+cos(a)*h*.3,b[1]+sin(a)*1.6,z+h*(.8+r.random()*.16));tube('timber','#5f4c3c',b,e,.16,5);blob('leaf',r.choice(LEAF),e[0],e[1],e[2]+.2,h*.13,.55,r,8);leaves(r,e[0],e[1],e[2]+.2,h*.165,h*.085,620,LEAF,.24)
    for i in range(3):
        X=b[0]+(r.random()-.5)*h*.5;Z=z+h*.8;o=(X,y-1.2,Z)
        for j in range(1,8):n=(X+sin(j*.9+i)*.2,y-1.2,Z-h*.08*j);tube('leaf','#4f7a3a',o,n,.05,4);o=n
def fern(x,y,z,r,s=1.6):
    for i in range(11):
        a=i/11*pi+.1;o=(x,y,z);c=r.choice(LEAF)
        for j in range(1,5):t=j/4;n=(x+cos(a)*s*t,y-(.4 if i%2 else -.3)*t,z+sin(a)*s*t*1.1-.7*s*t*t);w=.26*s*(1.1-t);face('leaf',c,[(o[0],o[1],o[2]+w*.5),(n[0],n[1],n[2]+w*.3),(n[0],n[1],n[2]-w*.3),(o[0],o[1],o[2]-w*.5)]);o=n
def P_beach(p):
    x0,l=p['x']/K,p['l']/K;r=random.Random(5);z=gz(x0+1)
    for i in range(int(l/6)):palm(x0+3+i*6+r.random()*2,2.9+(i%2)*.9,z+.1,6.4+r.random()*2.2,i)
    for i in range(int(l/3.4)):
        x=x0+2+i*3.4+r.random();y=8+(i*5%3)*3.4;parasol(x,y,z-.3,r.choice(HOT),1.35);box('sail',r.choice(HOT),x-1.6,x-.2,y-.8,y-.3,z-.2,z);prism('sail',r.choice(HOT),[(x+.3,z-.2),(x+1.3,z-.2),(x+1.8,z+.7),(x+1.6,z+.75),(x+1.15,z)],y-.9,y-.3)
    x=x0+l*.62
    for o in(0,5):cyl('metal','#e8e8e0',x+o,6,z-.3,z+2.3,.07)
    for j in range(5):tube('plain','#ffffff',(x,6,z+1.2+j*.25),(x+5,6,z+1.2+j*.25),.02,4)
    for i in range(4):X=x0+l*.3+i*.8;c=HOT[i*2];prism('car',c,[(X-.28,z-.2),(X-.34,z+1.4),(X,z+2.6),(X+.34,z+1.4),(X+.28,z-.2)],5,5.15)
def P_kiosk(p):
    x,z=p['x']/K,gz(p['x']/K+.2)+.05;y=5;cyl('wood','#a07850',x,y,z,z+1.2,2,2,14);cyl('trim','#f4efe4',x,y,z+1.2,z+1.32,2.2,2.2,14);[cyl('timber','#7a5a3c',x+cos(i*pi/3)*1.8,y+sin(i*pi/3)*1.8,z+1.2,z+3,.08) for i in range(6)];r=random.Random(3)
    cyl('sand','#c09a5c',x,y,z+2.9,z+4.5,3.1,.1,16);[blob('leaf','#4f8a3c',x-1+i*.6,y-1.8,z+1.6,.26,1,r,6) for i in range(5)];[blob('car',HOT[i],x-1.2+i*.5,y+.3,z+2.75,.16,1.2,r,5) for i in range(6)];parasol(x+4.4,y,z,'#f2b632');text('COCO',x,y-2.12,z+.35,.8,'white')
def P_jungle(p):
    x0,l=p['x']/K,p['l']/K;r=random.Random(int(p['x']))
    for q in range(int(l/1.5)):              # the forest closes behind him
        x=x0+.7+q*1.5+r.random()*.6;x=min(x,x0+l-.9);z=gz(min(x,x0+l-.3));h=2.2+r.random()*3.2
        for j in range(3):blob('leaf',r.choice(['#1c4a2a','#245a30','#2f6b34']),x+(r.random()-.5),12.5+j*.4,z+h*j/2.4+.4,1.3,.9,r,6);leaves(r,x,12,z+h*j/2.4+.4,1.5,1.2,110,LEAF[:4],.26)
    for i in range(int(l/5)):x=x0+1.5+i*5+r.random()*2;bigtree(x,9+(i%3)*1.5,gz(min(x,x0+l-.3)),10+r.random()*4,int(x*9)) if i%3<2 else palm(x,6,gz(x),8+r.random()*2,i)
    for i in range(int(l/1.7)):x=x0+.6+i*1.7+r.random();fern(x,3+r.random()*3,gz(min(x,x0+l-.3)),r,1.2+r.random()*1.3)
    for i in range(int(l/3)):x=x0+1+i*3+r.random()*2;[blob('trim',BLOOM[i%5],x+(r.random()-.5)*1.4,2.8+r.random(),gz(min(x,x0+l-.3))+.4+r.random()*1.1,.15,1,r,5) for _ in range(6)]
def P_fall(p):
    x=p['x']/K;h=p['h']/(K*c_);zt=gz(x+1);zb=zt-h;r=random.Random(int(p['x']));face('water','#9fd6e6',[(x+1.1,-6.5,zb-6),(x+9,-6.5,zb-6),(x+9,-6.3,zt+.1),(x+1.1,-6.3,zt+.1)])
    for i in range(46):
        X=x+1.2+i*.17+r.random()*.1;w=.1+r.random()*.17;z=zt+.15-r.random()*.4;o=-6.6-r.random()*.35
        while z>zb-6:
            L=.8+r.random()*3.4;face('water',r.choice(['#e8fbff','#bfeaf4','#8fd2e6','#ffffff','#a8e0ee']),[(X-w,o,z-L),(X+w,o,z-L),(X+w*.8,o,z),(X-w*.8,o,z)]);z-=L*(.8+r.random()*.3)
    strip('water','#7fd0e0',p['x']+22,p['x']+182,-6.5,.1,9,.35)
    for i in range(34):blob('water','#ffffff',x+.6+r.random()*9,-7.1-r.random()*.6,zb-.1+r.random()**2*1.5,.3+r.random()*.45,.8,r,6)
    for s in(.4,9.6):
        for j in range(int(h/1.3)):leaves(r,x+s+(r.random()-.5),-6.6,zb+j*1.3,.7,.6,45,LEAF,.17)
def P_ramp(p):
    x=p['x']/K;z=gz(x+1);[box('timber','#a8865c' if i%2 else '#94734c',x+i*.4,x+i*.4+.38,2.6,6.4,z+.1,z+.25) for i in range(24)];wing(x-6,5.5,z+1.6,HOT[1],HOT[10],.6);wing(x+3,8.5,z+1.8,HOT[9],'#ffffff',.6)
    cyl('metal','#e8e8e4',x+10.5,3.4,z,z+4.6,.06);[cyl_x('sail','#ff7030' if i%2 else '#ffffff',x+10.5+i*.45,3.4,z+4.3-i*.05,.45,.36-i*.045) for i in range(5)]
def cyl_x(m,c,x,y,z,l,r):
    for i in range(8):a,b=i/8*2*pi,(i+1)/8*2*pi;face(m,c,[(x,y+cos(a)*r,z+sin(a)*r),(x+l,y+cos(a)*r*.9,z+sin(a)*r*.9),(x+l,y+cos(b)*r*.9,z+sin(b)*r*.9),(x,y+cos(b)*r,z+sin(b)*r)])
def wing(x,y,z,c1,c2,s=1):
    n=12;L=6.6*s
    for i in range(n):
        u,v=-1+2*i/n,-1+2*(i+1)/n;f=lambda q:(x+q*L,z+1.0*s-abs(q)**1.6*.75*s);A,B=f(u),f(v);d=lambda q:2.9*s*(1-abs(q)*.72);c=[c1,c2,c1,'#ffffff'][min(3,int(abs(u+v)/2*4))]
        face('sail',c,[(A[0],y-.6,A[1]),(B[0],y-.6,B[1]),(B[0],y-.6+d(v),B[1]+.55*s),(A[0],y-.6+d(u),A[1]+.55*s)]);tube('metal','#3a3e48',(A[0],y-.62,A[1]),(B[0],y-.62,B[1]),.06*s+.02,5)
    for q in(-.45,0,.45):tube('metal','#3a3e48',(x+q*L,y,z+.9*s),(x,y,z-1.9*s),.03,4)
    tube('metal','#3a3e48',(x-.8*s,y-.3,z-1.9*s),(x+.8*s,y-.3,z-1.9*s),.06,5)
def P_station(p):
    x=p['x']/K;z=gz(x+1);Y=5;box('stucco','#f6f2e6',x,x+13,Y,Y+5,z,z+4.4);box('glass','#2f5a72',x+.6,x+9,Y-.06,Y,z+1,z+3.4);[box('trim','#ffffff',x+.6+i*1.4,x+.72+i*1.4,Y-.1,Y,z+1,z+3.4) for i in range(7)];box('car','#e8603c',x-.6,x+13.6,Y-.9,Y+5.2,z+4.4,z+4.9);text('PAO DE ACUCAR',x+5,Y-.95,z+5.15,1.15,'yell')
    for i in range(4):X=x+9.8+i*1.1;cyl('metal','#e8e8e4',X,Y-1.4,z,z+6.4,.05);face('sail',HOT[i*3%12],[(X,Y-1.4,z+5.3),(X+.95,Y-1.4,z+5.4),(X+.9,Y-1.4,z+6.3),(X,Y-1.4,z+6.3)])
    disc('metal','#3a3e48',x-1.5,Y-1.2,z+3.2,1.3,.3,18);disc('car','#e8603c',x-1.5,Y-1.3,z+3.2,.4,.2);tube('metal','#5a606a',(x-1.5,Y,z),(x-1.5,Y,z+3.2),.3)
def P_wire(p):
    A=[(p['x']/K,p['zq']-3.5),(p['xg']/K,p['zq']),(p['x1']/K+5,-(p['y1']-60)/(K*c_))]
    for o in(0,.35):
        for a,b in zip(A,A[1:]):
            q=None
            for i in range(21):
                t=i/20;n=(a[0]+(b[0]-a[0])*t,2.2+o,a[1]+(b[1]-a[1])*t-sin(t*pi)*(1.4 if b is A[2] else .4))
                if q:tube('plain','#2a2e38',q,n,.07,5)
                q=n
def P_loaf(p):      # Sugarloaf: one stone, four hundred metres of it
    X0=p['x']/K;zt=gz(X0+1);C=[lin(c) for c in('#8a7a68','#4a4542','#b3a088','#4c4744')];st=.25;W=15
    PP=[];CC=[];n=int(W/st)+1;st=W/(n-1)
    for i in range(n):
        X=X0-W+i*st;r=[];q=[];top=zt-((W-i*st)/W)**2.4*40
        for k in range(150):
            z=k*.25;r.append((X,-4.8-1.0*abs(_N(i*.05,z*.18,2))-.3*_N(i*.2,z*.6),top-z));v=.5+.8*_N(i*.04,z*.1,9);c=mix3(C[0],C[2],v);q.append(mix3(c,C[3],max(0,_N(i*.3,z*.036,5)*2.2-.25)))
        PP.append(r);CC.append(q)
        if i%4==0:q=r[0];leaves(random.Random(i),q[0],q[1],q[2],.8,.4,90,LEAF,.2)
    skin3('granite',PP,CC)
simple('yell','#ffd45c',.5)
def L_laje(s):
    a,b=s['x0']/K,s['x1']/K;y=4;z=zs(s['y'],y);box('conc','#d2c6b2',a,b,y,y+4,z-.35,z);[cyl('conc','#a89c8a',x,y+.5,z-6,z-.3,.18) for x in(a+.4,b-.4)];cyl('car','#3f7fd0',b-1.4,y+2.9,z,z+1.7,.9,1,14);cyl('car','#2f68b4',b-1.4,y+2.9,z+1.7,z+2,1.05,.5,14)
def L_canopy(s):
    a,b=s['x0']/K,s['x1']/K;X=(a+b)/2;y=1.5;z=zs(s['y'],y);r=random.Random(3);w=(b-a)/2;tube('timber','#6a5442',(X+1.6,y+1,z-42),(X,y+.6,z-1.2),.75,9)
    for i in range(7):q=X-w*.9+i*w*.3;blob('leaf',r.choice(LEAF),q,y+.6,z-.95,1.35,.62,r,8);leaves(r,q,y+.2,z-.9,1.9,.8,330,LEAF,.22);tube('timber','#6a5442',(X,y+.6,z-3.6),(q,y+.6,z-1.2),.17,5)
    for i in range(5):fern(a+1+i*(b-a-2)/4,y+1.8,z-.1,r,1.1)
    for i in range(12):blob('trim',BLOOM[i%5],a+.5+r.random()*(b-a-1),y-1.6,z-.6-r.random()*.8,.17,1,r,5)
    for i in range(6):
        q=a+.6+i*(b-a-1.2)/5;o=(q,y-.6,z-1)
        for j in range(1,8):n=(q+sin(j*.8+i)*.25,y-.6,z-1-j*(.6+i%3*.35));tube('leaf','#4f7a3a',o,n,.05,4);leaves(r,n[0],n[1],n[2],.2,.15,6,LEAF,.13);o=n
def L_glider(s):
    a,b=s['x0']/K,s['x1']/K;y=1.4;z=zs(s['y'],y);wing((a+b)/2,y,z-1.05,HOT[0],HOT[3],(b-a)/2/6.6);X=(a+b)/2
def L_gondola(s):
    a,b=s['x0']/K,s['x1']/K;X=(a+b)/2;y=1.6;z=zs(s['y'],y-1.7);w=(b-a)/2;H=5.4
    P=[(X-w,z-1.2),(X-w+.7,z-.25),(X-w+2,z),(X+w-2,z),(X+w-.7,z-.25),(X+w,z-1.2),(X+w-.5,z-H+.9),(X+w-1.7,z-H),(X-w+1.7,z-H),(X-w+.5,z-H+.9)];prism('car','#f2f0ea',P,y-1.7,y+1.7);box('car','#e8603c',X-w+.5,X+w-.5,y-1.76,y+1.76,z-H+.7,z-H+1.5)
    for i in range(6):q=X-w+1+i*(2*w-2)/6;face('glass','#2a5468',[(q,y-1.78,z-3.4),(q+(2*w-2)/6-.14,y-1.78,z-3.4),(q+(2*w-2)/6-.14,y-1.78,z-.9),(q,y-1.78,z-.9)])
    box('trim','#c4c0b4',X-w+2,X+w-2,y-1.6,y+1.6,z-.06,z+.02);text('BONDINHO',X,y-1.8,z-H+.85,.55,'white')
    for o in(-1.2,1.2):tube('metal','#4a505a',(X+o*1.6,y+1.4,z-.2),(X+o*.4,y+1.4,z+4),.13,6)
    box('metal','#4a505a',X-1.6,X+1.6,y+1.2,y+1.6,z+3.9,z+4.3);[disc('metal','#7a808a',X+o,y+1.05,z+4.45,.34,.2) for o in(-1.2,-.4,.4,1.2)]
EXTRA.update(beach=P_beach,kiosk=P_kiosk,jungle=P_jungle,fall=P_fall,ramp=P_ramp,station=P_station,wire=P_wire,**{k:(lambda p:None) for k in('zone','arches','gorge')},loaf=P_loaf);LEDGE.update(laje=L_laje,canopy=L_canopy,glider=L_glider,gondola=L_gondola)
for s in D['surf']:
    if s['k']=='gondola':
        for p in D['props']:
            if p['k']=='wire':p['xg']=(s['x0']+s['x1'])/2;p['x']=p['xg']-900;p['zq']=zs(s['y'],-.1)+4.5
def lights():
    import mathutils
    def sun(v,e,col,ang):l=bpy.data.lights.new('s','SUN');l.energy=e;l.angle=radians(ang);l.color=col;o=bpy.data.objects.new('s',l);o.rotation_euler=mathutils.Vector(v).to_track_quat('Z','Y').to_euler();sc.collection.objects.link(o)
    sun((-.42,-.6,.72),4.3,(1,.90,.70),1.5)
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N=w.node_tree.nodes;N['Background'].inputs[0].default_value=(.42,.68,1,1);N['Background'].inputs[1].default_value=.62
