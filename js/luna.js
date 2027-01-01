'use strict';
// ---------- THE MOON: it has watched every night of this. Super Sonic, open sky, and your lines are how he flies ----------
SKYBASE.luna='#120a38';
SKY.luna=['#03031c','#0b0a3a','#1d1260','#3c1c84','#7a2a94','#c8487e','#ff8a6a','#ffc880'];
SKY.luna2=['#021420','#04283c','#064a5c','#0c7078','#2aa08c','#7ad0a0','#d8f0b0','#fff6d0'];
SKY.luna3=['#000004','#08020c','#14041a','#2a0620','#4c0a26','#7c1428','#b82a26','#f0602c'];
Object.assign(SONGS,{luna:{bpm:166,pad:1,ch:[[38,62,65,69,74],[34,62,65,70,74],[41,60,65,69,72],[36,60,64,67,72],[43,62,67,70,74],[38,62,65,69,74],[34,62,65,70,74],[45,61,64,69,73]],bass:'x.xxx.5xx.xxo.5o',arp:'0123412342341234',in:0,ld:3,
 mel:mel('74:4 77:4 81:6 79:2 77:4 74:4 82:8 81:6 84:2 81:4 77:4 79:12 76:4 82:6 81:2 79:4 82:4 86:8 81:4 77:4 82:4 86:4 89:8 88:4 85:4 81:8'),dr:{k:'x..xx...x..xx.x.',s:'....x.......x.xx',h:'xxoxxxoxxxoxxxox'}}});
const LR=170,LUN={x0:30,x1:830,y0:130,y1:710};
LEVELS.luna=()=>{const W=new World('luna',760);W.w=860;W.fl=Array(110).fill(VOID);W.start=[190,470];W.arena=1;W.fly=1;W.top=100;return W};
function bakeLuna(){A.sky.luna=skyCanvas(SKY.luna);A.sky.luna2=skyCanvas(SKY.luna2);A.sky.luna3=skyCanvas(SKY.luna3);A.moon.luna=A.moon.lull;A.eyeCol.luna=A.eyeCol.lull;A.layers.luna=A.layers.lull;
 A.lunaS=[['#fffdf0','#ffeec4','#f4c8a0','#c08a98'],['#f0fff8','#b8f0dc','#6cc4bc','#2c7a88'],['#3a1420','#22081a','#120412','#080208'],['#fffff8','#fff6d8','#f8dcc0','#d0a8c0']].map(c=>moonSprite(LR,c));
 A.rock=[[13,1],[17,5],[21,9]].map(([r,s])=>pixelate(56,56,g=>{g.translate(28,28);const pt=k=>{const a=k/9*TAU,q=r*(.82+hash(k,s)*.34);return[cos(a)*q,sin(a)*q]};P(g,'#8a6a9c',g=>{for(let k=0;k<9;k++)g.lineTo(...pt(k))});P(g,'#c8a0b8',g=>g.ellipse(-r*.25,-r*.3,r*.5,r*.4,-.4,0,TAU));P(g,'#5c4478',g=>{g.ellipse(r*.3,r*.2,r*.2,r*.16,0,0,TAU)});P(g,'#5c4478',g=>g.ellipse(-r*.3,r*.35,r*.14,r*.1,0,0,TAU))}));
 A.crater=[0,1].map(k=>pixelate(64,64,g=>{g.translate(32,32);E(g,'#c8483c',0,0,27,25);E(g,'#ff9a3c',0,1,23,21);E(g,k?'#fff':'#ffe27a',0,2,k?17:14,k?15:12);E(g,'#fff',-4,-2,5,4)}))}
// how he moves when there is no ground
function flyStep(a){const s=G.stick,B=G.boss,on=G.super&&!(B&&['intro','lull','asleep'].includes(B.st)),v=on?9.5:B&&B.st==='scatter'?5.5:4,k=on?.16:.1;a.speed+=(s[0]*v-a.speed)*k;a.vy+=(s[1]*v+sin(G.wt*.06)*.5-a.vy)*k;a.ground=false;a.rolling=false;a.angle=0;if(B&&B.pull)B.pull(a);
 a.x=clamp(a.x+a.speed,LUN.x0,LUN.x1);a.y=clamp(a.y+a.vy,LUN.y0,LUN.y1);a.dir=s[0]<-.5?-1:s[0]>.2?1:a.dir||1}
function flyTap(){const a=G.hero,h=heroC(),B=G.boss;if(!B||!G.super||['intro','lull','asleep'].includes(B.st))return;const s=G.stick,l=hypot(...s);let d=l>.2?[s[0]/l,s[1]/l]:[a.dir,0],L=210;if(l<=.2){const t=B.near(h);if(t){const q=hypot(t[0]-h[0],t[1]-h[1])||1;d=[(t[0]-h[0])/q,(t[1]-h[1])/q];L=q+50}}B.fly(Array.from({length:12},(_,i)=>[h[0]+d[0]*L*i/11,h[1]+d[1]*L*i/11]),1)}
class Luna{
 constructor(){this.name='THE MOON';this.k='boss';this.max=9;this.hp=9;this.seen={};this.reset(1)}
 reset(first){Object.assign(this,{x:430,y:430,ox:430,oy:430,t:0,st:'intro',flash:0,inv:0,rocks:[],crat:[],gems:[],got:0,waves:[],beam:null,wind:0,bands:0,rot:0,mend:0,lost:0,lid:0,sc:.42,vib:0,turn:0,rib:[],n:0,ang:null,fail:0});if(this.fist){this.fist.st0=null;G.move=null}if(!first){this.st='atk';this.sc=1;this.place();G.shield=0;goldHero();G.rings=max(G.rings,60);goSuper(1);Snd.play('luna');G.prevSong='luna'}}
 get ph(){return this.hp>6?3:this.hp>3?2:1} // three, two, one: hp left in thirds
 get act(){return 4-this.ph}
 get verb(){return this.st==='lull'?'HUSH':['intro','asleep','doom','over'].includes(this.st)?'':'FLY'}
 word(s){return this.st==='fists'?HITS[fistOf(s)][0]:''}
 get free(){return 1}
 targets(){return[]}
 home(){return this.st==='lull'?[this.x,this.y-70]:null}
 spot(){return this.act===1?[600,350]:this.act===2?[430,425]:[560,410]}
 place(){[this.x,this.y]=this.spot();this.ox=this.x;this.oy=this.y}
 go(st){this.st=st;this.t=0}
 // every line is a flight
 fly(p,tap){this.tp=tap;const h=heroC();G.sk.go('free',[h,...p],{max:17});Snd.sfx('boost')}
 claim(s,raw){if(['intro','asleep','doom','over'].includes(this.st))return true;if(this.st==='fists')return this.fist.claim(s,raw);
  if(this.st==='lull'){let d=0;for(let i=1;i<s.p.length;i++)if(abs(s.p[i][0]-this.x)<LR+60)d+=max(0,s.p[i][1]-s.p[i-1][1]);if(d>24){this.lidT=min(1,(this.lidT||0)+d/330);Snd.sfx('star',floor(this.lidT*4));if(this.lidT<1)say(this.lidT>.6?'ALMOST':'GENTLY','')}else pop(this.x,this.y-LR-10,'DOWNWARDS','#fff6d8',20);return true}
  this.fly(s.p);return true}
 near(h){const c=[...this.crat.filter(c=>!c.off).map(c=>this.cp(c)),...this.gems.filter(g=>!g.got).map(g=>[g.x,g.y]),...this.rocks.map(r=>[r.x,r.y])].filter(q=>hypot(q[0]-h[0],q[1]-h[1])<300).sort((p,q)=>hypot(p[0]-h[0],p[1]-h[1])-hypot(q[0]-h[0],q[1]-h[1]));return c[0]}
 cp(c){const a=c.a+this.rot;return[this.x+cos(a)*LR*.7,this.y+sin(a)*LR*.7]}
 pull(a){if(G.sk.run)return;const dx=this.x-a.x,dy=this.y-(a.y-18),d=hypot(dx,dy)||1;if(this.act===2&&['atk','open'].includes(this.st)&&d<430){a.x+=dx/d*1.7;a.y+=dy/d*1.7}if(!['intro','lull','asleep'].includes(this.st)&&d<LR*this.sc+26){a.x-=dx/d*(LR*this.sc+26-d);a.y-=dy/d*(LR*this.sc+26-d);if(this.act===2&&!this.inv){this.hit(3);a.speed=-dx/d*11;a.vy=-dy/d*11}}}
 hit(c=this.act===2?6:8){const a=G.hero;if(this.inv||G.sk.run||!G.super||['intro','reel','lull','asleep','doom','fists'].includes(this.st))return;this.inv=80;const n=min(G.rings,c);G.rings-=n;for(let i=0;i<n;i++)spark(a.x,a.y-18,1,['#ffd45c'],6,{g:.1,s:3,l:40});G.shake=10;Snd.sfx('hurt');a.speed=-6;a.vy=-3}
 dmg(why){const p=this.ph;this.hp--;this.flash=44;G.freeze=9;G.shake=18;G.flash=.45;Snd.sfx('hit');Snd.sfx('boom');Snd.sfx('shatter');G.score+=2500;spark(this.x,this.y,60,['#ffd45c','#fff','#ff9ac0'],10,{g:0});G.wave={x:this.x,y:this.y+40,r:20};if(why)say(why,'');this.crat=[];this.gems=[];this.got=0;this.wind=0;this.bands=0;this.rocks=[];this.beam=null;this.waves=[];this.n=0;for(let i=0;i<(this.ph!==p?26:12);i++)G.W.rings.push({x:this.x,y:this.y,vx:0,vy:0,mag:1});
  if(this.hp<=0){this.go('reel');this.end=1}else{this.go('reel');if(this.ph!==p)this.turn=1}}
 throwRocks(n){for(let i=0;i<n;i++){const y=LUN.y0+30+(i+.5)/n*540+(Math.random()-.5)*50;this.rocks.push({x:900+(i*7%n)*70,y,ox:900,oy:y,vx:-(3.6+Math.random()*1.8+this.act*.4),vy:(Math.random()-.5)*.8,k:(Math.random()*3)|0,a:0})}Snd.sfx('wind')}
 update(){const a=G.hero,h=heroC(),t=++this.t,run=G.sk.run,A1=this.act;this.ox=this.x;this.oy=this.y;if(this.flash)this.flash--;if(this.inv)this.inv--;G.ink=100;G.shield=0;
  const p0=[a.ox,a.oy-18],swept=(x,y,r)=>distTo([p0,h],x,y)<r;this.rot+=.006+(A1===3?.004:0);
  if(run){this.rib.push([h[0],h[1],110]);if(this.rib.length>220)this.rib.shift()}for(const r of this.rib)r[2]--;while(this.rib.length&&this.rib[0][2]<=0)this.rib.shift();
  if(!['intro','lull','asleep'].includes(this.st)){const[X,Y]=this.spot(),q=this.flash?.02:.04;this.x+=(X+sin(G.wt*.013)*(A1===2?8:26)-this.x)*q;this.y+=(Y+sin(G.wt*.02)*(A1===2?6:22)-this.y)*q;
   // rings stream past: they are your time
   if(G.wt%120===0&&G.W.rings.length<60){const y=200+Math.random()*420,m=Math.random()*3|0;for(let i=0;i<7;i++)G.W.rings.push({x:900+i*34,y:y+(m===0?sin(i)*30:m===1?i*10-30:0),st:1})}
   for(const r of G.W.rings)if(r.st&&!r.got){r.x-=3.4;if(r.x<-20)r.got=1}if(G.wt%90===0)G.W.rings=G.W.rings.filter(r=>!r.got);
   if(!G.super&&!this.fail&&!['doom','scatter','over'].includes(this.st)){this.fail=1;Snd.sfx('release');say('THE LIGHT RUNS OUT','');wake();return}}
  switch(this.st){
  case'intro':if(t===2)G.hero.dir=1;this.x=lerp(this.x,600,.012);this.y=lerp(this.y,350,.012);this.sc=.42+smooth((t-60)/150)*.58;if(t===62){Snd.sfx('thunder');G.shake=10}if(t>62&&t<210)G.shake=max(G.shake,2.5);if(t===96)say('IT NEVER SLEEPS','');
   if(t>=200&&t<300&&(t-200)%14===0&&(t-200)/14<7)Snd.sfx('star',(t-200)/14);if(t===205)say(Rec.d.em.length>=7?'YOUR EMERALDS ANSWER':'THE DREAM LENDS YOU ITS LIGHT','');
   if(t===318){G.rings=max(G.rings,Rec.d.em.length>=7?90:70);goSuper(1);Snd.play('luna');G.prevSong='luna';for(let i=0;i<60;i++)spark(h[0],h[1],1,EMC.map(c=>c[0]),9,{g:0,l:50})}if(t>400){this.go('atk');say('WIDE AWAKE','FLY')}break;
  case'atk':{const long=this.n?150:250;
   if(A1===1){if(t===20)this.throwRocks(5+this.n);if(t===(this.n?90:120))this.aim()}
   if(A1===2){if(t===30||t===150)this.pulse()}
   if(A1===3){if(this.n){if(t===20||t===110)this.aim();if(t===70)this.throwRocks(5)}}
   if(A1===3&&t>(this.n?170:60)){this.n=1;this.doom();break}if(t>long){this.go('open');const s=this.ph*3-this.hp;Snd.sfx('magic');
    if(A1===1)this.crat=Array.from({length:3+s},(_,i)=>({a:i/(3+s)*TAU+.4}));if(A1===2){this.need=2+min(1,s);this.ang=null}
    if(A1===3){const n=[3,5,7][s];this.gems=Array.from({length:n},(_,i)=>{const q=i/n*TAU+s;let x=430+cos(q)*340,y=420+sin(q)*245;return{x,y,hx:x,hy:y,i:(i*(s===2?1:2)+s)%7}})}}break}
  case'open':if(t%270===200){A1===2?this.pulse():this.throwRocks(3)}if(A1!==2&&t%420===330)this.aim();
   if(A1===1){let k=0;for(const c of this.crat)if(!c.off){const q=this.cp(c);if(run&&!this.tp&&swept(...q,46)){c.off=1;G.freeze=3;G.shake=9;Snd.sfx('boom');Snd.sfx('star',this.crat.filter(c=>c.off).length);spark(...q,24,['#ffe27a','#fff','#ff7a3c'],7,{g:0});G.score+=400}else k++}if(!k)this.dmg(['CRACKED','SPLIT','WIDE OPEN'][9-this.hp])}
   if(A1===2){if(run&&!this.tp){const q=atan2(h[1]-this.y,h[0]-this.x),d=hypot(h[0]-this.x,h[1]-this.y);if(this.ang!==null&&d>60){let e=q-this.ang;while(e>PI)e-=TAU;while(e<-PI)e+=TAU;this.wind+=e}this.ang=q;const b=min(this.need,floor(abs(this.wind)/(TAU*.86)));if(b>this.bands){this.bands=b;Snd.sfx('emerald');G.shake=8;if(b<this.need)say(b+' OF '+this.need,'AROUND AGAIN')}if(b>=this.need)this.dmg(['BOUND','TIGHTER','IT CANNOT PULL'][6-this.hp])}else this.ang=null}
   if(A1===3){for(const g of this.gems)if(!g.got){g.x=g.hx+cos(G.wt*.03+g.i)*14;g.y=g.hy+sin(G.wt*.04+g.i)*14;if(run?swept(g.x,g.y,48):hypot(h[0]-g.x,h[1]-g.y)<36){g.got=1;this.got++;Snd.sfx('star',this.got);spark(g.x,g.y,18,[EMC[g.i][0],'#fff'],5,{g:0});if(this.got===this.gems.length){Snd.sfx('power');say('FULL LIGHT','THROUGH ITS EYE');G.flash=.3}}}
    else if(this.got>=this.gems.length){}if(this.got>=this.gems.length&&this.gems.length&&run&&!this.tp&&swept(this.x,this.y,62))this.dmg(['PIERCED','AGAIN','DAYBREAK'][3-this.hp])}break;
  case'reel':this.vib=max(0,1-t/50);if(t===30&&this.turn){this.turn=0;Snd.sfx('thunder');G.flash=.8;say(this.act===2?'THE TIDE TURNS':'ECLIPSE','');this.n=0}if(this.end&&t===70){this.end=0;G.flash=1.4;this.go('lull');Snd.play('title');say('IT IS ONLY TIRED','');this.lidT=0;break}if(t>95&&!this.end)this.go('atk');break;
  // there is no getting out of the way of this one
  case'doom':if(t===1){Snd.sfx('slow');Snd.sfx('charge');say('NOWHERE TO GO','');this.beam=null;this.rocks=[];this.waves=[]}G.shake=max(G.shake,t*.1);if(t<64&&t%3===0){const q=Math.random()*TAU,r=LR+150;spark(this.x+cos(q)*r,this.y+sin(q)*r,2,['#ffe27a','#ff7a3c'],1,{vx:-cos(q)*9,vy:-sin(q)*9,g:0,l:24})}if(t===66){G.sk.run=null;Pad.pen=null;endSuper(true);G.flash=1;G.freeze=14;G.shake=30;Snd.play(null);Snd.sfx('thunder');Snd.sfx('boom');Snd.sfx('hurt');Snd.sfx('shatter');a.speed=-9;a.vy=-5;G.rings=min(G.rings,20);
    const s=this.lost;this.gems=Array.from({length:7},(_,i)=>{const q=i/7*TAU+s*.9+.3;return{x:h[0],y:h[1],hx:430+cos(q)*340,hy:420+sin(q)*240,i}});this.got=0;this.lost++;this.win=this.mend?540:690;this.t0=G.T+40;this.go('scatter');say('YOUR EMERALDS','GET THEM BACK')}break;
  case'scatter':{for(const g of this.gems)if(!g.got){const k=t<30?.1:.2,w=this.mend?24:12;g.x+=(g.hx+cos(t*.04+g.i)*w-g.x)*k;g.y+=(g.hy+sin(t*.05+g.i)*w-g.y)*k;if(t>16&&(run?swept(g.x,g.y,52):hypot(h[0]-g.x,h[1]-g.y)<40)){g.got=1;this.got++;G.score+=500;Snd.sfx('star',this.got);G.shake=max(G.shake,5);spark(g.x,g.y,20,[EMC[g.i][0],'#fff'],6,{g:0})}}
    if(t<46&&!run){a.speed*=.96;if(t%4===0)spark(h[0],h[1],2,['#fff','#5fe6ff'],2)}if(t===30)Snd.play('blot');
    if(this.got>=7){this.gems=[];this.got=0;G.rings=max(G.rings,60);goSuper(1);Snd.play('luna');G.prevSong='luna';this.dealt=0;this.fist=this.fist||new MoonFist(this);Object.assign(this.fist,{open:1,ko:0,hits:0,links:0,last:null,st0:null,t:0});this.go('fists');say('SUPER AGAIN','HIT IT WITH EVERYTHING');break}
    const left=this.t0+this.win-G.T;if(left<300&&left>0&&floor(left/60)!==this.tk){this.tk=floor(left/60);Snd.sfx('bell')}if(left<=0){this.go('over');G.sk.run=null;Pad.pen=null;G.dead=G.T;G.busy=true;Snd.play(null);Snd.sfx('slow');Snd.sfx('deny');$('say').className='';$('hud').hidden=true;$('res').className='';$('gt').className='over';$('gt').textContent='GAME OVER';$('gt').hidden=false}break}
  case'over':a.speed*=.97;a.vy=min(4,a.vy+.1);a.y=min(a.y+3,980);break;
  case'fists':this.fist.t=t;this.fist.fists();this.fist.jolt();if(t>340&&!this.fist.st0){G.move=null;this.go('atk');say('IT SHRUGS YOU OFF','')}break;
  case'lull':this.x+=(430-this.x)*.03;this.y+=(400-this.y)*.03;this.sc=1;G.rings=max(G.rings,20);{const T1=this.lidT||0;this.lid+=(T1-this.lid)*.05;if(T1>=1&&this.lid>.985){this.lid=1;this.go('asleep');endSuper(true);Snd.sfx('lamp');say('GOOD NIGHT','')}}break;
  case'asleep':this.sc=1-.12*smooth(t/260);this.y+=.12;if(t%26===0&&t<230)spark(this.x+90,this.y-120,1,['#fff'],.6,{g:-.03,s:4,l:80});if(t===270&&G.chap==='luna'){Rec.lv('luna').won=1;Rec.save();keepFrame();openGallery('THE MOON IS ASLEEP',null,true);$('end').textContent='Wake up';$('more').textContent='Bonus drawing';$('more').hidden=false;document.body.classList.add('two')}break}
  for(const r of this.rocks){r.ox=r.x;r.oy=r.y;r.x+=r.vx;r.y+=r.vy;r.a+=.05;if(run?swept(r.x,r.y,44):0){r.dead=1;G.hit++;G.hitT=80;Snd.sfx('pop',G.hit);G.shake=max(G.shake,5);G.score+=150;spark(r.x,r.y,16,['#c8a0b8','#ffe27a','#fff'],6,{g:0});for(let i=0;i<2;i++)G.W.rings.push({x:r.x+i*10,y:r.y,mag:1})}else if(hypot(r.x-h[0],r.y-h[1])<34)this.hit();if(r.x<-40)r.dead=1}this.rocks=this.rocks.filter(r=>!r.dead);
  for(const w of this.waves){w.r+=3.6;const d=hypot(h[0]-w.x,h[1]-w.y),q=atan2(h[1]-w.y,h[0]-w.x)-w.g;if(abs(d-w.r)<13&&abs(atan2(sin(q),cos(q)))>.55)this.hit()}this.waves=this.waves.filter(w=>w.r<620);
  const b=this.beam;if(b){b.t++;if(b.t<44){const w=atan2(h[1]-this.y,h[0]-this.x)-b.a;b.a+=atan2(sin(w),cos(w))*.1}if(b.t===62){Snd.sfx('thunder');G.shake=9}if(b.t>=62&&b.t<100){const dx=h[0]-this.x,dy=h[1]-this.y,al=dx*cos(b.a)+dy*sin(b.a),of=abs(dx*sin(b.a)-dy*cos(b.a));if(al>0&&of<36)this.hit()}if(b.t>112)this.beam=null}}
 doom(){this.go('doom')}
 // seven lost is the end of it. The night starts again from here
 again(){G.dead=0;G.busy=false;hideScore();$('hud').hidden=false;$('gt').className='';this.hp=3;this.mend=0;this.reset();Object.assign(G.hero,{x:200,y:440,speed:0,vy:0});keepFrame();say('ONCE MORE','')}
 aim(){this.beam={t:0,a:atan2(heroC()[1]-this.y,heroC()[0]-this.x)};Snd.sfx('charge')}
 pulse(){const q=atan2(heroC()[1]-this.y,heroC()[0]-this.x);this.waves.push({x:this.x,y:this.y,r:LR*.8,g:q+(Math.random()<.5?-1:1)*.9});Snd.sfx('wind')}
 sky(g,w,h){const T=G.T,A1=this.st==='intro'?1:this.st==='lull'||this.st==='asleep'?4:this.act,im=A.sky[['luna','luna2','luna3','lull'][A1-1]];for(let x=0;x<w;x+=64)g.drawImage(im,0,0,64,360,x,0,64,h);
  if(A1===4){g.fillStyle=`rgba(8,8,50,${.5-.3*this.lid})`;g.fillRect(0,0,w,h)}
  const sp=A1===4?.12:this.st==='intro'?.5:1;this.sx=(this.sx||0)+sp;for(let i=0;i<110;i++){const v=[2,5,11][i%3]*1.4,x=((hash(i,61)*(w+80)-this.sx*v*.5)%(w+80)+w+80)%(w+80)-40,y=hash(i,62)*h*.86,L=sp>.8?v*1.9:2;g.fillStyle=i%3===2?'rgba(255,255,255,.85)':i%3?'rgba(200,214,255,.6)':'rgba(255,226,170,.5)';g.fillRect(round(x),round(y),ceil(L),i%3===2?2:1)}
  // the whole dream goes by underneath
  const c=A.layers[['lull','tide','blot','lull'][A1-1]];[[c[1][0],2.2,.70],[c[0][0],4.5,.84]].forEach(([q,v,b])=>{const k=2,W1=q.width*k,y=round(h*b);for(let x=-(((this.sx*v)%W1)+W1)%W1;x<w;x+=W1)g.drawImage(q,round(x),y,W1,q.height*k)})}
 draw(g,cx,cy,al){const T=G.T;let x=round(lerp(this.ox,this.x,al)-cx+(this.vib?sin(T*2.3)*9*this.vib:0)),y=round(lerp(this.oy,this.y,al)-cy);const s=this.sc,R0=round(LR*s),calm=this.st==='lull'||this.st==='asleep',A1=this.act,ec=A1===3&&!calm,lit=(k,X,Y,r,al2=1)=>{g.globalCompositeOperation='lighter';g.globalAlpha=al2;g.drawImage(A.glow[k],round(X-r),round(Y-r),round(r*2),round(r*2));g.globalAlpha=1;g.globalCompositeOperation='source-over'};
  // his path burns behind him
  g.globalCompositeOperation='lighter';for(let i=1;i<this.rib.length;i++){const p=this.rib[i-1],q=this.rib[i];if(hypot(p[0]-q[0],p[1]-q[1])>90)continue;const k=q[2]/110,n=max(1,hypot(p[0]-q[0],p[1]-q[1])/7);for(let j=0;j<n;j++){const z=round(4+k*13);g.fillStyle=`rgba(255,${170+round(k*60)},60,${k*.34})`;g.fillRect(round(lerp(p[0],q[0],j/n)-cx-z/2),round(lerp(p[1],q[1],j/n)-cy-z/2),z,z)}}g.globalCompositeOperation='source-over';
   {const f=this.fist&&this.fist.flinch;if(f&&this.st==='fists'){x+=round(f[0]);y+=round(f[1])}}
  const back=f=>{for(let b=0;b<this.bands;b++)for(let i=0;i<90;i++){const q=i/90*TAU,d=sin(q)>0;if(d!==f)continue;const X=cos(q)*(R0+12+b*5),Y=sin(q)*34*(b&1?-1:1)*(d===f?1:1)+(b-1)*46+cos(q)*(b-1)*30;g.fillStyle=(i+(T>>1))%6?'#ffd45c':'#fff';g.fillRect(round(x+X)-4,round(y+Y)-4,8,8)}};
  back(false);lit(ec?'pink':'big',x,y,R0*(1.75+sin(T*.04)*.05),ec?.9:.8);
  if(ec){g.globalCompositeOperation='lighter';for(let i=0;i<60;i++){const q=i/60*TAU+T*.003,l=26+hash(i,T>>3)*40;g.fillStyle=i&1?'rgba(255,110,60,.5)':'rgba(255,214,120,.45)';for(let k=0;k<l;k+=6)g.fillRect(round(x+cos(q)*(R0+k))-2,round(y+sin(q)*(R0+k))-2,5,5)}g.globalCompositeOperation='source-over'}
  const im=A.lunaS[calm?3:A1-1];g.drawImage(im,x-R0,y-R0,R0*2,R0*2);if(this.flash&2){g.globalCompositeOperation='lighter';g.globalAlpha=.6;g.drawImage(im,x-R0,y-R0,R0*2,R0*2);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  if(!calm)for(let c=0;c<9-this.hp;c++){let q=c*2.4+.5,X=cos(q)*R0*.96,Y=sin(q)*R0*.96,d=q+PI;for(let i=0;i<26;i++){d+=(hash(i,c+3)-.5)*1.1;X+=cos(d)*4.6*s;Y+=sin(d)*4.6*s;g.fillStyle=(i+(T>>2))%7?(ec?'#ff7a3c':'#8a3a5c'):'#ffe27a';g.fillRect(round(x+X)-2,round(y+Y)-2,5,4)}}
  // the eye
  const look=this.st==='fists'?[sin(T*.5)*.5,cos(T*.4)*.5]:this.beam?[cos(this.beam.a),sin(this.beam.a)]:(()=>{const dx=G.hero.x-this.x,dy=G.hero.y-this.y,l=hypot(dx,dy)||1;return[dx/l,dy/l]})(),op=calm?1-this.lid:this.st==='intro'?smooth((this.t-70)/40):this.st==='reel'?.35+.2*sin(T*.7):this.st==='fists'?.8+.2*sin(T*.5):T%260<6?.2:1,ey=moonEye(op,look[0]*.8,look[1]*.7,ec?['#ffd0a0','#ff6a2c','#ff2a2c','#1a0208'].map(u32):A.eyeCol.lull),k=2.1*s;g.imageSmoothingEnabled=false;g.drawImage(ey,round(x-ey.width*k/2),round(y-ey.height*k/2),round(ey.width*k),round(ey.height*k));
  if(calm){const u=this.lid;g.fillStyle='#8a4a6c';for(let i=-24;i<=24;i++)g.fillRect(round(x+i*1.6*s),round(y+84*s+(1-(i/24)**2)*14*u),3,3)}
  back(true);
  for(const c of this.crat){const q=this.cp(c),X=round(q[0]-cx),Y=round(q[1]-cy);if(c.off){g.fillStyle='rgba(40,10,40,.6)';for(let i=-14;i<=14;i+=2){const l=round(sqrt(196-i*i));g.fillRect(X-l,Y+i,l*2,2)}continue}lit('gold',X,Y,64+sin(T*.15)*6);g.drawImage(A.crater[(T>>3)&1],X-32,Y-32)}
  for(const w of this.waves){const n=ceil(w.r*.9);for(let i=0;i<n;i++){const q=i/n*TAU,d=q-w.g;if(abs(atan2(sin(d),cos(d)))<.6)continue;const wb=sin(q*14+T*.2)*5;g.fillStyle=i%3?'rgba(143,246,255,.85)':'#fff';g.fillRect(round(w.x+cos(q)*(w.r+wb)-cx)-3,round(w.y+sin(q)*(w.r+wb)-cy)-3,7,7)}}
  const b=this.beam;if(b){g.save();g.translate(x,y);g.rotate(b.a);if(b.t<62){g.fillStyle=`rgba(255,120,120,${.25+.3*(b.t>>2&1)})`;g.fillRect(70,-3,1200,6);g.fillStyle='rgba(255,120,120,.12)';g.fillRect(70,-34,1200,68)}else{const z=b.t<100?34+sin(T)*4:34*(112-b.t)/12;g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,90,60,.5)';g.fillRect(60,-z,1300,z*2);g.fillStyle='rgba(255,210,120,.8)';g.fillRect(60,-z*.62,1300,z*1.24);g.fillStyle='#fff';g.fillRect(60,-z*.3,1300,z*.6);g.globalCompositeOperation='source-over'}g.restore()}
  for(const r of this.rocks){const X=lerp(r.ox,r.x,al)-cx,Y=lerp(r.oy,r.y,al)-cy;g.save();g.translate(round(X),round(Y));for(let i=1;i<5;i++){g.fillStyle=`rgba(255,150,90,${.4-i*.08})`;g.fillRect(i*15,-9+i*2,14,18-i*4)}g.rotate(round(r.a*4)/4*PI/2);g.scale(1.5,1.5);g.drawImage(A.rock[r.k],-28,-28);g.restore()}
  for(const e of this.gems)if(!e.got){const X=round(e.x-cx),Y=round(e.y-cy);lit('big',X,Y,80,.8);g.drawImage(A.em[e.i],X-34,Y-32,68,64)}
  if(this.st==='intro'&&this.t>195&&this.t<320){const H=heroC(),u=this.t-200;for(let i=0;i<7;i++){const k2=clamp((u-i*14)/30,0,1);if(k2<=0)continue;const q=i/7*TAU+T*.07,r=lerp(420,92,smooth(k2))*(1-smooth((u-100)/20)),X=round(H[0]+cos(q)*r-cx),Y=round(H[1]+sin(q)*r*.8-cy);lit('big',X,Y,56,.8);g.drawImage(A.em[i],X-26,Y-24,52,48)}}}
 // drawn by the boss, twice life size, always in flight
 over(g,cx,cy){if(this.st==='doom'){const k=this.t/66;g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const R1=(1-((k*2+i/3)%1))*620;g.strokeStyle=`rgba(255,${150+i*40},90,${.3+k*.5})`;g.lineWidth=5+k*16;g.beginPath();g.arc(round(this.x-cx),round(this.y-cy),R1,0,TAU);g.stroke()}const q=90+k*240;g.globalAlpha=k;g.drawImage(A.glow.big,this.x-cx-q,this.y-cy-q,q*2,q*2);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  if(this.st==='scatter'){const k=clamp((this.t0+this.win-G.T)/this.win,0,1),W=G.cam.w,c=k>.45?'#8ff6ff':k>.2?'#ffd45c':'#ff5a6e';const bw=round(W*.7);g.fillStyle='rgba(8,8,44,.8)';g.fillRect(round(W*.15)-4,58,bw+8,18);g.fillStyle=k<.2&&G.T&8?'#fff':c;g.fillRect(round(W*.15),62,round(bw*k),10);for(let i=0;i<7;i++){const x=round(W/2+(i-3)*40);g.globalAlpha=this.gems[i]&&this.gems[i].got?1:.25;g.drawImage(A.em[i],x-17,82,34,32)}g.globalAlpha=1}
  if(this.st==='fists'&&this.fist)this.fist.over(g,cx,cy);
  const a=G.hero,H=HH(),r=G.sk.run,x=round(a.x-cx),y=round(a.y-18-cy),T=G.T;if(this.inv&&(this.inv>>2)&1)return;const calm=this.st==='asleep';if(G.super){g.globalCompositeOperation='lighter';const q=(r?130:104)+sin(T*.3)*8;g.drawImage(A.glow.gold,x-q,y-q,q*2,q*2);if(this.got&&this.gems.length&&this.got>=this.gems.length)g.drawImage(A.glow.big,x-q*1.3,y-q*1.3,q*2.6,q*2.6);g.globalCompositeOperation='source-over';for(let i=0;i<3;i++){g.fillStyle=i&1?'#fff6c0':'#ffd23c';g.fillRect(round(x-a.dir*(40+((T*7+i*31)%60))),round(y+sin(T*.3+i*2)*20),12,3)}}
  const an=r?r.ang:clamp(a.vy*.05,-.5,.5)*a.dir+(calm?-.5:0),d=r?(cos(r.ang)<0?-1:1):a.dir,mv=G.move,im=this.st==='scatter'&&this.t<46||this.st==='over'?H.hurt[0]:mv?(mv.f==='ball'?H.ball[(T>>1)&7]:H[mv.f][(mv.fr||0)%H[mv.f].length]):(calm||this.st==='intro'&&this.t<318||this.st==='scatter'&&!r?H.fall:H.fly)[(T>>2)&1];g.save();g.translate(x,y);g.rotate(mv?0:this.st==='scatter'&&this.t<46?-this.t*.3:round((r&&d<0?an-PI:an)/(PI/16))*PI/16);g.scale(d*2,2);g.drawImage(im,-31,-34);g.restore();
  if(this.st!=='scatter')for(let i=0;i<this.got;i++){const q=i/this.got*TAU+T*.09;g.drawImage(A.em[this.gems[i]?this.gems[i].i:i],round(x+cos(q)*62)-13,round(y+sin(q)*50)-12,26,24)}}
 pad(g){const s=Pad.s,q=w2p(this.x,this.y),R0=LR*this.sc*s,T=G.T,calm=this.st==='lull'||this.st==='asleep';g.strokeStyle=calm?'#fff0c8':'#ff8ac0';g.fillStyle='rgba(255,255,255,.05)';g.lineWidth=2.8;g.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU;g.lineTo(q[0]+cos(a)*R0+jit(i),q[1]+sin(a)*R0+jit(i,1))}g.fill();g.stroke();
  const o=calm?1-this.lid:1;g.beginPath();g.ellipse(q[0],q[1],62*s,max(1,34*s*o),0,0,TAU);g.stroke();if(o>.3){g.beginPath();g.arc(q[0],q[1],14*s,0,TAU);g.stroke()}
  if(this.rib.length>2){g.strokeStyle='rgba(255,212,92,.45)';g.lineWidth=5;g.beginPath();this.rib.forEach((r,i)=>{const u=w2p(r[0],r[1]);i&&hypot(r[0]-this.rib[i-1][0],r[1]-this.rib[i-1][1])<90?g.lineTo(...u):g.moveTo(...u)});g.stroke()}
  for(const c of this.crat)if(!c.off){const u=w2p(...this.cp(c));g.fillStyle='#ffd45c';g.beginPath();g.arc(u[0],u[1],10+sin(T*.15)*2,0,TAU);g.fill()}
  for(const e of this.gems)if(!e.got){const u=w2p(e.x,e.y);gem(g,e.i,u[0],u[1],.95,1)}
  g.strokeStyle='#ff7aa8';g.lineWidth=2;for(const r of this.rocks){const u=w2p(r.x,r.y);g.beginPath();g.arc(u[0],u[1],20*s+2,0,TAU);g.moveTo(u[0]+12,u[1]);g.lineTo(u[0]+30,u[1]-3);g.stroke()}
  for(const w of this.waves){const u=w2p(w.x,w.y);g.strokeStyle='#8ff6ff';g.lineWidth=3;g.beginPath();g.arc(u[0],u[1],w.r*s,w.g+.6,w.g-.6+TAU);g.stroke()}
  const b=this.beam;if(b){g.strokeStyle=b.t<62?'rgba(255,122,168,.6)':'#ff7aa8';g.lineWidth=b.t<62?3:68*s;g.setLineDash(b.t<62?[8,8]:[]);g.beginPath();g.moveTo(...w2p(this.x+cos(b.a)*70,this.y+sin(b.a)*70));g.lineTo(...w2p(this.x+cos(b.a)*1100,this.y+sin(b.a)*1100));g.stroke();g.setLineDash([])}
  if(this.st==='open'&&this.act===2){const u=min(1,abs(this.wind)/(TAU*.86*this.need));g.strokeStyle='#ffd45c';g.lineWidth=6;g.beginPath();g.arc(q[0],q[1],R0+9,-PI/2,-PI/2+u*TAU);g.stroke()}}
 hint(){const x=this.x,y=this.y;if(this.st==='doom')return{label:'BRACE'};if(this.st==='over')return{label:'TAP TO TRY AGAIN'};if(this.st==='fists')return this.fist.st0?{label:'KEEP GOING'}:this.fist.lesson();if(this.st==='scatter'){const h=heroC(),m=this.gems.filter(g=>!g.got);if(!m.length||this.t<30)return{label:'GET THEM BACK'};const n=m.reduce((a,b)=>hypot(b.x-h[0],b.y-h[1])<hypot(a.x-h[0],a.y-h[1])?b:a),k=m.indexOf(n),o=m.slice(k).concat(m.slice(0,k));return{label:'ONE LINE THROUGH ALL SEVEN',pts:spline([h,...o.map(g=>[g.x,g.y])]),fast:1}}if(this.st==='lull')return{label:'DRAW ITS EYELID DOWN',pts:[[x,y-110],[x,y],[x,y+110]]};if(this.st==='atk')return{label:this.beam?'IT SEES YOU. MOVE':this.act===2?'FLY THROUGH THE GAP, OR DRAW THROUGH IT':'STICK FLIES HIM. DRAW TO STRIKE',pts:null};if(this.st!=='open')return null;
  if(this.act===1){const c=this.crat.filter(c=>!c.off).map(c=>this.cp(c));return c.length?{label:'ONE FLIGHT THROUGH EVERY CRATER',pts:spline([heroC(),...c]),fast:1}:null}
  if(this.act===2){const q=atan2(heroC()[1]-y,heroC()[0]-x);return{label:'BIND IT. LOOP AROUND THE MOON',pts:arcAt(x,y,225,q,q+TAU*(this.need-this.bands),90),fast:1}}
  const m=this.gems.filter(g=>!g.got);if(m.length)return{label:'GATHER THE LIGHT',pts:spline([heroC(),...m.map(g=>[g.x,g.y])]),fast:1};const h=heroC(),d=hypot(x-h[0],y-h[1])||1;return{label:'STRAIGHT THROUGH ITS EYE',pts:Array.from({length:16},(_,i)=>[lerp(h[0],x+(x-h[0])/d*200,i/15),lerp(h[1],y+(y-h[1])/d*200,i/15)]),fast:1}}
}
