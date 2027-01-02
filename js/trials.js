'use strict';
// ---------- THE MOON'S MIDDLE THIRD: everything the night has taught him, all at once, against the clock ----------
// chains to cut (Inkubus), comets to steer (the dragon). Each one stuns it, and then the way in is a ring trail into its eye (eye.js)
const segX=(a,b,c,d)=>{const r=(p,q,s)=>(q[0]-p[0])*(s[1]-p[1])-(q[1]-p[1])*(s[0]-p[0]);return r(a,b,c)*r(a,b,d)<0&&r(c,d,a)*r(c,d,b)<0};
const crossAt=(p,q)=>{for(let i=1;i<p.length;i++)for(let j=1;j<q.length;j++)if(segX(p[i-1],p[i],q[j-1],q[j]))return p[i];return null};
// clear of the boss bar, whatever the size of the screen
const barY=()=>round(max(62,54*G.cam.w/Scr.w));
class Trial{
 constructor(m,k){this.m=m;this.k=k;this.n=0;this.deal()}
 deal(){const m=this.m,k=this.k;this.t=0;this.st='go';this.fx=[];this.n++;this.limit=[780,0,1100][k];
  if(k===1){this.ch=Array.from({length:5},(_,i)=>({i,cut:0,at:0}));say('IT WILL NOT LET GO','CUT THEM WHILE THEY ARE COLD')}
  if(k===2){this.com=[];this.hits=0;this.g=Math.random()*TAU;say('IT HIDES BEHIND ITS SHIELD','A COMET FOLLOWS YOUR LINE')}
  Snd.sfx('charge')}
 get sc(){return this.k===1?.95:.62}
 get spot(){return this.k===1?[660,410]:[430,420]}
 get held(){return this.k===1&&this.st==='go'&&this.t>24}
 hot(c){return((floor(this.t/96)+c.i*2)%5)<2}
 link(c){const m=this.m,h=heroC(),s=c.i-2,R0=LR*m.sc,y=m.y+s*R0*.42;return[[m.x-sqrt(max(0,R0*R0-(y-m.y)**2))+8,y],[h[0]+14,h[1]+s*15]]}
 rope(c){const[a,b]=this.link(c),k=min(1,(this.t-c.at)/24),n=10;return Array.from({length:n+1},(_,i)=>{const q=i/n*k;return[lerp(a[0],b[0],q),lerp(a[1],b[1],q)+(c.i-2)*sin(q*PI)*26+sin(q*9-G.wt*.2+c.i)*3]})}
 get left(){return this.k===1?clamp((this.m.x-LR*this.m.sc-60-G.hero.x)/330,0,1):1-this.t/this.limit}
 // it is stunned, and the way in is a drawing
 solve(){const m=this.m,k=this.k;m.flash=30;G.sk.run=null;G.shake=14;G.flash=.35;Snd.sfx('boom');Snd.sfx('power');G.score+=1500;m.tr=null;m.eye(EYES[m.hp],()=>m.dmg(['','IT LOSES ITS GRIP','THE SHIELD IS GONE'][k]),()=>{m.go('trial');m.tr=this;this.deal()})}
 // every failure costs more light than the one before
 fail(why){const m=this.m,a=G.hero,n=min(G.rings,10+this.n*14);this.fx=[];m.beam=null;m.inv=80;G.sk.run=null;G.rings-=n;for(let i=0;i<min(n,30);i++)spark(a.x,a.y-18,1,['#ffd45c'],7,{g:.1,s:3,l:40});G.shake=14;Snd.sfx('hurt');a.speed=-6;say(why,'AGAIN');G.flash=.3;Snd.sfx('thunder');this.deal()}
 claim(s){const p=s.p;if(this.k===1)return this.slash(p);this.steer(p)}
 slash(p){let cut=0,burn=null;for(const c of this.ch){if(c.cut)continue;const x=crossAt(p,this.rope(c));if(!x)continue;if(this.hot(c)){burn=burn||x;continue}c.cut=1;c.ct=this.t;cut++;this.fx.push({p:this.rope(c),t:0,c:'#c8d6ff',fall:1});spark(x[0],x[1],14,['#fff','#c8d6ff','#8ff6ff'],5)}
  this.fx.push({p,t:0,c:burn?'#ff7a3c':'#fff',th:1});if(cut){Snd.sfx('hit');Snd.sfx('star',5-this.ch.filter(c=>!c.cut).length);G.shake=5+cut*2;G.freeze=3;G.score+=150*cut*cut;if(cut>2)say('CLEAN CUT','')}
  if(burn){const a=G.hero;Snd.sfx('hurt');say('TOO HOT','ONLY THE COLD ONES');spark(burn[0],burn[1],20,['#ff7a3c','#ffe27a'],5);const n=min(G.rings,5);G.rings-=n;a.x+=18}
  if(this.ch.every(c=>c.cut))this.solve();else if(!cut&&!burn)Snd.sfx('scratch')}
 steer(p){const m=this.m;let c=null,b=92;for(const q of this.com)if(!q.p){const d=min(hypot(q.x-p[0][0],q.y-p[0][1]),distTo(p.slice(0,ceil(p.length*.35)+1),q.x,q.y)+10);if(d<b){b=d;c=q}}if(!c){m.fly(p);return}
  let i=0,bd=1e9;p.forEach((v,j)=>{if(j<p.length*.5){const d=hypot(v[0]-c.x,v[1]-c.y);if(d<bd){bd=d;i=j}}});c.p=resample([[c.x,c.y],...p.slice(i+1)],6);c.i=0;c.after=0;Snd.sfx('boost');say('FOLLOW ME','')}
 open(a){return abs(atan2(sin(a-this.g),cos(a-this.g)))<1.25}
 tick(){const m=this.m,t=++this.t,a=G.hero,h=heroC();for(const f of this.fx)f.t++;this.fx=this.fx.filter(f=>f.t<40);
  if(this.k===1){if(t===22){Snd.sfx('hit');G.shake=9;G.sk.run=null}if(t<24){a.x+=(min(a.x,170)-a.x)*.2;a.y+=(clamp(a.y,330,530)-a.y)*.1}if(t%96===0)Snd.sfx('bell');
   if(t>24){a.speed=0;a.vy=0;a.x+=.42+this.n*.04;a.y+=(m.y+18-a.y)*.01;if(t%12===0)spark(a.x+14,a.y-18,1,['#c8d6ff'],1)}if(t>40&&a.x>m.x-LR*m.sc-58){a.speed=-9;a.x-=60;this.fail('REELED IN')}}
  if(this.k===2){this.g+=.011;const live=this.com.filter(c=>!c.p).length;if(t%130===30&&live<2||t===12){const s=floor(Math.random()*4),q=[[20,150+Math.random()*520],[840,150+Math.random()*520],[150+Math.random()*560,120],[150+Math.random()*560,715]][s];if(hypot(q[0]-h[0],q[1]-h[1])>240)this.com.push({x:q[0],y:q[1],vx:0,vy:0,p:null,tr:[]});Snd.sfx('wind')}
   for(const c of this.com){c.tr.push([c.x,c.y]);if(c.tr.length>16)c.tr.shift();if(c.p){c.i+=2;const q=c.p[min(c.p.length-1,c.i)];if(c.i<c.p.length){c.vx=q[0]-c.x;c.vy=q[1]-c.y;c.x=q[0];c.y=q[1]}else{const l=hypot(c.vx,c.vy)||1;c.x+=c.vx/l*11;c.y+=c.vy/l*11;if(++c.after>70)c.dead=1}
     const d=hypot(c.x-m.x,c.y-m.y);if(d<LR*m.sc+(this.open(atan2(c.y-m.y,c.x-m.x))?6:34)){c.dead=1;spark(c.x,c.y,34,['#8ff6ff','#fff','#ffe27a'],7,{g:0});Snd.sfx('boom');G.shake=12;if(d<LR*m.sc+12){this.hits++;m.flash=24;Snd.sfx('star',this.hits);G.score+=600;if(this.hits<3)say(this.hits+' OF 3','')}else say('BLOCKED','FIND THE OPEN SIDE')}}
    else{const dx=h[0]-c.x,dy=h[1]-c.y,l=hypot(dx,dy)||1,v=2.1;c.vx+=(dx/l*v-c.vx)*.05;c.vy+=(dy/l*v-c.vy)*.05;const ex=c.x-m.x,ey=c.y-m.y,el=hypot(ex,ey)||1;if(el<LR*m.sc+70){c.x+=ex/el*2.4;c.y+=ey/el*2.4}c.x+=c.vx;c.y+=c.vy;if(l<36&&!G.sk.run){c.dead=1;spark(c.x,c.y,24,['#8ff6ff','#fff'],6);m.hit(10)}}}
   this.com=this.com.filter(c=>!c.dead);if(this.hits>=3)return this.solve();if(t>this.limit)this.fail('TOO SLOW')}}
 // ---- drawn in the sky
 draw(g,cx,cy){const T=G.T,m=this.m,lit=(k,X,Y,r,al=1)=>{g.globalCompositeOperation='lighter';g.globalAlpha=al;g.drawImage(A.glow[k],round(X-r),round(Y-r),round(r*2),round(r*2));g.globalAlpha=1;g.globalCompositeOperation='source-over'},dots=(p,z,f)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],n=max(1,hypot(a[0]-b[0],a[1]-b[1])/(z*.8));for(let k=0;k<n;k++){const c=f(i,k,i+k/n);if(c){g.fillStyle=c;g.fillRect(round(lerp(a[0],b[0],k/n)-cx-z/2),round(lerp(a[1],b[1],k/n)-cy-z/2),z,z)}}}};
  if(this.k===1&&this.st==='go')for(const c of this.ch)if(!c.cut){const p=this.rope(c),hot=this.hot(c),soon=this.t%96>74;if(hot){g.globalCompositeOperation='lighter';dots(p,20,()=>'rgba(255,90,40,.16)');g.globalCompositeOperation='source-over'}let d=0;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=hypot(a[0]-b[0],a[1]-b[1]),q=atan2(b[1]-a[1],b[0]-a[0]),n=ceil(l/19);for(let k=0;k<n;k++,d++){const X=round(lerp(a[0],b[0],k/n)-cx),Y=round(lerp(a[1],b[1],k/n)-cy);g.fillStyle='#0c0a2c';const big=d&1;g.fillRect(X-12,Y-(big?11:6),24,big?22:12);g.fillStyle=hot?(T+d&4?'#ffe27a':'#ff6a2c'):soon&&T&4?'#ffb89a':'#b8c8f4';g.fillRect(X-9,Y-(big?8:3),18,big?16:6);if(big){g.fillStyle='#0c0a2c';g.fillRect(X-5,Y-3,10,6)}g.fillStyle='#fff';g.fillRect(X-8,Y-(big?8:3),7,3)}}}
  if(this.k===2&&this.st==='go'){const R0=LR*m.sc+20;for(let i=0;i<64;i++){const q=i/64*TAU+this.g;if(this.open(q))continue;const X=round(m.x+cos(q)*R0-cx),Y=round(m.y+sin(q)*R0-cy),z=i&1?20:15;g.fillStyle='#1a1038';g.fillRect(X-z/2-2,Y-z/2-2,z+4,z+4);g.fillStyle=i%3?'#8a7cc0':'#a89ae0';g.fillRect(X-z/2,Y-z/2,z,z);g.fillStyle='#d8ccff';g.fillRect(X-z/2,Y-z/2,z*.6|0,4)}
   // the bare side burns, so there is no doubt which it is
   for(let i=-6;i<=6;i++){const q=this.g+i*.17,r=R0+8+((T+i*7)%24);g.fillStyle=i&1?'#ffe27a':'#ff7a3c';g.fillRect(round(m.x+cos(q)*r-cx)-3,round(m.y+sin(q)*r-cy)-3,6,6)}
   for(let i=0;i<3;i++){const X=round(m.x-cx+(i-1)*26),Y=round(m.y-cy-LR*m.sc-58);g.fillStyle='#0c0a2c';g.fillRect(X-9,Y-9,18,18);g.fillStyle=i<this.hits?'#ffd45c':'#4a4480';g.fillRect(X-6,Y-6,12,12)}
   for(const c of this.com){c.tr.forEach((q,i)=>{const z=round(4+i*1.5);g.fillStyle=`rgba(${c.p?'255,214,92':'95,220,255'},${i/40})`;g.fillRect(round(q[0]-cx-z/2),round(q[1]-cy-z/2),z,z)});if(c.p)dots(c.p.slice(c.i),4,i=>i%3?'#ffd45c':0);lit(c.p?'gold':'cyan',c.x-cx,c.y-cy,64);g.drawImage(A.comet[(T>>3)&1],round(c.x-cx-24),round(c.y-cy-24))}}
  for(const f of this.fx){const k=1-f.t/40;g.globalAlpha=k;if(f.fall)dots(f.p.map((q,i)=>[q[0],q[1]+f.t*f.t*.3*(1+(i&1)*.3)]),9,(i,k2)=>(i+k2)&1?f.c:0);else dots(f.p,f.th?max(2,round(9*k)):6,()=>f.c);g.globalAlpha=1}}
 over(g,cx,cy){const k=clamp(this.left,0,1),W=G.cam.w,bw=round(W*.6);const Y=barY();g.fillStyle='rgba(8,8,44,.8)';g.fillRect(round(W*.2)-4,Y-4,bw+8,18);g.fillStyle=k>.4?'#8ff6ff':G.T&8?'#fff':'#ff5a6e';g.fillRect(round(W*.2),Y,round(bw*k),10)}
 pad(g){const m=this.m,line=(p,c,w,d)=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash(d||[]);g.beginPath();p.forEach((q,i)=>{const u=w2p(q[0],q[1]);i?g.lineTo(...u):g.moveTo(...u)});g.stroke();g.setLineDash([])};
  if(this.k===1)for(const c of this.ch)if(!c.cut){const h=this.hot(c);line(this.rope(c),h?'#ff6a2c':'#dfe8ff',h?8:6,h?[]:[9,6])}
  if(this.k===2){const q=w2p(m.x,m.y),r=(LR*m.sc+20)*Pad.s;g.lineWidth=9;g.strokeStyle='#a89ae0';g.beginPath();g.arc(q[0],q[1],r,this.g+1.25,this.g-1.25+TAU);g.stroke();g.lineWidth=4;g.strokeStyle='#ffd45c';g.setLineDash([5,7]);g.beginPath();g.arc(q[0],q[1],r,this.g-1.15,this.g+1.15);g.stroke();g.setLineDash([]);for(const c of this.com){const u=w2p(c.x,c.y);g.fillStyle=c.p?'#ffd45c':'#8ff6ff';g.beginPath();g.arc(u[0],u[1],10+sin(G.T*.2)*2,0,TAU);g.fill();if(c.p)line(c.p.slice(c.i),'rgba(255,212,92,.6)',4,[4,7])}}}
 // the ghost hand keeps quiet at first: working it out is the game
 hint(){const m=this.m,t=this.t,late=this.n>1?60:150;
  if(this.k===1){if(t<30)return{label:'IT HAS YOU'};const run=[];let best=[];for(const c of this.ch){if(!c.cut&&!this.hot(c)){run.push(c)}else if(c.cut)continue;else run.length=0;if(run.length>best.length)best=run.slice()}const x=(G.hero.x+m.x-LR*m.sc)/2;if(!best.length||t<late)return{label:'CUT THE COLD CHAINS'};const Y=c=>{const r=this.rope(c);return r.reduce((a,b)=>abs(b[0]-x)<abs(a[0]-x)?b:a)[1]};return{label:'CUT THE COLD CHAINS',pts:[[x-8,Y(best[0])-15],[x,(Y(best[0])+Y(best[best.length-1]))/2],[x+8,Y(best[best.length-1])+15]],fix:1,fast:1}}
  const c=this.com.filter(c=>!c.p).sort((a,b)=>hypot(a.x-heroC()[0],a.y-heroC()[1])-hypot(b.x-heroC()[0],b.y-heroC()[1]))[0];if(!c||t<late)return{label:'START ON A COMET. END IN ITS OPEN SIDE'};const q=atan2(c.y-m.y,c.x-m.x),d=atan2(sin(this.g-q),cos(this.g-q)),r=LR*m.sc+74,r0=hypot(c.x-m.x,c.y-m.y),n=10;return{label:'START ON A COMET. END IN ITS OPEN SIDE',pts:[...Array.from({length:n+1},(_,i)=>{const k=i/n,z=q+d*k,l=lerp(r0,r,min(1,k*2.5));return[m.x+cos(z)*l,m.y+sin(z)*l]}),[m.x+cos(this.g)*60,m.y+sin(this.g)*60]],fix:1,fast:1}}}
function bakeTrials(){A.comet=[0,1].map(k=>pixelate(48,48,g=>{g.translate(24,24);E(g,'#2f8ad8',0,0,18+k);E(g,'#7fe6ff',-2,-2,14);E(g,'#e8ffff',-4,-4,8);E(g,'#2f8ad8',5,5,3);E(g,'#2f8ad8',-5,7,2);E(g,'#fff',-6,-7,2.5)}));A.lunaK=moonSprite(LR,['#b4acd0','#8c84b4','#5e5490','#332c60'])}
