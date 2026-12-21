import {cargar,sinTexto,pintar,resolucion,out,R,info} from './motor.js';
import {titular} from './miniatura.js';
import {Muxer,ArrayBufferTarget} from 'mp4-muxer';
const mc=new MessageChannel();let re;mc.port1.onmessage=()=>re();const ceder=()=>new Promise(r=>{re=r;mc.port2.postMessage(0)});
const jpg=(q=.9)=>new Promise(r=>out.toBlob(async b=>r(await b.arrayBuffer()),'image/jpeg',q));R.domElement.addEventListener('webglcontextlost',()=>parent.postMessage({perdido:true},'*'));let an=false,parar=false,dur=1,esperaCuadro;
const gl=R.getContext(),ex=gl.getExtension('WEBGL_debug_renderer_info');const gpu=ex?gl.getParameter(ex.UNMASKED_RENDERER_WEBGL):'desconocida';
const fuentes=Promise.all(['800 60px Poppins','700 60px Poppins','500 40px Poppins','500 40px Inter','600 40px Inter','700 40px Inter','800 40px Inter'].map(f=>document.fonts.load(f,'Añ1')));
const O={
 async gpu(){return gpu},
 async cargar({codigo,tiempos,formato}){await fuentes;const r=await cargar(codigo,tiempos,formato);an=formato==='largo';dur=tiempos.dur;resolucion(an?960:540);return r},
 async pintar({t,N=2,w=an?960:540}){resolucion(w);pintar(t,N,.45/30);return true},
 // prueba la escena: devuelve fotogramas y los errores encontrados
 async fotos({tiempos,w=an?640:360,N=4}){resolucion(w);const r=[];for(const t of tiempos){try{const a=performance.now();pintar(t,N,.45/30);r.push({t,ms:performance.now()-a,img:await jpg(.86)})}catch(e){r.push({t,error:e.message+(e.stack?'\n'+e.stack.split('\n').filter(l=>/blob:/.test(l)).slice(0,3).map(l=>l.replace(/blob:[^)\s]*?:(\d+:\d+)/,'escena.js:$1').trim()).join('\n'):'')})}await ceder()}return r},
 async miniatura({t,N=24,w,...o}){const W=w||(an?1920:1080);resolucion(W);sinTexto(true);try{pintar(t,N,0)}finally{sinTexto(false)}titular(out.getContext('2d'),out.width,out.height,o);return{img:await jpg(.9)}},
 async cancelar(){parar=true;return true},
 async render({fps=30,N=24,modo='mp4'}){parar=false;const FW=an?1920:1080,FH=an?1080:1920;resolucion(FW);const tot=Math.round(dur*fps),t0=performance.now();let en,mux,fallo;
  if(modo==='mp4'){let cfg;if(typeof VideoEncoder!=='undefined')for(const c of[{codec:'avc1.640034',hardwareAcceleration:'prefer-hardware'},{codec:'avc1.640034'},{codec:'avc1.4d0034'},{codec:'avc1.42e034'}]){const k={...c,width:FW,height:FH,bitrate:fps>30?30e6:20e6,framerate:fps,latencyMode:'quality',avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(k)).supported){cfg=k;break}}catch{}}if(!cfg)return{sinH264:true};
   mux=new Muxer({target:new ArrayBufferTarget(),fastStart:'in-memory',video:{codec:'avc',width:FW,height:FH,frameRate:fps}});en=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error:e=>fallo=e});en.configure(cfg)}
  for(let i=0;i<tot;i++){if(parar){en&&en.state!=='closed'&&en.close();return{cancelado:true}}if(fallo)return{sinH264:true,motivo:fallo.message};pintar(i/fps,N,.45/fps);
   if(en){const f=new VideoFrame(out,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});en.encode(f,{keyFrame:i%(fps*2)===0});f.close();while(en.encodeQueueSize>4&&!fallo)await new Promise(r=>{en.addEventListener('dequeue',r,{once:true});setTimeout(r,2000)});await ceder()}
   else{const b=await jpg(.95);parent.postMessage({cuadro:i,b},'*',[b]);await new Promise(r=>esperaCuadro=r)}
   if(i%3===0||i===tot-1){const s=(performance.now()-t0)/1000,q=(i+1)/tot;parent.postMessage({avance:q,resta:s/q-s},'*')}}
  if(en){await en.flush();if(fallo)return{sinH264:true,motivo:fallo.message};mux.finalize();return{mp4:mux.target.buffer,seg:(performance.now()-t0)/1000}}return{jpeg:true,seg:(performance.now()-t0)/1000}}};
addEventListener('message',async e=>{if(e.source!==parent)return;const m=e.data;if(m.sigue){esperaCuadro&&esperaCuadro();return}if(!O[m.cmd])return;try{const r=await O[m.cmd](m.datos||{});const tr=[];if(r&&r.mp4)tr.push(r.mp4);if(r&&r.img)tr.push(r.img);if(Array.isArray(r))r.forEach(x=>x.img&&tr.push(x.img));parent.postMessage({id:m.id,ok:r},'*',tr)}catch(er){const li=(er.stack||'').split('\n').filter(l=>/blob:/.test(l)).slice(0,3).map(l=>l.replace(/blob:[^)\s]*?:(\d+:\d+)/,'escena.js:$1').trim()).join('\n');parent.postMessage({id:m.id,error:`${er.name}: ${er.message}${li?'\n'+li:''}`},'*')}});
parent.postMessage({listo:true},'*');
