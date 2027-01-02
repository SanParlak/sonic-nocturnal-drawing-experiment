'use strict';
// ---------- shared game state ----------
const G={mode:'boot',W:null,hero:null,T:0,rings:0,ink:100,slow:0,drawing:null,chap:'lull',time:0,over:0,shield:0,parts:[],pops:[],shake:0,chain:0,chainT:0,score:0,words:[],allWords:[],used:new Set(),kills:0,pages:new Set(),flash:0,safe:[0,0],trail:[],boss:null,lockCam:null,stick:[0,0],hit:0};
const heroC=()=>[G.hero.x,G.hero.y-18];
function spark(x,y,n,cols,sp=3,o={}){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=Math.random()*sp;G.parts.push({x,y,vx:cos(a)*v+(o.vx||0),vy:sin(a)*v+(o.vy||0),g:o.g??.06,l:o.l||(20+Math.random()*26),c:cols[i%cols.length],s:o.s||(1+(Math.random()*2|0))})}if(G.parts.length>520)G.parts.splice(0,G.parts.length-520)}
function pop(x,y,s,col='#ffe27a',size=10){G.pops.push({x,y,s,col,size,l:54})}
const INKC=['#ffffff','#8ff6ff','#3fd6ff','#b48cff'];

// every line is HIS line (blue). Only a pen that was held still first lays a platform (yellow)
const HOLD=.3;
// a line that starts somewhere else is still his: he joins it where it passes him, or runs over to where it begins
function joinLine(p,h){const d=q=>hypot(q[0]-h[0],q[1]-h[1]);let b=0,m=d(p[0]);if(m<70)return p.slice(2);for(let i=1;i<p.length*.6;i++)if(d(p[i])<m*.6&&d(p[i])<80){m=d(p[i]);b=i}return p.slice(b?b+1:0)}
class Sketch extends MoonCastAbility{
 _setup(a){this.a=a;this.run=null}
 // what would this stroke mean, right now?
 read(raw){const h=heroC(),W=G.W,s=readStroke(raw);if(s.kind==='tap')return s;{const Q=Pad.pen||G.lastPen;s.plat=!!(Q&&Q.w===raw?Q.plat:raw.plat)||!!(G.boss&&G.boss.wants&&G.boss.wants(s));s.near=!s.plat}
  s.hits=[];if(!['circle','spiral','infinity','zigzag'].includes(s.kind)){for(let i=0;i<s.p.length;i++)for(const r of W.rings)if(!r.got&&!r.hid&&!r.tr&&!s.hits.includes(r)&&hypot(r.x-s.p[i][0],r.y-s.p[i][1])<24)s.hits.push(r)}
  if(!s.plat&&s.hits.length>=7&&s.hits.length*46>s.L*.55)s.kind='rings';
  s.mode='move';const Q=Pad.pen||G.lastPen,quick=Q&&performance.now()-Q.t<300;s.flick=s.kind==='rings'?null:readFlick(s,quick);
  for(const f of W.surfaces)if(f.phantom&&f.off){let n=0;for(let i=0;i<=12;i++){const x=lerp(f.x0+16,f.x1-16,i/12);if(distTo(s.p,x,f.at(x))<40)n++}if(n>=8){s.mode='real';s.phantom=f;return s}}
  if(s.plat&&s.w>40)s.mode='rail';
  else if(s.kind==='circle')s.mode=inside(s.p,h[0],h[1])?'shield':'lasso';
  if(G.boss&&G.boss.aims&&G.boss.aims(s)){s.mode='hit';s.flick=null}if(G.boss&&G.boss.mode){const m=G.boss.mode(s);if(m){s.mode=m;s.flick=null}}
  return s}
 cast(raw){const a=this.a,W=G.W,s=this.read(raw),h=heroC();
  if(s.kind==='tap')return this.tap(raw[0]);
  let kind=s.kind,word=MOVES[kind];
  G.words.push({kind,p:s.p.map(q=>[q[0]-s.x0,q[1]-s.y0]),w:s.w,h:s.h});G.lastStrokes=(G.lastStrokes||[]).concat([s.p.map(q=>q.slice())]).slice(-3);
  // stars light up under any stroke
  for(const c of W.stars)if(!c.done){c.pts.forEach((q,i)=>{if(!(c.lit>>i&1)&&distTo(s.p,q[0],q[1])<26){c.lit|=1<<i;spark(q[0],q[1],8,['#ffe27a','#fff'],2);Snd.sfx('star',i)}});if(c.lit===(1<<c.pts.length)-1)wakeStar(c)}
  for(const d of W.solids)if(d.kind==='seal'&&!d.off&&abs(d.x-h[0])<460){if(d.glyph===kind)openSeal(d);else{d.no=30;if(['infinity','spiral','zigzag','circle'].includes(kind))Snd.sfx('deny')}}
  if(G.boss&&G.boss.claim&&G.boss.claim(s,raw))return;
  const sea=castSea(s),used=G.boss&&G.boss.onStroke?G.boss.onStroke(s,raw):sea;if(sea)word=sea;
  if(s.flick&&s.mode==='move'&&!(sea&&s.flick!=='bounce'&&0))return this.flick(s);
  if(s.mode==='real'){const f=s.phantom;f.off=false;f.age=0;word='MADE REAL';Snd.sfx('magic');for(let x=f.x0;x<f.x1;x+=10)spark(x,f.at(x),2,INKC,1.6);G.shake=4}
  else if(s.mode==='rail'){this.rail(s);word=MOVES.rail;Snd.sfx('magic')}
  else if(s.mode==='shield'){G.shield=1;Snd.sfx('shield');this.lasso(s)}
  else if(s.mode==='lasso'){this.lasso(s);word=used?used:'HALO';if(!used&&distTo(s.p,...h)<90)this.go('circle',[h,...s.p,s.p[0]])}
  else if(kind==='infinity'){const c=[h[0],min(h[1]-18,W.floorAt(h[0])-52)],d=a.dir||1,p=[h];for(let i=0;i<=120;i++){const t=i/120*TAU*2;p.push([c[0]+d*sin(t)*74,c[1]+sin(t*2)*30])}this.go('infinity',p,{max:17,exit:[d*14,-1.5]})}
  else if(kind==='spiral'){const d=sign(s.dx)||a.dir,p=[h];for(let i=1;i<=90;i++){const t=i/90,an=t*TAU*3.2;p.push([h[0]+sin(an)*(14+t*44)*d+t*40*d,h[1]-t*370])}this.go('spiral',p,{max:15,exit:[d*4.4,-7.5]})}
  else if(kind==='rings'){const q=[h];s.hits.forEach(r=>q.push([r.x,r.y]));this.go('rings',spline(q),{max:16})}
  else this.go(kind,[h,...joinLine(s.p,h)]);
  if(s.mode==='rail'&&s.hits.length)0;
  this.note(kind==='circle'?'circle':s.mode==='rail'?'rail':kind,typeof used==='string'?used:word)}
 note(kind,word){const fresh=!G.used.has(kind);G.used.add(kind);G.chain++;G.best=max(G.best||0,G.chain);G.chainT=150;const pts=100*G.chain+(fresh?500:0);G.score+=pts;say(word,G.chain>1?'×'+G.chain:fresh?'NEW WORD':'')}
 go(kind,p,o={}){const a=this.a,pts=resample(p.filter(q=>q),3);if(pts.length<4)return;this.run={kind,p:pts,d:0,v:clamp(abs(a.speed)*.8+3,6,G.super?16:11),max:(o.max||13.5)*(G.super?1.75:1),exit:o.exit,t:0,seen:0};
  a.hops=0;a.ground=false;a.lane=null;a.loop=null;a.winding=0;a.hurt=0;a.lock=0;Snd.sfx('go',G.chain%6);const h=heroC();spark(h[0],h[1],12,INKC,3.5)}
 rail(s){const W=G.W,d=sign(s.dx)||1,q=[];let m=-1e9;for(const p of s.p){const k=p[0]*d;if(k>m+2){m=k;q.push(p)}}if(d<0)q.reverse();const x0=round(q[0][0]/8)*8,n=max(3,round((q[q.length-1][0]-x0)/8)),ys=[];let j=0;
  for(let i=0;i<=n;i++){const x=x0+i*8;while(j<q.length-2&&q[j+1][0]<x)j++;const A=q[j],B=q[j+1]||A,t=clamp((x-A[0])/((B[0]-A[0])||1),0,1);ys.push(lerp(A[1],B[1],t))}
  let X0=x0;const reach=(x,y,d)=>{if(W.floorAt(x)-y<40)return 0;for(let i=1;i<14;i++){const f=W.floorAt(x+d*i*8);if(abs(f-y)<46)return i+1;if(f<y-46)return 0}return 0}; // a line that starts just past the edge still counts as starting on it
  {const l=reach(x0,ys[0],-1),r=reach(x0+n*8,ys[n],1),y0=ys[0],y1=ys[n],f0=W.floorAt(x0-l*8),f1=W.floorAt(x0+(n+r)*8);for(let i=1;i<=l;i++)ys.unshift(lerp(y0,f0-2,i/l));X0-=l*8;for(let i=1;i<=r;i++)ys.push(lerp(y1,f1-2,i/r))}
  const N=ys.length-1;for(let k=0;k<3;k++)for(let i=1;i<N;i++)ys[i]=(ys[i-1]+ys[i]*2+ys[i+1])/4;
  const old=W.surfaces.filter(f=>f.rail);if(old.length>2)old[0].life=min(old[0].life,20);W.surfaces.push(new Surface(X0,ys,{rail:1,way:d,life:660,age:0}))}
 lasso(s){let n=0;for(const e of G.W.ents)if(!e.dead&&FOES[e.k]&&inside(s.p,e.x,e.y)){e.pull=[(s.x0+s.x1)/2,(s.y0+s.y1)/2,14+n*4];n++}
  for(const r of G.W.rings)if(!r.got&&!r.tr&&inside(s.p,r.x,r.y))r.mag=1;for(const e of G.W.ents)if(e.k==='jar'&&!e.dead&&inside(s.p,e.x,e.y))e.mag=1;if(n>2)pop((s.x0+s.x1)/2,(s.y0+s.y1)/2-30,n+' IN ONE LINE','#8ff6ff')}
 tap(p){if(G.W.fly)return flyTap();const a=this.a;if(this.run){if(this.run.kind==='infinity'||this.run.kind==='spiral')return;this.end(true);return}
  if(a.ground||a.grace||a.winding||a.speed===0&&G.stick[1]>.5&&a.ground){G.tapQ=1;return}
  const h=heroC(),at=p&&p.length?p:null;let best=null,bd=230;for(const e of[...G.W.ents,...(G.boss?G.boss.targets():[])]){if(e.dead||!(FOES[e.k]||e.k==='pillow'||e.k==='boss'||e.k==='bud'&&!e.cd))continue;const dx=e.x-h[0],dy=e.y-h[1],d=hypot(dx,dy);if(d>=230||dx*a.dir<=(abs(dy)>abs(dx)?-90:-30)||dy<-170)continue;const sc=at&&hypot(e.x-at[0],e.y-at[1])<46?d*.2:d+(dy>24?70:0);if(sc<bd){bd=sc;best=e}}
  if(best){this.go('homing',[h,[best.x,best.y-(best.k==='pillow'?14:0)]],{max:15});if(this.run)this.run.target=best;return}
  if(!this.flut||G.W.swim){this.flut=true;a.vy=G.W.swim?-3.1*max(.12,1-max(0,(G.gap||0)-700)/600):-4.4;a.rolling=false;Snd.sfx('hop');spark(a.x,a.y,8,INKC,1.6,{vy:1})}}
 end(cut){const a=this.a,r=this.run;if(!r)return;this.run=null;const n=r.p.length,i=min(n-1,max(1,floor(r.d/3))),A=r.p[max(0,i-5)],B=r.p[i],l=hypot(B[0]-A[0],B[1]-A[1])||1,v=min(r.v*.86,G.super?16:12);let vx=(B[0]-A[0])/l*v,vy=(B[1]-A[1])/l*v;
  if(r.exit&&!cut){[vx,vy]=r.exit}if(r.kind==='infinity'&&!cut){if(canSuper())goSuper();G.over=330;Snd.sfx('boost');G.flash=.5;G.shake=8;a.cap=15}a.cap=max(a.cap,min(15,abs(vx)+.5));
  // if the line ends on a ledge, he sticks the landing
  if(!cut&&!r.exit&&!['stomp','homing','rings'].includes(r.kind)){let best=null,by=a.y+40;for(const s of G.W.surfaces)if(!s.water&&s.has(a.x)&&s.at(a.x)>=a.y-12&&s.at(a.x)<by){by=s.at(a.x);best=s}const f=G.W.floorAt(a.x);if(f<by&&f>=a.y-12){by=f;best=null}
   if(by<a.y+40&&vy>-7.5){a.y=by;a.ground=true;a.lane=best;a.vy=0;a.angle=0;a.rolling=false;a.speed=vx*(best&&!best.rail?.12:.75);this.flut=false;spark(a.x,a.y,8,INKC,2,{vy:-1});return}}
  if(r.kind==='rings')G.ink=min(100,G.ink+25);
  a.launch(vx,max(-10,vy),['arc','zigzag','homing','circle','spiral'].includes(r.kind));this.flut=false;
  if(r.kind==='stomp'&&!cut){a.speed=0;a.vy=12;a.rolling=true;this.drop=true}else if(G.W.floorAt(a.x)-a.y<5&&vy>-1){a.vy=max(a.vy,.5)}}
 _ground_contact(a,v){this.flut=false;if(a.lane&&a.lane.water){this.drop=false;return landWater(a,v)}G.skips=0;a.hops=0;G.sky=0;if(this.drop)return this.impact(a);if(v>4){spark(a.x,a.y,6,['#cdbdf5','#8d7bd0'],1.6,{vy:-.6})}
  if(a.lane&&a.lane.trap&&v>=11.9)breakTrap(a.lane)}
 _jump(){Snd.sfx('jump')} _wind(a){Snd.sfx('spin',a.winding/13)} _release(){Snd.sfx('release')} _loop(){G.score+=50} _rail(a,b){if(b.rail){Snd.sfx('ring',3)}}
 _wall_contact(a){}
 _custom_state(a){const r=this.run;if(!r&&G.W.fly){flyStep(a);return false}if(!r){if(this.drop&&!a.ground){a.speed=0;a.vy=14;for(const s of G.W.surfaces)if(s.trap&&!s.off&&s.has(a.x)&&a.y<=s.at(a.x)&&a.y+15>s.at(a.x)){breakTrap(s);spark(a.x,a.y,12,['#fff2d0','#cda878'],4)}}return true}
  const W=G.W;r.t++;r.v=toward(r.v,r.max,G.super?1.3:.45);const last=(r.p.length-1)*3,steps=ceil(r.v/3);a.rolling=true;
  for(let k=0;k<steps;k++){r.d=min(last,r.d+r.v/steps);const u=r.d/3,i=min(r.p.length-2,floor(u)),A=r.p[i],B=r.p[i+1],f=u-i;let x=lerp(A[0],B[0],f),y=lerp(A[1],B[1],f)+18;
   if(r.target&&!r.target.dead&&r.t>2){} r.ang=atan2(B[1]-A[1],B[0]-A[0]);if(abs(B[0]-A[0])>.4)a.dir=sign(B[0]-A[0]);
   const fl=W.floorAt(x);if(!r.free&&y>fl){if(y-fl>74){r.v*=.6;this.end(true);spark(a.x,a.y-18,14,['#ff7ab0','#fff'],3);return false}y=fl}
   const s=r.free?null:W.solidAt(x,y-18,11);if(s){if(s.kind==='crack'&&(r.v>8.5||G.super)){smash(s)}else{r.v*=.4;this.end(true);a.speed*=-.5;Snd.sfx('hit');return false}}
   x=clamp(x,14,W.w-14);a.x=x;a.y=max(W.top??-160,y);
   for(const t of W.surfaces)if(t.trap&&!t.off&&r.kind==='stomp'&&t.has(x)&&abs(t.at(x)-y)<9)breakTrap(t);
   if(r.kind==='zigzag'&&floor(u)>r.seen){r.seen=floor(u);const m=min(r.p.length-1,i+6),q=r.p[m],w=r.p[max(0,i-6)];const ca=atan2(q[1]-A[1],q[0]-A[0])-atan2(A[1]-w[1],A[0]-w[0]);if(abs(atan2(sin(ca),cos(ca)))>1.1&&r.t-(r.bt||-9)>4){r.bt=r.t;G.shake=max(G.shake,5);spark(x,y-18,14,['#fff','#ffe27a','#ff7ab0'],5);Snd.sfx('star',r.seen);for(const e of W.ents)if(FOES[e.k]&&!e.dead&&hypot(e.x-x,e.y-y+18)<62)killFoe(e)}}
   if(r.kind==='spiral'){for(const e of W.ents)if(FOES[e.k]&&!e.dead&&hypot(e.x-x,e.y-y+18)<150)e.pull=[x,y-18,16];for(const g of W.rings)if(!g.got&&hypot(g.x-x,g.y-y)<120)g.mag=1}
   if(r.d>=last){this.end();return false}}
  G.trail.push([a.x,a.y-18,14,r.kind]);if(r.t%2===0)Snd.pen(clamp((a.y-18-G.cam.y+G.cam.h/2)/G.cam.h,0,1),.7);if(r.t%2)spark(a.x,a.y-18,1,INKC,1,{g:.01});return false}
}
function spline(q){const o=[];for(let i=0;i<q.length-1;i++){const a=q[max(0,i-1)],b=q[i],c=q[i+1],d=q[min(q.length-1,i+2)];for(let k=0;k<10;k++){const t=k/10,t2=t*t,t3=t2*t;o.push([0,1].map(n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t2+(3*b[n]-a[n]-3*c[n]+d[n])*t3)))}}o.push(q[q.length-1]);return o}

// ---------- things that happen ----------
const FOES={tick:1,sheep:1,moth:1,snail:1,owl:1,ray:1};
function killFoe(e){if(e.dead)return;if(!G.hero.ground&&G.mode==='play'){G.sky=(G.sky||0)+1;if(G.sky>2){G.ink=min(100,G.ink+10);G.score+=50*G.sky;if(G.sky%4===0){say('SKY CHAIN','×'+G.sky);Snd.sfx('star',G.sky)}}}e.dead=true;G.kills++;G.hit++;G.hitT=70;const k=G.hit;Snd.sfx('pop',k-1);G.score+=100*min(8,k);G.ink=min(100,G.ink+14);G.freeze=max(G.freeze||0,2);
 spark(e.x,e.y,16,e.k==='sheep'?['#fff','#d5d9ff','#aab4ea']:e.k==='moth'?['#ffcf4a','#c86ad8','#fff']:['#8ff0e0','#ffb020','#fff'],3.4);pop(e.x,e.y-16,e.k==='sheep'?String(e.n||k):k>1?'×'+k:'100',e.k==='sheep'?'#ffffff':'#ffe27a',e.k==='sheep'?20:10)}
function smash(s){if(s.off)return;s.off=true;Snd.sfx('tear');Snd.sfx('boom');G.shake=10;G.score+=300;for(let i=0;i<6;i++)spark(s.x+s.w/2,s.y+i*16+8,7,['#fff2d0','#f6dfb0','#cda878'],6,{vx:G.hero.dir*3,g:.2,s:3,l:40})}
function breakTrap(s){if(s.off)return;s.off=true;Snd.sfx('tear');G.shake=9;G.score+=200;for(let x=s.x0;x<s.x1;x+=10)spark(x,s.at(x),2,['#fff2d0','#cda878'],3,{g:.2,s:3})}
function openSeal(s){s.opening=1;Snd.sfx('magic');Snd.sfx('boom');G.shake=10;if(s.kind==='seal'){say('THE DOOR UNDERSTANDS','');G.score+=1000}}
function wakeStar(c){c.done=true;Rec.add(G.chap,'st',c.name);c.glow=1;G.pages.add(G.chap+c.name);Snd.sfx('magic');G.flash=.35;G.score+=2000;say(c.name+' WAKES',G.W.stars.filter(s=>s.done).length+'/'+G.W.stars.length);G.ink=100;for(let i=0;i<12;i++)G.W.rings.push({x:c.c[0]+cos(i*TAU/12)*40,y:c.c[1]+sin(i*TAU/12)*40,mag:1,fly:1});for(const q of c.pts)spark(q[0],q[1],12,['#ffe27a','#fff','#8ff6ff'],3,{g:0})}
function hurt(fromX){const a=G.hero;if(a.hurt||G.over||G.super||G.sk.run||G.mode!=='play')return false;if(G.boss&&!(G.boss instanceof Fighter))G.boss.hits=(G.boss.hits||0)+1;G.hurts=(G.hurts||0)+1;if(G.shield){G.shield=0;Snd.sfx('hurt');a.hurt=70;spark(a.x,a.y-18,20,['#8ff6ff','#fff'],4);}
 else if(G.rings>0){Snd.sfx('hurt');const n=min(16,G.rings);G.rings-=min(G.rings,max(10,ceil(G.rings/2)));for(let i=0;i<n;i++){const an=-PI/2+(i-n/2)*.32;G.W.rings.push({x:a.x,y:a.y-20,vx:cos(an)*3.4,vy:sin(an)*5-1,loose:240})}a.hurt=110}
 else{Snd.sfx('hurt');wake();return true}
 a.launch(-(sign((fromX??a.x+a.dir)-a.x)||1)*2.6,-4.2,false);a.lock=26;a.hurting=30;G.chain=0;G.shake=6;return true}
function wake(){fadeTo(()=>{const W=G.W,l=W.lamps.filter(l=>l.on).pop();G.hero.place(l?l.x:W.start[0],(l?l.y:W.start[1])-60);G.hero.hurt=90;G.sk.run=null;G.ink=100;G.shield=1;if(G.boss)G.boss.reset&&G.boss.reset()},G.W.real?'SHAKE IT OFF':'YOU TURN OVER IN YOUR SLEEP')}

function updateEnts(){const W=G.W,a=G.hero,h=heroC(),run=G.sk.run,atk=run||a.rolling||G.over>0||G.super;
 for(const s of W.surfaces){s.age=(s.age||0)+1;if(s.mv){const ph=G.wt*s.mv[2]+(s.ph||s.x0*.01),nx=sin(ph)*s.mv[0],ny=(1-cos(ph))*.5*s.mv[1]+(s.sink?s.sunk=clamp((s.sunk||0)+(a.lane===s?1:-1.4),0,150):0)*(s.sink?clamp(((s.sunk||0)-50)/60,0,1.2):0);if(s.bx===undefined){s.bx=s.x0;s.bw=s.x1-s.x0}const ox=s.x0,oy=s.dy;s.x0=s.bx+nx;s.x1=s.x0+s.bw;s.dy=ny;if(a.lane===s){a.x+=s.x0-ox;a.y+=s.dy-oy}}
  if(s.rail&&--s.life<=0){s.off=true;if(a.lane===s)a.leave()}}
 if(W.surfaces.some(s=>s.rail&&s.off))W.surfaces=W.surfaces.filter(s=>!(s.rail&&s.off));
 for(const s of W.solids){if(s.no)s.no--;if(s.opening){s.opening++;s.h=max(0,s.h-(s.h>400?14:5));if(s.h<=0)s.off=true}else if(s.kind==='crack'&&!s.off&&abs(a.speed)>9.2&&a.ground&&abs(a.x+a.speed*2-s.x-s.w/2)<44&&a.y>s.y)smash(s)}
 const R=run?30:20;
 for(const r of W.rings){if(r.got||r.hid||r.tr&&!(run&&run.tr===r.tr))continue;if(r.loose!==undefined){r.vy+=.14;r.x+=r.vx;r.y+=r.vy;const f=W.floorAt(r.x);if(r.y>f-7&&r.vy>0){r.y=f-7;r.vy*=-.7}if(--r.loose<0){r.got=1;continue}if(r.loose>200)continue}
  const dx=h[0]-r.x,dy=h[1]-r.y;if(abs(dx)>420||abs(dy)>420){if(!r.mag)continue}const d=hypot(dx,dy);if(r.mag||(G.shield&&d<80&&!r.loose)){r.mag=(r.mag||0)+.6;const v=min(d,3+r.mag);r.x+=dx/(d||1)*v;r.y+=dy/(d||1)*v}
  if(d<R){r.got=1;if(!r.ghost)G.rings++;G.ringN=(G.ringN||0)+1;G.ink=min(100,G.ink+3);Snd.sfx('ring',G.ringN);spark(r.x,r.y,5,['#ffe27a','#fff'],1.6);G.score+=10}}
 for(const e of W.ents){if(e.dead)continue;e.ox=e.x;e.oy=e.y;if(abs(e.x-a.x)>760)continue;e.t++;const dx=h[0]-e.x,dy=h[1]-e.y,d=hypot(dx,dy);
  if(e.pull){const p=e.pull;e.x+=(p[0]-e.x)*.22;e.y+=(p[1]-e.y)*.22;if(--p[2]<=0)killFoe(e);continue}
  switch(e.k){
  case'sheep':e.y=e.hy+sin(e.t*.05)*5;e.x=e.hx+sin(e.t*.02)*8;break;
  case'moth':{const r=e.r||26;e.x=e.hx+cos(e.t*.04)*r;e.y=e.hy+sin(e.t*.06)*r*.6;break}
  case'ray':if(e.orb){const o=e.orb,q=o[4]+e.t*.012;e.x=o[0]+cos(q)*o[2];e.y=o[1]+sin(q)*o[3]}else{e.x=e.hx+sin(e.t*.03)*(e.r||20);e.y=e.hy+sin(e.t*.05)*5}e.dir=dx>0?1:-1;break;
  case'big':if(d<40){e.dead=true;G.rings+=20;G.flash=.6;G.ink=100;Snd.sfx('secret');Snd.sfx('ring',5);spark(e.x,e.y,40,['#ffd45c','#fff','#ff9ac0'],5,{g:.02});pop(e.x,e.y-30,'+20 RINGS','#ffe27a',20);G.score+=1500}break;
  case'snail':{const r=e.r??40;e.x=e.hx+sin(e.t*.012)*r;e.dir=cos(e.t*.012)>0?1:-1;const f=W.floorAt(e.x);e.y=(abs(f-e.hy)<70?f:e.hy)-12;break}
  case'owl':{e.dir=dx>0?1:-1;const see=d<330;e.a=toward(e.a||0,see?1:0,.05);if(see&&e.t%150===110){e.sh=16;W.ents.push({k:'orb',x:e.x,y:e.y-24,ox:e.x,oy:e.y,vx:dx/d*2.1,vy:(dy+24)/d*2.1,t:0});Snd.sfx('ink')}if(e.sh)e.sh--;break}
  case'orb':e.x+=e.vx;e.y+=e.vy;if(e.t>260||e.y>W.floorAt(e.x)){e.dead=true;spark(e.x,e.y,6,['#6a3fd0','#ff6ac0'],2)}if(d<20){if(run||G.over){e.dead=true;spark(e.x,e.y,8,['#ff6ac0','#fff'],3)}else if(hurt(e.x))e.dead=true}for(const s of W.surfaces)if(s.rail&&s.has(e.x)&&abs(s.at(e.x)-e.y)<8){e.dead=true;spark(e.x,e.y,8,INKC,2)}break;
  case'pillow':if(e.sq)e.sq--;if(abs(a.x-e.x)<26&&a.y>e.y-16&&a.y<e.y+10&&(a.vy>=0||a.ground)&&!(run&&run.kind!=='homing'&&run.kind!=='stomp')){G.sk.run=null;G.sk.drop=false;a.launch(a.speed*.8,-(e.p||12),false);G.sk.flut=false;e.sq=14;Snd.sfx('spring');spark(e.x,e.y-10,14,['#fff','#ffc4dc'],3,{vy:-1,g:.03})}break;
  case'boost':{const y=W.floorAt(e.x);e.y=y;if(a.ground&&abs(a.x-e.x)<20&&abs(a.y-y)<8&&!e.cd){a.speed=12;a.cap=13.5;a.dir=1;e.cd=40;Snd.sfx('boost');G.shake=4;spark(a.x,a.y-8,16,INKC,3,{vx:-3})}if(e.cd)e.cd--;break}
  case'jar':if(e.mag){e.x+=dx*.16;e.y+=dy*.16}if(d<30){e.dead=true;G.ink=100;G.score+=200;Snd.sfx('magic');pop(e.x,e.y-14,'INK','#8ff6ff');spark(e.x,e.y,18,INKC,3)}break;
  case'door':if(a.x>e.x-20&&abs(a.y-e.y)<60&&!e.used&&!run){e.used=1;throughDoor(e,()=>finishAct(e.go))}break}
  if(FOES[e.k]&&!e.dead){const y=e.k==='owl'?e.y-20:e.y;if(hypot(h[0]-e.x,h[1]-y)<(run?36:26)){const top=e.k==='snail'&&!run&&!G.over&&!G.super&&a.vy>0;if(atk&&!top){killFoe(e);if(run&&run.kind==='homing'){G.sk.run=null;a.launch(a.dir*(e.k==='ray'?1.2:3.4),(W.swim?-4:-6.2-min(1.4,(G.sky||0)*.12)),true);G.sk.flut=false}else if(G.sk.drop)G.sk.impact(a);else if(!run&&!a.ground)a.vy=-max(4.5,abs(a.vy)*.8)}else hurt(e.x)}}}
 updateSea(W,a,h,run);updateSky(W,a);updateClimb(W,a,h,run);if(W.real)updateCity(W,a);if(W.step)W.step(a);if(W.trails)updateTrails(W,a);
 if(W.ents.length>10&&G.wt%60===0)W.ents=W.ents.filter(e=>!(e.dead));
 for(const l of W.lamps)if(!l.on&&abs(a.x-l.x)<24&&abs(a.y-l.y)<90){l.on=true;Snd.sfx('lamp');spark(l.x,l.y-50,20,['#ffe27a','#fff'],2.4,{g:.02});save()}
 for(const t of W.trig)if(!t.used&&a.x>t.x-(t.k==='road'?8:0)&&!run&&!(a.lane&&a.lane.head)&&(t.k!=='road'||a.ground)){t.used=1;if(t.k==='road')return springRoad(t)}
 if(a.ground&&!a.lane&&!a.loop&&W.floorAt(a.x-20)<VOID/2&&W.floorAt(a.x+20)<VOID/2)G.safe=[a.x,a.y];
 if(a.y>W.h+80){Snd.sfx('slow');G.sk.run=null;const n=min(5,G.rings);G.rings-=n;a.place(G.safe[0]-10,G.safe[1]-300);a.hurt=80;say(W.real?'BACK ON YOUR FEET':'THE DREAM LOOPS','');spark(a.x,a.y,20,INKC,3);G.ink=max(G.ink,70);snapCam()}}
