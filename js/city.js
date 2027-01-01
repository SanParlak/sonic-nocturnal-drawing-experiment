'use strict';
// ---------- PART TWO: AWAKE. The same boy, the same chalk, and a world that is really there ----------
// The street below is also what the renderer builds from (tools/city.py), so what you see is what you run on.
MATOF.sf='city';SKYBASE.sf='#26334a';
MAT.city=(x,y,d)=>{const n=hash(x,y),m=vnoise(x*.09,3)*.5+vnoise(y*.11,5)*.5;let c=mix32(u32('#565560'),u32('#33343f'),m*.8+n*.2);if(d===90){const l=(y-400);if(l>3&&l<9||l>311&&l<317)c=u32('#e8e4d8');if(l>157&&l<163&&(x&63)<38)c=u32('#f0b840')}else if(d<4)c=u32('#c8c0b4');else if(((y>>4)+0)%2===0&&(x&31)<2||(y&15)<2)c=mix32(c,u32('#1a1b24'),.6);return c};
LOOK.city={dark:u32('#15161f'),rim:u32('#c8c0b4'),l0:u32('#565560'),l1:u32('#c8c0b4'),seam:u32('#1a1b24'),deco:'sf'};
Object.assign(Build.prototype,{
 // city blocks climb in straight grades with a level crossing at every corner
 street(l,dy){const e=min(.22,56/l);this.seg(l,(t,y)=>y+dy*(t<e?t*t/(2*e*(1-e)):t>1-e?1-(1-t)*(1-t)/(2*e*(1-e)):(t-e/2)/(1-e)));this.y+=dy;return this},
 put(k,dx,o={}){(this.W.props=this.W.props||[]).push({k,x:this.x+dx,y:this.y,...(o.h&&k==='block'?{top:this.y-o.h-60}:{}),...o});return this},
 cross(l=150){this.put('cross',0,{l});return this.flat(l)},
 car(dx,o={}){const x=round((this.x+dx)/8)*8,W=this.W,roof=[19,21,22,33,38,39,39,37,29,23,22,20,19],o2={k:'car',x,...o};(W.props=W.props||[]).push(o2);(W.cars=W.cars||[]).push([x,roof,o2]);return this},
 // a wall or a whole building across the street: nothing with legs gets over it
 wallUp(h,o={}){this.put('cliff',0,{l:40,h,...o});return this.step(-h)},
 up(h){return this.step(-h)},
 roof(l,o={}){return this.put('bld',0,{l,...o})},
 ledge(k,dx,dy,len,o={}){const s=this.lift(dx,dy,len,{kind:'city',skin:k,...o});this.put(k,dx,{x:s.x0,l:len,s:s.ys[0]});return s}
});
LEVELS.sf=()=>{const b=new Build('sf',1960,1480),W=b.W,R=(x0,y0,x1,y1,n)=>b.line(x0,y0,x1,y1,n);
 // out of the window, and the street is a dead end. The rings are not
 b.put('home',20,{l:300});b.put('row',330,{l:330});b.put('lampx',250);b.car(430,{c:0});R(300,-70,520,-70,6);b.flat(660);b.cross();
 b.demo(-300,20,'TRACE THE RINGS',null);b.trail('swoop',-200,-46,150,-390,120,{});b.wallUp(340);
 // three blocks up, the way the city was built
 b.flat(150);b.lamp(-20);b.put('row',0,{l:400});b.car(130,{c:1});b.ent('snail',250,-90,{r:50});R(60,-60,340,-160,7);b.street(400,-140);b.cross();
 b.put('row',0,{l:420});R(120,-90,330,-170,6);b.ent('ray',240,-190,{r:26});b.ent('ray',330,-250,{r:20});b.car(260,{c:2});b.street(420,-160);b.cross();
 // somebody dug up the road: over it, and round, and on
 b.flat(120);b.demo(-260,20,'LOOP WITH THEM',null);b.trail('loop',-70,-46,860,-44,330);b.put('dig',0,{l:840,d:250});b.hole(840,250,{at:190});b.flat(120);b.lamp(-50);
 b.put('trees',0,{l:420});b.curve(t=>[40+t*380,-110-t*150-sin(t*PI)*60],10);b.car(90,{c:3});b.ent('moth',330,-220,{r:18});b.street(420,-160);
 // the top of the hill: the whole bay, and a gap nobody left rings over
 b.put('park',0,{l:560});b.star(290,-250,'THE GULL',[[-70,-10],[-36,-34],[-6,-6],[26,-36],[66,-14],[24,-14],[-4,12],[-38,-16]]);b.ent('ray',420,-120,{r:34});b.flat(560);b.lamp(-120);
 b.demo(-260,20,'NO RINGS HERE. DRAW YOUR OWN WAY',[[-20,-6],[200,-50],[460,-90],[750,-84]],{rail:1});b.put('dig',0,{l:720,d:250});b.hole(720,250,{at:190});b.step(-72);
 // and down the other side, flying off every corner
 b.flat(60);b.lamp(-30);for(let i=0;i<3;i++){b.curve(t=>[-20+t*300,-50+t*78-sin(t*PI)*62],8);b.put('row',10,{l:300});b.street(310,122);if(i<2)b.cross(130)}
 b.put('row',0,{l:260});b.car(60,{c:4});b.flat(330);
 // a whole building across the street, and the way is over it
 b.lamp(-120);b.demo(-300,20,'TWICE ROUND',null);b.trail('loops',-250,-46,250,-440,190);b.wallUp(390,{bare:1});
 b.roof(620,{});R(260,-40,520,-40,6);b.ent('owl',270,0);b.flat(620);
 b.trail('wave',-90,-44,560,-300,170,{chain:1});b.trail('star',560,-300,1090,-300,250);b.put('under',0,{l:960,y:b.y+390});b.hole(960,0,{at:360});b.up(230);
 b.roof(560,{n:1});b.lamp(170);b.star(300,-250,'THE KEY',[[-50,0],[-34,-20],[-14,0],[-34,20],[-14,0],[24,0],[24,16],[44,0],[44,20]]);b.ent('ray',420,-90,{r:40});b.flat(560);b.curve(t=>[t*200,-30-sin(t*PI*.6)*50+t*t*200],8);b.step(620);
 b.put('row',20,{l:280});b.ent('snail',220,0,{r:40});b.flat(320);b.cross();
 // the cable car climbs so you do not have to
 b.lamp(60);b.demo(-40,300,'CATCH THE CABLE CAR',null);{const x=b.x+90;W.cable={x0:x,x1:x+880,s:null};const s=b.lift(90,-46,152,{kind:'city',skin:'cable',cable:1});W.cable.s=s}
 b.flat(140);b.put('row',0,{l:380});b.ent('snail',160,-60,{r:40});b.street(400,-150);b.put('row',0,{l:380});b.ent('owl',360,-140);b.ent('ray',180,-190,{r:30});b.curve(t=>[t*360,-120-t*150],9);b.street(400,-150);
 // the long drop to the water
 b.put('trees',0,{l:300});b.demo(80,320,'NOW RUN',null);b.flat(320);b.ent('boost',-110,0);b.curve(t=>[t*820,-46+t*330-sin(t*PI*3)**2*40],20);b.put('row',40,{l:760});b.street(860,340);b.cross(170);b.put('row',0,{l:260});b.lamp(210);b.flat(300);
 // the pier ends. The rings go on
 b.put('pier',0,{l:400});b.put('sign39',150);b.ent('pillow',90,0,{p:9});R(60,-60,240,-60,5);b.flat(400);b.lamp(-60);b.demo(-300,20,'ALL THE WAY ACROSS',null);
 {const L=2720,x0=b.x,y=b.y+70;W.water=[new Surface(x0,Array(L/8+1).fill(y),{water:1})];W.surfaces.push(W.water[0]);
  b.trail('wave',-80,-46,740,-190,230,{chain:1});b.trail('loops',740,-190,1450,-70,300);b.ledge('dock',1410,24,220,{rest:1});
  b.trail('heart',1560,-24,2170,-200,330,{chain:1});b.trail('ribbon',2170,-200,2800,-46,260);b.hole(L,0,{at:62,sea:1})}
 b.put('pier',0,{l:500});b.ent('pillow',330,0,{p:9});b.lamp(120);b.flat(500);
 // the bridge, and what is waiting on top of it
 b.W.trig.push({x:b.x-150,k:'road',cfg:'gate',to:b.x+150});b.put('approach',0,{l:1620});b.lamp(170);b.flat(620);
 b.demo(-460,60,'IT IS UP THERE',null);W.tower3=[b.x+190,b.y];b.trail('swoop',-190,-46,170,-420,130,{chain:900});b.trail('up',170,-420,330,-430,400,{chain:900});b.trail('loop',330,-830,740,-930,230,{});b.gem(765,-930,0);b.flat(1000);
 for(const[x,r,p]of W.cars){const L=r.length*8,s=new Surface(x,r.map((v,i)=>b.W.fl[round(x/8)+i]-v),{kind:'city',skin:'car'});p.l=L;W.surfaces.push(s)}
 {const p=W.props.filter(p=>p.k==='pier'),q=W.water[0];W.sea=[p[0].x+4,p[1].x+p[1].l-4,q.ys[0]]}b.done();W.deco=[];W.start=[150,1480];W.real=1;return W};
// ---------- PICTURES ----------
const City={base:[],late:{},im:{},ch:{},n:0,need:0,marks:[],
 get(n){if(this.im[n])return this.im[n];const i=this.im[n]=new Image();this.need++;i.hz0=172;i.at=0;const u='assets/'+(n.includes('/')?n:'city/'+n)+'.png',end=()=>{if(!i.done){i.done=1;this.n++}};
  // a phone can drop a request without a word, so any picture can be asked for again
  i.ask=()=>{i.at++;i.src=u+(i.at%2?'':'?r='+i.at)};i.onload=()=>{i.ok=i.width>0;end()};i.onerror=()=>{if(i.at<5)setTimeout(()=>{if(!i.ok)i.ask()},300*i.at);else end()};i.ask();return i},
 load(){if(this.on)return;this.on=1;for(const n of['sky','far','north','town','fog','room','shelf','cable','boat','beam','drone0','drone1','bot0','bot1','cop0','cop1','cop2','seal0','seal1','lamp0','lamp1','scope','tower','tower3'])this.base.push(this.get(n));try{this.marks=JSON.parse(localStorage.getItem('nocturnal.chalk')||'[]').filter(m=>Array.isArray(m.p)).slice(-70)}catch(e){this.marks=[]}
  A.HR=litHero(A.H);A.deco.sf=[];const F=(a,b)=>[a,b].map(n=>this.im[n]);A.skin.sf={moth:[...F('drone0','drone1'),...F('drone0','drone1')],sheep:F('bot0','bot1'),pillow:F('seal0','seal1')}},
 // each city brings its own pictures, and only when somebody goes there
 town(id){const p=id==='sf'?'':id+'/';if(id!=='sf')for(const n of EXTRAPIC[id])this.get(p+n);for(const c of CHUNKS[id])this.get(p+'c'+String(c[0]).padStart(2,'0'))},
 pics(id){return id?[...this.base,...(id==='sf'?[]:EXTRAPIC[id]).map(n=>this.get(id+'/'+n)),...CHUNKS[id].map(c=>this.get((id==='sf'?'':id+'/')+'c'+String(c[0]).padStart(2,'0')))]:this.base},
 here(id){return!!this.on&&(!!this.late[id||'']||this.pics(id).every(i=>i.done))},
 // wait only for what this place needs, ask again for anything that stalls, and never wait for ever
 ready(fn,id){this.load();const P=this.pics(id);clearInterval(this.wt);$('load').hidden=true;if(this.here(id))return fn();let n0=-1,q=0;const t0=performance.now();$('load').hidden=false;
  const look=()=>{const n=P.filter(i=>i.done).length,now=performance.now();if(n!==n0){n0=n;q=now}$('load').textContent='The city is waking up. '+floor(n/P.length*100)+'%';
   if(n<P.length&&now-q>3500){q=now;for(const i of P)if(!i.done)i.ask()}
   if(n>=P.length||now-t0>15000){this.late[id||'']=1;clearInterval(this.wt);$('load').hidden=true;fn()}};look();if(!$('load').hidden)this.wt=setInterval(look,80)},
 // each stretch of street becomes a canvas, because he is going to draw on it
 chunk(c){const k=c[0],th=G.W.theme;if(this.th!==th){this.ch={};this.th=th}if(this.ch[k])return this.ch[k];const im=this.im[(th==='sf'?'':th+'/')+'c'+String(k).padStart(2,'0')];if(!im||!im.ok)return null;const v=mkCanvas(im.width,im.height);v.getContext('2d').drawImage(im,0,0);v.lo=c[1];v.x=k*512;for(const p of(G.W.props||[]).filter(p=>p.k==='dig')){const g=v.getContext('2d'),y=p.y+p.d+10-v.lo,x0=max(0,p.x-v.x),x1=min(512,p.x+p.l-v.x);if(x1>x0){const q=g.createLinearGradient(0,y,0,y+90);q.addColorStop(0,'#3a3028');q.addColorStop(1,'#15161f');g.globalCompositeOperation='destination-over';g.fillStyle=q;g.fillRect(x0,y,x1-x0,v.height-y);g.globalCompositeOperation='source-over'}}this.ch[k]=v;for(const m of this.marks)if((m.v||'sf')===th)this.stroke(v,m);return v},
 stroke(v,m){const g=v.getContext('2d');g.globalCompositeOperation='source-atop';g.fillStyle=m.c;const p=m.p;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];if(max(a[0],b[0])<v.x-8||min(a[0],b[0])>v.x+520)continue;const n=max(1,hypot(a[0]-b[0],a[1]-b[1]));for(let k=0;k<n;k++){const x=lerp(a[0],b[0],k/n)-v.x,y=lerp(a[1],b[1],k/n)-v.lo;for(let q=0;q<5;q++)if(hash(x*3+q*17|0,y*3+q*5|0)>.3)g.fillRect(round(x+(hash(q,x|0)-.5)*4),round(y+(hash(q+9,y|0)-.5)*4),1,1)}}g.globalCompositeOperation='source-over'},
 mark(p,c){const q=resample(p,9).map(a=>[round(a[0]),round(a[1])]),m={p:q,c,v:G.W.theme};this.marks.push(m);if(this.marks.length>70)this.marks.shift();for(const k in this.ch)this.stroke(this.ch[k],m);try{localStorage.setItem('nocturnal.chalk',JSON.stringify(this.marks))}catch(e){}}};
const EXTRAPIC={ny:['sky','far','town','top0','top1','top2'],rio:['sky','far','town','tram','float0','float1','float2','stand'],vice:['sky','far','town','yacht','raft','turtle','whale','dolphin','reef','face','lace','lip','foam','curtain','keys','cradle','ball0','ball1','palm','isle','barrier','car0','car1','car2']},LOWC={sf:'#15161f',ny:'#3a3458',rio:'#1f4a4c',vice:'#2a2050'},seasOf=W=>W.seaL=W.seaL||[W.sea,W.bay,...(W.seas||[])].filter(Boolean),cityChunks=()=>CHUNKS[G.W&&G.W.theme]||CHUNKS.sf;
// where a ride's deck is inside its picture
const RIDE={yacht:[104,92],raft:[64,39],turtle:[92,34],whale:[150,42],cradle:[78,122]};
const CHALKS=['#fdfbf2','#ffe27a','#ff9ac0','#8fdcff'];
{const cast0=Sketch.prototype.cast;Sketch.prototype.cast=function(raw){const W=G.W,r=cast0.call(this,raw);if(W.real&&G.mode==='play'&&raw.length>3&&pathLen(raw)>24)City.mark(raw,CHALKS[(W.mk=(W.mk||0)+1)%4]);return r}}
// In the dream he was flat. Out here the sun finds him: puff the sprite up into a body, and light it.
function litHero(H){const o={},Lx=-.56,Ly=-.62,Lz=.55;for(const k in H)o[k]=H[k].map(c=>{const w=c.width,h=c.height,n=mkCanvas(w,h),g=n.getContext('2d',{willReadFrequently:true});g.drawImage(c,0,0);const D=g.getImageData(0,0,w,h),d=D.data,z=new Float32Array(w*h),A1=(x,y)=>x<0||y<0||x>=w||y>=h?0:d[(y*w+x)*4+3];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A1(x,y)){let m=7;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const q=i*i+j*j;if(q<m*m&&!A1(x+i,y+j))m=sqrt(q)}z[y*w+x]=sqrt(max(0,1-(1-m/7)**2))*7}
  const b=z.slice();for(let r=0;r<2;r++)for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(z[i])b[i]=(b[i]*2+b[i-1]+b[i+1]+b[i-w]+b[i+w])/6}
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,p=i*4;if(!d[p+3])continue;let nx=b[i-1]-b[i+1],ny=b[i-w]-b[i+w],l=hypot(nx,ny,1.5);const q=max(0,(nx*Lx+ny*Ly+1.5*Lz)/l),dark=d[p]+d[p+1]+d[p+2]<110,t=(bayer(x,y)-.5)*.1,s=dark?.9:q+t,R0=.62+.58*s,G0=.65+.49*s,B0=.72+.38*s,sp=!dark&&q>.93?(q-.93)*620:0;d[p]=min(255,round((d[p]*R0+sp)/8)*8);d[p+1]=min(255,round((d[p+1]*G0+sp*.9)/8)*8);d[p+2]=min(255,round((d[p+2]*B0+sp*.75)/8)*8)}
  g.putImageData(D,0,0);return n});return o}
// ---------- DRAWING ----------
function citySky(g,w,h,o){const S=City.im,y0=round(h*.28+(o.dy||0)*.35),sk=S.sky;if(sk&&sk.ok)g.drawImage(sk,clamp((o.x||0)*.012,0,sk.width-w)|0,max(0,sk.height-h),min(w,sk.width),min(h,sk.height),0,0,w,h);
 const hz=o.hz&&(o.flat??0)<.55,im=hz?S.north:S.far;if(!im||!im.ok)return;const hy=hz?round(h*o.hz)-im.hz0:y0;const x=clamp((o.x||0)*(hz?.03:.052)+(hz?im.width/2-w/2-120:0),0,max(0,im.width-w))|0;g.drawImage(im,-x,hy);if(hy+im.height<h){g.fillStyle='#8c8c9c';g.fillRect(0,hy+im.height,w,h)}
 const fog=(y,sp,a)=>{const f=S.fog;if(!f||!f.ok)return;g.globalAlpha=a;for(let X=-(((G.T*sp+(o.x||0)*.09)%f.width)+f.width)%f.width;X<w;X+=f.width)g.drawImage(f,round(X),round(y));g.globalAlpha=1};fog(hy+(hz?im.hz0-52:52),.11,.95);if(hz)return;
 const t=S.town;if(t&&t.ok){const sea=G.W&&G.W.sea,ty=round(h*.34+64+(o.dy||0)*.7+(sea?smooth(clamp(((o.x||0)+w-sea[0]+1100)/1000,0,1))*(h+80):0)),X0=-((((o.x||0)*.2)%t.width)+t.width)%t.width;for(let X=X0;X<w;X+=t.width)g.drawImage(t,round(X),ty);if(ty+t.height<h){g.fillStyle='#5a566c';g.fillRect(0,ty+t.height,w,h)}fog(ty+118,.2,.55)}}
function drawCity(g,cx,cy,w,h){const W=G.W,T=G.T,S=City.im,low=LOWC[W.theme],seas=seasOf(W),tram=W.theme==='rio'?S['rio/tram']:S.cable;
 if(T%90===0)for(const k in City.ch)if(abs(City.ch[k].x+256-cx-w/2)>3400)delete City.ch[k];
 if(W.tower3&&S.tower3&&S.tower3.ok)g.drawImage(S.tower3,round(W.tower3[0]-cx-190),round(W.tower3[1]-cy-1040));
 if(W.tower3){const[tx,ty]=W.tower3,t=W.trig.find(t=>t.k==='road'),L=t?t.to:tx-600,up=X=>{const d=X-tx;return d<-184?lerp(6,878,clamp((X-L)/(tx-184-L),0,1)):max(40,878-(d-196)*.416+(d-196)**2*5.2e-5)};for(let X=max(L,floor((cx-8)/8)*8);X<cx+w+8;X+=8){if(X>tx-196&&X<tx+180)continue;const y0=ty-up(X)-cy,y1=ty-up(X+8)-cy;if(X%40===0){g.fillStyle='#b8432c';g.fillRect(round(X-cx),round(y0),2,round(up(X)))}g.fillStyle='#c03c26';for(let i=0;i<8;i+=2)g.fillRect(round(X-cx)+i,round(lerp(y0,y1,i/8))-4,2,8);g.fillStyle='#f0704a';for(let i=0;i<8;i+=2)g.fillRect(round(X-cx)+i,round(lerp(y0,y1,i/8))-4,2,2)}}
 for(const c of cityChunks()){const x=c[0]*512-cx;if(x>w||x<-512)continue;const v=City.chunk(c);if(v)g.drawImage(v,x,v.lo-cy);if(c[2]-cy<h){g.fillStyle=low;let a=null;for(let X=max(0,x);X<=min(w,x+512);X+=8){const ok=X<min(w,x+512)&&!seas.some(s=>X+cx>s[0]&&X+cx<s[1])&&(W.floorAt(X+cx)<VOID/2||(W.props||[]).some(p=>p.k==='under'&&X+cx>=p.x&&X+cx<p.x+p.l));if(ok&&a===null)a=X;if(!ok&&a!==null){g.fillRect(a,c[2]-cy,X-a+(X<w?0:8),h);a=null}}if(a!==null)g.fillRect(a,c[2]-cy,min(w,x+512)-a,h)}}
 for(const s of W.surfaces){if(s.x1<cx-60||s.x0>cx+w+60||!s.skin)continue;const m=(s.x0+s.x1)/2;if(s.skin==='cable'&&tram&&tram.ok){const f=W.floorAt(m);g.save();g.translate(round(m-cx),round(f-cy));g.rotate(atan2(W.floorAt(m+48)-W.floorAt(m-48),96));g.drawImage(tram,-88,12-tram.height);g.restore()}else if(s.mv&&RIDE[s.skin]){const i=S['vice/'+s.skin],q=RIDE[s.skin];if(i&&i.ok)g.drawImage(i,round(m-cx)-q[0],round(s.at(m)-cy)-q[1])}else if(s.mv&&S[s.skin]&&S[s.skin].ok)g.drawImage(S[s.skin],round(m-cx)-(s.skin==='boat'?86:64),round(s.at(m)-cy)-(s.skin==='boat'?60:87))}
 for(const l of W.lamps)if(l.x>cx-80&&l.x<cx+w+80){const x=round(l.x-cx),y=round(l.y-cy)-14;if(l.on){g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,x-60,y-122,120,120);g.globalCompositeOperation='source-over'}const im=S[l.on?'lamp1':'lamp0'];if(im&&im.ok)g.drawImage(im,x-20,y-70)}
 // his shadow, long in the low sun
 const a=G.hero;if(!G.hideHero){const f=groundUnder(a.x,a.y-6),d=f-a.y;if(d<220&&f<VOID/2){const k=1-d/260,x=a.x-cx+d*.5,y=round(f-cy),an=atan2(W.floorAt(a.x+20)-W.floorAt(a.x-10),30);g.fillStyle=`rgba(16,14,40,${.5*k})`;for(let i=0;i<34;i+=1){const r=max(0,sin((i+4)/38*PI))*4.2*k;g.fillRect(round(x-9+i),round(y-r*.55+(a.lane?0:sin(an)*(i-9))),1,max(1,round(r)))}}}}
// whatever he has gone behind, once more on top of him
function cityOver(g,cx,cy,w,h){const o=G.W.over;if(!o)return;g.save();g.beginPath();g.rect(round(o[0]-cx),-9,o[1]-o[0],round(o[2]-cy)+9);g.clip();for(const c of cityChunks()){const x=c[0]*512-cx;if(x>w||x<-512)continue;const v=City.chunk(c);if(v)g.drawImage(v,x,v.lo-cy)}g.restore()}
// deep, foam, shallows, glint, glint: morning, dusk, noon
const SEAC={sf:['rgba(28,58,76,.86)','#d9c6b8','rgba(120,150,164,.8)','rgba(255,206,160,.75)','rgba(130,166,184,.6)'],ny:['rgba(38,40,84,.9)','#e8b0a8','rgba(120,96,140,.8)','rgba(255,190,130,.8)','rgba(126,112,170,.6)'],rio:['rgba(18,122,150,.84)','#f4fff8','rgba(96,214,208,.85)','rgba(240,255,250,.85)','rgba(90,206,214,.65)']};
function citySea(g,cx,cy,w,h){for(const s of seasOf(G.W))if(G.W.life)tropicSea(g,cx,cy,w,h,s);else seaBand(g,cx,cy,w,h,s,SEAC[G.W.theme]||SEAC.sf)}
function seaBand(g,cx,cy,w,h,s,C){const T=G.T;if(s[1]<cx||s[0]>cx+w)return;const x0=max(0,round(s[0]-cx)),x1=min(w,round(s[1]-cx)),y=round(s[2]-cy);if(y>h)return;for(let x=x0;x<x1;x+=2){const X=x+cx,q=y+round(sin(X*.05+T*.05)*1.6+sin(X*.017-T*.03)*2);g.fillStyle=C[0];g.fillRect(x,q,2,h-q);g.fillStyle=C[1];g.fillRect(x,q,2,1);g.fillStyle=C[2];g.fillRect(x,q+1,2,2)}
 for(let r=0;r<13;r++){const Y=y+7+r*r*.7+r*4;if(Y>h)break;for(let i=0;i<w/16;i++){const u=hash(i+floor(cx/16),r*7),X=(i*16+u*30-(cx%16)+sin(T*.03+r+u*6)*5);if(X<x0||X>x1-14||sin(T*.06+u*40)<.1)continue;g.fillStyle=u>.6?C[3]:C[4];g.fillRect(round(X),round(Y),4+(u*9|0),1)}}}
function cityEnt(g,e,x,y){if(e.k==='spout'){drawSpout(g,e,x,y);return 1}if(G.W.life&&e.x>G.W.keys[0]&&e.x<G.W.keys[1]&&lifeEnt(g,e,x,y))return 1;const S=City.im,T=G.T,d=(n,ox,oy,f)=>{const im=S[n];if(!im||!im.ok)return;if(f){g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(im,-ox,-oy);g.restore()}else g.drawImage(im,x-ox,y-oy)};
 switch(e.k){case'ray':case'moth':d('drone'+(T>>1&1),26,19,e.dir<0);if(T%40<4){g.globalCompositeOperation='lighter';g.drawImage(A.glow.pink,x-18,y-16,36,36);g.globalCompositeOperation='source-over'}return 1;
  case'snail':d('bot'+(T>>4&1),24,34,e.dir<0);return 1;case'owl':d('cop'+(e.sh?2:e.a>.4?1:0),20,58,e.dir<0);return 1;case'pillow':if(G.W.theme==='vice'){d(e.sq?'vice/ball1':'vice/ball0',30,44);return 1}d(e.sq?'seal1':'seal0',38,36+(e.sq?0:round(sin(T*.05+e.x)*1)),sin(e.x)>0);return 1;
  case'boost':return 1;case'door':g.globalCompositeOperation='lighter';g.drawImage(A.glow.big,x-70,y-100,140,140);g.globalCompositeOperation='source-over';d('scope',24,50);if(T%60<30){g.fillStyle='#ffe27a';for(let i=0;i<5;i++)g.fillRect(x-4+i,y-72+i+(T>>3&1),9-i*2,1)}return 1}}
// ---------- THE CABLE CAR ----------
function updateCity(W,a){if(W.life)updateLife(W,a);const sx=G.stick[0];if(a.lane&&a.lane.skin==='car'&&abs(sx)>.3&&a.speed*sign(sx)<2.4)a.speed+=sign(sx)*.5;const c=W.cable;if(c){const s=c.s,L=s.x1-s.x0,on=a.lane===s;c.st=c.st||0;c.t=(c.t||0)+1;const ox=s.x0;if(c.st===0&&(on||c.t>300&&!c.cage)){c.st=1;c.t=0;if(abs(s.x0-a.x)<500)Snd.sfx('star',2)}if(c.st===1){s.x0=min(c.x1,s.x0+3.1);if(s.x0>=c.x1){c.st=2;c.t=0}}if(c.st===2&&c.t>170&&!on){c.st=3}if(c.st===3){s.x0=max(c.x0,s.x0-3.1);if(s.x0<=c.x0){c.st=0;c.t=0}}
  s.x1=s.x0+L;for(let i=0;i<s.ys.length;i++){const x=s.x0+i*8,m=s.x0+L/2;s.ys[i]=W.floorAt(m)+(W.floorAt(m+48)-W.floorAt(m-48))/96*(x-m)-44}s.dy=0;if(c.st===1)for(const e of W.ents)if(!e.dead&&e.k==='snail'&&e.x>s.x0+60&&e.x<s.x1+14&&abs(e.y-s.ys[10])<90)killFoe(e);if(on){a.x+=s.x0-ox;a.y=s.at(a.x);if(c.cage&&c.st===1&&a.x>s.x1-20){a.x=s.x1-20;a.speed=min(a.speed,0)}}}}
// ---------- THE BRIDGE ----------
// the side of the road is the actual picture of the street he is leaving
function citySide(X,Y,zc){const z0=round(zc)-300,at=x=>round(X+z0+((x-z0)&511)),D={},get=k=>{if(k in D)return D[k];const c=cityChunks().find(c=>c[0]===k),v=c&&City.chunk(c);if(!v)return D[k]=null;try{D[k]={q:new Uint32Array(v.getContext('2d').getImageData(0,0,512,v.height).data.buffer),lo:v.lo,h:v.height}}catch(e){D[k]=null}return D[k]},mid=get((X+zc)>>9),low=u32(LOWC[G.W.theme]||LOWC.sf);if(!mid)return null;
 return texOf(512,352,(x,y)=>{const wx=at(x),c=get(wx>>9),yy=c?round(Y+y-c.lo):-1,p=c&&yy>=0&&yy<c.h?c.q[yy*512+(wx&511)]:0;if(p>>>24>200)return p;const m=round(Y+y-mid.lo),r=m>=0&&m<mid.h?mid.q[m*512+(wx&511)]:0;return r>>>24>200?r:low})}
ROADS.gate={len:12500,theme:'sf',song:'sf',c0:['#4a4a52','#3a3a42'],c1:['#e8e4d8','#d2452c'],edge:'#e8e4d8',side:'#2a2a34',fog:'#a89aa6',wallE:'#ff8a2a',title:'GOLDEN GATE',gate:1,no:['gaps','leap','strike','bounce','bridge']};SIGN.gate='foes';
const TOWERS=[3600,9000];
function bridgeH(z){const[a,b]=TOWERS,H=1150,t=z<a?clamp((a-z)/2400,0,1):z>b?clamp((z-b)/2400,0,1):null;return t===null?70+(H-70)*(abs((z-a)/(b-a)*2-1))**2:70+(H-70)*(1-t)**1.5}
Object.assign(SONGS,{sf:{bpm:126,pad:1,ch:[[40,64,67,71,74],[45,64,67,69,73],[38,62,66,69,73],[43,62,66,71,74],[40,64,67,71,74],[45,64,67,69,73],[36,64,67,71,74],[35,63,66,69,74]],bass:'x..xo..5x.x.o.5.',arp:'..2.1..3..2.4.1.',at:'triangle',in:0,ld:3.2,
 mel:mel('71:3 74:3 76:2 79:4 76:4 78:3 76:3 73:2 69:8 74:3 76:3 78:2 81:4 78:4 83:6 78:2 74:8 71:3 74:3 76:2 79:4 83:4 85:3 83:3 81:2 76:8 79:3 78:3 76:2 74:4 71:4 75:4 78:4 81:4 83:4 86:6 83:2 79:4 76:4 85:4 81:4 76:4 73:4 81:3 78:3 74:2 78:4 81:4 83:12 -:4 79:3 76:3 79:2 83:4 88:4 85:6 81:2 76:8 84:3 83:3 79:2 76:4 79:4 78:4 75:4 71:8'),dr:{k:'x..x..x...x.x...',s:'....x..x.x..x..x',h:'x.xxx.xox.xxx.xo'}},
 awake:{bpm:76,pad:1,ch:[[36,64,67,71,74],[43,62,67,71,74],[41,64,65,69,72],[36,64,67,72,76]],bass:'x.......5.......',arp:'0...1...2...3...',at:'triangle',in:0,ld:8,mel:mel('76:6 79:2 83:8 81:6 79:2 74:8 77:6 76:2 72:8 74:4 76:4 79:8')}});
