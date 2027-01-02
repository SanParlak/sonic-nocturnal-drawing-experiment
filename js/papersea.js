'use strict';
// ---------- THE PAPER SEA: water you skip, wind you wind up, dark you draw light into, lightning you wire ----------
const skin=(k,th)=>(A.skin&&A.skin[th||(G.mode==='road'?R.c.theme:G.W.theme)]||{})[k]||A[k];
Object.assign(Build.prototype,{
 sea(len,depth=190,o={}){const n=round(len/8),s=new Surface(this.x,Array(n+1).fill(this.y+6),{water:1,join:1,...o});this.W.surfaces.push(s);(this.W.water=this.W.water||[]).push(s);return this.pit(len,depth)},
 gate(dx,h=320){const s={x:this.x+dx,y:this.y-h,w:28,h,kind:'gate'};this.W.solids.push(s);return s},
 // bulbs that must be joined by one line
 bulbs(pts,o={}){const c={nodes:pts.map(q=>[this.x+q[0],this.y+q[1]]),done:false,flash:0,...o};(this.W.circuits=this.W.circuits||[]).push(c);return c},
 rods(x0,y0,x1,y1,gate){const r={a:[this.x+x0,this.y+y0-70],b:[this.x+x1,this.y+y1-70],gate,on:false,t:0};(this.W.rods=this.W.rods||[]).push(r);return r},
 wheelAt(dx,dy,up){return this.ent('wheel',dx,dy,{up,on:0})},
 ferris(dx,dy,r,n,sp){const cx=this.x+dx,cy=this.y+dy;(this.W.ferris=this.W.ferris||[]).push({x:cx,y:cy,r,n,sp});for(let i=0;i<n;i++){const s=new Surface(cx-36,Array(10).fill(cy),{kind:'isle',orb:[cx,cy,r,sp,i/n*TAU]});this.W.surfaces.push(s)}return this},
 darkness(len,c){const d={x0:this.x,x1:this.x+len,c,k:1};(this.W.dark=this.W.dark||[]).push(d);return this}
});
const ringPts=(x,y,r,n=30)=>Array.from({length:n},(_,i)=>{const a=-PI/2+i/(n-1)*TAU*1.04;return[x+cos(a)*r,y+sin(a)*r]});
const BOATP=[[-60,10],[-34,40],[34,40],[60,10],[0,10],[0,-54],[-40,0]],CRANEP=[[-80,10],[-34,-4],[-16,-56],[6,-6],[46,-44],[72,-30],[40,0],[4,26],[-34,-4]],HORSEP=[[14,60],[34,40],[14,24],[24,-4],[8,-28],[-10,-50],[-34,-36],[-12,-24],[-20,6],[-4,30]],TENT=[[-60,40],[-44,-10],[0,-52],[44,-10],[60,40],[16,40],[0,4],[-16,40]],LIGHTP=[[-22,56],[-12,-24],[-22,-34],[0,-60],[22,-34],[12,-24],[22,56]];

Object.assign(LEVELS,{
 tide(){const b=new Build('tide',1900,1400);
  b.flat(400).lamp(-310);b.line(-210,-24,-60,-24,5);
  // the sea holds you, if you are quick
  b.demo(-190,40,'DRAW LOW AND FLAT. SKIP THE SEA',[[20,-22],[120,-46],[220,-40],[320,-20]]);
  b.curve(t=>[40+t*560,-22-abs(sin(t*PI*3.5))*44],18);b.sea(640);b.flat(190).lamp(-70);
  // circle the pinwheel
  b.demo(-120,250,'CIRCLE THE PINWHEEL',ringPts(190,-78,54),{fix:1});b.wheelAt(190,-78,420);b.line(190,-140,190,-380,8);b.flat(290).step(-270).flat(230).lamp(-150);b.plat(-150,-150,150);b.ent('jar',-75,-172);
  // gulls in a zigzag
  b.demo(-60,330,'ZIGZAG THROUGH THE GULLS',[[20,-20],[90,-96],[170,-26],[250,-96],[330,-26],[410,-90]]);for(let i=0;i<5;i++)b.ent('sheep',95+i*80,i&1?-26:-96,{n:i+1});b.flat(520).slope(260,90);
  b.ent('snail',-60,0,{r:60});b.flat(120);
  // boats: any sentence you like
  b.star(330,-330,'THE CRANE',CRANEP);b.curve(t=>[t*700,-60-sin(t*PI)*90],14);b.sea(760,230);b.plat(-660,-30,140,{mv:[0,26,.03]});b.plat(-430,-70,140,{mv:[36,20,.02]});b.plat(-200,-40,140,{mv:[0,30,.026]});b.plat(-460,-230,170);b.ent('moth',-520,-120);b.ent('moth',-280,-140);b.line(-440,-262,-320,-262,4);
  b.flat(180).lamp(-90);b.ent('boost',-20,0);b.loop(84).flat(60).slope(220,-60).flat(120);b.wall(0).flat(120);b.demo(-250,-125,'DRAW A DASH. SMASH THROUGH',[[30,-24],[320,-26]]);
  b.flat(260);b.rush(2).lamp(-60);
  // the kite field: wind to wind
  b.demo(-40,190,'WIND THEM UP, THEN LEAN',ringPts(150,-70,50),{fix:1});b.wheelAt(150,-70,400);b.line(150,-140,150,-350,7);b.flat(250);b.sea(980,240);b.plat(-900,-290,130);b.plat(-660,-120,150);b.wheelAt(-585,-190,330);b.line(-585,-250,-585,-440,6);b.plat(-400,-330,150);b.star(-585,-600,'THE BOAT',BOATP);b.ent('moth',-760,-260);b.ent('moth',-470,-260);b.ent('jar',-325,-354);b.plat(-170,-190,120);b.line(-960,-24,-60,-24,22);
  // the sea cliff: hop, bounce, strike
  b.flat(200).lamp(-90).zone(760);b.teach(-60,330,20,-230,'FLICK UP TO JUMP',[0,-110]);b.teach(330,720,20,-420,'FLICK DOWN TO BOUNCE',[0,110]);b.teach(60,720,-231,-560,'FLICK AT A BUD TO STRIKE',[90,-60]);b.lift(120,-150,150);b.lift(300,-290,130,{fall:1});b.drum(430,-40,120);b.bud(430,-470);b.bud(600,-510);b.lift(130,-430,130);b.ent('moth',380,-170);b.line(490,-110,490,-330,6);b.ent('jar',190,-456);b.flat(720).step(-560);
  b.flat(220).lamp(-130);b.ent('snail',-40,0,{r:40}).dir=1;b.demo(-120,50,'HOLD STILL TILL IT TURNS YELLOW, THEN DRAW A PLATFORM',Array.from({length:20},(_,i)=>{const t=i/19;return[90+t*430,-4-t*90+sin(t*PI)*34]}),{rail:1});b.curve(t=>[80+t*430,-30-t*88+sin(t*PI)*32],10);b.sea(520,220);b.step(-100).flat(260);b.ent('moth',-120,-80);b.ent('moth',-60,-110);
  b.slope(480,300).hill(420,70).slope(420,210);b.ent('boost',-300,-120,{hid:1});b.loop(88).flat(100).loop(88).flat(80);b.curve(t=>[t*600,-24-abs(sin(t*PI*3))*60],16);b.sea(620,200);b.flat(420);b.ent('door',-190,0,{go:'deep'});
  const W=b.done();W.start=[90,1400];return W},
 deep(){const b=new Build('deep',1900,1000);
  b.flat(420).lamp(-320);b.line(-200,-24,-60,-24,5);
  b.demo(-240,330,'TAP, TAP, TAP TO SWIM',null);b.curve(t=>[t*600,-90-sin(t*PI*2)*70],16);b.pit(620,260);b.ent('moth',-420,60);b.ent('moth',-200,20);b.ent('pillow',-26,260,{p:9});b.ent('pillow',-590,260,{p:9});b.line(-460,230,-160,230,7);b.ent('jar',-310,236);
  b.flat(260).lamp(-160);
  // one line lights the bulbs
  {const p=[[60,-60],[140,-140],[230,-70]],c=b.bulbs(p);b.demo(-160,300,'JOIN THE BULBS. ONE LINE',p,{fix:1});b.flat(400);c.gate=b.gate(-70,1100)}
  b.flat(120);b.ferris(330,40,150,6,.007);b.curve(t=>{const a=t*TAU*.95;return[330+cos(a)*90,40+sin(a)*90]},14);b.pit(660,330);b.ent('pillow',-630,330,{p:10});b.ent('pillow',-26,330,{p:10});b.ent('moth',-330,-190);b.star(-330,-330,'THE BIG TOP',TENT);
  b.flat(240).lamp(-140);
  // the lights are out
  {const p=[[250,-60],[370,-170],[500,-90],[620,-190]],c=b.bulbs(p);b.darkness(1240,c);b.demo(-80,190,'YOUR LINES GIVE LIGHT',[[30,-30],[120,-110],[230,-30]]);b.demo(260,1130,'FOUR BULBS. ONE LINE',p,{fix:1});b.flat(180);b.ent('owl',330,0);b.hill(300,60).flat(80).step(50).flat(220).slope(200,-90);b.ent('snail',-240,60,{r:60});b.ent('moth',-120,-60);b.flat(260);b.line(-900,-120,-60,-60,14);c.gate=b.gate(-50,1100)}
  b.flat(260).lamp(-190);b.flat(200);b.flat(260).lamp(-60);
  // the drop, then the shaft
  b.demo(-60,60,'DRAW DOWN. DIVE',[[110,-40],[112,60],[111,200],[112,360]]);b.line(112,40,112,400,8);b.flat(24).step(460).flat(520);b.star(-330,-250,'THE SEAHORSE',HORSEP);b.ent('owl',-90,0);b.ent('jar',-420,-60);b.lamp(-260);
  b.demo(-120,120,'SPIN A SPIRAL TO RISE',Array.from({length:44},(_,i)=>{const t=i/43,a=t*TAU*2.2;return[60+cos(a)*(10+t*48),-90+sin(a)*(10+t*48)]}));b.line(150,-60,150,-420,10);b.flat(220).step(-420).flat(220).lamp(-140);
  b.demo(-80,240,'GATHER THEM IN A CIRCLE',ringPts(210,-100,84),{fix:1});for(let i=0;i<6;i++){const a=i/6*TAU;b.ent('moth',210+cos(a)*42,-100+sin(a)*40,{r:8})}b.flat(420);b.ferris(300,30,130,5,-.009);b.ferris(640,-60,150,6,.007);b.pit(960,360);b.ent('pillow',-930,360,{p:10.4});b.ent('pillow',-480,360,{p:10.4});b.ent('pillow',-26,360,{p:10.4});b.curve(t=>[-900+t*840,-120-sin(t*PI*3)*80],24);b.ent('owl',-480,330);b.flat(220).lamp(-140);
  // the whole carnival
  {const p=Array.from({length:7},(_,i)=>[190+i*70,-70-(i&1?100:0)-sin(i/6*PI)*50]),c=b.bulbs(p,{big:1});b.darkness(1000,c);b.demo(-40,760,'LIGHT THE WHOLE CARNIVAL',p,{fix:1});b.flat(820);b.ent('snail',-360,0,{r:80});c.gate=b.gate(-40,1100)}
  b.line(20,-24,260,-24,8);b.slope(300,60).loop(88).flat(420);b.ent('door',-190,0,{go:'bean'});
  const W=b.done();W.start=[90,1000];W.swim=1;W.phys={air_gravity_strength:.1,jump_velocity:4.6,fall_cap:4.2};return W},
 storm(){const b=new Build('storm',3100,2700);
  b.flat(460).lamp(-370);b.line(-240,-24,-80,-24,5);
  b.demo(-200,60,'SKIP THE HARBOUR',[[20,-22],[120,-46],[220,-40],[320,-20]]);b.sea(560,200);b.plat(-420,-120,130,{mv:[0,30,.03]});b.plat(-210,-150,130,{mv:[0,30,.026]});b.ent('moth',-300,-60);b.curve(t=>[-520+t*480,-24-abs(sin(t*PI*3))*46],14);
  b.flat(240).lamp(-140);
  // your line is the wire
  {const c=Array.from({length:16},(_,i)=>{const t=i/15;return[110+t*240,-70+sin(t*PI)*34]});b.demo(-150,350,'JOIN THE RODS. YOUR LINE IS THE WIRE',c,{fix:1});const r=b.rods(110,0,350,0);b.flat(460);r.gate=b.gate(-50,360)}
  b.flat(160);b.demo(-60,170,'CIRCLE THE PINWHEEL',ringPts(130,-74,52),{fix:1});b.wheelAt(130,-74,520);b.line(130,-150,130,-480,10);b.flat(210).step(-400).flat(260).lamp(-190);b.ent('snail',-90,0,{r:50});
  // rails across the shaft: lightning rides them
  b.demo(-130,30,'HOLD STILL TILL IT TURNS YELLOW, THEN DRAW A PLATFORM',Array.from({length:20},(_,i)=>{const t=i/19;return[90+t*470,-6-t*130+sin(t*PI)*40]}),{rail:1});b.curve(t=>[90+t*470,-36-t*126+sin(t*PI)*38],11);b.pit(560,320);b.ent('pillow',-530,320,{p:16});b.ent('pillow',-26,320,{p:16.4});b.ent('moth',-380,120);b.ent('moth',-180,80);b.plat(-330,60,120);b.step(-140).flat(280).lamp(-170);b.star(-120,-260,'THE LAMP',LIGHTP);
  b.ent('boost',-60,0);b.loop(88).flat(60);b.rush(3).lamp(-120);
  // the tower: tier on tier
  {const p=Array.from({length:16},(_,i)=>{const t=i/15;return[60+t*250,-70-t*120+sin(t*PI)*20]});b.demo(-120,60,'JOIN THE RODS. YOUR LINE IS THE WIRE',p,{fix:1});const r=b.rods(60,0,310,-120);b.flat(200);b.plat(60,-120,130);b.flat(260);r.gate=b.gate(-40,420)}
  b.flat(80);b.plat(20,-130,140);b.plat(200,-240,140);b.ent('moth',180,-180);b.demo(-60,260,'SPIN A SPIRAL TO RISE',Array.from({length:44},(_,i)=>{const t=i/43,a=t*TAU*2.2;return[60+cos(a)*(10+t*48),-90+sin(a)*(10+t*48)]}));b.line(290,-60,290,-320,8);b.flat(380).step(-340).flat(240).lamp(-170);b.ent('snail',-60,0,{r:40});
  // the broken stair: the storm took the steps, not the footholds
  b.zone(820);b.teach(-60,790,20,-260,'FLICK UP TO JUMP',[0,-110]);b.teach(-60,790,-261,-640,'FLICK AT A BUD TO STRIKE',[90,-60]);b.lift(120,-140,120);b.lift(330,-250,120,{mv:[70,0,.022]});b.drum(620,-20,120);b.ent('ray',560,-330,{r:14});b.bud(640,-430);b.bud(730,-540);b.lift(180,-390,140,{fall:1});b.lift(400,-510,140);b.line(680,-90,680,-300,6);b.flat(780).step(-620).flat(200).lamp(-120);
  b.wheelAt(120,-74,440);b.demo(-60,150,'WIND IT UP',ringPts(120,-74,52),{fix:1});b.line(120,-150,120,-400,8);b.flat(200).step(-330).flat(220).lamp(-150);b.ent('jar',-60,-60);
  for(let i=0;i<5;i++)b.ent('sheep',95+i*80,i&1?-26:-96,{n:i+1});b.demo(-60,330,'SHATTER THE STORM',[[20,-20],[90,-96],[170,-26],[250,-96],[330,-26],[410,-90]]);b.flat(520);
  {const p=Array.from({length:20},(_,i)=>{const t=i/19;return[80+t*420,-70-sin(t*PI)*70]});b.demo(-60,480,'ONE LAST WIRE',p,{fix:1});const r=b.rods(80,0,500,0);b.flat(620);r.gate=b.gate(-50,420)}
  b.slope(260,-90).flat(420);b.ent('door',-190,0,{go:'bean'});
  const W=b.done();W.start=[90,2700];W.storm=1;return W},
 blank(){const b=new Build('blank',900,700);b.flat(900);const W=b.done();W.start=[150,700];W.arena=1;return W}
});

function splash(x,y,n=12){spark(x,y,n,G.W.theme==='storm'?['#c8e0dc','#6a8a94','#fff']:['#fff','#8fe0cc','#ffe9cf'],3.2,{vy:-2.4,g:.16});Snd.sfx('splash')}
// the sea is not a floor. Fast and flat, it throws him back up twice. After that he draws, or he goes under
const SKIM=5.4;
function landWater(a,v){if(G.super)return;if(abs(a.speed)>SKIM&&(a.hops||0)<2){a.hops=(a.hops||0)+1;G.skips=(G.skips||0)+1;a.launch(a.speed*.92,-min(5.6,max(0,v)*.55+2.6),false);G.sk.flut=false;splash(a.x,a.y,10);Snd.sfx('star',G.skips);if(G.skips>1)pop(a.x,a.y-46,'SKIP ×'+G.skips,'#fff6dc');G.score+=50*G.skips;G.ink=min(100,G.ink+8);return}
 G.skips=0;splash(a.x,a.y,16);Snd.sfx('splash');a.launch(a.speed*.5,2.2,false);a.y+=9}
function lightCircuit(c){c.done=true;c.flash=60;G.flash=.45;G.shake=9;Snd.sfx('power');G.score+=1000;if(c.gate)openSeal(c.gate);say(c.big?'THE CARNIVAL WAKES':'LET THERE BE LIGHT','');for(const q of c.nodes)spark(q[0],q[1],14,['#fff3a8','#ff7ac8','#4ff0e0'],3.4,{g:.02})}
// every finished stroke passes through here before he moves
function castSea(s){const W=G.W;let used=null;
 (G.lights=G.lights||[]).push({p:s.p.filter((_,i)=>i%3===0),t:260});if(G.lights.length>5)G.lights.shift();
 for(const e of W.ents)if(e.k==='wheel'&&(s.closed||['circle','spiral'].includes(s.kind))&&inside(s.p,e.x,e.y)){e.on=780;Snd.sfx('wind');spark(e.x,e.y,16,['#fff','#8fe0cc'],3,{g:0});used='WINDMILL'}
 for(const c of W.circuits||[])if(!c.done&&abs(c.nodes[0][0]-G.hero.x)<900){const n=c.nodes.filter((q,i)=>{const on=distTo(s.p,...q)<30;c['h'+i]=on?50:0;return on}).length;if(n===c.nodes.length){lightCircuit(c);c.wire=s.p;used='CONNECTED'}else if(n>1){pop(c.nodes[0][0],c.nodes[0][1]-34,n+' OF '+c.nodes.length,'#fff3a8');Snd.sfx('deny')}}
 for(const r of W.rods||[])if(!r.on&&!r.p&&distTo(s.p,...r.a)<36&&distTo(s.p,...r.b)<36){r.p=s.p;r.t=0;used='LIVE WIRE';Snd.sfx('charge')}
 if(used){const x=G.hero.x;W.demos=W.demos.filter(d=>!(d.fix&&x>=d.x0&&x<=d.x1));G.latch=null}
 return used}
function bolt(x,y){G.bolt={x,y,t:16,s:Math.random()*999};Snd.sfx('thunder');G.shake=13;G.flash=.5}
function updateSea(W,a,h,run){
 // ferris gondolas carry him
 for(const s of W.surfaces)if(s.orb){const[cx,cy,r,sp,ph]=s.orb,t=G.wt*sp+ph,ox=s.x0,oy=s.dy,L=s.x1-s.x0;s.x0=cx+cos(t)*r-L/2;s.x1=s.x0+L;s.dy=sin(t)*r;if(a.lane===s){a.x+=s.x0-ox;a.y+=s.dy-oy}}
 if(W.swim){const i=floor(a.x/8);let m=1e9;for(let k=max(0,i-40);k<min(W.fl.length,i+40);k++)m=min(m,W.fl[k]);if(a.y<m-2400){a.y=max(a.y,m-2440);a.vy=max(a.vy,.5);if(run)G.sk.end(true)}}
 a.wade=0;let under=null;for(const s of W.water||[])if(a.x>=s.x0&&a.x<=s.x1)under=s;
 if(under&&W.real){const y=under.at(a.x);if(!run&&a.y>y+8){if(a.ground)a.launch(a.speed*.5,-4,false);a.vy=toward(a.vy,-5.4,1.1);a.speed*=.97;if(a.y+a.vy<y+8){a.y=y;a.vy=0;a.ground=true;a.lane=under;a.speed*=.6;splash(a.x,y,14)}}}
 else if(under&&!run){const y=under.at(a.x);
  if(a.lane===under&&!G.super)landWater(a,0);
  // under the paper: a breath to draw himself out, then it puts him back on the shore
  else if(a.y>y+7){a.sunk=(a.sunk||0)+1;if(a.ground){a.ground=false;a.lane=null}a.rolling=false;a.vy=toward(a.vy,1.5,.5);a.speed*=.93;if(a.y>y+120)a.y=y+120;if(G.wt%6===0)spark(a.x,a.y-24,1,['#fff','#bff4ff'],.8,{g:-.06});if(a.sunk===1)say('DRAW YOUR WAY ACROSS','');
   if(a.sunk>75){a.sunk=0;Snd.sfx('slow');const n=min(5,G.rings);G.rings-=n;a.place(G.safe[0]-10,G.safe[1]-60);a.speed=0;a.hurt=60;G.ink=100;spark(a.x,a.y,20,INKC,3);snapCam()}}
  else a.sunk=0}
 else a.sunk=0;
 for(const e of W.ents)if(e.k==='wheel'){if(e.on)e.on--;e.a=(e.a||0)+(e.on?.5:.03);if(e.on&&abs(e.x-a.x)<700){if(G.wt%3===0)G.parts.push({x:e.x+(Math.random()-.5)*80,y:e.y-Math.random()*e.up,vx:0,vy:-5,g:0,l:20,c:'#fff',s:1,tall:1});
   if(!run&&abs(a.x-e.x)<48&&a.y<e.y+90&&a.y>e.y-e.up){if(a.ground){if(a.lane||a.y-e.y>0){a.launch(a.speed*.5,-3,false);Snd.sfx('spring')}}a.vy=toward(a.vy,-6.4,.75);a.rolling=false;G.sk.flut=false;const low=a.y>e.y-e.up+70;if(low)a.speed=clamp(a.speed,-1.1,1.1);if(abs(G.stick[0])<.15)a.speed+=(e.x-a.x)*.006-a.speed*.06}}}
 for(const c of W.circuits||[]){if(c.flash)c.flash--;c.nodes.forEach((_,i)=>{if(c['h'+i]&&!c.done)c['h'+i]--})}
 for(const d of W.dark||[])if(d.c.done)d.k=max(0,d.k-.02);
 for(const l of G.lights||[])l.t--;if(G.lights)G.lights=G.lights.filter(l=>l.t>0);
 for(const r of W.rods||[]){if(r.p&&!r.on&&++r.t===42){r.on=true;bolt(...r.a);say('LIVE WIRE','');G.score+=1000;if(r.gate)openSeal(r.gate);for(const q of r.p)if(Math.random()<.5)spark(q[0],q[1],2,['#fff','#ffe060','#8ff6ff'],3);for(const e of W.ents)if(FOES[e.k]&&!e.dead&&distTo(r.p,e.x,e.y)<60)killFoe(e)}if(r.on)r.t++}
 if(G.bolt&&--G.bolt.t<=0)G.bolt=null;
 if(W.storm&&!G.busy&&!G.fading&&G.mode==='play'){W.st=(W.st||0)+1;if(W.st===230){const f=W.surfaces.find(s=>s.rail&&!s.off&&!s.charge&&abs((s.x0+s.x1)/2-a.x)<360);W.aim=f?{f}:{x:clamp(a.x+a.speed*22+(Math.random()-.5)*90,20,W.w-20)};W.at=0;Snd.sfx('charge')}
  if(W.aim){const m=W.aim;if(m.f){m.x=(m.f.x0+m.f.x1)/2;m.y=m.f.at(m.x);if(m.f.off)W.aim=null}else{m.y=W.floorAt(m.x);if(m.y>VOID/2)m.y=W.h;for(const s of W.surfaces)if(!s.off&&s.has(m.x))m.y=min(m.y,s.at(m.x));for(const s of W.surfaces)if(s.rail&&!s.off&&s.has(m.x))m.f=s}
   if(++W.at===60){W.aim=null;W.st=0;bolt(m.x,m.y);if(m.f){m.f.charge=1;m.f.life=max(m.f.life,700);say('CHARGED','');for(const e of W.ents)if(FOES[e.k]&&!e.dead&&m.f.has(e.x)&&abs(m.f.at(e.x)-e.y)<70)killFoe(e)}else{spark(m.x,m.y,24,['#fff','#ffe060'],5,{vy:-2});if(abs(a.x-m.x)<30&&a.y>m.y-150&&a.y<m.y+40)hurt(m.x);for(const e of W.ents)if(FOES[e.k]&&!e.dead&&hypot(e.x-m.x,e.y-m.y)<56)killFoe(e)}}}
  if(a.lane&&a.lane.charge&&a.ground){a.cap=15;a.speed=toward(a.speed,(a.lane.way||a.dir)*14.5,1.1);if(G.wt%2)spark(a.x,a.y-4,2,['#fff','#ffe060'],2.4)}}}

// ---------- drawing ----------
function drawBolt(g,x0,y0,x1,y1,s,wd=3){let x=x0,y=y0;const n=max(3,ceil(hypot(x1-x0,y1-y0)/16));for(let i=1;i<=n;i++){const nx=lerp(x0,x1,i/n)+(i<n?(hash(i,s)-.5)*26:0),ny=lerp(y0,y1,i/n)+(i<n?(hash(i,s+7)-.5)*10:0),m=max(1,hypot(nx-x,ny-y)/2);for(let k=0;k<m;k++){const X=round(lerp(x,nx,k/m)),Y=round(lerp(y,ny,k/m));g.fillStyle='rgba(255,224,96,.5)';g.fillRect(X-wd,Y-1,wd*2+1,3);g.fillStyle='#fff';g.fillRect(X-1,Y,wd,2)}x=nx;y=ny}}
function dots(g,p,cx,cy,c1,c2,s=2,ph=0){for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],n=max(1,hypot(a[0]-b[0],a[1]-b[1])/3);for(let k=0;k<n;k++){g.fillStyle=(i*3+k+ph|0)%7<2?c2:c1;g.fillRect(round(lerp(a[0],b[0],k/n)-cx-s/2),round(lerp(a[1],b[1],k/n)-cy-s/2),s,s)}}}
function seaBack(g,cx,cy,w,h){const W=G.W,T=G.T,on=x=>x>cx-220&&x<cx+w+220;
 for(const f of W.ferris||[])if(on(f.x)){const X=f.x-cx,Y=f.y-cy;for(let i=0;i<f.n;i++){const a=G.wt*f.sp+i/f.n*TAU,a2=a+TAU/f.n;for(let k=8;k<f.r;k+=3){g.fillStyle=k%12<3?'#ffb0e4':'#6a48c0';g.fillRect(round(X+cos(a)*k)-1,round(Y+sin(a)*k)-1,2,2)}for(let k=0;k<1;k+=.04){const q=lerp(a,a2,k);g.fillStyle=((k*25|0)+(T>>4))%4?'#8a5ad8':'#fff3a8';g.fillRect(round(X+cos(q)*(f.r-10))-1,round(Y+sin(q)*(f.r-10))-1,3,3)}}g.fillStyle='#ff7ac8';g.fillRect(round(X)-7,round(Y)-7,14,14);g.fillStyle='#fff3a8';g.fillRect(round(X)-3,round(Y)-3,6,6)}
 for(const c of W.circuits||[])if(on(c.nodes[0][0])||on(c.nodes[c.nodes.length-1][0])){if(c.wire){dots(g,c.wire,cx,cy,'#ffd45c','#fff',2,T>>1)}c.nodes.forEach((q,i)=>{const lit=c.done||c['h'+i]>0,x=round(q[0]-cx),y=round(q[1]-cy);if(lit){g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,x-60,y-60,120,120);g.globalCompositeOperation='source-over'}g.drawImage(A.node[lit?1:0],x-17,y-17);if(!lit&&(T>>4)%3===0){g.fillStyle='#fff3a8';g.fillRect(x-1,y-22,2,3)}})}
 for(const r of W.rods||[])if(on(r.a[0])||on(r.b[0])){for(const q of[r.a,r.b]){const x=round(q[0]-cx),y=round(q[1]-cy);if(r.p){g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,x-50,y-50,100,100);g.globalCompositeOperation='source-over'}g.drawImage(A.rod[r.p?1:0],x-18,y-12)}if(r.p){dots(g,r.p,cx,cy,r.on?'#ffe060':'#8ff6ff','#fff',r.on?3:2,T);if(r.on&&r.t<70)for(let i=0;i+6<r.p.length;i+=6)drawBolt(g,r.p[i][0]-cx,r.p[i][1]-cy,r.p[i+6][0]-cx,r.p[i+6][1]-cy,(T>>2)+i,1)}}
 for(const e of W.ents)if(e.k==='wheel'&&on(e.x)){const x=round(e.x-cx),y=round(e.y-cy);if(e.on){const top=e.up;for(let i=0;i<14;i++){const u=((i/14+T*.012)%1),X=x+sin(i*2.4+u*5)*38,Y=y-u*top;g.fillStyle=`rgba(255,255,255,${.5*min(1,(1-u)*3)})`;g.fillRect(round(X),round(Y),2,18)}}g.fillStyle='#8a5a34';g.fillRect(x-2,y,4,min(120,max(0,(groundUnder(e.x,e.y)-e.y))));g.drawImage(A.wheel[floor((e.a||0)*1.6)&3],x-36,y-36);if(!e.on&&(T>>5)&1){g.fillStyle='#fff';for(let i=0;i<14;i++){const a=i/14*TAU-T*.02;g.fillRect(round(x+cos(a)*46),round(y+sin(a)*46),2,2)}}}}
function groundUnder(x,y){let f=G.W.floorAt(x);if(f>VOID/2)f=y;for(const s of G.W.surfaces)if(!s.rail&&!s.orb&&!s.off&&s.has(x)&&s.at(x)>y)f=min(f,s.at(x));return f}
function drawGate(g,s,cx,cy){const x=round(s.x-cx),y=round(s.y-cy);for(let i=0;i<3;i++){g.fillStyle='#14121e';g.fillRect(x+i*10-1,y,8,s.h);g.fillStyle=G.W.theme==='deep'?'#ff7ac8':'#e0b04a';g.fillRect(x+i*10,y,5,s.h);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+i*10+1,y,1,s.h)}for(let k=20;k<s.h;k+=64){g.fillStyle='#14121e';g.fillRect(x-4,y+k,s.w+8,9);g.fillStyle=G.W.theme==='deep'?'#4a1f78':'#50686f';g.fillRect(x-3,y+k+1,s.w+6,6)}g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,x-26,y+s.h-100,80,80);g.globalCompositeOperation='source-over';g.drawImage(A.node[0],x-3,y+s.h-78)}
let dkC=null;
function seaFront(g,cx,cy,w,h){const W=G.W,T=G.T;
 if(W.real)return citySea(g,cx,cy,w,h);
 for(const s of W.water||[]){if(s.x1<cx||s.x0>cx+w)continue;const st=W.theme==='storm',y=round(s.ys[0]-cy),x0=max(0,round(s.x0-cx)),x1=min(w,round(s.x1-cx));if(y>h+10)continue;const wv=x=>round(sin((x+cx)*.045+T*.05)*2+sin((x+cx)*.021-T*.03)*(st?4:2));
  for(let x=x0;x<x1;x+=2){const q=y+wv(x);g.fillStyle=st?'rgba(24,52,62,.72)':'rgba(24,140,150,.6)';g.fillRect(x,q,2,h-q);g.fillStyle='#fff';g.fillRect(x,q,2,2);g.fillStyle=st?'#6a8a94':'#8fe0cc';g.fillRect(x,q+2,2,3)}
  const lo=floor((cx+x0)/44)-1,hi=ceil((cx+x1)/44)+1;for(let r=0;r<6;r++){const Y=y+18+r*22;for(let i=lo;i<hi;i++){const X=i*44+(r&1)*22+sin(T*.02+r)*6-cx;g.fillStyle=st?'rgba(140,180,180,.3)':'rgba(255,240,216,.4)';for(let k=0;k<13;k++){const a=PI+k/12*PI,px=X+cos(a)*18;if(px>=x0&&px<x1)g.fillRect(round(px),round(Y+sin(a)*14),2,2)}}}}
 for(const s of W.surfaces)if(s.rail&&s.charge&&!s.off&&(T&1))for(let x=s.x0;x+22<s.x1;x+=22)drawBolt(g,x-cx,s.at(x)-cy,x+22-cx,s.at(x+22)-cy,T+x,1);
 if(W.aim&&W.aim.y!==undefined){const m=W.aim,x=round(m.x-cx),k=W.at/60;g.fillStyle=`rgba(255,224,96,${.1+k*.3})`;const r=round(26*(1-k)+4);g.fillRect(x-r,0,r*2,round(m.y-cy));g.fillStyle=T&4?'#fff':'#ffe060';g.fillRect(x-22,round(m.y-cy)-2,44,3)}
 if(G.bolt){const b=G.bolt;drawBolt(g,b.x-cx+30,-20,b.x-cx,b.y-cy,b.s+(b.t>>2),4)}
 if(W.storm)for(let i=0;i<70;i++){const u=(hash(i,5)+T*.021*(1+hash(i,8)*.5))%1,x=((hash(i,6)*w*1.4-u*60-cx*.6)%(w+40)+w+40)%(w+40);g.fillStyle='rgba(190,214,210,.45)';g.fillRect(round(x),round(u*(h+20))-10,1,8)}
 if(W.swim)for(let i=0;i<26;i++){const u=(hash(i,5)+T*.0016*(1+hash(i,8)))%1,x=((hash(i,6)*w*1.6-cx*(.6+hash(i,3)*.5)+sin(T*.03+i)*6)%(w+20)+w+20)%(w+20);g.fillStyle=i%3?'rgba(200,240,255,.5)':'rgba(255,170,226,.6)';const s=1+(i%3);g.fillRect(round(x),round(h-u*(h+10)),s,s)}
 let k=0;for(const d of W.dark||[]){const e=clamp(min(G.hero.x-d.x0+60,d.x1+60-G.hero.x)/120,0,1);k=max(k,e*d.k)}if(k>.02){dkC=dkC||mkCanvas(500,434);const q=dkC.getContext('2d');A.hole=A.hole||(()=>{const c=mkCanvas(128,128),g=c.getContext('2d'),r=g.createRadialGradient(64,64,6,64,64,64);r.addColorStop(0,'#000');r.addColorStop(.55,'rgba(0,0,0,.75)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return c})();
  q.setTransform(1/3,0,0,1/3,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,w,h);q.fillStyle=`rgba(5,4,30,${.93*k})`;q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-out';const hole=(x,y,r)=>q.drawImage(A.hole,round(x-cx-r),round(y-cy-r),r*2,r*2);const H=heroC();hole(H[0],H[1],78);
  for(const l of G.lights||[]){q.globalAlpha=min(1,l.t/90);for(let i=0;i<l.p.length;i+=2)hole(...l.p[i],74);q.globalAlpha=1}if(Pad.pen)for(let i=0;i<Pad.pen.w.length;i+=6)hole(...Pad.pen.w[i],78);
  for(const c of W.circuits||[])c.nodes.forEach(n=>hole(...n,c.done?90:22));for(const e of W.ents)if(!e.dead&&e.k==='owl')hole(e.x-8,e.y-40,34);for(const r of W.rings)if(!r.got&&abs(r.x-H[0])<500)hole(r.x,r.y,12);g.imageSmoothingEnabled=true;g.drawImage(dkC,0,0,w/3,h/3,0,0,w,h);g.imageSmoothingEnabled=false}}
function padSea(g,x0,x1){const W=G.W;
 for(const f of W.ferris||[])if(f.x>x0-200&&f.x<x1+200){const c=w2p(f.x,f.y);g.strokeStyle='rgba(223,232,255,.35)';g.lineWidth=1.5;g.beginPath();g.arc(c[0],c[1],(f.r-10)*Pad.s,0,TAU);for(let i=0;i<f.n;i++){const a=G.wt*f.sp+i/f.n*TAU;g.moveTo(...c);g.lineTo(c[0]+cos(a)*f.r*Pad.s,c[1]+sin(a)*f.r*Pad.s)}g.stroke()}
 for(const c of W.circuits||[])c.nodes.forEach((n,i)=>{if(n[0]<x0||n[0]>x1)return;const q=w2p(...n),lit=c.done||c['h'+i]>0;g.strokeStyle='#ffd45c';g.fillStyle=lit?'#ffd45c':'#111d4a';g.lineWidth=2.6;g.beginPath();g.arc(q[0],q[1],9+(lit?0:sin(G.T*.1+i)*1.5),0,TAU);g.fill();g.stroke()});
 for(const r of W.rods||[])for(const n of[r.a,r.b])if(n[0]>x0&&n[0]<x1){const q=w2p(...n),b=w2p(n[0],n[1]+70);g.strokeStyle='#ffd45c';g.lineWidth=2.4;g.beginPath();g.moveTo(...b);g.lineTo(...q);g.stroke();g.fillStyle=r.p?'#fff':'#ffd45c';g.beginPath();g.arc(q[0],q[1],7+(r.p?0:sin(G.T*.12)*1.6),0,TAU);g.fill()}
 for(const e of W.ents)if(e.k==='wheel'&&e.x>x0&&e.x<x1){const q=w2p(e.x,e.y),R0=26*Pad.s;g.strokeStyle=e.on?'#8dffcf':'#ffd45c';g.lineWidth=2.4;g.beginPath();for(let i=0;i<4;i++){const a=(e.a||0)+i*PI/2;g.moveTo(...q);g.lineTo(q[0]+cos(a)*R0,q[1]+sin(a)*R0);g.lineTo(q[0]+cos(a+.7)*R0*.7,q[1]+sin(a+.7)*R0*.7);g.lineTo(...q)}g.stroke();if(e.on){g.setLineDash([3,8]);g.lineDashOffset=G.T;g.beginPath();for(const s of[-1,1]){const t=w2p(e.x+s*44,e.y-e.up);g.moveTo(q[0]+s*44*Pad.s,q[1]);g.lineTo(...t)}g.stroke();g.setLineDash([])}}
 if(W.aim&&W.aim.y!==undefined){const a=w2p(W.aim.x,W.aim.y);g.strokeStyle=G.T&4?'#fff':'#ffd45c';g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.moveTo(a[0],0);g.lineTo(...a);g.stroke();g.setLineDash([])}}
Object.assign(ROADS,{
 wave:{len:12500,theme:'tide',song:'tide',c0:['#1fa79b','#178a90'],c1:['#fff0d8','#ff7a5c'],edge:'#fffdf4',side:'#0f5f70',fog:'#ffd9ae',wall:'#c93a3a',wallE:'#fff0d8',wave:1,title:'THE GREAT WAVE'},
 bolt:{len:9000,theme:'storm',song:'storm',c0:['#2c444a','#1c3036'],c1:['#ffe060','#a8742a'],edge:'#fff6c0',side:'#101c22',fog:'#6a7c60',wall:'#141f26',wallE:'#e0b04a',title:'RIDE THE LIGHTNING'}});

