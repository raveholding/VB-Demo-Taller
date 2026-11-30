/* V27.46 · configuración de esta demo para vb_comercio.js (datos fiscales de EJEMPLO) */
window.VBCOM_CFG={key:'taller',demo:true,
 legal:{"razon": "Tu Taller Car Center S.R.L.", "cuit": "30-71911286-9", "iva": "IVA Responsable Inscripto", "dom": "Av. Chile 1820, A4400 Salta Capital", "wa": "+54 9 387 448-4132", "email": "vincularbusiness@gmail.com"},
 fracInputs:'input[data-chg="vtline"][data-f="qty"]',
 legalHere:()=>{const p=document.getElementById('pub');return p&&p.offsetParent!==null&&p.childElementCount?p:null;},legalIframes:false,
 cobros:{billetera:'Mercado Pago',source:()=>{try{return VBCOM_SCAN({v:DB.ventas,o:DB.ots,m:DB.movs});}catch(e){return [];}},admin:()=>{try{return !!ME&&!document.getElementById('app').hidden;}catch(e){return false;}}}
};
