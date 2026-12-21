// Puente con la aplicación, motor 3D aislado y utilidades de interfaz.
export const $=s=>document.querySelector(s);
export const P=async(n,a)=>{const r=await window.puente.llamar(n,a);if(r.error)throw Error(r.error);return r.ok};
export function el(t,o={},...h){const e=document.createElement(t);for(const[k,v]of Object.entries(o)){if(v===undefined||v===null||v===false)continue;if(k.startsWith('on'))e[k]=v;else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v===true?'':v)}e.append(...h.flat().filter(x=>x!==null&&x!==undefined&&x!==false));return e}
let nid=0;export const campo=(t,c)=>{c.id=c.id||'c'+(++nid);return el('div',{},el('label',{htmlFor:c.id},t),c)};export const opcion=(v,l)=>{const s=el('select',{},l.map(([a,b])=>new Option(b,a)));s.value=String(v);return s};export const casilla=(t,v,f)=>el('label',{className:'rad'},el('input',{type:'checkbox',checked:!!v,onchange:e=>f(e.target.checked)}),t);
export const fecha=(f,h)=>f?new Date(f).toLocaleString('es-ES',{day:'numeric',month:'short',...(h!==false&&{hour:'2-digit',minute:'2-digit'})}):'';export const num=n=>(+n||0).toLocaleString('es-ES',{maximumFractionDigits:0});
// ---- motor
const marco=$('#motor');let n=0,avance=()=>{};const pend=new Map();export const alAvanzar=f=>avance=f;
addEventListener('message',async e=>{if(e.source!==marco.contentWindow)return;const m=e.data;if(m.perdido){for(const[,no]of pend.values())no(Object.assign(Error('La tarjeta gráfica se reinició.'),{perdido:true}));pend.clear();return}if(m.avance!==undefined)return avance(m);if(m.cuadro!==undefined){try{await P('cuadro',{b:m.b});marco.contentWindow.postMessage({sigue:1},'*')}catch{}return}const p=pend.get(m.id);if(!p)return;pend.delete(m.id);m.error?p[1](Error(m.error)):p[0](m.ok)});
export const motor=(cmd,datos)=>new Promise((ok,no)=>{const i=++n;pend.set(i,[ok,no]);marco.contentWindow.postMessage({id:i,cmd,datos},'*')});
export async function motorListo(){for(;;){const r=await Promise.race([motor('gpu'),new Promise(q=>setTimeout(q,700))]);if(r!==undefined)return r}}
export async function reiniciarMotor(){await new Promise(r=>{marco.onload=r;marco.src=marco.src});return motorListo()}
