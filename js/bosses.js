'use strict';
// A line drawn through a boss is an attack: he runs it and hits whatever it crosses. Where it crosses is the whole fight.
const starts=(s,d)=>hypot(s.p[0][0]-heroC()[0],s.p[0][1]-heroC()[1])<d;
const isMove=s=>s.flick&&starts(s,40); // a short flick that begins on him still moves him
const bobLine=(g,p,cx,cy,c1,c2,w,t)=>{for(let i=0;i<p.length;i+=1){const y=p[i][1]+sin(i*.9+t*.4)*w;g.fillStyle=i&1?c1:c2;g.fillRect(round(p[i][0]-cx)-2,round(y-cy)-2,4,4)}};
const padLine=(g,p,col,w,dash)=>{if(p.length<2)return;g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';if(dash)g.setLineDash(dash);g.beginPath();p.forEach((q,i)=>{const u=w2p(...q);i?g.lineTo(...u):g.moveTo(...u)});g.stroke();g.setLineDash([])};
const arcAt=(x,y,r,a0,a1,n=30)=>Array.from({length:n},(_,i)=>{const a=lerp(a0,a1,i/(n-1));return[x+cos(a)*r,y+sin(a)*r]});
// ---------- THE BRAWL: what both fights share ----------
const MCOL_HIT='#ff5a6e';
const BLOW={dash:['SLASH',1],rise:['UPPERCUT',1],stomp:['COMET DROP',2],arc:['MOON KICK',1],zigzag:['SHATTERSTEP',2],spiral:['TWISTER',2],infinity:['ETERNITY',3],circle:['HALO CUTTER',2],free:['COMBO',1]};
class Brawler{
 targets(){return[]}
 // nobody has to start a fight with empty pockets
 gift(){if(G.mode==='play'||G.fading)G.rings=max(G.rings,15)}
 get verb(){return''}
 get free(){return this.open}
 home(){return null}
 // does this line go through him?
 aims(s){if(this.calm||!s.p||s.kind==='tap')return false;const n=s.p.length,d=min(distTo(s.p,this.x,this.y),this.open?distTo(s.p,...this.weak())-8:1e9);if(d>this.r*.8)return this.aims2(s);return!(s.flick==='jump'&&n<9)||d<this.r*.5}
 aims2(){return false}
 claim(s){if(s.mode!=='hit')return false;if(G.sk.run)return true;const p0=resample(s.p,4),w=this.weak(),path=p=>{const a=p.findIndex(q=>hypot(q[0]-w[0],q[1]-w[1])<this.wr),b=p.findIndex(q=>hypot(q[0]-this.x,q[1]-this.y)<this.r*.55);return this.open&&a>=0&&(this.soft||b<0||a<=b+1)};
  let p=p0,ok=path(p);const mess=s.kind==='free'&&p0.filter(q=>hypot(q[0]-this.x,q[1]-this.y)<this.r+14).length>75;if(mess&&!this.soft)ok=false;else if(!ok&&hypot(p[0][0]-this.x,p[0][1]-this.y)<this.r){const r=p0.slice().reverse();if(path(r)){p=r;ok=true}}
  const b=BLOW[s.kind]||BLOW.free;G.sk.go(s.kind==='stomp'?'free':s.kind,[heroC(),...p],{max:19});const r=G.sk.run;if(!r)return true;r.v=max(r.v,13);r.free=1;r.atk={ok,name:b[0],n:b[1],done:0};this.held=1;this.lh=heroC();G.used.add(s.kind);this.struck=0;Snd.sfx('boost');say(b[0],'');return true}
 // he is on the line now: has he got there yet?
 clash(){const r=G.sk.run,h=heroC(),l=this.lh||h;this.lh=h;if(!r||!r.atk){this.held=0;return}if(r.atk.done)return;const w=this.weak(),seg=[l,h],near=(x,y)=>distTo([...seg,h],x,y);
  this.cut(r,near);if(r.atk.ok&&near(...w)<this.wr+4)return this.land(r,w);
  if(!r.atk.ok&&near(this.x,this.y)<this.r*.62&&(r.d>60||hypot(h[0]-this.x,h[1]-this.y)<this.r*.62)){const k=sign(h[0]-this.x||1);G.sk.run=null;G.hero.launch(k*5.4,-4.6,true);G.hero.hurt=24;G.sk.flut=false;G.shake=6;Snd.sfx('deny');Snd.sfx('hit');spark(h[0],h[1],12,['#fff','#cfe8ff'],4);pop(this.x,this.y-this.r-22,this.clang(),'#cfe8ff');this.held=0}}
 cut(){}
 land(r,w){const a=G.hero,h=heroC(),k=sign(h[0]-this.x||a.dir);r.atk.done=1;G.sk.run=null;const n=r.atk.n;this.combo=(this.combo||0)+1;a.launch(k*3.6,-6.2,true);a.hurt=max(a.hurt,50);G.sk.flut=false;G.sk.hop=0;this.held=0;this.kick=[-k*9,-3];G.ink=min(100,G.ink+55);
  for(let i=0;i<14;i++){const q=i/14*TAU;G.parts.push({x:w[0],y:w[1],vx:cos(q)*7,vy:sin(q)*7,g:0,l:16,c:i&1?'#fff':'#ffd45c',s:4})}G.wave={x:w[0],y:w[1]+10,r:8};G.flash=max(G.flash,.3);
  G.pops=[];for(let i=0;i<2;i++)G.W.rings.push({x:w[0],y:w[1],vx:(i?1:-1)*2.2,vy:-5,loose:260});this.hit(n,r.atk.name+(this.combo>1?' ×'+this.combo:''));if(this.hp>0&&this.open)G.chance=78}
 shove(){if(this.kick){this.x=clamp(this.x+this.kick[0],130,this.wide-130);this.y+=this.kick[1];this.kick[0]*=.8;this.kick[1]*=.8;if(abs(this.kick[0])<.4)this.kick=null}}
 // a little tutorial line from him to the soft spot, in from the side it can be reached
 route(){const h=heroC(),w=this.weak(),d=atan2(w[1]-this.y,w[0]-this.x),o=[w[0]+cos(d)*84,min(672,w[1]+sin(d)*84)],e=[lerp(w[0],this.x,.5),lerp(w[1],this.y,.5)],m=[lerp(h[0],o[0],.5)+(h[1]>o[1]?0:0),lerp(h[1],o[1],.5)];
  // go round him, not through him
  const q=[h];if(distTo([h,o],this.x,this.y)<this.r+26){const s=sign((o[0]-h[0])*(this.y-h[1])-(o[1]-h[1])*(this.x-h[0]))||1,a=atan2(o[1]-h[1],o[0]-h[0])-s*PI/2;q.push([clamp(this.x+cos(a)*(this.r+70),30,this.wide-30),clamp(this.y+sin(a)*(this.r+70),330,676)])}else q.push(m);q.push(o,w,e);return spline(q)}
 // the soft spot glows, with arrows running into it
 spot(g,cx,cy){const w=this.weak(),d=atan2(w[1]-this.y,w[0]-this.x),x=round(w[0]-cx),y=round(w[1]-cy),b=8+sin(G.T*.3)*3;g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,x-58,y-58,116,116);g.globalCompositeOperation='source-over';for(let i=0;i<20;i++){const a=i/20*TAU+G.T*.05;g.fillStyle=i&1?'#fff':MCOL_HIT;g.fillRect(round(x+cos(a)*(this.wr-8+b*.5))-2,round(y+sin(a)*(this.wr-8+b*.5))-2,4,4)}
  for(let i=0;i<3;i++){const u=40+((i*20-G.T*1.1)%60+60)%60,X=x+cos(d)*u,Y=y+sin(d)*u;g.fillStyle=i&1?'#fff':'#ffd45c';for(let k=0;k<6;k++)for(const s of[-1,1]){const A0=d+s*.62;g.fillRect(round(X+cos(A0)*k*2)-1,round(Y+sin(A0)*k*2)-1,3,3)}}}
 padSpot(g){const w=this.weak(),q=w2p(...w),d=atan2(w[1]-this.y,w[0]-this.x),R=max(13,this.wr*Pad.s)+sin(G.T*.2)*2;g.fillStyle='rgba(255,90,110,.35)';g.strokeStyle=MCOL_HIT;g.lineWidth=3.5;g.beginPath();g.arc(q[0],q[1],R,0,TAU);g.fill();g.stroke();g.strokeStyle='#ffd45c';g.lineWidth=4;g.beginPath();for(let i=0;i<2;i++){const u=R+10+i*13+(1-(G.T%40)/40)*8,x=q[0]+cos(d)*u,y=q[1]+sin(d)*u;g.moveTo(x+cos(d+.8)*9,y+sin(d+.8)*9);g.lineTo(x,y);g.lineTo(x+cos(d-.8)*9,y+sin(d-.8)*9)}g.stroke()}
}
const redDots=(g,x0,y0,x1,y1,cx,cy,w=3)=>{const n=max(1,hypot(x1-x0,y1-y0)/9);for(let i=0;i<n;i++){g.fillStyle=(i+(G.T>>1))%3?'#ff5a6e':'#fff';g.fillRect(round(lerp(x0,x1,i/n)-cx)-1,round(lerp(y0,y1,i/n)-cy)-1,w,w)}};
// ---------- THE ALARMIST: his glass has one open hour, and his own hand points at it ----------
class Alarmist extends Brawler{
 constructor(){super();this.name='THE ALARMIST';this.max=18;this.wide=820;this.reset()}
 reset(){Object.assign(this,{hp:this.hp?min(this.max,ceil(this.hp/6)*6):this.max,x:560,y:300,ox:560,oy:300,t:0,st:'intro',waves:[],bells:[],stabs:[],rain:[],k:'boss',r:57,wr:36,hour:-1.1,hand:0,flash:0,n:0,combo:0,open:0,held:0,kick:null,tired:0});this.gift();G.lockCam=[410,560]}
 get ph(){return this.hp>12?1:this.hp>6?2:3}
 get calm(){return this.st==='intro'||this.st==='dead'}
 get soft(){return this.st==='bed'}
 weak(){return this.st==='bed'?[this.x,this.y]:[this.x+cos(this.hour)*58,this.y+sin(this.hour)*58]}
 clang(){return this.open?'GO IN WHERE HIS HAND POINTS':'THE GLASS HOLDS'}
 go(st){this.st=st;this.t=0;this.open=st==='stuck'||st==='tired'||st==='bed'?1:0;if(st==='stuck'||st==='tired'){this.combo=0;this.tick(st==='stuck'?1:0)}}
 // the hand jumps to another hour. Stuck in the floor, only the top half can be reached
 tick(up){const h=heroC(),a=atan2(h[1]-this.y,h[0]-this.x);let b=this.hour,n=0;do b=up||this.y>600?-PI/2+(hash(++this.n,3)-.5)*2.7:a+(hash(++this.n,5)<.5?-1:1)*(1.1+hash(this.n,7)*.9);while(++n<9&&(abs(atan2(sin(b-this.hour),cos(b-this.hour)))<.7||this.y+sin(b)*100>680));this.hour=b;Snd.sfx('star',this.n%7)}
 hit(n,why){const p=this.ph,lo=(3-p)*6;this.hp=max(lo,this.hp-n);this.flash=22;Snd.sfx('hit');Snd.sfx('bell');Snd.sfx('boom');G.shake=13;G.freeze=9;G.score+=400*n;spark(this.x,this.y,26,['#ffc83d','#f2314f','#fff'],6);pop(this.x,this.y-88,why,'#ffe27a',20);
  if(this.st==='bed')return this.die();
  if(this.hp<=0){this.bells=[];this.stabs=[];this.rain=[];this.waves=[];this.go('bed');say('FINISH HIM','ONE LINE, STRAIGHT THROUGH')}
  else if(this.ph!==p){this.seq=-1;this.go('dizzy');say(this.ph===2?'NOW HE IS AWAKE TOO':'HE IS RUNNING LATE','')}
  else if(this.combo>=3)this.go('burst');else{this.t=min(this.t,20);this.tick(this.st==='stuck')}}
 die(){this.hp=0;this.go('dead');G.freeze=16;G.flash=1;Snd.play(null);say('GOOD NIGHT','')}
 bell(x,y,d,v){this.bells.push({x,y,ox:x,oy:y,vx:cos(d)*v,vy:sin(d)*v,t:0});Snd.sfx('bell')}
 // a line that only meets his bells kicks them back at him
 aims2(s){return this.bells.some(b=>!b.back&&distTo(s.p,b.x,b.y)<22)}
 cut(r,near){for(const b of this.bells)if(!b.back&&near(b.x,b.y)<32){b.back=1;G.freeze=4;G.shake=5;Snd.sfx('spring');Snd.sfx('hit');spark(b.x,b.y,14,['#fff','#8ff6ff'],5);pop(b.x,b.y-20,'RETURNED','#8ff6ff');G.score+=150}}
 next(){const P=this.ph,o=P===1?['bells','dive']:P===2?['stab','dive','bells','dive']:['rain','stab','dive','bells','stab','dive'];this.go(o[this.seq=((this.seq??-1)+1)%o.length])}
 update(){const a=G.hero,h=heroC(),P=this.ph,fy=700;this.ox=this.x;this.oy=this.y;this.clash();this.shove();if(this.flash)this.flash--;if(this.held&&this.open)return;this.t++;const t=this.t;
  this.hand=this.open&&this.st!=='bed'?this.hour+PI/2:this.hand+(this.st==='stab'?0:this.st==='bells'?.3:.05);
  const hov=(X,Y,k=.035)=>{this.x+=(clamp(X,130,690)-this.x)*k;this.y+=(Y+sin(G.wt*.05)*16-this.y)*.06},side=()=>h[0]>410?h[0]-250:h[0]+250;
  switch(this.st){
  case'intro':this.y=lerp(this.y,520,.04);if(t===50){Snd.sfx('bell');G.shake=6}if(t>100)this.next();break;
  case'bells':{hov(side(),500);const gap=P===3?22:30,n=P+2;if(t>=36&&(t-36)%gap===0&&(t-36)/gap<n){const d=atan2(h[1]-this.y,h[0]-this.x);if(P===1)this.bell(this.x,this.y,d,4.2);else for(const q of[-.24,.24])this.bell(this.x,this.y,d+q,4.4+P*.3)}if(t>36+gap*n+50)this.go('tired')}break;
  case'stab':{hov(t<20?410:this.x,470);const n=P===3?5:3,gap=P===3?26:34;if(t>=24&&(t-24)%gap===0&&(t-24)/gap<n){const m=P===3?3:1,d=atan2(h[1]-this.y,h[0]+a.speed*9-this.x);for(let i=0;i<m;i++)this.stabs.push({a:d+(i-(m-1)/2)*.5,t:0});Snd.sfx('deny')}if(t>24+gap*n+50)this.go('tired')}break;
  case'rain':hov(410,430);if(t===10)say('ALL THE ALARMS','');if(t>30&&t<230&&t%22===0)this.rain.push({x:t%44?clamp(h[0]+a.speed*12,40,780):60+hash(t,this.n)*700,t:0});if(t>290)this.go('tired');break;
  case'dive':if(t<(P===3?40:54)){this.x+=(h[0]-this.x)*.13;this.y+=(360-this.y)*.12;this.vy=0}else{this.vy=min(17,this.vy+1);this.y+=this.vy;if(this.y>=fy-60){this.y=fy-60;Snd.sfx('boom');G.shake=18;for(const d of P>1?[-1,1,-.55,.55]:[-1,1])this.waves.push({x:this.x+d*30,v:d*5.2,l:170});spark(this.x,fy,30,['#ff9d55','#fff'],6,{vy:-2});this.go('stuck')}}break;
  case'stuck':if(t>210)this.go('burst');break;
  case'tired':this.y+=(560+sin(G.wt*.09)*12-this.y)*.05;if(t>230)this.go('burst');break;
  case'burst':if(t===1)Snd.sfx('deny');if(t<26){this.y+=(520-this.y)*.1;if(t===14)say('','')}if(t===26){Snd.sfx('bell');Snd.sfx('boom');G.shake=10;G.wave={x:this.x,y:this.y,r:10};this.ring=1}if(t>60)this.next();break;
  case'dizzy':this.y+=(520+sin(t*.2)*10-this.y)*.08;if(t>70)this.next();break;
  case'bed':this.y+=(600-this.y)*.07;this.x+=(clamp(this.x,250,570)-this.x)*.05;break;
  case'dead':this.y+=.5;if(t%6===0&&t<100){spark(this.x+Math.random()*100-50,this.y+Math.random()*100-50,16,['#ffc83d','#fff','#8ff6ff'],5);Snd.sfx('pop',t/12|0)}if(t===110){G.flash=1;Snd.sfx('boom');this.gone=1;bossDone('bell')}break}
  // the burst is a ring of sound: stand back or be thrown
  if(this.ring){this.ring+=5;if(abs(hypot(h[0]-this.x,h[1]-this.y)-this.ring)<9&&this.ring<150)hurt(this.x);if(this.ring>160)this.ring=0}
  for(const b of this.bells){b.ox=b.x;b.oy=b.y;b.t++;if(b.back){const d=hypot(this.x-b.x,this.y-b.y)||1;b.x+=(this.x-b.x)/d*13;b.y+=(this.y-b.y)/d*13;if(d<60){b.dead=1;this.flash=16;G.shake=8;Snd.sfx('hit');Snd.sfx('shatter');spark(b.x,b.y,18,['#cfe8ff','#fff','#ffc83d'],5);if(!this.open&&!['dizzy','dead','bed'].includes(this.st)){this.bells.forEach(q=>q.dead=1);this.go('tired');say('OFF BALANCE','')}}}
   else{b.vy+=.012;b.x+=b.vx;b.y+=b.vy;const s=G.W.surfaces.find(s=>s.rail&&!s.off&&s.has(b.x)&&abs(s.at(b.x)-b.y)<16);if(s){b.back=1;Snd.sfx('spring');spark(b.x,b.y,12,INKC,4)}else if(hypot(b.x-h[0],b.y-h[1])<24){if(hurt(b.x))b.dead=1}if(b.y>fy-8||b.x<0||b.x>820){b.dead=1;spark(b.x,min(b.y,fy-8),10,['#ff9d55','#fff'],3)}}}
  this.bells=this.bells.filter(b=>!b.dead);
  for(const s of this.stabs){s.t++;if(s.t===30){Snd.sfx('scratch');G.shake=5}if(s.t>30&&s.t<40){const X=this.x+cos(s.a)*620,Y=this.y+sin(s.a)*620;if(distTo([[this.x,this.y],[X,Y]],h[0],h[1])<17)hurt(this.x)}}this.stabs=this.stabs.filter(s=>s.t<46);
  for(const r of this.rain){r.t++;r.y=r.t<34?-99:min(fy-12,180+(r.t-34)**2*.9);if(r.t>34&&!r.hit){if(hypot(r.x-h[0],r.y-h[1])<30)hurt(r.x);if(r.y>=fy-12){r.hit=r.t;G.shake=5;Snd.sfx('bell');spark(r.x,fy-8,12,['#ffc83d','#fff'],4,{vy:-1})}}}this.rain=this.rain.filter(r=>!r.hit||r.t-r.hit<8);
  for(const w of this.waves){w.x+=w.v;w.l--;if(abs(w.x-a.x)<14&&a.y>fy-30)hurt(w.x)}this.waves=this.waves.filter(w=>w.l>0&&w.x>0&&w.x<820);
  if(!this.open&&!['dizzy','dead','intro'].includes(this.st)&&hypot(h[0]-this.x,h[1]-this.y)<66&&!(G.sk.run&&G.sk.run.atk))if(G.sk.run||G.over||G.super){G.sk.run=null;a.launch(sign(h[0]-this.x||1)*5,-4.4,true);Snd.sfx('deny')}else hurt(this.x)}
 draw(g,cx,cy,al){if(this.gone)return;const x=lerp(this.ox,this.x,al)-cx,y=lerp(this.oy,this.y,al)-cy,st=this.st,sh=st==='bells'||st==='dive'&&this.t<54||st==='burst'&&this.t<26?sin(G.T*1.7)*2.5:this.flash?sin(G.T*2.4)*4:0,out=st==='stuck'||st==='tired'||st==='dizzy'||st==='bed';
  if(st==='dive'){g.fillStyle=`rgba(255,90,110,${.16+.12*(G.T>>2&1)})`;g.fillRect(round(x)-60,0,120,2000)}
  for(const r of this.rain)if(r.t<36){g.fillStyle=`rgba(255,90,110,${.14+.12*(G.T>>2&1)})`;g.fillRect(round(r.x-cx)-18,0,36,round(700-cy))}
  for(const s of this.stabs)if(s.t<=30)redDots(g,this.x+cos(s.a)*60,this.y+sin(s.a)*60,this.x+cos(s.a)*560,this.y+sin(s.a)*560,cx,cy,s.t>20?4:3);
  g.save();g.translate(round(x+sh),round(y));if(st==='dizzy'||st==='bed')g.rotate(sin(this.t*.16)*.16);
  g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,-120,-120,240,240);g.globalCompositeOperation='source-over';const kx=this.x>G.hero.x?76:-76;g.save();g.translate(kx,4);g.scale(kx<0?-1.5:1.5,1.5);g.drawImage(A.key,-15,-14);g.restore();
  g.drawImage(A.clockB[st==='bells'||st==='burst'?(G.T>>1)&1:0],-72,-78);
  const L=(a,l,w,c)=>{for(let i=2;i<l;i+=1.5){g.fillStyle=c;g.fillRect(round(cos(a)*i-w/2),round(sin(a)*i-w/2),w,w)}};
  g.fillStyle='#0c0a2c';if(out||this.flash){for(const s of[-14,14])for(let i=-5;i<=5;i++){g.fillRect(s+i,-8+i,3,3);g.fillRect(s+i,-8-i,3,3)}}else if(st==='dead'){for(const s of[-14,14])for(let i=-6;i<=6;i++)g.fillRect(s+i,-6+(6-abs(i)>>1),3,3)}else for(const s of[-1,1]){g.fillStyle='#0c0a2c';g.fillRect(s*14-5,-14,10,15);for(let i=0;i<14;i++)g.fillRect(s*(8+i)-1,-14-(i>>1),3,4);g.fillStyle='#fff';g.fillRect(s*14-2,-9,4,5)}
  g.fillStyle='#7a1230';if(out)g.fillRect(-7,14,14,10);else{g.fillRect(-14,14,28,st==='bells'||st==='burst'?13:5);g.fillStyle='#fff';for(let i=-12;i<12;i+=6)g.fillRect(i,14,4,4)}L(this.hand-PI/2,this.open?34:27,4,'#f2314f');L(this.hand/6,18,4,'#3a1840');
  // the glass: whole when he is guarded, one hour missing when he is not
  if(st!=='dead'&&st!=='bed')for(let i=0;i<72;i++){const a=i/72*TAU,q=abs(atan2(sin(a-this.hour),cos(a-this.hour)));if(this.open&&q<.55)continue;g.fillStyle=i%9<3?'#fff':'rgba(190,226,255,.8)';g.fillRect(round(cos(a)*56)-1,round(sin(a)*56)-1,3,3)}
  for(let c=0;c<(18-this.hp)*.7;c++){let X=cos(c*2.4)*30,Y=sin(c*2.4)*30;g.fillStyle='#3a1840';for(let i=0;i<7;i++){X+=cos(c*2+(i&2?.7:-.5))*2.6;Y+=sin(c*2+(i&2?.7:-.5))*2.6;g.fillRect(round(X),round(Y),2,2)}}
  if(this.flash&&this.flash&2){g.globalCompositeOperation='lighter';g.globalAlpha=.8;g.drawImage(A.clockB[0],-72,-78)}g.restore();
  for(const s of this.stabs)if(s.t>30){const k=min(1,(s.t-30)/3)*min(1,(46-s.t)/6);for(let i=50;i<50+570*k;i+=5){const X=this.x+cos(s.a)*i-cx,Y=this.y+sin(s.a)*i-cy,W1=12-i*.012;g.fillStyle='#7a1230';g.fillRect(round(X-W1/2)-2,round(Y-W1/2)-2,W1+4,W1+4)}for(let i=50;i<50+570*k;i+=5){const X=this.x+cos(s.a)*i-cx,Y=this.y+sin(s.a)*i-cy,W1=12-i*.012;g.fillStyle=i%15?'#f2314f':'#ffb0bc';g.fillRect(round(X-W1/2),round(Y-W1/2),W1,W1)}}
  if(this.ring){for(let i=0;i<70;i++){const a=i/70*TAU;g.fillStyle=i&1?'#ffe27a':'#ff9d55';g.fillRect(round(x+cos(a)*this.ring)-3,round(y+sin(a)*this.ring)-3,6,6)}}
  if(this.open&&!this.held)this.spot(g,cx,cy);
  A.bellet=A.bellet||pixelate(40,40,g=>{g.translate(20,20);g.scale(1.3,1.3);P(g,'#ffc83d',g=>{g.moveTo(-11,7);g.quadraticCurveTo(-8,3,-8,-3);g.bezierCurveTo(-8,-14,8,-14,8,-3);g.quadraticCurveTo(8,3,11,7)});P(g,'#fff3b0',g=>g.ellipse(-3,-4,2,5,.2,0,TAU));E(g,'#f2314f',0,9,3)});
  const bl=(X,Y,r,k)=>{g.globalCompositeOperation='lighter';g.drawImage(A.glow[k],X-36,Y-36,72,72);g.globalCompositeOperation='source-over';g.save();g.translate(X,Y);g.rotate(r);g.drawImage(A.bellet,-20,-20);g.restore()};
  for(const b of this.bells)bl(round(lerp(b.ox,b.x,al)-cx),round(lerp(b.oy,b.y,al)-cy),sin(b.t*.5)*.5,b.back?'cyan':'pink');for(const r of this.rain)if(r.t>34)bl(round(r.x-cx),round(r.y-cy),sin(r.t*.6)*.4,'pink');
  for(const w of this.waves){const wx=round(w.x-cx),wy=round(700-cy);for(let i=0;i<4;i++){g.fillStyle=['#ffd98a','#ff9d55','#f2314f','#8c1d4c'][i];const hh=32-i*7+((G.T>>2)&1)*4;g.fillRect(wx-4-i*4*sign(w.v),wy-hh,5,hh)}}}
 extra(g){for(const b of this.bells){const q=w2p(b.x,b.y);g.fillStyle=b.back?'#8ff6ff':'#ff5a6e';g.beginPath();g.arc(q[0],q[1],8,0,TAU);g.fill();if(!b.back)padLine(g,[[b.x,b.y],[b.x+b.vx*26,b.y+b.vy*26]],'rgba(255,90,110,.7)',2,[3,6])}for(const s of this.stabs)padLine(g,[[this.x+cos(s.a)*60,this.y+sin(s.a)*60],[this.x+cos(s.a)*560,this.y+sin(s.a)*560]],MCOL_HIT,s.t>30?8:2.5,s.t>30?0:[6,8]);for(const r of this.rain)padLine(g,[[r.x,330],[r.x,690]],MCOL_HIT,r.t>34?6:2.5,r.t>34?0:[6,8]);if(this.st==='dive')padLine(g,[[this.x,this.y+40],[this.x,690]],MCOL_HIT,4,[8,8]);if(this.open&&!this.held)this.padSpot(g)}
 hint(){if(this.held||this.calm)return null;if(this.st==='bed'){const h=heroC();return{label:'ONE LAST LINE, STRAIGHT THROUGH HIM',pts:[h,[this.x,this.y],[this.x+(this.x-h[0])*.5,this.y+(this.y-h[1])*.5-20]],fast:1}}
  if(this.open)return{label:'DRAW INTO THE GAP IN HIS GLASS',pts:this.route(),fast:1};
  const b=this.bells.find(b=>!b.back);if(b)return{label:'KICK IT BACK. DRAW THROUGH THE BELL',pts:null};
  return{label:{dive:'GET OUT FROM UNDER HIM',stab:'STAY OFF THE RED LINES',rain:'WATCH THE FLOOR',burst:'BACK AWAY'}[this.st]||'DODGE. HE HAS TO TIRE',pts:null}}
}
// ---------- INKUBUS: cut its arms, or feed it a line it cannot swallow. Then go for the eye ----------
const GLYPH={infinity:t=>[sin(t*TAU)*70,sin(t*TAU*2)*32],circle:t=>[cos(t*TAU-PI/2)*52,sin(t*TAU-PI/2)*52],spiral:t=>[cos(t*TAU*2.2)*(6+t*52),sin(t*TAU*2.2)*(6+t*52)],zigzag:t=>{const k=t*4,i=min(3,floor(k)),f=k-i,Y=[36,-36,36,-36,36];return[-72+k*36,lerp(Y[i],Y[i+1],f)]}};
class Inkubus extends Brawler{
 constructor(){super();this.name='INKUBUS';this.max=18;this.hp=18;this.k='boss';this.wide=900;this.reset()}
 reset(){Object.assign(this,{hp:this.hp?min(18,ceil(this.hp/6)*6):18,x:600,y:300,ox:600,oy:300,t:0,st:'intro',flash:0,arms:[],pools:[],shade:null,meal:null,open:0,held:0,kick:null,combo:0,ea:0,r0:72,wr:40,seq:-1});this.gift();G.lockCam=[450,540]}
 get r(){return 0}get R(){return 74}
 get ph(){return this.hp>12?1:this.hp>6?2:3}
 get calm(){return['intro','shift','flee'].includes(this.st)}
 get soft(){return true}
 weak(){return[this.x+cos(this.ea)*44,this.y-6+sin(this.ea)*34]}
 clang(){return this.arms.some(a=>!a.cut)?'CUT ITS ARMS FIRST':'IT HAS NO SHAPE TO HIT'}
 aims(s){if(this.calm||s.kind==='tap')return false;const d=distTo(s.p,this.x,this.y);if(this.shade&&this.shade.on&&distTo(s.p,this.shade.x,this.shade.y)<40)return true;if(d<(this.open?84:58))return true;return this.arms.some(a=>!a.cut&&a.pts&&a.pts.some((q,i)=>i>3&&distTo(s.p,q[0],q[1])<16))&&!(s.flick==='jump')}
 claim(s){if(s.mode!=='hit')return false;if(G.sk.run)return true;const p=resample(s.p,4),w=this.weak(),b=BLOW[s.kind]||BLOW.free,ok=this.open&&distTo(p,...w)<this.wr&&!(s.kind==='free'&&p.filter(q=>hypot(q[0]-this.x,q[1]-this.y)<88).length>85);G.sk.go(s.kind==='stomp'?'free':s.kind,[heroC(),...p],{max:19});const r=G.sk.run;if(!r)return true;r.v=max(r.v,13);r.free=1;r.atk={ok,name:b[0],n:b[1],done:0};this.held=1;this.lh=heroC();G.used.add(s.kind);Snd.sfx('boost');say(b[0],'');return true}
 clash(){const r=G.sk.run,h=heroC(),l=this.lh||h;this.lh=h;if(!r||!r.atk){this.held=0;return}const near=(x,y)=>distTo([l,h,h],x,y);
  for(const a of this.arms)if(!a.cut&&a.pts&&a.pts.some((q,i)=>i>2&&near(q[0],q[1])<24)){a.cut=1;a.ct=0;const q=a.pts[a.pts.length>>1];G.freeze=5;G.shake=7;Snd.sfx('tear');Snd.sfx('hit');for(const z of a.pts)spark(z[0],z[1],3,['#0a0618','#7a3ff0','#ff9ac0'],3.4);const left=this.arms.filter(a=>!a.cut).length;pop(q[0],q[1]-24,left?left+' LEFT':'CUT','#ff9ac0',20);G.ink=min(100,G.ink+20);if(!left){r.atk.last=1;this.expose('NOTHING LEFT TO HOLD ON WITH')}}
  const s=this.shade;if(s&&s.on&&near(s.x,s.y)<40){spark(s.x,s.y,30,['#ff5a8c','#fff','#7a3ff0'],5);this.shade=null;G.shake=10;G.freeze=6;Snd.sfx('shatter');G.score+=500;this.expose('ONLY ONE OF YOU')}
  if(r.atk.ok&&near(...this.weak())<this.wr+4){this.land(r,this.weak());return}
  if(!r.atk.ok&&!r.atk.last&&!r.atk.sunk&&near(this.x,this.y)<44){r.atk.sunk=1;G.sk.run=null;G.hero.launch(sign(h[0]-this.x||1)*5.4,-4.6,true);G.hero.hurt=24;this.held=0;G.shake=4;Snd.sfx('ink');spark(h[0],h[1],16,['#0a0618','#7a3ff0'],4);pop(this.x,this.y-84,this.clang(),'#b48cff')}}
 expose(why){this.st='open';this.t=0;this.open=1;this.combo=0;this.meal=null;this.arms.forEach(a=>{if(!a.cut){a.cut=1;a.ct=0}});this.ea=atan2(heroC()[1]-this.y,heroC()[0]-this.x);Snd.sfx('boom');G.shake=10;say('ITS EYE IS OPEN',why)}
 hit(n,why){const p=this.ph,lo=(3-p)*6;this.hp=max(lo,this.hp-n);this.flash=26;G.freeze=9;G.shake=14;Snd.sfx('hit');Snd.sfx('boom');G.score+=500*n;spark(this.x,this.y,34,['#ff5a8c','#fff','#7a3ff0'],6);pop(this.x,this.y-96,why,'#ff9ac0',20);
  if(this.hp<=0){this.hp=0;this.open=0;this.st='flee';this.t=0;this.arms=[];this.pools=[];this.shade=null;say('IT RUNS','');return}
  if(this.ph!==p){this.seq=-1;this.open=0;this.st='shift';this.t=0;say(this.ph===2?'IT GROWS MORE ARMS':'IT LEARNED YOUR HANDWRITING','')}else if(this.combo>=3){this.open=0;this.st='reel';this.t=0}else{this.t=min(this.t,20);this.ea+=1.9+hash(this.hp,this.combo)*1.6}}
 next(){const P=this.ph,o=P===1?['lash','gulp']:P===2?['spit','lash','gulp']:['copy','lash','gulp','spit','lash'];this.open=0;this.st=o[this.seq=(this.seq+1)%o.length];this.t=0;if(this.st==='lash'){const n=P+1;this.arms=Array.from({length:n},(_,i)=>({i,t:-i*34,cut:0,ph:hash(i,this.seq)*6}))}
  if(this.st==='gulp')say('IT IS HUNGRY','FEED IT A YELLOW LINE');
  if(this.st==='copy'){const L=G.lastStrokes&&G.lastStrokes.length?G.lastStrokes[G.lastStrokes.length-1]:[[200,660],[350,540],[500,660]],p=resample(L.map(q=>[clamp(q[0],60,840),clamp(q[1],400,682)]),4);if(p.length<50){p.length=0;for(let i=0;i<90;i++)p.push([180+i*6,660-sin(i/89*PI)*120])}this.shade={p,i:0,x:p[0][0],y:p[0][1],on:false,d:1,n:0};say('IT COPIES YOUR LAST LINE','')}}
 volley(n,sp){const h=heroC();for(let i=0;i<n;i++){const a=atan2(h[1]-this.y,h[0]-this.x)+(i-(n-1)/2)*.3;G.W.ents.push({k:'orb',x:this.x,y:this.y+20,ox:this.x,oy:this.y,vx:cos(a)*sp,vy:sin(a)*sp,t:0,boss:1})}Snd.sfx('ink')}
 update(){const a=G.hero,h=heroC(),P=this.ph,T=G.wt;this.ox=this.x;this.oy=this.y;this.clash();this.shove();if(this.flash)this.flash--;for(const q of this.arms)if(q.cut)q.ct++;if(this.held)return this.reach(0);this.t++;const t=this.t;
  const hov=(bx,by,k=1)=>{this.x+=(clamp(bx+sin(T*.021)*90*k,120,780)-this.x)*.035;this.y+=(by+sin(T*.034)*22*k-this.y)*.05};
  switch(this.st){
  case'intro':hov(560,470);if(t===30)Snd.sfx('ink');if(t>100)this.next();break;
  case'reel':hov(450,440);if(t===8){this.volley(4+P,3);}if(t>50)this.next();break;
  case'shift':hov(450,440);if(t%8===0)spark(this.x,this.y,10,['#0a0618','#7a3ff0'],6);if(t>90)this.next();break;
  case'lash':hov(h[0]>450?h[0]-260:h[0]+260,470,.5);if(t>330)this.next();break;
  case'spit':hov(h[0]>450?h[0]-250:h[0]+250,430,.5);if(t>24&&t%(P===3?34:42)===0&&t<200)this.volley(P+1,3.6+P*.3);if(t>240)this.next();break;
  case'gulp':{hov(450,520,.3);if(t<30)break;const d=hypot(h[0]-this.x,h[1]-this.y)||1,m=this.meal,S=G.W.surfaces.find(s=>s.rail&&!s.off);
    if(!m&&S){const p=[];for(let x=S.x0;x<=S.x1;x+=8)p.push([x,S.at(x)]);if(hypot(p[0][0]-this.x,p[0][1]-this.y)>hypot(p[p.length-1][0]-this.x,p[p.length-1][1]-this.y))p.reverse();S.off=true;if(a.lane===S)a.leave();this.meal={p,i:0};Snd.sfx('ink')}
    if(m){for(let k=0;k<m.p.length;k++){const q=m.p[k],u=clamp((t-(m.t0=m.t0||t)-k*.35)/16,0,1);q[0]=lerp(q[0],this.x,u*.3);q[1]=lerp(q[1],this.y+14,u*.3)}if(t%4===0)Snd.pen(.3,.8);if(t-m.t0>18+m.p.length*.35){this.expose('IT CHOKED ON YOUR LINE')}break}
    if(t%3===0)spark(this.x+(h[0]-this.x)*.9+Math.random()*60-30,this.y+(h[1]-this.y)*.9,1,['#b48cff','#fff'],.5,{vx:(this.x-h[0])/d*5,vy:(this.y-h[1])/d*5,g:0});
    if(!G.sk.run&&!a.hurt){const f=.5+P*.16+(t-30)*.006;a.x=clamp(a.x+(this.x-a.x>0?1:-1)*min(3.3,f*1.9),20,880);if(abs(a.x-this.x)<150&&!a.ground)a.vy-=.16;if(abs(a.x-this.x)<46&&a.ground){a.launch(0,-7,true)}}
    if(d<62&&!a.hurt){Snd.sfx('hit');hurt(this.x-60*(h[0]<this.x?-1:1));a.launch(sign(h[0]-this.x||1)*8,-6,true);G.shake=12;this.t=max(this.t,250)}
    if(t>270)this.next()}break;
  case'copy':{const s=this.shade;hov(h[0]>450?h[0]-230:h[0]+230,420,.4);if(!s){this.next();break}if(t>50)s.on=true;if(s.on){const L=s.p.length-1;s.i+=s.d*3.1;if(s.i>=L||s.i<=0){s.i=clamp(s.i,0,L);s.d*=-1;if(++s.n>4){this.shade=null;break}}const q=s.p[floor(s.i)];s.x=q[0];s.y=q[1];if(hypot(h[0]-s.x,h[1]-s.y)<28)hurt(s.x)}}break;
  case'open':this.x+=sin(T*.05)*.5;this.y+=(520-this.y)*.04;this.ea+=.016;if(t>230){this.open=0;this.st='reel';this.t=0;this.combo=0}break;
  case'flee':this.x+=5;this.y-=.8;if(t%5===0)spark(this.x-50,this.y,5,['#0a0618','#7a3ff0'],3);if(t===46)bossDone('blot');break}
  this.reach(1);
  for(const e of G.W.ents)if(e.boss&&!e.dead&&e.y>684){e.dead=true;this.pools.push({x:e.x,t:150});spark(e.x,696,8,['#0a0618','#7a3ff0'],3)}for(const p of this.pools){p.t--;if(p.t<140&&a.ground&&abs(a.x-p.x)<24&&!a.lane)hurt(p.x)}this.pools=this.pools.filter(p=>p.t>0);
  if(!this.open&&!this.calm&&this.st!=='gulp'&&this.st!=='reel'&&hypot(h[0]-this.x,h[1]-this.y)<66&&!G.sk.run)hurt(this.x)}
 // the arms: curl up, pick a spot, whip across it
 reach(go){const h=heroC();for(const q of this.arms){if(q.cut)continue;if(go)q.t++;const t=q.t,s=q.i&1?1:-1,C=150;if(t<0){q.pts=null;if(this.st!=='lash')q.cut=1,q.ct=99;continue}const u=t%C;if(t>=C*2){q.cut=1;q.ct=99;continue}
   if(u===0||!q.aim)q.aim=[h[0]+G.hero.speed*10,min(672,h[1]+6)];if(u<46){q.aim[0]+=(h[0]-q.aim[0])*.05;q.aim[1]+=(min(672,h[1]+6)-q.aim[1])*.05}
   const k=u<62?0:u<70?(u-62)/8:u<104?1:max(0,1-(u-104)/30),rest=[this.x+s*(96+q.i*12)+sin(G.wt*.05+q.ph)*14,this.y-96+cos(G.wt*.06+q.ph)*14+q.i*14],d=atan2(q.aim[1]-this.y,q.aim[0]-this.x),far=[this.x+cos(d)*min(430,hypot(q.aim[0]-this.x,q.aim[1]-this.y)+60),min(690,this.y+sin(d)*min(430,hypot(q.aim[0]-this.x,q.aim[1]-this.y)+60))],tip=[lerp(rest[0],far[0],k),lerp(rest[1],far[1],k)],mid=[lerp(this.x,tip[0],.5)+s*40*(1-k)+sin(d)*30*k*s,lerp(this.y,tip[1],.5)-40*(1-k)];
   q.pts=Array.from({length:17},(_,i)=>{const v=i/16,w=1-v;return[w*w*this.x+2*w*v*mid[0]+v*v*tip[0]+sin(v*7+G.wt*.12+q.ph)*6*(1-k)*v,w*w*this.y+2*w*v*mid[1]+v*v*tip[1]]});q.far=far;q.warn=u>20&&u<62;
   if(go&&u===62){Snd.sfx('go',1)}if(go&&u===70){G.shake=8;Snd.sfx('boom');spark(tip[0],tip[1],12,['#0a0618','#7a3ff0','#fff'],4)}if(go&&u>=64&&u<84&&!G.sk.run&&q.pts.some((z,i)=>i>3&&hypot(z[0]-h[0],z[1]-h[1])<21))hurt(this.x)}}
 draw(g,cx,cy,al){const x=round(lerp(this.ox,this.x,al)-cx),y=round(lerp(this.oy,this.y,al)-cy),hot=this.flash>0||this.st==='shift'||this.st==='gulp',lit=(X,Y,k,r)=>{g.globalCompositeOperation='lighter';g.drawImage(A.glow[k],X-r,Y-r,r*2,r*2);g.globalCompositeOperation='source-over'};lit(x,y,'ink',130);
  A.blob=A.blob||pixelate(70,66,g=>{g.translate(35,33);E(g,'#7a3ff0',0,0,30,28);E(g,'#1a0f3e',0,2,28,25);E(g,'#0a0618',2,4,22,18);E(g,'#b48cff',-11,-12,5,3)},{outline:null});
  for(const p of this.pools){const X=round(p.x-cx),Y=round(700-cy),w=round(26*min(1,(150-p.t)/10,p.t/20));g.fillStyle='#7a3ff0';g.fillRect(X-w-2,Y-5,w*2+4,6);g.fillStyle='#0a0618';g.fillRect(X-w,Y-4,w*2,6);g.fillStyle='#b48cff';g.fillRect(X-w+6,Y-4,8,1)}
  const drawArm=q=>{if(!q.pts||q.cut&&q.ct>14)return;if(q.warn&&!q.cut)redDots(g,this.x,this.y,q.far[0],q.far[1],cx,cy,4);q.pts.forEach((z,i)=>{const r=(q.cut?max(0,1-q.ct/14):1)*(44-i*1.5);g.drawImage(A.blob,round(z[0]-cx-r/2),round(z[1]-cy-r/2+(q.cut?q.ct*i*.4:0)),round(r),round(r*.94))});if(!q.cut){const z=q.pts[16];g.fillStyle='#ff9ac0';for(let i=0;i<3;i++){const a=i*2.1+G.T*.1;g.fillRect(round(z[0]-cx+cos(a)*9)-2,round(z[1]-cy+sin(a)*9)-2,4,4)}}};
  for(const q of this.arms)drawArm(q);
  g.drawImage(drawInk(G.T+this.t*.2,{hot}),x-105+(this.flash?round(sin(G.T*2)*5):0),y-84);
  const dx=G.hero.x-this.x,dy=G.hero.y-this.y;
  if(this.open){const w=this.weak(),X=round(w[0]-cx),Y=round(w[1]-cy);g.fillStyle='#fff';for(let j=-22;j<=22;j+=2)for(let i=-22;i<=22;i+=2){const d=hypot(i,j);if(d<22){const k=hypot(i-dx/(hypot(dx,dy)||1)*7,j-dy/(hypot(dx,dy)||1)*7);g.fillStyle=d>19?'#7a1230':k<5?'#0a0416':k<11?'#ff3c78':'#fff0f6';g.fillRect(X+i,Y+j,2,2)}}g.fillStyle='#ff5a8c';for(let i=-14;i<=14;i+=2)g.fillRect(x+i,y+36+round(sin(i*.5+G.T*.3)*3),3,3);if(!this.held)this.spot(g,cx,cy)}
  else inkFace(g,x,y,this.st==='reel'||this.flash>0,dx,dy);
  if(this.st==='gulp'&&!this.open){const o=min(34,this.t)+round(sin(G.T*.4)*3);g.fillStyle='#ff5a8c';g.fillRect(x-o-4,y+2,o*2+8,o+12);g.fillStyle='#2a0418';g.fillRect(x-o,y+5,o*2,o+6);g.fillStyle='#fff';for(let i=-o;i<o-4;i+=9){g.fillRect(x+i,y+5,6,7);g.fillRect(x+i+3,y+5+o,6,6)}for(let i=0;i<26;i++){const a=i*2.4,r=220-((G.T*5+i*37)%200);g.fillStyle=i&1?'rgba(255,255,255,.6)':'rgba(180,140,255,.7)';g.fillRect(round(x+cos(a)*r),round(y+14+sin(a)*r*.5),8,2)}}
  const m=this.meal;if(m)bobLine(g,m.p,cx,cy,'#ffd45c','#fff',1,G.T);
  const s=this.shade;if(s){for(let i=0;i<s.p.length;i+=3){g.fillStyle=(i+G.T>>2)%3?'#ff5a6e':'#ff9ac0';g.fillRect(round(s.p[i][0]-cx)-1,round(s.p[i][1]-cy)-1,3,3)}const X=round(s.x-cx),Y=round(s.y-cy);lit(X,Y,'pink',s.on?54:30+(G.T&7)*2);if(s.on||G.T&4)g.drawImage(A.shade[(G.T>>1)&7],X-31,Y-34)}}
 extra(g){const q=w2p(this.x,this.y);g.strokeStyle='#ff8ac0';g.lineWidth=2.6;g.beginPath();for(let i=0;i<=24;i++){const a=i/24*TAU,r=70*Pad.s*(1+.12*sin(a*5+G.T*.05));g.lineTo(q[0]+cos(a)*r,q[1]+sin(a)*r)}g.stroke();
  for(const a of this.arms)if(!a.cut&&a.pts){padLine(g,a.pts,a.warn?MCOL_HIT:'#ff8ac0',7);if(a.warn)padLine(g,[[this.x,this.y],a.far],MCOL_HIT,2.5,[6,8])}for(const p of this.pools)padLine(g,[[p.x-24,697],[p.x+24,697]],MCOL_HIT,5);if(this.meal)padLine(g,this.meal.p,'#ffd45c',5);if(this.st==='gulp'&&!this.meal){g.strokeStyle='#ffd45c';g.lineWidth=3;g.beginPath();g.arc(q[0],q[1]+10*Pad.s,(20+sin(G.T*.3)*4)*Pad.s*1.5,0,TAU);g.stroke()}if(this.open&&!this.held)this.padSpot(g)}
 pad(){}
 hint(){if(this.held||this.calm)return null;const h=heroC(),x=this.x,y=this.y;if(this.open){const w=this.weak(),d=atan2(w[1]-h[1],w[0]-h[0]);return{label:'NOW. DRAW THROUGH ITS EYE',pts:spline([h,[lerp(h[0],w[0],.5),lerp(h[1],w[1],.5)-30],w,[w[0]+cos(d)*70,w[1]+sin(d)*70]]),fast:1}}
  if(this.st==='gulp'){if(this.meal)return{label:'THERE IT GOES',pts:null};const s=h[0]<x?1:-1,X=clamp(x+s*170,140,760);return{label:'FEED IT. DRAW A LINE AWAY FROM SONIC',pts:Array.from({length:14},(_,i)=>[X+(i-6.5)*14,600-sin(i/13*PI)*16]),rail:1}}
  const a=this.arms.find(a=>!a.cut&&a.pts);if(this.st==='lash'&&a){const q=a.pts[10],z=a.pts[13],n=atan2(z[1]-q[1],z[0]-q[0])+PI/2;return{label:'CUT ITS ARMS. DRAW ACROSS THEM',pts:spline([h,[lerp(h[0],q[0],.6),lerp(h[1],q[1],.6)],q,[q[0]+cos(n)*-60,q[1]+sin(n)*-60]]),fast:1}}
  if(this.shade)return{label:this.shade.on?'DODGE IT, OR CUT IT DOWN':'IT IS COPYING YOU',pts:null};return{label:'DODGE',pts:null}}
}
function inkEye(g,x,y,r,o,dx,dy){const l=hypot(dx,dy)||1;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i/(r*r)+j*j/(r*r*.55*max(.02,o))>1)continue;const u=i-dx/l*r*.35,v=j-dy/l*r*.2,d=hypot(u,v);g.fillStyle=d<r*.22?'#0a0416':d<r*.5?'#ff3c78':'#fff0f6';g.fillRect(x+i,y+j,1,1)}}
function inkFace(g,x,y,hurt,dx,dy){for(const s of[-1,1]){if(hurt){g.fillStyle='#ff5a8c';for(let i=-6;i<=6;i++){g.fillRect(x+s*17+i,y-20+i,2,2);g.fillRect(x+s*17+i,y-20-i,2,2)}}else inkEye(g,x+s*17,y-20,9,1,dx,dy)}g.fillStyle='#ff9ac0';for(let i=-14;i<=14;i++){const yy=y+8+round(sin(i*.22+PI/2)*5);g.fillRect(x+i,yy,1,1);if(i%5===0){g.fillStyle='#fff';g.fillRect(x+i,yy+1,2,3);g.fillStyle='#ff9ac0'}}}
