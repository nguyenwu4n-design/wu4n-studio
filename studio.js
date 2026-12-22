'use strict';
const one = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const html = document.documentElement;
const menu = one('#menu');
const nav = one('#navigation');
function toggleMenu(on) {
  menu.setAttribute('aria-expanded',String(on));
  nav.classList.toggle('open',on);
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => {
  if(!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { toggleMenu(false);menu.focus(); }
});
const gear = Array.from({length:48},(_,i)=>{
  const angle=(Math.PI*i)/24, r=i%2?70.8:79;
  return (i?'L':'M')+(80+Math.sin(angle)*r).toFixed(2)+' '+(80-Math.cos(angle)*r).toFixed(2);
});
one('#teeth').setAttribute('d',gear.join(' ')+' Z');
const tags = ["Shorts Video","VFX Editing","Social Design","Packaging","Brand Design"];
const line = '<div class="repeat">'+tags.concat(tags).map(x=>x+'<svg><use href="#burst"/></svg>').join('')+'</div>';
one('#ribbon').innerHTML = line+line;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function quiet(value){
  html.classList.toggle('quiet',value);
  const copy=(value?'Resume':'Pause')+' page motion';
  one('#motion').setAttribute('aria-label',copy);
  one('#motion').title=copy;
}
quiet(reduced.matches);
reduced.addEventListener('change',e=>quiet(e.matches));
one('#motion').onclick=()=>quiet(!html.classList.contains('quiet'));
const portrait=one('.portrait');
one('.scene').addEventListener('pointermove',e=>{
  if(html.classList.contains('quiet')||e.pointerType!=='mouse')return;
  const box=e.currentTarget.getBoundingClientRect();
  const x=(e.clientX-box.left)/box.width-.5, y=(e.clientY-box.top)/box.height-.5;
  portrait.style.transform='translate('+x*3+'%, '+y*3+'%) rotate('+(5+x*7)+'deg)';
});
one('.scene').addEventListener('pointerleave',()=>portrait.style.removeProperty('transform'));
all('dialog').forEach(dialog=>{
  dialog.querySelector('.x').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
  });
});
function drawPulse(canvas,time=0,pulse=0){
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  ctx.save();
  ctx.fillStyle='#040316';ctx.fillRect(0,0,w,h);
  ctx.translate(w/2,h/2);ctx.scale(h/650,h/650);
  ctx.globalCompositeOperation='lighter';
  let seed=227;
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  const radius=166+Math.sin(time*1.4)*9+pulse*36;
  const halo=ctx.createRadialGradient(0,0,0,0,0,470);
  for(const [pos,color] of [[0,'#000003'],[.28,'#05051b'],[.39,'#123898'],[.45,'#0b1b63'],[.67,'#080320'],[1,'#000003']])halo.addColorStop(pos,color);
  ctx.fillStyle=halo;ctx.fillRect(-800,-400,1600,800);
  for(let k=0;k<1350;k++){
    const angle=rand()*Math.PI*2+time*(rand()*.3+.1),ratio=(rand()-time*(.05+.15*rand())+1000)%1;
    const r=radius+ratio**2*470,len=rand()**4*34+1;
    ctx.beginPath();ctx.moveTo(r*Math.cos(angle),r*Math.sin(angle));
    ctx.lineTo((r+len)*Math.cos(angle+len/400),(r+len)*Math.sin(angle+len/400));
    ctx.strokeStyle='rgba(60,150,255,'+(rand()*.88*(1-ratio)+.08)+')';ctx.lineWidth=rand()*1.4+.2;ctx.stroke();
  }
  for(let k=0;k<42;k++){
    const phase=time*1.9+k*.18;
    ctx.beginPath();
    for(let n=0;n<=420;n++){
      const a=n/420*Math.PI*2;
      const r=radius+(11+pulse*8)*Math.sin(a*4+phase)+5*Math.sin(a*13-phase*.75)+7*Math.sin(7*a+time)+Math.sin(k*3+a*29)*4;
      ctx.lineTo(r*Math.cos(a),r*Math.sin(a));
    }
    ctx.strokeStyle=k%3?'rgba(20,95,238,.23)':'rgba(79,30,245,.35)';
    ctx.lineWidth=k%4?1:4;ctx.stroke();
  }
  for(let i=0;i<7;i++){
    const a=i*2.4+time*.45,r=radius+3*Math.sin(time+i),x=Math.cos(a)*r,y=Math.sin(a)*r;
    const light=ctx.createRadialGradient(x,y,0,x,y,82);
    light.addColorStop(0,'rgba(100,180,255,.74)');light.addColorStop(1,'rgba(15,68,255,0)');
    ctx.fillStyle=light;ctx.fillRect(x-82,y-82,164,164);
  }
  ctx.restore();
}

const brandKey='branding.webp';
const bannerMockup='banner.webp';
const cupDieline='dieline.jpg';
const cards=all('[data-art]');
const cover=i=>cards[i].querySelector('img').getAttribute('src');
const projects=[
  {kind:'video',name:'TERAVIA · 3D Showreel',info:'1:27',caption:'The same camera move carries each model from full color to a clay render and then a wireframe. The transitions reveal how the characters and floating islands were built.'},
  {kind:'fx',name:'Pulse',info:'Interactive demo',caption:'Particles spiral into a blue ring. Trigger a pulse to expand the ring and brighten its edges, or pause to inspect a single frame.'},
  {kind:'images',name:'TERAVIA · Social post',info:'3:4 portrait',views:[
    {src:cover(2),alt:'Four TERAVIA characters gather around a sword and glowing crystals.',caption:'The characters lean toward the sword, leading the eye down to the glowing crystals. The wordmark sits in the darker space at the bottom of the post.'}
  ]},
  {kind:'images',name:'Packaging',info:'',views:[
    {label:'Zest',title:'Zest · Sparkling Citrus',note:'AI-assisted concept',src:cover(3),alt:'Three Zest cans with cream labels and orange illustrations.',caption:'A sliced mandarin doubles as the flavor cue on the front of this can. The dark, rounded lettering stands out against the cream label.'},
    {label:'Cup box',title:'Cup box dieline',note:'Structural design',src:cupDieline,alt:'A dimensioned box template with outlines for cuts, folds, tabs and handle.',caption:'This folding carton holds a single handled mug. Magenta marks the cuts, blue dashes show the folds, and the tabs and slots show how the box closes.'}
  ]},
  {kind:'images',name:'TERAVIA · Visual identity',info:'Game identity',views:[
    {label:'Key visual',src:brandKey,alt:'The white TERAVIA wordmark with flowers and grass beside four characters.',caption:'Grass and flowers grow along the white wordmark. A clear patch of sky keeps it legible while the four characters lead the scene.'},
    {label:'Banner',src:bannerMockup,alt:'Mockup of the TERAVIA campaign on an indoor digital billboard.',caption:'The wide banner groups the logo, floating islands and call to action on the left. The characters fill the right half of the display.'},
    {label:'Poster',src:cover(4),alt:'A vertical TERAVIA poster mockup featuring the characters and a flower slime.',caption:'For the portrait poster, the four characters form a frame around a small green creature. The logo anchors the image below them.'}
  ]}
];
const detail=one('#detail'),film=one('#sampleFilm'),fxPanel=one('#fxPanel'),fxCanvas=one('#livePulse');
const picture=one('#artPreview'),views=one('#views');
let featured=0,fxFrame=0,fxTime=.5,fxBoost=0,fxLast=0,reelPaint=-1;
function shouldPaintReel(time){
  const current=Math.floor(time*24);
  if(current===reelPaint)return false;
  reelPaint=current;return true;
}
drawPulse(one('#fxCover'),.9,.23);
function stopFX(){
  cancelAnimationFrame(fxFrame);fxFrame=0;fxLast=0;
  one('#freeze').textContent='Play effect';
}
function updateFX(now){
  if(!detail.open||featured!==1){stopFX();return}
  if(now-fxLast>=1000/30){
    const dt=Math.min((now-fxLast)/1000,.065);
    fxLast=now;fxTime+=dt;fxBoost=Math.max(0,fxBoost-1.45*dt);
    drawPulse(fxCanvas,fxTime,fxBoost);
  }
  fxFrame=requestAnimationFrame(updateFX);
}
function startFX(){
  if(!fxFrame)fxFrame=requestAnimationFrame(updateFX);
  one('#freeze').textContent='Pause effect';
}
function stopMedia(){film.pause();stopFX()}
one('#freeze').onclick=()=>fxFrame?stopFX():startFX();
one('#boost').onclick=()=>{fxBoost=1;startFX()};
detail.addEventListener('close',stopMedia);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMedia()});
function setDescription(title,kind,copy){
  one('#detailTitle').textContent=title;
  one('#artCategory').textContent=[tags[featured],kind].filter(Boolean).join(' / ');
  one('#artText').textContent=copy;
}
function chooseView(k){
  const item=projects[featured],slide=item.views[k];
  picture.src=slide.src;picture.alt=slide.alt;
  setDescription(slide.title||item.name,slide.note||item.info,slide.caption);
  Array.from(views.children).forEach((button,index)=>button.setAttribute('aria-pressed',String(k===index)));
}
function showArt(i){
  stopMedia();featured=i;
  const item=projects[i];
  film.hidden=item.kind!=='video';fxPanel.hidden=item.kind!=='fx';picture.hidden=item.kind!=='images';
  views.replaceChildren();views.hidden=!item.views||item.views.length<2;
  if(item.kind==='images'){
    if(!views.hidden)item.views.forEach((slide,k)=>{
      const b=document.createElement('button');b.type='button';b.textContent=slide.label;
      b.onclick=()=>chooseView(k);views.append(b);
    });
    chooseView(0);
  }else setDescription(item.name,item.info,item.caption);
  if(!detail.open)detail.showModal();
  detail.scrollTop=0;
  if(item.kind==='video'){
    film.poster=cover(0);
    if(film.readyState>0)film.currentTime=0;
    const started=film.play();
    if(started)started.catch(()=>{ /* Native controls remain available. */ });
  }
  if(item.kind==='fx'){
    fxTime=.5;fxBoost=0;drawPulse(fxCanvas,fxTime);
    if(!html.classList.contains('quiet'))startFX();
  }
}
cards.forEach(button=>button.onclick=()=>showArt(Number(button.dataset.art)));
one('#nextArt').onclick=()=>showArt((featured+1)%projects.length);

const brief=one('#brief'), notice=one('#status'), sendLabel=one('#sendLabel');
const address='nguyenwu4n@gmail.com';
const readyLabel='Send to Quân';
let sending=false;
function showStatus(state,text){
  notice.dataset.state=state;
  notice.textContent=text;
}
function emailFallback(message){
  showStatus('error',message+' ');
  const link=document.createElement('a');
  const subject='WU4N project request — '+brief.elements.service.value;
  link.href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(briefText());
  link.textContent='Email me your brief instead.';
  notice.append(link);
}
one('#conceptContact').onclick=()=>{
  one('#detail').close();
  if(sending)return;
  brief.elements.service.value=tags[featured];
  showStatus('','');
};
brief.addEventListener('input',e=>{
  if(!sending)showStatus('','');
  e.target.setCustomValidity('');
});
function validBrief(){
  for(const name of ['client','message']){
    const input=brief.elements[name];
    input.setCustomValidity(input.value.trim()?'':'Please fill in this field.');
  }
  return brief.reportValidity();
}
function briefText(){
  const data=new FormData(brief);
  const field=name=>String(data.get(name)||'').trim();
  const lines=['Hi Quân,','','Could you send me a quote for this project?',
    'Project type: '+field('service'),'Deadline: '+(field('deadline')||'Flexible')];
  if(field('briefLink')) lines.push('Brief link: '+field('briefLink'));
  if(field('budget')) lines.push('Budget (USD): '+field('budget'));
  lines.push('',field('message'),'','From '+field('client'),field('email'));
  return lines.join('\n');
}
const hasInbox=/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]{30,}\/exec$/.test(brief.action);
let lastRequest=null;
brief.onsubmit=async e=>{
  e.preventDefault();
  if(sending||!validBrief())return;
  const data=new FormData(brief);
  const field=name=>String(data.get(name)||'').trim();
  if(field('_honey'))return;
  if(!hasInbox){
    emailFallback('Direct submission is unavailable.');
    return;
  }
  const body=new URLSearchParams();
  for(const name of ['client','email','service','deadline','briefLink','budget','message','_honey']){
    body.set(name,field(name));
  }
  const content=body.toString();
  if(!lastRequest||lastRequest.content!==content){
    const bytes=crypto.getRandomValues(new Uint8Array(16));
    const id=Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
    lastRequest={content,id};
  }
  const {id}=lastRequest;
  body.set('requestId',id);
  const fields=Array.from(brief.elements).filter(el=>!el.disabled);
  sending=true;
  fields.forEach(el=>el.disabled=true);
  sendLabel.textContent='Sending…';
  showStatus('pending','Saving your project request…');
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),40000);
  let failure='';
  try{
    const response=await fetch(brief.action,{
      method:'POST',body,credentials:'omit',redirect:'follow',signal:controller.signal
    });
    if(!response.ok)throw Error('No receipt');
    const result=await response.json();
    if(result.state==='saved'&&result.requestId===id){
      lastRequest=null;
      brief.reset();
      showStatus('success','Thanks! Your request was saved. I’ll get back to you within 2–3 days. Reference '+id.slice(0,8)+'.');
    }else if(result.state==='invalid'){
      failure='Please check your email, link and project details.';
    }else if(result.state==='busy'){
      failure='Please wait a minute and try again. Your details are still here.';
    }else{
      failure='I couldn’t confirm your request. Please try again with the same details.';
    }
  }catch{
    failure='I couldn’t confirm your request. Your details are still here. Try again or use email.';
  }finally{
    clearTimeout(timer);
    sending=false;
    fields.forEach(el=>el.disabled=false);
    sendLabel.textContent=readyLabel;
  }
  if(failure)emailFallback(failure);
};
sendLabel.textContent=readyLabel;
one('#sendRequest').disabled=false;

one('#copy').onclick=async()=>{
  if(sending||!validBrief())return;
  const value=briefText();
  try{
    await navigator.clipboard.writeText(value);
    showStatus('','Brief copied. You can also email it to '+address+'.');
  } catch {
    const area=document.createElement('textarea');
    area.value=value;area.readOnly=true;
    showStatus('','Select and copy your brief below.');
    notice.append(area);area.focus();area.select();
  }
};
const player=one('#player'),screenEl=one('#screen'),still=one('#still'),type=one('#type'),scrub=one('#scrub');
const blue='#1536f2', ink='#101011',yellow='#efff50',aqua='#85ced1';
// Five disciplines, timed to the 120 BPM soundtrack.
const edit=[
  [0,'MAKE',ink,yellow],[.5,'IT',yellow,ink],[.75,'MOVE.',blue,'white'],
  [1.5,'SHORTS',ink,aqua],[2,0],[3,'VFX',blue,'white'],[3.5,1],
  [5,'SOCIAL',yellow,ink],[5.5,2],[6.75,'PACKAGING',ink,yellow],[7.25,3],
  [8.5,'BRAND',aqua,ink],[9,4],[10.5,'WU4N',yellow,ink],[11,'STUDIO',blue,'white'],[11.5,'WU4N',aqua,ink]
];
let t=0, startTime=0, playing=false,frame=0,lastBeat=-1, ctx=null, soundOn=false, lastScene=-1;
function soundHit(i){
  if(!soundOn||!ctx)return;
  const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime;
  o.type=i%2?'triangle':'sine';
  o.frequency.setValueAtTime(i%2?[329.63,440,392,493.88][Math.floor(i/2)%4]:140,now);
  if(i%2===0)o.frequency.exponentialRampToValueAtTime(45,now+.12);
  g.gain.setValueAtTime(.0001,now);
  g.gain.exponentialRampToValueAtTime(i%2?.045:.12,now+.008);
  g.gain.exponentialRampToValueAtTime(.0001,now+.19);
  o.connect(g);g.connect(ctx.destination);o.start(now);o.stop(now+.2);
}
function paint(){
  const i=edit.findLastIndex(row=>row[0]<=t);
  const [at,content,bg,fg]=edit[i];
  if(i!==lastScene){
    lastScene=i;
    const isShot=Number.isInteger(content);
    still.hidden=!isShot;
    if(isShot){
      const fx=content===1, reelImage=one('#reelArt');
      one('#reelFx').hidden=!fx;reelImage.hidden=fx;
      if(!fx)reelImage.src=content===4?brandKey:cover(content);
      still.className='shot'+content;
      if(fx)drawPulse(one('#reelFx'),.9);
    }
    type.textContent=isShot?'':content;
    screenEl.style.backgroundColor=bg||ink;
    type.style.color=fg||'';
    type.style.fontSize=!isShot&&content.length>7?'16.4cqw':!isShot&&content.length>5?'21cqw':'24cqw';
  }
  if(content===1&&!html.classList.contains('quiet')&&shouldPaintReel(t))drawPulse(one('#reelFx'),t,Math.max(0,1-(t-at)*1.8));
  const ease=Math.max(0,1-(t-at)/.23)**3;
  type.style.transform=html.classList.contains('quiet')?'none':'translateY('+ease*25+'%) rotate('+ease*(i%2?-9:9)+'deg)';
  const beat=Math.floor(t*2);
  if(lastBeat!==beat&&playing&&t<12)soundHit(beat);
  lastBeat=beat;scrub.value=t;
  one('#clock').textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:12';
}
function pause(){
  playing=false;cancelAnimationFrame(frame);
  one('#pause').textContent=t>=12?'Replay':'Play';
}
function tick(){
  if(!playing)return;
  t=Math.min(12,(performance.now()-startTime)/1000);
  paint();
  if(t>=12){pause();return}
  frame=requestAnimationFrame(tick);
}
function play(){
  if(t>=12)t=0;
  startTime=performance.now()-t*1000;
  playing=true;one('#pause').textContent='Pause';tick();
}
one('#reelButton').onclick=()=>{
  t=0;lastBeat=-1;lastScene=-1;
  player.showModal();play();
};
one('#pause').onclick=()=>playing?pause():play();
scrub.oninput=()=>{t=+scrub.value;startTime=performance.now()-t*1000;paint();if(!playing)pause()};
one('#sound').onclick=async()=>{
  try{
    ctx??=new AudioContext();await ctx.resume();soundOn=!soundOn;
    one('#sound').textContent=soundOn?'Sound on':'Sound off';
    if(soundOn&&playing)soundHit(Math.floor(t*2));
  }catch{one('#sound').textContent='Audio unavailable';one('#sound').disabled=true}
};
player.addEventListener('close',()=>{pause();soundOn=false;one('#sound').textContent='Sound off'});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});
