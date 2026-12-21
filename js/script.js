const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('[data-x]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
$('#tick').textContent=$('#tick').textContent.repeat(6);

$$('#skills>div').forEach(d=>{const{c,i,t,s}=d.dataset;
d.innerHTML=`<svg class="icon" viewBox="0 0 64 64"><use href="#${i}"/></svg><h3>${t}</h3><div class="tags">${s.split(',').map(x=>`<button class="tag ${c}" aria-pressed="false">${x}</button>`).join('')}</div>`});
$('#skills').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.classList.toggle('on'));const n=$$('#skills .on').length;$('#count').textContent=n+' collected';speak(n===$$('#skills button').length?'Full inventory!':b.textContent+'!')};

$('#filters').onclick=e=>{const f=e.target.dataset.f;if(f===undefined)return;$$('#filters button').forEach(b=>b.classList.toggle('on',b===e.target));$$('.project').forEach(p=>p.hidden=f&&!p.dataset.k.split(' ').includes(f))};

/* mascot */
const pal=$('#pal'),say=$('#say');let timer,drag;
function speak(t){say.textContent=t;say.classList.add('show');pal.classList.remove('wave');void pal.offsetWidth;pal.classList.add('wave');clearTimeout(timer);timer=setTimeout(()=>say.classList.remove('show'),2600)}
function move(x,y){x=Math.max(0,Math.min(innerWidth-pal.offsetWidth,x));y=Math.max(0,Math.min(innerHeight-pal.offsetHeight,y));Object.assign(pal.style,{left:x+'px',top:y+'px',right:'auto',bottom:'auto'});
say.style.right=x<180?'auto':'0';say.style.left=x<180?'0':'auto'}
pal.onpointerdown=e=>{const r=pal.getBoundingClientRect();drag=[e.clientX-r.left,e.clientY-r.top];pal.setPointerCapture(e.pointerId);speak('Wheee!')};
pal.onpointermove=e=>{if(drag)move(e.clientX-drag[0],e.clientY-drag[1])};
pal.onpointerup=pal.onpointercancel=()=>drag=null;
addEventListener('keydown',e=>{const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!d||pal.hidden||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea,select'))return;e.preventDefault();const r=pal.getBoundingClientRect();move(r.left+d[0]*24,r.top+d[1]*24)});
addEventListener('resize',()=>{if(pal.style.left&&!pal.hidden)move(parseFloat(pal.style.left),parseFloat(pal.style.top))});
$('#toggle').onclick=e=>{pal.hidden=!pal.hidden;e.target.textContent=pal.hidden?'SHOW MASCOT':'HIDE MASCOT'};

/* parallax stars */
const stars=$$('main section').map((s,i)=>{s.style.isolation='isolate';s.insertAdjacentHTML('beforeend',`<svg class="star" viewBox="0 0 40 40" style="top:${30+i*7}px;right:${4+i%3*6}%"><use href="#star"/></svg>`);return s.lastElementChild});

/* HUD */
const zones=$$('[data-zone]');let now=-1;
function hud(){if(document.body.classList.contains("map"))return;const max=document.documentElement.scrollHeight-innerHeight;$('#fill').style.width=(max?scrollY/max*100:0)+'%';
let i=0;zones.forEach((z,n)=>{if(z.getBoundingClientRect().top<innerHeight*.45)i=n});if(max-scrollY<5)i=zones.length-1;
if(!calm)stars.forEach(s=>s.style.translate=`0 ${s.parentElement.getBoundingClientRect().top*-.15}px`);
if(i===now)return;now=i;$('#zone').textContent=(i<6?`LEVEL ${i+1} → 6: `:'')+zones[i].dataset.zone;$$('nav a').forEach((a,n)=>a.classList.toggle('on',n===i));speak(zones[i].dataset.say)}
addEventListener('scroll',hud,{passive:true});hud();

/* comic pop-ins */
if('IntersectionObserver'in window&&!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target)}}),{threshold:.1});$$('.pop').forEach(el=>{el.classList.add('pre');io.observe(el)})}

$('#copy').onclick=async()=>{const mail='kundusoumyadeep100@gmail.com';let ok=true;
try{await navigator.clipboard.writeText(mail)}catch{const t=document.createElement('textarea');t.value=mail;document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}
const b=$('#toast');b.innerHTML=`<b>${ok?'☺ COPIED TO CLIPBOARD!':'Copy failed. Select the address instead.'}</b>`;b.classList.add('show');setTimeout(()=>b.classList.remove('show'),2200)};

/* ambient + interaction layer */
$$('.art>svg,#pal>svg').forEach(v=>v.innerHTML=$('#brain').innerHTML);
const sky=document.createElement('div');sky.id='sky';sky.setAttribute('aria-hidden','true');
sky.innerHTML=Array.from({length:16},(_,i)=>{const n=['star','bolt','gear','star'][i%4],z=18+i*7%26,x=i%2?1+i*3%9:88+i*5%9;return `<svg viewBox="0 0 ${n==='star'?'40 40':'64 64'}" style="width:${z}px;height:${z}px;left:${x}%;top:${8+i*37%86}%;--d:${3+i%5}s;animation-delay:-${i*.7}s"><use href="#${n}"/></svg>`}).join('');
document.body.append(sky);
const words=['FULL-STACK DEV ★ UI/UX DESIGNER ★ DATA ANALYST (POWER BI) ★ VIBE CODER ★ DSA GRINDER ★ ','REACT ★ FLASK ★ MONGODB ★ PYTHON ★ FIGMA ★ POWER BI ★ '];
const band=()=>'<div class="ribbons" aria-hidden="true">'+words.map(w=>`<div class="marquee"><div>${w.repeat(8)}</div></div>`).join('')+'</div>';
$('main>.marquee').outerHTML=band();
['#l4','#l6','#boss'].forEach(q=>$(q).insertAdjacentHTML('beforebegin',band()));
['#l2','#l3','#l4','#l5','#l6'].forEach((q,i)=>{const d=i%2?'M100 0C900 10 100 60 900 70':'M900 0C100 10 900 60 100 70';$(q).insertAdjacentHTML('beforebegin',`<svg class="link" viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/><path d="${d}"/></svg>`)});

const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const cv=document.createElement('canvas');cv.id='fx';const cur=document.createElement('div');cur.id='cur';cur.innerHTML='<b></b>';document.body.append(cv,cur);
const g=cv.getContext('2d'),cols=['#111','#E63946','#FFB703','#2A9D8F'];let dots=[],pows=[],mx=-99,my=-99,moved=false,card,pulled=[];
function size(){const r=devicePixelRatio||1;cv.width=innerWidth*r;cv.height=innerHeight*r;g.setTransform(r,0,0,r,0,0)}size();addEventListener('resize',size);
if(fine&&!calm){document.documentElement.classList.add('ink');
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;moved=true;
if(dots.length<60)dots.push({x:mx,y:my,vx:Math.random()-.5,vy:Math.random(),a:1,c:cols[dots.length%4]})});
addEventListener('scroll',()=>moved=true,{passive:true})}
addEventListener('pointerdown',e=>{if(!calm)pows.push({x:e.clientX,y:e.clientY,t:performance.now()})});
function hover(){const el=document.elementFromPoint(mx,my);if(!el)return;
const hit=el.closest('a,button'),c=el.closest('.card:not(#toast):not(.pre)');
const label=el.closest('#pal')?'DRAG!':hit?(/Launch/.test(hit.textContent)||hit.matches('.station,.coin')?'PLAY!':hit.href&&hit.target?'VIEW ↗':'CLICK!'):c&&c.querySelector('a')?'VIEW ↗':'';
cur.classList.toggle('big',!!label);cur.firstChild.textContent=label;
if(card&&card!==c){card.classList.remove('tilt');card.style.transform=card.style.boxShadow=''}
card=c;if(c){const r=c.getBoundingClientRect(),x=(mx-r.left)/r.width,y=(my-r.top)/r.height,k=r.width>600?5:12;c.classList.add('tilt');
c.style.transform=`perspective(800px) rotateX(${(.5-y)*k}deg) rotateY(${(x-.5)*k}deg) translate(-4px,-4px)`;
c.style.boxShadow=`${16-x*8}px ${18-y*8}px 0 #111`;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')}
$$('a.btn,#copy').forEach(b=>{const r=b.getBoundingClientRect(),dx=mx-r.left-r.width/2,dy=my-r.top-r.height/2,near=Math.abs(dx)<r.width/2+40&&Math.abs(dy)<r.height/2+40;b.style.translate=near?`${Math.max(-10,Math.min(10,dx*.2))}px ${dy*.2}px`:''})}
function frame(now){g.clearRect(0,0,innerWidth,innerHeight);
if(moved){moved=false;cur.style.transform=`translate3d(${mx}px,${my}px,0)`;hover()}
dots=dots.filter(d=>(d.a-=.035)>0);for(const d of dots){d.x+=d.vx;d.y+=d.vy;g.globalAlpha=d.a;g.fillStyle=d.c;g.beginPath();g.arc(d.x,d.y,4*d.a,0,7);g.fill()}
g.globalAlpha=1;pows=pows.filter(p=>now-p.t<450);
for(const p of pows){const k=Math.max(0,(now-p.t)/450);g.lineWidth=5*(1-k);g.lineCap='round';
for(let i=0;i<10;i++){const a=i*.628,r=12+45*k;g.strokeStyle=cols[i%4];g.beginPath();g.moveTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r);g.lineTo(p.x+Math.cos(a)*(r+18*(1-k)),p.y+Math.sin(a)*(r+18*(1-k)));g.stroke()}
g.font='20px Bungee';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#111';g.fillStyle='#FFB703';g.strokeText('POW!',p.x,p.y-30-30*k);g.fillText('POW!',p.x,p.y-30-30*k)}
requestAnimationFrame(frame)}
requestAnimationFrame(frame);

/* game layer */
const ST=[
['Origin Hut','Bio and education',['#l1','#l2'],'#E63946','M14 52L60 14l46 38H94v46H26V52z'],
['The Armory','Skills',['#l3'],'#2A9D8F','M60 12l42 14v32q-4 30-42 46-38-16-42-46V26z'],
['Quest Board','Dev and AI projects',['#l4'],'#FB8500','M16 22h88v72H16zM28 14h16v12H28zM76 14h16v12H76z'],
['Design Arcade','Figma and Power BI',['#l5'],'#CDB4DB','M30 12h60l-6 24 14 16v50H22V52l14-16z'],
['Trophy Vault','Awards and certificates',['#l6'],'#FFB703','M28 18h64v30q0 30-24 36v10h18v10H34V94h18V84Q28 78 28 48zM28 28H12q0 30 22 32M92 28h16q0 30-22 32'],
['Boss Terminal','Contact and resume',['#boss'],'#9fd8cf','M14 20h92v68H14zM46 88h28l8 16H38z']];
const icon=(c,p)=>`<svg viewBox="0 0 120 130" aria-hidden="true"><g stroke="#111" stroke-width="5" stroke-linejoin="round"><path d="M42 98q-14 10-4 22M78 98q14 10 4 22" fill="none"/><path d="${p}" fill="${c}"/><g fill="#fff" stroke-width="3"><ellipse cx="49" cy="56" rx="8" ry="12"/><ellipse cx="71" cy="56" rx="8" ry="12"/></g><path d="M50 74q10 12 20 0" fill="none"/></g><path d="M47 54h8v11h-8zM69 54h8v11h-8z"/></svg>`;
$('main').insertAdjacentHTML('afterbegin',`<div id="map"><h2>Soumyadeep Kundu</h2><p>Data Analyst (Power BI), UI/UX Designer, Full-Stack Developer, Vibe Coder. Pick a station!</p><div class="world">${ST.map((t,i)=>`<button class="station" data-n="${i}">${icon(t[3],t[4])}<b>${t[0]}</b>${t[1]}<br><i>NEW</i></button>`).join('')}</div><a class="btn coral" target="_blank" rel="noopener noreferrer" href="${$('#l1 .coral').href}">View / download resume (PDF)</a></div>`);
$('.ribbons').classList.add('keep');
$('#boss .row').append($('#l1 .coral').cloneNode(true));
$('header').insertAdjacentHTML('beforeend','<div class="game"><span id="coins"></span><span id="seen"></span><span id="pts"></span><div id="xp"><i></i></div><button id="sfx" aria-pressed="false">SFX: OFF</button><button id="mode">SCROLL VIEW</button></div>');
document.body.insertAdjacentHTML('beforeend','<div id="ach" class="card gold" role="status"></div>');

let xp=0,got=0,sound=false,ac,open=null,back=[],last,queue=[],busy=false;const seen=new Set(),won=new Set();
function beep(...f){if(!sound)return;ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();f.forEach((n,i)=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*.07;o.type='square';o.frequency.value=n;v.gain.setValueAtTime(.05,t);v.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+.11)})}
function stats(){$('#coins').textContent=`COINS ${got}/6`;$('#seen').textContent=`STATIONS ${seen.size}/6`;$('#pts').textContent=`XP ${xp}`;$('#xp i').style.width=xp/9+'%'}
function gain(n){xp+=n;const f=document.createElement('div');f.className='fly';f.textContent=`+${n} XP!`;f.style.cssText='left:42%;top:45%';document.body.append(f);setTimeout(()=>f.remove(),1100);stats()}
function ach(t){if(won.has(t))return;won.add(t);queue.push(t);if(!busy)next()}
function next(){const t=queue.shift(),a=$('#ach');busy=!!t;if(!t)return;a.innerHTML=`<b>🏆 ${t}</b>`;a.classList.add('show');beep(523,659,784);setTimeout(()=>{a.classList.remove('show');setTimeout(next,450)},2600)}
function visit(i){if(seen.has(i))return;seen.add(i);const b=$$('.station')[i];b.classList.add('done');b.querySelector('i').textContent='✓ EXPLORED';gain(100);if(seen.size===6)ach('COMPLETIONIST: All 6 Stations Visited!')}

function shut(){if(open===null)return;back.forEach(([el,m])=>m.replaceWith(el));back=[];$('#stage').remove();open=null;document.body.style.overflow='';$('#zone').textContent='World Map';beep(330,220);last&&last.focus()}
function enter(i){shut();last=document.activeElement;open=i;const st=document.createElement('div');st.id='stage';st.setAttribute('role','dialog');st.setAttribute('aria-label',ST[i][0]);st.style.top=$('header').offsetHeight+'px';st.innerHTML='<button id="back" class="btn gold">← BACK TO MAP</button>';
ST[i][2].forEach(q=>{const el=$(q),m=document.createComment(q);el.before(m);st.append(el);back.push([el,m]);el.querySelectorAll('.pre').forEach(p=>p.classList.remove('pre'))});
document.body.append(st);document.body.style.overflow='hidden';$('#back').onclick=shut;$('#back').focus({preventScroll:true});$('#zone').textContent=ST[i][0];speak($(ST[i][2].at(-1)).dataset.say);beep(392,523,659);ach('FIRST CLICK: Explorer');visit(i)}
$$('.station').forEach(b=>b.onclick=()=>enter(+b.dataset.n));
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
$$('nav a').forEach((a,n)=>a.addEventListener('click',e=>{if(!document.body.classList.contains('map'))return;e.preventDefault();enter([0,0,1,2,3,4,5][n])}));
function view(map){shut();document.body.classList.toggle('map',map);$('#mode').textContent=map?'SCROLL VIEW':'MAP VIEW';scrollTo(0,0);now=-1;map?$('#zone').textContent='World Map':hud()}
$('#mode').onclick=()=>view(!document.body.classList.contains('map'));
addEventListener('scroll',()=>{if(document.body.classList.contains('map'))return;ST.forEach((t,i)=>{const r=$(t[2].at(-1)).getBoundingClientRect();if(r.top<innerHeight*.5&&r.bottom>innerHeight*.4)visit(i)})},{passive:true});

const spots=[['#map','the top corner of the map'],['#boss','the Boss Terminal'],['#l3','The Armory'],['#l4','the Quest Board'],['#l5','the Design Arcade'],['#l6','the Trophy Vault']];
spots.forEach(([q,name])=>{const c=document.createElement('button');c.className='coin';c.textContent='★';c.setAttribute('aria-label','Hidden coin');c.dataset.hint=name;$(q).style.position='relative';$(q).append(c);
c.onclick=()=>{c.classList.add('got');got++;beep(988,1319);gain(50);setTimeout(()=>c.remove(),500);if(got===6)ach('COIN HOARDER: All 6 Coins Found!')}});

const quips=['It works on my machine. Ship it!','I centred a div. Please clap.','99 bugs in the code... take one down, 127 bugs.','Good design is invisible. I am not.','DSA tip: it is probably a hashmap.'];let q=0,down;
function chat(){const c=$('.coin:not(.got)');speak(q%2&&c?'HINT: a coin hides in '+c.dataset.hint+'!':quips[(q>>1)%quips.length]);q++;beep(660)}
pal.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
pal.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<8)chat()});
pal.addEventListener('keydown',e=>{if(e.key==='Enter')chat()});

$('#sfx').onclick=e=>{sound=!sound;e.target.textContent='SFX: '+(sound?'ON':'OFF');e.target.setAttribute('aria-pressed',sound);beep(523,784)};
document.addEventListener('click',e=>{const t=e.target.closest('a,button');if(!t)return;if(!t.matches('.coin,.station,#sfx,#back'))beep(440);
const h=t.href||'';if(h.includes('1wil-'))ach('RECRUITER MODE: Resume Viewed');if(h.includes('figma.com'))ach('DESIGN SNOB: Figma Opened')});
stats();view(true);
