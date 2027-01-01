'use strict';
// ---------- ZONES: two acts and a boss, and nobody ever turns the lights off in between ----------
// The next act is built out of sight with the same ground and the same tower in it. When he runs past, the worlds change places under his feet.
const ZONES=[['Lullaby Hills',['lull','lull2','bell']],['Inkwell',['ink','blot']],['Tidepaper Coast',['tide','deep']],['The Sky',['bean','luna']]];
const joinShift=(W1,W2,X1)=>[W2.join.x-X1,W2.join.y-W1.floorAt(X1)];
function prepare(id,X1){if(G.pre&&G.pre.from===G.W)return;const W=LEVELS[id](),[dx,dy]=joinShift(G.W,W,X1),o=G.W;W.mx=(o.mx||0)-dx;W.my=(o.my||0)-dy;if(W.mat==='alarm')AL.d0=1750+W.mx;
 // the ground both acts share keeps the very same flowers
 const L=950;W.deco=W.deco.filter(d=>!W.arena&&abs(d.x-W.join.x)>L);for(const d of o.deco)if(abs(d.x-X1)<=L)W.deco.push({...d,x:d.x+dx,y:d.y+dy});
 G.pre={id,W,X1,from:o,dx,dy,i:0}}
function bakeAhead(){const p=G.pre;if(!p||p.i>17||G.wt%3)return;const c=floor((p.W.join.x-260)/128),d=p.i++,i=c+(d&1?-(d+1>>1):d>>1);if(p.W.arena||i>=0&&i<p.W.w/128)p.W.chunk(i)}
function slideTo(id){const p=G.pre,o=G.hero,W1=G.W,c={...G.cam},pc={...Pad.cam},{dx,dy}=p,fx=[G.parts,G.trail,G.shield,G.over,G.ink,G.chain,G.chainT,G.peak],flut=G.sk.flut,loose=W1.rings.filter(r=>r.loose!==undefined&&!r.got),st={};
 for(const k in o)if(typeof o[k]==='number'||typeof o[k]==='boolean')st[k]=o[k];
 G.slide=1;newWorld(id);G.slide=0;G.pre=null;const W=G.W,a=G.hero;Object.assign(a,st,{x:st.x+dx,y:st.y+dy,ox:st.ox+dx,oy:st.oy+dy,lane:null,loop:null});G.sk.flut=flut;
 [G.parts,G.trail,G.shield,G.over,G.ink,G.chain,G.chainT,G.peak]=fx;for(const q of G.parts){q.x+=dx;q.y+=dy}for(const t of G.trail){t[0]+=dx;t[1]+=dy}for(const r of loose)W.rings.push({...r,x:r.x+dx,y:r.y+dy});
 Object.assign(G.cam,c,{x:c.x+dx,y:c.y+dy});Object.assign(Pad.cam,{x:pc.x+dx,y:pc.y+dy});G.lastF=W.join.y;G.safe=[a.x,W.join.y];
 W.run=(W1.run||0)-dx;W.skyY=(W1.skyY??W1.start[1])+dy;W.moon0=(W1.moon0||0)+(G.cam.x/W.w-c.x/W1.w)*.16;G.mode='play';if(W.al&&W1.al)W.al.t=W1.al.t;save()}
function nextAct(a){const W=G.W,n=W.next;if(!n||G.busy)return;if(a.x>n.x-3200)prepare(n.id,n.x);bakeAhead();
 if(a.x>n.x-(n.at||400)&&(!G.sk.run&&!Pad.pen&&!G.lift||a.x>n.x+300)){G.sk.run=null;Pad.pen=null;slideTo(n.id);if(n.then)n.then()}}
// from one zone to the next: a spring, the sky, and the new ground coming up
function dropInto(id){newWorld(id);const W=G.W,a=G.hero,X=W.start[0]+90;G.mode='play';if(W.fly||W.swim){G.busy=false;return}const f=W.floorAt(X);a.place(X-120,f-DROP);a.ground=false;a.rolling=true;G.busy=true;G.lift={k:'down',t:0,x:X,y:f}}
const ZCARD={ink:['INKWELL','Act 1'],blot:['INKUBUS','It eats what you draw'],tide:['TIDEPAPER COAST','Act 1'],deep:['TIDEPAPER COAST','Act 2. Under it'],bean:['THE BEANSTALK','Act 1'],luna:['THE MOON','It has been watching you all night']};
function arrive(id){$('hud').hidden=false;Snd.play(id==='luna'?'title':id);const c=ZCARD[id];if(c)card(...c);G.sk.run=null;save()}
function passOn(go){const a=G.hero,W=G.W;Rec.lv(G.chap).won=1;Rec.save();say('ACT CLEAR',G.rings+' RINGS');G.words=G.words.slice(-60);
 liftOff(a.x,()=>{keepFrame();if(['blot','luna','blank'].includes(go)){loadChap(go);return}dropInto(go);arrive(go)})}
function zoneSpring(x,cfg,go){const t={k:'road',cfg,x,at:x,to:x+40,go};G.W.trig.push(t);Snd.sfx('boom');Snd.sfx('spring');G.shake=8;const f=G.W.floorAt(x);spark(x,f-8,30,['#ffd45c','#fff','#8ff6ff'],5,{vy:-2});return t}
function springOn(t){liftOff(t.at,()=>startRoad(t.cfg,()=>{G.mode='play';snapCam();moveCam(0);G.flash=max(G.flash,.28);arrive(t.go)},{from2D:1,sky:1,land:()=>dropInto(t.go)}))}
// ---------- two skies over one act ----------
let mdC=null;function moodSky(g,w,h,o){const[a,b]=G.W.sky2,k=smooth(clamp(G.mood||0,0,1));if(k<.99)drawSky(g,w,h,a,{...o,solo:1});if(k<.01)return;if(k>=.99)return drawSky(g,w,h,b,{...o,solo:1});
 if(!mdC||mdC.width<w||mdC.height<h){mdC=mkCanvas(max(w,mdC?mdC.width:0),max(h,mdC?mdC.height:0));mdC.g=mdC.getContext('2d');mdC.g.imageSmoothingEnabled=false}mdC.g.globalAlpha=1;drawSky(mdC.g,w,h,b,{...o,solo:1});g.globalAlpha=k;g.drawImage(mdC,0,0,w,h,0,0,w,h);g.globalAlpha=1}
// ---------- THE SKY ROUTE: cloud to cloud, and the way between them is a drawing ----------
const WAYS=['loop','heart','wave','star','swoop','ribbon','loops','zig'];
function skyWay(W,id){const L=W.secrets;
 // under water and on the stalk there is no sky to cross: the emerald sits at the far end of a side trip
 if(W.swim&&L||W.tower){W.trails=W.trails||[];const s=W.tower?{x:1104,y:W.start[1]-3560}:{x:L[1].x+140,y:L[1].y-190};W.gem={x:s.x,y:s.y,i:EMOF[id]};return}
 if(!L||!L.length)return;const B=Object.create(Build.prototype);B.W=W;B.x=0;B.y=0;const end=(W.next?W.next.x-1000:W.w-900),fl=x=>{let f=1e9;for(let X=x-260;X<x+260;X+=24){const y=W.floorAt(X);if(y<VOID/2)f=min(f,y)}return f>1e8?W.start[1]:f},
  busy=x=>W.secrets.some(s=>x>s.x-560&&x<(s.kind==='stair'?s.x+1420:s.x+680)),cl=[];
 for(let x=1500,i=0;x<end;x+=860,i++){if(busy(x))continue;const y=fl(x)-900-(i%3)*60,n=27,s=new Surface(round((x-108)/8)*8,Array(n+1).fill(round(y)),{kind:'isle',cloud:1});W.surfaces.push(s);cl.push([s.x0+108,round(y)]);for(let k=0;k<4;k++)B.ring(s.x0+54+k*36,y-24)}
 let q=0;for(let i=1;i<cl.length;i++){const a=cl[i-1],b=cl[i];if(b[0]-a[0]>1000){ // no line here: a flight of rays instead
    continue}
  B.trail(WAYS[q++%WAYS.length],a[0]+70,a[1]-40,b[0]-50,b[1]-46,210,{soft:1,sky:1})}
 // a ladder up to the first cloud after every gap in the route, for anybody who would rather climb
 const up=new Set();cl.forEach((c,i)=>{if(!i||c[0]-cl[i-1][0]>1000)up.add(c)});for(const c of up){const f=W.floorAt(c[0]-150),F=f>VOID/2?fl(c[0]):f,n=ceil((F-c[1]-170)/86);for(let k=0;k<n;k++)B.ent('ray',c[0]-150+(k&1?22:-22),F-170-k*86,{r:6,sky:1})}
 // the emerald: one more line, straight up from a cloud in the middle of it all
 if(EMOF[id]!==undefined&&cl.length){const c=cl[round((cl.length-1)*.62)],gx=c[0]+250,gy=c[1]-470;B.trail('up',c[0]-30,c[1]-50,gx,gy+10,1,{pts:spline(tsin(7,t=>[lerp(c[0]-30,gx,smooth(t))+sin(t*TAU*1.5)*80*(1-t)*min(1,t*5),lerp(c[1]-50,gy+10,t)])),sky:1});B.gem(gx,gy,EMOF[id])}
 for(const t of W.trig)if(t.k==='road'){const c=cl.filter(c=>c[0]>t.to-200&&c[0]<t.to+2600)[0];if(c)t.hi=c}
 W.top=min(W.top??-160,...cl.map(c=>c[1]-900));W.total=W.rings.length}
// ---------- the clock tower at the end of the hills ----------
const AL={},FH=296; // how deep the tower has sunk into the quilt
function bakeTower(){if(AL.tower)return;
 AL.tower=bigArt(260,620,g=>{const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  P(g,'#2b2068',g=>{g.moveTo(52,610);g.lineTo(62,210);g.lineTo(198,210);g.lineTo(208,610)});P(g,'#3d2d88',g=>{g.moveTo(66,610);g.lineTo(74,210);g.lineTo(150,210);g.lineTo(150,610)});P(g,'#5544a6',g=>{g.moveTo(66,610);g.lineTo(74,210);g.lineTo(88,210);g.lineTo(84,610)});
  for(let y=250;y<600;y+=44)for(let i=0;i<4;i++){const x=72+i*32+((y/44|0)&1)*12;if(hash(i,y)<.55)R(hash(i,y+1)<.5?'#8c3a7c':'#2a5a8c',x,y,22,16),R('#191246',x,y+15,22,2)}
  for(const y of[330,440,550]){R('#191246',116,y-34,28,40);R('#ffd07a',119,y-31,22,34);R('#fff3c0',119,y-31,8,34);R('#191246',129,y-31,2,34);R('#191246',119,y-16,22,2)}
  P(g,'#191246',g=>{g.moveTo(40,214);g.lineTo(220,214);g.lineTo(212,84);g.lineTo(48,84)});P(g,'#4a3596',g=>{g.moveTo(46,208);g.lineTo(214,208);g.lineTo(206,88);g.lineTo(54,88)});R('#7a62cc',46,202,168,6);R('#5cf0bc',50,88,160,5);R('#25b7a4',50,93,160,4);
  for(let i=0;i<9;i++)E(g,i&1?'#ff7ab0':'#ffd45c',56+i*18.5,98,3);
  P(g,'#191246',g=>{g.moveTo(34,86);g.quadraticCurveTo(92,62,130,2);g.quadraticCurveTo(168,62,226,86)});P(g,'#8c3a7c',g=>{g.moveTo(44,82);g.quadraticCurveTo(96,60,130,10);g.quadraticCurveTo(164,60,216,82)});P(g,'#cb669c',g=>{g.moveTo(44,82);g.quadraticCurveTo(96,60,130,10);g.quadraticCurveTo(116,62,92,82)});
  for(let i=0;i<4;i++)R('#ffe9b8',72+i*32,72-abs(i-1.5)*-3,7,7);E(g,'#ffe27a',130,8,7);E(g,'#fff6c0',128,6,3);
  E(g,'#191246',130,150,58);E(g,'#ffc83d',130,150,54);E(g,'#c4611a',130,150,48);E(g,'#2b1030',130,150,44)},'#0c0a2c');
 AL.face=bigArt(150,150,g=>{g.translate(75,75);E(g,'#c4611a',0,0,70);E(g,'#ffc83d',0,-2,68);E(g,'#fff3b0',-16,-24,38);E(g,'#ffc83d',-4,-10,44);E(g,'#7a3a1a',0,0,57);E(g,'#fff6dc',0,0,54);P(g,'#f0d8b0',g=>{g.arc(0,0,54,.3,2.4);g.arc(6,-10,54,2.3,.5,true)});for(let i=0;i<12;i++){const a=i/12*TAU,l=i%3?6:11;g.strokeStyle=i%3?'#a06a8c':'#4a2a6c';g.lineWidth=i%3?3:5;g.beginPath();g.moveTo(cos(a)*48,sin(a)*48);g.lineTo(cos(a)*(48-l),sin(a)*(48-l));g.stroke()}},'#0c0a2c');
 AL.bob=bigArt(56,56,g=>{g.translate(28,28);E(g,'#c4611a',0,0,24);E(g,'#ffc83d',-1,-2,22);E(g,'#fff3b0',-7,-8,8);g.strokeStyle='#c4611a';g.lineWidth=2;g.beginPath();g.arc(0,0,14,0,TAU);g.stroke()},'#0c0a2c');
 AL.tick=[0,1].map(k=>bigArt(46,46,g=>{g.translate(23,26);for(const s of[-1,1]){P(g,'#7a1230',g=>{g.moveTo(s*6,10);g.lineTo(s*(12+k*2),18);g.lineTo(s*8,18);g.lineTo(s*2,12)});E(g,'#ffc83d',s*9,-14-k,6);E(g,'#fff4b0',s*8-2,-16-k,2)}E(g,'#8c1d4c',0,0,15);E(g,'#f2314f',-1,-1,13.6);E(g,'#fff6dc',0,0,10);for(const s of[-1,1]){P(g,'#0c0a2c',g=>{g.moveTo(s*2,-3);g.lineTo(s*7,-6);g.lineTo(s*6,1);g.lineTo(s*3,1)})}g.strokeStyle='#7a1230';g.lineWidth=2;g.beginPath();g.moveTo(-4,5);g.lineTo(-1,4-k);g.lineTo(1,6);g.lineTo(4,4+k);g.stroke()},'#0c0a2c'));
 DOOD.tick=DOOD.snail}
const handLine=(g,x,y,a,l,w,c)=>{for(let i=0;i<l;i+=1.5){g.fillStyle=c;g.fillRect(round(x+cos(a)*i-w/2),round(y+sin(a)*i-w/2),w,w)}};
// him, without the fight: k 0 asleep, 1 wide awake
function alarmist(g,x,y,k,r,ring){g.save();g.translate(round(x),round(y));g.rotate(r||0);if(k>.5){g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,-120,-120,240,240);g.globalCompositeOperation='source-over'}g.drawImage(A.clockB[ring?(G.T>>1)&1:0],-72,-78);
 if(k<.5){g.fillStyle='#0c0a2c';for(const s of[-14,14])for(let i=-6;i<=6;i++)g.fillRect(s+i,-6+(6-abs(i)>>1),3,3);g.fillStyle='#7a1230';const o=3+round(2*sin(G.T*.04));g.fillRect(-4,14,8,o)}
 else{for(const s of[-1,1]){g.fillStyle='#0c0a2c';g.fillRect(s*14-5,-14,10,15);for(let i=0;i<14;i++)g.fillRect(s*(8+i)-1,-14-(i>>1),3,4);g.fillStyle='#fff';g.fillRect(s*14-2,-9,4,5)}g.fillStyle='#7a1230';g.fillRect(-14,14,28,13);g.fillStyle='#fff';for(let i=-12;i<12;i+=6)g.fillRect(i,14,4,4)}
 handLine(g,0,0,k<.5?PI/2+.5:G.T*.3,26,4,'#f2314f');handLine(g,0,0,k<.5?PI/2-.3:G.T*.05,18,4,'#3a1840');g.restore()}
function drawTower(g,cx,cy){const t=G.W.tow,x=round(t.x-cx),y=round(t.y-cy);if(x<-180||x>G.cam.w+180)return;g.drawImage(AL.tower,x-130,y-616+FH);const A0=G.W.al;if(A0.st==='sleep'||A0.st==='wake'){const w=A0.st==='wake',s=w?sin(G.T*2)*min(4,A0.t*.1):0;alarmist(g,x+s,y-462+FH,w&&A0.t>12?1:0,0,w);
  if(!w)for(let i=0;i<3;i++){const q=(G.T*.008+i/3)%1,z=pixText('Z',q<.8?'#dfe8ff':'#8a9cf0',10+(i&1)*10);g.globalAlpha=min(1,(1-q)*2.4);g.drawImage(z,round(x+40+q*46+sin(q*9)*7),round(y-500+FH-q*60));g.globalAlpha=1}}
 else{g.fillStyle='#1b0a24';for(let i=0;i<9;i++)g.fillRect(x-30+i*7,y-466+FH+round(hash(i,3)*20)-10,5,20)}}
// ---------- what the alarm does to the ground: the same cloth, lit by the wrong light ----------
{const WARM=new Map(),ramp=['#1a0626','#3a0e3e','#6a1a50','#a02a50','#d04a4c','#f08a50','#ffc46a','#fff0c0'].map(u32),warm=c=>{let w=WARM.get(c);if(w===undefined){const l=((c&255)*.35+(c>>8&255)*.5+(c>>16&255)*.15)/255*7.6,i=min(6,floor(l));w=mix32(mix32(ramp[i],ramp[i+1],l-i),c,.16);WARM.set(c,w)}return w};
 const face=(x,y)=>{const px=floor(x/64),py=floor(y/64);if(hash(px+5,py+40)<.84)return 0;const a=(x-px*64)-31.5,b=(y-py*64)-31.5,d=hypot(a,b);if(d>27)return 0;if(d>23)return '#ffc46a';if(d>21)return'#3a0e3e';const A0=atan2(b,a),h=hash(px,py)*6;if(d>16&&abs(((A0+9.42)%(PI/6))-PI/12)>PI/12-.09)return'#6a1a50';if(d<15&&abs(atan2(sin(A0-h),cos(A0-h)))<1.4/max(1,d)*1.3)return'#a02a50';if(d<10&&abs(atan2(sin(A0-h*2),cos(A0-h*2)))<1.8/max(1,d))return'#3a0e3e';return'#f6c890'},FC={};
 const hot=(x,y,d)=>{if(d>24&&d<300){const f=face(x,y);if(f)return FC[f]=FC[f]||u32(f)}return warm(QC&&MAT.quilt(x,y,d))};
 MAT.brass=hot;MAT.alarm=(x,y,d)=>{const q=clamp((x-AL.d0)/1500,0,1);return q<=0||hash(floor(x/32),floor(y/32)+77)*.84+.08>q?MAT.quilt(x,y,d):hot(x,y,d)};AL.d0=1e9;
 LOOK.brass={...LOOK.quilt,dark:u32('#1a0626'),f1:u32('#f08a50'),f0:u32('#ffc46a'),rim:u32('#d04a4c'),l0:u32('#6a1a50'),l1:u32('#a02a50'),seam:u32('#2a0830')};LOOK.alarm={...LOOK.quilt}}
MATOF.bell='brass';
// ---------- clockwork ----------
Object.assign(Build.prototype,{
 // a platform that goes where f says: f(t) is the middle of it
 mover(len,f,o={}){const n=round(len/8),s=new Surface(0,Array(n+1).fill(0),{kind:'isle',...o}),q=f(0);s.x0=q[0]-len/2;s.x1=s.x0+n*8;s.dy=q[1];this.W.surfaces.push(s);(this.W.movers=this.W.movers||[]).push({s,f,len});return s},
 pendulum(dx,dy,L,amp,sp,ph){const X=this.x+dx,Y=this.y+dy,an=t=>sin(t*sp+ph)*amp;this.mover(128,t=>[X+sin(an(t))*L,Y+cos(an(t))*L],{rest:0});(this.W.pend=this.W.pend||[]).push({x:X,y:Y,L,an});return this},
 wheel(dx,dy,r,n,sp){const X=this.x+dx,Y=this.y+dy;for(let i=0;i<n;i++)this.mover(112,t=>[X+cos(t*sp+i/n*TAU)*r,Y+sin(t*sp+i/n*TAU)*r]);(this.W.wheels=this.W.wheels||[]).push({x:X,y:Y,r,n,sp});return this},
 // a clock nobody has wound. Circle it, and its long hand comes down as a bridge
 clock(dx,dy,x0,y0,x1,y1){const q={x:this.x+dx,y:this.y+dy,r:72,k:0,laps:0,a:[this.x+x0,this.y+y0],b:[this.x+x1,this.y+y1]},X0=round(q.a[0]/8)*8,n=round((q.b[0]-X0)/8),s=new Surface(X0,Array.from({length:n+1},(_,i)=>lerp(q.a[1],q.b[1],i/n)),{kind:'hand',off:true,join:1,hand:1});q.s=s;this.W.surfaces.push(s);(this.W.clocks=this.W.clocks||[]).push(q);return this}});
// circles drawn round a clock wind it
{const c0=Sketch.prototype.cast;Sketch.prototype.cast=function(raw){const W=G.W;if(W&&W.clocks&&raw.length>6&&G.mode==='play'){const s=strokeStats(raw),T=abs(s.turn),cx=(s.x0+s.x1)/2,cy=(s.y0+s.y1)/2;if(T>TAU*.66&&s.L>150)for(const q of W.clocks)if(!q.won&&hypot(cx-q.x,cy-q.y)<100&&s.x0<q.x-8&&s.x1>q.x+8&&s.y0<q.y-8&&s.y1>q.y+8){
   q.won=1;q.t=0;q.laps=max(1,round(T/TAU));q.d=sign(s.turn);G.ink=100;G.used.add('circle');G.words.push({kind:'circle',p:s.p.map(z=>[z[0]-s.x0,z[1]-s.y0]),w:s.w,h:s.h});G.score+=500*q.laps;Snd.sfx('magic');say('WOUND ×'+q.laps,'');for(let i=0;i<q.laps*6&&i<30;i++)W.rings.push({x:q.x,y:q.y-20,vx:(hash(i,1)-.5)*6,vy:-4-hash(i,2)*4,loose:300});
   // he does it himself: once round the rim, pushing the hand
   const h=heroC(),d=q.d,p=[h],a0=atan2(h[1]-q.y,h[0]-q.x);for(let i=0;i<=44;i++){const a=a0+d*i/44*TAU*min(3,q.laps);p.push([q.x+cos(a)*88,q.y+sin(a)*88])}p.push([h[0],h[1]-30]);this.go('circle',p,{max:15,exit:[1.5,-2]});if(this.run)this.run.free=1;return}}return c0.call(this,raw)}}
function tickWorks(W,a){
 for(const m of W.movers||[]){const s=m.s,q=m.f(G.wt),ox=s.x0,oy=s.dy;s.x0=q[0]-m.len/2;s.x1=s.x0+(s.ys.length-1)*8;s.dy=q[1];if(a.lane===s){a.x+=s.x0-ox;a.y+=s.dy-oy}}
 for(const q of W.clocks||[])if(q.won&&q.k<1){q.t++;if(q.t>24)q.k=min(1,q.k+.022);if(q.t%7===0)Snd.sfx('star',q.t/7|0);if(q.k>=1){q.s.off=false;G.shake=9;Snd.sfx('boom');Snd.sfx('bell');spark(q.b[0],q.b[1],18,['#ffc83d','#fff'],4)}}
 for(const e of W.ents)if(e.k==='tick'&&!e.dead&&abs(e.x-a.x)<620){const u=(e.t%64)/64;if(u<.02&&abs(e.x-a.x)<420)Snd.sfx('hop');e.dir=abs(e.x-a.x)<330?sign(a.x-e.x):cos(e.t*.01)>0?1:-1;const nx=e.x+(u<.6?e.dir*1.3:0),f=W.floorAt(nx);if(abs(f-e.hy)<60&&abs(nx-e.hx)<190)e.x=nx;const g0=W.floorAt(e.x);e.y=(g0<VOID/2?g0:e.hy)-20-(u<.6?sin(u/.6*PI)*34:0)}
 if(W.sky2)G.mood=toward(G.mood||0,W.moodT||0,.011);if(W.al)tickAl(W,a);nextAct(a)}
function tickAl(W,a){const q=W.al;q.t++;if(q.st==='sleep'){if(W.chapAl&&a.x>W.tow.x-210){q.st='wake';q.t=0;Snd.play(null);Snd.sfx('bell')}return}
 if(q.st==='wake'){if(q.t===1||q.t===18||q.t===34){Snd.sfx('bell');G.shake=6+q.t*.15}if(q.t%5===0)spark(W.tow.x+(Math.random()-.5)*120,W.tow.y-400+FH,2,['#8c3a7c','#4a3596','#ffc83d'],3,{g:.2,s:4,l:50});
  if(q.t===52){q.st='fly';q.t=0;q.x=q.ox=W.tow.x;q.y=q.oy=W.tow.y-462+FH;W.moodT=1;Snd.sfx('boom');G.shake=16;G.flash=.35;for(let i=0;i<6;i++)spark(W.tow.x,W.tow.y-462+FH,8,['#ffc83d','#8c3a7c','#fff'],7,{g:.2,s:4,l:60});Snd.play('lull2');card('LULLABY HILLS','Act 2. He is awake now')}return}
 q.ox=q.x;q.oy=q.y;
 if(q.st==='fly'){q.x+=3+q.t*.16;q.y+=-5+q.t*.02+sin(q.t*.2)*3;if(q.t%4===0)spark(q.x-30,q.y,2,['#ffc83d','#fff'],2);if(q.t>110)q.st='away'}
 if(q.st==='away')for(const r of W.raids||[])if(!r.used&&a.x>r.x){r.used=1;q.st='raid';q.t=0;q.x=q.ox=a.x-520;q.y=q.oy=a.y-330;q.by=a.y-235;Snd.sfx('bell')}
 if(q.st==='raid'){q.x=lerp(q.x,a.x+lerp(-60,330,smooth(q.t/260))+a.speed*10,.05)+a.speed*.9;q.y=lerp(q.y,min(q.by,a.y-190)+sin(q.t*.08)*18,.05);if(q.t>50&&q.t<270&&q.t%30===0){W.bombs.push({x:q.x,y:q.y+40,ox:q.x,oy:q.y+40,vx:a.speed*.55+(hash(q.t,3)-.5)*2,vy:-1,t:0});Snd.sfx('bell')}if(q.t>300){q.st='fly';q.t=30}}
 const h=heroC();for(const b of W.bombs){b.ox=b.x;b.oy=b.y;b.t++;b.vy+=b.back?0:.13;b.x+=b.vx;b.y+=b.vy;const f=W.floorAt(b.x);if(!b.back){for(const s of W.surfaces)if(s.rail&&!s.off&&s.has(b.x)&&abs(s.at(b.x)-b.y)<14){b.back=1;break}if(G.sk.run&&hypot(b.x-h[0],b.y-h[1])<40)b.back=1;if(b.back){Snd.sfx('spring');G.shake=4;spark(b.x,b.y,12,INKC,4)}
    else{if(hypot(b.x-h[0],b.y-h[1])<25&&hurt(b.x))b.dead=1;if(b.y>f-12){b.n=(b.n||0)+1;if(b.n>2)b.dead=1;b.y=f-12;b.vy=-3.6;Snd.sfx('hop');spark(b.x,f-4,8,['#ffc83d','#fff'],3)}}}
   else{const d=hypot(q.x-b.x,q.y-b.y)||1;b.vx=(q.x-b.x)/d*12;b.vy=(q.y-b.y)/d*12;if(d<50){b.dead=1;Snd.sfx('hit');Snd.sfx('boom');G.shake=10;pop(q.x,q.y-70,'RETURNED',"#8ff6ff",20);G.score+=1000;for(let i=0;i<8;i++)W.rings.push({x:q.x,y:q.y,vx:(i-3.5)*.8,vy:-4,loose:280});if(q.st==='raid'){q.st='fly';q.t=20}}}
  if(b.t>400)b.dead=1}W.bombs=W.bombs.filter(b=>!b.dead)}
function worksBack(g,cx,cy,w,h){const W=G.W,T=G.T;if(W.tow)drawTower(g,cx,cy);
 for(const q of W.wheels||[]){const x=round(q.x-cx),y=round(q.y-cy);if(x<-q.r-90||x>w+q.r+90)continue;for(let i=0;i<q.n;i++)handLine(g,x,y,G.wt*q.sp+i/q.n*TAU,q.r,6,'#2b1030'),handLine(g,x,y,G.wt*q.sp+i/q.n*TAU,q.r,2,'#ffc83d');for(let i=0;i<90;i++){const a=i/90*TAU+G.wt*q.sp;g.fillStyle=i%15===0?'#fff3b0':i&1?'#c4611a':'#ffc83d';g.fillRect(round(x+cos(a)*(q.r-26))-2,round(y+sin(a)*(q.r-26))-2,i%15===0?7:5,i%15===0?7:5)}g.drawImage(AL.face,x-75,y-75);handLine(g,x,y,G.wt*q.sp*8,36,4,'#f2314f');handLine(g,x,y,G.wt*q.sp,24,5,'#3a1840')}
 for(const q of W.pend||[]){const x=round(q.x-cx),y=round(q.y-cy);if(x<-q.L-80||x>w+q.L+80)continue;const a=PI/2-q.an(G.wt);handLine(g,x,y,a,q.L,6,'#2b1030');handLine(g,x,y,a,q.L,3,'#ffc83d');g.drawImage(AL.bob,round(x+cos(a)*(q.L+20))-28,round(y+sin(a)*(q.L+20))-10);g.drawImage(AL.face,x-38,y-38,75,75);handLine(g,x,y,-PI/2+G.wt*.02,18,3,'#f2314f')}
 for(const q of W.clocks||[]){const x=round(q.x-cx),y=round(q.y-cy);if(x<-420||x>w+420)continue;const k=q.k,A1=atan2(q.b[1]-q.a[1],q.b[0]-q.a[0]),L=hypot(q.b[0]-q.a[0],q.b[1]-q.a[1]),an=lerp(-PI/2+.06,A1,k<1?smooth(k)+sin(k*PI*3)*.03*(1-k):1),X=round(q.a[0]-cx),Y=round(q.a[1]-cy)+5;
  g.fillStyle='#2b1030';g.fillRect(x-7,y+50,14,round(W.floorAt(q.x)-q.y-50));g.fillStyle='#ffc83d';g.fillRect(x-4,y+50,4,round(W.floorAt(q.x)-q.y-50));g.drawImage(AL.face,x-75,y-75);const sp=q.won?q.d*min(q.t,60)*.35:0;handLine(g,x,y,-PI/2+sp,40,5,'#f2314f');handLine(g,x,y,.4+sp*.2,26,6,'#3a1840');
  const M=L;for(let i=0;i<M;i+=3){const W1=10+((i/M>.86)?(1-i/M)*90:i%48<4?5:0);g.fillStyle='#2b1030';g.fillRect(round(X+cos(an)*i-2),round(Y+sin(an)*i-W1/2),5,round(W1))}for(let i=0;i<M;i+=3){const W1=5+((i/M>.86)?(1-i/M)*70:0);g.fillStyle=i%48<5?'#fff3b0':k<1&&!q.won?'#c48a3a':'#ffc83d';g.fillRect(round(X+cos(an)*i-1),round(Y+sin(an)*i-W1/2),4,round(W1))}
  if(!q.won){for(let i=0;i<30;i++){const a=i/30*5+T*.035,s=i/30;g.fillStyle=`rgba(255,226,122,${s})`;g.fillRect(round(x+cos(a)*90)-2,round(y+sin(a)*90)-2,4,4)}}}}
function worksFront(g,cx,cy,w,h){const W=G.W;for(const e of W.ents)if(e.k==='tick'&&!e.dead&&e.x>cx-40&&e.x<cx+w+40)g.drawImage(AL.tick[(e.t>>3)&1],round(e.x-cx-23),round(e.y-cy-24));
 const q=W.al;if(q&&(q.st==='fly'||q.st==='raid')){const x=q.x-cx,y=q.y-cy;if(x>-100&&x<w+160)alarmist(g,x,y,1,sin(q.t*.1)*.14,1)}
 for(const b of W.bombs||[]){if(!A.bellet)continue;g.globalCompositeOperation='lighter';g.drawImage(A.glow[b.back?'cyan':'pink'],round(b.x-cx-36),round(b.y-cy-36),72,72);g.globalCompositeOperation='source-over';g.save();g.translate(round(b.x-cx),round(b.y-cy));g.rotate(sin(b.t*.3)*.5);g.drawImage(A.bellet,-20,-20);g.restore()}}
function padWorks(g){const W=G.W;for(const q of W.clocks||[]){const u=w2p(q.x,q.y),r=70*Pad.s;g.strokeStyle=q.won?'#eaf0ff':'#ffd45c';g.lineWidth=q.won?2.4:3.4;g.beginPath();g.arc(u[0],u[1],r,0,TAU);g.moveTo(u[0],u[1]);g.lineTo(u[0],u[1]-r*.6);g.stroke();if(!q.won){const a=G.T*.05;g.beginPath();g.arc(u[0],u[1],r*1.3,a,a+4.6);g.stroke();const X=u[0]+cos(a+4.6)*r*1.3,Y=u[1]+sin(a+4.6)*r*1.3;g.fillStyle='#ffd45c';g.beginPath();g.arc(X,Y,6,0,TAU);g.fill()}}
 for(const b of W.bombs||[]){const u=w2p(b.x,b.y);g.fillStyle=b.back?'#8ff6ff':'#ff5a6e';g.beginPath();g.arc(u[0],u[1],8,0,TAU);g.fill()}if(W.tow){const u=w2p(W.tow.x,W.tow.y),s=Pad.s;g.strokeStyle='#eaf0ff';g.lineWidth=2.4;g.beginPath();g.moveTo(u[0]-76*s,u[1]);g.lineTo(u[0]-68*s,u[1]-(400-FH)*s);g.moveTo(u[0]+76*s,u[1]);g.lineTo(u[0]+68*s,u[1]-(400-FH)*s);g.arc(u[0],u[1]-(462-FH)*s,60*s,.5,TAU+.5);g.stroke()}}
function works(W){bakeTower();W.step=a=>tickWorks(W,a);W.back=worksBack;W.front=worksFront;W.bombs=[];return W}
// ---------- ACT TWO: the same hills, after the alarm ----------
Object.assign(ROADS,{tick:{len:10200,theme:'bell',song:'road',c0:['#6a1a50','#3a0e3e'],c1:['#ffc46a','#a02a50'],edge:'#ffe9a0',side:'#2a0830',fog:'#c04a58',title:'THE MINUTE HAND'}});SHAPES.length;SIGN.tick='strike';
SECRETS.lull2=[[3050,'halo','THE SILENT BELL'],[6350,'attic','THE LOST HOUR'],[8700,'stair','THE LONG NIGHT']];
{const l0=LEVELS.lull;LEVELS.lull=()=>{const W=l0();works(W);W.al={st:'sleep',t:0};return W}}
LEVELS.lull2=()=>{const b=new Build('lull',2300,1750),W=b.W,ring=(x,y,r,a0=-2.6)=>Array.from({length:30},(_,i)=>{const a=a0+i/29*TAU;return[x+cos(a)*r,y+sin(a)*r]});W.mat='alarm';AL.d0=1750;
 b.flat(1900);W.tow={x:980,y:b.y};W.join={x:980,y:b.y};b.lamp(-240);b.line(-700,-24,-420,-24,7);
 // down into it
 b.slope(300,110);b.line(-260,-110,-20,-30,7);b.ent('tick',120,-20);b.ent('tick',420,-20);b.flat(300).hill(360,70);b.ent('tick',-90,-20);b.plat(-420,-150,160);b.line(-400,-190,-280,-190,5);b.ent('jar',-340,-176);
 // the first clock: wind it and the hand comes down
 b.flat(420).lamp(-330);b.demo(-340,40,'DRAW A CIRCLE. WIND THE CLOCK',ring(-120,-150,92));b.clock(-120,-150,-44,-4,604,-58);b.pit(600,290);b.ent('pillow',-570,290,{p:13.6});b.ent('pillow',-28,290,{p:14.4});b.line(-420,250,-160,250,7);b.ent('moth',-300,170);b.plat(-380,-250,160);b.ent('jar',-300,-276);
 b.step(-60).flat(300);b.ent('boost',-120,0);b.loop(84).flat(160);b.ent('tick',-60,-20);
 // pendulums over the gorge. Ride them, or draw across
 b.slope(260,-70).flat(200).lamp(-70);b.line(40,-60,160,-90,4);b.trail('loops',20,-100,1020,-130,210,{soft:1});b.pit(1040,330);b.pendulum(-790,-330,330,.72,.021,0);b.pendulum(-270,-330,330,.72,.021,2.2);b.ent('pillow',-1012,330,{p:15});b.ent('pillow',-520,330,{p:15});b.ent('pillow',-28,330,{p:15});b.ent('moth',-760,180);b.ent('moth',-260,180);b.line(-900,290,-620,290,7);
 b.flat(260).lamp(-150);b.ent('owl',-40,0);
 // the minute hand
 b.flat(260);W.trig.push({x:b.x-120,k:'road',cfg:'tick',to:b.x+80});b.flat(340).lamp(-120);
 // the big wheel: step on, get carried up the cliff
 b.flat(620);b.wheel(-250,-292,205,4,.0115);b.line(-250,-50,-250,-50,1);for(let i=0;i<10;i++){const a=i/10*TAU;b.ring(-250+b.x+cos(a)*150,b.y-292+sin(a)*150)}b.step(-330).flat(300).lamp(-200);b.ent('tick',-60,-20);b.star(-60,-260,'THE ROOSTER',[[-40,40],[-50,6],[-28,-8],[-30,-40],[-10,-30],[0,-48],[14,-26],[34,-20],[18,-4],[46,10],[20,40]]);
 b.hill(380,70).slope(360,170);b.ent('boost',-320,-130,{hid:1});b.loop(88).flat(60).loop(88).flat(120);b.ent('snail',-50,0,{r:40});b.wall(0).flat(160);
 // second clock: the hand is a ramp into the sky
 b.flat(340).lamp(-280);b.demo(-280,60,'DRAW A CIRCLE. WIND THE CLOCK',ring(-90,-150,92));b.clock(-90,-150,-20,-4,420,-236);b.plat(420,-240,240);b.ent('jar',560,-266);b.trail('heart',640,-290,1180,-330,220,{soft:1});b.plat(1120,-270,200);b.line(1140,-310,1300,-310,5);
 b.pit(300,260);b.ent('pillow',-260,260,{p:13.4});b.ent('pillow',-28,260,{p:13.4});b.flat(260);b.ent('tick',-140,-20);b.ent('owl',-40,0);b.pit(340,260);b.ent('pillow',-300,260,{p:13.4});b.ent('pillow',-28,260,{p:13.4});b.plat(-230,-50,120,{mv:[0,60,.02]});b.flat(300).lamp(-60);
 // run
 b.slope(620,260);b.line(-520,-230,-60,-50,10);b.ent('boost',-440,-200,{hid:1});b.loop(92).flat(200);b.hill(420,80).slope(340,120);b.flat(1900);b.line(-1500,-24,-1100,-24,9);
 W.raids=[{x:2900},{x:b.x-5200},{x:b.x-2900}];b.done();works(W);W.start=[520,1750];W.al={st:'sleep',t:0};W.chapAl=1;W.sky2=['lull','bell'];W.moodT=0;W.next={id:'bell',x:b.x-800,at:290,then:startAlarmist};return W};
function startAlarmist(){G.boss=new Alarmist();G.lockCam=null;G.mood=1;Snd.play('bell');card('THE ALARMIST','He hates that you are asleep')}
{const b0=LEVELS.bell;LEVELS.bell=()=>{const W=b0();W.join={x:410,y:700};W.open=1;W.sky2=['lull','bell'];W.moodT=1;W.step=a=>{G.mood=toward(G.mood||0,W.moodT,.011)};return W}}
SONGS.lull2={...SONGS.lull,bpm:160,dr:{k:'x...x...x...x.x.',s:'....x..x....x.xx',h:'x.xxx.xxx.xxx.xx'}};
