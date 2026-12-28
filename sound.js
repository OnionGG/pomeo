// Every sound is made here, from noise and plucked notes. Nothing is loaded.
// Browsers stay silent until the first tap, so wake() runs on every press.
window.Snd=(()=>{
let c,out,hiss,off=false;
function wake(){if(off)return;if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;c=new A();out=c.createGain();out.gain.value=.8;out.connect(c.destination);hiss=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(c.state!=='running')c.resume().catch(()=>{})}
const ready=()=>c&&!off&&c.state==='running',r=(a,b)=>a+Math.random()*(b-a);
function chain(pan){const g=c.createGain();g.gain.value=0;/* silent until its note starts, or it clicks */if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p).connect(out)}else g.connect(out);return g}
// a breath of filtered noise: paper, cloth and ink are all this with different numbers
function air(o){const t=c.currentTime+(o.at||0),s=c.createBufferSource(),f=c.createBiquadFilter(),g=chain(o.pan||0);s.buffer=hiss;s.loop=true;f.type=o.type||'bandpass';f.Q.value=o.q||.9;f.frequency.setValueAtTime(o.from,t);f.frequency.exponentialRampToValueAtTime(o.to,t+o.len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.vol,t+(o.rise||.02));g.gain.exponentialRampToValueAtTime(.0001,t+o.len);s.connect(f).connect(g);s.start(t,Math.random()*.8);s.stop(t+o.len+.02)}
// a harpsichord: a quill plucks two strings and their octave. Every note is equally loud, bright at first, then thin
let reed;
function pluck(hz,at=0,vol=.1,len=1.1){vol*=2.4;const t=c.currentTime+at,g=chain(0),f=c.createBiquadFilter();
  if(!reed){const n=28,a=new Float32Array(n),b=new Float32Array(n);for(let k=1;k<n;k++)b[k]=Math.sin(k*Math.PI*.13)/Math.pow(k,.75);reed=c.createPeriodicWave(a,b)}
  f.type='lowpass';f.Q.value=.6;f.frequency.setValueAtTime(9000,t);f.frequency.exponentialRampToValueAtTime(1900,t+len*.7);f.connect(g);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.003);g.gain.exponentialRampToValueAtTime(vol*.45,t+.14);g.gain.exponentialRampToValueAtTime(vol*.03,t+len-.04);g.gain.linearRampToValueAtTime(0,t+len);
  for(const[m,v]of[[1,.6],[1.0025,.45],[2.001,.3]]){const o=c.createOscillator(),q=c.createGain();o.setPeriodicWave(reed);o.frequency.value=hz*m;q.gain.value=v;o.connect(q).connect(f);o.start(t);o.stop(t+len)}
  air({type:'highpass',from:5200,to:3000,len:.016,vol:vol*.3,rise:.001,at})}
// notes by name, so tunes read like tunes. A tune is [note, when, how long]
const N={D4:293.7,F4:349.2,A4:440,B4:466.2,C5:523.3,Cs5:554.4,D5:587.3,E5:659.3,F5:698.5,Fs5:740,G5:784,A5:880,D6:1174.7};
const tune=(a,vol)=>a.forEach(([n,at,len])=>pluck(N[n],at,vol,len));
function thump(hz,vol,at=0){const t=c.currentTime+at,o=c.createOscillator(),g=chain(0);o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*.4,t+.16);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g);o.start(t);o.stop(t+.24)}
const F={
page(pan=0){air({from:r(900,1500),to:r(3200,5200),len:r(.13,.24),vol:r(.1,.2),rise:.03,pan});air({from:r(3500,5500),to:2200,len:.05,vol:r(.05,.12),rise:.004,pan,at:r(.12,.19)})},
// a whole sheaf picked up and shaken twice: crisp crackles over a soft body
rattle(){for(const[at,n,v]of[[0,15,1],[.34,20,.8]]){air({from:600,to:2100,len:.3,vol:.12*v,rise:.09,at});for(let i=0;i<n;i++)air({type:'highpass',from:r(2600,6200),to:r(1800,3600),len:r(.014,.05),vol:r(.05,.17)*v,rise:.002,pan:r(-.5,.5),at:at+Math.pow(Math.random(),1.4)*.34})}air({from:1400,to:4200,len:.22,vol:.09,rise:.1,at:.7})},
book(){air({from:500,to:1400,len:.38,vol:.13,rise:.2});thump(120,.7,.4);air({type:'lowpass',from:900,to:200,len:.13,vol:.4,rise:.004,at:.4})},
cover(){air({from:350,to:900,len:.2,vol:.12,q:4,rise:.06});air({from:1200,to:4200,len:.34,vol:.17,rise:.12,at:.08});thump(85,.28,.42)},
word(){air({from:2600,to:1500,len:.05,vol:.2,rise:.003,q:2});pluck(r(560,600),0,.05,.12)},
drop(){air({from:1500,to:900,len:.06,vol:.16,rise:.003,q:2})},
// the pen crosses the page line by line, faster and faster, in step with the words
ink(sec=.6,lines=7){for(let i=0;i<lines;i++){const a=sec*Math.sqrt(i/lines),b=sec*Math.sqrt((i+1)/lines),L=Math.max(.07,b-a);air({from:r(1300,1700),to:r(2400,3200),len:L,vol:.17,q:3.2,rise:L*.3,at:a,pan:0})}thump(120,.35,.16,sec)},
rose(n=1){tune([['D5',0],['Fs5',.09],['A5',.18]].slice(0,n),.09)},
// opening the book: a short rising flourish
flourish(){tune([['D4',0],['A4',.09],['D5',.18],['E5',.27],['F5',.34],['E5',.41],['D5',.48,1.3]],.06)},
// the challenge is met: a quick trill that settles
met(){tune([['A5',0,.3],['G5',.06,.3],['A5',.12,.3],['G5',.18,.3],['Fs5',.25,.5],['A5',.34,1.2]],.07)},
// finished: a run up, a turn, and a rolled chord that ends in the major, as old pieces do
done(){tune([['D5',0,.5],['E5',.08,.5],['F5',.16,.5],['G5',.24,.5],['A5',.32,.7],['G5',.46,.4],['F5',.53,.4],['E5',.6,.4],['Cs5',.7,.6],['D4',.92,2.2],['A4',.97,2.2],['D5',1.02,2.2],['Fs5',1.07,2.2],['A5',1.12,2.2],['D6',1.17,2.2]],.08)},
press(){thump(210,.2);air({from:1800,to:900,len:.035,vol:.12,rise:.002})}};
let met=false;
const api={wake,
// once per visit, as soon as the browser allows sound
hello(){wake();if(!c||off||met)return;c.resume().then(()=>{if(!met&&ready()){met=true;F.rattle()}}).catch(()=>{})},get off(){return off},set off(v){off=v;if(!v)wake()}};for(const k in F)api[k]=(...a)=>{if(ready())try{F[k](...a)}catch{}};return api})();
