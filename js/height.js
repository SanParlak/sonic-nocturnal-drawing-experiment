'use strict';
// ---------- HOW HIGH DID YOU GET: the whole result of an act is one number, and the camera goes up there to read it ----------
// ten pixels to the metre. Each layer of sleep has a height and a grade; the sea is shallower and the stalk starts taller
const LAYER=[['D','DROWSY'],['C','RESTLESS'],['B','DREAMER'],['A','LUCID'],['S','NOCTURNAL']],LAYC={S:'#ffe27a',A:'#8ff6ff',B:'#8dffcf',C:'#ff9ac0',D:'#c3ceff'};
const layersOf=(id=G.chap)=>({deep:[0,50,100,160,230],bean:[0,200,384,470,570]}[id]||[0,60,130,220,320]);
const layerAt=(m,id)=>{const L=layersOf(id);let i=0;while(i<4&&m>=L[i+1])i++;return i};
const PW=96,metres=m=>m.toFixed(1)+' M';
// the sky has no ceiling, but ink does not grow back by itself up there. To go higher, land, strike or catch something
const thinAir=()=>{const m=(G.gap||0)/10,a=G.chap==='bean'?420:G.chap==='deep'?60:110;return clamp(1-(m-a)/50,0,1)};
function measure(W,a){if(W.arena||W.real||G.mode!=='play'||G.busy||G.super)return;const m=max(0,round(G.gap)/10),i=floor(a.x/PW),l=Rec.lv(G.chap);G.prof[i]=max(G.prof[i]||0,m);if(m<=G.mh)return;const was=G.mh;G.mh=m;G.mhx=a.x;
 if(l.hi&&was<=l.hi&&m>l.hi){say('ABOVE YOUR BEST','');Snd.sfx('star',6);return}const k=layerAt(m);if(k>2&&layerAt(was)<k){say(LAYER[k][1],layersOf()[k]+' M UP');Snd.sfx('star',k)}}
// two ladders of foes that climb on from the clouds, each rung further from the last
function skyLadders(W){W.top=-9000;if(W.swim)return;const put=(k,x,y,o={})=>W.ents.push({k,x,y,hx:x,hy:y,ox:x,oy:y,t:hash(round(x),round(y))*200|0,sky:1,...o});
 const go=(x,y,n)=>{for(let k=0;k<n;k++){const X=x+(k&1?1:-1)*(22+k*7);if(k%5===4)put('jar',x,y-46);put('ray',X,y,{r:8+k});for(let i=0;i<2;i++)W.rings.push({x:lerp(X,x,.5)+(i?12:-12),y:y-52});y-=92+k*9}};
 if(W.tower){const d=W.ents.find(e=>e.k==='door');if(d)go(d.x-150,d.y-330,9);return}
 const c=W.surfaces.filter(s=>s.cloud&&s.x1-s.x0>190).sort((p,q)=>p.x0-q.x0);if(c.length<3)return;for(const u of[.28,.8]){const s=c[round((c.length-1)*u)],x=(s.x0+s.x1)/2;go(x,s.at(x)-230,14)}W.total=W.rings.length}
// ---------- the climb ----------
function heightTally(title,go){const a=G.hero,l=Rec.lv(G.chap),W=G.W,m=round(G.mh*10)/10,old=l.hi||0,k=layerAt(m),f=W.floorAt(a.x),F=f>VOID/2?G.lastF||W.start[1]:f;l.won=1;if(m>old)l.hi=m;l.rank=LAYER[layerAt(max(m,old))][0];Rec.save();
 G.tally={climb:1,t:0,title,go,show:0,stamp:0,m,old,k,F,L:layersOf(),n:0,lay:0,up:clamp(70+m*.95,90,330),pre:F-a.y>700?80:0,cy:G.cam.y,cur:0,v:0};Snd.sfx('magic')}
function climbShow(q){const a=G.hero;q.show=1;q.t0=G.T;q.c0=G.cam.y;q.x0=G.cam.x;G.pose='gaze';if(!G.W.fly)a.speed=0;for(const i of['hud','boss','res'])$(i).hidden=true;$('card').className=$('say').className='';$('gt').textContent=q.title;$('gt').hidden=false;$('hint').textContent=''}
function climbUi(q){if(q.out)return;const t=G.T-q.t0-44-q.pre,h=G.cam.h,top=q.F-q.m*10+h*.04,low=q.pre?q.F-h*.3:q.c0,was=q.cy;
 if(q.fall){const n=G.T-q.fall,D=clamp(46+abs(q.c0-top)*.022,50,110),e=clamp(n/D,0,1);q.cy=lerp(q.f0,q.c0,e*e*(1.6-.6*e));if(n>=D){q.out=1;q.cy=q.c0;G.shake=9;Snd.sfx('boom');hideScore();$('hud').hidden=false;G.pose=null;const go=q.go;G.tally=null;go();return}}
 else if(t<0){q.cy=q.pre&&t>-q.pre?lerp(q.c0,low,smooth((t+q.pre)/q.pre)):q.c0}
 else{if(!q.hid){q.hid=1;$('gt').hidden=true;Snd.sfx('wind')}const u=clamp(t/q.up,0,1),e=1-(1-u**1.35)**2.1;q.cur=q.m*e;q.cy=lerp(low,top,e);
  const d=floor(q.cur/10);if(d>q.n){q.n=d;Snd.sfx('ring',d)}const k=layerAt(q.cur);if(k>q.lay){q.lay=k;q.layT=G.T;Snd.sfx('star',k+1)}
  if(u>=1&&!q.stamp){q.stamp=G.T;q.cur=q.m;G.shake=12;Snd.sfx('boom');Snd.sfx(q.m>q.old?'emerald':'bell');if(q.m>q.old&&q.old)G.flash=.35}
  if(q.stamp&&G.T-q.stamp>300)climbTap(q)}
 q.v=q.cy-was}
function climbTap(q){if(q.fall||q.out)return;const t=G.T-q.t0;if(!q.stamp){if(t>20){q.t0=G.T-44-q.pre-ceil(q.up);climbUi(q)}return}if(G.T-q.stamp<20)return;q.fall=G.T;q.f0=q.cy;G.pose='gaze';Snd.sfx('wind');Snd.sfx('release')}
const dashes=(g,y,w,c,a,b,o=0)=>{g.fillStyle=c;for(let x=-o;x<w;x+=a+b)g.fillRect(round(x),round(y),a,1)};
function drawClimb(g,w,h,q){const c=G.cam,cy=round(c.y-h/2),T=G.T,Y=m=>q.F-m*10-cy,t=T-q.t0,on=smooth(clamp(t/20,0,1)),big=(s,col,z,x,y,al=0)=>{const im=pixText(s,col,20);g.imageSmoothingEnabled=false;g.drawImage(im,round(x-im.width*z*al),round(y-im.height*z/2),round(im.width*z),round(im.height*z));return im.width*z};
 // thin cloud and dust at fixed heights, so empty sky still goes by; fast, it smears
 const st=clamp(abs(q.v)*1.5,0,70);for(let i=floor(cy/34)-3;i<(cy+h)/34+3;i++){const x=hash(i,31)*w,y=i*34+hash(i,32)*30-cy,s=hash(i,33);if(y<Y(6)){if(s>.72&&st<30){g.fillStyle=`rgba(214,210,255,${.1+s*.1})`;const W1=50+hash(i,34)*90,X=(x+T*.12*s)%(w+W1)-W1/2;g.fillRect(round(X),round(y),round(W1),3);g.fillRect(round(X+W1*.2),round(y-4),round(W1*.5),4);g.fillRect(round(X-W1*.15),round(y+3),round(W1*.8),2)}g.fillStyle=s>.5?'rgba(255,255,255,.75)':'rgba(255,226,122,.7)';g.fillRect(round(x*1.7%w),round(y-st/2),1+(s>.8),2+round(st))}}
 if(!on)return;
 // the ruler
 g.globalAlpha=on;g.fillStyle='rgba(8,8,44,.55)';g.fillRect(0,0,30,h);for(let m=max(0,floor((q.F-cy-h)/50)*5);Y(m)>-12;m+=5){const y=round(Y(m));if(y>h+12)continue;g.fillStyle=m%10?'#8a9cf0':'#fff6dc';g.fillRect(0,y,m%10?5:10,1);if(m%20===0&&m){const n=pixText(String(m),'#c3ceff',10);g.drawImage(n,11,y-(n.height>>1))}}
 // the layers of sleep
 q.L.forEach((m,i)=>{const y=Y(m);if(!i||y<-30||y>h+30)return;const r=LAYER[i],ok=q.cur>=m;dashes(g,y,w,ok?LAYC[r[0]]:'rgba(195,206,255,.6)',9,6);const n=pixText(r[1]+'  '+m+' M',ok?LAYC[r[0]]:'#c3ceff',10);g.drawImage(n,w-n.width-8,round(y)-n.height-1)});
 if(q.old){const y=Y(q.old);if(y>-10&&y<h+10){dashes(g,y,w,'#ff9ac0',4,4,T*.3%8);g.drawImage(pixText('YOUR BEST  '+metres(q.old),'#ff9ac0',10),36,round(y)+2)}}
 const X=round(w*.5),live=t>44+q.pre&&!q.fall,y=Y(q.cur);
 if(live||q.fall){const pk=Y(q.m),done=q.stamp;g.fillStyle='#ffd45c';
  if(!done){g.fillRect(0,round(y),w,2);const z=q.layT&&T-q.layT<16?1.5+(1-(T-q.layT)/16)*.5:1.5;big(floor(q.cur)+' M','#ffe27a',z,w*.5,y-20,.5)}
  else if(pk>-120&&pk<h+80){const u=T-q.stamp,S=LAYER[q.k],im=A.H.up[(T>>3)&1],nb=q.m>q.old;g.fillRect(0,round(pk),w,3);g.globalCompositeOperation='lighter';g.drawImage(A.glow.gold,X-150,round(pk)-80,160,160);g.globalCompositeOperation='source-over';g.drawImage(im,X-70-31,round(pk)-52+18);
   big(metres(q.m),'#ffe27a',1.6+max(0,1-u/8),X-34,pk-24,0);
   const next=q.L[q.k+1],gap=q.old-q.m,line=nb?(q.old?'NEW BEST  +'+metres(q.m-q.old):'YOUR FIRST MARK'):gap>0?metres(gap)+' UNDER YOUR BEST':'LEVEL WITH YOUR BEST';if(u>16)g.drawImage(pixText(line,nb?'#8dffcf':'#ff9ac0',10),X-34,round(pk)+9);if(u>34&&next)g.drawImage(pixText(metres(next-q.m)+' TO '+LAYER[q.k+1][1],'#c3ceff',10),X-34,round(pk)+23);
   if(u>8){const s=1+max(0,1-(u-8)/9)*2.4,G1=pixText(S[0],LAYC[S[0]],20),Z=3*s,gy=pk+66,gx=X-90;g.drawImage(G1,round(gx-G1.width*Z/2),round(gy-G1.height*Z/2),round(G1.width*Z),round(G1.height*Z));g.drawImage(pixText(S[1],'#fff6dc',20),X-34,round(gy-10))}}}
 g.globalAlpha=1;if(t<44){const im=pixText('HOW HIGH DID YOU GET?','#ffe27a',10);g.drawImage(im,round(w/2-im.width/2),round(h*.86))}}
// on the sketchpad: the whole act as one chalk line, drawn in as far up as the camera has climbed
function climbPad(g,w,h,q){const x0=46,x1=w-16,y0=h-34,y1=54,wide=w>h*1.1,top=max(q.L[2]+20,q.m*1.12,q.old*1.08),n=ceil(G.W.w/PW),X=i=>lerp(x0,x1,i/n),Y=m=>lerp(y0,y1,m/top),T=G.T;g.fillStyle='rgba(12,20,58,.95)';g.fillRect(0,0,w,h);g.font="18px 'Jersey 10'";g.textBaseline='middle';g.lineCap=g.lineJoin='round';
 g.strokeStyle='#dfe8ff';g.lineWidth=2;g.beginPath();g.moveTo(x0,y1-14);g.lineTo(x0,y0);g.lineTo(x1,y0);g.stroke();
 q.L.forEach((m,i)=>{if(!i||m>top)return;const c=LAYC[LAYER[i][0]];g.globalAlpha=q.cur>=m||q.stamp?.9:.35;g.strokeStyle=c;g.lineWidth=1.5;g.setLineDash([3,8]);g.beginPath();g.moveTo(x0,Y(m));g.lineTo(x1,Y(m));g.stroke();g.setLineDash([]);g.fillStyle=c;g.textAlign='right';g.fillText(String(m),x0-7,Y(m));g.textAlign='left';g.fillText(LAYER[i][0],x0+7,Y(m)-11)});g.globalAlpha=1;
 if(q.old){g.strokeStyle=g.fillStyle='#ff9ac0';g.lineWidth=2;g.setLineDash([7,6]);g.beginPath();g.moveTo(x0,Y(q.old));g.lineTo(x1,Y(q.old));g.stroke();g.setLineDash([]);g.textAlign='right';g.fillText('BEST '+metres(q.old),x1,Y(q.old)-11)}
 g.save();g.beginPath();g.rect(0,Y(q.stamp?top:q.cur)-5,w,h);g.clip();g.beginPath();let on=0;for(let i=0;i<=n;i++){const m=G.prof[i];if(m===undefined)continue;const p=[X(i+.5),Y(m)+jit(i,5)];on?g.lineTo(...p):g.moveTo(...p);on=1}g.strokeStyle='rgba(95,230,255,.25)';g.lineWidth=8;g.stroke();g.strokeStyle='#5fe6ff';g.lineWidth=3;g.stroke();g.restore();
 // the emerald, if it is still up there
 const e=G.W.gem;if(q.stamp&&e&&!Rec.lv(G.chap).gem){const f=G.W.floorAt(e.x),m=((f>VOID/2?G.W.start[1]:f)-e.y)/10;if(m<top)gem(g,e.i,X(e.x/PW),Y(m),.62+sin(T*.1)*.05,false)}
 if(q.stamp){const x=X(G.mhx/PW),y=Y(q.m);g.fillStyle='#ffd45c';g.beginPath();g.arc(x,y,6+sin(T*.15)*1.5,0,TAU);g.fill();g.textAlign=x>w*.6?'right':'left';g.fillText(metres(q.m),x+(x>w*.6?-12:12),y-4)}
 g.textAlign='start';g.textBaseline='alphabetic'}
