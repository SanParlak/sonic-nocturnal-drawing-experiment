'use strict';
// Everything you hear is synthesised. Drawing slows and muffles the band; your stroke itself is a melody.
const Snd={ctx:null,on:true,song:null,rate:1,step:0,next:0,
 init(){if(this.ctx){if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});return}const AC=self.AudioContext||self.webkitAudioContext;if(!AC)return;try{const c=this.ctx=new AC();
  this.out=c.createDynamicsCompressor();this.master=c.createGain();this.master.gain.value=this.on?.8:0;this.out.connect(this.master).connect(c.destination);
  this.mus=c.createGain();this.mus.gain.value=.34;this.lp=c.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=15000;this.mus.connect(this.lp).connect(this.out);
  this.fx=c.createGain();this.fx.gain.value=.5;this.fx.connect(this.out);
  const d=c.createDelay(1),f=c.createGain(),dl=c.createBiquadFilter();d.delayTime.value=.29;f.gain.value=.36;dl.type='lowpass';dl.frequency.value=2600;this.echo=c.createGain();this.echo.gain.value=.5;this.echo.connect(d).connect(dl).connect(f).connect(d);dl.connect(this.out);
  const n=this.noiseBuf=c.createBuffer(1,c.sampleRate,c.sampleRate),q=n.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=Math.random()*2-1;
  this.next=c.currentTime+.08;c.resume().catch(()=>{})}catch(e){this.ctx=null}},
 mute(v){this.on=!v;if(this.ctx)this.master.gain.setTargetAtTime(v?0:.8,this.ctx.currentTime,.03)},
 tone(f,t,d,o={}){const c=this.ctx;if(!c)return;const g=c.createGain(),w=c.createOscillator();w.type=o.type||'square';w.frequency.setValueAtTime(f,t);if(o.to)w.frequency.exponentialRampToValueAtTime(max(20,o.to),t+d);
  const v=(o.v||.1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.004));g.gain.exponentialRampToValueAtTime(.0008,t+d);w.connect(g).connect(o.dst||this.fx);if(o.echo)g.connect(this.echo);
  if(o.fm){const m=c.createOscillator(),mg=c.createGain();m.frequency.value=f*o.fm[0];mg.gain.setValueAtTime(f*o.fm[1],t);mg.gain.exponentialRampToValueAtTime(1,t+d*.7);m.connect(mg).connect(w.frequency);m.start(t);m.stop(t+d)}
  w.start(t);w.stop(t+d+.02)},
 noise(t,d,o={}){const c=this.ctx;if(!c)return;const s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();s.buffer=this.noiseBuf;f.type=o.t||'highpass';f.frequency.setValueAtTime(o.f||5000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);f.Q.value=o.q||.7;g.gain.setValueAtTime(o.v||.1,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f).connect(g).connect(o.dst||this.fx);s.start(t,Math.random()*.5);s.stop(t+d+.02)},
 play(n){if(this.name===n)return;this.name=n;this.song=SONGS[n]||null;this.step=0;if(this.ctx)this.next=this.ctx.currentTime+.12},
 tick(slow){const c=this.ctx;if(!c||!this.song||c.state!=='running')return;const r=1-slow*.62;this.rate=r;this.lp.frequency.setTargetAtTime(slow>.3?620:15000,c.currentTime,.05);
  if(this.next<c.currentTime-.4)this.next=c.currentTime+.05;
  while(this.next<c.currentTime+.1){this.bar(this.next,1-slow*.06);this.next+=60/this.song.bpm/4/r;this.step++}},
 bar(t,p){const S=this.song,i=this.step,bar=floor(i/16),q=i%16,ch=S.ch[bar%S.ch.length],m=n=>440*2**((n-69)/12)*p,D=this.mus,L=60/S.bpm/4;
  const b=S.bass[q%S.bass.length];if(b!=='.')this.tone(m(ch[0]-12+(b==='o'?12:b==='5'?7:0)),t,L*2.2,{type:'triangle',v:.42,dst:D}),this.tone(m(ch[0]-12+(b==='o'?12:b==='5'?7:0)),t,L*1.4,{type:'square',v:.06,dst:D});
  if(S.arp){const a=S.arp[q%S.arp.length];if(a!=='.')this.tone(m(ch[1+(+a)%(ch.length-1)]+12*floor(+a/(ch.length-1))),t,L*2.4,{type:S.at||'square',v:.055,dst:D,echo:q%4===2})}
  if(S.pad&&q===0)for(const n of ch.slice(1))this.tone(m(n),t,L*17,{type:'sawtooth',v:.022,a:.25,dst:D});
  if(bar>=(S.in||0)){const M=S.mel,k=i%(M.length);const n=M[k];if(n)this.tone(m(n),t,L*(S.ld||3.4),{type:'sine',fm:[2,1.6],v:.17,dst:D,echo:true}),this.tone(m(n)*1.004,t,L*2.6,{type:'square',v:.035,dst:D})}
  const d=S.dr;if(d){if(d.k[q%d.k.length]==='x')this.tone(150,t,.16,{type:'sine',to:42,v:.6,dst:D});if(d.s[q%d.s.length]==='x'){this.noise(t,.13,{f:1700,v:.24,dst:D});this.tone(210,t,.08,{type:'triangle',to:110,v:.2,dst:D})}const h=d.h[q%d.h.length];if(h!=='.')this.noise(t,h==='o'?.12:.035,{f:8000,v:.085,dst:D})}},
 // stroke voice: height picks a note from the scale of the current song
 pen(u,vol=1){if(!this.ctx)return;const s=[0,2,4,7,9],k=clamp(round((1-u)*16),0,16),n=60+12*floor(k/5)+s[k%5];if(n===this.lastPen)return;this.lastPen=n;const f=440*2**((n-69)/12),t=this.ctx.currentTime;this.tone(f,t,.5,{type:'sine',fm:[3,1.1],v:.16*vol,echo:true})},
 sfx(n,k=0){const c=this.ctx;if(!c)return;const t=c.currentTime,T=(f,d,o)=>this.tone(f,t+(o&&o.at||0),d,o),N=(d,o)=>this.noise(t+(o&&o.at||0),d,o);
  switch(n){
  case'ring':{const f=[1318,1568,1760,1976,2093,2349][k%6];T(f,.09,{v:.11});T(f*1.335,.34,{v:.12,at:.06,echo:1});break}
  case'jump':T(330,.24,{to:900,v:.12});break;case'hop':T(520,.2,{to:1100,v:.09,type:'triangle'});break;
  case'spin':T(180+k*60,.18,{to:520+k*90,v:.1,type:'sawtooth'});break;case'release':N(.3,{f:900,to:5000,t:'bandpass',v:.4});T(200,.25,{to:900,type:'sawtooth',v:.1});break;
  case'go':N(.34,{f:500,to:6500,t:'bandpass',v:.45,q:1.4});T(240+k*40,.3,{to:1200,type:'triangle',v:.18,echo:1});break;
  case'pop':T(700,.12,{to:140,v:.2});N(.16,{f:900,v:.3});T([523,587,659,784,880,1046,1175,1318][min(7,k)]*2,.35,{type:'sine',fm:[2,1],v:.14,at:.03,echo:1});break;
  case'hit':T(420,.3,{to:70,type:'sawtooth',v:.26});N(.22,{f:600,t:'lowpass',v:.5});break;case'hurt':T(600,.35,{to:120,v:.22});for(let i=0;i<5;i++)T(1900-i*170,.08,{v:.07,at:i*.045});break;
  case'spring':T(260,.42,{to:1300,type:'triangle',v:.3});break;case'boost':N(.4,{f:400,to:7000,t:'bandpass',v:.4});T(300,.4,{to:1400,type:'sawtooth',v:.09});break;
  case'boom':T(130,.6,{to:30,type:'sine',v:.8});N(.5,{f:1400,to:120,t:'lowpass',v:.8});break;case'tear':N(.25,{f:2600,to:700,t:'bandpass',v:.6});break;
  case'slow':T(880,.4,{to:220,type:'sine',v:.14,echo:1});break;case'deny':T(196,.16,{v:.12});T(165,.22,{v:.12,at:.1});break;
  case'lamp':[659,784,988,1318].forEach((f,i)=>T(f,.4,{type:'sine',fm:[2,1],v:.13,at:i*.08,echo:1}));break;
  case'magic':[523,659,784,1046,1318,1568].forEach((f,i)=>T(f,.5,{type:'sine',fm:[3,.8],v:.12,at:i*.055,echo:1}));break;
  case'star':T([523,587,659,784,880][k%5]*2,.6,{type:'sine',fm:[2,1.4],v:.16,echo:1});break;
  case'bell':for(let i=0;i<8;i++)T(i&1?1244:1480,.09,{v:.09,at:i*.055});break;case'ink':T(110,.4,{to:55,type:'sawtooth',v:.2});N(.3,{f:500,t:'lowpass',v:.4});break;
  case'emerald':[659,784,988,1318,1568,1976,2637].forEach((f,i)=>T(f,.9,{type:'sine',fm:[3,1.2],v:.15,at:i*.07,echo:1}));T(130,.8,{to:520,type:'triangle',v:.3});break;
  case'shatter':for(let i=0;i<7;i++)T(2400-i*230+Math.random()*90,.12,{type:'triangle',v:.12,at:i*.03});N(.3,{f:5200,v:.25});break;
  case'secret':[523,622,784,932,1046,1244,1568].forEach((f,i)=>T(f,.6,{type:'sine',fm:[2,1],v:.12,at:i*.06,echo:1}));break;
  case'super':T(110,1,{to:1760,type:'sawtooth',v:.14});N(1,{f:300,to:9000,t:'bandpass',v:.5});[784,988,1175,1568,1976].forEach((f,i)=>T(f,.9,{type:'square',v:.07,at:.35+i*.07,echo:1}));break;
  case'splash':N(.22,{f:2400,to:500,t:'bandpass',v:.32,q:.8});T(420+Math.random()*120,.12,{to:900,type:'sine',v:.08});break;
  case'wind':N(.9,{f:300,to:2600,t:'bandpass',v:.4,q:2});[392,494,587,784].forEach((f,i)=>T(f,.3,{type:'triangle',v:.12,at:i*.07,echo:1}));break;
  case'power':[262,330,392,523,659,784].forEach((f,i)=>T(f,.5,{type:'square',v:.07,at:i*.05,echo:1}));T(80,.7,{to:320,type:'sawtooth',v:.14});break;
  case'charge':T(140,.7,{to:900,type:'sawtooth',v:.05});break;
  case'thunder':N(.12,{f:6000,v:.6});N(1.1,{f:900,to:70,t:'lowpass',v:1});T(90,.8,{to:26,type:'sine',v:.7});break;
  case'scratch':N(.16,{f:3800,to:1800,t:'bandpass',v:.3,q:2.4});break;case'erase':N(.7,{f:700,to:1100,t:'bandpass',v:.3,q:1.2});break;
  case'shield':T(440,.4,{to:880,type:'sine',v:.16,echo:1});break;case'skid':N(.12,{f:3200,t:'bandpass',v:.16,q:3});break}}};
// ch: [bass root, chord tones...]   mel: one entry per 16th
const mel=s=>s.trim().split(/\s+/).flatMap(t=>{const[n,d]=t.split(':');return[n==='-'?0:+n,...Array((+d||2)-1).fill(0)]});
const SONGS={
 title:{bpm:84,pad:1,ch:[[36,64,67,71,74],[41,64,69,72,76],[33,60,64,67,72],[43,62,67,71,74]],bass:'x.......5.......',arp:'0.1.2.3.4.3.2.1.',at:'triangle',in:0,ld:7,mel:mel('76:6 79:6 83:4 84:8 81:8 79:6 76:6 72:4 74:16 76:6 79:6 83:4 88:8 86:8 84:6 83:6 79:4 79:16')},
 lull:{bpm:138,pad:1,ch:[[36,64,67,71,74],[38,66,69,74,78],[35,62,66,69,74],[40,64,67,71,76],[36,64,67,71,74],[38,66,69,74,78],[43,62,67,71,74],[43,62,66,71,74]],bass:'x..x..o.x..x.5o.',arp:'0.2.4.2.1.3.4.3.',in:0,
  mel:mel('79:3 78:3 74:2 71:4 74:4 76:3 78:3 79:2 81:8 78:3 76:3 74:2 71:4 69:4 71:12 -:4 79:3 78:3 74:2 71:4 74:4 83:3 81:3 79:2 78:8 79:3 81:3 83:2 86:4 83:4 79:8 -:8 71:2 74:2 79:4 78:2 74:2 76:4 81:3 78:3 74:2 78:8 86:3 83:3 78:2 81:4 78:4 79:12 -:4 76:2 79:2 83:4 88:4 86:4 86:3 81:3 78:2 81:8 83:6 81:2 79:4 74:4 79:16'),dr:{k:'x...x...x...x.x.',s:'....x.......x..x',h:'x.xox.xox.xox.xo'}},
 ink:{bpm:118,pad:1,ch:[[38,65,69,72,76],[38,65,69,72,76],[34,62,65,69,74],[36,64,67,70,76],[38,65,69,72,76],[41,65,69,72,79],[43,65,70,74,77],[33,64,67,73,76]],bass:'x..o..x...x.o.5.',arp:'0...3.1.4..2.3..',at:'triangle',in:0,
  mel:mel('77:6 76:2 74:4 69:4 72:12 -:4 70:6 72:2 74:4 77:4 76:12 -:4 81:6 79:2 77:4 74:4 72:4 77:4 81:8 82:6 81:2 77:4 74:4 73:8 76:8 -:4 69:2 74:2 77:4 76:4 74:8 69:8 -:4 70:2 74:2 77:4 81:4 79:8 76:8 77:3 79:3 81:2 84:8 81:3 77:3 72:2 77:8 74:6 77:2 82:8 81:16'),dr:{k:'x.....x.x.......',s:'....x.......x...',h:'x.x.x.xox.x.x.o.'}},
 bell:{bpm:164,ch:[[40,64,67,71,76],[40,64,67,71,76],[41,65,69,72,77],[39,63,66,71,75]],bass:'x.xox.xox.xo5.o.',arp:'0123012301234321',in:0,ld:2.4,mel:mel('88:2 87:2 88:2 83:2 79:4 76:4 88:2 87:2 88:2 91:2 90:4 88:4 89:2 88:2 89:2 84:2 81:4 77:4 87:4 83:4 78:4 75:4'),dr:{k:'x...x...x...x.x.',s:'....x..x....x.xx',h:'xxxxxxxxxxxxxxxx'}},
 blot:{bpm:150,pad:1,ch:[[36,63,67,70,74],[36,63,67,70,74],[32,60,63,67,72],[31,59,62,65,71]],bass:'x.x.o.x.x.5.o.x.',arp:'0..2..4..3..1..3',in:0,ld:3,mel:mel('75:4 74:2 72:2 67:8 75:4 77:2 79:2 82:8 80:4 79:2 75:2 72:8 74:4 71:4 68:4 65:4 84:6 82:2 79:4 75:4 74:4 75:4 79:8 80:6 84:2 87:8 86:4 83:4 80:4 79:4'),dr:{k:'x..x..x.x..x..x.',s:'....x.......x..x',h:'x.xxx.xxx.xxx.xx'}},
 road:{bpm:156,pad:1,ch:[[45,64,69,72,76],[41,65,69,72,77],[36,64,67,72,79],[43,62,67,71,79]],bass:'x.o.x.o.x.o.x.o.',arp:'0213243102132431',in:0,
  mel:mel('81:6 79:2 76:4 72:4 77:6 76:2 72:8 79:6 76:2 72:4 67:4 74:6 71:2 67:8 81:3 83:3 84:2 88:8 86:3 84:3 81:2 84:8 83:3 84:3 86:2 91:8 86:16'),dr:{k:'x...x...x...x...',s:'....x.......x...',h:'..o...o...o...o.'}},
 dawn:{bpm:92,pad:1,ch:[[41,65,69,72,76],[43,67,71,74,79],[40,64,67,71,76],[45,64,69,72,76]],bass:'x.....5...o.....',arp:'0.1.2.3.4.3.2.1.',at:'triangle',in:0,ld:7,mel:mel('81:6 79:2 76:4 72:4 74:6 79:2 83:8 84:6 83:2 79:4 76:4 81:16 81:6 84:2 88:8 86:6 83:2 79:8 88:6 86:2 84:4 83:4 84:16')},
 tide:{bpm:144,pad:1,ch:[[43,62,67,71,74],[45,64,69,73,76],[40,62,64,67,71],[36,64,67,71,76],[43,62,67,71,74],[45,64,69,73,76],[36,64,67,72,76],[38,62,66,69,74]],bass:'x..x..5.x..x.o5.',arp:'0.3.1.4.2.4.1.3.',in:0,
  mel:mel('74:3 79:3 83:2 81:4 79:4 76:3 81:3 85:2 83:8 79:3 76:3 74:2 71:4 74:4 76:12 -:4 74:3 79:3 83:2 86:4 83:4 85:3 83:3 81:2 88:8 84:3 83:3 79:2 76:4 79:4 78:4 74:4 81:8 91:4 86:2 83:2 79:4 83:4 88:4 85:2 81:2 76:8 79:2 76:2 74:2 71:2 67:4 71:4 72:8 76:8 83:3 81:3 79:2 74:8 81:3 85:3 88:2 81:8 84:4 83:4 79:4 76:4 78:16'),dr:{k:'x..x..x.x..x..x.',s:'....x.......x.x.',h:'xoxxxoxxxoxxxoxx'}},
 deep:{bpm:112,pad:1,ch:[[41,65,69,72,76],[41,65,68,72,75],[36,64,67,71,74],[45,64,67,72,76],[38,65,69,72,76],[43,65,69,71,77],[40,64,67,71,74],[33,64,67,73,79]],bass:'x.....5.o.....5.',arp:'0.2.4.2.3.4.2.1.',at:'triangle',in:0,ld:5,
  mel:mel('81:4 -:2 84:2 81:4 77:4 80:4 -:2 84:2 80:4 75:4 79:6 78:2 79:4 74:4 76:12 -:4 77:3 76:3 77:2 81:4 84:4 83:3 81:3 77:2 74:8 76:3 79:3 83:2 86:4 83:4 85:8 79:8 88:6 84:2 81:8 87:6 84:2 80:8 86:4 83:4 79:4 74:4 76:8 72:8 77:4 81:4 86:4 84:4 83:6 79:2 77:8 76:4 79:4 83:4 78:4 76:16'),dr:{k:'x.........x.....',s:'........x.......',h:'..o..x..o.x..x..'}},
 storm:{bpm:154,pad:1,ch:[[38,62,65,69,74],[34,62,65,70,74],[41,60,65,69,72],[36,60,64,67,74],[38,62,65,69,74],[34,62,65,70,74],[43,62,67,70,74],[45,61,64,69,73]],bass:'x.xx.x5.x.xx.xo.',arp:'0120312041203210',in:0,ld:3,
  mel:mel('74:3 77:3 81:2 79:4 77:4 74:3 77:3 82:2 81:8 77:3 81:3 84:2 86:4 84:4 79:12 -:4 86:3 84:3 81:2 77:4 74:4 77:3 79:3 81:2 82:8 79:3 77:3 74:2 70:4 74:4 73:4 76:4 81:8'),dr:{k:'x.x...x.x.x...x.',s:'....x..x....x..x',h:'xxxxxxxxxxxxxxxx'}},
 blank:{bpm:132,ch:[[45,64,69,72,76],[45,64,68,71,76],[43,62,67,71,74],[41,60,65,69,72]],bass:'x.....x...x.....',arp:'0.3.2.3.1.3.2.3.',at:'triangle',in:4,ld:4,mel:mel('76:4 72:4 69:8 71:4 68:4 64:8 74:4 71:4 67:4 71:4 69:6 72:2 76:8'),dr:{k:'x.......x.......',s:'................',h:'....x.......x...'}},
 blank2:{bpm:150,pad:1,ch:[[45,64,69,72,76],[45,64,68,71,76],[43,62,67,71,74],[41,60,65,69,72]],bass:'x.xox.xox.xox.5o',arp:'0132013201320432',in:0,ld:3,mel:mel('88:3 84:3 81:2 84:4 81:4 83:3 80:3 76:2 80:8 86:3 83:3 79:2 83:4 86:4 84:3 81:3 77:2 81:8'),dr:{k:'x...x...x...x.x.',s:'....x.......x..x',h:'x.xxx.xxx.xxx.xx'}},
 portrait:{bpm:88,pad:1,ch:[[36,64,67,71,74],[43,62,67,71,74],[45,64,69,72,76],[41,65,69,72,76]],bass:'x.......5.......',arp:'0.1.2.3.4.3.2.1.',at:'triangle',in:0,ld:7,mel:mel('79:6 76:2 74:4 72:4 74:8 71:8 72:4 76:4 81:8 79:16 84:6 83:2 79:4 76:4 78:4 79:4 86:8 84:4 81:4 76:8 77:4 76:4 74:8')},
 super:{bpm:172,pad:1,ch:[[45,64,69,73,76],[42,66,69,73,78],[38,66,69,74,78],[40,64,68,71,76]],bass:'x.xox.xox.xox5xo',arp:'0123432101234321',in:0,ld:3,mel:mel('81:3 85:3 88:2 90:4 88:4 85:3 81:3 78:2 85:8 86:3 90:3 93:2 90:4 86:4 88:3 87:3 88:2 83:4 88:4'),dr:{k:'x...x...x...x...',s:'....x.......x.xx',h:'xxoxxxoxxxoxxxox'}}};
