'use strict';
// The hedgehog, drawn as a posed rig and baked to pixel frames. Original art, no ripped sprites.
const HC={b:'#2f52e8',d:'#1b2c9c',l:'#6d9bff',t:'#6ff5ff',s:'#ffd8a8',sd:'#dd9a6c',w:'#ffffff',g:'#b4c0ee',r:'#f2314f',rd:'#a3123f',rl:'#ff8585',so:'#fff0cf',go:'#ffc83d',k:'#0c0a2c',i:'#12c79a'};
function heroLimb(g,x,y,a,b,l1,l2,w,col){const kx=x+sin(a)*l1,ky=y+cos(a)*l1,fx=kx+sin(b)*l2,fy=ky+cos(b)*l2;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(kx,ky);g.lineTo(fx,fy);g.stroke();return[fx,fy]}
const P=(g,c,f)=>{g.fillStyle=c;g.beginPath();f(g);g.fill()};
const E=(g,c,x,y,rx,ry=rx,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,r,0,TAU);g.fill()};
function heroShoe(g,x,y,r,back){g.save();g.translate(x,y);g.rotate(r);
 P(g,back?HC.g:HC.w,g=>g.roundRect(-3.4,-3.4,6,3.4,1.6)); // cuff
 P(g,back?HC.rd:HC.r,g=>{g.moveTo(-4,-1);g.quadraticCurveTo(-4.4,4,-3.6,4);g.lineTo(8.2,4);g.quadraticCurveTo(9,-.8,4,-1.4);g.closePath()});
 if(!back)P(g,HC.rl,g=>g.ellipse(5.2,.4,1.7,.8,.3,0,TAU));
 P(g,back?HC.g:HC.w,g=>{g.moveTo(-.4,-1.4);g.lineTo(2.4,-1.4);g.lineTo(3.6,3);g.lineTo(.8,3)});
 P(g,HC.so,g=>g.rect(-3.8,3,12.2,1.4));g.restore()}
function heroGlove(g,x,y,k,back,a=0){const w=back?HC.g:HC.w;E(g,w,x,y,3.3);if(k==='open'){E(g,w,x+2.5,y-1.8,1.6,1.2);E(g,w,x+2.6,y+1.2,1.6,1.2)}
 if(k==='point'){g.strokeStyle=w;g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+sin(a)*6,y+cos(a)*6);g.stroke()}
 if(!back)E(g,HC.g,x-.8,y+1.8,1.8,.8)}
function heroHead(g,x,y,rot,o){g.save();g.translate(x,y);g.rotate(rot);const q=(o.q||0)+(HC.up||0);
 // quills
 P(g,HC.b,g=>{g.moveTo(3,-9.6);g.quadraticCurveTo(-9,-13-q,-22,-8-q*2);g.quadraticCurveTo(-15,-5,-11,0);g.quadraticCurveTo(-17,0,-22,4-q);g.quadraticCurveTo(-13,5,-8,6);g.quadraticCurveTo(-12,9,-15,13-q*.5);g.quadraticCurveTo(-5,13,2,9);g.closePath()});
 P(g,HC.d,g=>{g.moveTo(-22,-8-q*2);g.quadraticCurveTo(-12,-8,-7,-1);g.lineTo(-11,0);g.quadraticCurveTo(-15,-5,-22,-8-q*2);g.moveTo(-22,4-q);g.quadraticCurveTo(-12,2,-5,4);g.lineTo(-8,6);g.quadraticCurveTo(-14,5,-22,4-q);g.moveTo(-15,13-q*.5);g.quadraticCurveTo(-6,10,1,8);g.lineTo(0,10.4);g.quadraticCurveTo(-8,13,-15,13-q*.5)});
 P(g,HC.t,g=>{g.moveTo(-23,-8.4-q*2);g.lineTo(-17,-10.6-q*1.4);g.lineTo(-16.5,-6.2-q);g.closePath();g.moveTo(-23,4-q);g.lineTo(-17,1-q*.6);g.lineTo(-16.8,4.6-q*.4);g.closePath();g.moveTo(-16,13.4-q*.5);g.lineTo(-12.6,8.6);g.lineTo(-10.6,12.4);g.closePath()});
 E(g,HC.b,0,0,9.6);
 P(g,HC.l,g=>{g.ellipse(-2,-6.4,6,2,-.22,0,TAU)});
 // ear
 P(g,HC.b,g=>{g.moveTo(-5.4,-7);g.quadraticCurveTo(-4,-14,-1.4,-15.4);g.quadraticCurveTo(2.4,-12,2.6,-7.6);g.closePath()});
 P(g,HC.s,g=>{g.moveTo(-2.8,-9);g.lineTo(-1.2,-13);g.lineTo(1,-9)});
 // muzzle
 E(g,HC.s,5.6,5.4,5.8,3.7,-.1);P(g,HC.sd,g=>g.ellipse(4.6,7.7,4.4,1.3,-.1,0,TAU));
 // eye
 const ey=o.eye||'open';
 if(ey==='shut'||ey==='blink'){g.strokeStyle=HC.k;g.lineWidth=1.3;g.beginPath();g.arc(5.6,-1.4,3.2,.25,PI-.25,ey==='happy');g.stroke()}
 else if(ey==='happy'){g.strokeStyle=HC.k;g.lineWidth=1.5;g.beginPath();g.arc(5.6,1,3.2,PI+.2,-.2);g.stroke()}
 else{const wy=ey==='wide'?6.4:5.4;P(g,HC.w,g=>g.ellipse(5.2,-1,4.5,wy,.12,0,TAU));const lx=(o.lx||0)*1.2,ly=(o.ly||0)*1.6;
  E(g,HC.i,6.6+lx,-.4+ly,1.9,3);E(g,HC.k,7+lx,-.3+ly,1.1,2.2);E(g,HC.w,6.3+lx,-1.7+ly,.7);
  if(ey!=='wide'){g.strokeStyle=HC.b;g.lineWidth=2.8;g.beginPath();g.moveTo(.4,-6.2);g.lineTo(9.6,ey==='focus'?-3.4:-5);g.stroke()}}
 E(g,HC.k,11.4,2,2,1.7,-.2);E(g,HC.w,11.2,1.3,.6,.5);
 g.strokeStyle=HC.k;g.lineWidth=.9;g.beginPath();if(o.mouth==='open'){E(g,'#7a1238',7.6,6.8,2,1.5)}else if(o.mouth==='o')E(g,'#7a1238',8.6,6.6,1.2,1.4);else{g.moveTo(6.2,6.9);g.lineTo(9.8,6.5);g.stroke()}
 g.restore()}
// pose: [hipX,hipY,lean,headRot, armF1,armF2, armB1,armB2, legF1,legF2,footF, legB1,legB2,footB]
function heroPose(p,o={}){const S=60,ox=31,oy=52;return pixelate(S,S,g=>{g.translate(ox,oy);if(o.sq){g.scale(1/o.sq,o.sq)}if(o.rot){g.translate(0,-18);g.rotate(o.rot);g.translate(0,18)}
 const[hx,hy,le,hr,a1,a2,b1,b2,l1,l2,lf,m1,m2,mf]=p,tx=hx+sin(le)*8,ty=hy-cos(le)*8;
 let f=heroLimb(g,tx-1,ty+1,b1,b2,5,5,2.4,HC.sd);heroGlove(g,f[0],f[1],o.handB,true,b2);
 f=heroLimb(g,hx-.5,hy,m1,m2,6,6,2.8,HC.d);heroShoe(g,f[0],f[1]-2,mf,true);
 g.save();g.translate((hx+tx)/2,(hy+ty)/2);g.rotate(le);
 P(g,HC.b,g=>{g.moveTo(-3,-5);g.lineTo(-11,-1);g.lineTo(-4,2)});P(g,HC.t,g=>{g.moveTo(-11.4,-1);g.lineTo(-7.6,-3);g.lineTo(-7.6,.6)});
 E(g,HC.b,0,0,5.4,7);P(g,HC.d,g=>g.ellipse(-2.6,1.6,2.6,5,0,0,TAU));E(g,HC.s,2,.8,3.2,4.8);g.restore();
 f=heroLimb(g,hx+.5,hy,l1,l2,6,6,2.8,HC.b);heroShoe(g,f[0],f[1]-2,lf,false);
 heroHead(g,tx+2+sin(le+hr)*7,ty-cos(le)*8,hr,o);
 f=heroLimb(g,tx,ty+1.5,a1,a2,5,5.4,2.4,HC.s);heroGlove(g,f[0],f[1],o.hand,false,a2);
})}
function heroBall(k){return pixelate(60,60,g=>{g.translate(31,34);g.rotate(k*TAU/8);
 E(g,HC.b,0,0,13.2);P(g,HC.b,g=>{for(let i=0;i<5;i++){const a=-1.9-i*.62;g.moveTo(cos(a+.42)*11,sin(a+.42)*11);g.lineTo(cos(a-.26)*17,sin(a-.26)*17);g.lineTo(cos(a-.2)*11,sin(a-.2)*11)}});
 P(g,HC.t,g=>{for(let i=0;i<5;i++){const a=-1.9-i*.62;g.moveTo(cos(a-.26)*17.4,sin(a-.26)*17.4);g.lineTo(cos(a-.02)*14,sin(a-.02)*14);g.lineTo(cos(a-.28)*13,sin(a-.28)*13)}});
 P(g,HC.d,g=>{g.arc(0,0,13,.6,2.9);g.arc(0,2,10.4,2.7,.5,true)});g.strokeStyle=HC.d;g.lineWidth=2;for(const r of[9,5.4]){g.beginPath();g.arc(-1,0,r,2.6,5.4);g.stroke()}
 g.strokeStyle=HC.l;g.lineWidth=1.8;g.beginPath();g.arc(0,0,10.6,3.6,5);g.stroke();
 E(g,HC.s,4,4.6,3.8,2.8,.7);P(g,HC.r,g=>g.ellipse(7.2,7,4.6,3,-.8,0,TAU));P(g,HC.w,g=>g.ellipse(5,8.4,1.6,2.6,-.8,0,TAU));E(g,HC.w,8.4,-2.6,2.8,2.4)})}
function heroBack(t,o={}){return pixelate(60,60,g=>{g.translate(30,52);const s=sin(t*TAU),c=cos(t*TAU),bob=-abs(s)*1.6;g.translate(0,bob);
 for(const k of[-1,1]){const lift=max(0,s*k)*9,x=k*4;g.strokeStyle=HC.d;g.lineWidth=2.8;g.beginPath();g.moveTo(x*.7,-13);g.lineTo(x,-4-lift);g.stroke();
  E(g,HC.w,x,-5-lift,2.8,1.6);E(g,HC.r,x,-1.6-lift,4,3.2);E(g,HC.rd,x,-.2-lift,4,1.6);if(lift>3)E(g,HC.so,x,-1.6-lift,3,2.6)}
 E(g,HC.b,0,-16,5.8,6.6);E(g,HC.d,0,-14,3,4);
 for(const k of[-1,1]){const y=-15-s*k*4,x=k*(9+abs(c)*1);g.strokeStyle=HC.s;g.lineWidth=2.4;g.beginPath();g.moveTo(k*4,-19);g.lineTo(k*8,-16);g.lineTo(x,y);g.stroke();E(g,HC.w,x,y,3.2)}
 const h=o.tilt||0;g.translate(0,-29);g.rotate(h);
 for(const k of[-1,1]){P(g,HC.b,g=>{g.moveTo(k*2,-7);g.quadraticCurveTo(k*5,-15,k*7.4,-14.4);g.quadraticCurveTo(k*9.6,-10,k*8.4,-4)});P(g,HC.d,g=>{g.moveTo(k*4.6,-9);g.lineTo(k*7,-13);g.lineTo(k*7.6,-8)})}
 E(g,HC.b,0,0,10.4,9.8);P(g,HC.l,g=>g.ellipse(-2,-6.4,5,1.8,-.2,0,TAU));
 for(const[x,y,w,l]of[[-10,0,4.4,9],[10,0,4.4,9],[-5.5,3,4.2,10],[5.5,3,4.2,10],[0,0,4.6,14]]){const sw=s*1.4;P(g,HC.d,g=>{g.moveTo(x-w,y-3);g.quadraticCurveTo(x-w*.8,y+l*.6,x*1.35+sw,y+l+1);g.quadraticCurveTo(x+w*.8,y+l*.6,x+w,y-3)});P(g,HC.b,g=>{g.moveTo(x-w+1,y-4);g.quadraticCurveTo(x-w*.7,y+l*.5,x*1.35+sw,y+l-1);g.quadraticCurveTo(x+w*.6,y+l*.5,x+w-1.2,y-4)});P(g,HC.t,g=>{g.moveTo(x*1.35+sw,y+l+1.6);g.lineTo(x*1.3-1.8,y+l-4);g.lineTo(x*1.3+1.8,y+l-4)})}
})}
function bakeHero(){const H={};
 const st=[-1,-13,.05,0,.5,1.1,-.5,.3,.22,-.1,0,-.3,-.15,0];
 const mod=(p,o)=>{p=p.slice();for(const k in o)p[k]+=o[k];return p};
 H.idle=[0,1,2,1].map((k,i)=>heroPose(mod(st,{1:k*.35,4:k*.06,3:k*.02}),{eye:'open'}));H.idle.push(heroPose(st,{eye:'blink'}));
 H.bored=[0,1].map(k=>heroPose(mod(st,{3:-.25,4:1.4+k*.2,5:1.5}),{eye:'open',ly:-1}));
 // looking up: a dip, a stretch, then right up on his toes arms thrown back. Down: he folds, hands on his knees, nose over the edge
 H.lookUp=[[-1,-12.2,.16,.12,.7,1.4,-.3,.5,.45,-.35,0,-.3,-.5,0],[-1,-13.4,-.1,-.3,.9,1.3,-.5,.1,.22,-.1,0,-.3,-.15,0],[-1.5,-14.2,-.26,-.62,-.55,-.05,-1.1,-.6,.2,.06,.28,-.24,.02,.34],[-1.5,-14.8,-.3,-.74,-.75,-.3,-1.3,-.9,.18,.06,.4,-.22,.02,.46],[-1.5,-14.5,-.29,-.7,-.65,-.18,-1.2,-.75,.18,.06,.36,-.22,.02,.4]].map((p,i)=>heroPose(p,{eye:i?'wide':'open',ly:i?-1.5:0,lx:i>1?-.6:0,q:[0,-1.4,-3,-3.6,-2.8][i],hand:i>1?'open':0,sq:[.95,1.03,1.05,1.06,1.05][i]}));
 H.lookDown=[[-1,-12,.2,.1,.6,.9,-.2,.4,.5,-.4,0,-.3,-.55,0],[-2,-9.6,.62,.24,.5,.5,.2,.3,1.1,-.85,0,.5,-1.2,0],[-3.4,-8.2,.98,.16,.62,.1,.35,0,1.35,-1.05,0,.8,-1.45,0],[-3.6,-7.8,1.04,.24,.62,.06,.35,-.04,1.4,-1.08,0,.85,-1.5,0],[-3.4,-8.1,1,.14,.62,.1,.35,0,1.36,-1.05,0,.8,-1.46,0]].map((p,i)=>heroPose(p,{eye:i>1?'wide':'open',ly:i?1.3:.6,lx:i>1?.5:0,q:[1,3,4.4,5,4][i],sq:i===1?.94:1}));
 H.gaze=H.lookUp.slice(3);const cyc=(n,f)=>Array.from({length:n},(_,i)=>f(i/n*TAU));
 H.walk=cyc(8,t=>{const s=sin(t),c=cos(t);return heroPose([-1,-12.6-abs(c)*1.5,.18+abs(s)*.06,-.04-abs(s)*.06,-s*.9+.1,-s*.8+.9,s*.9,s*.8+.7,s*.75,s*.6-.25-max(0,c)*.7,max(0,-s)*.5-.1,-s*.75,-s*.6-.25-max(0,-c)*.7,max(0,s)*.5-.1])});
 // he pushes off, hangs, and drops into the next stride: the body dips and stretches, the head stays level, the quills arrive late
 H.run=cyc(12,t=>{const s=sin(t),c=cos(t),air=abs(c),hit=abs(s),lag=sin(2*t-1.1);return heroPose([-2+lag*.5,-12.1-air*3.6,.56+hit*.16-air*.06,-.3-hit*.15+air*.05,-s*1.5-.25,-s*1.15+1.55,s*1.5-.25,s*1.15+1.45,s*1.42+.22,s*1-.4-max(0,c)*1.7,max(0,-s)*1.1-.15,-s*1.42+.22,-s*1-.4-max(0,-c)*1.7,max(0,s)*1.1-.15],{eye:'focus',q:1.6+lag*2.2,sq:1+(air-.55)*.11})});
 H.dash=cyc(4,t=>{const S=60,fl=sin(t);const base=heroPose([-3+cos(t)*.6,-14-abs(fl)*.9,.92+fl*.05,-.6-fl*.06,-1.75+fl*.22,-1.45+fl*.34,-2-fl*.22,-1.4-fl*.3,.1,.1,0,.1,.1,0],{eye:'focus',q:2.8+fl*1.8,hand:'open',handB:'open'});
  const c=mkCanvas(S,S),g=c.getContext('2d');g.drawImage(base,0,0);g.clearRect(16,41,34,19);
  const w=pixelate(S,S,g=>{g.translate(31,47);g.rotate(-.06);for(const[k,cx]of[[0,-7],[1,7]]){E(g,k?HC.r:HC.rd,cx,0,8.6,5.4);E(g,'#5a0f3a',cx,0,5,2.4);for(let i=0;i<3;i++){const a=t+k*1.5+i*TAU/3;E(g,i?HC.rl:HC.w,cx+cos(a)*6.6,sin(a)*4,2.2,1.3,a+1.5)}}});g.drawImage(w,0,0);return c});
 H.ball=Array.from({length:8},(_,k)=>heroBall(k));
 H.skid=[0,1].map(k=>heroPose([2,-11,-.55,.45,1.4,1.7+k*.2,1.1,1.5,1.1,1.0,-.2,-.2,-1,0.1],{eye:'wide',mouth:'open',hand:'open'}));
 H.up=[0,1].map(k=>heroPose([0,-15,.02,-.3,2.7+k*.12,2.9,-2.6,-2.9,.25,-.5,.7,-.1,-.7,.8],{eye:'focus',ly:-1,q:-2+k,hand:'open'}));
 H.fall=[0,1].map(k=>heroPose([0,-15,.1,.1,1.5+k*.25,1.9+k*.3,-2-k*.3,-2.4,.8,-.4,.2,-.2,-.9,.4],{eye:'wide',ly:1,q:2.6+k,hand:'open'}));
 H.hurt=[heroPose([0,-16,-.7,.2,2.1,2.4,1.6,2,1.2,.8,-.5,.7,.2,-.4],{eye:'shut',mouth:'open',hand:'open'})];
 H.surf=[0,1].map(k=>heroPose([-1,-10-k*.5,.3,-.1,1.75+k*.1,1.9,-1.8-k*.1,-1.6,1.05,-.35,.1,-.85,-.95,.1],{eye:'focus',hand:'open'}));
 H.crouch=[heroPose([-1,-9,.6,.2,.9,1.6,.3,1.2,1.3,-.9,0,.8,-1.4,0],{eye:'focus',ly:1})];
 H.fly=[0,1].map(k=>heroPose([-6,-17,1.25,-.8,1.75,1.65,-1,-.6,-1.35-k*.12,-1.5,-1.1,-1.2,-1.7+k*.15,-1.2],{eye:'focus',q:-1+k}));
 H.conduct=Array.from({length:8},(_,k)=>{const a=k/8*TAU;return heroPose([-1,-13,.02,-.12*cos(a)*0-.08,a,a,-.7,-.2,.3,.1,0,-.35,-.2,0],{eye:'wide',lx:sin(a),ly:cos(a),hand:'point'})});
 H.win=[0,1].map(k=>heroPose([-1,-13-k*.4,0,-.1,1.7,2.9+k*.15,-.9,1.1,.3,.05,0,-.45,-.1,0],{eye:'focus',hand:'point'}));
 H.sleep=[0,1].map(k=>heroPose([-4,-6,-.35,.5+k*.03,.9,1.7,.4,1.2,1.45,1.0,-.5,1.6,.7,-.4],{eye:'shut',mouth:'o',sq:1-k*.015}));
 // fists and feet
 H.guard=[0,1].map(k=>heroPose([-1,-12.5-k*.5,.22,-.08,1.1,2.5+k*.1,.5,2.2,.6,-.1,0,-.7,-.5,.1],{eye:'focus'}));
 H.punch=[heroPose([2,-12.5,.5,-.34,1.62,1.58,-1.1,.4,.95,.1,0,-.8,-.95,.3],{eye:'focus',mouth:'open',q:2}),heroPose([1,-12.5,.3,-.2,-.9,.5,1.62,1.6,.7,0,0,-.9,-.7,.3],{eye:'focus',mouth:'open',q:1})];
 H.kick=[heroPose([0,-14,-.62,.5,-.9,.2,-1.2,-1.6,1.72,1.66,-1.1,-.25,-.35,.1],{eye:'focus',mouth:'open',q:1}),heroPose([0,-14,-.3,.25,1.2,2.2,-1.1,-1.5,1.2,.2,-.4,-.3,-.5,.1],{eye:'focus'})];
 H.upper=[heroPose([0,-17,-.12,-.3,2.9,3.05,-.5,.5,.5,-.7,.4,-.5,-1.1,.7],{eye:'focus',ly:-1,mouth:'open',q:-1})];
 H.axe=[heroPose([0,-16,-.3,.45,-1,-1.5,-1.5,-2,1.1,.9,-.6,-.6,-1.5,.6],{eye:'focus',ly:1,mouth:'open',q:3}),heroPose([0,-16,-.5,.4,1.5,2.4,-1.3,-1.9,2.5,2.6,-2,-.4,-1,.4],{eye:'focus',ly:1})];
 H.back=cyc(8,t=>heroBack(t/TAU));H.backL=cyc(8,t=>heroBack(t/TAU,{tilt:-.25}));H.backR=cyc(8,t=>heroBack(t/TAU,{tilt:.25}));
 return H}
