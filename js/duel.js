'use strict';
// ---------- THE DUEL: every opening is a move he can perform, and the paper shows which one ----------
// A plan is a stunt: the line to run, and the places along it where he lands a blow. Trace it roughly and Sonic does the whole thing.
const lineTo=(a,b,n=8)=>Array.from({length:n},(_,i)=>[lerp(a[0],b[0],(i+1)/n),lerp(a[1],b[1],(i+1)/n)]);
const STUNT={
 // up over his head, and down on it like a falling star
 comet(B,h){const s=h[0]<B.x?-1:1,top=[B.x+s*6,352],up=spline([h,[lerp(h[0],B.x,.25),lerp(h[1],430,.6)],[B.x+s*70,366],top]);return{name:'COMET DROP',how:'UP, OVER, AND DOWN ON HIS HEAD',p:[...up,...lineTo(top,[B.x,B.y-62])],hits:[[B.x,B.y-62]],end:'down'}},
 // bell, bell, bell, face
 pinball(B,h){const s=h[0]<B.x?-1:1,l=[clamp(B.x+s*128,46,774),B.y-16],r=[clamp(B.x-s*128,46,774),B.y-74],l2=[clamp(B.x+s*96,46,774),B.y-138];return{name:'PINBALL',how:'ZIGZAG. HIT EVERY BELL, THEN HIS FACE',p:[h,...lineTo(h,l),...lineTo(l,r,12),...lineTo(r,l2,12),...lineTo(l2,[B.x,B.y-20],10)],hits:[l,r,l2,[B.x,B.y-20]],bells:[l,r,l2]}},
 // run round his rim against the clock until the spring lets go
 unwind(B,h){const a0=atan2(h[1]-B.y,h[0]-B.x),R0=92,p=[h],hits=[];for(let i=0;i<=54;i++){const a=a0-i/54*TAU*1.5;p.push([clamp(B.x+cos(a)*R0,26,794),clamp(B.y+sin(a)*R0,345,680)]);if(i%12===9)hits.push(p[p.length-1])}const e=p[p.length-1];p.push(...lineTo(e,[B.x,B.y],8));hits.push([B.x,B.y]);return{name:'WIND HIM BACK',how:'ROUND HIM, THEN INTO THE MIDDLE',p,hits,wind:1}},
 // through both his bells and back again, forever
 eternity(B,h){const s=h[0]<B.x?-1:1,c=[B.x,B.y-10],pt=t=>[clamp(c[0]+s*cos(t)*138,26,794),clamp(c[1]+sin(t*2)*74,345,680)],p=[h,...lineTo(h,pt(0),8)],hits=[];for(let i=1;i<=60;i++){const t=i/60*TAU;p.push(pt(t));if(i===15||i===45)hits.push(pt(t))}const e=p[p.length-1],t=[B.x,352];p.push(...lineTo(e,t,10),...lineTo(t,[B.x,B.y-50],8));hits.push([B.x,B.y-50]);return{name:'ETERNITY',how:'A SLEEPING 8 THROUGH HIM, THEN DROP',p,hits}},
 // the last word
 goodnight(B,h){const s=h[0]<B.x?-1:1,p=[h],r=t=>70+t*60;for(let i=0;i<=60;i++){const t=i/60,a=(s<0?PI:0)+t*TAU*1.25*-s;p.push([clamp(B.x+cos(a)*r(t),26,794),clamp(B.y+40-t*190+sin(a)*r(t)*.5,345,684)])}const e=[B.x,346];p.push(...lineTo(p[p.length-1],e,8),...lineTo(e,[B.x,B.y-30],10));return{name:'GOOD NIGHT',how:'SPIRAL UP AND COME DOWN HARD',p,hits:[p[24],p[42],[B.x,B.y-30]]}}};
{const P0=Alarmist.prototype,go0=P0.go,claim0=P0.claim,clash0=P0.clash,aims0=P0.aims,update0=P0.update,draw0=P0.draw,extra0=P0.extra,hint0=P0.hint,hit0=P0.hit;
 P0.go=function(st){go0.call(this,st);this.duel=null;if(this.open){const o=[['pinball','comet'],['unwind','comet'],['eternity','unwind']][this.ph-1];if(this.dp!==this.ph){this.dp=this.ph;this.dn=0}this.kind=st==='bed'?'goodnight':this.ph<3&&st==='stuck'?'comet':this.ph<3?o[0]:o[this.dn++%2];this.look=0}};
 // the plan follows both of them around until the pen comes down
 P0.replan=function(){if(!this.open||this.held)return this.duel=null;if(Pad.pen&&Pad.pen.moved&&this.duel)return;const h=heroC(),d=STUNT[this.kind](this,h);d.p=resample(d.p,6);this.duel=d};
 P0.update=function(){update0.call(this);this.replan();if(this.open&&!this.held&&this.st!=='bed'){this.look++;if(this.look<300&&this.t>120)this.t=120} // he stays down long enough to read it
  if(this.sq)this.sq--};
 P0.reads=function(pts){const d=this.duel;if(!d||pts.length<4)return 0;const T=max(50,30/(Pad.s||1)),q=resample(pts,10),near=(l,p)=>{for(const z of l)if((z[0]-p[0])**2+(z[1]-p[1])**2<T*T)return 1;return 0};let c=0,n=0,m=0;for(let i=0;i<d.p.length;i+=2){n++;c+=near(q,d.p[i])}for(const p of q)m+=near(d.p,p);const k=pathLen(pts)/pathLen(d.p);return k>.45&&k<2&&m/q.length>.62?c/n:0};
 P0.aims=function(s){return!this.calm&&this.open&&s.p&&s.kind!=='tap'&&s.p.length>3&&this.duel&&hypot(s.p[0][0]-heroC()[0],s.p[0][1]-heroC()[1])<130?pathLen(s.p)>90||aims0.call(this,s):aims0.call(this,s)};
 P0.claim=function(s,raw){const k=this.open&&!G.sk.run?this.reads(s.p):0;if(k<.66){const was=G.sk.run,c=claim0.call(this,s,raw),r=G.sk.run;
   // his own line may still sting. A tangle of ink never does, and it costs the opening
   if(r&&r!==was&&r.atk&&this.open){const q=s.p,L=pathLen(q),xs=q.map(p=>p[0]),ys=q.map(p=>p[1]),D=hypot(max(...xs)-min(...xs),max(...ys)-min(...ys))||1;r.atk.n=1;if(this.st==='bed'||L/D>2.3){r.atk.ok=false;r.atk.name='JUST SCRIBBLE';say('JUST SCRIBBLE','')}if(this.st!=='bed'){this.look+=110;this.t+=70}}return c}const d=this.duel;G.sk.go('free',d.p,{max:14.5});const r=G.sk.run;if(!r)return true;r.v=10;r.free=1;
  let j=0;const hs=d.hits.map(z=>{let b=j,bd=1e9;for(let i=j;i<r.p.length;i++){const e=hypot(r.p[i][0]-z[0],r.p[i][1]-z[1]);if(e<bd-.5){bd=e;b=i}else if(bd<14&&e>bd+40)break}j=b+3;return min(b*3,(r.p.length-4)*3)});
  r.atk={ok:true,name:d.name,n:3,done:0,plan:d,hs,i:0};this.held=1;this.lh=heroC();this.struck=0;G.ink=min(100,G.ink+30);G.used.add('free');Snd.sfx('boost');Snd.sfx('magic');G.shake=5;say(d.name,'');return true};
 P0.clash=function(){const r=G.sk.run;if(!r||!r.atk||!r.atk.plan)return clash0.call(this);this.held=1;const A0=r.atk,d=A0.plan,h=heroC(),last=A0.hs.length-1;if(d.wind)this.hand-=.34;
  while(!A0.done&&A0.i<=last&&r.d>=A0.hs[A0.i]){const z=d.hits[A0.i],i=A0.i++;if(i===last){this.combo=max(this.combo||0,last);const w=this.weak;this.weak=()=>z;this.land(r,z);delete this.weak;if(d.end==='down'||this.kind==='eternity')this.sq=26;G.hero.launch(sign(h[0]-410)*-3.2||3,-7.4,true);return}
   // every blow on the way counts, and he can feel it
   G.freeze=6;G.shake=9;G.flash=max(G.flash,.16);this.flash=14;Snd.sfx('bell');Snd.sfx('hit');Snd.sfx('star',i*3);spark(z[0],z[1],22,['#ffc83d','#fff','#8ff6ff'],6);pop(z[0],z[1]-26,String(i+1),'#ffe27a',20);const a=atan2(this.y-z[1],this.x-z[0]);for(let k=0;k<10;k++)G.parts.push({x:z[0],y:z[1],vx:cos(k/10*TAU)*6,vy:sin(k/10*TAU)*6,g:0,l:14,c:'#fff',s:4});this.nud=[cos(a)*9,sin(a)*7]}};
 P0.clang=function(){return this.duel?'TRACE THE GOLDEN LINE':'THE GLASS HOLDS'};
 P0.hit=function(n,why){this.duel=null;hit0.call(this,n,why)};
 P0.spot=function(g,cx,cy){const d=this.duel;if(!d)return;const T=G.T,n=d.p.length,u=(T*1.5)%(n+40);
  for(let i=0;i<n;i++){const p=d.p[i],q=u-i,l=q>0&&q<22;g.fillStyle=l?'#fff':(i+(T>>2))&1?'#ffd45c':'#ff8a5c';const s=l?5:3;if((i+(T>>3))%3)g.fillRect(round(p[0]-cx-s/2),round(p[1]-cy-s/2),s,s)}
  for(const b of d.bells||[]){A.bellet&&(g.globalCompositeOperation='lighter',g.drawImage(A.glow.gold,round(b[0]-cx-40),round(b[1]-cy-40),80,80),g.globalCompositeOperation='source-over',g.drawImage(A.bellet,round(b[0]-cx-26),round(b[1]-cy-26),52,52))}
  // a ghost of him does it first
  if(u<n){const p=d.p[floor(u)];g.globalAlpha=.6;g.drawImage(A.H.ball[(T>>1)&7],round(p[0]-cx-31),round(p[1]-cy-34));g.globalAlpha=1}
  d.hits.forEach((z,i)=>{const x=round(z[0]-cx),y=round(z[1]-cy),r=15+sin(T*.25+i)*2;for(let k=0;k<16;k++){const a=k/16*TAU+T*.04;g.fillStyle=k&1?'#fff':MCOL_HIT;g.fillRect(round(x+cos(a)*r)-1,round(y+sin(a)*r)-1,3,3)}if(d.hits.length>1){const t=pixText(String(i+1),'#fff',20);g.drawImage(t,round(x-t.width/2),round(y-t.height/2))}})};
 P0.padSpot=function(g){const d=this.duel;if(!d)return;const on=Pad.pen&&Pad.pen.moved;g.lineCap=g.lineJoin='round';g.globalAlpha=on?.5:.34;g.strokeStyle='#ffd45c';g.lineWidth=max(20,46*Pad.s);g.beginPath();d.p.forEach((p,i)=>{const q=w2p(...p);i?g.lineTo(...q):g.moveTo(...q)});g.stroke();g.globalAlpha=1;padLine(g,d.p,'#ffe9b0',2.4,[2,8]);
  d.hits.forEach((z,i)=>{const q=w2p(...z),R0=15+sin(G.T*.2+i)*1.5;g.fillStyle=MCOL_HIT;g.strokeStyle='#fff';g.lineWidth=2.4;g.beginPath();g.arc(q[0],q[1],R0,0,TAU);g.fill();g.stroke();g.fillStyle='#fff';g.font="24px 'Jersey 10'";g.textAlign='center';g.fillText(String(i+1),q[0],q[1]+8);g.textAlign='start'})};
 P0.hint=function(){if(this.held||this.calm)return null;if(this.open&&this.duel)return{label:this.duel.how,pts:this.duel.p,fast:1};return hint0.call(this)};
 P0.draw=function(g,cx,cy,al){const s=this.sq||0;if(!s)return draw0.call(this,g,cx,cy,al);const k=1-.34*sin(s/26*PI),x=this.x-cx,y=this.y-cy+56;g.save();g.translate(round(x),round(y));g.scale(2-k,k);g.translate(-round(x),-round(y));draw0.call(this,g,cx,cy,al);g.restore()}}
// beaten: the red goes out of the sky, and a spring is standing where he was
function afterAlarm(){const W=G.W;G.boss=null;$('boss').hidden=true;G.lockCam=null;W.moodT=0;W.al2=1;Snd.play('lull');say('NIGHT COMES BACK',G.rings+' RINGS');for(let i=0;i<12;i++)W.rings.push({x:410,y:520,vx:(i-5.5)*.9,vy:-5,loose:420});setTimeout(()=>{if(G.W===W)zoneSpring(G.hero.x<410?600:220,'moon','ink')},1500)}
