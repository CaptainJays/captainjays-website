/**
 * Motion runtime as a tiny inline script (no React, no hydration wait).
 *
 * - adds `.js` to <html> before first paint
 * - tags `[data-reveal]` elements with `.is-inview` as they enter the viewport
 *   (a MutationObserver picks up client navigations and streamed content)
 * - `[data-count]`: counts numbers up when they scroll into view
 * - magnetic buttons: `.action*` links/buttons lean toward the pointer
 * - `.shine`: sets --mx/--my so cards get a moving light highlight
 * - `[data-scrollspy]`: marks the in-view section's link with aria-current
 * - `html[data-scrolled]`: set once the page has scrolled (header shadow)
 *
 * Pointer effects run on fine pointers only. Everything is skipped for
 * prefers-reduced-motion. CSS lives in app.css.
 */
const SCRIPT = `(function(){var d=document,r=d.documentElement,w=window;r.classList.add('js');
var still=w.matchMedia('(prefers-reduced-motion: reduce)').matches,fine=w.matchMedia('(pointer: fine)').matches;
if(!('IntersectionObserver'in w)){r.classList.remove('js');return}
function count(el){if(still||el.dataset.counted)return;el.dataset.counted=1;var t=el.textContent,m=t.match(/\\d[\\d,]*/);if(!m)return;var to=parseInt(m[0].replace(/,/g,''),10),pre=t.slice(0,m.index),post=t.slice(m.index+m[0].length),from=to>1900&&to<2100?to-40:0,s=performance.now(),dur=1600;
function f(n){var p=Math.min(1,(n-s)/dur),e=1-Math.pow(1-p,4);el.textContent=pre+Math.round(from+(to-from)*e)+post;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('is-inview');if(t.hasAttribute('data-count'))count(t);t.querySelectorAll&&t.querySelectorAll('[data-count]').forEach(count);io.unobserve(t)}})},{rootMargin:'0px 0px -6% 0px',threshold:0.01});
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var id=e.target.id;d.querySelectorAll('[data-scrollspy] a').forEach(function(a){if(a.getAttribute('href')==='#'+id){a.setAttribute('aria-current','true');a.scrollIntoView&&a.parentElement&&a.parentElement.scrollTo({left:a.offsetLeft-24,behavior:'smooth'})}else a.removeAttribute('aria-current')})})},{rootMargin:'-45% 0px -50% 0px'});
function scan(){d.querySelectorAll('[data-reveal]:not(.is-inview),[data-count]:not([data-counted])').forEach(function(el){io.observe(el)});
d.querySelectorAll('[data-scrollspy] a[href^="#"]').forEach(function(a){var s=d.getElementById(a.getAttribute('href').slice(1));if(s&&!s.dataset.spied){s.dataset.spied=1;spy.observe(s)}})}
function start(){scan();new MutationObserver(scan).observe(d.body,{childList:true,subtree:true})}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start();
var sc=0;w.addEventListener('scroll',function(){if(sc)return;sc=requestAnimationFrame(function(){sc=0;r.toggleAttribute('data-scrolled',w.scrollY>8)})},{passive:true});
if(still)return;
var ly=w.scrollY,v=0,vr=0;(function vel(){var y=w.scrollY,dy=y-ly;ly=y;v+=(Math.max(-1,Math.min(1,dy/60))-v)*0.12;if(Math.abs(v-vr)>0.002){vr=v;r.style.setProperty('--vel',v.toFixed(3))}requestAnimationFrame(vel)})();
if(!fine)return;
var ring=d.createElement('div');ring.className='cursor-ring';ring.setAttribute('aria-hidden','true');var px=-100,py=-100,rx=-100,ry=-100;
function addRing(){d.body.appendChild(ring)}if(d.body)addRing();else d.addEventListener('DOMContentLoaded',addRing);
(function loop(){rx+=(px-rx)*0.18;ry+=(py-ry)*0.18;ring.style.translate=rx.toFixed(1)+'px '+ry.toFixed(1)+'px';requestAnimationFrame(loop)})();
d.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('a,button,summary,label,input,[role=button]');var ph=e.target.closest&&e.target.closest('.photo-hover');r.setAttribute('data-cursor',ph&&t?'view':t?'link':'')},{passive:true});
d.addEventListener('pointerdown',function(){r.setAttribute('data-cursor-down','')});d.addEventListener('pointerup',function(){r.removeAttribute('data-cursor-down')});
var mag=null;
d.addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY;r.setAttribute('data-cursor-on','');var t=e.target.closest?e.target:null;if(!t)return;
var b=t.closest('a[class*="action"],button[class*="action"],.magnetic');
if(mag&&mag!==b){mag.style.translate='';mag=null}
if(b){var q=b.getBoundingClientRect();b.style.translate=((e.clientX-q.left-q.width/2)*0.18).toFixed(1)+'px '+((e.clientY-q.top-q.height/2)*0.28).toFixed(1)+'px';mag=b}
var c=t.closest('.shine');if(c){var k=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-k.left)/k.width*100).toFixed(1)+'%');c.style.setProperty('--my',((e.clientY-k.top)/k.height*100).toFixed(1)+'%')}},{passive:true});
d.documentElement.addEventListener('pointerleave',function(){r.removeAttribute('data-cursor-on');if(mag){mag.style.translate='';mag=null}})})()`

export default function RevealObserver() {
	return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
}
