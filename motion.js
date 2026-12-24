// Shared motion for Studio and Portfolio. The pages stay complete without this file.
'use strict';
(()=>{
const root=document.documentElement,$=q=>document.querySelector(q);
const quiet=()=>root.classList.contains('quiet');
const fine=matchMedia('(hover:hover) and (pointer:fine)');
setTimeout(()=>root.classList.add('ready'),1500);

/* Header: leaves on the way down, returns on the way up */
const mast=$('.mast'),nav=$('#navigation'),tape=$('#ribbon');
let last=scrollY,lastTime=0,rate=1,easing=0;
function calm(){
 rate+=(1-rate)*.06;easing=Math.abs(rate-1)>.02?requestAnimationFrame(calm):0;
 tape.getAnimations()[0]?.updatePlaybackRate(easing?rate:1);
}
function scrolled(){
 const y=Math.max(0,scrollY),now=performance.now(),step=y-last;
 mast.classList.toggle('pinned',y>mast.offsetHeight);
 if(Math.abs(step)>6||y<10){mast.classList.toggle('away',step>0&&y>mast.offsetHeight*1.5&&!nav.classList.contains('open'));last=y}
 // The belt picks up a little of the scroll speed, then settles.
 const speed=Math.abs(step)/Math.max(16,now-lastTime);lastTime=now;
 if(!quiet()&&y<innerHeight*1.4){rate=Math.min(6,Math.max(rate,1+speed*1.6));if(!easing)easing=requestAnimationFrame(calm)}
}
addEventListener('scroll',scrolled,{passive:true});scrolled();

/* Contact button on phones: after the first screen, until the contact section */
const dock=$('.dock'),stages=[$('.hero,.opening'),$('#contact,#connect'),$('footer')];
if(dock&&'IntersectionObserver' in window){
 const seen=new Set();
 const watch=new IntersectionObserver(list=>{
  for(const e of list)seen[e.isIntersecting?'add':'delete'](e.target);
  dock.classList.toggle('on',!seen.size);
 });
 stages.forEach(el=>el&&watch.observe(el));
}

/* Quân peeks in near the contact details, winks, and hops when a brief is saved */
const home=$('#contact>.block,#connect>.block'),face=$('.portrait');
const wink=el=>{if(quiet()||el.classList.contains('wink'))return;el.classList.add('wink');setTimeout(()=>el.classList.remove('wink'),600)};
if(home&&face&&'IntersectionObserver' in window){
 const box=document.createElement('div'),twin=face.cloneNode(true),img=twin.querySelector('img');
 box.className='visitor';box.setAttribute('aria-hidden','true');
 twin.removeAttribute('style');twin.querySelector('defs').remove();
 img.removeAttribute('fetchpriority');img.alt='';img.loading='lazy';img.sizes='350px';
 box.append(twin);home.append(box);
 new IntersectionObserver(([e])=>{
  box.classList.toggle('up',e.isIntersecting);
  if(e.isIntersecting)setTimeout(()=>wink(twin),1100);
 },{threshold:.3}).observe(box);
 twin.addEventListener('pointerdown',()=>wink(twin));
 document.addEventListener('wu4n:sent',()=>{
  wink(twin);if(quiet())return;
  box.classList.add('hop');setTimeout(()=>box.classList.remove('hop'),600);
 });
}
face?.addEventListener('pointerdown',()=>wink(face));

/* Mascot and prints follow the cursor on a spring instead of being tied to it */
const area=$('.hero,.opening'),scene=$('.scene,.collage');
if(area&&scene){
 const front=$('.collage .front'),back=$('.collage .back');
 let x=0,y=0,vx=0,vy=0,tx=0,ty=0,raf=0,before=0;
 const paint=()=>{
  face.style.transform=x||y?'translate('+x*3.2+'%,'+y*3.2+'%) rotate('+(5+x*8)+'deg)':'';
  if(front){front.style.translate=x*-12+'px '+y*-9+'px';back.style.translate=x*16+'px '+y*12+'px'}
 };
 const tick=now=>{
  const dt=Math.min(.032,(now-before)/1000||.016);before=now;
  vx+=((tx-x)*90-vx*13)*dt;vy+=((ty-y)*90-vy*13)*dt;x+=vx*dt;y+=vy*dt;
  const rest=Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy)<.002;
  if(rest||quiet()){x=quiet()?0:tx;y=quiet()?0:ty;vx=vy=0;raf=0}else raf=requestAnimationFrame(tick);
  paint();
 };
 const go=(a,b)=>{tx=a;ty=b;if(!raf){before=performance.now();raf=requestAnimationFrame(tick)}};
 const limit=n=>Math.max(-.65,Math.min(.65,n));
 area.addEventListener('pointermove',e=>{
  if(quiet()||e.pointerType!=='mouse')return;
  const b=scene.getBoundingClientRect();
  go(limit((e.clientX-b.left)/b.width-.5),limit((e.clientY-b.top)/b.height-.5));
 });
 area.addEventListener('pointerleave',()=>go(0,0));
}

/* The star spins up when you reach for it */
const star=$('#portfolioBadge'),spin=$('.sticker');
star?.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')spin.getAnimations()[0]?.updatePlaybackRate(4)});
star?.addEventListener('pointerleave',()=>spin.getAnimations()[0]?.updatePlaybackRate(1));

/* The label drifts toward the cursor, and Pulse comes alive on its own cover */
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||quiet())return;
 const piece=e.target.closest?.('.piece .frame');if(!piece)return;
 const b=piece.getBoundingClientRect(),tag=piece.querySelector('.peek');
 if(tag)tag.style.translate=(e.clientX-b.left-b.width/2)*.5+'px '+(e.clientY-b.top-b.height/2)*.5+'px';
},{passive:true});
let live=0;
document.addEventListener('pointerover',e=>{
 if(!fine.matches||quiet()||live||typeof drawPulse!=='function')return;
 const box=e.target.closest?.('.piece,.tile'),canvas=box?.querySelector('canvas');if(!canvas)return;
 const start=performance.now();let drawn=0;
 const run=now=>{
  if(!box.matches(':hover')||quiet()||document.hidden||$('dialog[open]')){live=0;return}
  if(now-drawn>33){drawn=now;drawPulse(canvas,.9+(now-start)/1000,.23)}
  live=requestAnimationFrame(run);
 };
 live=requestAnimationFrame(run);
});

/* Hanoi time for clients elsewhere */
const clock=$('.clock time');
if(clock){
 const tell=()=>{clock.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Ho_Chi_Minh'}).format()+' (GMT+7)'};
 tell();setInterval(tell,15000);
}
})();
