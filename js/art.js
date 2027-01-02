'use strict';
const A={}; // every baked picture lives here
// ---------- terrain materials: f(x,y,depth) -> colour ----------
const C=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,Array.isArray(v)?v.map(u32):u32(v)]));
const QC=C({pat:['#4a3596','#33267a','#2a5a8c','#8c3a7c','#3d2d88','#2b2068'],hi:['#7a62cc','#5544a6','#4f94bd','#cb669c','#6a55bd','#4a3b98'],st:'#c9b8ff',seam:'#191246',dark:'#140e38',mid:'#241a58',g0:'#d6ffe6',g1:'#5cf0bc',g2:'#25b7a4',g3:'#157488',sh:'#1a1247'});
const BC=C({pat:['#8a2f4c','#23476e','#2f6456','#a06a34','#533a78','#2c3560','#6d2a5e'],hi:['#c75a6e','#4a82ab','#5aa184','#d9a45a','#8463b2','#4d5e9c','#a6538a'],lo:['#571a38','#142c50','#1a4240','#6b4024','#33225a','#1a2044','#421741'],gold:'#ffd070',seam:'#0d0c26',dark:'#0f0d2c',mid:'#1b1842',p0:'#fffbe8',p1:'#f6e3b8',p2:'#cda878',ink:'#120e34',ink2:'#3a2f86'});
function quilt(x,y,d){
 const e=vnoise(x*.16,3)*3,sc=9+abs(sin(x*.2))*5+e;
 if(d<1)return QC.g0;if(d<4+((x*7>>2)&1))return QC.g1;if(d<sc-3)return QC.g2;if(d<sc)return QC.g3;if(d<sc+3)return QC.sh;
 const px=x>>5,py=y>>5,i=x&31,j=y&31,h=hash(px,py),k=(px+py&1)?(h<.22?2:h<.34?3:0):(h<.12?5:h<.2?3:1);
 let c=QC.pat[k],m=floor(hash(px+91,py+17)*7),a=i-15.5,b=j-15.5,lit=0;
 if(m===0)lit=((i+j)>>2&3)===0;else if(m===1)lit=((i>>3)+(j>>3)&1)&&(i&7)>1&&(i&7)<6&&(j&7)>1&&(j&7)<6;
 else if(m===2)lit=a*a+b*b<74&&(a-4)*(a-4)+(b+2)*(b+2)>58;else if(m===3)lit=abs(a)+abs(b)<9||(abs(a)<2&&abs(b)<13)||(abs(b)<2&&abs(a)<13);
 else if(m===4)lit=(j>>2&1)&&((i+(j>>2)*2)&7)<5;else if(m===5)lit=abs(abs(a)+abs(b)-10)<2;
 if(lit)c=QC.hi[k];
 if(i===0||j===0)c=QC.seam;else if((i===2||j===2||i===30||j===30)&&((i+j)>>1&1))c=mix32(QC.hi[k],QC.st,.35);
 const t=(d-34)/170;if(t>0&&bayer(x,y)<t)c=mix32(c,QC.mid,.62);if(d>120&&bayer(x+1,y+2)<(d-120)/200)c=QC.dark;return c}
function books(x,y,d){
 const drip=13+vnoise(x*.21,8)*4+(hash(x>>3,5)>.62?abs((x&7)-3.5)<2?vnoise(x>>3,2)*22:0:0);
 if(d<2)return BC.p0;if(d<9)return(d>>1)%2?BC.p1:BC.p0;if(d<10+(x>>2&1))return BC.p2;if(d<drip)return (x&7)===3&&d<drip-4?BC.ink2:BC.ink;
 const row=floor(y/16),off=floor(hash(row,1)*60),w=42+floor(hash(row,4)*26),u=((x+off)%w+w)%w,n=floor((x+off)/w),k=floor(hash(n,row)*7),j=((y%16)+16)%16;
 let c=BC.pat[k];if(j===0||u===0)c=BC.seam;else if(j<3||u===1)c=BC.hi[k];else if(j>12||u===w-1)c=BC.lo[k];
 if(j>0&&(u===6||u===8||u===w-7||u===w-9))c=BC.gold;else if(hash(n,row+50)>.5&&j>5&&j<11&&u>14&&u<w-15)c=(j===6||j===10||u<16||u>w-17)?BC.gold:(j===8&&(u&3)?BC.gold:BC.lo[k]);
 const t=(d-40)/170;if(t>0&&bayer(x,y)<t)c=mix32(c,BC.mid,.66);if(d>130&&bayer(x+1,y+2)<(d-130)/200)c=BC.dark;return c}
const MAT={quilt,books};

// ---------- skies ----------
const SKY={
 lull:['#0b0a34','#151352','#232076','#3b3096','#6a46a8','#a75fa8','#e28a9c','#ffc49a'],
 ink:['#04101f','#071d38','#0a2f52','#0f4869','#17667a','#2b8c88','#6fb893','#d2dca0'],
 bell:['#1a0626','#360a3c','#5c1048','#8c1d4c','#c0384c','#ea6448','#ff9d55','#ffd98a'],
 blot:['#02020a','#070616','#0e0a28','#1a0f3e','#2e1458','#541a6a','#8c2470','#d8407a'],
 dawn:['#27409a','#4a68c4','#7f93dc','#b7b2e8','#edc3dd','#ffd2bd','#ffe3a6','#fff4cf']};
function skyCanvas(cols,h=360){const p=new PX(64,h),c=cols.map(u32),n=c.length-1;p.shade((x,y)=>{const t=(y/(h-1))**1.25*n,i=min(n-1,floor(t));return bayer(x,y)<t-i?c[i+1]:c[i]});return p.canvas()}
function tileFill(p,x,y,c){p.set(((x%p.w)+p.w)%p.w,y,c)}
function cloudLayer(w,h,seed,cols,dens){const p=new PX(w,h),c=cols.map(u32);
 for(let i=0;i<w/dens;i++){const x=hash(i,seed)*w,y=h*.35+hash(i,seed+1)*h*.35,r=14+hash(i,seed+2)*26;for(let k=0;k<7;k++){const cx=x+(k-3)*r*.62,rr=r*(1-abs(k-3)*.2),cy=y+abs(k-3)*4;for(let yy=floor(cy-rr);yy<h;yy++)for(let xx=floor(cx-rr);xx<=cx+rr;xx++){const a=(xx-cx)/rr,b=(yy-cy)/(yy<cy?rr:rr*1.5),q=a*a+b*b;if(q<=1){const l=(-b*.9-a*.35)+bayer(xx,yy)*.35;if(yy>h-46&&bayer(xx,yy)<(yy-h+46)/46)continue;const f=(yy-cy)/60+bayer(xx,yy)*.4;tileFill(p,xx,yy,f>.75?c[3]:l>.95?c[0]:l>.55?c[1]:c[2])}}}}
 return p.canvas()}
function surreal(w,h,seed,cols,kind){const p=new PX(w,h),[a,b,li,gl]=cols.map(u32),gy=x=>h*.62+sin(x/w*TAU)*14+sin(x/w*TAU*3+seed)*9;
 const put=(x,y,c)=>tileFill(p,floor(x),floor(y),c),box=(x,y,ww,hh,c)=>{for(let j=0;j<hh;j++)for(let i=0;i<ww;i++)put(x+i,y+j,c)};
 const disc=(x,y,r,c,f)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&(!f||f(i,j)))put(x+i,y+j,c)};
 if(kind==='lull')for(let i=0;i<6;i++){const x=(i+.3+hash(i,seed)*.4)*w/6,y=gy(x),t=(i+floor(seed))%6;
  if(t===0){const H=96;box(x-15,y-H,30,H+20,a);box(x-19,y-H-4,38,5,b);for(let k=0;k<16;k++)box(x-16+k,y-H-4-k,32-k*2,1,a);disc(x,y-H+18,11,gl);disc(x,y-H+18,9,li);box(x,y-H+10,1,9,a);box(x,y-H+18,6,1,a);box(x-6,y-H+40,12,34,b);box(x-1,y-H+40,1,22,li);disc(x,y-H+64,4,li)}
  if(t===1){for(let k=0;k<11;k++){box(x-44+k*9,y-6-k*8,10,4,b);box(x-44+k*9,y-6-k*8,10,1,li);box(x-41+k*9,y-6-k*8,1,8,a)}box(x+54,y-118,20,30,a);box(x+56,y-116,16,28,gl);box(x+56,y-116,7,28,b);}
  if(t===2){box(x-34,y-30,4,40,a);box(x+34,y-52,5,62,a);disc(x-32,y-33,3,li);disc(x+36,y-55,4,li);box(x-32,y-24,68,12,b);box(x+14,y-30,20,7,li);for(let k=0;k<60;k++){const s=sin(k*.4)*1.5;box(x-30+k,y-20+s,1,16,(k>>2&1)?a:b)}}
  if(t===3){box(x-1,y-70,3,80,a);for(let k=-26;k<=26;k++){const hh=sqrt(max(0,26*26-k*k))*.8;box(x+k,y-70-hh,1,hh-abs(sin(k*.36))*4+3,(floor((k+26)/9)&1)?b:a)}box(x-1,y-94,2,4,li)}
  if(t===4){box(x-1,y-88,4,98,a);disc(x+14,y-88,16,a,(i,j)=>i*i+j*j>150&&j<4);disc(x+27,y-78,7,gl);disc(x+27,y-78,5,li)}
  if(t===5){disc(x,y-58,24,b);disc(x-6,y-64,14,a);for(let k=0;k<5;k++)box(x-9+k*4,y-36,1,18,li);box(x-9,y-19,18,9,a)}}
 else for(let i=0;i<5;i++){const x=(i+.3+hash(i,seed)*.4)*w/5,y=gy(x),t=(i+seed)%5;
  if(t===0){box(x-30,y-46,60,60,a);disc(x,y-46,30,b);disc(x-7,y-52,18,a);for(let k=0;k<50;k++)box(x+4+k*.6,y-66-k*.62,7,7,k>42?li:a);box(x-24,y-24,8,12,gl);box(x-6,y-24,8,12,gl);box(x+12,y-24,8,12,gl)}
  if(t===1){for(let r=14;r<52;r+=12)for(let k=0;k<260;k++){const an=k/260*TAU;put(x+cos(an)*r,y-70+sin(an)*r*.42-cos(an)*r*.3,r===26?li:b)}disc(x,y-70,8,gl);disc(x+38,y-82,4,li);disc(x-24,y-60,5,b);box(x-1,y-62,3,80,a)}
  if(t===2){for(let k=0;k<9;k++){const ww=50-k*3+hash(k,seed)*10;box(x-ww/2+sin(k*2)*5,y-8-k*10,ww,9,k&1?a:b);box(x-ww/2+sin(k*2)*5,y-8-k*10,ww,1,li)}}
  if(t===3){disc(x,y-52,34,b,(i,j)=>{const an=atan2(j,i),r=hypot(i,j);return r>12&&(r<27||sin(an*10)>0)});disc(x,y-52,6,li)}
  if(t===4){for(let k=0;k<70;k++){const ww=3+smooth(k/70)*11;box(x-ww/2,y-100+k*1.5,ww,2,k&8?a:b)}disc(x,y-104,7,gl);disc(x,y-104,4,li)}}
 for(let x=0;x<w;x++){const y0=floor(gy(x));for(let y=y0;y<h;y++){const d=y-y0;let c=d<2?li:a;if(kind==='lull'&&d>=2){const u=floor((x+d*.4)/22),v=floor(d/18);c=(u+v&1)?a:b;if((x+floor(d*.4))%22===0&&(y&2))c=li}else if(d>=2)c=(floor(d/9)&1)?a:b;if(bayer(x,y)<d/90)c=a;p.set(x,y,c)}}
 return p.canvas()}
function moonSprite(R,cols){const c=cols.map(u32),p=new PX(R*2+2,R*2+2),cr=[[-.5,-.45,.2],[.35,-.62,.12],[.62,.1,.15],[-.68,.2,.13],[.1,.68,.17],[-.25,.72,.09],[.55,.55,.1],[-.1,-.72,.08]];
 p.ell(R+1,R+1,R,R,c[1],(a,b,x,y)=>{const l=a*.62+b*.5+bayer(x,y)*.22;let k=l>.62?3:l>.3?2:l<-.55?0:1;for(const[u,v,r]of cr){const q=hypot(a-u,b-v);if(q<r)k=min(3,k+(a-u+b-v<-r*.4?2:1))}p.set(x,y,c[k]);return false});return p.canvas()}
const eyePX=new PX(92,56);let eyeC;
function moonEye(open,lx,ly,cols){const p=eyePX;p.d.fill(0);const[li,sh,iris,dk]=cols;if(open<.07)open=0;const oy=open*24;
 for(let x=0;x<92;x++){const a=(x-46)/44;if(abs(a)>1)continue;const e=sqrt(1-a*a),up=28-e*oy,lo=28+e*(open>.05?oy*.8:0);
  for(let y=floor(up);y<=lo&&open;y++){const dx=x-46-lx*17,dy=y-28-ly*9,r=hypot(dx,dy);let c=li;if(r<19)c=r<8?dk:(r>17?dk:(bayer(x,y)<(r-8)/14?iris:mix32(iris,li,.35)));if(hypot(dx+6,dy+7)<4)c=0xffffffff;if(y<up+4&&c===li)c=sh;p.set(x,y,c)}
  for(let k=0;k<3;k++)p.set(x,floor(open>.05?up:28+e*9)-k+1,dk);if((x%11)===5&&abs(a)<.9)for(let k=0;k<7;k++)p.set(x+(a*k*.7),(open>.05?up:28+e*9)+(open>.05?-k:k),dk)}
 if(!eyeC){eyeC=mkCanvas(92,56)}eyeC.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(p.d.buffer),92,56),0,0);return eyeC}

// ---------- creatures and things ----------
function bakeThings(){
 A.ring=Array.from({length:8},(_,k)=>{const w=abs(cos(k/8*PI));return pixelate(18,18,g=>{g.translate(9,9);g.scale(max(.16,w),1);g.lineWidth=3;g.strokeStyle='#ffb020';g.beginPath();g.arc(0,0,6,0,TAU);g.stroke();g.lineWidth=1.3;g.strokeStyle='#fff4b0';g.beginPath();g.arc(-.4,-.4,6,2.6,5);g.stroke();g.strokeStyle='#c4611a';g.beginPath();g.arc(.4,.5,6.4,.1,1.8);g.stroke()},{outline:'#5a2410'})});
 A.phring=pixelate(18,18,g=>{g.translate(9,9);g.lineWidth=1.4;g.strokeStyle='#7fe9ff';g.setLineDash([2,2]);g.beginPath();g.arc(0,0,6,0,TAU);g.stroke()},{outline:null});
 A.sheep=[0,1].map(k=>pixelate(44,40,g=>{g.translate(22,20);for(const x of[-7,-3,5,9]){g.strokeStyle='#2a1c4a';g.lineWidth=2.6;g.beginPath();g.moveTo(x,6);g.lineTo(x+(k?1.5:-1.5)*(x%2?1:-1),14);g.stroke()}
  E(g,'#aab4ea',0,2,14,9.5);for(let i=0;i<9;i++){const a=i/9*TAU;E(g,sin(a)>.3?'#aab4ea':'#e4e8ff',cos(a)*11+1,sin(a)*7-1,5.4)}E(g,'#f8f8ff',0,-3,10,6);E(g,'#ffffff',-3,-6,4,2.5);
  E(g,'#2f2050',-13,-1+k*.5,6,5);E(g,'#4a3576',-14,-3+k*.5,4,2);E(g,'#2f2050',-8,-4+k,3.4,1.6,.6);E(g,'#f8f8ff',-11,-6,4,2.6);g.strokeStyle='#ffd45c';g.lineWidth=1.1;g.beginPath();g.arc(-15,-1.2+k*.5,1.6,.2,PI-.2);g.stroke();E(g,'#ff8fa8',-17.6,1.4+k*.5,1.2,.9)}));
 A.moth=[0,1,2,1].map(k=>pixelate(44,40,g=>{g.translate(22,20);const f=[-.9,-.1,.7][k];for(const s of[1,-1]){g.save();g.scale(s,1);g.rotate(f*.5);P(g,'#5e3aa8',g=>{g.moveTo(3,0);g.quadraticCurveTo(12,-16,19,-9);g.quadraticCurveTo(20,0,4,4)});P(g,'#c86ad8',g=>{g.moveTo(6,-1);g.quadraticCurveTo(13,-11,16.5,-7);g.quadraticCurveTo(16,-1,6,1)});E(g,'#ffe17a',12.6,-5.6,2.2);P(g,'#46278a',g=>{g.moveTo(3,2);g.quadraticCurveTo(15,4,11,12);g.quadraticCurveTo(5,12,2,6)});g.restore()}
  E(g,'#ffcf4a',0,-1,6.4,7);E(g,'#fff6c4',-1.4,-2.8,3.4,4);P(g,'#8890b8',g=>g.rect(-3,5,6,6));P(g,'#c8d0f0',g=>{g.rect(-3,6,6,1.2);g.rect(-3,8.6,6,1.2)});E(g,'#0c0a2c',-3,-1,1.2,1.8);E(g,'#0c0a2c',2.4,-1,1.2,1.8);g.strokeStyle='#0c0a2c';g.lineWidth=1.1;g.beginPath();g.moveTo(-5,-4.4);g.lineTo(-1.8,-3);g.moveTo(4.4,-4.4);g.lineTo(1.2,-3);g.stroke()}));
 A.snail=[0,1].map(k=>pixelate(44,34,g=>{g.translate(22,30);P(g,'#17103e',g=>{g.moveTo(-17-k,0);g.quadraticCurveTo(-16,-8,-8,-6);g.lineTo(12,-5);g.quadraticCurveTo(17+k*2,-3,19+k,0)});E(g,'#17103e',-14-k,-9,4,5.4);E(g,'#fff',-15.6-k,-11,1.9,2.4);E(g,'#f2314f',-16-k,-10.6,.9,1.4);P(g,'#4434a0',g=>g.ellipse(-4,-1.4,11,1,0,0,TAU));
  for(let i=0;i<5;i++){const a=PI+.35+i*.6;P(g,'#e8ecff',g=>{g.moveTo(3+cos(a-.2)*10,-9+sin(a-.2)*9);g.lineTo(3+cos(a)*18,-9+sin(a)*17);g.lineTo(3+cos(a+.2)*10,-9+sin(a+.2)*9)})}
  E(g,'#2c8fa8',3,-9,11,9.6);g.strokeStyle='#8ff0e0';g.lineWidth=1.8;g.beginPath();for(let i=0;i<30;i++){const a=i*.36,r=8.4-i*.27;g.lineTo(3+cos(a)*r,-9+sin(a)*r)}g.stroke()}));
 A.owl=[0,1,2].map(k=>pixelate(40,46,g=>{g.translate(20,24);E(g,'#6d4a2a',0,4,12,14);E(g,'#a87a42',0,7,8,10);for(let i=0;i<6;i++)E(g,'#6d4a2a',-4+(i%3)*4,3+(i/3|0)*6,1.4,1);E(g,'#4a2f1e',-11,5,4,9,.2);E(g,'#4a2f1e',11,5,4,9,-.2);P(g,'#4a2f1e',g=>{g.moveTo(-12,-6);g.lineTo(-11,-18);g.lineTo(-2,-10);g.lineTo(2,-10);g.lineTo(11,-18);g.lineTo(12,-6)});
  for(const s of[-1,1]){E(g,k?'#fff3a0':'#38231a',s*5.4,-5,5);if(k){E(g,k===2?'#ff5a3c':'#ffb020',s*5.4,-5,3.2);E(g,'#0c0a2c',s*5.4,-5,1.5)}else{g.strokeStyle='#d9a45a';g.lineWidth=1.2;g.beginPath();g.arc(s*5.4,-6,3,.3,PI-.3);g.stroke()}}P(g,'#ffc83d',g=>{g.moveTo(-1.8,-2);g.lineTo(1.8,-2);g.lineTo(0,2)});P(g,'#ffc83d',g=>{g.rect(-6,17,4,2.4);g.rect(2,17,4,2.4)})}));
 A.orb=[0,1].map(k=>pixelate(18,18,g=>{g.translate(9,9);E(g,'#17103e',0,0,6);E(g,'#6a3fd0',-1.5,-1.5,3);E(g,'#ff6ac0',-2,-2,1.4);E(g,'#17103e',(k?5:-5),5,1.8)},{outline:'#ff6ac0'}));
 A.pillow=[0,1].map(k=>pixelate(52,30,g=>{g.translate(26,28);const h=k?16:9;P(g,'#a86ad0',g=>g.roundRect(-20,-6,40,6,2));P(g,'#fff4fa',g=>{g.moveTo(-23,-5);g.quadraticCurveTo(-18,-h,-22,-h-3);g.quadraticCurveTo(0,-h-1-(k?6:-1),22,-h-3);g.quadraticCurveTo(18,-h,23,-5);g.quadraticCurveTo(0,-3,-23,-5)});P(g,'#d5c4f2',g=>{g.moveTo(-21,-5);g.quadraticCurveTo(0,-9,21,-5);g.quadraticCurveTo(0,-3,-21,-5)});for(const x of[-9,0,9])E(g,'#ff7ab0',x,-h+(k?1:2),2.2,1.6)}));
 A.boost=[0,1,2].map(k=>pixelate(52,16,g=>{g.translate(26,14);P(g,'#241a6a',g=>g.roundRect(-24,-5,48,6,3));for(let i=0;i<3;i++)P(g,i===k?'#ffffff':'#3fd6ff',g=>{const x=-15+i*13;g.moveTo(x-4,-5);g.lineTo(x+2,-5);g.lineTo(x+8,-1.6);g.lineTo(x+2,1);g.lineTo(x-4,1);g.lineTo(x+2,-1.6)})}));
 A.lamp=[0,1].map(k=>pixelate(34,64,g=>{g.translate(17,62);P(g,'#4a55a8',g=>{g.rect(-2,-44,4,44);g.roundRect(-9,-4,18,5,2)});P(g,'#8f9cf0',g=>g.rect(-1.4,-44,1.4,40));P(g,k?'#ffe27a':'#38407e',g=>{g.arc(0,-50,9,0,TAU)});P(g,k?'#fffbd8':'#5a64b0',g=>g.ellipse(-2.4,-52.6,3.6,3.2,0,0,TAU));P(g,k?'#ff9a3c':'#2a3068',g=>{g.arc(4,-48,4.4,0,TAU)});P(g,'#4a55a8',g=>{g.rect(-6,-42,12,3);g.moveTo(-6,-58);g.lineTo(0,-63);g.lineTo(6,-58)})}));
 A.star=[0,1,2,3].map(k=>pixelate(26,26,g=>{g.translate(13,13);const c=k>1?'#ffe27a':'#7a8cf0',R=k>1?10:6+k,r=k>1?4:2;P(g,c,g=>{for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i&1?r:R;g.lineTo(cos(a)*q,sin(a)*q)}});if(k>1)E(g,'#fffbe0',0,0,3+k*.4)},{outline:k>1?'#a35a10':'#2a2470'}));
 A.jar=pixelate(26,32,g=>{g.translate(13,30);P(g,'#c8f4ff',g=>g.roundRect(-9,-19,18,19,5));P(g,'#3f6cf5',g=>g.roundRect(-7.4,-13,14.8,11.6,3.6));P(g,'#7ff0ff',g=>{g.rect(-7,-13,14,2);g.ellipse(-3,-7,1.6,2.6,0,0,TAU)});P(g,'#d8925a',g=>g.roundRect(-6,-24,12,6,1.6));P(g,'#fff',g=>g.rect(-7,-17,2,9))});
 A.page=pixelate(26,30,g=>{g.translate(13,15);g.rotate(-.1);P(g,'#fff6dc',g=>{g.moveTo(-8,-11);g.lineTo(5,-11);g.lineTo(9,-7);g.lineTo(9,11);g.lineTo(-8,11)});P(g,'#cda878',g=>{g.moveTo(5,-11);g.lineTo(5,-7);g.lineTo(9,-7)});g.strokeStyle='#f2314f';g.lineWidth=1.4;g.beginPath();for(let i=0;i<22;i++)g.lineTo(cos(i*.5)*i*.3,sin(i*.5)*i*.3+1);g.stroke()});
 // scenery
 const fl=(c,l,h)=>pixelate(30,54,g=>{g.translate(15,54);g.strokeStyle='#157488';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-5,-h*.6,3,-h);g.stroke();E(g,'#25b7a4',-4,-h*.35,4,1.6,-.6);P(g,c,g=>{g.moveTo(-4,-h+1);g.quadraticCurveTo(-7,-h+10,-5,-h+14);g.lineTo(-2,-h+11);g.lineTo(1.6,-h+15);g.lineTo(5,-h+11);g.lineTo(8.6,-h+14);g.quadraticCurveTo(10,-h+8,6,-h+1);g.quadraticCurveTo(1,-h-5,-4,-h+1)});E(g,l,1,-h+7,3,4)});
 A.deco={lull:[fl('#ff7ab0','#ffe9b8',34),fl('#6ea0ff','#e0fbff',26),fl('#ffb648','#fffbd0',42),
  pixelate(40,34,g=>{g.translate(20,34);P(g,'#fff0dc',g=>{g.roundRect(-4,-14,8,14,2);g.roundRect(9,-8,5,8,2)});P(g,'#e0406c',g=>{g.ellipse(0,-14,14,11,0,PI,TAU)});P(g,'#8a2f8c',g=>g.ellipse(11.5,-8,7,6,0,PI,TAU));for(const[x,y,r]of[[-7,-18,2.4],[2,-21,2.6],[8,-16.5,1.8]])E(g,'#ffe9d0',x,y,r)}),
  pixelate(30,26,g=>{g.translate(15,26);for(const[a,l]of[[-.8,14],[-.4,20],[0,23],[.4,18],[.8,13]])P(g,a%.8?'#25b7a4':'#5cf0bc',g=>{g.moveTo(sin(a)*2-2,0);g.quadraticCurveTo(sin(a)*l*.4,-l*.7,sin(a)*l,-cos(a)*l);g.quadraticCurveTo(sin(a)*l*.6+2,-l*.4,3,0)})}),
  pixelate(26,72,g=>{g.translate(13,72);P(g,'#9a5a34',g=>g.rect(-3,-56,6,56));P(g,'#d8925a',g=>g.rect(-3,-56,2,56));for(const y of[-12,-34,-54]){E(g,'#9a5a34',0,y,5.4,3);E(g,'#d8925a',-1,y-1,3.4,1.4)}E(g,'#ffc83d',0,-63,6);E(g,'#fff4b0',-2,-65,2)})],
 ink:[pixelate(46,40,g=>{g.translate(23,40);for(let i=0;i<4;i++){const w=16-i*2.4,o=[0,2,-2,1][i];P(g,['#8a2f4c','#23476e','#a06a34','#2f6456'][i],g=>g.roundRect(-w+o,-8-i*8,w*2,8,1.4));P(g,'#f6e3b8',g=>g.rect(-w+o+4,-6-i*8,w*2-4,4))}}),
  pixelate(36,58,g=>{g.translate(18,58);P(g,'#c88a3c',g=>{g.rect(-1.6,-34,3.2,34);g.roundRect(-9,-4,18,4,2)});g.strokeStyle='#ffd070';g.lineWidth=2;g.beginPath();g.ellipse(0,-42,14,6,-.5,0,TAU);g.stroke();E(g,'#2b8c88',0,-42,8.6);E(g,'#7fe0c0',-2.6,-45,4,3);E(g,'#ffd070',12,-48,2.6)}),
  pixelate(24,44,g=>{g.translate(12,44);P(g,'#fff6dc',g=>g.roundRect(-4.6,-24,9.2,24,2));P(g,'#cda878',g=>{g.rect(1.6,-20,2.6,20)});P(g,'#ff9a3c',g=>{g.moveTo(-4,-27);g.quadraticCurveTo(-4,-34,1,-42);g.quadraticCurveTo(5,-33,4,-28);g.quadraticCurveTo(0,-22,-4,-27)});E(g,'#fff6c4',0,-28.6,2,3.6)}),
  pixelate(34,40,g=>{g.translate(17,40);P(g,'#1a2044',g=>g.roundRect(-10,-14,20,14,4));P(g,'#4d5e9c',g=>g.rect(-7,-12,3,9));P(g,'#1a2044',g=>g.rect(-5,-18,10,5));g.save();g.translate(2,-14);g.rotate(.5);P(g,'#f4f6ff',g=>{g.moveTo(0,0);g.quadraticCurveTo(-8,-16,0,-26);g.quadraticCurveTo(7,-14,0,0)});g.strokeStyle='#9aa6d8';g.lineWidth=1;g.beginPath();g.moveTo(0,2);g.lineTo(0,-22);g.stroke();g.restore()})]};
 A.wall=pixelate(40,96,g=>{for(let i=0;i<6;i++){P(g,i&1?'#fff2d0':'#f6dfb0',g=>g.rect(2,2+i*15.4,36,15.4));g.strokeStyle='#cda878';g.lineWidth=1;g.beginPath();g.moveTo(3,2+i*15.4);g.lineTo(37,2+i*15.4);g.stroke()}g.strokeStyle='#a3123f';g.lineWidth=2.4;g.beginPath();g.moveTo(20,4);g.lineTo(12,26);g.lineTo(27,44);g.lineTo(14,64);g.lineTo(24,92);g.stroke();g.lineWidth=1.4;g.beginPath();g.moveTo(12,26);g.lineTo(4,34);g.moveTo(27,44);g.lineTo(36,52);g.moveTo(14,64);g.lineTo(5,74);g.stroke()});
 A.trap=pixelate(80,22,g=>{P(g,'#fff2d0',g=>g.rect(1,2,78,12));P(g,'#cda878',g=>g.rect(1,11,78,4));g.strokeStyle='#a3123f';g.lineWidth=1.8;g.beginPath();g.moveTo(4,4);g.lineTo(20,11);g.lineTo(33,4);g.lineTo(46,12);g.lineTo(60,5);g.lineTo(76,12);g.stroke()});
 const door=(l)=>pixelate(64,96,g=>{g.translate(32,96);P(g,'#8a5a2c',g=>g.roundRect(-30,-94,60,94,[30,30,2,2]));P(g,l?'#fff6c4':'#1b1548',g=>g.roundRect(-24,-88,48,88,[24,24,0,0]));P(g,'#ffd070',g=>{g.rect(-30,-50,4,4);g.rect(26,-50,4,4);g.rect(-2,-94,4,5)})});A.door=[door(0),door(1)];
 // alarm-clock boss
 A.clock=[0,1].map(k=>pixelate(96,96,g=>{g.translate(48,52);for(const s of[-1,1]){P(g,'#7a1230',g=>{g.moveTo(s*14,24);g.lineTo(s*28,40);g.lineTo(s*20,42);g.lineTo(s*8,28)});E(g,'#ffc83d',s*25,-29,13,12);P(g,'#c4611a',g=>{g.ellipse(s*27,-25,10,8,0,0,TAU)});E(g,'#ffc83d',s*23,-31,9,8);E(g,'#fff4b0',s*20,-35,4,2.6);E(g,'#c4611a',s*30,-39,3)}
  g.strokeStyle='#8890b8';g.lineWidth=3;g.beginPath();g.moveTo(0,-30);g.lineTo(k?5:-5,-42);g.stroke();E(g,'#e4e8ff',k?6:-6,-43,4.4);
  E(g,'#a3123f',0,0,33);E(g,'#f2314f',-1.4,-1.6,31);E(g,'#ff8585',-10,-16,12,8,-.7);E(g,'#f2314f',-6,-11,13,9,-.7);E(g,'#fff6dc',0,0,25);E(g,'#ffe3b0',2,3,22);E(g,'#fff6dc',-1,-1,22);for(let i=0;i<12;i++){const a=i*TAU/12;E(g,'#3a1840',cos(a)*21,sin(a)*21,i%3?1:1.9)}}));
 A.clockB=[0,1].map(k=>pixelate(144,144,g=>{g.translate(72,78);g.scale(1.5,1.5);for(const s of[-1,1]){P(g,'#7a1230',g=>{g.moveTo(s*14,24);g.lineTo(s*28,40);g.lineTo(s*20,42);g.lineTo(s*8,28)});E(g,'#ffc83d',s*25,-29,13,12);P(g,'#c4611a',g=>{g.ellipse(s*27,-25,10,8,0,0,TAU)});E(g,'#ffc83d',s*23,-31,9,8);E(g,'#fff4b0',s*20,-35,4,2.6);E(g,'#c4611a',s*30,-39,3)}
  g.strokeStyle='#8890b8';g.lineWidth=3;g.beginPath();g.moveTo(0,-30);g.lineTo(k?5:-5,-42);g.stroke();E(g,'#e4e8ff',k?6:-6,-43,4.4);
  E(g,'#a3123f',0,0,33);E(g,'#f2314f',-1.4,-1.6,31);E(g,'#ff8585',-10,-16,12,8,-.7);E(g,'#f2314f',-6,-11,13,9,-.7);E(g,'#fff6dc',0,0,25);E(g,'#ffe3b0',2,3,22);E(g,'#fff6dc',-1,-1,22);for(let i=0;i<12;i++){const a=i*TAU/12;E(g,'#3a1840',cos(a)*21,sin(a)*21,i%3?1:1.9)}}));
 A.key=pixelate(34,28,g=>{g.translate(17,14);P(g,'#ffc83d',g=>{g.rect(-3,-2.4,16,4.8)});for(const s of[-1,1]){g.strokeStyle='#ffc83d';g.lineWidth=4;g.beginPath();g.ellipse(-6,s*6,6,4.6,0,0,TAU);g.stroke()}E(g,'#fff4b0',-9,-8,1.6)});
 const glow=(r,c,k=1)=>{const n=mkCanvas(r*2,r*2),g=n.getContext('2d'),q=rgb(c),im=g.createImageData(r*2,r*2);for(let y=0;y<r*2;y++)for(let x=0;x<r*2;x++){const d=1-hypot(x+.5-r,y+.5-r)/r;if(d>0){const a=floor((d*d*5+bayer(x,y)*.9))/5,i=(y*r*2+x)*4;im.data[i]=q[0];im.data[i+1]=q[1];im.data[i+2]=q[2];im.data[i+3]=min(255,a*150*k)}}g.putImageData(im,0,0);return n};
 A.glow={gold:glow(44,'#ffb648'),cyan:glow(36,'#3fd6ff'),pink:glow(44,'#ff5aa8'),big:glow(110,'#ffe0a8',.8),ink:glow(60,'#7a3ff0')};
}
function bakeSky(){
 A.sky={};for(const k in SKY)A.sky[k]=skyCanvas(SKY[k]);
 A.moon={lull:moonSprite(78,['#fffbe6','#ffe9b8','#f2bf98','#c98a98']),ink:moonSprite(78,['#eafff0','#bfeccb','#7fc4b0','#43897f']),bell:moonSprite(78,['#fff0c0','#ffb870','#f07850','#b83c50']),blot:moonSprite(78,['#ffb0d0','#f0568c','#a82a78','#541a5a'])};A.moon.dawn=A.moon.lull;
 A.eyeCol={lull:['#fffef4','#e8b48c','#3f6cf5','#1b1548'],ink:['#f4fff4','#7fc4b0','#f0803c','#0a2030'],bell:['#fffbe0','#e8804c','#8c1d4c','#2a0626'],blot:['#fff0f6','#d04080','#ffd23c','#0a0416']};for(const k in A.eyeCol)A.eyeCol[k]=A.eyeCol[k].map(u32);A.eyeCol.dawn=A.eyeCol.lull;
 A.layers={
  lull:[[cloudLayer(640,150,3,['#8c66b8','#6d4ca6','#54408f','#483a8a'],62),.08,.55],[surreal(720,230,5,['#33287e','#3d3190','#7a5fc0','#ffb87a'],'lull'),.2,.52],[surreal(860,240,2,['#1e1858','#282070','#5b4bb0','#ffd07a'],'lull'),.38,.68]],
  ink:[[cloudLayer(640,150,9,['#3f9a94','#267a82','#1a5f70','#175868'],70),.08,.55],[surreal(720,230,1,['#0f3f58','#15506a','#3b8c92','#ffd98a'],'ink'),.2,.5],[surreal(860,240,3,['#07243c','#0b3049','#22687c','#ffc86a'],'ink'),.38,.68]]};
 A.layers.bell=[[cloudLayer(640,150,5,['#ff9a66','#d85a58','#a83a58','#8c2a52'],62),.08,.55],[surreal(720,230,4,['#4a1048','#5c1850','#c04a58','#ffd07a'],'lull'),.2,.62]];
 A.layers.blot=[[cloudLayer(640,150,6,['#5a1f70','#3a1558','#241044','#1c0c38'],62),.08,.5],[surreal(720,230,1,['#0c0820','#140c30','#3a1c5c','#ff5a8c'],'ink'),.2,.62]];
 A.layers.dawn=[[cloudLayer(640,150,5,['#fffaf0','#ffd9d4','#d9b4e0','#c0a8e0'],62),.08,.5],[surreal(720,230,5,['#7a78c8','#8c88d4','#ffe0c4','#fff4c0'],'lull'),.2,.6]];
}
// The ink moth: redrawn every frame so it never holds still.
const inkP=new PX(210,170);let inkC;
function drawInk(T,o={}){const p=inkP;p.d.fill(0);const K=u32('#0a0618'),K2=u32('#241048'),R=u32(o.hot?'#ff5a8c':'#7a2f9c'),cx=105,cy=84,f=sin(T*.07)*.5;
 for(const s of[-1,1]){const w=(a,l,c)=>{const pts=[[cx,cy-8]];for(let i=0;i<=8;i++){const t=i/8,an=a+t*1.05,r=l*(sin(t*PI)*.45+.62+vnoise(i*.9+T*.03,s+3)*.18);pts.push([cx+s*cos(an)*r,cy-10+sin(an)*r])}p.poly(pts,c)};
  w(-1.05+f,92,R);w(-1.0+f,86,K);w(-.8+f,60,K2);w(.1+f*.6,66,R);w(.14+f*.6,60,K);w(.25+f*.6,38,K2)}
 for(let i=0;i<9;i++){const x=cx-32+i*8,l=22+vnoise(i+T*.02,7)*34;p.line(x,cy+20,x+sin(T*.05+i)*4,cy+20+l,K,5-i%3);p.ell(x+sin(T*.05+i)*4,cy+22+l,3,4,K)}
 const wob=i=>1+sin(T*.06+i*1.7)*.05;p.ell(cx,cy+6,40*wob(0),36*wob(1),R);p.ell(cx,cy+6,38*wob(0),34*wob(1),K);p.ell(cx-16,cy-22,15,18*wob(2),K);p.ell(cx+16,cy-22,15,18*wob(3),K);p.ell(cx-8,cy-6,20,12,K2);p.ell(cx-6,cy-3,21,13,K);
 if(!inkC)inkC=mkCanvas(210,170);inkC.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(p.d.buffer),210,170),0,0);return inkC}
