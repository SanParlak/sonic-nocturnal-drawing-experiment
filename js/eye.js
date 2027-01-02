'use strict';
// ---------- INTO THE EYE: the only way to hurt the Moon. Ring trails, each one a move, chained into combos, and every one of them ends in its eye ----------
// while there is a trail in the air the Moon does not move: what he traces is what he hits. He stays free: getting to the first ring is his own flying
const EYE=[500,405];
// offsets from the eye. The first point is where he comes in, the last is the eye. [name, points, the blow he lands, the way he is thrown]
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
 dive:['FALLING STAR',[[300,255],[305,90],[240,-90],[120,-210],[-20,-235],[-60,-130],[0,0]],'axe'],
 // two loops, one over and one under, in a single breath
 ribbon:['RIBBON',tsin(64,t=>{const k=t<.5?0:1,u=(t-k*.5)*2,a=u*TAU,r=k?74:92;return[lerp(-425,0,t)+sin(a)*r,(k?1:-1)*(1-cos(a))*r]}),'kick'],
 // in through the middle and out again, twice, and the third time he stays
 clover:['CLOVER',tsin(90,t=>{const a=t*PI*5/6,r=cos(a*3)*252,q=a+PI*.82;return[cos(q)*r,sin(q)*r*.98]}),'upper'],
 // a figure of eight around the whole Moon, and then straight down the middle
 knot:['LOVER\'S KNOT',[...tsin(70,t=>{const a=-PI*.5+t*TAU*.98;return[sin(a)*312,sin(a*2)*-178]}),[-300,-40],[-190,-60],[0,0]],'axe'],
 // the last one. Five straight lines, five points, one stroke
 star:['SUPERNOVA',[...Array.from({length:6},(_,i)=>{const a=PI*.7+i*TAU*.4;return[cos(a)*246,sin(a)*246+12]}),[0,0]],'axe',1]};
const SPIN=new Set(['loop','screw','hammer','ribbon','clover','star']);
class EyeCombo{
 // win and lose say what happens to the fight afterwards. secs: how long the first trail stays open
 constructor(m,moves,win,lose,secs=5){Object.assign(this,{m,moves,win,lose,secs,i:-1,t:0,st:'ready',miss:0,pops:[],links:0});m.rocks=[];m.waves=[];m.beam=null;for(const r of G.W.rings)if(r.st)r.got=1;G.sk.run=null;G.move=null;this.next()}
 next(){this.i++;this.lay()}
 lay(){const k=this.moves[this.i],M=MOVE[k];this.k=k;this.t=0;this.st='ready';const raw=M[1].map(p=>[EYE[0]+p[0],EYE[1]+p[1]]),q=resample(M[3]||raw.length>40?raw:spline(raw),5),L=q.length-1;this.p=q;this.len=pathLen(q);const n=max(10,round(this.len/max(40,lerp(40,46,(this.len-900)/1500))));this.keys=Array.from({length:n},(_,i)=>{const p=q[round((i+1)/n*L)];return{x:p[0],y:p[1],on:0}});
  // longer lines get longer clocks, later ones get shorter tempers
  this.near=0;this.there=0;this.limit=round(max(300,(this.secs-this.i*.3+this.len/300)*60));if(!this.i&&!this.miss)say(M[0],'FLY TO THE FIRST RING');else say(M[0],this.moves.length-this.i===1?'FINISH IT':'')}
 get left(){return this.st==='ready'?1-this.t/this.limit:1}
 // how much of the trail is under this line, in order, from him to the eye
 read(p){const T=max(40,25/Pad.s);let j=0,n=0,f=0;for(const k of this.keys){let hit=-1;for(let i=j;i<p.length;i++)if(hypot(p[i][0]-k.x,p[i][1]-k.y)<T){hit=i;break}if(hit>=0){j=hit;n++;let b=1e9;for(let i=max(0,hit-3);i<min(p.length,hit+14);i++)b=min(b,hypot(p[i][0]-k.x,p[i][1]-k.y));if(b<T*.6)f++}}return[n/this.keys.length,f/this.keys.length]}
 get off(){const h=heroC();return hypot(h[0]-this.p[0][0],h[1]-this.p[0][1])}
 claim(p){if(this.st!=='ready')return;const q=resample(p,7);if(q.length<4)return;const h=heroC(),own=hypot(q[0][0]-h[0],q[0][1]-h[1])<170,[c,f]=this.read(q);
  // most lines are still just flying. Only one that runs along the rings is an attack, and only from where he is
  if(c<.3){this.m.fly(own?p:[...p]);return}if(c>=.68&&this.off>190&&!own){Snd.sfx('deny');say('GET THERE FIRST','FLY TO THE FIRST RING');return}
  if(c<(this.len>1500?.72:.68)||pathLen(q)>this.len*2+160+this.off){Snd.sfx('deny');G.shake=max(G.shake,4);say(c>.4?'ALMOST':'FROM HIM, ALONG THE RINGS','INTO THE EYE');return}
  this.fine=f>.93;for(const k of this.keys)k.on=1;this.st='dash';this.t=0;
  // he runs the trail as it hangs there, not the shaky line: a good trace always arrives
  G.sk.go('rings',[heroC(),...this.p],{max:14});Snd.sfx('boost');Snd.sfx('go',this.i);this.n0=G.sk.run?G.sk.run.p.length*3:1}
 tick(){const m=this.m,a=G.hero,t=++this.t;m.sc+=(.8-m.sc)*.08;m.inv=0;for(const o of this.pops)o.t++;this.pops=this.pops.filter(o=>o.t<26);
  if(this.st==='ready'){ // nobody holds him. He flies, and the trail waits where it is
   if(this.i&&t<16&&!G.sk.run)G.move={f:'ball'};else G.move=null;const o=this.off<(this.there?170:130);if(o&&!this.there){Snd.sfx('star',3);Snd.sfx('ring',4);spark(...this.p[0],14,['#fff','#ffe27a','#8ff6ff'],3,{g:0})}this.there=o?1:0;
   if(t>this.limit&&!(Pad.pen&&Pad.pen.moved))this.late();return}
  if(this.st==='dash'){const r=G.sk.run;G.move=r&&SPIN.has(this.k)?{f:'ball'}:null;this.near=r?clamp((r.d-(this.n0-190))/190,0,1):1;if(r)a.dir=cos(r.ang||0)<0?-1:1;
   if(!r||hypot(a.x-EYE[0],a.y-18-EYE[1])<20&&this.near>.5)this.smack();return}
  // stuck to the eye for a heartbeat, so there is no doubt what he hit
  if(this.st==='hit'){if(this.nova)this.novaTick();a.x=EYE[0]+this.side*16;a.y=EYE[1]+22;a.speed=a.vy=0;if(t>=this.hold){if(this.i+1>=this.moves.length){G.move=null;m.cb=null;a.speed=this.side*9;a.vy=-4;this.win()}else{ // thrown clear, and free again
    a.speed=this.side*11;a.vy=a.y>430?5:-6;this.next()}}}}
 smack(){const m=this.m,a=G.hero,M=MOVE[this.k],q=this.p[this.p.length-10]||this.p[0],dx=EYE[0]-q[0],dy=EYE[1]-q[1],l=hypot(dx,dy)||1,last=this.i+1>=this.moves.length;G.sk.run=null;this.links++;this.st='hit';this.t=0;this.nova=this.grand&&last?1:0;this.hold=this.nova?84:last?6:11;this.near=1;this.side=dx>8?-1:dx<-8?1:-a.dir;a.dir=-this.side;a.x=EYE[0]+this.side*16;a.y=EYE[1]+22;
  G.move={f:M[2],fr:0};m.kick=[dx/l*34,dy/l*34];m.wince=last?120:34;m.flash=last?30:12;G.freeze=last?10:6;G.shake=last?20:12;G.flash=max(G.flash||0,last?.5:.22);G.wave={x:EYE[0],y:EYE[1]+20,r:10};Snd.sfx('hit');Snd.sfx('boom');Snd.sfx('star',this.links+1);this.pops.push({x:EYE[0],y:EYE[1],t:0,r:last?1.7:1.1,a:this.i});spark(EYE[0],EYE[1],last?44:26,['#fff','#ffe27a','#8ff6ff','#ff9ac0'],8,{g:0});
  G.score+=800*this.links*(this.fine?2:1);G.chain=this.links;G.best=max(G.best||0,this.links);if(this.fine){G.rings+=10;Snd.sfx('ring',4)}for(let i=0;i<4;i++)G.W.rings.push({x:EYE[0],y:EYE[1],vx:0,vy:0,mag:1});say(this.fine?'PERFECT '+M[0]:M[0],this.links>1?'×'+this.links:'');if(this.nova){G.freeze=4;Snd.play(null);Snd.sfx('charge');G.flash=0}}
 // too slow: it swats him, and the same trail is there again. Twice, and the whole combo is gone
 late(){const m=this.m,a=G.hero,n=min(G.rings,12+this.miss*8);G.rings-=n;for(let i=0;i<n;i++)spark(a.x,a.y-18,1,['#ffd45c'],7,{g:.1,s:3,l:40});G.shake=16;G.flash=.35;Snd.sfx('thunder');Snd.sfx('hurt');G.move=null;m.wince=0;if(++this.miss>1){m.cb=null;a.speed=-9;a.vy=-4;this.lose();return}this.lay();say('TOO SLOW','AGAIN')}
 // ---- in the sky
 // the end of the fight: everything stops, the star he drew folds into the eye, and the eye cannot hold it
 novaTick(){const m=this.m,t=this.t;if(t<48){G.shake=max(G.shake,2+t*.16);if(t%3===0){const q=Math.random()*TAU,r=230;spark(EYE[0]+cos(q)*r,EYE[1]+sin(q)*r,2,['#ffe27a','#fff'],.6,{vx:-cos(q)*8,vy:-sin(q)*8,g:0,l:26,s:3})}if(t%8===0)Snd.sfx('star',t>>3)}
  if(t===48){G.flash=1.2;G.shake=34;G.freeze=5;Snd.sfx('shatter');Snd.sfx('boom');Snd.sfx('thunder');G.wave={x:EYE[0],y:EYE[1]+20,r:10};m.flash=36;for(let i=0;i<9;i++){const q=i/9*TAU+.2;m.chips.push({x:EYE[0]+cos(q)*90,y:EYE[1]+sin(q)*90,vx:cos(q)*6,vy:sin(q)*6-2,k:i%3,a:i})}spark(EYE[0],EYE[1],90,['#fff','#ffe27a','#ffd23c','#ff9ac0'],13,{g:0,l:56,s:3})}if(t>48)for(const c of m.chips){c.x+=c.vx;c.y+=c.vy;c.vy+=.12;c.a+=.06}}
 novaDraw(g,cx,cy){const t=this.t,T=G.T,w=G.cam.w,h=G.cam.h,X=round(EYE[0]-cx),Y=round(EYE[1]-cy),star=(r,z,c,rot=0)=>{const q=Array.from({length:6},(_,i)=>{const a=PI*.7+rot+i*TAU*.4;return[X+cos(a)*r,Y+sin(a)*r]});g.fillStyle=c;for(let i=1;i<6;i++){const a=q[i-1],b=q[i],n=max(1,hypot(a[0]-b[0],a[1]-b[1])/(z*.7));for(let k=0;k<n;k++)g.fillRect(round(lerp(a[0],b[0],k/n)-z/2),round(lerp(a[1],b[1],k/n)-z/2),z,z)}};
  if(t<48){ // the night goes out, and there is only the star, the Moon and him
   const k=smooth(t/46),dk=min(1,t/5);g.fillStyle=`rgba(6,4,28,${dk*.9})`;g.fillRect(0,0,w,h);const R=LR*this.m.sc;E(g,'#1a1240',X,Y,R+5);E(g,'#2c1e5c',X,Y,R);
   g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const a=i/14*TAU+T*.006,l=(60+hash(i,8)*60)+k*k*1300*(.6+hash(i,9)*.4),z=.02+k*.045;g.fillStyle=i&1?'rgba(255,226,122,.22)':'rgba(255,255,255,.16)';g.beginPath();g.moveTo(X,Y);g.lineTo(X+cos(a-z)*l,Y+sin(a-z)*l);g.lineTo(X+cos(a+z)*l,Y+sin(a+z)*l);g.fill()}const q=70+k*210;g.drawImage(A.glow.gold,X-q,Y-q,q*2,q*2);g.drawImage(A.glow.big,X-q*.6,Y-q*.6,q*1.2,q*1.2);g.globalCompositeOperation='source-over';
   const r=lerp(246,26,k*k),rot=k*k*PI*1.2;star(r,13,'rgba(255,160,30,.45)',rot);star(r,7,'#ffd23c',rot);star(r,3,'#fffbe0',rot);
   // it splits along the lines he drew
   for(let c=0;c<5;c++){let a=PI*.7+c*TAU*.2,x=X,y=Y;const n=floor(k*30);for(let i=0;i<n;i++){a+=(hash(i,c+31)-.5)*.9;x+=cos(a)*6;y+=sin(a)*6;const z=i<6?6:4;g.fillStyle=i%5?'#ffe272':'#fff';g.fillRect(round(x-z/2),round(y-z/2),z,z)}}
  }else{const u=(t-48)/36;for(let i=0;i<3;i++){const v=clamp(u*1.5-i*.16,0,1);if(v<=0||v>=1)continue;g.globalAlpha=1-v;star(60+v*720,round(16-i*4),['#fff','#ffd23c','#ff9ac0'][i],i*.3+v*.5);g.globalAlpha=1}g.globalCompositeOperation='lighter';const q=520*(1-u*.5);g.globalAlpha=max(0,1-u);g.drawImage(A.glow.big,X-q,Y-q,q*2,q*2);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
 draw(g,cx,cy){if(this.st==='hit')return;const T=G.T,n=this.keys.length,r=G.sk.run,d=this.st==='dash'&&r?r.d/this.n0:0,hd=(T*.35)%(n+6);
  g.fillStyle='rgba(255,226,122,.5)';if(!d)for(let i=2;i<this.p.length;i+=2){const p=this.p[i];g.fillRect(round(p[0]-cx)-1,round(p[1]-cy)-1,3,3)}
  this.keys.forEach((k,i)=>{if(d&&(i+1)/n<d)return;const X=round(k.x-cx),Y=round(k.y-cy),on=k.on||this.lit&&this.lit>i,q=hd-i;g.globalAlpha=n>26&&!d&&i>(this.lit||0)+15&&!(q>0&&q<3)?.5:1;if(on||q>0&&q<3){g.globalCompositeOperation='lighter';g.drawImage(on?A.glow.cyan:A.glow.gold,X-26,Y-26,52,52);g.globalCompositeOperation='source-over'}g.drawImage(A.ring[(T>>2)+i&7],X-16,Y-16,32,32);g.globalAlpha=1});if(!d){const X=round(this.p[0][0]-cx),Y=round(this.p[0][1]-cy),r=26+(T%40)*.5;g.globalCompositeOperation='lighter';g.drawImage(A.glow[this.there?'cyan':'gold'],X-60,Y-60,120,120);g.globalCompositeOperation='source-over';for(let i=0;i<12;i++){const a=i/12*TAU+T*.02;g.fillStyle=i&1?'#fff':this.there?'#8ff6ff':'#ffd45c';g.fillRect(round(X+cos(a)*r)-2,round(Y+sin(a)*r)-2,4,4)}}
  // the target, closing on its pupil
  const X=round(EYE[0]-cx),Y=round(EYE[1]-cy),R=40+((40-T%40))*.5;for(let i=0;i<4;i++){const a=i*PI/2+T*.03;for(let k=0;k<5;k++){g.fillStyle=k&1?'#fff':'#ffd45c';g.fillRect(round(X+cos(a)*(R+k*4))-2,round(Y+sin(a)*(R+k*4))-2,4,4)}}}
 over(g,cx,cy){const T=G.T,W=G.cam.w,Y=barY();if(this.nova&&this.st==='hit')return this.novaDraw(g,cx,cy);
  for(const o of this.pops){const k=o.t/14,r=(26+k*80)*o.r;if(k>1)continue;const X=o.x-cx,Y0=o.y-cy;for(let i=0;i<10;i++){const a=o.a+i*TAU/10,l=r*(i&1?.6:1);for(let d=r*k*.75;d<l;d+=5){const z=max(3,round((1-d/l)*15*o.r));g.fillStyle=d<l*.5?'#fff':i&1?'#ff7ab0':'#ffd45c';g.fillRect(round(X+cos(a)*d-z/2),round(Y0+sin(a)*d-z/2),z,z)}}}
  // the clock, and one eye for every blow still to land
  const k=clamp(this.left,0,1),bw=round(W*.4);g.fillStyle='rgba(8,8,44,.8)';g.fillRect(round(W*.3)-4,Y-4,bw+8,18);g.fillStyle=k<.3&&T&8?'#ff5a6e':'#ffd45c';g.fillRect(round(W*.3),Y,round(bw*k),10);
  const n=this.moves.length;if(n>1)for(let i=0;i<n;i++){const X=round(W/2+(i-(n-1)/2)*34),Z=Y+32,on=i<this.links;g.fillStyle='#0c0a2c';g.fillRect(X-13,Z-8,26,16);g.fillRect(X-9,Z-11,18,22);if(on){g.fillStyle='#ff7ab0';for(let j=-7;j<=7;j+=2)for(const s of[-1,1])g.fillRect(X+j-1,Z+j*s*.8-1,4,4)}else{g.fillStyle='#fffdf0';g.fillRect(X-10,Z-5,20,10);g.fillRect(X-6,Z-7,12,14);g.fillStyle=i===this.links&&T&16?'#ffd45c':'#3a56d8';g.fillRect(X-4,Z-4,8,8)}}}
 // ---- on the paper
 pad(g){const pen=Pad.pen,T2=max(40,25/Pad.s);if(pen&&pen.moved&&this.st==='ready'){let j=this.lit||0;const w=pen.w,l=w.slice(-6);for(let i=0;i<3;i++){const k=this.keys[j+i];if(k&&distTo(l,k.x,k.y)<T2){j+=i+1;i=-1;Snd.sfx('star',min(16,j))}}this.lit=j}else this.lit=0;if(this.st==='hit')return;
  g.lineCap=g.lineJoin='round';g.strokeStyle='rgba(255,212,92,.28)';g.lineWidth=18;g.beginPath();this.p.forEach((q,i)=>{if(i%3&&i<this.p.length-1)return;const u=w2p(q[0],q[1]);i?g.lineTo(...u):g.moveTo(...u)});g.stroke();
  const nk=this.keys.length,pu=(G.T*.3)%(nk+8);this.keys.forEach((k,i)=>{const u=w2p(k.x,k.y),on=k.on||i<this.lit||pu-i>0&&pu-i<2;g.globalAlpha=nk>26&&i>(this.lit||0)+15&&!on?.45:1;g.fillStyle=on?'#8ff6ff':'#1c2a6a';g.strokeStyle=on?'#fff':'#ffd45c';g.lineWidth=2.4;g.beginPath();g.arc(u[0],u[1],on?7.5:6.5,0,TAU);g.fill();g.stroke()});g.globalAlpha=1;
  const s=w2p(...this.p[0]),e=w2p(...EYE),r=13+sin(G.T*.16)*3;g.strokeStyle=this.there?'#8ff6ff':'#fff';g.lineWidth=this.there?4:2.4;g.beginPath();g.arc(s[0],s[1],r+5,0,TAU);g.stroke();g.strokeStyle='#ff5a6e';g.lineWidth=3.5;g.beginPath();g.arc(e[0],e[1],r+7,0,TAU);g.stroke()}
 hint(){if(this.st!=='ready')return{label:''};if(!this.there&&this.off>170){const h=heroC();return{label:'FLY TO THE FIRST RING',pts:Array.from({length:12},(_,i)=>[lerp(h[0],this.p[0][0],i/11),lerp(h[1],this.p[0][1],i/11)]),fast:1}}return{label:'TRACE THE RINGS INTO THE EYE',pts:this.p.filter((_,i)=>i%4===0||i===this.p.length-1),fix:1,fast:this.len<1400}}}
// what the Moon is asking for, by how much of it is left
// one clean curve first. Then corners, loops, whole pictures. Every step asks for a steadier hand than the one before
const EYES={9:['wave'],8:['swoop','hook'],7:['loop','bolt','hammer'],6:['dive','screw','heart'],5:['ribbon'],4:['clover']};
const LAST=[['hammer','heart','ribbon'],['bolt','ribbon','clover','knot','star']];
