"""Everything that moves, as sprites.   python props.py out_dir [names]"""
import sys,os
A_=sys.argv[1:];sys.argv=[sys.argv[0],'x']+A_
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'city.py')).read().replace("D=json.load(open(sys.argv[1]))","D={'fl':[0]*999,'w':99,'props':[],'surf':[]}").replace("OUT=sys.argv[2];C0,C1=int(sys.argv[3]),int(sys.argv[4]);SCL=float(sys.argv[5]) if len(sys.argv)>5 else 2","SCL=3").split("if __name__")[0])
OUT=A_[0];ONLY=A_[1].split(',') if len(A_)>1 else None;os.makedirs(OUT,exist_ok=True);R=random.Random(1)
# each: name, w, h, px of the feet point from the left/top, build()
def cable():
    # 152 px long roof you ride on; origin = street level under the middle, roof top at 46px+
    g=-3.8;z=0
    for x in(-2.4,2.4):disc('metal','#4a4a50',x,-1.1,.34,.34,.2);disc('metal','#4a4a50',x,1,.34,.34,.2)
    box('plain','#23242a',-3.6,3.6,-1,1,.3,.55);box('car','#7a1f24',-3.7,3.7,-1.15,1.15,.55,1.05);box('trim','#e8c46a',-3.72,3.72,-1.18,-1.14,.92,1.0);box('trim','#e8c46a',-3.72,3.72,-1.18,-1.14,.58,.64)
    box('car','#1f4a86',-.9,3.55,-1.1,1.1,1.05,1.45)
    for i in range(6):x=-.75+i*.76;box('glass','#22303e',x,x+.6,-1.12,1.12,1.5,2.05);box('car','#7a1f24',x+.6,x+.76,-1.12,1.12,1.45,2.1)
    for x in(-3.6,-2.7,-1.8):cyl('trim','#e8c46a',x,-1.05,1.05,2.12,.04)
    box('wood','#8a5a34',-3.4,-1.0,-.6,-.2,1.05,1.4);box('trim','#efe2c0',-3.8,3.8,-1.3,1.3,2.1,2.2);prism('trim','#cdbf9c',[(-3.7,2.2),(3.7,2.2),(3.5,2.36),(-3.5,2.36)],-1.2,1.2);text('POWELL & HYDE',1.3,-1.16,1.14,.24,'white');box('hot','#ffe0a0',3.72,3.82,-.2,.2,1.2,1.5)
def boat():
    prism('car','#e9e4d6',[(-3.6,.95),(-3.2,-.3),(2.6,-.3),(3.9,1.1)],-1.4,1.4);prism('car','#2f6f8f',[(-3.42,.35),(-3.2,-.35),(2.6,-.35),(3.05,.2)],-1.42,1.42);box('timber','#a08058',-3.5,3.3,-1.3,1.3,.9,1.0)
    box('plain','#f0ece0',-2.6,-.9,.2,1.5,1,2.5);box('glass','#22303e',-2.4,-1.1,.17,.2,1.7,2.3);box('trim','#c8452c',-2.8,-.7,.05,1.6,2.5,2.65);tube('metal','#d8d8dc',(-1.7,.8,2.6),(-1.7,.8,4.3),.05);tube('metal','#d8d8dc',(-1.7,.8,3.9),(1.9,.8,2.2),.03)
    for x in(-2.4,-1,.4,1.8):cyl('plain','#1c1c20',x,-1.5,.25,.75,.2)
def beam():ibeam(-3,3,0,0)
def drone(k):
    box('plain','#23252c',-.42,.42,-.35,.35,-.13,.16);box('metal','#8a8f98',-.3,.3,-.36,.3,.16,.24);blob('plain','#15161b',0,-.42,-.12,.17,1,R,7);blob('hot','#ff2a20',.02,-.6,-.12,.075,1,R,5)
    for sx in(-1,1):
        for sy in(-1,1):
            tube('metal','#6a6e78',(sx*.3,sy*.25,.1),(sx*.86,sy*.6,.2),.055);cyl('plain','#23252c',sx*.86,sy*.6,.16,.32,.09);a=k*.8+sx;tube('trim','#c9d2dc',(sx*.86-cos(a)*.5,sy*.6-sin(a)*.5,.34),(sx*.86+cos(a)*.5,sy*.6+sin(a)*.5,.34),.045,4)
        tube('metal','#6a6e78',(sx*.34,0,-.1),(sx*.44,0,-.5),.04);tube('metal','#6a6e78',(sx*.44,-.35,-.5),(sx*.44,.35,-.5),.045)
    box('hot','#40ff90',-.4,-.3,-.37,-.34,.02,.1)
def bot(k):
    for x in(-.5,0,.5):disc('plain','#17181d',x,-.5,.2,.2,.2);disc('metal','#a8acb4',x,-.52,.2,.09,.05)
    prism('car','#f2f2f0',[(-.8,.3),(-.86,.8),(-.66,1.12),(.62,1.12),(.86,.8),(.8,.3)],-.42,.5);prism('plain','#1d2a38',[(.34,.62),(.34,.96),(.68,.96),(.8,.76),(.76,.62)],-.45,.52);box('hot','#ff4030',.5,.62,-.48,-.44,.74,.86);box('car','#e8622a',-.78,.3,-.44,-.42,.46,.56);tube('plain','#17181d',(-.6,.2,1.1),(-.6,.2,2),.025);prism('hot' if k else 'car','#ff7a2a',[(-.6,1.98),(-.6,1.66),(-.2,1.82)],.18,.22)
def cop(k): # a security camera on a pole: it looks, then it blinds you
    cyl('metal','#5a6068',0,0,0,2.1,.07);cyl('metal','#3a3e46',0,0,0,.12,.3);global XF;XF=(0,2.2,[-.35,0,.12][k]);box('plain','#e6e8ea',-.5,.55,-.22,.22,-.02,.36);box('plain','#c4c8cc',-.56,.72,-.26,.26,.36,.42);box('plain','#17181d',.55,.6,-.18,.18,.04,.3);blob('hot' if k else 'glass','#ff3020' if k<2 else '#ffffff',.6,0,.17,.12,1,R,6);XF=None
def seal(k):
    q=.78 if k else 1;c='#4a3a30';e='#7a5e48'
    for i in range(9):t=i/8;x=-1.15+t*2;blob('leaf' if 0 else 'car',c,x,0,(.24+sin(t*pi)*.24)*q,.16+.3*sin(min(1,t*1.15)*pi*.62)**.9,.85*q,R,8)
    if not k:
        for i in range(5):t=i/4;blob('car',c,.8+t*.24,0,.5+t*.75,.3-t*.07,1,R,8)
        blob('car',c,1.08,-.02,1.42,.25,.9,R,8);blob('car',e,1.3,-.03,1.36,.15,.8,R,7);blob('plain','#0c0a0a',1.43,-.06,1.42,.05,1,R,5);blob('plain','#0c0a0a',1.16,-.24,1.5,.045,1,R,5)
    else:blob('car',c,1.1,-.02,.5,.3,.75,R,8);blob('car',e,1.36,-.04,.42,.16,.8,R,7);blob('plain','#0c0a0a',1.5,-.08,.46,.05,1,R,5);tube('plain','#0c0a0a',(1.1,-.33,.56),(1.24,-.33,.54),.02)
    prism('car','#3a2c26',[(.5,.35),(.9,.0),(.3,.0)],-.6,-.42);prism('car','#3a2c26',[(-1.1,.2),(-1.7,.36),(-1.65,.02)],-.2,.2)
def lamp(k):
    cyl('car','#26443c',0,0,0,.35,.26,.16);cyl('car','#26443c',0,0,.35,3,.075,.06);cyl('car','#26443c',0,0,1.2,1.32,.12,.12);tube('car','#26443c',(-.42,0,2.85),(.42,0,2.85),.05)
    for x in(-.42,.42):blob('hot' if k else 'plain','#ffd488' if k else '#c9ccc4',x,0,3.1,.2,1.15,R,8);cyl('car','#26443c',x,0,3.3,3.42,.1,.02)
def scope(): # coin-operated viewer
    cyl('metal','#6a6e76',0,0,0,1.2,.14,.1);cyl('metal','#4a4e56',0,0,0,.12,.4);blob('car','#8fa4b0',0,0,1.6,.44,.9,R,10);cyl('metal','#d8d8dc',-.02,-.42,1.5,1.75,.1);global XF;XF=(0,1.66,.12)
    for y in(-.16,.16):prism('car','#8fa4b0',[(-.55,-.1),(-.55,.12),(.75,.18),(.75,-.16)],y-.14,y+.14);box('glass','#ffe0a0',.75,.79,y-.12,y+.12,-.13,.15)
    XF=None
def tower_front(): # a Golden Gate tower as you run at it: 20 px a metre is far too big, so 1 unit = 6 m
    IO='#d2452c'
    for e in(-1,1):
        for z0,z1,q in((0,9,.62),(9,19,.54),(19,28,.46),(28,37,.38)):box('car',IO,e*2.7-q,e*2.7+q,-.7,.7,z0,z1);box('car','#b83a26',e*2.7-q*.45,e*2.7+q*.45,-.78,-.7,z0,z1)
    for z,h in((8.6,.1),(16.6,1.5),(24.4,1.4),(31,1.3),(36.2,1.1)):
        box('car',IO,-2.7,2.7,-.5,.5,z,z+h);[box('car','#b83a26',-2.2+i*.55,-2+i*.55,-.56,-.5,z+.1,z+h-.1) for i in range(9)]
def tower_side(): # the same tower from the deck, side on, 20 px a metre and stepping in as it goes up
    IO='#d2452c'
    for z0,z1,q in((-8,15,2.5),(15,28,2.1),(28,40,1.75),(40,50,1.4)):
        box('car',IO,-q,q,-1.6,1.6,z0,z1);[box('car','#b83a26',-q*.62+i*q*.62-.16,-q*.62+i*q*.62+.16,-1.72,-1.6,z0+.3,z1-.3) for i in range(3)];box('car','#e8603c',-q-.15,q+.15,-1.8,1.7,z1-.35,z1)
        [blob('car','#a83220',-q+.22+e*(2*q-.44),-1.62,z0+.5+j*.9,.06,1,R if 'R' in globals() else random,4) for e in(0,1) for j in range(int((z1-z0)/.9))]
    for e in(-1,1):
        for i in range(14):x0=e*(1.2+i*.62);x1=e*(1.2+(i+1)*.62);tube('car','#c03c26',(x0,-.4,50.2-i*.42+i*i*.006),(x1,-.4,50.2-(i+1)*.42+(i+1)**2*.006),.2,7)
        for i in range(1,5):x=e*(1.2+i*1.9);tube('car','#a83220',(x,-.4,50.4-(x*e-1.2)*.64),(x,-.4,0),.045,4)
    blob('hot','#ff4030',0,0,50.8,.3,1,random,7)
JOBS={'tower3':(380,1100,190,1040,tower_side),'cable':(176,84,88,72,cable),'boat':(172,110,86,84,boat),'beam':(128,100,64,86,beam),'drone0':(52,36,26,18,lambda:drone(0)),'drone1':(52,36,26,18,lambda:drone(1)),'bot0':(48,50,24,46,lambda:bot(0)),'bot1':(48,50,24,46,lambda:bot(1)),'cop0':(44,62,20,58,lambda:cop(0)),'cop1':(44,62,20,58,lambda:cop(1)),'cop2':(44,62,20,58,lambda:cop(2)),'seal0':(76,46,38,40,lambda:seal(0)),'seal1':(76,46,38,40,lambda:seal(1)),'lamp0':(40,76,20,70,lambda:lamp(0)),'lamp1':(40,76,20,70,lambda:lamp(1)),'scope':(48,56,24,50,scope),'tower':(160,760,80,745,tower_front)}
for n,(w,h,ox,oy,f) in JOBS.items():
    if ONLY and n not in ONLY:continue
    for o in list(bpy.data.objects):bpy.data.objects.remove(o)
    BUF.clear();f();flush();lights();camera((w/2-ox),(h/2-oy),w,h,64);sc.render.filepath=f'{OUT}/{n}.png';bpy.ops.render.render(write_still=True)
