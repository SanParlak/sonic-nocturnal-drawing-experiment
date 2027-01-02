'use strict';
// ---------- INTO THE EYE: the only way to hurt the Moon. Ring trails, each one a move, chained into combos, and every one of them ends in its eye ----------
// while there is a trail in the air the Moon does not move: what he traces is what he hits
const EYE=[500,405];
// offsets from the eye. The first point is where he hangs, the last is the eye. [name, points, the blow he lands, the way he is thrown]
const curl=(x,y,n,r)=>tsin(12*n+4,t=>{const k=min(1,t*5)*min(1,(1-t)*4),a=t*n*TAU;return[lerp(x,0,t)-sin(a)*r*sign(x)*-1*k,lerp(y,0,t)-(1-cos(a))*r*k]});
const MOVE={
 wave:['FIRST LIGHT',tsin(14,t=>[lerp(-420,0,t),lerp(40,0,t)+sin(t*TAU*1.5)*100*(1-t*.7)]),'punch'],
 swoop:['SWOOP',[[-410,-200],[-400,-20],[-330,150],[-190,245],[-40,250],[55,150],[0,0]],'upper'],
 loop:['LOOP',[[-425,80],[-310,100],[-205,55],[-165,-60],[-235,-145],[-320,-90],[-290,15],[-170,50],[0,0]],'kick'],
 bolt:['LIGHTNING',[[315,-240],[150,-215],[290,-110],[130,-75],[265,30],[0,0]],'punch',1],
 hook:['HOOK',[[-400,215],[-220,255],[20,262],[215,190],[285,40],[215,-70],[110,-50],[0,0]],'kick'],
 hammer:['HAMMER',[[-395,170],[-280,90],[-215,-60],[-140,-205],[-30,-258],[22,-190],[0,0]],'axe'],
 screw:['CORKSCREW',curl(-420,120,2,80),'punch'],
 heart:['HEARTBREAK',[[0,262],[-120,190],[-245,60],[-235,-90],[-130,-175],[-35,-130],[0,0]],'axe'],
 dive:['FALLING STAR',[[300,255],[305,90],[240,-90],[120,-210],[-20,-235],[-60,-130],[0,0]],'axe']};
const SPIN=new Set(['loop','screw','hammer']);
class EyeCombo{
 // win and lose say what happens to the fight afterwards. secs: how long the first trail stays open
 constructor(m,moves,win,lose,secs=7){Object.assign(this,{m,moves,win,lose,secs,i:-1,t:0,st:'ready',miss:0,pops:[],links:0});m.rocks=[];m.waves=[];m.beam=null;for(const r of G.W.rings)if(r.st)r.got=1;G.sk.run=null;G.move=null;const a=G.hero;this.from=[a.x,a.y];this.next()}
 next(){this.i++;this.lay()}
 lay(){const k=this.moves[this.i],M=MOVE[k];this.k=k;this.t=0;this.st='ready';const raw=M[1].map(p=>[EYE[0]+p[0],EYE[1]+p[1]]),q=resample(k==='bolt'?raw:spline(raw),5),L=q.length-1;this.p=q;this.len=pathLen(q);const n=max(10,round(this.len/40));this.keys=Array.from({length:n},(_,i)=>{const p=q[round((i+1)/n*L)];return{x:p[0],y:p[1],on:0}});
  const a=G.hero;this.from=[a.x,a.y];this.perch=[q[0][0],q[0][1]+18];this.limit=round(max(240,(this.secs-this.i*.45)*60));if(!this.i&&!this.miss)say(M[0],'TRACE IT INTO THE EYE');else say(M[0],this.moves.length-this.i===1?'FINISH IT':'')}
 get left(){return this.st==='ready'?1-this.t/this.limit:1}
 // how much of the trail is under this line, in order, from him to the eye
 read(p){const T=max(40,25/Pad.s);let j=0,n=0,f=0;for(const k of this.keys){let hit=-1;for(let i=j;i<p.length;i++)if(hypot(p[i][0]-k.x,p[i][1]-k.y)<T){hit=i;break}if(hit>=0){j=hit;n++;let b=1e9;for(let i=max(0,hit-3);i<min(p.length,hit+14);i++)b=min(b,hypot(p[i][0]-k.x,p[i][1]-k.y));if(b<T*.6)f++}}return[n/this.keys.length,f/this.keys.length]}
 claim(p){if(this.st!=='ready')return;const q=resample(p,7);if(q.length<4)return;const[c,f]=this.read(q);if(c<.68||pathLen(q)>this.len*2+160){Snd.sfx('deny');G.shake=max(G.shake,4);say(c>.4?'ALMOST':'FROM HIM, ALONG THE RINGS','INTO THE EYE');return}
  this.fine=f>.93;for(const k of this.keys)k.on=1;this.st='dash';this.t=0;G.chance=0;
  // he runs the trail as it hangs there, not the shaky line: a good trace always arrives
  G.sk.go('rings',[heroC(),...this.p],{max:14});Snd.sfx('boost');Snd.sfx('go',this.i);this.n0=G.sk.run?G.sk.run.p.length*3:1}
 tick(){const m=this.m,a=G.hero,t=++this.t;m.sc+=(.8-m.sc)*.08;m.inv=0;for(const o of this.pops)o.t++;this.pops=this.pops.filter(o=>o.t<26);
  if(this.st==='ready'){ // thrown clear, he rolls out to where the next one begins
   const u=min(1,t/22),k=smooth(u);a.x=lerp(this.from[0],this.perch[0],k);a.y=lerp(this.from[1],this.perch[1],k)-sin(u*PI)*40+(u>=1?sin(G.wt*.08)*3:0);a.speed=a.vy=0;a.dir=a.x<EYE[0]?1:-1;G.move=u<1?{f:'ball'}:null;if(t===22)G.chance=this.i?50:0;
   if(t>this.limit&&!(Pad.pen&&Pad.pen.moved))this.late();return}
  if(this.st==='dash'){const r=G.sk.run;G.move=r&&SPIN.has(this.k)?{f:'ball'}:null;this.near=r?clamp((r.d-(this.n0-190))/190,0,1):1;if(r)a.dir=cos(r.ang||0)<0?-1:1;
   if(!r||hypot(a.x-EYE[0],a.y-18-EYE[1])<20&&this.near>.5)this.smack();return}
  // stuck to the eye for a heartbeat, so there is no doubt what he hit
  if(this.st==='hit'){a.x=EYE[0]+this.side*16;a.y=EYE[1]+22;a.speed=a.vy=0;if(t>=this.hold){if(this.i+1>=this.moves.length){G.move=null;m.cb=null;a.speed=this.side*9;a.vy=-4;this.win()}else this.next()}}}
 smack(){const m=this.m,a=G.hero,M=MOVE[this.k],q=this.p[this.p.length-10]||this.p[0],dx=EYE[0]-q[0],dy=EYE[1]-q[1],l=hypot(dx,dy)||1,last=this.i+1>=this.moves.length;G.sk.run=null;this.links++;this.st='hit';this.t=0;this.hold=last?6:13;this.near=1;this.side=dx>8?-1:dx<-8?1:-a.dir;a.dir=-this.side;a.x=EYE[0]+this.side*16;a.y=EYE[1]+22;
  G.move={f:M[2],fr:0};m.kick=[dx/l*34,dy/l*34];m.wince=last?50:34;m.flash=last?30:12;G.freeze=last?10:6;G.shake=last?20:12;G.flash=max(G.flash||0,last?.5:.22);G.wave={x:EYE[0],y:EYE[1]+20,r:10};Snd.sfx('hit');Snd.sfx('boom');Snd.sfx('star',this.links+1);this.pops.push({x:EYE[0],y:EYE[1],t:0,r:last?1.7:1.1,a:this.i});spark(EYE[0],EYE[1],last?44:26,['#fff','#ffe27a','#8ff6ff','#ff9ac0'],8,{g:0});
  G.score+=800*this.links*(this.fine?2:1);G.chain=this.links;G.best=max(G.best||0,this.links);if(this.fine){G.rings+=10;Snd.sfx('ring',4)}for(let i=0;i<4;i++)G.W.rings.push({x:EYE[0],y:EYE[1],vx:0,vy:0,mag:1});say(this.fine?'PERFECT '+M[0]:M[0],this.links>1?'×'+this.links:'')}
 // too slow: it swats him, and the same trail is there again. Twice, and the whole combo is gone
 late(){const m=this.m,a=G.hero,n=min(G.rings,12+this.miss*8);G.rings-=n;for(let i=0;i<n;i++)spark(a.x,a.y-18,1,['#ffd45c'],7,{g:.1,s:3,l:40});G.shake=16;G.flash=.35;Snd.sfx('thunder');Snd.sfx('hurt');G.move=null;m.wince=0;if(++this.miss>1){m.cb=null;a.speed=-9;a.vy=-4;this.lose();return}this.lay();say('TOO SLOW','AGAIN')}
 // ---- in the sky
 draw(g,cx,cy){if(this.st==='hit')return;const T=G.T,n=this.keys.length,r=G.sk.run,d=this.st==='dash'&&r?r.d/this.n0:0,hd=(T*.35)%(n+6);
  g.fillStyle='rgba(255,226,122,.5)';if(!d)for(let i=2;i<this.p.length;i+=2){const p=this.p[i];g.fillRect(round(p[0]-cx)-1,round(p[1]-cy)-1,3,3)}
  this.keys.forEach((k,i)=>{if(d&&(i+1)/n<d)return;const X=round(k.x-cx),Y=round(k.y-cy),on=k.on||this.lit&&this.lit>i,q=hd-i;if(on||q>0&&q<3){g.globalCompositeOperation='lighter';g.drawImage(on?A.glow.cyan:A.glow.gold,X-26,Y-26,52,52);g.globalCompositeOperation='source-over'}g.drawImage(A.ring[(T>>2)+i&7],X-16,Y-16,32,32)});
  // the target, closing on its pupil
  const X=round(EYE[0]-cx),Y=round(EYE[1]-cy),R=40+((40-T%40))*.5;for(let i=0;i<4;i++){const a=i*PI/2+T*.03;for(let k=0;k<5;k++){g.fillStyle=k&1?'#fff':'#ffd45c';g.fillRect(round(X+cos(a)*(R+k*4))-2,round(Y+sin(a)*(R+k*4))-2,4,4)}}}
 over(g,cx,cy){const T=G.T,W=G.cam.w,Y=barY();
  for(const o of this.pops){const k=o.t/14,r=(26+k*80)*o.r;if(k>1)continue;const X=o.x-cx,Y0=o.y-cy;for(let i=0;i<10;i++){const a=o.a+i*TAU/10,l=r*(i&1?.6:1);for(let d=r*k*.75;d<l;d+=5){const z=max(3,round((1-d/l)*15*o.r));g.fillStyle=d<l*.5?'#fff':i&1?'#ff7ab0':'#ffd45c';g.fillRect(round(X+cos(a)*d-z/2),round(Y0+sin(a)*d-z/2),z,z)}}}
  // the clock, and one eye for every blow still to land
  const k=clamp(this.left,0,1),bw=round(W*.4);g.fillStyle='rgba(8,8,44,.8)';g.fillRect(round(W*.3)-4,Y-4,bw+8,18);g.fillStyle=k<.3&&T&8?'#ff5a6e':'#ffd45c';g.fillRect(round(W*.3),Y,round(bw*k),10);
  const n=this.moves.length;if(n>1)for(let i=0;i<n;i++){const X=round(W/2+(i-(n-1)/2)*34),Z=Y+32,on=i<this.links;g.fillStyle='#0c0a2c';g.fillRect(X-13,Z-8,26,16);g.fillRect(X-9,Z-11,18,22);if(on){g.fillStyle='#ff7ab0';for(let j=-7;j<=7;j+=2)for(const s of[-1,1])g.fillRect(X+j-1,Z+j*s*.8-1,4,4)}else{g.fillStyle='#fffdf0';g.fillRect(X-10,Z-5,20,10);g.fillRect(X-6,Z-7,12,14);g.fillStyle=i===this.links&&T&16?'#ffd45c':'#3a56d8';g.fillRect(X-4,Z-4,8,8)}}}
 // ---- on the paper
 pad(g){const pen=Pad.pen,T2=max(40,25/Pad.s);if(pen&&pen.moved&&this.st==='ready'){let j=this.lit||0;const w=pen.w,l=w.slice(-6);for(let i=0;i<3;i++){const k=this.keys[j+i];if(k&&distTo(l,k.x,k.y)<T2){j+=i+1;i=-1;Snd.sfx('star',min(16,j))}}this.lit=j}else this.lit=0;if(this.st==='hit')return;
  g.lineCap=g.lineJoin='round';g.strokeStyle='rgba(255,212,92,.28)';g.lineWidth=18;g.beginPath();this.p.forEach((q,i)=>{if(i%3&&i<this.p.length-1)return;const u=w2p(q[0],q[1]);i?g.lineTo(...u):g.moveTo(...u)});g.stroke();
  this.keys.forEach((k,i)=>{const u=w2p(k.x,k.y),on=k.on||i<this.lit;g.fillStyle=on?'#8ff6ff':'#1c2a6a';g.strokeStyle=on?'#fff':'#ffd45c';g.lineWidth=2.4;g.beginPath();g.arc(u[0],u[1],on?7.5:6.5,0,TAU);g.fill();g.stroke()});
  const s=w2p(...this.p[0]),e=w2p(...EYE),r=13+sin(G.T*.16)*3;g.strokeStyle='#fff';g.lineWidth=2.4;g.beginPath();g.arc(s[0],s[1],r+5,0,TAU);g.stroke();g.strokeStyle='#ff5a6e';g.lineWidth=3.5;g.beginPath();g.arc(e[0],e[1],r+7,0,TAU);g.stroke()}
 hint(){if(this.st!=='ready')return{label:''};return{label:'TRACE THE RINGS INTO THE EYE',pts:this.p.filter((_,i)=>i%4===0||i===this.p.length-1),fix:1,fast:1}}}
// what the Moon is asking for, by how much of it is left
const EYES={9:['wave'],8:['swoop','hammer'],7:['loop','bolt','hook'],6:['screw','dive','swoop'],5:['hammer'],4:['heart']};
const LAST=[['bolt','heart','loop','hammer'],['swoop','screw','bolt','hook','dive']];
