'use strict';
// ---------- CLIMBING: three short strokes, things to climb on, and one second chance ----------
Object.assign(MOVES,{jump:'MOONHOP',bounce:'COMET BOUNCE',strike:'STARSTRIKE'});
Object.assign(FOES,{});
const HOOKS=e=>FOES[e.k]||e.k==='pillow'||e.k==='boss'||e.k==='bud';
// Short straight strokes are verbs, wherever on the paper they are flicked.
function readFlick(s,quick){if(s.L>175||!['rise','stomp','dash','free','arc'].includes(s.kind)||s.L>1.18*hypot(s.dx,s.dy)||!(s.near||quick))return null;const up=-s.dy,ax=abs(s.dx);
 if(s.kind==='stomp')return'bounce';if(s.kind==='rise')return'jump';if(up>-ax*.45){const t=aimAt(s.dx,s.dy);if(t){s.aim=t;return'strike'}}return null}
function aimAt(dx,dy){const h=heroC(),an=atan2(dy,dx);let best=null,bd=1e9;for(const e of[...G.W.ents,...(G.boss?G.boss.targets():[])]){if(e.dead||e.cd>0||!HOOKS(e))continue;const X=e.x-h[0],Y=e.y-h[1],d=hypot(X,Y);if(d>340||d<14)continue;const q=atan2(Y,X)-an,off=abs(atan2(sin(q),cos(q)));if(off>.62)continue;const sc=d*(1+off*1.6);if(sc<bd){bd=sc;best=e}}return best}
Object.assign(Sketch.prototype,{
 flick(s){const a=this.a,h=heroC(),k=s.flick,swim=G.W.swim?.55:1;
  if(k==='jump'){if(!a.ground&&!a.grace&&!G.W.swim&&!G.super&&!G.over){if(this.hop){Snd.sfx('deny');pop(a.x,a.y-44,'LAND OR STRIKE FIRST','#c3ceff');G.ink=min(100,G.ink+10);return}this.hop=1}this.run=null;this.drop=false;const v=clamp(6.4+s.L/36,7.4,10.4)*swim;a.launch(a.speed*.9+G.stick[0]*.6,-v,true);this.flut=false;Snd.sfx('jump');Snd.sfx('go',2);spark(a.x,a.y,12,INKC,2.6,{vy:1.4})}
  else if(k==='strike'){const e=s.aim;this.run=null;this.drop=false;this.go('homing',[h,[e.x,e.y-(e.k==='pillow'?14:0)]],{max:17});if(this.run)this.run.target=e}
  else{this.run=null;if(a.ground&&a.lane&&a.lane.trap){breakTrap(a.lane);a.leave();this.drop=true}else if(a.ground){a.vy=0;this.impact(a)}else{this.drop=true;a.rolling=true;a.speed=0;a.vy=12;Snd.sfx('go',0)}}
  this.note(k,MOVES[k])},
 // hit something from above and come back up higher each time
 impact(a){this.drop=false;this.hop=0;const sk=a.lane&&a.lane.drum,n=this.bn=min(3,(this.bn||0)+1),v=(sk?13.8:[8.8,10.2,11.6][n-1])*(G.W.swim?.55:1);Snd.sfx('boom');if(sk){Snd.sfx('spring');a.lane.sq=16;G.ink=min(100,G.ink+30)}G.shake=max(G.shake,7+n*2);spark(a.x,a.y,18+n*5,['#fff','#ffe27a','#8ff6ff'],4+n,{vy:-1.5});G.wave={x:a.x,y:a.y,r:4};
  for(const e of G.W.ents)if(FOES[e.k]&&!e.dead&&hypot(e.x-a.x,e.y-a.y)<100)killFoe(e);if(G.boss&&G.boss.onStomp)G.boss.onStomp(a);a.launch(G.stick[0]*3.4,-v,true);this.flut=false;if(n>1)pop(a.x,a.y-40,'BOUNCE ×'+n,'#ffe27a')}
});
Object.assign(Build.prototype,{
 lift(dx,dy,len,o={}){return this.plat(dx,dy,len,{bare:1,...o})},
 drum(dx,dy,len=112){return this.lift(dx,dy,len,{drum:1,fn:t=>-sin(t*PI)*6})},
 bud(dx,dy){return this.ent('bud',dx,dy)},
 post(dx,dy){this.W.lamps.push({x:this.x+dx,y:this.y+dy,on:false});return this},
 teach(dx0,dx1,dy0,dy1,label,f){this.W.demos.unshift({x0:this.x+dx0,x1:this.x+dx1,y0:this.y+dy1,y1:this.y+dy0,label,flick:f,pts:null});return this},
 zone(len){(this.W.climbs=this.W.climbs||[]).push([this.x,this.x+len]);return this}
});
const flickPts=(f)=>{const h=heroC();return Array.from({length:12},(_,i)=>[h[0]+f[0]*i/11,h[1]+f[1]*i/11])};
function updateClimb(W,a,h,run){
 for(const s of W.surfaces){if(s.sq)s.sq--;if(!s.fall)continue;if(s.off&&s.fall){if(++s.ft>190){s.off=false;s.ft=0;s.dy=0;s.fv=0}continue}if(a.lane===s||s.ft)s.ft=(s.ft||0)+1;if(s.ft>52){s.fv=(s.fv||0)+.16;s.dy+=s.fv;if(a.lane===s)a.y+=s.fv;if(s.dy>150){s.off=true;if(a.lane===s)a.leave()}}else if(s.ft===1)Snd.sfx('scratch')}
 for(const e of W.ents)if(e.k==='bud'){if(e.cd>0)e.cd--;if(abs(e.x-a.x)>700)continue;e.y=e.hy+sin(G.wt*.04+e.hx)*4;if(!e.cd&&run&&hypot(h[0]-e.x,h[1]-e.y)<30){const d=run.target===e?a.dir:sign(a.speed||a.dir);G.sk.run=null;G.sk.hop=0;a.launch(d*2.4,W.swim?-5:-8.6,true);G.sk.flut=false;e.cd=100;G.ink=min(100,G.ink+22);G.hit++;G.hitT=80;Snd.sfx('spring');Snd.sfx('star',G.hit);G.score+=100;spark(e.x,e.y,18,['#fff','#ff9ac0','#ffe27a'],3.6)}}
 // miss a jump and time gives you one moment to draw your way out
 const z=W.tower||(W.climbs||[]).some(c=>a.x>c[0]&&a.x<c[1])||W.rooms&&G.gap>(W.swim?700:1250),c=W.fall=W.fall||{y:a.y,used:0};if(run&&run.target)G.sk.hop=0;if(a.ground){G.sk.hop=0;c.y=a.y;c.used=0;if(!G.sk.drop)G.sk.bn=0}else if(z&&!c.used&&!run&&!G.sk.drop&&a.vy>4&&a.y>c.y+120&&(groundUnder(a.x,a.y+4)-a.y>120)){c.used=1;G.sk.hop=0;G.chance=100;G.ink=100;G.sk.flut=false;say('SECOND CHANCE','DRAW');Snd.sfx('slow');for(let i=0;i<14;i++)spark(a.x,a.y-18,1,['#ffd45c','#fff'],3,{g:0})}}

// ---------- THE BEANSTALK ----------
SKYBASE.bean='#4f9a6a';MATOF.bean='leaf';
const BC2=C({pat:['#2f9a58','#3fae5a','#258a58'],hi:['#6fd06a','#8ade6a','#54bc6c'],ln:'#0f5a48',rim:'#d8f57a',top:'#f2ffa8',soil:'#8a4a34',soild:'#6a3430',dark:'#143c3c',mid:'#1c5a4c',fl:'#ff8ab0'});
MAT.leaf=(x,y,d)=>{if(d<1)return BC2.top;if(d<4)return BC2.rim;const R=17,row=floor(y/9);let c=BC2.ln;for(let k=2;k>=0;k--){const r0=row+k,ox=(r0&1)*R,cx=round((x-ox)/(R*2))*R*2+ox,cy=r0*9-8,u=(x-cx)/R,v=(y-cy)/22;if(v>=0&&v<1&&abs(u)<sqrt(1-v)*(.55+v*.7)){const p=floor(hash(cx,r0)*3);c=abs(u)<.07?BC2.ln:abs(u)>sqrt(1-v)*(.55+v*.7)-.12?BC2.ln:u<0?BC2.hi[p]:BC2.pat[p];if(hash(cx,r0+9)>.93&&v>.3&&v<.6&&abs(u)<.3)c=BC2.fl;break}}
 const t=(d-50)/190;if(t>0&&bayer(x,y)<t)c=mix32(c,BC2.mid,.6);if(d>140&&bayer(x+1,y+2)<(d-140)/200)c=BC2.dark;return c};
LOOK.leaf={dark:BC2.dark,fuzz:5,f1:BC2.rim,f0:BC2.top,rim:BC2.rim,l0:BC2.pat[0],l1:BC2.top,seam:BC2.ln,tas:1,deco:'bean'};
SKY.bean=['#3a9ad0','#5cb8d8','#8ad4d4','#bce8c8','#e8f4b8','#fff0b0','#ffdca0','#ffc49a'];
function bakeBean(){A.sky.bean=skyCanvas(SKY.bean);A.moon.bean=moonSprite(78,['#fffff4','#fff6c8','#ffe08a','#ffb868']);A.eyeCol.bean=['#ffffff','#ffd090','#2f9a58','#0f5a48'].map(u32);
 A.layers.bean=[[cloudLayer(640,190,5,['#ffffff','#fff8e4','#ffe8d0','#f8d8d0'],52),.05,.42],[cloudLayer(720,170,9,['#f4fff0','#d4f4d8','#a8e0c8','#84ccc0'],60),.16,.62],[seaScene(860,240,2,['#4aa870','#5cba78','#d8f57a','#ff8ab0'],'bean'),.34,.74]];
 const stem=(g,h)=>{g.strokeStyle='#258a58';g.lineWidth=2.4;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-3,-h*.5,0,-h);g.stroke();P(g,'#6fd06a',g=>g.ellipse(6,-h*.4,7,2.6,-.5,0,TAU))},fl=(c,k)=>pixelate(34,50,g=>{g.translate(17,50);stem(g,32);for(let i=0;i<6;i++)E(g,c,cos(i*TAU/6)*6.4,-36+sin(i*TAU/6)*6.4,4.4);E(g,k,0,-36,4)}),
 sp=pixelate(30,26,g=>{g.translate(15,26);stem(g,12);P(g,'#8ade6a',g=>{g.moveTo(0,-10);g.quadraticCurveTo(-13,-22,-13,-10);g.quadraticCurveTo(-6,-7,0,-10);g.quadraticCurveTo(13,-23,13,-11);g.quadraticCurveTo(6,-7,0,-10)})});
 A.deco.bean=[fl('#ff8ab0','#ffe27a'),sp,fl('#ffffff','#ffb030'),sp,fl('#b48cff','#fff0a0')];A.skin.bean={sheep:A.skin.tide.sheep};
 A.bud=[0,1,2].map(k=>pixelate(48,48,g=>{g.translate(24,24);const r=k===2?7:11+k;for(let i=0;i<8;i++){const a=i/8*TAU+k*.2;E(g,i&1?'#ff6a9c':'#ffa0c4',cos(a)*r,sin(a)*r,k===2?3:5.6)}E(g,'#c8285a',0,0,k===2?6:9);E(g,'#ffe27a',0,0,k===2?3:6.2);E(g,'#fff',-1.6,-1.6,2)}))}
function climbArt(s){const w=(s.ys.length-1)*8,m=min(...s.ys);if(s.drum){s.ay=m-6;return s.art=pixelate(w+8,64,g=>{g.translate(w/2+4,0);P(g,'#fff0d8',g=>g.roundRect(-9,20,18,40,5));P(g,'#e8c8a0',g=>g.rect(3,24,6,34));P(g,'#f04a5a',g=>{g.moveTo(-w/2,24);g.bezierCurveTo(-w/2,0,w/2,0,w/2,24);g.quadraticCurveTo(0,32,-w/2,24)});P(g,'#ff8a8a',g=>g.ellipse(-w*.14,10,w*.24,3,-.1,0,TAU));for(const[x,y,r]of[[-w*.3,18,5],[0,15,7],[w*.28,18,5]])P(g,'#fff',g=>g.ellipse(x,y,r,r*.6,0,0,TAU))},{outline:'#5c1238'})}
 s.ay=m-7;return s.art=pixelate(w+6,34,g=>{g.translate(3,0);P(g,'#54bc6c',g=>{g.moveTo(0,8);g.quadraticCurveTo(w*.5,1,w,8);g.quadraticCurveTo(w*.6,34,w*.12,22);g.closePath()});P(g,'#c8f07a',g=>{g.moveTo(0,8);g.quadraticCurveTo(w*.5,1,w,8);g.quadraticCurveTo(w*.5,8,0,12)});g.strokeStyle='#1c7a50';g.lineWidth=1.6;g.beginPath();g.moveTo(4,11);g.quadraticCurveTo(w*.5,14,w-4,9);for(let i=1;i<5;i++){g.moveTo(w*i/5,12);g.lineTo(w*i/5-8,22)}g.stroke()},{outline:'#0f4a40'})}
const stalkX=y=>600+sin(y*.0052)*170;
function drawStalk(g,cx,cy,w,h){const y0=floor(cy/3)*3-3,F=G.W.start[1];for(const[ph,c1,c2,c3]of[[PI,'#1c7a50','#2a9458','#145a48'],[0,'#2f9a58','#7ad46a','#146048']])for(let y=y0;y<min(cy+h,F+8);y+=3){const x=round(stalkX(y)+sin(y*.017+ph)*24-cx),r=round(13+(F-y<300?(300-F+y)*.05:0)),Y=round(y-cy);if(x<-60||x>w+60)continue;g.fillStyle=c3;g.fillRect(x-r-1,Y,r*2+2,3);g.fillStyle=c1;g.fillRect(x-r+1,Y,r*2-3,3);g.fillStyle=c2;g.fillRect(x-r+3,Y,(y%24)<9?7:4,3)}
 A.fronds=A.fronds||[1,-1].map(d=>pixelate(120,70,g=>{g.translate(60,46);g.scale(d,1);P(g,'#2f9a58',g=>{g.moveTo(-54,4);g.bezierCurveTo(-20,-46,30,-44,56,-14);g.bezierCurveTo(30,14,-14,20,-54,4)});P(g,'#5cc46a',g=>{g.moveTo(-54,4);g.bezierCurveTo(-20,-46,30,-44,56,-14);g.quadraticCurveTo(4,-14,-54,4)});g.strokeStyle='#d8f57a';g.lineWidth=1.6;g.beginPath();g.moveTo(-54,4);g.quadraticCurveTo(4,-14,54,-14);g.stroke()},{outline:'#0f4a40'}));
 for(let i=floor(cy/230)-1;i*230<cy+h+80;i++){const y=i*230+60;if(y>F-120||y<460)continue;const d=i&1?0:1,x=stalkX(y)+(d?-66:66);g.drawImage(A.fronds[d],round(x-60-cx),round(y-46+sin(G.T*.02+i)*3-cy))}}
Object.assign(LEVELS,{bean(){const b=new Build('bean',4500,4300),R=(x0,y0,x1,y1,n)=>b.line(x0,y0,x1,y1,n);
 // jump: ledges just out of a normal hop
 b.zone(1200);b.teach(0,1200,30,-640,'FLICK UP TO JUMP',[0,-110]);
 b.lift(330,-150,190);b.lift(610,-300,190);b.lift(330,-450,190);b.plat(60,-600,210);b.post(110,-600);R(420,-190,420,-250,3);R(700,-340,700,-400,3);R(420,-490,300,-590,4);b.ent('moth',700,-180);
 // bounce: mushrooms only care how hard you land
 b.teach(0,1200,-590,-1290,'FLICK DOWN TO BOUNCE',[0,110]);b.drum(330,-610,120);R(390,-690,390,-930,7);b.lift(480,-900,170);b.drum(740,-900,120);R(800,-980,800,-1200,6);b.plat(880,-1230,230);b.post(1000,-1230);b.ent('ray',620,-1060,{r:30});b.ent('snail',560,-900,{r:40});
 // strike: buds reach out for you
 b.teach(0,1200,-1220,-1790,'FLICK AT A BUD TO STRIKE',[-90,-62]);for(const q of[[820,-1340],[620,-1450],[400,-1530],[250,-1660]])b.bud(...q);b.lift(500,-1300,120,{fall:1});b.plat(330,-1800,230);b.post(400,-1800);b.ent('jar',520,-1824);
 // leaves that give way, leaves that wander
 b.teach(0,1200,-1790,-2560,'KEEP CLIMBING',[80,-90]);b.lift(660,-1920,130,{fall:1});b.lift(890,-2050,130,{fall:1});b.lift(1010,-2190,150);b.lift(690,-2320,130,{mv:[110,0,.022]});b.lift(330,-2450,130,{mv:[110,0,.019],ph:2});b.plat(60,-2590,210);b.post(120,-2590);b.drum(1020,-1900,110);R(1080,-1980,1080,-2150,5);b.ent('moth',780,-2160);b.ent('moth',480,-2380);R(740,-2370,440,-2500,6);
 // foes are footholds too
 b.teach(0,1200,-2580,-3300,'EVERYTHING IS A FOOTHOLD',[100,-70]);b.ent('ray',330,-2680,{r:10});b.ent('ray',520,-2770,{r:10});b.ent('ray',710,-2860,{r:10});b.lift(480,-2640,110,{fall:1});b.lift(850,-2910,190);b.drum(1060,-2910,112);b.ent('owl',900,-2910);b.lift(800,-3250,160);R(1110,-2990,1000,-3220,6);
 // all of it at once
 b.teach(0,1200,-3240,-3800,'ALL THE WAY UP',[-90,-90]);b.bud(700,-3350);b.bud(520,-3440);b.lift(290,-3440,140,{fall:1});b.drum(90,-3430,120);R(150,-3500,150,-3700,6);b.lift(300,-3620,130,{mv:[60,0,.02]});b.lift(190,-3760,120,{fall:1});b.ent('ray',470,-3700,{r:16});
 b.star(960,-3560,'THE GOOSE',[[-50,10],[-60,-20],[-40,-34],[-28,-6],[10,-14],[50,-30],[40,10],[0,28],[-30,22]]);b.ent('big',1110,-3420);
 {const x0=360,n=60,s=new Surface(x0,Array(n+1).fill(b.y-3860),{kind:'isle',cloud:1});b.W.surfaces.push(s)}b.post(440,-3860);R(520,-3890,720,-3890,6);b.ent('door',790,-3860,{go:'luna'});
 b.flat(1200);const W=b.done();W.start=[110,4300];W.tower=1;return W}});
Object.assign(SONGS,{bean:{bpm:128,pad:1,ch:[[38,62,66,69,73],[43,62,67,71,74],[40,64,67,71,74],[45,64,69,73,76],[38,62,66,69,73],[35,62,66,69,74],[43,62,67,71,74],[45,64,67,71,76]],bass:'x..x..5.x..o.x..',arp:'0.2.1.3.2.4.3.1.',at:'triangle',in:0,mel:mel('74:2 76:2 78:4 81:4 85:4 83:6 81:2 79:8 76:2 78:2 79:4 83:4 86:4 85:6 81:2 76:8 78:4 81:4 86:6 85:2 83:4 78:4 74:8 79:3 78:3 76:2 74:4 71:4 76:12 -:4'),dr:{k:'x.....x.x...x...',s:'....x.......x...',h:'x.xxx.xxx.xxx.xo'}}});
