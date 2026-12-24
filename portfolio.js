'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const site=(hash='',type='')=>'index.html?lang='+lang+(type?'&service='+encodeURIComponent(type):'')+(hash?'#'+hash:'');
const groups=['Tất cả|All','Video','3D','Branding','Social Design','Packaging','Storyboard','VFX'];
const projects=[
 ['reel',1,'TERAVIA · Showreel','islands.jpg','Shorts Video',[['teravia.mp4','Từ mô hình có màu đến bản đất sét và lưới đa giác.|A look at the color, clay and wireframe passes.']]],
 ['film',6,'1% Còn Lại','tp-02.jpg','Other / Not sure yet',[
 ['tp-01.jpg','Đồ án nhóm FPT Polytechnic · Kịch bản hình cho phim quảng cáo.|FPT Polytechnic team project · Commercial storyboard.'],
 ['tp-02.jpg','Tiền kỳ · Thanh tiến độ dừng ở 99%.|Pre-production · The render stalls at 99%.'],
 ['tp-31.jpg','Storyboard · Góc máy, chuyển động và thời lượng từng cảnh.|Storyboard · Shot framing, camera movement and timing.']],'Đồ án nhóm · Tiền kỳ|Team project · Pre-production'],
 ['identity',3,'TERAVIA · Nhận diện|TERAVIA · Identity','branding.webp','Brand Design',[
 ['branding.webp','Nhận diện cho thế giới đảo bay TERAVIA.|A visual identity for the floating islands of TERAVIA.'],
 ['banner.webp','Thử bố cục ngang trên màn hình lớn.|A wide layout for a digital display.'],
 ['poster.webp','Ứng dụng áp phích dọc tại nhà chờ xe buýt.|A portrait poster in a bus shelter.']]],
 ['world',2,'TERAVIA · Đảo bay|TERAVIA · Floating islands','thu.jpg','Other / Not sure yet',[
 ['islands.jpg','Toàn cảnh các đảo theo mùa.|A wide view of the seasonal islands.'],
 ['lang.jpg','Ngôi làng · Nhà gỗ, xe kéo và bếp lửa.|The village · Timber houses, a handcart and a campfire.'],
 ['thu.jpg','Đảo mùa thu · Cam và vàng nổi bật trên nền trời xanh.|Autumn island · Gold and orange against a blue sky.']]],
 ['cup',5,'Hộp cốc có quai|Cup carrier','dieline.jpg','Packaging',[['dieline.jpg','Bản trải khuôn hộp cốc với đường bế, nếp gấp và vùng dán.|Cup box dieline showing cuts, folds and glue areas.']]],
 ['social',4,'TERAVIA · Social post','teravia-social.png','Social Design',[['teravia-social.png','Bố cục dọc 3:4 với bốn nhân vật hướng về thanh kiếm.|A 3:4 composition with four characters facing the sword.']]],
 ['pulse',7,'Pulse','', 'VFX Editing',[],'Hiệu ứng tương tác|Interactive effect'],
 ['zest',5,'Zest · Sparkling Citrus','zest.webp','Packaging',[['zest.webp','Minh họa AI · Ý tưởng nhãn lon nước quýt có ga.|AI illustration · Label concept for a sparkling citrus drink.']],'Minh họa AI|AI illustration']
].map(([id,group,name,cover,service,media,badge])=>({id,group,name,cover,service,media,badge}));
let pref;try{pref=localStorage.getItem('wu4n.language')}catch{}
let lang=[new URLSearchParams(location.search).get('lang'),pref].find(v=>['vi','en'].includes(v))||'vi';
const groupIds=['all','video','3d','branding','social','packaging','storyboard','vfx'];
let filter=Math.max(0,groupIds.indexOf(new URLSearchParams(location.search).get('filter'))),active=null,slide=0,zoomed=false,down=null,dx=0,dy=0,origin=null;
const tr=s=>s.split('|')[lang==='en'?1:0]||s.split('|')[0];
const viewer=$('#viewer'),stage=$('#stage'),nav=$('#navigation'),menu=$('#menu');
const trans=$$('[data-en]').map(el=>[el,el.textContent,el.dataset.en]);
const file=name=>''+name,light=(name,w)=>file(name.replace(/\.\w+$/,'-'+w+'.webp'));
function display(){
 document.documentElement.lang=lang;
 trans.forEach(([el,vi,en])=>el.textContent=lang==='en'?en:vi);
 $$('[data-site]').forEach(el=>el.href=site(el.dataset.site));
 $$('#language button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
 $('.skip').textContent=tr('Đến nội dung chính|Skip to content');
 menu.setAttribute('aria-label',tr('Trình đơn|Menu'));
 $('#dismiss').setAttribute('aria-label',tr('Đóng|Close'));
 $('#prev').setAttribute('aria-label',tr('Ảnh trước|Previous image'));
 $('#next').setAttribute('aria-label',tr('Ảnh sau|Next image'));
 $('.portrait img').alt=tr('Quân tóc xoăn đeo kính|Quân with curly hair and glasses');
 const ribbon='<div class="repeat">'+['Video Editing','VFX','3D Art','Brand Design','Social Design','Packaging'].map((s,i)=>s+'<svg><use href="#'+(i%2?'burst':'spark')+'"/></svg>').join('')+'</div>';
 $('#ribbon').innerHTML=ribbon.repeat(4);
 $('.filters').innerHTML=groups.map((s,i)=>'<button type="button" data-index="'+i+'">'+tr(s)+'</button>').join('');
 $$('.filters button').forEach(b=>b.onclick=()=>{if(filter===+b.dataset.index)return;filter=+b.dataset.index;
   const url=new URL(location.href);
   if(filter)url.searchParams.set('filter',groupIds[filter]);else url.searchParams.delete('filter');
   history.replaceState(history.state,'',url);b.scrollIntoView({block:'nearest',inline:'center'});sort()});
 $('.reach output').textContent='';build();grid();motion();
}
const wide=['reel','world'];
function build(){
 $('#tiles').innerHTML=projects.map(p=>{
  const big=wide.includes(p.id);
  const img=p.cover?'<img loading="lazy" src="'+light(p.cover,800)+'" srcset="'+light(p.cover,800)+' 800w, '+light(p.cover,1400)+' 1400w" sizes="(max-width:760px) 90vw, '+(big?'90vw':'45vw')+'" alt="">':'<canvas width="1024" height="576"></canvas>';
  const href=p.id==='pulse'?'index.html?lang='+lang+'&work=pulse#work':'#p/'+p.id;
  const badge=p.id==='reel'?'▶ &nbsp; 1:27':p.badge?tr(p.badge):'';
  return '<a class="tile'+(big?' wide':'')+'" style="--name:tile-'+p.id+'" data-group="'+p.group+'" href="'+href+'"><div class="thumb '+(p.id==='cup'?'contain':p.id)+'">'+img+(badge?'<span class="eyelet">'+badge+'</span>':'')+'</div><h3>'+tr(p.name)+'<span>↗</span></h3><p>'+tr(groups[p.group])+'</p></a>'
 }).join('');
 drawPulse($('#tiles canvas'),.9,.23)
}
function grid(){
 $$('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===filter));
 let count=0;
 $$('.tile').forEach(t=>{const on=!filter||+t.dataset.group===filter;t.hidden=!on;count+=on});
 $('#tiles').classList.toggle('filtered',filter>0);
 $('#qty').textContent=String(count).padStart(2,'0')+tr(' dự án| project')+(lang==='en'&&count>1?'s':'')
}
// Tiles glide to their new places where the browser supports it.
function sort(){
 if(!document.startViewTransition||document.documentElement.classList.contains('quiet'))return grid();
 const box=$('#tiles');box.classList.add('sorting');
 document.startViewTransition(grid).finished.finally(()=>box.classList.remove('sorting'))
}
function toggle(on){menu.setAttribute('aria-expanded',on);nav.classList.toggle('open',on)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
$$('#language button').forEach(b=>b.onclick=()=>{
 lang=b.dataset.lang;try{localStorage.setItem('wu4n.language',lang)}catch{}
 const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(history.state,'',url);display()
});
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function motion(pause=document.documentElement.classList.contains('quiet')){
 document.documentElement.classList.toggle('quiet',pause);
 $('#motion').setAttribute('aria-label',pause?tr('Tiếp tục chuyển động|Resume motion'):tr('Tạm dừng chuyển động|Pause motion'))
}
motion(reduce.matches);reduce.onchange=e=>motion(e.matches);$('#motion').onclick=()=>motion(!document.documentElement.classList.contains('quiet'));
$('.discord').onclick=async()=>{try{await navigator.clipboard.writeText('nguyenwu4n');$('.reach output').textContent=tr('Đã sao chép Discord.|Discord copied.')}catch{$('.reach output').textContent='Discord · nguyenwu4n'}};
function transform(){
 const img=stage.querySelector('img');if(!img)return;
 const w=stage.clientWidth,h=stage.clientHeight, factor=zoomed?(w<600?3.5:2.4):1;
 const fit=img.naturalWidth?Math.min(w/img.naturalWidth,h/img.naturalHeight):1;
 const clamp=(x,l)=>Math.min(Math.max(0,l),Math.max(-Math.max(0,l),x));
 dx=clamp(dx,(img.naturalWidth*fit*factor-w)/2);dy=clamp(dy,(img.naturalHeight*fit*factor-h)/2);
 img.style.transform='translate('+dx+'px,'+dy+'px) scale('+factor+')';stage.classList.toggle('zoomed',zoomed);
 $('#zoom').textContent=zoomed?'−':'+';$('#zoom').setAttribute('aria-label',zoomed?tr('Thu nhỏ|Zoom out'):tr('Phóng to|Zoom in'))
}
function show(n,play=false){
 const len=active.media.length;slide=(n+len)%len;
 const [image,desc]=active.media[slide],video=image.endsWith('.mp4');
 const el=document.createElement(video?'video':'img');stage.replaceChildren(el);
 $('#prev').hidden=$('#next').hidden=len<2;$('#count').textContent=len>1?(slide+1)+' / '+len:'';
 $('#zoom').hidden=video;$('#note').textContent=tr(desc);
 el.src=file(image);zoomed=false;dx=dy=0;down=null;
 if(video){el.controls=true;el.playsInline=true;el.poster=file('showcase.jpg');el.setAttribute('aria-label',tr(active.name));if(play)el.play().catch(()=>{})}
 else{el.alt=tr(desc);el.draggable=false;el.onload=transform;transform();if(len>1)new Image().src=file(active.media[(slide+1)%len][0])}
}
function route(play=false){
 const p=projects.find(p=>p.media.length&&location.hash==='#p/'+p.id);
 if(!p){if(viewer.open){stage.querySelector('video')?.pause();stage.replaceChildren();viewer.close();active=null;origin?.focus({preventScroll:true})}return}
 active=p;$('#pieceTitle').textContent=tr(p.name)+(p.badge?' · '+tr(p.badge):'');
 $('#book').href=site('contact',p.service);if(!viewer.open)viewer.showModal();show(0,play)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#p/"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;
 e.preventDefault();origin=a;history.pushState({inPage:true},'',a.hash);route(true)
});
window.addEventListener('hashchange',()=>route());
function closeView(){if(history.state?.inPage){history.back()}else{history.replaceState(null,'',location.href.split('#')[0]);route()}}
viewer.oncancel=e=>{e.preventDefault();closeView()};$('#dismiss').onclick=closeView;
$('#prev').onclick=()=>show(slide-1);$('#next').onclick=()=>show(slide+1);
$('#zoom').onclick=()=>{zoomed=!zoomed;dx=dy=0;transform()};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
 if(!active||active.media.length<2)return;
 if(e.key==='ArrowLeft')show(slide-1);if(e.key==='ArrowRight')show(slide+1)
});
stage.onpointerdown=e=>{if(!stage.querySelector('img')||!e.isPrimary||e.button!==0)return;stage.setPointerCapture(e.pointerId);stage.classList.toggle('drag',zoomed);down=[e.clientX,e.clientY,dx,dy]};
stage.onpointermove=e=>{if(!down||!zoomed||!e.isPrimary)return;dx=down[2]+e.clientX-down[0];dy=down[3]+e.clientY-down[1];transform()};
stage.onpointerup=e=>{stage.classList.remove('drag');if(!down||!e.isPrimary)return;const x=e.clientX-down[0],y=e.clientY-down[1];down=null;
 if(Math.hypot(x,y)<8)$('#zoom').click();else if(!zoomed&&Math.abs(x)>40&&Math.abs(x)>Math.abs(y)&&active.media.length>1)show(slide+(x<0?1:-1))};
stage.onpointercancel=()=>{down=null;stage.classList.remove('drag')};
display();route();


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

