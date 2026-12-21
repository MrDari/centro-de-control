import {montar} from './catalogo.js';
import {THREE,cl,ss,eo,back,mix,rnd,V,mat,mesh,rbox,cyl,tex,wood,Tube} from './lib.js';
import {overlay,reiniciar} from './overlay.js';
import {crearPlaca,crearCapas,crearPistas} from './placa.js';
let W=540,H=960,ANCHO=false,T={f:[],dur:1},SH=[],SFX=[];
const canvas=document.createElement('canvas');const R=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.BasicShadowMap;R.toneMapping=THREE.NoToneMapping;
const S=new THREE.Scene();const raices=[];let base=0;const raiz=g=>{raices.push(g);S.add(g);g.visible=false;g.userData.base=base>0;return g};const perezoso=f=>{let v;return()=>{if(!v){base++;try{v=f()}finally{base--}}return v}};
// ---------- luz de estudio (reflejos)
{const E=new THREE.Scene();const e=(c,i,s,p)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(...s),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(...p);m.lookAt(0,0,0);E.add(m)};
 E.add(new THREE.Mesh(new THREE.SphereGeometry(50,32,16),new THREE.ShaderMaterial({side:1,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=p.y*.5+.5;gl_FragColor=vec4(mix(vec3(.05,.055,.07),vec3(.30,.36,.46),smoothstep(.2,1.,h)),1.);}'})));
 e('#fff3e0',9,[9,16],[-14,11,10]);e('#dfeaff',7,[4,22],[16,6,6]);e('#ffffff',5,[16,5],[0,18,-4]);e('#9fc4ff',4,[22,3],[2,4,-18]);e('#ffd9a8',2.2,[6,6],[-18,-1,-6]);
 const P=new THREE.PMREMGenerator(R);S.environment=P.fromScene(E,.015,.1,100).texture;}
const key=new THREE.DirectionalLight('#fff0dc',2.6),dome=new THREE.DirectionalLight('#dbe8ff',1.5);
for(const l of[key,dome]){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0006;l.shadow.normalBias=.03;S.add(l,l.target)}
const bg=new THREE.Mesh(new THREE.SphereGeometry(260,32,24),new THREE.ShaderMaterial({side:1,depthWrite:false,uniforms:{a:{value:new THREE.Color()},b:{value:new THREE.Color()},c:{value:new THREE.Color()}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b,c;void main(){float h=p.y;vec3 k=mix(b,a,smoothstep(0.,.75,h));k=mix(k,c,smoothstep(0.,-.5,h));gl_FragColor=vec4(k,1.);}'}));S.add(bg);
// ---------- materiales
const COL=['#f07a12','#1f9d4d','#1d62d6','#7a431d'];
const gold=mat('#ffcf6b',{metalness:1,roughness:.22}),cop=mat('#ff9a5a',{metalness:1,roughness:.25}),chrome=mat('#e8ecf0',{metalness:1,roughness:.14}),
 alu=mat('#aab0b8',{metalness:.9,roughness:.34}),blk=mat('#101215',{roughness:.55}),dark=mat('#050607',{roughness:.9}),rub=mat('#1a1c20',{roughness:.75,clearcoat:.15});
const wireM=COL.flatMap(c=>[0,1].map(s=>{const m=mat('#fff',{roughness:.32,clearcoat:.5,clearcoatRoughness:.25});m.map=s?tex(8,8,(g)=>{g.fillStyle=c;g.fillRect(0,0,8,8)}):tex(8,64,(g)=>{g.fillStyle='#f4f2ec';g.fillRect(0,0,8,64);g.fillStyle=c;g.fillRect(0,0,8,12);g.fillRect(0,32,8,12)});m.emissive=new THREE.Color(c);m.emissiveIntensity=0;return m}));
const studioWire=wireM.map(m=>{const c=m.clone();return c});
const jackTex=(c,txt)=>{const t=tex(2048,128,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.75)';g.font='600 22px Inter';for(let x=20;x<w;x+=512)g.fillText(txt,x,40)});t.wrapS=1000;return t};
const jackOld=mat('#fff',{map:jackTex('#8d949c','CAT.5E  4PR  24AWG  UTP'),roughness:.48,clearcoat:.2,clearcoatRoughness:.4});jackOld.emissive=new THREE.Color('#ff8a00');jackOld.emissiveIntensity=0;
const jackNew=mat('#fff',{map:jackTex('#16a36a','CAT.6  4PR  23AWG  UTP'),roughness:.42,clearcoat:.3,clearcoatRoughness:.35});
// ---------- conector RJ45 (frontal en x=0, cable hacia +x)
const ORD=[0,1,2,5,4,3,6,7]; // T568B: b/naranja, naranja, b/verde, azul, b/azul, verde, b/marron, marron
function plug({bad=false,boot=null}={}){const g=new THREE.Group();const geo=rbox(2.15,.66,1.17,.05,5);
 const body=mesh(geo,mat('#dff1ff',{transparent:true,opacity:.11,roughness:.06,depthWrite:false,envMapIntensity:1.2}),[1.075,0,0],g,{cast:false,recv:false});body.renderOrder=3;
 const spec=mesh(geo,mat('#000',{transparent:true,blending:THREE.AdditiveBlending,roughness:.07,clearcoat:1,clearcoatRoughness:.04,depthWrite:false,envMapIntensity:.95}),[1.075,0,0],g,{cast:false,recv:false});spec.renderOrder=4;
 const clr=mat('#eaf6ff',{transparent:true,opacity:.32,roughness:.1,depthWrite:false,side:2});
 const sh=new THREE.Shape();sh.moveTo(.22,-.3);sh.lineTo(.34,-.42);sh.lineTo(.95,-.5);sh.lineTo(.97,-.6);sh.lineTo(2.35,-.82);sh.lineTo(2.35,-.75);sh.lineTo(1.05,-.5);sh.lineTo(.45,-.34);sh.lineTo(.3,-.3);
 const cg=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2});cg.translate(0,0,-.25);mesh(cg,clr,null,g,{cast:false,recv:false}).renderOrder=3;
 for(let i=0;i<9;i++)mesh(new THREE.BoxGeometry(.62,.2,.014),clr,[.36,.2,(i-4)*.102],g,{cast:false,recv:false}).renderOrder=2; // separadores
 mesh(rbox(.2,.16,.86,.03,2),clr,[1.5,.16,0],g,{cast:false,recv:false}).renderOrder=2;
 for(let i=0;i<8;i++){const z=(i-3.5)*.102;const s=new THREE.Shape();s.moveTo(.1,.345);s.lineTo(.6,.345);s.lineTo(.6,.12);s.lineTo(.53,.02);s.lineTo(.46,.12);s.lineTo(.24,.12);s.lineTo(.17,.02);s.lineTo(.1,.12);
  const q=new THREE.ExtrudeGeometry(s,{depth:.038,bevelEnabled:true,bevelSize:.005,bevelThickness:.005,bevelSegments:2});q.translate(0,0,z-.019);mesh(q,gold,null,g);
  const x0=bad&&i===7?1.02:.07,zz=bad&&i===7;const c=new THREE.CatmullRomCurve3([V(x0,zz?-.1:-.03,z+(zz?.02:0)),V(Math.max(x0+.15,.7),-.03,z),V(1.4,-.03,z),V(1.85,-.02+((i%2)-.5)*.1,z*.5),V(2.3,((i%2)-.5)*.16,z*.3)]);
  mesh(new THREE.TubeGeometry(c,50,.045,12),wireM[ORD[i]],null,g);
  const tip=mesh(cyl(.022,.022,.05,10),cop,[x0-.02,zz?-.105:-.03,z+(zz?.02:0)],g);tip.rotation.z=Math.PI/2}
 const j=mesh(cyl(.28,.28,.75,40),boot?jackNew:jackOld,[2.2,0,0],g);j.rotation.z=Math.PI/2;
 if(boot){const b=mat(boot,{roughness:.6});mesh(rbox(.9,.74,1.22,.12,4),b,[2.2,0,0],g);for(let i=0;i<5;i++){const c=mesh(cyl(.5-.04*i,.5-.04*i,.12,32),b,[2.75+i*.19,0,0],g);c.rotation.z=Math.PI/2}mesh(cyl(.3,.3,1.1,32),b,[3.1,0,0],g).rotation.z=Math.PI/2}
 return g}
// puerto hembra: marco con hueco, mirando a +x
function jack(w=1.45,h=1.0,m=blk){const g=new THREE.Group();const s=new THREE.Shape([[-w/2-.16,-h/2-.16],[w/2+.16,-h/2-.16],[w/2+.16,h/2+.16],[-w/2-.16,h/2+.16]].map(a=>new THREE.Vector2(...a)));
 s.holes.push(new THREE.Path([[-w/2,-h/2],[-w/2,h/2],[w/2,h/2],[w/2,-h/2]].map(a=>new THREE.Vector2(...a))));const q=new THREE.ExtrudeGeometry(s,{depth:.1,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3});q.rotateY(Math.PI/2);mesh(q,m,[-.06,0,0],g);
 const o={cast:false};mesh(new THREE.BoxGeometry(.05,h,w),dark,[-2,0,0],g,o);mesh(new THREE.BoxGeometry(2,.05,w),dark,[-1,h/2+.02,0],g,o);mesh(new THREE.BoxGeometry(2,.05,w),dark,[-1,-h/2-.02,0],g,o);mesh(new THREE.BoxGeometry(2,h,.05),dark,[-1,0,w/2+.02],g,o);mesh(new THREE.BoxGeometry(2,h,.05),dark,[-1,0,-w/2-.02],g,o);
 for(let i=0;i<8;i++){const c=mesh(new THREE.BoxGeometry(1.1,.025,.04),gold,[-.85,h/2-.2,(i-3.5)*.115],g,o);c.rotation.z=-.22}return g}
const led=(c)=>{const m=new THREE.MeshBasicMaterial({color:c});m.userData.c=new THREE.Color(c);return m};
// ---------- decorado común
const [wa,wb]=wood('#b98450','#4e2c12',5,7);const deskM=mat('#fff',{map:wa,bumpMap:wb,bumpScale:1.2,roughness:.46,clearcoat:.25,clearcoatRoughness:.35});
const [fa,fb]=wood('#8a5f3c','#2f1a0c',7,21);const floorM=mat('#fff',{map:fa,bumpMap:fb,bumpScale:1.5,roughness:.42,clearcoat:.3,clearcoatRoughness:.3});
function plant(par,p,s=1){const g=new THREE.Group();g.position.set(...p);g.scale.setScalar(s);par.add(g);mesh(cyl(3.2,2.4,5.4),mat('#e8e2d8',{roughness:.7}),[0,2.7,0],g);mesh(cyl(2.9,2.9,.3),mat('#2a1c12',{roughness:1}),[0,5.1,0],g);const R=rnd(5),lm=mat('#3f8f4f',{roughness:.45,side:2});
 for(let i=0;i<26;i++){const l=8+R()*7,a=R()*6.28,b=.25+R()*.75;const q=new THREE.PlaneGeometry(1.9,l,4,12),P=q.attributes.position;for(let j=0;j<P.count;j++){const v=P.getY(j)/l+.5;P.setX(j,P.getX(j)*Math.sin(Math.PI*(v*.92+.06)));P.setY(j,v*l*Math.cos(v*b));P.setZ(j,v*l*Math.sin(v*b)+Math.abs(P.getX(j))*.3)}q.computeVertexNormals();const m=mesh(q,lm,[0,5,0],g);m.rotation.y=a}return g}
function shelf(par,p,ry=0){const g=new THREE.Group();g.position.set(...p);g.rotation.y=ry;par.add(g);const w=mat('#d7c3a4',{roughness:.6});const R=rnd(9);for(let k=0;k<3;k++){mesh(new THREE.BoxGeometry(60,1.2,12),w,[0,k*20,0],g);let x=-27;while(x<24){const bw=1.6+R()*2.4,h=10+R()*6;if(R()<.82)mesh(new THREE.BoxGeometry(bw,h,8),mat(['#c8553d','#2f6690','#e9c46a','#264653','#f1ede4','#7a9e7e','#8d5a97'][R()*7|0],{roughness:.8}),[x+bw/2,k*20+.6+h/2,0],g);x+=bw+.15+(R()<.15?5:0)}}return g}
function lampG(par,p){const g=new THREE.Group();g.position.set(...p);par.add(g);mesh(cyl(4,4,.8),blk,[0,.4,0],g);mesh(cyl(.35,.35,26),gold,[0,13,0],g);const s=mesh(cyl(5,8,9,48),new THREE.MeshBasicMaterial({color:new THREE.Color('#ffc98a').multiplyScalar(3)}),[0,28,0],g,{cast:false,recv:false});return g}
function cable(m,par){const t=new Tube(m,140,22,par);const fn=(pts,rf)=>{const c=new THREE.CatmullRomCurve3(pts);const L=c.getLength();m.map&&m.map.repeat.set(L/18,1);t.set(u=>c.getPointAt(u),rf||(()=>.28));return c};fn.m=t.mesh;return fn}
const mesa=perezoso(()=>{
// ---------- ESCENA mesa
const desk=new THREE.Group();raiz(desk);let D={};
{const top=mesh(rbox(150,3,90,.4,3),deskM,[-10,-1.5,-2],desk);const uv=top.geometry.attributes.uv,po=top.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,po.getX(i)/70,po.getZ(i)/70);wa.wrapS=wa.wrapT=wb.wrapS=wb.wrapT=1000;
 const lm=alu;mesh(rbox(32,.16,22.4,.07,3),lm,[-16,1.74,-4.8],desk);mesh(rbox(32,.16,22.4,.07,3),lm,[-16,.28,-4.8],desk);mesh(new THREE.BoxGeometry(29.5,1.4,22),lm,[-17,1,-4.8],desk);
 const s=new THREE.Shape([[-6.4,.3],[16,.3],[16,1.72],[-6.4,1.72]].map(a=>new THREE.Vector2(...a)));s.holes.push(new THREE.Path([[-.82,.42],[-.82,1.58],[.82,1.58],[.82,.42]].map(a=>new THREE.Vector2(...a))));
 s.holes.push(new THREE.Path([[3.2,.75],[3.2,1.2],[4.5,1.2],[4.5,.75]].map(a=>new THREE.Vector2(...a))));
 const q=new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false});q.rotateY(Math.PI/2);mesh(q,lm,[-.12,0,0],desk);mesh(new THREE.BoxGeometry(.1,.5,1.4),dark,[-.5,1,-3.85],desk);mesh(new THREE.BoxGeometry(32,1.42,.2),lm,[-16,1.01,6.3],desk);mesh(new THREE.BoxGeometry(32,1.42,.2),lm,[-16,1.01,-15.9],desk);mesh(new THREE.BoxGeometry(5,.03,.22),dark,[-16,1.7,6.31],desk);
 const j=jack(1.36,.86);j.position.set(-.03,1,0);desk.add(j);
 D.l1=led('#3dff8b');D.l2=led('#ffb02e');mesh(rbox(.06,.16,.2,.02,2),D.l1,[.02,1.38,1.06],desk,{cast:false});mesh(rbox(.06,.16,.2,.02,2),D.l2,[.02,.62,1.06],desk,{cast:false});
 for(const z of[-12,4])for(const x of[-29,-3])mesh(cyl(.6,.6,.25),rub,[x,.12,z],desk);
 // teclado
 const kb=mat('#1b1d21',{roughness:.6});for(let r=0;r<5;r++)for(let k=0;k<14;k++)mesh(rbox(1.75,.14,1.6,.06,2),kb,[-29+k*2,1.87,-12.6+r*1.85],desk);mesh(rbox(10,.03,6,.01,1),mat('#9aa0a8',{metalness:.8,roughness:.25}),[-16,1.835,.9],desk);
 const lid=new THREE.Group();lid.position.set(-16,1.8,-15.9);lid.rotation.x=-.3;desk.add(lid);mesh(rbox(32,20.6,.5,.2,3),lm,[0,10.3,-.25],lid);
 D.sc=document.createElement('canvas');D.sc.width=1200;D.sc.height=760;D.st=new THREE.CanvasTexture(D.sc);D.st.colorSpace=THREE.SRGBColorSpace;D.st.anisotropy=8;
 mesh(new THREE.PlaneGeometry(31.2,19.6),blk,[0,10.3,.02],lid,{cast:false});mesh(new THREE.PlaneGeometry(30.2,18.9),new THREE.MeshBasicMaterial({map:D.st,color:new THREE.Color(1.25,1.25,1.25)}),[0,10.35,.04],lid,{cast:false,recv:false});
 plant(desk,[-46,0,-22],1.25);lampG(desk,[-58,0,10]);shelf(desk,[-82,6,-8],Math.PI/2);mesh(cyl(3.6,3.2,8.5),mat('#e4572e',{roughness:.35,clearcoat:.5}),[-40,4.25,14],desk);
 mesh(new THREE.BoxGeometry(2,140,240),mat('#c9d6da',{roughness:.95}),[-94,40,0],desk);mesh(new THREE.BoxGeometry(240,140,2),mat('#d5dfe0',{roughness:.95}),[-10,40,-70],desk);
 D.old=plug();D.nw=plug({boot:'#12b76a'});desk.add(D.old,D.nw);D.co=cable(jackOld,desk);D.cn=cable(jackNew,desk)}
function deskUp(x,isNew){const g=isNew?D.nw:D.old;D.old.visible=!isNew;D.nw.visible=isNew;const y=1+.0;const lift=cl((x+1.25)/4.5);g.position.set(x,y+lift*.55,0);g.rotation.set(0,0,-lift*.10);const e=x+(isNew?3.5:2.4),yy=y+lift*.55-lift*.2;
 const pts=[V(e,yy,0),V(e+1.2,yy-.05,0),V(e+3.4,mix(.6,.8,lift),.5),V(e+6,.3,2.6),V(14,.29,8),V(19,.29,15),V(19,.29,24),V(10,.29,34),V(-10,.29,42)];
 const c=(isNew?D.cn:D.co)(pts);D.co.m.visible=!isNew;D.cn.m.visible=isNew;return c}
let scrKey=null;function pantalla(clave,dibuja){if(clave===scrKey)return;scrKey=clave;const g=D.sc.getContext('2d');g.save();g.clearRect(0,0,1200,760);dibuja(g,1200,760);g.restore();D.st.needsUpdate=true}
const fondoP=(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#0c1a33');gr.addColorStop(1,'#123a55');g.fillStyle=gr;g.fillRect(0,0,w,h)};
function velocimetro(val,max=1000,unidad='Mbps',titulo='Velocidad de bajada'){pantalla('v'+Math.round(val)+max+unidad+titulo,(g,w,h)=>{fondoP(g,w,h);g.textAlign='center';const q=val/max,c=q>=.5?'#2ee88a':q>.15?'#ffc53d':'#ff5a4f';g.lineWidth=46;g.lineCap='round';g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(600,430,270,Math.PI*.8,Math.PI*2.2);g.stroke();g.strokeStyle=c;g.beginPath();g.arc(600,430,270,Math.PI*.8,Math.PI*(.8+1.4*cl(q,.02,1)));g.stroke();g.fillStyle='#fff';g.font='800 190px Poppins';g.fillText(Math.round(val),600,480);g.font='600 54px Poppins';g.fillStyle='#b9cfe0';g.fillText(unidad,600,560);g.font='600 46px Poppins';g.fillText(titulo,600,90)})}
function aviso(titulo,detalle='',ok=true){pantalla('a'+titulo+detalle+ok,(g,w,h)=>{fondoP(g,w,h);g.fillStyle='rgba(255,255,255,.96)';g.beginPath();g.roundRect(210,250,780,250,40);g.fill();g.fillStyle=ok?'#16a36a':'#e5352b';g.beginPath();g.arc(330,375,60,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=16;g.lineCap='round';g.beginPath();if(ok){g.moveTo(302,378);g.lineTo(323,400);g.lineTo(360,352)}else{g.moveTo(308,353);g.lineTo(352,397);g.moveTo(352,353);g.lineTo(308,397)}g.stroke();g.textAlign='left';g.fillStyle='#10202e';let s=76;do{g.font='700 '+s+'px Poppins';s-=4}while(g.measureText(titulo).width>530);g.fillText(titulo,425,detalle?370:400);g.fillStyle='#5b6b78';g.font='500 44px Poppins';g.fillText(detalle,427,438)})}
function ledS(a,b,g){D.l1.color.copy(D.l1.userData.c).multiplyScalar(a?4:.08);D.l2.color.copy(g?D.l1.userData.c:D.l2.userData.c).multiplyScalar(g?(a?4:.08):b?4:.08)}

return {g:desk,conectar:deskUp,pantalla,velocimetro,aviso,leds:ledS}});
const cableAbierto=perezoso(()=>{
// ---------- ESCENA cable abierto
const st=new THREE.Group();raiz(st);const C={};
{C.j=new Tube(jackOld,90,40,st);C.ji=mesh(new THREE.TorusGeometry(.285,.035,16,60),mat('#767d85',{roughness:.6}),null,st);C.ji.rotation.x=Math.PI/2;
 C.w=[];for(let i=0;i<8;i++){const p=i>>1;C.w.push(p===3?[new Tube(studioWire[i],150,14,st),new Tube(studioWire[i],80,14,st)]:[new Tube(studioWire[i],220,14,st)])}
 C.t=[...Array(8)].map(()=>mesh(cyl(.034,.034,.3,16),cop,null,st));C.b=[...Array(4)].map(()=>mesh(cyl(.034,.02,.14,12),cop,null,st));
 const pm=new THREE.MeshBasicMaterial({color:new THREE.Color('#bff3ff').multiplyScalar(5)});C.p=[...Array(24)].map(()=>mesh(new THREE.CapsuleGeometry(.035,.16,6,12),pm,null,st,{cast:false,recv:false}));
 const sm=new THREE.MeshBasicMaterial({color:new THREE.Color('#ffd27a').multiplyScalar(9)});const r=rnd(4);C.s=[...Array(22)].map(()=>{const m=mesh(new THREE.SphereGeometry(.018,8,6),sm,null,st,{cast:false,recv:false});m.userData.v=V(r()-.5,r()*.9-.2,r()-.2).normalize().multiplyScalar(1.2+r()*2.6);return m})}
const YT=2.35;function pairC(k,y,yc,s){const a=ss(.1,2.6,y-yc)*s;const b=[[-.115,.1],[.115,.1],[-.115,-.1],[.115,-.1]][k];return V(mix(b[0],(k-1.5)*.72,a),y,mix(b[1],.25-Math.abs(k-1.5)*.16,a))}
function studio(yc,s,on,gap,t,tb){C.j.set(u=>V(0,mix(-7,yc,u),0),()=>.32,V(0,0,1));C.ji.position.set(0,yc,0);C.ji.visible=yc<4;
 const tw=[5.2,6.1,5.6,4.7];const yb=.75;
 for(let i=0;i<8;i++){const k=i>>1,sd=i&1?Math.PI:0;const f=y=>{const c=pairC(k,y,yc,s),un=ss(YT-.9,YT-.1,y)*s,a=y*tw[k]+sd+k;const r=mix(.078,.0,un);const sep=un*(i&1?1:-1)*.15;let g=0,gz=0;if(k===3&&gap>0){const d=y>yb?1:-1;const q=Math.exp(-Math.abs(y-yb)*2.6)*gap;g=q*(i&1?.22:-.1)*1.2;gz=q*(i&1?.15:.3)}return V(c.x+Math.cos(a)*r+sep+g,y,c.z+Math.sin(a)*r+gz)};
  const ws=C.w[i];const h=gap*.34;const top=YT-(i&1?.0:.06);
  if(ws.length===2){ws[0].set(u=>f(mix(-6.5,yb-h/2,u)),()=>.066,V(0,0,1));ws[1].set(u=>f(mix(yb+h/2,top,u)),()=>.066,V(0,0,1));for(const[q,dy]of[[0,-1],[1,1]]){const m=C.b[(i&1)*2+q];m.visible=gap>.05;const y=yb+dy*(h/2-.05);m.position.copy(f(yb+dy*h/2));m.position.y-=dy*.05;m.rotation.x=dy>0?Math.PI:0}}
  else ws[0].set(u=>f(mix(-6.5,top,u)),()=>.066,V(0,0,1));
  const tp=f(top);C.t[i].position.set(tp.x,top+.13,tp.z);
  studioWire[i].emissiveIntensity=on[k]*.55;studioWire[i].color.setScalar(k===3&&gap>0?mix(1,.45,gap):1)}
 C.p.forEach((m,n)=>{const k=n%4,j=n>>2;const ph=((t*.85+j/6+k*.07)%1);const y=mix(yc+.3,YT+.1,ph);m.visible=on[k]>.3&&s>.5;m.position.copy(pairC(k,y,yc,s));m.position.z+=.12;m.scale.setScalar(on[k]*Math.sin(Math.PI*ph)**.4)});
 C.s.forEach(m=>{const q=t-tb;m.visible=q>0&&q<.55;const c=pairC(3,yb,yc,s);m.position.set(c.x+m.userData.v.x*q,c.y+m.userData.v.y*q-3*q*q,c.z+.1+m.userData.v.z*q);m.scale.setScalar(Math.max(.01,1-q/.55))})}

return {g:st,actualizar:studio,pareja:pairC,YT}});
const conectorMal=perezoso(()=>{
// ---------- ESCENA conector mal hecho
const bad=new THREE.Group();raiz(bad);const bp=plug({bad:true});bad.add(bp);{const c=new THREE.CatmullRomCurve3([V(2.3,0,0),V(4,0,0),V(6.5,-.3,.4),V(10,-1.2,0)]);mesh(new THREE.TubeGeometry(c,60,.28,30),jackOld,null,bad);const f=mesh(new THREE.BoxGeometry(80,.2,80),mat('#16343c',{roughness:.5,clearcoat:.3}),[0,-1.5,0],bad)}

return {g:bad}});
const suelo=perezoso(()=>{
// ---------- ESCENA suelo
const fl=new THREE.Group();raiz(fl);const F={};
{const f=mesh(new THREE.BoxGeometry(240,1,240),floorM,[0,-.5,0],fl);const uv=f.geometry.attributes.uv,po=f.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,po.getZ(i)/60,po.getX(i)/60);
 mesh(new THREE.BoxGeometry(240,12,2),mat('#f3f1ec',{roughness:.5}),[0,6,-46],fl);mesh(new THREE.BoxGeometry(240,120,2),mat('#b9ced1',{roughness:.95}),[0,60,-47.5],fl);plant(fl,[-24,0,-34],1.8);
 const legM=mat('#c99b63',{roughness:.5});for(const x of[14,62])mesh(cyl(1.8,1.4,90),legM,[x,45,-30],fl);
 F.c=new Tube(jackOld,200,30,fl);F.g=new THREE.Group();fl.add(F.g);F.wh=[];for(const x of[-1.15,1.15]){const w=new THREE.Group();w.position.set(x,2.5,0);F.g.add(w);F.wh.push(w);const t=new THREE.CapsuleGeometry(0,0);const a=new THREE.LatheGeometry([[0,-.72],[2.0,-.72],[2.32,-.6],[2.5,-.35],[2.5,.35],[2.32,.6],[2.0,.72],[0,.72]].map(p=>new THREE.Vector2(...p)),64);a.rotateZ(Math.PI/2);mesh(a,mat('#2b2f36',{roughness:.5,clearcoat:.5,clearcoatRoughness:.3}),null,w);for(const s of[-1,1]){const h=mesh(cyl(1.5,1.5,.06),mat('#7d858f',{roughness:.35,metalness:.3}),[s*.74,0,0],w);h.rotation.z=Math.PI/2;for(let i=0;i<5;i++){const a=i/5*6.283;const d=mesh(cyl(.2,.2,.1,20),dark,[s*.76,Math.cos(a)*.95,Math.sin(a)*.95],w);d.rotation.z=Math.PI/2}mesh(cyl(.35,.35,.14,24),chrome,[s*.78,0,0],w).rotation.z=Math.PI/2}}
 const hood=new THREE.CylinderGeometry(2.95,2.95,.62,48,1,false,-.5,Math.PI*1.05);hood.rotateZ(Math.PI/2);const hm=mat('#22262b',{roughness:.4,clearcoat:.4,side:2});mesh(hood,hm,[0,2.5,0],F.g);const cov=new THREE.CylinderGeometry(2.85,2.85,3.9,48,1,true,.9,1.75);cov.rotateZ(Math.PI/2);const cv=mesh(cov,hm,[0,2.5,0],F.g);
 mesh(cyl(.55,.55,3),chrome,[0,6.4,0],F.g);mesh(cyl(.95,.95,.5),chrome,[0,5.5,0],F.g);const arm=mesh(rbox(4,2.6,34,.7,5),mat('#2a2e34',{roughness:.38,metalness:.5,clearcoat:.4}),[0,9.4,15.2],F.g);arm.rotation.x=.12;mesh(cyl(3,3.4,34),chrome,[0,24,31],F.g)}
function floor(z,sq){F.g.position.set(0,cl(1-Math.abs(z)/1.6)*.34*(1-.0),z);F.wh.forEach(w=>w.rotation.x=z/2.5);const c=new THREE.CatmullRomCurve3([V(-40,.3,8),V(-20,.3,3),V(-6,.3,.4),V(0,.3,0),V(6,.3,-.3),V(16,.3,2.5),V(30,.3,10)]);jackOld.map.repeat.set(4.5,1);
 F.c.set(u=>{const p=c.getPointAt(u);const k=sq*Math.max(Math.exp(-(((p.x-1.15)/.95)**4)),Math.exp(-(((p.x+1.15)/.95)**4)));p.y=mix(.3,.155,k);return p},u=>{const p=c.getPointAt(u);const k=sq*Math.max(Math.exp(-(((p.x-1.15)/.95)**4)),Math.exp(-(((p.x+1.15)/.95)**4)));return[mix(.3,.46,k),mix(.3,.155,k)]})}
function fold(k){F.g.position.set(0,60,0);jackOld.map.repeat.set(4.5,1);const a=mix(.12,1.36,k),r=mix(5,.42,k);F.c.set(u=>{const s=(u-.5)*60;return V(s*Math.cos(a)-.6*k,.3+k*.35*Math.exp(-s*s/6),Math.sqrt(s*s+r*r)*Math.sin(a)*-1+6*k)},u=>{const s=(u-.5)*60,q=k*Math.exp(-((s/.9)**4));return[mix(.3,.2,q),mix(.3,.42,q)]})}

return {g:fl,silla:floor,doblar:fold}});
const monitor=perezoso(()=>{
// ---------- ESCENA monitor
const mo=new THREE.Group();raiz(mo);const M={};
{const top=mesh(rbox(170,3,90,.4,3),deskM,[0,-1.5,0],mo);const uv=top.geometry.attributes.uv,po=top.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,po.getX(i)/70,po.getZ(i)/70);
 mesh(rbox(62,37,2.2,.6,4),mat('#1a1c20',{roughness:.4,metalness:.4}),[0,30,-12],mo);mesh(rbox(26,.8,17,.3,3),alu,[0,.4,-12],mo);mesh(rbox(5,16,2,.4,3),alu,[0,8,-14],mo);
 M.c=document.createElement('canvas');M.c.width=1920;M.c.height=1120;M.t=new THREE.CanvasTexture(M.c);M.t.colorSpace=THREE.SRGBColorSpace;M.t.anisotropy=8;M.t.generateMipmaps=true;mesh(new THREE.PlaneGeometry(60,35),new THREE.MeshBasicMaterial({map:M.t,color:new THREE.Color(1.15,1.15,1.15)}),[0,30,-10.88],mo,{cast:false,recv:false});
 const kb=mat('#e9e7e2',{roughness:.6});mesh(rbox(40,1.2,13,.4,3),mat('#c9c6bf',{roughness:.5}),[0,.7,12],mo);for(let r=0;r<5;r++)for(let k=0;k<17;k++)mesh(rbox(2,.8,2,.18,2),kb,[-18.4+k*2.3,1.55,7.4+r*2.3],mo);mesh(rbox(6,3,10,1.4,6),kb,[30,1.5,12],mo);
 plant(mo,[-44,0,-20],1.5);lampG(mo,[46,0,-24]);shelf(mo,[10,64,-60]);mesh(new THREE.BoxGeometry(300,200,2),mat('#c4d3d8',{roughness:.95}),[0,60,-68],mo)}
let mk=null;function pantallaM(clave,dibuja){if(clave===mk)return;mk=clave;const g=M.c.getContext('2d');g.save();g.clearRect(0,0,1920,1120);dibuja(g,1920,1120);g.restore();M.t.needsUpdate=true}
const CW={azul:['#dcebff','#1a6fe0','#14202b'],rojo:['#ffe3e0','#e5352b','#d3261d'],verde:['#dcf7e8','#12a15f','#0b8a4f']};
// ventana de ajustes: titulo = texto o [l1,l2]; filas = [{t:'texto'|['a','b'], v:'valor', c:'azul|rojo|verde', grande:true, radio:true|false}]
function ventana(app,titulo,filas){pantallaM(JSON.stringify([app,titulo,filas]),(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#1b6ca8');gr.addColorStop(1,'#1aa6a0');g.fillStyle=gr;g.fillRect(0,0,w,h);const X=610,Y=40,WW=700;g.fillStyle='#f3f5f8';g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=50;g.beginPath();g.roundRect(X,Y,WW,1040,22);g.fill();g.shadowBlur=0;g.textAlign='left';g.fillStyle='#5b6670';g.font='500 30px Inter';g.fillText(app,X+40,Y+56);const ti=[].concat(titulo);g.fillStyle='#14202b';let s=ti.length>1?50:62;do{g.font='700 '+s+'px Inter';s-=2}while(Math.max(...ti.map(q=>g.measureText(q).width))>620);ti.forEach((q,i)=>g.fillText(q,X+40,Y+(ti.length>1?122+i*60:140)));
 let y=Y+(ti.length>1?215:190);for(const f of filas){const t=[].concat(f.t),n=t.length+(f.v?1:0),hh=n===1?132:n===2?(f.grande?200:156):206;const q=CW[f.c];g.fillStyle=q?q[0]:'#fff';g.strokeStyle=q?q[1]:'#dde3e9';g.lineWidth=q?7:2;g.beginPath();g.roundRect(X+40,y,WW-80,hh,16);g.fill();g.stroke();const fit=(txt,peso,z)=>{do{g.font=peso+' '+z+'px Inter';z-=2}while(g.measureText(txt).width>(f.radio!==undefined?430:545)&&z>20)};const lh=f.grande?66:54;t.concat(f.v?[f.v]:[]).forEach((txt,i)=>{const val=f.v&&i===n-1;fit(txt,val?(f.grande?800:500):600,val?(f.grande?58:38):44);g.fillStyle=val?(f.grande&&q?q[2]:'#5b6670'):'#14202b';g.fillText(txt,X+72,y+hh/2+(i-(n-1)/2)*lh+15)});if(f.radio!==undefined){g.strokeStyle=f.radio?(q||CW.azul)[1]:'#9aa7b2';g.lineWidth=6;g.beginPath();g.arc(X+WW-100,y+hh/2,24,0,7);g.stroke();if(f.radio){g.fillStyle=(q||CW.azul)[1];g.beginPath();g.arc(X+WW-100,y+hh/2,13,0,7);g.fill()}}y+=hh+22}})}

return {g:mo,pantalla:pantallaM,ventana}});
const router=perezoso(()=>{
// ---------- ESCENA router
const ro=new THREE.Group();raiz(ro);const Q={};
{const top=mesh(rbox(150,3,90,.4,3),deskM,[0,-1.5,0],ro);const uv=top.geometry.attributes.uv,po=top.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,po.getX(i)/70,po.getZ(i)/70);
 const w=mat('#eef1f3',{roughness:.38,clearcoat:.35,clearcoatRoughness:.3});mesh(rbox(26,5.2,13.4,.9,6),w,[0,3.2,-8.9],ro);
 const rr=(s,x,y,a,b,r)=>{s.moveTo(x-a+r,y-b);s.lineTo(x+a-r,y-b);s.absarc(x+a-r,y-b+r,r,-Math.PI/2,0);s.lineTo(x+a,y+b-r);s.absarc(x+a-r,y+b-r,r,0,Math.PI/2);s.lineTo(x-a+r,y+b);s.absarc(x-a+r,y+b-r,r,Math.PI/2,Math.PI);s.lineTo(x-a,y-b+r);s.absarc(x-a+r,y-b+r,r,Math.PI,Math.PI*1.5);return s};
 const sh1=rr(new THREE.Shape(),0,3.2,12.92,2.52,.85);sh1.holes.push(rr(new THREE.Path(),0,3.1,11.7,1.65,.3));const e1=new THREE.ExtrudeGeometry(sh1,{depth:3,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:16});mesh(e1,w,[0,0,-3],ro);
 const sh2=rr(new THREE.Shape(),0,3.1,11.75,1.7,.2);for(let i=0;i<4;i++){const x=-5.4+i*2.7,y=2.9;sh2.holes.push(new THREE.Path([[x-.7,y-.5],[x-.7,y+.5],[x+.7,y+.5],[x+.7,y-.5]].map(a=>new THREE.Vector2(...a))))}mesh(new THREE.ExtrudeGeometry(sh2,{depth:.2,bevelEnabled:false}),mat('#2b3138',{roughness:.55}),[0,0,-.2],ro);for(const x of[-9,9])for(const z of[-12,-3])mesh(cyl(.7,.7,.7),rub,[x,.35,z],ro);
 for(let i=0;i<12;i++)mesh(rbox(.35,.06,8,.02,1),mat('#9aa3aa'),[-8+i*1.45,5.82,-7.6],ro);for(const x of[-11.4,11.4]){mesh(cyl(.5,.5,1.6),rub,[x,3.8,-.1],ro);const a=mesh(rbox(1.3,15,.6,.28,4),w,[x,12.2,-.3],ro);a.rotation.z=-x*.008}
 Q.l=[];for(let i=0;i<4;i++){const x=-5.4+i*2.7;const j=jack(1.36,.95,mat(i===0?'#e0453a':'#f2b91d',{roughness:.45}));j.rotation.y=-Math.PI/2;j.position.set(x,2.9,.12);ro.add(j);const l=led(i===0?'#ffb02e':'#3dff8b');Q.l.push(l);mesh(rbox(.3,.16,.06,.02,2),l,[x-.42,4.15,.06],ro,{cast:false})}
 mesh(cyl(.5,.5,.5),blk,[7.6,2.9,.1],ro).rotation.x=Math.PI/2;Q.p=plug();Q.p.rotation.y=-Math.PI/2;ro.add(Q.p);Q.c=cable(jackNew,ro);plant(ro,[-34,0,-22],1.4);shelf(ro,[0,14,-58]);lampG(ro,[34,0,-26]);mesh(new THREE.BoxGeometry(300,200,2),mat('#c4d3d8',{roughness:.95}),[0,60,-66],ro)}
function router(px,pz){Q.p.position.set(px,2.9,.12+pz);const z=pz+2.4;Q.c([V(px,2.9,z),V(px,2.88,z+1.2),V(px+.3,1.4,z+3.6),V(px+1.4,.29,z+6.5),V(px+6,.29,z+12),V(px+14,.29,z+22)])}

return {g:ro,enchufar:router}});
const BM={gold,cop,chrome,alu,blk,dark,jack};const placa=perezoso(()=>crearPlaca(raiz,BM)),capas=perezoso(()=>crearCapas(raiz,BM)),pistas=perezoso(()=>crearPistas(raiz,BM));
const lab=(p,t,b,o={})=>({p,t,n:t,b,...o});
const BG={sala:['#9db7c0','#c9d4d2','#6f5a48',2.6,1.5],estudio:['#0a1c26','#17485a','#071218',2.9,1.0],suelo:['#8fb0b6','#b9ced1','#5d4330',2.5,1.5]};
// ---------- acumulación
const HF={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};const rt=new THREE.WebGLRenderTarget(W,H,HF),acc=new THREE.WebGLRenderTarget(W,H,{...HF,depthBuffer:false});const qw=W/4|0,qh=H/4|0;const b1=new THREE.WebGLRenderTarget(qw,qh,{...HF,depthBuffer:false}),b2=b1.clone();
const fs=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),fsS=new THREE.Scene(),fsC=new THREE.Camera();fs.frustumCulled=false;fsS.add(fs);const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const sm=(f,u,o={})=>new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false,...o});
const mAdd=sm('uniform sampler2D t;uniform float k;void main(){gl_FragColor=vec4(min(texture2D(t,v).rgb,vec3(14.))*k,1.);}',{t:{value:rt.texture},k:{value:1}},{blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor});
const mBr=sm('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++)c+=texture2D(t,v+(vec2(float(i),float(j))-1.5)*d).rgb;c/=16.;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.1,2.6,l),1.);}',{t:{value:acc.texture},d:{value:new THREE.Vector2(1/W,1/H)}});
const mBl=sm('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);float s=0.;for(int i=-14;i<=14;i++){float w=exp(-float(i*i)/70.);c+=texture2D(t,v+d*float(i)).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}',{t:{value:null},d:{value:new THREE.Vector2()}});
const mF=sm(`uniform sampler2D t,b;uniform float ex,vg,sd;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+sd)*43758.5);}
void main(){vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*.34;vec2 q=v-.5;c*=ex*(1.-vg*dot(q,q)*1.5);c=aces(c*.82);c=mix(vec3(dot(c,vec3(.21,.72,.07))),c,1.1);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy)-.5)*.016;gl_FragColor=vec4(c,1.);}`,{t:{value:acc.texture},b:{value:b1.texture},ex:{value:1},vg:{value:.6},sd:{value:0}});
const pass=(m,tg,clear)=>{fs.material=m;R.setRenderTarget(tg);R.autoClear=clear;R.render(fsS,fsC);R.autoClear=true};
const cam=new THREE.PerspectiveCamera(30,W/H,.3,600);const vd=(n,b)=>{let f=1,r=0;while(n>0){f/=b;r+=f*(n%b);n=Math.floor(n/b)}return r};
function lens(q,dx,dy,jx,jy){cam.position.copy(q.p);cam.up.set(0,1,0);cam.lookAt(q.l);cam.updateMatrixWorld();const r=V().setFromMatrixColumn(cam.matrixWorld,0),u=V().setFromMatrixColumn(cam.matrixWorld,1);cam.position.addScaledVector(r,dx).addScaledVector(u,dy);cam.updateMatrixWorld();const n=.3,h=Math.tan(q.fov*Math.PI/360)*n,w=h*W/H;const ox=-dx*n/q.focus+jx*2*w/W,oy=-dy*n/q.focus+jy*2*h/H;cam.projectionMatrix.makePerspective(-w+ox,w+ox,h+oy,-h+oy,n,600,cam.coordinateSystem);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.matrixWorldInverse.copy(cam.matrixWorld).invert()}
cam.updateProjectionMatrix=()=>{};
const out=document.createElement('canvas');out.width=W;out.height=H;const g2=out.getContext('2d');document.querySelector('#lienzo').appendChild(out);

const A=Object.assign;
function resolucion(w){const h=Math.round(ANCHO?w*9/16:w*16/9);if(w===W&&h===H)return;W=w;H=h;R.setSize(W,H,false);rt.setSize(W,H);acc.setSize(W,H);const a=W/4|0,b=H/4|0;b1.setSize(a,b);b2.setSize(a,b);mBr.uniforms.d.value.set(1/W,1/H);out.width=W;out.height=H}
let limpio=false;const sinTexto=v=>limpio=v;
function pintar(t,N,shut){const s=SH.find(s=>t<s.hasta)||SH[SH.length-1];const fo=typeof s.fondo==='object'?s.fondo:{...{}};const b=Array.isArray(s.fondo)?s.fondo:BG[s.fondo]||(s.fondo&&s.fondo.cielo?[fo.cielo,fo.horizonte,fo.suelo,fo.luz??2.7,fo.relleno??1.3]:BG.sala);const est=s.fondo==='estudio'||!!fo.estudio;
 for(const g of raices)g.visible=g===s.set;bg.material.uniforms.a.value.set(b[0]);bg.material.uniforms.b.value.set(b[1]);bg.material.uniforms.c.value.set(b[2]);S.environmentIntensity=est?.75:.62;R.setRenderTarget(acc);R.setClearColor(0,1);R.clear();let pq=-1,q;const qa=W/4|0,qb=H/4|0;
 const nt=N>12?6:N;for(let i=0;i<N;i++){const pi=Math.floor(i*nt/N);if(pi!==pq){pq=pi;q=plano(s,Math.max(s.desde,Math.min(s.hasta-1e-4,t+(N>1?((pi+.5)/nt-.5)*shut:0))))}bg.position.copy(q.p);
  const a=vd(i+1,2)*6.2832,r=Math.sqrt((i+.5)/N)*q.ap*(N>1?1:0),d=q.focus,e=Math.max(6,d*1.15);const kd=V(-.55,1,.62).normalize();kd.x+=(vd(i+1,3)-.5)*.16;kd.z+=(vd(i+1,5)-.5)*.16;const az=vd(i+1,3)*6.2832,ze=Math.acos(Math.sqrt(1-vd(i+1,2)*.92));const dd=V(Math.sin(ze)*Math.cos(az),Math.cos(ze),Math.sin(ze)*Math.sin(az));
  for(const[l,v]of[[key,kd],[dome,dd]]){l.target.position.copy(q.l);l.position.copy(q.l).addScaledVector(v,160);const c=l.shadow.camera,z=e*1.1;if(c.right!==z){c.left=c.bottom=-z;c.right=c.top=z;c.near=20;c.far=330;c.updateProjectionMatrix()}l.target.updateMatrixWorld();l.updateMatrixWorld()}
  key.intensity=b[3];dome.intensity=b[4];lens(q,Math.cos(a)*r,Math.sin(a)*r,vd(i+1,2)-.5,vd(i+1,3)-.5);R.setRenderTarget(rt);R.render(S,cam);mAdd.uniforms.k.value=1/N;pass(mAdd,acc,false)}
 pass(mBr,b1,true);mBl.uniforms.t.value=b1.texture;mBl.uniforms.d.value.set(1/qa,0);pass(mBl,b2,true);mBl.uniforms.t.value=b2.texture;mBl.uniforms.d.value.set(0,1/qb);pass(mBl,b1,true);
 mF.uniforms.ex.value=est?1.12:.8;mF.uniforms.vg.value=est?.9:.55;mF.uniforms.sd.value=(t*37)%10;pass(mF,null,true);g2.drawImage(canvas,0,0);
 if(limpio)return;q=plano(s,t);lens(q,0,0,0,0);overlay(g2,W,H,t,q.L,p=>{const v=p.clone().project(cam);return[(v.x*.5+.5)*W,(-v.y*.5+.5)*H]},T)}
const num=(x,n)=>{if(!Number.isFinite(x))throw Error(`${n} no es un número válido (${x})`);return x};
function plano(s,t){const q=s.f(t);if(!q||!q.p||!q.l)throw Error('el plano debe devolver {p, l, fov, focus, ap, L}');const p=q.p.clone(),l=q.l.clone();['x','y','z'].forEach(k=>{num(p[k],'cámara p.'+k);num(l[k],'objetivo l.'+k)});if(p.distanceTo(l)<1e-3)throw Error('p y l son el mismo punto');return{p,l,fov:num(q.fov??33,'fov'),focus:num(Math.max(.3,q.focus??p.distanceTo(l)),'focus'),ap:num(q.ap??.1,'ap'),L:q.L||[]}}
const norm=s=>s.toLowerCase().replace(/[.,:;?¿!¡"«»()…]/g,'');
function api(){const at=(k,w,n=0)=>{const f=T.f[k];if(!f)throw Error(`at(${k}): no existe la frase ${k}; hay ${T.f.length}`);const q=f.words.filter(x=>norm(x.w)===norm(String(w)));if(!q[n])throw Error(`at(${k}, "${w}", ${n}): esa palabra no está en la frase ${k}: "${f.words.map(x=>x.w).join(' ')}"`);return q[n].a};const K=k=>{if(!T.f[k])throw Error(`K(${k}): no existe esa frase`);return T.f[k].a};const E=k=>{if(!T.f[k])throw Error(`E(${k}): no existe esa frase`);return T.f[k].b};
 const A={THREE,cl,ss,eo,back,mix,rnd,V,mat,mesh,rbox,cyl,tex,wood,Tube,at,K,E,DUR:T.dur,FORMATO:ANCHO?'largo':'short',PALABRAS:T.f.map(f=>f.words),FRASES:T.f.map(f=>f.words.map(w=>w.w).join(' ')),set:()=>raiz(new THREE.Group()),
 lab,ficha:(t,b,c,a,y=.40)=>lab(V(0,0,0),t,b,{c,a,fix:1,dy:y,big:1}),entre:(a,b,t)=>eo(a,a+.22,t)*(1-eo(b-.12,b,t)),C:{verde:'#2ee88a',rojo:'#ff5a4f',ambar:'#ffc53d',azul:'#4b8dff',blanco:'#ffffff'},
 M:{oro:gold,cobre:cop,cromo:chrome,aluminio:alu,negro:blk,oscuro:dark,goma:rub},luzLed:(c,i=4)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}),
 mesaMadera:(g,w=150,d=90)=>{const m=mesh(rbox(w,3,d,.4,3),deskM,[0,-1.5,0],g);const uv=m.geometry.attributes.uv,po=m.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,po.getX(i)/70,po.getZ(i)/70);wa.wrapS=wa.wrapT=wb.wrapS=wb.wrapT=1000;return m},
 pared:(g,z=-66,c='#c4d3d8')=>mesh(new THREE.BoxGeometry(300,200,2),mat(c,{roughness:.95}),[0,60,z],g),planta:plant,estante:shelf,lampara:lampG,rj45:plug,puerto:jack,
 placa:()=>{const p=placa();p.extra.clear();return p},capas,pistas,mesa,cableAbierto,conectorMal,suelo,monitor,router};A.montar=p=>montar(A,p);return A}
async function cargar(codigo,tiempos,formato){T=tiempos;ANCHO=formato==='largo';cam.aspect=ANCHO?16/9:9/16;reiniciar();for(let i=raices.length-1;i>=0;i--)if(!raices[i].userData.base){S.remove(raices[i]);raices[i].traverse(o=>o.geometry&&o.geometry.dispose());raices.splice(i,1)}
 const u=URL.createObjectURL(new Blob([codigo],{type:'text/javascript'}));let mod;try{mod=await import(u)}finally{URL.revokeObjectURL(u)}if(typeof mod.default!=='function')throw Error('escena.js debe tener: export default function(E){...}');
 const r=mod.default(api());if(!r||!Array.isArray(r.planos)||!r.planos.length)throw Error('escena.js debe devolver {planos:[...], sfx:[...]}');let a=0;r.planos.forEach((s,i)=>{if(typeof s.f!=='function')throw Error(`planos[${i}] no tiene f(t)`);if(!s.set||!s.set.isObject3D)throw Error(`planos[${i}].set debe ser un grupo creado con E.set() o un decorado (.g)`);if(i===r.planos.length-1)s.hasta=1e9;if(!(s.hasta>a))throw Error(`planos[${i}].hasta (${s.hasta}) debe ser mayor que el anterior (${a})`);s.desde=a;a=s.hasta});SH=r.planos;SFX=(r.sfx||[]).filter(x=>Number.isFinite(x.t)&&x.tipo).map(x=>({t:x.t,tipo:String(x.tipo),vol:Number.isFinite(x.vol)?x.vol:1}));return{sfx:SFX,cortes:SH.slice(0,-1).map(s=>s.hasta)}}
export {cargar,sinTexto,pintar,resolucion,out,R};
export const info=()=>({dur:T.dur});
