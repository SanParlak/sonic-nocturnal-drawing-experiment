'use strict';
// ---------- INK IS FOUND, NOT GIVEN. It never comes back by itself: it is in jars, in the thieves who stole it, and above all up high ----------
// one full jar is this many steps of line. A big bottle fills a second jar on top of the first
const TANK=12,INKMAX=200;
// A boss tests how you draw, not how much you saved: in a fight the ink never runs out.
// Inkubus is the exception. It is made of ink, and what you draw with has to be caught from it
const freeInk=()=>!!G.super||!!G.boss&&!G.boss.gone&&!G.boss.tight;
function noInk(){Snd.sfx('deny');if(G.mode!=='play')return;const h=heroC();pop(h[0],h[1]-52,'NO INK','#ff7aa8',16);if(G.dryAt===undefined||G.wt-G.dryAt>600||G.wt<G.dryAt){G.dryAt=G.wt;say('NO INK',G.boss?'CATCH WHAT IT SQUIRTS':'FIND A JAR')}}
const addInk=n=>{G.ink=min(max(100,G.ink),G.ink+n)},atLeast=n=>{G.ink=max(G.ink,n)};
function drop(x,y,n,o={}){const e={k:'jar',x,y,hx:x,hy:y,ox:x,oy:y,t:hash(round(x),7)*200|0,n,sm:n<60,...o};G.W.ents.push(e);return e}
// a level, made worth walking through: half the rings, ink where a line is the only way, and somebody who wants it back
function stockInk(W,id){if(W.arena||W.fly||id==='blank'||id==='dawn'||id==='gate')return;
 let k=0;W.rings=W.rings.filter(r=>r.tr||r.st||k++%2===0);W.total=W.rings.length;
 const ok=x=>W.floorAt(x)<VOID/2,jars=()=>W.ents.filter(e=>e.k==='jar'),free=(x,y,r)=>!jars().some(e=>abs(e.x-x)<r&&abs(e.y-y)<260);W.wells=[];
 const well=(x,n,r=240)=>{for(const d of[0,-40,-80,40])if(ok(x+d)&&ok(x+d-14)&&ok(x+d+14)){const X=x+d,y=W.floorAt(X)-22;if(!free(X,y,r))return;const e={k:'jar',x:X,y,hx:X,hy:y,ox:X,oy:y,t:0,n,sm:n<60,well:1};W.ents.push(e);W.wells.push(e);return}};
 // in front of every gap too wide to jump, every sea, every door that wants a word, every clock and wheel
 for(let x=120;x<W.w-60;x+=8)if(ok(x)&&!ok(x+8)){let e=x+8;while(e<W.w&&!ok(e))e+=8;if(e-x>300)well(x-130,clamp(round((e-x)/9),40,100));x=e}
 for(const s of W.surfaces)if(s.water&&s.x1-s.x0>260)well(s.x0-90,clamp(round((s.x1-s.x0)/10),50,100));
 for(const d of W.solids)if(d.kind==='seal')well(d.x-210,55);
 for(const q of[...(W.clocks||[]),...(W.wheels||[])])well(q.x-130,50,420);
 // the thieves. Never at the very start, never over a hole, never beside a lamp
 if(W.real)return;const nib=(x,y)=>W.ents.push({k:'nib',x,y,hx:x,hy:y,ox:x,oy:y,t:hash(round(x),3)*200|0,m:0,mt:0});
 if(W.tower){nib(620,-1180);nib(420,-2560);return}
 for(let x=1700,i=0;x<W.w-800;x+=1050+hash(i,91)*520,i++){let X=x,n=0;const clear=q=>[-150,-70,0,70,150].every(d=>ok(q+d)&&abs(W.floorAt(q+d)-W.floorAt(q))<110)&&!W.lamps.some(l=>abs(l.x-q)<280)&&!W.solids.some(s=>abs(s.x-q)<300)&&!W.ents.some(e=>e.k==='pillow'&&abs(e.x-q)<150);while(n++<9&&!clear(X))X+=90;if(clear(X))nib(X,W.floorAt(X)-(W.swim?120:150))}
 W.surfaces.filter(s=>s.cloud&&s.x1-s.x0===216).sort((a,b)=>a.x0-b.x0).forEach((s,i)=>{if(i%3===1)nib((s.x0+s.x1)/2+50,s.at(s.x0+108)-150)})}
// every tick: wells fill up slowly for whoever has run dry, and nobody is ever left with nothing
function tickInk(a){const W=G.W;if(G.mode!=='play'||G.busy||W.fly||G.super)return;
 for(const e of W.wells||[])if(e.dead){if(G.ink>=max(40,e.n)){e.back=0;continue}if((e.back=(e.back||0)+1)>420){e.back=0;e.dead=false;e.x=e.ox=e.hx;e.y=e.oy=e.hy;e.mag=0;e.t=0;if(!W.ents.includes(e))W.ents.push(e);spark(e.x,e.y,10,INKC,2)}}
 if(G.boss&&!G.boss.gone){if(freeInk())G.ink=max(G.ink,100);return}
 if(G.ink>=14||G.sk.run||!a.ground){if(G.ink>=14)G.dry=0;return}
 if((G.dry=(G.dry||0)+1)>300){G.dry=0;if(W.ents.some(e=>e.k==='jar'&&!e.dead&&hypot(e.x-a.x,e.y-a.y)<300))return;const x=a.x+a.dir*70,f=groundUnder(x,a.y-30),y=groundUnder(a.x,a.y-30),X=abs(f-y)<60?x:a.x;drop(X,a.y-260,45,{fall:min(f,y)-22});Snd.sfx('star',2)}}
function tickJar(e,dx,dy,d){if(e.fall!==undefined&&!e.mag){e.vy=min(5,(e.vy||0)+.12);e.y=min(e.fall,e.y+e.vy)}if(e.pop){e.y+=e.pop;e.x+=(e.px||0);e.pop+=.25;if(e.pop>2.6){e.pop=0;e.mag=1}}if(e.mag){e.x+=dx*.16;e.y+=dy*.16}
 if(d<30&&!e.pop){e.dead=true;const n=e.n||100;addInk(n);G.score+=200;Snd.sfx(e.sm?'star':'magic',6);pop(e.x,e.y-14,e.sm?'+INK':'INK','#8ff6ff');spark(e.x,e.y,e.sm?10:18,INKC,3)}}
// the thing worth climbing for
function takeBottle(e){e.dead=true;G.ink=min(INKMAX,max(G.ink,0)+100);G.flash=.6;G.shake=max(G.shake,5);Snd.sfx('secret');Snd.sfx('magic');G.wave={x:e.x,y:e.y+18,r:6};spark(e.x,e.y,44,['#5fe6ff','#fff','#3f6cf5','#ffd45c'],5,{g:.02});pop(e.x,e.y-34,G.ink>100?'DOUBLE INK':'BIG INK','#8ff6ff',20);G.score+=1500}
// falling has a price, and with nothing left to pay it is back to the lamp
function fellOut(W,a){Snd.sfx('slow');G.sk.run=null;if(G.rings<1&&!G.super){G.sk.drop=false;a.place(G.safe[0]-10,G.safe[1]-80);a.hurt=120;return wake()}const n=min(G.rings,max(10,ceil(G.rings/2)));if(!G.super)G.rings-=n;a.place(G.safe[0]-10,G.safe[1]-300);a.hurt=80;say(W.real?'BACK ON YOUR FEET':'THE DREAM LOOPS',G.super?'':'IT KEPT '+n+' RINGS');spark(a.x,a.y,20,INKC,3);atLeast(45);snapCam()}
// ---------- NIBS: pens that drank somebody's ink. They hang in the air, take aim, and come down point first ----------
FOES.nib=1;
function nibArt(){if(A.nib)return A.nib;DOOD.nib=[[[15,0],[2,-7],[-9,-6],[-9,6],[2,7],[15,0],[1,0]],[[-9,-4],[-16,-11]],[[-9,4],[-16,11]]];
 const mk=(hot,w)=>pixelate(56,44,g=>{g.translate(26,22);const B=hot?'#ffd0c0':'#fff2c8',M=hot?'#ff7a5c':'#f0b040',D=hot?'#a8203c':'#9a5a1c';
  for(const s of[-1,1])P(g,s<0?'#8fa4ff':'#6a7ae8',g=>{g.moveTo(-6,s*4);g.quadraticCurveTo(-12,s*(12+w*6),-22,s*(8+w*9));g.quadraticCurveTo(-17,s*6,-10,s*2)});
  P(g,'#0c0a2c',g=>g.roundRect(-17,-7,11,14,3));P(g,'#3f6cf5',g=>g.roundRect(-16,-5.6,9,11.2,2));P(g,'#7ff0ff',g=>g.rect(-15,-4.6,2,8));
  P(g,'#2a1420',g=>{g.moveTo(24,0);g.quadraticCurveTo(10,-3,4,-10.5);g.lineTo(-8,-9);g.lineTo(-8,9);g.lineTo(4,10.5);g.quadraticCurveTo(10,3,24,0)});
  P(g,M,g=>{g.moveTo(21,0);g.quadraticCurveTo(9,-2,3,-8.6);g.lineTo(-7,-7.4);g.lineTo(-7,7.4);g.lineTo(3,8.6);g.quadraticCurveTo(9,2,21,0)});
  P(g,B,g=>{g.moveTo(19,-.6);g.quadraticCurveTo(8,-2.4,2.6,-7.4);g.lineTo(-6,-6.2);g.lineTo(-6,-2)});P(g,D,g=>{g.moveTo(-7,7.4);g.lineTo(3,8.6);g.lineTo(5,6);g.lineTo(-7,4.6)});
  P(g,'#2a1420',g=>g.rect(2,-.7,17,1.4));E(g,'#2a1420',0,0,3.4);E(g,hot?'#fff':'#ffffff',0,0,2.2);E(g,hot?'#ff2a4a':'#1c1640',.8,0,1.2)});
 return A.nib=[[mk(0,0),mk(0,1)],[mk(1,0),mk(1,1)]]}
function nibTick(e,a,h,d,run){const W=G.W,K=W.swim?.62:1,t=++e.mt;if(e.m===0){e.x=e.hx+sin(e.t*.025)*34;e.y=e.hy+sin(e.t*.05)*9;const q=h[0]>e.x?.5:PI-.5;e.an=e.an===undefined?q:e.an+atan2(sin(q-e.an),cos(q-e.an))*.08;if(t>46&&d<350&&d>70&&!G.busy&&!run&&a.hurt<=0){e.m=1;e.mt=0;Snd.sfx('scratch')}return}
 if(e.m===1){if(t<26){const L=min(34,d/(7.4*K))*.85,X=h[0]+a.speed*L,Y=h[1]+(a.ground?0:clamp(a.vy,-3,5)*L*.4),q=atan2(Y-e.y,X-e.x);e.an+=atan2(sin(q-e.an),cos(q-e.an))*.34}e.x-=cos(e.an)*.5;e.y-=sin(e.an)*.5;if(t>=36){e.m=2;e.mt=0;Snd.sfx('boost')}return}
 if(e.m===2){for(let i=0;i<2;i++){e.x+=cos(e.an)*3.7*K;e.y+=sin(e.an)*3.7*K;const y0=e.y-8,f=groundUnder(e.x,y0);if(f!==y0&&e.y>f-5){e.y=f-5;e.m=3;e.mt=0;Snd.sfx('hit');G.shake=max(G.shake,2);spark(e.x,e.y,9,['#3f6cf5','#8ff6ff','#fff'],2.6,{vy:-1.4});return}}if(G.wt%2)spark(e.x-cos(e.an)*16,e.y-sin(e.an)*16,1,['#3f6cf5','#7ff0ff'],.5);if(t>58)e.m=4,e.mt=0;return}
 // stuck in the floor, point first. Now it is his turn
 if(e.m===3){if(t>70){e.m=4;e.mt=0}return}
 const q=atan2(e.hy-e.y,e.hx-e.x);e.an+=atan2(sin(q-e.an),cos(q-e.an))*.1;e.x+=(e.hx-e.x)*.045;e.y+=(e.hy-e.y)*.045;if(hypot(e.hx-e.x,e.hy-e.y)<14){e.m=0;e.mt=0}}
function nibDraw(g,e,x,y){const T=G.T,hot=e.m===1||e.m===2,im=nibArt()[e.m===1&&T&4||e.m===2?1:0][e.m===3?0:(T>>(hot?1:2))&1],j=e.m===1?sin(T*1.9)*1.6:e.m===3?sin(T*.9)*max(0,1-e.mt/20)*.16:0;
 if(e.m===1){const l=min(420,90+e.mt*16);for(let i=26;i<l;i+=9){g.fillStyle=(i/9+(T>>1))%3<1?'rgba(255,255,255,.8)':'rgba(255,90,110,.75)';g.fillRect(round(x+cos(e.an)*i)-1,round(y+sin(e.an)*i)-1,3,3)}}
 g.globalCompositeOperation='lighter';g.drawImage(A.glow[hot?'pink':'cyan'],x-32,y-32,64,64);g.globalCompositeOperation='source-over';g.save();g.translate(round(x+(e.m===1?j:0)),round(y));g.rotate(round((e.an||0)/(PI/12))*PI/12+(e.m===3?j:0));if(cos(e.an||0)<0)g.scale(1,-1);g.drawImage(im,-26,-22);g.restore()}
// ---------- the big bottle ----------
function bottleArt(){return A.bigInk=A.bigInk||[0,1,2,3].map(k=>pixelate(60,76,g=>{g.translate(30,72);P(g,'#0c0a2c',g=>g.roundRect(-23,-50,46,50,11));P(g,'#d8f6ff',g=>g.roundRect(-21,-48,42,46,9));P(g,'#2a48d8',g=>{g.moveTo(-18,-34+sin(k*PI/2)*1.6);g.quadraticCurveTo(-6,-38+k%2*3,4,-34);g.quadraticCurveTo(12,-31-k%2*3,18,-34-sin(k*PI/2)*1.6);g.lineTo(18,-12);g.quadraticCurveTo(18,-5,11,-5);g.lineTo(-11,-5);g.quadraticCurveTo(-18,-5,-18,-12)});P(g,'#5f9cff',g=>g.roundRect(-15,-29,8,20,4));P(g,'#8ff6ff',g=>g.roundRect(-13,-27,3,12,1.5));
  P(g,'#0c0a2c',g=>g.rect(-12,-60,24,13));P(g,'#ffd45c',g=>g.rect(-10,-58,20,9));P(g,'#fff6c0',g=>g.rect(-10,-58,20,2.5));P(g,'#0c0a2c',g=>g.roundRect(-14,-71,28,13,3));P(g,'#d8925a',g=>g.roundRect(-12,-69,24,9,2));P(g,'#f4c08c',g=>g.rect(-11,-68,22,2.5));
  P(g,'#fff6dc',g=>g.roundRect(-9,-28,18,14,2));P(g,'#e0a53a',g=>{for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i&1?2.2:5.4;g.lineTo(cos(a)*r,-21+sin(a)*r)}});P(g,'#ffffff',g=>g.rect(-18,-44,3,12))}))}
function bottleDraw(g,x,y){const T=G.T,Y=y+round(sin(T*.05)*4);g.globalCompositeOperation='lighter';g.drawImage(A.glow.big,x-84,Y-84,168,168);g.drawImage(A.glow.cyan,x-50,Y-50,100,100);g.globalCompositeOperation='source-over';g.drawImage(bottleArt()[(T>>3)&3],x-30,Y-40);for(let i=0;i<4;i++){const a=i*PI/2+T*.03,r=44+sin(T*.07+i)*4;g.fillStyle=i&1?'#fff':'#8ff6ff';g.fillRect(round(x+cos(a)*r)-1,round(Y+sin(a)*r*.8)-1,3,3)}}
// ---------- gold: what his line is made of while he is Super ----------
const GOLD='#ffd23c',inkCol=c=>G.super?GOLD:c;
function goldLine(g,p,w=6){if(p.length<2)return;const path=()=>{g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)g.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);g.lineTo(...p[p.length-1])},al=g.globalAlpha;g.save();g.lineCap=g.lineJoin='round';g.globalCompositeOperation='lighter';
 for(const[z,c]of[[w*6,'rgba(255,150,20,.10)'],[w*3.6,'rgba(255,180,40,.20)'],[w*2,'rgba(255,214,80,.38)']]){path();g.strokeStyle=c;g.lineWidth=z*(1+.08*sin(G.T*.25));g.stroke()}g.globalCompositeOperation='source-over';path();g.strokeStyle='#ffb31e';g.lineWidth=w+2;g.stroke();path();g.strokeStyle='#ffe272';g.lineWidth=w;g.stroke();path();g.strokeStyle='#fffbe0';g.lineWidth=w*.36;g.stroke();
 // it catches the light as it goes
 for(let i=(G.T>>1)%9;i<p.length;i+=9){const q=p[i],s=3+2.5*abs(sin(G.T*.2+i));g.fillStyle='#fff';g.globalAlpha=al*.9;g.beginPath();for(let k=0;k<8;k++){const a=k*PI/4,r=k&1?s*.35:s*1.5;g.lineTo(q[0]+cos(a)*r+jit(i,3)*3,q[1]+sin(a)*r+jit(i,4)*3)}g.fill()}g.restore()}
const penLine=(g,p,c,w=5)=>G.super?goldLine(g,p,w+1):inkLine(g,p,c,w);

// ---------- THE GAUGE: in the corner of the picture, and over his head whenever it matters ----------
function inkHud(){const el=$('ink'),on=['play','road'].includes(G.mode)&&!G.tally&&!G.dead&&G.chap!=='dawn';el.hidden=!on;if(!on)return;
 const free=freeInk(),c=free?'free':G.ink<9?'none':G.ink<30?'low':'',n=free?100:min(100,G.ink),m=free?0:clamp(G.ink-100,0,100),t=free?'FREE':G.ink<9?'NO INK':G.ink<30?'LOW INK':G.ink>100?'DOUBLE':'';
 if(el.className!==c)el.className=c;$('inkn').style.width=n+'%';$('inkm').style.width=m+'%';if($('inkt').textContent!==t)$('inkt').textContent=t}
function inkOver(g,cx,cy){if(G.mode!=='play'||freeInk()||G.busy||G.tally||G.hideHero)return;const low=G.ink<30,pen=Pad.pen&&Pad.pen.moved;if(!low&&!pen)return;const h=heroC(),w=46,x=round(h[0]-cx-w/2),y=round(h[1]-cy-42),k=min(1,G.ink/100);
 g.fillStyle='#0c0a2c';g.fillRect(x-2,y-2,w+4,9);g.fillStyle=low&&G.T%30<15?'#6a2048':'#2a3a78';g.fillRect(x,y,w,5);g.fillStyle=low?'#ff7aa8':'#5fe6ff';g.fillRect(x,y,round(w*k),5);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(x,y,round(w*k),1)}
