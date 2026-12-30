'use strict';
// Reads a finished (or unfinished) stroke as a word in the drawing language.
const MOVES={arc:'MOON ARC',dash:'SLIPSTREAM',rise:'MOONRISE',stomp:'COMET DROP',zigzag:'SHATTERSTEP',spiral:'DREAM TWISTER',infinity:'ETERNITY',circle:'HALO',rings:'LIGHT SPEED DASH',rail:'MOONLIGHT RAIL',free:'FREEHAND',star:'CONSTELLATION'};
function strokeStats(raw){
 const L0=pathLen(raw),step=clamp(L0/70,4,14),p=resample(raw,step),n=p.length;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of p){x0=min(x0,q[0]);x1=max(x1,q[0]);y0=min(y0,q[1]);y1=max(y1,q[1])}
 let turn=0,pos=0,neg=0,peak=0,low=0;const k=max(1,min(3,floor(n/8))),an=[];for(let i=k;i<n;i+=1)an.push(atan2(p[i][1]-p[i-k][1],p[i][0]-p[i-k][0]));
 for(let i=1;i<an.length;i++){let d=an[i]-an[i-1];while(d>PI)d-=TAU;while(d<-PI)d+=TAU;turn+=d;if(d>0)pos+=d;else neg-=d;peak=max(peak,turn);low=min(low,turn)}
 // corners: sharp change measured over a wider window
 const corners=[],w=max(2,round(24/step));for(let i=w;i<n-w;i++){let d=atan2(p[i+w][1]-p[i][1],p[i+w][0]-p[i][0])-atan2(p[i][1]-p[i-w][1],p[i][0]-p[i-w][0]);while(d>PI)d-=TAU;while(d<-PI)d+=TAU;if(abs(d)>1.15){const c=corners[corners.length-1];if(c&&i-c.i<=w*1.4&&sign(c.d)===sign(d)){if(abs(d)>abs(c.d)){c.i=i;c.d=d;c.p=p[i]}}else corners.push({i,d,p:p[i]})}}
 let alt=0;for(let i=1;i<corners.length;i++)if(sign(corners[i].d)!==sign(corners[i-1].d))alt++;
 // self crossings
 const q=resample(raw,max(8,L0/46));let cross=0;for(let i=0;i<q.length-3;i++)for(let j=i+2;j<q.length-1;j++)if(segHit(q[i],q[i+1],q[j],q[j+1]))cross++;
 const a=p[0],b=p[n-1];return{L:L0,p,n,x0,x1,y0,y1,w:x1-x0,h:y1-y0,turn,pos,neg,span:peak-low,corners,alt,cross,gap:hypot(a[0]-b[0],a[1]-b[1]),dx:b[0]-a[0],dy:b[1]-a[1]}}
const pathLen=p=>{let l=0;for(let i=1;i<p.length;i++)l+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return l};
const segHit=(a,b,c,d)=>{const o=(p,q,r)=>sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)!==o(a,b,d)&&o(c,d,a)!==o(c,d,b)};
function readStroke(raw,unit=1){ // unit: world px per nominal px
 const s=strokeStats(raw),big=max(s.w,s.h),L=s.L;s.kind='free';if(L<20*unit||s.n<4){s.kind='tap';return s}
 const closed=s.gap<max(26*unit,L*.17),T=abs(s.turn),both=min(s.pos,s.neg);
 if(T>TAU*1.55&&both<max(s.pos,s.neg)*.3)s.kind='spiral';
 else if(both>2.7&&s.alt<3&&(s.cross>=1||closed)&&T<4.2&&s.w>50*unit)s.kind='infinity';
 else if(s.corners.length>=2&&s.alt>=1&&s.corners.length-1<=s.alt+1&&T<4.4&&both>1.2)s.kind='zigzag';
 else if(closed&&T>4.1&&L>90*unit&&min(s.w,s.h)>big*.34)s.kind='circle';
 else if(L<1.18*hypot(s.dx,s.dy)){if(s.dy>0&&s.dy>abs(s.dx)*1.7)s.kind='stomp';else if(s.dy<0&&-s.dy>abs(s.dx)*1.7)s.kind='rise';else if(abs(s.dy)<abs(s.dx)*.45)s.kind='dash';else s.kind=T>.45&&s.dy<0?'arc':'free'}
 else if(T>.7&&T<4.2&&s.w>30*unit&&s.y0<min(s.p[0][1],s.p[s.n-1][1])+4*unit)s.kind='arc';
 s.closed=closed;return s}
function inside(p,x,y){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function distTo(p,x,y){let m=1e9;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,t=l?clamp(((x-a[0])*dx+(y-a[1])*dy)/l,0,1):0;m=min(m,hypot(a[0]+dx*t-x,a[1]+dy*t-y))}return m}
