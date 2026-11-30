(()=>{'use strict';const m=document.getElementById('fmenu'),b=document.getElementById('fmenu-btn');if(!m||!b)return;
const set=o=>{m.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu')};
b.addEventListener('click',e=>{e.stopPropagation();set(!m.classList.contains('open'))});
document.addEventListener('click',e=>{if(!m.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});
const links=[...m.querySelectorAll('a')];links.forEach(a=>a.addEventListener('click',()=>set(false)));
if('IntersectionObserver' in window){const map=new Map();links.filter(a=>a.classList.contains('fm-link')).forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t)map.set(t,a)});
const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){map.forEach(a=>a.classList.remove('active'));map.get(en.target)?.classList.add('active')}})},{rootMargin:'-45% 0px -50% 0px'});map.forEach((a,t)=>io.observe(t))}})();
