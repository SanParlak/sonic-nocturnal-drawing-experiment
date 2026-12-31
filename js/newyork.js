'use strict';
const P2ON=['sf','ny','rio'];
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
 // the needle is only the diving board: over to the blimp, and down, and down
 b.demo(170,700,'UP, AND OFF THE NEEDLE',null);b.trail('swoop',330,-46,690,-330,130,{chain:900});b.trail('helix',690,-330,910,-330,480,{chain:900});b.trail('up',740,-781,785,-781,330,{chain:900});b.trail('ribbon',785,-1111,1500,-760,200,{soft:1});b.ledge('blimp',1420,-712,330,{rest:1});
 b.demo(1420,1760,'DIVE',null);b.trail('dive',1690,-758,2150,360,1);const dive=W.trails[W.trails.length-1];b.flat(1500);
 // the harbour. She has been standing there the whole time
 {const x0=b.x,y0=b.y;(W.holes=W.holes||[]).push({x0,x1:x0+1500,y:y0+430,tr:dive});b.step(2700);W.sea=[x0,x0+700,b.y+66];b.gap(700);b.put('island',0,{l:1500});W.harbour=x0;
  for(let i=0;i<14;i++)b.ring(b.x+60+i*22,y0+520+i*150)}
 b.lamp(1090);R(820,-60,1300,-60,8);b.ent('snail',1080,0,{r:80});b.star(1080,-300,'THE GULL',[[-70,-10],[-36,-34],[-6,-6],[26,-36],[66,-14],[24,-14],[-4,12],[-38,-16]]);b.flat(1500);
 b.demo(-420,20,'TO HER FEET',null);b.trail('loop',-250,-46,110,-290,190);b.put('fort',0,{l:1720,h:240});b.step(-240);b.flat(420);b.lamp(-210);
 b.trail('zig',-330,-46,70,-46,700);b.step(-700);
 // she is ninety metres tall, and there is only one way up: round and round
 {const C=350,F=[[-292,-590,130],[250,-1180,150],[-6,-1706,190],[-330,-2196,170]];b.put('statue',0,{l:700,top:b.y-2660,c:b.x+C});W.over=[b.x-40,b.x+740,b.y-40];W.climbs=[[b.x-420,b.x+1100]];b.lamp(60);
  const L=F.map(q=>b.lift(C+q[0]-q[2]/2,q[1],q[2],{kind:'city',skin:'stone',rest:1}));
  b.demo(0,700,'ROUND AND ROUND HER',null);b.wind(C,-0+330,300,-46,-660,1,-1);
  b.wind(C,300,262,-640,-1250,1.5,-1);
  b.trail('swoop',C+300,-1226,C+70,-1500,300,{pts:[[C+290,-1226],[C+400,-1290],[C+440,-1450],[C+360,-1600],[C+210,-1600],[C+190,-1480],[C+300,-1420],[C+420,-1560],[C+380,-1760],[C+230,-1850],[C+90,-1820],[C+20,-1770]],soft:1});
  b.trail('up',C-60,-1752,C-330,-1752,0,{pts:[[C-60,-1752],[C-150,-1830],[C-200,-1930],[C-330,-1980],[C-440,-1930],[C-420,-1840],[C-300,-1840],[C-215,-1960],[C-250,-2110],[C-380,-2150],[C-460,-2240],[C-420,-2330],[C-340,-2270]],soft:1});
  b.trail('halo',C-330,-2242,C-330,-2500,0,{pts:[[C-300,-2242],[C-200,-2290],[C-190,-2400],[C-290,-2470],[C-420,-2450],[C-480,-2350],[C-430,-2270],[C-310,-2300],[C-240,-2420],[C-290,-2540],[C-330,-2580]],chain:900});b.gem(-0+C-332,-2600,1)}
 b.flat(700);W.holes.push({x0:b.x,x1:b.x+900,y:b.y+260});b.step(700);b.flat(600);b.step(240);b.flat(300);
 for(const[x,r,p]of W.cars||[]){const L=r.length*8,s=new Surface(x,r.map((v,i)=>b.W.fl[round(x/8)+i]-v),{kind:'city',skin:'car'});p.l=L;W.surfaces.push(s)}
 b.done();W.deco=[];W.start=[150,4300];W.real=1;return W};
SONGS.ny={bpm:116,pad:1,ch:[[38,60,65,69,76],[43,59,65,69,74],[36,59,64,67,74],[45,61,67,70,76],[41,60,64,69,76],[40,62,67,71,74],[46,62,65,69,72],[45,61,64,67,73]],bass:'x..5..o.x.5.o..5',arp:'..3..1..2..4..1.',at:'triangle',in:0,ld:4,
 mel:mel('-:2 69:2 72:2 76:4 74:2 72:2 69:2 71:6 74:2 77:4 76:2 74:2 71:8 -:2 67:2 71:2 74:4 73:2 70:2 67:2 69:4 72:4 76:4 81:2 79:2 77:3 76:3 74:2 71:4 67:4 70:4 74:4 77:3 76:3 72:2 73:6 76:2 79:4 81:2 82:2 81:12 -:4 84:3 81:3 76:2 79:4 76:2 74:2 77:6 74:2 71:4 74:4 76:8 -:2 72:2 74:2 76:2 79:4 78:4 73:4 70:4'),dr:{k:'x.....x...x..x..',s:'....x.......x..x',h:'x.xox.xxx.xox.xx'}};

// the skyline sinks as he climbs: from the street the towers are a wall, from the top they are a carpet
function nySky(g,w,h,o){const S=City.im,k=S['ny/sky'],W=G.W,fl=o.hz?(o.flat??0):1,al=clamp(o.climb??((W.start[1]-140-G.cam.y)/3300),0,1);g.fillStyle='#6a4a78';g.fillRect(0,0,w,h);if(k&&k.ok)g.drawImage(k,clamp((o.x||0)*.012,0,max(0,k.width-w))|0,lerp(k.height-h-70,60,al)|0,min(w,k.width),h,0,0,w,h);
 const lay=(n,sp,y,c)=>{const f=S['ny/'+n];if(!f||!f.ok)return;y=round(y);for(let X=-((((o.x||0)*sp)%f.width)+f.width)%f.width|0;X<w;X+=f.width)g.drawImage(f,X,y);if(y+f.height<h){g.fillStyle=c;g.fillRect(0,y+f.height,w,h)}};
 const hy=h*(o.hz||0);const sk=W.harbour&&!o.hz?smooth(clamp(((o.x||0)+w-W.harbour+300)/1300,0,1)):0,fy=lerp(hy-190,lerp(h*.16,h*.5,al),fl);lay('far',.05,fy,sk>.02?'#3a3a66':'#5c4872');if(sk>.02){const y0=fy+300;for(let r=0;r<14;r++){const y=y0+r*r*2.4;if(y>h)break;for(let i=0;i<w/26;i++){const u=hash(i,r+7);if(sin(G.T*.03+u*40)<0)continue;g.fillStyle=u>.7?'rgba(255,180,130,.6)':'rgba(150,120,176,.45)';g.fillRect(round((i*26+u*30-(o.x||0)*.05%26)),round(y),6+u*14|0,1)}}}lay('town',.17,lerp(hy+30+al*90,lerp(h*.1,h*.74,al),fl)+sk*(h+60),'#3a3458')}
// ---------- UP THE SIDE ----------
// the third dimension here is a wall: the road is forty floors of windows, and it goes up
ROADS.spire={len:10800,theme:'ny',song:'ny',c0:['#5a4c44','#4a3e3a'],c1:['#ffd890','#e8b040'],edge:'#ffe6b0',side:'#2a2030',fog:'#8a5a78',wallE:'#ffb040',title:'STRAIGHT UP',wall:1,no:['gaps','leap','strike','bridge','bounce']};SIGN.spire='swing';
function wallTex(){return ROADTEX.wall=ROADTEX.wall||texOf(512,320,(x,y)=>{const e=min(y,319-y),X=x&63,Y=(y+4)%52,n=hash((x+512)>>6,floor((y+4)/52)*7+3),v=(hash(x>>1,y>>1)-.5)*10,C=(r,g,b)=>{r=clamp(r+v,0,255);g=clamp(g+v,0,255);b=clamp(b+v,0,255);return(255<<24|b<<16|g<<8|r)>>>0};
 if(e<5)return C(238,186,84);if(e<9)return C(110,80,60);if(Y<9)return Y<2?C(226,204,160):Y>7?C(96,80,72):C(196,172,132);if(X<10)return X<2?C(214,190,146):X>8?C(92,76,70):C(170,146,112);
 if(X<13||Y<12||X>60||Y>49)return C(74,60,62);if(n<.62){if(X===36||Y===30)return C(120,78,50);const s=(X-13)/47;return n<.12?C(255,238,200):C(255,196-s*26,104-s*20)}if(X===36||Y===30)return C(30,32,52);return X+Y>62&&X+Y<72?C(120,120,160):C(48,54,88)})}
