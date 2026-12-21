// Ideas y guiones incluidos en la aplicación. Los guiones tienen los datos comprobados y sus fuentes.
// se lee del disco cada vez que cambia el código: así los guiones nuevos aparecen sin reiniciar
const G=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'../plantilla/guiones/guiones.json'),'utf8'));
// Temas sueltos para el botón «Ideas del banco». Añade los tuyos: «Título|Ángulo», uno por línea.
const T=``.split('\n').filter(Boolean).map(l=>{const[titulo,angulo]=l.split('|');return{titulo,angulo,formato:'short',motivo:'Banco de ideas'}});
const L=[];
const norma=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g,'').trim();
const listos=()=>G.map((g,i)=>({...g,banco:i,motivo:'Guion incluido, con los datos comprobados'}));
// primero el vídeo largo con guion y las ideas más recientes; después, los Shorts con guion y los temas sueltos
const ideas=(ya,cuantas,formato,soloListos)=>{const v=new Set(ya.map(norma));const g=listos(),l=g.filter(x=>x.formato==='largo'),c=g.filter(x=>x.formato!=='largo');return[...l,...(soloListos?c:[...c,...T,...L])].filter(x=>!v.has(norma(x.titulo))&&!(x.guion&&v.has(norma(x.guion.slice(0,80))))&&(!formato||x.formato===formato)).slice(0,cuantas)};
module.exports={ideas,listos,ejemplo:()=>G[0].guion};
