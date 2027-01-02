'use strict';
// ---------- HANDWRITING: somebody has been here before, and left him a sentence, one word to a level, in one line of rings ----------
// every letter is one stroke: baseline at 0, small letters reach -1, tall ones -2, tails hang to +.8. The last point hands over to the next letter
const PEN={
 a:[[.25,-.4],[.72,-.92],[.45,-1.02],[.15,-.55],[.36,-.02],[.68,-.4],[.84,-.98],[.82,-.4],[.96,-.02],[1.2,-.2]],
 b:[[.24,-.6],[.52,-1.6],[.42,-2.05],[.25,-1.75],[.22,-.6],[.38,-.02],[.74,-.16],[.78,-.66],[.62,-.9],[.86,-.84],[1.12,-.86]],
 e:[[.16,-.16],[.52,-.5],[.62,-.86],[.42,-1.02],[.2,-.6],[.36,-.08],[.7,-.02],[.98,-.24]],
 f:[[.24,-.5],[.58,-1.5],[.5,-2.05],[.33,-1.75],[.3,-.5],[.27,.5],[.4,.78],[.52,.4],[.36,-.04],[.7,-.1],[.96,-.3]],
 g:[[.25,-.4],[.72,-.92],[.45,-1.02],[.15,-.55],[.36,-.04],[.68,-.4],[.84,-.98],[.78,0],[.62,.72],[.36,.76],[.36,.44],[.8,.04],[1.14,-.24]],
 h:[[.24,-.6],[.52,-1.6],[.42,-2.05],[.25,-1.75],[.25,-.8],[.24,0],[.36,-.62],[.62,-1.02],[.84,-.8],[.84,-.2],[.98,-.02],[1.2,-.2]],
 i:[[.16,-.5],[.28,-1.02],[.28,-.4],[.42,-.02],[.68,-.2]],
 n:[[.14,-.6],[.24,-1],[.28,-.5],[.26,0],[.38,-.62],[.64,-1.02],[.86,-.8],[.86,-.2],[1,-.02],[1.22,-.2]],
 o:[[.3,-.7],[.56,-1.02],[.28,-.9],[.14,-.48],[.38,0],[.72,-.3],[.74,-.8],[.56,-1],[.82,-.84],[1.1,-.86]],
 r:[[.16,-.6],[.26,-1.14],[.38,-.92],[.7,-.94],[.68,-.4],[.82,-.02],[1.04,-.2]],
 u:[[.16,-.6],[.24,-1.02],[.25,-.4],[.44,-.02],[.72,-.34],[.84,-1.02],[.82,-.4],[.98,-.02],[1.2,-.2]],
 v:[[.14,-.66],[.26,-1.02],[.4,-.6],[.6,-.02],[.84,-.66],[.9,-1],[1.18,-.86]],
 y:[[.16,-.6],[.22,-1.02],[.26,-.45],[.46,-.1],[.72,-.5],[.84,-1.02],[.78,0],[.62,.72],[.36,.76],[.36,.44],[.8,.04],[1.14,-.24]]};
// the word as points, k tall, starting at the origin
function handPts(w,k){const o=[];let x=0;for(const c of w){const l=PEN[c];for(const p of l)o.push([(x+p[0])*k,p[1]*k]);x+=l[l.length-1][0]}return o}
// YOU HAVE BEEN HERE BEFORE. AGAIN
const WORDS=[['lull','you',13460],['lull2','have',10900],['ink','been',12200],['ink2','here',9340],['tide','before',8130],['storm','again',7480]];
function inscribe(W,id,w,x){const y=W.floorAt(x),k=92,base=y-(/[yfg]/.test(w)?104:78),q=handPts(w,k),L=q[q.length-1];
 const pts=[[x,y-46],...q.map(p=>[x+40+p[0],base+p[1]]),[x+40+L[0]+80,base-60]].map(p=>[p[0]-x,p[1]-y]);
 Build.prototype.trail.call({x,y,W},'word',0,-46,pts[pts.length-1][0],0,0,{pts,gap:25});const t=W.trails[W.trails.length-1];t.prev=null;t.solo=1;t.word=w}
const wordsGot=()=>(Rec.d.words=Rec.d.words||[]);
function readWord(t,a){const l=wordsGot(),id=G.chap,fresh=!l.includes(id);if(fresh){l.push(id);Rec.save()}const n=l.length;for(let i=0;i<(fresh?20:6);i++)G.W.rings.push({x:a.x+(Math.random()-.5)*120,y:a.y-20-Math.random()*80,vx:0,vy:0,mag:1});Snd.sfx('magic');
 if(n>=WORDS.length)say('YOU HAVE BEEN HERE BEFORE','AGAIN');else say('“'+t.word.toUpperCase()+'”',fresh?'SOMEBODY WROTE THIS. '+n+' OF '+WORDS.length:'I KNOW THIS HANDWRITING')}
for(const[id,w,x]of WORDS){const l0=LEVELS[id];LEVELS[id]=()=>{const W=l0();inscribe(W,id,w,x);return W}}
