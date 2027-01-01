'use strict';
const VOID=99999;
const MATOF={ink:'books',blot:'books',tide:'waves',deep:'coral',storm:'glass',blank:'page'};
const LOOK={quilt:{dark:QC.dark,fuzz:5,f1:QC.g1,f0:QC.g0,rim:QC.g2,l0:QC.pat[0],l1:QC.hi[0],seam:QC.seam,tas:1,deco:'lull'},books:{dark:BC.dark,rim:BC.p2,l0:BC.pat[1],l1:BC.gold,seam:BC.seam,deco:'ink'}};
class World{
 constructor(theme,h){Object.assign(this,{theme,h,w:0,fl:[],surfaces:[],loops:[],solids:[],ents:[],rings:[],stars:[],demos:[],trig:[],deco:[],lamps:[],mat:MATOF[theme]||'quilt',chunks:[]})}
 floorAt(x){const u=clamp(x/8,0,this.fl.length-1.001),i=floor(u),a=this.fl[i],b=this.fl[i+1];return abs(b-a)>40?(u-i<.5?a:b):lerp(a,b,u-i)}
 blocked(x,y,d){if(x<14)return 14;if(x>this.w-14)return this.w-14;for(const s of this.solids)if(!s.off&&x+10>s.x&&x-10<s.x+s.w&&y>s.y+6&&y-32<s.y+s.h)return d>0?s.x-10.1:s.x+s.w+10.1;return null}
 solidAt(x,y,r=12){for(const s of this.solids)if(!s.off&&x+r>s.x&&x-r<s.x+s.w&&y+r>s.y&&y-r<s.y+s.h)return s;return null}
 // pre-drawn terrain columns
 chunk(i){let c=this.chunks[i];if(c)return c;const W=128,H=this.h,p=new PX(W,H),m=MAT[this.mat],x0=i*W,L0=LOOK[this.mat],dk=L0.dark;
  for(let x=0;x<W;x++){const X=x0+x,f=this.floorAt(X);if(f<VOID/2){const t=floor(f),PX0=X+(this.mx||0),PY0=this.my||0,bl=L0.fuzz?floor(hash(PX0,7)*L0.fuzz):0;for(let k=1;k<=bl;k++)p.set(x,t-k,k<3?L0.f1:L0.f0);
    // cliff faces get a lit rim
    const l=this.floorAt(X-6),r=this.floorAt(X+6);for(let y=max(0,t);y<H;y++){const d=y-t;let q=d>340?dk:m(PX0,y+PY0,d);if(d>14&&((l>y&&l-f>40)||(r>y&&r-f>40)))q=mix32(q,L0.rim,.35);p.d[y*W+x]=q}}}
  for(const L of this.loops)if(L.x+300>x0&&L.x-60<x0+W)for(let s=0;s<L.len;s+=.5){const q=L.at(s),nx=-sin(q[2]),ny=cos(q[2]);if(s<30||s>L.len-30)continue;for(let t=0;t<17;t+=.7){const xx=floor(q[0]+nx*t)-x0,yy=floor(q[1]+ny*t);if(xx>=0&&xx<W&&yy>=0&&yy<H&&yy<L.y-1)p.d[yy*W+xx]=t>15?L0.seam:t<9?m(s|0,t|0,t|0):((s>>4)&1?L0.l0:L0.l1)}}
  return this.chunks[i]=p.canvas()}
 bakeSome(cx){const n=ceil(this.w/128),c=floor(cx/128);for(let d=0;d<n;d++)for(const i of[c+d,c-d])if(i>=0&&i<n&&!this.chunks[i]){this.chunk(i);return}}
 surfaceArt(s){if(s.art)return s.art;if(s.cloud)return cloudArt(s);if(s.hand)return s.ay=0,s.art=mkCanvas(1,1);if(s.drum||s.fall)return climbArt(s);const w=(s.ys.length-1)*8,t=min(...s.ys),b=max(...s.ys),th=s.th||34,p=new PX(w,ceil(b-t)+th+34),m=MAT[this.mat],L0=LOOK[this.mat];s.ay=t-6;
  for(let x=0;x<w;x++){const f=s.at(s.x0+x)-s.dy-t+6,e=min(x,w-1-x),tp=min(1,sqrt(e/34)),bot=f+10+(th-8)*tp+vnoise(x*.13,s.x0&255)*9*tp;if(e<2)continue;for(let y=floor(f);y<bot;y++)p.set(x,y,y>bot-2?L0.seam:m(x+floor(s.x0)+(this.mx||0),y+floor(t),y-floor(f)));if(L0.fuzz){const bl=floor(hash(x+s.x0,7)*(L0.fuzz-1));for(let k=1;k<=bl;k++)p.set(x,f-k,L0.f1)}if(L0.tas&&(x&15)===8&&tp>.9){for(let k=0;k<6;k++)p.set(x,bot+k,L0.rim);p.ell(x+.5,bot+7,2,2,L0.f1)}}
  return s.art=p.canvas()}
}
class Build{
 constructor(theme,h,y){this.W=new World(theme,h);this.x=0;this.y=y}
 seg(len,fn){const n=round(len/8),y0=this.y;for(let i=0;i<n;i++)this.W.fl.push(fn(i/n,y0));this.x+=n*8;return this}
 flat(l){return this.seg(l,(t,y)=>y)}
 slope(l,dy){this.seg(l,(t,y)=>y+dy*smooth(t));this.y+=dy;return this}
 hill(l,h,n=1){return this.seg(l,(t,y)=>y-h*(.5-.5*cos(t*TAU*n)))}
 step(dy){this.y+=dy;return this}
 pit(l,d){return this.seg(l,(t,y)=>y+d)}
 gap(l){return this.seg(l,()=>VOID)}
 loop(r=78){this.flat(40);this.W.loops.push(new Loop(this.x,this.y,r));const x=this.x;this.flat(240);for(let i=0;i<7;i++){const a=-2.7+i*.72-.3;this.ring(x+120+cos(a)*(r-16),this.y-r*1.16+sin(a)*(r-16))}return this.flat(60)}
 plat(dx,dy,len,o={}){const n=round(len/8),x=round((this.x+dx)/8)*8,y=this.y+dy,ys=[];for(let i=0;i<=n;i++)ys.push(y+(o.fn?o.fn(i/n):0));const s=new Surface(x,ys,{kind:'isle',...o});this.W.surfaces.push(s);if(!o.off&&!o.bare)this.decor(s.x0+24,s.x1-24,x=>s.at(x),.5);return s}
 ring(x,y,o){this.W.rings.push({x,y,...o});return this}
 line(dx,dy,ex,ey,n){for(let i=0;i<n;i++){const t=n>1?i/(n-1):0;this.ring(this.x+lerp(dx,ex,t),this.y+lerp(dy,ey,t))}return this}
 curve(fn,n){for(let i=0;i<n;i++){const q=fn(i/(n-1));this.ring(this.x+q[0],this.y+q[1])}return this}
 ent(k,dx,dy,o={}){const e={k,x:this.x+dx,y:this.y+dy,...o};e.hx=e.x;e.hy=e.y;e.ox=e.x;e.oy=e.y;e.t=hash(round(e.x),round(e.y))*200|0;this.W.ents.push(e);return e}
 demo(dx0,dx1,label,pts,o={}){const X=this.x,Y=this.y;this.W.demos.push({x0:X+dx0,x1:X+dx1,label,pts:pts&&pts.map(q=>[X+q[0],Y+q[1]]),...o});return this}
 star(dx,dy,name,pts,k=1){this.W.stars.push({name,pts:pts.map(q=>[this.x+dx+q[0]*k,this.y+dy+q[1]*k]),lit:0,done:false});return this}
 lamp(dx=0){this.W.lamps.push({x:this.x+dx,y:this.y,on:false});return this}
 wall(dx,o={}){this.W.solids.push({x:this.x+dx,y:this.y-(o.h||96),w:o.w||40,h:o.h||96,kind:'crack',...o});return this}
 decor(x0,x1,f,dens=1){const D=A.deco[LOOK[this.W.mat].deco];for(let x=x0;x<x1;x+=26){if(hash(floor(x),31)<.42*dens){const y=f(x);if(y<VOID/2&&abs(f(x+10)-f(x-10))<14)this.W.deco.push({x,y:y+3,a:D[floor(hash(floor(x),77)*D.length)]})}}}
 done(){const W=this.W;W.w=W.fl.length*8;W.fl.push(W.fl[W.fl.length-1]);this.decor(60,W.w-60,x=>W.floorAt(x),.8);W.total=W.rings.length;for(const s of W.stars)s.c=[s.pts.reduce((a,p)=>a+p[0],0)/s.pts.length,s.pts.reduce((a,p)=>a+p[1],0)/s.pts.length];return W}
}
const arcPts=(x0,y0,x1,y1,h,n=20)=>Array.from({length:n},(_,i)=>{const t=i/(n-1);return[lerp(x0,x1,t),lerp(y0,y1,t)-sin(t*PI)*h]});
const RABBIT=[[-40,40],[-44,4],[-18,-10],[-26,-52],[-6,-16],[10,-54],[10,-8],[34,14],[30,42]],WHALE=[[-80,0],[-46,-26],[0,-32],[46,-12],[84,-40],[70,-4],[88,22],[40,12],[-10,24],[-56,22]],KEYP=[[-50,0],[-34,-20],[-14,0],[-34,20],[-14,0],[24,0],[24,16],[44,0],[44,20]],
 OWLP=[[-30,-44],[-14,-26],[14,-26],[30,-44],[32,10],[0,44],[-32,10]],HAND=[[-30,40],[-34,4],[-20,-34],[-8,0],[0,-46],[8,0],[22,-36],[24,8],[40,-6],[26,40]],CROWN=[[-44,26],[-50,-20],[-24,2],[0,-36],[24,2],[50,-20],[44,26]];

const LEVELS={
 lull(){const b=new Build('lull',1500,1080);
  b.demo(0,560,'STICK TO RUN. TAP THE PAPER TO JUMP',null);
  b.flat(300).line(40,-24,200,-24,6).flat(260).hill(260,34).flat(60);
  // the first sentence: an arc
  b.demo(-90,120,'START IN HIS RING. HE RIDES THE LINE',arcPts(20,-22,262,-196,70)).curve(t=>[50+t*190,-60-t*140-sin(t*PI)*62],5).flat(150).step(-170).flat(260);b.lamp(-190);
  b.plat(-120,-178,240,{fn:t=>-sin(t*PI)*14});b.line(-90,-216,90,-216,6);
  // counting sheep: a zigzag
  b.demo(-60,380,'ZIGZAG THROUGH THE SHEEP',[[20,-20],[100,-96],[180,-26],[260,-96],[340,-26],[420,-96]]);
  for(let i=0;i<5;i++)b.ent('sheep',100+i*80,i&1?-26:-96,{n:i+1});b.flat(560);
  b.plat(80,-250,200);b.plat(360,-330,260);b.star(490,-430,'THE RABBIT',RABBIT);b.line(110,-290,250,-290,5);b.ent('jar',480,-352);
  b.slope(420,230).lamp(30).flat(120);b.ent('boost',-30,0);b.loop(80).flat(60).hill(320,56);b.ent('snail',-160,0,{r:50});b.flat(80);
  // the canyon: trace the rings
  const rp=t=>[40+t*640,-70-sin(t*PI*2)*62-t*50];b.slope(140,-44);b.trail('loop',30,-60,640,-120,230,{soft:1});
  b.pit(680,260);b.ent('pillow',-620,260,{p:13.2});b.ent('pillow',-26,260,{p:13.2});b.ent('moth',-430,150);b.ent('moth',-250,130);b.line(-520,232,-160,232,9);b.ent('jar',-340,244);b.plat(-520,60,170);
  b.step(-50).flat(170).lamp(30);
  // draw away from him: a rail
  b.demo(-190,-24,'START OUTSIDE HIS RING FOR A PLATFORM',Array.from({length:20},(_,i)=>{const t=i/19;return[80+t*440,-4-t*56+sin(t*PI)*30]}),{rail:1});
  b.curve(t=>[60+t*480,-26-t*56+sin(t*PI)*34],10);b.pit(520,300);b.ent('pillow',-460,300,{p:14});b.ent('pillow',-26,300,{p:14});b.ent('snail',-260,300,{r:90});b.line(-380,270,-140,270,7);
  b.step(-60).flat(260);b.ent('moth',-60,-70);b.plat(-260,-210,150);b.ent('jar',-190,-236);
  // the tower: a twister
  const sp=Array.from({length:44},(_,i)=>{const t=i/43,a=t*TAU*2.2;return[60+cos(a)*(10+t*48),-90+sin(a)*(10+t*48)]});b.demo(-120,150,'SPIN A SPIRAL TO RISE',sp);
  b.line(150,-60,150,-330,8).flat(200).step(-330).flat(140).lamp(-80);b.star(150,-190,'THE WHALE',WHALE);b.flat(240);b.plat(-160,-90,160);
  // eternity
  b.slope(260,70);const inf=Array.from({length:40},(_,i)=>{const t=i/39*TAU;return[60+sin(t)*70,-80+sin(t*2)*34]});b.demo(-60,250,'DRAW ∞ AND HOLD ON',inf).flat(420).wall(-60).slope(360,200);b.line(-300,-150,-40,-40,8).loop(84).loop(84).flat(60).wall(-20).slope(300,120).flat(120);b.ent('boost',-60,0);b.line(0,-24,200,-24,6);
  b.flat(300);b.W.trig.push({x:b.x-120,k:'road',cfg:'dream',to:b.x+80});b.flat(300).lamp(-60);
  // cloud islands: any sentence you like
  b.slope(200,-90);
  b.curve(t=>[t*560,-90-sin(t*PI)*130],14);b.pit(720,280);
  b.plat(-660,40,150,{mv:[0,44,.018]});b.plat(-420,-60,150,{mv:[50,0,.014]});b.plat(-200,20,150,{mv:[0,50,.02]});b.plat(-560,-210,170);b.plat(-300,-290,200);b.star(-200,-400,'THE KEY',KEYP);b.trail('heart',-720,-90,-40,-110,230,{soft:1});
  b.ent('pillow',-690,280,{p:14.4});b.ent('pillow',-360,280,{p:14.4});b.ent('pillow',-26,280,{p:14.4});for(let i=0;i<4;i++)b.ent('sheep',-620+i*170,190-(i&1)*70,{n:i+6});b.ent('moth',-480,-110);b.ent('moth',-120,-60);b.ent('jar',-505,-236);b.line(-540,-250,-420,-250,4);
  b.flat(200).lamp(-120).hill(360,60).ent('snail',-180,-58,{r:0});b.slope(500,170);b.ent('boost',-420,-150,{hid:1});b.loop(84).flat(160).slope(200,-40).flat(1900);b.line(-1500,-24,-1240,-24,6);
  const W=b.W;W.tow={x:b.x-800,y:b.y};W.next={id:'lull2',x:b.x-800};b.done();W.start=[90,1080];return W},
 ink(){const b=new Build('ink',1900,1300);
  b.flat(420).lamp(-300);b.line(60-260,-24,200-260,-24,6);
  // only the paper knows
  b.demo(-200,60,'SOME THINGS EXIST ONLY ON PAPER. TRACE IT',Array.from({length:20},(_,i)=>{const t=i/19;return[30+t*440,8-sin(t*PI)*40]}));
  b.plat(8,2,496,{fn:t=>-sin(t*PI)*42,off:1,phantom:1,join:1});b.curve(t=>[60+t*380,-34-sin(t*PI)*42],10);b.gap(512).flat(280).lamp(-200);
  const c=Array.from({length:30},(_,i)=>{const a=-2.6+i/29*TAU;return[240+cos(a)*96,-108+sin(a)*84]});b.demo(-60,330,'CIRCLE THEM. PULL THE THREAD',c);
  for(let i=0;i<6;i++){const a=i/6*TAU;b.ent('moth',240+cos(a)*44,-108+sin(a)*40,{r:8})}b.flat(420).step(-70).flat(180).step(-70).flat(180);b.ent('snail',-90,0,{r:50});b.ent('snail',-280,70,{r:50});b.line(-150,-30,-40,-30,4);
  b.plat(-420,-210,200);b.star(-320,-330,'THE OWL',OWLP);
  // a door that reads
  b.demo(-60,190,'THE DOOR WANTS ITS SIGN',null).flat(230).wall(-46,{kind:'seal',glyph:'zigzag',h:300,w:44}).flat(140).lamp(-70);
  // the stacks: a climb
  b.line(30,-24,140,-24,6).flat(160);b.W.climb=b.x;b.plat(0,-130,150);b.plat(190,-250,150);b.plat(0,-370,150);b.plat(190,-490,150);b.ent('owl',300,-250);b.ent('owl',40,-370);b.ent('jar',70,-160);b.line(210,-290,320,-290,4);b.line(20,-410,130,-410,4);b.ent('moth',170,-440);
  b.flat(400).step(-600).flat(260).lamp(-180);b.plat(-150,-170,150);b.line(-130,-210,-20,-210,4);
  // paper floors
  b.demo(-40,220,'DRAW DOWN. HARD',[[96,-40],[98,60],[96,200],[97,390]],{solid:1});
  const dy=[0,150,300];b.flat(16);for(const d of dy)b.plat(0,d,176,{trap:1,bare:1,join:1});b.W.solids.push({x:b.x+168,y:b.y-700,w:44,h:1080,kind:'hard'});b.line(88,60,88,270,5);b.step(480).flat(420).lamp(-120);b.ent('jar',-160,-60);
  // the orrery
  b.curve(t=>[80+t*840,-70-sin(t*PI*3)*70],24);b.gap(1000);for(let i=0;i<4;i++)b.plat(-900+i*220,10,130,{mv:[i&1?0:56,i&1?74:26,.016+i*.002],ph:i*1.6});b.plat(-700,-230,170);b.plat(-380,-290,190);b.star(-280,-400,'THE HAND',HAND);b.ent('moth',-600,-110);b.ent('moth',-300,-130);b.ent('owl',-640,-230);
  b.flat(260).lamp(-190).slope(300,-120).flat(200);b.ent('snail',-80,0,{r:60});b.ent('owl',-240,0);
  b.demo(-120,220,'IT WANTS FOREVER',null).flat(260).wall(-46,{kind:'seal',glyph:'infinity',h:300,w:44}).flat(60).slope(420,260);b.line(-380,-250,-40,-50,10).loop(86).flat(40).wall(-20).loop(86).wall(0).flat(60).slope(260,-90);b.flat(300);b.W.trig.push({x:b.x-120,k:'road',cfg:'well',to:b.x+80});b.flat(300).lamp(-60);
  b.curve(t=>[20+t*620,-90-sin(t*PI)*170],18);b.pit(660,300);b.ent('pillow',-620,300,{p:15});b.ent('pillow',-26,300,{p:15});b.plat(-520,60,140);b.plat(-300,-60,140,{mv:[0,60,.018]});b.star(-320,-330,'THE CROWN',CROWN);for(let i=0;i<4;i++)b.ent('sheep',-520+i*120,160+(i&1)*60,{n:i+10});b.ent('owl',-230,-60);
  b.flat(300).lamp(-180).slope(260,60);b.demo(-40,240,'QUIETLY NOW',null).flat(260).wall(-46,{kind:'seal',glyph:'spiral',h:300,w:44}).flat(420);b.ent('door',-190,0,{go:'blot'});
  const W=b.done();W.start=[90,1300];return W},
 bell(){const b=new Build('bell',900,700);b.flat(820);const W=b.done();W.start=[150,700];W.arena=1;return W},
 blot(){const b=new Build('blot',900,700);b.flat(900);const W=b.done();W.start=[150,700];W.arena=1;return W},
 dawn(){const b=new Build('dawn',900,640);b.slope(400,-70).flat(200).slope(500,90);b.star(-500,-300,'YOU',RABBIT);const W=b.done();W.stars=[];W.start=[470,570];W.arena=1;return W}
};
