// Un vídeo es una carpeta con una o más partes. Un Short tiene una; un vídeo largo, una por capítulo.
const fs=require('fs'),path=require('path');
const MAX=1000;
function partir(guion,formato){const bl=[];let a={titulo:null,l:[]};for(const l of guion.replace(/\r/g,'').split('\n')){const m=l.match(/^\s*#+\s*(.+)$/);if(m){if(a.l.join('').trim())bl.push(a);a={titulo:m[1].trim(),l:[]}}else if(l.trim())a.l.push(l.trim())}if(a.l.length)bl.push(a);
 if(formato!=='largo')return[{titulo:null,texto:bl.map(b=>b.l.join('\n')).join('\n')}];
 const r=[];for(const b of bl){const fr=b.l.flatMap(l=>l.split(/(?<=[.?!]["»)]*)\s+/)).map(x=>x.trim()).filter(Boolean);const tot=fr.reduce((s,x)=>s+x.length+1,0),n=Math.max(1,Math.ceil(tot/MAX)),meta=tot/n;let c=[],s=0,k=0;const suelta=()=>{if(c.length)r.push({titulo:k++?null:b.titulo,texto:c.join('\n')});c=[];s=0};for(const f of fr){if(s&&s+f.length/2>meta&&k<n-1)suelta();c.push(f);s+=f.length+1}suelta()}return r}
function wav16(f){const b=fs.readFileSync(f);let p=12,sr=44100,ch=1;while(p<b.length-8){const id=b.toString('ascii',p,p+4),n=b.readUInt32LE(p+4);if(id==='fmt '){ch=b.readUInt16LE(p+10);sr=b.readUInt32LE(p+12)}if(id==='data')return{sr,ch,d:b.subarray(p+8,p+8+n)};p+=8+n+(n&1)}throw Error('voz.wav no es válido')}
// une las voces: cada parte ocupa justo lo que duran sus fotogramas, para que imagen y voz no se separen
function unir(partes,fps){const v=partes.map(p=>wav16(path.join(p.carpeta,'voz.wav'))),sr=v[0].sr;let t=0;const ini=[];for(const p of partes){ini.push(t);t+=Math.round(p.dur*fps)/fps}const n=Math.round(t*sr),b=Buffer.alloc(44+n*2);b.write('RIFF',0);b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);v.forEach((x,i)=>{const o=44+Math.round(ini[i]*sr)*2;x.d.copy(b,o,0,Math.min(x.d.length,b.length-o))});return{wav:b,ini,dur:t}}
const hms=t=>{t=Math.floor(t);const h=t/3600|0,m=(t%3600)/60|0,s=String(t%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${s}`:`${m}:${s}`};
module.exports={partir,unir,hms};
