'use strict';
// ---------- THE RUBOUT: it hates every line you draw ----------
// Ink does nothing to it from the front: it wipes the line away. Jump it, get behind it, spin into its back. Then the ink is yours.
function bakeEraser(){if(A.rub)return;
 const body=(g,o)=>{g.lineJoin='round';
  P(g,'#a83a6c',g=>g.roundRect(-46,-118,92,120,16));P(g,'#f07aa8',g=>g.roundRect(-46,-118,82,116,16));P(g,'#ffb0cc',g=>g.roundRect(-40,-114,46,16,8));P(g,'#ffd8e6',g=>g.ellipse(-22,-107,12,3.4,0,0,TAU));
  // the worn end
  P(g,'#2a4a8c',g=>{g.moveTo(-46,-26);g.lineTo(46,-26);g.lineTo(46,-6);g.quadraticCurveTo(30,8,6,-1);g.quadraticCurveTo(-18,8,-46,-4)});P(g,'#5c86d8',g=>{g.moveTo(-46,-26);g.lineTo(36,-26);g.lineTo(36,-8);g.quadraticCurveTo(20,4,2,-4);g.quadraticCurveTo(-20,4,-46,-8)});
  // a paper sleeve, done up like a coat
  P(g,'#1b1244',g=>g.rect(-49,-62,98,40));P(g,'#fff6dc',g=>g.rect(-49,-60,90,36));P(g,'#2f2468',g=>{g.rect(-49,-60,98,7);g.rect(-49,-31,98,7)});P(g,'#ffc83d',g=>g.rect(-49,-44,90,4));P(g,'#e8304a',g=>g.arc(10,-42,10,0,TAU));P(g,'#fff6dc',g=>{g.arc(10,-42,6,.7,PI*2-.7);g.arc(13,-42,5,PI*2-1,1,true)});
  // the torn place down its back
  P(g,'#7a1438',g=>{g.moveTo(-50,-64);g.lineTo(-34,-56);g.lineTo(-42,-46);g.lineTo(-32,-38);g.lineTo(-44,-30);g.lineTo(-50,-20)});P(g,'#ffe27a',g=>{g.moveTo(-50,-56);g.lineTo(-40,-52);g.lineTo(-46,-44);g.lineTo(-38,-38);g.lineTo(-50,-30)});
  if(o==='out'){g.strokeStyle='#3a0a2c';g.lineWidth=4;for(const x of[-4,26]){g.beginPath();for(let i=0;i<18;i++)g.lineTo(x+cos(i*.7)*i*.6,-84+sin(i*.7)*i*.6);g.stroke()}E(g,'#3a0a2c',12,-68,7,4);return}
  // a face that has seen your homework
  for(const x of[0,27]){E(g,'#3a0a2c',x,-86,10,11);E(g,'#fff',x+1,-85,8,9);E(g,'#3a0a2c',x+4,-83,3.6,5);E(g,'#fff',x+3,-86,1.4)}P(g,'#3a0a2c',g=>{g.moveTo(-14,-100);g.lineTo(10,-91);g.lineTo(10,-86);g.lineTo(-14,-94);g.moveTo(42,-100);g.lineTo(18,-91);g.lineTo(18,-86);g.lineTo(42,-94)});P(g,'#3a0a2c',g=>{g.moveTo(-4,-70);g.quadraticCurveTo(14,o==='rub'?-80:-76,34,-70);g.lineTo(32,-64);g.quadraticCurveTo(14,-70,-2,-64)});P(g,'#fff',g=>{for(let i=0;i<4;i++)g.rect(3+i*6.4,-71.5+(i===0||i===3?1:0),4.6,4)})};
 A.rub=[bigArt(130,136,g=>{g.translate(64,130);body(g)},'#0c0a2c'),bigArt(170,130,g=>{g.translate(76,108);g.rotate(.95);g.translate(4,30);body(g,'rub')},'#0c0a2c'),bigArt(160,120,g=>{g.translate(130,100);g.rotate(-1.38);body(g,'out')},'#0c0a2c')];
 A.glove=bigArt(40,38,g=>{g.translate(20,20);E(g,'#b4c0ee',0,2,13,12);E(g,'#fff',-1,0,13,11);for(let i=0;i<3;i++){E(g,'#fff',8,-7+i*6,7,3.4);g.strokeStyle='#b4c0ee';g.lineWidth=1.2;g.beginPath();g.moveTo(6,-4+i*6);g.lineTo(14,-4+i*6);g.stroke()}E(g,'#fff',-4,-10,4,6,-.5)},'#0c0a2c');
 // somebody rubbed him out and the rubbing got up
 const pale=c=>{const n=mkCanvas(c.width,c.height),g=n.getContext('2d',{willReadFrequently:true});g.drawImage(c,0,0);const d=g.getImageData(0,0,c.width,c.height),q=d.data;for(let i=0;i<q.length;i+=4)if(q[i+3]>20){const l=(q[i]*.4+q[i+1]*.45+q[i+2]*.15)/255,k=l<.14?0:.62+l*.4;q[i]=min(255,40+k*225);q[i+1]=min(255,30+k*205);q[i+2]=min(255,70+k*175)}g.putImageData(d,0,0);return n};
 A.copy={run:A.H.run.map(pale),ball:A.H.ball.map(pale),punch:A.H.punch.map(pale)}}
LEVELS.blot=()=>{const b=new Build('blot',900,700);b.flat(900);const W=b.done();W.start=[150,700];W.arena=1;W.smears=Array.from({length:16},(_,i)=>({x:hash(i,1)*900,y:120+hash(i,2)*430,l:120+hash(i,3)*230,h:22+hash(i,4)*34,a:-.35+hash(i,5)*.5}));
 W.back=(g,cx,cy,w,h)=>{const B=G.boss,n=B?min(16,4+(3-ceil(B.hp/10))*5+(B.hp<=0?6:0)):4;for(let i=0;i<n;i++){const s=W.smears[i];g.save();g.translate(round(s.x-cx),round(s.y-cy));g.rotate(s.a);for(let k=0;k<s.l;k+=4){const H=s.h*(.7+.3*sin(k*.07+i)),e=min(1,k/20,(s.l-k)/20);g.fillStyle=k%28<4?'rgba(255,216,230,.9)':'rgba(255,253,244,.93)';g.fillRect(round(k-s.l/2),round(-H*e/2+sin(k*.11)*3),5,round(H*e))}g.restore()}};return W};
class Rubout extends Fighter{
 constructor(){super();bakeEraser();this.name='THE RUBOUT';this.k='boss';this.max=30;this.hp=30;this.n0=2;this.reset(1)}
 reset(first){const q=min(30,ceil(this.hp/10)*10);Object.assign(this,{hp:q,x:first?1010:640,ox:640,gy:700,oy:0,lift:0,f:-1,t:0,st:first?'intro':'walk',open:0,ko:0,flash:0,seq:-1,copy:null,line:null,wipe:null,waves:[],st0:null,hits:0,links:0,out:0});this.ph0=this.ph;this.gift();G.lockCam=[450,560];G.move=null}
 show(a,first){if(first){this.st='walk';this.x=560;a.place(400,700);a.ground=true}this.t++;this.ox=this.x;this.x=560+sin(G.wt*.02)*40;a.ox=a.x;a.oy=a.y;G.cam.x+=(470-G.cam.x)*.2;G.cam.y=700-G.cam.h*.24}
 get ph(){return this.hp>20?1:this.hp>10?2:3}
 get y(){return this.gy-this.lift-58}get r(){return 60}get reach(){return 58}
 get calm(){return['intro','gone'].includes(this.st)}
 get nohold(){return 1}
 weak(){return[this.x+(this.open?this.f*-22:0),this.open?this.gy-46:this.y]}
 get bare(){return['skid','draw','bait','dizzy'].includes(this.st)}
 targets(){return this.calm||this.open?[]:[{k:'boss',x:this.x-this.f*30,y:this.y}]}
 mode(s){if(this.open||s.kind==='tap'||['jump','bounce','strike'].includes(s.flick))return null;return'rub'}
 word(s){return s.mode==='rub'?'IT WILL RUB THAT OUT':super.word(s)}
 go(st){this.st=st;this.t=0;this.open=st==='open'?1:0}
 // the line never gets to mean anything. But it has to go over there to get rid of it
 shut(s){if(s.mode!=='rub'||this.calm)return s.mode==='rub';if(!this.wipe){this.wipe={p:resample(s.p,5),t:0};Snd.sfx('erase');this.lies=(this.lies||0)+1;if(this.lies<4)say('RUBBED OUT','GET BEHIND IT AND SPIN');const h=heroC(),x=clamp((s.x0+s.x1)/2,90,810);if(this.st==='walk'&&abs(x-this.x)>70){this.bx=x;this.go('bait')}}return true}
 took(n,fin){const lo=(3-this.ph0)*10;this.hp=max(lo,this.hp-n);this.flash=14;if(this.hp<=0){this.ko=1;this.go('gone');this.open=0;G.flash=1;G.freeze=14;Snd.play(null);Snd.sfx('shatter');Snd.sfx('tear');say('NOTHING LEFT BUT CRUMBS','');G.chance=0;return}if(fin||this.hp<=lo){this.ko=1;this.hold=24}else this.t=min(this.t,150)}
 cool(n){this.t+=n}
 topple(){this.go('open');this.links=0;this.hits=0;this.last=null;this.ko=0;this.copy=null;this.line=null;this.waves=[];G.ink=100;G.freeze=8;G.shake=16;G.flash=.4;Snd.sfx('boom');Snd.sfx('power');say('THE INK IS YOURS','DRAW ON IT');spark(this.x-this.f*40,this.y,30,['#ffe27a','#fff','#f07aa8'],6)}
 next(){const o=[['rub','slam','rub'],['copy','rub','slam','rub'],['rub2','copy','slam','rub2']][this.ph-1];this.seq=(this.seq+1)%o.length;const k=o[this.seq],h=heroC();this.face(h[0]);if(k==='rub'||k==='rub2'){this.n=k==='rub2'?2:1;this.go('wind');Snd.sfx('charge')}else if(k==='slam'){this.n=this.ph>1?2:1;this.go('leap');this.tx=clamp(h[0],80,820);Snd.sfx('spring')}else this.draws()}
 face(x){this.f=x<this.x?-1:1}
 // it draws too. It is not very original
 draws(){this.go('draw');const s=this.x>450?1:-1;this.f=s;const x0=this.x-s*50,x1=450-s*360,L=(G.lastStrokes||[]).slice(-1)[0];let p;if(L&&L.length>12){const a=strokeStats(L),w=max(60,a.w);p=a.p.map(q=>[lerp(x0,x1,clamp((s>0?a.x1-q[0]:q[0]-a.x0)/w,0,1)),clamp(470+(q[1]-(a.y0+a.y1)/2)*1.1,330,668)])}else p=tsin(30,t=>[lerp(x0,x1,t),540-sin(t*PI*3)*110]);p.unshift([x0,560]);p.push([x1,676]);this.line=resample(spline(p.filter((_,i)=>i%4===0||i===p.length-1)),4);this.dt0=0;say('IT DRAWS ONE OF YOU','');Snd.sfx('scratch')}
 update(){const a=G.hero,h=heroC(),W=G.W,P=this.ph;this.ox=this.x;this.ol=this.lift;if(this.flash)this.flash--;this.jolt();const fighting=this.fists(),t=++this.t,roll=a.rolling&&(abs(a.speed)>2.4||!a.ground)||G.sk.run&&G.sk.run.kind==='homing';const walk=v=>{this.x=clamp(this.x+v,64,836)};
  if(this.wipe&&++this.wipe.t>34)this.wipe=null;if(this.wipe&&this.wipe.t%3===0){const q=this.wipe.p[min(this.wipe.p.length-1,floor(this.wipe.t/34*this.wipe.p.length))];spark(q[0],q[1],4,['#fff','#ffd8e6','#f07aa8'],2,{g:.14,s:3})}
  switch(this.st){
  case'intro':this.x=lerp(1010,640,smooth(t/70));if(t<70&&t%8===0){Snd.sfx('scratch');spark(this.x,694,6,['#fff','#f07aa8'],3,{vy:-1})}if(t===74){G.shake=8;Snd.sfx('boom')}if(t>130)this.go('walk');break;
  case'walk':if(t%20===1)this.face(h[0]);walk(this.f*(1+P*.35));if(t%24===0){G.shake=max(G.shake,2);Snd.sfx('hop')}if(t>70)this.next();break;
  case'bait':{const d=this.bx-this.x;this.f=sign(d)||this.f;walk(sign(d)*min(abs(d),4.6));if(t%7===0){Snd.sfx('scratch');spark(this.x+this.f*40,690,3,['#fff','#ffd8e6'],3)}if(abs(d)<3&&t>60||t>120)this.go('walk');break}
  case'wind':walk(-this.f*.9);if(t>[40,32,24][P-1]){this.go('rub');Snd.sfx('boost')}break;
  case'rub':{walk(this.f*min([7.4,8.4,9.2][P-1],3+t*.4));if(t%5===0){Snd.sfx('scratch');spark(this.x-this.f*40,694,5,['#fff','#ffd8e6','#f07aa8'],3,{vx:-this.f*3,vy:-1,s:3})}if(this.x<=64||this.x>=836||t>130){if(--this.n>0){this.f*=-1;this.go('rub');G.shake=8;Snd.sfx('boom')}else{this.go('skid');G.shake=14;Snd.sfx('boom');Snd.sfx('skid')}}break}
  // face to the wall, puffing. This is the moment
  case'skid':if(t%16===0)spark(this.x-this.f*20,this.y-60,3,['#fff','#cdbdf5'],1.4,{vy:-1.4});if(t>[150,130,112][P-1]){this.f*=-1;this.go('walk')}break;
  case'leap':{const k=t/46;this.x=lerp(this.x,this.tx,.1);this.lift=sin(min(1,k)*PI)*250;if(t<30)this.tx=clamp(h[0],80,820);if(t>=46){this.lift=0;G.shake=18;Snd.sfx('boom');for(const s of[-1,1])this.waves.push({x:this.x,s,t:0});spark(this.x,696,26,['#fff','#f07aa8'],6,{vy:-2});if(--this.n>0){this.go('leap');this.tx=h[0];Snd.sfx('spring')}else this.go('dizzy')}break}
  case'dizzy':if(t===1)this.f=h[0]<this.x?1:-1;if(t>[96,86,76][P-1])this.go('walk');break;
  case'draw':{const u=t/70;if(t%6===0&&u<1)Snd.sfx('scratch');if(t===74){const q=this.line[0];this.copy={x:q[0],y:q[1],ox:q[0],oy:q[1],i:0,t:0,d:-1,vy:0,ph:0,hp:1};Snd.sfx('ink');Snd.sfx('deny');G.shake=6}if(t>190+P*20)this.go('walk');break}
  case'open':if(this.ko){if(--this.hold<=0&&!this.st0){this.ko=0;this.links=0;this.n0++;this.last=null;Snd.sfx('deny');G.shake=8;if(this.ph!==this.ph0){this.ph0=this.ph;this.seq=-1;say(this.ph===2?'IT CAN DRAW AS WELL':'IT IS WORN DOWN AND FURIOUS','')}this.face(h[0]);this.go('walk')}}else if(t>300&&!this.st0){this.go('walk');this.n0++}break;
  case'gone':if(t%2===0&&t<90)spark(this.x+(hash(t,1)-.5)*80,this.gy-110*hash(t,2)*(1-t/110),5,['#f07aa8','#ffb0cc','#5c86d8','#fff'],4,{g:.16,s:4,l:50});if(t%12===0&&t<90)Snd.sfx('scratch');this.out=min(1,t/100);if(t===150)bossDone('blot');break}
  // his own two feet against it
  if(!fighting&&!this.calm&&!this.open){const low=this.st==='rub',H=low?56:112,dx=h[0]-this.x,up=this.gy-this.lift,touch=abs(dx)<(low?60:50)&&a.y>up-H&&a.y-34<up;if(touch&&!(a.hurt>0&&!roll)){const behind=dx*this.f<0;
    if(roll&&behind&&!low&&this.lift<20){G.sk.run=null;a.launch(sign(dx)*3.4,-5,true);a.hurt=40;this.topple()}
    else if(roll&&!low){G.sk.run=null;a.launch(sign(dx||1)*5.2,-4.8,true);a.hurt=26;Snd.sfx('spring');Snd.sfx('deny');G.shake=5;if(!(this.nag>G.wt)){this.nag=G.wt+60;pop(this.x,this.gy-140,'RUBBER. TRY ITS BACK','#cfe8ff')}}
    else hurt(this.x)}}
  for(const q of this.waves){q.t++;q.x+=q.s*5.4;if(!fighting&&!this.open&&q.t<70&&abs(q.x-a.x)<20&&a.y>690)hurt(q.x)}this.waves=this.waves.filter(q=>q.t<70);
  const c=this.copy;if(c){c.t++;c.ox=c.x;c.oy=c.y;if(c.ph===0){c.i+=5.4/4*(1+P*.1);const q=this.line[min(this.line.length-1,floor(c.i))];if(abs(q[0]-c.x)>.4)c.d=sign(q[0]-c.x);c.x=q[0];c.y=q[1];if(c.i>=this.line.length-1){c.ph=1;this.line=null}}
   else{const d=sign(h[0]-c.x);if(c.t%18===0)c.d=d||1;c.v=toward(c.v||0,c.d*4.4,.22);c.x=clamp(c.x+c.v,20,880);c.vy+=.24;c.y+=c.vy;if(c.y>682){c.y=682;c.vy=0;if(!a.ground&&abs(h[0]-c.x)<170&&hash(c.t,3)<.16)c.vy=-6.2}}
   if(!fighting&&hypot(c.x-h[0],c.y-h[1])<30){if(roll||G.sk.run){spark(c.x,c.y,26,['#fff','#ffd8e6','#b4a0d0'],5,{s:3});Snd.sfx('pop',3);Snd.sfx('tear');G.score+=400;this.copy=null;a.vy=min(a.vy,-5);pop(c.x,c.y-30,'ERASED','#ffe27a')}else hurt(c.x)}if(c.t>430)this.copy=null}}
 hint(){const h=heroC();if(this.st0)return{label:'KEEP GOING'};if(this.calm)return null;if(this.open&&!this.ko)return this.lesson();const s=h[0]<this.x?1:-1;
  if(this.st==='rub'||this.st==='wind')return{label:'JUMP OVER IT'};if(this.st==='leap')return{label:'RUN. THEN JUMP THE SHOCK'};if(this.copy)return{label:'JUMP ON YOUR COPY'};
  if(this.bare)return{label:(h[0]-this.x)*this.f<0?Gp.on?'ITS BACK IS OPEN. HOLD DOWN, TAP '+(Gp.sony?'CROSS':'A')+', LET GO':'ITS BACK IS OPEN. HOLD DOWN, TAP, LET GO':'GET BEHIND IT'};return{label:'INK IS NO USE YET. GET BEHIND IT'}}
 draw(g,cx,cy,al){const T=G.T,fl=this.flinch||[0,0],x=round(lerp(this.ox,this.x,al)-cx+fl[0]),y=round(this.gy-lerp(this.ol||0,this.lift,al)-cy+fl[1]*.4),f=this.f,st=this.st;
  if(this.line){const n=st==='draw'?min(1,this.t/70):1,c=this.copy,i0=c&&c.ph===0?floor(c.i):0;bobLine(g,this.line.slice(i0,ceil(this.line.length*n)),cx,cy,'#f07aa8','#fff',1,T)}
  if(this.wipe){const q=this.wipe,n=floor(q.t/34*q.p.length);for(let i=n;i<q.p.length;i+=1){g.fillStyle=i&1?'#5fe6ff':'#fff';g.fillRect(round(q.p[i][0]-cx)-2,round(q.p[i][1]-cy)-2,4,4)}const e=q.p[min(q.p.length-1,n)];g.drawImage(A.glove,round(e[0]-cx-20+sin(T*1.4)*8),round(e[1]-cy-19))}
  for(const q of this.waves){const X=round(q.x-cx),k=1-q.t/70;for(let i=0;i<5;i++){g.fillStyle=i&1?'#f07aa8':'#fff';const H=round((26-i*4)*k);g.fillRect(X-q.s*i*7-3,round(700-cy)-H,6,H)}}
  if(this.lift>10){g.fillStyle='rgba(12,10,44,.5)';const w=round(50*(1-this.lift/400));g.fillRect(x-w,round(700-cy)-3,w*2,4)}
  const im=this.open||st==='gone'?A.rub[2]:st==='rub'||st==='bait'&&this.t>6?A.rub[1]:A.rub[0],ax=im===A.rub[2]?104:im===A.rub[1]?84:64,ay=im===A.rub[2]?102:im===A.rub[1]?120:130,sq=st==='leap'?1+sin(this.t/46*PI)*.1:st==='skid'?1+sin(T*.3)*.025:1,wob=st==='walk'?sin(T*.26)*.06:st==='wind'?.16*-1:0;
  if(this.out<1){g.save();g.globalAlpha=1-this.out;g.translate(x+(this.flash?sin(T*2)*4:0),y);g.scale(f,1);g.rotate(wob);g.scale(1/sq,sq);if(im===A.rub[1])g.translate(0,round(sin(T*.9)*3));g.drawImage(im,-ax,-ay);if(this.flash&2){g.globalCompositeOperation='lighter';g.drawImage(im,-ax,-ay);g.globalCompositeOperation='source-over'}
   if(im!==A.rub[2]){const s=st==='draw'?[46+sin(T*.5)*14,-80+cos(T*.7)*16]:st==='rub'?[58,-22]:[52,-50+sin(T*.15)*5];g.drawImage(A.glove,round(s[0]-20),round(s[1]-19));g.drawImage(A.glove,round(-62-20),round(-44+cos(T*.15)*5-19))}g.restore();g.globalAlpha=1}
  // its torn back glows when it can be reached
  if(this.bare&&!this.open){const X=x-f*46,Y=y-44;g.globalCompositeOperation='lighter';const r=52+sin(T*.3)*8;g.drawImage(A.glow.gold,X-r,Y-r,r*2,r*2);g.globalCompositeOperation='source-over';for(let i=0;i<3;i++){const u=18+((i*18-T)%54+54)%54;g.fillStyle=i&1?'#fff':'#ffd45c';for(let k=0;k<7;k++){g.fillRect(round(X-f*(u+k*2)),Y-k*2-1,3,3);g.fillRect(round(X-f*(u+k*2)),Y+k*2-1,3,3)}}}
  if(this.open&&!this.ko){for(let i=0;i<5;i++){const q=T*.08+i*TAU/5;g.drawImage(A.star[2+(i&1)],round(x-f*60+cos(q)*50-13),round(y-92+sin(q)*12-13))}if(!this.st0)this.spot(g,cx,cy)}
  const c=this.copy;if(c){const X=round(lerp(c.ox,c.x,al)-cx),Y=round(lerp(c.oy,c.y,al)-cy),q=c.ph===0||c.y<676?A.copy.ball[(T>>1)&7]:A.copy.run[(T>>1)%12];g.globalCompositeOperation='lighter';g.drawImage(A.glow.pink,X-40,Y-40,80,80);g.globalCompositeOperation='source-over';g.save();g.translate(X,Y+18);g.scale(c.d||1,1);g.drawImage(q,-31,-52);g.restore();if(T%3===0)spark(c.x,c.y,1,['#fff','#ffd8e6'],1,{s:3})}}
 pad(g){const s=Pad.s,u=w2p(this.x,this.gy-this.lift);if(this.out<1){g.save();g.translate(...u);g.scale(this.f*s,s);g.lineWidth=3/s;g.strokeStyle='#ff8ac0';g.fillStyle='rgba(255,138,192,.16)';if(this.open)g.rotate(-1.38);else if(this.st==='rub'){g.rotate(.95)}g.beginPath();g.roundRect(-46,-118,92,118,14);g.fill();g.stroke();g.beginPath();g.moveTo(-46,-60);g.lineTo(46,-60);g.moveTo(-46,-24);g.lineTo(46,-24);for(const x of[0,26]){g.moveTo(x+8,-86);g.arc(x,-86,8,0,TAU)}g.stroke();if(!this.open){g.strokeStyle='#ffd45c';g.lineWidth=(this.bare?9:4)/s;g.beginPath();g.moveTo(-52,-92);g.lineTo(-52,-10);g.stroke()}g.restore()}
  if(this.line)padLine(g,this.line.filter((_,i)=>i%5===0),'#ff8ac0',3,[6,8]);const c=this.copy;if(c){const q=w2p(c.x,c.y);doodle(g,'hero',q[0],q[1],.95,'#ffd8e6')}for(const q of this.waves){const p=w2p(q.x,690);g.fillStyle='#ff5a6e';g.beginPath();g.arc(p[0],p[1],9,0,TAU);g.fill()}
  if(this.wipe){const q=this.wipe,n=floor(q.t/34*q.p.length);padLine(g,q.p.slice(n),'rgba(95,230,255,.5)',5)}
  if(!this.open&&!this.calm){const w=Pad.w;g.fillStyle='rgba(255,138,192,.9)';g.fillRect(0,0,w,4)}if(this.open&&!this.ko)this.padSpot(g)}
}
