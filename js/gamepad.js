'use strict';
// ---------- CONTROLLER: stick to move, click the stick (or touch the touchpad) to draw ----------
const Gp={on:0,b:[],pen:null,rf:0,tp:null,hid:null,msg:'',rep:0};
const gpBtn=i=>Gp.b[i]===1,gpHeld=i=>Gp.b[i]>0;
const gpDead=(x,y)=>{const l=hypot(x,y);if(l<.18)return[0,0];const k=min(1,(l-.18)/.74)/l;return[x*k,y*k]};
// where a new line begins: on him, or on the start of whatever must be traced
function gpHome(){if(G.mode==='road')return roadPad(Pad.w,Pad.h).to(GW.on?GW.z:R.z,GW.on?GW.u:R.u);if(G.mode==='play'){const hm=G.boss&&G.boss.home&&G.boss.home(),q=G.boss&&G.boss.sheet?w2p(...G.boss.sheet.g[0]):hm?w2p(...hm):G.tr?w2p(...G.tr.p[0]):w2p(...heroC());return[clamp(q[0],8,Pad.w-8),clamp(q[1],8,Pad.h-8)]}return[Pad.w/2,Pad.h*.36]}
const gpCanDraw=()=>['play','road','title','sign'].includes(G.mode)&&!(G.mode==='play'&&G.busy);
function gpStart(src){if(Pad.pen||!gpCanDraw())return;const q=gpHome();Gp.pen={src,x:q[0],y:q[1],rest:0,lift:0};if(!gpHeld(6))penDown('gp',...q);else Gp.pen.lift=1;Snd.sfx('scratch')}
function gpEnd(cancel){if(!Gp.pen)return;Gp.pen=null;G.hover=0;if(Pad.pen&&Pad.pen.id==='gp'){if(cancel){Pad.pen=null;R.draw=GW.draw=null;word('')}else{Pad.pen.t=Pad.pen.moved?Pad.pen.t:-1e4;penUp()}}}
function gpFlick(x,y){if(!gpCanDraw()||Pad.pen||G.mode==='title'||G.mode==='sign')return;if(G.mode==='road'){if(y<-.6)roadTap();return}if(G.ink<9&&!G.super&&!G.over){Snd.sfx('deny');return}const h=heroC(),l=hypot(x,y);if(!G.super&&!G.over)G.ink-=9;const pts=Array.from({length:14},(_,i)=>[h[0]+x/l*i*8.4,h[1]+y/l*i*8.4]);Pad.ghosts.push({p:pts.map(q=>w2p(...q)),c:'#5fe6ff',t:0,gold:G.super});G.sk.cast(pts)}
function gpMenu(d,ok,back){const B=[...$('menu').querySelectorAll('button')].filter(b=>!b.hidden);if(!B.length)return;let i=B.indexOf(document.activeElement);if(d||i<0){i=(max(i,d?i:0)+d+B.length)%B.length;B[i].focus()}if(ok)B[i].click();else if(back)togglePause(false)}
function gpPoll(dt){let list=[];try{list=navigator.getGamepads?[...navigator.getGamepads()]:[]}catch(e){}const p=list.find(q=>q&&q.connected&&q.buttons.length>=10&&(q.mapping==='standard'||/sony|dual|wireless|054c/i.test(q.id)))||list.find(q=>q&&q.connected&&q.buttons.length>=10);
 if(!p){if(Gp.on){Gp.on=0;gpEnd(1);Gp.b=[];G.stick=[0,0];document.body.classList.remove('gp');if(['play','road'].includes(G.mode)&&!paused)togglePause(true)}return}
 if(!Gp.on){Gp.on=1;document.body.classList.add('gp');Gp.sony=/sony|dual|054c|wireless controller/i.test(p.id);say('CONTROLLER READY','');gpInfo()}
 for(let i=0;i<18;i++){const d=p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5);Gp.b[i]=d?(Gp.b[i]||0)+1:0}
 if(Gp.b.some(v=>v===1))Snd.init();
 let L=gpDead(p.axes[0]||0,p.axes[1]||0);const Rr=gpDead(p.axes[2]||0,p.axes[3]||0),dx=(gpHeld(15)?1:0)-(gpHeld(14)?1:0),dy=(gpHeld(13)?1:0)-(gpHeld(12)?1:0);if(dx||dy)L=[dx,dy];
 const nx=abs(L[0])>.6?sign(L[0]):0,ny=abs(L[1])>.6?sign(L[1]):0,st=nx||ny?nx+ny*3:0;let step1=0;if(st&&(st!==Gp.st||(Gp.rep+=dt)>.34)){step1=1;Gp.rep=st===Gp.st?.2:0}Gp.st=st;
 if(gpBtn(9)&&['play','road'].includes(G.mode)){gpEnd(1);togglePause();if(paused)gpMenu(0);return}
 if(paused){gpMenu(step1?(ny||nx):0,gpBtn(0),gpBtn(1));return}
 if(G.fading)return;
 const click=i=>{const e=$(i);if(!e.hidden)e.click()};
 if(G.mode==='select'){if(step1)pickLevel(SEL.i+(nx||ny));if(gpBtn(0))playLevel();if(gpBtn(1))click('back');if(gpBtn(4)||gpBtn(3))setPart(1);if(gpBtn(5))setPart(2);return}
 if(G.mode==='cine'){if(gpBtn(0)||gpBtn(9))cineSkip();return}
 if(G.mode==='album'||G.mode==='reveal'||G.mode==='gallery'){if(gpBtn(0)){if(!$('end').hidden)click('end');else if(G.mode==='gallery'&&G.gal.t>50)galleryNext()}if(gpBtn(3))click('more');return}
 if(G.fallen){if(gpBtn(0)||gpBtn(9))G.fallen.t>190&&fallenEnd();return}if(G.mode==='title'&&!Gp.pen){if(gpBtn(9)||gpBtn(8)||gpBtn(3)){click('lvls');return}if(gpBtn(1)){click('cont');return}}
 gpTouch(p);
 const P1=Gp.pen;
 if(P1&&P1.src!=='tp'){const s=P1.src==='r'?Rr:L,l=hypot(...s);
  if(gpBtn(1)){gpEnd(1);return}if(gpBtn(P1.src==='r'?11:10)||gpBtn(17)||gpBtn(0)){gpEnd();return}
  const sp=(P1.src==='t'?1.35:1)*min(Pad.w,640)*(G.boss&&G.boss.sheet?.95:1.25);P1.x=clamp(P1.x+s[0]*sp*dt,4,Pad.w-4);P1.y=clamp(P1.y+s[1]*sp*dt,4,Pad.h-4);
  // L2 lifts the pen, so a line can begin somewhere else
  if(gpHeld(6)&&!(Pad.pen&&Pad.pen.moved)){P1.lift=1;Pad.pen=null}else if(P1.lift&&!gpHeld(6)){P1.lift=0;penDown('gp',P1.x,P1.y)}
  if(Pad.pen)Pad.pen.plat=!!(gpHeld(5)||gpHeld(4));
  G.hover=P1.lift||!Pad.pen||!Pad.pen.moved?1:0;if(!P1.lift)penMove(P1.x,P1.y);
  if(!P1.lift&&Pad.pen&&Pad.pen.moved&&l<.05){if((P1.rest+=dt)>.2)gpEnd()}else P1.rest=0;
  if(P1.src==='l'){G.stick=[0,0];return}}
 G.stick=[L[0],abs(L[1])<.25?0:L[1]];
 if(!Gp.pen){if(gpBtn(10)||gpBtn(17)&&!Gp.live){gpStart('l');G.stick=[0,0];return}if(gpBtn(11)){gpStart('r');Gp.rf=1}
  const f=hypot(...Rr);if(!Gp.pen&&f>.86&&!Gp.rf&&!gpHeld(11)){Gp.rf=1;gpFlick(...Rr)}else if(f<.3)Gp.rf=0}
 if(gpBtn(0)){if(G.mode==='play'&&!G.busy)G.sk.tap();else if(G.mode==='road')roadTap();else if(G.mode==='title')wakeUp(.4)}
 if(gpBtn(3))goSuper();if(gpBtn(1)&&G.mode==='play'&&!G.busy)gpFlick(0,1);if(gpBtn(2)&&G.mode==='play'&&!G.busy)gpFlick(G.hero.dir,-.62)}
// ---------- the touchpad is the paper ----------
function gpTouch(p){let t=null;const e=p.touchEvents||p.touches;if(e&&e.length){const q=e[0].position||[e[0].x,e[0].y];if(q&&isFinite(q[0]))t=[(q[0]+1)/2,(q[1]+1)/2]}if(e)Gp.live=Gp.live||e.length>0;if(Gp.hid)t=Gp.raw;
 if(t&&!Gp.tp){if(gpCanDraw()&&!Gp.pen&&!Pad.pen){const x=t[0]*Pad.w,y=t[1]*Pad.h,h=gpHome(),near=hypot(x-h[0],y-h[1])<120;Gp.off=near?[h[0]-x,h[1]-y]:[0,0];Gp.pen={src:'tp'};penDown('gp',x+Gp.off[0],y+Gp.off[1])}Gp.tp=t}
 else if(t){Gp.tp=t;if(Gp.pen&&Gp.pen.src==='tp')penMove(clamp(t[0]*Pad.w+Gp.off[0],2,Pad.w-2),clamp(t[1]*Pad.h+Gp.off[1],2,Pad.h-2))}
 else if(Gp.tp){Gp.tp=null;if(Gp.pen&&Gp.pen.src==='tp'){Gp.pen=null;penUp()}}}
// PlayStation pads only show their touchpad through WebHID. Offsets: DualSense 32/33, DualShock 4 34/36 (after the report id).
function padTouch(id,d,pid){const ds4=pid===0x05c4||pid===0x09cc,o=ds4?(id===1?34:id===0x11?36:-1):(id===1?32:id===0x31?33:-1);if(o<0||d.byteLength<o+4||d.byteLength<40)return undefined;const c=d.getUint8(o);if(c&128)return null;const b=d.getUint8(o+2);return[min(1,(d.getUint8(o+1)|(b&15)<<8)/1919),min(1,(b>>4|d.getUint8(o+3)<<4)/(ds4?942:1079))]}
async function hidOpen(d){if(!d.opened)await d.open();d.addEventListener('inputreport',e=>{const t=padTouch(e.reportId,e.data,d.productId);if(t!==undefined){Gp.raw=t;Gp.live=1}});const ds4=[0x05c4,0x09cc].includes(d.productId);await d.receiveFeatureReport(ds4?2:5).catch(()=>{});Gp.hid=d;Gp.msg='Touchpad connected. Draw on it like paper.';gpInfo()}
const HIDF=[0x0ce6,0x0df2,0x05c4,0x09cc].map(productId=>({vendorId:0x054c,productId}));
const hidOk=()=>{if(!navigator.hid)return false;const f=document.permissionsPolicy||document.featurePolicy;return !f||!f.allowsFeature||f.allowsFeature('hid')};
async function hidAsk(){try{const l=await navigator.hid.requestDevice({filters:HIDF});if(l[0])await hidOpen(l[0])}catch(e){Gp.msg='The touchpad could not be reached here. Click the stick to draw.';gpInfo()}}
async function hidBoot(){if(!hidOk())return;try{navigator.hid.addEventListener('disconnect',e=>{if(e.device===Gp.hid){Gp.hid=null;Gp.raw=null;gpInfo()}});const l=(await navigator.hid.getDevices()).filter(d=>HIDF.some(f=>f.productId===d.productId));if(l[0])await hidOpen(l[0])}catch(e){}}
function gpInfo(){$('gpt').hidden=!(Gp.on&&Gp.sony&&hidOk()&&!Gp.hid);const L=[['Left stick','move'],[Gp.sony?'Cross':'A','jump'],['Click a stick','draw with it, let go to finish'],['Flick right stick','jump, bounce, strike'],[Gp.sony?'R1 while drawing':'RB while drawing','lay a platform'],['L2 while drawing','move the pen first'],[Gp.sony?'Triangle':'Y','Super']];const e=$('gpi');e.innerHTML='';if(Gp.on)for(const[a,b]of L){const d=document.createElement('div'),k=document.createElement('b');k.textContent=a;d.append(k,' '+b);e.append(d)}if(Gp.on&&Gp.msg){const d=document.createElement('div');d.textContent=Gp.msg;e.append(d)}}
const gpText=s=>!Gp.on?s:({'STICK TO RUN. TAP THE PAPER TO JUMP':'STICK TO RUN. '+(Gp.sony?'CROSS':'A')+' TO JUMP','TAP, TAP, TAP TO SWIM':(Gp.sony?'CROSS':'A')+' AGAIN AND AGAIN TO SWIM','DRAW A LINE. HE RIDES IT':'CLICK THE STICK. DRAW AN ARC','HOLD STILL TILL IT TURNS YELLOW, THEN DRAW A PLATFORM':'HOLD '+(Gp.sony?'R1':'RB')+' WHILE YOU DRAW FOR A PLATFORM'}[s]||s);
