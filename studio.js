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
let lang='en';
const tr=(en,vi)=>lang==='vi'?vi:en;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function quiet(value){
  html.classList.toggle('quiet',value);
  const copy=tr((value?'Resume':'Pause')+' page motion',value?'Tiếp tục chuyển động':'Tạm dừng chuyển động');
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
  one('#freeze').textContent=tr('Play effect','Phát hiệu ứng');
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
  one('#freeze').textContent=tr('Pause effect','Dừng hiệu ứng');
}
function stopMedia(){film.pause();stopFX()}
one('#freeze').onclick=()=>fxFrame?stopFX():startFX();
one('#boost').onclick=()=>{fxBoost=1;startFX()};
detail.addEventListener('close',stopMedia);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMedia()});
function setDescription(title,kind,copy){
  one('#detailTitle').textContent=title;
  one('#artCategory').textContent=[serviceName(tags[featured]),kind].filter(Boolean).join(' / ');
  one('#artText').textContent=copy;
}
function chooseView(k){
  const item=projectFor(featured),slide=item.views[k];
  picture.src=slide.src;picture.alt=slide.alt;
  setDescription(slide.title||item.name,slide.note||item.info,slide.caption);
  Array.from(views.children).forEach((button,index)=>button.setAttribute('aria-pressed',String(k===index)));
}
function showArt(i){
  stopMedia();featured=i;
  const item=projectFor(i);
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
const address='nguyenwu4n@gmail.com',fields=brief.elements;
const contact=fields.contact,method=fields.channel;
const contactDrafts=new Map();
let currentChannel=method.value;
let sending=false,lastRequest=null;
let noticeState='',noticeKey='',reference='';
const labels={
  Email:['Email address','Địa chỉ email','you@example.com','email'],
  Zalo:['Zalo phone number','Số điện thoại Zalo','090 123 4567','tel'],
  WhatsApp:['WhatsApp number','Số WhatsApp','+84 90 123 4567','tel'],
  Discord:['Discord username','Tên người dùng Discord','yourname','text'],
  Telegram:['Telegram username or phone','Tên Telegram hoặc số điện thoại','@yourname','text']
};
function updateContact(){
 const channel=method.value;
 if(channel!==currentChannel){
   contactDrafts.set(currentChannel,contact.value);
   contact.value='';
   currentChannel=channel;
 }
 const [en,vi,hint,type]=labels[channel];
 one('#channelLabel').textContent=tr(en,vi);
 contact.type=type;
 contact.autocomplete=type==='text'?'off':type;
 contact.placeholder=hint;
 if(!contact.value&&contactDrafts.has(channel))contact.value=contactDrafts.get(channel);
 contact.setCustomValidity('');
}
method.addEventListener('change',updateContact);
let rate=26000,rateDate='',source='USD';
const amounts={USD:fields.usd,VND:fields.vnd};
const locale=()=>tr('en-US','vi-VN');
const money=(n,c)=>Number(n).toLocaleString(locale(),{maximumFractionDigits:c==='USD'?2:0})+' '+c;
const localDate=d=>d?new Date(d+'T00:00:00Z').toLocaleDateString(locale(),{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'UTC'}):'';
function updateMoney(){
 const target=source==='USD'?'VND':'USD';
 const original=amounts[source].value;
 const amount=Number(original);
 const valid=original!==''&&/^\d{1,15}$/.test(original)&&Number.isSafeInteger(amount)&&amount>=0&&amount<=(source==='USD'?1e9:1e14);
 const converted=source==='USD'?Math.round(amount*rate):Math.round(amount*100/rate)/100;
 amounts[target].value=valid?String(converted):'';
 for(const c of ['USD','VND']){
   amounts[c].closest('label').classList.toggle('estimate',valid&&c===target);
   amounts[c].setCustomValidity(c===source&&original!==''&&!valid?tr('Enter a whole amount using digits only.','Chỉ nhập số nguyên dương hoặc 0.'):'');
   amounts[c].setAttribute('aria-label',tr('Your budget in ','Ngân sách bằng ')+c);
 }
 const approx=valid&&converted===0&&amount>0?'< 0.01 USD':money(converted,target);
 one('#conversion').textContent=valid?money(amount,source)+' ≈ '+approx:'';
 one('#rateNote').textContent=tr('Estimated rate','Tỷ giá tham khảo')+' · 1 USD ≈ '+money(rate,'VND')+(rateDate?' · '+localDate(rateDate)+' ·':tr(' (default)',' (tạm tính)'));
 one('#rateSource').hidden=!rateDate;
}
for(const c of ['USD','VND']){
 const input=amounts[c];
 input.addEventListener('beforeinput',e=>{if(e.data&&/\D/.test(e.data))e.preventDefault()});
 input.addEventListener('keydown',e=>{if(!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key.length===1&&/\D/.test(e.key))e.preventDefault()});
 input.addEventListener('paste',e=>{if(/\D/.test(e.clipboardData.getData('text')))e.preventDefault()});
 input.addEventListener('focus',()=>{if(c!==source)input.select()});
 input.addEventListener('input',()=>{
   source=c;
   if(input.value&&!/^\d+$/.test(input.value))input.value='';
   updateMoney();
 });
}
async function loadRate(){
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),6000);
 try{
   const response=await fetch('https://api.frankfurter.dev/v2/rate/USD/VND',{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
   if(!response.ok)return;
   const data=await response.json();
   const age=Date.now()-Date.parse(data.date+'T00:00:00Z');
   if(data.base!=='USD'||data.quote!=='VND'||!Number.isFinite(data.rate)||data.rate<10000||data.rate>60000||
      !/^\d{4}-\d{2}-\d{2}$/.test(data.date)||!(age>=-86400000&&age<8*86400000))return;
   if(sending||lastRequest||amounts[source].value!=='')return;
   rate=Math.round(data.rate);rateDate=data.date;updateMoney();
 }catch{}finally{clearTimeout(timer)}
}
const notices={
 pending:['Saving your project request…','Đang lưu yêu cầu của bạn…'],
 success:['Thanks! I’ll get back to you within 2–3 days. Reference ','Cảm ơn bạn! Mình sẽ phản hồi trong 2–3 ngày. Mã yêu cầu '],
 invalid:['Check your contact details, date, link and budget.','Bạn kiểm tra lại thông tin liên hệ, ngày bàn giao, link và ngân sách nhé.'],
 busy:['Please wait a minute before trying again.','Bạn đợi một phút rồi gửi lại nhé.'],
 error:['I couldn’t confirm your request. Your details are still here. Try again or use email.','Mình chưa nhận được xác nhận. Nội dung vẫn còn ở đây, bạn có thể gửi lại hoặc dùng email.'],
 copy:['Brief copied.','Đã sao chép brief.'],
 manual:['Select and copy the text below.','Bạn chọn và sao chép nội dung bên dưới nhé.']
};
function refreshNotice(){
 notice.dataset.state=noticeState;
 notice.textContent=noticeKey?tr(...notices[noticeKey])+reference:'';
 if(noticeState==='error'){
   const link=document.createElement('a');
   link.href='mailto:'+address+'?subject='+encodeURIComponent('WU4N — '+serviceName(fields.service.value))+'&body='+encodeURIComponent(briefText());
   link.textContent=tr('Email your brief.','Gửi brief qua email.');
   notice.append(' ',link);
 }
 if(noticeKey==='manual'){
   const area=document.createElement('textarea');
   area.value=briefText();area.readOnly=true;notice.append(area);area.focus();area.select();
 }
}
function showStatus(state='',key='',ref=''){
 noticeState=state;noticeKey=key;reference=ref;refreshNotice();
}
one('#conceptContact').onclick=()=>{
  detail.close();
  if(sending)return;
  fields.service.value=tags[featured];
  showStatus();
};
brief.addEventListener('input',e=>{
 if(!sending)showStatus();
 if(e.target!==fields.usd&&e.target!==fields.vnd)e.target.setCustomValidity('');
});
function validBrief(){
 const phone=/^\+?[\d ().-]+$/;
 const value=contact.value.trim(),digits=value.replace(/\D/g,'');
 const isPhone=phone.test(value)&&digits.length>=7&&digits.length<=15;
 const isName=/^@?[a-zA-Z0-9_.]{2,64}(?:#\d{4})?$/.test(value);
 const ok={Email:/^[^\s<>,;@]+@[^\s<>,;@]+\.[^\s<>,;@]+$/.test(value),WhatsApp:isPhone,Zalo:isPhone,Discord:isName,Telegram:isName||isPhone}[method.value];
 contact.setCustomValidity(ok?'':tr('Check your ','Vui lòng kiểm tra ')+one('#channelLabel').textContent.toLowerCase()+'.');
 for(const name of ['client','message']){
   const input=fields[name];
   input.setCustomValidity(input.value.trim()?'':tr('Please fill in this field.','Vui lòng điền mục này.'));
 }
 updateMoney();
 return brief.reportValidity();
}
function briefText(){
 const field=name=>fields[name].value.trim();
 const lines=[tr('Hi Quân,','Chào Quân,'),'',tr('Could you send me a quote for this project?','Mình muốn xin báo giá cho dự án này.'),
   tr('Project','Dự án')+' · '+serviceName(field('service')),tr('Deadline','Hạn bàn giao')+' · '+(localDate(field('deadline'))||tr('Flexible','Linh hoạt'))];
 if(field('briefLink'))lines.push('Brief · '+field('briefLink'));
 if(amounts[source].value!=='')lines.push(tr('Budget','Ngân sách')+' · '+one('#conversion').textContent);
 lines.push('',field('message'),'',field('client'),method.value+' · '+field('contact'));
 return lines.join('\n');
}
const hasInbox=/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]{30,}\/exec$/.test(brief.action);
function requestData(){
 const data=new FormData(brief),body=new URLSearchParams();
 for(const name of ['client','channel','contact','service','deadline','briefLink','message','_honey'])body.set(name,String(data.get(name)||'').trim());
 body.set('budget',amounts[source].value);
 body.set('currency',source);
 body.set('rate',String(rate));
 body.set('rateDate',rateDate);
 body.set('language',lang);
 body.set('version','2');
 return body;
}
brief.onsubmit=async e=>{
 e.preventDefault();
 if(sending||!validBrief())return;
 const body=requestData();
 if(body.get('_honey'))return;
 if(!hasInbox){showStatus('error','error');return}
 const contents=new URLSearchParams(body);
 contents.delete('language');
 const content=contents.toString();
 if(!lastRequest||lastRequest.content!==content){
   const bytes=crypto.getRandomValues(new Uint8Array(16));
   const id=Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
   lastRequest={content,id};
 }
 const {id}=lastRequest;
 body.set('requestId',id);
 const controls=Array.from(fields).filter(el=>!el.disabled);
 sending=true;
 controls.forEach(el=>el.disabled=true);
 sendLabel.textContent=tr('Sending…','Đang gửi…');
 showStatus('pending','pending');
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),40000);
 let failure='';
 try{
   const response=await fetch(brief.action,{method:'POST',body,credentials:'omit',redirect:'follow',signal:controller.signal});
   if(!response.ok)throw Error('No receipt');
   const result=await response.json();
   if(result.state==='saved'&&result.requestId===id){
     lastRequest=null;
     contactDrafts.clear();brief.reset();currentChannel=method.value;source='USD';updateContact();updateMoney();
     showStatus('success','success',id.slice(0,8)+'.');
   }else failure=['invalid','busy'].includes(result.state)?result.state:'error';
 }catch{failure='error'}
 finally{
   clearTimeout(timer);sending=false;
   controls.forEach(el=>el.disabled=false);
   sendLabel.textContent=tr('Send to Quân','Gửi cho Quân');
 }
 if(failure)showStatus('error',failure);
};
one('#sendRequest').disabled=false;
one('#copy').onclick=async()=>{
 if(sending||!validBrief())return;
 try{
   await navigator.clipboard.writeText(briefText());
   showStatus('','copy');
 }catch{showStatus('','manual')}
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
    type.textContent=isShot?'':tr(content,({MAKE:'KHUNG',IT:'HÌNH', 'MOVE.':'BIẾT NÓI.',SHORTS:'VIDEO',SOCIAL:'THIẾT KẾ',PACKAGING:'BAO BÌ',BRAND:'THƯƠNG HIỆU'})[content]||content);
    screenEl.style.backgroundColor=bg||ink;
    type.style.color=fg||'';
    type.style.fontSize=type.textContent.length>9?'13cqw':type.textContent.length>7?'16.4cqw':type.textContent.length>5?'21cqw':'24cqw';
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
  one('#pause').textContent=t>=12?tr('Replay','Phát lại'):tr('Play','Phát');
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
  playing=true;one('#pause').textContent=tr('Pause','Tạm dừng');tick();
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
    one('#sound').textContent=soundOn?tr('Sound on','Bật tiếng'):tr('Sound off','Tắt tiếng');
    if(soundOn&&playing)soundHit(Math.floor(t*2));
  }catch{one('#sound').textContent=tr('Audio unavailable','Không có âm thanh');one('#sound').disabled=true}
};
player.addEventListener('close',()=>{pause();soundOn=false;one('#sound').textContent=tr('Sound off','Tắt tiếng')});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});

const viServices=['Video ngắn','Kỹ xảo VFX','Thiết kế mạng xã hội','Thiết kế bao bì','Nhận diện thương hiệu','Khác / Chưa xác định'];
const services=[...tags,'Other / Not sure yet'];
const serviceName=name=>lang==='vi'?viServices[services.indexOf(name)]||name:name;
const translatedProjects=[
 {name:'TERAVIA · Phim giới thiệu 3D',caption:'Máy quay giữ nguyên chuyển động khi mô hình chuyển từ bản có màu sang bản đất sét và lưới đa giác. Bạn có thể thấy cách mình dựng nhân vật và các hòn đảo bay.'},
 {info:'Trải nghiệm tương tác',caption:'Các hạt sáng xoáy thành một vòng tròn xanh. Nhấn tạo xung để vòng sáng mở rộng, hoặc tạm dừng để xem kỹ từng khung hình.'},
 {name:'TERAVIA · Bài đăng mạng xã hội',info:'Khổ dọc 3:4',views:[
   {alt:'Bốn nhân vật TERAVIA bên thanh kiếm và những viên pha lê phát sáng.',caption:'Tư thế của bốn nhân vật hướng mắt người xem về thanh kiếm và cụm pha lê. Mình đặt logo ở khoảng tối phía dưới để chữ dễ đọc.'}]},
 {name:'Thiết kế bao bì',views:[
   {title:'Zest · Nước quýt có ga',note:'Ý tưởng có sự hỗ trợ của AI',alt:'Ba lon Zest với nhãn màu kem và hình quả quýt.',caption:'Lát quýt trên mặt lon gợi vị của thức uống. Kiểu chữ tròn, đậm nổi bật trên nền kem.'},
   {label:'Hộp đựng cốc',title:'Bản trải hộp đựng cốc',note:'Thiết kế kết cấu',alt:'Bản trải hộp có kích thước, đường cắt, nếp gấp, tai cài và quai xách.',caption:'Hộp giấy gấp dành cho một chiếc cốc có quai. Đường hồng đánh dấu vị trí cắt, nét đứt xanh là nếp gấp. Các tai cài và khe khóa giúp cố định hộp.'}]},
 {name:'TERAVIA · Nhận diện thương hiệu',info:'Nhận diện trò chơi',views:[
   {label:'Hình ảnh chủ đạo',alt:'Logo TERAVIA màu trắng với cỏ, hoa và bốn nhân vật.',caption:'Cỏ và hoa mọc dọc theo logo trắng. Khoảng trời thoáng phía sau giúp tên trò chơi dễ đọc bên cạnh bốn nhân vật.'},
   {label:'Biểu ngữ',alt:'Thiết kế TERAVIA trên màn hình quảng cáo trong nhà.',caption:'Trên khổ ngang, mình đặt logo, đảo bay và lời mời khám phá ở bên trái. Nhóm nhân vật chiếm nửa bên phải.'},
   {label:'Áp phích',alt:'Áp phích dọc TERAVIA với nhóm nhân vật và Slime Hoa.',caption:'Bốn nhân vật tạo thành khung bao quanh sinh vật nhỏ màu xanh. Logo nằm ngay phía dưới để cân bằng bố cục.'}]}
];
function projectFor(i){
 const item=projects[i],vi=translatedProjects[i];
 if(lang==='en')return item;
 return {...item,...vi,views:item.views?.map((view,k)=>({...view,...vi.views[k]}))};
}
function drawRibbon(){
 const labels=tags.map(serviceName);
 const line='<div class="repeat">'+labels.concat(labels).map(x=>x+'<svg><use href="#burst"/></svg>').join('')+'</div>';
 one('#ribbon').innerHTML=line+line;
}
function wireLanguages(){
 const jobs=[];
 function add(el,vi,attr){
   if(!el||!vi)return;
   const en=attr?el.getAttribute(attr):el.textContent;
   jobs.push(()=>{if(attr)el.setAttribute(attr,tr(en,vi));else el.textContent=tr(en,vi)});
 }
 const set=(selector,vi,attr)=>all(selector).forEach((el,i)=>add(el,Array.isArray(vi)?vi[i]:vi,attr));
 const textNode=(selector,vi,i=0)=>add(Array.from(one(selector).childNodes).filter(n=>n.nodeType===3&&n.textContent.trim())[i],vi);
 set('.skip','Đến nội dung chính');set('.about [data-folio]','Xem portfolio ↗');
 set('#navigation','Điều hướng chính','aria-label');
 set('#navigation a',['Dự án','Dịch vụ','Portfolio','Liên hệ']);
 set('.logo','Trang chủ WU4N','aria-label');
 set('#menu','Trình đơn','aria-label');
 textNode('.mast .project','Gửi yêu cầu ');
 textNode('.lead h1','Khung hình');
 textNode('.lead h1 span','Biết nói.');
 set('.lead p','Chào bạn, mình là Quân. Mình dựng video ngắn, làm kỹ xảo và thiết kế nhận diện thương hiệu tại WU4N Studio.');
 textNode('.lead a','Xem dự án');
 set('.portrait img','Quân với mái tóc xoăn và cặp kính đang mỉm cười','alt');
 set('#reelButton','Xem video giới thiệu dài 12 giây','aria-label');
 set('.sticker textPath','XEM SHOWREEL • XEM SHOWREEL • ');
 textNode('#work h2','Dự án nổi bật');
 set('.peek',['Xem video','Thử hiệu ứng','Xem bài đăng','Xem hai mẫu','Xem bộ nhận diện']);
 set('.caption strong',viServices);
 set('.caption span',['TERAVIA · Giới thiệu 3D','Pulse · Hiệu ứng tương tác','TERAVIA · Bài đăng','Zest (minh họa AI) và hộp cốc','TERAVIA · Bộ nhận diện']);
 set('.piece img',['Mô hình 3D của TERAVIA','Bốn nhân vật bên thanh kiếm phát sáng trong TERAVIA','Lon nước vị quýt màu kem và cam','Áp phích TERAVIA ở trạm xe buýt'],'alt');
 set('#fxCover','Vòng hạt phát sáng màu xanh điện','aria-label');
 textNode('#services h2','Dịch ');textNode('#services h2','vụ',1);
 set('details summary',viServices);
 set('details p',[
  'Mình dựng video ngắn cho TikTok, Reels và YouTube Shorts từ cảnh quay của bạn. Mình sẽ cắt dựng, phối âm và làm phụ đề phù hợp với từng nền tảng.',
  'Mình bám chuyển động, xử lý chi tiết thừa và ghép hiệu ứng vào cảnh quay. Bạn có thể gửi một đoạn phim mẫu và hình tham khảo để mình hình dung phong cách bạn muốn.',
  'Mình thiết kế bài đăng, bộ ảnh trượt, tin và ảnh bìa để thông điệp của bạn dễ đọc trên điện thoại.',
  'Mình thiết kế nhãn, bản trải hộp và hình mô phỏng sản phẩm. Bạn hãy gửi kích thước và quy cách của nhà in để mình chuẩn bị tệp in phù hợp.',
  'Mình thiết kế logo, chọn màu sắc, kiểu chữ và xây dựng hướng dẫn sử dụng bộ nhận diện trên mạng xã hội, website và ấn phẩm in.'
 ]);
 textNode('#studio h2','Về mình');
 set('.about p',['Mình là Trung Quân, người đứng sau WU4N Studio tại Hà Nội. Mình làm việc với khách hàng ở Việt Nam và quốc tế.','Bạn sẽ trao đổi trực tiếp với mình từ lúc gửi yêu cầu đến khi nhận sản phẩm. Mình sẽ gửi bản dựng thử hoặc bản phác thảo để bạn góp ý trong quá trình thực hiện.']);
 textNode('#formTitle','Liên hệ');
 set('.contact-lead p','Bạn đang muốn làm gì và cần nhận sản phẩm vào ngày nào? Mình sẽ dựa vào thông tin bạn gửi để báo giá cho dự án.');
 set('#brief .opt','(không bắt buộc)');
 set('#brief option[value]',viServices);
 set('#brief textarea','Bạn cần gì? Hãy cho mình biết số lượng, định dạng, kích thước hoặc thời lượng video.','placeholder');
 set('#brief input[type=url]','Dùng liên kết bắt đầu bằng http:// hoặc https://','title');
 textNode('#reviewTime span','Mình sẽ xem yêu cầu và phản hồi trong vòng ');
 set('#reviewTime strong','2–3 ngày.');
 set('#copy','Sao chép brief');
 set('#brief .privacy','Mình lưu yêu cầu trong bảng Google Sheets riêng tư và nhận một bản qua email để xem xét và phản hồi cho bạn.');
 set('footer a:last-child','Về đầu trang');
 set('dialog .x','Đóng','aria-label');set('#boost','Tạo xung');
 set('#livePulse','Vòng hạt xanh chuyển động','aria-label');
 set('#conceptContact','Gửi yêu cầu');set('#nextArt','Dự án tiếp theo');
 set('#player','Video giới thiệu WU4N Studio','aria-label');set('#scrub','Vị trí phát video','aria-label');
 set('#player .sr','Đoạn phim 12 giây giới thiệu mô hình TERAVIA, hiệu ứng Pulse, bài đăng mạng xã hội, thiết kế bao bì và bộ nhận diện TERAVIA.');
 set('meta[name=description]','Trung Quân, nhà thiết kế và dựng phim tại Hà Nội. Dựng video ngắn, kỹ xảo VFX, thiết kế mạng xã hội, bao bì và nhận diện thương hiệu.','content');
 all('[data-vi]').forEach(el=>add(el,el.dataset.vi));
 function apply(next){
   lang=next;
   html.lang=lang;
   all('[data-folio]').forEach(a=>a.href='portfolio.html?lang='+lang);
   document.title=tr('WU4N Studio — Make It Move','WU4N Studio — Dựng phim & Thiết kế');
   jobs.forEach(f=>f());
   all('#language button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
   drawRibbon();quiet(html.classList.contains('quiet'));
   updateContact();updateMoney();refreshNotice();
   sendLabel.textContent=sending?tr('Sending…','Đang gửi…'):tr('Send to Quân','Gửi cho Quân');
   one('#sound').textContent=soundOn?tr('Sound on','Bật tiếng'):tr('Sound off','Tắt tiếng');
   one('#pause').textContent=playing?tr('Pause','Tạm dừng'):tr('Play','Phát');
 }
 all('#language button').forEach(el=>el.onclick=()=>{
   const next=el.dataset.lang;
   try{localStorage.setItem('wu4n.language',next)}catch{}
   const url=new URL(location.href);
   if(url.searchParams.has('lang')){url.searchParams.set('lang',next);history.replaceState(null,'',url)}
   apply(next);
 });
 let pref;
 try{pref=localStorage.getItem('wu4n.language')}catch{}
 const query=new URLSearchParams(location.search).get('lang');
 apply([query,pref].find(code=>code==='vi'||code==='en')||(/^vi\b/i.test(navigator.language)?'vi':'en'));
}
wireLanguages();
const params=new URLSearchParams(location.search);
const requestedService=params.get('service');
if(tags.includes(requestedService))fields.service.value=requestedService;
if(params.get('work')==='pulse')showArt(1);
loadRate();
