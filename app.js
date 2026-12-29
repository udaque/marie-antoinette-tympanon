'use strict';
const icons={
 prev:'<path d="M5 5v14m14-14L8 12l11 7z" fill="currentColor"/>',
 next:'<path d="M19 5v14M5 5l11 7-11 7z" fill="currentColor"/>',
 play:'<path d="M7 4L20 12 7 20Z" fill="currentColor"/>',
 pause:'<path d="M7 5h3v14H7zm7 0h3v14h-3z" fill="currentColor"/>',
 print:'<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1"/>',
 share:'<path d="M10 14a4 4 0 0 1 0-6l4-4a4 4 0 0 1 6 6l-2 2m-4-2a4 4 0 0 1 0 6l-4 4a4 4 0 0 1-6-6l2-2"/>',
 repeat:'<path d="m15 2 4 4-4 4M3 11V9q0-3 3-3h13M9 22l-4-4 4-4m12-1v2q0 3-3 3H5"/>',
 list:'<path d="M3 6h16M3 12h9M3 18h7M16 11l6 4-6 4Z"/>',
 wave:'<path d="M3 10v4m4-8v12m5-15v18m5-13v8m4-6v4"/>'
};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>';
for (const id of ['prev','next','repeat','print','share']) $('#'+id).innerHTML=icon(id);
const initial=new URLSearchParams(location.search);
let idx=Math.min(7,Math.max(0,parseInt(initial.get('air')||1,10)-1||0));
let compare=initial.get('view')==='compare'&&!!airs[idx].other;
let choice='AB', speed=1,playlist=false,loop=false,playing=false,position=0,start=0,ctx,bus,raf,frameTimer;
let timeline=[],duration=0,cards=[],sources=[],version=0,nowNodes=[],lastActive=-1,lastVoice='';
const time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const current=()=>airs[idx];
const reading=()=>lang==='ko'?[current().intro,current().observation,current().other?.credit,current().other?.ref]:translations[lang][idx];
function saveLocation(){
 const url=new URL(location.href);
 url.searchParams.set('air',idx+1);
 url.searchParams.set('lang',lang);
 if(compare)url.searchParams.set('view','compare');else url.searchParams.delete('view');
 history.replaceState({},'',url);
}
function parseBars(bars,key){
 let tick=0, tied=null,notes=[];
 const altered={D:'FC',E:'FCGD',G:'F',F:'',C:''}[key];
 for(let bar of bars){
   let mod={};
   for(const m of bar.matchAll(/([=_^]?)([A-Ga-gz])([',]*)(\d*)(-?)/g)){
     let [,acc,n,oc,d,link]=m;
     let length=Number(d||1), pitch=n.toUpperCase();
     if(n!=='z'){
       if(acc)mod[n+oc]=({'=':0,'^':1,'_':-1})[acc];
       const midi=60+'C D EF G A B'.indexOf(pitch)+(n===pitch?0:12)+(oc[0]==="'"?12:-12)*oc.length+(mod[n+oc]??(altered.includes(pitch)?1:key==='F'&&pitch==='B'?-1:0));
       const ev={midi,tick,length,sound:length,silent:!!tied};
       if(tied){tied.sound+=length; if(!link)tied=null;}
       else if(link)tied=ev;
       notes.push(ev);
     }
     tick+=length;
   }
 }
 return {notes,tick};
}
function layout(hands,key,meter,width){
 let lines=[];
 const measureWidth=hands.length===2?(meter===4?145:115):111;
 let max=Math.max(1,Math.floor((width-50)/measureWidth));
 const len=hands[0].length;
 if(len>=12)max=Math.min(max,8);
 const n=Math.ceil(len/Math.ceil(len/max));
 for(let b=0;b<len;b+=n)hands.forEach((hand,v)=>{
   const end=(b+n>=len)?'|]':'|';
   lines.push('[V:v'+v+'] '+hand.slice(b,b+n).join(' | ')+end);
 });
 return ['X:1','M:'+meter+'/4','L:1/16',hands.length===2?'%%score { v0 v1 }':'%%score v0',...hands.map((_,v)=>'V:v'+v+' clef=treble'),'K:'+key,...lines].join('\n');
}
function musicCard(tag,title,sub,hands,key,meter,tempo,transpose=0,marked=0){
 const el=document.createElement('section');el.className='card';el.dataset.voice=tag;
 el.innerHTML='<div class="scoreHead"><span class="letter">'+tag+'</span><div><h3>'+title+'</h3><p>'+sub+'</p></div><button class="solo" aria-label="'+T('play')+' '+tag+'">'+icon('play')+'</button></div><div class="notation"></div>';
 $('#scores').append(el);
 let host=el.querySelector('.notation');
 const w=Math.max(275,host.clientWidth);
 const width=Math.max(330,Math.floor(w*(w<550?1.1:1.04)));
 const abc=layout(hands,key,meter,width);
 const visual=ABCJS.renderAbc(host,abc,{staffwidth:width,add_classes:true,oneSvgPerLine:true,responsive:'resize',paddingright:3,paddingleft:3,paddingtop:4,paddingbottom:6,stafftopmargin:0,stretchlast:hands.length===1?0:.7,selectTypes:[],foregroundColor:'#1c302c'})[0];
 if(visual?.warnings)console.warn('ABC',visual.warnings);
 const unit=15/tempo;
 const card={tag,el,events:[],duration:0,abc};
 hands.forEach((hand,v)=>{
   const {notes,tick}=parseBars(hand,key);
   const nodes=[...host.querySelectorAll('.abcjs-note.abcjs-v'+v)];
   if(nodes.length!==notes.length)console.warn('note count',idx,v,nodes.length,notes.length);
   card.duration=Math.max(card.duration,tick*unit);
   notes.forEach((e,i)=>{
     const node=nodes[i];
     if(i<marked)node?.classList.add('common');
     const event={node,when:e.tick*unit,hold:e.length*unit,ring:e.sound*unit,midi:e.midi+transpose,silent:e.silent,v,tag};
     card.events.push(event);
     if(node)node.onclick=()=>{if(compare&&choice!==tag&&choice!=='AB')setChoice(tag);jump(event.when+(choice==='AB'&&tag==='B'?cards[0].duration+.68:0),true)};
   });
 });
 el.querySelector('button').onclick=()=>{if(choice===tag&&playing){pause();return}setChoice(tag);begin()};
 cards.push(card);
}
function assemble(){
 let offset=0; timeline=[];
 for(const card of cards){
  if(compare&&!choice.includes(card.tag))continue;
  if(offset)offset+=.68;
  timeline.push(...card.events.map(e=>({...e,when:e.when+offset})));
  offset+=card.duration;
 }
 timeline.sort((a,b)=>a.when-b.when);
 duration=offset;
 $$('#choices button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sound===choice));
}
function draw(){
 const a=current(),b=a.other,aligned=$('#align').checked;
 $('#scores').replaceChildren();cards=[];
 if(!compare) musicCard('A','','',a.hands,a.key,a.meter,a.bpm);
 else{
   const excerpt=a.hands[0].slice(0,b.count);
   if(b.end)excerpt[excerpt.length-1]=b.end;
   musicCard('A',T('a'),'Air '+a.roman+' · '+T(a.id===6?'key6':'key'+a.key)+' · '+a.meter+'/4',[excerpt],a.key,a.meter,a.bpm,0,b.match);
   musicCard('B',b.title,T('key'+b.key)+' · '+b.meter+'/4 · '+reading()[3],[b.part.split('|')],b.key,b.meter,a.bpm*(aligned?b.ratio:1),aligned?b.shift:0,b.match);
 }
 assemble();position=Math.min(position,duration);
 $('#hint').textContent=compare?T('matchHint')+' '+T(aligned?'aligned':'raw'):T('synth');
 update();
}
function display(){
 const a=current(),b=a.other;
 translate();
 $('#tracks').innerHTML=airs.map((p,j)=>'<button aria-pressed="'+(idx===j)+'" data-air="'+p.id+'"><small>0'+p.id+'</small><strong>Air '+p.roman+'</strong><span>'+status(p)+'</span>'+icon('wave')+'</button>').join('');
 $$('#tracks button').forEach((btn,j)=>btn.onclick=()=>pick(j,false));
 $('#piece').textContent='Air '+a.roman;
 $('#finding').textContent=status(a);
 $('#finding').dataset.kind=idx===4?'known':idx===0?'possible':'open';
 $('#info').textContent=T(idx===5?'key6':'key'+a.key)+'    ·    '+a.meter+'/4    ·    '+a.hands[0].length+(lang==='ko'?'':' ')+T('bar')+'    ·    ♩ = '+a.bpm;
 $('#reading').textContent=reading()[0];
 $('#source').href=a.url;
 $('#match').hidden=!b;
 $('#modes').hidden=!b;
 $('#compareTools').hidden=!compare;
 $('#whole').setAttribute('aria-pressed',!compare);
 $('#match').setAttribute('aria-pressed',compare);
 $('#desk').classList.toggle('comparison',compare);
 $('#notes').innerHTML='<div class="kicker">'+T('notes')+'</div><h3>'+(b?b.title:'Air '+a.roman)+'</h3><p>'+reading()[1]+'</p>'+(b?'<div class="cite">'+reading()[2]+' · <a target="_blank" rel="noopener" href="'+b.url+'">'+(b.id?'RISM '+b.id:T('record'))+' ↗</a></div>':'');
 draw(); updateControls();
}
function updateControls(){
 $('#play').innerHTML=icon(playing?'pause':'play');
 const label=T(playing?'pause':'play');
 $('#play').setAttribute('aria-label',label);$('#play').title=label;
 $('#all').innerHTML=icon(playlist?'pause':'list')+' '+T(playlist?'cancel':'all');
 $('#all').setAttribute('aria-pressed',playlist);
 $('#repeat').setAttribute('aria-pressed',loop);
 for(const c of cards)c.el.querySelector('button').innerHTML=icon(playing&&choice===c.tag?'pause':'play');
}
// Short, detuned courses of strings. Each tap gets its own damped partial envelope.
const sounds=new Map();
function timbre(midi){
 if(sounds.has(midi))return sounds.get(midi);
 const rate=ctx.sampleRate,hz=440*2**((midi-69)/12);
 const buffer=ctx.createBuffer(1,Math.ceil(2*rate),rate), samples=buffer.getChannelData(0);
 let r=23;
 for(let i=0;i<samples.length;i++){
  let t=i/rate,angle=2*Math.PI*hz*t;
  r=(r*16807)%2147483647;
  const tap=(r/1073741824-1)*.29*Math.exp(-t*300);
  const body=.41*Math.sin(angle)+.33*Math.sin(angle*1.0027)+.16*Math.sin(angle*2.001)*Math.exp(-t*2)+.09*Math.sin(angle*3.006)*Math.exp(-t*4)+.058*Math.sin(angle*4.014)*Math.exp(-t*7)+.036*Math.sin(angle*6.044)*Math.exp(-t*10);
  samples[i]=(tap+body*Math.exp(-t*(2.6+hz*.0009)))*Math.min(1,t*660);
 }
 sounds.set(midi,buffer);return buffer;
}
function schedule(e,when,elapsed){
 let src=ctx.createBufferSource(),vol=ctx.createGain();
 src.buffer=timbre(e.midi);
 if(elapsed>=src.buffer.duration)return;
 src.connect(vol);vol.connect(bus);
 const decay=Math.max(.03,e.ring/speed-elapsed);
 const amp=e.v ? .145 : .206;
 vol.gain.setValueAtTime(.0001,when);
 vol.gain.linearRampToValueAtTime(amp,when+.004);
 vol.gain.setTargetAtTime(.0001,when+decay,.13);
 src.start(when,elapsed);
 sources.push({src,vol});
}
function clearAudio(){
 version++;cancelAnimationFrame(raf);clearTimeout(frameTimer);
 const now=ctx?.currentTime||0;
 for(const {src,vol} of sources){
   vol.gain.cancelScheduledValues(now);
   vol.gain.setTargetAtTime(0,now,.007);
   src.stop(now+.05);
 }
 sources=[];playing=false;
}
function clock(){return playing?Math.min(duration,Math.max(0,(ctx.currentTime-start)*speed)):position}
function update(){
 const pos=clock(),p=duration?pos/duration:0;
 $('#at').textContent=time(pos/speed);
 $('#end').textContent=time(duration/speed);
 $('#seek').value=Math.round(p*1000);$('#seek').style.setProperty('--pct',p*100+'%');
 $('#seek').setAttribute('aria-valuetext',time(pos/speed));
 const active=timeline.filter(e=>pos>=e.when&&pos<e.when+e.hold);
 for(const node of nowNodes)node?.classList.remove('sounding');
 nowNodes=active.map(e=>e.node);
 for(const node of nowNodes)node?.classList.add('sounding');
 const voice=active[0]?.tag||'';
 for(const c of cards)c.el.classList.toggle('active',voice===c.tag);
 if(playing&&active[0]?.node){
   let svg=active[0].node.closest('svg');
   if(svg&&lastActive!==svg){
     lastActive=svg;
     const rect=svg.getBoundingClientRect();
     if(rect.bottom>innerHeight-8||rect.top<80)svg.scrollIntoView({block:'center',behavior:'smooth'});
   }
 }
}
async function begin(){
 clearAudio();const ticket=version;
 try{
  if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    bus=ctx.createDynamicsCompressor();bus.connect(ctx.destination);
  }
  await ctx.resume();
  if(ticket!==version)return;
  if(position>=duration-.01)position=0;
  for(const n of new Set(timeline.map(e=>e.midi)))timbre(n);
  playing=true; lastActive=null;
  const now=ctx.currentTime+.06;
  start=now-position/speed;
  for(const e of timeline){
    if(e.silent||e.when+e.ring<=position)continue;
    const ts=start+e.when/speed;
    schedule(e,Math.max(now,ts),Math.max(0,now-ts));
  }
  updateControls();
  const frame=()=>{if(!playing||ticket!==version)return;update();raf=requestAnimationFrame(frame)};
  frame();
  const finish=()=>{
    if(ticket!==version)return;
    if(clock()<duration-.005){frameTimer=setTimeout(finish,80);return;}
    clearAudio();position=duration;update();updateControls();
    if(loop){position=0;begin()}
    else if(playlist&&idx<7)pick(idx+1,true,true);
    else if(playlist){playlist=false;updateControls()}
  };
  frameTimer=setTimeout(finish,1000*((duration-position)/speed+.1));
 }catch(e){clearAudio();updateControls();console.error(e);notify(T('fail'))}
}
function pause(){position=clock();clearAudio();update();updateControls()}
function jump(at,resume){
 clearAudio();position=at;update();if(resume)begin();else updateControls();
}
function setChoice(s){clearAudio();choice=s;position=0;assemble();update();updateControls()}
function pick(n,play=false,all=false){
 clearAudio();idx=(n+8)%8;playlist=all;compare=false;choice='AB';position=0;display();saveLocation();
 if($('#listen').getBoundingClientRect().top<0||innerWidth<741)$('#listen').scrollIntoView({block:'start'});
 if(play)begin();
}
function mode(on){
 if(on===compare)return;
 clearAudio();compare=on;choice='AB';position=0;playlist=false;display();saveLocation();
 if($('#desk').getBoundingClientRect().top<0)$('#desk').scrollIntoView();
}
let msgTimer;
function notify(s){$('#toast').textContent=s;clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('#toast').textContent='',2600)}
$('#play').onclick=()=>playing?pause():begin();
$('#prev').onclick=()=>pick(idx-1,playing);
$('#next').onclick=()=>pick(idx+1,playing);
$('#all').onclick=()=>{if(playlist){pause();playlist=false;updateControls()}else{loop=false;pick(0,true,true)}};
$('#repeat').onclick=()=>{loop=!loop;playlist=false;updateControls()};
$('#speed').onchange=e=>{let resume=playing;pause();speed=+e.target.value;update();if(resume)begin()};
let dragging=false;
$('#seek').oninput=e=>{const val=+e.target.value;dragging=playing||dragging;jump(duration*val/1000,false)};
$('#seek').onchange=()=>{if(dragging)begin();dragging=false};
$('#match').onclick=()=>mode(true);
$('#whole').onclick=()=>mode(false);
$$('#choices button').forEach(btn=>btn.onclick=()=>{const was=playing;setChoice(btn.dataset.sound);if(was)begin()});
$('#align').onchange=()=>{let resume=playing;pause();position=0;draw();if(resume)begin()};
$('#language').onchange=e=>{
 lang=e.target.value;
 try{localStorage.setItem('lang',lang)}catch{}
 position=clock();display();saveLocation();
};
$('#print').onclick=()=>window.print();
$('#share').onclick=async()=>{
 saveLocation();const url=new URL(location.href);url.hash='listen';
 try{await navigator.clipboard.writeText(url.href);notify(T('copied'))}
 catch{window.prompt(T('copy'),url.href)}
};
document.addEventListener('keydown',e=>{
 if(e.code==='Space'&&!e.repeat&&!e.target.closest('a,input,button,select')){
   e.preventDefault();$('#play').click();
 }
});
let resizeTimer, lastWidth=innerWidth;
window.addEventListener('resize',()=>{
 if(innerWidth===lastWidth)return;
 lastWidth=innerWidth;clearTimeout(resizeTimer);
 resizeTimer=setTimeout(()=>{position=clock();draw()},120);
});
display();
