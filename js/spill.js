'use strict';
// ---------- INKWELL, ACT TWO: the bottle is over, and what was in it is coming ----------
const FLOOD_H=430; // how high the wave stands. Above that he is safe
SONGS.ink2={...SONGS.ink,bpm:152,dr:{k:'x..xx...x..xx.x.',s:'....x.......x..x',h:'x.xxx.xxx.xxx.xx'}};
SECRETS.ink2=[[3300,'attic','THE MARGIN'],[7200,'halo','THE FULL STOP'],[11900,'stair','THE RUN-ON SENTENCE']];
Object.assign(Build.prototype,{
 // a great quill that writes as it goes: stand on the feather
 quill(len,f,o){const X=this.x,Y=this.y,m=this.mover(len,t=>{const q=f(t);return[X+q[0],Y+q[1]]},{rest:0,...o});(this.W.quills=this.W.quills||[]).push({s:m,f:t=>{const q=f(t);return[X+q[0],Y+q[1]]},len});return this}});
function bakeQuill(){if(A.quill)return;A.quill=bigArt(150,190,g=>{P(g,'#fff6dc',g=>{g.moveTo(66,176);g.lineTo(74,150);g.lineTo(82,160)});P(g,'#0a0618',g=>{g.moveTo(66,186);g.lineTo(70,164);g.lineTo(77,168)});P(g,'#8fb8d8',g=>{g.moveTo(70,158);g.bezierCurveTo(30,120,40,50,112,4);g.bezierCurveTo(134,44,120,110,82,156)});P(g,'#eaf6ff',g=>{g.moveTo(74,154);g.bezierCurveTo(42,116,48,56,110,8);g.bezierCurveTo(104,60,96,112,74,154)});g.strokeStyle='#5a86b0';g.lineWidth=2.4;g.beginPath();g.moveTo(72,164);g.quadraticCurveTo(78,80,110,8);g.stroke();g.lineWidth=1.4;for(let i=0;i<9;i++){const u=i/9;g.beginPath();g.moveTo(76+u*30,140-u*118);g.lineTo(52+u*28,112-u*104);g.moveTo(76+u*30,140-u*118);g.lineTo(104+u*16,118-u*90);g.stroke()}P(g,'#3a1a7c',g=>{g.moveTo(104,16);g.quadraticCurveTo(112,4,112,4);g.quadraticCurveTo(122,22,122,40);g.quadraticCurveTo(112,24,104,16)})},'#0c0a2c')}
LEVELS.ink2=()=>{bakeQuill();bakeInkubus();const b=new Build('ink',3300,2500),R=(a,c,d,e,n)=>b.line(a,c,d,e,n);
 b.flat(520);R(-260,-24,-60,-24,6);b.flat(300);b.lamp(-120);b.slope(420,150);b.ent('boost',-340,-130,{hid:1});b.loop(88).flat(140);b.ent('snail',-60,0,{r:50});
 // the first gap: whatever you draw, draw it now
 b.trail('wave',20,-60,660,-110,120,{soft:1});b.pit(680,300);b.ent('pillow',-630,300,{p:15});b.ent('pillow',-330,300,{p:14});b.ent('pillow',-28,300,{p:15});b.plat(-430,40,150);R(-560,270,-160,270,8);b.step(-60).flat(260).lamp(-150);b.hill(420,70);b.ent('moth',-200,-130);b.ent('moth',-120,-60);
 // a shelf to smash through, flat out
 b.flat(200);b.demo(-240,-120,'DRAW A DASH. SMASH THROUGH',[[30,-24],[330,-26]]);b.wall(0).flat(180).wall(0).flat(180);R(-300,-24,-40,-24,7);b.slope(360,140).loop(84).flat(80);
 // quills writing in the gorge
 b.flat(220).lamp(-130);b.demo(-120,40,'RIDE THE QUILLS, OR DRAW PAST THEM',null);b.quill(144,t=>[230+sin(t*.019)*130,-70+sin(t*.038)*70]);b.quill(144,t=>[640+sin(t*.017+2)*130,-130+cos(t*.034)*80]);b.trail('loops',20,-150,920,-170,190,{soft:1});b.pit(940,340);for(let i=0;i<4;i++)b.ent('pillow',-900+i*290,340,{p:16});b.ent('moth',-620,170);b.ent('moth',-300,170);R(-860,300,-120,300,11);
 b.step(-50).flat(320).lamp(-200);b.ent('owl',-60,0);b.star(-60,-320,'THE COMMA',[[-16,-30],[6,-36],[18,-18],[8,0],[-10,-4],[-18,-18],[18,-18],[16,14],[-8,40]]);
 // the door does not care that you are in a hurry
 b.demo(-100,200,'QUICK. THE DOOR WANTS ITS SIGN',null).flat(260).wall(-46,{kind:'seal',glyph:'zigzag',h:520,w:44}).flat(100);b.slope(560,250);R(-500,-230,-60,-50,10);b.ent('boost',-470,-220,{hid:1});b.loop(92).flat(30).loop(92).flat(200).lamp(-60);
 // zigzag through the letters
 for(let i=0;i<6;i++)b.ent('sheep',110+i*84,i&1?-28:-104,{n:i+1});b.demo(-60,300,'ZIGZAG THROUGH',[[20,-20],[110,-100],[190,-26],[280,-104],[360,-28],[450,-104],[540,-28]]);b.flat(620);b.step(-70).flat(180).step(-70).flat(180).step(-70).flat(220);b.ent('snail',-90,0,{r:40});b.ent('jar',-260,10);
 // the long leap: the page has been torn out
 b.curve(t=>[30+t*920,-110-sin(t*PI)*190],20);b.pit(980,340);b.plat(-840,-10,150,{mv:[0,70,.02]});b.plat(-560,-90,150,{mv:[40,40,.017]});b.plat(-290,-30,150,{mv:[0,70,.021]});b.plat(-640,-310,190);b.plat(-340,-370,190);for(let i=0;i<4;i++)b.ent('pillow',-940+i*302,340,{p:16});b.ent('jar',-250,-396);b.ent('moth',-420,-190);R(-880,300,-100,300,11);
 b.flat(300).lamp(-180);b.hill(300,50).hill(300,50);b.ent('moth',-450,-110);b.ent('moth',-150,-110);b.slope(380,150);b.ent('boost',-300,-130,{hid:1});b.loop(88).flat(100).wall(-20).flat(160);
 // the shaft: now it comes from underneath
 b.flat(240).lamp(-120);const sx=b.x,sy=b.y;b.demo(-120,420,'IT IS RISING. DRAW UPWARDS',[[60,-20],[90,-150],[130,-260],[150,-400]]);b.flat(40);b.plat(60,-150,150);b.plat(270,-290,150);b.plat(60,-430,150);b.plat(270,-570,150);b.plat(60,-710,150);b.plat(270,-850,150);b.ent('pillow',440,0,{p:15});b.ent('moth',240,-210);b.ent('moth',200,-500);b.ent('moth',240,-780);b.ent('jar',130,-456);b.ent('jar',340,-596);b.curve(t=>[250+sin(t*PI*4)*120,-90-t*840],26);b.flat(480).step(-960).flat(340).lamp(-210);
 // home straight, downhill, nothing in the way but air
 b.trail('ribbon',40,-90,900,-60,210,{soft:1});b.slope(560,180).loop(92).flat(20).slope(420,160);b.ent('boost',-380,-150,{hid:1});b.loop(96).flat(120);b.curve(t=>[30+t*560,-80-sin(t*PI)*140],16);b.pit(620,280);b.ent('pillow',-580,280,{p:15});b.ent('pillow',-28,280,{p:15});b.ent('moth',-320,80);b.flat(300).lamp(-180).slope(420,140);b.line(-380,-130,-40,-30,8);b.flat(620);b.ent('door',-190,0,{go:'blot'});
 const W=b.done();W.start=[90,2500];W.flood={x:-700,st:'wait',t:0,rise:{x0:sx,x1:sx+520,y:sy,top:sy-960},lv:sy+200};
 const s0=W.step;W.step=a=>{if(s0)s0(a);for(const m of W.movers||[]){const s=m.s,q=m.f(G.wt),ox=s.x0,oy=s.dy;s.x0=q[0]-m.len/2;s.x1=s.x0+(s.ys.length-1)*8;s.dy=q[1];if(a.lane===s){a.x+=s.x0-ox;a.y+=s.dy-oy}}tickFlood(W,a)};
 W.back=quillBack;W.front=floodFront;W.padx=floodPad;return W};
function tickFlood(W,a){const f=W.flood,S=f.rise,gap=a.x-f.x;f.t++;if(G.mode!=='play'||G.busy)return;
 if(f.st==='wait'){if(a.x>560){f.st='run';f.t=0;f.x=a.x-760;Snd.sfx('boom');Snd.sfx('ink');G.shake=14;say('IT IS COMING','RUN')}return}
 // put back to a lamp: it has to start over too
 if(gap<-240){f.x=a.x-820;f.lv=S.y+200;f.cool=70}if(f.cool)f.cool--;
 const in0=a.x>S.x0-60&&a.x<S.x1+40&&a.y<=S.y+20,high=W.floorAt(a.x)-a.y>FLOOD_H&&!in0,stuck=W.solids.some(s=>s.kind==='seal'&&!s.off&&s.x>a.x&&s.x-a.x<420);
 if(f.x<S.x0-180||a.x>S.x1+300){let v=gap>980?gap-980+6:gap>620?7.4:gap>300?5.6:3.7;if(stuck)v=min(v,gap>250?2.2:.7);if(high)v=min(v,gap>420?6:0);if(f.cool)v=min(v,1);if(a.x<=S.x1+300)v=min(v,max(0,S.x0-170-f.x));f.x+=v}
 if(f.x>S.x0-400&&a.x>S.x0-60&&a.x<S.x1+40){const d=f.lv-a.y;f.lv-=f.cool?.3:d>420?4.4:d>200?2.3:1.35;f.lv=max(f.lv,S.top+70)}
 if(f.t%70===0&&gap<900)Snd.sfx('ink');if(f.t%46===0&&gap<520){G.shake=max(G.shake,3)}
 const wet=!high&&f.x>a.x-16&&a.x<S.x0||in0&&a.y>f.lv+8;if(wet&&!a.hurt&&!G.super&&!G.sk.run){if(in0){f.lv+=170;f.cool=50;if(hurt(a.x-10)){a.launch(0,-9.5,true);a.lock=0}}else{f.x-=380;f.cool=60;if(hurt(a.x-20)){a.launch(7,-5.4,false);a.dir=1}}Snd.sfx('splash')}}
function quillBack(g,cx,cy,w,h){for(const q of G.W.quills||[]){const p=q.f(G.wt);if(p[0]<cx-300||p[0]>cx+w+300)continue;for(let i=70;i>0;i--){const u=q.f(G.wt-i*3),k=1-i/70;g.fillStyle=`rgba(58,26,124,${k})`;const z=2+round(k*4);g.fillRect(round(u[0]-cx-z/2)-20,round(u[1]-cy+34),z,z)}g.drawImage(A.quill,round(p[0]-cx-94),round(p[1]-cy-152))}}
// the wave itself, with a face that has been waiting for somebody to knock the bottle over
function floodFront(g,cx,cy,w,h){const W=G.W,f=W.flood,S=f.rise,T=G.T;if(f.st==='wait')return;const e=f.x-cx;if(e>-60){const fl=W.floorAt(f.x),top=(fl>VOID/2?G.hero.y:fl)-FLOOD_H-cy;for(const[o,c]of[[0,'#b48cff'],[5,'#7a3ff0'],[14,'#3a1a7c'],[30,'#0a0618']]){g.fillStyle=c;for(let y=max(0,round(top));y<h;y+=3){const u=clamp((y-top)/120,0,1),X=e+sin(y*.03+T*.12)*14+sin(y*.011-T*.07)*22+(1-u)**2*70-(1-sqrt(u))*210*(u<.25?1:1)*(1-u)-o;if(X>0)g.fillRect(0,y,round(X),3)}}
  for(let i=0;i<20;i++){const y=max(0,top)+((i*47+T*3)%max(60,h-max(0,top))),z=3+hash(i,2)*7;g.fillStyle=i&1?'#0a0618':'#7a3ff0';g.fillRect(round(e+12+hash(i,5)*46+sin(T*.1+i)*9),round(y),round(z),round(z))}
  if(e>40){g.save();g.translate(round(e-96),round(max(top+190,h*.3)+sin(T*.07)*8));g.scale(2.1,2.1);inkFace(g,0,0,false,40,10);g.restore()}}
 if(f.lv<S.y+190&&S.x1>cx&&S.x0<cx+w){const x0=round(S.x0-cx),x1=round(S.x1-cx);for(const[o,c]of[[0,'#b48cff'],[5,'#7a3ff0'],[14,'#3a1a7c'],[30,'#0a0618']]){g.fillStyle=c;for(let x=x0;x<x1;x+=4){const y=round(f.lv-cy+o+sin(x*.05+T*.1)*5+sin(x*.02-T*.07)*7);if(y<h&&f.lv+o<S.y+4)g.fillRect(x,y,4,min(h,S.y-cy)-y)}}g.save();g.beginPath();g.rect(0,0,w,S.y-cy);g.clip();g.translate((x0+x1)>>1,round(f.lv-cy+84));g.scale(2.1,2.1);inkFace(g,0,0,false,0,-40);g.restore()}}
function floodPad(g){const f=G.W.flood;if(f.st==='wait')return;const q=w2p(f.x,0),fl=G.W.floorAt(f.x),Y0=max(0,floor(w2p(0,(fl>VOID/2?G.hero.y:fl)-FLOOD_H)[1]));if(q[0]>0&&Y0<Pad.h){g.fillStyle='rgba(122,63,240,.42)';g.beginPath();g.moveTo(0,Y0);for(let y=Y0;y<=Pad.h;y+=14)g.lineTo(q[0]+sin(y*.05+G.T*.12)*8,y);g.lineTo(0,Pad.h);g.fill();g.strokeStyle='#b48cff';g.lineWidth=3;g.beginPath();for(let y=Y0;y<=Pad.h;y+=14)g.lineTo(q[0]+sin(y*.05+G.T*.12)*8,y);g.stroke()}
 const S=f.rise;if(f.lv<S.y+190){const a=w2p(S.x0,f.lv),b=w2p(S.x1,S.y);if(b[1]>a[1]){g.fillStyle='rgba(122,63,240,.42)';g.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);g.strokeStyle='#b48cff';g.lineWidth=3;g.beginPath();g.moveTo(...a);g.lineTo(b[0],a[1]);g.stroke()}}}
