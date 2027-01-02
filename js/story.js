'use strict';
// ---------- WHAT HAPPENED TO HIM: thoughts on the way, the first door he runs through, and the door he draws himself ----------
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
// ---------- through the door: seen once, the first time he finds one ----------
function throughDoor(e,go){if(Rec.d.through)return go();Rec.d.through=1;Rec.save();const a=G.hero,F=e.y,x0=a.x,x1=e.x+84,v=clamp(abs(a.speed),5,9),T0=max(1,ceil((e.x-x0)/v)),IN=T0+34;$('hud').hidden=true;Snd.sfx('magic');
 play({d:IN+40,tick(ev,a,t){let x=t<T0?x0+v*t:t<IN?e.x:lerp(e.x,x1,1-(1-min(1,(t-IN)/26))**2);G.hideHero=t>=T0&&t<IN;a.place(x,F);a.ox=x-(t<T0?v:t<IN?0:5);a.ground=true;a.dir=1;a.rolling=false;a.speed=t<T0?v:t<IN||t>IN+24?0:5;
   if(t===T0){Snd.sfx('boost');Snd.sfx('boom');G.shake=8;spark(e.x,F-40,26,['#fff','#ffe27a','#ffd45c'],6,{g:0})}if(t===IN){Snd.sfx('release');G.shake=5;spark(e.x+10,F-36,22,['#fff','#ffe27a','#8ff6ff'],6,{g:.05})}},
  // the light takes him, holds its breath, and lets him out on the other side
  front(g,cx,cy,w,h,ev){const t=ev.t,X=round(e.x-cx),Y=round(F-cy),k=t<T0?t/T0*.35:t<IN?.55+.45*sin((t-T0)/(IN-T0)*PI):max(0,1-(t-IN)/24)*.55,r=60+k*190;g.globalCompositeOperation='lighter';g.globalAlpha=min(1,k*1.3);g.drawImage(A.glow.big,X-r,Y-44-r,r*2,r*2);for(let i=0;i<10;i++){const q=i/10*TAU+G.T*.02,l=70+k*150*(1+(i&1)*.5);g.fillStyle=`rgba(255,236,170,${k*.28})`;g.beginPath();g.moveTo(X,Y-44);g.lineTo(X+cos(q-.07)*l,Y-44+sin(q-.07)*l);g.lineTo(X+cos(q+.07)*l,Y-44+sin(q+.07)*l);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over';
   if(t>=T0-2&&t<IN+4){const z=t<IN?1:1-(t-IN)/4;g.fillStyle='#fffbe8';g.fillRect(X-15*z,Y-80,30*z,80)}}},()=>{G.hideHero=false;G.busy=false;$('hud').hidden=false;go()})}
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
