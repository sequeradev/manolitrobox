/* ---------- state ---------- */
const NC=7,row=document.getElementById('row'),stage=document.getElementById('stage');
const chars=[...Array(NC)].map(()=>({snd:null,muted:false,hits:[],lv:0,start:0,wait:false,liveAt:null}));
let solo=null,playing=false,abs=0,nt=0,timer=null,bpm=96,beats=[];
const sd=()=>60/bpm/4;
function wire(c){c.mg=G(1);c.ds=G(0);c.rs=G(0);c.mg.connect(MS);ch(c.mg,c.ds,DIN);ch(c.mg,c.rs,RIN);c.o=G(1);c.o.connect(c.mg)}
function ensure(){if(A)return;const C=window.AudioContext||window.webkitAudioContext;const cx=new C();graph(cx,cx.destination);chars.forEach(wire);applyMix();DL.delayTime.value=sd()*3}
function sched(n,t){const i=n%16,b=(n%64)>>4,d=sd(),sw=i%2?d*.14:0;if(i%4==0)beats.push(t);
chars.forEach(c=>{if(!c.snd||n<c.start)return;if(n==c.start)c.liveAt=t;const r=c.snd.f(c.o,t+sw,i,b,d);if(r!=null)c.hits.push({t:t+sw,h:r})})}
function tick(){while(nt<A.currentTime+.12){sched(abs,nt);nt+=sd();abs++}}
const audible=c=>c.snd&&!c.muted&&(solo==null||chars[solo]==c);
function applyMix(){if(!A)return;chars.forEach(c=>{const on=audible(c);c.mg.gain.setTargetAtTime(on?1:0,A.currentTime,.015);c.ds.gain.value=c.snd?c.snd.w[0]:0;c.rs.gain.value=c.snd?c.snd.w[1]:0})}
function play(){ensure();if(A.state!='running')A.resume();if(playing)return;playing=true;abs=0;chars.forEach(c=>{c.start=0;c.hits=[];c.liveAt=null;c.wait=!!c.snd});MS.gain.cancelScheduledValues(A.currentTime);MS.gain.setValueAtTime(1,A.currentTime);nt=A.currentTime+.08;timer=setInterval(tick,25);tick();ui()}
function stop(){if(!playing)return;playing=false;clearInterval(timer);MS.gain.setTargetAtTime(0,A.currentTime,.03);chars.forEach(c=>{c.hits=[];fresh(c)});ui()}
function fresh(c){if(!A)return;c.o.disconnect();c.o=G(1);c.o.connect(c.mg)}
function assign(k,id){ensure();const s=S.find(x=>x.id==id);chars.forEach(c=>{if(c.snd==s){c.snd=null;fresh(c)}});const c=chars[k];fresh(c);c.snd=s;c.muted=false;c.hits=[];c.liveAt=null;
c.start=playing?Math.ceil(abs/16)*16:0;c.wait=true;applyMix();if(!playing)play();else ui()}
function unassign(k){const c=chars[k];c.snd=null;c.wait=false;fresh(c);if(solo==k)solo=null;applyMix();ui()}
