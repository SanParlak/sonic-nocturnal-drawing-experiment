'use strict';
// ---------- RING TRAILS: a line of rings is a sentence somebody left in the air. Trace it and he runs it at the speed of light ----------
MOVES.trail='LIGHT SPEED DASH';
// Every shape goes from [0,0] to [1,0] on a sheet one unit wide and one unit tall, up is negative.
const tsin=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
const TRAIL={
 swoop:[[0,0],[.2,.06],[.42,-.06],[.52,-.4],[.56,-.8],[.7,-1],[.88,-.9],[1,-.72]],
 loop:[[0,0],[.26,-.03],[.5,-.24],[.65,-.6],[.6,-.95],[.47,-1],[.38,-.78],[.42,-.4],[.56,-.12],[.78,0],[1,0]],
 loops:[[0,0],[.16,-.05],[.32,-.36],[.39,-.76],[.33,-1],[.24,-.9],[.21,-.5],[.3,-.12],[.5,-.02],[.66,-.2],[.79,-.6],[.77,-.95],[.68,-1],[.61,-.72],[.65,-.3],[.78,-.05],[1,0]],
 wave:tsin(16,t=>[t,-sin(t*TAU*1.5)*.5*sin(t*PI)**.5]),
 cork:tsin(34,t=>{const a=t*TAU*2.5,k=min(1,t*5)*min(1,(1-t)*5);return[t*.62+.19*(1-cos(a))*k+t*.38,-sin(a)*.12*k]}),
 heart:[[0,0],[.18,-.02],[.4,.06],[.24,-.34],[.17,-.72],[.28,-.98],[.42,-.9],[.5,-.64],[.58,-.9],[.72,-.98],[.83,-.72],[.74,-.34],[.52,.1],[.64,.16],[.84,.06],[1,0]],
 star:[[0,0],[.18,.02],[.32,-.42],[.46,-1],[.6,-.45],[.74,.04],[.5,-.3],[.2,-.62],[.46,-.63],[.82,-.62],[.56,-.32],[.38,-.04],[.62,.12],[.86,.05],[1,0]],
 zig:[[0,0],[.5,-.02],[.86,-.02],[.94,-.1],[.8,-.2],[.4,-.26],[.12,-.32],[.08,-.42],[.24,-.48],[.6,-.52],[.88,-.6],[.92,-.7],[.8,-.8],[.5,-.86],[.44,-.96],[.62,-1.02],[1,-1]],
 ribbon:[[0,0],[.2,-.26],[.42,-.12],[.52,.26],[.44,.46],[.31,.3],[.38,-.04],[.62,-.32],[.86,-.24],[1,0]],
 dive:tsin(40,t=>{const a=t*TAU*2.2,k=min(1,t*6)*min(1,(1-t)*4);return[t+.42*sin(a)*k,-(1-cos(a))*.0]}),
 up:tsin(40,t=>{const a=t*TAU*2,k=min(1,t*6)*min(1,(1-t)*3);return[t*t*1+.36*sin(a)*k,-t]}),
 helix:tsin(46,t=>{const a=t*TAU*3;return[.5+cos(a+PI)*.5*(1-t*.45)+t*.0-.0,-t*.94-sin(a)*.1]})};
Object.assign(Build.prototype,{
 // trail(shape, from, to, height): the shape is hung between the two points
 trail(sh,dx,dy,ex,ey,h,o={}){const X=this.x+dx,Y=this.y+dy,w=ex-dx,ry=ey-dy,S=TRAIL[sh]||[[0,0]],n=S.length-1,raw=spline(o.pts?o.pts.map(p=>[this.x+p[0],this.y+p[1]]):S.map((p,i)=>[X+p[0]*w,Y+p[1]*h+ry*(o.lin?i/n:smooth(i/n))])),p=resample(raw,6),W=this.W;p.push(raw[raw.length-1]);
  const t={sh,p,len:p.length*6,rings:[],lit:0,cool:0,...o},m=max(6,round(t.len/(o.gap||36)));for(let i=0;i<m;i++){const q=p[min(p.length-1,round((i+.5)/m*(p.length-1)))],r={x:q[0],y:q[1],tr:t,k:i/m,bk:o.back&&o.back((i+.5)/m)?1:0};t.rings.push(r);W.rings.push(r)}
  const b=[1e9,1e9,-1e9,-1e9];for(const q of p){b[0]=min(b[0],q[0]);b[1]=min(b[1],q[1]);b[2]=max(b[2],q[0]);b[3]=max(b[3],q[1])}t.box=b;W.trails=W.trails||[];const l=W.trails[W.trails.length-1];if(l&&l.chain)t.prev=l;W.trails.push(t);return this},
 // round and round something tall: C is its middle, r its half width, a0 where on the circle it starts (-1 left, 1 right)
 wind(C,r0,r1,y0,y1,turns,a0,o={}){const f=t=>a0*PI/2+a0*-1*t*turns*TAU,pts=tsin(max(12,ceil(turns*18)),t=>{const a=f(t),q=lerp(r0,r1,t);return[C+sin(a)*q,lerp(y0,y1,t)+cos(a)*q*.16*min(1,t*6,(1-t)*6)]});return this.trail('wind',pts[0][0],y0,pts[pts.length-1][0],y1,1,{pts,soft:1,back:t=>cos(f(t))<-.05,...o})},
 // a hole nobody can jump: falling in puts you back on the edge
 hole(l,d,o={}){(this.W.holes=this.W.holes||[]).push({x0:this.x,x1:this.x+l,y:this.y+(o.at||300),...o});return d?this.pit(l,d):this.gap(l)},
 // rings that are not there yet: fn hangs the trails, and they stay dark until somebody finds the switch
 secret(fn){const W=this.W,n=(W.trails=W.trails||[]).length;fn();const l=W.trails.slice(n);if(l[0])l[0].prev=null;for(const t of l){t.hid=1;for(const r of t.rings)r.hid=1}return l},
 // a neon bird nobody has switched on. Touch it and it shows you something
 flam(dx,dy,fn){const f={x:this.x+dx,y:this.y+dy};(this.W.flams=this.W.flams||[]).push(f);f.tr=this.secret(fn);return this},
 // the ordinary way out. The emerald is somewhere else, higher up
 exit(dx){this.W.exit={x:this.x+dx,y:this.y,t:0};return this},
 gem(dx,dy,i){this.W.gem={x:this.x+dx,y:this.y+dy,i};return this}});
const showTrail=l=>{for(const t of l){t.hid=0;for(const r of t.rings)r.hid=0}};
const trTol=()=>max(32,20/(Pad.s||1));
// the trail he could dash along from here
function trailNow(){const W=G.W;if(!W||!W.trails||G.mode!=='play'||G.busy)return null;if(Pad.pen&&Pad.pen.moved&&G.tr)return G.tr;if(G.sk.run)return null;const h=heroC();let b=null,bd=290;for(const t of W.trails){if(t.hid||t.prev&&G.sk.hang<=0&&!t.solo)continue;for(let i=0;i<t.p.length*.12;i+=4){const d=hypot(t.p[i][0]-h[0],(t.p[i][1]-h[1])*1.2);if(d<bd){bd=d;b=t}}}return b}
function readTrail(raw){const t=G.tr;if(!t||raw.length<4)return null;const p=resample(raw,8);if(p.length<4)return null;const T2=trTol()**2,n=t.p.length;let c=0,pre=0,miss=0,live=true,m=0;for(let i=0;i<n;i+=2){m++;let ok=false;for(const q of p){const dx=q[0]-t.p[i][0],dy=q[1]-t.p[i][1];if(dx*dx+dy*dy<T2){ok=true;break}}if(ok){c++;miss=0;if(live)pre=i}else if(++miss>7)live=false}
 const cov=c/m,back=hypot(p[0][0]-t.p[0][0],p[0][1]-t.p[0][1])>hypot(p[p.length-1][0]-t.p[0][0],p[p.length-1][1]-t.p[0][1])+60&&!t.closed;return{t,cov,pre:pre/n,full:cov>.72,part:!back&&pre/n>.2&&cov>.2}}
const lightRings=()=>{const t=G.tr,q=Pad.pen;if(!t||!q||!q.moved)return;const T=trTol(),n=q.w.length;for(let j=max(q.tl||0,0);j<n;j++){const a=q.w[j];for(const r of t.rings)if(!r.on&&hypot(r.x-a[0],r.y-a[1])<T){r.on=1;t.lit++;Snd.sfx('star',min(16,t.lit>>1));spark(r.x,r.y,4,['#fff','#ffe27a'],1.6,{g:0})}}q.tl=n};
const dimRings=()=>{for(const t of G.W.trails||[])if(t.lit){t.lit=0;for(const r of t.rings)r.on=0}};
{const S=Sketch.prototype,read0=S.read,cast0=S.cast,end0=S.end,go0=S.go,step0=S._custom_state,tap0=S.tap,flick0=S.flick;
 S.read=function(raw){const q=readTrail(raw);if(q&&(q.full||q.part)){const s=strokeStats(raw);s.kind='trail';s.mode='trail';s.hits=[];s.tq=q;return s}return read0.call(this,raw)};
 S.cast=function(raw){const q=readTrail(raw);if(!q||!q.full&&!q.part){dimRings();const r=cast0.call(this,raw);return r}
  const t=q.t,s=strokeStats(raw),h=heroC(),a=this.a;G.words.push({kind:'rings',p:s.p.map(z=>[z[0]-s.x0,z[1]-s.y0]),w:s.w,h:s.h});for(const r of t.rings)r.got=0;dimRings();
  const end=q.full?t.p.length:max(4,ceil(q.pre*t.p.length)),pts=t.p.slice(0,end);this.go('trail',[h,...pts],{max:20});const r=this.run;if(!r)return;r.v=13;r.tr=t;r.free=1;r.full=q.full;t.cool=0;t.used=(t.used||0)+1;t.tries=q.full?0:(t.tries||0)+1;G.ink=min(100,G.ink+40);Snd.sfx('boost');G.shake=6;G.flash=.16;G.freeze=4;
  this.note('trail',q.full?MOVES.trail:'KEEP TRACING');G.used.delete('trail');G.used.add('rings')};
 S.go=function(...x){this.hang=0;return go0.apply(this,x)};
 S.flick=function(s){if(this.hang>0)this.hang=0;return flick0.call(this,s)};
 S.tap=function(p){if(this.hang>0||this.run&&this.run.kind==='trail')return;return tap0.call(this,p)};
 S.end=function(cut){const r=this.run,a=this.a;if(!r||r.kind!=='trail')return end0.call(this,cut);this.run=null;const t=r.tr,n=r.p.length,A=r.p[max(0,n-6)],B=r.p[n-1],l=hypot(B[0]-A[0],B[1]-A[1])||1,vx=(B[0]-A[0])/l,vy=(B[1]-A[1])/l;t.cool=200;this.flut=false;this.hop=0;G.ink=100;
  if(r.full){if(t.word)readWord(t,a);G.score+=500;G.wave={x:a.x,y:a.y,r:6};spark(a.x,a.y-18,30,['#fff','#ffe27a','#8ff6ff'],5,{g:.02});G.shake=7;Snd.sfx('boom');if(t.chain){this.hang=t.chain===1?480:t.chain;a.speed=vx*1.5;a.vy=0;a.ground=false;a.rolling=false;a.dir=1;Snd.sfx('magic');return}}
  if(t.soft&&r.full){a.launch(clamp(vx*3,-1.6,1.6),-1.5,false);return}
  a.cap=max(a.cap,10);a.launch(vx*(r.full?9:6.5),clamp(vy*8,-7.5,4),false);if(!r.full)a.vy=min(a.vy,-3.4)};
 S._custom_state=function(a){if(this.hang>0&&!this.run){if(!Pad.pen||!Pad.pen.moved)this.hang--;a.speed*=.93;a.x+=a.speed;a.vy=0;a.y+=sin(G.wt*.07)*.35;a.ground=false;a.rolling=false;a.hurt=max(a.hurt,2);if(G.wt%5===0)spark(a.x+(Math.random()-.5)*26,a.y-4,1,['#8ff6ff','#fff'],.8,{g:.03});return false}
  if(this.run&&this.run.kind==='trail'&&G.wt%2===0)spark(a.x,a.y-18,2,['#ffe27a','#fff','#8ff6ff'],2.4,{g:0});return step0.call(this,a)}}
// he keeps running, the sign keeps spinning
function tickExit(){const W=G.W,x=W.exit;x.t++;if(x.t===64){G.pose='win';say('MADE IT',W.gem&&!Rec.d.em2.includes(G.chap)?'THE EMERALD IS STILL UP THERE':'')}if(x.t===190)finishAct('part2')}
function updateTrails(W,a){
 for(const t of W.trails||[])if(t.cool>0&&--t.cool===0)for(const r of t.rings)if(r.got){r.got=0;r.ghost=1;r.mag=0}
 const run=G.sk.run;if(G.tr&&Pad.pen&&Pad.pen.moved)a.hurt=max(a.hurt,2); // nothing may touch him while he is tracing
 for(const q of W.holes||[])if(!run&&!(q.tr&&(q.tr.used||G.safe[1]>q.y))&&a.x>q.x0+(q.sea?-14:2)&&a.x<q.x1-(q.sea?-14:2)&&(a.y>q.y||a.lane&&a.lane.water)){if(q.sea)splash(a.x,q.y,18);Snd.sfx('slow');G.sk.hang=0;G.sk.drop=false;const n=min(3,G.rings);G.rings-=n;{const L=G.safe[3];if(L){const m=(L.x0+L.x1)/2;L.sunk=0;G.safe[0]=m;G.safe[1]=L.at(m)-(L.sink?20:0)}}const x=G.safe[2]?G.safe[0]:G.safe[0]-46;a.place(x,(G.safe[2]?G.safe[1]:min(W.floorAt(x),G.safe[1]))-4);a.hurt=70;a.lock=14;G.ink=100;G.stuck=(G.stuck||0)+1;spark(a.x,a.y-18,20,INKC,3);say('AGAIN','');return}
 // slipping off a climb: back to the last foothold, not all the way down
 for(const q of W.climbs||[])if(!run&&!a.ground&&G.safe[2]&&G.sk.hang<=0&&a.x>q[0]&&a.x<q[1]&&a.y>G.safe[1]+430&&G.safe[0]>q[0]&&G.safe[0]<q[1]){Snd.sfx('slow');G.sk.drop=false;a.place(G.safe[0],G.safe[1]-4);a.hurt=50;a.lock=10;G.ink=100;spark(a.x,a.y-18,20,INKC,3);say('AGAIN','');return}
 if(a.ground&&a.lane&&a.lane.rest)G.safe=[(a.lane.x0+a.lane.x1)/2,a.lane.at((a.lane.x0+a.lane.x1)/2),1,a.lane.mv||a.lane.cable?a.lane:0];
 for(const f of W.flams||[])if(!f.on&&hypot(a.x-f.x,a.y-18-f.y)<44){f.on=1;f.t=0;showTrail(f.tr);G.ink=100;G.score+=1000;Snd.sfx('secret');G.flash=.3;spark(f.x,f.y,40,['#ff5fb0','#fff','#5ff0e0'],4,{g:0,l:44});say('NEON',W.flams.filter(q=>q.on).length+' OF '+W.flams.length)}else if(f.on&&f.t<999)f.t++;
 {const x=W.exit;if(x&&!x.t&&!run&&!G.busy&&a.x>x.x-4&&a.x<x.x+90&&abs(a.y-x.y)<130){x.t=1;x.v=max(6,abs(a.speed));G.busy=true;a.hurt=0;Snd.sfx('star',6);Snd.sfx('spring');spark(x.x,x.y-60,24,['#ffe27a','#fff','#8ff6ff'],3)}}
 // the thing he came for
 const e=W.gem;if(e&&!e.got&&!G.busy){const h=heroC();if(hypot(h[0]-e.x,h[1]-e.y)<54){e.got=1;G.sk.run=null;G.sk.hang=600;a.place(e.x-10,e.y+22);a.ground=false;const id=G.chap;if(!P2ON.includes(id))return dreamGem(e);if(!Rec.d.em2.includes(id)){Rec.d.em2.push(id);Rec.save()}Snd.sfx('emerald');G.flash=1;G.shake=10;G.pose='win';for(let i=0;i<60;i++)spark(e.x,e.y,1,[EMC[e.i][0],EMC[e.i][2],'#fff'],6,{g:0,l:50});say('CHAOS EMERALD',Rec.d.em2.length+' OF 7');G.busy=true;setTimeout(()=>{if(G.W===W)finishAct('part2')},2100)}}}
function dreamGem(e){const n=EMR[e.i],l=Rec.lv(G.chap);l.gem=1;if(!Rec.d.em.includes(n))Rec.d.em.push(n);Rec.save();goldHero();G.sk.hang=90;G.rings+=10;G.ink=100;Snd.sfx('emerald');G.flash=1;G.shake=10;for(let i=0;i<60;i++)spark(e.x,e.y,1,[EMC[e.i][0],EMC[e.i][2],'#fff'],6,{g:0,l:50});say('CHAOS EMERALD',Rec.d.em.length+' OF 7')}
// where the paper should look so that the whole trail fits on it
// a finger on the first rings always means the line, even beside the thumbstick
const onFirst=(x,y)=>!!G.tr&&G.tr.p.slice(0,14).some(q=>{const z=w2p(q[0],q[1]);return hypot(z[0]-x,z[1]-y)<28});
function trailView(){const t=G.tr;if(!t)return null; // a dive starts at the top, clear of the stick, so it may use the whole pad
 const h=heroC(),b=t.box,x0=min(b[0],h[0])-40,x1=max(b[2],h[0])+40,y0=b[1]-40,y1=max(b[3],h[1])+44,low=Pad.stickTop||Gp.on||b[3]-t.p[0][1]>(b[3]-b[1])*.8?26:Pad.h<340?100:150,uh=Pad.h-low-14,s=clamp(min(Pad.w/(x1-x0),uh/(y1-y0)),.17,Pad.s0),my=14+uh/2;return{s,x:(x0+x1)/2,y:(y0+y1)/2-(my-Pad.h*Pad.cy)/s,k:max(Scr.near*.4,min(Scr.near*.86,Scr.w/(x1-x0),Scr.h/(y1-y0+30))),tx:(x0+x1)/2,ty:(y0+y1)/2}}
// ---------- what it looks like ----------
function drawTrails(g,cx,cy,w,h){const W=G.W,T=G.T;for(const t of W.trails||[]){if(t.hid)continue;const b=t.box;if(b[0]>cx+w+20||b[2]<cx-20||b[1]>cy+h+20||b[3]<cy-20)continue;const on=t===G.tr,run=G.sk.run&&G.sk.run.tr===t;if(run)continue;const n=t.p.length,hd=(T*2.6)%(n+60);
  for(let i=2;i<n;i+=2){const p=t.p[i],d=hd-i,q=d>0&&d<26?1-d/26:0;g.fillStyle=q>0?`rgba(255,255,255,${.35+q*.65})`:on?'rgba(255,226,122,.55)':'rgba(255,240,200,.28)';const s=t.word?3:q>.5?2:1;g.fillRect(round(p[0]-cx),round(p[1]-cy),s,s)}
  g.globalCompositeOperation='lighter';for(const r of t.rings){if(r.got||r.bk||r.x<cx-20||r.x>cx+w+20)continue;const d=hd/n-r.k,q=d>0&&d<.12?1-d/.12:0;if(r.on||q>.2)g.drawImage(r.on?A.glow.cyan:A.glow.gold,round(r.x-cx-30),round(r.y-cy-30),60,60)}g.globalCompositeOperation='source-over'}
 for(const f of W.flams||[])drawFlam(g,f,round(f.x-cx),round(f.y-cy),w);if(W.exit)drawExit(g,W.exit,round(W.exit.x-cx),round(W.exit.y-cy),w);
 const e=W.gem;if(e&&!e.got){const x=round(e.x-cx),y=round(e.y-cy+sin(T*.05)*4);if(x>-140&&x<w+140){g.globalCompositeOperation='lighter';g.globalAlpha=.8+sin(T*.09)*.2;g.drawImage(A.glow.big,x-110,y-110,220,220);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle=EMC[e.i][2];for(let i=0;i<8;i++){const a=i*TAU/8+T*.012,r0=30+sin(T*.1+i)*4;for(let k=0;k<9;k+=2)g.fillRect(round(x+cos(a)*(r0+k*3)),round(y+sin(a)*(r0+k*3)),k<5?2:1,k<5?2:1)}g.drawImage(A.em[e.i],x-26,y-24,51,48)}}}
// one line of glass tube, bent into a bird
const BIRD=[[-3,26],[-2,8],[-10,2],[-15,-6],[-8,-12],[4,-10],[9,-14],[4,-22],[2,-31],[9,-37],[15,-32],[14,-25]];
function drawFlam(g,f,x,y,w){if(x<-70||x>w+70)return;const T=G.T,on=f.on&&!(f.t<34&&hash(f.t>>1,3)<.45),p=f.sp=f.sp||resample(spline(BIRD),1);if(on){g.globalCompositeOperation='lighter';g.drawImage(A.glow.pink,x-52,y-58,104,104);g.globalCompositeOperation='source-over'}for(const[c,s,o]of on?[['#c81f78',5,0],['#ff7ac0',3,0],['#fff0fa',1,0]]:[['#1c1830',6,0],['#e0c8e8',2,0]]){g.fillStyle=c;for(const q of p)g.fillRect(round(x+q[0]-s/2),round(y+q[1]-s/2),s,s)}g.fillStyle=on?'#ffe27a':'#4a4458';g.fillRect(x+12,y-24,4,5);if(!on&&!f.on&&T%80<26){g.fillStyle=T%8<4?'#ff7ac0':'#a03a78';const q=p[(T*3)%p.length|0];g.fillRect(round(x+q[0]-1),round(y+q[1]-1),3,3)}}
// a street sign, and it cannot wait to be run past
function drawExit(g,e,x,y,w){if(x<-60||x>w+60)return;if(G.W.theme==='tokyo')return ticketGate(g,e,x,y);const t=e.t,s=t&&t<130?cos(t*.42*max(.25,1-t/150)):t?-1:1,W1=max(2,round(abs(s)*46)),bk=s<0,X=round(x-W1/2),Y=y-78;g.fillStyle='#1b1830';g.fillRect(x-3,y-46,6,46);g.fillStyle='#b9c0d0';g.fillRect(x-2,y-46,2,46);g.fillStyle='#141230';g.fillRect(X-2,Y-2,W1+4,38);g.fillStyle='#fff6dc';g.fillRect(X,Y,W1,34);g.fillStyle=bk?'#1f4fd0':'#1a8a6a';g.fillRect(X+(W1>8?2:0),Y+2,max(1,W1-4),30);if(W1>14){g.save();g.translate(x,Y+17);g.scale(W1/46,1);g.fillStyle='#fff';if(bk){doodle(g,'hero',0,8,.8,'#ffffff')}else for(let i=0;i<9;i++){g.fillRect(-15+i*2,-2,3,5);g.fillRect(4+i,-10+i,3,2);g.fillRect(4+i,10-i,3,2)}g.restore()}if(!t){g.fillStyle='#ffe27a';const k=G.T%60;if(k<30)for(let i=0;i<5;i++)g.fillRect(x-4+i,Y-18+i+(k>>3&1),9-i*2,1)}}
function padTrails(g){const W=G.W,T=G.T;if(W.life)padSurf(g);for(const f of W.flams||[]){const q=w2p(f.x,f.y);g.strokeStyle=f.on?'#ff7ac0':'rgba(255,122,192,'+(.35+.2*sin(T*.06))+')';g.lineWidth=f.on?4:2.5;g.lineCap='round';g.beginPath();for(const p of BIRD)g.lineTo(q[0]+p[0]*Pad.s*1.2,q[1]+p[1]*Pad.s*1.2);g.stroke()}
 if(W.exit){const q=w2p(W.exit.x,W.exit.y),s=Pad.s;g.strokeStyle='#a8f0a0';g.lineWidth=2.5;g.strokeRect(q[0]-22*s,q[1]-78*s,44*s,32*s);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0],q[1]-46*s);g.stroke()}
 for(const t of W.trails||[]){if(t.hid)continue;const b=t.box,c=Pad.cam;if(b[0]>c.x+Pad.w/Pad.s||b[2]<c.x-Pad.w/Pad.s)continue;const on=t===G.tr;g.lineCap=g.lineJoin='round';g.strokeStyle=on?'rgba(255,212,92,.5)':'rgba(255,212,92,.22)';g.lineWidth=on?trTol()*Pad.s*1.1:5;g.globalAlpha=on?.28:.6;g.beginPath();t.p.forEach((p,i)=>{if(i%2)return;const q=w2p(...p);i?g.lineTo(...q):g.moveTo(...q)});g.stroke();g.globalAlpha=1;
  for(const r of t.rings){if(r.got)continue;const q=w2p(r.x,r.y);g.strokeStyle=r.on?'#fff':'#ffd45c';g.lineWidth=r.on?3.4:2.4;g.beginPath();g.arc(q[0],q[1],min(r.on?8:on?6.5:4,Pad.s*15),0,TAU);g.stroke()}
  if(on&&!(Pad.pen&&Pad.pen.moved)){const q=w2p(...t.p[0]),k=(T%70)/70;g.strokeStyle='#fff';g.globalAlpha=1-k;g.lineWidth=2.5;g.beginPath();g.arc(q[0],q[1],8+k*20,0,TAU);g.stroke();g.globalAlpha=1;
   const u=(T%150)/110;if(u<1.1){const n=min(t.p.length-1,floor(u*t.p.length)),m=max(0,n-60);g.strokeStyle='#fff';g.lineWidth=4;g.globalAlpha=.85;g.beginPath();for(let i=m;i<=n;i+=2)g.lineTo(...w2p(...t.p[i]));g.stroke();const l=w2p(...t.p[n]);g.fillStyle='#fff';g.beginPath();g.arc(l[0],l[1],7,0,TAU);g.fill();g.globalAlpha=1}}}
 const e=W.gem;if(e&&!e.got){const q=w2p(e.x,e.y);gem(g,e.i,q[0],q[1],1.3+sin(T*.08)*.08,1)}}
// a line that follows the rings is already paid for
function trailInk(x,y){const t=G.tr;if(!t||G.mode!=='play')return false;const q=p2w(x,y),T=trTol()*1.35,h=heroC();if(hypot(q[0]-h[0],q[1]-h[1])<150)return true;for(let i=0;i<t.p.length;i+=3)if(hypot(t.p[i][0]-q[0],t.p[i][1]-q[1])<T)return true;return false}
// on the far side of something: draw it again, over him
function hidden2D(){const r=G.sk&&G.sk.run,t=r&&r.tr;return!!(t&&t.back&&t.back(clamp((r.d-hypot(r.p[0][0]-t.p[0][0],r.p[0][1]-t.p[0][1]))/t.len,0,1)))}
