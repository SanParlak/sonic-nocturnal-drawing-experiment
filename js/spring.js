'use strict';
// ---------- SPRING PANELS: up out of the flat world, down into it again ----------
// Every road is a lane in the sky. A panel throws him up to it, and when the lane runs out he drops back.
const DROP=330;
function liftOff(x,go){const a=G.hero;keepNo();G.sk.run=null;a.lane=null;a.loop=null;a.hurt=0;G.busy=true;Pad.pen=null;G.chance=G.teach=0;G.lift={k:'up',t:0,x,y:a.y,x0:a.x,v:clamp(abs(a.speed),5,9),go};a.dir=1;a.rolling=true;Snd.sfx('spin')}
const keepNo=()=>{Scr.fade=0};
function springRoad(t){const a=G.hero,W=G.W,far=a.x>t.to+240,x1=far?a.x:t.to;t.at=a.x>t.x+34?a.x:t.x;t.wt=G.wt;
 // where the drop begins: high over the landing, already falling
 const land=()=>{const up=R.hi&&R.took>=R.goal,X=up?t.hi[0]:x1,f=up?t.hi[1]:W.floorAt(x1);a.place(X-120,f-DROP);a.ground=false;a.rolling=true;a.dir=1;G.busy=true;G.lift={k:'down',t:0,x:X,y:f,up}};
 liftOff(t.at,()=>startRoad(t.cfg,()=>{land();G.mode='play';snapCam();moveCam(0);G.flash=max(G.flash,.28)},{from2D:1,land,sky:1,hi:t.hi}))}
function liftTick(){const l=G.lift,a=G.hero,x=a.x,y=a.y;l.t++;a.ground=false;a.rolling=true;
 if(l.k==='up'){const c=9;if(l.t<=c){a.x=lerp(l.x0,l.x,smooth(l.t/c));a.y=l.y+(l.t>4?6:0)}
  else{const n=l.t-c;if(n===1){Snd.sfx('spring');Snd.sfx('boost');G.shake=8;spark(l.x,l.y,22,['#ffd45c','#fff','#8ff6ff'],4,{vy:-2})}a.x=l.x+n*l.v*.6;a.y=l.y-n*18+n*n*.16;G.trail.push([a.x,a.y-18,14,'fast']);if(n%3===0)spark(a.x,a.y,2,['#fff','#bff4ff'],1.2,{vy:2});if(n>=30){G.lift=null;G.busy=false;a.vy=-6;a.speed=9;l.go();Scr.fade=.5;a.ox=x;a.oy=y;return}}}
 else{const N=30,k=l.t/N;a.x=l.x-120*(1-k);a.y=l.y-DROP*(1-k*(.55+.45*k));G.trail.push([a.x,a.y-18,14,'fast']);
  if(l.t>=N){G.lift=null;a.place(l.x,l.y-(l.up?3:0));a.ground=!l.up;a.rolling=false;a.dir=1;a.speed=9;G.busy=false;G.safe=[l.x,l.y];G.shake=9;Snd.sfx('boom');spark(l.x,l.y-2,20,['#fff','#ffe9b8','#cdbdf5'],3.4,{vy:-1.4});return}}
 a.ox=x;a.oy=y;a.angle=0}
// the panel itself: a striped plate on a coil, with arrows climbing out of it
function drawSprings(g,cx,cy,w){const T=G.T;for(const t of G.W.trig){if(t.k!=='road')continue;const X=t.at??t.x,x=round(X-cx);if(x<-80||x>w+80)continue;const f=G.W.floorAt(X);if(f>VOID/2)continue;const y=round(f-cy),c=ROADS[t.cfg].c1[0],d=t.wt?G.wt-t.wt:-1,on=!t.used,up=on?9+round(sin(T*.12)):d>=0&&d<9?4:d>=9&&d<40?34-round((d-9)*.6):15;
 if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.drawImage(A.glow.gold,x-70,y-86,140,140);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  for(let i=0;i<4;i++){const q=(T*.9+i*34)%136,Y=y-24-round(q),s=1-q/136;g.globalAlpha=min(1,s*1.8);for(const[o,k]of[[2,'#1b1433'],[0,'#fff6dc']]){g.fillStyle=k;for(let j=0;j<9;j++)g.fillRect(x-j*2-1,Y+j+o,3+(j?0:1),4),g.fillRect(x+j*2-1,Y+j+o,3,4)}g.globalAlpha=1}}
 g.fillStyle='#1b1433';g.fillRect(x-31,y-6,62,8);g.fillStyle='#5a6488';g.fillRect(x-29,y-5,58,5);g.fillStyle='#aab4d4';g.fillRect(x-29,y-5,58,1);
 for(let i=0;i<up;i+=4)for(const s of[-13,13]){const z=(i>>2)&1?3:-3;g.fillStyle='#1b1433';g.fillRect(x+s-8,y-8-i,16,3);g.fillStyle='#e6ecff';g.fillRect(x+s-6+z,y-8-i,9,2)}
 const p=y-8-up;g.fillStyle='#1b1433';g.fillRect(x-34,p-7,68,10);g.fillStyle='#e8304a';g.fillRect(x-32,p-5,64,6);g.fillStyle='#ffd45c';for(let i=0;i<5;i++)g.fillRect(x-28+i*13,p-5,6,6);g.fillStyle='#fff6dc';g.fillRect(x-32,p-5,64,1);g.fillStyle=c;g.fillRect(x-34,p-4,3,4);g.fillRect(x+31,p-4,3,4)}}
// ---------- the lane end of it ----------
function skyRoad(put,m){const c=R.c,out=!c.boss||!!R.opt.land;R.edge=out?c.len+130:0;let z=R.z,h=R.h,v=R.v,vh=R.vh;for(let i=0;i<46;i++){v=toward(v,10.5,.12);z+=v;vh-=.42;h+=vh;if(i>12&&i%6===0&&h>10)put('ring',z,0,h+22)}
 R.z0=660;R.gap.push({z:-4000,L:4000+R.z0,sky:1});if(out){R.gap.push({z:R.edge,L:9000,sky:1});R.scn=R.scn.filter(s=>s.isle||s.tower||s.far||s.z<R.edge-10)}R.scn=R.scn.filter(s=>s.isle||s.tower||s.far||s.z>R.z0)}
const skyHole=z=>R.edge!==undefined&&(z<R.z0||R.edge>0&&z>R.edge);
function skyDrop(){R.out=1;R.fall=1;R.air=1;if(R.c.boss){G.flash=1;G.shake=16;Snd.sfx('boom');say('CAUGHT IT','GOOD NIGHT, INKUBUS')}R.vh=max(4.4,min(R.vh,6));R.v=max(R.v,8);R.path=null;R.hurt=0;Snd.sfx('release');if(R.opt.land){const md=G.mode;R.opt.land();G.mode='play';const k=viewK();G.cam.w=Scr.w/k;G.cam.h=Scr.h/k;snapCam();moveCam(0);R.m1=view2D();G.mode=md;R.sx=R.sx%720}}
function skyFall(){R.fall++;R.vh-=.42;R.h+=R.vh;R.oz=R.z;R.z+=R.v;R.u*=.97;R.lean*=.9;R.phi=R.m1?R.c.causeway?smooth((R.fall-19)/10):smooth((R.fall-7)/21):0;if(R.fall===18)Snd.sfx('boost');if(R.fall>30){R.on=false;keepFrame();R.end();Scr.fade=.5}}
