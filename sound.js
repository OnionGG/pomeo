// Every sound is made here, from noise and plucked notes. Nothing is loaded.
// Browsers stay silent until the first tap, so wake() runs on every press.
window.Snd=(()=>{
let c,out,hiss,off=false,touched=false; // touched: nothing plays, or waits to play, before the first tap
function wake(e){if(e)touched=true;if(off)return;if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;c=new A();out=c.createGain();out.gain.value=.8;out.connect(c.destination);hiss=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;load()}if(touched&&c.state!=='running')c.resume().catch(()=>{})}
const ready=()=>c&&!off&&touched&&c.state==='running',r=(a,b)=>a+Math.random()*(b-a);
function chain(pan){const g=c.createGain();g.gain.value=0;/* silent until its note starts, or it clicks */if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p).connect(out)}else g.connect(out);return g}
// a breath of filtered noise: paper, cloth and ink are all this with different numbers
function air(o){const t=c.currentTime+(o.at||0),s=c.createBufferSource(),f=c.createBiquadFilter(),g=chain(o.pan||0);s.buffer=hiss;s.loop=true;f.type=o.type||'bandpass';f.Q.value=o.q||.9;f.frequency.setValueAtTime(o.from,t);f.frequency.exponentialRampToValueAtTime(o.to,t+o.len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.vol,t+(o.rise||.02));g.gain.exponentialRampToValueAtTime(.0001,t+o.len);s.connect(f).connect(g);s.start(t,Math.random()*.8);s.stop(t+o.len+.02)}
// the harpsichord: recordings of a real one (harpsichord.js), played in a large, soft hall
let harp=[],room,send,loaded;
function load(){if(loaded)return loaded;
  // the hall: a moment of quiet, then a long tail of soft noise that darkens as it fades. Every note goes through it
  const n=c.sampleRate*2.8|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);let y=0;for(let i=0;i<n;i++){const t=i/n;y+=(Math.random()*2-1-y)*(.55-.42*t);d[i]=y*Math.pow(1-t,3.2)*Math.min(1,Math.max(0,t*2.8-.018)/.03)}}
  room=c.createConvolver();room.buffer=b;send=hall();
  return loaded=Promise.all((window.HARP||[]).map(([hz,s])=>new Promise(ok=>{const raw=Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer;
    c.decodeAudioData(raw,b=>{const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.02)i++;harp.push({hz,b,from:Math.max(0,i/b.sampleRate-.003)});ok()},ok)}))).then(()=>{})}
// a way into the hall. When the harmony moves on, let() fades the old chord's echo so it does not blur the new one
function hall(){const v=c.createConvolver(),wet=c.createGain();v.buffer=room.buffer;wet.gain.value=.85;v.connect(wet).connect(out);v.let=(at,over)=>{const t=c.currentTime+at;wet.gain.setValueAtTime(.85,t);wet.gain.linearRampToValueAtTime(0,t+over)};return v}
function pluck(hz,at=0,vol=.1,len=1.4,to=send){if(!harp.length)return;const near=harp.reduce((a,b)=>Math.abs(Math.log(b.hz/hz))<Math.abs(Math.log(a.hz/hz))?b:a),t=c.currentTime+at+(at?r(-.005,.005):0),s=c.createBufferSource(),g=chain(r(-.12,.12));
  // no two plucks are quite the same, and the felt damps the string when the key comes up
  s.buffer=near.b;s.playbackRate.value=hz/near.hz*r(.9988,1.0012);const v=vol*4*r(.88,1.08);g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+Math.max(.03,len-Math.min(.3,len*.5)));g.gain.exponentialRampToValueAtTime(.0004,t+len);s.connect(g);g.connect(to);s.start(t,near.from);s.stop(t+len+.02)}
const step=(n,vol,at=0)=>{const k=(n-1)%28,i=k>14?28-k:k;pluck(293.66*2**((12*Math.floor(i/7)+[0,2,3,5,7,8,11][i%7])/12),at,vol,.75)};
// notes by name, so tunes read like tunes. A tune is [note, when, how long]
const N={G2:98,A2:110,D3:146.8,E3:164.8,G3:196,Gs3:207.7,A3:220,Bf3:233.1,Cs4:277.2,D4:293.7,E4:329.6,Fs4:370,G4:392,F4:349.2,Gs4:415.3,A4:440,B4:466.2,C5:523.3,Cs5:554.4,D5:587.3,E5:659.3,F5:698.5,Fs5:740,G5:784,A5:880,D6:1174.7};
const tune=(a,vol,to)=>a.forEach(([n,at,len,loud=1])=>pluck(N[n],at,vol*loud,len,to));
// Pomeo's motif, shared by the way in and the finish. It digs under: four plain, heavy notes in octaves, with chord four held beneath them.
// The last one hangs over into chord five, so the two chords overlap instead of meeting at a seam
const dig=t=>[['G2',0,1,.8],['D4',.02,.5,.4],['B4',0,.3,1.15],['Bf3',0,.3,.7],['A4',.2,.3,1.1],['A3',.2,.3,.7],['G4',.4,.42,1.1],['G3',.4,.55,.7],['D4',.6,.52,1.1],['D3',.6,.4,.75]].map(([n,at,len,v])=>[n,t+at,len,v]);
// ...then it swoops up through chord five, one note of the chord at a time. Each rings on until `end`, so the climb is the chord
const swoop=(t,end)=>[['A2',0,.85],['E3',.09,.55],['A3',.175,.6],['Cs4',.255,.75],['E4',.335,.75],['G4',.415,.8],['Cs5',.5,.9]].map(([n,at,v])=>[n,t+at,end-at,v]);
function thump(hz,vol,at=0){const t=c.currentTime+at,o=c.createOscillator(),g=chain(0);o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*.4,t+.16);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g);o.start(t);o.stop(t+.24)}
const F={
page(pan=0){air({from:r(900,1500),to:r(3200,5200),len:r(.13,.24),vol:r(.1,.2),rise:.03,pan});air({from:r(3500,5500),to:2200,len:.05,vol:r(.05,.12),rise:.004,pan,at:r(.12,.19)})},
// a whole sheaf picked up and shaken twice: crisp crackles over a soft body
rattle(){for(const[at,n,v]of[[0,15,1],[.34,20,.8]]){air({from:600,to:2100,len:.3,vol:.12*v,rise:.09,at});for(let i=0;i<n;i++)air({type:'highpass',from:r(2600,6200),to:r(1800,3600),len:r(.014,.05),vol:r(.05,.17)*v,rise:.002,pan:r(-.5,.5),at:at+Math.pow(Math.random(),1.4)*.34})}air({from:1400,to:4200,len:.22,vol:.09,rise:.1,at:.7})},
// The whole game is one question and answer in D minor. The way in: dig, swoop, and fly up onto chord five (A7), left open.
// Finishing plays the very same notes, but just when it should fly up again it pauses, and settles on the root: a perfect cadence
motif(){const t=.15;tune([...dig(t),...swoop(t+.8,2.3),['E5',t+1.4,1.9,1.2]],.08)},
book(){air({from:500,to:1400,len:.38,vol:.13,rise:.2});thump(120,.7,.4);air({type:'lowpass',from:900,to:200,len:.13,vol:.4,rise:.004,at:.4})},
cover(){air({from:350,to:900,len:.2,vol:.12,q:4,rise:.06});air({from:1200,to:4200,len:.34,vol:.17,rise:.12,at:.08});thump(85,.28,.42)},
// choosing words climbs D minor (the harmonic scale, like the motif), one step per word. After two octaves it turns and comes back down
word(n=1,mark){air({from:2600,to:1500,len:.05,vol:.12,rise:.003,q:2});step(n,mark?.04:.065);if(mark)step(n+1,.03,.07)},
drop(n=0){air({from:1500,to:900,len:.06,vol:.14,rise:.003,q:2});if(n)step(n,.035)},
// the pen crosses the page line by line, faster and faster, in step with the words
ink(sec=.6,lines=7){for(let i=0;i<lines;i++){const a=sec*Math.sqrt(i/lines),b=sec*Math.sqrt((i+1)/lines),L=Math.max(.07,b-a);air({from:r(1300,1700),to:r(2400,3200),len:L,vol:.17,q:3.2,rise:L*.3,at:a,pan:0})}thump(120,.35,.16,sec)},
rose(n=1){tune([['D5',0],['Fs5',.09],['A5',.18]].slice(0,n),.09)},
// opening the book: just the swoop, still waiting on chord five
flourish(){tune([...swoop(0,1.5),['E5',.6,1.3,1.05]],.055)},
// the challenge is met: a quick trill that settles
met(){tune([['A5',0,.3],['G5',.06,.3],['A5',.12,.3],['G5',.18,.3],['E5',.25,.5],['A5',.34,1.2]],.07)},
// finished: the motif again, home to chord one, in the major, as old pieces end. The root comes last and on top
done(){const old=hall();old.let(1.45,.5);tune([...dig(0),...swoop(.8,.84)],.08,old);tune([['D3',1.56,2.6,.95],['A3',1.6,2.5,.5],['D4',1.64,2.5,.6],['Fs4',1.68,2.5,.42],['D5',1.74,2.7,1.5]],.08)},
press(){thump(210,.2);air({from:1800,to:900,len:.035,vol:.12,rise:.002})}};
const api={wake,
// tap to play: the papers are swept up and the mystery begins
enter(){wake(true);if(c&&!off)Promise.all([c.resume(),load()]).then(()=>{if(ready()){F.rattle();F.motif()}}).catch(()=>{})},get off(){return off},set off(v){off=v;if(!v)wake()}};for(const k in F)api[k]=(...a)=>{if(ready())try{F[k](...a)}catch{}};return api})();
