'use strict';
// ---------- FISTS: a line drawn on a villain is a blow. What you draw decides which one ----------
const HITS={dash:['STRAIGHT PUNCH',2],rise:['UPPERCUT',2],stomp:['AXE KICK',2],arc:['MOON KICK',2],zigzag:['HUNDRED FISTS',3],spiral:['CYCLONE KICK',3],circle:['CYCLONE KICK',3],infinity:['ETERNITY RUSH',4],free:['ONE-TWO',1],wild:["WILD SWING",0]};
// [frames, blows, ticks between blows]
const FIST={dash:['punch',1,0],rise:['upper',1,0],stomp:['axe',1,0],arc:['kick',1,0],free:['punch',2,5],zigzag:['punch',7,3],spiral:['kick',5,4],circle:['kick',5,4],infinity:['rush',10,3],wild:['punch',1,0]};
const PRAISE=[[28,'NOCTURNAL'],[20,'LUCID'],[13,'DREAMY'],[7,'SMOOTH'],[3,'NICE']];
const NEXT=['dash','zigzag','rise','spiral','arc','stomp','infinity'];
// the shape of each move, hung on the villain for the ghost hand to trace
const shapeAt=(k,x,y,s)=>({dash:[[x-s*110,y+4],[x+s*70,y-4]],rise:[[x-s*16,y+110],[x-s*6,y+20],[x,y-90]],stomp:[[x,y-130],[x,y-20],[x,y+60]],arc:arcAt(x,y+34,84,s>0?PI*1.02:-PI*.02,s>0?PI*1.98:-PI*.98,16),zigzag:[[x-s*100,y-34],[x-s*56,y+36],[x-s*12,y-36],[x+s*34,y+36],[x+s*80,y-34]],spiral:tsin(46,t=>{const a=t*TAU*2.3;return[x+cos(a)*(12+t*62),y+sin(a)*(12+t*62)]}),infinity:tsin(44,t=>[x+sin(t*TAU)*96,y+sin(t*TAU*2)*40])})[k];
const fistOf=s=>{if(s.kind==='free'){if(s.L>2.6*max(s.w,s.h)+60||s.cross>3)return'wild';if(s.L<1.3*hypot(s.dx,s.dy))return abs(s.dx)>abs(s.dy)*.8?'dash':s.dy<0?'rise':'stomp';return'free'}return FIST[s.kind]?s.kind:'free'};
class Fighter extends Brawler{
 constructor(){super();this.hits=0;this.links=0;this.slash=[]}
 get free(){return this.open||!!this.st0}
 // how far from the middle of the target he stands when he lands a blow, and how big it is
 get reach(){return 54}
 get drift(){return 0}
 get limit(){return 5}
 word(s){return this.open&&s.mode==='hit'?HITS[fistOf(s)][0]:''}
 aims(s){return!!this.open&&s.kind!=='tap'}
 shut(){return false}
 claim(s,raw){if(!this.open)return this.shut(s,raw);if(this.ko||this.t>320)return true;this.swing(fistOf(s),s);return true}
 swing(k,s){const h=heroC(),w=this.weak(),p=s?resample(s.p,6):[h,w];const side=k==='rise'||k==='stomp'?(h[0]<w[0]?-1:1):sign((s?s.p[0][0]:h[0])-w[0])||-1;
  // he runs along the line until it reaches the villain
  let n=p.findIndex(q=>hypot(q[0]-w[0],q[1]-w[1])<this.reach+18);if(n<0)n=p.length-1;const a=G.hero;G.sk.run=null;a.lane=null;a.loop=null;const from=p.slice(0,n+1).map(q=>[q[0]-w[0],q[1]-w[1]]);
  if(s){G.used.add(s.kind);G.words.push({kind:s.kind,p:s.p.map(q=>[q[0]-s.x0,q[1]-s.y0]),w:s.w,h:s.h});this.slash.push({p:resample(s.p,5).map(q=>[q[0]-w[0],q[1]-w[1]]),t:0,k})}
  this.st0={k,t:0,ph:0,side,path:resample([[h[0]-w[0],h[1]-w[1]],...from],6),i:0,done:0,same:this.last===k};this.last=k;G.chance=0;Snd.sfx('go',this.links%6)}
 // every tick of him being a fighter instead of a runner. Returns true while he is one
 fists(){for(const s of this.slash)s.t++;this.slash=this.slash.filter(s=>s.t<26);if(this.hitT&&--this.hitT===0){this.hits=0;this.links=0;this.last=null}const q=this.st0;if(!q){G.move=null;return false}
  const a=G.hero,w=this.weak(),R=this.reach,F=FIST[q.k];q.t++;a.ground=false;a.vy=0;a.speed=0;a.rolling=false;a.hurt=0;a.lock=0;let x,y,ang=0,f='guard',fr=0;const put=(X,Y)=>{x=X;y=Y};
  if(q.ph===0){const n=max(1,ceil(q.path.length/9));q.i=min(q.path.length-1,q.i+n);const z=q.path[q.i];put(w[0]+z[0],w[1]+z[1]);f='ball';G.trail.push([x,y,14,'zigzag']);if(q.i>=q.path.length-1){q.ph=1;q.t=0}}
  if(q.ph===1){const g=F[2],n=min(F[1],g?floor(q.t/g)+1:1),u=q.t;const s=q.side;f=F[0];
   if(q.k==='rise')put(w[0]+s*R*.5,w[1]+R*.9-min(1,u/7)*R*1.9);else if(q.k==='stomp'){put(w[0]+s*R*.3,w[1]-R*1.9+min(1,u/5)*R*1.2);fr=u<3?1:0}
   else if(q.k==='spiral'||q.k==='circle'){const A0=s<0?PI:0,z=A0+u*.5*s*-1;put(w[0]+cos(z)*R*1.05,w[1]+sin(z)*R*.62);fr=u>>2&1;q.face=cos(z)>0?-1:1}
   else if(q.k==='infinity'){const z=u*.34;put(w[0]+sin(z)*R*1.25*-s,w[1]+sin(z*2)*R*.5);f=(u>>2)%3===0?'kick':(u>>2)%3===1?'punch':'upper';fr=u>>1&1;q.face=sin(z)*-s>0?-1:1}
   else if(q.k==='arc'){put(w[0]+s*R*1.05,w[1]-R*.35+min(0,u-6)*4);ang=-.15}
   else{put(w[0]+s*(R+(u%5<2?6:0)),w[1]+(q.k==='zigzag'?sin(u*1.7)*R*.34:0));fr=(u/max(1,g))&1}
   const beat=q.k==='stomp'?5:q.k==='rise'?3:q.k==='arc'?4:2;if(g?u>=beat&&(u-beat)%g===0&&q.done<F[1]:u===beat&&!q.done){q.done++;this.blow(q,x,y,q.done===F[1])}
   if(q.done>=F[1]&&u>beat+(F[1]-1)*g+7){q.ph=2;q.t=0;q.from=[x-w[0],y-w[1]]}}
  // he flips back out of reach and hangs there for a heartbeat, ready for the next line
  if(q.ph===2){const u=min(1,q.t/13),H=[q.side*(R+70),-34],g=q.from||H;put(w[0]+lerp(g[0],H[0],smooth(u)),w[1]+lerp(g[1],H[1],u)-sin(u*PI)*26+(u>=1?sin(q.t*.12)*4:0));if(u<1){f='ball'}
   if(q.t===13&&this.open)G.chance=70;if(!this.open||q.t>58||this.ko){this.st0=null;G.move=null;a.launch(q.side*2.2,-4,true);a.hurt=40;a.x=clamp(x,...this.span());a.y=y+18;return false}}
  a.dir=q.face&&q.ph===1?q.face:-q.side;a.x=x;a.y=y+18;G.move=f?{f,fr,a:ang}:null;return true}
 span(){return[30,G.W.w-30]}
 blow(q,x,y,last){const w=this.weak(),b=HITS[q.k],hx=lerp(x,w[0],.6),hy=lerp(y,w[1],.6);if(q.k==='wild'){Snd.sfx('deny');pop(w[0],w[1]-70,'WILD SWING','#c3ceff');this.hits=0;this.links=0;this.last=null;this.cool&&this.cool(40);return}
  this.hits++;this.hitT=170;G.bestHits=max(G.bestHits||0,this.hits);Snd.sfx('hit');Snd.sfx('star',this.hits%5);this.flinch=[-q.side*(last?16:5),q.k==='rise'?-10:q.k==='stomp'?10:-2];
  this.bang=this.bang||[];this.bang.push({x:hx-w[0]+(hash(this.hits,1)-.5)*30,y:hy-w[1]+(hash(this.hits,2)-.5)*26,t:0,r:last?1.5:.8,a:hash(this.hits,3)*6});spark(hx,hy,last?18:6,['#fff','#ffe27a','#ff7ab0'],last?7:4,{g:.02});G.shake=max(G.shake,last?11:4);G.freeze=last?7:2;
  if(!last)return;const n=q.same?1:b[1];this.links++;G.score+=200*n*this.links;G.chain=this.links;const pr=PRAISE.find(p=>this.hits>=p[0]);say(b[0],q.same?'AGAIN? MIX IT UP':this.links>1?'×'+this.links:'');G.ink=min(100,G.ink+40);G.wave={x:w[0],y:w[1]+10,r:8};
  for(let i=0;i<2;i++)G.W.rings.push({x:w[0],y:w[1]-20,vx:(i?1:-1)*2+this.drift,vy:-5,loose:260});if(this.links>=this.limit){Snd.sfx('boom');G.flash=max(G.flash,.5);pop(w[0],w[1]-110,'FINISH','#ffe27a',20)}this.took(n,this.links>=this.limit,pr?pr[1]:'')}
 // the villain's own little tremble
 jolt(){if(this.flinch){this.flinch[0]*=-.74;this.flinch[1]*=-.74;if(abs(this.flinch[0])<.6&&abs(this.flinch[1])<.6)this.flinch=null}return this.flinch||[0,0]}
 over(g,cx,cy){const w=this.weak(),X=w[0]-cx,Y=w[1]-cy,T=G.T;
  for(const s of this.slash){const k=1-s.t/26;g.globalAlpha=min(1,k*1.6);for(let i=0;i<s.p.length;i++){const q=s.p[i],z=round(2+5*k*sin(i/s.p.length*PI));g.fillStyle=(i+(T>>1))%4?'#ffe27a':'#fff';g.fillRect(round(X+q[0]-z/2),round(Y+q[1]-z/2),z,z)}g.globalAlpha=1}
  for(const b of this.bang||[]){b.t+=.5;const k=b.t/9,r=(10+k*26)*b.r;if(k>1)continue;for(let i=0;i<8;i++){const a=b.a+i*PI/4,l=r*(i&1?.62:1);for(let d=r*k*.8;d<l;d+=3){const z=max(2,round((1-d/l)*9*b.r));g.fillStyle=d<l*.5?'#fff':i&1?'#ff7ab0':'#ffd45c';g.fillRect(round(X+b.x+cos(a)*d-z/2),round(Y+b.y+sin(a)*d-z/2),z,z)}}}if(this.bang)this.bang=this.bang.filter(b=>b.t<9);
  if(this.hits>1&&this.hitT){const n=pixText(String(this.hits),'#ffe27a',20),t=pixText('HITS','#fff6dc',20),W=G.cam.w,z=2,x=round(W-n.width*z-18),y=round(G.cam.h*.2);g.globalAlpha=min(1,this.hitT/20);g.drawImage(n,x,y,n.width*z,n.height*z);g.drawImage(t,round(W-t.width-14),y+n.height*z-4);const pr=PRAISE.find(p=>this.hits>=p[0]);if(pr){const q=pixText(pr[1],'#8ff6ff',20);g.drawImage(q,round(W-q.width-14),y+n.height*z+18)}for(let i=0;i<this.limit;i++){g.fillStyle=i<this.links?'#ffd45c':'rgba(255,255,255,.3)';g.fillRect(round(W-14-(this.limit-i)*13),y+n.height*z+46,10,5)}g.globalAlpha=1}}
 // where the fists should go
 spot(g,cx,cy){const w=this.weak(),x=round(w[0]-cx),y=round(w[1]-cy),R=this.reach*.72+sin(G.T*.2)*4;for(let i=0;i<4;i++){const a=i*PI/2+PI/4;for(let k=0;k<7;k++)for(const s of[-1,1]){g.fillStyle=k&1?'#fff':MCOL_HIT;g.fillRect(round(x+cos(a)*R-(s>0?cos(a)*k*3:0))-2,round(y+sin(a)*R-(s<0?sin(a)*k*3:0))-2,4,4)}}}
 padSpot(g){const w=this.weak(),q=w2p(...w),R=max(26,this.reach*Pad.s)+sin(G.T*.2)*3;g.fillStyle='rgba(255,90,110,.22)';g.strokeStyle=MCOL_HIT;g.lineWidth=3.5;g.setLineDash([10,8]);g.lineDashOffset=-G.T*.5;g.beginPath();g.arc(q[0],q[1],R,0,TAU);g.fill();g.stroke();g.setLineDash([])}
 // the ghost hand always suggests something you have not just done
 lesson(){const w=this.weak(),h=heroC(),k=NEXT[(this.links+(this.n0||0))%NEXT.length],s=h[0]<w[0]?1:-1;return{label:'DRAW ON IT: '+HITS[k][0],pts:shapeAt(k,w[0],w[1],s),fix:1,fast:1}}
}

// the same fists, on something the size of the sky
class MoonFist extends Fighter{
 constructor(m){super();this.m=m;this.n0=1}
 get reach(){return 96}get limit(){return 6}
 weak(){return[this.m.x,this.m.y]}
 span(){return[LUN.x0,LUN.x1]}
 cool(n){this.m.t+=n}
 took(n,fin){const m=this.m;m.flash=16;m.dealt+=n;if(m.dealt>=(m.mend?12:9)){this.open=0;this.st0=null;G.move=null;const a=G.hero;a.speed=(a.x<m.x?-1:1)*8;if(!m.mend){m.mend=1;m.hp=2;m.dmg('IT CRACKS')}else{m.hp=1;m.dmg('DAYBREAK')}}else m.t=min(m.t,150)}
}
