// Actualización en vivo: vigila el código de la aplicación y la carpeta de vídeos.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm');
// estos guardan estado en el proceso principal: si cambian, la aplicación se reinicia sola
const PROGRAMA=new Set(['main.js','preload.js','nucleo/claude.js','nucleo/youtube.js','nucleo/vivo.js']);
const lista=ra=>['main.js','preload.js',...['nucleo','ui','motor'].flatMap(d=>{try{return fs.readdirSync(path.join(ra,d)).filter(f=>/\.(js|css|html|png)$/.test(f)&&!f.startsWith('_')).map(f=>d+'/'+f)}catch{return[]}})];
const huellas=ra=>{const r={};for(const f of lista(ra))try{r[f]=crypto.createHash('sha1').update(fs.readFileSync(path.join(ra,f))).digest('hex')}catch{}return r};
// si la vigilancia se cae (disco ocupado, carpeta movida), se vuelve a poner sola
function vigilar(dirs,espera,f,dentro=true){let t;const aviso=()=>{clearTimeout(t);t=setTimeout(()=>{try{f()}catch(e){console.error(e)}},espera)};for(const dir of[].concat(dirs)){const pon=()=>{let w,caida=false;const otra=()=>{if(caida)return;caida=true;try{w?.close()}catch{}setTimeout(pon,5000).unref()};try{fs.mkdirSync(dir,{recursive:true});w=fs.watch(dir,{recursive:dentro},aviso);w.on('error',otra)}catch{otra()}};pon()}}
const roto=(ra,f)=>{const s=fs.readFileSync(path.join(ra,f),'utf8');if(!s.trim())return'el archivo está vacío';if(/^(ui|motor)\//.test(f)||!f.endsWith('.js'))return null;try{new vm.Script(`(function(exports,require,module,__filename,__dirname){${s}\n})`);return null}catch(e){return e.message}};
function codigo(ra,f){let antes=huellas(ra),fallo=false;vigilar([ra,...['nucleo','ui','motor'].map(d=>path.join(ra,d))],1500,()=>{const ahora=huellas(ra),c=Object.keys(ahora).filter(k=>ahora[k]!==antes[k]);if(!c.length){if(fallo){fallo=false;f({tipo:'bien'})}return}for(const k of c){const e=roto(ra,k);if(e){fallo=true;return f({tipo:'error',m:`${k}: ${e}`})}}fallo=false;antes=ahora;
 // un módulo cambiado puede estar guardado dentro de otro (planos guarda objetos): se recargan todos los de nucleo
 if(c.some(k=>k.startsWith('nucleo/')))for(const k of Object.keys(ahora))if(k.startsWith('nucleo/')&&!PROGRAMA.has(k))delete require.cache[path.join(ra,k)];
 f({tipo:c.some(k=>PROGRAMA.has(k))?'programa':c.some(k=>!k.startsWith('nucleo/'))?'interfaz':'interno',archivos:c})},false)}
module.exports={codigo,vigilar};
