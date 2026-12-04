/* ---------- audio helpers ---------- */
let A=null,NZ=null,MS=null,DIN=null,RIN=null,AN=null,DL=null;
const mtof=m=>440*2**((m-69)/12);
const G=(v=0)=>{const g=A.createGain();g.gain.value=v;return g};
const F=(t,f,q=1)=>{const b=A.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;return b};
const ch=(...n)=>{for(let k=0;k<n.length-1;k++)n[k].connect(n[k+1]);return n[n.length-1]};
function env(g,t,a,h,pk,rel){const p=g.gain;p.setValueAtTime(0,t);p.linearRampToValueAtTime(pk,t+a);p.setValueAtTime(pk,t+a+h);p.exponentialRampToValueAtTime(1e-4,t+a+h+rel);return t+a+h+rel}
function O(type,f,t,end){const o=A.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.start(t);o.stop(end+.05);return o}
function N(t,end){const s=A.createBufferSource();s.buffer=NZ;s.loop=true;s.start(t,Math.random()*1.5);s.stop(end+.05);return s}
function kick(o,t,v){const g=G(),e=env(g,t,.003,.02,v,.36),s=O('sine',150,t,e);s.frequency.exponentialRampToValueAtTime(44,t+.12);ch(s,g,o);const c=G(),e2=env(c,t,.001,0,v*.2,.02);ch(N(t,e2),F('highpass',3000),c,o)}
function snare(o,t,v){const g=G(),e=env(g,t,.001,0,v*.6,.17);ch(N(t,e),F('highpass',1400),g,o);const b=G(),e2=env(b,t,.001,0,v*.5,.09),s=O('triangle',200,t,e2);s.frequency.exponentialRampToValueAtTime(150,t+.08);ch(s,b,o)}
function hat(o,t,v,op){const g=G(),e=env(g,t,.001,0,v*.55,op?.28:.045);ch(N(t,e),F('highpass',7500),g,o)}
function bx(o,t,c){if(c=='b'){const g=G(),e=env(g,t,.004,.01,.9,.2),s=O('sine',110,t,e);s.frequency.exponentialRampToValueAtTime(48,t+.15);ch(s,g,o);const n=G(),e2=env(n,t,.002,0,.6,.06);ch(N(t,e2),F('lowpass',500),n,o)}
if(c=='t'){const g=G(),e=env(g,t,.002,.01,.45,.06);ch(N(t,e),F('bandpass',7000,1.2),g,o)}
if(c=='k'){const g=G(),e=env(g,t,.001,.01,.8,.1);ch(N(t,e),F('bandpass',1700,2.5),g,o);const h=G(),e2=env(h,t,.001,0,.15,.05),s=O('square',280,t,e2);s.frequency.exponentialRampToValueAtTime(160,t+.05);ch(s,F('lowpass',1200),h,o)}}
function bn(o,t,m,dur,type,cut,amt,pk){const g=G(),e=env(g,t,.006,Math.max(0,dur-.06),pk,.08),f=F('lowpass',cut,4),s=O(type,mtof(m),t,e);f.frequency.setValueAtTime(cut*amt,t);f.frequency.exponentialRampToValueAtTime(cut,t+.18);ch(s,f,g,o);return f}
function pad(o,t,m,dur,pk){[-8,8].forEach(dt=>{const g=G(),e=env(g,t,.35,Math.max(0,dur-.4),pk,.5),s=O('sawtooth',mtof(m),t,e);s.detune.value=dt;ch(s,F('lowpass',1300),g,o)})}
function pl(o,t,m,type,dec,pk,cut){const g=G(),e=env(g,t,.003,0,pk,dec);ch(O(type,mtof(m),t,e),F('lowpass',cut),g,o)}
function bell(o,t,m,pk){const f=mtof(m),g=G(),e=env(g,t,.002,0,pk,1.3),c=O('sine',f,t,e),mo=O('sine',f*3.5,t,e),mg=G();mg.gain.setValueAtTime(f*2.2,t);mg.gain.exponentialRampToValueAtTime(1,t+.9);ch(mo,mg);mg.connect(c.frequency);ch(c,g,o)}
function ep(o,t,m,pk){const f=mtof(m),g=G(),e=env(g,t,.004,0,pk,.55);ch(O('sine',f,t,e),g,o);const h=G(),e2=env(h,t,.002,0,pk*.3,.16);ch(O('sine',f*4,t,e2),h,o)}
function laser(o,t){const g=G(),e=env(g,t,.002,.05,.2,.25),s=O('square',2200,t,e);s.frequency.exponentialRampToValueAtTime(140,t+.3);ch(s,F('lowpass',3000),g,o)}
function riser(o,t,len){const g=G(),f=F('bandpass',300,3);g.gain.setValueAtTime(1e-4,t);g.gain.exponentialRampToValueAtTime(.9,t+len);g.gain.linearRampToValueAtTime(0,t+len+.03);f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(9000,t+len);ch(N(t,t+len),f,g,o)}
function boom(o,t){const g=G(),e=env(g,t,.002,0,.7,1);ch(N(t,e),F('lowpass',900),g,o);const h=G(),e2=env(h,t,.002,.05,.8,.6),s=O('sine',90,t,e2);s.frequency.exponentialRampToValueAtTime(35,t+.7);ch(s,h,o)}
function blp(o,t,m){const g=G(),e=env(g,t,.003,.02,.4,.18),s=O('sine',mtof(m)*.5,t,e);s.frequency.exponentialRampToValueAtTime(mtof(m)*1.5,t+.12);ch(s,g,o)}
function scr(o,t,len,up){const g=G(),f=F('bandpass',1000,3);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.8,t+.01);g.gain.setValueAtTime(.8,t+len*.75);g.gain.linearRampToValueAtTime(0,t+len);const a=up?400:2600,z=up?2600:400;f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(z,t+len);ch(N(t,t+len),f,g,o);const s=O('sawtooth',a/6,t,t+len);s.frequency.exponentialRampToValueAtTime(z/6,t+len);const sg=G(.25);ch(s,F('lowpass',1500),sg,g)}
const VW={a:[[800,1],[1150,.5],[2900,.2]],o:[[450,1],[800,.45],[2830,.1]],e:[[530,1],[1840,.5],[2480,.3]],u:[[325,1],[700,.25],[2530,.06]]};
function vox(o,t,m,dur,v,pk,x={}){const a=x.a??.06,rel=x.rel??.25,end=t+Math.max(a,dur)+rel,g=G();env(g,t,a,Math.max(0,dur-a),pk,rel);const s=O('sawtooth',mtof(m),t,end);
if(x.gl)s.frequency.exponentialRampToValueAtTime(mtof(m+x.gl),t+dur);const l=O('sine',5.3,t,end),lg=G(mtof(m)*.012);ch(l,lg);lg.connect(s.frequency);
VW[v].forEach(([f,k])=>{const b=F('bandpass',f,f/(50+f*.05)),bg=G(k*5);ch(s,b,bg,g)});if(x.br){const ng=G(x.br);ch(N(t,end),F('bandpass',VW[v][1][0],1.5),ng,g)}g.connect(o)}
/* ---------- sounds: f(out,time,stepInBar,bar,stepDur) returns mouth hold seconds, or undefined ---------- */
const S=[
{id:'kick',c:0,n:'Bombo',w:[0,.04],f:(o,t,i,b)=>{if([0,7,10].includes(i)||(b==3&&i==14)){kick(o,t,i?.85:1);return 0}}},
{id:'snare',c:0,n:'Caja',w:[0,.2],f:(o,t,i,b)=>{if(i==4||i==12){snare(o,t,.9);return 0}if(b==3&&i==15){snare(o,t,.35);return 0}}},
{id:'hat',c:0,n:'Charles',w:[0,.06],f:(o,t,i,b)=>{if(i==14&&b%2){hat(o,t,.9,1);return 0}if(i%2==0){hat(o,t,i%4==2?.9:.55);return 0}if(b==3&&i>=12){hat(o,t,.4);return 0}}},
{id:'box',c:0,n:'Beatbox',w:[0,.12],f:(o,t,i,b)=>{const c=(b==3?'b..tk.bt.bbk.ktk':'b..tk.bt..b.k.t.')[i];if(c!='.'){bx(o,t,c);return 0}}},
{id:'sub',c:1,n:'Sub',w:[0,0],f:(o,t,i,b,d)=>{if(i==0||i==10){const L=i?5*d:9*d;bn(o,t,RT[b]-12,L,'sine',900,1,.22);bn(o,t,RT[b]-12,L,'triangle',500,1,.1);return L}}},
{id:'funk',c:1,n:'Funky',w:[.05,.05],f:(o,t,i,b,d)=>{const P={0:0,3:0,6:12,8:0,11:7,14:12};if(i in P){bn(o,t,RT[b]-12+P[i],1.6*d,'sawtooth',420,6,.36);return 0}}},
{id:'wob',c:1,n:'Wobble',w:[.05,.05],f:(o,t,i,b,d)=>{if(i%4==0){const f=bn(o,t,RT[b]-24,4*d,'sawtooth',300,1,.3);f.frequency.cancelScheduledValues(t);f.frequency.setValueCurveAtTime(new Float32Array([250,1900,300,2300,260]),t,4*d*.95);return 4*d}}},
{id:'pulse',c:1,n:'Pulso',w:[.1,.05],f:(o,t,i,b,d)=>{if([0,2,3,6,8,10,11,14].includes(i)){bn(o,t,RT[b]-12+(i==6||i==14?12:0),.7*d,'square',700,3,.3);return 0}}},
{id:'pad',c:2,n:'Colchón',w:[.1,.5],f:(o,t,i,b,d)=>{if(i==0){CH[b].forEach(m=>pad(o,t,m,16*d,.05));return 15*d}}},
{id:'arp',c:2,n:'Arpegio',w:[.3,.2],f:(o,t,i,b,d)=>{const c=CH[b],m=[c[0],c[1],c[2],c[0]+12][i%4]+12;pl(o,t,m,'triangle',.22,.2,4000);return 0}},
{id:'bell',c:2,n:'Campanas',w:[.3,.4],f:(o,t,i,b)=>{const P=b==3?{0:2,3:1,6:2,8:1,10:0,13:2}:{0:2,3:1,6:0,10:2,13:1};if(i in P){bell(o,t,CH[b][P[i]]+12,.16);return 0}}},
{id:'keys',c:2,n:'Teclas',w:[.15,.3],f:(o,t,i,b)=>{if([2,7,10,14].includes(i)){CH[b].forEach(m=>ep(o,t,m,.12));return 0}}},
{id:'laser',c:3,n:'Láser',w:[.4,.2],f:(o,t,i,b)=>{if((b%2==0&&i==14)||(b==3&&i==6)){laser(o,t);return 0}}},
{id:'riser',c:3,n:'Subidón',w:[0,.35],f:(o,t,i,b,d)=>{if(b==3&&i==0){riser(o,t,16*d);return 16*d}if(b==0&&i==0){boom(o,t);return .3}}},
{id:'drop',c:3,n:'Gotas',w:[.5,.3],f:(o,t,i,b)=>{if((b%2&&(i==3||i==11))||(b==2&&i==7)){blp(o,t,CH[b][2]+24);return 0}}},
{id:'scratch',c:3,n:'Scratch',w:[0,.1],f:(o,t,i,b,d)=>{if(i==8||i==10||(b==3&&i>=12&&i%1==0&&i<15)){scr(o,t,(i==8?1.6:.9)*d,i%2==0);return 0}}},
{id:'choir',c:4,n:'Coro',w:[.1,.6],f:(o,t,i,b,d)=>{if(i==0){vox(o,t,CH[b][1],15*d,'a',.12,{a:.25,rel:.5});vox(o,t,CH[b][2],15*d,'a',.1,{a:.3,rel:.5});return 15*d}}},
{id:'oh',c:4,n:'Oh-oh',w:[.3,.3],f:(o,t,i,b,d)=>{const P=b==3?{2:2,4:1,7:0}:{2:2,4:1};if(i in P){vox(o,t,CH[b][P[i]]+12,1.6*d,'o',.18,{a:.02,rel:.12});return 1.6*d}}},
{id:'hum',c:4,n:'Mmm',w:[0,.3],f:(o,t,i,b,d)=>{if(i==0||i==8){vox(o,t,RT[b]+12+(i?7:0),7*d,'u',.09,{a:.08,rel:.2});return 7*d}}},
{id:'hey',c:4,n:'¡Hey!',w:[.35,.3],f:(o,t,i,b,d)=>{if(b%2&&i==12){vox(o,t,66,1.5*d,'e',.3,{a:.01,rel:.12,gl:-5,br:.3});return 1.5*d}if(b==3&&i==14){vox(o,t,62,1.5*d,'o',.28,{a:.01,rel:.12,gl:-4,br:.3});return 1.5*d}}}
];
S.forEach(s=>s.ic=s.id);
function graph(ctx,dest){A=ctx;NZ=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const dd=NZ.getChannelData(0);for(let k=0;k<dd.length;k++)dd[k]=Math.random()*2-1;
const comp=A.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.attack.value=.005;comp.release.value=.15;
MS=G(1);AN=A.createAnalyser();AN.fftSize=256;ch(MS,comp,AN,dest);
DIN=G(1);DL=A.createDelay(2);const fb=G(.33),dlp=F('lowpass',3000);ch(DIN,DL,dlp,fb,DL);dlp.connect(MS);
RIN=G(1);const cv=A.createConvolver(),L=A.sampleRate*2.2,ir=A.createBuffer(2,L,A.sampleRate);for(let c=0;c<2;c++){const x=ir.getChannelData(c);for(let k=0;k<L;k++)x[k]=(Math.random()*2-1)*(1-k/L)**3}cv.buffer=ir;const rg=G(.45);ch(RIN,cv,rg,MS)}
