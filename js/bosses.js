'use strict';
// ---------- THE ALARMIST: an alarm clock that must be wound backwards ----------
class Alarmist{
 constructor(){this.name='THE ALARMIST';this.max=8;this.reset()}
 reset(){Object.assign(this,{hp:this.hp?min(this.max,this.hp+2):this.max,x:560,y:300,ox:560,oy:300,t:0,st:'intro',waves:[],hand:0,spin:0,flash:0,k:'boss',r:38});G.lockCam=[410,560]}
 targets(){return this.st==='dead'?[]:[this]}
 get fast(){return this.hp<=4}
 dmg(n,why){if(this.st==='dead'||this.flash>0)return;this.hp-=n;this.flash=34;Snd.sfx('hit');Snd.sfx('bell');G.shake=9;G.freeze=6;G.score+=400*n;spark(this.x,this.y,22,['#ffc83d','#f2314f','#fff'],5);if(why)pop(this.x,this.y-52,why,'#ffe27a',20);if(this.hp<=0){this.st='dead';this.t=0;this.waves=[];Snd.play(null);say('THE CLOCK FORGETS THE TIME','')}}
 onStroke(s,raw){if(['dead','intro','dizzy'].includes(this.st)||this.flash)return;let w=0,p=s.p;if(Math.min(...p.map(q=>hypot(q[0]-this.x,q[1]-this.y)))>170)return;for(let i=1;i<p.length;i++){let d=atan2(p[i][1]-this.y,p[i][0]-this.x)-atan2(p[i-1][1]-this.y,p[i-1][0]-this.x);while(d>PI)d-=TAU;while(d<-PI)d+=TAU;w+=d}
  const laps=floor(abs(w)/TAU+.22);if(laps>0){const back=w<0;this.spin=back?-1:1;this.spinT=50;const n=min(4,laps)*(this.st==='stuck'?2:1);if(back)this.dmg(n,laps>1?laps+' TURNS BACK':'TURNED BACK');else{this.dmg(max(1,floor(n/2)),'WRONG WAY')}if(this.st!=='dead'){this.t=0;this.st='dizzy'}return back?'REWIND':'FAST FORWARD'}}
 update(){const a=G.hero,h=heroC();this.ox=this.x;this.oy=this.y;this.t++;if(this.flash)this.flash--;if(this.spinT){this.spinT--;this.hand+=this.spin*.5}else this.hand+=this.st==='ring'?.35:.03;const fy=700,sp=this.fast?1.45:1;
  switch(this.st){
  case'intro':this.y=lerp(this.y,470,.04);if(this.t===50){Snd.sfx('bell');G.shake=6}if(this.t>120){this.st='float';this.t=0}break;
  case'float':this.x+=(clamp(h[0]+sin(this.t*.03)*180,110,710)-this.x)*.018*sp;this.y+=(500+sin(this.t*.05)*26-this.y)*.05;if(this.t>150/sp){this.st=(this.n=(this.n||0)+1)%2?'aim':'ring';this.t=0}break;
  case'aim':this.x+=(h[0]-this.x)*.06*sp;this.y+=(450-this.y)*.08;if(this.t>56/sp){this.st='slam';this.t=0;this.vy=0}break;
  case'slam':this.vy=(this.vy||0)+.9;this.y+=this.vy;if(this.y>=fy-42){this.y=fy-42;this.st='stuck';this.t=0;Snd.sfx('boom');G.shake=14;this.wave();spark(this.x,fy,24,['#ff9d55','#fff'],5,{vy:-2})}break;
  case'stuck':if(this.t>170/sp){this.st='float';this.t=0}break;
  case'ring':this.y+=(560-this.y)*.05;if(this.t%8===0&&this.t<60)Snd.sfx('bell');if(this.t===60||this.t===(this.fast?100:60)){this.wave(1);if(this.fast)G.W.ents.push({k:'moth',x:this.x,y:this.y-60,hx:this.x,hy:470,ox:this.x,oy:this.y,t:0,r:60})}if(this.t>130){this.st='float';this.t=0}break;
  case'dizzy':this.y+=(560+sin(this.t*.2)*10-this.y)*.08;if(this.t>80){this.st='float';this.t=0}break;
  case'dead':this.y+=.4;if(this.t%7===0){spark(this.x+Math.random()*70-35,this.y+Math.random()*70-35,14,['#ffc83d','#fff','#f2314f'],4);Snd.sfx('pop',this.t/14|0)}if(this.t===120){G.flash=1;Snd.sfx('boom');this.gone=1;bossDone('bell')}break}
  for(const w of this.waves){w.x+=w.v;w.l--;if(abs(w.x-a.x)<13&&a.y>fy-26)hurt(w.x)}this.waves=this.waves.filter(w=>w.l>0&&w.x>0&&w.x<820);
  if(this.st!=='dead'&&this.st!=='intro'){const d=hypot(h[0]-this.x,h[1]-this.y);if(d<54){if(G.sk.run||(a.rolling&&this.st!=='ring')||G.over){if(!this.flash){this.dmg(1);if(G.sk.run&&G.sk.run.kind!=='zigzag'){G.sk.run=null}a.launch(sign(h[0]-this.x||1)*4,-5.4,true);G.sk.flut=false}}else if(!this.flash)hurt(this.x)}}}
 wave(hi){for(const d of[-1,1])this.waves.push({x:this.x+d*20,v:d*(this.fast?4.6:3.6),l:200})}
 draw(g,cx,cy,al){if(this.gone)return;const x=lerp(this.ox,this.x,al)-cx,y=lerp(this.oy,this.y,al)-cy,sh=this.st==='ring'||this.st==='aim'?sin(G.T*1.7)*2:0;g.save();g.translate(round(x+sh),round(y));if(this.st==='slam')g.rotate(0);if(this.st==='dizzy')g.rotate(sin(this.t*.2)*.2);
  g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,-88,-88,176,176);g.globalCompositeOperation='source-over';const kx=this.x>G.hero.x?48:-48;g.save();g.translate(kx,4);if(kx<0)g.scale(-1,1);g.drawImage(A.key,-15,-14);g.restore();
  g.drawImage(A.clock[this.st==='ring'?(G.T>>1)&1:0],-48,-52);
  const L=(a,l,w,c)=>{for(let i=2;i<l;i+=1.5){g.fillStyle=c;g.fillRect(round(cos(a)*i-w/2),round(sin(a)*i-w/2),w,w)}};
  g.fillStyle='#0c0a2c';if(this.st==='dizzy'||this.flash){for(const s of[-9,9])for(let i=-3;i<=3;i++){g.fillRect(s+i,-5+i,2,2);g.fillRect(s+i,-5-i,2,2)}}else{const m=this.st==='stuck'?0:1;for(const s of[-1,1]){g.fillRect(s*9-3,-9,6,10);if(m)for(let i=0;i<9;i++)g.fillRect(s*(5+i)-1,-9-(i>>1),2,3);g.fillStyle='#fff';g.fillRect(s*9-1,-6,2,3);g.fillStyle='#0c0a2c'}}
  g.fillStyle='#7a1230';g.fillRect(-8,9,16,this.st==='ring'?8:3);L(this.hand-PI/2,17,2,'#f2314f');L(this.hand/6,12,3,'#3a1840');
  if(this.flash&&this.flash&2){g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.drawImage(A.clock[0],-48,-52)}g.restore();
  for(const w of this.waves){const wx=round(w.x-cx),wy=round(700-cy);for(let i=0;i<4;i++){g.fillStyle=['#ffd98a','#ff9d55','#f2314f','#8c1d4c'][i];const hh=22-i*5+((G.T>>2)&1)*3;g.fillRect(wx-3-i*3*sign(w.v),wy-hh,4,hh)}}
  if(this.st==='aim'){g.fillStyle='rgba(255,217,138,.35)';g.fillRect(round(x)-34,0,68,2000)}}
 hint(){if(['dead','intro','dizzy'].includes(this.st))return null;const r=66,x=this.x,y=this.y;return{label:this.st==='stuck'?'NOW. WIND HIM BACK':'CIRCLE HIM, ANTICLOCKWISE',pts:Array.from({length:40},(_,i)=>{const a=-PI/2-i/39*TAU*1.1;return[x+cos(a)*r,y+sin(a)*r]})}}
}
// ---------- INKUBUS: it eats what you draw, then it draws you ----------
const GLYPH={infinity:t=>[sin(t*TAU)*70,sin(t*TAU*2)*32],circle:t=>[cos(t*TAU-PI/2)*52,sin(t*TAU-PI/2)*52],spiral:t=>[cos(t*TAU*2.2)*(6+t*52),sin(t*TAU*2.2)*(6+t*52)],zigzag:t=>{const k=t*4,i=min(3,floor(k)),f=k-i,Y=[36,-36,36,-36,36];return[-72+k*36,lerp(Y[i],Y[i+1],f)]}};
class Inkubus{
 constructor(){this.name='INKUBUS';this.max=9;this.hp=9;this.k='boss';this.reset()}
 reset(){Object.assign(this,{x:600,y:300,ox:600,oy:300,t:0,st:'intro',flash:0,eyes:[],sig:null,shade:null});G.lockCam=[450,540];this.phase=this.hp>6?1:this.hp>3?2:3}
 targets(){return[]}
 dmg(n,why){this.hp-=n;this.flash=40;G.freeze=7;G.shake=12;Snd.sfx('hit');Snd.sfx('boom');G.score+=600;spark(this.x,this.y,30,['#ff5a8c','#fff','#7a3ff0'],6);if(why)pop(this.x,this.y-70,why,'#ff9ac0',20);this.eyes=[];this.sig=null;const p=this.hp>6?1:this.hp>3?2:3;if(p!==this.phase){this.phase=p;this.st='shift';say(p===2?'IT STARTS TO WRITE':'IT LEARNED YOUR HANDWRITING','')}else this.st='reel';this.t=0;if(this.hp<=0){this.hp=0;this.st='flee';say('IT RUNS','')}}
 onStroke(s){
  if(this.st==='eyes'){const n=this.eyes.filter(e=>{if(distTo(s.p,e.x,e.y)<30){e.hit=1;spark(e.x,e.y,10,['#fff','#ff5a8c'],3);return true}return false}).length;if(n===this.eyes.length){this.dmg(1,'BLINDED');return'ONE LINE'}this.eyes.forEach(e=>e.hit=0);if(n>1)pop(this.x,this.y-80,n+' OF '+this.eyes.length,'#ff9ac0')}
  if(this.st==='sigil'&&this.t>40){if(s.kind===this.sig){this.dmg(1,'ANSWERED');return'ANSWERED'}if(s.kind!=='tap'&&['infinity','circle','spiral','zigzag'].includes(s.kind)){Snd.sfx('deny');pop(this.x,this.y-80,'NOT THAT','#ff9ac0')}}
  if(this.shade&&this.shade.on&&s.closed&&inside(s.p,this.shade.x,this.shade.y)){spark(this.shade.x,this.shade.y,26,['#ff5a8c','#fff'],5);this.shade=null;this.dmg(1,'ERASED');return'ERASED'}}
 volley(n,sp=2.2){const h=heroC();for(let i=0;i<n;i++){const a=atan2(h[1]-this.y,h[0]-this.x)+(i-(n-1)/2)*.3;G.W.ents.push({k:'orb',x:this.x,y:this.y+10,ox:this.x,oy:this.y,vx:cos(a)*sp,vy:sin(a)*sp,t:0})}Snd.sfx('ink')}
 update(){this.ox=this.x;this.oy=this.y;this.t++;if(this.flash)this.flash--;const h=heroC(),t=this.t,T=G.wt;
  const hov=(bx,by)=>{this.x+=(bx+sin(T*.021)*120-this.x)*.03;this.y+=(by+sin(T*.034)*26-this.y)*.05};
  switch(this.st){
  case'intro':hov(520,410);if(t===30)Snd.sfx('ink');if(t>110)this.next();break;
  case'reel':hov(450,410);if(t>50)this.next();break;
  case'shift':hov(450,410);if(t%10===0)spark(this.x,this.y,8,['#0a0618','#7a3ff0'],5);if(t>120)this.next();break;
  case'throw':hov(h[0]>450?300:560,410);if(t===30||t===70||(this.phase>1&&t===110))this.volley(this.phase+1);if(t>150){this.st=this.phase===1?'eyes':this.phase===2?'sigil':'copy';this.t=0;if(this.st==='eyes'){const n=3+(9-this.hp),c=[this.x,this.y];this.eyes=Array.from({length:n},(_,i)=>{const a=-PI*.95+i/(n-1)*PI*.9,r=74+(i%2)*26;return{x:clamp(c[0]+cos(a)*r*1.3,60,840),y:clamp(c[1]+sin(a)*r,330,640)}});this.hold=c;Snd.sfx('star',0)}
    if(this.st==='sigil'){const k=['zigzag','spiral','infinity','circle'];this.sig=k[(this.si=(this.si??(Math.random()*4|0))+1)%4];Snd.sfx('magic')}
    if(this.st==='copy'){const L=G.lastStrokes&&G.lastStrokes.length?G.lastStrokes[(this.ci=(this.ci||0)+1)%G.lastStrokes.length]:[[200,660],[350,540],[500,660]];this.shade={p:resample(L.map(q=>[clamp(q[0],30,870),min(q[1],684)]),4),i:0,x:L[0][0],y:L[0][1],on:false,d:1,n:0};say('THAT IS YOUR LINE','')}}break;
  case'eyes':this.x+=(this.hold[0]-this.x)*.1;this.y+=(this.hold[1]-this.y)*.1;if(t>430){this.eyes=[];this.volley(5);this.next()}break;
  case'sigil':hov(450,410);if(t>380){this.sig=null;this.volley(7,2.8);G.shake=8;this.next()}break;
  case'copy':hov(h[0]>450?250:600,400);{const s=this.shade;if(!s){this.next();break}if(t>54){s.on=true;const sp=1.5;for(let k=0;k<sp;k++){s.i+=s.d;if(s.i>=s.p.length-1||s.i<=0){s.d*=-1;s.n++;s.i=clamp(s.i,0,s.p.length-1)}}const q=s.p[floor(s.i)];s.x=q[0];s.y=q[1];if(hypot(h[0]-s.x,h[1]-s.y)<24)hurt(s.x)}if(t%130===100)this.volley(2);if(t>620){this.shade=null;this.next()}}break;
  case'flee':this.x+=4;this.y-=.6;if(t===50){bossDone('blot')}break}
  if(['throw','eyes','sigil'].includes(this.st)&&hypot(h[0]-this.x,h[1]-this.y)<52){if(G.sk.run){G.sk.run.v*=.5;G.sk.run=null;G.hero.launch(sign(h[0]-this.x||1)*5,-4,true);pop(this.x,this.y-60,'IT DRINKS THE BLOW','#b48cff')}else hurt(this.x)}}
 next(){this.st='throw';this.t=0}
 draw(g,cx,cy,al){const x=round(lerp(this.ox,this.x,al)-cx),y=round(lerp(this.oy,this.y,al)-cy);g.globalCompositeOperation='lighter';g.drawImage(A.glow.ink,x-120,y-120,240,240);g.globalCompositeOperation='source-over';
  const im=drawInk(G.T+this.t*.2,{hot:this.flash>0||this.st==='shift'});g.drawImage(im,x-105,y-84);inkFace(g,x,y,this.st==='reel'||this.flash>0,G.hero.x-this.x,G.hero.y-this.y);
  for(const e of this.eyes){const ex=round(e.x-cx),ey=round(e.y-cy);g.globalCompositeOperation='lighter';g.drawImage(A.glow.pink,ex-30,ey-30,60,60);g.globalCompositeOperation='source-over';const o=min(1,this.t/14);inkEye(g,ex,ey,11,o,G.hero.x-e.x,G.hero.y-e.y)}
  if(this.sig){const f=GLYPH[this.sig],n=60,k=min(1,this.t/40);for(let i=0;i<n*k;i++){const q=f(i/n);g.fillStyle=i%3?'#ff5a8c':'#fff';g.fillRect(round(this.x-cx+q[0])-2,round(this.y-cy-6+q[1])-2,4,4)}g.fillStyle='#ff5a8c';const w=140*(1-this.t/380);g.fillRect(x-70,y+84,w,3)}
  const s=this.shade;if(s){for(let i=0;i<s.p.length;i+=3){g.fillStyle=(i+G.T>>2)%3?'#a82a78':'#ff9ac0';g.fillRect(round(s.p[i][0]-cx)-1,round(s.p[i][1]-cy)-1,3,3)}if(s.on){const X=round(s.x-cx),Y=round(s.y-cy);g.globalCompositeOperation='lighter';g.drawImage(A.glow.pink,X-40,Y-40,80,80);g.globalCompositeOperation='source-over';g.drawImage(A.shade[(G.T>>2)&7],X-31,Y-34)}}}
 hint(){if(this.st==='eyes')return{label:'EVERY EYE. ONE LINE',pts:this.eyes.map(e=>[e.x,e.y]),dots:this.eyes};if(this.st==='sigil')return{label:'ANSWER IT IN ITS OWN HAND',pts:Array.from({length:60},(_,i)=>{const q=GLYPH[this.sig](i/59);return[this.x+q[0],this.y-6+q[1]]}),fast:1};
  if(this.shade)return this.shade.on?{label:'CIRCLE YOUR SHADOW',pts:Array.from({length:34},(_,i)=>{const a=i/33*TAU*1.05;return[this.shade.x+cos(a)*46,this.shade.y+sin(a)*46]})}:{label:'IT IS COPYING YOU',pts:null};return this.st==='throw'?{label:'DODGE',pts:null}:null}
}
function inkEye(g,x,y,r,o,dx,dy){const l=hypot(dx,dy)||1;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i/(r*r)+j*j/(r*r*.55*max(.02,o))>1)continue;const u=i-dx/l*r*.35,v=j-dy/l*r*.2,d=hypot(u,v);g.fillStyle=d<r*.22?'#0a0416':d<r*.5?'#ff3c78':'#fff0f6';g.fillRect(x+i,y+j,1,1)}}
function inkFace(g,x,y,hurt,dx,dy){for(const s of[-1,1]){if(hurt){g.fillStyle='#ff5a8c';for(let i=-6;i<=6;i++){g.fillRect(x+s*17+i,y-20+i,2,2);g.fillRect(x+s*17+i,y-20-i,2,2)}}else inkEye(g,x+s*17,y-20,9,1,dx,dy)}g.fillStyle='#ff9ac0';for(let i=-14;i<=14;i++){const yy=y+8+round(sin(i*.22+PI/2)*5);g.fillRect(x+i,yy,1,1);if(i%5===0){g.fillStyle='#fff';g.fillRect(x+i,yy+1,2,3);g.fillStyle='#ff9ac0'}}}
