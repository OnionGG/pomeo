// Every sound is made here, from noise and plucked notes. Nothing is loaded.
// Browsers stay silent until the first tap, so wake() runs on every press.
window.Snd=(()=>{
let c,out,hiss,off=false;
function wake(){if(off)return;if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;c=new A();out=c.createGain();out.gain.value=.8;out.connect(c.destination);hiss=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(c.state!=='running')c.resume().catch(()=>{})}
const ready=()=>c&&!off&&c.state==='running',r=(a,b)=>a+Math.random()*(b-a);
function chain(pan){const g=c.createGain();if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p).connect(out)}else g.connect(out);return g}
// a breath of filtered noise: paper, cloth and ink are all this with different numbers
function air(o){const t=c.currentTime+(o.at||0),s=c.createBufferSource(),f=c.createBiquadFilter(),g=chain(o.pan||0);s.buffer=hiss;s.loop=true;f.type=o.type||'bandpass';f.Q.value=o.q||.9;f.frequency.setValueAtTime(o.from,t);f.frequency.exponentialRampToValueAtTime(o.to,t+o.len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.vol,t+(o.rise||.02));g.gain.exponentialRampToValueAtTime(.0001,t+o.len);s.connect(f).connect(g);s.start(t,Math.random()*.8);s.stop(t+o.len+.02)}
function pluck(hz,at=0,vol=.13,len=.5){const t=c.currentTime+at,g=chain(0);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);for(const[m,type]of[[1,'triangle'],[2.003,'sine']]){const o=c.createOscillator();o.type=type;o.frequency.value=hz*m;o.connect(g);o.start(t);o.stop(t+len)}}
function thump(hz,vol,at=0){const t=c.currentTime+at,o=c.createOscillator(),g=chain(0);o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*.4,t+.16);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g);o.start(t);o.stop(t+.24)}
const F={
page(pan=0){air({from:r(900,1500),to:r(3200,5200),len:r(.13,.24),vol:r(.1,.2),rise:.03,pan});air({from:r(3500,5500),to:2200,len:.05,vol:r(.05,.12),rise:.004,pan,at:r(.12,.19)})},
book(){air({from:500,to:1400,len:.38,vol:.13,rise:.2});thump(120,.7,.4);air({type:'lowpass',from:900,to:200,len:.13,vol:.4,rise:.004,at:.4})},
cover(){air({from:350,to:900,len:.2,vol:.12,q:4,rise:.06});air({from:1200,to:4200,len:.34,vol:.17,rise:.12,at:.08});thump(85,.28,.42)},
word(){air({from:2600,to:1500,len:.05,vol:.2,rise:.003,q:2});pluck(r(560,600),0,.05,.12)},
drop(){air({from:1500,to:900,len:.06,vol:.16,rise:.003,q:2})},
ink(){for(let i=0;i<7;i++)air({from:r(1500,2000),to:r(2300,3100),len:r(.08,.12),vol:.17,q:3.5,rise:.015,at:i*.085,pan:i%2?.35:-.35})},
rose(n=1){[587,740,880].slice(0,n).forEach((h,i)=>pluck(h,i*.08))},
done(){[294,370,440,587,740,880].forEach((h,i)=>pluck(h,i*.075,.13,.9))},
press(){thump(210,.2);air({from:1800,to:900,len:.035,vol:.12,rise:.002})}};
const api={wake,get off(){return off},set off(v){off=v;if(!v)wake()}};for(const k in F)api[k]=(...a)=>{if(ready())try{F[k](...a)}catch{}};return api})();
