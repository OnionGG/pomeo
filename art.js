// All of Pomeo's pictures, drawn in code in big square pixels.
// bard() draws Shakespeare at any size. The menu, a loose page and the app icon all use him.
window.Art=(()=>{
let g,seed=7;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(p,q,t)=>{p=hex(p);q=hex(q);t=Math.max(0,Math.min(1,t));return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function poly(p,c){let a=1e9,z=-1e9;for(const q of p){a=Math.min(a,q[1]);z=Math.max(z,q[1])}
  for(let y=Math.floor(a);y<z;y++){const xs=[];p.forEach((q,i)=>{const n=p[(i+1)%p.length],k=y+.5;if((q[1]<=k)!==(n[1]<=k))xs.push(q[0]+(k-q[1])/(n[1]-q[1])*(n[0]-q[0]))});
    xs.sort((k,n)=>k-n);for(let i=0;i+1<xs.length;i+=2){const w=Math.round(xs[i+1])-Math.round(xs[i]);if(w>0)R(xs[i],y,w,1,c)}}}
function disc(x,y,r,c){for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j+r*.6));R(x-w,y+j,w*2+1,1,c)}}
function pool(G,x,y,r,c,a,s=1){G.save();G.translate(x,y);G.scale(1,s);const q=G.createRadialGradient(0,0,0,0,0,r);for(const[k,v]of[[0,1],[.12,.74],[.3,.4],[.55,.15],[.8,.035],[1,0]])q.addColorStop(k,`rgba(${c},${v*a})`);G.fillStyle=q;G.fillRect(-r,-r,r*2,r*2);G.restore()}
function vert(y0,y1,stops,w){const q=g.createLinearGradient(0,y0,0,y1);stops.forEach((s,i)=>q.addColorStop(i/(stops.length-1),s));g.fillStyle=q;g.fillRect(0,y0,w,y1-y0)}

/* ---------- the avatar: the Bard with his eyes blacked out, 52 by 56 ---------- */
// Flat colours, a few tones each. Nothing ever shows through the bar: brows and mouth do all the acting.
// Each mood is five brow heights, outer end first, for his left and right as we see them, then a mouth.
const MOODS={calm:[[17,16,16,16,17],[17,16,16,16,17],'smirk'],talk:[[16,15,15,15,16],[16,15,15,15,16],'open'],proud:[[14,13,13,13,14],[14,13,13,13,14],'grin'],sly:[[16,16,17,17,17],[14,13,12,13,14],'smirk'],cross:[[14,15,15,16,17],[14,15,15,16,17],'frown'],shock:[[13,12,12,12,13],[13,12,12,12,13],'oh']};
function oval(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry;if(u*u+v*v<1)R(x,y,1,1,typeof c==='string'?c:c(u,v))}}
function avatar(mood='calm'){const c=mk(50,54),G=g;g=c.getContext('2d');const[left,right,mouth]=MOODS[mood],dots=(a,k)=>a.forEach(([x,y])=>R(x,y,1,2,k));
  // doublet
  poly([[5,54],[8,46],[15,41],[35,41],[42,46],[45,54]],'#7c2844');poly([[25,41],[35,41],[42,46],[45,54],[25,54]],'#5c1c38');for(const y of[47,51])R(24,y,2,2,'#ffc05c');for(const x of[13,36])R(x,45,1,9,'#c98a3e');
  // curls
  for(const s of[-1,1]){const X=x=>25+s*x;for(const[x,y,r]of[[11,17,3.5],[12.5,22,4],[13.5,27.5,4.4],[12.5,33,3.6]])oval(X(x),y,r,r,s<0?'#8a4a34':'#6b3530');for(const[x,y]of[[12,20],[14,26],[13,31]])oval(X(x)-1,y-1,1.6,1.2,s<0?'#b8704a':'#8a4a34')}
  // ruff: even folds, fanning out from under the chin
  oval(25,41.5,18,5.5,'#8f97bd');oval(25,40,18,5.5,(u,v)=>{const f=Math.abs(Math.floor(u*9.5/(1+Math.max(0,v)*.12)+40))%2;return v<-.3?(f?'#cfd6ea':'#e6ebf6'):f?'#c3cbe2':'#ffffff'});
  // head
  oval(25,20,11.5,18,(u,v)=>u*.8+v*.25>.62?'#c97f5c':u*.8+v*.25>.4?'#eab080':(u+.45)**2*2+(v+.6)**2*5<.35?'#fff0cf':'#fbd7a4');
  dots(left.map((y,i)=>[15+i,y]),'#5c2d2c');dots(right.map((y,i)=>[34-i,y]),'#5c2d2c');
  R(24,25,3,3,'#eab080');R(26,25,1,3,'#c97f5c');
  // moustache, mouth, beard, earring
  dots([[23,29],[22,29],[21,30],[20,30],[19,30],[18,29],[17,28]],'#5c2d2c');dots([[26,29],[27,29],[28,30],[29,30],[30,30],[31,29],[32,28]],'#5c2d2c');
  if(mouth==='open'){R(21,32,8,3,'#6d1a30');R(22,32,6,1,'#ffffff');R(23,34,4,1,'#e8505c')}
  if(mouth==='grin'){R(19,32,12,1,'#6d1a30');R(20,33,10,1,'#ffffff');R(21,34,8,1,'#6d1a30');for(const x of[22,25,28])R(x,33,1,1,'#c3cbe2')}
  if(mouth==='smirk'){R(22,33,6,1,'#a8404a');R(28,32,2,1,'#a8404a')}
  if(mouth==='frown'){R(22,33,6,1,'#a8404a');R(21,34,1,1,'#a8404a');R(28,34,1,1,'#a8404a')}
  if(mouth==='oh'){R(23,32,4,3,'#6d1a30');R(24,34,2,1,'#e8505c')}
  poly([[22,35],[28,35],[26,43],[24,43]],'#6b3530');R(23,35,1,5,'#8a4a34');R(11,34,2,2,'#ffc05c');
  // the redaction
  R(11,19,28,5,'#0d0b16');R(13,19,14,1,'#38324f');
  // one dark line around the lot
  const out=mk(52,56),q=out.getContext('2d');for(const[x,y]of[[0,1],[2,1],[1,0],[1,2]])q.drawImage(c,x,y);q.globalCompositeOperation='source-in';q.fillStyle='#1b1430';q.fillRect(0,0,52,56);q.globalCompositeOperation='source-over';q.drawImage(c,1,1);g=G;return out}

/* ---------- the logo: a gold P on a green book, then parchment lettering ---------- */
const ring=(x,y,cx,cy,rx,ry,ix,iy)=>Math.hypot((x-cx)/rx,(y-cy)/ry)<1&&Math.hypot((x-cx)/ix,(y-cy)/iy)>=1;
const box=(x,y,a,b,w,h)=>x>=a&&x<a+w&&y>=b&&y<b+h;
// each letter answers "is this pixel ink?" measured from its top left corner
const LET={
P:(x,y)=>box(x,y,2,0,6,27)||box(x,y,0,0,10,2)||box(x,y,0,25,11,2)||(x>=7&&ring(x+.5,y+.5,9,8,11,8,5.4,5.2)),
o:(x,y)=>ring(x+.5,y+.5,8,8.5,8,8.5,3.2,6),
e:(x,y)=>(ring(x+.5,y+.5,8,8.5,8,8.5,3.3,6)&&!(x>8&&y>9&&y<12))||box(x,y,3,7,12,2),
m:(x,y)=>[2,10,18].some((a,i)=>box(x,y,a,i?3:0,5,i?14:17))||box(x,y,0,0,5,2)||(y<6&&(ring(x+.5,y+.5,9.5,6,5.5,6,3.4,3.4)||ring(x+.5,y+.5,17.5,6,5.5,6,3.4,3.4)))};
function letter(k,X,Y,paint){for(let y=0;y<28;y++)for(let x=-1;x<27;x++)if(LET[k](x,y))R(X+x,Y+y,1,1,paint(x,y,!LET[k](x,y-1),!LET[k](x,y+1)))}
// drawn in layers, the book then each letter, so every piece can float by itself
function logo(){const parts=[],layer=()=>{const c=mk(119,64);g=c.getContext('2d');g.translate(-2,0);parts.push(c)};layer();seed=23;const top=17,q=35;
  // the book: shadow, page edges, green cloth, spine, gold border and corners
  R(5,12,q+1,51,'#120c20');R(4,14,q+1,46,'#0b2a30');for(let i=0;i<5;i++){R(5,55+i,q-1-(i>3),1,i%2?'#c9ad7e':'#f6e6c2');R(q+1+Math.min(i,2),14,1,43,i%2?'#c9ad7e':'#f6e6c2')}R(4,60,q+1,2,'#0b2a30');
  R(2,9,q,46,'#1c6a5e');for(let i=0;i<170;i++)R(ri(6,q),ri(10,53),1,1,rnd()<.5?'#247a6a':'#165549');
  R(2,9,q,1,'#58b59a');R(2,54,q,1,'#0f3f3b');R(2,9,4,46,'#124a47');R(6,9,1,46,'#0d3636');R(3,9,1,46,'#2f8674');
  for(const[x,y,w,h]of[[8,11,q-8,1],[8,52,q-8,1],[q-1,11,1,42],[8,11,1,42]])R(x,y,w,h,'#d79a45');
  for(const[y,d]of[[9,1],[54,-1]])for(let i=0;i<7;i++)R(q+2-(7-i),y+d*i,7-i,1,i===0?'#fff0b8':i<3?'#ffc974':'#d79a45');
  letter('P',12,top+2,()=>'#0b2f30');letter('P',11,top,(x,y,t,b)=>t?'#fff6d0':b?'#a8622c':y<9?'#ffd98a':y<18?'#ffc05c':'#e99c42');
  // letters are spaced by the white between them, not by their edges
  for(const[k,x]of[['o',43],['m',60],['e',86],['o',104]]){layer();for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1],[0,2],[0,3],[1,2],[1,3],[-1,2],[-1,3]])letter(k,x+i,top+10+j,()=>'#1a1228');letter(k,x,top+10,(q,y,t)=>t?'#fff8e4':y>12?'#dcc497':'#f3e4c0')}
  return parts}

/* ---------- the table ---------- */
const P=3; // one art pixel is three screen pixels wide
let cv,ctx,W,H,K=P,table,pages=[],lights=[],motes=[],raf=0,on=false,t0=0,away=false,heard=()=>{},frameN=0,moving=true;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const PAPER=[['#f3e8cf','#fffaea','#c8b299'],['#f8efda','#fffbee','#d0bda3'],['#eadcbe','#f9efd8','#bda58c'],['#f5ebd3','#fffaea','#cab59b']];
// a loose page: scribble for text, some of it blacked out, sometimes a woodcut
function sheet(kind,k){const n=k;const w=ri(38,43),h=ri(50,57),c=mk(w,h),G=g;g=c.getContext('2d');const[base,hi,lo]=PAPER[k%4];R(0,0,w,h,base);R(0,0,w,1,hi);R(0,0,1,h,hi);R(w-1,0,1,h,lo);R(0,h-1,w,1,lo);for(let i=0;i<16;i++)R(ri(1,w-3),ri(1,h-2),ri(1,3),1,mix(base,lo,.35));
  let y=5;if(kind){const d=w-10;R(5,5,d,27,mix(base,lo,.3));if(kind==='bard'){R(5,5,d,27,'#5b4080');g.save();g.beginPath();g.rect(5,5,d,27);g.clip();g.drawImage(avatar(),Math.round(w/2-26),-3);g.restore()}
      else g.drawImage(cut(kind),Math.round(w/2-12),7);R(5,5,d,1,'#4a2c36');R(5,31,d,1,'#4a2c36');R(5,5,1,27,'#4a2c36');R(4+d,5,1,27,'#4a2c36');y=36}
  else{R(w/2-8,y,16,2,'#4a2c36');y+=6}
  const bars=n%6===2;for(;y<h-5;y+=4){let x=4;const end=w-4-(rnd()<.25?ri(5,14):0);while(x<end-1){const q=Math.min(ri(3,8),end-x);if(bars&&rnd()<.78)R(x,y-1,q+1,3,'#1b1430');else{if(bars)R(x-1,y-1,q+1,3,'#ffc05c');for(let i=0;i<q-1;i++)if(rnd()<.8)R(x+i,y,1,rnd()<.3?2:1,'#4b4560')}x+=q+1}}
  if(rnd()<.2){const x=ri(9,w-9),q=ri(h-14,h-8);disc(x,q,4,'#8d1d3c');disc(x-1,q-1,2,'#e0485a')}
  for(let i=0;i<9;i++){const e=ri(0,3),q=ri(2,46);g.clearRect(e===0?0:e===1?w-1:Math.min(q,w-9),e===2?0:e===3?h-1:q,e<2?1:ri(1,4),e<2?ri(1,4):1)}g.clearRect(0,0,1,1);g.clearRect(w-1,0,1,1);g.clearRect(0,h-1,1,1);poly([[w-7,h],[w,h-7],[w,h]],lo);poly([[w-7,h],[w-7,h-7],[w,h-7]],hi);g=G;return c}
// tiny woodcuts, 24 by 22
function cut(kind){const c=mk(24,22),G=g;g=c.getContext('2d');const I='#3a2032',J='#93695c';
  if(kind==='whale'){for(let i=0;i<24;i+=4){R(i,17,2,1,J);R(i+2,18,2,1,J)}poly([[2,12],[5,8],[13,7],[18,11],[19,16],[4,17]],I);poly([[17,12],[21,5],[23,8],[19,15]],I);poly([[20,6],[17,3],[22,4]],I);R(6,11,1,1,'#fff2cf');R(4,14,7,1,J);R(7,2,1,5,J);R(5,2,2,1,J);R(8,1,2,1,J)}
  if(kind==='skull'){disc(12,8,7,I);disc(12,8,6,'#fff2cf');R(8,13,8,5,I);R(9,13,6,4,'#fff2cf');disc(9,8,1,I);disc(15,8,1,I);R(12,11,1,2,I);R(10,15,1,2,I);R(12,15,1,2,I);R(14,15,1,2,I)}
  if(kind==='heart'){for(let y=0;y<15;y++)for(let x=0;x<17;x++){const X=(x-8)/7,Y=(6-y)/7;if((X*X+Y*Y-.8)**3-X*X*Y**3<0)R(4+x,3+y,1,1,x+y<9?'#e0485a':'#8d1d3c')}line(1,19,22,3,I);R(20,2,3,3,I);R(1,17,3,1,I)}
  if(kind==='rabbit'){R(8,1,3,9,I);R(14,2,3,8,I);R(9,2,1,7,'#ee9a9a');R(15,3,1,6,'#ee9a9a');disc(12,13,6,I);disc(12,13,5,'#fff2cf');R(9,12,2,2,'#c92f48');R(14,12,2,2,'#c92f48');R(12,15,1,1,I);R(5,16,4,1,J);R(16,16,4,1,J)}
  g=G;return c}
function line(x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,1,1,c)}
// turn a sheet without smoothing, so the pixels stay square, and give it a hard shadow
function turned(src,a){const co=Math.cos(a),si=Math.sin(a),w=src.width,h=src.height,n=Math.ceil(Math.hypot(w,h))+6,c=mk(n,n),G=c.getContext('2d'),s=src.getContext('2d').getImageData(0,0,w,h).data,d=G.createImageData(n,n),hit=(x,y)=>{const X=x-n/2,Y=y-n/2,u=Math.floor(X*co+Y*si+w/2),v=Math.floor(-X*si+Y*co+h/2);return u>=0&&v>=0&&u<w&&v<h?(v*w+u)*4:-1};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const p=hit(x,y),q=(y*n+x)*4;if(p>=0&&s[p+3]){d.data.set([s[p],s[p+1],s[p+2],255],q)}else if(hit(x-2,y-4)>=0)d.data.set([20,8,28,165],q)}
  G.putImageData(d,0,0);return c}
function build(){const w=innerWidth,h=innerHeight;W=Math.ceil(w/P);H=Math.ceil(h/P);K=P*Math.min(2,Math.ceil(devicePixelRatio||1));cv.width=W*K;cv.height=H*K;cv.style.width=W*P+'px';cv.style.height=H*P+'px';seed=77;
  table=mk(W,H);g=table.getContext('2d');const wood=['#6b3440','#5e2d3b','#743b43','#643040'];
  for(let x=-8,i=0;x<W;x+=31,i++){const c=wood[i%4];R(x,0,31,H,c);for(let j=0;j<H/5;j++){const X=x+ri(2,27),Y=ri(0,H),l=ri(8,34);R(X,Y,1,l,mix(c,rnd()<.5?'#3a1a2c':'#a3604f',.35))}for(let j=0;j<H/110;j++){const X=x+ri(8,22),Y=ri(0,H);disc(X,Y,3,mix(c,'#3a1a2c',.45));disc(X,Y,1,'#3a1a2c')}R(x,0,1,H,'#2d1426');R(x+1,0,1,H,mix(c,'#c47f60',.4));const e=ri(20,H-20);R(x,e,31,1,'#2d1426');R(x+3,e+3,1,1,'#2d1426');R(x+27,e+3,1,1,'#2d1426')}
  // spilled ink and a cup ring
  for(let i=0;i<30;i++){const a=rnd()*6.283,r=rnd()*15;disc(W*.86+Math.cos(a)*r,H*.6+Math.sin(a)*r*.8,ri(1,5),'#1b1430')}
  const kinds=['bard',0,0,'whale',0,0,'skull',0,0,'heart',0,0,'rabbit',0,0,0];pages=[];let n=0;for(let y=10,r=0;y<H+30;y+=55,r++)for(let x=(r%2)*-27+14;x<W+30;x+=50){const a=(rnd()-.5)*1.3+(rnd()<.18?1.57:0);pages.push({c:turned(sheet(kinds[(n*5)%16],n),a),x:x+ri(-7,7),y:y+ri(-7,7),d:rnd()*.75,a:0,hit:0});n++}
  pages.sort((p,q)=>p.d-q.d);const late=t0&&performance.now()-t0>1300;for(const p of pages){p.a=Math.atan2(p.y-H/2,p.x-W/2)+(rnd()-.5)*.7;p.hit=late;p.s=(rnd()-.5)*2.4}
  // candlelight in hard steps, with a checked edge between them
  lights=[0,1,2].map(k=>{const c=mk(W,H),G=c.getContext('2d'),d=G.createImageData(W,H),R0=Math.max(W*.62,H*.5)*(1+k*.022);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=Math.hypot(x-W*.5,(y-H*.46)*.72)/R0,s=Math.max(0,Math.min(5,Math.floor(v*5-1.3+((x+y)%2)*.38)));const q=(y*W+x)*4;d.data.set([22,9,38,[0,34,74,116,156,190][s]],q)}G.putImageData(d,0,0);return c});
  motes=[...Array(12)].map(()=>({x:rnd()*W,y:rnd()*H,p:rnd()*6,s:.05+rnd()*.09}));t0||=performance.now();frame(performance.now())}
const OUT=.7,IN=.95; // seconds each page takes to leave or arrive
function frame(t){g=ctx;g.setTransform(K,0,0,K,0,0);g.imageSmoothingEnabled=false;moving=false;g.drawImage(table,0,0);const m=calm.matches?99:(t-t0)/1000,D=Math.hypot(W,H)*.8+40;
  for(const p of pages){const k=Math.max(0,Math.min(1,(m-(away?(.75-p.d)*.55:p.d))/(away?OUT:IN))),e=away?k*k*k:(1-k)**4,o=p.c.width/2;if(k<1)moving=true;if(k>0&&!p.hit){p.hit=1;heard(p.x/W*2-1)}
    if(e>=1)continue;if(!e){g.drawImage(p.c,Math.round(p.x-o),Math.round(p.y-o));continue}
    g.save();g.translate(p.x+Math.cos(p.a)*e*D,p.y+Math.sin(p.a)*e*D);g.rotate(p.s*e);g.drawImage(p.c,-o,-o);g.restore()}
  g.drawImage(lights[calm.matches?1:Math.floor(1.5+1.49*Math.sin(m*5)*Math.sin(m*2.3))]||lights[1],0,0);
  if(!calm.matches)for(const q of motes){q.y-=q.s;q.x+=Math.sin(m+q.p)*.08;if(q.y<0)q.y=H;if(Math.sin(m*1.4+q.p)>-.2){g.fillStyle='#ffd98a';g.fillRect(q.x,q.y,1,1)}}}
function loop(t){raf=0;if(!on)return;if(moving||frameN++%2===0)frame(t);if(!calm.matches)raf=requestAnimationFrame(loop)}

/* ---------- the icon ---------- */
function icon(){const o=mk(64,64);g=o.getContext('2d');R(0,0,64,64,'#e8505c');for(let i=0;i<12;i++)poly([[32,34],[32+Math.cos(i*.5236)*70,34+Math.sin(i*.5236)*70],[32+Math.cos(i*.5236+.26)*70,34+Math.sin(i*.5236+.26)*70]],'#d03a50');g.drawImage(avatar(),6,9);return o}

/* ---------- little menu pictures ---------- */
const INK={k:'#1a1430',r:'#c93a55',p:'#ff8d8a',d:'#7d1d3e',g:'#4f9a68',y:'#ffc974',o:'#c98a3e',w:'#fff6dc',c:'#d9c294',b:'#5a7fc0',l:'#a9bcff',s:'#f0c295'};
const PIC={
rose:['....rrr.....','..rrppprr...','.rrpdddprr..','.rpdrrrdpr..','.rrdrpddrr..','..rrddddr...','...rrrrr....','.....g..gg..','.gg..g.ggg..','.gggggggg...','..gg.g......','.....g......'],
crown:['............','.....yy.....','.....rr.....','y....yy....y','yy..yyyy..yy','yyyyywyyyyyy','yywyyyyyywyy','yyyyyyyyyyyy','.yyyyyyyyyo.','.orolobooro.','.yyyyyyyyoo.','............'],
friends:['............','..kkk..ooo..','.kksk.oosso.','.ksss.osssso','..sss..ssso.','.wwww.wwwww.','wwwwwwwwwwww','.rrrr.bbbbb.','rrrrrrbbbbbb','rryrrrbblbbb','rrrrrrbbbbbb','rryrrrbblbbb'],
scroll:['.ccccccccc..','cwwwwwwwwcc.','ccwwwwwwwwc.','.wkkkkkwkw..','.wwwwwwwww..','.wkkwyyykw..','.wwwwwwwww..','.wyykkkkkw..','.wwwwwwwww..','.wkkkkwkkw..','.cwwwwwwwwc.','..ccccccccc.'],
flame:['.....r......','.....rr.....','....rrr.....','...rrrrr.r..','..rrrorrrr..','.rrroorrrrr.','.rroyyorrrr.','.rroyyyorrr.','.rrywwyyorr.','..rywwwyrr..','...rywyrr...','............'],
rosebud:['............','............','...llll.....','..l....ll...','..l.ll..l...','..l.l..ll...','...l.ll.l...','....llll....','......l.....','...ll.l.....','....lll.....','......l.....']};
function pic(name,s=3){const c=mk(12,12),G=c.getContext('2d');PIC[name].forEach((r,y)=>[...r].forEach((k,x)=>{if(INK[k]){G.fillStyle=INK[k];G.fillRect(x,y,1,1)}}));c.className='pic';c.style.width=c.style.height=12*s+'px';c.setAttribute('aria-hidden','true');return c}
const shown=(c,s,cls)=>{c.style.width=c.width*s+'px';c.className=cls;c.setAttribute('aria-hidden','true');return c};
return{icon,pic,P,start(c){cv=c;ctx=c.getContext('2d')},build,frame,scatter(out){if(away===out)return;away=out;moving=true;t0=performance.now();for(const p of pages)p.hit=0;if(calm.matches)frame(t0)},onpage(f){heard=f},play(v){on=v;if(v&&!raf)raf=requestAnimationFrame(loop)},
  mark(){const c=mk(24,31);g=c.getContext('2d');letter('P',2,3,()=>'#0b2f30');letter('P',1,1,(x,y,t,b)=>t?'#fff6d0':b?'#a8622c':y<9?'#ffd98a':y<18?'#ffc05c':'#e99c42');return shown(c,P*2,'mark')},logo(){const d=document.createElement('div');d.className='logo';d.style.width=119*P+'px';d.setAttribute('aria-hidden','true');logo().forEach((c,i)=>{c.style.setProperty('--n',i);d.append(c)});return d},avatar:(o,s=P)=>shown(avatar(o),s,'bard')}
})();
