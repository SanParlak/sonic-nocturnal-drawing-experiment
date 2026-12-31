'use strict';
// Third person. The camera swings from side view to behind; the paper becomes a plan of the road ahead.
const ROADS={
 dream:{len:9200,theme:'lull',song:'road',c0:['#4a3596','#33267a'],c1:['#5cf0bc','#8c3a7c'],edge:'#d6ffe6',side:'#241a58',fog:'#8a559f',title:'THE LONG WAY ROUND'},
 moon:{len:17000,theme:'lull',song:'road',c0:['#23476e','#8a2f4c'],c1:['#ffd070','#a06a34'],edge:'#fffbe8',side:'#1b1842',fog:'#a75fa8',title:'MOONROAD'},
 chase:{len:15000,theme:'blot',song:'blot',c0:['#1a0f3e','#0e0a28'],c1:['#d8407a','#541a6a'],edge:'#ff9ac0',side:'#070616',fog:'#541a6a',boss:1,title:'CATCH IT'}};
const R={on:false};
// Every visit deals the road again: a shuffled hand of pieces, a new shape, and each world's own trick twice.
const PIECES={
 wave(z,q,p){for(let j=0;j<14;j++)p('ring',z+j*58,sin(j*.42+q()*.2)*104);return 860},
 gates(z,q,p){for(let j=0;j<3;j++){const g=(j&1?1:-1)*(46+q()*40);p('wall',z+j*300,0,0,{g,w:R.c.boss?92:104});p('ring',z+j*300,g);p('ring',z+j*300+40,g);p('ring',z+j*300-40,g)}return 940},
 slide(z,q,p){for(let j=0;j<3;j++){p('wall',z+j*340,0,0,{g:0,g0:0,mv:58,ph:q()*6,w:112});for(let k=0;k<3;k++)p('ring',z+j*340+k*46+30,0)}return 1040},
 foes(z,q,p){for(let j=0;j<5;j++)p(j&1?'moth':'sheep',z+j*150,(j&1?1:-1)*74,22,{n:j+1});for(let j=0;j<4;j++)p('ring',z+75+j*150,0);return 860},
 herd(z,q,p){const s=q()<.5?-1:1;for(let j=0;j<5;j++)p('sheep',z+j*66,(j-2)*46*s,22,{n:j+1});for(let j=0;j<6;j++)p('ring',z+420+j*48,s*60);return 800},
 lows(z,q,p){const s=q()*2-1;for(let j=0;j<2;j++){p('low',z+j*520,0,0);for(const k of[-60,0,60])p('ring',z+j*520+k,s*40,72)}return 900},
 swing(z,q,p){const s=q()*140-70;p('boost',z,s,0);for(let j=0;j<16;j++)p('ring',z+150+j*50,s*cos(j*.4));return 1060},
 helix(z,q,p){for(let j=0;j<11;j++){const a=j*.5;p('ring',z+j*66,sin(a)*96);p('ring',z+j*66,-sin(a)*96)}return 860},
 diamond(z,q,p){for(let j=0;j<=8;j++){const u=(1-abs(j-4)/4)*112;p('ring',z+j*62,u);if(j%8)p('ring',z+j*62,-u)}p('moth',z+248,0,22);return 700},
 steps(z,q,p){let s=q()<.5?-1:1;for(let j=0;j<3;j++){const H=34+j*22;p('slab',z+j*290,s*70,0,{L:230,hw:62,H});for(let k=0;k<5;k++)p('ring',z+j*290+70+k*36,s*70,H+26);s=-s}return 1060},
 bridge(z,q,p){p('slab',z,0,0,{L:620,hw:44,H:62});for(let k=0;k<11;k++)p('ring',z+80+k*48,0,88);for(const s of[-1,1])p('moth',z+330,s*104,22);return 860},
 leap(z,q,p){z=ceil(z/44)*44;p('slab',z,0,0,{L:264,hw:170,H:70});p('gap',z+264,0,0,{L:176});for(let k=0;k<9;k++)p('ring',z+150+k*40,0,k<4?96:96+sin((k-3)/6*PI)*34);return 760},
 gaps(z,q,p){for(let j=0;j<2;j++){const a=ceil((z+60+j*520)/44)*44;p('gap',a,0,0,{L:132});for(let k=0;k<7;k++)p('ring',a-90+k*52,(q()-.5)*20,28+sin(k/6*PI)*74)}return 1060},
 pinch(z,q,p){R.pin.push([z,z+640]);for(let k=0;k<12;k++)p('ring',z+30+k*50,sin(k*.8)*26);p('boost',z+200,0,0);return 860},
 bounce(z,q,p){const s=q()*120-60;for(let j=0;j<2;j++){p('pad',z+j*620,s*(j?-1:1),0);for(let k=1;k<11;k++){const t=k*5.2;p('ring',z+j*620+t*10.5,s*(j?-1:1),26+11.5*t-.21*t*t)}}return 1300},
 strike(z,q,p){let s=q()<.5?-1:1;for(let j=0;j<5;j++){p('drop',z+j*190,s*64,0,{sp:q()});for(let k=0;k<3;k++)p('ring',z+j*190-46+k*46,-s*70);s=-s}return 1080}};
const SIGN={dream:'herd',moon:'bounce',well:'strike',chase:'strike',wave:'pinch',drain:'bounce',bolt:'strike'};
const SHAPES=[[330,.0011,90,.0027,120,.0016,34],[210,.0024,120,.0011,70,.0021,30],[150,.0009,60,.0031,190,.0019,50],[460,.0007,60,.0022,-150,.0009,40],[260,.0015,170,.0033,90,.0028,46]];
const ROADTEX={};
// the road is cut from the same cloth as the ground: its top is the pattern, its side is the very cross-section you were running on
function texOf(w,h,f){let p=new PX(w,h).shade((x,y)=>f(x,y)),l=[{d:p.d,w,h}];while(l.length<5){const a=l[l.length-1],b=new PX(a.w>>1,a.h>>1);b.shade((x,y)=>{let r=0,g=0,u=0;for(let i=0;i<4;i++){const c=a.d[(y*2+(i>>1))*a.w+x*2+(i&1)];r+=c&255;g+=c>>8&255;u+=c>>16&255}return(255<<24|u>>2<<16|g>>2<<8|r>>2)>>>0});l.push({d:b.d,w:b.w,h:b.h})}return l}
const topTex=m=>ROADTEX[m]=ROADTEX[m]||texOf(512,320,(x,y)=>{const e=min(y,319-y);return e<10?MAT[m](x,e,floor(e*.8)):MAT[m](x,y+400,90)}),sideTex=(m,X,Y)=>m==='city'&&citySide(X,Y)||texOf(512,352,(x,y)=>MAT[m](x+X,y+Y,y));
function view2D(){const a=G.hero,c=G.cam,W=G.W,md=G.mode;let f=W.floorAt(a.x);if(f>VOID/2)f=a.y;const near=Scr.w/Scr.near;return{X:round(a.x),Y:round(f),fx:clamp((a.x-c.x)/c.w+.5,.1,.9),fy:clamp((f-c.y)/c.h+.5,.3,.92),q:clamp(near/c.w,.4,1.2),sx:c.x,mx:.68-c.x/W.w*.16,dy:clamp((W.start[1]-140-c.y)*.22,-90,130)}}
// what stood around you in the flat world stands at the roadside now
function localProps(m,z){const W=G.W,o=[];const add=(x,y,im,k)=>{if(abs(x-m.X)<460)o.push({z:z+x-m.X,h:m.Y-y,im,u:(k==='isle'?300:138)*(hash(x|0,5)<.5?-1:1),flat:1,isle:k==='isle'})};for(const d of W.deco)add(d.x,d.y,d.a);for(const l of W.lamps)add(l.x,l.y,W.real?City.im.lamp0:A.lamp[l.on?1:0]);for(const s of W.surfaces)if(s.kind==='isle'&&!s.off&&!s.rail&&!s.water&&!s.cloud&&!s.drum&&!s.fall&&!s.trap&&!s.orb&&s.x1-s.x0<420){const im=W.surfaceArt(s);add((s.x0+s.x1)/2,s.ay+s.dy+im.height,im,'isle')}return o}
const isleArt={};function isles(m){if(isleArt[m])return isleArt[m];return isleArt[m]=[18,26,34].map((n,i)=>{const s=new Surface(i*300,Array.from({length:n},(_,k)=>60-sin(k/n*PI)*8),{th:40});return World.prototype.surfaceArt.call({mat:m},s)})}
function startRoad(name,end,o={}){const c=ROADS[name],mat=MATOF[c.theme]||'quilt',play=!o.show&&G.hero&&G.W;keepFrame();if(c.gate)o={...o};const seen=Rec.d.rv=Rec.d.rv||{},n0=seen[name]||0;if(!o.show){seen[name]=n0+1;Rec.save()}
 const m=o.from2D&&play?view2D():null;let sd=(EMR.indexOf(name)+3)*131+n0*977;const q=()=>hash(sd++,name.length*7+n0);
 Object.assign(R,{on:true,name,c,z:420,oz:420,u:0,h:m?max(0,m.Y-G.hero.y):0,vh:m?-min(0,G.hero.vy):0,v:m?clamp(G.hero.speed,6,11):6,phi:1,end,opt:o,path:null,objs:[],pin:[],scn:[],t:0,seed:floor(q()*50),out:0,hurt:0,lean:0,win:0,bz:460,draw:null,combo:0,boostT:0,air:0,act:-99,mat,m,m1:null,sx:m?m.sx:200,sh:SHAPES[(n0+EMR.indexOf(name)+1)%SHAPES.length],mir:q()<.5?-1:1,top:topTex(mat),side:sideTex(mat,(m?m.X:500)-420,m?m.Y:400)});
 const put=(k,z,u,h=26,e)=>R.objs.push({k,z,u:u*R.mir,h,...e,...(e&&e.g!==undefined?{g:e.g*R.mir}:{})});
 let z=1300,bag=[],last='';const sg=SIGN[name],pool=Object.keys(PIECES).filter(k=>!(c.no||[]).includes(k));
 while(z<c.len-1000){if(!bag.length){bag=pool.filter(k=>k!==sg);for(let i=bag.length-1;i>0;i--){const j=floor(q()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}bag.splice(1+floor(q()*2),0,sg);bag.splice(5+floor(q()*3),0,sg)}let k=bag.shift();if(k===last)k='wave';last=k;const l=PIECES[k](z,q,put);if(q()<.4&&!c.gate)put('arch',z+l*.4,0,0);z+=l+70}
 R.objs=R.objs.filter(o=>o.z<c.len-420);R.gap=R.objs.filter(o=>o.k==='gap');R.slab=R.objs.filter(o=>o.k==='slab');R.objs.sort((a,b)=>a.z-b.z);
 if(c.gate){for(const z of TOWERS)R.scn.push({z,u:0,h:0,im:City.im.tower,sc:3.55,tower:1});for(let x=700;x<c.len;x+=420)for(const s of[-1,1])R.scn.push({z:x,u:s*172,h:0,im:City.im.lamp1,sc:2.2,lamp:1})}else{const D=A.deco[LOOK[mat].deco],I=isles(mat);for(let x=900;x<c.len-300;x+=62+q()*50){const s=q()<.5?-1:1;R.scn.push({z:x,u:s*143,h:0,im:D[floor(q()*D.length)]})}for(let x=1100;x<c.len-300;x+=640)for(const s of[-1,1])R.scn.push({z:x,u:s*150,h:0,im:A.lamp[1],lamp:1});for(let x=700;x<c.len+700;x+=230+q()*200){const s=q()<.5?-1:1,im=I[floor(q()*3)];R.scn.push({z:x,u:s*(330+q()*260),h:q()*210-110,im,isle:1})}}
 if(m)R.scn.push(...localProps(m,420));R.scn.sort((a,b)=>b.z-a.z);
 G.mode='road';if(G.super)G.prevSong=c.song;else Snd.play(c.song);roadEmerald(name);say(c.title,'');G.ink=100}
const roadE=z=>smooth((z-1000)/900)*smooth((R.c.len-200-z)/900),
 // near both ends the road keeps the hills of the flat world
 ground2D=(m,X)=>{const f=G.W.floorAt(clamp(X,20,G.W.w-20));return f>VOID/2?0:clamp(m.Y-f,-120,120)},
 roadX=z=>{const s=R.sh;return roadE(z)*R.mir*(R.c.gate?.3:1)*(sin(z*s[1]+R.seed)*s[0]+sin(z*s[3])*s[2])},
 roadY=z=>{const s=R.sh;let y=roadE(z)*(R.c.gate?.4:1)*(sin(z*s[5])*s[4]+sin(z*.0041+1)*s[6]);if(R.m&&z<900)y+=ground2D(R.m,R.m.X+z-420)*(1-smooth((z-520)/300));if(R.m1&&z>R.zE-420)y+=ground2D(R.m1,R.m1.X+z-R.zE)*smooth((z-R.zE+380)/280);return y},
 roadW=z=>{let w=160;for(const[a,b]of R.pin)w=min(w,160-86*smooth((z-a+160)/160)*smooth((b+160-z)/160));return w},
 inGap=z=>R.gap.some(g=>z>g.z&&z<g.z+g.L),slabH=(s,z)=>z<s.z||z>s.z+s.L?0:s.H*min(1,(z-s.z)/60),
 roadFloor=(z,u)=>{let f=inGap(z)?-999:0;for(const s of R.slab)if(z>=s.z&&z<=s.z+s.L&&abs(u-s.u)<s.hw+8)f=max(f,slabH(s,z));return f};
function roadFall(){const f=roadFloor(R.z,R.u);if(!R.air&&f<R.h-7)R.air=1,R.vh=0;if(R.air){R.vh-=.42;R.h+=R.vh;if(R.vh<=0&&R.h<=f){R.h=f;R.vh=0;R.air=0}if(R.h<-150){if(!R.hurt)roadHurt();R.h=-140;R.vh=13.6;R.v=9;Snd.sfx('spring')}}else R.h=R.h<f-1?lerp(R.h,f,.5):f}
function roadLeave(){ // look ahead to exactly where the flat world will pick him up
 R.out=1;let v=R.v,z=R.z;for(let i=0;i<82;i++){v=lerp(v,8,.05);z+=v}R.zE=z;R.gap=[];if(R.opt.land){const md=G.mode;R.opt.land();G.mode='play';const k=viewK();G.cam.w=Scr.w/k;G.cam.h=Scr.h/k;snapCam();moveCam(0);R.m1=view2D();G.mode=md;const X=R.m1.X-R.zE;R.side=sideTex(R.mat,X,R.m1.Y);R.sx=R.sx%720;R.sx0=R.sx;R.scn=R.scn.filter(s=>s.z<R.zE-500).concat(localProps(R.m1,R.zE));R.scn.sort((a,b)=>b.z-a.z)}}
function tickRoad(){R.t++;tickEmerald();const k=G.stick[0];if(k||R.path)R.act=R.t;
 if(R.z>R.c.len&&!R.out)roadLeave();
 if(R.out){R.out++;if(R.hurt)R.hurt--;R.phi=smooth(R.out/70);R.v=lerp(R.v,8,.05);R.oz=R.z;R.z+=R.v;R.u*=.93;if(R.out===16){R.vh=7;R.air=1}roadFall();R.sx+=R.v*R.phi;if(R.out>82){R.on=false;keepFrame();R.end()}return}
 if(R.t===48&&!R.air&&!R.opt.show){R.vh=7.6;R.air=1;Snd.sfx('spin')}
 R.phi=1-smooth((R.t-26)/90);R.sx+=R.v*R.phi;R.v=toward(R.v,(R.boostT>0?17:R.path?13.5:G.super?14:10.5),R.boostT>0?.5:.12);if(R.boostT)R.boostT--;R.oz=R.z;R.z+=R.v;const ou=R.u;
 if(R.path){const p=R.path;let i=0;while(i<p.length-2&&p[i+1][0]<R.z)i++;const a=p[i],b=p[i+1],t=clamp((R.z-a[0])/((b[0]-a[0])||1),0,1);const tu=lerp(a[1],b[1],t);R.u+=(tu-R.u)*.42;if(R.t%3===0)Snd.pen(clamp(.5-R.u/300,0,1),.7);if(R.z>=p[p.length-1][0]){R.path=null}}
 else R.u+=k*6.4;const lim=max(24,roadW(R.z)-14);R.u=clamp(R.u,-lim,lim);R.lean=lerp(R.lean,clamp((R.u-ou)*.16,-1,1),.2);
 // a line, a boost or the gold light carries him over a hole
 if(!R.air&&(R.path||R.boostT>0||G.super)&&R.gap.some(g=>g.z>R.z&&g.z-R.z<R.v*1.6)){R.vh=8;R.air=1;Snd.sfx('jump')}
 roadFall();if(R.hurt)R.hurt--;G.ink=min(100,G.ink+.7);
 if(R.c.boss){const left=R.c.len-R.z;R.bz=lerp(R.bz,left<1500?170:430+sin(R.t*.03)*60,.02);R.bu=sin(R.t*.031)*90}
 for(const o of R.objs){if(o.mv)o.g=sin(R.t*.03+o.ph)*o.mv;if(o.k==='drop'&&!o.dn&&o.z-R.z<300){o.dn=1;o.t0=R.t;Snd.sfx(R.mat==='glass'?'thunder':'pop')}
  if(o.got||o.z<R.z-30)continue;if(o.z>R.z+640)break;if(o.z>R.z+80)continue;const dz=o.z-R.z,du=o.u-R.u;if(abs(dz)>R.v*.6+12&&!(R.path&&o.k==='ring'&&abs(dz)<36))continue;
  if(o.k==='ring'){if(abs(du)<(R.path?40:28)&&abs(o.h-R.h-24)<44){o.got=1;G.rings++;R.combo++;nearEm(.013);G.ringN=(G.ringN||0)+1;Snd.sfx('ring',G.ringN);G.score+=10+(R.path?10:0)}}
  else if(o.k==='moth'||o.k==='sheep'){if(abs(du)<42&&R.h<50){o.got=1;if(R.path||R.air||R.boostT||G.over||G.super){Snd.sfx('pop',G.hit++);G.hitT=60;G.kills++;G.score+=200;G.shake=4;nearEm(.03);R.burst={t:12,u:o.u}}else roadHurt()}}
  else if(o.k==='wall'){if(dz>0)continue;o.got=1;if(abs(R.u-o.g)>o.w*.5+4&&R.h<96)roadHurt(1);else{G.score+=100;nearEm(.02);Snd.sfx('star',G.ringN%5)}}
  else if(o.k==='low'){if(dz>0)continue;o.got=1;if(R.h<20)roadHurt()}
  else if(o.k==='drop'){if(dz>0)continue;o.got=1;if(abs(du)<36&&R.h<44)roadHurt();else nearEm(.012)}
  else if(o.k==='pad'&&abs(du)<48&&R.h<14){o.got=1;R.vh=11.5;R.air=1;Snd.sfx('spring');G.shake=4}
  else if(o.k==='boost'&&abs(du)<44&&R.h<10){o.got=1;R.boostT=70;Snd.sfx('boost');G.shake=5}}}
function roadHurt(){if(R.hurt||G.super)return;loseEmerald();R.hurt=70;R.v=4;R.path=null;G.shake=9;Snd.sfx('hurt');G.rings-=min(G.rings,10);R.combo=0}
function roadTap(){if(!R.air&&!R.out){R.act=R.t;R.vh=7.4;R.air=1;Snd.sfx('jump')}}
// pad (px) <-> road plan
const roadPad=(w,h)=>{const top=1150,b=.84;return{to:(z,u)=>[w/2+u*(w*.42/160),h*b-(z-R.z)/top*h*b*.98],from:(x,y)=>[R.z+(h*b-y)/(h*b*.98)*top,clamp((x-w/2)/(w*.42/160),-146,146)]}};
function roadCast(pts){const q=[[R.z,R.u]];for(const p of pts)if(p[0]>q[q.length-1][0]+4)q.push(p);const xs=pts.map(p=>p[1]),s=readStroke(pts.map(p=>[p[1],-p[0]*.4]));
 if(s.kind==='infinity'){R.boostT=150;G.over=150;Snd.sfx('boost');say(MOVES.infinity,'');G.flash=.4}
 if(q.length<3)return;R.path=q;const l=pathLen(pts.map(p=>[p[1],p[0]*.5]));Snd.sfx('go',G.chain%6);G.words.push({kind:'free',p:s.p.map(q=>[q[0]-s.x0,q[1]-s.y0]),w:s.w,h:s.h});if(s.kind!=='infinity')say(max(...xs)-min(...xs)>90?'RACING LINE':'SLIPSTREAM','')}
let rp=null,rc=null;
const fogMix=(c,fg,f)=>{const i=256-f;return(255<<24|(((c&0xff00ff)*i+(fg&0xff00ff)*f)>>>8)&0xff00ff|(((c&0xff00)*i+(fg&0xff00)*f)>>>8)&0xff00)>>>0};
// perspective-correct textured triangle: v = [x, y, 1/z, s/z, t/z]
function texTri(p,A1,B1,C1,tx,fg,f,sh){const den=(B1[0]-A1[0])*(C1[1]-A1[1])-(C1[0]-A1[0])*(B1[1]-A1[1]);if(abs(den)<.01)return;const w=p.w,h=p.h,gx=[],gy=[];for(let i=2;i<5;i++){const a=B1[i]-A1[i],b=C1[i]-A1[i];gx.push((a*(C1[1]-A1[1])-b*(B1[1]-A1[1]))/den);gy.push((b*(B1[0]-A1[0])-a*(C1[0]-A1[0]))/den)}
 const V=[A1,B1,C1],sa=abs((B1[3]/B1[2]-A1[3]/A1[2])*(C1[4]/C1[2]-A1[4]/A1[2])-(C1[3]/C1[2]-A1[3]/A1[2])*(B1[4]/B1[2]-A1[4]/A1[2])),lv=clamp(round(Math.log2(max(1,sa/abs(den)))*.5+.1),0,4),t=tx[lv],d=t.d,tw=t.w,mk=tw-1,th=t.h-1,s1=1<<lv,out=p.d;
 const y0=max(0,ceil(min(A1[1],B1[1],C1[1])-.5)),y1=min(h-1,ceil(max(A1[1],B1[1],C1[1])-.5)-1);for(let y=y0;y<=y1;y++){const yy=y+.5;let l=1e9,r=-1e9;for(let i=0;i<3;i++){const a=V[i],b=V[(i+1)%3];if(a[1]<=yy!==b[1]<=yy){const x=a[0]+(yy-a[1])/(b[1]-a[1])*(b[0]-a[0]);if(x<l)l=x;if(x>r)r=x}}
  const x0=max(0,round(l)),x1=min(w,round(r));if(x1<=x0)continue;const dx=x0+.5-A1[0],dy=yy-A1[1];let iz=A1[2]+gx[0]*dx+gy[0]*dy,sz=A1[3]+gx[1]*dx+gy[1]*dy,tz=A1[4]+gx[2]*dx+gy[2]*dy;for(let x=x0,k=y*w+x0;x<x1;x++,k++){const z=1/iz,S=floor(sz*z/s1)&mk,T=tz*z/s1;let c=d[(T<0?0:T>th?th:T|0)*tw+S];if(sh!==256)c=(255<<24|(((c&0xff00ff)*sh)>>>8)&0xff00ff|(((c&0xff00)*sh)>>>8)&0xff00)>>>0;out[k]=f?fogMix(c,fg,f):c;iz+=gx[0];sz+=gx[1];tz+=gx[2]}}}
function drawRoad(g,w,h){const c=R.c,ph=R.phi*PI/2,slow=G.slow,F=h*.92,M=R.out?R.m1:R.m,q2=M?M.q:1,D=lerp(168-(R.boostT?18:0),F/q2,R.phi),camH=lerp(92+slow*110,16,R.phi),hy=lerp(.40-slow*.12,.5,R.phi),fx=-sin(ph),fz=cos(ph),rx=cos(ph),rz=sin(ph),hh=max(R.h,-60);
 const heroX=roadX(R.z)+R.u,heroY=roadY(R.z)+R.h,ty=roadY(R.z)+hh*.4*(1-R.phi),ax=lerp(roadX(R.z)*.5+roadX(R.z+260)*.5+R.u*.84,heroX,R.phi),cam=[ax-fx*D,ty+camH,R.z-fz*D],pt=lerp(.16+slow*.2,0,R.phi),cp=cos(pt),sp=sin(pt);
 const view=(x,y,z)=>{x-=cam[0];y-=cam[1];z-=cam[2];const X=x*rx+z*rz,Z=x*fx+z*fz;return[X,y*cp+Z*sp,Z*cp-y*sp]},N=14;let ox=0,oy=0;const proj=v=>[w/2+v[0]*F/v[2]+ox,h*hy-v[1]*F/v[2]+oy];
 // start and finish exactly where the flat camera has him
 {const p=proj(view(heroX,roadY(R.z),R.z)),k=R.phi*R.phi;ox=((M?M.fx:.42)*w-p[0])*k;oy=((M?M.fy:.68)*h-p[1])*k}
 if(!rp||rp.w!==w||rp.h!==h){rp=new PX(w,h);rc=mkCanvas(w,h)}rp.d.fill(0);
 const head=(roadX(R.z+500)-roadX(R.z))*.5,sx=R.out&&R.m1?lerp(R.sx,R.m1.sx,R.phi):R.sx;drawSky(g,w,h,c.theme,{x:sx+head*(1-R.phi)+R.t*.2*(M?0:1),moonX:lerp(.5-head*.0004,M?M.mx:.68,R.phi),moonY:lerp(.24,.3,R.phi),hz:hy,flat:R.phi,dy:M?M.dy:0});
 const raw=(P,col)=>{let v=P.map(p=>view(...p)),o=[];for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length],A1=a[2]>=N,B1=b[2]>=N;if(A1)o.push(a);if(A1!==B1){const t=(N-a[2])/(b[2]-a[2]);o.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t),N])}}if(o.length>2)rp.poly(o.map(proj),col)},quad=raw;
 const tq=(P,T,tx,fg,f,sh=256)=>{const v=P.map((p,i)=>[...view(...p),...T[i]]),o=[];for(let i=0;i<4;i++){const a=v[i],b=v[(i+1)%4],A1=a[2]>=N,B1=b[2]>=N;if(A1)o.push(a);if(A1!==B1){const t=(N-a[2])/(b[2]-a[2]);o.push(a.map((e,k)=>k===2?N:lerp(e,b[k],t)))}}if(o.length<3)return;const s=o.map(a=>{const p=proj(a),i=1/a[2];return[p[0],p[1],i,a[3]*i,a[4]*i]});for(let i=1;i<s.length-1;i++)texTri(rp,s[0],s[i],s[i+1],tx,fg,f|0,sh)};
 const pr=(x,y,z)=>{const v=view(x,y,z);return v[2]<N?null:[...proj(v),F/v[2]]},nr=1-R.phi,
  prop=(s,back)=>{const dz=s.z-R.z;if(!!s.isle!==back||dz>(s.tower?9000:1700)||dz<-(R.phi>.15?w/q2:40))return;const u=s.flat?s.u*nr:s.u*(s.isle?1:roadW(s.z)/160),x=roadX(s.z)+u,p=pr(x,roadY(s.z)*(s.isle&&!s.flat?.6:1)+s.h,s.z);if(!p||p[0]<-300||p[0]>w+300||p[2]>7)return;const k=p[2]*(s.sc||1),a=s.tower?clamp((9000-dz)/3000,0,1):clamp((1700-dz)/500,0,1)*(!s.flat&&R.phi>.3?clamp((.8-R.phi)*2,0,1):1);if(a<=0)return;g.globalAlpha=a;if(s.lamp&&k>.12){g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,round(p[0]-60*k),round(p[1]-108*k),round(120*k),round(120*k));g.globalCompositeOperation='source-over'}g.drawImage(s.im,round(p[0]-s.im.width*k/2),round(p[1]-s.im.height*k),ceil(s.im.width*k),ceil(s.im.height*k));g.globalAlpha=1};
 for(const s of R.scn)prop(s,true);
 const S=44,far=36,z0=floor((R.z-(R.phi>.02?w/q2*.75*R.phi+90:90))/S),n=R.phi>.4?ceil(w/q2*1.6/S)+8:far,fog=u32(c.fog),tp=R.top,sd=R.side,Wd=z=>lerp(roadW(z),13,smooth(R.phi)),dep=lerp(90,350,R.phi),edge=u32(c.edge),wE=u32(c.wallE||(c.boss?'#ff5a8c':'#ffb870'));
 for(let k=n;k>=0;k--){const i=z0+k,a=i*S,b=a+S;if(a<-900||a>c.len+1700)continue;const xa=roadX(a),xb=roadX(b),ya=roadY(a),yb=roadY(b),f=clamp((a-R.z-560)/1000,0,.84)*nr,ff=f*256|0,W=Wd(a),W2=Wd(b),gp=inGap(a+S/2),tz=a&511,tz2=tz+S,tk=20*nr;
  if(!gp){tq([[xa+W,ya,a],[xb+W2,yb,b],[xb+W2-tk,yb-dep,b],[xa+W-tk,ya-dep,a]],[[tz,0],[tz2,0],[tz2,dep],[tz,dep]],sd,fog,ff,256-90*nr|0);
   if(inGap(a-S/2))tq([[xa-W,ya,a],[xa+W,ya,a],[xa+W-20,ya-90,a],[xa-W+20,ya-90,a]],[[0,0],[W*2,0],[W*2,90],[0,90]],sd,fog,ff,200)}
  if(c.wave&&R.phi<.24){const gr=smooth((.24-R.phi)/.24),cr=[[30,-60],[150,60],[190,190],[120,300],[10,340],[-70,300]].map(v=>[W+30+(v[0]-30)*gr,-60+(v[1]+60)*gr]),bw=sin(a*.004+R.t*.03)*16;for(let m=0;m<5;m++){const p=cr[m],q=cr[m+1],K=[['#178a90','#1fa79b'],['#1fa79b','#46b3ae'],['#46b3ae','#8fe0cc'],['#8fe0cc','#c8f4e4'],['#fffdf4','#fff0d8']][m];quad([[xa+p[0]+bw,ya+p[1],a],[xa+q[0]+bw,ya+q[1],a],[xb+q[0]+bw,yb+q[1],b],[xb+p[0]+bw,yb+p[1],b]],mix32(u32(K[(i+(m&1))&1]),fog,f))}}
  if(!gp)tq([[xa-W,ya,a],[xa+W,ya,a],[xb+W2,yb,b],[xb-W2,yb,b]],[[tz,0],[tz,320],[tz2,320],[tz2,0]],tp,fog,ff,lerp(214,256,R.phi)|0);
  if(c.gate&&R.phi<.5){const io=mix32(u32('#c8452c'),fog,f),H1=bridgeH(a),H2=bridgeH(b);for(const e of[-1,1]){const X=xa+e*(W+14),X2=xb+e*(W2+14);quad([[X,ya,a],[X,ya+26,a],[X2,yb+26,b],[X2,yb,b]],io);quad([[X,ya+30,a],[X,ya+35,a],[X2,yb+35,b],[X2,yb+30,b]],io);quad([[X,ya+H1,a],[X,ya+H1+15,a],[X2,yb+H2+15,b],[X2,yb+H2,b]],io);if(i%4===0)quad([[X-1.6,ya,a],[X+1.6,ya,a],[X+1.6,ya+H1,a],[X-1.6,ya+H1,a]],io)}}
  for(const s of R.slab)if(s.z<b&&s.z+s.L>a){const a1=max(a,s.z),b1=min(b,s.z+s.L),cut=s.z+60,seg=(p,q)=>{const hp=slabH(s,p),hq=slabH(s,q),H=s.hw>150?Wd(p):min(s.hw,Wd(p)),L=s.hw>150?0:s.u,x1=roadX(p)+L,x2=roadX(q)+L,y1=roadY(p),y2=roadY(q),t1=p-a+tz,t2=q-a+tz;for(const e of cam[0]>x1?[-1,1]:[1,-1])tq([[x1+e*H,y1+hp,p],[x2+e*H,y2+hq,q],[x2+e*H,y2,q],[x1+e*H,y1,p]],[[t1,0],[t2,0],[t2,max(8,hq)],[t1,max(8,hp)]],sd,fog,ff,170);tq([[x1-H,y1+hp,p],[x1+H,y1+hp,p],[x2+H,y2+hq,q],[x2-H,y2+hq,q]],[[t1,0],[t1,320],[t2,320],[t2,0]],tp,fog,ff);for(const e of[-1,1])quad([[x1+e*H,y1+hp+1,p],[x1+e*(H-5),y1+hp+1,p],[x2+e*(H-5),y2+hq+1,q],[x2+e*H,y2+hq+1,q]],mix32(edge,fog,f))};if(cut>a1&&cut<b1){seg(cut,b1);seg(a1,cut)}else seg(a1,b1)}
  for(const o of R.objs){if(o.z<a||o.z>=b||(R.phi<.4&&o.z<R.z-24&&o.k!=='arch'))continue;const x=roadX(o.z),y=roadY(o.z);if(o.k==='wall'){const H=120,w1=Wd(o.z);for(const[u0,u1]of[[-w1,o.g-o.w/2],[o.g+o.w/2,w1]])if(u1-u0>4){quad([[x+u0,y,o.z],[x+u1,y,o.z],[x+u1,y+H,o.z],[x+u0,y+H,o.z]],wE);tq([[x+u0+4,y+H-6,o.z],[x+u1-4,y+H-6,o.z],[x+u1-4,y,o.z],[x+u0+4,y,o.z]],[[u0+200,16],[u1+200,16],[u1+200,130],[u0+200,130]],sd,fog,ff,150)}}
   if(o.k==='low'){const w1=Wd(o.z);quad([[x-w1,y,o.z],[x+w1,y,o.z],[x+w1,y+24,o.z],[x-w1,y+24,o.z]],u32('#fff2d0'));quad([[x-w1,y+6,o.z],[x+w1,y+6,o.z],[x+w1,y+10,o.z],[x-w1,y+10,o.z]],u32('#f2314f'));quad([[x-w1,y+24,o.z],[x+w1,y+24,o.z],[x+w1,y+24,o.z+12],[x-w1,y+24,o.z+12]],u32('#cda878'))}
   if(o.k==='drop'&&o.z-R.z<760){const X=x+o.u,dn=o.dn?R.t-o.t0:-1,hot=G.T&8?u32('#ffffff'):wE,r=dn<0?40:34;if(dn<14)for(const[p,q]of[[r,r-6]])for(let m=0;m<10;m++){const t=m/10*TAU,t2=t+.42;quad([[X+cos(t)*p,y+2,o.z+sin(t)*p],[X+cos(t2)*p,y+2,o.z+sin(t2)*p],[X+cos(t2)*q,y+2,o.z+sin(t2)*q],[X+cos(t)*q,y+2,o.z+sin(t)*q]],hot)}
    if(dn>=0&&R.mat!=='glass'){const H=max(0,(12-dn)*34),s=27,top=y+H+50;tq([[X-s,top,o.z],[X+s,top,o.z],[X+s,y+H,o.z],[X-s,y+H,o.z]],[[60,0],[114,0],[114,50],[60,50]],sd,fog,ff);tq([[X-s,top,o.z],[X+s,top,o.z],[X+s,top,o.z+40],[X-s,top,o.z+40]],[[0,40],[54,40],[54,80],[0,80]],tp,fog,ff)}}
   if(o.k==='arch'&&R.phi<.6){const q=mix32(edge,fog,f);let p=null;for(let m=0;m<=14;m++){const an=m/14*PI,A1=[x+cos(an)*198,y+sin(an)*210],B1=[x+cos(an)*182,y+sin(an)*192];if(p)quad([[...p[0],o.z],[...A1,o.z],[...B1,o.z],[...p[1],o.z]],m&1?q:mix32(u32(c.c1[1]),fog,f));p=[A1,B1]}}
   if(o.k==='boost'){const X=x+o.u,Y=y+2;for(let m=0;m<3;m++)quad([[X-34,Y,o.z+m*20-20],[X,Y,o.z+m*20-4],[X+34,Y,o.z+m*20-20],[X,Y,o.z+m*20+8]],m===((G.T>>2)%3)?u32('#ffffff'):u32('#3fd6ff'))}}}
 rc.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rp.d.buffer),w,h),0,0);g.drawImage(rc,0,0);
 for(const s of R.scn)prop(s,false);
 const line=R.draw||R.path;if(line)for(let i=0;i<line.length-1;i++){const a=line[i],b=line[i+1];for(let k=0;k<4;k++){const z=lerp(a[0],b[0],k/4),u=lerp(a[1],b[1],k/4);if(z<R.z)continue;const p=pr(roadX(z)+u,roadY(z)+3+max(0,roadFloor(z,u)),z);if(p){const s=max(1,round(p[2]*7));g.fillStyle=k&1?'#8ff6ff':'#fff';g.fillRect(round(p[0]-s/2),round(p[1]-s/2),s,max(1,s>>1))}}}
 for(let i=R.objs.length-1;i>=0;i--){const o=R.objs[i];if(o.got&&o.k!=='pad'&&o.k!=='drop'||o.z>R.z+1500||o.z<R.z-(R.phi>.2?w:60)||!['ring','moth','sheep','pad','drop'].includes(o.k))continue;
  if(o.k==='drop'){if(R.mat!=='glass'||!o.dn||R.t-o.t0>26)continue;const p=pr(roadX(o.z)+o.u,roadY(o.z),o.z);if(!p)continue;let X=p[0];g.fillStyle=R.t&2?'#fff':'#ffe060';for(let y=p[1];y>0;y-=6){const z=max(2,round(7*p[2]*(1-(R.t-o.t0)/30)));g.fillRect(round(X-z/2),round(y-6),z,7);X+=(hash(y|0,o.t0)-.5)*14}g.globalCompositeOperation='lighter';const q=round(120*p[2]);g.drawImage(A.glow.gold,round(p[0]-q/2),round(p[1]-q/2),q,q);g.globalCompositeOperation='source-over';continue}
  const p=pr(roadX(o.z)+o.u,roadY(o.z)+o.h,o.z);if(!p)continue;const im=o.k==='ring'?A.ring[(G.T>>2)&7]:o.k==='pad'?skin('pillow')[o.got?1:0]:o.k==='moth'?skin('moth')[(G.T>>4)&3]:skin('sheep')[(G.T>>4)&1],s=p[2]*(o.k==='pad'?1.9:1.5);g.drawImage(im,round(p[0]-im.width*s/2),round(p[1]-im.height*s*(o.k==='pad'?.9:.5)),round(im.width*s),round(im.height*s))}
 if(c.boss&&R.phi<.7){const z=R.z+R.bz,p=pr(roadX(z)+R.bu,roadY(z)+80+sin(R.t*.06)*12,z);if(p){const s=p[2]*1.5,im=drawInk(G.T,{hot:R.c.len-R.z<1500});g.drawImage(im,round(p[0]-105*s),round(p[1]-84*s),round(210*s),round(168*s));g.save();g.translate(p[0],p[1]);g.scale(s,s);inkFace(g,0,0,R.c.len-R.z<1500,0,30);g.restore()}}
 if(R.em&&!R.em.had&&!R.em.got&&R.em.lost<90||R.em&&!R.em.had&&!R.em.got&&!R.em.lost){const e=R.em,p=pr(roadX(e.z)+e.u,roadY(e.z)+e.h,e.z);if(p){const s=p[2]*1.9,q=round(150*s);g.globalCompositeOperation='lighter';g.drawImage(A.glow.big,round(p[0]-q/2),round(p[1]-q/2),q,q);g.globalCompositeOperation='source-over';const im=A.em[e.i];g.drawImage(im,round(p[0]-17*s),round(p[1]-16*s),round(34*s),round(32*s));if((G.T>>3)%3===0){g.fillStyle='#fff';g.fillRect(round(p[0]+8*s),round(p[1]-14*s),max(2,round(4*s)),max(1,round(s)))}}}
 // him
 const p=pr(heroX,heroY,R.z);if(p){const sh=R.h>-1&&pr(heroX,roadY(R.z)+1+max(0,roadFloor(R.z,R.u)),R.z);g.fillStyle='rgba(8,6,30,.45)';if(sh)g.fillRect(round(sh[0]-14*sh[2]),round(sh[1]-2),round(28*sh[2]),max(2,round(4*sh[2]))),g.fillRect(round(sh[0]-10*sh[2]),round(sh[1]-4),round(20*sh[2]),max(2,round(8*sh[2])));
  const s=p[2],f=floor(R.z*.034)&7,air=R.air,side=R.phi>.5,im=air?HH().ball[(G.T>>1)&7]:side?(R.v>8.5?HH().dash[(G.T>>1)&3]:HH().run[f]):R.path||R.boostT?(R.lean<-.35?HH().backL:R.lean>.35?HH().backR:HH().back)[(G.T>>1)&7]:(R.lean<-.35?HH().backL:R.lean>.35?HH().backR:HH().back)[f];
  if(R.path||R.boostT||G.super){g.globalCompositeOperation='lighter';const q=round(110*s);g.drawImage(G.super?A.glow.gold:A.glow.cyan,round(p[0]-q/2),round(p[1]-18*s-q/2),q,q);g.globalCompositeOperation='source-over'}
  if(!(R.hurt&&R.hurt&4))g.drawImage(im,round(p[0]-im.width*s/2),round(p[1]-52*s),round(im.width*s),round(im.height*s));
  if(R.burst&&--R.burst.t>0){g.fillStyle='#fff';for(let i=0;i<10;i++){const a=i*.63,r=(13-R.burst.t)*7;g.fillRect(p[0]+cos(a)*r,p[1]-20*s+sin(a)*r,4,4)}}}
 if((R.boostT>0||R.path)&&R.phi<.3){g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<16;i++){const a=hash(i,G.T>>1)*TAU,r=w*(.3+hash(i+40,G.T>>1)*.4);g.save();g.translate(w/2,h*hy);g.rotate(a);g.fillRect(r,0,20+hash(i,9)*24,1);g.restore()}}}
function drawRoadPad(g,w,h){const m=roadPad(w,h);g.lineWidth=2;for(const s of[-1,1]){g.strokeStyle='rgba(223,232,255,.8)';g.beginPath();for(let i=0;i<=20;i++){const q=m.to(R.z+i*62-160,s*roadW(R.z+i*62-160));g.lineTo(q[0]+jit(i,s),q[1])}g.stroke()}
 g.strokeStyle='rgba(223,232,255,.13)';g.lineWidth=1;for(let i=0;i<16;i++){const z=ceil(R.z/88)*88+i*88-176,a=m.to(z,-160),b=m.to(z,160);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
 for(const o of R.objs){if(o.got||o.z+(o.L||0)<R.z-120||o.z>R.z+1250)continue;const q=m.to(o.z,o.u);if(o.k==='ring'){g.strokeStyle='#ffd45c';g.lineWidth=2;g.beginPath();g.arc(q[0],q[1],5,0,TAU);g.stroke()}
  else if(o.k==='wall'){g.strokeStyle='#ff7aa8';g.lineWidth=7;g.lineCap='round';for(const[a,b]of[[-156,o.g-o.w/2],[o.g+o.w/2,156]])if(b-a>8){g.beginPath();g.moveTo(...m.to(o.z,a));g.lineTo(...m.to(o.z,b));g.stroke()}}
  else if(o.k==='low'){g.strokeStyle='#fff2d0';g.lineWidth=2;g.setLineDash([8,6]);g.beginPath();g.moveTo(...m.to(o.z,-156));g.lineTo(...m.to(o.z,156));g.stroke();g.setLineDash([])}
  else if(o.k==='slab'){const a=m.to(o.z,o.u-min(o.hw,156)),b=m.to(o.z+o.L,o.u+min(o.hw,156));g.fillStyle='rgba(255,255,255,.09)';g.fillRect(a[0],b[1],b[0]-a[0],a[1]-b[1]);g.strokeStyle='#eaf0ff';g.lineWidth=2.2;g.strokeRect(a[0],b[1],b[0]-a[0],a[1]-b[1]);const y=m.to(o.z+60,0)[1];g.beginPath();for(let x=a[0]+6;x<b[0];x+=12){g.moveTo(x,a[1]);g.lineTo(x,y)}g.stroke()}
  else if(o.k==='gap'){const a=m.to(o.z,-157),b=m.to(o.z+o.L,157);g.fillStyle='#0a1236';g.fillRect(a[0],b[1],b[0]-a[0],a[1]-b[1]);g.strokeStyle='#ffb0a0';g.lineWidth=2.4;g.beginPath();for(const y of[a[1],b[1]])for(let x=a[0];x<b[0];x+=20){g.moveTo(x,y);g.lineTo(x+10,y+(y===a[1]?-6:6));g.lineTo(x+20,y)}g.stroke()}
  else if(o.k==='drop'){g.strokeStyle=G.T&8?'#fff':'#ff7aa8';g.lineWidth=2.4;g.beginPath();g.arc(q[0],q[1],17,0,TAU);g.moveTo(q[0]-7,q[1]-7);g.lineTo(q[0]+7,q[1]+7);g.moveTo(q[0]+7,q[1]-7);g.lineTo(q[0]-7,q[1]+7);g.stroke()}
  else if(o.k==='pad'){g.strokeStyle='#a8f0a0';g.lineWidth=3;g.beginPath();g.ellipse(q[0],q[1],24,8,0,0,TAU);g.moveTo(q[0]-8,q[1]-14);g.lineTo(q[0],q[1]-22);g.lineTo(q[0]+8,q[1]-14);g.stroke()}
  else if(o.k==='moth'||o.k==='sheep')doodle(g,o.k,q[0],q[1],.8);else if(o.k==='boost'){g.strokeStyle='#8ff6ff';g.lineWidth=3;g.beginPath();for(let k=0;k<3;k++){g.moveTo(q[0]-14,q[1]+k*8);g.lineTo(q[0],q[1]-8+k*8);g.lineTo(q[0]+14,q[1]+k*8)}g.stroke()}}
 if(R.em&&!R.em.had&&!R.em.got&&!R.em.lost){const e=R.em,q=m.to(e.z,e.u);g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.arc(q[0],q[1],24+sin(G.T*.12)*4,0,TAU);g.fill();gem(g,e.i,q[0],q[1],1,1);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=4;g.beginPath();g.arc(q[0],q[1],24,0,TAU);g.stroke();g.strokeStyle='#fff';g.beginPath();g.arc(q[0],q[1],24,-PI/2,-PI/2+e.c*TAU);g.stroke()}
 const me=m.to(R.z,R.u);doodle(g,'hero',me[0],me[1],1,G.super?'#ffd45c':undefined)}
