(()=>{'use strict';const bar=document.getElementById('appbar');if(!bar||!('IntersectionObserver' in window))return;const map=new Map();
bar.querySelectorAll('a.ab-item').forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t)map.set(t,a)});
const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){map.forEach(a=>a.classList.remove('active'));map.get(en.target)?.classList.add('active')}})},{rootMargin:'-45% 0px -50% 0px'});map.forEach((a,t)=>io.observe(t))})();
