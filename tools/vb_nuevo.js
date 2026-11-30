/* ===== V27.45 · Estética Vincular Business en la demo del Taller =====
   · Barra lateral con las secciones de todas las demos: Taller · Ventas y caja · Repuestos y stock · Clientes y fidelidad ·
     Menú y web · Equipo · Sistema (sin cambiar permisos).
   · «¿Qué querés hacer?» arriba del Panel con botones grandes.
   · Datos de ejemplo completos: cobros de hoy coherentes con la caja y un mes de turnos de caja cerrados con su arqueo.
   Sólo presentación y datos de ejemplo. */
(function(){
if(typeof UXSEC==='undefined'||typeof V==='undefined')return;
UXSEC.splice(0,UXSEC.length,['tal','Taller',['dash','ot','turnos','imprimir']],['ven','Ventas y caja',['ventas','caja','reportes']],['log','Repuestos y stock',['repuestos','compras','equipo']],
 ['cli','Clientes y fidelidad',['clientes','atencion','club','garant']],['web','Menú y web',['webp']],['eq','Equipo',['personal','tareas','seguridad']],['sys','Sistema',['config','datos']]);
const st=document.createElement('style');st.textContent=`
#qa-box{margin:0 0 16px}#qa-box h3{margin:0 0 10px;font-size:1.05rem}
#qa-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
#qa-grid button{display:flex;align-items:center;gap:10px;min-height:74px;padding:12px 14px;border-radius:16px;border:1px solid var(--bd);background:var(--card);color:var(--tx);font:700 1.02rem/1.2 inherit;text-align:left;cursor:pointer;box-shadow:var(--shadow);transition:transform .08s,border-color .15s}
#qa-grid button:hover,#qa-grid button:focus-visible{border-color:var(--acc)}#qa-grid button:active{transform:scale(.97)}
#qa-grid button .qi{font-size:1.85rem;line-height:1;flex:none}#qa-grid button small{display:block;font-weight:500;font-size:.78rem;color:var(--mut);margin-top:2px}
#qa-grid button.pri{background:linear-gradient(135deg,var(--acc),color-mix(in srgb,var(--acc) 70%,#fff));color:var(--on-acc,#fff);border-color:transparent}
#qa-grid button.pri small{color:var(--on-acc,#fff);opacity:.9}
@media(max-width:600px){#qa-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#qa-grid button{min-width:0;padding:10px;font-size:.98rem}#qa-grid button>span:last-child{min-width:0;overflow-wrap:anywhere}#qa-grid button.pri{grid-column:1/-1;min-height:80px;font-size:1.15rem}}`;
document.head.appendChild(st);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function qaHTML(){const ok=k=>{try{return can(k)&&(typeof modOn!=='function'||!['webp','club','garant','tareas'].includes(k)||modOn(k));}catch(e){return false;}};
 const T=DB.turno||{},act=(DB.ots||[]).filter(o=>o.estado!=='Entregado').length,ped=(DB.pedidos||[]).length;
 const L=[(typeof canNewOT==='function'&&canNewOT())&&['uxnuevaot','','🔧','Nueva orden','Recibí un vehículo (F2)','pri'],
  ok('ventas')&&['uxvender','','🛒','Vender','Repuestos y accesorios (F1)'],
  ok('ot')&&['go','ot','🚗','Vehículos en taller',act+' en curso'],
  ok('turnos')&&['go','turnos','📅','Turnos','Agenda por puesto'],
  ok('caja')&&['go','caja','💵',T.abierto?'Caja abierta':'Abrir caja',T.abierto?'Ingresos, egresos y cierre':'Con el efectivo inicial'],
  ok('clientes')&&['go','clientes','👤','Clientes y vehículos','Historial por patente'],
  ok('repuestos')&&['go','repuestos','📦','Repuestos','Stock y equivalencias'],
  ok('webp')&&['go','webp','📱','Pedidos del menú',ped?ped+' para responder':'Tienda y turnos online']].filter(Boolean);
 if(!L.length)return '';
 return '<section id="qa-box" aria-label="Accesos rápidos"><h3>¿Qué querés hacer?</h3><div id="qa-grid">'+L.map(([a,v,ic,t,d,c])=>'<button type="button" class="'+(c||'')+'" data-act="'+a+'"'+(v?' data-v="'+v+'"':'')+'><span class="qi" aria-hidden="true">'+ic+'</span><span>'+esc(t)+'<small>'+esc(d)+'</small></span></button>').join('')+'</div></section>';}
const _d=V.dash;V.dash=function(){const h=_d.apply(this,arguments);try{const i=h.indexOf('</div>');if(i>0&&h.indexOf('<div class="bar">')===0)return h.slice(0,i+6)+qaHTML()+h.slice(i+6);}catch(e){}return h;};
/* datos de ejemplo: cobros de hoy coherentes con la caja y un mes de turnos cerrados */
function seed(){if(typeof DB!=='object'||!DB||!DB.cfg||!Array.isArray(DB.hist))return false;if(DB.cfg.vbSeed27||(DB.modo&&DB.modo!=='practica'))return true;const td=TODAY();
 try{(DB.movs||[]).forEach(m=>{if(m.tipo!=='ingreso')return;const o=(DB.ots||[]).find(x=>(x.num||('OT-'+String(x.n||'').padStart(4,'0')))===m.ref||m.ref===('OT-'+String(x.id||'').replace(/\D/g,'').padStart(4,'0')));if(o)o.pagos.forEach(p=>{if(Math.abs(p.monto-m.monto)<0.01)p.fecha=td;});});}catch(e){}
 try{const v=(DB.ventas||[]).slice().sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)))[0];if(v&&!(DB.ventas||[]).some(x=>x.fecha===td))v.fecha=td;}catch(e){}
 if(!DB.hist.length){const C=DB.cajas||[];const quien=['Martín Gómez','Lucía Ramos'];const D=864e5;let n=0;
  for(let j=31;j>=1;j--){const d=new Date(Date.parse(td+'T12:00:00')-j*D);if(d.getDay()===0)continue;const f=d.toISOString().slice(0,10);n++;
   const dif=[0,0,0,-350,0,0,200,0,0,0,-120,0][n%12];
   const ci=C.map((c,k)=>{const esp=Math.round((k===0?(90000+((n*37)%11)*14000):(6000+((n*13)%7)*2500))*100)/100;const d2=k===0?dif:0;return{cajaId:c.id,n:c.n,esp,cont:Math.round((esp+d2)*100)/100,dif:d2};});
   DB.hist.push({id:'TH'+n,fecha:f,por:quien[n%2],cierres:ci,motivo:dif?(dif<0?'Faltante chico: vuelto mal dado, revisado con la recepción.':'Sobrante: propina dejada en la caja.'):''});}}
 DB.cfg.vbSeed27=1;try{save();}catch(e){}try{if(typeof renderView==='function'&&typeof ME!=='undefined'&&ME)renderView();}catch(e){}return true;}
let k=0;const t=setInterval(()=>{k++;let ok=false;try{ok=seed();}catch(e){ok=true;}if(ok||k>40)clearInterval(t);},250);
})();
