'use strict';
// ---------- PICTURES: each is ten lines nobody has finished yet ----------
// a third value of 1 marks a sharp corner
function curveOf(p){const o=[];let seg=[p[0]];for(let i=1;i<p.length;i++){seg.push(p[i]);if(p[i][2]||i===p.length-1){const s=seg.length>2?spline(seg):seg;o.push(...(o.length?s.slice(1):s).map(q=>[q[0],q[1]]));seg=[p[i]]}}return o}
const ovalPts=(x,y,a,b,s=-PI/2,n=14)=>Array.from({length:n+1},(_,i)=>{const t=s+i/n*TAU;return[x+cos(t)*a,y+sin(t)*b]});
const PICS=[
 {name:'THE FAST ONE',bg:['#8fd8f0','#fff0c8'],ground:220,parts:[
  {n:'quills',p:[[130,28],[102,16],[66,20],[16,8,1],[46,46],[-4,60,1],[44,80],[14,116,1],[68,110],[92,112]]},
  {n:'ear',p:[[82,20],[78,2],[86,-14,1],[102,-2],[112,18]]},
  {n:'nose',p:[[130,28],[148,42],[156,57],[170,54],[180,63],[172,74],[158,72]]},
  {n:'smile',p:[[158,72],[168,88],[152,106],[122,112],[102,100],[108,84]]},
  {n:'body',p:[[96,112],[82,138],[88,166],[112,176],[136,164],[142,138],[128,111]]},
  {n:'wave',p:[[138,126],[166,126],[188,110],[184,92],[198,80],[214,86],[216,104],[204,118],[178,138],[142,144]]},
  {n:'hand on hip',p:[[88,126],[62,130],[48,146],[60,162],[78,160],[88,150]]},
  {n:'left shoe',p:[[94,170],[88,192],[60,200],[48,216,1],[100,217,1],[106,200],[106,176]]},
  {n:'right shoe',p:[[122,175],[126,196],[124,217,1],[178,217,1],[168,200],[142,192],[138,164]]},
  {n:'eye',eye:1,p:[[122,42],[142,44],[150,58],[142,76],[126,70],[114,54],[122,42]]}],
  fills:[{c:'#2f6ae0',f:()=>[[88,112],[104,80],[140,90],[134,114]]},{c:'#2f6ae0',f:c=>[...c[0],...c[3].slice().reverse(),...c[2].slice().reverse()]},{c:'#2f6ae0',f:c=>c[1]},{c:'#ffd9b0',f:c=>c[1].map(q=>[95+(q[0]-95)*.5,12+(q[1]-12)*.55])},{c:'#2f6ae0',f:c=>c[4]},{c:'#ffd9b0',f:c=>ovalPts(116,146,17,20)},{c:'#ffd9b0',f:c=>[...c[3],[150,70]]},{c:'#fffdf6',f:c=>c[5]},{c:'#fffdf6',f:c=>c[6]},{c:'#e8344a',f:c=>c[7]},{c:'#e8344a',f:c=>c[8]},{c:'#1c1c30',f:()=>ovalPts(171,63,9,8)}],pupil:[136,60,5,9,'#1fa05a']},
 {name:'THE ONE THAT SINGS',bg:['#1f8f9c','#ffd9ae'],ground:0,parts:[
  {n:'back',p:[[6,104],[20,62],[64,36],[116,38],[156,62],[182,76]]},
  {n:'tail',p:[[182,76],[196,58],[190,28],[212,44],[222,54],[238,42],[260,40],[246,66],[222,82],[206,104]]},
  {n:'belly',p:[[206,104],[182,134],[132,154],[72,152],[24,134],[6,104]]},
  {n:'jaw',p:[[6,104],[34,112],[66,108],[88,94]]},
  {n:'fin',p:[[92,122],[104,150],[130,176],[142,160],[138,136],[122,118]]},
  {n:'left spout',p:[[72,36],[72,10],[58,-12],[34,-12],[28,6],[42,8]]},
  {n:'right spout',p:[[78,36],[82,8],[98,-16],[122,-10],[124,8],[110,8]]},
  {n:'little boat',p:[[104,34,1],[116,48],[146,54],[160,42,1],[130,38,1],[132,2,1],[108,32,1]]},
  {n:'eye',eye:1,p:ovalPts(62,86,11,9)}],
  fills:[{c:'#3a78c8',f:c=>[...c[0],...c[1],...c[2]]},{c:'#e8f4ff',f:c=>[...c[3],[130,116],[180,110],[206,104],...c[2]]},{c:'#2a5aa8',f:c=>c[4]},{c:'#bdeaf6',f:c=>c[5]},{c:'#bdeaf6',f:c=>c[6]},{c:'#f4573f',f:c=>c[7]}],pupil:[60,87,5,6,'#14305a']},
 {name:'THE MOON KEEPER',bg:['#2a2468','#ff9ac0'],ground:206,parts:[
  {n:'back ear',p:[[66,62],[46,36],[36,-4],[50,-16],[68,6],[82,50]]},
  {n:'front ear',p:[[84,52],[78,14],[84,-22],[100,-24],[108,6],[102,52]]},
  {n:'face',p:[[66,62],[54,84],[60,108],[86,118],[112,108],[122,88],[108,60],[102,52]]},
  {n:'back',p:[[62,108],[36,130],[24,166],[34,200],[70,206]]},
  {n:'chest',p:[[108,112],[116,136],[114,162],[122,190],[108,206]]},
  {n:'paws',p:[[112,134],[134,130],[152,136],[156,148],[138,152],[114,152]]},
  {n:'foot',p:[[62,206],[52,182],[74,162],[100,172],[102,192],[134,194],[140,206],[62,206]]},
  {n:'tail',p:ovalPts(18,186,17,16)},
  {n:'the moon',p:ovalPts(184,108,36,36)},
  {n:'eye',eye:1,p:ovalPts(100,82,8,11)}],
  fills:[{c:'#ffe9a0',f:c=>c[8]},{c:'#f6f0ff',f:c=>c[7]},{c:'#cfc2ee',f:c=>c[0]},{c:'#f6f0ff',f:c=>c[1]},{c:'#ff9ac0',f:c=>c[1].map(q=>[93+(q[0]-93)*.42,14+(q[1]-14)*.72])},{c:'#f6f0ff',f:c=>[...c[3],...c[4].slice().reverse()]},{c:'#f6f0ff',f:c=>c[2]},{c:'#e4d8fa',f:c=>c[5]},{c:'#e4d8fa',f:c=>c[6]}],pupil:[102,83,4,6,'#5a2a80']},
 {name:'THE SMALL DRAGON',bg:['#1f3b42','#ffe08a'],ground:212,parts:[
  {n:'head',p:[[104,66],[96,42],[108,20],[136,16],[158,30],[186,38],[192,54],[176,64],[142,66],[132,72]]},
  {n:'horns',p:[[106,24],[90,10],[84,-14,1],[104,-2],[118,16],[122,-2],[136,-18,1],[138,14]]},
  {n:'neck and back',p:[[104,66],[92,92],[60,108],[44,142],[46,176],[62,206]]},
  {n:'belly',p:[[132,72],[134,100],[144,130],[142,170],[128,208]]},
  {n:'wing',p:[[82,110],[58,70],[14,42,1],[18,72],[-8,86,1],[14,104],[0,128,1],[36,126],[68,136]]},
  {n:'tail',p:[[46,176],[18,184],[-8,170],[-10,146],[-30,150,1],[-14,126,1],[4,144],[14,160],[42,158]]},
  {n:'feet',p:[[62,206],[60,190],[82,184],[94,200],[96,211],[108,211],[106,192],[126,186],[138,198],[140,211]]},
  {n:'arm',p:[[120,120],[138,132],[158,126],[166,136],[154,146],[134,146],[116,136]]},
  {n:'fire',p:[[194,50],[216,34],[246,36,1],[228,48],[258,58,1],[230,64],[240,82,1],[212,72],[194,56]]},
  {n:'eye',eye:1,p:ovalPts(138,38,10,9)}],
  fills:[{c:'#ff8a3c',f:c=>c[8]},{c:'#2f9a6a',f:c=>c[5]},{c:'#46b87e',f:c=>[...c[2],[90,212],...c[3].slice().reverse()]},{c:'#ffe8a8',f:c=>[...c[3],[104,200],[100,150],[112,96]]},{c:'#46b87e',f:c=>c[0]},{c:'#ffe8a8',f:c=>c[1]},{c:'#ff7a9c',f:c=>c[4]},{c:'#2f9a6a',f:c=>c[6]},{c:'#2f9a6a',f:c=>c[7]}],pupil:[140,39,4,7,'#c02a4a']},
 {name:'THE NIGHT CAT',bg:['#3a4a9a','#ffd9a0'],ground:210,parts:[
  {n:'ears and head',p:[[60,70],[52,44],[54,10,1],[76,29],[104,29],[126,10,1],[128,44],[120,72],[90,86],[60,70]]},
  {n:'back',p:[[64,78],[44,112],[36,156],[44,202]]},{n:'chest',p:[[114,78],[128,116],[132,160],[126,204]]},
  {n:'paws',p:[[44,202],[58,212],[82,209],[90,196],[98,209],[116,212],[126,204]]},
  {n:'tail',p:[[128,190],[160,196],[176,176],[168,146],[180,120],[202,122],[198,146],[204,178],[184,208],[150,218],[126,204]]},
  {n:'smile',p:[[74,68],[82,74],[90,66],[98,74],[106,68]]},{n:'bell',p:[[62,82],[90,95],[118,82],[118,92],[98,104],[90,122],[82,104],[60,92],[62,82]]},
  {n:'first eye',p:ovalPts(73,50,9,11)},{n:'eye',eye:1,p:ovalPts(107,50,9,11)}],
  fills:[{c:'#4a4468',f:c=>c[4]},{c:'#5c5480',f:c=>[...c[1],...c[3],...c[2].slice().reverse()]},{c:'#5c5480',f:c=>c[0]},{c:'#fff3d8',f:()=>ovalPts(90,148,22,34)},{c:'#ffc83d',f:c=>c[6]},{c:'#e8fff0',f:c=>c[7]},{c:'#18301c',f:()=>ovalPts(74,51,3,8)}],pupil:[106,51,4,8,'#3aa04a']},
 {name:'THE SLOW TRAVELLER',bg:['#8fe0cc','#fff0b8'],ground:182,parts:[
  {n:'shell',p:[[30,120],[44,70],[96,40],[150,66],[168,118]]},{n:'rim',p:[[22,118],[60,130],[110,133],[176,118],[180,130],[112,149],[24,134],[22,118]]},
  {n:'head',p:[[172,116],[186,90],[214,80],[236,98],[226,124],[200,136],[180,132]]},{n:'front leg',p:[[134,146],[142,178],[176,182],[178,166],[162,140]]},{n:'back leg',p:[[44,140],[34,178],[68,182],[76,164],[74,146]]},{n:'tail',p:[[24,120],[-2,134],[24,136]]},
  {n:'big patch',p:[[70,112],[60,88],[84,62],[110,84],[104,114],[70,112]]},{n:'small patch',p:[[122,112],[116,88],[132,72],[150,92],[146,110],[122,112]]},{n:'little flag',p:[[98,40],[96,2],[132,14],[98,24]]},{n:'eye',eye:1,p:ovalPts(212,98,8,9)}],
  fills:[{c:'#7ac46a',f:c=>c[5]},{c:'#7ac46a',f:c=>c[4]},{c:'#7ac46a',f:c=>c[3]},{c:'#8fd47a',f:c=>c[2]},{c:'#c8743a',f:c=>[...c[0],[110,133]]},{c:'#f0b060',f:c=>c[6]},{c:'#f0b060',f:c=>c[7]},{c:'#ffe0a0',f:c=>c[1]},{c:'#f4573f',f:c=>c[8]}],pupil:[214,99,4,5,'#2a5a30']},
 {name:'THE LAST ONE AWAKE',bg:['#141a50','#8a5ac8'],ground:192,parts:[
  {n:'head',p:[[58,62],[50,6,1],[78,24],[122,24],[150,6,1],[142,62],[100,80],[58,62]]},{n:'body',p:[[58,64],[46,112],[62,168],[100,186],[138,168],[154,112],[142,64]]},{n:'belly',p:[[78,94],[72,138],[100,166],[128,138],[122,94],[100,88],[78,94]]},
  {n:'left wing',p:[[52,84],[20,122],[26,170],[44,146],[60,156]]},{n:'right wing',p:[[148,84],[180,122],[174,170],[156,146],[140,156]]},{n:'beak',p:[[92,54],[108,54],[100,72,1],[92,54]]},{n:'branch',p:[[2,184],[56,192],[140,190],[196,182],[228,162]]},{n:'the moon',p:ovalPts(204,44,30,30)},{n:'first eye',p:ovalPts(78,46,15,15)},{n:'eye',eye:1,p:ovalPts(122,46,15,15)}],
  fills:[{c:'#ffe9a0',f:c=>c[7]},{c:'#8a5a3a',f:c=>c[3]},{c:'#8a5a3a',f:c=>c[4]},{c:'#b07a4a',f:c=>c[1]},{c:'#ffe8c8',f:c=>c[2]},{c:'#b07a4a',f:c=>c[0]},{c:'#ffb030',f:c=>c[5]},{c:'#fffdf6',f:c=>c[8]},{c:'#201830',f:()=>ovalPts(80,47,7,8)}],pupil:[120,47,8,9,'#e08a20']},
 {name:'THE WAY OUT',bg:['#0b0a34','#ff7ab0'],ground:0,parts:[
  {n:'hull',p:[[100,-14,1],[72,30],[62,82],[66,132,1],[134,132,1],[138,82],[128,30],[100,-14,1]]},{n:'left fin',p:[[64,86],[36,114],[28,164,1],[66,134]]},{n:'right fin',p:[[136,86],[164,114],[172,164,1],[134,134]]},{n:'nose band',p:[[76,24],[100,34],[124,24]]},
  {n:'fire',p:[[74,134],[62,168],[84,160],[100,210,1],[116,160],[138,168],[126,134]]},{n:'planet',p:ovalPts(214,54,26,26)},{n:'planet ring',p:[[180,72],[214,66],[250,38],[246,30],[212,46],[176,62],[180,72]]},{n:'a star',p:[[14,44,1],[20,28,1],[4,18,1],[22,16,1],[30,0,1],[36,17,1],[54,20,1],[40,30,1],[44,48,1],[29,38,1],[14,44,1]]},{n:'smile',p:[[82,102],[100,114],[118,102]]},{n:'eye',eye:1,p:ovalPts(100,68,18,18)}],
  fills:[{c:'#ffa030',f:c=>c[4]},{c:'#e8344a',f:c=>c[1]},{c:'#e8344a',f:c=>c[2]},{c:'#f0f4ff',f:c=>c[0]},{c:'#e8344a',f:c=>[...c[3],[100,-14]]},{c:'#b48cff',f:c=>c[5]},{c:'#ffd9f0',f:c=>c[6]},{c:'#ffe27a',f:c=>c[7]}],pupil:[102,68,8,9,'#2f6ae0']}];
for(const P0 of PICS){P0.c=P0.parts.map(q=>curveOf(q.p));let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const c of P0.c)for(const q of c){x0=min(x0,q[0]);x1=max(x1,q[0]);y0=min(y0,q[1]);y1=max(y1,q[1])}P0.box=[x0,y0,x1,y1];P0.g=P0.c.map(c=>evenly(c,36))}
function evenly(p,n){const L=pathLen(p),r=resample(p,max(.01,L/(n-1)));while(r.length<n)r.push(r[r.length-1].slice());return r.slice(0,n)}

// ---------- THE UNFINISHED ----------
const CUES=['CUT THE ARM','BREAK ITS GUARD','STRIKE THE SPINE','TEAR IT OPEN','FOLLOW THE CRACK','SEVER THE LINE','HOOK IT','SPLIT THE MASK','DIG DEEPER'];
function bakePortrait(){const S=(n,rx,ry,k)=>{const p=new PX(260,240),g0=PC.g0,g1=PC.g1,g2=PC.g2;for(let i=0;i<150;i++){const a=hash(i,k)*TAU,b=a+2+hash(i,k+9)*1.6,r=(q)=>.72+hash(i,q)*.3;p.line(130+cos(a)*rx*r(1),120+sin(a)*ry*r(2),130+cos(b)*rx*r(3),120+sin(b)*ry*r(4),i%5?g0:g1)}
  for(let j=0;j<n;j++){let q=null;for(let i=0;i<=60;i++){const a=i/60*TAU*1.08+j,m=1+.13*sin(a*3+j*2+k)+.06*sin(a*7+k*2),x=130+cos(a)*rx*m+hash(j,k)*8-4,y=120+sin(a)*ry*m+hash(j,k+3)*8-4;if(q)p.line(q[0],q[1],x,y,j%3===2?g2:g0);q=[x,y]}}return p.canvas()};
 A.scrib=[0,1,2].map(k=>S(9,88,82,k+1));
 A.face=pixelate(84,96,g=>{g.translate(42,48);P(g,'#fffdf6',g=>g.ellipse(0,0,34,42,0,0,TAU));P(g,'#e6e0d2',g=>{g.ellipse(6,6,28,36,0,-.4,2.2);g.ellipse(0,0,27,35,0,2.2,-.4,true)})},{outline:'#2c2c38'});
 A.eraser=pixelate(74,50,g=>{g.translate(37,25);P(g,'#ff8aa8',g=>g.roundRect(-34,-20,68,40,6));P(g,'#ffc0d0',g=>g.rect(-28,-20,8,40));P(g,'#3f6ad8',g=>g.rect(-4,-20,38,40));P(g,'#fffdf6',g=>{g.rect(2,-20,4,40);g.rect(26,-20,4,40)})},{outline:'#2c2c38'});
 A.pencil=pixelate(34,190,g=>{g.translate(17,188);P(g,'#2c2c38',g=>{g.moveTo(0,0);g.lineTo(-4,-10);g.lineTo(4,-10)});P(g,'#ffe0b0',g=>{g.moveTo(-4,-10);g.lineTo(-11,-28);g.lineTo(11,-28);g.lineTo(4,-10)});P(g,'#ffc83d',g=>g.rect(-11,-168,22,140));P(g,'#e08a24',g=>g.rect(4,-168,7,140));P(g,'#fff0b0',g=>g.rect(-11,-168,5,140));P(g,'#a8b0c0',g=>g.rect(-11,-176,22,10));P(g,'#ff8aa8',g=>g.roundRect(-10,-187,20,12,4))},{outline:'#2c2c38'});
 A.skin.blank={orb:[0,1].map(k=>pixelate(24,24,g=>{g.translate(12,12);g.rotate(k*.4);P(g,'#fffdf6',g=>{g.moveTo(-10,0);g.lineTo(9,-7);g.lineTo(9,7)});P(g,'#b4b2b8',g=>{g.moveTo(-10,0);g.lineTo(9,0);g.lineTo(9,7)})},{outline:'#2c2c38'}))}}
function splat(col,seed){const p=new PX(170,140),c=u32(col);p.shade((x,y)=>{const dx=(x-85)/80,dy=(y-70)/62,a=atan2(dy,dx),r=hypot(dx,dy),R0=.62+.16*sin(a*3+seed)+.1*sin(a*7+seed*2);if(r<R0)return r>R0-.05?mix32(c,0xff000000,.12):bayer(x,y)<.82?c:undefined;return r<R0+.24&&hash(x>>2,(y>>2)+seed)>.95?c:undefined});return p.canvas()}
const Art={next(){if(!this.n())return 0;const l=this.list().map(o=>o.k),last=PICS.map((_,i)=>l.lastIndexOf(i)),lo=min(...last),c=last.map((v,i)=>v===lo?i:-1).filter(i=>i>=0);return c[Math.random()*c.length|0]},list(){try{return JSON.parse(localStorage.getItem('nocturnal.art')||'[]')}catch(e){return[]}},add(o){const l=this.list();l.push(o);try{localStorage.setItem('nocturnal.art',JSON.stringify(l.slice(-12)));localStorage.setItem('nocturnal.n',String(this.n()+1))}catch(e){}this.k=(this.k||0)+1},n(){try{return+(localStorage.getItem('nocturnal.n')||0)}catch(e){return this.k||0}}};
class Unfinished{
 constructor(){this.name='THE UNFINISHED';this.pic=Art.next();this.P=PICS[this.pic];const n=this.P.parts.length,o=[...Array(n-1).keys()];for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}this.order=[...o,n-1];this.max=this.hp=n;this.mine=Array(n).fill(null);this.acc=[];this.rot=[];this.splats=[];this.cue=Math.random()*9|0;this.hits=0;this.t0=G.time;this.miss=0;this.k='boss';this.at=Math.random()*3|0;this.reset()}
 reset(){Object.assign(this,{x:450,y:240,ox:450,oy:240,t:0,st:'intro',flash:0,big:0,shot:null,er:null,pn:null});this.sheet=null;G.lockCam=[450,540]}
 targets(){return[]}
 get rage(){return 1-this.hp/this.max}
 hint(){if(this.st==='open')return{label:this.last?'THE HEART. ONE LINE LEFT':CUES[(this.cue+this.max-this.hp)%9],pts:this.sheet.g};if(this.st==='erase')return{label:'JUMP THE ERASER'};if(this.st==='stab')return{label:'KEEP MOVING'};if(this.st==='darts')return{label:'DODGE'};return null}
 // the next piece, blown up and turned so that it looks like nothing
 open(){const k=this.order[this.max-this.hp],c=this.P.c[k];this.last=k===this.max-1;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of c){x0=min(x0,q[0]);x1=max(x1,q[0]);y0=min(y0,q[1]);y1=max(y1,q[1])}
  const m=[(x0+x1)/2,(y0+y1)/2],w=x1-x0,h=y1-y0,flat=w>=h,r=this.last?0:(flat?[0,2]:[1,3])[Math.random()*2|0]*PI/2,W0=flat||this.last?w:h,H0=flat||this.last?h:w,s=min(280/W0,205/H0,6.4),C=[450,455],cs=round(cos(r)),sn=round(sin(r));
  this.sheet={k,r,s,m,to:q=>{const x=(q[0]-m[0])*s,y=(q[1]-m[1])*s;return[C[0]+x*cs-y*sn,C[1]+x*sn+y*cs]},from:q=>{const x=q[0]-C[0],y=q[1]-C[1];return[(x*cs+y*sn)/s+m[0],(-x*sn+y*cs)/s+m[1]]}};
  this.sheet.g=evenly(c.map(this.sheet.to),64);this.st='open';this.t=0;G.ink=100;Snd.sfx('scratch');Snd.sfx('star',this.max-this.hp)}
 claim(s,raw){if(this.st!=='open'||s.kind==='tap')return false;const g=this.sheet.g,u=evenly(raw,90),near=(p,q)=>{let m=1e9;for(const z of q)m=min(m,hypot(z[0]-p[0],z[1]-p[1]));return m};
  const d1=g.map(q=>near(q,u)),cov=d1.filter(d=>d<46).length/g.length,d2=u.map(q=>near(q,g)),mean=a=>a.reduce((x,y)=>x+y,0)/a.length;if(cov<.2)return false;
  G.words.push({kind:'free',p:s.p.map(q=>[q[0]-s.x0,q[1]-s.y0]),w:s.w,h:s.h});const okay=cov>=(this.miss?.35:.5)&&pathLen(raw)<pathLen(g)*3;
  G.sk.go('free',[heroC(),...s.p],{max:okay?19:12});
  if(!okay){this.miss++;pop(450,340,'MISSED','#2c2c38',20);Snd.sfx('deny');this.sheet=null;this.next();return true}
  const d=(mean(d1)+mean(d2))/2,acc=clamp(1-(d-2.6)/33,.05,1);this.miss=0;this.shot={p:raw.map(q=>q.slice()),acc};this.mine[this.sheet.k]=resample(raw,3).map(this.sheet.from);this.acc[this.sheet.k]=acc;this.rot[this.sheet.k]=this.sheet.r;this.st='cut';this.t=0;return true}
 strike(){const a=this.shot.acc,k=this.sheet.k;this.hp--;this.flash=36;G.freeze=6;G.shake=12;Snd.sfx('hit');Snd.sfx('boom');G.score+=round(1000*a);pop(450,400,a>.93?'PERFECT':a>.82?'CLEAN':a>.64?'HIT':'ROUGH',a>.82?'#1fa05a':'#e8344a',20);G.chain++;G.chainT=200;
  const f=this.P.fills[(k*2+1)%this.P.fills.length].c;this.splats.push({x:90+hash(k,this.cue)*720,y:330+hash(k+5,this.cue)*250,c:splat(f==='#fffdf6'?'#ffd45c':f,k*3+1),t:0});for(let i=0;i<this.shot.p.length;i+=3)spark(...this.shot.p[i],1,[f,'#2c2c38','#fff'],4);
  for(let i=0;i<5;i++)G.W.rings.push({x:450,y:440,vx:(i-2)*1.5,vy:-4,loose:300});
  this.keep=(this.keep||[]).concat([this.shot.p]);this.shot=null;this.sheet=null;if(this.hp<=0){this.st='end';this.t=0;Snd.play(null);G.busy=true;return}if(this.hp===ceil(this.max/2)){Snd.play('blank2');say('IT IS KEEPING YOUR LINES','')}this.next(50)}
 next(d=0){this.st=['erase','darts','stab'][this.at++%3];this.t=-d;this.er=null;this.pn=null}
 update(){const a=G.hero,h=heroC(),t=++this.t,R0=this.rage,fast=1+R0*.7;this.ox=this.x;this.oy=this.y;if(this.flash)this.flash--;for(const s of this.splats)s.t++;
  const op=this.st==='open'||this.st==='cut';this.big=toward(this.big,op?1:0,.07);const go=(x,y,k=.05)=>{this.x+=(x-this.x)*k;this.y+=(y-this.y)*k};
  switch(this.st){
  case'intro':go(450,400);if(t===40){Snd.sfx('scratch');say('SOMEBODY STOPPED DRAWING IT','')}if(t>130)this.next();break;
  case'erase':{go(450+sin(G.wt*.02)*160,390);if(t<0)break;if(!this.er)this.er={d:a.x>450?-1:1,x:a.x>450?960:-60,n:0};const e=this.er;if(t<46/fast)break;if(t%14===0)Snd.sfx('erase');e.x+=e.d*(4.6*fast);if(abs(a.x-e.x)<33&&a.y>662)hurt(e.x);if(e.x<-90||e.x>990){if(R0>.45&&!e.n){e.n=1;e.d*=-1}else this.open()}break}
  case'darts':go(h[0]>450?250:650,400,.04);if(t<0)break;if([24,64,104].includes(t)||(R0>.5&&t===84)){for(let i=-1;i<=1;i++){const an=atan2(h[1]-this.y,h[0]-this.x)+i*.34;G.W.ents.push({k:'orb',x:this.x,y:this.y,ox:this.x,oy:this.y,vx:cos(an)*2.5*fast,vy:sin(an)*2.5*fast,t:0})}Snd.sfx('scratch')}if(t>160)this.open();break;
  case'stab':{go(450+sin(G.wt*.03)*200,380);if(t<0)break;const T=round(66/fast),k=floor(t/T),u=t%T,L=R0>.5?5:4;if(k>=L){this.pn=null;this.open();break}if(u===0||!this.pn)this.pn={x:clamp(a.x+a.speed*16,40,860),u:0};this.pn.u=u/T;if(u===round(T*.6)){Snd.sfx('boom');G.shake=8;spark(this.pn.x,700,14,['#2c2c38','#b4b2b8'],4,{vy:-2});if(abs(a.x-this.pn.x)<24)hurt(this.pn.x)}break}
  case'open':go(450,455,.14);if(t===1)G.W.ents=G.W.ents.filter(e=>e.k!=='orb');if(t>560){this.sheet=null;pop(450,350,'TOO SLOW','#2c2c38',20);this.next()}break;
  case'cut':go(450,455,.14);if(!G.sk.run&&t>4||t>160)this.strike();break;
  case'end':go(450,430);if(t%6===0)spark(this.x+Math.random()*160-80,this.y+Math.random()*140-70,8,['#2c2c38','#6c6c7c'],3);if(t===20)say('NO LINES LEFT','');if(t===150){this.gone=1;startReveal(this)}break}
  if(['erase','darts','stab'].includes(this.st)&&hypot(h[0]-this.x,h[1]-this.y)<66){if(G.sk.run){G.sk.run=null;a.launch(sign(h[0]-this.x||1)*5,-4,true);pop(this.x,this.y-80,'WAIT FOR THE CRACK','#2c2c38')}else hurt(this.x)}}
 draw(g,cx,cy,al){const X=q=>round(q[0]-cx),Y=q=>round(q[1]-cy);for(const s of this.splats){const k=min(1,s.t/16),w=170*k,h=140*k;g.globalAlpha=.8;g.drawImage(s.c,round(s.x-cx-w/2),round(s.y-cy-h/2),w,h);g.globalAlpha=1}
  if(this.gone)return;const x=lerp(this.ox,this.x,al)-cx,y=lerp(this.oy,this.y,al)-cy,b=smooth(this.big),w=260*(1+b*.42),h=240*(1+b*.24)*(1+sin(G.T*.06)*.02);if(this.pn&&this.st==='stab'){const p=this.pn,px=round(p.x-cx),f=round(700-cy),u=p.u;g.fillStyle='rgba(44,44,56,.25)';const r=round(10+u*16);g.fillRect(px-r,f-3,r*2,4);const py=u<.6?f-330+sin(G.T*.8)*2:f-(u<.68?330*(1-(u-.6)/.08):0);g.drawImage(A.pencil,px-17,round(py-186))}
  if(!(this.flash&2)){g.drawImage(A.scrib[(G.T>>3)%3],round(x-w/2),round(y-h/2),round(w),round(h))}
  if(b<.5){const fx=round(x-42+clamp((G.hero.x-this.x)*.05,-14,14)),fy=round(y-52+(this.st==='erase'?8:0));g.drawImage(A.face,fx,fy);(this.keep||[]).forEach((p,i)=>{g.fillStyle=i&1?'#6c6c7c':'#2c2c38';for(let j=0;j<p.length;j+=2)g.fillRect(round(fx+42+(p[j][0]-450)*.17),round(fy+48+(p[j][1]-455)*.22),1,1)})}
  const s=this.sheet;if(s&&b>.4){g.fillStyle='#20202c';for(let j=-128;j<=128;j+=2){const r=round(166*sqrt(1-(j/130)**2)+(hash(j,G.T>>3)-.5)*12);g.fillRect(round(x)-r,round(y)+j,r*2,2)}if(this.st==='open'){dots(g,s.g,cx,cy,this.last?'#ff5a8c':'#fff','#8ff6ff',4,G.T>>1);const q=s.g[0];g.fillStyle='#ffd45c';g.fillRect(X(q)-4,Y(q)-4,8,8);const k=1-this.t/560;g.fillStyle='#2c2c38';g.fillRect(round(w/2)*0+X([350]),Y([0,590]),200,6);g.fillStyle=k<.3?'#e8344a':'#1fa79b';g.fillRect(X([350])+1,Y([0,590])+1,198*k,4)}if(this.shot)dots(g,this.shot.p,cx,cy,'#ffd45c','#fff',4,G.T)}
  if(this.er&&this.st==='erase'){const e=this.er,ex=round(clamp(e.x,20,880)-cx),ey=round(700-cy);g.drawImage(A.eraser,ex-37,ey-49+round(sin(G.T*.5)*2));if(this.t>46)for(let i=0;i<6;i++){g.fillStyle='#ffc0d0';g.fillRect(ex-e.d*(36+hash(i,G.T>>2)*40),ey-hash(i+9,G.T>>2)*12-2,4,2)}}}
 pad(g){const s=Pad.s;if(this.st!=='open'){const q=w2p(this.x,this.y);g.strokeStyle='#ff8ac0';g.lineWidth=2.2;g.beginPath();for(let i=0;i<=70;i++){const a=i/70*TAU*2.1,r=(58+12*sin(a*3.3+G.T*.05)+hash(i,G.T>>4)*6)*s;g.lineTo(q[0]+cos(a)*r,q[1]+sin(a)*r)}g.stroke()}
  if(this.st==='open'){const p=this.sheet.g.map(q=>w2p(...q));g.lineCap='round';g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=26;g.beginPath();p.forEach(q=>g.lineTo(...q));g.stroke();g.strokeStyle=this.last?'#ff8ac0':'#eaf0ff';g.lineWidth=2.6;g.setLineDash([1,8]);g.beginPath();p.forEach(q=>g.lineTo(...q));g.stroke();g.setLineDash([]);g.fillStyle='#ffd45c';g.beginPath();g.arc(p[0][0],p[0][1],8+sin(G.T*.15)*2,0,TAU);g.fill()}
  if(this.er&&this.st==='erase'){const q=w2p(clamp(this.er.x,20,880),678);g.strokeStyle='#ff7aa8';g.lineWidth=3;g.strokeRect(q[0]-32*s,q[1]-20*s,64*s,40*s);g.beginPath();g.moveTo(q[0]+this.er.d*44*s,q[1]);g.lineTo(q[0]+this.er.d*70*s,q[1]);g.stroke()}
  if(this.pn&&this.st==='stab'){const a=w2p(this.pn.x,360),b=w2p(this.pn.x,700);g.strokeStyle=this.pn.u>.6?'#fff':'#ff7aa8';g.lineWidth=this.pn.u>.6?8:3;g.setLineDash(this.pn.u>.6?[]:[8,8]);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.setLineDash([])}}
}
// ---------- the reveal ----------
const RANKS=[[.92,'MASTERPIECE'],[.82,'PORTRAIT'],[.68,'STUDY'],[.5,'SKETCH'],[0,'SCRIBBLE']];
function buildPicture(pic,mine,acc){const P0=PICS[pic],pr=acc.reduce((a,b)=>a+b,0)/acc.length,near=[];
 mine.forEach((u,k)=>{const g=P0.g[k];let v=evenly(u,36),best=1e9,bv=v;const closed=hypot(g[0][0]-g[35][0],g[0][1]-g[35][1])<12;for(const rev of[0,1]){const z=rev?v.slice().reverse():v;for(let s=0;s<(closed?35:1);s+=closed?2:1){let e=0;for(let i=0;i<36;i+=3){const q=z[(i+s)%36];e+=(q[0]-g[i][0])**2+(q[1]-g[i][1])**2}if(e<best){best=e;bv=z.map((_,i)=>z[(i+s)%36])}}}for(let i=0;i<36;i+=2)near.push([g[i][0],g[i][1],bv[i][0]-g[i][0],bv[i][1]-g[i][1]])});
 const warp=q=>{let sx=0,sy=0,sw=1e-6;for(const n of near){const d=(n[0]-q[0])**2+(n[1]-q[1])**2,w=1/(d*d+9);sx+=n[2]*w;sy+=n[3]*w;sw+=w}return[q[0]+sx/sw,q[1]+sy/sw]};
 let[x0,y0,x1,y1]=P0.box;for(const u of mine)for(const q of u){x0=min(x0,q[0]);x1=max(x1,q[0]);y0=min(y0,q[1]);y1=max(y1,q[1])}
 const box=[x0-12,y0-12,x1+12,y1+12],fills=P0.fills.map(f=>({c:f.c,p:f.f(P0.c).map(warp)})),eye=P0.parts.length-1,u=P0.pupil,pc=warp(u);
 return{P:P0,pic,mine:mine.map(u=>resample(u,2.2)),acc,pr,box,fills,eye,pc,rank:RANKS.find(r=>pr>=r[0])[1],mid:mine.map(u=>{const a=u.map(q=>q[0]),b=u.map(q=>q[1]);return[(min(...a)+max(...a))/2,(min(...b)+max(...b))/2]})}}
function startReveal(B){keepFrame();G.mode='reveal';$('hud').hidden=true;$('boss').hidden=true;$('hint').textContent='';const rv=G.rv=buildPicture(B.pic,B.mine,B.acc);Object.assign(rv,{t0:G.T,rot:B.rot,order:B.order,hits:B.hits,time:G.time-B.t0,said:0});
 Art.add({k:B.pic,p:rv.mine.map(u=>resample(u,3).map(q=>[round(q[0]*10)/10,round(q[1]*10)/10])),a:B.acc.map(a=>round(a*1000)/1000)});Snd.play('portrait')}
const RT=rv=>{const n=rv.mine.length,L=70,E=L+(n-1)*26+30;return{L,E,F:E+80,D:E+80+rv.fills.length*12+80}};
function watercolour(g,f,i){for(let k=0;k<3;k++){g.globalAlpha=.6;g.fillStyle=f.c;g.beginPath();f.p.forEach((q,j)=>g.lineTo(q[0]+(vnoise(j*.35,i*7+k)-.5)*5,q[1]+(vnoise(j*.35+50,i*7+k)-.5)*5));g.fill()}g.globalAlpha=.22;g.strokeStyle='#10102a';g.lineWidth=1.4;g.beginPath();f.p.forEach(q=>g.lineTo(...q));g.closePath();g.stroke();g.globalAlpha=1}
function inkPen(g,u,w,seed=0){g.lineWidth=w;g.beginPath();const b=(G.T>>3)%3;u.forEach((q,i)=>g.lineTo(q[0]+(vnoise(i*.3,seed+b*13)-.5)*.9,q[1]+(vnoise(i*.3+40,seed+b*13)-.5)*.9));g.stroke()}
function drawReveal(g,w,h){const rv=G.rv,t=rv.album?9999:G.T-rv.t0,q=RT(rv),n=rv.mine.length,[x0,y0,x1,y1]=rv.box,bw=x1-x0,bh=y1-y0,done=t>q.D,top=h*.17,k=min(w*.84/bw,h*.75/bh),ox=w/2-(x0+x1)/2*k,oy=top+(h*.8-top)/2+h*.02-(y0+y1)/2*k;g.imageSmoothingEnabled=true;g.lineCap=g.lineJoin='round';
 g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);const wash=clamp((t-q.F)/90,0,1);if(wash>0){const G0=g.createLinearGradient(0,0,0,h);G0.addColorStop(0,rv.P.bg[0]);G0.addColorStop(1,rv.P.bg[1]);g.globalAlpha=wash*.55;g.fillStyle=G0;g.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,r=1+.09*sin(a*5+rv.pic)+.05*sin(a*11);g.lineTo(w/2+cos(a)*w*.56*r*wash,h/2+sin(a)*h*.54*r*wash)}g.fill();g.globalAlpha=1}
 g.fillStyle='rgba(120,110,90,.07)';for(let i=0;i<240;i++)g.fillRect(hash(i,1)*w,hash(i,2)*h,2,2);
 if(t<q.L+20){g.globalAlpha=clamp(1-(t-20)/50,0,1);const s=1+t*.012;g.drawImage(A.scrib[(G.T>>3)%3],w/2-w*.3*s,h/2-w*.28*s,w*.6*s,w*.56*s);g.globalAlpha=1}
 const alive=smooth(clamp((t-q.D+40)/40,0,1)),bob=sin(G.T*.07)*alive;
 g.save();g.translate(ox,oy);g.scale(k,k);g.translate((x0+x1)/2,y1);g.rotate(sin(G.T*.035)*.02*alive);g.scale(1-bob*.012,1+bob*.018);g.translate(-(x0+x1)/2,-y1);
 rv.fills.forEach((f,i)=>{const u=clamp((t-q.F-i*12)/46,0,1);if(u<=0)return;if(u<1){let mx=0,my=0;for(const p of f.p){mx+=p[0];my+=p[1]}mx/=f.p.length;my/=f.p.length;let R0=0;for(const p of f.p)R0=max(R0,hypot(p[0]-mx,p[1]-my));g.save();g.beginPath();for(let a=0;a<40;a++){const an=a/40*TAU,r=(R0+6)*smooth(u)*(1+.12*sin(an*5+i));g.lineTo(mx+cos(an)*r,my+sin(an)*r)}g.clip()}watercolour(g,f,i);if(u<1)g.restore()});
 const E=rv.eye;for(let i=0;i<n;i++){const id=rv.album?i:rv.order[i],u=clamp((t-(i===n-1?q.E:q.L+i*26))/34,0,1);if(u<=0)continue;const e=1-(1-u)**3,m=rv.mid[id],line=rv.mine[id];g.save();if(e<1){const fx=((x0+x1)/2-m[0])*(1-e),fy=(y1+60-m[1])*(1-e);g.translate(m[0]+fx,m[1]+fy);g.rotate((rv.rot[id]||0)*(1-e));const s=lerp(2.2,1,e);g.scale(s,s);g.translate(-m[0],-m[1])}
  if(id===E&&e>=1){const o=smooth(clamp((t-q.E-44)/16,0,1))*(G.T%230<7&&alive?.12:1);g.fillStyle='#fffdf6';g.beginPath();line.forEach(p=>g.lineTo(...p));g.fill();const U=rv.P.pupil,pn=Pad.pen,lx=pn?clamp((pn.p[pn.p.length-1][0]/Pad.w-.5)*5,-2.5,2.5):sin(G.T*.013)*1.6*alive;g.fillStyle=U[4];g.beginPath();g.ellipse(rv.pc[0]+lx,rv.pc[1],U[2],max(.3,U[3]*o),0,0,TAU);g.fill();g.fillStyle='#0c0a20';g.beginPath();g.ellipse(rv.pc[0]+lx,rv.pc[1],U[2]*.55,max(.2,U[3]*.6*o),0,0,TAU);g.fill();if(o>.5){g.fillStyle='#fff';g.beginPath();g.arc(rv.pc[0]+lx+1.3,rv.pc[1]-U[3]*.35,1.4,0,TAU);g.fill()}}
  g.strokeStyle='#20203a';inkPen(g,line,2.6,id);g.restore();if(u>0&&!rv.album&&(rv.said>>i&1)===0){rv.said|=1<<i;Snd.sfx(i===n-1?'magic':'star',i);Snd.sfx('scratch')}}
 g.restore();
 if(!rv.album){if(t>=6&&!rv.s1){rv.s1=1;say('WAIT','')}if(t>=q.E&&!rv.s2){rv.s2=1;say('IT WAS NEVER A MONSTER','')}if(t>=q.F&&!rv.s3){rv.s3=1;say('IT WAS UNFINISHED','');Snd.sfx('boost')}if(done&&!rv.s4){rv.s4=1;showScore(rv)}}
 if(rv.pr>=.82&&alive)for(let i=0;i<14;i++){const u=(hash(i,3)+G.T*.004)%1,x=hash(i,1)*w,y=hash(i,2)*h,r=(3+hash(i,4)*6)*sin(u*PI)*alive*w/720;g.fillStyle=rv.pr>=.92?'#ffc02a':'#fff';g.beginPath();for(let k=0;k<8;k++){const a=k*PI/4,z=k&1?r*.35:r*1.5;g.lineTo(x+cos(a)*z,y+sin(a)*z)}g.fill()}}
function showScore(rv){$('gt').textContent=rv.P.name;$('gt').hidden=false;$('gt').className='paper';const it=rv.acc.map((a,i)=>[a,rv.P.parts[i].n]).sort((a,b)=>b[0]-a[0]),pc=a=>round(a*100)+'%';$('res').innerHTML='';
 const add=(t,v)=>{const d=document.createElement('div'),b=document.createElement('b');b.textContent=v;d.append(t,b);$('res').append(d);return b};const p=add(rv.rank,'0%');p.parentNode.className='big';add('Steadiest: '+it[0][1],pc(it[0][0]));add('Wildest: '+it[it.length-1][1],pc(it[it.length-1][0]));if(!rv.album){add('Hits taken',String(rv.hits))}
 $('res').hidden=false;if(rv.album)p.textContent=pc(rv.pr);else{let i=0;const f=()=>{if(++i>40)return;p.textContent=round(rv.pr*100*(1-(1-i/40)**3))+'%';if(i%4===0)Snd.sfx('star',i/4);setTimeout(f,35)};f();if(rv.pr>=.82)setTimeout(()=>Snd.sfx('magic'),1500)}
 $('hint').textContent=rv.album&&G.alb.l.length>1?'TAP FOR THE NEXT ONE':rv.album?'':'YOU DREW THIS';$('end').textContent=rv.album?'Close':'Wake up';$('end').hidden=false;$('more').hidden=!!rv.album;document.body.classList.toggle('two',!rv.album)}
function hideScore(){for(const i of['res','gt','end','more'])$(i).hidden=true;$('gt').className='';$('res').className='';$('hint').textContent='';$('end').textContent='Wake up';$('more').textContent='Draw another';document.body.classList.remove('two')}
function openAlbum(){const l=Art.list();if(!l.length||G.mode==='album')return;G.alb={l,i:l.length-1,prev:G.mode,vis:['hud','boss','res','gt','end','title','by','cont','lvls','more','sel','go','back'].map(i=>[i,$(i).hidden])};for(const[i]of G.alb.vis)$(i).hidden=true;togglePause(false);G.alb.pale=document.body.classList.contains('pale');document.body.classList.add('pale');G.mode='album';$('say').className='';$('card').className='';showArt()}
function showArt(){const o=G.alb.l[G.alb.i];G.rv=Object.assign(buildPicture(o.k,o.p,o.a),{album:1,rot:[],order:[]});showScore(G.rv)}
function closeAlbum(){hideScore();for(const[i,v]of G.alb.vis)$(i).hidden=v;G.mode=G.alb.prev;document.body.classList.toggle('pale',G.alb.pale);Pad.pen=null}
function revealPad(g,w,h){const rv=G.rv,t=rv.album?9999:G.T-rv.t0,q=RT(rv),n=rv.mine.length;if(t>q.D||rv.album){const[x0,y0,x1,y1]=rv.box,top=44,H0=max(70,h-(rv.album?250:292)-top),k=min(w*.8/(x1-x0),H0/(y1-y0)),f=q=>[w/2+(q[0]-(x0+x1)/2)*k,top+H0/2+(q[1]-(y0+y1)/2)*k];g.lineCap='round';rv.mine.forEach((u,i)=>{g.setLineDash([2,5]);g.lineWidth=1.4;g.strokeStyle='rgba(255,255,255,.55)';g.beginPath();rv.P.c[i].forEach(q=>g.lineTo(...f(q)));g.stroke();g.setLineDash([]);const a=rv.acc[i];g.lineWidth=2.6;g.strokeStyle=a>.9?'#8dffcf':a>.75?'#ffd45c':'#ff8ac0';g.beginPath();u.forEach(q=>g.lineTo(...f(q)));g.stroke()});return}
 for(let i=0;i<n;i++){const u=(t-(i===n-1?q.E:q.L+i*26)+26)/44;if(u<=0||u>=1)continue;const id=rv.order[i],m=rv.mid[id],r=rv.rot[id]||0,L=rv.mine[id];let R0=1;for(const p of L)R0=max(R0,abs(p[0]-m[0]),abs(p[1]-m[1]));const s=min(w*.36,h*.3)/R0;g.save();g.globalAlpha=sin(u*PI);inkLine(g,L.map(p=>{const x=(p[0]-m[0])*s,y=(p[1]-m[1])*s;return[w/2+x*cos(r)-y*sin(r),h*(.5-u*u*.7)+x*sin(r)+y*cos(r)]}),id===rv.eye?'#ff8ac0':'#5fe6ff',5);g.restore()}}
