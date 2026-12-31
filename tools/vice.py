# Vice Coast, run inside city.py when the level says so. Sundown: pastel hotels with every tube lit, a pink beach, grass water, a port full of boxes, one tower.
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'rio.py')).read().split("HOT=[")[0])
simple('yell','#ffd45c',1);simple('npink','#ff2a90',1.9);simple('ncyan','#18d8d8',1.5);simple('nwarm','#ffa838',1.9);simple('cream','#fff0d8',.25)
HOT=['#ff8fa8','#7fd8c8','#ffd08a','#b8a0e0','#ff9a78','#8ac8e8','#f8ecd8','#ffb8c8'];LEAF=['#3a6a3c','#4a8040','#6a9a48','#2c5434','#82a850'];BLOOM=['#ff5a9c','#ffb040','#ff6a50','#d84ab8','#fff0d8'];NEON=['#ff3f9e','#30e8e0','#ffb040','#a070ff','#ff6040']
NAMES=['THE HERON','LA BRISA','PALMETTO','SUNDOWNER','TIDEWATER','ORCHID','NOCTURNE','LIMONADA'];SMALL=['CAFE','BAR','SURF','TACOS','DANCE','CIGARS']
_src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'rio.py')).read()
import mathutils as _mu
_N=lambda x,y,z=0:_mu.noise.noise((x,y,z))
_c=lambda a,b:_src[_src.index('def '+a+'('):_src.index('def '+b+'(')]
exec(_c('parasol','bigtree'));exec(_c('fern','P_beach'))
ZONES=sorted([(p['x'],p['z']) for p in D['props'] if p['k']=='zone'])
def zone(x):
    z='drive'
    for a,n in ZONES:
        if a<=x+4:z=n
    return z
def GROUND(x0,x1):
    cut=[x0]+sorted({a for a,_ in ZONES if x0<a<x1}|{q for p in D['props'] if p['k'] in('boxes','terrace','stage') for q in(p['x'],p['x']+p['l']) if x0<q<x1})+[x1]
    cut=sorted({q for q in cut}|{i*8 for i in range(int(x0//8)+1,int(x1//8)) if zone(i*8)!='drive' and abs(FL[i]-FL[i-1])>20})
    for a,b in zip(cut,cut[1:]):
        if any(p['k'] in('boxes','terrace','stage') and p['x']<=a+4<p['x']+p['l'] for p in D['props']):continue
        {'drive':drive,'beach':sands,'swamp':marsh,'port':quay}[zone(a)](a,b)
def neon(P,c,r=.09):
    for a,b in zip(P,P[1:]):tube('neon',c,a,b,r,6)
def drive(x0,x1):       # coral terrazzo, a sea wall with a wave in it, the avenue behind
    strip('stucco','#f0d8c8',x0,x1,-4.6,-40,-4.6,.1);strip('trim','#fff4e4',x0,x1,-4.78,-.3,-4.78,.16);strip('trim','#fff4e4',x0,x1,-4.78,.16,-4.4,.16);strip('stucco','#7fcfc4',x0,x1,-4.66,-1.35,-4.66,-.75);strip('stucco','#ff9fb0',x0,x1,-4.66,-2.3,-4.66,-1.7)
    x=x0
    while x<x1:
        b=min(x1,x+24);q=int(x/24)%2;strip('mosaic','#e8a898' if q else '#f6e4d4',x,b,-4.4,.12,-3.2,.12);strip('mosaic','#f6e4d4' if q else '#e8a898',x,b,-3.2,.12,-2,.12);x=b
    strip('trim','#fff4e4',x0,x1,-2,.12,-1.8,.12);strip('trim','#c8b8b0',x0,x1,-1.8,.12,-1.8,0);strip('asph','#54505e',x0,x1,-1.8,0,4.1,0);strip('trim','#fff4e4',x0,x1,4.1,.14,4.3,.14);strip('mosaic','#e8c8b8',x0,x1,4.3,.14,14,.14)
    for x in range(int(x0),int(x1),64):
        if 40<x-x0 and x+80<x1:strip('paint','#ffd45c',x,x+34,1.1,.015,1.25,.015)
    for x in range(int(x0+70),int(x1-40),230):palm(x/K,4.75,gz(x/K)+.1,6+(x%5)*.5,x)
    for x in range(int(x0+30),int(x1-20),115):box('hot' if (x//115)%2 else 'neon','#ffc070' if (x//115)%2 else '#ff5fb0',x/K-.12,x/K+.12,-4.86,-4.76,gz(x/K)-.62,gz(x/K)-.38)
def sands(x0,x1):
    strip('timber','#b8906c',x0,x1,-4.6,.1,.6,.1);a,b=x0/K,x1/K;z=gz(a+.5);r=random.Random(int(x0));[face('sand','#d8a888',[(q,-4.4,z-9),(q,14,z-9),(q,14,z-.35),(q,-4.4,z-.35)]) for q in(a+.02,b-.02)]
    for i in range(int((b-a)/.42)):box('timber',r.choice(['#c09a74','#a8825e','#b89068','#cca680']),a+i*.42+.02,a+i*.42+.4,-4.6,.6,z-.05,z+.12)
    box('timber','#8a6648',a,b,-4.7,-4.5,z-.5,z-.05);box('sand','#e8b890',a,b,-4.4,-4.2,z-40,z-.3)
    for i in range(int((b-a)/3.2)):cyl('timber','#7a5840',a+1+i*3.2,-4.55,z-2.2,z-.1,.2,.2,8)
    strip('sand','#f0c49c',x0,x1,.6,.02,30,-.5)
    P=[(a+i*(b-a)/40,-4.45,z-1.4-.25*sin(i*.7)) for i in range(41)];face('sand','#f0c49c',P+[(b,-4.45,z-40),(a,-4.45,z-40)])
def marsh(x0,x1):
    r=random.Random(int(x0)+1);a,b=x0/K,x1/K;z=gz(a+.5);strip('grass','#7a8a48',x0,x1,-5,.05,3,.06);strip('grass','#5a7a40',x0,x1,3,.06,16,.3);strip('earth','#6a5444',x0,x1,-5,-40,-5,.05)
    for i in range(int((b-a)/.42)):box('timber',r.choice(['#8a7864','#7a6a58','#9a8870']),a+i*.42+.02,a+i*.42+.4,-3,.4,z+.05,z+.2)
    for i in range(int((b-a)*9)):
        x=a+.15+r.random()*(b-a-.3);y=r.choice([-4.9-r.random()*.25,2+r.random()*2,5+r.random()*7]);h=(.5 if y<-4 else 1.1)+r.random()*1.1;w=.05;l=(r.random()-.5)*.7;face('leaf',r.choice(['#9aa858','#c0b868','#6f8a48','#d8c878','#5a7a40']),[(x-w,y,z),(x+w,y,z),(x+l,y-.1,z+h)])
    for i in range(int((b-a)*4)):x=a+r.random()*(b-a);h=1+r.random()*2.4;face('leaf',r.choice(LEAF),[(x-.08,-5.1,z),(x+.08,-5.1,z),(x+(r.random()-.5)*.6,-5.4,z-h)])
def quay(x0,x1):
    strip('conc','#a8a4a8',x0,x1,-4.6,.1,14,.1);strip('wall','#8a8490',x0,x1,-4.6,-40,-4.6,.1);a,b=x0/K,x1/K;z=gz(a+.5)
    for i in range(int((b-a)/.8)):box('car','#ffc43c' if i%2 else '#2a2830',a+i*.8,a+i*.8+.8,-4.72,-4.5,z-.35,z+.14)
    for y in(2.2,3.6):strip('metal','#c9c4bc',x0,x1,y-.06,.13,y+.06,.13)
    for i in range(int((b-a)/6)):x=a+3+i*6;cyl('plain','#2a2830',x,-3.9,z,z+.7,.3,.34,10);cyl('car','#ffc43c',x,-3.9,z+.7,z+.85,.46,.4,10)
def hotel(a,b,seed,sh=0):
    r=random.Random(seed);Y=6.8;z=gz((a+b)/2)+.1;n=r.choice([3,3,4]);H=2.9;top=z+3.5+n*H;w=b-a;c=HOT[seed%8];t='#fff6e8';nc=NEON[seed%5];m=(a+b)/2;c2=HOT[(seed*3+1)%8]
    box('stucco',c,a+.08,b-.08,Y,Y+7,z-.2,top);box('stucco','#fff0e0',a+.08,b-.08,Y-.05,Y,z-.2,z+3.2)
    for l in range(n+1):                    # eyebrows: a thin shadow over every row of windows
        q=z+3.3+l*H;box('trim',t,a-.02,b+.02,Y-.62,Y+.1,q-.16,q+.04)
        if l%2==0 or l==n:neon([(a+.05,Y-.68,q-.06),(m-1.35,Y-.68,q-.06)],nc,.06);neon([(m+1.35,Y-.68,q-.06),(b-.05,Y-.68,q-.06)],nc,.06)
    for l in range(n):
        q=z+3.3+l*H+.62
        for s in(-1,1):
            u0,u1=((a+.35,m-1.5) if s<0 else (m+1.5,b-.35));k=max(1,int((u1-u0)/1.6));d=(u1-u0)/k
            for j in range(k):
                x=u0+j*d+.08;W=d-.16;on=r.random()<.34;box('trim',t,x-.06,x+W+.06,Y-.1,Y,q-.1,q+1.58);face('lit' if on else 'glass',r.choice(['#ffc070','#ffd8a0','#ff9fc0']) if on else r.choice(['#2a3a5a','#38507a','#1f2c48']),[(x,Y-.11,q),(x+W,Y-.11,q),(x+W,Y-.11,q+1.48),(x,Y-.11,q+1.48)]);box('trim',t,x+W/2-.03,x+W/2+.03,Y-.14,Y-.1,q,q+1.48)
    # the fin with the name on it, up past the roof and stepped like a radio
    for k,(wd,hh) in enumerate(((1.3,.9),(.95,1.9),(.55,2.9))):box('stucco',['#46306e','#5a3a84','#ff9ab8'][k],m-wd,m+wd,Y-.35-k*.18,Y+1.5,z+3.3,top+hh)
    name=NAMES[seed%8].replace('THE ','').replace('LA ','');hh=(top-z-3.4)/len(name);sz=min(1.35,hh*1.15)
    for i,ch in enumerate(name):text(ch,m,Y-.95,top-.1-(i+1)*hh+hh*.12,sz,'npink' if seed%2 else 'ncyan')
    neon([(m-.72,Y-.8,z+3.6),(m-.72,Y-.8,top+1.4),(m,Y-.8,top+3.1),(m+.72,Y-.8,top+1.4),(m+.72,Y-.8,z+3.6)],nc,.07)
    for s in(-1,1):prism('glass','#ffd8a0',[(m+s*(w*.34)+cos(i/14*2*pi)*.42,top-.05+.62+sin(i/14*2*pi)*.42) for i in range(14)],Y-.05,Y) if 0 else None
    box('trim',t,a+.05,b-.05,Y-.12,Y+7,top,top+.28)
    # porch
    box('stucco',c2,a+.4,b-.4,Y-1.7,Y,z+2.75,z+3.2);neon([(a+.4,Y-1.75,z+2.98),(b-.4,Y-1.75,z+2.98)],'#ffb060',.07);[cyl('trim',t,x,Y-1.45,z,z+2.75,.17,.17,10) for x in(a+.7,a+w*.3,b-w*.3,b-.7)]
    box('lit','#ffb868',a+.6,m-1.1,Y-.09,Y-.05,z+.7,z+2.4);box('lit','#ff9fc0',m+1.1,b-.6,Y-.09,Y-.05,z+.7,z+2.4);box('glass','#2a3a5a',m-.7,m+.7,Y-.12,Y-.05,z,z+2.4)
    for i in range(int(w/2.6)):x=a+1.1+i*2.6;cyl('trim','#ffffff',x,Y-2.4,z,z+.75,.05,.05,6);cyl('trim','#ffffff',x,Y-2.4,z+.75,z+.82,.45,.45,10);i%2==0 and parasol(x,Y-2.4,z,r.choice(HOT),1.05)
def P_deco(p):
    x,l=p['x']/K,p['l']/K;n=max(1,round(l/10.6));w=l/n
    for i in range(n):
        a=x+i*w;s=int(p['x']/97)+i*3
        if gz(a+.5)!=gz(a+w-.5) or gz(a+.5)<-190:
            # the street steps here: gardens instead of a hotel
            for j in range(6):q=a+.8+j*w/6.2;g=gz(q);g>-190 and palm(q,6.5+j%2*1.5,g,6+j%3*1.3,j+s)
            for j in range(12):q=a+.4+j*w/12.4;g=gz(q);g>-190 and (blob('leaf',LEAF[j%5],q,6,g+.4,.8,.8,None,7),[blob('trim',BLOOM[(j+k)%5],q+(k-1)*.4,5.3,g+.6+k*.2,.16,1,None,5) for k in range(3)])
        else:hotel(a+.15,a+w-.15,s)
def P_terrace(p):       # pools, one above the other
    a,b=p['x']/K,(p['x']+p['l']+(0 if p['i']==3 else 4))/K;z=gz(a+.5);i=p['i'];c=['#ffb8c8','#fff0e0','#8fd8cc','#ffd0a0'][i];Y=-4.6;box('stucco',c,a,b,Y,10,z-36,z);box('trim','#fffaf0',a-.05,b+.02,Y-.18,Y+.3,z-.2,z+.12);strip('mosaic','#f6e4d4',p['x'],p['x']+p['l'],Y+.3,.1,2,.1)
    box('neon',NEON[i%2],a,b,Y-.24,Y-.16,z-.42,z-.32);face('pool','#38d8e0',[(a+.3,2,z+.06),(b-.02,2,z+.06),(b-.02,8,z+.06),(a+.3,8,z+.06)]);box('trim','#fffaf0',a,b,1.8,2,z-.1,z+.14);[box('glass','#38506f',a+.6+j*1.9,a+2.1+j*1.9,Y-.04,Y,z-2.6,z-1.1) for j in range(int((b-a-.8)/1.9))]
    for k in range(1,12):q=z-1.6-k*3;box('trim','#fffaf0',a,b,Y-.35,Y,q+2.0,q+2.16);[box('lit' if (j*7+k*3+i)%5==0 else 'glass','#ffc070' if (j*7+k*3+i)%5==0 else ['#2a3a5a','#38506f','#1f2c48'][(j+k)%3],a+.6+j*1.9,a+2.1+j*1.9,Y-.05,Y,q,q+1.6) for j in range(int((b-a-.8)/1.9))]
    if b-a>10 or i==3:
        for j in range(4):x=b-6+j*1.5;box('trim','#ffffff',x,x+1.1,8.6,10.2,z+.3,z+.42)
    parasol(a+3.4,9.2,z,HOT[i],1.5);palm(a+.9,9.4,z,5+i%2,i+40)
def bld(p):
    r=random.Random(int(p['x'])+p['n']*7);a=p['x']/K+.02;b=(p['x']+p['l'])/K-.02;z=gz(a+1);n=p['n'];Y=-4.6;c=HOT[[0,1,6,2,3][n]];c2=HOT[[2,7,4,5,0][n]];t='#fff6e8';nc=NEON[n%5];w=b-a
    box('stucco',c,a,b,Y,10,z-44,z-.05);strip('conc','#d8c8c0',p['x'],p['x']+p['l'],Y,.02,10,.02);box('trim',t,a-.06,b+.06,Y-.3,Y+.25,z-.3,z+.1);neon([(a,Y-.36,z-.12),(b,Y-.36,z-.12)],nc,.09)
    H=3.1;m=(a+b)/2
    for l in range(13):
        q=z-3.0-l*H;box('trim',t,a-.03,b+.03,Y-.5,Y,q+2.05,q+2.22);l%3==1 and neon([(a,Y-.55,q+2.1),(b,Y-.55,q+2.1)],nc,.05)
        k=max(3,int(w/2.1));d=w/k
        for j in range(k):
            x=a+j*d+.22;W=d-.44
            if abs(x+W/2-m)<1.5:continue
            on=r.random()<.3;face('lit' if on else 'glass',r.choice(['#ffc070','#ffd8a0','#ff9fc0','#9fe8e0']) if on else r.choice(['#2a3a5a','#38507a','#1f2c48']),[(x,Y-.03,q),(x+W,Y-.03,q),(x+W,Y-.03,q+1.7),(x,Y-.03,q+1.7)]);box('trim',t,x+W/2-.03,x+W/2+.03,Y-.08,Y,q,q+1.7)
            if r.random()<.2:box('trim',c2,x-.1,x+W+.1,Y-1,Y,q-.2,q-.05);[tube('metal','#fff6e8',(x-.05+u*(W+.1)/5,Y-.95,q-.05),(x-.05+u*(W+.1)/5,Y-.95,q+.7),.025,4) for u in range(6)];tube('metal','#fff6e8',(x-.05,Y-.95,q+.7),(x+W+.05,Y-.95,q+.7),.035,4)
    box('stucco','#46306e',m-1.3,m+1.3,Y-.45,Y,z-44,z-.3);nm=NAMES[(n*2+1)%8].replace('THE ','').replace('LA ','')
    for i,ch in enumerate(nm):text(ch,m,Y-.55,z-2.2-i*1.75,1.8,['npink','ncyan','nwarm'][n%3])
    box('stucco',c2,a,b,10,10.3,z,z+1.05);box('trim',t,a,b,9.9,10.4,z+1.05,z+1.2)
    x=a+2;k=n
    while x<b-4:
        y=4.4+r.random()*2;q=k%5
        if q==0:face('pool','#38d8e0',[(x,y-1,z+.3),(x+5,y-1,z+.3),(x+5,y+3,z+.3),(x,y+3,z+.3)]);box('trim',t,x-.2,x+5.2,y-1.25,y-1,z,z+.36);box('trim',t,x-.2,x,y-1,y+3,z,z+.36);box('trim',t,x+5,x+5.2,y-1,y+3,z,z+.36);blob('car','#ff8ab8',x+1.6,y,z+.45,.5,.5,r,8);x+=2.4
        elif q==1:parasol(x+1,y,z,r.choice(HOT),1.4);box('sail',r.choice(HOT),x,x+2,y-.9,y-.2,z+.3,z+.42)
        elif q==2:cyl('metal','#d8d8e0',x+1,y,z,z+.5,.7,.7,12);disc('metal','#9aa0b0',x+1,y-.75,z+1.3,.8,.2,14);box('metal','#c0c4d0',x+2.2,x+4,y,y+1.4,z+.2,z+1.4)
        elif q==3:cyl('trim','#ff8a70',x+.6,y,z,z+.9,.55,.7,10);palm(x+.6,y,z+.8,3.6,int(x))
        else:box('stucco',c2,x,x+2.6,y,y+2.4,z,z+2.5);box('trim',t,x-.15,x+2.75,y-.15,y+2.55,z+2.5,z+2.65);box('plain','#38507a',x+.5,x+1.4,y-.05,y,z,z+2);blob('hot','#ffd080',x+1.9,y-.1,z+2,.1,1,r,5)
        k+=1+r.randrange(2);x+=4.2+r.random()*1.6
def cliff(p):pass
def P_hoop(p):          # a neon sign somebody bent into a loop, and it is a road
    P=[(q[0]/K,-q[1]/(K*c_)) for q in p['p']];i0=len(P);cx=(min(q[0] for q in P)+max(q[0] for q in P))/2;W=2.6;zlo=max(q[1] for q in P)
    for i,(a,b) in enumerate(zip(P,P[1:])):
        d=hypot(b[0]-a[0],b[1]-a[1]) or 1;nx,nz=(b[1]-a[1])/d,-(b[0]-a[0])/d;k=.03+.4*max(0,min(1,i/8,(len(P)-2-i)/8));o=(i/len(P)-.5)*2.4   # the two ends sit a little apart in depth, like a real corkscrew
        for s,c,m in((0,'#ff8fb0' if (i//5)%2 else '#fff0e0','car'),):
            A=[(a[0],-W/2+o,a[1]),(a[0],W/2+o,a[1]),(b[0],W/2+o,b[1]),(b[0],-W/2+o,b[1])];B=[(a[0]+nx*k,y,a[1]+nz*k) for y in(-W/2+o,W/2+o)]+[(b[0]+nx*k,y,b[1]+nz*k) for y in(W/2+o,-W/2+o)];face(m,c,A);face('car','#3a9a98',B[::-1]);face('trim','#fff6e8',[A[0],A[3],B[3],B[0]]);face('trim','#fff6e8',[A[1],B[1],B[2],A[2]])
        q=k/2;tube('neon','#ff3f9e',(a[0]+nx*q,-W/2+o-.08,a[1]+nz*q),(b[0]+nx*q,-W/2+o-.08,b[1]+nz*q),.1,6)
        q=k+.2;tube('neon','#30e8e0',(a[0]+nx*q,-W/2+o+.1,a[1]+nz*q),(b[0]+nx*q,-W/2+o+.1,b[1]+nz*q),.06,5)
    z=gz(cx)
    for s in(-1,1):tube('metal','#d8d0e0',(cx+s*5.2,3.4,z),(cx+s*3.4,1.4,zlo*.55+z*.45),.16,8);tube('metal','#d8d0e0',(cx+s*3.4,1.4,zlo*.55+z*.45),(cx+s*1.2,1.4,zlo+.3),.14,8)
def P_beach(p):
    x0,l=p['x']/K,p['l']/K;r=random.Random(5)
    G=lambda q:min(gz(q),-p['y']/(K*c_))
    for i in range(int(l/6)):x=x0+3+i*6+r.random()*2;palm(x,2.6+(i%2)*.9,G(x)+.1,6.2+r.random()*2.4,i)
    for i in range(int(l/3.4)):
        x=x0+2+i*3.4+r.random();y=8+(i*5%3)*3.6;z=G(x)-.35;parasol(x,y,z,r.choice(HOT),1.4);box('sail',r.choice(HOT),x-1.7,x-.2,y-.8,y-.3,z+.1,z+.25);prism('sail',r.choice(HOT),[(x+.3,z+.1),(x+1.3,z+.1),(x+1.8,z+.95),(x+1.6,z+1),(x+1.15,z+.25)],y-.9,y-.3)
    for i in range(5):X=x0+l*.17+i*.8;z=G(X);c=HOT[i];prism('car',c,[(X-.28,z),(X-.34,z+1.6),(X,z+2.8),(X+.34,z+1.6),(X+.28,z)],5,5.15)
    X=x0+l*.42;z=G(X)-.3
    for o in(0,5.4):cyl('metal','#e8e8e0',X+o,7,z,z+2.6,.07)
    for j in range(5):tube('plain','#ffffff',(X,7,z+1.5+j*.25),(X+5.4,7,z+1.5+j*.25),.02,4)
def P_stage(p):         # tonight, on the sand
    a,b=p['x']/K,(p['x']+p['l'])/K;z=gz(a+.5);zb=z-6;box('plain','#2a2440',a,b,-4.4,6,z-14,z);box('trim','#3a3258',a-.1,b+.1,-4.6,6.2,z-.25,z+.02);neon([(a,-4.7,z-.12),(b,-4.7,z-.12)],'#ff3f9e',.1)
    for i in range(5):u=a+.5+i*(b-a-1)/5;box('sail',HOT[i],u,u+(b-a-1)/5-.2,-4.5,-4.42,z-3.4,z-.6)
    for x in(a+.4,b-.4):[tube('metal','#d8d8e0',(x+o,5.4,z),(x+o,5.4,z+7.5),.05,4) for o in(-.3,.3)];[tube('metal','#d8d8e0',(x-.3,5.4,z+j*.7),(x+.3,5.4,z+j*.7+.6),.03,3) for j in range(10)]
    box('metal','#d8d8e0',a,b,5.2,5.6,z+7.3,z+7.6);[prism('hot',NEON[i%5],[(u-.25,z+6.7),(u+.25,z+6.7),(u+.14,z+7.2),(u-.14,z+7.2)],5,5.4) for i in range(6) for u in(a+1+i*(b-a-2)/5,)]
    for x in(a+1.2,b-2.8):[box('plain','#17152a',x,x+1.6,4.4,5.8,z+j*1.4,z+j*1.4+1.35) for j in range(3)];[disc('metal','#4a4668',x+.8,4.36,z+j*1.4+.7,.5,.06) for j in range(3)]
    box('neon','#30e8e0',a+3.4,b-3.4,4.6,5.4,z+.1,z+1.1);text('SUNDOWN',(a+b)/2,4.9,z+4.3,1.5,'npink')
def P_approach(p):      # the road out to the islands
    x,l=p['x'],p['l'];strip('asph','#54505e',x,x+l,-3.6,.13,4,.13);[strip('paint','#fff0d0',q,q+34,.5,.15,.66,.15) for q in range(int(x)+20,int(x+l)-40,64)];strip('trim','#ffd45c',x,x+l,-3.5,.15,-3.36,.15);rail(x,x+l,-4.3,'#ff9fb0',.7);rail(x,x+l,4.4,'#ff9fb0',.9)
    for i in range(int(l/200)):q=(x+90+i*200)/K;z=gz(q);cyl('trim','#fff0e0',q,4.9,z,z+6.4,.12);tube('trim','#fff0e0',(q,4.9,z+6.4),(q,3.2,z+6.7),.08);box('hot','#ffc070',q-.2,q+.2,2.8,3.3,z+6.45,z+6.65)
    q=(x+230)/K;z=gz(q);[cyl('metal','#c8c8d4',q+o,6,z,z+6,.12) for o in(0,7)];box('car','#1a8a6a',q-.5,q+7.5,5.8,6,z+4,z+6.6);text('KEYS',q+3.5,5.76,z+5.3,1.1,'cream');text('BRIDGES UP',q+3.5,5.76,z+4.3,.85,'yell')
def P_swamp(p):
    x0,l=p['x']/K,p['l']/K;r=random.Random(int(p['x']))
    for i in range(int(l/4.4)):
        x=x0+1.6+i*4.4+r.random()*1.5;y=8+r.random()*4;h=9+r.random()*5;z=gz(min(x,x0+l-.4));cyl('timber','#8a7a70',x,y,z-.2,z+1.6,1.0,.4,9);tube('timber','#8a7a70',(x,y,z+1.4),(x+(r.random()-.5),y,z+h),.3,8)   # cypress, with its knees out and its beard on
        for j in range(7):
            q=.5+j*.075;X=x+(r.random()-.5)*4;Z=z+h*q+.8;blob('leaf',r.choice(['#4a6a40','#5f7f48','#3a5a3c']),X,y,Z,1.25,.42,r,7);leaves(r,X,y-.4,Z,1.6,.5,140,['#5f7f48','#7a9450','#48684a'],.18);o=(X,y-1,Z-.2)
            for k in range(1,5):n=(X+sin(k+j)*.12,y-1,Z-.2-k*.45);tube('leaf','#a8b098',o,n,.09*(1.3-k*.2),4);o=n
    x=x0+l*.5
    if l>20:
        z=gz(x);[tube('trim','#ff9fc0',(x+o,2.6,z),(x+o+.1,2.6,z+1.2),.05,4) for o in(0,.3)];blob('sail','#ff8fb8',x+.2,2.6,z+1.5,.5,.62,r,8);q=(x+.55,2.6,z+1.7)
        for n in((x+.85,2.6,z+2.1),(x+.7,2.6,z+2.6),(x+.95,2.6,z+2.85),(x+1.2,2.6,z+2.65)):tube('sail','#ff8fb8',q,n,.09,5);q=n
        X=x-6;[cyl('timber','#6a5444',X+o,3.6,z,z+2.6,.1) for o in(0,3.4)];box('timber','#e8d8b0',X-.3,X+3.7,3.4,3.55,z+1.5,z+2.7);text('GATORS',X+1.7,3.36,z+1.85,.75)
def stack(x,y,z,l,h,c,r,front=True):
    box('car',c,x,x+l,y,y+2.4,z,z+h)
    if front:
        for j in range(int(l/.32)):u=x+.12+j*.32;box('car',c,u,u+.16,y-.07,y,z+.16,z+h-.16)
        for u in(x,x+l-.14):box('metal','#c8c4d0',u,u+.14,y-.1,y,z,z+h)
        box('metal','#c8c4d0',x,x+l,y-.1,y,z+h-.12,z+h);box('metal','#5a5668',x,x+l,y-.1,y,z,z+.1)
BOXC=['#e8506a','#2f9a98','#f0a040','#4a68b8','#e8d8c8','#8a4a90','#d86a40','#3f8a5a'];LINES=['HALCYON','TIDELINE','ORO','NORTHSTAR','MAREA']
def P_boxes(p):         # he runs on the top row, so the colours have to be good
    a,b=p['x']/K,(p['x']+p['l'])/K;z=gz(a+.5);r=random.Random(int(p['x']));near=[fy(p['x']-20),fy(p['x']+p['l']+20)];zb=min([-f/(K*c_) for f in near if f<VOID] or [z-22])-1;zb=min(zb,z-8);H=2.7;q=z;l=0
    while q>max(zb,z-34):
        x=a;w0=r.random()*3
        while x<b-.05:
            L=min(b-x,6.2 if x>a or l%2==0 else 3.2);L=b-x if b-x-L<2 else L;c=r.choice(BOXC);o=-4.6+(r.random()*.25 if l else 0);stack(x+.02,o,q-H,L-.04,H-.02,c,r);L>5.5 and r.random()<.5 and text(r.choice(LINES),x+L/2,o-.13,q-H+.85,.95,'white')
            for d in range(1,4):box('car',r.choice(BOXC),x+.02,x+L-.02,o+d*2.46,o+d*2.46+2.4,q-H,q-.02) if l==0 else None
            x+=L
        q-=H;l+=1
    x=a+1.4
    while x<b-7:
        if r.random()<.55:h=1+r.randrange(2);[stack(x,5.4,z+j*H,6,H-.03,r.choice(BOXC),r) for j in range(h)]
        x+=7+r.random()*3
    p['i']==3 and P_gantry(a+16,z,5.6);p['i']==5 and P_gantry(a+6,z,6)
def P_gantry(x,z,y):
    c='#ff7a50'
    for o in(0,9):[tube('car',c,(x+o,y+d,z),(x+o,y+d,z+13),.3,6) for d in(0,3)];box('car',c,x+o-.2,x+o+.2,y,y+3,z+6,z+6.5)
    box('car',c,x-6,x+16,y+.6,y+1.4,z+13,z+13.9);box('car','#fff0e0',x+2,x+4.6,y+.2,y+1.8,z+12,z+13);tube('car',c,(x+4.5,y+1,z+18),(x-6,y+1,z+13.9),.12,5);tube('car',c,(x+4.5,y+1,z+18),(x+16,y+1,z+13.9),.12,5);tube('car',c,(x+4.5,y+1,z+13.9),(x+4.5,y+1,z+18),.25,6);blob('hot','#ff3040',x+4.5,y+1,z+18.2,.25,1,None,6)
def P_port(p):
    x0,l=p['x']/K,p['l']/K;z=gz(x0+1);r=random.Random(8);x=x0+.6
    for i in range(6):
        for j in range(1+r.randrange(4)):stack(x+i*6.4,8,z+j*2.7,6,2.67,r.choice(BOXC),r)
    P_gantry(x0+4,z,5.2)
def P_ramp(p):          # a parking garage, all the way down: he takes the outside
    x0,l=p['x'],p['l'];a=x0+110;b=x0+l;c=['#fff0e0','#ffb8c8']
    strip('trim','#fffaf0',x0,b,-4.9,-.55,-4.9,.3);strip('trim','#fffaf0',x0,b,-4.9,.3,-4.55,.3);strip('neon','#ff3f9e',x0,b,-4.96,-.22,-4.96,-.08)
    for k in range(1,9):
        strip('stucco',c[k%2],x0,b,-4.72,-k*4.2+.6,-4.72,-k*4.2+2);strip('neon' if k%2 else 'trim','#30e8e0' if k%2 else '#fffaf0',x0,b,-4.8,-k*4.2+2,-4.8,-k*4.2+2.14);strip('plain','#382e50',x0,b,-4.63,-k*4.2+2,-4.63,-k*4.2+4.4)
        for i in range(int(l/72)):x=(x0+30+i*72)/K;z=gz(x)-k*4.2;(i+k)%3==0 and box('hot','#ffc070',x+.6,x+1.4,-4.7,-4.64,z+4,z+4.15)
    for i in range(int(l/108)+1):x=min((x0+i*108),b-6)/K;z=gz(x);box('stucco','#fff0e0',x-.2,x+.25,-4.86,-4.5,z-38,z+.2)
    P=[((x0+i*30)/K,5.4+i%2,gz(min(x0+i*30,b-4)/K)) for i in range(0,int(l/30),6)]
    for i,q in enumerate(P):palm(q[0],q[1],q[2]-.5,5.4+i%3,i+3)
def P_tower(p):         # sixty floors of other people's sunsets
    a,b=p['x']/K,(p['x']+p['l'])/K;z=gz(a+1);H=3.05;Y=6.4;zt=-p['top']/(K*c_);n=int((zt-z-4)/H);r=random.Random(12);w=b-a
    box('glass','#3f5a8a',a+2,b-2,Y,Y+8,z,zt);box('stucco','#fff0e8',a+2,a+3.2,Y-.3,Y+8,z,zt+2);box('stucco','#fff0e8',b-3.2,b-2,Y-.3,Y+8,z,zt+2)
    for l in range(n+1):
        q=z+4+l*H;s=sin(l*.42)*1.4;u,v=a+3.2,b-3.2;P=[(u+(v-u)*i/16,Y-1.0-1.1*sin(i/16*pi)-.5*sin(i/16*2*pi+l*.42)) for i in range(17)]
        for A,B in zip(P,P[1:]):
            face('trim','#c8b8d8',[(A[0],A[1],q),(B[0],B[1],q),(B[0],Y,q),(A[0],Y,q)]);face('trim','#b8a8d0',[(A[0],A[1],q-.28),(B[0],B[1],q-.28),(B[0],B[1],q),(A[0],A[1],q)]);face('glass','#8ad0d8',[(A[0],A[1]+.04,q),(B[0],B[1]+.04,q),(B[0],B[1]+.04,q+.75),(A[0],A[1]+.04,q+.75)]) if l%1==0 else None
        for i in range(9):
            x=u+.4+i*(v-u-.6)/9;W=(v-u-.6)/9-.25;on=r.random()<.17;face('lit' if on else 'glass',r.choice(['#ffc070','#ffe0b0','#ff9fc0']) if on else r.choice(['#2a3a5a','#3a5488','#7a5a8a','#31466e']),[(x,Y-.05,q+.1),(x+W,Y-.05,q+.1),(x+W,Y-.05,q+2.5),(x,Y-.05,q+2.5)])
        if l%6==5:neon([(a+1.9,Y-.4,q),(a+3.3,Y-.4,q)],'#ff3f9e',.12);neon([(b-3.3,Y-.4,q),(b-1.9,Y-.4,q)],'#30e8e0',.12)
    box('stucco','#fff0e8',a+1,b-1,Y-1.5,Y+4,z+3,z+3.8);neon([(a+1,Y-1.56,z+3.4),(b-1,Y-1.56,z+3.4)],'#ffb060',.1);box('lit','#ffcf98',a+3.4,b-3.4,Y-.1,Y,z+.2,z+2.9);text('MERIDIAN',(a+b)/2,Y-2.8,z+4.1,1.5,'npink');[palm(a+q,4.2,z,5.4,int(q)) for q in(2,8,w-8,w-2)]
def L_balcony(s):       # a slab with a rail, on whatever is behind it
    a,b=s['x0']/K,s['x1']/K;y=4.2;z=zs(s['y'],y);box('trim','#fffaf0',a,b,y,6.9,z-.34,z);neon([(a,y-.06,z-.2),(b,y-.06,z-.2)],'#ffb030',.13);box('stucco','#ff5f8a',a+.15,b-.15,y+.1,6.9,z-.8,z-.34);[tube('metal','#ffffff',(a+.1+i*(b-a-.2)/8,6.5,z),(a+.1+i*(b-a-.2)/8,6.5,z+1),.035,4) for i in range(9)];tube('metal','#ffffff',(a,6.5,z+1),(b,6.5,z+1),.05,5)
    cyl('trim','#ff8a70',b-.8,5.8,z,z+.6,.35,.45,9);leaves(random.Random(3),b-.8,5.8,z+1.1,.6,.6,120,LEAF,.18)
def L_sign(s):          # a billboard, seen from its own catwalk
    a,b=s['x0']/K,s['x1']/K;y=2.6;z=zs(s['y'],y);H=4.6;box('metal','#4a4668',a-.3,b+.3,y,y+1.6,z-.18,z);neon([(a-.3,y-.05,z-.09),(b+.3,y-.05,z-.09)],'#ffb040',.08);box('plain','#241c40',a-.3,b+.3,y+1.6,y+1.9,z-H,z-.2);m=(a+b)/2
    face('sail','#ff7a98',[(a-.1,y+1.56,z-H+.2),(b+.1,y+1.56,z-H+.2),(b+.1,y+1.56,z-.4),(a-.1,y+1.56,z-.4)]);prism('hot','#ffd080',[(m+cos(i/20*2*pi)*1.25,z-2.1+sin(i/20*2*pi)*1.25) for i in range(20)],y+1.5,y+1.54);text('SUNNY',m,y+1.42,z-H+.5,1.25,'cream');[cyl('metal','#4a4668',x,y+1.8,z-H-44,z-.2,.2) for x in(a+.6,b-.6)]
def L_guard(s):         # a lifeguard hut, painted by somebody cheerful
    a,b=s['x0']/K,s['x1']/K;y=2.2;z=zs(s['y'],y);g=gz((a+b)/2)-.2;c,d=('#ff8fa8','#7fd8c8') if int(s['x0'])%16<8 else('#ffd08a','#b8a0e0');box('trim','#fff6e8',a-.2,b+.2,y-.2,y+3.4,z-.22,z);h=2.2
    for i in range(8):u=a+.3+i*(b-a-.6)/8;box('wood',c if i%2 else '#fff6e8',u,u+(b-a-.6)/8,y+.2,y+3,z-h-.2,z-.22)
    box('lit','#ffd098',a+1.2,b-1.2,y+.14,y+.2,z-1.5,z-.7);box('wood',d,a-.4,b+.4,y-.9,y+3.4,z-h-.45,z-h-.2)
    for x in(a+.4,b-.4):
        for yy in(y,y+3):tube('timber','#fff0e0',(x,yy,z-h-.3),(x,yy,min(g,z-h-.4)),.12,6)
    zz=z-h-.3;[tube('timber','#fff0e0',(b+.2+o,y,zz),(b+2.0+o,y,max(g,zz-6)),.07,5) for o in(0,.5)] if zz-g>.6 else None
def L_mast(s):
    a,b=s['x0']/K,s['x1']/K;y=1.6;z=zs(s['y'],y);X=(a+b)/2;box('wood','#e8c090',a,b,y,y+1.3,z-.16,z);neon([(a,y-.04,z-.08),(b,y-.04,z-.08)],'#ffb040',.07);cyl('trim','#fff6e8',X,y+1,z-40,z-.1,.2,.16);[tube('trim','#fff6e8',(X,y+.9,z-1.5),(X+o*1.8,y+.9,z-.16),.07) for o in(-1,1)]
def L_mangrove(s):
    a,b=s['x0']/K,s['x1']/K;X=(a+b)/2;y=1.5;z=zs(s['y'],y);g=gz(X) if gz(X)>-190 else z-6;r=random.Random(int(s['x0']));w=(b-a)/2
    for i in range(9):u=X+(i-4)*.75;o=(X+(i-4)*.16,y+1,z-1.6);n=(u,y+.4+(i%3)*.6,(o[2]+g)/2+.4);tube('timber','#7a5e50',o,n,.13,6);tube('timber','#7a5e50',n,(u+(i-4)*.12,y+.4,g-3),.12,6)
    box('timber','#9a7a5c',a,b,y,y+1.4,z-.16,z)
    for i in range(7):q=X-w*.9+i*w*.3;blob('leaf',r.choice(LEAF),q,y+1.4,z-.95,1.15,.55,r,8);leaves(r,q,y+.7,z-.85,1.5,.6,260,LEAF,.2)
def L_awning(s):
    awning({'x0':s['x0'],'x1':s['x1'],'y':s['y']})
mat('pool',.08,noise=(.2,1.2),spec=1,emit=.7);mat('neon',.4,emit=2.1)
NO=lambda p:None
EXTRA.update(deco=P_deco,terrace=P_terrace,hoop=P_hoop,beach=P_beach,stage=P_stage,approach2=P_approach,swamp=P_swamp,port=P_port,boxes=P_boxes,ramp=P_ramp,tower=P_tower,zone=NO,bridgeless=NO,lampx=NO);LEDGE.update(balcony=L_balcony,sign=L_sign,guard=L_guard,mast=L_mast,mangrove=L_mangrove,awning=L_awning)
def lights():           # ten minutes of this a day
    import mathutils
    def sun(v,e,col,ang):l=bpy.data.lights.new('s','SUN');l.energy=e;l.angle=radians(ang);l.color=col;o=bpy.data.objects.new('s',l);o.rotation_euler=mathutils.Vector(v).to_track_quat('Z','Y').to_euler();sc.collection.objects.link(o)
    sun((-.62,-.6,.42),3.3,(1,.60,.36),2);w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N=w.node_tree.nodes;N['Background'].inputs[0].default_value=(.46,.36,.95,1);N['Background'].inputs[1].default_value=.5
