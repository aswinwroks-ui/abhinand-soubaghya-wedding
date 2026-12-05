
(function(){
'use strict';
const $=id=>document.getElementById(id);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const audio=$('wedding-audio'),root=document.documentElement;
const base=new URL(location.pathname,location.origin);
const guest=(new URLSearchParams(location.search).get('guest')||'').trim().slice(0,50);
if(guest){document.querySelectorAll('.ld-guest-greeting').forEach(e=>{e.textContent='Dear '+guest+', this is for you.';e.hidden=false;});$('ld-rsvp-name').value=guest;$('ld-wish-name').value=guest;}
let chosenTheme='auto';
function theme(){const h=new Date().getHours();const night=chosenTheme==='night'||(chosenTheme==='auto'&&(h>=19||h<6));root.dataset.ldTheme=night?'night':'day';$('ld-theme').textContent=chosenTheme==='auto'?'Theme: Auto':night?'Theme: Night':'Theme: Day';}
theme();$('ld-theme').hidden=false;$('ld-theme').addEventListener('click',()=>{chosenTheme=chosenTheme==='auto'?'day':chosenTheme==='day'?'night':'auto';theme();});
async function copy(value,status){try{await navigator.clipboard.writeText(value);status.textContent='Copied.';}catch(e){status.textContent='Copy the text manually.';}}
function share(id,callback){const button=$(id);if(typeof navigator.share!=='function')return;button.hidden=false;button.addEventListener('click',async()=>{try{await navigator.share(callback());}catch(e){if(e.name!=='AbortError'){$(id==='ld-share-draft'?'ld-draft-status':'ld-link-status').textContent='Sharing unavailable. Copy the message or link instead.';}}});}
$('ld-personal-form').addEventListener('submit',event=>{event.preventDefault();const name=$('ld-guest').value.trim().slice(0,50);if(!name)return;const u=new URL(base);u.searchParams.set('guest',name);$('ld-link').value=u.href;$('ld-link-panel').hidden=false;$('ld-link-status').textContent='Your personalized link is ready.';});
$('ld-copy-link').addEventListener('click',()=>copy($('ld-link').value,$('ld-link-status')));
share('ld-share-link',()=>({title:'Abhinand & Soubaghya · Wedding invitation',url:$('ld-link').value}));
let draft='';
function prepare(text){draft=text;$('ld-draft-text').textContent=text;$('ld-draft-panel').hidden=false;const sep=/iPad|iPhone|iPod/.test(navigator.userAgent)?'&':'?';$('ld-sms').href='sms:+919446160722'+sep+'body='+encodeURIComponent(text);$('ld-draft-status').textContent='Draft ready. Choose how to send it.';}
$('ld-attend').addEventListener('change',()=>{$('ld-guests').disabled=$('ld-attend').value!=='Joyfully attending';});
$('ld-rsvp').addEventListener('submit',e=>{e.preventDefault();const name=$('ld-rsvp-name').value.trim(),attend=$('ld-attend').value;if(!name||!attend)return;const count=attend==='Joyfully attending'?'\nGuests attending: '+$('ld-guests').value:'';prepare('RSVP · Abhinand & Soubaghya\nName: '+name+'\nResponse: '+attend+count);});
$('ld-wish').addEventListener('submit',e=>{e.preventDefault();const name=$('ld-wish-name').value.trim(),wish=$('ld-wish-text').value.trim();if(!name||!wish)return;prepare('Wedding wishes for Abhinand & Soubaghya\n'+wish+'\nWith love, '+name);const card=document.createElement('article');card.className='ld-wish-card';const p=document.createElement('p'),by=document.createElement('small');p.textContent=wish;by.textContent='— '+name;card.append(p,by);const wall=$('ld-wish-cards');wall.prepend(card);while(wall.children.length>10)wall.lastElementChild.remove();});
$('ld-copy-draft').addEventListener('click',()=>copy(draft,$('ld-draft-status')));
share('ld-share-draft',()=>({title:'Wedding message',text:draft}));
['ld-rsvp','ld-wish','ld-personal-form'].forEach(id=>{$(id).hidden=false;});
const photos=[{src:'couple-portrait-v2.jpg',title:'Lavender dreams',alt:'Lavender wedding invitation portrait'},{src:'couple-portrait.png',title:'Our invitation artwork',alt:'Original wedding portrait artwork'}];
const lightbox=$('ld-lightbox');let index=0,startX=null;
function showPhoto(n){index=(n+photos.length)%photos.length;const photo=photos[index];$('ld-full-image').src=photo.src;$('ld-full-image').alt=photo.alt;$('ld-gallery-count').textContent=(index+1)+' / '+photos.length;$('ld-image-caption').textContent=photo.title;}
document.querySelectorAll('[data-gallery]').forEach(a=>a.addEventListener('click',event=>{if(typeof lightbox.showModal!=='function')return;event.preventDefault();showPhoto(Number(a.dataset.gallery));lightbox.showModal();}));
$('ld-prev').addEventListener('click',()=>showPhoto(index-1));$('ld-next').addEventListener('click',()=>showPhoto(index+1));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.close).close()));
lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showPhoto(index-1);if(e.key==='ArrowRight')showPhoto(index+1);});
$('ld-full-image').addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;},{passive:true});
$('ld-full-image').addEventListener('touchend',e=>{if(startX!==null){const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>40)showPhoto(index+(d<0?1:-1));}startX=null;},{passive:true});
const h1=document.querySelector('.hero h1');
if(h1&&!motion.matches){let idx=0;Array.from(h1.childNodes).filter(n=>n.nodeType===3).forEach(n=>{const frag=document.createDocumentFragment();for(const word of n.textContent.split(/(\s+)/)){if(!word.trim()){frag.append(document.createTextNode(word));continue;}const w=document.createElement('span');w.style.whiteSpace='nowrap';for(const ch of word){const s=document.createElement('span');s.className='ld-letter';s.style.setProperty('--letter',String(idx++));s.textContent=ch;w.append(s);}frag.append(w);}n.replaceWith(frag);});h1.setAttribute('aria-label','Abhinand and Soubaghya');}
function burst(x,y,heart){if(motion.matches||document.hidden)return;const layer=document.createElement('div');layer.className='ld-burst';layer.setAttribute('aria-hidden','true');for(let i=0;i<(heart?24:7);i++){const p=document.createElement('span');p.textContent=heart?'♡':'❋';const angle=Math.random()*Math.PI*2,dist=40+Math.random()*(heart?160:65);for(const [k,v] of Object.entries({'--x':x+'px','--y':y+'px','--dx':Math.cos(angle)*dist+'px','--dy':Math.sin(angle)*dist+'px','--s':(11+Math.random()*14)+'px','--r':(Math.random()*180-90)+'deg'}))p.style.setProperty(k,v);layer.append(p);}document.body.append(layer);setTimeout(()=>layer.remove(),1450);}
const finale=document.querySelector('.closing');const flower=$('ld-finale-button');
flower.addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,true);});
document.querySelectorAll('.ld-polaroid figcaption,.ld-monogram').forEach(e=>e.addEventListener('click',event=>burst(event.clientX,event.clientY,false)));
if('IntersectionObserver' in window){
const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);if(motion.matches)continue;if(e.target===finale){finale.classList.add('ld-finale-ready');burst(innerWidth/2,innerHeight*.6,true);}else if(e.target.animate){e.target.animate([{opacity:.25,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:850,easing:'cubic-bezier(.22,1,.36,1)'});}}},{threshold:.12});
document.querySelectorAll('.ld-scene,.closing').forEach(e=>observer.observe(e));
const nav=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){document.querySelectorAll('.ld-chapters a').forEach(a=>{if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}},{rootMargin:'-15% 0px -65% 0px'});
document.querySelectorAll('main section[id]').forEach(e=>nav.observe(e));
}
const bars=Array.from(document.querySelectorAll('.ld-music-bars i')),light=document.querySelector('.ld-beat-light');
let af=0,prev=0;
function visual(now){af=0;if(audio.paused||motion.matches||document.hidden)return;if(now-prev>=85){prev=now;const t=audio.currentTime;bars.forEach((bar,i)=>bar.style.setProperty('--level',String(.22+.73*Math.abs(Math.sin(t*(3.1+i*.31)+i*1.4)))));if(light)light.style.setProperty('--music-glow',String(.18+.35*Math.abs(Math.sin(t*2.2))));}af=requestAnimationFrame(visual);}
function sync(){if(af)cancelAnimationFrame(af);af=0;if(!audio.paused&&!motion.matches&&!document.hidden)af=requestAnimationFrame(visual);}
audio.addEventListener('playing',sync);audio.addEventListener('pause',sync);document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);sync();
const digits=document.querySelectorAll('.countdown strong');
if('MutationObserver' in window){const flip=new MutationObserver(entries=>{if(motion.matches)return;for(const e of entries){const el=e.target.nodeType===1?e.target:e.target.parentElement;if(el&&el.animate)el.animate([{transform:'perspective(250px) rotateX(-40deg)',opacity:.6},{transform:'none',opacity:1}],{duration:380,easing:'ease-out'});}});digits.forEach(el=>flip.observe(el,{childList:true}));}
})();
