'use strict';
// ---------- THE SLEEPLESS DRAGON: the alarm woke it, so it swallowed the alarm ----------
// A chase that never stops. It fills the sky, it cannot be hit, and it will follow any golden line you draw. So draw it into something sharp.
const DR={V:6.6,Y:700,HP:30};
const DS=2,DSEG=86;
function bakeDragon(){if(A.drHead)return;bakeTower();const S=DS,O='#14061c',C={k:'#2a0614',d:'#5c0c20',m:'#98182a',r:'#cc2c34',l:'#f0553e',h:'#ffa070',g0:'#8a4a14',g1:'#d08a24',g2:'#ffc848',g3:'#fff2b0',f0:'#a8281c',f1:'#f0601c',f2:'#ffae34'};
 const Q=(g,c,...p)=>P(g,c,g=>p.forEach(q=>g.lineTo(...q))),lock=(g,c,x,y,a,l,w,b)=>{const ux=cos(a),uy=sin(a),nx=-uy,ny=ux,mx=x+ux*l*.55+nx*b,my=y+uy*l*.55+ny*b,ex=x+ux*l,ey=y+uy*l-b*.25;P(g,c,g=>{g.moveTo(x+nx*w,y+ny*w);g.quadraticCurveTo(mx+nx*w*.9,my+ny*w*.9,ex,ey);g.quadraticCurveTo(mx-nx*w*.5,my-ny*w*.5,x-nx*w,y-ny*w)})};
 // the mane is a fire that has been burning backwards since the first night. Four frames of it
 A.drMane=[0,1,2,3].map(k=>bigArt(400,340,g=>{g.translate(270,180);g.scale(S,S);const w=i=>sin(k*PI/2+i*1.3);
  for(const[c,z,t,n]of[[C.f0,1,10,0],[C.f1,.84,7.4,1],[C.f2,.62,4.6,2]])for(let i=0;i<11;i++){const u=i/10,a=lerp(PI*.72,PI*1.52,u),l=(74+hash(i,7)*26-abs(u-.45)*36)*z;lock(g,c,-22+cos(a)*14,-4+sin(a)*20,a+w(i)*.07,l,t,(w(i+n)*5+(u<.5?-9:9)))}},O));
 const antler=(g,x,y,s,a,b,c)=>{g.save();g.translate(x,y);g.scale(s,s);const arm=(c,w,p)=>{for(const[q,z]of[[0,1]]){g.strokeStyle=c;g.lineCap=g.lineJoin='round';const r=resample(spline(p),2);for(let i=0;i<r.length;i++){const t=i/(r.length-1);g.fillStyle=c;g.beginPath();g.arc(r[i][0],r[i][1],w*(1-t*.82),0,TAU);g.fill()}}};
   for(const[c0,o,k]of[[a,0,1],[b,-.9,.74],[c,-1.9,.26]]){arm(c0,6.4*k,[[0+o*.4,0],[-12+o,-20+o],[-34+o,-36+o],[-62,-44],[-78,-60]]);arm(c0,4.2*k,[[-22+o,-29+o],[-24+o,-46+o],[-16,-64]]);arm(c0,3.8*k,[[-46+o,-40+o],[-52+o,-54+o],[-50,-70]]);arm(c0,3*k,[[-8+o,-12+o],[2+o,-22+o],[6,-34]])}g.restore()};
 const head=o=>bigArt(460,380,g=>{g.translate(230,210);g.scale(S,S);
  antler(g,-2,-30,.86,'#5a2c10','#9a5c1c','#c88a34');
  // the lower jaw hangs from the cheek
  g.save();g.translate(-6,15);g.rotate(o*.5);g.translate(6,-15);
  for(const[c,z]of[[C.f0,1],[C.f1,.72],[C.f2,.42]])for(let i=0;i<5;i++)lock(g,c,26+i*12,24-i*1.2,PI*.62+i*.03,(30-abs(i-2)*5)*z+4,5*z,-4);
  Q(g,C.d,[-26,12],[10,13],[70,12],[84,6],[90,10],[86,20],[70,27],[34,31],[0,34],[-26,28]);Q(g,C.m,[-22,14],[70,15],[84,9],[86,13],[78,20],[40,25],[0,27],[-22,24]);Q(g,C.l,[10,16],[70,17],[82,13],[74,19],[36,22],[10,22]);
  if(o){Q(g,C.k,[6,8],[78,11],[70,16],[6,16]);P(g,'#e8506a',g=>{g.moveTo(6,13);g.quadraticCurveTo(34,1,60,9);g.quadraticCurveTo(72,13,80,4);g.quadraticCurveTo(70,20,48,15);g.lineTo(6,18)})}
  for(let i=0;i<7;i++)Q(g,C.g3,[18+i*9,14],[22+i*9,(i===5?-4:4)],[26.4+i*9,14]);g.restore();
  if(o){Q(g,C.k,[-4,2],[62,4],[50,26],[20,30],[-4,24]);Q(g,'#7a1022',[2,6],[50,8],[40,20],[6,24])}
  // cheek and jaw frill: bone-tipped
  for(let i=0;i<5;i++){const a=PI*(.66+i*.13);Q(g,C.g0,[-24+cos(a-.2)*20,2+sin(a-.2)*18],[-24+cos(a)*46,2+sin(a)*38],[-24+cos(a+.24)*20,2+sin(a+.24)*18]);Q(g,C.g2,[-24+cos(a-.1)*20,2+sin(a-.1)*18],[-24+cos(a)*42,2+sin(a)*35],[-24+cos(a+.12)*20,2+sin(a+.12)*18])}
  // skull and snout
  const top=[[-46,2],[-44,-18],[-30,-34],[-6,-41],[14,-39],[34,-31],[50,-21],[66,-20],[76,-26],[88,-24],[97,-12],[98,0],[92,8]],lip=[[84,11],[74,7],[62,6],[50,10],[38,10],[26,8],[12,14],[-4,24],[-26,26],[-42,16]];
  Q(g,C.d,...top,...lip);Q(g,C.m,...top.map(([x,y])=>[x*.985,y+2.4]),[80,4],[62,1],[40,3],[22,2],[8,9],[-8,18],[-28,20],[-40,12]);Q(g,C.r,[-34,-26],[-6,-37],[14,-35],[32,-28],[50,-18],[66,-17],[77,-23],[87,-21],[94,-12],[93,-5],[74,-4],[56,-5],[40,-4],[8,-2],[-10,8],[-30,8],[-38,-8]);
  Q(g,C.l,[-20,-31],[-4,-36],[14,-34],[32,-27],[49,-17],[66,-16],[78,-22],[86,-20],[90,-14],[72,-12],[52,-12],[40,-16],[16,-28],[-8,-29]);Q(g,C.h,[2,-35],[15,-33],[32,-26],[48,-17.4],[40,-18],[18,-28]);Q(g,C.h,[70,-18],[79,-21],[86,-19],[78,-17]);
  // scales on the cheek
  for(let r=0;r<4;r++)for(let i=0;i<4-(r>>1);i++){const x=-34+i*9+(r&1)*4.5,y=-20+r*9;g.strokeStyle=C.d;g.lineWidth=1.5;g.beginPath();g.arc(x,y,5,.1,PI*.95);g.stroke();g.strokeStyle=C.l;g.lineWidth=1;g.beginPath();g.arc(x,y-1.5,5,.5,PI*.7);g.stroke()}
  // ridges over the nose, a nostril with smoke in it, a gilded lip
  for(const x of[52,59,66]){g.strokeStyle=C.m;g.lineWidth=1.8;g.beginPath();g.moveTo(x,-18);g.quadraticCurveTo(x+4,-12,x+1,-6);g.stroke()}
  P(g,C.k,g=>g.ellipse(87,-10,6.4,4.2,-.5,0,TAU));P(g,'#ff7a3c',g=>g.ellipse(88.4,-9.2,2.4,1.6,-.5,0,TAU));
  g.strokeStyle=C.g1;g.lineWidth=3.4;g.lineJoin='round';g.beginPath();[[93,6],[84,9],[74,5],[62,4],[50,8],[38,8],[26,6],[12,12],[-4,21]].forEach(q=>g.lineTo(...q));g.stroke();g.strokeStyle=C.g2;g.lineWidth=1.6;g.beginPath();[[93,5],[84,8],[74,4],[62,3],[50,7],[38,7],[26,5],[12,11]].forEach(q=>g.lineTo(...q));g.stroke();
  // teeth, and two fangs that do not fit
  for(let i=0;i<8;i++){const x=18+i*8,y=9-(i>4?3:0);Q(g,C.g3,[x,y],[x+3.6,y+(i===1||i===6?0:8)],[x+7,y])}for(const[x,l]of[[78,24],[30,17]]){Q(g,C.g3,[x-4,8],[x+2,8+l],[x+7,8]);Q(g,'#d8b878',[x+2,8],[x+2,8+l],[x+7,8])}
  // the socket is cut on a slant, and the brow has been angry for a thousand years
  Q(g,C.k,[2,-25],[16,-29],[50,-12],[46,-5],[30,-3],[12,-9]);
  for(const[c,z]of[[C.f0,1],[C.f1,.78],[C.f2,.5]]){lock(g,c,22,-27,PI*1.17,52*z,6.5*z,8);lock(g,c,30,-25,PI*1.08,40*z,5*z,6)}Q(g,C.d,[-4,-34],[18,-36],[54,-16],[56,-9],[48,-12],[14,-29]);Q(g,C.r,[0,-34],[18,-35],[53,-16],[47,-14],[14,-31]);Q(g,C.h,[8,-34],[18,-34.5],[44,-20],[18,-32]);
  antler(g,-16,-30,1,C.g0,C.g1,C.g3);P(g,C.g1,g=>g.ellipse(-16,-30,9,5,.2,0,TAU));P(g,C.g2,g=>g.ellipse(-17,-31,6,3,.2,0,TAU))},O);
 A.drHead=[head(0),head(1)];
 // one long hide: two lengths of it, so that it can be unrolled for ever
 A.drHide=(()=>{const L=DSEG*2,H=150,b=bigArt(L+40,H,g=>{g.translate(20,0);
   for(let i=-1;i<9;i++){const x=i*21.5;for(const[c,h,w]of[[C.f0,0,15],[C.f1,9,11],[C.f2,19,6]]){P(g,c,g=>{g.moveTo(x+w,44);g.quadraticCurveTo(x+4,30+h*.4,x-16+h*.4,4+h+(i&1)*8);g.quadraticCurveTo(x-14,28+h*.3,x-w,44)})}}
   const R=(c,y,h)=>{g.fillStyle=c;g.fillRect(-20,y,L+40,h)};R(C.d,34,76);R(C.m,37,60);R(C.r,42,44);
   for(let r=0;r<5;r++)for(let i=-2;i<15;i++){const x=i*14.333+(r&1)*7.166,y=42+r*10.5;P(g,[C.h,C.l,C.r,C.r,C.m][r],g=>g.arc(x,y,8.6,0,PI));g.strokeStyle=r>2?C.k:C.d;g.lineWidth=2;g.beginPath();g.arc(x,y,8.6,0,PI);g.stroke()}R(C.l,36,4);R(C.h,36,1.6);
   // belly plates
   R(C.g0,97,17);for(let i=-1;i<11;i++){const x=i*17.2;P(g,C.g1,g=>g.roundRect(x,96,15.4,16,4));P(g,C.g2,g=>g.roundRect(x+1.4,96.6,11.6,10,3));P(g,C.g3,g=>g.rect(x+3,98,7,2.4))}},O);return b})();
 // a hand with four hooks on it
 A.drClaw=[0,1].map(k=>bigArt(130,120,g=>{g.translate(40,14);const q=k*8;P(g,C.d,g=>{g.moveTo(-16,0);g.quadraticCurveTo(-26,34,2+q,56);g.lineTo(24+q,50);g.quadraticCurveTo(10,28,22,0)});P(g,C.r,g=>{g.moveTo(-10,0);g.quadraticCurveTo(-18,30,6+q,50);g.lineTo(18+q,46);g.quadraticCurveTo(4,28,14,0)});for(let i=0;i<3;i++){g.strokeStyle=C.d;g.lineWidth=2;g.beginPath();g.arc(-2+i*3,12+i*11,8,.2,PI*.9);g.stroke()}for(const[c,z]of[[C.f0,1],[C.f2,.55]])lock(g,c,-12,26,PI*.92,34*z,7*z,-6);
   for(const[x,y,a]of[[22,48,-.35],[24,56,.15],[16,62,.65],[0,58,1.5]]){const X=x+q,l=24;lock(g,C.d,X-4,y,a,l,6.5,0);lock(g,C.r,X-4,y-1,a,l-3,4.6,0);const ex=X-4+cos(a)*(l-6),ey=y+sin(a)*(l-6);lock(g,C.g1,ex,ey,a+.25,24,5,-5);lock(g,C.g3,ex,ey-1,a+.25,20,2.6,-4)}},O));
 A.drTail=bigArt(190,150,g=>{for(const[c,z,w]of[[C.f0,1,15],[C.f1,.8,11],[C.f2,.56,7]])for(let i=0;i<7;i++){const a=PI+(i-3)*.3;lock(g,c,132,75+(i-3)*3,a,(112-abs(i-3)*20)*z,w,(i-3)*-5)}P(g,C.d,g=>{g.moveTo(190,58);g.quadraticCurveTo(150,58,112,76);g.quadraticCurveTo(150,94,190,92)});P(g,C.r,g=>{g.moveTo(190,62);g.quadraticCurveTo(152,62,124,76);g.quadraticCurveTo(152,84,190,82)})},O);
 // a pincushion the size of a room, and the moth balloons that carry it
 A.pins=bigArt(170,170,g=>{g.translate(85,85);for(let i=0;i<22;i++){const a=i/22*TAU,l=66+hash(i,4)*14;g.strokeStyle=i&1?'#e6ecff':'#9aa8d8';g.lineWidth=3.4;g.beginPath();g.moveTo(cos(a)*40,sin(a)*40);g.lineTo(cos(a)*l,sin(a)*l);g.stroke();E(g,['#ff5a6e','#ffe27a','#5cf0bc','#fff'][i%4],cos(a)*l,sin(a)*l,4.6)}E(g,'#8c1030',0,2,50);E(g,'#d8304a',0,-1,48);P(g,'#8c1030',g=>{for(let i=0;i<6;i++){const a=i*PI/3;g.moveTo(0,0);g.quadraticCurveTo(cos(a+.16)*26,sin(a+.16)*26,cos(a)*48,sin(a)*48);g.quadraticCurveTo(cos(a-.02)*26,sin(a-.02)*26,0,0)}});E(g,'#ff8a8a',-18,-22,15,9,-.6);E(g,'#25b7a4',0,-2,9);E(g,'#5cf0bc',-2,-4,4)},'#0c0a2c');
 A.needle=bigArt(46,190,g=>{P(g,'#9aa8d8',g=>{g.moveTo(14,190);g.lineTo(18,20);g.lineTo(23,2);g.lineTo(28,20);g.lineTo(32,190)});P(g,'#e6ecff',g=>{g.moveTo(17,190);g.lineTo(20,20);g.lineTo(23,4);g.lineTo(24,190)});for(let i=0;i<4;i++)P(g,i&1?'#ff7ab0':'#5cf0bc',g=>g.rect(12,150-i*26,22,7))},'#0c0a2c')}
LEVELS.bell=()=>{bakeDragon();const W=new World('bell',860);W.mat='brass';W.w=4e6;W.fl=[DR.Y,DR.Y];W.chunks={};W.floorAt=x=>DR.Y+sin(x*.0043)*9*clamp((x-1500)/900,0,1);W.start=[300,DR.Y];W.join={x:410,y:DR.Y};W.arena=1;W.open=1;W.sky2=['lull','bell'];W.moodT=1;W.dx=0;
 // the hills go by for as long as the chase lasts
 W.bakeSome=function(cx){const c=floor(cx/128);for(let i=c-3;i<c+10;i++)if(!this.chunks[i]){this.chunk(i);break}for(const k in this.chunks)if(k<c-12)delete this.chunks[k]};
 W.step=a=>{G.mood=toward(G.mood||0,W.moodT,.011);const D=A.deco.lull;while(W.dx<a.x+1100){W.dx+=26;const x=W.dx;if(x>380&&hash(x,31)<.34)W.deco.push({x,y:W.floorAt(x)+3,a:D[floor(hash(x,77)*D.length)]})}if(G.wt%90===0){W.deco=W.deco.filter(d=>d.x>a.x-900);W.rings=W.rings.filter(r=>!r.got&&r.x>a.x-900)}};
 W.back=(g,cx,cy,w,h)=>{const B=G.boss;if(B&&B.behind)B.behind(g,cx,cy,w,h)};W.front=()=>{};return W};
class Dragon extends Fighter{
 constructor(){super();this.name='THE SLEEPLESS DRAGON';this.k='boss';this.max=DR.HP;this.hp=DR.HP;this.n0=0;this.reset(1)}
 reset(first){const a=G.hero;this.bx=a?a.x:300;const q=min(this.max,ceil(this.hp/10)*10);Object.assign(this,{hp:q,t:0,st:first?'intro':'coil',fx:first?60:420,fy:first?1100:220,ofx:0,ofy:0,an:-PI/2,jaw:0,open:0,ko:0,pins:[],bells:[],path:null,plan:null,guide:null,hist:[],seq:-1,flash:0,sink:0,st0:null,hits:0,links:0,f:-1,got:0,V:DR.V,al:first?{x:140,y:420}:null,sleep:0});for(let i=0;i<300;i++)this.hist.push([this.fx+(first?0:i*3),this.fy+(first?i*3:0)]);this.hist.reverse();this.gift();G.move=null}
 get x(){return this.bx+this.fx}get y(){return this.fy}get r(){return 90}
 get base(){return 748}
 // on the star chart it just flies
 show(a,first){if(first){this.st='coil';this.bx=900;a.place(830,DR.Y);a.ground=true}this.V=5;this.ofx=this.fx;this.ofy=this.fy;this.bx+=5;{const q=G.T*.03;this.fx=128+sin(q)*10;this.fy=618+sin(q*1.7)*9;this.an=PI+.06;this.f=-1;this.hist=Array.from({length:300},(_,i)=>{const d=(299-i)*3.4;return[this.fx+d*.72,this.fy-d*.34-sin(d*.011+q)*46*min(1,d/90)]})}a.ox=a.x;a.oy=a.y;a.x=this.bx-112;a.y=G.W.floorAt(a.x);a.speed=7;a.dir=1;a.ground=true;G.W.step(a);G.cam.x=this.bx;G.cam.y=748-G.cam.h/2}
 get ph(){return this.hp>20?1:this.hp>10?2:3}
 get calm(){return['intro','end'].includes(this.st)}
 get reach(){return 76}get drift(){return this.V}
 mid(){return this.bx}
 span(){return[this.bx-270,this.bx+270]}
 weak(){return[this.bx+this.fx+this.f*20,this.fy-10]}
 word(s){return s.mode==='guide'?'STEER IT':super.word(s)}
 // while it is coming, a line is a golden road and it has to take it
 mode(s){return['wind','charge'].includes(this.st)&&!this.guide&&s.kind!=='tap'&&!((s.flick==='jump'||s.flick==='bounce')&&distTo(s.p,this.x,this.y)>this.r*1.3)&&s.L>70?'guide':null}
 shut(s){if(s.mode==='guide'){this.steer(s);return true}return false}
 go(st){this.st=st;this.t=0;this.open=st==='down'?1:0}
 // from where it is, along the line, and on in the same direction until something stops it
 steer(s){const p=resample(s.p,8).map(q=>[q[0]-this.bx,clamp(q[1],90,DR.Y-50)]),n=p.length;G.words.push({kind:s.kind,p:s.p.map(q=>[q[0]-s.x0,q[1]-s.y0]),w:s.w,h:s.h});G.used.add(s.kind);
  if(s.cross>2||s.L>1500||s.L>3.4*(hypot(s.dx,s.dy)+80)){say('TOO TANGLED','IT LOST THE LINE');Snd.sfx('deny');return}
  const e=p[n-1],b=p[max(0,n-5)],l=hypot(e[0]-b[0],e[1]-b[1])||1;let d=atan2(e[1]-b[1],e[0]-b[0]);
  // a line that almost points at the pins is good enough
  for(const q of this.pins)if(!q.hit){const a=atan2(q.y-e[1],q.x-e[0]),o=atan2(sin(a-d),cos(a-d));if(abs(o)<.5&&hypot(q.x-e[0],q.y-e[1])<420){d=a;break}}
  const pts=[[this.fx,this.fy],[lerp(this.fx,p[0][0],.6),lerp(this.fy,p[0][1],.6)],...p.filter((_,i)=>i%4===0||i===n-1)];for(let i=1;i<8;i++)pts.push([e[0]+cos(d)*i*70,clamp(e[1]+sin(d)*i*70,-120,DR.Y-46)]);
  this.guide={p,t:0};this.ride(pts,max(11,this.v||0));this.plan=null;this.go('guided');Snd.sfx('ring',4);Snd.sfx('boost');G.shake=6;say('IT TAKES THE LINE','');G.score+=300;G.chain++}
 ride(pts,v){this.path=resample(spline(pts),4);this.d=0;this.v=v}
 roll(){const p=this.path;if(!p)return true;this.d+=this.v;const i=min(p.length-1,this.d/4),a=p[floor(i)],b=p[min(p.length-1,floor(i)+1)],u=i-floor(i),x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u);if(hypot(x-this.fx,y-this.fy)>.5)this.turn(atan2(y-this.fy,x-this.fx));this.fx=x;this.fy=y;if(i>=p.length-1){this.path=null;return true}return false}
 turn(a){this.an=a;if(abs(cos(a))>.2)this.f=sign(cos(a))}
 coil(){const T=(this.ct=(this.ct||0)+1)*.022,X=sin(T)*250,Y=215+sin(T*2)*70,nx=lerp(this.fx,X,.05),ny=lerp(this.fy,Y,.05);if(hypot(nx-this.fx,ny-this.fy)>.4)this.turn(atan2(ny-this.fy,nx-this.fx));this.fx=nx;this.fy=ny}
 // pick a side, hang up the pins, show him where it is coming
 next(){const P=this.ph,o=[['ahead','behind','dive'],['behind','ahead','dive','behind'],['ahead','dive','behind','ahead']][P-1];this.seq=(this.seq+1)%o.length;const k=this.kind=o[this.seq],r=hash(this.seq+P*5,this.n0);this.guide=null;
  const spots=k==='ahead'?[[-215,330],[-235,500],[-120,235]]:k==='behind'?[[225,350],[230,520],[110,230]]:[[230,560],[-230,560],[240,420]];const i=floor(r*3);this.pins=[{x:spots[i][0],y:spots[i][1]}];if(P===3)this.pins.push({x:spots[(i+1)%3][0]*.9,y:spots[(i+1)%3][1]});
  for(const q of this.pins){q.t=0;q.hit=0}this.need=this.pins.length;this.got=0;
  const s=k==='ahead'?1:k==='behind'?-1:r>.5?1:-1,h=heroC(),hx=h[0]-this.bx,hy=clamp(h[1],560,670);this.side=s;
  this.pts=k==='dive'?[[s*150,70],[s*110,260],[hx+s*30,470],[hx-s*10,hy-6],[hx-s*130,hy+4],[-s*420,hy-90]]:[[s*470,hy-60],[s*330,hy-16],[hx+s*60,hy-6],[hx-s*80,hy-4],[-s*330,hy-20],[-s*520,hy-120]];
  const a=this.pts[0];this.ride([[this.fx,this.fy],[lerp(this.fx,a[0],.5),min(this.fy,a[1])-70],a],8.6);this.plan=resample(spline(this.pts),7);this.go('wind');this.wt=0;Snd.sfx('charge')}
 took(n,fin){const lo=(3-this.ph0)*10;this.hp=max(lo,this.hp-n);this.flash=14;if(this.hp<=0)return this.beat();if(fin||this.hp<=lo){this.ko=1;this.hold=26}else this.t=min(this.t,150)}
 cool(n){this.t+=n}
 beat(){this.hp=0;this.ko=1;this.pins=[];this.bells=[];this.plan=null;this.go('end');G.flash=1;G.freeze=14;Snd.play(null);Snd.sfx('shatter');say('GOOD NIGHT','');}
 up(){this.ko=0;this.links=0;this.hits=0;this.last=null;this.n0++;this.go('rise');Snd.sfx('deny');G.shake=10;this.ride([[this.fx,this.fy],[this.fx+this.f*90,this.fy-130],[this.f*120,190],[0,150]],8);if(this.ph!==this.ph0){this.ph0=this.ph;this.seq=-1;say(this.ph===2?'NOW IT COMES FROM BEHIND':'TWO PINCUSHIONS. ONE LINE','')}}
 crash(){const q=this.pins.find(p=>p.hit)||this.pins[0];this.path=null;this.guide=null;this.fall=1;this.vy=-3;this.go('down');this.links=0;this.hits=0;this.last=null;this.pins=this.pins.filter(p=>!p.hit);G.shake=22;G.freeze=8;G.flash=.5;G.ink=100;Snd.sfx('boom');Snd.sfx('shatter');Snd.sfx('hurt');say('RIGHT INTO THE PINS','HIT IT')}
 update(){const a=G.hero,h0=heroC(),W=G.W;if(!this.ph0)this.ph0=this.ph;this.ofx=this.fx;this.ofy=this.fy;this.obx=this.bx;if(this.flash)this.flash--;const pen=Pad.pen&&!this.st0,T=G.wt;this.jolt();
  // the whole chase slides along with him
  const want=this.st==='end'?0:this.st==='down'?DR.V*.72:DR.V;this.V=toward(this.V,want,this.st==='end'?.05:.12);const v=pen?0:this.V;this.bx+=v;G.cam.x+=v;Pad.cam.x+=v;
  const fighting=this.fists();
  if(G.sk.run){if(v)for(const q of G.sk.run.p)q[0]+=v}else if(!fighting){if(pen&&a.ground){a.x=a.ox;a.y=W.floorAt(a.x)}else if(!a.winding){const rel=a.x-this.bx,tgt=this.V+G.stick[0]*3.6+(abs(G.stick[0])<.2&&this.st!=='end'?clamp((-80-rel)*.02,-2.4,2.4):0);a.speed=toward(a.speed,tgt,a.ground?.8:.35);a.cap=13;if(this.st!=='end'&&!a.rolling)a.dir=1}}
  {const lo=this.bx-262,hi=this.bx+262;if(a.x<lo){a.x=lo;a.speed=max(a.speed,this.V)}if(a.x>hi){a.x=hi;a.speed=min(a.speed,this.V)}}
  for(const s of W.surfaces)if(s.rail&&v){s.x0+=v;s.x1+=v}
  // something to pick up on the way
  if(this.st!=='end'&&v&&T%330===0){for(let i=0;i<6;i++)W.rings.push({x:this.bx+420+i*26,y:DR.Y-96-sin(i/5*PI)*56})}
  this.t++;const t=this.t,h=heroC(),hx=h[0]-this.bx,hit=(r=64)=>!fighting&&hypot(hx-this.fx,h[1]-this.fy)<r;for(const p of this.pins){p.t++;p.ox=p.x}
  switch(this.st){
  case'intro':{const A1=this.al;if(A1&&t<118){A1.x=150+sin(t*.05)*24;A1.y=lerp(260,410,smooth(t/50))+sin(t*.13)*9;if(t%26===1)Snd.sfx('bell')}if(t>46&&t<112){G.shake=max(G.shake,(t-46)*.12);if(t%3===0)spark(this.bx+150+(Math.random()-.5)*130,DR.Y-2,2,['#f08a50','#ffc46a','#a02a50'],4,{vy:-3,vx:this.V,g:.16,s:3})}if(t===60)say('THE ALARM WOKE SOMETHING','');
    if(t===96){this.fx=150;this.fy=900;this.hist=this.hist.map((_,i)=>[150,900+(300-i)*3]);this.ride([[150,900],[150,640],[150,400],[120,180],[-60,90],[-230,200],[-120,330],[120,250]],11);Snd.sfx('thunder');Snd.sfx('boom');G.shake=22;this.jaw=1}
    if(t>96){if(this.al&&this.fy<this.al.y+30){this.al=null;this.jaw=0;this.gulp=1;Snd.sfx('deny');Snd.sfx('ink');G.freeze=8;G.shake=14;pop(this.x,this.y-120,'GULP','#ffe27a',20);card(this.name,'An old enemy, the way he remembers it')}if(this.roll()){this.ct=40;this.go('coil')}}break}
  case'coil':this.coil();this.jaw=this.spit&&t-this.spit<14?1:0;if(t%42===30&&this.ph>1&&t<130){this.spit=t;const n=this.ph;for(let i=0;i<n;i++)this.bells.push({x:this.fx,y:this.fy,vx:(hx-this.fx)/58+(i-(n-1)/2)*1.5,vy:-3,t:0});Snd.sfx('bell')}if(t>(this.ph===1?74:118))this.next();break;
  case'rise':this.jaw=t<24?1:0;if(this.roll()||t>90)this.go('coil');break;
  case'wind':if(this.path)this.roll();else{this.wt++;this.turn(atan2(this.pts[1][1]-this.fy,this.pts[1][0]-this.fx));this.jaw=1;if(this.wt===3){Snd.sfx('power');G.shake=6}if(this.wt>[44,36,38][this.ph-1]){this.go('charge');this.ride(this.pts,[8.6,10,9.6][this.ph-1]);Snd.sfx('thunder');Snd.sfx('boost')}}break;
  case'charge':{this.jaw=1;const end=this.roll();if(t%2===0)spark(this.x-cos(this.an)*80,this.fy-sin(this.an)*60,2,['#ffc83d','#ff7ab0','#fff'],3,{vx:this.V});if(hit())hurt(this.x);if(end){this.plan=null;this.pins=[];this.go('coil')}break}
  case'guided':{this.jaw=1;this.guide.t++;if(t%2===0)spark(this.x,this.fy+30,3,['#ffd45c','#fff'],3,{vx:this.V});for(const p of this.pins)if(!p.hit&&hypot(p.x-this.fx,p.y-this.fy)<100){p.hit=1;this.got++;spark(this.bx+p.x,p.y,40,['#d8304a','#fff','#ffe27a','#e6ecff'],8,{vx:this.V,g:.12,s:3});if(this.got>=this.need){this.crash();return}Snd.sfx('boom');G.shake=12;say('ONE','ONE MORE')}
    if(this.roll()){this.guide=null;if(this.got)say('IT SHOOK THEM OFF','');else say('IT MISSED THE PINS','');this.pins=[];this.go('coil')}break}
  case'down':{this.jaw=0;if(this.fall){this.vy+=.5;this.fy+=this.vy;this.fx=lerp(this.fx,90,.06);if(this.fy>DR.Y-70){this.fy=DR.Y-70;if(this.vy>4){this.vy*=-.3;G.shake=14;Snd.sfx('boom')}else this.fall=0}}else this.fx=lerp(this.fx,90,.05);this.f=-1;this.an=PI;if(t%5===0)spark(this.x+90,DR.Y-6,2,['#f08a50','#ffc46a'],2,{vx:-2,vy:-1});if(this.ko){if(--this.hold<=0&&!this.st0)this.up()}else if(t>300&&!this.st0)this.up();break}
  case'end':{this.jaw=t>70&&t<150?1:0;this.fy=min(DR.Y-70,this.fy+(this.fy<DR.Y-70?3:0));this.f=-1;this.an=PI;this.sleep=clamp((t-150)/60,0,1);if(t===92){this.coughed={x:this.fx-90,y:this.fy-10,vx:-7,vy:-7,t:0};Snd.sfx('bell');Snd.sfx('pop');this.gulp=0;say('IT COUGHS HIM UP','')}if(t===150){W.moodT=0;Snd.play('title');Snd.sfx('slow')}if(t>180&&t%40===0)Snd.sfx('star',t/40);if(t===260)bossDone('bell');break}}
  const c=this.coughed;if(c){c.t++;c.vy+=.28;c.x+=c.vx;c.y+=c.vy;if(c.y>DR.Y-30&&c.vy>0&&c.t<70){c.vy*=-.6;Snd.sfx('bell')}}
  for(const b of this.bells){b.t++;b.vy+=.2;b.x+=b.vx;b.y+=b.vy;if(b.y>DR.Y-12){b.n=(b.n||0)+1;b.y=DR.Y-12;b.vy=-4.2;Snd.sfx('hop');if(b.n>2)b.dead=1}if(hypot(b.x-hx,b.y-h[1])<24&&!fighting){if(G.sk.run){b.dead=1;spark(this.bx+b.x,b.y,10,['#ffc83d','#fff'],4)}else if(hurt(this.bx+b.x))b.dead=1}}this.bells=this.bells.filter(b=>!b.dead);
  const q=this.hist[this.hist.length-1];if(hypot(q[0]-this.fx,q[1]-this.fy)>3){this.hist.push([this.fx,this.fy]);if(this.hist.length>520)this.hist.splice(0,140)}}
 hint(){const h=heroC(),s=this.side||1;if(this.st0)return{label:'KEEP GOING'};if(this.st==='down'&&!this.ko&&!this.fall)return this.lesson();
  if((this.st==='wind'||this.st==='charge')&&this.pins.length){const P=this.pins.slice().sort((a,b)=>this.need>1?(a.x-b.x)*-s:0).map(p=>[this.bx+p.x,p.y]),d=this.kind==='dive'?[h[0]+s*60,420]:[h[0]+s*170,h[1]-16],m=[lerp(d[0],P[0][0],.45)+(this.kind==='dive'?s*-20:0),min(lerp(d[1],P[0][1],.5),h[1]-110)];return{label:'DRAW A ROAD INTO THE PINS. IT HAS TO FOLLOW',pts:spline([d,m,...P]),fix:1,fast:1}}
  if(this.st==='guided')return{label:'THERE IT GOES'};if(this.st==='coil')return{label:this.bells.length?'JUMP THE BELLS':'KEEP RUNNING'};return null}
 at(d){const H=this.hist;let i=H.length-1,x=this.fx,y=this.fy;while(i>0){const q=H[i],l=hypot(q[0]-x,q[1]-y);if(l>=d){const u=d/(l||1);return[lerp(x,q[0],u),lerp(y,q[1],u),atan2(y-q[1],x-q[0])]}d-=l;x=q[0];y=q[1];i--}return[x-d*.2,y+d,-PI/2]}
 segs(){const o=[],lay=['down','end'].includes(this.st),k0=lay?min(1,this.t/40):0;for(let k=10;k>=0;k--){const q=this.at(104+k*86);if(k0){const X=this.fx+130+k*88,Y=DR.Y-48-abs(sin(k*.9))*34*(1-this.sleep*.5);q[0]=lerp(q[0],X,k0);q[1]=lerp(q[1],Y,k0);q[2]=lerp(q[2],PI,k0)}o.push([k,...q])}return o}
 blit(g,im,x,y,a,ax,ay){g.save();g.translate(round(x),round(y));const f=cos(a)<0;g.scale(f?-1:1,1);g.rotate(round((f?atan2(sin(a),-cos(a)):a)/(PI/24))*PI/24);g.drawImage(im,-ax,-ay);g.restore()}
 // anywhere along the back, d from the nose. Lying down, the coils slump
 spine(d){const q=this.at(d),lay=['down','end'].includes(this.st),k0=lay?min(1,this.t/40):0;if(k0){const k=(d-104)/DSEG,f=k=>abs(sin(k*.9))*34*(1-this.sleep*.5);q[0]=lerp(q[0],this.fx+130+k*88,k0);q[1]=lerp(q[1],DR.Y-52-f(k),k0);q[2]=k0>.5?PI-atan2(f(k+.1)-f(k-.1),17.6):q[2]}return q}
 bodyArt(g,cx,cy){const T=G.T,bx=this.bx-cx,I=A.drHide,st=12,n=floor((96+10*DSEG)/st),W2=G.cam.w,wob=d=>sin(T*.12+d/DSEG)*3+this.sink-cy;
  const put=(im,d,ax,ay,z=1,rot=0)=>{const q=this.spine(d),x=bx+q[0],y=q[1]+wob(d);if(x<-170||x>W2+170)return;const f=cos(q[2])<0;g.save();g.translate(round(x),round(y));g.rotate(q[2]);g.scale(z,(f?-1:1)*z);if(rot)g.rotate(rot);g.drawImage(im,-ax,-ay);g.restore()},leg=(d,p)=>put(A.drClaw[sin(T*.16+p)>.3?1:0],d,40,-14,1,sin(T*.11+p)*.35*(this.sleep>.2?0:1));
  put(A.drTail,104+10.4*DSEG,140,75,.9);leg(620,1);leg(250,2.6);
  for(let i=n;i>=0;i--){const d=60+i*st,q=this.spine(d),x=bx+q[0],y=q[1]+wob(d);if(x<-90||x>W2+90)continue;const u=i/n,z=(u>.55?lerp(1,.42,(u-.55)/.45):u<.12?lerp(.84,1,u/.12):1),f=cos(q[2])<0,sx=(DSEG*2-((d+20)%(DSEG*2)))%(DSEG*2);g.save();g.translate(x,y);g.rotate(q[2]);g.scale(1,(f?-1:1)*z);g.drawImage(I,20+sx,0,st+7,150,-(st+7)/2,-73,st+7,150);g.restore()}
  leg(560,3.4);leg(190,0);
  if(this.gulp){const q=this.spine(104+2*DSEG),x=bx+q[0],Y=q[1]+wob(104+2*DSEG),r=sin(T*1.6)*3;g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,round(x-80),round(Y-80),160,160);g.globalCompositeOperation='source-over';g.drawImage(AL.face,round(x-27+r),round(Y-29),54,54);handLine(g,round(x+r),round(Y-2),T*.3,16,3,'#f2314f');handLine(g,round(x+r),round(Y-2),T*.05,11,3,'#3a1840')}}
 // long whiskers, always a little behind what the head is doing
 whisk(g,x,y,f){const T=G.T,S=DS,lay=this.st==='down'||this.st==='end',go=[...Array(2)].map((_,i)=>{const p=[];for(let k=0;k<=26;k++){const u=k/26;p.push(i?[90*S+sin(u*PI)*34-u*u*150,-18*S-sin(u*PI*.7)*(lay?52:74)+sin(u*5-T*.13)*13*u]:[92*S+sin(u*PI)*40-u*u*210,4*S+sin(u*PI*.8)*(lay?36:96)+sin(u*5-T*.13+2)*16*u])}return p});for(const[c,w]of[['#14061c',6],['#d08a24',4],['#fff2b0',1.6]])for(const p of go){p.forEach((q,k)=>{const z=w*(1-k/26*.6);g.fillStyle=c;g.fillRect(round(q[0]-z/2),round(q[1]-z/2),max(1,round(z)),max(1,round(z)));const n=p[k+1];if(n)for(let j=1;j<5;j++)g.fillRect(round(lerp(q[0],n[0],j/5)-z/2),round(lerp(q[1],n[1],j/5)-z/2),max(1,round(z)),max(1,round(z)))})}}
 behind(g,cx,cy,w,h){if(this.st==='intro'&&this.t<96)return;if(!['down','end'].includes(this.st))this.bodyArt(g,cx,cy);
  for(const p of this.pins)if(!p.hit){const x=this.bx+p.x-cx+max(0,40-p.t)**2*.3*sign(p.x),y=p.y+sin(G.T*.05+p.x)*6-cy;g.strokeStyle='#ffe9b8';g.lineWidth=1;g.beginPath();for(const s of[-1,1]){g.moveTo(round(x),round(y-50));g.lineTo(round(x+s*34),round(y-112))}g.stroke();for(const s of[-1,0,1]){const X=round(x+s*36),Y=round(y-122-(s?0:16)+sin(G.T*.07+s)*3);g.fillStyle=['#ff7ab0','#ffe27a','#8ff6ff'][s+1];g.beginPath();g.ellipse(X,Y,15,18,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(X-7,Y-9,4,6)}g.globalCompositeOperation='lighter';const r=100+sin(G.T*.16)*10;g.drawImage(A.glow.pink,round(x-r),round(y-r),r*2,r*2);g.globalCompositeOperation='source-over';g.drawImage(A.pins,round(x-85),round(y-85))}}
 draw(g,cx,cy,al){const T=G.T,bx=this.bx-cx;if(this.al){alarmist(g,bx+this.al.x,this.al.y-cy,1,sin(T*.3)*.16,1)}if(this.st==='intro'&&this.t<96)return;
  if(this.plan&&(this.st==='wind'||this.st==='charge')&&!this.guide){const P=this.plan;for(let i=0;i<P.length;i+=1){g.fillStyle=(i+(T>>1))%4<2?'#ff5a6e':'#fff';g.fillRect(round(P[i][0]+bx)-2,round(P[i][1]-cy)-2,5,5)}}
  if(this.guide){const P=this.guide.p;for(let i=0;i<P.length;i++){const z=7+round(sin(i*.6-T*.4)*2);g.fillStyle='rgba(255,212,92,.35)';g.fillRect(round(P[i][0]+bx)-z,round(P[i][1]-cy)-z,z*2,z*2);g.fillStyle=(i+(T>>1))%4?'#ffd45c':'#fff';g.fillRect(round(P[i][0]+bx)-4,round(P[i][1]-cy)-4,8,8)}}
  const lay=['down','end'].includes(this.st);if(lay)this.bodyArt(g,cx,cy);const fl=this.flinch||[0,0],x=bx+lerp(this.ofx,this.fx,al)+fl[0],y=lerp(this.ofy,this.fy,al)-cy+fl[1]+this.sink,im=A.drHead[this.jaw?1:0],a=this.an,f=cos(a)<0;g.save();if(this.fy>DR.Y-40&&this.st==='intro'){g.beginPath();g.rect(0,0,G.cam.w+4,DR.Y-cy);g.clip()}
  const calm=this.sleep>.2||this.st==='end'&&this.t<70;g.translate(round(x),round(y));g.scale(f?-1:1,1);g.rotate(round((f?atan2(sin(a),-cos(a)):a)/(PI/24))*PI/24);g.drawImage(A.drMane[calm?0:(T>>2)&3],-270,-180);
  if(this.jaw){g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,-10,-50,170,170);g.globalCompositeOperation='source-over'}g.drawImage(im,-230,-210);
  // the eye: a coal in a crack, and it follows him. Out cold it is a spiral, asleep it is a line
  const S=DS,ex=30*S,ey=-14*S;if(calm){g.fillStyle='#98182a';g.beginPath();[[4,-24],[16,-28],[49,-12],[45,-6],[30,-4],[13,-10]].forEach(q=>g.lineTo(q[0]*S,q[1]*S));g.fill();g.fillStyle='#2a0614';for(let i=0;i<=30;i++)g.fillRect(round(lerp(10,46,i/30)*S),round(lerp(-13,-7,i/30)*S+sin(i/30*PI)*6),3,3)}
  else if(this.st==='down'){g.strokeStyle='#ffe27a';g.lineWidth=3;g.beginPath();for(let i=0;i<30;i++){const q=i*.42+T*.16,r=i*.5;g.lineTo(ex+cos(q)*r*1.3,ey+sin(q)*r*.7)}g.stroke()}
  else{const h=heroC(),d=clamp((h[0]-this.x)*(f?-1:1)*.02,-5,5),wk=T%170<5;if(wk){g.fillStyle='#98182a';g.beginPath();[[4,-24],[16,-28],[49,-12],[45,-6],[30,-4],[13,-10]].forEach(q=>g.lineTo(q[0]*S,q[1]*S));g.fill()}else{g.save();g.beginPath();[[6,-24],[16,-27],[47,-11],[43,-6],[30,-5],[14,-10]].forEach(q=>g.lineTo(q[0]*S,q[1]*S));g.clip();g.fillStyle='#ff5a1c';g.fillRect(0,-60,110,60);g.fillStyle='#ffc83c';g.beginPath();g.ellipse(ex+d,ey,17,13,.4,0,TAU);g.fill();g.fillStyle='#fff6c0';g.beginPath();g.ellipse(ex+d,ey,9,9,0,0,TAU);g.fill();g.fillStyle='#14061c';g.beginPath();g.ellipse(ex+d+1,ey+1,3,13,.12,0,TAU);g.fill();g.restore()}g.globalCompositeOperation='lighter';g.globalAlpha=(this.st==='wind'?.9:.5)+sin(T*.2)*.1;g.drawImage(A.glow.gold,ex-44,ey-44,88,88);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  this.whisk(g);if(this.flash&2){g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.drawImage(im,-230,-210);g.globalCompositeOperation='source-over';g.globalAlpha=1}g.restore();
  if(this.st==='down')for(let i=0;i<5;i++){const q=T*.08+i*TAU/5;g.drawImage(A.star[2+(i&1)],round(x+this.f*10+cos(q)*84-13),round(y-120+sin(q)*20-13))}
  if(this.sleep>.6)for(let i=0;i<3;i++){const q=(T*.008+i/3)%1,z=pixText('Z','#dfe8ff',10+(i&1)*10);g.globalAlpha=min(1,(1-q)*2.4);g.drawImage(z,round(x-60-q*60),round(y-110-q*90));g.globalAlpha=1}
  for(const b of this.bells){if(!A.bellet)continue;const X=round(bx+b.x),Y=round(b.y-cy);g.globalCompositeOperation='lighter';g.drawImage(A.glow.pink,X-36,Y-36,72,72);g.globalCompositeOperation='source-over';g.drawImage(A.bellet,X-20,Y-20)}
  const c=this.coughed;if(c)alarmist(g,bx+c.x,c.y-cy,1,c.t*.2,0);if(this.open&&!this.ko&&!this.fall&&!this.st0)this.spot(g,cx,cy)}
 pad(g){const s=Pad.s,bx=this.bx;if(this.al){const q=w2p(bx+this.al.x,this.al.y);g.strokeStyle='#ffd45c';g.lineWidth=3;g.beginPath();g.arc(q[0],q[1],44*s,0,TAU);g.stroke()}if(this.st==='intro'&&this.t<96)return;
  if(this.plan&&(this.st==='wind'||this.st==='charge'))padLine(g,this.plan.filter((q,i)=>i%4===0).map(q=>[q[0]+bx,q[1]]),'rgba(255,90,110,.85)',4,[6,11]);if(this.guide)padLine(g,this.guide.p.map(q=>[q[0]+bx,q[1]]),'#ffd45c',7);
  g.lineJoin=g.lineCap='round';{const up=[],dn=[];for(let d=70;d<=104+10.3*DSEG;d+=22){const q=this.spine(d),u=(d-70)/(34+10.3*DSEG),z=(u>.55?lerp(1,.1,(u-.55)/.45):1)*36,v=w2p(bx+q[0]-sin(q[2])*z,q[1]+cos(q[2])*z),w=w2p(bx+q[0]+sin(q[2])*z,q[1]-cos(q[2])*z);up.push(v);dn.push(w)}g.strokeStyle='#ff6a5a';g.lineWidth=2.6;for(const l of[up,dn]){g.beginPath();l.forEach(q=>g.lineTo(...q));g.stroke()}g.strokeStyle='rgba(255,200,72,.5)';g.lineWidth=1.6;g.beginPath();up.forEach((q,i)=>{if(i%2)return;g.moveTo(...q);g.lineTo(...dn[i])});g.stroke()}
  const u=w2p(this.x,this.fy),z=s*DS;g.save();g.translate(...u);g.scale((cos(this.an)<0?-1:1)*z,z);g.lineWidth=3/z;g.fillStyle='#2a1640';g.strokeStyle='#ff6a5a';g.beginPath();[[-46,2],[-78,-14],[-50,-16],[-72,-44],[-34,-32],[-6,-41],[34,-31],[50,-21],[66,-20],[88,-24],[98,0],[84,11],[30,8],[70,24+(this.jaw?14:0)],[40,31],[0,34],[-30,26],[-70,30],[-46,2]].forEach(q=>g.lineTo(...q));g.fill();g.stroke();g.strokeStyle='#ffc848';for(const q of[[[-16,-30],[-46,-62],[-88,-90]],[[-36,-54],[-32,-92]],[[86,4],[70,30],[30,34],[-6,52]]]){g.beginPath();q.forEach(v=>g.lineTo(...v));g.stroke()}g.beginPath();if(this.st==='down')for(let i=0;i<24;i++)g.lineTo(30+cos(i*.5)*i*.4,-13+sin(i*.5)*i*.34);else[[6,-24],[47,-10],[30,-5],[14,-10],[6,-24]].forEach(q=>g.lineTo(...q));g.stroke();g.restore();
  for(const p of this.pins)if(!p.hit){const q=w2p(bx+p.x,p.y),r=48*s;g.strokeStyle='#ff5a6e';g.fillStyle='rgba(255,90,110,.3)';g.lineWidth=3.4;g.beginPath();g.arc(q[0],q[1],r,0,TAU);g.fill();for(let i=0;i<12;i++){const a=i/12*TAU;g.moveTo(q[0]+cos(a)*r,q[1]+sin(a)*r);g.lineTo(q[0]+cos(a)*r*1.5,q[1]+sin(a)*r*1.5)}g.stroke()}
  for(const b of this.bells){const q=w2p(bx+b.x,b.y);g.fillStyle='#ff5a6e';g.beginPath();g.arc(q[0],q[1],8,0,TAU);g.fill()}if(this.open&&!this.ko&&!this.fall)this.padSpot(g)}
}
function startDragon(){G.boss=new Dragon();G.boss.bx=G.hero.x+80;G.lockCam=null;G.mood=1;G.hero.speed=DR.V;Snd.play('bell')}
