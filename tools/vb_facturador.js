/* Facturador del Sistema VB en «Ventas de mostrador» del Taller (como Almacén RAVE):
   barra F1–F12, buscador con lector de códigos (Enter agrega), «⚡ Más vendidos» y tarjetas de repuestos,
   y barra inferior en el celular con el total y «Cobrar». El ticket del taller (IVA, descuentos por renglón,
   producto nuevo, cliente y condición ARCA) queda igual. */
(function(){
if(typeof V==='undefined'||!V.ventas)return;
const FK=[{n:1,l:'Efectivo',a:'medio',m:'Efectivo'},{n:2,l:'Transfer.',a:'medio',m:'Transferencia'},{n:3,l:'Tarjeta',a:'medio',m:'Tarjeta'},{n:4,l:'IVA sí/no',a:'iva'},
 {n:5,l:'Producto nuevo',a:'lib'},{n:6,l:'Descuento',a:'desc'},{n:7,l:'Borrar op.',a:'vaciar'},{n:8,l:'Cliente',a:'cli'},
 {n:9,l:'Cantidad',a:'qty'},{n:10,l:'Quitar renglón',a:'del'},{n:11,l:'Buscar',a:'buscar'},{n:12,l:'Cobrar',a:'cobrar',gold:1}];
const IC=[[/filtro/i,'🧽'],[/aceite|lubric/i,'🛢️'],[/freno|pastilla|disco/i,'🛑'],[/bater/i,'🔋'],[/l[aá]mpara|foco|led/i,'💡'],[/bujía|bujia|encendido/i,'⚡'],[/neum|cubierta|llanta/i,'🛞'],[/correa|distribuci/i,'⚙️'],[/refriger|anticongel|agua/i,'💧'],[/limpia|escobilla/i,'🌧️'],[/amortig|suspens/i,'🔩']];
const COL=['#e8f0fb','#fdecea','#e7f6ee','#fff4dc','#efe9fb','#e0f4f4','#f6ece2','#eef1f5'];
const ico=r=>{const t=r.desc+' '+(r.rubro||'');const x=IC.find(i=>i[0].test(t));return x?x[1]:'📦';};
const col=r=>{let h=0;for(const c of r.desc)h=(h*31+c.charCodeAt(0))>>>0;return COL[h%COL.length];};
UI.fc=UI.fc||{q:'',sel:-1};
function top(){const c={};(DB.ventas||[]).forEach(v=>(v.lines||[]).forEach(l=>{if(l.repId)c[l.repId]=(c[l.repId]||0)+l.qty;}));
 return Object.keys(c).sort((a,b)=>c[b]-c[a]).map(repOf).filter(r=>r&&r.activo).slice(0,6);}
function list(){const q=UI.fc.q,nq=norm(q),nc=ncode(q);let l=DB.repuestos.filter(r=>r.activo&&(!nq||repHay(r).includes(nq)||(nc&&repCodes(r).some(c=>ncode(c).includes(nc)))));return l.slice(0,48);}
function tile(r,sm){const no=r.qty<=0;return '<button type="button" class="fc-t'+(sm?' sm':'')+'" data-act="fcadd" data-v="'+r.id+'"'+(no?' disabled':'')+' aria-label="'+h(r.desc+', '+fmt(r.pv)+(no?', sin stock':''))+'"><span class="fc-ic" style="background:'+col(r)+'" aria-hidden="true">'+ico(r)+'</span><span class="fc-n">'+h(r.desc)+'</span><span class="mut sm">'+h([r.rubro?r.rubro.charAt(0)+r.rubro.slice(1).toLowerCase():'',r.marca].filter(Boolean).join(' · '))+'</span><b class="fc-p">'+fmt(r.pv)+'</b><small class="'+(no?'bad':'mut')+'">'+(no?'Sin stock':'Stock '+r.qty)+'</small></button>';}
function grid(){const l=list();return l.length?'<div class="fc-g">'+l.map(r=>tile(r)).join('')+'</div>':'<p class="mut">No hay repuestos con ese código o descripción.</p>';}
function bar(){return '<div class="fc-bar" role="toolbar" aria-label="Atajos de teclado F1 a F12">'+FK.map(k=>'<button type="button" class="fk'+(k.gold?' gold':'')+(k.m&&UI.vt.medio===k.m?' on':'')+'" data-act="fck" data-n="'+k.n+'" aria-label="'+h(k.l)+' (F'+k.n+')"><b>'+h(k.l)+'</b><small>F'+k.n+'</small></button>').join('')+'</div>';}
function mob(){const L=UI.vt.lines;return '<div class="fc-mob" aria-label="Total y cobro"><div><small class="mut">'+L.length+' renglón'+(L.length===1?'':'es')+'</small><b>'+fmt(vtTot().total)+'</b></div><button type="button" class="btn p" data-act="vtcobrar"'+(L.length?'':' disabled')+'>Cobrar</button></div>';}
const base=V.ventas;
V.ventas=function(){let s=base.apply(this,arguments);const t=top();
 const blk='<div class="card fc"><input id="fc_q" type="search" placeholder="🔎 Buscar o escanear código (F11) · Enter agrega" value="'+h(UI.fc.q)+'" data-chg="fcq" autocomplete="off" aria-label="Buscar repuesto">'
  +(t.length&&!UI.fc.q?'<h3 class="fc-h">⚡ Más vendidos</h3><div class="fc-g top">'+t.map(r=>tile(r,1)).join('')+'</div><h3 class="fc-h">Repuestos</h3>':'')+'<div id="fc_list">'+grid()+'</div></div>';
 s=s.replace(/<div class="card"><h3>Agregar repuesto del inventario<\/h3>[\s\S]*?(?=<div class="card"><h3>Agregar producto nuevo)/,'');
 s=s.replace('<div class="g2"><div class="card"><h3>Agregar producto nuevo','<div><div class="card"><h3>Agregar producto nuevo');
 const i=s.indexOf('</div>',s.indexOf('<div class="bar">'))+6;const j=s.indexOf('<div class="card"><h3>Venta en curso</h3>'),k=s.indexOf('<div class="card"><h3>Ventas recientes</h3>');
 if(j<0||k<0)return s.slice(0,i)+bar()+blk+s.slice(i);
 return s.slice(0,i)+bar()+'<div class="fc-2"><div class="fc-l">'+blk+s.slice(i,j)+'</div><div class="fc-r">'+s.slice(j,k)+'</div></div>'+s.slice(k);};
function add(id,q){const r=repOf(id);if(!r)return;q=q||1;const ya=UI.vt.lines.filter(l=>l.repId===r.id).reduce((a,l)=>a+l.qty,0);
 if(ya+q>r.qty){toast('Stock insuficiente: hay '+r.qty+' de '+r.desc+'.',1);return;}
 const ex=UI.vt.lines.find(l=>l.repId===r.id&&l.pu===r.pv&&!(+l.dv>0));if(ex)ex.qty+=q;else UI.vt.lines.push({k:'rep',repId:r.id,desc:r.desc+' ('+r.marca+')',qty:q,pu:r.pv,pu0:r.pv,iva:r.iva,costo:r.pc,dt:'%',dv:0});
 UI.fc.sel=UI.vt.lines.findIndex(l=>l.repId===r.id);renderView();}
ACT.fcadd=d=>add(d.v,1);
CHG.fcq=t=>{UI.fc.q=t.value;const g=$('#fc_list');if(g)g.innerHTML=grid();};
document.addEventListener('input',e=>{if(e.target&&e.target.id==='fc_q')CHG.fcq(e.target);});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target||e.target.id!=='fc_q')return;e.preventDefault();const q=e.target.value.trim();if(!q)return;const nc=ncode(q);
 const ex=DB.repuestos.find(r=>r.activo&&repCodes(r).some(c=>ncode(c)===nc));const l=list();const r=ex||(l.length===1?l[0]:null);
 if(r){UI.fc.q='';add(r.id,1);setTimeout(()=>{const i=$('#fc_q');if(i)i.focus();},0);}else toast(l.length?'Hay varios repuestos: tocá el que corresponde.':'No se encontró «'+q+'».',1);});
function rowInputs(i){const tr=document.querySelectorAll('#view .itbl tbody tr')[i];return tr?tr.querySelectorAll('input,select'):[];}
const DO={medio:k=>{UI.vt.medio=k.m;if(UI.vt.lines.length)ACT.vtcobrar();else{renderView();toast('Medio elegido: '+k.m+'. Agregá repuestos y cobrá con F12.');}},
 iva:()=>{UI.vt.sinIva=!UI.vt.sinIva;renderView();toast(UI.vt.sinIva?'Venta sin IVA':'Venta con IVA');},
 lib:()=>{const i=$('#vt_ld');if(i){i.focus();i.scrollIntoView({block:'center'});}},
 desc:()=>{const n=UI.vt.lines.length;if(!n)return toast('Agregá un renglón primero.',1);const ix=UI.fc.sel>=0&&UI.fc.sel<n?UI.fc.sel:n-1;const f=[...rowInputs(ix)].find(x=>x.dataset.f==='dv');if(f){f.focus();f.select&&f.select();}},
 vaciar:()=>ACT.vtvaciar(),cli:()=>{const s=$('#vt_cli');if(s){s.focus();s.scrollIntoView({block:'center'});}},
 qty:()=>{const n=UI.vt.lines.length;if(!n)return toast('Agregá un renglón primero.',1);const ix=UI.fc.sel>=0&&UI.fc.sel<n?UI.fc.sel:n-1;const f=[...rowInputs(ix)].find(x=>x.dataset.f==='qty');if(f){f.focus();f.select&&f.select();}},
 del:()=>{const n=UI.vt.lines.length;if(!n)return;const ix=UI.fc.sel>=0&&UI.fc.sel<n?UI.fc.sel:n-1;UI.vt.lines.splice(ix,1);UI.fc.sel=-1;renderView();},
 buscar:()=>{const i=$('#fc_q');if(i){i.focus();i.select();}},cobrar:()=>{if(UI.vt.lines.length)ACT.vtcobrar();else toast('Agregá al menos un repuesto.',1);}};
ACT.fck=d=>{const k=FK[+d.n-1];if(k&&DO[k.a])DO[k.a](k);};
window.addEventListener('keydown',e=>{if(VIEW!=='ventas')return;const m=/^F(\d{1,2})$/.exec(e.key);if(!m)return;const n=+m[1];if(n<1||n>12)return;e.preventDefault();e.stopImmediatePropagation();
 const md=$('#modal');if(md&&!md.hidden){if(n===12){const b=md.querySelector('[data-act=mok]');if(b)b.click();}return;}ACT.fck({n});},true);
const _rv=renderView;renderView=function(){const r=_rv.apply(this,arguments);const o=document.querySelector('.fc-mob');if(o)o.remove();
 const mv=VIEW==='ventas'&&matchMedia('(max-width:900px)').matches;[['vbg-pill',12],['vbc-fab',66],['vbs-fab',120]].forEach(([id,b])=>{const e=document.getElementById(id);if(e)e.style.setProperty('bottom',(b+(mv?84:0))+'px','important');});
 if(VIEW==='ventas'){document.body.insertAdjacentHTML('beforeend',mob());const q=$('#fc_q');if(q&&matchMedia('(min-width:900px)').matches&&!document.activeElement.closest('#view'))q.focus();}return r;};
const st=document.createElement('style');st.textContent=`
.fc-bar{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:.4rem;margin:0 0 .8rem;position:sticky;top:0;z-index:4;background:var(--bg);padding:.35rem 0}
.fc-bar .fk{border:1px solid var(--bd);background:var(--card);border-radius:12px;padding:.45rem .3rem;min-height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;color:var(--tx);font:inherit;line-height:1.1}
.fc-bar .fk b{font-size:.8rem;font-weight:600;text-align:center}.fc-bar .fk small{font-size:.72rem;color:var(--mut)}
.fc-bar .fk.on{border-color:var(--azul);background:#e8f0fb;box-shadow:inset 0 0 0 1px var(--azul)}.fc-bar .fk.gold{background:var(--rojo);border-color:var(--rojo);color:#fff}.fc-bar .fk.gold small{color:#fff}
.fc-bar .fk:focus-visible,.fc-t:focus-visible{outline:3px solid var(--azul);outline-offset:2px}
.fc input[type=search]{width:100%;font-size:1rem}.fc-h{margin:1rem 0 .5rem;font-size:1rem}
.fc-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:.6rem;max-height:520px;overflow:auto}.fc-g.top{max-height:none;grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}
.fc-t{border:1px solid var(--bd);background:var(--card);border-radius:14px;padding:10px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;cursor:pointer;font:inherit;color:var(--tx);min-height:150px}
.fc-t:hover{border-color:var(--azul)}.fc-t[disabled]{opacity:.55;cursor:not-allowed}.fc-t.sm{min-height:120px}
.fc-ic{width:100%;aspect-ratio:16/9;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.8rem}.fc-n{font-size:.9rem;line-height:1.25}.fc-p{font-size:1.15rem;margin-top:auto}
.fc-mob{display:none}
.fc-2{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(360px,1fr);gap:14px;align-items:start}.fc-r{position:sticky;top:74px}.fc-r .g3{grid-template-columns:1fr 1fr}.fc-l>div{margin-bottom:12px}
.fc-r .itbl thead{display:none}.fc-r .itbl,.fc-r .itbl tbody{display:block}.fc-r .itbl tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 8px;padding:8px 0;border-bottom:1px solid var(--bd)}
.fc-r .itbl td{display:block;border:0;padding:0;text-align:left}.fc-r .itbl td:first-child{grid-column:1/3;grid-row:1;font-weight:600}.fc-r .itbl td:last-child{grid-column:3;grid-row:1;text-align:right}.fc-r .itbl td:nth-child(2){grid-column:1;grid-row:2}.fc-r .itbl td:nth-child(3){grid-column:2;grid-row:2}.fc-r .itbl td:nth-child(5){grid-column:3;grid-row:2;text-align:right;font-weight:600}.fc-r .itbl td:nth-child(4){grid-column:1/4;grid-row:3}
.fc-r .itbl td:nth-child(2)::before{content:'Cant.'}.fc-r .itbl td:nth-child(3)::before{content:'Precio'}.fc-r .itbl td:nth-child(4)::before{content:'Desc.'}.fc-r .itbl td:nth-child(5)::before{content:'Importe'}
.fc-r .itbl td::before{display:block;font-size:.72rem;color:var(--mut);font-weight:500}.fc-r .itbl td input,.fc-r .itbl td select{width:100%;min-width:0}.fc-r .tw{overflow:visible}.fc-r .itbl td:nth-child(4){display:flex;flex-wrap:wrap;gap:4px;align-items:flex-end}.fc-r .itbl td:nth-child(4)::before{flex-basis:100%}.fc-r .itbl td:nth-child(4)>select{flex:0 0 4.5rem}.fc-r .itbl td:nth-child(4)>input{flex:1 1 auto}.fc-r .itbl td:nth-child(4)::before{content:'Descuento'}
@media(max-width:1100px){.fc-bar{grid-template-columns:repeat(6,minmax(0,1fr))}}
@media(max-width:1100px){.fc-2{grid-template-columns:1fr}.fc-r{position:static}}
@media(max-width:900px){body:has(.fc-mob) #vbg-pill{bottom:92px!important}body:has(.fc-mob) #vbc-fab{bottom:146px!important}body:has(.fc-mob) #vbs-fab{bottom:200px!important}body:has(.fc-mob) #toast{bottom:96px!important}.fc-bar{position:static}.fc-mob{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;background:var(--card);border-top:1px solid var(--bd);padding:10px 14px calc(10px + env(safe-area-inset-bottom));align-items:center;justify-content:space-between;gap:12px;box-shadow:0 -6px 18px rgba(0,0,0,.08)}
 .fc-mob b{display:block;font-size:1.4rem}.fc-mob .btn{min-width:140px;min-height:48px}body:has(.fc-mob) #view{padding-bottom:90px}}
@media(max-width:560px){.fc-bar{display:flex;overflow-x:auto;padding-bottom:.4rem}.fc-bar .fk{flex:0 0 84px}.fc-g,.fc-g.top{grid-template-columns:repeat(2,minmax(0,1fr))}}`;
document.head.appendChild(st);
})();
