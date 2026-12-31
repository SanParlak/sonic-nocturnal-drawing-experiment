'use strict';
// Both of these fights are won with the pencil. Touching the bosses does nothing; almost any drawing does.
const starts=(s,d)=>hypot(s.p[0][0]-heroC()[0],s.p[0][1]-heroC()[1])<d;
const isMove=s=>s.flick&&starts(s,40); // a short flick that begins on him still moves him
const bobLine=(g,p,cx,cy,c1,c2,w,t)=>{for(let i=0;i<p.length;i+=1){const y=p[i][1]+sin(i*.9+t*.4)*w;g.fillStyle=i&1?c1:c2;g.fillRect(round(p[i][0]-cx)-2,round(y-cy)-2,4,4)}};
const padLine=(g,p,col,w,dash)=>{if(p.length<2)return;g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';if(dash)g.setLineDash(dash);g.beginPath();p.forEach((q,i)=>{const u=w2p(...q);i?g.lineTo(...u):g.moveTo(...u)});g.stroke();g.setLineDash([])};
const arcAt=(x,y,r,a0,a1,n=30)=>Array.from({length:n},(_,i)=>{const a=lerp(a0,a1,i/(n-1));return[x+cos(a)*r,y+sin(a)*r]});
// ---------- THE ALARMIST: send his bells back, catch him when he dives, then wind him down ----------
class Alarmist{
 constructor(){this.name='THE ALARMIST';this.max=9;this.reset()}
 reset(){Object.assign(this,{hp:this.hp?min(this.max,ceil(this.hp/3)*3):this.max,x:560,y:300,ox:560,oy:300,t:0,st:'intro',waves:[],bells:[],nets:[],crack:0,wind:0,hand:0,spin:0,flash:0,k:'boss',r:38,n:0});G.lockCam=[410,560]}
 targets(){return[]}
 get ph(){return this.hp>6?1:this.hp>3?2:3}
 get need(){return this.ph===1?2:3}
 get free(){return['stuck','bed'].includes(this.st)}
 get verb(){return this.st==='stuck'?'WIND':this.st==='bed'?'MIDNIGHT':this.st==='dive'?'NET':['float','bells','sulk'].includes(this.st)?'WALL':''}
 home(){const h=heroC();if(this.st==='stuck')return[this.x+66,this.y];if(this.st==='bed')return[this.x,this.y];if(this.st==='dive')return[h[0]-80,h[1]-90];return null}
 go(st){this.st=st;this.t=0}
 dmg(n,why){const p=this.ph,lo=(3-p)*3;this.hp=max(lo,this.hp-n);this.flash=34;Snd.sfx('hit');Snd.sfx('bell');G.shake=9;G.freeze=6;G.score+=400*n;spark(this.x,this.y,22,['#ffc83d','#f2314f','#fff'],5);if(why)pop(this.x,this.y-56,why,'#ffe27a',20);
  if(this.hp<=0){this.go('bed');this.wind=0;say('ONE LAST THING','')}else if(this.ph!==p){this.wind=0;this.go('dizzy');say(this.ph===2?'NOW HE DIVES':'HE IS RUNNING LATE','')}}
 net(p){this.nets.push({p:resample(p,6),t:300});if(this.nets.length>3)this.nets.shift();Snd.sfx('magic')}
 claim(s){if(isMove(s)||this.st==='dead'||this.st==='intro')return false;
  if(this.st==='bed'){if(s.dy<0&&-s.dy>abs(s.dx)*.8){this.go('dead');this.hand=0;Snd.play(null);Snd.sfx('bell');say('MIDNIGHT','GO BACK TO SLEEP')}else pop(this.x,this.y-56,'UP TO THE TWELVE','#ffe27a');return true}
  if(this.st==='stuck'){let w=0,m=0;const p=s.p;for(let i=1;i<p.length;i++){let d=atan2(p[i][1]-this.y,p[i][0]-this.x)-atan2(p[i-1][1]-this.y,p[i-1][0]-this.x);while(d>PI)d-=TAU;while(d<-PI)d+=TAU;w+=d;m+=abs(d)}
   w=max(abs(w),m*.5)*(w<0?1:-1);this.spin=w>0?-1:1;this.spinT=26+abs(w)*5;this.wind+=abs(w);let n=0;while(this.wind>=TAU*.78){this.wind=max(0,this.wind-TAU);n++}if(n)this.dmg(n,n>1?n+' TURNS':'ONE TURN');else{Snd.sfx('spin',2);pop(this.x,this.y-56,'KEEP WINDING','#ffe27a')}return true}
  this.net(s.p);return true}
 update(){const a=G.hero,h=heroC();this.ox=this.x;this.oy=this.y;this.t++;if(this.free)G.ink=100;if(this.flash)this.flash--;if(this.spinT>0){this.spinT--;this.hand+=this.spin*.5}else if(this.st!=='dead')this.hand+=this.st==='bells'?.3:.03;const fy=700,P=this.ph;
  const hov=(X,Y)=>{this.x+=(clamp(X,110,710)-this.x)*.03;this.y+=(Y+sin(G.wt*.05)*18-this.y)*.05};
  switch(this.st){
  case'intro':this.y=lerp(this.y,440,.04);if(this.t===50){Snd.sfx('bell');G.shake=6}if(this.t>110)this.go('float');break;
  case'float':hov(h[0]>410?h[0]-240:h[0]+240,440);if(this.t>(P===3?50:80)){this.n++;this.go(P>1&&this.n%2?'dive':'bells')}break;
  case'bells':hov(this.x,430);{const gap=P===3?34:46;if(this.t>=20&&(this.t-20)%gap===0&&(this.t-20)/gap<P){const d=atan2(h[1]-this.y,h[0]-this.x)+((this.t-20)/gap-(P-1)/2)*.22;this.bells.push({x:this.x,y:this.y,ox:this.x,oy:this.y,vx:cos(d)*(2.3+P*.25),vy:sin(d)*(2.3+P*.25),t:0});Snd.sfx('bell')}if(this.t>20+gap*P+40&&!this.bells.length)this.go('float')}break;
  case'dive':if(this.t<64){this.x+=(h[0]-this.x)*.12;this.y+=(350-this.y)*.1;this.vy=0}else{this.vy=min(11,this.vy+.42);this.y+=this.vy;const n=this.nets.find(n=>distTo(n.p,this.x,this.y+24)<38);if(n){n.t=min(n.t,40);n.hit=20;this.vy=-9;this.go('caught');Snd.sfx('spring');say('CAUGHT','');G.shake=8;G.score+=500}
    else if(this.y>=fy-42){this.y=fy-42;Snd.sfx('boom');G.shake=14;for(const d of[-1,1])this.waves.push({x:this.x+d*20,v:d*3.8,l:200});spark(this.x,fy,24,['#ff9d55','#fff'],5,{vy:-2});this.go('sulk')}}break;
  case'sulk':if(this.t>50)this.go('float');break;
  case'caught':this.vy+=.3;this.y+=this.vy;this.hand-=.6;if(this.t>24)this.go('fall');break;
  case'fall':this.vy=(this.vy||0)+.6;this.y+=this.vy;this.x=clamp(this.x,130,690);if(this.y>=fy-46){this.y=fy-46;this.wind=0;this.crack=0;this.bells=[];Snd.sfx('boom');Snd.sfx('shatter');G.shake=12;spark(this.x,this.y,26,['#cfe8ff','#fff'],5);this.go('stuck')}break;
  case'stuck':if(this.t>560)this.go('float');break;
  case'dizzy':this.y+=(520+sin(this.t*.2)*10-this.y)*.08;if(this.t>80)this.go('float');break;
  case'bed':this.y+=(560-this.y)*.08;this.x+=(410-this.x)*.05;this.waves=[];this.bells=[];break;
  case'dead':this.y+=.4;if(this.t%7===0&&this.t<100){spark(this.x+Math.random()*70-35,this.y+Math.random()*70-35,14,['#ffc83d','#fff','#8ff6ff'],4);Snd.sfx('pop',this.t/14|0)}if(this.t===120){G.flash=1;Snd.sfx('boom');this.gone=1;bossDone('bell')}break}
  for(const b of this.bells){b.ox=b.x;b.oy=b.y;b.t++;if(b.back){const d=hypot(this.x-b.x,this.y-b.y)||1;b.x+=(this.x-b.x)/d*9;b.y+=(this.y-b.y)/d*9;if(d<46){b.dead=1;this.flash=16;G.shake=6;Snd.sfx('hit');Snd.sfx('shatter');spark(b.x,b.y,16,['#cfe8ff','#fff','#ffc83d'],4);if(['float','bells','sulk','dive'].includes(this.st)&&++this.crack>=this.need){this.vy=-4;this.go('fall');say('THE GLASS BREAKS','')}else pop(this.x,this.y-56,this.crack+' OF '+this.need,'#cfe8ff')}}
   else{b.x+=b.vx;b.y+=b.vy;const n=this.nets.find(n=>distTo(n.p,b.x,b.y)<20);if(n){b.back=1;n.hit=16;Snd.sfx('spring');Snd.sfx('star',this.crack);spark(b.x,b.y,12,['#fff','#8ff6ff'],4);G.score+=150}else if(hypot(b.x-h[0],b.y-h[1])<24){if(hurt(b.x))b.dead=1}if(b.y>fy-8||b.x<0||b.x>820){b.dead=1;Snd.sfx('deny');spark(b.x,min(b.y,fy-8),10,['#ff9d55','#fff'],3)}}}
  this.bells=this.bells.filter(b=>!b.dead);for(const n of this.nets){n.t--;if(n.hit)n.hit--}this.nets=this.nets.filter(n=>n.t>0);
  for(const w of this.waves){w.x+=w.v;w.l--;if(abs(w.x-a.x)<13&&a.y>fy-26)hurt(w.x)}this.waves=this.waves.filter(w=>w.l>0&&w.x>0&&w.x<820);
  if(['float','bells','dive','sulk'].includes(this.st)&&!this.flash&&hypot(h[0]-this.x,h[1]-this.y)<52){if(G.sk.run||a.rolling||G.over||G.super){G.sk.run=null;a.launch(sign(h[0]-this.x||1)*5,-4.4,true);G.sk.flut=false;Snd.sfx('deny');pop(this.x,this.y-56,'THE GLASS HOLDS','#cfe8ff');this.flash=14}else hurt(this.x)}}
 draw(g,cx,cy,al){if(this.gone)return;const x=lerp(this.ox,this.x,al)-cx,y=lerp(this.oy,this.y,al)-cy,sh=this.st==='bells'||this.st==='dive'&&this.t<64?sin(G.T*1.7)*2:0,sleepy=this.st==='dead'||this.st==='bed';
  if(this.st==='dive'){g.fillStyle='rgba(255,217,138,.3)';g.fillRect(round(x)-34,0,68,2000)}
  for(const n of this.nets){g.globalAlpha=min(1,n.t/50);bobLine(g,n.p,cx,cy,'#8ff6ff','#fff',n.hit?5:1,G.T);g.globalAlpha=1}
  g.save();g.translate(round(x+sh),round(y));if(['dizzy','caught'].includes(this.st))g.rotate(sin(this.t*.2)*.2);
  g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,-88,-88,176,176);g.globalCompositeOperation='source-over';const kx=this.x>G.hero.x?48:-48;g.save();g.translate(kx,4);if(kx<0)g.scale(-1,1);g.drawImage(A.key,-15,-14);g.restore();
  g.drawImage(A.clock[this.st==='bells'?(G.T>>1)&1:0],-48,-52);
  const L=(a,l,w,c)=>{for(let i=2;i<l;i+=1.5){g.fillStyle=c;g.fillRect(round(cos(a)*i-w/2),round(sin(a)*i-w/2),w,w)}};
  g.fillStyle='#0c0a2c';if(this.st==='stuck'||this.st==='dizzy'||this.st==='caught'||this.flash){for(const s of[-9,9])for(let i=-3;i<=3;i++){g.fillRect(s+i,-5+i,2,2);g.fillRect(s+i,-5-i,2,2)}}else if(sleepy){for(const s of[-9,9])for(let i=-4;i<=4;i++)g.fillRect(s+i,-4+(4-abs(i)>>1),2,2)}else for(const s of[-1,1]){g.fillRect(s*9-3,-9,6,10);for(let i=0;i<9;i++)g.fillRect(s*(5+i)-1,-9-(i>>1),2,3);g.fillStyle='#fff';g.fillRect(s*9-1,-6,2,3);g.fillStyle='#0c0a2c'}
  g.fillStyle='#7a1230';g.fillRect(-8,9,16,this.st==='bells'?8:3);L(this.hand-PI/2,17,2,'#f2314f');L(this.st==='dead'?-PI/2:this.hand/6,12,3,'#3a1840');
  // the glass over his face, and what your bells have done to it
  if(!['stuck','dizzy','bed','dead'].includes(this.st)){g.fillStyle='rgba(220,240,255,.75)';for(let i=0;i<14;i++){const a=-2.6+i*.07;g.fillRect(round(cos(a)*33),round(sin(a)*33),2,2)}g.fillStyle='#fff';for(let c=0;c<this.crack;c++)for(let k=0;k<3;k++){let X=[-14,15,2][c%3],Y=[-14,8,18][c%3],A0=c*2+k*2.1;for(let i=0;i<9;i++){X+=cos(A0+(i&2?.7:-.5))*2.2;Y+=sin(A0+(i&2?.7:-.5))*2.2;g.fillRect(round(X),round(Y),2,2)}}}
  if(this.flash&&this.flash&2){g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.drawImage(A.clock[0],-48,-52)}g.restore();
  if(this.st==='stuck'){const u=min(1,this.wind/(TAU*.78));for(let i=0;i<40;i++){const a=-PI/2-i/40*TAU;g.fillStyle=i/40<u?'#ffe27a':'rgba(255,255,255,.35)';g.fillRect(round(x+cos(a)*60)-2,round(y+sin(a)*60)-2,4,4)}g.fillStyle='#ffc83d';g.fillRect(round(x)-50,round(y)+58,round(100*(1-this.t/560)),3)}
  if(this.st==='bed')for(let i=0;i<9;i++){g.fillStyle=(i-(G.T>>2))%4?'#ffe27a':'#fff';g.fillRect(round(x)-2,round(y)-20-i*9,4,5)}
  A.bellet=A.bellet||pixelate(30,30,g=>{g.translate(15,15);P(g,'#ffc83d',g=>{g.moveTo(-11,7);g.quadraticCurveTo(-8,3,-8,-3);g.bezierCurveTo(-8,-14,8,-14,8,-3);g.quadraticCurveTo(8,3,11,7)});P(g,'#fff3b0',g=>g.ellipse(-3,-4,2,5,.2,0,TAU));E(g,'#f2314f',0,9,3)});
  for(const b of this.bells){const bx=round(lerp(b.ox,b.x,al)-cx),by=round(lerp(b.oy,b.y,al)-cy);g.globalCompositeOperation='lighter';g.drawImage(b.back?A.glow.cyan:A.glow.pink,bx-32,by-32,64,64);g.globalCompositeOperation='source-over';g.save();g.translate(bx,by);g.rotate(sin(b.t*.5)*.5);g.drawImage(A.bellet,-15,-15);g.restore()}
  for(const w of this.waves){const wx=round(w.x-cx),wy=round(700-cy);for(let i=0;i<4;i++){g.fillStyle=['#ffd98a','#ff9d55','#f2314f','#8c1d4c'][i];const hh=22-i*5+((G.T>>2)&1)*3;g.fillRect(wx-3-i*3*sign(w.v),wy-hh,4,hh)}}}
 extra(g){for(const n of this.nets)padLine(g,n.p,'#8ff6ff',4);for(const b of this.bells){const q=w2p(b.x,b.y);g.fillStyle=b.back?'#8ff6ff':'#ffd45c';g.beginPath();g.arc(q[0],q[1],8,0,TAU);g.fill();if(!b.back)padLine(g,[[b.x,b.y],[b.x+b.vx*40,b.y+b.vy*40]],'rgba(255,122,168,.7)',2,[3,6])}if(this.st==='dive')padLine(g,[[this.x,this.y+40],[this.x,690]],'#ff7aa8',2.5,[8,8]);if(this.st==='stuck'){const u=min(1,this.wind/(TAU*.78)),q=w2p(this.x,this.y);if(u>0){g.strokeStyle='#ffd45c';g.lineWidth=5;g.beginPath();g.arc(q[0],q[1],62*Pad.s,-PI/2-u*TAU,-PI/2);g.stroke()}}}
 hint(){const h=heroC(),x=this.x,y=this.y;if(this.st==='stuck')return{label:'WIND HIM UP. ROUND AND ROUND',pts:arcAt(x,y,66,-PI/2,-PI/2-TAU*2,60),fast:1};if(this.st==='bed')return{label:'SET HIM TO MIDNIGHT. DRAW UP',pts:[[x,y],[x,y-50],[x,y-105]]};
  if(this.st==='dive')return{label:'CATCH HIM. DRAW A NET',pts:Array.from({length:12},(_,i)=>[this.x-85+i*15.5,min(h[1]-60,560)+sin(i/11*PI)*16])};
  const b=this.bells.filter(b=>!b.back).sort((p,q)=>hypot(p.x-h[0],p.y-h[1])-hypot(q.x-h[0],q.y-h[1]))[0];if(b){const a=atan2(b.vy,b.vx),X=lerp(b.x,h[0],.55),Y=lerp(b.y,h[1],.55);return{label:'DRAW A WALL. BOUNCE IT BACK',pts:Array.from({length:10},(_,i)=>[X-sin(a)*(i-4.5)*15,min(690,Y+cos(a)*(i-4.5)*15)])}}
  return['float','bells'].includes(this.st)?{label:'DRAW WALLS TO BLOCK HIS BELLS',pts:null}:null}
}
// ---------- INKUBUS: it eats what you draw, so choose what you feed it ----------
const GLYPH={infinity:t=>[sin(t*TAU)*70,sin(t*TAU*2)*32],circle:t=>[cos(t*TAU-PI/2)*52,sin(t*TAU-PI/2)*52],spiral:t=>[cos(t*TAU*2.2)*(6+t*52),sin(t*TAU*2.2)*(6+t*52)],zigzag:t=>{const k=t*4,i=min(3,floor(k)),f=k-i,Y=[36,-36,36,-36,36];return[-72+k*36,lerp(Y[i],Y[i+1],f)]}};
const DIET=['bait','smear','copy'];
class Inkubus{
 constructor(){this.name='INKUBUS';this.max=9;this.hp=9;this.k='boss';this.reset()}
 reset(){Object.assign(this,{x:600,y:300,ox:600,oy:300,t:0,st:'intro',flash:0,stars:[],meal:null,cells:null,shade:null});G.lockCam=[450,540];this.phase=this.ph}
 targets(){return[]}
 get ph(){return this.hp>6?1:this.hp>3?2:3}
 get free(){return DIET.includes(this.st)}
 get verb(){return{bait:'FEED IT',smear:'RUB IT OUT',copy:'LEAD IT'}[this.st]||''}
 home(){if(this.st==='bait'&&this.stars[0])return[this.x,this.y+40];if(this.st==='smear')return[this.x-130,this.y-60];if(this.shade)return[this.shade.x,this.shade.y];return null}
 dmg(n,why){const p=this.ph,lo=(3-p)*3;this.hp=max(lo,this.hp-n);this.flash=40;G.freeze=7;G.shake=12;Snd.sfx('hit');Snd.sfx('boom');G.score+=600;spark(this.x,this.y,30,['#ff5a8c','#fff','#7a3ff0'],6);if(why)pop(this.x,this.y-70,why,'#ff9ac0',20);this.stars=[];this.meal=null;this.cells=null;this.shade=null;
  if(this.ph!==p){this.phase=this.ph;this.st='shift';say(this.ph===2?'IT SPILLS EVERYWHERE':'IT LEARNED YOUR HANDWRITING','')}else this.st='reel';this.t=0;if(this.hp<=0){this.hp=0;this.st='flee';say('IT RUNS','')}}
 claim(s){if(this.st==='throw'||this.st==='intro'||isMove(s))return false;
  if(this.st==='bait'){const p=resample(s.p,4),d=q=>hypot(q[0]-this.x,q[1]-this.y);if(d(p[p.length-1])<d(p[0]))p.reverse();this.meal={p,i:0,n:0};this.st='eat';this.t=0;Snd.sfx('ink');return true}
  if(this.st==='smear'){this.rub(s.p);return true}
  if(this.st==='copy'&&this.shade){const c=this.shade,p=resample(s.p,4),d=q=>hypot(q[0]-this.x,q[1]-this.y);if(d(p[0])<d(p[p.length-1]))p.reverse();c.p=p;c.i=0;c.d=1;c.run=1;c.on=true;Snd.sfx('go',2);return true}
  return true}
 rub(p){if(!this.cells)return;for(const c of this.cells)if(!c.off&&distTo(p,c.x,c.y)<36){c.off=1;Snd.sfx('scratch');spark(c.x,c.y,5,['#7a3ff0','#ff9ac0','#fff'],3)}}
 volley(n,sp=2){const h=heroC();for(let i=0;i<n;i++){const a=atan2(h[1]-this.y,h[0]-this.x)+(i-(n-1)/2)*.34;G.W.ents.push({k:'orb',x:this.x,y:this.y+10,ox:this.x,oy:this.y,vx:cos(a)*sp,vy:sin(a)*sp,t:0})}Snd.sfx('ink')}
 update(){this.ox=this.x;this.oy=this.y;this.t++;if(this.free)G.ink=100;if(this.flash)this.flash--;const h=heroC(),t=this.t,T=G.wt;
  const hov=(bx,by,k=1)=>{this.x+=(bx+sin(T*.021)*120*k-this.x)*.03;this.y+=(by+sin(T*.034)*26*k-this.y)*.05};
  switch(this.st){
  case'intro':hov(520,410);if(t===30)Snd.sfx('ink');if(t>110)this.next();break;
  case'reel':hov(450,410);if(t>50)this.next();break;
  case'shift':hov(450,410);if(t%10===0)spark(this.x,this.y,8,['#0a0618','#7a3ff0'],5);if(t>110)this.next();break;
  case'throw':hov(h[0]>450?300:560,410);if(t===30||t===70)this.volley(this.ph+1);if(t>110){this.st=DIET[this.ph-1];this.t=0;Snd.sfx('magic');
    if(this.st==='bait'){const k=this.k0=(this.k0||0)+1;this.stars=[[290,470],[450,580],[610,470]].map((q,i)=>({x:q[0]+sin(k*2+i*3)*30,y:q[1]+cos(k*3+i*2)*40}));say('IT IS HUNGRY','')}
    if(this.st==='smear'){this.cells=[];for(let j=-2;j<=2;j++)for(let i=-4;i<=4;i++)if((i/4.6)**2+(j/2.6)**2<1)this.cells.push({x:450+i*38+(j&1)*8,y:440+j*38,k:hash(i+9,j+5)*TAU})}
    if(this.st==='copy'){const L=G.lastStrokes&&G.lastStrokes.length?G.lastStrokes[G.lastStrokes.length-1]:[[200,660],[350,540],[500,660]],p=resample(L.map(q=>[clamp(q[0],60,840),clamp(q[1],520,684)]),4);if(p.length<30){p.length=0;for(let i=0;i<60;i++)p.push([240+i*7,650-sin(i/59*PI)*90])}this.shade={p,i:0,x:p[0][0],y:p[0][1],on:false,d:1};say('IT COPIES YOUR LAST LINE','')}}break;
  case'bait':hov(450,400,.5);if(t%260===200)this.volley(2);break;
  case'eat':{const m=this.meal;if(!m){this.next();break}const q=m.p[floor(m.i)],d=hypot(q[0]-this.x,q[1]-this.y);if(!m.go&&d>16){const v=min(d,11);this.x+=(q[0]-this.x)/d*v;this.y+=(q[1]-this.y)/d*v}else{m.go=1;m.i=min(m.p.length-1,m.i+2.4);const u=m.p[floor(m.i)];this.x=u[0];this.y=u[1];if(t%5===0)Snd.pen(.3,.8);if(m.i>=m.p.length-1){if(m.n)this.dmg(min(2,m.n),m.n>1?m.n+' STARS. TOO HOT':'TOO HOT');else{this.st='bait';this.t=0;this.meal=null;pop(this.x,this.y-80,'TASTY. ADD A STAR','#ff9ac0');Snd.sfx('deny')}break}}
    for(const s of this.stars)if(!s.off&&hypot(s.x-this.x,s.y-this.y)<64){s.off=1;m.n++;Snd.sfx('star',m.n);spark(s.x,s.y,16,['#ffe27a','#fff'],4)}}break;
  case'smear':this.x+=(450-this.x)*.1;this.y+=(440-this.y)*.1;if(this.cells){const n=this.cells.filter(c=>c.off).length;if(n>=this.cells.length*.72){this.dmg(2,'RUBBED OUT');break}}if(t%260===200)this.volley(2);break;
  case'copy':{const s=this.shade;if(!s){this.next();break}if(!s.run)hov(h[0]>450?330:560,400,.5);if(t>46)s.on=true;if(s.on){s.i+=s.d*(s.run?3:.6);const L=s.p.length-1;if(s.i>=L||s.i<=0){s.i=clamp(s.i,0,L);s.d*=-1;if(s.run){s.run=0;pop(s.x,s.y-30,'LEAD IT TO THE INK','#ff9ac0')}}const q=s.p[floor(s.i)];s.x=q[0];s.y=q[1];if(s.run&&hypot(s.x-this.x,s.y-this.y)<88){spark(s.x,s.y,26,['#ff5a8c','#fff'],5);this.dmg(2,'IT ATE ITSELF');break}if(!s.run&&hypot(h[0]-s.x,h[1]-s.y)<24)hurt(s.x)}if(t%260===200)this.volley(2)}break;
  case'flee':this.x+=4;this.y-=.6;if(t===50){bossDone('blot')}break}
  if(['throw','bait','copy'].includes(this.st)&&hypot(h[0]-this.x,h[1]-this.y)<52){if(G.sk.run){G.sk.run=null;G.hero.launch(sign(h[0]-this.x||1)*5,-4,true);pop(this.x,this.y-60,'IT DRINKS THE BLOW','#b48cff')}else hurt(this.x)}}
 next(){this.st='throw';this.t=0}
 draw(g,cx,cy,al){const x=round(lerp(this.ox,this.x,al)-cx),y=round(lerp(this.oy,this.y,al)-cy),hot=this.flash>0||this.st==='shift',lit=(X,Y,k,r)=>{g.globalCompositeOperation='lighter';g.drawImage(A.glow[k],X-r,Y-r,r*2,r*2);g.globalCompositeOperation='source-over'};lit(x,y,'ink',120);
  if(this.cells&&Pad.pen&&Pad.pen.moved)this.rub(Pad.pen.w.slice(-14));
  const m=this.meal;if(m)bobLine(g,m.p.slice(floor(m.i)),cx,cy,'#8ff6ff','#fff',1,G.T);
  for(const s of this.stars)if(!s.off){const X=round(s.x-cx),Y=round(s.y-cy+sin(G.T*.07+s.x)*4);lit(X,Y,'gold',54);A.hot=A.hot||pixelate(36,36,g=>{g.translate(18,18);P(g,'#ffc83d',g=>{for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i&1?6.5:15;g.lineTo(cos(a)*r,sin(a)*r)}});P(g,'#fff6c0',g=>{for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i&1?3.5:8.5;g.lineTo(cos(a)*r,sin(a)*r)}})});g.drawImage(A.hot,X-18,Y-18)}
  if(this.cells){A.blob=A.blob||pixelate(70,66,g=>{g.translate(35,33);E(g,'#7a3ff0',0,0,30,28);E(g,'#1a0f3e',0,2,28,25);E(g,'#0a0618',2,4,22,18);E(g,'#b48cff',-11,-12,5,3)},{outline:null});for(const c of this.cells)if(!c.off)g.drawImage(A.blob,round(c.x-cx-35+sin(G.T*.05+c.k)*3),round(c.y-cy-33+cos(G.T*.06+c.k)*3))}
  else g.drawImage(drawInk(G.T+this.t*.2,{hot}),x-105,y-84);inkFace(g,x,y,this.st==='reel'||this.flash>0,G.hero.x-this.x,G.hero.y-this.y);
  if(this.st==='bait'||this.st==='eat'){const o=9+round(sin(G.T*.2)*3);g.fillStyle='#ff5a8c';g.fillRect(x-15,y+10,30,o+4);g.fillStyle='#2a0418';g.fillRect(x-12,y+12,24,o);g.fillStyle='#fff';for(let i=-12;i<12;i+=6)g.fillRect(x+i+1,y+12,3,4)}
  const s=this.shade;if(s){for(let i=0;i<s.p.length;i+=3){g.fillStyle=(i+G.T>>2)%3?'#a82a78':'#ff9ac0';g.fillRect(round(s.p[i][0]-cx)-1,round(s.p[i][1]-cy)-1,3,3)}if(s.on){const X=round(s.x-cx),Y=round(s.y-cy);lit(X,Y,'pink',40);g.drawImage(A.shade[(G.T>>2)&7],X-31,Y-34)}}}
 extra(g){for(const s of this.stars)if(!s.off){const q=w2p(s.x,s.y);g.fillStyle='#ffd45c';g.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=(i&1?6:14)+sin(G.T*.12)*1.5;g.lineTo(q[0]+cos(a)*r,q[1]+sin(a)*r)}g.fill()}
  if(this.meal)padLine(g,this.meal.p.slice(floor(this.meal.i)),'#5fe6ff',5);if(this.cells){g.fillStyle='rgba(180,140,255,.5)';g.beginPath();for(const c of this.cells)if(!c.off){const q=w2p(c.x,c.y);g.moveTo(q[0]+20*Pad.s,q[1]);g.arc(q[0],q[1],20*Pad.s,0,TAU)}g.fill()}}
 hint(){const x=this.x,y=this.y;if(this.st==='bait'){const S=this.stars.slice().sort((p,q)=>p.x-q.x);return{label:'IT EATS YOUR LINES. DRAW THROUGH THE STARS',pts:spline([[x,y],...S.map(s=>[s.x,s.y])]),fast:1}}if(this.st==='eat')return{label:'THERE IT GOES',pts:null};
  if(this.st==='smear')return{label:'SCRIBBLE IT OUT',pts:Array.from({length:60},(_,i)=>{const u=i/59*7,k=floor(u),f=u-k;return[300+i*5.1,k&1?lerp(510,370,f):lerp(370,510,f)]}),fast:1};
  if(this.shade)return this.shade.on?{label:'IT RUNS YOUR LINE. LEAD IT HOME',pts:Array.from({length:20},(_,i)=>{const u=i/19;return[lerp(this.shade.x,x,u),lerp(this.shade.y,y,u)-sin(u*PI)*30]})}:{label:'IT IS COPYING YOU',pts:null};return this.st==='throw'?{label:'DODGE',pts:null}:null}
}
function inkEye(g,x,y,r,o,dx,dy){const l=hypot(dx,dy)||1;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i/(r*r)+j*j/(r*r*.55*max(.02,o))>1)continue;const u=i-dx/l*r*.35,v=j-dy/l*r*.2,d=hypot(u,v);g.fillStyle=d<r*.22?'#0a0416':d<r*.5?'#ff3c78':'#fff0f6';g.fillRect(x+i,y+j,1,1)}}
function inkFace(g,x,y,hurt,dx,dy){for(const s of[-1,1]){if(hurt){g.fillStyle='#ff5a8c';for(let i=-6;i<=6;i++){g.fillRect(x+s*17+i,y-20+i,2,2);g.fillRect(x+s*17+i,y-20-i,2,2)}}else inkEye(g,x+s*17,y-20,9,1,dx,dy)}g.fillStyle='#ff9ac0';for(let i=-14;i<=14;i++){const yy=y+8+round(sin(i*.22+PI/2)*5);g.fillRect(x+i,yy,1,1);if(i%5===0){g.fillStyle='#fff';g.fillRect(x+i,yy+1,2,3);g.fillStyle='#ff9ac0'}}}
