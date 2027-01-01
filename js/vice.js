'use strict';
// ---------- VICE COAST: the sun is going down and every sign is coming on ----------
// From here on it is half and half: feet for the street, chalk for the sky. The rings are no longer the road, they are what you find when you leave it.
P2ON.push('vice');MATOF.vice='city';SKYBASE.vice='#f08a9a';
Object.assign(TRAIL,{
 // a wading bird
 flamingo:[[0,0],[.18,-.02],[.34,-.12],[.3,-.3],[.42,-.42],[.62,-.4],[.7,-.54],[.58,-.72],[.56,-.9],[.68,-1],[.82,-.92],[.84,-.72],[.8,-.4],[.86,-.12],[1,0]],
 // a palm in one line
 palm:[[0,0],[.3,0],[.42,-.3],[.46,-.66],[.3,-.86],[.14,-.72],[.24,-.92],[.48,-.72],[.5,-1],[.66,-.96],[.52,-.7],[.76,-.86],[.88,-.64],[.6,-.62],[.6,-.3],[.72,0],[1,0]]});
Object.assign(Build.prototype,{
 hoop(r){const x=this.x+40;this.loop(r);return this.put('hoop',x-this.x,{x0:x,l:240,p:this.W.loops[this.W.loops.length-1].p.filter((q,i)=>i%6===0).map(q=>q.map(round))})},
 // something that floats, slides or swings and takes you with it
 ride(k,dx,dy,len,mv,o={}){return this.lift(dx,dy,len,{kind:'city',skin:k,mv,...o})}});
LEVELS.vice=()=>{const b=new Build('vice',2900,2500),W=b.W,R=(x0,y0,x1,y1,n)=>b.line(x0,y0,x1,y1,n),Z=z=>b.put('zone',0,{z}),B=o=>({bare:1,...o}),
  water=(l,o={})=>{(W.seas=W.seas||[]).push([b.x,b.x+l,b.y+66]);return b.hole(l,0,{at:62,sea:1,...o})};
 // ---- the strip ----
 Z('drive');b.put('deco',0,{l:1500});b.put('lampx',250);b.car(420,{c:0});R(300,-70,520,-70,6);b.flat(640);
 b.step(-44);R(40,-40,140,-40,4);b.flat(180);b.step(-52);b.ent('snail',110,0,{r:40});b.flat(230);b.step(96);
 b.ent('pillow',70,0,{p:12.4});b.ledge('awning',130,-150,150);b.ledge('balcony',350,-226,130);b.ledge('awning',560,-160,130);R(150,-186,260,-186,4);R(370,-262,460,-262,3);b.car(330,{c:1});b.flat(760);b.lamp(-60);
 // the first loop, with room to wind it up, and two canals to fly over if he did
 b.ent('boost',40,0);b.flat(160);b.spin('DRAW CIRCLES ROUND THE LOOP. MORE, FASTER');b.hoop(104);b.flat(110);
 // canals: not one of them needs chalk
 b.put('bridgeless',0);water(180);R(-170,-70,-10,-70,4);b.flat(200);b.ent('ray',-60,-120,{r:18});water(210);R(-190,-76,-20,-76,4);
 b.put('deco',30,{l:520});b.flat(560);b.lamp(-190);b.ent('snail',-50,0,{r:50});
 // up the pool terraces, and along the roofs
 for(let i=0;i<4;i++){b.step(-74);b.put('terrace',0,{l:140,i});if(i&1)R(40,-40,110,-40,3);b.flat(i===3?300:140)}b.lamp(-150);b.ent('owl',-60,0);b.step(-78);
 b.roof(440,{n:0});b.ent('pillow',300,0,{p:12.6});R(300,-100,300,-250,4);b.ledge('sign',370,-262,150);b.flat(440);
 b.hole(190,0);R(-170,-64,-20,-64,4);b.up(40);b.roof(400,{n:1});b.ent('ray',200,-110,{r:36});b.ledge('tank',250,-100,104);
 b.flam(320,-236,()=>{b.trail('flamingo',360,-240,1050,-380,430,{chain:1});b.trail('loop',1050,-380,1760,-420,300)});b.star(700,-900,'THE SPEEDBOAT',[[-70,-4],[-20,-14],[-6,-34],[16,-34],[24,-14],[72,-18],[52,16],[-52,16],[-70,-4]]);b.ent('big',1790,-470);
 b.lamp(80);b.flat(400);
 // the first gap that is yours
 b.demo(-280,20,'TOO FAR TO JUMP. DRAW A WAY ACROSS',[[-20,-6],[200,-50],[460,-90],[780,-84]],{rail:1});b.hole(780,0);b.up(70);
 b.roof(400,{n:4});b.lamp(100);b.ent('snail',290,0,{r:50});b.flat(400);
 // everything you climbed, spent at once
 b.put('ramp',0,{l:900});R(60,-40,760,360,12);b.street(860,420);b.ent('boost',-60,0);b.flat(120);b.hoop(96);b.hoop(112);b.flat(200);
 // ---- the beach ----
 Z('beach');b.put('beach',0,{l:1560});b.lamp(60);b.ent('snail',330,0,{r:60});b.ledge('guard',470,-92,120);b.ent('pillow',680,0,{p:12.4});R(680,-90,680,-230,4);b.ledge('guard',780,-176,120);R(800,-214,880,-214,3);b.ent('moth',990,-150,{r:24});b.flat(1080);
 b.step(-50);b.flat(150);b.step(-60);b.put('stage',0,{l:220});R(40,-40,180,-40,4);b.flat(220);b.step(110);b.flat(110);
 b.put('pier',0,{l:300});b.flat(300);b.lamp(-160);
 // stepping stones, if you are rich
 b.demo(-240,20,'BOAT TO BOAT',null);W.open=[[b.x-1500,0]];
 {const s=[['yacht',112,6,176,[0,16,.03]],['yacht',440,-4,176,[36,14,.018]],['raft',756,14,112,[0,18,.034]],['yacht',1000,-2,176,[44,16,.016]],['raft',1330,8,112,[0,20,.03]]];for(const[k,x,y,l,m]of s){b.ride(k,x,y,l,m,{rest:1});R(x+40,y-46,x+l-40,y-46,2)}
  b.ent('ray',720,-90,{r:26});b.ent('ray',1310,-100,{r:26});b.ledge('mast',620,-112,96);b.ledge('mast',760,-206,96);
  b.flam(810,-262,()=>{b.trail('palm',850,-262,1560,-330,480,{chain:1});b.trail('wave',1560,-330,2300,-150,200)});b.star(1190,-820,'THE MARLIN',[[-78,-22],[-40,-6],[-6,-26],[30,-8],[62,-26],[56,4],[66,28],[28,12],[-14,14],[-40,-6]]);b.ent('big',2330,-190);
  water(1570)}
 // ---- the causeway, with its bridges up ----
 b.put('pier',0,{l:380});b.lamp(130);b.flat(380);b.put('approach2',0,{l:700});W.trig.push({x:b.x+120,k:'road',cfg:'causeway',to:b.x+420});b.flat(700);b.lamp(-160);
 // ---- the keys: from here to the last mile there is nobody and nothing but sun, sand and sea ----
 W.keys=[W.trig[W.trig.length-1].x,0];Z('key');b.put('key',0,{l:640});b.ent('snail',330,0,{r:60});b.ledge('frond',300,-104,170);R(150,-50,280,-50,3);R(330,-150,440,-150,3);b.flat(640);
 b.demo(-240,20,'TURTLES DO NOT WAIT',null);for(let i=0;i<5;i++){b.ride('turtle',110+i*236,10,136,[i&1?26:0,14,.028],{sink:1,rest:1,ph:i*1.3});R(140+i*236,-40,216+i*236,-40,2)}b.ent('moth',590,-120,{r:26});b.pod(200,1100,2);water(1290);
 b.put('key',0,{l:600});b.lamp(90);b.ledge('frond',230,-96,170);b.ledge('frond',420,-184,170);R(260,-140,360,-140,3);R(450,-228,560,-228,3);b.flat(600);
 // she goes over and back. She breathes, too
 b.demo(-240,20,'WAIT FOR THE WHALE',null);{const s=b.ride('whale',392,16,216,[350,10,.0105],{rest:1,ph:-1.4});b.ent('spout',500,0,{on:s})}R(200,-60,840,-60,8);b.pod(100,900,1);
 b.flam(480,-318,()=>{b.trail('bird',520,-318,1010,-440,330,{chain:1});b.trail('ribbon',1010,-440,1470,-330,240)});b.star(560,-880,'THE TURTLE',[[-64,8],[-40,-20],[0,-34],[42,-20],[60,0],[88,-14],[92,4],[60,10],[40,30],[-36,28],[-64,8]]);b.ent('big',1500,-370);water(1030);
 // ---- the wave ----
 b.put('key',0,{l:560,shack:1});b.lamp(110);R(280,-46,500,-46,6);b.flat(560);b.surf(6300);
 // ---- the green island ----
 b.put('jungle',0,{l:560});b.lamp(330);b.ent('snail',460,0,{r:50});b.flat(560);Z('jungle');for(let i=0;i<3;i++){b.step(-76);b.put('jungle',0,{l:i===2?420:160});if(i===1)b.ent('ray',90,-110,{r:14});b.flat(i===2?420:160)}
 b.lamp(-330);b.ledge('canopy',-260,-92,150);b.ledge('canopy',-110,-178,150);b.ledge('canopy',-290,-262,150);R(-220,-136,-150,-136,3);R(-70,-222,10,-222,3);R(-250,-306,-160,-306,3);b.wallUp(330,B());b.put('jungle',0,{l:900});
 b.lamp(60);b.ent('boost',200,0);b.flat(330);b.spin();b.hoop(100);b.flat(230);b.ent('moth',-60,-90,{r:20});b.hole(210,0,{at:300});R(-190,-76,-20,-76,4);b.put('jungle',0,{l:460});b.ent('owl',250,0);b.flat(460);
 b.demo(-300,20,'SWIM UP THE FALLS. DRAW THE WAY',[[-40,-30],[-30,-160],[-20,-330],[10,-470],[90,-480],[170,-450]]);b.put('fall',0,{h:400});b.wallUp(400,B());
 b.put('jungle',0,{l:560});b.lamp(250);b.ent('pillow',400,0,{p:12.6});b.ledge('canopy',430,-240,150);R(460,-284,550,-284,3);b.flat(560);
 // all the way back down to the water, and into town by the last mile
 b.put('jungle',0,{l:1000,low:1});R(80,-40,900,420,14);b.street(1040,520);Z('beach');b.ent('boost',-80,0);b.flat(100);b.spin();b.hoop(116);b.hoop(100);b.put('beach',0,{l:420});b.flat(420);b.lamp(-240);W.open[0][1]=b.x-100;W.keys[1]=b.x-700;
 // ---- downtown ----
 Z('drive');
 b.put('deco',0,{l:520});b.ent('snail',240,0,{r:60});b.flat(520);
 // the tower. The way out is on the street. The other thing is not
 b.put('tower',40,{l:760,top:b.y-1500});b.lamp(20);{const X=b.x;W.climbs=[[X-60,X+1000]];
  const L=(k,x,y,l,o={})=>b.ledge(k,x,y,l,o),S=(k,x,y,l,o={})=>b.ledge(k,x,y,l,{rest:1,...o});
  b.ent('pillow',70,0,{p:9});L('balcony',150,-88,130);L('balcony',360,-172,130);S('balcony',560,-256,170);b.ride('cradle',390,-560,140,[0,240,.013]);S('balcony',150,-590,190);L('balcony',60,-678,120);L('balcony',240,-764,120);b.ent('ray',330,-850,{r:20});S('balcony',420,-846,150);b.ride('cradle',560,-930,140,[80,0,.018]);S('balcony',260,-1010,200);
  b.flam(290,-1052,()=>{b.trail('wind',0,0,0,0,1,{pts:tsin(40,t=>[330+cos(t*TAU*1.5)*(300-t*90)*-1-t*0,-1060-t*500+sin(t*TAU*1.5)*60*min(1,t*6,(1-t)*6)]),chain:900});b.trail('palm',540,-1560,1030,-1700,400,{chain:900})});R(170,-126,250,-126,3);R(380,-210,460,-210,3);R(460,-600,460,-330,5);R(180,-630,310,-630,4);R(290,-1060,430,-1060,4)}
 b.gem(1060,-1720,3);b.flat(980);b.exit(260);b.put('deco',60,{l:700});b.flat(900);
 for(const[x,r,p]of W.cars){const L=r.length*8,s=new Surface(x,r.map((v,i)=>W.fl[round(x/8)+i]-v),{kind:'city',skin:'car'});p.l=L;W.surfaces.push(s)}
 b.done();W.deco=[];W.start=[150,2500];W.real=1;W.life=1;return W};
SONGS.vice={bpm:112,pad:1,ch:[[45,57,60,64,71],[41,57,60,64,67],[48,55,60,64,67],[43,55,59,62,69],[45,57,60,64,71],[41,57,60,65,69],[38,57,62,65,72],[40,56,59,62,68]],bass:'x.x.x.o.x.x.x.o5',arp:'0.12.31.0.13.24.',at:'sawtooth',in:0,ld:3.4,
 mel:mel('-:4 76:2 79:2 81:6 79:2 76:4 72:4 74:2 76:6 79:2 76:2 72:4 67:4 72:4 74:4 71:4 69:2 71:2 74:4 -:4 76:2 79:2 84:6 83:2 81:4 79:4 77:2 76:2 72:4 81:4 77:4 74:2 77:6 80:4 83:4 80:2 76:6 -:4 88:4 86:2 84:6 81:4 79:4 77:2 76:6 79:4 76:4 72:2 79:6 83:4 86:4 83:2 79:6 88:3 86:3 84:2 81:4 79:4 77:3 76:3 72:2 77:4 81:4 86:6 84:2 81:4 77:4 76:4 80:4 83:4 80:4'),dr:{k:'x...x...x...x...',s:'....x.......x..x',h:'x.xox.xox.xox.xo'}};

// the sun sits on the water behind the towers. On the strip the hotels are in front of it; on the beach, the islands and the bridges there is nothing in front of it at all
function viceSky(g,w,h,o){const S=City.im,k=S['vice/sky'],W=G.W,fl=o.hz?(o.flat??0):1,al=clamp(o.climb??((W.start[1]-140-G.cam.y)/2900),0,1),X0=o.x||0;g.fillStyle='#f08a9a';g.fillRect(0,0,w,h);if(k&&k.ok)g.drawImage(k,clamp(X0*.012,0,max(0,k.width-w))|0,lerp(k.height-h-20,20,al)|0,min(w,k.width),h,0,0,w,h);
 const lay=(n,sp,y,c)=>{const f=S['vice/'+n];if(!f||!f.ok)return;y=round(y);for(let X=-((X0*sp%f.width+f.width)%f.width)|0;X<w;X+=f.width)g.drawImage(f,X,y);if(c&&y+f.height<h){g.fillStyle=c;g.fillRect(0,y+f.height,w,h)}},q=(W.open||[])[0],mid=X0+w/2,sk=o.hz?0:q?smooth(clamp(min(mid-q[0],q[1]-mid)/700,0,1)):0,hy=h*(o.hz||0),fy=lerp(lerp(hy-214,lerp(h*.16,h*.42,al),fl),h*.68-232,sk);
 {const x=round(w*.62),y=round(fy+176),r=round(min(w,h)*.24);for(let i=-r;i<=r;i++){const l=round(sqrt(r*r-i*i)),t=(i+r)/(2*r);if(t>.42&&(i+r)%max(3,round(15-t*12))<(t-.36)*5)continue;g.fillStyle=t<.3?'#fff2b8':t<.5?'#ffdf86':t<.68?'#ffb968':'#ff8a70';g.fillRect(x-l,y+i,l*2,1)}g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(A.glow.big||A.glow.pink,x-r*2.6,y-r*2.6,r*5.2,r*5.2);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 {const q=o.hz?1:W.keys?smooth(clamp(min(mid-W.keys[0],W.keys[1]-mid)/500,0,1)):0;if(q<1)lay('far',.04,fy,'#3a4a86');if(q>0){g.globalAlpha=q;lay('keys',.04,fy,'#3a4a86');g.globalAlpha=1}}{const y0=fy+232,sx=w*.62;for(let r=0;r<20;r++){const y=y0+r*r*1.2+r*2;if(y>h)break;for(let i=0;i<w/22+1;i++){const u=hash(i,r+51);if(sin(G.T*.04+u*40)<0)continue;const x=i*22+u*26-(X0*.04)%22,near=abs(x-sx)<34+r*5;g.fillStyle=near?'rgba(255,214,150,.85)':u>.6?'rgba(255,150,170,.6)':'rgba(120,130,200,.5)';g.fillRect(round(x),round(y),5+u*13|0,1)}}}
 if(!o.hz)lay('town',.16,lerp(h*.3,h*.8,al)+sk*(h+80),LOWC.vice)}
// ---------- THE CAUSEWAY ----------
// Its bridges are up. Nobody is going to jump them for him
const CWP={
 traffic(z,q,p){let s=q()<.5?-1:1;for(let j=0;j<4;j++){p('car',z+j*250,s*62,0,{c:floor(q()*3)});for(let k=0;k<3;k++)p('ring',z+j*250-40+k*40,-s*62);s=-s}return 1080},
 convoy(z,q,p){for(let j=0;j<4;j++){p('car',z+j*150,0,0,{c:floor(q()*3),v:2.2});p('ring',z+j*150+76,0,70)}for(const s of[-1,1])for(let k=0;k<6;k++)p('ring',z+k*90,s*104);return 900},
 bridge1(z,q,p){z=ceil(z/44)*44;p('gap',z+300,0,0,{L:176});for(let k=0;k<9;k++)p('ring',z+230+k*40,0,30+sin(k/8*PI)*66);return 860},
 bridge2(z,q,p){z=ceil(z/44)*44;p('gap',z+260,0,0,{L:176});p('gap',z+960,0,0,{L:220});for(const[a,l]of[[260,176],[960,220]])for(let k=0;k<7;k++)p('ring',z+a-60+k*(l+120)/6,0,30+sin(k/6*PI)*66);return 1500},
 lift(z,q,p){z=ceil(z/44)*44;p('slab',z+44,0,0,{L:264,hw:170,H:64});p('gap',z+308,0,0,{L:264});for(let k=0;k<9;k++)p('ring',z+250+k*42,0,k<2?92:92+sin((k-1)/7*PI)*30);return 1000},
 holes(z,q,p){z=ceil(z/44)*44;let s=q()<.5?-1:1;for(let j=0;j<3;j++){p('gap',z+j*352+88,s*80,0,{L:176,half:1});for(let k=0;k<4;k++)p('ring',z+j*352+100+k*46,-s*80);s=-s}return 1240}};
Object.assign(PIECES,CWP);
ROADS.causeway={len:14200,theme:'vice',song:'vice',c0:['#4a4a52','#3a3a42'],c1:['#5ff0e0','#ff5fb0'],edge:'#ffe6c0',side:'#2a2a44',fog:'#e88aa0',wallE:'#ff5fb0',title:'THE BRIDGES ARE UP',causeway:1,manual:1,use:['traffic','convoy','bridge1','bridge2','lift','holes','wave','swing','bounce','diamond']};SIGN.causeway='bridge2';
// how close he is to the next hole he is lined up with
const nextGap=()=>R.gap.find(g=>!g.sky&&g.z+g.L>R.z&&g.z-R.z<900&&(!g.half||R.u*g.u>-900));
function causewayScene(q){const I=n=>City.im['vice/'+n],c=R.c;for(let x=620,i=0;x<c.len+700;x+=190,i++)for(const s of[-1,1])R.scn.push(i%3===1?{z:x,u:s*176,h:0,im:City.im.lamp1,sc:2,lamp:1}:{z:x+(s>0?60:0),u:s*188,h:-4,im:I('palm'),sc:1.5});for(let x=1000;x<c.len+800;x+=420+q()*260){const s=q()<.5?-1:1;R.scn.push({z:x,u:s*(560+q()*420),h:-64,im:I(q()<.5?'yacht':'isle'),isle:1,sc:2.2})}for(const g of R.gap)if(!g.half)for(const s of[-1,1])for(const e of[g.z-14,g.z+g.L+14])R.scn.push({z:e,u:s*204,h:0,im:I('barrier'),sc:1.7})}
// the bay under the road, all the way out
function seaPlane(quad,i,a,b,xa,xb,ya,yb,fog,f,nr){const E=1500*nr**3,Y=-66,wv=(i&1)?'#2f7f9f':'#358aa8',gl=hash(i,G.T>>4)>.5;quad([[xa-E,ya+Y,a],[xa+E,ya+Y,a],[xb+E,yb+Y,b],[xb-E,yb+Y,b]],mix32(u32(wv),fog,f));for(let k=0;k<3;k++){const u=(hash(i,k+5)-.5)*2*E*.6,L=60+hash(i,k+9)*120;if(gl||k)quad([[xa+u,ya+Y+1,a+10],[xa+u+L,ya+Y+1,a+10],[xa+u+L,ya+Y+1,a+15],[xa+u,ya+Y+1,a+15]],mix32(u32(k?'#ffb0b8':'#ffe0b0'),fog,f))}}
// one lane gone: h is the side that is missing
function halfRoad(tq,h,hb,xa,xb,ya,yb,a,b,W,W2,tz,tz2,sd,tp,fog,ff){if(h){const s=-h;tq(s<0?[[xa-W,ya,a],[xa,ya,a],[xb,yb,b],[xb-W2,yb,b]]:[[xa,ya,a],[xa+W,ya,a],[xb+W2,yb,b],[xb,yb,b]],s<0?[[tz,0],[tz,160],[tz2,160],[tz2,0]]:[[tz,160],[tz,320],[tz2,320],[tz2,160]],tp,fog,ff,214);tq([[xa,ya,a],[xb,yb,b],[xb,yb-50,b],[xa,ya-50,a]],[[tz,0],[tz2,0],[tz2,50],[tz,50]],sd,fog,ff,150)}
 else tq(hb<0?[[xa-W,ya,a],[xa,ya,a],[xa,ya-50,a],[xa-W,ya-50,a]]:[[xa,ya,a],[xa+W,ya,a],[xa+W,ya-50,a],[xa,ya-50,a]],[[0,0],[W,0],[W,50],[0,50]],sd,fog,ff,200)}
// painted on the road long before it stops: arrows, then the place to jump from, then a red edge
function gapMarks(quad,a,b,xa,xb,ya,yb,W,W2,fog,f){for(const g of R.gap){if(g.sky)continue;const d=g.z-a;if(d<=0&&!(a>=g.z+g.L&&a<g.z+g.L+44)||d>620)continue;const u0=g.half?(g.u>0?0:-W+8):-W+8,u1=g.half?(g.u>0?W-8:0):W-8,Q=(p,q,z0,z1,c)=>{const t0=(z0-a)/(b-a),t1=(z1-a)/(b-a),x0=lerp(xa,xb,t0),x1=lerp(xa,xb,t1),y0=lerp(ya,yb,t0)+roadFloor(z0,(p+q)/2)+1.5,y1=lerp(ya,yb,t1)+roadFloor(min(z1,g.z>a?g.z-1:z1),(p+q)/2)+1.5;quad([[x0+p,y0,z0],[x0+q,y0,z0],[x1+q,y1,z1],[x1+p,y1,z1]],mix32(u32(c),fog,f))};
  if(d<=0){for(let k=0,n=8;k<n;k++)Q(lerp(u0,u1,k/n),lerp(u0,u1,(k+1)/n),a,a+16,k&1?'#ffffff':'#ff3f5a')}
  else if(d<=44){const n=g.half?6:12,hot=G.T>>3&1;for(let k=0;k<n;k++)Q(lerp(u0,u1,k/n),lerp(u0,u1,(k+1)/n),a+8,a+44,(k+hot)&1?'#ffffff':'#ff3f5a')}
  else if(d<=132){const m=(u0+u1)/2,go=R.z>g.z-240&&R.z<g.z;Q(u0,u1,a+4,a+40,go?'#7dffb0':'#ffd45c')}
  else if((round(d/44)&1)===0){const m=(u0+u1)/2;for(let k=0;k<6;k++){const w=46-k*8;Q(m-w,m+w,a+k*7,a+k*7+7,(G.T>>3)%7===round(d/88)?'#ffffff':'#ffd45c')}}}}
// and hung over the edge, big enough to read at any speed
function jumpSign(g,pr){const n=R.gap.find(q=>!q.sky&&q.z>R.z-10&&!(q.half&&R.u*q.u<-14*14));if(!n||n.z-R.z>1300||R.air&&n.z-R.z<60)return;const p=pr(roadX(n.z)+(n.half?n.u:0),roadY(n.z)+roadFloor(n.z-2,n.u)+118+sin(G.T*.14)*8,n.z);if(!p)return;const near=n.z-R.z<240,im=pixText('JUMP',near?'#7dffb0':'#ffe27a',20),s=max(1.4,min(3.4,p[2]*1.8));g.drawImage(im,round(p[0]-im.width*s/2),round(p[1]-im.height*s),round(im.width*s),round(im.height*s));g.fillStyle=near?'#7dffb0':'#ffe27a';for(let i=0;i<6;i++)g.fillRect(round(p[0]-(6-i)*2*s),round(p[1]+4*s+i*2*s),round((6-i)*4*s),ceil(2*s))}
function padJump(g,m,o,a,b){const y0=m.to(o.z-230,0)[1],y1=m.to(o.z-10,0)[1],on=R.z>o.z-230&&R.z<o.z;g.fillStyle=on?'rgba(125,255,176,.4)':'rgba(255,226,122,.16)';g.fillRect(a[0],y1,b[0]-a[0],y0-y1);g.fillStyle=on?'#7dffb0':'#ffe27a';g.font="26px 'Jersey 10'";g.textAlign='center';g.fillText(on?'TAP':'JUMP',(a[0]+b[0])/2,(y0+y1)/2+9);g.textAlign='start'}
function drawCar(g,o,pr){const p=pr(roadX(o.z)+o.u,roadY(o.z)+max(0,roadFloor(o.z,o.u)),o.z),im=City.im['vice/car'+o.c];if(!p||!im||!im.ok)return;const s=p[2]*1.2,q=o.sq?1-sin(o.sq/12*PI)*.25:1;g.drawImage(im,round(p[0]-im.width*s/2),round(p[1]-im.height*s*q),round(im.width*s),round(im.height*s*q))}
