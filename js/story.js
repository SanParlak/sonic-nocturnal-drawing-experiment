'use strict';
// ---------- WHAT HAPPENED TO HIM: thoughts on the way, a torn photograph after every zone, and the door he draws himself ----------
// short lines, in his own head, each said once per visit. He knows it is a dream: that is why the ink works
const THINK={lull:[[900,'THIS IS A DREAM','SO THE INK IS MINE'],[4700,'HOW DID I FALL ASLEEP?',''],[11200,'THE MOON WAS THERE','IT SAW WHAT HAPPENED']],
 lull2:[[1500,'GET TO THE MOON','ASK IT'],[10300,'I KNOW THAT ROAR','FROM BEFORE']],
 ink:[[1300,'EVERY BOOK IS ABOUT ME',''],[7600,'THE LAST PAGE IS TORN OUT','']],
 ink2:[[8100,'SOMETHING WANTS ME TO FORGET','']],
 tide:[[1400,'THE MOON IS CLOSER',''],[9000,'I WAS RUNNING','TOWARDS SOMETHING']],
 deep:[[1400,'IT WAS THIS QUIET','THAT NIGHT'],[7300,'THERE WAS A LIGHT','']],
 storm:[[1300,'ALMOST THERE',''],[8000,'IT CAN HEAR ME COMING','']],
 bean:[[150,'STRAIGHT UP','TO THE ONLY WITNESS']]};
function thinkTick(){const L=THINK[G.chap],W=G.W,a=G.hero;if(!L||G.boss||G.tally||G.busy||sayT||Pad.pen||G.sk.run||G.slow>.05)return;W.thought=W.thought||0;const t=L[W.thought];if(!t)return;
 if(G.time<40||a.x<t[0]||W.thAt&&G.time-W.thAt<240)return;
 // started from a lamp further on: only the newest thought is worth having
 while(L[W.thought+1]&&a.x>=L[W.thought+1][0])W.thought++;const q=L[W.thought++];W.thAt=G.time;say(q[1],q[2])}
// ---------- the photographs ----------
const MEMORY={bell:['ONE NIGHT','HE COULD NOT SLEEP. HE WENT FOR A RUN'],blot:['THEN A LIGHT','SOMETHING FELL FROM BESIDE THE MOON'],deep:['HE RAN TOWARDS IT','HE ALWAYS DOES'],bean:['IT WAS A DOOR','AND IT WAS OPEN']};
const MW=200,MH=132;
function bakeMemory(id){A.mem=A.mem||{};if(A.mem[id])return A.mem[id];const k={bell:0,blot:1,deep:2,bean:3}[id],c=mkCanvas(MW,MH),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const sky=[['#101438','#1c2358','#343a80','#5a58a0'],['#101438','#1c2358','#343a80','#7a68a8'],['#0c1030','#1a2050','#3c3a7c','#c08890'],['#0a0c28','#151a44','#2c2c68','#6a5a90']][k];
 for(let y=0;y<MH;y+=2)for(let x=0;x<MW;x+=2){const u=y/MH*3.4+((x+y)/2&1?.25:-.1);g.fillStyle=sky[clamp(floor(u),0,3)];g.fillRect(x,y,2,2)}
 for(let i=0;i<60;i++){g.fillStyle=i%6?'#8a94d0':'#fff6dc';g.fillRect(hash(i,71)*MW|0,hash(i,72)*78|0,i%9?1:2,i%9?1:2)}
 const moon=(x,y,r)=>{E(g,'#c8c0dc',x+1,y+1,r);E(g,'#fff2cc',x,y,r);E(g,'#ead6b0',x-r*.35,y-r*.2,r*.2);E(g,'#ead6b0',x+r*.3,y+r*.35,r*.26);E(g,'#ead6b0',x+r*.1,y-r*.5,r*.14)};
 const hill=(y,a,f,c,p=0)=>{g.fillStyle=c;for(let x=0;x<MW;x++){const Y=round(y+sin(x*f+p)*a);g.fillRect(x,Y,1,MH-Y)}};
 const glow=(x,y,r)=>{g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,x-r,y-r,r*2,r*2);g.globalCompositeOperation='source-over'};
 const him=(f,x,y,s=1,d=1)=>{g.save();g.translate(x,y);g.scale(d*s,s);g.drawImage(f,-31,-52);g.restore()};
 const pole=(x,y,l)=>{g.fillStyle='#0a0c24';g.fillRect(x,y-l,2,l);g.fillRect(x-7,y-l+4,16,2)};
 if(k===0){moon(150,34,19);hill(84,6,.03,'#232860');hill(98,3,.05,'#171b46',2);for(let i=0;i<4;i++)pole(18+i*54,106,52);g.strokeStyle='#0a0c24';g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.moveTo(19+i*54,58);g.quadraticCurveTo(46+i*54,68,73+i*54,58);g.stroke()}g.fillStyle='#2b2f5e';g.fillRect(0,106,MW,MH);g.fillStyle='#8c90c0';for(let x=6;x<MW;x+=34)g.fillRect(x,118,18,2);him(A.H.run[2],76,114)}
 if(k===1){moon(146,30,19);hill(92,5,.03,'#232860');hill(106,3,.05,'#12163c',2);g.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const q=i/46;g.fillStyle=`rgba(255,${200+q*50|0},${120+q*120|0},${q*.8})`;const z=1+q*4|0;g.fillRect(round(lerp(132,62,q)),round(lerp(26,80,q)),z,z)}g.globalCompositeOperation='source-over';glow(64,82,34);E(g,'#fff',64,82,4);him(A.H.lookUp[3],158,120,1,-1)}
 if(k===2){hill(70,14,.018,'#2c2c68',1);glow(150,58,70);glow(150,58,34);hill(92,9,.022,'#161a44',.6);E(g,'#fff8dc',150,62,5,7);hill(112,4,.04,'#0a0c26',1);for(let i=0;i<26;i++){g.fillStyle='#0a0c26';const x=i*8;g.fillRect(x,106+(hash(i,5)*6|0),1,10)}him(A.H.run[8],58,118)}
 if(k===3){glow(132,70,86);hill(112,3,.03,'#0c0e2a');glow(132,70,44);P(g,'#fffbe8',g=>{g.moveTo(112,114);g.lineTo(112,58);g.arc(132,58,20,PI,0);g.lineTo(152,114)});g.strokeStyle='#ffd45c';g.lineWidth=3;g.stroke();P(g,'#c88a4c',g=>{g.moveTo(152,114);g.lineTo(152,56);g.lineTo(170,46);g.lineTo(170,122)});E(g,'#ffe27a',166,86,2);g.fillStyle='rgba(255,240,190,.28)';for(let y=114;y<MH;y++)g.fillRect(112-(y-114)*3,y,40+(y-114)*3,1);him(A.H.idle[0],72,121)}
 // printed a long time ago, and torn in the middle of the night
 const o=mkCanvas(MW+16,MH+30),q=o.getContext('2d');q.fillStyle='#fff6dc';q.fillRect(0,0,MW+16,MH+30);q.drawImage(c,8,8);q.globalCompositeOperation='destination-out';for(let x=0;x<MW+16;x+=3){const d=3+hash(x,k+9)*7+(k&1?x*.05:(MW-x)*.05);q.fillRect(x,MH+30-d,3,d)}for(let y=0;y<MH+30;y+=3)q.fillRect(MW+16-hash(y,k+4)*4,y,5,3);q.globalCompositeOperation='source-over';return A.mem[id]=o}
function remember(id,go){const a=G.hero,X=a.x,Y=a.y,gr=a.ground,im=bakeMemory(id),M=MEMORY[id];$('hud').hidden=true;
 play({d:250,tick(e,a,t){a.place(X,Y);a.ground=gr||!G.W.fly;if(t===8)Snd.sfx('magic');if(t===40)Snd.sfx('lamp');if(t===64)say(M[0],M[1]);if(t===232)Snd.sfx('tear')},
  front(g,cx,cy,w,h,e){const t=e.t,k=smooth(clamp(t/26,0,1))*(1-clamp((t-234)/16,0,1)),s=min(w*.84/im.width,h*.6/im.height),dv=clamp((t-20)/60,0,1),y=h*.42+(1-smooth(clamp(t/40,0,1)))*h*.7-clamp((t-234)/16,0,1)**2*h;g.fillStyle=`rgba(6,7,30,${.84*k})`;g.fillRect(0,0,w,h);
   g.save();g.translate(round(w/2),round(y));g.rotate(-.05+sin(t*.03)*.012);g.imageSmoothingEnabled=false;g.scale(s,s);g.drawImage(im,-im.width/2,-im.height/2);if(dv<1){g.fillStyle=`rgba(250,240,214,${1-dv})`;g.fillRect(-MW/2,-im.height/2+8,MW,MH)}g.restore();
   // which of the four this is
   for(let i=0;i<4;i++){const on=i<=Object.keys(MEMORY).indexOf(id);g.fillStyle=on?'#ffd45c':'rgba(255,255,255,.25)';g.globalAlpha=k;g.fillRect(round(w/2-34+i*18),round(h*.06),12,9);g.globalAlpha=1}}},()=>{$('hud').hidden=false;go()})}
// ---------- the way out ----------
// whatever he draws on the sleeping moon is the door, exactly as he drew it
class WayOut{
 constructor(m){this.m=m;this.st='frame';this.t=0;this.p=null;this.o=0;say('NOTHING IN THE WAY','DRAW THE DOOR')}
 get guide(){const x=this.m.x,y=this.m.y+10;return[[x-52,y+92],[x-52,y-34],[x-40,y-70],[x,y-88],[x+40,y-70],[x+52,y-34],[x+52,y+92],[x-52,y+92]]}
 take(s){if(this.t<20)return;if(this.st==='frame'){const q=s.p,w=s.w,h=s.h;if(w<44||h<80){Snd.sfx('deny');say('BIGGER','HE HAS TO FIT THROUGH IT');return}
   const p=resample(q,5).map(v=>v.slice());
   // a door stands on something: a line that stops short is closed along the ground
   const b=Math.max(...p.map(v=>v[1])),e0=p[0],e1=p[p.length-1];if(hypot(e0[0]-e1[0],e0[1]-e1[1])>30){p.push([e1[0],b]);p.push([e0[0],b])}
   this.p=p;this.x0=Math.min(...p.map(v=>v[0]));this.x1=Math.max(...p.map(v=>v[0]));this.y0=Math.min(...p.map(v=>v[1]));this.y1=b;{const w1=max(1,this.x1-this.x0),h1=max(1,b-this.y0),n=max(1,ceil(p.length/40));Rec.d.door=p.filter((_,i)=>i%n===0).map(v=>[+((v[0]-this.x0)/w1).toFixed(2),+((v[1]-this.y0)/h1).toFixed(2)]);Rec.save()}this.st='knob';this.t=0;Snd.sfx('lamp');Snd.sfx('boom');G.shake=8;for(const v of p)if(hash(round(v[0]),round(v[1]))>.6)spark(v[0],v[1],1,['#fff','#ffe27a'],2,{g:0});say('NOW THE HANDLE','')}
  else if(this.st==='knob')this.turn(s.p[s.p.length-1])}
 tap(){const l=G.lastPen;if(this.st==='knob'&&this.t>20)this.turn(l&&l.w.length?l.w[l.w.length-1]:[this.x1-16,(this.y0+this.y1)/2])}
 turn(q){this.k=[clamp(q[0],this.x0+10,this.x1-10),clamp(q[1],this.y0+14,this.y1-14)];this.hinge=this.k[0]>(this.x0+this.x1)/2?0:1;this.st='open';this.t=0;Snd.sfx('bell');Snd.sfx('star',4)}
 tick(){const t=++this.t,a=G.hero;if(this.st!=='open')return;G.sk.run=null;G.busy=true;if(t===24){Snd.sfx('charge');Snd.sfx('tear');Snd.play('dawn');say('GOOD MORNING','')}this.o=smooth((t-24)/80);if(t>24)G.shake=max(G.shake,1.5*(1-this.o));
  if(t<4)gateBake(t-1);const X=(this.x0+this.x1)/2,Y=(this.y0+this.y1)/2+18;if(t>90&&t<215){const k=smooth((t-90)/110);if(t===91){this.from=[a.x,a.y];Snd.sfx('boost')}a.x=lerp(this.from[0],X,k);a.y=lerp(this.from[1],Y,k)-sin(k*PI)*50;a.dir=X>this.from[0]?1:-1;a.speed=0;a.vy=0;this.in=clamp((t-170)/44,0,1)}
  if(t===190)Snd.sfx('magic');if(t===262){const m=this.m;Rec.lv('luna').won=1;Rec.save();m.dr.st='done';G.allWords.push(...G.words);G.flash=1.6;loadChap('gate')}}
 path(g,cx,cy){g.beginPath();this.p.forEach((v,i)=>i?g.lineTo(v[0]-cx,v[1]-cy):g.moveTo(v[0]-cx,v[1]-cy));g.closePath()}
 draw(g,cx,cy,w,h){if(!this.p)return;const T=G.T,o=this.o,hx=(this.hinge?this.x1:this.x0)-cx,mx=(this.x0+this.x1)/2-cx,my=(this.y0+this.y1)/2-cy;
  if(o>0){ // morning, on the other side
   g.globalCompositeOperation='lighter';const r=(150+sin(T*.07)*10)*(.4+o*1.5);g.drawImage(A.glow.gold,mx-r,my-r,r*2,r*2);for(let i=0;i<14;i++){const q=i/14*TAU+T*.002,l=(120+hash(i,4)*190)*o;g.fillStyle=`rgba(255,236,180,${.1+.06*(i&1)})`;g.beginPath();g.moveTo(mx,my);g.lineTo(mx+cos(q-.06)*l*1.6,my+sin(q-.06)*l*1.6);g.lineTo(mx+cos(q+.06)*l*1.6,my+sin(q+.06)*l*1.6);g.fill()}g.globalCompositeOperation='source-over';
   g.save();this.path(g,cx,cy);g.clip();const x0=this.x0-cx,W1=this.x1-this.x0,y0=this.y0-cy,H1=this.y1-this.y0;for(let x=x0-4;x<x0+W1+4;x+=64)g.drawImage(A.sky.dawn,0,0,64,360,x,y0-4,64,H1+8);const sy=y0+H1*.55;g.drawImage(A.glow.gold,mx-60,sy-60,120,120);E(g,'#fffdf0',mx,sy,13);for(const[c,y,f]of[['#8a86c8',.66,.05],['#5f9a7c',.76,.04],['#3f7a5c',.88,.06]]){g.fillStyle=c;for(let x=0;x<W1+8;x+=2){const Y=y0+H1*y+sin(x*f+y*20)*5;g.fillRect(round(x0-4+x),round(Y),2,H1)}}g.restore()}
  // the leaf: his own shape, swinging on whichever side has no handle
  const sw=1-o*.82;g.save();g.translate(hx,0);g.transform(sw,(this.hinge?1:-1)*o*.16,0,1,0,0);g.translate(-hx,0);this.path(g,cx,cy);g.fillStyle=o>0?'#b87840':'rgba(184,120,64,.9)';g.fill();g.save();g.clip();g.fillStyle='#9a5c34';for(let x=this.x0;x<this.x1;x+=17)g.fillRect(round(x-cx),round(this.y0-cy),2,this.y1-this.y0);g.fillStyle='rgba(255,220,160,.28)';for(let x=this.x0+4;x<this.x1;x+=17)g.fillRect(round(x-cx),round(this.y0-cy),3,this.y1-this.y0);g.restore();g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#6a3a2c';g.stroke();g.lineWidth=3;g.strokeStyle='#ffd45c';g.stroke();
  if(this.k){E(g,'#6a3a2c',this.k[0]-cx,this.k[1]-cy,8);E(g,'#ffe27a',this.k[0]-cx,this.k[1]-cy,6);E(g,'#fff',this.k[0]-cx-2,this.k[1]-cy-2,2)}g.restore();
  this.path(g,cx,cy);g.lineWidth=5;g.strokeStyle='#fff6dc';g.stroke()}
 white(g,w,h){const q=clamp((this.t-205)/50,0,1);if(this.st!=='open'&&this.st!=='done'||q<=0)return;g.fillStyle=`rgba(255,248,226,${q})`;g.fillRect(0,0,w,h)}
 pad(g){if(!this.p)return;g.strokeStyle='#ffd45c';g.fillStyle='rgba(255,212,92,.16)';g.lineWidth=5;g.lineJoin='round';g.beginPath();this.p.forEach(v=>g.lineTo(...w2p(v[0],v[1])));g.closePath();g.fill();g.stroke();if(this.k){const q=w2p(...this.k);g.fillStyle='#ffe27a';g.beginPath();g.arc(q[0],q[1],6,0,TAU);g.fill()}}
 hint(){if(this.st==='frame')return{label:'DRAW A DOOR. ANY DOOR',pts:spline(this.guide),fast:1};if(this.st==='knob'){const x=this.x1-16,y=(this.y0+this.y1)/2;return{label:'TAP WHERE THE HANDLE GOES',pts:tsin(20,t=>[x+cos(t*TAU)*9,y+sin(t*TAU)*9])}}return{label:''}}}
