'use strict';
// ---------- THE LAST TRAIN: it has been running all night on other people's sleep, and it can only go where there is a line ----------
P2ON.push('train');MATOF.train='neon';SKYBASE.train='#120c30';
const TR={L:640,G:88,n:5,y:700,hp:[3,3,4,4,5],names:['SAN FRANCISCO','NEW YORK','RIO','VICE COAST','TOKYO']},carX=i=>i*(TR.L+TR.G);
let trainBaked=0;
function bakeTrain(){if(trainBaked)return;trainBaked=1;bakeTokyo();const R=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},Q=(g,c,p)=>{g.fillStyle=c;g.beginPath();for(const q of p)g.lineTo(q[0],q[1]);g.fill()},O=(g,c,x,y,a,b=a,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()},RR=(g,c,x,y,w,h,r)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
 // one carriage from every place he has been. Roof at y 24, wheels at y 150
 const car=(roof,lip,body,low,draw)=>bigArt(648,172,g=>{RR(g,low,8,112,632,30,4);RR(g,body,6,34,636,84,5);draw(g);RR(g,roof,2,24,644,13,5);R(g,lip,4,24,640,2.4);R(g,'rgba(10,8,40,1)',6,37,636,2);for(let i=0;i<4;i++){const x=78+i*164;for(const s of[-26,26]){O(g,'#0c0a2c',x+s,150,19);O(g,'#565a86',x+s,150,14);O(g,'#8a90bc',x+s,150,9);O(g,'#0c0a2c',x+s,150,4)}R(g,'#2a2850',x-42,138,84,8);R(g,'#ffc860',x-30,147,60,3)}},'#0c0a2c');
 const LIT='#ffe6a0';A.cars=[
  car('#8a2436','#ffb0a0','#c23a3c','#7a4a2a',g=>{R(g,'#f2dfb4',6,46,636,7);for(let i=0;i<11;i++){const x=20+i*56.5;RR(g,'#5a2a1c',x-3,56,48,44,4);RR(g,LIT,x,59,42,38,3);R(g,'#f6b45c',x,82,42,15);R(g,'#5a2a1c',x+20,59,2.4,38)}R(g,'#e8b040',6,106,636,4);for(let i=0;i<16;i++)R(g,'#a86a3a',12+i*40,114,34,22);kana(g,'ho',300,114,2,'#ffe6a0',2.4)}),
  car('#5a5f78','#dfe6ff','#aab2cc','#4a4e68',g=>{for(let y=42;y<114;y+=6)R(g,'#8e96b4',6,y,636,1.4);for(let i=0;i<8;i++){const x=22+i*78;if(i%3===1){RR(g,'#3a3e58',x,50,54,66,3);RR(g,LIT,x+5,55,20,32,2);RR(g,LIT,x+29,55,20,32,2)}else{RR(g,'#3a3e58',x,52,58,40,6);RR(g,LIT,x+4,56,50,32,4);R(g,'#f6b45c',x+4,76,50,12)}}R(g,'#ffc82e',6,98,636,12);for(let i=0;i<53;i++)R(g,'#1a1838',8+i*12,98+(i&1)*6,6,6)}),
  car('#2a8a5a','#a8f0a0','#ffc93a','#1f6a8a',g=>{for(let i=0;i<9;i++){const x=16+i*70;g.fillStyle='#8a4a1c';g.beginPath();g.moveTo(x,112);g.lineTo(x,70);g.quadraticCurveTo(x+27,40,x+54,70);g.lineTo(x+54,112);g.fill();g.fillStyle=LIT;g.beginPath();g.moveTo(x+5,108);g.lineTo(x+5,71);g.quadraticCurveTo(x+27,47,x+49,71);g.lineTo(x+49,108);g.fill();R(g,'#f6a04c',x+5,92,44,16)}for(let i=0;i<46;i++)Q(g,['#e84a90','#2aa0e0','#5cc06a','#fff6dc'][i%4],[[8+i*14,40],[20+i*14,40],[14+i*14,54]]);for(let i=0;i<8;i++){g.strokeStyle='#fff6dc';g.lineWidth=3;g.beginPath();for(let q=0;q<=12;q++)g.lineTo(10+i*79+q*6.6,128+sin(q/12*TAU)*5);g.stroke()}}),
  car('#3ab8b0','#dffff6','#ff9ab4','#5a3a8a',g=>{R(g,'#ffc4cf',6,42,636,8);R(g,'#8ff0e4',6,100,636,5);R(g,'#ff4fa0',6,107,636,4);for(let i=0;i<10;i++){const x=40+i*63;if(i%4===2){RR(g,'#a8447c',x-19,52,38,60,18);RR(g,LIT,x-14,57,28,38,13)}else{O(g,'#a8447c',x,74,21);O(g,LIT,x,74,16.5);R(g,'#f6a070',x-15,80,30,3);R(g,'#a8447c',x-1.2,58,2.4,33)}}for(let i=0;i<5;i++)for(let k=0;k<3;k++)R(g,'#b48cff',30+i*132,120+k*6,84-k*16,3)}),
  car('#1e1a48','#8ff6ff','#8a1c38','#1a1438',g=>{R(g,'#e8442f',6,42,636,6);for(let i=0;i<8;i++){const x=18+i*78;RR(g,'#2a1030',x,52,62,54,2);R(g,LIT,x+4,56,54,46);for(let q=1;q<4;q++)R(g,'#a86a3c',x+4+q*13.5-1,56,2,46);for(let q=1;q<3;q++)R(g,'#a86a3c',x+4,56+q*15.4-1,54,2)}for(let i=0;i<9;i++){const x=12+i*78;if(x<630){O(g,'#e8442f',x,66,6.4,9);O(g,'#ffb050',x-1.4,65,3,6)}}for(let i=0;i<5;i++)for(let k=0;k<2;k++)kana(g,SAYS[i%4][k%SAYS[i%4].length],60+i*124+k*20,118,1.5,['#ff5fb0','#4fe6e0','#ffc860'][i%3],2.2)})];
 // the same five, once somebody has tucked them in
 const keep=new Set([LIT,'#f6b45c','#f6a04c','#f6a070'].map(u32));A.carsD=A.cars.map((c,i)=>{const W=c.width,H=c.height,d=new Uint32Array(c.getContext('2d').getImageData(0,0,W,H).data.buffer),p=new PX(W,H);p.shade((x,y)=>{const v=d[y*W+x];if(!v)return;if(keep.has(v)||v===u32('#0c0a2c')||y>132)return v;return MAT.quilt(x+i*160,y-24+8,max(0,y-25))});return p.canvas()});
 // its head: a locomotive that has swallowed a dragon, or the other way round. Looks right
 const head=o=>bigArt(196,140,g=>{g.translate(84,76);
  // mane of steam pipes
  for(let i=0;i<6;i++){const a=PI*.86+i*.16,l=52+hash(i,2)*18;Q(g,i&1?'#ffb040':'#e8602c',[[cos(a)*26-20,sin(a)*-26-4],[cos(a)*l-26,-sin(a)*-l*.9-16-i*5],[cos(a+.24)*26-20,-sin(a+.24)*-26-10]])}
  // lower jaw
  g.save();g.translate(0,18);g.rotate(o*.42);Q(g,'#7a1a34',[[-20,0],[70,2],[82,-8],[86,6],[64,26],[-6,26]]);Q(g,'#b03048',[[-18,2],[70,4],[80,-3],[78,4],[60,16],[-10,16]]);if(o)for(let i=0;i<5;i++)Q(g,'#fff6dc',[[14+i*13,4],[20+i*13,-9],[26+i*13,4]]);g.restore();if(o)Q(g,'#ff7a3c',[[0,8],[60,14],[54,24],[6,26]]);
  // boiler
  RR(g,'#221c4c',-50,-34,84,62,16);RR(g,'#342c6c',-48,-32,80,24,12);RR(g,'#4c4290',-44,-29,70,7,3);for(const x of[-38,-14,10]){R(g,'#c88a2c',x,-35,6,64);R(g,'#ffd070',x,-35,2,64)}
  // snout
  Q(g,'#b02a40',[[16,-34],[56,-22],[88,-10],[94,6],[84,16],[10,20],[4,-10]]);Q(g,'#e04a4c',[[18,-32],[54,-20],[84,-9],[88,-2],[40,-2],[8,-12]]);Q(g,'#ff9a70',[[22,-30],[54,-19],[80,-9],[52,-13],[20,-24]]);O(g,'#1a0c2c',82,-2,4.4,3);R(g,'#ffd070',8,13,78,3.4);for(let i=0;i<7;i++)Q(g,'#fff6dc',[[14+i*10.6,15],[19+i*10.6,o?30:25],[24+i*10.6,15]]);
  // chimney horns
  for(const[x,h,c]of[[-18,40,'#c88a2c'],[2,48,'#ffc860']]){Q(g,c,[[x,-30],[x-22,-34-h*.55],[x-20,-32-h],[x-10,-30-h*.5],[x+14,-30]]);Q(g,'#fff0b0',[[x+2,-32],[x-16,-34-h*.5],[x-19,-34-h*.9],[x-12,-32-h*.5],[x+6,-32]])}
  // brow over the socket
  O(g,'#1a0c2c',28,-16,17,15);Q(g,'#7a1a34',[[6,-36],[52,-24],[48,-17],[10,-25]]);
  // whiskers
  g.strokeStyle='#ffd070';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(80,8);g.quadraticCurveTo(104,20,90,44);g.stroke();g.strokeStyle='#ffb040';g.beginPath();g.moveTo(70,12);g.quadraticCurveTo(84,34,62,48);g.stroke();
  // cow catcher chin
  for(let i=0;i<4;i++)R(g,i&1?'#c88a2c':'#ffd070',-46+i*9,26,6,12)},'#0c0a2c');
 A.trHead=[head(0),head(1)];
 A.trSeg=[['#4a2a6c','#7a4aa8'],['#8a2436','#d04850'],['#2a4a7a','#4a86b8']].map(([a,b])=>bigArt(64,52,g=>{for(let i=0;i<3;i++)Q(g,i&1?'#ffb040':'#e8602c',[[10+i*15,12],[14+i*15,0],[22+i*15,12]]);RR(g,a,3,10,58,32,7);RR(g,b,5,11,54,8,4);for(let i=0;i<3;i++){RR(g,'#1a0c2c',8+i*17,20,14,13,2);R(g,LIT,10+i*17,22,10,9);R(g,'#f6b45c',10+i*17,27,10,4)}R(g,'#ffc860',4,36,56,3);for(const x of[16,48]){O(g,'#0c0a2c',x,43,7);O(g,'#8a90bc',x,43,4)}},'#0c0a2c'))}
LEVELS.train=()=>{bakeTrain();const b=new Build('tokyo',900,TR.y),W=b.W;for(let i=0;i<TR.n;i++){b.flat(TR.L);b.hole(i<TR.n-1?TR.G:40,0,{at:120})}b.done();W.deco=[];W.stars=[];W.trails=[];W.arena=1;W.bare=1;W.start=[150,TR.y];W.run=0;W.cars=Array.from({length:TR.n},()=>({d:0,u:0}));
 W.step=()=>{W.run+=5};W.back=trainBack;W.front=(g,cx,cy,w,h)=>{rain(g,w,h,1-G.dreamy*1.4);petals(g,w,h,smooth(G.dreamy*1.6))};return W};
function trainBack(g,cx,cy,w,h){const W=G.W,T=G.wt,B=G.boss,y0=TR.y-cy;
 // the track runs out from under it
 {const y=round(y0+142);g.fillStyle='#0c0a2c';g.fillRect(0,y,w,7);g.fillStyle=G.dreamy>.5?'#ffd45c':'#8ff6ff';g.fillRect(0,y,w,2);for(let x=-((W.run*2.4+cx)%46);x<w;x+=46){g.fillStyle='#3a2a6c';g.fillRect(round(x),y+7,22,6)}for(let i=0;i<14;i++){const X=((hash(i,1)*w*2-W.run*(3+i%3))%(w*1.6)+w*1.6)%(w*1.6)-60;g.fillStyle=i&1?'rgba(255,95,176,.5)':'rgba(143,246,255,.5)';g.fillRect(round(X),round(y+18+hash(i,2)*50),40+i*3,1)}}
 if(B)B.behind(g,cx,cy);
 for(let i=0;i<TR.n;i++){const c=W.cars[i],u=c.u,X=carX(i)-cx-4,Y=y0-24+sin(T*.06+i)*1.2-u*u*.012+sin(u*.03)*6;if(Y<-200||X>w+10||X+650<0)continue;const k=c.d;if(i<TR.n-1&&!u){g.fillStyle='#0c0a2c';g.fillRect(round(X+640),round(Y+104),98,10);g.fillStyle='#8a90bc';g.fillRect(round(X+644),round(Y+106),90,3)}
  const x=round(X),y=round(Y),cut=round(648*k);if(cut<648)g.drawImage(A.cars[i],cut,0,648-cut,172,x+cut,y,648-cut,172);if(cut>0)g.drawImage(A.carsD[i],0,0,cut,172,x,y,cut,172);if(k>0&&k<1){g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,x+cut-60,y-30,120,220);g.globalCompositeOperation='source-over'}}}
class LastTrain extends Brawler{
 constructor(){super();this.name='THE LAST TRAIN';this.k='boss';this.r=60;this.wr=44;this.i=0;this.max=TR.hp.reduce((a,b)=>a+b);this.hist=[];for(let i=0;i<260;i++)this.hist.push([1400-i*3,150+sin(i*.05)*30]);this.hist.reverse();this.seq=-1;this.reset()}
 get left(){return TR.hp.slice(this.i+1).reduce((a,b)=>a+b,0)}
 get hp(){return this.st==='last'||this.st==='home'?0:this.left+this.chp}
 get X0(){return carX(this.i)}get mx(){return this.X0+TR.L/2}get soft(){return true}get free(){return this.open||this.st==='last'}
 get calm(){return['intro','loose','last','home'].includes(this.st)}
 get verb(){return this.st==='last'?'ITS LAST RAIL':''}
 // while it is coming, a line laid sideways is always a rail
 wants(s){return['wind','charge','beam','tickets'].includes(this.st)&&s.w>56&&s.w>s.h*.7&&s.L>90&&!['zigzag','spiral','infinity','circle'].includes(s.kind)}
 // the camera keeps to the carriage he is standing on
 mid(a){const g=this.st==='loose'&&this.i<TR.n-1?TR.L+TR.G:0;return clamp(a.x*.55+(this.X0+TR.L/2)*.45,this.X0+220,this.X0+TR.L-220+g)}
 reset(){const q=this.hist[this.hist.length-1];Object.assign(this,{x:q[0],y:q[1],ox:q[0],oy:q[1],an:PI,f:-1,t:0,open:0,held:0,kick:null,combo:0,flash:0,path:null,beam:null,cap:null,jaw:0,sc:1,chp:TR.hp[this.i],seq:-1});this.gift();this.st='intro';if(G.W)G.W.start=[this.X0+130,TR.y]}
 weak(){return[this.x+this.f*28,this.y-16]}
 clang(){return'TOO HEAVY. IT NEEDS A LINE TO TRIP ON'}
 aims(s){if(this.calm||s.kind==='tap'||!s.p)return false;if(this.open)return distTo(s.p,...this.weak())<66&&!(s.flick==='jump'&&s.p.length<9);return s.near&&!s.flick&&distTo(s.p,this.x,this.y)<30}
 claim(s,raw){if(this.st==='last'){if(s.L<150&&!isMove(s))return true;if(isMove(s))return false;const c=G.cam,m=[c.x-c.w/2+c.w*(.68-c.x/G.W.w*.16),c.y-c.h/2+c.h*.3],p=resample(s.p,4),e=p[p.length-1];this.path=resample(spline([[this.x,this.y],...p.filter((_,i)=>i%10===0),e,[lerp(e[0],m[0],.5),min(e[1],m[1])-40,0],m]),4);this.ink=s.p.map(q=>q.slice());this.d=0;this.v=3;this.go('home');Snd.sfx('magic');Snd.sfx('bell');say('GO HOME','');return true}return super.claim(s)}
 go(st){this.st=st;this.t=0;this.open=st==='down'?1:0;if(st==='down')this.combo=0}
 shove(){if(this.kick){this.x=clamp(this.x+this.kick[0]*.5,this.X0+70,this.X0+TR.L-70);this.kick[0]*=.8;if(abs(this.kick[0])<.4)this.kick=null}}
 hit(n,why){this.chp=max(0,this.chp-n);this.flash=22;G.freeze=9;G.shake=14;Snd.sfx('hit');Snd.sfx('bell');Snd.sfx('boom');G.score+=500*n;spark(this.x,this.y,30,['#ffc860','#fff','#ff5a6e'],6);pop(this.x,this.y-92,why,'#ffe27a',20);if(!this.chp)return this.release();if(this.combo>=3)this.rise();else this.t=min(this.t,30)}
 // the carriage lets go, and the people in it finally sleep
 release(){const i=this.i;this.go('loose');G.W.cars[i].on=1;G.flash=.8;G.sk.run=null;G.ink=100;Snd.sfx('emerald');Snd.sfx('tear');G.pops=[];say(TR.names[i]+' IS ASLEEP','');const s=this.x<this.mx?-1:1;this.ride([[this.x,this.y],[this.x+s*120,this.y-170],[this.mx+s*520,260],[this.mx+900,160],[this.mx+1300,200]],8);for(const e of G.W.ents)if(e.k==='orb')e.dead=true;G.rings=max(G.rings,10)}
 rise(){this.go('rise');const s=this.x<this.mx?1:-1;Snd.sfx('deny');this.ride([[this.x,this.y],[this.x+s*90,this.y-60],[this.x+s*130,this.y-210],[this.mx+s*60,330],[this.mx+s*190,300]],7)}
 ride(pts,v){this.path=resample(spline(pts),4);this.d=0;this.v=v}
 // along the path; true when it runs out
 roll(){const p=this.path;if(!p)return true;this.d+=this.v;const i=min(p.length-1,this.d/4),a=p[floor(i)],b=p[min(p.length-1,floor(i)+1)],u=i-floor(i);const x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u);if(hypot(x-this.x,y-this.y)>.5)this.turn(atan2(y-this.y,x-this.x));this.x=x;this.y=y;if(i>=p.length-1){this.path=null;return true}return false}
 turn(a){this.an=a;if(abs(cos(a))>.18)this.f=sign(cos(a))}
 // a long breath between charges, coiling over the roof
 coil(){const T=this.t*.03+this.ph0,X=this.mx+sin(T)*210,Y=330+sin(T*2)*56,nx=lerp(this.x,X,.07),ny=lerp(this.y,Y,.07);if(hypot(nx-this.x,ny-this.y)>.4)this.turn(atan2(ny-this.y,nx-this.x));this.x=nx;this.y=ny}
 next(){const L=[['lunge','lunge','dive'],['dive','tickets','lunge'],['snake','tickets','snake','dive'],['beam','lunge','beam','snake'],['lunge2','beam','snake','tickets','dive']][this.i];this.seq=(this.seq+1)%L.length;const k=L[this.seq],h=heroC(),M=this.mx,s=this.sd=this.x<M?-1:1,y=clamp(h[1]-6,560,664),X=clamp(h[0]+G.hero.speed*8,this.X0+50,this.X0+TR.L-50);this.cap=null;this.kind=k;this.fast=0;
  if(k==='beam'){this.go('beam');this.beam={a:atan2(h[1]-this.y,h[0]-this.x),on:0,b:0};return}
  if(k==='tickets'){this.go('tickets');return}
  this.go('wind');const back=[[M-s*560,y-90],[M-s*470,330],[M-s*120,290]];
  if(k==='dive')this.pts=[[M+s*300,210],[X+s*190,250],[X+s*90,470],[X,654],[X-s*110,520],[X-s*210,330],[M-s*200,280]];
  else if(k==='snake')this.pts=[[M+s*470,y-70],...Array.from({length:12},(_,i)=>[M+s*(390-i*72),592+sin(i*1.35+1)*72]),...back];
  else this.pts=[[M+s*480,y-60],[M+s*400,y],[M+s*200,y],[M,y],[M-s*200,y],[M-s*400,y],...back];
  const a=this.pts[0];this.ride([[this.x,this.y],[lerp(this.x,a[0],.5),min(this.y,a[1])-50],a],6.4+this.i*.4);this.plan=resample(spline(this.pts),6);Snd.sfx('charge')}
 // is there a line in its way? It is a train. It has to follow
 track(){if(this.cap||this.open)return;for(const s of G.W.surfaces){if(!s.rail||s.off||s.age<3||s.x1-s.x0<120)continue;const q=clamp(this.x,s.x0,s.x1),y=s.at(q);if(hypot(q-this.x,y-this.y)>50)continue;const d=s.x1-this.x<46?-1:this.x-s.x0<46?1:sign(cos(this.an))||1,E=d>0?s.x1:s.x0,P=[[this.x,this.y]];for(let x=clamp(this.x+d*30,s.x0,s.x1);(E-x)*d>0;x+=d*14)P.push([x,s.at(x)-20]);P.push([E,s.at(E)-20]);
   let n=P.length,a=P[max(0,n-3)],b=P[n-1],l=hypot(b[0]-a[0],b[1]-a[1])||1,vx=(b[0]-a[0])/l*8,vy=(b[1]-a[1])/l*8,x=b[0],yy=b[1];for(let i=0;i<120&&yy<TR.y-34;i++){vy+=.55;x+=vx;yy=min(TR.y-34,yy+vy);if(x<this.X0+66||x>this.X0+TR.L-66){x=clamp(x,this.X0+66,this.X0+TR.L-66);vx*=-.3}P.push([x,yy])}
   this.cap=s;s.life=max(s.life,200);this.path=resample(P,4);this.d=0;this.v=max(8,this.v);this.go('caught');Snd.sfx('ring',4);Snd.sfx('spring');G.shake=5;say('IT TOOK THE LINE','');return true}}
 crash(){this.y=TR.y-34;this.turn(this.f<0?PI:0);this.an=this.f<0?PI:0;this.go('down');if(this.cap&&this.cap.rail)this.cap.life=min(this.cap.life,10);G.shake=20;G.freeze=5;Snd.sfx('boom');Snd.sfx('shatter');G.ink=100;spark(this.x,TR.y-6,40,['#ffc860','#fff','#ff9a70'],6,{vy:-2});G.wave={x:this.x,y:TR.y,r:8};say('OFF THE RAILS','ITS EYE IS IN REACH')}
 update(){const a=G.hero,h=heroC(),W=G.W,C=W.cars,i=this.i;this.ox=this.x;this.oy=this.y;this.clash();this.shove();if(this.flash)this.flash--;G.dreamy=toward(G.dreamy,C.filter(c=>c.on).length/TR.n*.96,.004);for(const c of C)if(c.on){c.d=min(1,c.d+.012);if(c.go)c.u++}
  if(this.ph0===undefined)this.ph0=0;
  // he stays on the carriage until it is done
  {const lo=this.X0+14,hi=this.X0+TR.L-14;if(a.x<lo){a.x=lo;a.speed=max(0,a.speed)}if(a.x>hi&&!(this.st==='loose'&&i<TR.n-1)){a.x=hi;a.speed=min(0,a.speed)}}
  if(this.held&&this.open)return;this.t++;const t=this.t,st=this.st;
  switch(st){
  case'intro':if(t===1)this.ride([[this.x,this.y],[this.mx+520,200],[this.mx+120,250],[this.mx-210,330],[this.mx+40,380],[this.mx+200,320]],8);if(t===40){Snd.sfx('thunder');G.shake=8}this.jaw=t>40&&t<80?1:0;if(this.roll()){this.ph0=1.2;this.go('coil')}break;
  case'coil':this.coil();if(t>(i===4?30:44))this.next();break;
  case'rise':this.jaw=t<30?1:0;if(t===12){G.shake=10;Snd.sfx('boom');if(hypot(h[0]-this.x,h[1]-this.y)<120)hurt(this.x)}if(this.roll()){this.ph0=this.x>this.mx?1.2:-1.2;this.go('coil')}break;
  case'wind':if(this.path)this.roll();else{this.wt=(this.wt||0)+1;this.turn(atan2(this.pts[1][1]-this.y,this.pts[1][0]-this.x));this.jaw=1;if(this.wt===4)Snd.sfx('power');if(this.wt>(this.kind==='lunge2'?22:34-i*2)){this.wt=0;this.go('charge');this.ride(this.pts,[8.4,9,8.6,9.6,10.6][i]);Snd.sfx('boost');Snd.sfx('thunder')}}break;
  case'charge':{this.jaw=1;if(this.track())break;if(t%3===0)spark(this.x-cos(this.an)*50,this.y-sin(this.an)*50,2,['#ffc860','#ff7a3c','#fff'],2);const end=this.roll();if(hypot(h[0]-this.x,h[1]-this.y)<54){if(G.sk.run&&!G.over&&!G.super)G.sk.run=null;hurt(this.x)}if(end){if(this.kind==='lunge2'&&!this.fast){this.kind='lunge2';const k=this.kind;this.seq--;this.next();this.fast=1;this.kind=k+'x';break}this.ph0=this.x>this.mx?1.2:-1.2;this.go('coil')}}break;
  case'caught':this.jaw=1;if(t%2===0)spark(this.x,this.y+24,3,['#ffd45c','#fff'],3,{vy:-1});if(this.roll())this.crash();break;
  case'down':this.jaw=0;if(t%16===0)spark(this.x-this.f*40,this.y-40,4,['#cdbdf5','#fff'],1.4,{vy:-1.4});if(t>250)this.rise();break;
  case'tickets':{const X=this.mx+(h[0]<this.mx?190:-190);this.x+=(X-this.x)*.05;this.y+=(390+sin(t*.06)*14-this.y)*.05;this.turn(atan2(h[1]-this.y,h[0]-this.x)*.4+(h[0]<this.x?PI*.6:0));this.f=h[0]<this.x?-1:1;this.an=this.f<0?PI:0;const g0=i>2?34:44;this.jaw=t>30&&(t-36)%g0<12?1:0;if(t>=36&&(t-36)%g0===0&&t<36+g0*3){const d=atan2(h[1]-this.y,h[0]-this.x),n=i>1?4:3;for(let k=0;k<n;k++){const q=d+(k-(n-1)/2)*.27;W.ents.push({k:'orb',x:this.x+this.f*60,y:this.y+12,ox:this.x,oy:this.y,vx:cos(q)*3.7,vy:sin(q)*3.7,t:0,boss:1})}Snd.sfx('go',2)}if(t>36+g0*3)this.next()}break;
  case'beam':{const b=this.beam,X=this.mx+(this.sd||1)*230;this.x+=(X-this.x)*.06;this.y+=(390-this.y)*.06;const d=atan2(h[1]-this.y,h[0]-this.x);b.on=t>64;let e=atan2(sin(d-b.a),cos(d-b.a));b.a+=clamp(e,-1,1)*(b.on?.022+i*.002:.1);this.f=cos(b.a)<0?-1:1;this.an=this.f<0?PI:0;this.jaw=b.on?1:0;if(t===64){Snd.sfx('charge');Snd.sfx('power')}
    const o=this.weak(),dx=cos(b.a),dy=sin(b.a);let L=900;if(dy>.02)L=min(L,(TR.y-o[1])/dy);b.stop=0;for(const s of W.surfaces)if(s.rail&&!s.off&&s.age>3)for(let q=30;q<L;q+=7){const x=o[0]+dx*q,y=o[1]+dy*q;if(s.has(x)&&abs(s.at(x)-y)<9){L=q;b.stop=1;break}}b.L=L;b.o=o;
    if(b.on&&b.stop){b.b++;if(b.b===2)Snd.sfx('magic');if(b.b%3===0)spark(o[0]+dx*L,o[1]+dy*L,3,['#fff','#ffe27a','#8ff6ff'],4);if(b.b>24){this.beam=null;say('BLINDED BY ITS OWN LIGHT','');G.flash=.5;this.cap={};this.ride([[this.x,this.y],[this.x+(this.mx-this.x)*.2,this.y-40],[lerp(this.x,this.mx,.4),TR.y-34]],9);this.go('caught');break}}
    else if(b.on){if(t%3===0)spark(o[0]+dx*L,o[1]+dy*L,2,['#ff9a70','#fff'],3,{vy:-1});if(distTo([o,[o[0]+dx*L,o[1]+dy*L]],h[0],h[1])<17)hurt(this.x)}if(t>250){this.beam=null;this.next()}}break;
  case'loose':this.jaw=0;this.roll();if(i===TR.n-1){if(t===150)Snd.play('title');if(t>190){this.go('last');this.ride([[this.x,this.y],[this.mx+420,220],[this.mx+80,300],[this.mx-130,410],[this.mx-60,500]],4.4);say('IT IS SO TIRED','DRAW ITS LAST LINE')}}
    else if(a.x>carX(i+1)+60&&a.ground){C[i].go=1;this.i++;this.chp=TR.hp[this.i];this.seq=-1;W.start=[this.X0+130,TR.y];G.safe=[this.X0+130,TR.y];const q=this.hist[this.hist.length-1];this.x=this.ox=q[0];this.y=this.oy=q[1];this.go('intro');this.gift();save()}break;
  case'last':if(this.path)this.roll();else{this.y+=sin(t*.04)*.3;this.an=0;this.f=1}break;
  case'home':{const n=this.path?this.path.length*4:1;this.v=min(8,this.v+.05);this.sc=this.path?1-.9*smooth(clamp((this.d-n*.25)/(n*.75),0,1)):.1;if(t%6===0)spark(this.x,this.y,2,['#ffe27a','#fff','#ffb0d0'],1.4,{g:0});if(t%22===0)Snd.sfx('star',t/22|0);if(!this.gone&&this.roll()){this.gone=1;this.won()}}break}
  const q=this.hist[this.hist.length-1];if(hypot(q[0]-this.x,q[1]-this.y)>3){this.hist.push([this.x,this.y]);if(this.hist.length>420)this.hist.splice(0,120)}}
 won(){const r=Rec.d.em2,n0=r.length;for(const e of lastEyes)if(!r.includes(e))r.push(e);Rec.lv('train').won=1;Rec.save();G.busy=true;G.pose='win';G.flash=1;Snd.sfx('emerald');const h=heroC();for(const z of[5,6])for(let k=0;k<40;k++)spark(this.x,this.y,1,[EMC[z][0],EMC[z][2],'#fff'],6,{g:0,l:60});say(n0<7?'ALL SEVEN':'GOOD NIGHT',n0<7?'CHAOS EMERALDS':'');setTimeout(()=>{if(G.boss===this)fadeTo(()=>dreamTo('hush'))},2600)}
 // ---------- the hints ----------
 hint(){const h=heroC(),st=this.st,f=this.i<2||G.time%900<400;if(st==='wind'||st==='charge'&&!this.cap&&this.t<40){const s=this.sd,y=this.kind==='dive'?h[1]-130:h[1]-20,x=h[0]+s*150;if(G.W.surfaces.some(q=>q.rail&&!q.off))return{label:'HERE IT COMES'};return{label:'IT FOLLOWS LINES. LAY ONE IN ITS WAY',rail:1,pts:f?this.kind==='dive'?[[h[0]+s*210,y-50],[h[0]+s*20,y-40],[h[0]-s*190,y+60]]:[[x+s*150,y-34],[x+s*60,y-6],[x-s*10,y+22]]:null}}
  if(st==='beam'){const b=this.beam;if(!b||b.stop)return{label:'HOLD IT THERE'};const o=b.o||this.weak(),m=[lerp(o[0],h[0],.48),lerp(o[1],h[1],.48)];return{label:'PUT A LINE BETWEEN YOU AND THE LIGHT',rail:1,pts:f?[[m[0]-90,m[1]-10],[m[0],m[1]],[m[0]+90,m[1]-10]]:null}}
  if(st==='down'){const w=this.weak(),s=sign(w[0]-h[0])||1;return{label:'NOW. DRAW THROUGH ITS EYE',pts:spline([h,[lerp(h[0],w[0],.5),min(h[1],w[1])-50],w,[w[0]+s*70,w[1]+16]])}}
  if(st==='loose'&&this.i<TR.n-1&&this.t>40){const X=carX(this.i+1);return{label:'NEXT CAR',pts:h[0]>X-330?spline([h,[lerp(h[0],X+130,.5),560],[X+130,676]]):null}}
  if(st==='last'&&!this.path){return{label:'ONE LAST LINE, UP TO THE MOON',rail:1,pts:spline([[this.x+70,this.y+30],[this.x+160,this.y+70],[this.x+250,this.y-20],[this.x+300,this.y-130]])}}
  if(st==='tickets')return{label:'A LINE STOPS THE TICKETS TOO'};return null}
 // ---------- what it looks like ----------
 at(d){const H=this.hist;let i=H.length-1,x=this.x,y=this.y;while(i>0){const q=H[i],l=hypot(q[0]-x,q[1]-y);if(l>=d){const u=d/(l||1),X=lerp(x,q[0],u),Y=lerp(y,q[1],u);return[X,Y,atan2(y-q[1],x-q[0])]}d-=l;x=q[0];y=q[1];i--}return[x,y,0]}
 blit(g,im,x,y,a,ax,ay,s=1){g.save();g.translate(round(x),round(y));const f=cos(a)<0;g.scale((f?-1:1)*s,s);g.rotate(round((f?atan2(sin(a),-cos(a)):a)/(PI/24))*PI/24);g.drawImage(im,-ax,-ay);g.restore()}
 body(g,cx,cy){const s=this.sc;for(let k=9;k>=0;k--){const q=this.at((64+k*57)*s);this.blit(g,A.trSeg[k%3],q[0]-cx,q[1]-cy,q[2],32,28,s)}}
 behind(g,cx,cy){if(this.gone)return;if(this.ink&&this.st==='home')for(let i=0;i<this.ink.length;i++){const q=this.ink[i];g.fillStyle=i&3?'#ffd45c':'#fff';g.fillRect(round(q[0]-cx)-1,round(q[1]-cy)-1,3,3)}if(this.st!=='down')this.body(g,cx,cy)}
 draw(g,cx,cy,al){if(this.gone)return;const x=lerp(this.ox,this.x,al)-cx,y=lerp(this.oy,this.y,al)-cy+(this.st==='down'?sin(this.t*.3)*1.2:0),s=this.sc,T=G.T,tired=this.st==='down'||this.st==='last'||this.st==='home';
  if(this.st==='wind'&&this.plan){const P=this.plan;for(let i=0;i<P.length;i+=2)if(P[i][1]>430||this.kind==='dive'){g.fillStyle=(i+T>>2)%3?'#ff5a6e':'#fff';g.fillRect(round(P[i][0]-cx)-1,round(P[i][1]-cy)-1,4,4)}}
  if(this.beam&&this.beam.o){const b=this.beam,o=b.o,X=o[0]+cos(b.a)*b.L-cx,Y=o[1]+sin(b.a)*b.L-cy,ox=o[0]-cx,oy=o[1]-cy;if(!b.on)redDots(g,o[0],o[1],o[0]+cos(b.a)*b.L,o[1]+sin(b.a)*b.L,cx,cy,this.t>44?4:3);else{g.lineCap='round';g.globalCompositeOperation='lighter';for(const[c,w]of[['rgba(255,120,60,.28)',34],['rgba(255,200,110,.5)',20],['#fff6dc',8+(T&2)]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(ox,oy);g.lineTo(X,Y);g.stroke()}if(b.stop){g.strokeStyle='#8ff6ff';g.lineWidth=6;g.beginPath();g.moveTo(X,Y);g.lineTo(ox+(hash(T,1)-.5)*30,oy+(hash(T,2)-.5)*30);g.stroke()}g.drawImage(A.glow.gold,X-60,Y-60,120,120);g.globalCompositeOperation='source-over'}}
  if(this.st==='down')this.body(g,cx,cy);g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,x-120*s,y-120*s,240*s,240*s);g.globalCompositeOperation='source-over';
  const im=A.trHead[this.jaw?1:0],a=this.st==='down'?(this.f<0?PI-.14:.14):this.an,f=cos(a)<0;g.save();const sh=this.flash?sin(T*2.4)*5:0;g.translate(round(x+sh),round(y));g.scale((f?-1:1)*s,s);g.rotate(round((f?atan2(sin(a),-cos(a)):a)/(PI/24))*PI/24);g.drawImage(im,-84,-76);
  // the eye is an emerald. One on each side
  const z=f?5:6,blink=tired?.45+.1*sin(T*.05):1;g.save();g.beginPath();g.rect(8,-32+(1-blink)*26,42,40);g.clip();gem(g,z,28,-13,.92,1);g.restore();if(tired){g.fillStyle='#7a1a34';g.fillRect(14,-26+(1-blink)*20,28,4)}if(this.flash&&T&2){g.globalCompositeOperation='source-atop'}g.restore();
  if(!tired){const w=this.weak();g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.drawImage(f?A.glow.cyan:A.glow.pink,round(w[0]-cx-30),round(w[1]-cy-30),60,60);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  if(this.open)this.spot(g,cx,cy)}
 pad(g){const s=Pad.s;if(this.st==='wind'&&this.plan)padLine(g,this.plan.filter((q,i)=>i%5===0&&(q[1]>430||this.kind==='dive')),'rgba(255,90,110,.75)',3,[4,9]);if(this.beam&&this.beam.o){const b=this.beam;padLine(g,[b.o,[b.o[0]+cos(b.a)*b.L,b.o[1]+sin(b.a)*b.L]],b.on?'rgba(255,150,90,.8)':'rgba(255,90,110,.7)',b.on?max(6,26*s):2.5,b.on?null:[4,8])}
  g.strokeStyle='#ff8ac0';g.lineWidth=2.2;for(let k=9;k>=0;k--){const q=this.at((64+k*57)*this.sc),u=w2p(q[0],q[1]);if(u[0]<-40||u[0]>Pad.w+40)continue;g.save();g.translate(...u);g.rotate(q[2]);g.strokeRect(-25*s*this.sc,-14*s*this.sc,50*s*this.sc,28*s*this.sc);g.restore()}
  const u=w2p(this.x,this.y);g.save();g.translate(...u);g.scale((cos(this.an)<0?-1:1)*s*this.sc,s*this.sc);g.lineWidth=2.6/s;g.beginPath();[[-48,-30],[-22,-36],[-40,-70],[10,-34],[56,-20],[90,-4],[84,16],[30,18],[70,30],[56,40],[-10,34],[-46,28],[-48,-30]].forEach(q=>g.lineTo(...q));g.stroke();g.strokeStyle='#ffd45c';g.beginPath();g.arc(28,-15,11,0,TAU);g.stroke();g.restore();if(this.open)this.padSpot(g)}
}
SONGS.train={bpm:160,pad:1,ch:[[40,64,67,71,76],[40,64,67,71,76],[36,64,67,72,76],[38,62,66,69,74],[40,64,67,71,76],[43,62,67,71,74],[45,64,69,72,76],[47,63,66,69,75]],bass:'x.xxx.xxx.xxx.5o',arp:'0123432101234321',in:0,ld:3,mel:mel('76:3 79:3 83:2 81:4 79:4 76:3 78:3 79:2 71:8 72:3 76:3 79:2 84:4 83:4 81:3 78:3 74:2 78:8 76:3 79:3 83:2 88:4 86:4 83:3 79:3 74:2 79:8 81:3 84:3 88:2 86:4 84:4 83:3 87:3 83:2 78:8'),dr:{k:'x..xx..xx..xx.x.',s:'....x..x....x..x',h:'xxxoxxxoxxxoxxxo'}};
// ---------- the two nights around it ----------
const
 trainOn=(g,f,u,s,eyes)=>{for(let k=9;k>=0;k--){const v=u-(64+k*57)*s,a=f(v),b=f(v+6);LastTrain.prototype.blit(g,A.trSeg[k%3],a[0],a[1],atan2(b[1]-a[1],b[0]-a[0]),32,28,s)}const a=f(u),b=f(u+6),q=atan2(b[1]-a[1],b[0]-a[0]),l=cos(q)<0;g.save();g.translate(round(a[0]),round(a[1]));g.scale(l?-s:s,s);g.rotate(l?atan2(sin(q),-cos(q)):q);g.drawImage(A.trHead[0],-84,-76);g.save();g.beginPath();g.rect(8,-32+(1-eyes)*26,42,40);g.clip();gem(g,l?5:6,28,-13,.92,1);g.restore();if(eyes<1){g.fillStyle='#7a1a34';g.fillRect(14,-26+(1-eyes)*22,28,4)}g.restore();return[a,l]};
Object.assign(SCENE,{
 // the last platform. One lamp for every emerald, and it only comes if they are all lit
 platform:{d:500,song:[30,'awake'],fx:{96:'star',108:'star',120:'star',132:'star',144:'star',200:'bell',300:'thunder',398:'hop'},pad:1,end(){G.chap='tokyo';openGallery('CHALK ON THE PLATFORM',()=>cityOn('tokyo'))},draw(g,w,h){bakeTrain();const t=CIN.t,z=max(1,h/420),gy=round(h*.78),ok=five(),hx=w*.34,come=cSpan(200,330);cSky(g,w,h,'tokyo',200+t*.3,{moon:[w*.7,h*.3]});
  if(!ok&&t>190){const u=(t-190)*5;for(let i=0;i<14;i++){const x=w+40-u+i*26;g.fillStyle='#1b1244';g.fillRect(round(x),round(h*.56),24,12);g.fillStyle=i?'#ffe6a0':'#fff';for(let k=0;k<3;k++)g.fillRect(round(x+3+k*7),round(h*.56+3),4,5)}cGlow(g,'gold',w+40-u,h*.56+6,40)}
  // behind the edge of the platform, the thing itself
  if(ok&&t>200){const s=1.25*z,y=gy-46*s*.9,f=v=>[w*1.25+v*-1,y+sin(v*.012)*5],u=come*w*.72+max(0,t-392)**1.4*1.2;const[a]=trainOn(g,f,u,s,1);cGlow(g,'gold',a[0]-28*s,a[1]-14*s,90*z);cGlow(g,'gold',a[0]-90*s,a[1],150*z*come)}
  cGr(g,'neon',60,gy,w,h);g.fillStyle='#ffd45c';for(let x=6;x<w;x+=22)g.fillRect(x,gy-1,14,3);
  // the name of the station
  {const X=round(w*.12),Y=round(gy-100*z),W1=round(78*z),H=round(40*z);g.fillStyle='#0c0a2c';g.fillRect(X+8,Y+H,4,gy-Y-H);g.fillRect(X+W1-12,Y+H,4,gy-Y-H);g.fillRect(X-2,Y-2,W1+4,H+4);g.fillStyle='#f4f0ff';g.fillRect(X,Y,W1,H);g.fillStyle='#ff5fb0';g.fillRect(X,Y+H-10*z,W1,5*z);kana(g,'yu',X+W1*.24,Y+5*z,1.9*z,'#1a1038',2.6*z);kana(g,'me',X+W1*.54,Y+5*z,1.9*z,'#1a1038',2.6*z)}
  // five lamps
  for(let i=0;i<5;i++){const x=w*(.44+i*.115),y=h*.17+sin(i/4*PI)*14,on=Rec.d.em2.includes(CITY5[i])&&t>96+i*12;g.fillStyle='#2a1a4c';g.fillRect(round(x),0,2,round(y-10));if(on)cGlow(g,'gold',x,y,46*z);else{g.fillStyle='#1b1244';g.beginPath();g.arc(x,y,15*z,0,TAU);g.fill()}g.globalAlpha=on?1:.8;gem(g,i,x,y,.8*z,on);g.globalAlpha=1}
  const j=clamp((t-398)/44,0,1),X=j<=0?(t<80?lerp(-30,hx,t/80):hx):lerp(hx,w*.6,j),Y=j<=0?gy:lerp(gy,gy-92*1.25*z,j)-sin(j*PI)*60;if(!ok)cH(g,t<80?'walk':t<330?'idle':'bored',X,gy,{s:z,f:t<80?6:14});else cH(g,t<80?'walk':j>0&&j<1?'ball':j>=1?'win':'idle',X-(j>=1?(t-442)*3:0),Y,{s:z,f:j>0&&j<1?2:10});
  const b=clamp((t-466)/32,0,1);if(t<20||b>0){g.fillStyle=`rgba(6,7,15,${t<20?1-t/20:b})`;g.fillRect(0,0,w,h)}}},
 // and it turns out to have been this big all along
 hush:{d:760,song:[20,'title'],fx:{20:'magic',150:'star',200:'star',250:'star',330:'hop',470:'lamp',560:'slow'},pad:1,end(){G.chap='train';G.allWords=G.allWords.length?G.allWords:G.words.slice();openGallery('EVERYONE IS ASLEEP',null,true)},draw(g,w,h){bakeTrain();const t=CIN.t,z=max(1,h/420),gy=round(h*.79),mx=w*.7,my=h*.27;cSky(g,w,h,'lull',300+min(t,420)*.5,{moon:[mx,my,0]});
  // down from the moon, twice round, and onto the quilt
  const P=this.p&&this.w===w&&this.h===h?this.p:(this.w=w,this.h=h,this.p=resample(spline([[mx,my],[mx-w*.2,h*.12],[w*.12,h*.24],[w*.2,h*.46],[w*.62,h*.5],[w*1.15,h*.55],[w*1.35,h*.66],[w*1.2,gy-19*z],[w*.9,gy-19*z],[w*.6,gy-19*z],[w*.42,gy-19*z]]),3)),n=P.length*3,f=v=>{if(v<0)return[mx+v*.02,my];const i=min(P.length-2,v/3),a=P[floor(i)],b=P[floor(i)+1],q=i-floor(i);if(v/3>=P.length-2)return[a[0]-(v-n),a[1]];return[lerp(a[0],b[0],q),lerp(a[1],b[1],q)]};
  const u=1-(1-clamp((t-20)/420,0,1))**1.7,d=u*n,s=z*lerp(.12,.44,min(1,u*1.5)),eyes=t<430?.75:lerp(.75,.05,cSpan(430,520));g.fillStyle='#fff';
  for(let i=0;i<46;i++){const v=d-i*9,a=f(v);if(v<0)break;g.fillStyle=i&1?'#ffe27a':'#fff';g.globalAlpha=1-i/46;g.fillRect(round(a[0]+(hash(i,t>>3)-.5)*12),round(a[1]+16*s+(hash(i,t>>2)-.5)*10),2,2)}g.globalAlpha=1;
  cGr(g,'quilt',120,gy,w,h);const[e]=trainOn(g,f,d,s,eyes);if(t<430)cGlow(g,'gold',e[0],e[1],30*z);
  // little houses going dark behind the hill
  const hx=w*.24,wk=clamp((t-120)/120,0,1);cH(g,wk<1?'walk':t<430?'idle':t<500?'bored':'sleep',wk<1?lerp(-30,hx,wk):hx,gy,{s:z,f:wk<1?6:t<500?16:30});
  if(t>500)for(let i=0;i<3;i++){const q=((t-500+i*40)%120)/120;g.globalAlpha=sin(q*PI);kana(g,['ne','mu','ri'][i],hx+14*z+q*26*z,gy-40*z-q*46*z,(.6+q*.7)*z,'#dfe8ff',1.6*z);g.globalAlpha=1}
  const b=clamp((t-716)/40,0,1);if(t<30||b>0){g.fillStyle=t<30?`rgba(255,250,235,${1-t/30})`:`rgba(8,8,40,${b})`;g.fillRect(0,0,w,h)}}}});
