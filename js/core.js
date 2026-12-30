'use strict';
// ---------- small maths ----------
const TAU=Math.PI*2,{abs,min,max,sin,cos,atan2,hypot,floor,round,sign,PI,sqrt}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const toward=(v,t,d)=>v<t?min(v+d,t):max(v-d,t);
const hash=(x,y=0)=>{let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
const vnoise=(x,s=0)=>{const i=floor(x),f=x-i;return lerp(hash(i,s),hash(i+1,s),f*f*(3-2*f))};
const mkCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const u32=h=>{const[r,g,b]=rgb(h);return(255<<24|b<<16|g<<8|r)>>>0};
const mix32=(a,b,t)=>{const m=s=>round(lerp(a>>s&255,b>>s&255,t));return(255<<24|m(16)<<16|m(8)<<8|m(0))>>>0};
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const bayer=(x,y)=>BAYER[(x&3)+((y&3)<<2)];

// ---------- hard-edged pixel painter: everything on the top screen is made with it ----------
class PX{
 constructor(w,h){this.w=w;this.h=h;this.d=new Uint32Array(w*h)}
 set(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c}
 get(x,y){return x<0||y<0||x>=this.w||y>=this.h?0:this.d[(y|0)*this.w+(x|0)]}
 rect(x,y,w,h,c){for(let j=max(0,y|0);j<min(this.h,(y|0)+h);j++)for(let i=max(0,x|0);i<min(this.w,(x|0)+w);i++)this.d[j*this.w+i]=c}
 ell(cx,cy,rx,ry,c,test){for(let y=floor(cy-ry);y<=cy+ry;y++)for(let x=floor(cx-rx);x<=cx+rx;x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry;if(a*a+b*b<=1&&(!test||test(a,b,x,y)))this.set(x,y,c)}}
 poly(p,c){let y0=1e9,y1=-1e9;for(const q of p){y0=min(y0,q[1]);y1=max(y1,q[1])}
  for(let y=max(0,floor(y0));y<=min(this.h-1,y1);y++){const xs=[],yy=y+.5;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if(a[1]<=yy!==b[1]<=yy)xs.push(a[0]+(yy-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
   xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)for(let x=max(0,round(xs[i]));x<min(this.w,round(xs[i+1]));x++)this.d[y*this.w+x]=c}}
 line(x0,y0,x1,y1,c,t=1){const n=max(1,ceil(max(abs(x1-x0),abs(y1-y0))));for(let i=0;i<=n;i++){const x=lerp(x0,x1,i/n),y=lerp(y0,y1,i/n);t<=1?this.set(round(x),round(y),c):this.ell(x+.5,y+.5,t/2,t/2,c)}}
 shade(fn){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){const i=y*this.w+x,r=fn(x,y,this.d[i]);if(r!==undefined)this.d[i]=r}return this}
 outline(c){const s=this.d.slice(),w=this.w,h=this.h;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!s[i]&&((x&&s[i-1])||(x<w-1&&s[i+1])||(y&&s[i-w])||(y<h-1&&s[i+w])))this.d[i]=c}return this}
 canvas(){const c=mkCanvas(this.w,this.h);c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(this.d.buffer),this.w,this.h),0,0);return c}
}
const ceil=Math.ceil;
// Vector drawing at 6x, then majority vote per cell: clean pixel-art curves with no blur.
const SS=6;let ssC,ssG;
function pixelate(w,h,draw,{outline='#0c0a2c',edge}={}){
 if(!ssC){ssC=mkCanvas(96*SS,96*SS);ssG=ssC.getContext('2d',{willReadFrequently:true})}
 const g=ssG;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,ssC.width,ssC.height);g.setTransform(SS,0,0,SS,0,0);g.lineCap=g.lineJoin='round';draw(g);
 const src=new Uint32Array(g.getImageData(0,0,w*SS,h*SS).data.buffer),p=new PX(w,h),W=w*SS;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const m=new Map();let best=0,bn=0,solid=0;
  for(let j=0;j<SS;j++)for(let i=0;i<SS;i++){const c=src[(y*SS+j)*W+x*SS+i];if((c>>>24)>200){solid++;const n=(m.get(c)||0)+1;m.set(c,n);if(n>bn){bn=n;best=c}}}
  if(solid>=SS*SS*.46)p.d[y*w+x]=best}
 if(outline)p.outline(u32(outline));return p.canvas()}
// crisp pixel text, cached
const textCache=new Map();
function pixText(s,col='#fff',size=10,font='Silkscreen',out='#0c0a2c'){const k=s+col+size+font+out;let c=textCache.get(k);if(c)return c;
 const m=mkCanvas(8,8).getContext('2d');m.font=`${size}px ${font}`;const w=ceil(m.measureText(s).width)+4,h=ceil(size*1.4)+4;
 const t=mkCanvas(w,h),g=t.getContext('2d',{willReadFrequently:true});g.font=m.font;g.textBaseline='alphabetic';g.fillStyle='#fff';g.fillText(s,2,round(size)+1);
 const d=g.getImageData(0,0,w,h).data,p=new PX(w,h),cc=u32(col);for(let i=0;i<w*h;i++)if(d[i*4+3]>120)p.d[i]=cc;if(out)p.outline(u32(out));
 if(textCache.size>300)textCache.clear();c=p.canvas();textCache.set(k,c);return c}
