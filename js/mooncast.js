'use strict';
/* MoonCast Engine, ported from GDScript to JavaScript.
   Copyright (c) 2024 MoonLight Team, MIT License (full text in LICENSE-MoonCast.txt).
   - MoonCastPhysicsTable: same names and default values as MoonCast/MC_physics_table.gd
   - MoonCastAbility: same hook names as MoonCast/MC_ability_component.gd
   - MoonCastActor: the 60 Hz solver of worldshift/motion.gd (height profile, one-way branches, baked loops),
     extended here with cliffs, solid blocks, dynamic rails and custom states. */
class MoonCastPhysicsTable{
 constructor(o){const S=256;Object.assign(this,{
  ground_min_speed:.2,ground_top_speed:6,ground_acceleration:12/S,ground_deceleration:.125,ground_skid_speed:128/S,ground_slope_factor:32/S,ground_speed_cap:16,
  air_top_speed:6,air_acceleration:24/S,air_gravity_strength:56/S,
  rolling_min_speed:128/S,rolling_active_stop:32/S,rolling_flat_factor:6/S,rolling_uphill_factor:20/S,rolling_downhill_factor:80/S,
  jump_velocity:6+128/S,jump_short_limit:4},o)}}
class MoonCastAbility{active=true;_setup(a){}_pre_physics(a){}_post_physics(a){}_jump(a){}_hurt(a){}_air_contact(a){}_ground_contact(a){}_wall_contact(a){}
 _custom_state(a){return true}} // return false to replace the default physics this tick
class Surface{ // a one-way branch: heights sampled every 8 px
 constructor(x0,ys,o={}){this.x0=x0;this.ys=ys;this.x1=x0+(ys.length-1)*8;this.dy=0;this.dx=0;Object.assign(this,o)}
 at(x){const u=clamp((x-this.x0)/8,0,this.ys.length-1),i=min(floor(u),this.ys.length-2);return lerp(this.ys[i],this.ys[i+1],u-i)+this.dy}
 has(x){return !this.off&&x>=this.x0&&x<=this.x1}}
class Loop{ // same bezier hoop as motion.gd, baked to 1 px steps
 constructor(x,y,r){this.x=x;this.y=y;this.r=r;this.w=240;const c=[x+120,y-r*1.16],k=[[x,y,0,0,96,0],[c[0]+r,c[1],0,r*.85,0,-r*.5523],[c[0],c[1]-r,r*.5523,0,-r*.5523,0],[c[0]-r,c[1],0,-r*.5523,0,r*.85],[x+240,y,-96,0,0,0]],raw=[];
  for(let i=0;i<4;i++){const a=k[i],b=k[i+1],q=[[a[0],a[1]],[a[0]+a[4],a[1]+a[5]],[b[0]+b[2],b[1]+b[3]],[b[0],b[1]]];for(let j=0;j<200;j++){const t=j/200,u=1-t;raw.push([0,1].map(n=>u*u*u*q[0][n]+3*u*u*t*q[1][n]+3*u*t*t*q[2][n]+t*t*t*q[3][n]))}}
  raw.push([x+240,y]);this.p=resample(raw,1);this.len=this.p.length-1}
 at(d){const i=clamp(floor(d),0,this.len-1),a=this.p[i],b=this.p[i+1],f=clamp(d-i,0,1);return[lerp(a[0],b[0],f),lerp(a[1],b[1],f),atan2(b[1]-a[1],b[0]-a[0])]}}
function resample(p,step){const o=[p[0].slice()];let need=step;for(let i=1;i<p.length;i++){let a=p[i-1],b=p[i],d=hypot(b[0]-a[0],b[1]-a[1]);while(d>=need&&d>0){const t=need/d;a=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];o.push(a);d=hypot(b[0]-a[0],b[1]-a[1]);need=step}need-=d}
 const l=p[p.length-1];if(hypot(l[0]-o[o.length-1][0],l[1]-o[o.length-1][1])>.01)o.push(l.slice());return o}
class MoonCastActor{
 constructor(table,world){this.table=table;this.world=world;this.abilities=[];this.place(0,0)}
 add_ability(a){this.abilities.push(a);a._setup(this);return a}
 activate_ability(n,...x){for(const a of this.abilities)if(a.active&&a[n])a[n](this,...x)}
 place(x,y){Object.assign(this,{x,y,ox:x,oy:y,speed:0,vy:0,angle:0,ground:false,rolling:false,jump_air:false,winding:0,dir:1,held:false,loop:null,dist:0,lane:null,ignore:null,grace:0,queue:0,lock:0,cap:12,skid:0,hurt:0,airT:0})}
 leave(){const s=this.speed;this.vy=sin(this.angle)*s;this.speed=cos(this.angle)*s;this.ground=false;this.lane=null;this.loop=null;this.angle=0;this.activate_ability('_air_contact')}
 launch(vx,vy,roll=true){this.speed=vx;this.vy=vy;this.ground=false;this.lane=null;this.loop=null;this.angle=0;this.grace=0;this.rolling=roll;this.jump_air=false;if(abs(vx)>.3)this.dir=sign(vx)}
 advance(axis,down,tap){this.ox=this.x;this.oy=this.y;const T=this.table;
  this.activate_ability('_pre_physics');let normal=true;for(const a of this.abilities)if(a.active&&!a._custom_state(this))normal=false;
  if(normal)this.solve(axis,down,tap,T);this.airT=this.ground?0:this.airT+1;this.activate_ability('_post_physics')}
 solve(axis,down,tap,T){const W=this.world;if(this.hurt)this.hurt--;if(this.lock){this.lock--;axis=0}
  this.cap=toward(this.cap,T.cap||12,.05);if(abs(axis)>.15&&!this.winding&&!(this.ground&&this.rolling))this.dir=sign(axis);
  if(this.ground&&!this.loop&&down&&tap&&abs(this.speed)<1.3){this.winding=min(42,this.winding+13);tap=false;this.activate_ability('_wind')}
  if(this.winding){if(down){this.speed=0;return}this.speed=this.dir*(7.2+this.winding/12);this.rolling=true;this.winding=0;this.activate_ability('_release')}
  if(tap)this.queue=7;if(this.ground)this.grace=6;else if(this.grace)this.grace--;
  if(this.queue&&this.grace){const s=sin(this.angle),c=cos(this.angle);if(this.ground){this.vy=s*this.speed-c*T.jump_velocity;this.speed=c*this.speed+s*T.jump_velocity;if(this.loop){this.x+=s*12;this.y+=11-c*12}}else this.vy=-T.jump_velocity;
   this.ground=false;this.lane=null;this.loop=null;this.rolling=true;this.grace=0;this.queue=0;this.jump_air=true;this.angle=0;this.activate_ability('_jump')}
  if(this.queue)this.queue--;
  if(this.ground)this.groundStep(axis,down,T,W);else this.airStep(axis,down,T,W)}
 groundStep(axis,down,T,W){const L=this.loop,sl=sin(this.angle);this.skid=0;
  if(down&&abs(this.speed)>1)this.rolling=true;
  if(this.rolling){this.speed+=sl*(this.speed*sl>0?T.rolling_downhill_factor:T.rolling_uphill_factor)*(L?.5:1);this.speed=toward(this.speed,0,T.rolling_flat_factor+(axis*this.speed<0?T.rolling_active_stop:0));if(abs(this.speed)<T.rolling_min_speed)this.rolling=false}
  else{if(abs(this.speed)>.05)this.speed+=sl*T.ground_slope_factor*(L?.55:1);
   if(abs(axis)<.08)this.speed=toward(this.speed,0,abs(this.speed)>T.ground_top_speed?.05:T.ground_deceleration);
   else if(axis*this.speed<0){if(abs(this.speed)>2.5)this.skid=1;this.speed=toward(this.speed,0,T.ground_skid_speed)}
   else if(abs(this.speed)<T.ground_top_speed)this.speed+=axis*T.ground_acceleration*1.6}
  const r=this.lane&&this.lane.rail;if(r&&!this.rolling){const d=this.lane.way||this.dir;if(axis*d>=0&&this.speed*d<8)this.speed+=d*.35}
  this.speed=clamp(this.speed,-this.cap,this.cap);
  if(!this.loop&&!this.lane)for(const h of W.loops){const n=this.x+this.speed*cos(this.angle);if(abs(this.y-h.y)>14)continue;
    if(this.x<=h.x&&n>h.x&&this.speed>4.2){this.loop=h;this.dist=this.x-h.x}else if(this.x>=h.x+h.w&&n<h.x+h.w&&this.speed<-4.2){this.loop=h;this.dist=h.len+this.x-h.x-h.w}}
  if(this.loop){const h=this.loop;this.dist+=this.speed;const q=h.at(this.dist);this.x=q[0];this.y=q[1];this.angle=q[2];
   if(this.dist>=h.len||this.dist<=0){this.loop=null;this.angle=0;this.y=h.y;this.activate_ability('_loop')}
   else if(cos(this.angle)<.3&&abs(this.speed)<2.3)this.leave();return}
  const px=this.x,nx=px+this.speed*cos(this.angle);let ny;
  const wall=W.blocked(nx,this.y,sign(this.speed)||this.dir);if(wall!==null){this.x=wall;if(abs(this.speed)>2)this.activate_ability('_wall_contact');this.speed=0;return}
  if(this.lane){const b=this.lane;if(!b.has(nx)){const f=W.floorAt(nx);if(abs(f-this.y)<18){this.lane=null;ny=f}else{this.x=nx;this.leave();return}}else ny=b.at(nx)}
  else{ny=W.floorAt(nx);
   for(const b of W.surfaces)if(b.has(nx)&&(b.rail||b.join)){const e=b.at(nx);if(((px<b.x0)!==(nx<b.x0)||(px>b.x1)!==(nx>b.x1)||e<ny)&&abs(e-this.y)<(b.rail?26:13)&&e<ny+(b.rail?12:2)){this.lane=b;ny=e;this.activate_ability('_rail',b);break}}
   if(!this.lane){if(ny<this.y-15){this.speed=0;this.activate_ability('_wall_contact');return}if(ny>this.y+14+abs(this.speed)*.8){this.x=nx;this.leave();return}}}
  this.x=nx;this.y=ny;const o=this.lane,g=x=>o?o.at(clamp(x,o.x0,o.x1)):W.floorAt(x),a=g(nx-4),b=g(nx+4);this.angle=(abs(b-a)>26)?0:atan2(b-a,8);
  // crests: leave the ground when it falls away faster than we do
  if(!o&&abs(this.speed)>7.5){const pred=this.y+tan(this.angle)*0,ah=g(nx+this.speed);if(ah-this.y>abs(this.speed)*.95)this.leave()}}
 airStep(axis,down,T,W){if(abs(axis)>.08&&(this.speed*axis<0||abs(this.speed)<T.air_top_speed))this.speed+=axis*T.air_acceleration*1.5;
  this.vy=min(T.fall_cap||12,this.vy+T.air_gravity_strength);const old=this.y,px=this.x;let nx=px+this.speed,ny=old+this.vy;
  const wall=W.blocked(nx,ny,sign(this.speed));if(wall!==null){nx=wall;this.speed=0;this.activate_ability('_wall_contact')}
  const fl=W.floorAt(nx),f0=W.floorAt(px);if(fl<old-14&&f0>=old-2&&fl<ny-14){nx=px;this.speed=0}
  this.x=nx;this.y=ny;let land=W.floorAt(nx),lane=null;
  if(this.vy>=0)for(const b of W.surfaces){if(b===this.ignore||!b.has(nx))continue;const s=b.at(nx),was=b.has(px)?b.at(px):s;if(old<=was+3&&ny>=s&&s<land+1){lane=b;land=s}}
  if(ny>=land&&this.vy>=0){this.y=land;this.lane=lane;this.ignore=null;const g=x=>lane?lane.at(clamp(x,lane.x0,lane.x1)):W.floorAt(x),a=g(nx-4),b=g(nx+4);this.angle=abs(b-a)>26?0:atan2(b-a,8);
   this.speed=clamp(this.speed*cos(this.angle)+this.vy*sin(this.angle)*.75,-this.cap,this.cap);const v=this.vy;this.vy=0;this.ground=true;this.rolling=down&&abs(this.speed)>1;this.jump_air=false;this.activate_ability('_ground_contact',v,lane)}
  else if(ny>=land){this.y=land;this.vy=max(0,this.vy)}}
}
const tan=Math.tan;
