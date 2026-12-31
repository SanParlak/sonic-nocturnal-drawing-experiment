'use strict';
// Third person. The camera swings from side view to behind; the paper becomes a plan of the road ahead.
const ROADS={
 dream:{len:9200,theme:'lull',song:'road',c0:['#4a3596','#33267a'],c1:['#5cf0bc','#8c3a7c'],edge:'#d6ffe6',side:'#241a58',fog:'#8a559f',title:'THE LONG WAY ROUND'},
 moon:{len:17000,theme:'lull',song:'road',c0:['#23476e','#8a2f4c'],c1:['#ffd070','#a06a34'],edge:'#fffbe8',side:'#1b1842',fog:'#a75fa8',title:'MOONROAD'},
 chase:{len:15000,theme:'blot',song:'blot',c0:['#1a0f3e','#0e0a28'],c1:['#d8407a','#541a6a'],edge:'#ff9ac0',side:'#070616',fog:'#541a6a',boss:1,title:'CATCH IT'}};
const R={on:false};
function startRoad(name,end){const c=ROADS[name];keepFrame();Object.assign(R,{on:true,name,c,z:420,oz:420,u:0,h:0,vh:0,v:6,phi:1,end,path:null,objs:[],t:0,seed:name.length*7,out:0,hurt:0,lean:0,win:0,bz:460,draw:null,combo:0});
 const put=(k,z,u,h=26,o)=>R.objs.push({k,z,u,h,...o});let z=1300,i=0;const n=name;
 while(z<c.len-900){const q=hash(i,R.seed),s=hash(i,R.seed+3)*2-1,k=i%6;
  if(k===0)for(let j=0;j<14;j++)put('ring',z+j*58,sin(j*.42+q*6)*104);
  else if(k===1){for(let j=0;j<3;j++){const g=(j&1?1:-1)*(46+q*44);put('wall',z+j*300,0,0,{g,w:c.boss?92:104});put('ring',z+j*300,g)}}
  else if(k===2)for(let j=0;j<5;j++){put(j&1?'moth':'sheep',z+j*150,(j&1?1:-1)*74,22,{n:j+1});}
  else if(k===3)for(let j=0;j<2;j++){put('low',z+j*560,0,0);for(const q of[-60,0,60])put('ring',z+j*560+q,s*40,72)}
  else if(k===4){put('boost',z,s*70,0);for(let j=0;j<16;j++)put('ring',z+150+j*50,s*70*cos(j*.4))}
  else for(let j=0;j<18;j++){const a=j*.55;put('ring',z+j*40,cos(a)*84,30+max(0,sin(a))*0)}
  if(i%2===0)put('arch',z+360,0,0);z+=[960,1000,900,960,1080,860][k];i++}
 R.objs.sort((a,b)=>a.z-b.z);G.mode='road';if(G.super)G.prevSong=c.song;else Snd.play(c.song);roadEmerald(name);say(c.title,'');G.ink=100}
const roadX=z=>{const e=smooth((z-1100)/900)*smooth((R.c.len-200-z)/900);return e*(sin(z*.0011+R.seed)*330+sin(z*.0027)*90)-0},roadY=z=>{const e=smooth((z-1100)/900)*smooth((R.c.len-200-z)/900);return e*(sin(z*.0016)*120+sin(z*.0041+1)*34)};
function tickRoad(){R.t++;tickEmerald();const k=G.stick[0];
 if(R.z>R.c.len){R.out++;R.phi=smooth(R.out/70);R.v=lerp(R.v,8,.05);R.z+=R.v;R.u*=.93;if(R.out>82){R.on=false;keepFrame();R.end()}return}
 R.phi=1-smooth((R.t-26)/90);R.v=toward(R.v,(R.boostT>0?17:R.path?13.5:G.super?14:10.5),R.boostT>0?.5:.12);if(R.boostT)R.boostT--;R.oz=R.z;R.z+=R.v;const ou=R.u;
 if(R.path){const p=R.path;let i=0;while(i<p.length-2&&p[i+1][0]<R.z)i++;const a=p[i],b=p[i+1],t=clamp((R.z-a[0])/((b[0]-a[0])||1),0,1);const tu=lerp(a[1],b[1],t);R.u+=(tu-R.u)*.42;if(R.t%3===0)Snd.pen(clamp(.5-R.u/300,0,1),.7);if(R.z>=p[p.length-1][0]){R.path=null}}
 else R.u+=k*6.4;R.u=clamp(R.u,-146,146);R.lean=lerp(R.lean,clamp((R.u-ou)*.16,-1,1),.2);
 if(R.h>0||R.vh){R.vh-=.42;R.h+=R.vh;if(R.h<=0){R.h=0;R.vh=0}}if(R.hurt)R.hurt--;G.ink=min(100,G.ink+.7);
 if(R.c.boss){const left=R.c.len-R.z;R.bz=lerp(R.bz,left<1500?170:430+sin(R.t*.03)*60,.02);R.bu=sin(R.t*.031)*90}
 for(const o of R.objs){if(o.got||o.z<R.z-30)continue;if(o.z>R.z+80)break;const dz=o.z-R.z,du=o.u-R.u;if(abs(dz)>R.v*.6+12&&!(R.path&&o.k==='ring'&&abs(dz)<36))continue;
  if(o.k==='ring'){if(abs(du)<(R.path?40:28)&&abs(o.h-R.h-24)<44){o.got=1;G.rings++;R.combo++;nearEm(.013);G.ringN=(G.ringN||0)+1;Snd.sfx('ring',G.ringN);G.score+=10+(R.path?10:0)}}
  else if(o.k==='moth'||o.k==='sheep'){if(abs(du)<42&&R.h<50){o.got=1;if(R.path||R.h>0||R.boostT||G.over||G.super){Snd.sfx('pop',G.hit++);G.hitT=60;G.kills++;G.score+=200;G.shake=4;nearEm(.03);R.burst={t:12,u:o.u}}else roadHurt()}}
  else if(o.k==='wall'){if(dz>0)continue;o.got=1;if(abs(R.u-o.g)>o.w*.5+4&&R.h<96)roadHurt(1);else{G.score+=100;nearEm(.02);Snd.sfx('star',G.ringN%5)}}
  else if(o.k==='low'){if(dz>0)continue;o.got=1;if(R.h<20)roadHurt()}
  else if(o.k==='boost'&&abs(du)<44&&R.h<10){o.got=1;R.boostT=70;Snd.sfx('boost');G.shake=5}}}
function roadHurt(){if(R.hurt||G.super)return;loseEmerald();R.hurt=70;R.v=4;R.path=null;G.shake=9;Snd.sfx('hurt');G.rings-=min(G.rings,10);R.combo=0}
function roadTap(){if(R.h<=0&&!R.out){R.vh=7.4;R.h=.1;Snd.sfx('jump')}}
// pad (px) <-> road plan
const roadPad=(w,h)=>{const top=1150,b=.84;return{to:(z,u)=>[w/2+u*(w*.42/160),h*b-(z-R.z)/top*h*b*.98],from:(x,y)=>[R.z+(h*b-y)/(h*b*.98)*top,clamp((x-w/2)/(w*.42/160),-146,146)]}};
function roadCast(pts){const q=[[R.z,R.u]];for(const p of pts)if(p[0]>q[q.length-1][0]+4)q.push(p);const xs=pts.map(p=>p[1]),s=readStroke(pts.map(p=>[p[1],-p[0]*.4]));
 if(s.kind==='infinity'){R.boostT=150;G.over=150;Snd.sfx('boost');say(MOVES.infinity,'');G.flash=.4}
 if(q.length<3)return;R.path=q;const l=pathLen(pts.map(p=>[p[1],p[0]*.5]));Snd.sfx('go',G.chain%6);G.words.push({kind:'free',p:s.p.map(q=>[q[0]-s.x0,q[1]-s.y0]),w:s.w,h:s.h});if(s.kind!=='infinity')say(max(...xs)-min(...xs)>90?'RACING LINE':'SLIPSTREAM','')}
let rp=null,rc=null;
function drawRoad(g,w,h){const c=R.c,ph=R.phi*PI/2,slow=G.slow,F=h*.92,D=lerp(168-(R.boostT?18:0),F,R.phi),camH=lerp(92+slow*110,30,R.phi),hy=lerp(.40-slow*.12,.5,R.phi),fx=-sin(ph),fz=cos(ph),rx=cos(ph),rz=sin(ph);
 const heroX=roadX(R.z)+R.u,heroY=roadY(R.z)+R.h,ty=roadY(R.z)+R.h*.4,ax=lerp(roadX(R.z)*.5+roadX(R.z+260)*.5+R.u*.84,heroX,R.phi),cam=[ax-fx*D,ty+camH,R.z-fz*D],pt=lerp(.16+slow*.2,0,R.phi),cp=cos(pt),sp=sin(pt);
 const view=(x,y,z)=>{x-=cam[0];y-=cam[1];z-=cam[2];const X=x*rx+z*rz,Z=x*fx+z*fz;return[X,y*cp+Z*sp,Z*cp-y*sp]},N=14,proj=v=>[w/2+v[0]*F/v[2],h*hy-v[1]*F/v[2]];
 if(!rp||rp.w!==w||rp.h!==h){rp=new PX(w,h);rc=mkCanvas(w,h)}rp.d.fill(0);
 const head=(roadX(R.z+500)-roadX(R.z))*.5;drawSky(g,w,h,c.theme,{x:R.z*.12*R.phi+head*(1-R.phi)+R.t*.2,moonX:lerp(.5-head*.0004,.68,R.phi),moonY:lerp(.24,.3,R.phi),hz:hy});
 const quad=(P,col)=>{let v=P.map(p=>view(...p)),o=[];for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length],A1=a[2]>=N,B1=b[2]>=N;if(A1)o.push(a);if(A1!==B1){const t=(N-a[2])/(b[2]-a[2]);o.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t),N])}}if(o.length>2)rp.poly(o.map(proj),col)};
 const S=44,far=34,z0=floor((R.z-(R.phi>.02?w*.75*R.phi+90:90))/S),n=R.phi>.4?ceil(w*1.6/S)+8:far,fog=u32(c.fog),sprites=[];
 let oi=0;const flush=()=>{if(!sprites.length)return};
 const list=[];for(let k=n;k>=0;k--){const i=z0+k,a=i*S,b=a+S;if(a<-900||a>c.len+1400)continue;const xa=roadX(a),xb=roadX(b),ya=roadY(a),yb=roadY(b),f=clamp((a-R.z-500)/900,0,.86)*(1-R.phi),W=160,sideC=mix32(u32(c.side),fog,f);
  for(const s of[1])quad([[xa+s*W,ya,a],[xb+s*W,yb,b],[xb+s*(W-20),yb-70,b],[xa+s*(W-20),ya-70,a]],s>0&&R.phi>.3?mix32(u32(c.c0[i&1]),sideC,.5):sideC);
  // the great wave stands over the road and curls
  if(c.wave&&R.phi<.6){const cr=[[W+30,-60],[W+150,60],[W+190,190],[W+120,300],[W+10,340],[W-70,300]],bw=sin(a*.004+R.t*.03)*16;for(let m=0;m<5;m++){const p=cr[m],q=cr[m+1],K=[['#178a90','#1fa79b'],['#1fa79b','#46b3ae'],['#46b3ae','#8fe0cc'],['#8fe0cc','#c8f4e4'],['#fffdf4','#fff0d8']][m];quad([[xa+p[0]+bw,ya+p[1],a],[xa+q[0]+bw,ya+q[1],a],[xb+q[0]+bw,yb+q[1],b],[xb+p[0]+bw,yb+p[1],b]],mix32(u32(K[(i+(m&1))&1]),fog,f))}}
  for(let j=0;j<4;j++){const u0=-W+j*80,u1=u0+80;let col=u32(c.c0[(i+j)&1]);if(hash(i,j)>.93)col=u32(c.c1[1]);quad([[xa+u0,ya,a],[xa+u1,ya,a],[xb+u1,yb,b],[xb+u0,yb,b]],mix32(col,fog,f))}
  for(const s of[-1,1])quad([[xa+s*W,ya+1,a],[xa+s*(W-9),ya+1,a],[xb+s*(W-9),yb+1,b],[xb+s*W,yb+1,b]],mix32(u32(i&1?c.edge:c.c1[0]),fog,f));
  // walls belong to the solid world, so they are rasterised in depth order here
  for(const o of R.objs){if(o.z<a||o.z>=b||(R.phi<.4&&o.z<R.z-24&&o.k!=='arch'))continue;if(o.k==='wall'){const x=roadX(o.z),y=roadY(o.z),H=120,k0=u32(c.wall||(c.boss?'#0a0618':'#2b2068')),e=u32(c.wallE||(c.boss?'#ff5a8c':'#ffb870'));for(const[u0,u1]of[[-W,o.g-o.w/2],[o.g+o.w/2,W]])if(u1-u0>4){const g=(a0,a1,h0,h1,q)=>quad([[x+a0,y+h0,o.z],[x+a1,y+h0,o.z],[x+a1,y+h1,o.z],[x+a0,y+h1,o.z]],q);g(u0,u1,0,H,e);g(u0+4,u1-4,0,H-5,k0);for(let q=u0+12;q<u1-14;q+=26)g(q,q+8,16+hash(floor(q),o.z|0)*60,28+hash(floor(q),o.z|0)*60,mix32(k0,e,.45))}}
   if(o.k==='low'){const x=roadX(o.z),y=roadY(o.z);quad([[x-W,y,o.z],[x+W,y,o.z],[x+W,y+24,o.z],[x-W,y+24,o.z]],u32('#fff2d0'));quad([[x-W,y+6,o.z],[x+W,y+6,o.z],[x+W,y+10,o.z],[x-W,y+10,o.z]],u32('#f2314f'));quad([[x-W,y+24,o.z],[x+W,y+24,o.z],[x+W,y+24,o.z+12],[x-W,y+24,o.z+12]],u32('#cda878'))}
   if(o.k==='arch'&&R.phi<.6){const x=roadX(o.z),y=roadY(o.z),q=mix32(u32(c.edge),fog,f);let p=null;for(let m=0;m<=14;m++){const an=m/14*PI,A1=[x+cos(an)*198,y+sin(an)*210],B1=[x+cos(an)*182,y+sin(an)*192];if(p)quad([[...p[0],o.z],[...A1,o.z],[...B1,o.z],[...p[1],o.z]],m&1?q:mix32(u32(c.c1[1]),fog,f));p=[A1,B1]}}
   if(o.k==='boost'){const x=roadX(o.z)+o.u,y=roadY(o.z)+2;for(let m=0;m<3;m++)quad([[x-34,y,o.z+m*20-20],[x,y,o.z+m*20-4],[x+34,y,o.z+m*20-20],[x,y,o.z+m*20+8]],m===((G.T>>2)%3)?u32('#ffffff'):u32('#3fd6ff'))}}
  if(R.path&&!R.out||R.draw){} }
 rc.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rp.d.buffer),w,h),0,0);g.drawImage(rc,0,0);
 const pr=(x,y,z)=>{const v=view(x,y,z);return v[2]<N?null:[...proj(v),F/v[2]]};
 const line=R.draw||R.path;if(line)for(let i=0;i<line.length-1;i++){const a=line[i],b=line[i+1];for(let k=0;k<4;k++){const z=lerp(a[0],b[0],k/4),u=lerp(a[1],b[1],k/4);if(z<R.z)continue;const p=pr(roadX(z)+u,roadY(z)+3,z);if(p){const s=max(1,round(p[2]*7));g.fillStyle=k&1?'#8ff6ff':'#fff';g.fillRect(round(p[0]-s/2),round(p[1]-s/2),s,max(1,s>>1))}}}
 for(let i=R.objs.length-1;i>=0;i--){const o=R.objs[i];if(o.got||o.z>R.z+1500||o.z<R.z-(R.phi>.2?w:60)||!['ring','moth','sheep'].includes(o.k))continue;const p=pr(roadX(o.z)+o.u,roadY(o.z)+o.h,o.z);if(!p)continue;const im=o.k==='ring'?A.ring[(G.T>>2)&7]:o.k==='moth'?skin('moth')[(G.T>>4)&3]:skin('sheep')[(G.T>>4)&1],s=p[2]*(o.k==='ring'?1.5:1.5);g.drawImage(im,round(p[0]-im.width*s/2),round(p[1]-im.height*s/2),round(im.width*s),round(im.height*s))}
 if(c.boss&&R.phi<.7){const z=R.z+R.bz,p=pr(roadX(z)+R.bu,roadY(z)+80+sin(R.t*.06)*12,z);if(p){const s=p[2]*1.5,im=drawInk(G.T,{hot:R.c.len-R.z<1500});g.drawImage(im,round(p[0]-105*s),round(p[1]-84*s),round(210*s),round(168*s));g.save();g.translate(p[0],p[1]);g.scale(s,s);inkFace(g,0,0,R.c.len-R.z<1500,0,30);g.restore()}}
 if(R.em&&!R.em.had&&!R.em.got&&R.em.lost<90||R.em&&!R.em.had&&!R.em.got&&!R.em.lost){const e=R.em,p=pr(roadX(e.z)+e.u,roadY(e.z)+e.h,e.z);if(p){const s=p[2]*1.9,q=round(150*s);g.globalCompositeOperation='lighter';g.drawImage(A.glow.big,round(p[0]-q/2),round(p[1]-q/2),q,q);g.globalCompositeOperation='source-over';const im=A.em[e.i];g.drawImage(im,round(p[0]-17*s),round(p[1]-16*s),round(34*s),round(32*s));if((G.T>>3)%3===0){g.fillStyle='#fff';g.fillRect(round(p[0]+8*s),round(p[1]-14*s),max(2,round(4*s)),max(1,round(s)))}}}
 // him
 const p=pr(heroX,heroY,R.z);if(p){const sh=pr(heroX,roadY(R.z)+1,R.z);g.fillStyle='rgba(8,6,30,.45)';if(sh)g.fillRect(round(sh[0]-14*sh[2]),round(sh[1]-2),round(28*sh[2]),max(2,round(4*sh[2]))),g.fillRect(round(sh[0]-10*sh[2]),round(sh[1]-4),round(20*sh[2]),max(2,round(8*sh[2])));
  const s=p[2],f=floor(R.z*.034)&7,air=R.h>0,side=R.phi>.5,im=air?HH().ball[(G.T>>1)&7]:side?(R.v>8.5?HH().dash[(G.T>>1)&3]:HH().run[f]):R.path||R.boostT?(R.lean<-.35?HH().backL:R.lean>.35?HH().backR:HH().back)[(G.T>>1)&7]:(R.lean<-.35?HH().backL:R.lean>.35?HH().backR:HH().back)[f];
  if(R.path||R.boostT||G.super){g.globalCompositeOperation='lighter';const q=round(110*s);g.drawImage(G.super?A.glow.gold:A.glow.cyan,round(p[0]-q/2),round(p[1]-18*s-q/2),q,q);g.globalCompositeOperation='source-over'}
  if(!(R.hurt&&R.hurt&4))g.drawImage(im,round(p[0]-(side?31:30)*s),round(p[1]-52*s),round(60*s),round(60*s));
  if(R.burst&&--R.burst.t>0){g.fillStyle='#fff';for(let i=0;i<10;i++){const a=i*.63,r=(13-R.burst.t)*7;g.fillRect(p[0]+cos(a)*r,p[1]-20*s+sin(a)*r,4,4)}}}
 if((R.boostT>0||R.path)&&R.phi<.3){g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<16;i++){const a=hash(i,G.T>>1)*TAU,r=w*(.3+hash(i+40,G.T>>1)*.4);g.save();g.translate(w/2,h*hy);g.rotate(a);g.fillRect(r,0,20+hash(i,9)*24,1);g.restore()}}}
function drawRoadPad(g,w,h){const m=roadPad(w,h);g.lineWidth=2;for(const s of[-1,1]){g.strokeStyle='rgba(223,232,255,.8)';g.beginPath();for(let i=0;i<=20;i++){const q=m.to(R.z+i*62-160,s*160);g.lineTo(q[0]+jit(i,s),q[1])}g.stroke()}
 g.strokeStyle='rgba(223,232,255,.13)';g.lineWidth=1;for(let i=0;i<16;i++){const z=ceil(R.z/88)*88+i*88-176,a=m.to(z,-160),b=m.to(z,160);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
 for(const o of R.objs){if(o.got||o.z<R.z-120||o.z>R.z+1250)continue;const q=m.to(o.z,o.u);if(o.k==='ring'){g.strokeStyle='#ffd45c';g.lineWidth=2;g.beginPath();g.arc(q[0],q[1],5,0,TAU);g.stroke()}
  else if(o.k==='wall'){g.strokeStyle='#ff7aa8';g.lineWidth=7;g.lineCap='round';for(const[a,b]of[[-156,o.g-o.w/2],[o.g+o.w/2,156]])if(b-a>8){g.beginPath();g.moveTo(...m.to(o.z,a));g.lineTo(...m.to(o.z,b));g.stroke()}}
  else if(o.k==='low'){g.strokeStyle='#fff2d0';g.lineWidth=2;g.setLineDash([8,6]);g.beginPath();g.moveTo(...m.to(o.z,-156));g.lineTo(...m.to(o.z,156));g.stroke();g.setLineDash([])}
  else if(o.k==='moth'||o.k==='sheep')doodle(g,o.k,q[0],q[1],.8);else if(o.k==='boost'){g.strokeStyle='#8ff6ff';g.lineWidth=3;g.beginPath();for(let k=0;k<3;k++){g.moveTo(q[0]-14,q[1]+k*8);g.lineTo(q[0],q[1]-8+k*8);g.lineTo(q[0]+14,q[1]+k*8)}g.stroke()}}
 if(R.em&&!R.em.had&&!R.em.got&&!R.em.lost){const e=R.em,q=m.to(e.z,e.u);g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.arc(q[0],q[1],24+sin(G.T*.12)*4,0,TAU);g.fill();gem(g,e.i,q[0],q[1],1,1);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=4;g.beginPath();g.arc(q[0],q[1],24,0,TAU);g.stroke();g.strokeStyle='#fff';g.beginPath();g.arc(q[0],q[1],24,-PI/2,-PI/2+e.c*TAU);g.stroke()}
 const me=m.to(R.z,R.u);doodle(g,'hero',me[0],me[1],1,G.super?'#ffd45c':undefined)}
