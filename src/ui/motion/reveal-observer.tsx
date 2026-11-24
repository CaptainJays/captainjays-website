/**
 * Scroll-reveal runtime as a tiny inline script (no React, no hydration wait):
 * adds `.js` to <html> before first paint, then tags `[data-reveal]` elements
 * with `.is-inview` as they enter the viewport. A MutationObserver picks up
 * content added by client navigations and streaming. CSS lives in app.css.
 */
const SCRIPT = `(function(){var d=document,r=d.documentElement;r.classList.add('js');
if(!('IntersectionObserver'in window)){r.classList.remove('js');return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-inview');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:0.01});
function scan(){d.querySelectorAll('[data-reveal]:not(.is-inview)').forEach(function(el){io.observe(el)})}
function start(){scan();new MutationObserver(scan).observe(d.body,{childList:true,subtree:true})}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start()})()`

export default function RevealObserver() {
	return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
}
