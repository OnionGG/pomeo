// Pomeo: the front page, the menu, and the daily blackout.
// Everything is saved on this device. Other players are samples (data.js) until there is a server.
{
const $=s=>document.querySelector(s),app=$('#app'),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const FIRST=Date.UTC(2026,11,24),BONUS=1.5;
// TEST, remove before launch: a button that starts afresh on the next book. It keeps its own save, so real poems are safe.
let shift=null;try{shift=localStorage.getItem('pomeo-test')}catch{}
let KEY=shift===null?'pomeo':'pomeo-test-save';
const testButton='<button class="test" id="test">Test: next book</button>';
function freshStart(){shift=((+shift||0)+1)%PAGES.length;KEY='pomeo-test-save';S={name:'',poems:{},draft:null,votes:{},quiet:S.quiet};tab='yesterday';try{localStorage.setItem('pomeo-test',shift)}catch{}save();close()}
const today=()=>{const d=new Date();return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-FIRST)/864e5)+1+(+shift||0)};
const pageFor=n=>PAGES[(((n-1)%PAGES.length)+PAGES.length)%PAGES.length];
let S={name:'',poems:{},draft:null,votes:{}};try{S={...S,...JSON.parse(localStorage.getItem(KEY))}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const words=p=>p._w??=p.text.split(/\s+/).filter(Boolean),bare=w=>w.replace(/^[^\p{L}’]+|[^\p{L}]+$/gu,''),low=w=>bare(w).toLowerCase();
// a word on the page. Punctuation sits outside the <b>, so a word can be kept with or without it
const inked=w=>{const b=bare(w)||w,i=w.indexOf(b);return`<span>${esc(w.slice(0,i))}<b>${esc(b)}</b>${esc(w.slice(i+b.length))}</span>`};
const marked=w=>bare(w)&&bare(w)!==w; // has punctuation that could be kept
const poem=(p,keep,marks=[])=>keep.map(i=>{const w=words(p)[i];return marks.includes(i)?w:bare(w)||w}).join(' ');
const real=(p,keep)=>keep.map(i=>low(words(p)[i])).filter(Boolean),meets=(p,keep)=>{const k=real(p,keep);return k.length>0&&p.ok(k)};
// find a sample poem's words on its page
const locate=(p,t)=>{const w=words(p).map(low);let i=-1;return t.split(' ').map(q=>i=w.indexOf(low(q),i+1))};
const others=n=>{const p=pageFor(n);return p.poems.map((t,i)=>{const keep=locate(p,t),bonus=meets(p,keep),s=SAMPLES[i];return{id:n+'-'+i,name:s.name,keep,text:t,bonus,score:Math.round(s.roses*(bonus?BONUS:1))}})};
const ranked=n=>others(n).sort((a,b)=>b.score-a.score);
// a strip of the real page, blacked out, trimmed to the lines around the poem
function strip(p,keep,pad=3){const w=words(p),a=Math.max(0,keep[0]-pad),z=Math.min(w.length-1,keep.at(-1)+pad),k=new Set(keep);let h='',last=a-1,run=0;for(let i=a;i<=z;i++){if(k.has(i)){h=k.has(i-1)&&i>a?h.replace(/<\/b> $/,` ${esc(bare(w[i]))}</b> `):h+`<b>${esc(bare(w[i]))}</b> `;run=0}else if(++run<=5)h+=`<i>${esc(w[i])} </i>`}return`<p class="black" aria-label="${esc(poem(p,keep))}">${h}</p>`}
const pics=()=>document.querySelectorAll('[data-pic]').forEach(e=>{e.replaceWith(Art.pic(e.dataset.pic,+e.dataset.s||3))});
const pic=(n,s=3)=>`<span data-pic="${n}" data-s="${s}"></span>`;
const roses=n=>`<span class="roses">${n} ${pic('rose',2)}</span>`;
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,2600)};
const copy=async(t,m)=>{try{await navigator.clipboard.writeText(t);toast(m)}catch{toast('Copying is blocked here. Your text: '+t)}};
const streak=()=>{let n=today(),c=0;if(!S.poems[n])n--;while(S.poems[n]){c++;n--}return c};
const left=()=>{const d=new Date(),m=Math.ceil((new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)/6e4);return`${Math.floor(m/60)}h ${m%60}m`};

/* ---------- front page ---------- */
function front(){const n=today()-1,p=pageFor(n),b=ranked(n)[0];$('#front h1').replaceChildren(Art.logo());
  $('#best').innerHTML=`<h2>Yesterday’s best Pomeo</h2><p class="from">${esc(p.book)}<br>${esc(p.by)}, ${p.year}</p>${strip(p,b.keep,2)}<div class="who"><span>by ${esc(b.name)}</span>${roses(b.score)}</div>`;pics()}
// the logo never leaves: it glides from one screen's place to the other's while everything else clears
function glide(from,to){if(!from||!to||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=e=>{const r=e.r||e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},[x,y]=c(from),[X,Y]=c(to);
  to.animate([{transform:`translate(${x-X}px,${y-Y}px) rotate(${from.a}rad) scale(${from.w/to.offsetWidth})`},{transform:'none'}],{duration:950,easing:'cubic-bezier(.65,0,.2,1)'});
  to.querySelectorAll('canvas').forEach((n,i)=>{const a=n.getAnimations()[0];if(a&&from.t[i]!=null)a.currentTime=from.t[i]})}
const spot=e=>{if(!e)return null;const m=new DOMMatrix(getComputedStyle(e.parentElement).transform);return{r:e.getBoundingClientRect(),w:e.offsetWidth,a:Math.atan2(m.b,m.a),t:[...e.querySelectorAll('canvas')].map(n=>n.getAnimations()[0]?.currentTime)}};
function open(){if(document.body.classList.contains('open'))return;const was=spot($('#front .logo'));document.body.classList.add('open');Art.scatter(true);Snd.enter();app.hidden=false;go('menu');app.classList.add('arrive');glide(was,$('#mark .logo'))}
function close(){const was=spot($('#mark .logo'));document.body.classList.remove('open');app.hidden=true;Art.scatter(false);front();glide(was,$('#front .logo'));$('#start').focus({preventScroll:true})}

/* ---------- screens ---------- */
const head=t=>`<div class="bar"><button class="dim" data-go="menu">Back</button><h2>${t}</h2></div>`;
const plate=(n,right='<span></span>')=>`<div class="bar top"><button class="dim" data-go="menu">Back</button><h2 class="plate" aria-label="Pomeo ${n}">Pomeo <b>${n}</b></h2>${right}</div>`;
const SWEEP=matchMedia('(prefers-reduced-motion: reduce)').matches?0:2600; // how long the ink takes to cross the page
const SAMPLE='<p class="note">Sample players, until Pomeo is online</p>';
let tab='yesterday',dark=false;
const V={
menu(){const n=today(),p=pageFor(n),done=S.poems[n];app.classList.add('menu');
  app.innerHTML=`<div class="bar"><button class="dim" id="home">Table</button><span class="sp"></span><span class="chip" aria-label="${streak()} day streak">${pic('flame',2)}${streak()}</span><button class="dim" id="mute" aria-pressed="${!S.quiet}">Sound ${S.quiet?'off':'on'}</button></div><div id="mark"></div>
  <div class="host"><span id="him"></span><p class="say"><strong>${esc(p.book)}</strong><em>${esc(p.by)}, ${p.year}</em>${esc(p.fact)}</p></div>
  <button class="play" data-go="${done?'result':'play'}"><strong>${done?'See':S.draft?.day===n&&S.draft.keep.length?'Finish':'Play'} Pomeo ${n}</strong><hr><small>${done?'Next page in':'Challenge'}</small><span>${done?left():esc(p.rule)}</span></button>
  <div class="grid"><button data-go="vote">${pic('rose')}Vote on poems</button><button data-go="board">${pic('crown')}Leaderboard</button><button data-go="friends">${pic('friends')}Friends</button><button data-go="mine">${pic('scroll')}My Pomeos</button></div><div class="foot"><button class="link how" data-go="help">How to play</button>${testButton}</div>`;
  $('#mark').append(Art.logo());const him=$('#him'),show=o=>him.isConnected&&him.replaceChildren(Art.avatar(o));show(done?'proud':'talk');let k=0;clearInterval(V.t);V.t=setInterval(()=>{k++;const f=k%64;show(k<9?(k%2?'talk':'calm'):f>30&&f<36?'proud':f>50&&f<56?'sly':'calm')},190);
  $('#home').onclick=close;$('#mute').onclick=e=>{S.quiet=!S.quiet;save();Snd.off=S.quiet;e.target.textContent='Sound '+(S.quiet?'off':'on');e.target.setAttribute('aria-pressed',!S.quiet)}},
play(){const n=today(),p=pageFor(n);if(S.poems[n])return go('result');if(S.draft?.day!==n)S.draft={day:n,keep:[],marks:[]};S.draft.marks??=[];dark=false;
  app.classList.add('writing');app.innerHTML=`${plate(n,'<button class="dim" id="clear">Clear</button>')}<div class="panel rule" id="rule"><span><small></small>${esc(p.rule)}</span><button class="red" id="ink">Black out</button></div>
  <div class="book"><div class="cover" aria-hidden="true"><strong>${esc(p.book)}</strong><span id="p"></span><em>${esc(p.by)}<b>${p.year}</b></em></div><article class="page"><h3>${esc(p.book)}, ${esc(p.by)}, ${p.year}</h3><div class="words">${words(p).map((w,i)=>`<button data-w="${i}" aria-pressed="false">${inked(w)}</button>`).join('<wbr>')}</div></article></div>
  ${S.hush?'':`<button id="hush" ><span id="him"></span><span class="say"></span></button>`}`;
  app.classList.add('fresh');$('#p').append(Art.mark());$('.cover').addEventListener('animationend',e=>e.currentTarget.remove());Snd.book();clearTimeout(V.c);V.c=setTimeout(()=>$('.cover')&&(Snd.cover(),Snd.flourish()),1650);
  if(!S.hush){// the page blurs and he explains, one short thing at a time. Plain wording for now: his voice is for the owner to write
    const say=[['proud','This is blackout poetry.','Tap the words you want to keep and black out the rest. What’s left is your poem.','Next'],['sly','Two ways to play.',`Here for the poetry? Just make the best poem you can.<br><br>Here to compete? Take on the challenge for ×${BONUS} roses.`,'Start']];let k=0;
    const speak=()=>{const[m,a,b,c]=say[k];$('#him').replaceChildren(Art.avatar('talk'));setTimeout(()=>$('#him')?.replaceChildren(Art.avatar(m)),900);$('#hush .say').innerHTML=`<strong>${a}</strong>${b}<small>${c}</small>`};speak();
    $('#hush').onclick=()=>{if(++k<say.length)return speak();S.hush=true;save();$('#hush').classList.add('bye');setTimeout(()=>$('#hush')?.remove(),450)}}
  $('.words').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;if(dark)return;
    // tap: keep the word. Again: keep its punctuation too, if it has any. Again: let it go
    const i=+b.dataset.w,k=S.draft.keep,m=S.draft.marks,at=k.indexOf(i);if(at<0){k.push(i);Snd.word(k.length)}else if(marked(words(p)[i])&&!m.includes(i)){m.push(i);Snd.word(k.length,true)}else{k.splice(at,1);S.draft.marks=m.filter(x=>x!==i);Snd.drop(k.length)}paint()};
  $('#clear').onclick=()=>{if(dark){dark=false;paint();return}S.draft.keep=[];S.draft.marks=[];paint()};
  $('#ink').onclick=()=>{if(!dark){dark=true;paint();Snd.ink(SWEEP/1000||.4,bars(SWEEP));$('#ink').disabled=true;clearTimeout(V.i);V.i=setTimeout(()=>{if(dark&&$('#ink'))$('#ink').disabled=false},SWEEP+150);return}const keep=sorted();const marks=S.draft.marks;S.poems[n]={keep,marks,text:poem(p,keep,marks),bonus:meets(p,keep)};S.draft=null;save();Snd.done();go('result')};V.live=false;paint();V.live=true;fit()},
result(){const n=today(),p=pageFor(n),m=S.poems[n];if(!m)return go('play');
  app.innerHTML=`${plate(n)}<div class="host"><span id="him"></span><p class="say">${m.bonus?`Challenge complete. Your roses count ×${BONUS}.`:'Your poem is finished. See what others found on the same page.'}</p></div>
  <div class="book"><article class="page dark"><h3>${esc(p.book)}, ${esc(p.by)}, ${p.year}</h3><div class="words">${words(p).map((w,i)=>`<button tabindex="-1" class="${m.marks?.includes(i)?'marked':''}" aria-pressed="${m.keep.includes(i)}">${inked(w)}</button>`).join('<wbr>')}</div></article></div>
  <div class="panel"><p class="poem">${esc(m.text)}</p></div><div class="row"><button class="gold" id="share">Copy to share</button><button class="red" data-go="vote">Vote on others</button></div><p class="note">Saved on this device. Next page in ${left()}</p>${testButton}`;
  $('#him').append(Art.avatar(m.bonus?'proud':'calm',2));bars();$('#share').onclick=()=>copy(`Pomeo ${n}, from ${p.book}\n\n“${m.text}”${m.bonus?'\n\nChallenge met: '+p.rule.toLowerCase():''}`,'Copied. Paste it anywhere.')},
vote(){const n=today(),p=pageFor(n),sent=S.sent?.[n];
  // a steady shuffle, so nobody gets the top spot for posting first
  const list=others(n).sort((a,b)=>(a.id.charCodeAt(a.id.length-1)*37*n)%11-(b.id.charCodeAt(b.id.length-1)*37*n)%11);
  app.innerHTML=`${head('Vote')}${S.poems[n]?`<p class="note">All from ${esc(p.book)}. ${sent?'Your votes are in.':'Names appear once you vote.'}</p>${list.map(o=>{const v=S.votes[o.id];return`<article class="panel"><p class="poem">${esc(o.text)}</p><div class="row vote" role="group" aria-label="Give roses">${[1,2,3].map(q=>`<button data-v="${o.id}" data-q="${q}" aria-pressed="${v===q}" aria-label="${q} rose${q>1?'s':''}" ${sent?'disabled':''}>${pic('rose',2).repeat(q)}</button>`).join('')}</div>${v?`<p class="note">by ${esc(o.name)}${o.bonus?`, challenge met ×${BONUS}`:''}</p>`:''}</article>`}).join('')}${SAMPLE}<div class="send"><button class="${sent?'dim':'red'}" id="send" ${sent||list.some(o=>S.votes[o.id])?'':'disabled'}>${sent?'Back to the menu':list.some(o=>S.votes[o.id])?`Send votes (${list.filter(o=>S.votes[o.id]).length} of ${list.length})`:'Give a rose to vote'}</button></div>`:`<div class="panel"><p>Write yours first, so nobody else’s poem gives you ideas.</p><button class="gold" data-go="play">Play today’s Pomeo</button></div>`}`;
  if($('#send'))$('#send').onclick=()=>{if(!sent){(S.sent??={})[n]=true;save();Snd.rose(3);toast('Your votes are in')}go('menu')};
  app.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{S.votes[b.dataset.v]=+b.dataset.q;Snd.rose(+b.dataset.q);save();const y=app.scrollTop;V.vote();pics();app.scrollTop=y})},
board(){const n=today()-1,sum={};if(tab==='yesterday')for(const o of ranked(n))sum[o.name]=[o.score,o.text];else for(let d=n;d>n-7;d--)for(const o of others(d))(sum[o.name]??=[0,'Seven days of roses'])[0]+=o.score;
  app.innerHTML=`${head('Leaderboard')}<div class="seg"><button data-t="yesterday" aria-pressed="${tab==='yesterday'}">Yesterday</button><button data-t="week" aria-pressed="${tab==='week'}">This week</button></div>${Object.entries(sum).sort((a,b)=>b[1][0]-a[1][0]).map(([k,[r,t]],i)=>`<div class="li"><span class="n">${i?i+1:pic('crown',2)}</span><div>${esc(k)}<small>${esc(t)}</small></div>${roses(r)}</div>`).join('')}<div class="li"><span class="n">–</span><div>${esc(S.name||'You')}<small>You join the board when Pomeo is online</small></div></div>${SAMPLE}`;
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;go('board')})},
friends(){app.innerHTML=`${head('Friends')}${[['Inkwell Kate','Played today',12],['Dogberry','Played today',4],['Bottomley','Still staring at the page',0]].map(([a,b,c])=>`<div class="li">${pic('scroll')}<div>${a}<small>${b}</small></div><span class="roses">${c} ${pic('flame',2)}</span></div>`).join('')}${SAMPLE}
  <div class="panel"><p>Invite friends and compare the same page every day.</p><button class="gold" id="invite">Copy an invitation</button></div>`;$('#invite').onclick=()=>copy('Play Pomeo with me: one page from a classic book, one poem, every day.','Invitation copied. Add your link when Pomeo is live.')},
mine(){const e=Object.entries(S.poems).sort((a,b)=>b[0]-a[0]);
  app.innerHTML=`${head('My Pomeos')}<div class="panel"><label for="pen">Pen name<input id="pen" maxlength="18" autocomplete="off" placeholder="Choose a pen name"></label></div><div class="row"><span class="chip sp">${pic('flame',2)}${streak()} day streak</span><span class="chip sp">${pic('scroll',2)}${e.length} written</span></div>${e.map(([n,m])=>`<div class="li"><span class="n">${n}</span><div>${esc(m.text)}<small>${esc(pageFor(+n).book)}${m.bonus?', challenge met':''}</small></div></div>`).join('')||'<div class="panel"><p>Your finished poems will collect here.</p><button class="gold" data-go="play">Write the first one</button></div>'}`;
  $('#pen').value=S.name;$('#pen').oninput=e=>{S.name=e.target.value;save()}},
help(){app.innerHTML=`${head('How to play')}<div class="host"><span id="him"></span><p class="say">One page from a classic book. One poem. Every day.</p></div><div class="panel"><ol><li>Everyone gets the same page from a classic book.</li><li>Tap the words you want to keep. They read in page order. Tap again to keep a word’s punctuation too, and once more to let it go.</li><li>Black out the rest. What is left is your Pomeo. Hold a blacked-out word to peek under the ink.</li><li>Follow the day’s challenge if you like. It multiplies your roses by ${BONUS}.</li><li>Give other poems one, two or three roses. The best one is on the front page tomorrow.</li></ol></div><button class="red" data-go="play">Play today’s Pomeo</button>`;$('#him').append(Art.avatar('proud'))}};
const sorted=()=>[...S.draft.keep].sort((a,b)=>a-b);
function paint(){const p=pageFor(S.draft.day),k=sorted(),met=meets(p,k);save();app.querySelectorAll('[data-w]').forEach(b=>{const i=+b.dataset.w;b.setAttribute('aria-pressed',k.includes(i));b.classList.toggle('marked',S.draft.marks.includes(i))});joins();if(!dark)app.querySelectorAll('.inkbar').forEach(b=>b.remove());
  $('.page').classList.toggle('dark',dark);if(met&&!$('#rule').classList.contains('on')&&V.live)Snd.met();$('#rule').classList.toggle('on',met);$('#rule small').textContent=(met?`Challenge met, ×${BONUS}`:'Challenge')+(k.length?`, ${real(p,k).length} word${real(p,k).length===1?'':'s'}`:'');
  $('#ink').disabled=!k.length;$('#clear').disabled=!k.length;$('#clear').textContent=dark?'Edit':'Clear';$('#ink').textContent=dark?'Finish':'Black out'}
// kept words that sit side by side on a line stay joined, unless there is a dropped mark between them
function joins(){const B=[...app.querySelectorAll('.words button')],on=b=>b?.getAttribute('aria-pressed')==='true',edge=(b,last)=>{const t=b.textContent,x=b.querySelector('b').textContent;return b.classList.contains('marked')||(last?t.endsWith(x):t.startsWith(x))};
  B.forEach((b,i)=>{const n=B[i+1];b.classList.toggle('join',!!(on(b)&&on(n)&&b.offsetTop===n.offsetTop&&edge(b,true)&&edge(n,false)))})}
// one solid bar of ink per line, so there are no seams. With a time, the pen crosses one full line, then the next, faster and faster
function bars(ms=0){const box=$('.words');if(!box)return 0;joins();box.querySelectorAll('.inkbar').forEach(b=>b.remove());const L=new Map;
  for(const b of box.querySelectorAll('button')){const y=b.offsetTop,l=L.get(y)||{a:1e9,z:0,h:b.offsetHeight};l.a=Math.min(l.a,b.offsetLeft);l.z=Math.max(l.z,b.offsetLeft+b.offsetWidth);L.set(y,l)}
  const at=i=>ms*Math.sqrt(i/L.size);[...L].forEach(([y,l],i)=>{const d=document.createElement('i');d.className='inkbar';d.style.cssText=`top:${y}px;left:${l.a-1}px;width:${l.z-l.a+2}px;height:${l.h}px;`+(ms?`animation:stroke ${at(i+1)-at(i)}ms linear ${at(i)}ms backwards`:'');box.append(d)});return L.size}
// press and hold a blacked-out word to peek at what was there
const peek=e=>{const b=e.target.closest?.('.dark .words button');app.querySelectorAll('.peek').forEach(x=>x.classList.remove('peek'));if(b&&e.type==='pointerdown')b.classList.add('peek')};
for(const e of['pointerdown','pointerup','pointercancel','pointerleave'])app.addEventListener(e,peek);app.addEventListener('contextmenu',e=>{if(e.target.closest('.words'))e.preventDefault()});
// size the words so the whole page shows at once: the biggest text that fits, then open up the lines to fill the book
function fit(){const w=$('.writing .words');if(!w)return;const book=$('.book'),room=()=>app.clientHeight-14-(book.offsetTop+book.offsetHeight);const set=(f,l)=>{w.style.fontSize=f+'px';w.style.lineHeight=l+'px'};
  for(let f=29;f>=18;f--){set(f,Math.round(f*1.3));if(room()>=0)break}
  const f=parseInt(w.style.fontSize);for(let l=Math.round(f*1.3);l<f*2;l++){set(f,l);if(room()<0){set(f,l-1);break}}joins()}
document.fonts?.ready.then(()=>{fit();if($('.dark'))bars()});
function go(v){clearInterval(V.t);app.className='';app.style.animation='none';void app.offsetWidth;app.style.animation='';V[v]();pics();app.scrollTop=0}
app.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go);if(e.target.id==='test')freshStart()});
$('#start').onclick=open;

for(const e of['pointerdown','touchend','click','keydown'])addEventListener(e,()=>Snd.wake(true),true);Snd.off=!!S.quiet;
addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.closest('.words,.vote')&&!/ink|start|send/.test(b.id))Snd.press()});
Art.onpage(pan=>Snd.page(pan));Art.start($('#table'));Art.build();Art.play(true);front();Snd.wake();
let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{Art.build();fit();if($('.dark'))bars()},150)});
}
