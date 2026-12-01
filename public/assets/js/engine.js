(()=>{'use strict';const $=id=>document.getElementById(id);
const open=d=>{if(!d)return;if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','')};
const close=d=>{if(!d)return;if(typeof d.close==='function')d.close();else d.removeAttribute('open')};
const nd=$('engine-dialog'),sd=$('subscribe-dialog'),pid=$('player-id'),err=$('player-id-error');
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>close(b.closest('dialog'))));
[nd,sd].forEach(d=>d?.addEventListener('click',e=>{if(e.target===d)close(d)}));
$('engine-start')?.addEventListener('click',()=>{const v=(pid?.value||'').trim();
if(!v){pid?.setAttribute('aria-invalid','true');if(err)err.hidden=false;pid?.focus();return}
pid.removeAttribute('aria-invalid');if(err)err.hidden=true;const o=$('engine-pid');if(o)o.textContent=v;const gm=document.querySelector('input[name="gamemode"]:checked'),em=$('engine-mode');if(em)em.textContent=gm&&gm.value==='multi'?'Multiplayer':'Single Player';open(nd)});
pid?.addEventListener('input',()=>{if(pid.value.trim()){pid.removeAttribute('aria-invalid');if(err)err.hidden=true}});
const openSub=plan=>{if(!sd)return;sd.classList.remove('done');if(plan){const r=sd.querySelector(`input[name="plan"][value="${plan}"]`);if(r)r.checked=true}open(sd)};
document.querySelectorAll('[data-subscribe]').forEach(b=>b.addEventListener('click',()=>{close(nd);openSub(b.dataset.subscribe||null)}));
$('sub-form')?.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(!f.reportValidity())return;
const em=(f.email?.value||'').trim(),pl=f.querySelector('input[name="plan"]:checked');if(!em||!pl)return;
const gm2=document.querySelector('input[name="gamemode"]:checked');const modeLbl=gm2&&gm2.value==='multi'?'Multiplayer':'Single Player';const labels={week:'1 Week',month:'4 Weeks',year:'1 Year'};const o1=$('sub-done-email'),o2=$('sub-done-plan');
if(o1)o1.textContent=em;if(o2)o2.textContent=(labels[pl.value]||pl.value)+' · '+modeLbl;sd.classList.add('done');f.reset();f.querySelector('input[value="month"]').checked=true})})();
