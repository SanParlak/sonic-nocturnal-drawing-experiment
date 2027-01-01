'use strict';
// ---------- THE SLEEPLESS DRAGON: the alarm woke it, so it swallowed the alarm ----------
// A chase that never stops. It fills the sky, it cannot be hit, and it will follow any golden line you draw. So draw it into something sharp.
const DR={V:6.6,Y:700,HP:30};
function bakeDragon(){if(A.drHead)return;bakeTower();const S=1.75;
 const head=o=>bigArt(360,290,g=>{g.translate(150,160);g.scale(S,S);const Q=(c,...p)=>P(g,c,g=>p.forEach(q=>g.lineTo(...q)));
  // a mane of blanket corners
  for(let i=0;i<7;i++){const a=PI*.78+i*.19,l=60+hash(i,2)*20,c=['#25b7a4','#ff7ab0','#ffc83d'][i%3],d=['#137a78','#b03a80','#c4741a'][i%3];Q(d,[cos(a)*24-18,sin(a)*-24-2],[cos(a)*l-26,-sin(a)*l*.86-8],[cos(a+.3)*26-20,-sin(a+.3)*26-8]);Q(c,[cos(a)*24-18,sin(a)*-24-4],[cos(a)*l-26,-sin(a)*l*.86-8],[cos(a+.16)*26-20,-sin(a+.16)*26-8])}
  // lower jaw
  g.save();g.translate(0,18);g.rotate(o*.46);Q('#5a1a5c',[-20,0],[70,2],[82,-8],[86,6],[64,26],[-6,26]);Q('#8c3a8c',[-18,2],[70,4],[80,-3],[78,4],[60,16],[-10,16]);if(o)for(let i=0;i<5;i++)Q('#fff6dc',[14+i*13,4],[20+i*13,-10],[26+i*13,4]);g.restore();if(o){Q('#ff5a8c',[0,8],[62,14],[56,26],[6,28]);Q('#ffb0c8',[14,20],[58,18],[50,26],[20,28])}
  // cheek: three patches sewn together
  P(g,'#2b2068',g=>g.roundRect(-52,-36,88,66,20));P(g,'#4a3596',g=>g.roundRect(-50,-34,42,30,12));P(g,'#2a5a8c',g=>g.roundRect(-10,-34,42,30,8));P(g,'#8c3a7c',g=>g.roundRect(-50,-6,44,32,10));P(g,'#25b7a4',g=>g.roundRect(-8,-6,40,30,8));g.strokeStyle='#ffe9b8';g.lineWidth=1.3;g.setLineDash([3,3]);g.beginPath();g.moveTo(-9,-34);g.lineTo(-8,26);g.moveTo(-50,-5);g.lineTo(32,-5);g.stroke();g.setLineDash([]);for(const[x,y]of[[-34,-20],[-34,10]]){E(g,'#ffc83d',x,y,3.4);E(g,'#fff3b0',x-1,y-1,1.2)}
  // snout
  Q('#7a2a7c',[16,-34],[56,-22],[88,-12],[95,5],[84,17],[10,21],[4,-10]);Q('#b04a9c',[18,-32],[54,-20],[84,-11],[89,-3],[40,-3],[8,-12]);Q('#f08ac0',[22,-30],[54,-19],[80,-10],[52,-13],[20,-24]);E(g,'#2a0830',84,-4,4.6,3.2);P(g,'#ffc83d',g=>g.rect(8,14,78,3.2));for(let i=0;i<7;i++)Q('#fff6dc',[14+i*10.6,16],[19+i*10.6,o?32:25],[24+i*10.6,16]);
  // horns
  for(const[x,h,c]of[[-16,34,'#c4741a'],[4,40,'#ffc83d']]){Q(c,[x,-30],[x+16,-34-h*.5],[x+12,-34-h],[x+24,-32-h*.4],[x+15,-28]);Q('#fff3b0',[x+4,-31],[x+17,-36-h*.5],[x+13,-33-h*.9],[x+19,-34-h*.4],[x+9,-30])}
  // the eye, and the bag under it
  E(g,'#1a0c2c',28,-15,19,17);E(g,'#fffdf0',28,-15,16.4,14.4);g.strokeStyle='#ff5a6e';g.lineWidth=.9;for(let i=0;i<7;i++){const a=i*.9+.4;g.beginPath();g.moveTo(28+cos(a)*15,-15+sin(a)*13);g.lineTo(28+cos(a+.16)*9,-15+sin(a+.16)*8);g.stroke()}P(g,'#5a1a5c',g=>{g.ellipse(28,4,15,4,-.1,0,TAU)});P(g,'#d070b0',g=>g.ellipse(28,2.6,13,2.4,-.1,0,TAU));Q('#5a1a5c',[6,-37],[54,-25],[50,-18],[10,-26]);
  // whiskers of ribbon
  g.lineCap='round';g.strokeStyle='#ffe27a';g.lineWidth=3;g.beginPath();g.moveTo(80,8);g.quadraticCurveTo(108,20,92,48);g.stroke();g.strokeStyle='#5cf0bc';g.beginPath();g.moveTo(70,12);g.quadraticCurveTo(86,36,62,52);g.stroke();
  // a nightcap that no longer helps
  P(g,'#2f52c8',g=>{g.moveTo(-46,-32);g.quadraticCurveTo(-34,-66,-4,-60);g.quadraticCurveTo(16,-52,12,-33);g.closePath()});P(g,'#5c86f0',g=>{g.moveTo(-36,-38);g.quadraticCurveTo(-26,-60,-4,-57);g.quadraticCurveTo(-20,-52,-24,-36)});P(g,'#2f52c8',g=>{g.moveTo(-40,-44);g.quadraticCurveTo(-60,-66,-76,-44);g.quadraticCurveTo(-62,-50,-44,-32)});E(g,'#fff6dc',-76,-41,7);E(g,'#fff',-78,-43,3);P(g,'#fff6dc',g=>g.roundRect(-50,-37,66,9,4.5));P(g,'#d8c8e8',g=>g.rect(-46,-31,58,2));for(const[x,y]of[[-22,-48],[-4,-44],[-54,-50]])E(g,'#ffe27a',x,y,2.2)},'#0c0a2c');
 A.drHead=[head(0),head(1)];
 const PT=[['#4a3596','#7a62cc','#ffc83d'],['#8c3a7c','#cb669c','#5cf0bc'],['#2a5a8c','#4a9ad0','#ff7ab0'],['#1f8a86','#5cf0bc','#ffe27a']];
 A.drSeg=PT.map(([a,b,c],n)=>bigArt(128,112,g=>{for(let i=0;i<3;i++){const x=24+i*30;P(g,i&1?'#ff7ab0':'#ffc83d',g=>{g.moveTo(x-12,24);g.lineTo(x-8,2);g.lineTo(x+14,24)})}P(g,a,g=>g.roundRect(6,18,116,76,26));P(g,b,g=>g.roundRect(12,22,104,26,13));P(g,n&1?'#fff6dc':'#ffe9b8',g=>g.roundRect(18,76,92,16,8));g.strokeStyle='#fff3c0';g.lineWidth=2.4;g.setLineDash([6,5]);g.beginPath();g.moveTo(64,20);g.lineTo(64,76);g.moveTo(10,54);g.lineTo(118,54);g.stroke();g.setLineDash([]);if(n===0){for(const s of[-1,1])P(g,c,g=>{for(let k=0;k<10;k++){const q=k&1?5:12,z=-PI/2+k*PI/5;g.lineTo(64+s*28+cos(z)*q,40+sin(z)*q)}})}else if(n===1){for(const[x,y]of[[36,38],[92,38],[36,66],[92,66]]){E(g,c,x,y,7);E(g,'#fff',x-2,y-2,2)}}else if(n===2){P(g,c,g=>{g.moveTo(64,70);g.bezierCurveTo(28,48,44,24,64,40);g.bezierCurveTo(84,24,100,48,64,70)})}else{g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.arc(38,46,12,.4,5);g.stroke();g.beginPath();g.arc(90,46,12,.4,5);g.stroke()}},'#0c0a2c'));
 A.drTail=bigArt(110,90,g=>{P(g,'#8c3a7c',g=>{g.moveTo(108,26);g.quadraticCurveTo(50,30,30,44);g.quadraticCurveTo(60,62,108,66)});for(let i=0;i<4;i++){const a=PI+(i-1.5)*.5;P(g,i&1?'#ff7ab0':'#ffc83d',g=>{g.moveTo(40,38);g.lineTo(40+cos(a)*36,45+sin(a)*36);g.lineTo(40,52)})}},'#0c0a2c');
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
 show(a,first){if(first){this.st='coil';this.bx=900;a.place(830,DR.Y);a.ground=true}this.V=5;this.ofx=this.fx;this.ofy=this.fy;this.bx+=5;this.coil();this.hist.push([this.fx,this.fy]);if(this.hist.length>520)this.hist.splice(0,140);a.ox=a.x;a.oy=a.y;a.x=this.bx-70;a.y=G.W.floorAt(a.x);a.speed=7;a.dir=1;a.ground=true;G.W.step(a);G.cam.x=this.bx;G.cam.y=748-G.cam.h/2}
 get ph(){return this.hp>20?1:this.hp>10?2:3}
 get calm(){return['intro','end'].includes(this.st)}
 get reach(){return 76}get drift(){return this.V}
 mid(){return this.bx}
 span(){return[this.bx-270,this.bx+270]}
 weak(){return[this.bx+this.fx+this.f*20,this.fy-10]}
 word(s){return s.mode==='guide'?'STEER IT':super.word(s)}
 // while it is coming, a line is a golden road and it has to take it
 mode(s){return['wind','charge'].includes(this.st)&&!this.guide&&s.kind!=='tap'&&!(s.flick==='jump'||s.flick==='bounce')&&s.L>70?'guide':null}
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
 beat(){this.hp=0;this.ko=1;this.pins=[];this.bells=[];this.plan=null;this.go('end');G.flash=1;G.freeze=14;Snd.play(null);Snd.sfx('shatter');say('GOOD NIGHT','');G.chance=0}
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
    if(t>96){if(this.al&&this.fy<this.al.y+30){this.al=null;this.jaw=0;this.gulp=1;Snd.sfx('deny');Snd.sfx('ink');G.freeze=8;G.shake=14;pop(this.x,this.y-120,'GULP','#ffe27a',20);card(this.name,'It swallowed the alarm. It cannot sleep either')}if(this.roll()){this.ct=40;this.go('coil')}}break}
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
 bodyArt(g,cx,cy){const T=G.T,bx=this.bx-cx;for(const[k,x,y,a]of this.segs()){const Y=y-cy+sin(T*.12+k)*3+this.sink;if(k===10)this.blit(g,A.drTail,bx+x,Y,a,40,45);else{this.blit(g,A.drSeg[k%4],bx+x,Y,a,64,56);
   if(k===2&&this.gulp){const r=sin(T*1.6)*3;g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,round(bx+x-70),round(Y-70),140,140);g.globalCompositeOperation='source-over';g.drawImage(AL.face,round(bx+x-27+r),round(Y-29),54,54);handLine(g,round(bx+x+r),round(Y-2),T*.3,16,3,'#f2314f');handLine(g,round(bx+x+r),round(Y-2),T*.05,11,3,'#3a1840')}}}}
 behind(g,cx,cy,w,h){if(this.st==='intro'&&this.t<96)return;if(!['down','end'].includes(this.st))this.bodyArt(g,cx,cy);
  for(const p of this.pins)if(!p.hit){const x=this.bx+p.x-cx+max(0,40-p.t)**2*.3*sign(p.x),y=p.y+sin(G.T*.05+p.x)*6-cy;g.strokeStyle='#ffe9b8';g.lineWidth=1;g.beginPath();for(const s of[-1,1]){g.moveTo(round(x),round(y-50));g.lineTo(round(x+s*34),round(y-112))}g.stroke();for(const s of[-1,0,1]){const X=round(x+s*36),Y=round(y-122-(s?0:16)+sin(G.T*.07+s)*3);g.fillStyle=['#ff7ab0','#ffe27a','#8ff6ff'][s+1];g.beginPath();g.ellipse(X,Y,15,18,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(X-7,Y-9,4,6)}g.globalCompositeOperation='lighter';const r=100+sin(G.T*.16)*10;g.drawImage(A.glow.pink,round(x-r),round(y-r),r*2,r*2);g.globalCompositeOperation='source-over';g.drawImage(A.pins,round(x-85),round(y-85))}}
 draw(g,cx,cy,al){const T=G.T,bx=this.bx-cx;if(this.al){alarmist(g,bx+this.al.x,this.al.y-cy,1,sin(T*.3)*.16,1)}if(this.st==='intro'&&this.t<96)return;
  if(this.plan&&(this.st==='wind'||this.st==='charge')&&!this.guide){const P=this.plan;for(let i=0;i<P.length;i+=1){g.fillStyle=(i+(T>>1))%4<2?'#ff5a6e':'#fff';g.fillRect(round(P[i][0]+bx)-2,round(P[i][1]-cy)-2,5,5)}}
  if(this.guide){const P=this.guide.p;for(let i=0;i<P.length;i++){const z=7+round(sin(i*.6-T*.4)*2);g.fillStyle='rgba(255,212,92,.35)';g.fillRect(round(P[i][0]+bx)-z,round(P[i][1]-cy)-z,z*2,z*2);g.fillStyle=(i+(T>>1))%4?'#ffd45c':'#fff';g.fillRect(round(P[i][0]+bx)-4,round(P[i][1]-cy)-4,8,8)}}
  const lay=['down','end'].includes(this.st);if(lay)this.bodyArt(g,cx,cy);const fl=this.flinch||[0,0],x=bx+lerp(this.ofx,this.fx,al)+fl[0],y=lerp(this.ofy,this.fy,al)-cy+fl[1]+this.sink,im=A.drHead[this.jaw?1:0],a=this.an,f=cos(a)<0;g.save();if(this.fy>DR.Y-40&&this.st==='intro'){g.beginPath();g.rect(0,0,G.cam.w+4,DR.Y-cy);g.clip()}
  g.translate(round(x),round(y));g.scale(f?-1:1,1);g.rotate(round((f?atan2(sin(a),-cos(a)):a)/(PI/24))*PI/24);g.drawImage(im,-150,-160);
  // the eye follows him. Out cold it is a spiral, asleep it is a line
  const S=1.75,ex=28*S,ey=-15*S;if(this.sleep>.2||this.st==='end'&&this.t<70){g.fillStyle='#b04a9c';g.beginPath();g.ellipse(ex,ey,17*S,15*S,0,0,TAU);g.fill();g.fillStyle='#2a0830';for(let i=-12;i<=12;i++)g.fillRect(round(ex+i*2),round(ey+6+(1-(i/12)**2)*9),3,3)}
  else if(this.st==='down'){g.strokeStyle='#7a2a7c';g.lineWidth=4;g.beginPath();for(let i=0;i<40;i++){const q=i*.38+T*.16,r=i*.56;g.lineTo(ex+cos(q)*r,ey+sin(q)*r*.9)}g.stroke()}
  else{const h=heroC(),d=atan2(h[1]-this.fy,(h[0]-this.x)*(f?-1:1)),k=T%150<6?.1:1;g.fillStyle='#f2314f';g.beginPath();g.ellipse(ex+cos(d)*10,ey+sin(d)*8,12,13*k,0,0,TAU);g.fill();g.fillStyle='#1a0c2c';g.beginPath();g.ellipse(ex+cos(d)*12,ey+sin(d)*10,6,8*k,0,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(round(ex+cos(d)*10-6),round(ey+sin(d)*8-7),4,4)}
  if(this.flash&2){g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.drawImage(im,-150,-160);g.globalCompositeOperation='source-over';g.globalAlpha=1}g.restore();
  if(this.st==='down')for(let i=0;i<5;i++){const q=T*.08+i*TAU/5;g.drawImage(A.star[2+(i&1)],round(x+this.f*10+cos(q)*84-13),round(y-120+sin(q)*20-13))}
  if(this.sleep>.6)for(let i=0;i<3;i++){const q=(T*.008+i/3)%1,z=pixText('Z','#dfe8ff',10+(i&1)*10);g.globalAlpha=min(1,(1-q)*2.4);g.drawImage(z,round(x-60-q*60),round(y-110-q*90));g.globalAlpha=1}
  for(const b of this.bells){if(!A.bellet)continue;const X=round(bx+b.x),Y=round(b.y-cy);g.globalCompositeOperation='lighter';g.drawImage(A.glow.pink,X-36,Y-36,72,72);g.globalCompositeOperation='source-over';g.drawImage(A.bellet,X-20,Y-20)}
  const c=this.coughed;if(c)alarmist(g,bx+c.x,c.y-cy,1,c.t*.2,0);if(this.open&&!this.ko&&!this.fall&&!this.st0)this.spot(g,cx,cy)}
 pad(g){const s=Pad.s,bx=this.bx;if(this.al){const q=w2p(bx+this.al.x,this.al.y);g.strokeStyle='#ffd45c';g.lineWidth=3;g.beginPath();g.arc(q[0],q[1],44*s,0,TAU);g.stroke()}if(this.st==='intro'&&this.t<96)return;
  if(this.plan&&(this.st==='wind'||this.st==='charge'))padLine(g,this.plan.filter((q,i)=>i%4===0).map(q=>[q[0]+bx,q[1]]),'rgba(255,90,110,.85)',4,[6,11]);if(this.guide)padLine(g,this.guide.p.map(q=>[q[0]+bx,q[1]]),'#ffd45c',7);
  g.strokeStyle='#ff8ac0';g.lineWidth=2.4;for(const[k,x,y,a]of this.segs()){const u=w2p(bx+x,y);if(u[0]<-60||u[0]>Pad.w+60)continue;g.save();g.translate(...u);g.rotate(a);g.beginPath();g.roundRect(-46*s,-32*s,92*s,64*s,18*s);g.stroke();g.restore()}
  const u=w2p(this.x,this.fy);g.save();g.translate(...u);g.scale((cos(this.an)<0?-1:1)*s*1.75,s*1.75);g.lineWidth=3/(s*1.75);g.fillStyle='#16225c';g.beginPath();[[-48,-30],[-30,-58],[0,-58],[12,-34],[56,-20],[90,-4],[84,16],[30,18],[70,30],[56,40],[-10,34],[-46,28],[-48,-30]].forEach(q=>g.lineTo(...q));g.fill();g.stroke();g.strokeStyle='#ffd45c';g.beginPath();if(this.st==='down'){for(let i=0;i<24;i++)g.lineTo(28+cos(i*.5)*i*.5,-15+sin(i*.5)*i*.5)}else g.arc(28,-15,11,0,TAU);g.stroke();g.restore();
  for(const p of this.pins)if(!p.hit){const q=w2p(bx+p.x,p.y),r=48*s;g.strokeStyle='#ff5a6e';g.fillStyle='rgba(255,90,110,.3)';g.lineWidth=3.4;g.beginPath();g.arc(q[0],q[1],r,0,TAU);g.fill();for(let i=0;i<12;i++){const a=i/12*TAU;g.moveTo(q[0]+cos(a)*r,q[1]+sin(a)*r);g.lineTo(q[0]+cos(a)*r*1.5,q[1]+sin(a)*r*1.5)}g.stroke()}
  for(const b of this.bells){const q=w2p(bx+b.x,b.y);g.fillStyle='#ff5a6e';g.beginPath();g.arc(q[0],q[1],8,0,TAU);g.fill()}if(this.open&&!this.ko&&!this.fall)this.padSpot(g)}
}
function startDragon(){G.boss=new Dragon();G.boss.bx=G.hero.x+80;G.lockCam=null;G.mood=1;G.hero.speed=DR.V;Snd.play('bell')}
