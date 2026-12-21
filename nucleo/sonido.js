// Música y efectos sintetizados. mezclar(vozWav, sfx, cortes, opciones) -> WAV estéreo a 48 kHz
const SR=48000,TAU=Math.PI*2;
function leer(b){let p=12,sr=44100,x;while(p+8<=b.length){const id=b.toString('latin1',p,p+4),n=b.readUInt32LE(p+4);if(id==='fmt ')sr=b.readUInt32LE(p+12);if(id==='data'){x=new Float32Array(n>>1);for(let i=0;i<x.length;i++)x[i]=b.readInt16LE(p+8+i*2)/32768}p+=8+n+(n&1)}const L=Math.floor(x.length*SR/sr),y=new Float32Array(L);for(let i=0;i<L;i++){const q=i*sr/SR,k=q|0,f=q-k,a=x[k-1]||0,b1=x[k]||0,c=x[k+1]||0,d=x[k+2]||0;y[i]=b1+.5*f*(c-a+f*(2*a-5*b1+4*c-d+f*(3*(b1-c)+d-a)))}return y}
function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function filtro(x,tipo,f,Q=.707){const w=TAU*f/SR,c=Math.cos(w),a=Math.sin(w)/(2*Q);let b0,b1,b2;if(tipo==='lp'){b1=1-c;b0=b2=b1/2}else if(tipo==='hp'){b1=-(1+c);b0=b2=-b1/2}const a0=1+a,a1=-2*c,a2=1-a;const y=new Float32Array(x.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=(b0*x[i]+b1*x1+b2*x2-a1*y1-a2*y2)/a0;x2=x1;x1=x[i];y2=y1;y1=v;y[i]=v}return y}
const bp=(x,a,b)=>filtro(filtro(x,'hp',a),'lp',b);
function kit(r){const ru=n=>{const x=new Float32Array(n);for(let i=0;i<n;i++){const u=Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(TAU*r());x[i]=u}return x};const hz=(d,f)=>{const n=d*SR|0,y=new Float32Array(n);for(let i=0;i<n;i++)y[i]=f(i/SR,i);return y};
 const K={
 clic:()=>{const a=bp(ru(.12*SR|0),1800,7000);return hz(.12,(t,i)=>a[i]*Math.exp(-t*160)+.6*Math.sin(TAU*420*t)*Math.exp(-t*90)+(t>.028?.5*a[i]*Math.exp(-(t-.028)*220):0))},
 tecla:()=>{const a=bp(ru(.06*SR|0),2500,9000);return hz(.06,(t,i)=>.7*a[i]*Math.exp(-t*190)+.3*Math.sin(TAU*900*t)*Math.exp(-t*140))},
 barrido:()=>{const d=.46,x=ru(d*SR|0),lo=bp(x,300,900),hi=bp(x,1500,6000);return hz(d,(t,i)=>{const k=t/d,e=Math.sin(Math.PI*k**.7)**2;return(lo[i]*(1-k)+hi[i]*k)*e})},
 golpe:()=>{const a=filtro(ru(.5*SR|0),'lp',500);return hz(.5,(t,i)=>Math.sin(TAU*(48*t+30*(1-Math.exp(-t*22))/22))*Math.exp(-t*9)+a[i]*Math.exp(-t*30))},
 acierto:()=>campana(1047,.9),aviso:()=>campana(880,.5),error:()=>campana(311,.45),nota:()=>campana(660,.5),
 chispa:()=>{const x=filtro(ru(.42*SR|0),'hp',2500);let g=1;return hz(.42,(t,i)=>{if(i%300===0)g=r()>.5?1:0;return x[i]*g*Math.exp(-t*9)+.4*Math.sign(Math.sin(TAU*97*t))*Math.exp(-t*16)})},
 baja:()=>{let f=0;return hz(.6,t=>{f+=(620*Math.exp(-t*2.6)+70)/SR;return Math.sin(TAU*f)*Math.exp(-t*3.5)*Math.min(1,t/.01)})},
 sube:()=>{let f=0;return hz(.6,t=>{f+=(240+620*(t/.6)**1.6)/SR;return Math.sin(TAU*f)*Math.sin(Math.PI*t/.6)})},
 tic:()=>hz(.04,t=>Math.sin(TAU*1900*t)*Math.exp(-t*140)),
 rodar:()=>{const a=filtro(ru(.95*SR|0),'lp',420);return hz(.95,(t,i)=>a[i]*t/.95)},
 rasgar:()=>{const a=bp(ru(1.1*SR|0),900,4200);return hz(1.1,(t,i)=>a[i]*Math.sin(Math.PI*t/1.1)**2*(.7+.3*Math.sin(TAU*38*t)))},
 aire:()=>{const a=bp(ru(1.2*SR|0),200,1200);return hz(1.2,(t,i)=>a[i]*Math.sin(Math.PI*t/1.2))}};
 function campana(f,d){return hz(d,t=>[[1,1],[2,.35],[3.01,.15]].reduce((s,[m,a])=>s+a*Math.sin(TAU*f*m*t)*Math.exp(-t*(5+3*m)),0)*Math.min(1,t/.004))}return{K,ru,hz}}
const VOL={clic:.5,tecla:.28,barrido:.13,golpe:.7,acierto:.1,aviso:.08,error:.1,nota:.09,chispa:.3,baja:.2,sube:.1,tic:.18,rodar:.33,rasgar:.1,aire:.12};
function mezclar(voz,sfx=[],cortes=[],{musica=.55,efectos=.75,semilla=1}={}){const v0=leer(voz),n=v0.length,r=azar(semilla),{K,ru,hz}=kit(r);const fx=[new Float32Array(n),new Float32Array(n)],mu=[new Float32Array(n),new Float32Array(n)];
 const pon=(b,t,x,g,p=0)=>{const i=Math.max(0,t*SR|0),gl=g*(1-Math.max(0,p)),gr=g*(1+Math.min(0,p));for(let k=0;k<x.length&&i+k<n;k++){b[0][i+k]+=x[k]*gl;b[1][i+k]+=x[k]*gr}};
 for(const c of cortes)pon(fx,c-.3,K.barrido(),VOL.barrido,r()*.6-.3);for(const s of sfx)if(K[s.tipo])pon(fx,s.t,K[s.tipo](),VOL[s.tipo]*Math.min(2,Math.max(0,s.vol)));
 const NB=4*Math.max(2,Math.round(n/SR/2.4)),B=n/SR/NB,mz=k=>440*2**((k-69)/12);const gr=[[57,60,64,71],[53,57,60,67],[48,55,64,71],[55,59,62,69]],ro=semilla%4;
 for(let b=0;b<NB;b++){const c=gr[((b>>2)+ro)%4],a=b*B;if(b%2===0)pon(mu,a,hz(.32,t=>Math.sin(TAU*(46*t+55*(1-Math.exp(-t*38))/38))*Math.exp(-t*11)),.42);const h=filtro(ru(.05*SR|0),'hp',7000);pon(mu,a+B/2,h.map((x,i)=>x*Math.exp(-i/SR*90)),.07,.2);if(b%2){const s=bp(ru(.14*SR|0),1200,6000);pon(mu,a,s.map((x,i)=>x*Math.exp(-i/SR*38)),.1)}
  for(let q=0;q<2;q++){const f=mz(c[(b*2+q)%4]+12);pon(mu,a+q*B/2,hz(.4,t=>(Math.sin(TAU*f*t)+.3*Math.sin(2*TAU*f*t))*Math.exp(-t*9)*Math.min(1,t/.004)),.09,q?-.4:.4)}const f=mz(c[0]-24);pon(mu,a,hz(B*.9,t=>Math.tanh(1.6*Math.sin(TAU*f*t))*Math.min(1,t/.01)*Math.exp(-t*2.2)),.17);
  if(b%4===0){const d=B*4+.2;pon(mu,a,filtro(hz(d,t=>{let s=0;for(const k of c){const w=mz(k);s+=Math.sin(TAU*w*1.0015*t)+Math.sin(TAU*w*.9985*t)+.4*Math.sin(2*TAU*w*t)}return s*Math.min(1,t/.5)*Math.min(1,(d-t)/.25)}),'lp',1400),.018)}}
 const v=filtro(v0,'hp',75),br=bp(v,2500,6500);for(let i=0;i<n;i++)v[i]+=.35*br[i];const ab=filtro(filtro(v.map(Math.abs),'lp',5),'lp',9);let me=1e-6,mv=1e-6;for(const q of ab)me=Math.max(me,q);for(let i=0;i<n;i++){v[i]*=1/(1+2.2*Math.max(0,ab[i])/me);mv=Math.max(mv,Math.abs(v[i]))}
 const ou=Buffer.alloc(44+n*4);ou.write('RIFF',0);ou.writeUInt32LE(36+n*4,4);ou.write('WAVEfmt ',8);ou.writeUInt32LE(16,16);ou.writeUInt16LE(1,20);ou.writeUInt16LE(2,22);ou.writeUInt32LE(SR,24);ou.writeUInt32LE(SR*4,28);ou.writeUInt16LE(4,32);ou.writeUInt16LE(16,34);ou.write('data',36);ou.writeUInt32LE(n*4,40);const fin=1.1*SR;
 for(let i=0;i<n;i++){const e=Math.min(1,Math.max(0,ab[i]/me*3)),fa=i>n-fin?((n-i)/fin)**1.5:1;for(let c=0;c<2;c++){const s=Math.tanh(1.05*(v[i]/mv*.82+mu[c][i]*musica*(1-.55*e)*fa+fx[c][i]*efectos*(1-.25*e)));ou.writeInt16LE(Math.max(-32768,Math.min(32767,s*32000|0)),44+i*4+c*2)}}return ou}
module.exports={mezclar,TIPOS:Object.keys(VOL)};
