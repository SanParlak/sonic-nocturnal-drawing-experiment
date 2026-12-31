'use strict';
const P2ON=['sf','ny'];
// ---------- NEW YORK: dusk, and the only way is up ----------
MATOF.ny='city';
SKYBASE.ny='#2a2448';
LEVELS.ny=()=>{const b=new Build('ny',4600,4300),W=b.W,R=(x0,y0,x1,y1,n)=>b.line(x0,y0,x1,y1,n),B=(o)=>({bare:1,...o});
 // the street: he looks up
 b.put('block',0,{l:300,h:560,n:0});b.put('block',300,{l:260,h:700,n:1});b.put('block',560,{l:200,h:470,n:0});b.put('subway',250);b.car(420,{c:3,taxi:1});R(330,-70,540,-70,5);b.flat(760);
 b.demo(-300,20,'UP THE FIRE ESCAPE',null);b.trail('zig',-250,-46,150,-46,392);b.wallUp(380,B());
 // tenement roofs, washing lines, water tanks
 b.roof(640,{n:0});b.lamp(70);R(170,-60,420,-60,6);b.ent('snail',320,0,{r:50});b.ledge('tank',470,-96,104);R(490,-134,560,-134,3);b.ent('ray',330,-170,{r:34});b.flat(640);
 b.demo(-260,20,'I HEART THIS CITY',null);b.trail('heart',-90,-46,770,-106,340);b.hole(680,0);b.up(60);
 b.roof(480,{n:1});b.lamp(110);b.star(250,-260,'THE APPLE',[[0,-20],[-26,-30],[-44,-4],[-30,30],[-8,40],[8,40],[30,30],[44,-4],[26,-30],[0,-20],[10,-46]]);b.flat(480);
 // the signs of midtown
 b.trail('loops',-310,-46,220,-480,210);b.wallUp(420,B());
 b.roof(700,{n:2});b.lamp(60);R(200,-60,520,-60,7);b.ent('snail',420,0,{r:90});b.ent('moth',300,-150,{r:26});b.ent('ray',540,-190,{r:30});b.flat(700);
 b.demo(-260,20,'NO RINGS HERE. DRAW YOUR OWN WAY',[[-20,-6],[200,-60],[480,-110],[770,-104]],{rail:1});b.hole(736,0);b.up(90);
 b.roof(480,{n:1});b.lamp(100);b.ent('owl',170,0);b.flat(480);
 // somebody is still building it
 b.demo(-300,20,'OVER THE GIRDERS',null);b.trail('wave',-90,-46,640,-200,240,{chain:1});b.trail('star',640,-200,1290,-116,290);b.ledge('girder',1230,-70,240,{rest:1});
 b.trail('ribbon',1370,-116,2000,-270,300,{chain:1});b.trail('loop',2000,-270,2660,-362,300);b.ent('ray',900,-430,{r:40});b.ent('moth',1700,-420,{r:26});b.put('crane',1060,{top:b.y-760});b.hole(2560,0);b.up(300);
 b.roof(560,{n:3});b.lamp(130);b.star(300,-280,'THE TAXI',[[-60,20],[-60,0],[-36,-4],[-22,-28],[18,-28],[34,-4],[60,0],[60,20],[36,20],[-36,20]]);R(200,-60,420,-60,5);b.ent('snail',360,0,{r:70});b.flat(560);
 // stone steps for a giant
 b.demo(-300,20,'DRAW YOUR OWN WAY UP',[[-40,-30],[-30,-160],[-20,-330],[10,-470],[90,-480],[170,-450]]);b.wallUp(390,B());
 b.roof(520,{n:4});b.lamp(110);b.ent('ray',430,-150,{r:26});b.flat(520);
 b.trail('up',-250,-46,140,-46,430);b.wallUp(420,B());
 b.roof(860,{n:4});b.lamp(120);R(240,-60,620,-60,8);b.ent('boost',560,0);b.ent('moth',430,-120,{r:20});b.flat(860);
 // and up the side of the tallest one
 b.W.trig.push({x:b.x-170,k:'road',cfg:'spire',to:b.x+130});b.wallUp(700,B());b.roof(1500,{n:5});b.lamp(150);b.put('spire',800,{top:b.y-1330});
 b.demo(170,700,'IT IS UP THERE',null);b.trail('swoop',330,-46,690,-330,130,{chain:900});b.trail('helix',690,-330,910,-330,480,{chain:900});b.trail('up',740,-781,785,-781,330,{chain:0});b.gem(800,-1140,1);b.flat(1500);
 for(const[x,r,p]of W.cars||[]){const L=r.length*8,s=new Surface(x,r.map((v,i)=>b.W.fl[round(x/8)+i]-v),{kind:'city',skin:'car'});p.l=L;W.surfaces.push(s)}
 b.done();W.deco=[];W.start=[150,4300];W.real=1;return W};
SONGS.ny={bpm:116,pad:1,ch:[[38,60,65,69,76],[43,59,65,69,74],[36,59,64,67,74],[45,61,67,70,76],[41,60,64,69,76],[40,62,67,71,74],[46,62,65,69,72],[45,61,64,67,73]],bass:'x..5..o.x.5.o..5',arp:'..3..1..2..4..1.',at:'triangle',in:0,ld:4,
 mel:mel('-:2 69:2 72:2 76:4 74:2 72:2 69:2 71:6 74:2 77:4 76:2 74:2 71:8 -:2 67:2 71:2 74:4 73:2 70:2 67:2 69:4 72:4 76:4 81:2 79:2 77:3 76:3 74:2 71:4 67:4 70:4 74:4 77:3 76:3 72:2 73:6 76:2 79:4 81:2 82:2 81:12 -:4 84:3 81:3 76:2 79:4 76:2 74:2 77:6 74:2 71:4 74:4 76:8 -:2 72:2 74:2 76:2 79:4 78:4 73:4 70:4'),dr:{k:'x.....x...x..x..',s:'....x.......x..x',h:'x.xox.xxx.xox.xx'}};

// the skyline sinks as he climbs: from the street the towers are a wall, from the top they are a carpet
function nySky(g,w,h,o){const S=City.im,k=S['ny/sky'],W=G.W,fl=o.hz?(o.flat??0):1,al=clamp(o.climb??((W.start[1]-140-G.cam.y)/3300),0,1);g.fillStyle='#6a4a78';g.fillRect(0,0,w,h);if(k&&k.ok)g.drawImage(k,clamp((o.x||0)*.012,0,max(0,k.width-w))|0,lerp(k.height-h-70,60,al)|0,min(w,k.width),h,0,0,w,h);
 const lay=(n,sp,y,c)=>{const f=S['ny/'+n];if(!f||!f.ok)return;y=round(y);for(let X=-((((o.x||0)*sp)%f.width)+f.width)%f.width|0;X<w;X+=f.width)g.drawImage(f,X,y);if(y+f.height<h){g.fillStyle=c;g.fillRect(0,y+f.height,w,h)}};
 const hy=h*(o.hz||0);lay('far',.05,lerp(hy-190,lerp(h*.16,h*.5,al),fl),'#5c4872');lay('town',.17,lerp(hy+30+al*90,lerp(h*.1,h*.74,al),fl),'#3a3458')}
// ---------- UP THE SIDE ----------
// the third dimension here is a wall: the road is forty floors of windows, and it goes up
ROADS.spire={len:10800,theme:'ny',song:'ny',c0:['#5a4c44','#4a3e3a'],c1:['#ffd890','#e8b040'],edge:'#ffe6b0',side:'#2a2030',fog:'#8a5a78',wallE:'#ffb040',title:'STRAIGHT UP',wall:1,no:['gaps','leap','strike','bridge','bounce']};SIGN.spire='swing';
function wallTex(){return ROADTEX.wall=ROADTEX.wall||texOf(512,320,(x,y)=>{const e=min(y,319-y),X=x&63,Y=(y+4)%52,n=hash((x+512)>>6,floor((y+4)/52)*7+3),v=(hash(x>>1,y>>1)-.5)*10,C=(r,g,b)=>{r=clamp(r+v,0,255);g=clamp(g+v,0,255);b=clamp(b+v,0,255);return(255<<24|b<<16|g<<8|r)>>>0};
 if(e<5)return C(238,186,84);if(e<9)return C(110,80,60);if(Y<9)return Y<2?C(226,204,160):Y>7?C(96,80,72):C(196,172,132);if(X<10)return X<2?C(214,190,146):X>8?C(92,76,70):C(170,146,112);
 if(X<13||Y<12||X>60||Y>49)return C(74,60,62);if(n<.62){if(X===36||Y===30)return C(120,78,50);const s=(X-13)/47;return n<.12?C(255,238,200):C(255,196-s*26,104-s*20)}if(X===36||Y===30)return C(30,32,52);return X+Y>62&&X+Y<72?C(120,120,160):C(48,54,88)})}
