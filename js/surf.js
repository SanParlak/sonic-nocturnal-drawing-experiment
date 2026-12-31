'use strict';
// ---------- ROUND AND ROUND: circles drawn at a loop wind it up. How many, and how fast, is how he leaves it ----------
Object.assign(Build.prototype,{
 // from here on this level's loops listen; the first one says so
 spin(label){this.W.spin=1;if(label)this.demo(-330,300,label,null);return this},
 // a hole in the water with somebody under it
 pod(x0,x1,n){(this.W.pods=this.W.pods||[]).push({x0:this.x+x0,x1:this.x+x1,y:this.y+66,n,t:0});return this},
 // the wave. An opening is [how far along, how high, how much it wanders]; no height means there is none, and he has to make one
 surf(l){const W=this.W,X=this.x,Y=this.y+66;W.surf={x0:X,x1:X+l,y:Y,on:0,rise:.3,z:0,tr:0,gap:250,wk:[],gates:[[900,190],[1560,262],[2220,172],[2780,270],[3090,120],[3930,210,62],[4620,0],[5230,130],[5500,275],[5770,150]].map(([x,h,m])=>({x:X+x,y0:Y-h,y:Y-h,h:h||0,m:m||0,r:16}))};
  (W.seas=W.seas||[]).push([X,X+l,Y]);(W.holes=W.holes||[]).push({x0:X+l-360,x1:X+l,y:Y-4,sea:1});
  const L=(a,b,t)=>this.demo(a,b,t,null);L(-420,1000,'DRAW THROUGH THE OPENING OR IT TAKES YOU');L(2420,2800,'BOTH, IN ONE LINE');L(3130,3800,'NOW PLAY. LOOPS, LEAPS, ANYTHING');L(3990,4640,'NO OPENING. CIRCLE THE WALL TO CUT ONE');
  for(const[x,h]of[[420,96],[1230,200],[1900,250],[2500,200],[5000,90]])for(let i=0;i<5;i++)this.ring(x+i*30+0,66-h-sin(i/4*PI)*26);
  for(let i=0;i<14;i++){const q=i/14*TAU;this.ring(3480+cos(q)*82,66-190+sin(q)*82)}
  return this.gap(l)}});
// the loop he could wind up from here
function loopNear(cx){const W=G.W,a=G.hero;if(!W||!W.spin||G.mode!=='play'||G.busy||!G.sk)return null;if(G.sk.lp)return G.sk.lp.L;if(G.sk.run)return null;const m=cx===undefined?a.x+60:cx;return W.loops.filter(L=>L.x-a.x<440&&a.x-L.x<250&&abs(a.y-L.y)<L.r*2.4+30).sort((p,q)=>abs(p.x+120-m)-abs(q.x+120-m))[0]||null}
function readLoop(raw){if(raw.length<6)return null;const s=strokeStats(raw),T=abs(s.turn),h=heroC(),cx=(s.x0+s.x1)/2,cy=(s.y0+s.y1)/2,L=loopNear(cx);if(!L)return null;if(T<TAU*.68||min(s.pos,s.neg)>max(s.pos,s.neg)*.35||s.L<90)return null;
 if(hypot(cx-L.x-120,cy-L.y+L.r*1.16)>L.r+130&&hypot(cx-h[0],cy-h[1])>150)return null;const q=Pad.pen||G.lastPen;let k=.6;if(q&&q.len){const w=q.len/min(Pad.w,640)/(max(120,q.last-q.t)/1000);k=clamp(w/(q.id==='gp'?1.1:3.6),.2,1.6)}
 s.kind='loop';s.mode='loop';s.L0=L;s.laps=clamp(round(T/TAU),1,12);s.k=k;s.word='LOOP ×'+s.laps;return s}

// wound up enough, he does not notice that the road has stopped
function skim(a,S){if(a.ground){S.skim--;return}if(S.run||a.speed<9||a.vy<0||a.y<S.skimY-6){if(a.speed<9)S.skim=0;return}if(G.W.floorAt(a.x)-a.y<36)return;a.vy=-.2;a.y=min(a.y,S.skimY+2);G.trail.push([a.x-6,a.y-16,13,'infinity']);if(G.T%2)spark(a.x-10,a.y+2,3,['#fff','#bff6f0','#8ff6ff'],3,{vx:-3,vy:-2,g:.12})}
// where the way up and the way down cross: that is where a lap begins and ends
function loopX(L){if(L.a)return;let b=1e9;for(let i=40;i<L.len*.45;i+=2)for(let j=L.len-40|0;j>L.len*.55;j-=2){const d=hypot(L.p[i][0]-L.p[j][0],L.p[i][1]-L.p[j][1]);if(d<b){b=d;L.a=i;L.b=j}}}
function windLoop(s){const S=G.sk,a=S.a,L=s.L0;loopX(L);const o=S.lp;if(o){o.laps+=s.laps;o.k=max(o.k,s.k)}else{S.run=null;S.lp={L,laps:s.laps,lap:0,k:s.k,v:max(5,abs(a.speed)),d:a.loop===L?a.dist:-1,t:0}}const q=S.lp;q.top=clamp(12+q.laps*1.5+q.k*7,14,34);
 a.lane=null;a.winding=0;a.hurt=0;G.freeze=3;G.shake=5;G.ink=100;Snd.sfx('boost');G.words.push({kind:'spiral',p:s.p.map(z=>[z[0]-s.x0,z[1]-s.y0]),w:s.w,h:s.h});say('LOOP ×'+q.laps,q.k>1.15?'FLAT OUT':q.k>.6?'FAST':'DRAW FASTER')}
function loopStep(a,S){const q=S.lp,L=q.L;q.t++;q.v=toward(q.v,q.top,.42);a.hurt=max(a.hurt,2);a.rolling=true;a.dir=1;a.vy=0;a.ground=true;
 if(q.d<0){const d=L.x-a.x;a.x+=clamp(d,-q.v,q.v);const f=G.W.floorAt(a.x);a.y=abs(f-a.y)<90?f:toward(a.y,f,14);a.angle=0;if(abs(d)<=q.v)q.d=0}
 else{q.d+=q.v;if(q.d>=L.b&&q.lap<q.laps-1){q.lap++;q.d=L.a+(q.d-L.b);G.rings+=2;Snd.sfx('ring',q.lap);Snd.sfx('spin',min(8,q.lap));G.shake=min(9,3+q.lap);pop(L.x+120,L.y-L.r*1.16+8,'×'+(q.lap+1),q.lap&1?'#ff8ac0':'#8ff6ff',20);spark(a.x,a.y-10,14,['#ff5fb0','#fff','#5ff0e0'],4,{g:0})}
  if(q.d>=L.len){a.x=L.x+L.w;a.y=L.y;S.lp=null;a.loop=null;a.angle=0;a.speed=min(28,q.v);S.skim=40+q.laps*22+q.k*30|0;S.skimY=L.y;a.cap=a.speed;a.rolling=true;G.flash=.25;G.shake=8;G.score+=200*q.laps;Snd.sfx('boom');Snd.sfx('boost');spark(a.x,a.y-14,34,['#fff','#ff8ac0','#8ff6ff','#ffe27a'],6,{vx:-4,g:.03});return}
  const p=L.at(q.d);a.x=p[0];a.y=p[1];a.angle=p[2]}
 G.trail.push([a.x+sin(a.angle)*16,a.y-cos(a.angle)*16,14,'infinity'])}

// ---------- THE WAVE ----------
const surfing=()=>{const S=G.W&&G.W.surf;return S&&S.on&&G.mode==='play'?S:null};
const nextWall=S=>S.gates.find(g=>!g.past);
function surfStart(S,a){S.on=1;S.t=0;S.p=null;S.vy=-3;S.hy=S.y-84;S.gap=250;S.ring=0;S.dead=0;S.wk=[];S.tr=0;S.ang=0;for(const g of S.gates){g.past=g.x<a.x;g.open=0;g.r=16;g.y=g.y0;g.f=0}a.lane=null;a.rolling=false;G.sk.hang=0;G.sk.flut=false;Snd.sfx('boost');splash(a.x,S.y,18)}
function surfEnd(S,a){S.on=0;S.p=null;S.done=1;a.launch(8.4,-8.4,false);a.cap=12;splash(a.x,a.y,26);Snd.sfx('spring');Snd.sfx('magic');G.flash=.3;G.score+=2000+S.tr*300;say('WAVE RIDDEN',S.tr?S.tr+(S.tr>1?' TRICKS':' TRICK'):'')}
function swallow(S,a){if(S.dead)return;S.dead=1;S.p=null;Pad.pen=null;G.shake=14;Snd.sfx('boom');Snd.sfx('slow');splash(a.x,a.y-10,40);say('SWALLOWED','');G.rings=G.rings>>1}
function surfOpen(g,S,y,r,pf){g.open=1;g.y=y;g.r2=r;S.gap=min(270,S.gap+(pf?80:55));G.score+=pf?500:200;Snd.sfx(pf?'magic':'star',4);G.shake=max(G.shake,5);for(let i=0;i<26;i++){const q=i/26*TAU;spark(g.x+cos(q)*r*.6,y+sin(q)*r,2,['#fff','#c8fff6','#5fe6e0'],3,{vx:cos(q)*2,vy:sin(q)*2,g:.05})}}
// the part of a stroke that comes back to itself, if any does
function roundPart(raw){const p=resample(raw,8);let b=null;for(let i=0;i<p.length-14;i++)for(let j=p.length-1;j>i+13;j--)if(hypot(p[i][0]-p[j][0],p[i][1]-p[j][1])<30){if(!b||j-i>b[1]-b[0])b=[i,j];break}if(!b)return null;const q=p.slice(b[0],b[1]+1),X=q.map(v=>v[0]),Y=q.map(v=>v[1]),r={p:q,x0:min(...X),x1:max(...X),y0:min(...Y),y1:max(...Y)};r.w=r.x1-r.x0;r.h=r.y1-r.y0;return min(r.w,r.h)>max(r.w,r.h)*.35&&min(r.w,r.h)>28?r:null}
const wallIn=(S,r)=>S.gates.find(g=>!g.past&&!g.open&&r.x0-36<g.x&&r.x1+36>g.x&&(!g.h||r.x0<g.x+20&&r.x1>g.x-20));
// a line across the wave. Close is good enough: the water wants to go where he draws
function surfCast(S,raw,a){const h=heroC(),s=strokeStats(raw),one=min(s.pos,s.neg)<max(s.pos,s.neg)*.35,laps=one?abs(s.turn)/TAU:0,ring=roundPart(raw);G.words.push({kind:'free',p:s.p.map(z=>[z[0]-s.x0,z[1]-s.y0]),w:s.w,h:s.h});let P=raw.map(q=>q.slice());
 if(s.L<62&&s.dy<0){S.vy=-7.4;S.p=null;Snd.sfx('jump');return}
 const q=ring||s,cx=(q.x0+q.x1)/2,cy=clamp((q.y0+q.y1)/2,S.y-330,S.y-64);
 if(ring){const g=wallIn(S,ring);
  if(g){surfOpen(g,S,cy,clamp(min(q.w,q.h)/2,46,92),1);pop(g.x,cy-60,'CUT','#8ff6ff',20);P=[[g.x-110,lerp(h[1],cy,.7)],[g.x,cy],[g.x+90,cy]]}
  else if(inside(ring.p,h[0],h[1])||hypot(cx-h[0],cy-h[1])<90){S.ring=320;Snd.sfx('shield');say('THE WATER MOVES FOR YOU','')}}
 if(!ring&&s.dx<-50)P.reverse();
 // drop whatever was drawn behind him, then join it on
 while(P.length>3&&P[0][0]<h[0]-10&&P[1][0]>P[0][0]&&!ring)P.shift();if(P[P.length-1][0]<h[0]-30&&!laps)return;
 const E=P[P.length-1];for(const g of S.gates)if(!g.past&&!g.open&&g.h&&g.x>E[0]&&g.x-E[0]<150&&abs(E[1]-g.y)<115){P.push([g.x,g.y],[g.x+70,g.y]);break}
 let p=resample(spline([h,...resample(P,24)]),3);
 for(const g of S.gates){if(g.past||g.open)continue;let y=null;for(let i=1;i<p.length;i++)if(p[i-1][0]<g.x&&p[i][0]>=g.x&&(y===null||abs(p[i][1]-g.y)<abs(y-g.y)))y=p[i][1];if(y===null)continue;if(!g.h){pop(g.x-60,y-30,'NO OPENING. CIRCLE IT','#ffb0c8');Snd.sfx('deny');continue}
  const d=g.y-y;if(abs(d)>118)continue;for(const q of p)q[1]+=d*max(0,1-abs(q[0]-g.x)/170)**2*(3-2*max(0,1-abs(q[0]-g.x)/170));const pf=abs(d)<30;surfOpen(g,S,g.y,58,pf);if(pf)pop(g.x,g.y-66,'PERFECT','#ffe27a',20)}
 for(const q of p)q[1]=clamp(q[1],S.y-430,S.y-10);
 S.p=resample(p,3);S.d=0;S.v=max(6,S.v||6);S.spin=ring||laps>.8?max(1,round(laps)):0;S.top=min(...p.map(q=>q[1]));Snd.sfx('go',G.chain%6);G.chain++;G.chainT=150}
function surfTrick(S,a){const n=S.spin,air=S.top<S.y-320;if(!n&&!air)return;S.tr+=max(1,n);S.gap=min(270,S.gap+34*max(1,n));G.score+=300*max(1,n)+(air?300:0);G.rings+=3*max(1,n);pop(a.x,a.y-56,(air?'AIR ':'')+(n?360*n:''),n>1?'#ff8ac0':'#ffe27a',20);Snd.sfx('star',min(12,S.tr+2));spark(a.x,a.y-18,24,['#ffe27a','#fff','#8ff6ff'],4,{g:.04})}
function surfStep(S,a){const T=S.t++;a.ground=false;a.lane=null;a.rolling=false;a.vy=0;a.dir=1;a.hurt=0;G.ink=100;const x0=a.x,y0=a.y;
 if(S.dead){S.dead++;if(S.dead<60)a.x+=1.6;a.y=toward(a.y,S.y+46,2.4);S.ang+=.12;if(S.dead%2)splash(a.x+(Math.random()-.5)*160,S.y-Math.random()*150,3);if(S.dead===46)fadeTo(()=>{const l=G.W.lamps.filter(l=>l.x<S.x0).pop();S.on=0;S.dead=0;a.place(l.x,l.y);a.ground=true;a.hurt=60;G.safe=[l.x,l.y];S.rise=.3;S.z=0;snapCam()},'GAME OVER. PADDLE BACK OUT');return}
 if(S.p){S.v=toward(S.v,10.5,.32);S.d+=S.v/3;const i=min(S.p.length-1,floor(S.d)),q=S.p[i],w=S.p[max(0,i-4)];a.x=q[0];a.y=q[1]+18;S.pa=atan2(q[1]-w[1],q[0]-w[0]);if(i>=S.p.length-1){surfTrick(S,a);S.vy=clamp(sin(S.pa)*7,-6,3);S.hy=clamp(a.y,S.y-150,S.y-34);S.p=null;S.spin=0}}
 else{a.x+=5.1+G.stick[0]*.9;S.hy=clamp(S.hy+G.stick[1]*2.8,S.y-150,S.y-34);if(S.vy!==null){S.vy=min(9,S.vy+.22);a.y+=S.vy;if(a.y>=S.hy&&S.vy>0){splash(a.x,a.y,8);S.vy=null}else if(a.y<S.hy-6&&S.hy<S.y-84)S.hy+=.4}else a.y+=(S.hy+sin(T*.07)*7-a.y)*.13}
 a.speed=a.x-x0;const an=S.p?S.pa:clamp((a.y-y0)*.12,-.5,.5)-.12;S.ang+=atan2(sin(an-S.ang),cos(an-S.ang))*(S.p?.55:.2);
 S.wk.push([a.x-10,a.y+2]);if(S.wk.length>70)S.wk.shift();S.gap-=.2;if(S.ring)S.ring--;
 if(T%2===0)spark(a.x-14,a.y,2,['#fff','#d8fff8','#8ff0ea'],2.4,{vx:-3,vy:-1.4,g:.12});if(T%26===0)Snd.pen(.8,.3);
 for(const r of G.W.rings)if(!r.got&&!r.mag&&abs(r.x-a.x)<74&&abs(r.y-a.y+18)<74)r.mag=1;
 for(const g of S.gates){if(g.m&&!g.open)g.y=g.y0+sin(T*.045)*g.m;if(g.open)g.r=toward(g.r,g.r2,5);if(g.past)continue;const d=g.x-a.x;
  if(d<14){if(!g.open&&(S.ring||G.super||g.h&&abs(a.y-18-g.y)<34))surfOpen(g,S,clamp(a.y-18,S.y-340,S.y-50),62,1),g.r=50;if(g.open){g.past=1;Snd.sfx('ring',5);splash(g.x,a.y-10,14)}else{swallow(S,a);return}}
  else if(!g.open&&!S.ring&&d<(g===S.gates[0]||!g.h?300:170)&&!S.p)G.teach=max(G.teach||0,3);break}
 if(S.gap<34){swallow(S,a);return}
 if(a.x>S.x1-360)surfEnd(S,a)}
{const K=Sketch.prototype,read0=K.read,cast0=K.cast,tap0=K.tap,flick0=K.flick,step0=K._custom_state;
 K.read=function(raw){const S=surfing();if(S){const s=strokeStats(raw),l=abs(s.turn)/TAU;s.kind=raw.length<4||s.L<20?'tap':'free';s.mode='surf';s.hits=[];{const r=roundPart(raw);s.word=r?wallIn(S,r)?'CUT THE WALL':String(360*max(1,round(l))):'RIDE IT'}return s}return readLoop(raw)||read0.call(this,raw)};
 K.cast=function(raw){const S=surfing();if(S){if(!S.dead)surfCast(S,raw,this.a);return}const s=readLoop(raw);if(s){windLoop(s);return}if(this.lp)return;return cast0.call(this,raw)};
 K.tap=function(p){const S=surfing();if(S){if(!S.dead&&S.vy===null&&!S.p){S.vy=-6.4;Snd.sfx('jump')}return}if(this.lp)return;return tap0.call(this,p)};
 K.flick=function(s){if(surfing()||this.lp)return;return flick0.call(this,s)};
 K._custom_state=function(a){if(this.lp){loopStep(a,this);return false}if(this.skim>0)skim(a,this);const S=G.W.surf;if(S&&(S.on||!this.run&&!(this.hang>0))){if(!S.on&&!S.done&&a.x>S.x0+8&&a.x<S.x1-420&&a.y<S.y+30&&!G.busy)surfStart(S,a);if(S.on){surfStep(S,a);return false}}return step0.call(this,a)}}

// ---------- WHO LIVES HERE ----------
function updateLife(W,a){const S=W.surf;if(S){S.rise=toward(S.rise,S.on?1:S.done?0:abs(a.x-S.x0)<900?.42:.3,S.on?.014:.02);if(S.done&&a.ground&&a.x<S.x0)S.done=0}
 for(const e of W.ents)if(e.k==='spout'){const s=e.on,c=G.wt%250;e.x=s.x0+(s.x1-s.x0)*.66;e.y=s.at(e.x)-6;e.p=c<34?-1:c<130?1:0;if(e.p>0&&!G.sk.run&&abs(a.x-e.x)<26&&a.y>e.y-110&&a.y<e.y+14&&a.vy>-6){a.launch(a.speed*.5,-12.9,false);G.sk.flut=false;Snd.sfx('spring');splash(a.x,a.y,22)}if(e.p>0&&abs(e.x-a.x)<500&&G.wt%2)spark(e.x,e.y-70,2,['#fff','#c8f4ff'],2.2,{vy:-2,g:.12})}}
const fishPic=(()=>{let L=null;return()=>{if(L)return L;const F=[['#ffb03c','#fff2d0','#e0604a'],['#ff6a9c','#ffd0e0','#a03a8a'],['#ffe45c','#3a4a9a','#ffb040'],['#7af0e8','#e8fffa','#2a8ab0']];return L=F.map((c,k)=>[0,1].map(f=>pixelate(18,12,g=>{g.translate(9,6);g.fillStyle=c[2];g.beginPath();g.moveTo(-4,0);g.lineTo(-8,-3.4+f*1.2);g.lineTo(-7,0);g.lineTo(-8,3.6-f*1.2);g.fill();g.fillStyle=c[0];g.beginPath();g.ellipse(0,0,5.6,k===2?4:3.2,0,0,TAU);g.fill();g.fillStyle=c[1];g.fillRect(-1,-3,2,6);g.fillStyle='#14203a';g.fillRect(3,-1.4,1.5,1.5)})))}})();
// deep water: bright on top, a garden underneath
function tropicSea(g,cx,cy,w,h,s){const T=G.T,W=G.W;if(s[1]<cx||s[0]>cx+w)return;const x0=max(0,round(s[0]-cx)),x1=min(w,round(s[1]-cx)),y=round(s[2]-cy);if(y>h+4)return;const wv=X=>round(sin(X*.05+T*.05)*1.6+sin(X*.017-T*.03)*2),H=h-y+6;
 g.save();g.beginPath();g.rect(x0,y-5,x1-x0,H);g.clip();
 const q=g.createLinearGradient(0,y,0,y+150);q.addColorStop(0,'rgba(74,214,204,.74)');q.addColorStop(.3,'rgba(26,164,184,.8)');q.addColorStop(1,'rgba(16,84,140,.94)');
 {const R=City.im['vice/reef'];g.fillStyle='#1c9ab4';g.fillRect(x0,y+34,x1-x0,H);if(R&&R.ok)for(let X=x0-((((x0+cx)%R.width)+R.width)%R.width);X<x1;X+=R.width)g.drawImage(R,round(X),y+14)}
 g.fillStyle=q;g.globalAlpha=.5;g.fillRect(x0,y+14,x1-x0,H);g.globalAlpha=1;{const q2=g.createLinearGradient(0,y,0,y+34);q2.addColorStop(0,'rgba(70,210,204,.8)');q2.addColorStop(1,'rgba(40,180,192,.2)');g.fillStyle=q2;for(let x=x0;x<x1;x+=2){const o=wv(x+cx);g.fillRect(x,y+o,2,34-o)}}
 const F=fishPic();for(let i=floor((x0+cx)/150);i<=(x1+cx)/150;i++){const u=hash(i,91),n=2+(u*4|0),d=u>.5?1:-1,bx=i*150+((T*.5*d+u*150)%150+150)%150,k=hash(i,5)*4|0;for(let j=0;j<n;j++){const X=bx+(hash(i,j+20)-.5)*46,Y=y+30+hash(i,j+40)*44+sin(T*.05+j+i)*3,im=F[k][(T+j*7>>3)&1];g.save();g.translate(round(X-cx),round(Y));g.scale(d,1);g.drawImage(im,-9,-6);g.restore()}}
 for(let i=0;i<w/14;i++){const u=hash(i+floor(cx/14),77);if(sin(T*.05+u*40)<.1)continue;const X=i*14-(cx%14)+u*9,Y=y+18+u*60;g.fillStyle='rgba(220,255,246,.3)';g.fillRect(round(X),round(Y),5+u*7|0,1)}
 for(let x=x0;x<x1;x+=2){const o=y+wv(x+cx);g.fillStyle='#fff2ea';g.fillRect(x,o,2,1);g.fillStyle='rgba(190,255,244,.85)';g.fillRect(x,o+1,2,2)}
 for(let r=0;r<5;r++){const Y=y+6+r*7;for(let i=0;i<w/18;i++){const u=hash(i+floor(cx/18),r*7);if(sin(T*.06+u*40)<.2)continue;g.fillStyle=u>.6?'rgba(255,214,180,.85)':'rgba(226,255,250,.6)';g.fillRect(round(i*18+u*30-(cx%18)),Y,4+(u*8|0),1)}}
 g.restore()}
function drawLeap(g,cx,cy,x,y,vx,vy){const im=City.im['vice/dolphin'];if(!im||!im.ok)return;g.save();g.translate(round(x-cx),round(y-cy));g.rotate(round(atan2(vy,vx)/(PI/16))*PI/16);g.drawImage(im,-im.width>>1,-im.height>>1);g.restore()}
// they come up in threes, always going his way
function drawPods(g,cx,cy,w){const T=G.T;for(const p of G.W.pods||[]){if(p.x1<cx-100||p.x0>cx+w+100)continue;for(let i=0;i<p.n*2;i++){const c=230,t=(T+i*26+(i&1)*110)%c,n=floor((T+i*26+(i&1)*110)/c),x=lerp(p.x0,p.x1,hash(n,i+p.x0%99))+t*2.1;if(t>70||x>p.x1+60)continue;const u=t/70,H=74+hash(i,4)*26,y=p.y+14-sin(u*PI)*H;drawLeap(g,cx,cy,x,y,2.1,-cos(u*PI)*H*PI/70);if((t<4||t>65)&&G.T%2)spark(x,p.y,3,['#fff','#bff4f0'],2,{vy:-1.4})}}}
function drawSpout(g,e,x,y){const T=G.T;if(!e.p)return;const n=e.p<0?3:14,H=e.p<0?12:96;for(let i=0;i<n*3;i++){const u=((i/(n*3)+T*.03)%1),s=(i%5-2)*(1+u*u*4.2);g.fillStyle=i%3?'rgba(226,250,255,.85)':'#ffffff';const k=u>.75?2:3;g.fillRect(round(x+s),round(y-sin(min(1,u*1.2)*PI*.62)*H),k,e.p<0?2:6)}if(e.p>0){g.fillStyle='rgba(200,244,255,.4)';g.fillRect(x-5,y-H*.8,10,H*.8)}}

// ---------- what a wave looks like ----------
const crestH=(S,X)=>{const e=clamp((X-S.x0+40)/460,0,1)*clamp((S.x1-140-X)/520,0,1);return(352+16*sin(X*.0042+G.T*.012)+7*sin(X*.017-G.T*.03))*S.rise*smooth(e)};
function surfBack(g,cx,cy,w,h){const S=G.W.surf;if(!S||S.x1<cx||S.x0>cx+w||S.rise<.02)return;const I=n=>City.im['vice/'+n],F=I('face'),L=I('lace'),P=I('lip'),T=G.T,a=G.hero;if(!F||!F.ok||!L.ok||!P.ok)return;const Y=round(S.y-cy)+3,run=S.on?a.x*.9:0;
 for(let x=0;x<w;x+=4){const X=x+cx,H=crestH(S,X);if(H<6)continue;const y=round(Y-H),q=((X+run*.0-T*1.1)%F.width+F.width)%F.width|0,q2=((X*1-T*3.1+H*.0)%L.width+L.width)%L.width|0;g.drawImage(F,q&~3,0,4,F.height,x,y,4,Y-y);g.drawImage(L,q2&~3,0,4,L.height,x,y,4,Y-y)}
 for(let x=0;x<w;x+=4){const X=x+cx,H=crestH(S,X);if(H<24)continue;const k=min(1,H/300),q=((X-T*1.7)%P.width+P.width)%P.width|0;g.drawImage(P,q&~3,0,4,P.height,x,round(Y-H-26*k),4,max(6,round(P.height*k)))}
 if(G.wt%2===0&&S.on)for(let i=0;i<2;i++){const X=cx+Math.random()*w;G.parts.push({x:X,y:S.y-crestH(S,X)-10,vx:-2-Math.random()*2,vy:-1-Math.random()*1.4,g:.07,l:26,c:Math.random()<.5?'#fff':'#ffe0d8',s:2})}
 // the line he has cut in it
 if(S.on){const K=S.wk;for(let i=1;i<K.length;i++){const u=i/K.length,p=K[i],d=(1-u)*13;g.fillStyle=`rgba(255,255,255,${.75*u})`;g.fillRect(round(p[0]-cx),round(p[1]-cy-1),7,2);if(i%2){g.fillStyle=`rgba(214,255,248,${.55*u})`;g.fillRect(round(p[0]-cx),round(p[1]-cy-d-2),4,2);g.fillRect(round(p[0]-cx),round(p[1]-cy+d*.6),5,2)}}
  if(S.p)for(let i=floor(S.d);i<S.p.length;i+=2){const p=S.p[i];g.fillStyle=(i+(T>>1))%7<3?'#ffffff':'rgba(120,246,236,.9)';g.fillRect(round(p[0]-cx)-2,round(p[1]-cy)-2,4,4)}}
 for(const q of S.gates)wall(g,S,q,cx,cy,w,Y);
 if(S.on)board(g,round(a.x-cx),round(a.y-cy),S.ang)}
// the lip comes down like a curtain. The only way is the way through
function wall(g,S,q,cx,cy,w,Y){const X=round(q.x-cx),T=G.T;if(X<-110||X>w+110)return;const C=City.im['vice/curtain'];if(!C||!C.ok)return;const H=crestH(S,q.x),y0=round(Y-H-8),B=108,oy=round(q.y-cy),r=q.open?q.r:0;if(H<120)return;
 g.save();g.beginPath();g.rect(X-B/2,y0,B,Y-y0);if(r>0){for(let i=0;i<=28;i++){const u=i/28*TAU,e=r*(1+.07*sin(u*5+T*.2));i?g.lineTo(X+cos(u)*e*.92,oy+sin(u)*e):g.moveTo(X+cos(u)*e*.92,oy+sin(u)*e)}g.closePath()}g.clip('evenodd');
 for(let y=y0-C.height+((T*7)%C.height);y<Y;y+=C.height)g.drawImage(C,X-B/2,round(y));g.restore();
 // foam where it lands, and round the edge of the way through
 for(let i=0;i<30;i++){const u=hash(i,3),z=(T*.05+u*9)%1,x=X+(u-.5)*B*1.5,rr=4+hash(i,8)*9*(1-z*.5);g.fillStyle=i%3?'#ffffff':'#c4f4ee';disk(g,x,Y-4-z*34*hash(i,6),rr)}
 if(q.open){for(let i=0;i<34;i++){const u=i/34*TAU+T*.03,e=r+2+hash(i,T>>2)*5;g.fillStyle=i%3?'#fff':'#a8f4ee';g.fillRect(round(X+cos(u)*e*.92)-2,round(oy+sin(u)*e)-2,4,4)}}
 else if(q.h){// not open yet: the water turns here, and there is light behind it
  const R=40+sin(T*.12)*3;g.fillStyle='#ffd45c';disk(g,X,oy,R+5);g.fillStyle='#fff6d0';disk(g,X,oy,R+2);g.fillStyle='#0c5a80';disk(g,X,oy,R-2);g.fillStyle='#0a4468';disk(g,X,oy,R*.6);g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,X-90,oy-90,180,180);g.globalCompositeOperation='source-over';for(let k=0;k<4;k++)for(let i=0;i<30;i++){const u=i/30,z=k*TAU/4+u*3.6-T*.09,e=R*(1-u*.9);g.fillStyle=u>.7?'#fff0b0':i%4?'#c8fff6':'#ffb0c0';const z2=u>.5?3:4;g.fillRect(round(X+cos(z)*e*1.05)-1,round(oy+sin(z)*e)-1,z2,z2)}g.fillStyle='#fff6cc';disk(g,X,oy,7+sin(T*.2)*1.5)}
 else{for(let i=0;i<46;i++){const u=i/46*TAU+T*.02;if(i%4===3)continue;g.fillStyle=i%2?'#ff8ac0':'#fff';g.fillRect(round(X+cos(u)*56)-1,round(Y-H*.5+sin(u)*56)-1,3,3)}}}
const disk=(g,x,y,r)=>{r=round(r);x=round(x);y=round(y);for(let i=-r;i<=r;i+=2){const l=round(sqrt(max(0,r*r-i*i)));g.fillRect(x-l,y+i,l*2,2)}};
let brd=null;function board(g,x,y,an){brd=brd||pixelate(64,16,g=>{g.translate(32,8);g.fillStyle='#fff6e6';g.beginPath();g.moveTo(-29,-2);g.quadraticCurveTo(0,5,24,1);g.quadraticCurveTo(30,-1,31,-5);g.quadraticCurveTo(20,-2,-29,-2);g.fill();g.fillStyle='#ff5f8a';g.beginPath();g.moveTo(-29,-2);g.quadraticCurveTo(0,.6,26,-2.4);g.lineTo(26,-1);g.quadraticCurveTo(0,2.6,-27,-.6);g.fill();g.fillStyle='#24b8b8';g.fillRect(-6,-2,4,4);g.fillStyle='#2a3a6a';g.beginPath();g.moveTo(-24,0);g.lineTo(-17,1);g.lineTo(-25,7);g.fill()});g.save();g.translate(x,y);g.rotate(round(an/(PI/24))*PI/24);g.drawImage(brd,-32,-5);g.restore()}
// everything behind him is coming down
function surfOver(g,cx,cy,w,h){const S=G.W.surf;if(!S||S.x1<cx||S.x0>cx+w)return;const a=G.hero,T=G.T,Y=round(S.y-cy);
 if(S.on){const M=City.im['vice/foam'],fx=a.x-S.gap+(S.dead?S.dead*7:0)-cx+sin(T*.09)*6;if(M&&M.ok){const y=Y-M.height+26;for(let k=0;k<2;k++)g.drawImage(M,round(fx-M.width+60-k*46+sin(T*.13+k*2)*5),round(y+(k?-8:8)+cos(T*.11+k*3)*5));if(fx-M.width+20>0){g.fillStyle='#e8fbf8';g.fillRect(0,y+60,round(fx-M.width+24),h)}}for(let i=0;i<24;i++){const z=(T*.035+hash(i,2))%1;g.fillStyle=i%4?'#ffffff':'#bff0ea';disk(g,fx+20+hash(i,4)*46*z,Y-hash(i,7)*300-z*20,3+hash(i,9)*8*(1-z))}
  if(S.ring){const x=a.x-cx,y=a.y-18-cy,r=44+sin(T*.2)*3;for(let i=0;i<40;i++){const u=i/40*TAU+T*.11;if(S.ring<70&&T&4)continue;g.fillStyle=i%5<2?'#fff':i%5<4?'#7af0e4':'#38b8c8';const e=r+sin(u*4+T*.2)*4;g.fillRect(round(x+cos(u)*e)-2,round(y+sin(u)*e)-2,5,4)}}
  if(S.dead>18){g.fillStyle=`rgba(232,252,250,${min(1,(S.dead-18)/22)})`;g.fillRect(0,0,w,h)}}
 if(S.rise>.1)for(let i=0;i<w/9;i++){const X=i*9-(cx%9),k=hash(i+floor(cx/9),3);if(crestH(S,X+cx)<30)continue;g.fillStyle=k>.5?'#ffffff':'#d4f8f4';disk(g,X+sin(T*.08+k*20)*4,Y+3+k*5,2+k*4)}}
function surfView(k0){const S=G.W&&G.W.surf;if(!S||!S.z||G.mode!=='play')return k0;return lerp(k0,min(Scr.w/560,Scr.h/425,Scr.near),smooth(S.z))}
function surfCam(dt){const S=G.W.surf;if(!S)return false;S.z=toward(S.z,S.on?1:0,dt*1.5);if(!S.on)return false;const a=G.hero,c=G.cam,f=min(1,dt*60),free=Pad.stickTop||Gp.on;if(!Pad.pen){const s=min(Pad.w/640,(Pad.h-24-(free?14:86))/430);Pad.s+=(s-Pad.s)*.16*f;const tx=a.x+Pad.w*.5/Pad.s-92,ty=S.y-400-(24-Pad.h*Pad.cy)/Pad.s;Pad.cam.x+=(tx-Pad.cam.x)*.3*f;Pad.cam.y+=(ty-Pad.cam.y)*.2*f}
 c.x+=(a.x+c.w*.5-118-c.x)*.24*f;c.y+=(S.y+46-c.h/2-c.y)*.14*f;c.y=min(c.y,G.W.h-c.h/2);return true}
// on the paper: the wave as a surfer would draw it for somebody who had never seen one
function padSurf(g){const W=G.W,S=W.surf,T=G.T,s=Pad.s,c=Pad.cam,l=c.x-Pad.w/2/s,r=c.x+Pad.w/2/s;const L=loopNear();
 if(L){const C=w2p(L.x+120,L.y-L.r*1.16),R=L.r*s;g.lineCap='round';for(let k=0;k<3;k++){const u=T*.09+k*TAU/3;g.strokeStyle=['#ff8ac0','#8ff6ff','#ffd45c'][k];g.lineWidth=5;g.globalAlpha=Pad.pen?.3:.8;g.beginPath();g.arc(C[0],C[1],R+16*s,-u,-u+1.1);g.stroke()}g.globalAlpha=1;const q=Pad.pen&&Pad.pen.moved&&G.lpw;if(q){g.fillStyle='#fff';g.font="54px 'Jersey 10'";g.textAlign='center';g.fillText('×'+q,C[0],C[1]+18);g.textAlign='start'}}
 if(!S||S.x1<l||S.x0>r)return;g.lineJoin=g.lineCap='round';g.strokeStyle='#8ff6ff';g.lineWidth=2.6;g.beginPath();for(let x=max(l,S.x0);x<min(r,S.x1);x+=10){const q=w2p(x,S.y-crestH(S,x));g.lineTo(q[0],q[1]+jit(x))}g.stroke();g.strokeStyle='rgba(143,246,255,.25)';g.lineWidth=1.6;g.beginPath();for(let x=ceil(max(l,S.x0)/40)*40;x<min(r,S.x1);x+=40){const H=crestH(S,x);if(H<40)continue;const a=w2p(x-26,S.y-4),b=w2p(x,S.y-H+8);g.moveTo(...a);g.quadraticCurveTo(b[0]-4,a[1]-(a[1]-b[1])*.3,...b)}g.stroke();
 g.strokeStyle='#8ff6ff';g.lineWidth=2.4;g.beginPath();for(let x=max(l,S.x0);x<min(r,S.x1);x+=8){const q=w2p(x,S.y+sin(x*.06+T*.06)*3);g.lineTo(...q)}g.stroke();if(!S.on)return;
 for(const q of S.gates)if(q.x>l-60&&q.x<r+60&&!q.past){const H=crestH(S,q.x),O=w2p(q.x,q.y),rr=(q.open?q.r:34)*s;g.save();g.beginPath();g.rect(0,0,Pad.w,Pad.h);if(q.h||q.open)g.arc(O[0],O[1],rr,0,TAU);g.clip('evenodd');g.strokeStyle=q.open?'rgba(143,246,255,.5)':'#dff6ff';g.lineWidth=2.2;g.beginPath();for(let k=-2;k<=2;k++)for(let y=0;y<H;y+=30){const o=(T*2.2+k*11)%30,a=w2p(q.x+k*19,S.y-H+y+o),b=w2p(q.x+k*19,min(S.y,S.y-H+y+o+19));if(b[1]>a[1]){g.moveTo(...a);g.lineTo(...b)}}g.stroke();g.restore();
   if(q.open){g.strokeStyle='#8dffcf';g.lineWidth=3;g.beginPath();g.arc(O[0],O[1],rr,0,TAU);g.stroke()}else if(q.h){g.strokeStyle='#ffd45c';g.lineWidth=4;g.beginPath();g.arc(O[0],O[1],rr+sin(T*.14)*3,0,TAU);g.stroke();g.fillStyle='rgba(255,212,92,.25)';g.fill()}else{const C=w2p(q.x,S.y-H*.5),u=T*.06;g.strokeStyle='#ff8ac0';g.lineWidth=4.5;g.setLineDash([3,10]);g.beginPath();g.arc(C[0],C[1],60*s,0,TAU);g.stroke();g.setLineDash([]);g.fillStyle='#fff';g.beginPath();g.arc(C[0]+cos(u)*60*s,C[1]+sin(u)*60*s,6,0,TAU);g.fill()}}
 // foam coming
 {const q=w2p(G.hero.x-S.gap,S.y);g.strokeStyle='#ffb0c8';g.lineWidth=3;g.beginPath();for(let i=0;i<=10;i++)g.lineTo(q[0]+sin(i*1.7+T*.12)*8,q[1]-i*34*s);g.stroke()}
 const n=nextWall(S);if(n&&!n.open&&n.h&&!Pad.pen&&!S.p&&S.gates.indexOf(n)<3){const h=heroC(),p=spline([h,[lerp(h[0],n.x,.55),lerp(h[1],n.y,.75)],[n.x,n.y],[n.x+80,n.y]]),k=T/80%1.3,m=max(2,floor(p.length*min(1,k)));g.strokeStyle='#bff4ff';g.lineWidth=4.5;g.setLineDash([2,9]);g.beginPath();for(const q of p.slice(0,m))g.lineTo(...w2p(...q));g.stroke();g.setLineDash([]);const e=w2p(...p[m-1]);g.fillStyle='#fff';g.beginPath();g.arc(e[0],e[1],6,0,TAU);g.fill()}}
// neon chases itself round a loop that is listening
function drawSpin(g,cx,cy){const L=loopNear();if(!L)return;const T=G.T,lp=G.sk.lp,n=lp?26:12,sp=lp?lp.v*1.4:3+(G.lpw&&Pad.pen?G.lpw*2:0);g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const q=L.at(30+((T*sp+i*(L.len-60)/n)%(L.len-60)));g.drawImage(i&1?A.glow.pink:A.glow.cyan,round(q[0]-cx+sin(q[2])*-0)-16,round(q[1]-cy)-16,32,32)}g.globalCompositeOperation='source-over'}
// over open water the view looks down a little, because that is where everybody is
const seaDip=(W,a)=>{for(const s of W.seas||[])if(a.x>s[0]-120&&a.x<s[1]+60&&a.y>s[2]-190)return 34;return 0};
// a loop he can wind is always whole on the paper
function loopView(){const L=G.mode==='play'&&!G.boss&&loopNear();if(!L)return null;const a=G.hero,x0=min(a.x-60,L.x-24),x1=max(L.x+264,a.x+60),top=54,bot=Pad.stickTop||Gp.on?20:118,s=min(Pad.s0,(Pad.w-16)/(x1-x0),(Pad.h-top-bot)/(L.r*2.2+50));return{x:(x0+x1)/2,y:L.y-L.r*1.12-((top+Pad.h-bot)/2-Pad.h*Pad.cy)/s,s,k:min(Scr.near,Scr.w/(x1-x0+50),Scr.h/(L.r*2.4+70)),tx:(x0+x1)/2,ty:L.y-L.r*1.05}}
// out here the traffic has claws, and the ones overhead are only looking for fish
const lifePic=(()=>{let L=null;return()=>{if(L)return L;const ln=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()},el=(g,c,x,y,a,b,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
 const crab=[0,1].map(f=>pixelate(50,36,g=>{for(const s of[-1,1])for(let i=0;i<3;i++){const o=(i+f)%2*2;ln(g,'#b03a34',2.4,[[25+s*(8+i*2),25],[25+s*(15+i*3),21+i*3-o],[25+s*(17+i*3),32-o*.6]])}for(const s of[-1,1]){ln(g,'#d8503c',3.4,[[25+s*11,20],[25+s*18,16-f*2],[25+s*17,11-f*2]]);el(g,'#ff7a50',25+s*17,8-f*2,5,4.4,s*.5);el(g,'#ffb080',25+s*16,6.6-f*2,2.2,1.4);g.fillStyle='#8a2830';g.beginPath();g.moveTo(25+s*17,8-f*2);g.lineTo(25+s*14,1-f);g.lineTo(25+s*18.4,2-f);g.fill();ln(g,'#d8503c',1.8,[[25+s*4,16],[25+s*4.6,10]]);el(g,'#fffaf0',25+s*4.8,9,2.7,2.9);el(g,'#1a1626',25+s*4.8+.9,9.2,1.3,1.6)}el(g,'#c23f36',25,23,13.5,8);el(g,'#f0644a',25,21.6,12.6,6.8);el(g,'#ff9a70',21,18.6,6,2.4);for(const[x,y]of[[18,23],[25,25],[32,23]])el(g,'#ffc49a',x,y,1.5,1.1);ln(g,'#7a2230',1.4,[[21,27],[25,28.4],[29,27]])}));
 const bird=[-1,-.2,.7,.1].map(f=>pixelate(62,50,g=>{const c=31,y=26;g.fillStyle='#6a5a78';g.beginPath();g.moveTo(c-2,y-2);g.lineTo(c+8,y-20*-f*1);g.lineTo(c+14,y-22*-f);g.lineTo(c+7,y);g.fill();el(g,'#fff4ec',c+2,y,12,5.6,.08);el(g,'#d8c4d0',c+3,y+3,10,2.6,.08);g.fillStyle='#fff4ec';g.beginPath();g.moveTo(c+12,y-1);g.lineTo(c+24,y+4);g.lineTo(c+22,y);g.fill();ln(g,'#fff4ec',5,[[c-8,y],[c-13,y-5],[c-14,y-8]]);el(g,'#fff8f0',c-15,y-9,4.6,4);el(g,'#1a1626',c-16.5,y-10,1.2,1.3);g.fillStyle='#ff9a4a';g.beginPath();g.moveTo(c-17,y-9);g.lineTo(c-31,y-3);g.lineTo(c-28,y-1);g.quadraticCurveTo(c-20,y+3,c-15,y-6);g.fill();ln(g,'#ffd08a',1.3,[[c-17,y-8.4],[c-30,y-3.4]]);g.fillStyle='#ffffff';g.beginPath();g.moveTo(c-6,y-2);g.lineTo(c+1,y+20*f);g.lineTo(c+14,y+25*f);g.lineTo(c+8,y);g.fill();g.fillStyle='#4a4060';g.beginPath();g.moveTo(c+1,y+20*f);g.lineTo(c+14,y+25*f);g.lineTo(c+11,y+13*f);g.lineTo(c+2,y+14*f);g.fill()}));return L={crab,bird}}})();
function lifeEnt(g,e,x,y){const T=G.T,L=lifePic();if(e.k==='snail'){g.drawImage(L.crab[(T>>3)&1],round(x-25+(e.dead?0:sin(T*.05+e.x)*3)),round(y-34));return 1}if(e.k==='ray'||e.k==='moth'){g.drawImage(L.bird[(T+floor(e.x)>>3)&3],round(x-31),round(y-26));return 1}return 0}
