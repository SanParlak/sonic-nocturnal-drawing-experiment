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
// the Moon is out cold, and nothing is holding the night shut any more. It opens by itself. Going in is up to him
class DawnDoor{
 constructor(m){Object.assign(this,{m,t:0,x:610,y:632,w:216,h:372,o:0,in:0,g:0,zoom:0});say('NOTHING IN THE WAY','');Snd.sfx('magic')}
 get mid(){return[this.x,this.y-this.h*.42]}
 get open(){return this.o>.6&&!this.g}
 tick(){const t=++this.t,a=G.hero,[X,Y]=this.mid,h=heroC();this.zoom=smooth(t/110);if(t<4)gateBake(t-1);
  if(t===10)Snd.sfx('bell');if(t===64){Snd.sfx('boom');Snd.sfx('charge');G.shake=12;Snd.play('dawn')}if(t>64&&t<170)G.shake=max(G.shake,1.6);this.o=smooth((t-64)/106);if(t===170){say('GOOD MORNING','FLY INTO THE LIGHT');Snd.sfx('secret')}
  if(this.o>.1&&t%4===0){const q=Math.random();spark(X+(Math.random()-.5)*this.w*this.o,this.y-q*this.h*.9,1,['#fff6c0','#ffd45c','#fff'],1,{vx:(Math.random()-.7)*3,vy:-.6,g:-.01,l:60})}
  if(this.g){const u=++this.g;G.sk.run=null;a.x=lerp(this.from[0],X,smooth(u/40));a.y=lerp(this.from[1],Y+18,smooth(u/40));a.speed=a.vy=0;a.dir=X>this.from[0]?1:-1;this.in=clamp(u/50,0,1);
   if(u===62){Rec.lv('luna').won=1;Rec.save();G.allWords.push(...G.words);G.flash=1.8;G.move=null;loadChap('gate')}return}
  if(!this.open)return;const d=hypot(h[0]-X,(h[1]-Y)*.8);if(d<200&&!G.sk.run){a.x+=(X-h[0])/d*1.6;a.y+=(Y-h[1])/d*1.6}if(d<74){this.g=1;this.from=[a.x,a.y];Pad.pen=null;G.busy=true;G.sk.run=null;Snd.sfx('boost');Snd.sfx('magic')}}
 arch(g,x,y,w,h){const s=h-w*.62;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-s);g.ellipse(x,y-s,w/2,w*.62,0,PI,TAU);g.lineTo(x+w/2,y);g.closePath()}
 draw(g,cx,cy){const T=G.T,t=this.t,o=this.o,X=round(this.x-cx),Y=round(this.y-cy),W=this.w,H=this.h,MY=Y-H*.45,lit=(k,r,a,x=X,y=MY)=>{g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(A.glow[k],round(x-r),round(y-r),round(r*2),round(r*2));g.globalAlpha=1;g.globalCompositeOperation='source-over'};
  // first only a crack, with a day behind it
  const c=smooth(t/40);lit('gold',150+c*120+o*260,min(1,.5*c+o*.5));
  if(o>0){g.globalCompositeOperation='lighter';for(let i=0;i<18;i++){const a=i/18*TAU+T*.0022,l=(240+hash(i,4)*360)*(.3+o),z=.035+.03*hash(i,6);g.fillStyle=`rgba(255,${226+(i&1)*14},170,${(.07+.06*(i&1))*o})`;g.beginPath();g.moveTo(X,MY);g.lineTo(X+cos(a-z)*l,MY+sin(a-z)*l);g.lineTo(X+cos(a+z)*l,MY+sin(a+z)*l);g.fill()}g.globalCompositeOperation='source-over'}
  const f=clamp((t-22)/40,0,1);if(f>0){ // the frame: stone, gold, and a keystone with a small moon in it
   g.save();g.globalAlpha=f;this.arch(g,X,Y+6,W+54,H+36);g.fillStyle='#0c0a2c';g.fill();this.arch(g,X,Y+4,W+46,H+31);g.fillStyle='#4a4192';g.fill();this.arch(g,X-3,Y+4,W+36,H+27);g.fillStyle='#6f66c4';g.fill();g.save();this.arch(g,X,Y+4,W+46,H+31);g.clip();g.fillStyle='rgba(12,10,44,.55)';for(let y=Y;y>Y-H*.68;y-=34){g.fillRect(X-W/2-24,y,26,3);g.fillRect(X+W/2-2,y-16,26,3)}for(let i=1;i<9;i++){const a=PI+i/9*PI;g.save();g.translate(X,Y-H+W*.62);g.rotate(a);g.fillRect(W*.48,-1.5,60,3);g.restore()}g.restore();
   this.arch(g,X,Y+2,W+12,H+8);g.fillStyle='#ffd45c';g.fill();this.arch(g,X,Y+2,W+3,H+3);g.fillStyle='#0c0a2c';g.fill();
   g.fillStyle='#0c0a2c';g.fillRect(X-21,Y-H-35,42,42);g.fillStyle='#8f86e0';g.fillRect(X-18,Y-H-32,36,36);E(g,'#fff6dc',X,Y-H-14,11);E(g,'#8f86e0',X+5,Y-H-17,9);
   for(const[i,y,z]of[[0,4,70],[1,16,86]]){g.fillStyle='#0c0a2c';g.fillRect(X-W/2-z/2-2,Y+y-2,W+z+4,16);g.fillStyle=i?'#5a50a8':'#7a70cc';g.fillRect(X-W/2-z/2,Y+y,W+z,12);g.fillStyle='rgba(255,226,150,'+(.25+.5*o)+')';g.fillRect(X-W/2*o,Y+y,W*o,4)}g.restore();
   g.save();this.arch(g,X,Y,W,H);g.clip();
   // morning
   const sky=['#5a8fe0','#86b8f0','#b8dcf4','#ffe6c0','#ffd09a','#ffc080'];for(let i=0;i<24;i++){g.fillStyle=sky[min(5,floor(i/24*6))];g.fillRect(X-W/2,round(Y-H+i*H/24),W,ceil(H/24)+1)}const sy=Y-H*.4;lit('gold',150,1,X,sy);lit('big',90,1,X,sy);E(g,'#fffdf0',X,sy,26);
   for(let i=0;i<5;i++){const x=((i*67+T*.16)%(W+80))-W/2-40,y=Y-H*(.56+hash(i,3)*.28);for(const[a,b,r]of[[0,0,13],[14,-5,16],[30,0,12]])E(g,'rgba(255,255,255,.85)',X+x+a,y+b,r)}
   for(const[col,y,q,s]of[['#a3b6e8',.33,.035,10],['#74b0a0',.25,.05,8],['#4f9a72',.16,.07,6]]){g.fillStyle=col;for(let x=0;x<W;x+=3)g.fillRect(round(X-W/2+x),round(Y-H*y+sin(x*q+y*30)*s),3,H)}g.fillStyle='#f6e2b4';g.beginPath();g.moveTo(X-44,Y);g.lineTo(X+44,Y);g.lineTo(X+5,Y-H*.18);g.lineTo(X-5,Y-H*.18);g.fill();
   g.fillStyle=`rgba(255,250,226,${.55-.3*o+.08*sin(T*.06)})`;g.fillRect(X-W/2,Y-H,W,H);
   // two leaves, cut out of the night itself
   const sw=1-o*.86;for(const s of[-1,1]){g.save();g.translate(X+s*W/2,Y);g.transform(sw,0,0,1,0,0);g.beginPath();g.rect(s<0?0:-W/2,-H,W/2,H);g.clip();const L=s<0?0:-W/2;g.save();g.translate(-s*W/2,0);this.arch(g,0,0,W,H);g.fillStyle='#221a5c';g.fill();g.restore();g.fillStyle='#2f2678';g.fillRect(L+12,-H*.44,W/2-24,H*.38);g.fillRect(L+12,-H*.86,W/2-24,H*.36);g.fillStyle='#171048';g.fillRect(L+12,-H*.44,W/2-24,4);g.fillRect(L+12,-H*.86,W/2-24,4);for(let i=0;i<26;i++){g.fillStyle=(i+(T>>4))%6?'#aab4f4':'#fff';const z=i%7?2:3;g.fillRect(round(L+6+hash(i,s+5)*(W/2-14)),round(-10-hash(i,s+9)*(H-60)),z,z)}g.fillStyle='#ffd45c';g.fillRect(s<0?W/2-4:-W/2,-H,4,H);E(g,'#9a5a1c',s<0?W/2-17:-W/2+17,-H*.47,7);E(g,'#ffe27a',s<0?W/2-17:-W/2+17,-H*.47-1,5);g.fillStyle=`rgba(6,4,28,${o*.35})`;g.fillRect(L,-H,W/2,H);g.restore()}g.restore()}
  // the light in the crack, before it opens
  if(o<.5){const l=H*.5*c,z=max(2,round(2+5*c*(1+.3*sin(T*.3))));g.globalAlpha=1-o*2;g.fillStyle='rgba(255,214,92,.5)';g.fillRect(X-z*1.5,MY-l+20,z*3,l*1.9);g.fillStyle='#fffbe8';g.fillRect(round(X-z/2),MY-l+20,z,l*1.9);g.globalAlpha=1}}
 white(g,w,h){const q=smooth(clamp((this.g-18)/38,0,1));if(q<=0)return;g.fillStyle=`rgba(255,250,232,${q})`;g.fillRect(0,0,w,h)}
 pad(g){const s=Pad.s,q=w2p(this.x,this.y),k=clamp(this.t/50,0,1);g.save();g.globalAlpha=k;this.arch(g,q[0],q[1],this.w*s,this.h*s);g.fillStyle=`rgba(255,214,92,${.06+.3*this.o})`;g.fill();g.strokeStyle='#ffd45c';g.lineWidth=4;g.stroke();for(const e of[-1,1]){const x=q[0]+e*this.w*s*.5*this.o;g.beginPath();g.moveTo(x,q[1]);g.lineTo(x,q[1]-this.h*s*(1-.3*this.o));g.lineWidth=2.4;g.stroke()}if(this.open){const m=w2p(...this.mid);for(let i=0;i<10;i++){const a=i/10*TAU+G.T*.01,r=(34+(G.T*.5+i*7)%22)*max(.6,s*1.4);g.beginPath();g.moveTo(m[0]+cos(a)*r*.6,m[1]+sin(a)*r*.6);g.lineTo(m[0]+cos(a)*r,m[1]+sin(a)*r);g.stroke()}}g.restore()}
 hint(){if(!this.open)return{label:''};const h=heroC(),m=this.mid;return{label:'FLY INTO THE LIGHT',pts:Array.from({length:12},(_,i)=>[lerp(h[0],m[0],i/11),lerp(h[1],m[1],i/11)]),fast:1}}}
