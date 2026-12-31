'use strict';
// ---------- RIO DE JANEIRO: noon, loud, green, and all of it uphill ----------
MATOF.rio='city';SKYBASE.rio='#5fc0e8';
Object.assign(TRAIL,{
 // a paper kite and its tail
 kite:[[0,0],[.16,.04],[.3,-.16],[.36,-.5],[.5,-1],[.64,-.52],[.5,-.14],[.36,-.52],[.52,-.56],[.7,-.5],[.62,-.16],[.7,.06],[.8,-.1],[.88,.06],[1,0]],
 // a flower, one petal at a time
 bloom:tsin(60,t=>{const a=t*TAU,k=sin(min(1,t*8)*PI/2)*sin(min(1,(1-t)*8)*PI/2),r=(.5+.5*cos(a*4))*k;return[lerp(0,1,smooth(t))*(1-k)+k*(.5+sin(a+PI*1.25)*r*.42),-.5*k-cos(a+PI*1.25)*r*.5]}),
 // the bird that is on every postcard
 bird:[[0,0],[.14,-.3],[.3,-.62],[.42,-.5],[.48,-.16],[.42,.08],[.5,.2],[.6,.06],[.52,-.18],[.6,-.54],[.74,-.7],[.88,-.4],[1,0]],
 eight:tsin(44,t=>{const a=t*TAU,k=min(1,t*7)*min(1,(1-t)*7);return[t*(1-k)+k*(.5-sin(a+PI*.5)*.44),-.5*k+sin(a*2+PI)*.46*k]})});
LEVELS.rio=()=>{const b=new Build('rio',4700,4300),W=b.W,R=(x0,y0,x1,y1,n)=>b.line(x0,y0,x1,y1,n),B=o=>({bare:1,...o}),Z=z=>b.put('zone',0,{z}),
  sea=(L,o={})=>{const s=[b.x,b.x+L,b.y+70];(W.seas=W.seas||[]).push(s);b.hole(L,0,{at:62,sea:1});return s};
 // the promenade, the drums, the sea
 Z('calcada');b.put('beach',0,{l:900});R(300,-60,560,-60,6);b.ent('snail',640,0,{r:50});b.flat(900);
 b.demo(-330,20,'CATCH THE BEAT, TRACE THE RINGS',null);b.trail('wave',-90,-46,620,-120,220,{chain:1});b.trail('bird',620,-120,1330,-60,330);sea(1240);
 Z('rock');b.put('kiosk',240);b.lamp(130);b.star(330,-260,'THE KITE',[[0,-50],[34,0],[0,50],[-34,0],[0,-50],[0,50],[14,72],[-8,92]]);b.ent('ray',420,-130,{r:30});b.flat(640);
 // the hill is a staircase of painted houses
 b.demo(-300,20,'FLY THE KITE',null);b.trail('zig',-250,-46,150,-46,372);b.wallUp(360,B());
 b.roof(560,{n:0});b.lamp(80);R(190,-60,430,-60,5);b.ent('snail',360,0,{r:60});b.ledge('laje',330,-100,112);b.flat(560);
 b.trail('kite',-90,-46,770,-126,420);b.hole(680,0);b.up(80);
 b.roof(520,{n:1});b.lamp(100);b.ent('owl',270,0);b.flat(520);
 b.demo(-300,20,'NO RINGS HERE. DRAW YOUR OWN WAY UP',[[-40,-30],[-30,-160],[-20,-330],[10,-470],[90,-480],[170,-450]]);b.wallUp(400,B());
 b.roof(600,{n:2});b.lamp(60);R(180,-60,470,-60,6);b.ent('moth',330,-140,{r:26});b.star(420,-280,'THE FOOTBALL',[[0,-40],[38,-12],[24,34],[-24,34],[-38,-12],[0,-40],[0,0],[38,-12],[0,0],[-24,34]]);b.flat(600);
 b.trail('loops',-310,-46,230,-470,200);b.wallUp(410,B());
 b.roof(420,{n:3});b.lamp(120);b.flat(420);
 // the arches: a road on stilts, and a little yellow tram
 Z('arch');b.put('arches',0,{l:560});b.ent('snail',330,0,{r:60});b.flat(560);
 b.demo(-260,20,'SOMEBODY TOOK THE MIDDLE OUT',[[-20,-6],[200,-60],[480,-90],[790,-60]],{rail:1});b.hole(760,0);b.up(40);
 b.put('arches',0,{l:1360});b.lamp(80);b.demo(60,420,'CATCH THE TRAM',null);{const x=b.x+190;W.cable={x0:x,x1:x+880,s:null};W.cable.s=b.lift(190,-46,152,{kind:'city',skin:'cable',cable:1})}b.ent('snail',620,0,{r:40});b.ent('snail',860,0,{r:40});b.curve(t=>[420+t*600,-130-sin(t*PI)*30],10);b.ent('ray',900,-190,{r:30});b.flat(1360);
 // and then the whole city is in the way, dancing
 W.trig.push({x:b.x-240,k:'road',cfg:'samba',to:b.x+170});
 Z('jungle');b.put('jungle',0,{l:900});b.lamp(220);b.street(420,-90);R(40,-60,320,-60,6);b.ent('moth',240,-120,{r:22});b.flat(480);
 b.demo(-300,20,'UP THE WATERFALL',null);b.put('fall',0,{h:470});b.trail('up',-230,-46,150,-46,480);b.wallUp(470,B());
 b.put('jungle',0,{l:620});b.lamp(110);b.star(330,-270,'THE TOUCAN',[[-60,-10],[-20,-34],[14,-26],[20,0],[4,30],[-20,56],[-8,18],[-18,-8],[-60,-10]]);b.ent('owl',330,0);b.flat(620);
 b.demo(-300,20,'FROM TREE TO TREE',null);b.trail('bloom',-90,-46,700,-90,460,{chain:1});b.trail('ribbon',700,-90,1240,-180,260);b.ledge('canopy',1170,-140,260,{rest:1});
 b.trail('heart',1360,-186,2110,-160,380);b.put('gorge',0,{l:2020});b.hole(2020,0,{at:420});b.up(110);
 b.put('jungle',0,{l:560});b.lamp(100);R(180,-60,420,-60,5);b.ent('snail',340,0,{r:50});b.flat(560);
 b.put('fall',0,{h:620});b.trail('helix',-330,-46,40,-46,560,{chain:900});b.trail('swoop',-247,-570,170,-690,60);b.wallUp(620,B());
 // the bare rock at the top, where people in their right mind stop
 Z('rock');b.put('ramp',420);b.lamp(330);b.curve(t=>[200+t*340,-60],7);b.ent('boost',430,0);b.flat(620);
 b.demo(-320,20,'JUMP',null);b.trail('eight',-60,-56,820,-40,420,{chain:1});b.trail('swoop',820,-40,1500,340,-120,{soft:1});b.ledge('glider',1440,392,260,{rest:1});
 b.trail('kite',1640,340,2500,220,420,{soft:1});b.ledge('gondola',2430,268,240,{rest:1});
 b.trail('bird',2620,216,3560,-40,430,{chain:1});b.trail('loop',3560,-40,4180,-300,330);
 {const y=b.y;b.step(1500);W.bay=[b.x,b.x+4060,b.y+70];b.gap(4060);W.holes.push({x0:b.x-4060,x1:b.x,y:y+820});b.step(-1720);b.put('wire',-1580,{x1:b.x,y1:b.y-120})}
 // Sugarloaf
 Z('rock');b.put('loaf',0,{l:1100});b.lamp(150);b.put('station',330);b.ent('ray',560,-170,{r:36});b.flat(1100);
 W.gemN=1;b.demo(-760,-100,'IT IS UP THERE',null);b.trail('bloom',-620,-46,-60,-420,420,{chain:900});b.trail('up',-60,-420,-120,-420,430,{chain:900});b.trail('spiral',-40,-850,-120,-1100,0,{pts:tsin(50,t=>{const a=t*TAU*2.25,r=lerp(330,16,t);return[-420+cos(a)*r+30,-1010+sin(a)*r*.86+t*0]}),chain:900});b.gem(-392,-1012,2);
 for(const[x,r,p]of W.cars||[]){const L=r.length*8,s=new Surface(x,r.map((v,i)=>W.fl[round(x/8)+i]-v),{kind:'city',skin:'car'});p.l=L;W.surfaces.push(s)}
 b.done();W.deco=[];W.start=[150,4300];W.real=1;return W};
SONGS.rio={bpm:122,pad:1,ch:[[38,62,66,69,73],[35,63,66,69,72],[40,62,66,67,71],[45,61,64,67,71],[42,61,64,66,69],[35,63,66,69,72],[40,62,64,67,71],[45,61,64,67,69]],bass:'x..5x..5x..5x.o5',arp:'.1.32.1..3.12.3.',at:'triangle',in:0,ld:3,
 mel:mel('-:2 78:3 76:3 74:2 78:2 81:4 79:3 78:3 75:2 72:4 -:4 -:2 79:3 78:3 76:2 71:2 74:4 73:3 74:3 76:2 78:4 76:4 -:2 81:3 79:3 78:2 81:2 85:4 84:3 81:3 78:2 75:4 78:4 79:3 83:3 81:2 79:2 78:2 76:4 73:3 76:3 79:2 78:8 86:6 85:2 83:2 81:6 -:2 84:3 83:3 81:2 78:6 79:2 81:2 83:4 88:6 86:2 85:3 83:3 81:2 79:8 85:3 81:3 78:2 85:3 81:3 78:2 84:3 81:3 78:2 75:6 78:2 79:2 78:2 79:2 83:4 81:2 79:4 78:3 76:3 73:2 74:8'),dr:{k:'x..xx..xx..xx..x',s:'..x..x.x..x.x.x.',h:'xoxxxoxxxoxxxoxx'}};

// the hill of houses is in front, then the mountains with him on top, then a great deal of sky. By the bay the houses are behind you
function rioSky(g,w,h,o){const S=City.im,k=S['rio/sky'],W=G.W,fl=o.hz?(o.flat??0):1,al=clamp(o.climb??((W.start[1]-140-G.cam.y)/2900),0,1),X0=o.x||0;g.fillStyle='#5fc0e8';g.fillRect(0,0,w,h);if(k&&k.ok)g.drawImage(k,clamp(X0*.012,0,max(0,k.width-w))|0,lerp(k.height-h-40,30,al)|0,min(w,k.width),h,0,0,w,h);
 const lay=(n,sp,y,c)=>{const f=S['rio/'+n];if(!f||!f.ok)return;y=round(y);for(let X=-((X0*sp%f.width+f.width)%f.width)|0;X<w;X+=f.width)g.drawImage(f,X,y);if(y+f.height<h){g.fillStyle=c;g.fillRect(0,y+f.height,w,h)}};
 const hy=h*(o.hz||0),sk=o.hz?0:W.seas&&max(smooth(clamp(((W.bay?X0+w-W.bay[0]+500:0))/1200,0,1)),0),fy=lerp(hy-240,lerp(h*.12,h*.1,al),fl);lay('far',.035,fy,'#4aa0b4');
 {const f=S['rio/far'],y0=fy+(f&&f.ok?f.height:330);if(y0<h&&sk>.05)for(let r=0;r<16;r++){const y=y0+r*r*1.9;if(y>h)break;for(let i=0;i<w/24;i++){const u=hash(i,r+31);if(sin(G.T*.04+u*40)<.1)continue;g.fillStyle=u>.6?'rgba(240,255,250,.6)':'rgba(130,216,222,.5)';g.fillRect(round(i*24+u*30-X0*.035%24),round(y),6+u*12|0,1)}}}
 lay('town',.15,lerp(hy+20+al*80,lerp(h*.32,h*.8,al),fl)+sk*(h+60),LOWC.rio)}
// ---------- THE PARADE ----------
ROADS.samba={len:11200,theme:'rio',song:'rio',c0:['#f4efe2','#23242c'],c1:['#ffd045','#e84a90'],edge:'#fff6dc',side:'#1f4a4c',fog:'#a8dcea',wallE:'#e84a90',title:'CARNIVAL',party:1,no:['gaps','leap','strike','bridge']};SIGN.samba='bounce';
function waveTex(){return ROADTEX.wave=ROADTEX.wave||texOf(512,320,(x,y)=>{const e=min(y,319-y),v=(hash(x>>1,y>>1)-.5)*16,C=(r,g,b)=>(255<<24|clamp(b+v,0,255)<<16|clamp(g+v,0,255)<<8|clamp(r+v,0,255))>>>0;if(e<6)return C(255,208,69);if(e<11)return C(232,74,144);const k=((x+sin(y/320*TAU*3)*26)%64+64)%64,j=(x&3)===0||(y&3)===0?-10:0;return k<30?C(40+j,42+j,54+j):C(238+j,232+j,216+j)})}
function confetti(g,w,h,a){if(a<.05)return;g.globalAlpha=a;for(let i=0;i<70;i++){const s=1+hash(i,2)*2,y=(hash(i,5)*h+G.T*(1+hash(i,7)*1.6))%(h*.8),x=(hash(i,3)*w*1.2+sin(G.T*.04+i)*18)%w;if(sin(G.T*.2+i)<-.3)continue;g.fillStyle=['#ffd045','#e84a90','#3fd0c0','#ffffff','#ff7a3c','#7fdc6a'][i%6];g.fillRect(x|0,y|0,1+s|0,1+(sin(G.T*.17+i*2)>0?s:0)|0)}g.globalAlpha=1}
