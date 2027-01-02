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
// ---------- INKUBUS: cut its arms, or feed it a line it cannot swallow. Then go for the eye ----------
const GLYPH={infinity:t=>[sin(t*TAU)*70,sin(t*TAU*2)*32],circle:t=>[cos(t*TAU-PI/2)*52,sin(t*TAU-PI/2)*52],spiral:t=>[cos(t*TAU*2.2)*(6+t*52),sin(t*TAU*2.2)*(6+t*52)],zigzag:t=>{const k=t*4,i=min(3,floor(k)),f=k-i,Y=[36,-36,36,-36,36];return[-72+k*36,lerp(Y[i],Y[i+1],f)]}};
function inkEye(g,x,y,r,o,dx,dy){const l=hypot(dx,dy)||1;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i/(r*r)+j*j/(r*r*.55*max(.02,o))>1)continue;const u=i-dx/l*r*.35,v=j-dy/l*r*.2,d=hypot(u,v);g.fillStyle=d<r*.22?'#0a0416':d<r*.5?'#ff3c78':'#fff0f6';g.fillRect(x+i,y+j,1,1)}}
function inkFace(g,x,y,hurt,dx,dy){if(!hurt&&A.inkMask){g.save();g.translate(x,y);g.scale(.42,.42);g.drawImage(A.inkMask,-195,-185);g.restore();return}for(const s of[-1,1]){if(hurt){g.fillStyle='#ff5a8c';for(let i=-6;i<=6;i++){g.fillRect(x+s*17+i,y-20+i,2,2);g.fillRect(x+s*17+i,y-20-i,2,2)}}else inkEye(g,x+s*17,y-20,9,1,dx,dy)}g.fillStyle='#ff9ac0';for(let i=-14;i<=14;i++){const yy=y+8+round(sin(i*.22+PI/2)*5);g.fillRect(x+i,yy,1,1);if(i%5===0){g.fillStyle='#fff';g.fillRect(x+i,yy+1,2,3);g.fillStyle='#ff9ac0'}}}
