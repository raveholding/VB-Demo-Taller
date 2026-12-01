/* V27.60 · Apariencia como en el Sistema VB: el botón de tema de arriba abre «Apariencia» con
   Claro / Oscuro / Sistema en interruptores y «Tamaño de letra» Pequeña / Mediana / Grande. Se guarda en cada equipo. */
(function(){
const CSS=`.vb-ap-row{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding:.7rem 0}
.vb-ap-row+.vb-ap-row{border-top:1px solid var(--line,#ddd)}.vb-ap-k{font-weight:600;font-size:1rem;color:inherit;margin:0}
.vb-sw-g{display:flex;gap:1.1rem;flex-wrap:wrap}
.vb-sw{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:.35rem;font-size:.92rem;min-width:3.6rem}
.vb-sw i{position:relative;display:block;width:3.4rem;height:1.85rem;border-radius:999px;background:rgba(127,127,127,.28);transition:background .2s}
.vb-sw i::after{content:'';position:absolute;top:.2rem;left:.2rem;width:1.45rem;height:1.45rem;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .2s}
.vb-sw[aria-pressed="true"] i{background:var(--acc,#2563eb)}.vb-sw[aria-pressed="true"] i::after{transform:translateX(1.55rem)}
.vb-sw-dark i{background:#2b2b2b}.vb-sw:focus-visible i{outline:3px solid var(--acc,#2563eb);outline-offset:2px}
.vb-fz{flex:1;min-width:210px;max-width:320px}.vb-fz input[type=range]{width:100%;accent-color:var(--acc,#2563eb);margin:0}
.vb-fz-l{display:flex;justify-content:space-between;font-size:.85rem;margin-top:.2rem}.vb-fz-l span[aria-current]{font-weight:700}
@media(prefers-reduced-motion:reduce){.vb-sw i,.vb-sw i::after{transition:none}}`;
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
const FZ=[.9,1,1.12],FZL=['Pequeña','Mediana','Grande'];let B0=null;
function fzGet(){try{const v=localStorage.getItem('vb.fz');return v==='0'?0:v==='2'?2:1;}catch(e){return 1;}}
function fzApply(){const de=document.documentElement,bd=document.body;if(!bd)return;
 if(!B0){de.style.fontSize='';bd.style.fontSize='';B0=[parseFloat(getComputedStyle(de).fontSize)||16,parseFloat(getComputedStyle(bd).fontSize)||15];}
 const k=FZ[fzGet()];de.style.fontSize=k===1?'':(B0[0]*k)+'px';bd.style.fontSize=k===1?'':(B0[1]*k)+'px';}
fzApply();
const L={light:'Claro',dark:'Oscuro',auto:'Sistema'};
function body(){const p=themePref(),f=fzGet();return `<div class="vb-ap-row"><span class="vb-ap-k">Tema</span><div class="vb-sw-g" role="group" aria-label="Tema">${['light','dark','auto'].map(k=>`<button type="button" class="vb-sw vb-sw-${k}" data-act="vbTh" data-t="${k}" aria-pressed="${p===k}"><i aria-hidden="true"></i><span>${L[k]}</span></button>`).join('')}</div></div>
<div class="vb-ap-row"><label class="vb-ap-k" for="vb-fz">Tamaño de letra</label><div class="vb-fz"><input type="range" id="vb-fz" min="0" max="2" step="1" value="${f}" aria-valuetext="${FZL[f]}"><div class="vb-fz-l">${FZL.map((t,i)=>`<span${i===f?' aria-current="true"':''}>${t}</span>`).join('')}</div></div></div>
<p class="mut" style="font-size:.85rem;margin:.3rem 0 0">Se guarda en <b>este equipo</b>: cada computadora o celular puede tener el suyo. «Sistema» sigue al modo claro u oscuro del equipo.</p>`;}
ACT.uxtheme=()=>modal({title:'Apariencia',body:body(),hideOk:true,cancel:'Listo',noFocus:true});
ACT.vbTh=d=>{const n=d.t;try{localStorage.setItem('vb.theme',n)}catch(e){}themeApply();if(typeof uxTop==='function')uxTop();
 document.querySelectorAll('.vb-sw[data-t]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.t===n)));};
document.addEventListener('input',e=>{const t=e.target;if(!t||t.id!=='vb-fz')return;const v=+t.value;try{localStorage.setItem('vb.fz',String(v));}catch(x){}fzApply();
 document.querySelectorAll('.vb-fz-l span').forEach((s,i)=>{if(i===v)s.setAttribute('aria-current','true');else s.removeAttribute('aria-current');});t.setAttribute('aria-valuetext',FZL[v]);});
})();
