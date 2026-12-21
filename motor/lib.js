import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {THREE};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*x*(x*(x*6-15)+10)};
export const eo=(a,b,x)=>{x=cl((x-a)/(b-a));return 1-Math.pow(1-x,4)};
export const back=(a,b,x)=>{x=cl((x-a)/(b-a));const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export const mix=(a,b,k)=>a+(b-a)*k;
export const rnd=s=>{let x=s*2654435761>>>0;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export function mat(c,o={}){return new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,...o})}
export function mesh(g,m,p,par,o={}){const x=new THREE.Mesh(g,m);if(p)x.position.set(...p);x.castShadow=o.cast!==false;x.receiveShadow=o.recv!==false;par&&par.add(x);return x}
export const rbox=(w,h,d,r=.1,s=4)=>new RoundedBoxGeometry(w,h,d,s,r);
export const cyl=(r1,r2,h,n=64)=>new THREE.CylinderGeometry(r1,r2,h,n);
export function tex(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t}
// madera procedural
export function wood(base,dark,planks,seed=3){const R=rnd(seed);
 const cv=(bump)=>(g,w,h)=>{const ph=h/planks;for(let p=0;p<planks;p++){const l=(R()-.5)*14;const b=new THREE.Color(base).convertLinearToSRGB(),d=new THREE.Color(dark).convertLinearToSRGB();
  g.fillStyle=bump?'#999':`rgb(${b.r*255+l},${b.g*255+l},${b.b*255+l})`;g.fillRect(0,p*ph,w,ph);
  g.save();g.beginPath();g.rect(0,p*ph,w,ph);g.clip();const cx=R()*w,cy=(p+.5)*ph+(R()-.5)*ph;
  for(let i=0;i<90;i++){const y0=p*ph+i/90*ph*1.1-ph*.05;g.beginPath();const a=.05+R()*.16;g.strokeStyle=bump?`rgba(40,40,40,${a*1.6})`:`rgba(${d.r*255},${d.g*255},${d.b*255},${a})`;g.lineWidth=.6+R()*2.4;
   for(let x=0;x<=w;x+=16){const dd=Math.exp(-((x-cx)**2)/(2*(w*.1)**2));const y=y0+Math.sin(x*.004+p*2)*5+dd*(y0-cy)*-.45;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
  for(let i=0;i<500;i++){g.fillStyle=bump?'rgba(20,20,20,.35)':`rgba(${d.r*200},${d.g*200},${d.b*200},.22)`;g.fillRect(R()*w,p*ph+R()*ph,8+R()*34,1)}
  g.restore();g.fillStyle=bump?'#111':'rgba(0,0,0,.45)';g.fillRect(0,p*ph,w,2)}};
 const s=seed;const a=tex(2048,2048,cv(false));const b=tex(1024,1024,cv(true));b.colorSpace=THREE.NoColorSpace;return[a,b]}
// tubo paramétrico: centro(u)->Vector3, radio(u)->[rx,ry]
export class Tube{constructor(m,nu,nv,par){this.nu=nu;this.nv=nv;const g=this.g=new THREE.BufferGeometry();const n=(nu+1)*(nv+1);
  this.P=new Float32Array(n*3);this.N=new Float32Array(n*3);const uv=new Float32Array(n*2),ix=[];
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const k=i*(nv+1)+j;uv[k*2]=i/nu;uv[k*2+1]=j/nv;if(i<nu&&j<nv)ix.push(k,k+nv+1,k+1,k+1,k+nv+1,k+nv+2)}
  g.setAttribute('position',new THREE.BufferAttribute(this.P,3));g.setAttribute('normal',new THREE.BufferAttribute(this.N,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(ix);
  this.mesh=mesh(g,m,null,par);this.mesh.frustumCulled=false}
 set(cf,rf,up=V(0,1,0),roll){const{nu,nv,P,N}=this;const C=[];for(let i=0;i<=nu;i++)C.push(cf(i/nu));let pn=null;
  for(let i=0;i<=nu;i++){const t=C[Math.min(nu,i+1)].clone().sub(C[Math.max(0,i-1)]).normalize();let n;if(!pn){n=up.clone().sub(t.clone().multiplyScalar(up.dot(t))).normalize()}else n=pn.clone().sub(t.clone().multiplyScalar(pn.dot(t))).normalize();pn=n;const b=t.clone().cross(n);
   const r=rf(i/nu);const[rx,ry]=Array.isArray(r)?r:[r,r];const ro=roll?roll(i/nu):0;
   for(let j=0;j<=nv;j++){const a=-j/nv*Math.PI*2+ro,c=Math.cos(a),s=Math.sin(a),k=(i*(nv+1)+j)*3;
    for(const[q,e]of[[0,'x'],[1,'y'],[2,'z']]){P[k+q]=C[i][e]+n[e]*c*ry+b[e]*s*rx;N[k+q]=n[e]*c*(rx/(ry+1e-6))+b[e]*s}
    const l=Math.hypot(N[k],N[k+1],N[k+2])||1;N[k]/=l;N[k+1]/=l;N[k+2]/=l}}
  this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=true}}
