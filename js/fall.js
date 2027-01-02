'use strict';
// ---------- NOT READY: he can reach the Moon without the seven, but he cannot hurt it. This is how he keeps ending up in that bed ----------
const ready=()=>Rec.d.em.length>=7;
// the fight he cannot win: a few honest hits, and then the big one
function bareTick(B,a,h,run,swept){const t=B.t;if(t===1)B.tries=0;
 if(t%240===50)B.throwRocks(4);if(t%240===150)B.aim();
 if(run&&swept(B.x,B.y,LR*.72)){G.sk.run=null;const q=atan2(h[1]-B.y,h[0]-B.x);a.speed=cos(q)*11;a.vy=sin(q)*11;G.shake=12;G.freeze=5;Snd.sfx('deny');Snd.sfx('boom');spark(h[0],h[1],18,['#fff','#8ff6ff','#c8b8e8'],6,{g:0});say(['IT DID NOT EVEN FEEL THAT','NOT A SCRATCH','NOTHING WORKS'][min(2,B.tries)],'');if(++B.tries>=3)B.end0=t+80}
 if(t>1080||t>300&&G.rings<=0)B.end0=B.end0||t+30;
 if(B.end0&&t>=B.end0){B.end0=0;B.doom()}}
// the blast, with nothing around him to take it. Whatever emeralds he has are thrown wide, but the dream keeps them for him
function bareBlast(B,a,h){a.speed=-6;a.vy=3;B.gems=EMR.map((n,i)=>i).filter(i=>Rec.d.em.includes(EMR[i])).map((i,k,l)=>{const q=k/l.length*TAU-.6;return{i,x:h[0],y:h[1],vx:cos(q)*9,vy:sin(q)*9}});B.got=0;B.go('plunge')}
function plungeTick(B,a,h){const t=B.t;for(const g of B.gems){g.x+=g.vx;g.y+=g.vy}a.speed*=.985;a.vy=min(13,a.vy+.16);a.y+=max(0,t-26)*.5;if(t%2===0)spark(h[0],h[1],1,['#fff','#5fe6ff','#8a7cc0'],1.6);if(t===80)setTimeout(()=>{if(G.boss===B){Rec.d.falls=(Rec.d.falls||0)+1;dreamTo('plunge')}},0)}

// down through every place he climbed, in the order he left them
const PLUNGE=[['luna',0],['storm',70],['tide',150],['deep',215],['ink',290],['lull',365]];
SCENE.plunge={d:470,tick(t){if(t===170)say('NOT AGAIN','');if(t===300){say('HOW MANY TIMES','HAVE I DONE THIS?');$('say').className='on two'}},song:[2,null],fx:{2:'slow',80:'thunder',152:'wind',218:'splash',292:'scratch',366:'wind'},draw(g,w,h){const t=CIN.t,T=G.T,hx=w*.5+sin(t*.03)*16,hy=h*lerp(.28,.5,cSpan(0,60));
 PLUNGE.forEach(([th,t0],i)=>{const a=i?cSpan(t0-16,t0+14):1,nx=PLUNGE[i+1];if(a<=0||nx&&t>nx[1]+16)return;const ly=lerp(260,-120,clamp((t-t0)/90,0,1));cSky(g,w,h,th,300,{a,ly:th==='luna'?300:ly,sy:-t*9})});
 const on=(a,b)=>min(cSpan(a-10,a+14),1-cSpan(b-14,b+10));
 // what each place leaves in the air
 const st=on(70,150);if(st>0){g.globalAlpha=st;if(t>78&&t<92||t>122&&t<130)cBolt(g,w*(t<100?.82:.16),0,h,t>>2);for(let i=0;i<70;i++){g.fillStyle='rgba(200,230,255,.6)';g.fillRect(round(hash(i,1)*w),round(((hash(i,2)*h-t*13)%h+h)%h),1,12)}g.globalAlpha=1}
 if(st>0){g.globalAlpha=st;CIN.st=t*.25;cStalk(g,w*.84,-10,h+10);g.globalAlpha=1}
 const se=on(215,290);if(se>0){g.globalAlpha=se;g.fillStyle='rgba(20,90,130,.3)';g.fillRect(0,0,w,h);flurry(g,w,h,46,t,(g,i,x,y,s)=>bubble(g,x+sin(t*.05+i)*6,((y-t*6*s)%(h+120)+h+120)%(h+120)-40,1.5+s*2.2));g.globalAlpha=1}
 const ik=on(290,372);if(ik>0){g.globalAlpha=ik;flurry(g,w,h,44,t,(g,i,x,y,s)=>scrap(g,x,((y-t*8*s)%(h+120)+h+120)%(h+120)-50,i,t,s));g.globalAlpha=1}
 // the Moon gets small, and never looks away
 const r=lerp(120,15,cSpan(0,330)**.6),mx=w*lerp(.62,.72,cSpan(0,300)),my=h*lerp(.2,.13,cSpan(0,200));cGlow(g,'big',mx,my,r*2);g.drawImage(A.lunaS[0],round(mx-r),round(my-r),round(r*2),round(r*2));const e=moonEye(1,(hx-mx)/w,.8,A.eyeCol.lull),k=r/LR*2.1;g.drawImage(e,round(mx-e.width*k/2),round(my-e.height*k/2),round(e.width*k),round(e.height*k));
 // wind
 for(let i=0;i<26;i++){const x=hash(i,11)*w,v=14+hash(i,12)*16,y=((hash(i,13)*h-t*v)%(h+60)+h+60)%(h+60)-60;g.fillStyle=`rgba(255,255,255,${.12+hash(i,14)*.3})`;g.fillRect(round(x),round(y),1,round(v*1.5))}
 // he is not the first one to fall this way
 const gh=cSpan(150,210)*(1-cSpan(400,440));if(gh>0)for(let i=0;i<5;i++){const s=.55+hash(i,21)*.5,x=w*[.14,.86,.28,.7,.06][i]+sin(t*.04+i*2)*12,y=h*([.3,.62,.82,.9,.68][i])+sin(t*.03+i*3)*20;g.globalAlpha=gh*(.2+.12*s);cHero(g,'fall',x,y,{s,r:t*.02*(i&1?-1:1)+i*1.3,f:9,d:i&1?-1:1})}g.globalAlpha=1;
 // out cold
 for(let i=1;i<7;i++){g.globalAlpha=.16*(1-i/7);cHero(g,'hurt',hx+sin((t-i*3)*.03)*3,hy-i*15,{s:1.7,r:-t*.035+i*.05,f:99})}g.globalAlpha=1;cHero(g,'hurt',hx,hy,{s:1.7,r:-t*.035,f:99});
 const fd=cSpan(446,470);if(fd>0){g.fillStyle=`rgba(5,5,28,${fd})`;g.fillRect(0,0,w,h)}},
 end(){landing()}};
// the bed of the first hill, the same one the game opens on. He arrives in it from above
function landing(){toTitle();G.chap='lull';save();Snd.play(null);for(const i of['title','by','cont','lvls'])$(i).hidden=true;$('say').className='';sayT=0;$('hint').textContent='';G.pose='hurt';G.fallen={t:0,y:G.hero.y,x:G.hero.x};G.eye=1;G.hero.y=G.hero.oy=G.fallen.y-900}
function fallenTick(){const F=G.fallen,a=G.hero,t=++F.t;a.ground=true;a.speed=0;a.vy=0;a.x=F.x;a.oy=a.y;a.ox=a.x;a.dir=1;
 if(t===6)Snd.sfx('slow');
 if(t<44){a.y=F.y-620*(1-(t/44)**1.4);a.oy=a.y-12;spark(a.x+(Math.random()-.5)*16,a.y-30,1,['#fff','#5fe6ff'],1,{vy:-2,g:0})}
 else if(t===44){a.y=a.oy=F.y;G.shake=30;G.flash=.9;G.freeze=6;Snd.sfx('boom');Snd.sfx('thunder');Snd.sfx('hurt');for(const s of[-1,1])spark(a.x+s*16,F.y-3,30,['#fff','#cdbdf5','#8d7bd0','#3fc0a0'],6,{vx:s*3,vy:-2.4});G.wave={x:a.x,y:a.y,r:6}}
 else if(t<66){a.y=F.y-sin((t-44)/22*PI)*34}
 else{a.y=F.y;if(t===66){G.pose='sleep';G.shake=7;Snd.sfx('pop');spark(a.x,F.y-3,12,['#cdbdf5','#8d7bd0'],2.4,{vy:-1})}}
 if(t===120)Snd.sfx('slow'); // the eye shuts. Nobody saw anything
 if(t===150){$('gt').className='over';$('gt').textContent='TRY AGAIN';$('gt').hidden=false;Snd.sfx('bell')}
 if(t===185){const n=Rec.d.em.length;say('COLLECT ALL THE EMERALDS',(n?(n===6?'ONE':7-n)+' LEFT. ':'')+'THEN FACE HIM');$('say').className='on two';sayT=250}
 if(t===215)Snd.play('title');if(t>=450)fallenEnd()}
function fallenEnd(){if(!G.fallen)return;G.fallen=null;G.hero.y=G.hero.oy=G.W.floorAt(G.hero.x);G.pose='sleep';$('gt').hidden=true;$('gt').className='';$('say').className='';sayT=0;Snd.play('title');for(const i of['title','by','cont','lvls'])$(i).hidden=false;$('hint').textContent=WAKEHINT}
// the seven slots on the paper: what he already has stays his
function fallenPad(g,w,h){const t=G.fallen.t;if(t<185)return;g.globalAlpha=min(1,(t-185)/24);const s=min(1.5,w/330),e=34*s;for(let i=0;i<7;i++){const on=Rec.d.em.includes(EMR[i]);gem(g,i,w/2+(i-3)*e,h*.4+(on?sin(G.T*.06+i)*3:0),s,on)}g.globalAlpha=1}
// the paper shows how far down it is: seven places he climbed through, going the wrong way
function plungePad(g,w,h){const t=CIN.t,T=G.T,k=clamp(t/450,0,1),y0=h*.14,y1=h*.86,x=w*.5,y=lerp(y0,y1,k*k*.4+k*.6);g.lineCap=g.lineJoin='round';g.strokeStyle='rgba(200,214,255,.35)';g.lineWidth=2;g.setLineDash([3,9]);g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.stroke();g.setLineDash([]);
 g.strokeStyle='#fff6dc';g.lineWidth=2.6;g.beginPath();for(let i=0;i<=24;i++){const a=i/24*TAU;g.lineTo(x+cos(a)*17+jit(i),y0-10+sin(a)*17+jit(i,1))}g.stroke();g.beginPath();g.ellipse(x,y0-10,9,5,0,0,TAU);g.stroke();
 g.strokeStyle='#eaf0ff';g.beginPath();for(let X=x-90;X<=x+90;X+=10)g.lineTo(X,y1+10+jit(X)+abs(X-x)*.04);g.stroke();
 g.strokeStyle='rgba(95,230,255,.7)';for(const d of[-16,0,16]){g.beginPath();g.moveTo(x+d,y-34);g.lineTo(x+d+jit(d),y-58-k*26);g.stroke()}g.save();g.translate(x,y);g.rotate(PI+sin(T*.1)*.3);doodle(g,'hero',0,0,1.1,'#5fe6ff');g.restore()}
