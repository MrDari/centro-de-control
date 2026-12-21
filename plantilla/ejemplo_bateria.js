// SEGUNDO EJEMPLO: «¿Dejas el móvil cargando toda la noche?». Aquí TODAS las maquetas son propias del tema.
// Muestra cómo modelar un objeto con piezas, abrirlo, entrar en macro y dibujar su pantalla.
export default function(E){const{THREE,V,mat,mesh,rbox,cyl,ss,eo,back,mix,at,K,ficha,lab,entre,C,DUR,M}=E;const R=E.rnd(7);
// --- móvil: mira hacia +z, 7,2 x 15 x 0,8 cm. Devuelve sus piezas para poder abrirlo
const aluminio=mat('#6d7683',{metalness:.85,roughness:.32}),vidrio=mat('#0a0c10',{roughness:.08,clearcoat:1}),trasera=mat('#35507a',{roughness:.28,clearcoat:.8});
function movil(par){const g=new THREE.Group();par.add(g);
 mesh(rbox(7.2,15,.72,.34,6),aluminio,[0,0,0],g);const cara=mesh(rbox(6.98,14.78,.12,.05),vidrio,[0,0,.35],g);void cara;
 const cv=document.createElement('canvas');cv.width=560;cv.height=1184;const c2=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const pm=new THREE.MeshBasicMaterial({map:tx});const pan=mesh(new THREE.PlaneGeometry(6.6,13.95),pm,[0,0,.415],g,{cast:false,recv:false});let clave;
 for(const[y,h]of[[3.2,1.6],[1.1,1.0]])mesh(rbox(.1,h,.26,.05),aluminio,[3.63,y,0],g);
 const tapa=new THREE.Group();g.add(tapa);mesh(rbox(6.98,14.78,.14,.06),trasera,[0,0,-.36],tapa);mesh(rbox(3.1,3.1,.26,.12),mat('#2a4064',{roughness:.3,clearcoat:.8}),[1.7,5.5,-.5],tapa);
 for(const[x,y]of[[2.4,6.2],[2.4,4.8],[1,6.2]]){const a=mesh(cyl(.58,.58,.2),aluminio,[x,y,-.66],tapa);a.rotation.x=Math.PI/2;const b=mesh(cyl(.43,.43,.22),vidrio,[x,y,-.67],tapa);b.rotation.x=Math.PI/2}
 const fl=mesh(cyl(.2,.2,.2),mat('#fff3d6',{emissive:'#fff0c8',emissiveIntensity:.5}),[1,4.8,-.64],tapa);fl.rotation.x=Math.PI/2;
 return{g,tapa,pan,pantalla(k,f){if(k===clave)return;clave=k;c2.save();f(c2,560,1184);c2.restore();tx.needsUpdate=true}}}
const rr=(g,x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill()};
const txt=(g,s,x,y,t,c='#fff',al='center',fu='700')=>{g.fillStyle=c;g.textAlign=al;g.font=`${fu} ${t}px Poppins`;g.fillText(s,x,y)};
// pantalla de carga: pila grande con porcentaje
const carga=(m,v,col,hora)=>m.pantalla(`c${v}${col}${hora}`,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#131b31');q.addColorStop(1,'#1d2f52');g.fillStyle=q;g.fillRect(0,0,w,h);if(hora)txt(g,hora,w/2,210,118);
 rr(g,w/2-58,330,116,40,12,'#9fb0cc');rr(g,w/2-125,362,250,470,44,'#9fb0cc');rr(g,w/2-111,376,222,442,34,'#16213a');const a=418*v/100;rr(g,w/2-99,806-a,198,a,24,col);txt(g,v+' %',w/2,960,92)});
// --- 1. mesilla de noche
const noche=E.set();E.mesaMadera(noche);E.pared(noche,-24,'#34405c');E.lampara(noche,[-13,0,-13]);
const m1=movil(noche);m1.g.rotation.x=-Math.PI/2+.0;m1.g.position.set(0,.45,0);
const cab=new E.Tube(mat('#eceff3',{roughness:.45}),60,12,noche);cab.set(u=>V(Math.sin(u*3.2)*2.4*u,.28+.02*Math.sin(u*9),8.6+u*17),()=>.17);
mesh(rbox(1.15,.5,1.5,.16),mat('#eceff3',{roughness:.4}),[0,.42,8.45],noche);
const vaso=mesh(cyl(2.3,2,6.5),mat('#cfe4ff',{transparent:true,opacity:.22,depthWrite:false,roughness:.05}),[10,3.25,-7],noche);void vaso;mesh(cyl(2.1,1.9,4),mat('#a9d2ff',{transparent:true,opacity:.3,depthWrite:false,roughness:.05}),[10,2.1,-7],noche,{cast:false});
// --- 2. móvil abierto por detrás
const abre=E.set();const m2=movil(abre);m2.pan.visible=true;carga(m2,100,'#2ee88a');
const placa=mesh(rbox(6.3,4.2,.1,.04),mat('#14523f',{roughness:.5}),[0,4.8,-.30],m2.g);void placa;for(let i=0;i<16;i++)mesh(rbox(.35+R()*.9,.3+R()*.7,.12,.03),R()>.6?M.cromo:M.oscuro,[-2.5+(i%4)*1.65,3.5+(i/4|0)*.85,-.38],m2.g);
const bat=new THREE.Group();m2.g.add(bat);const bolsa=mat('#c9ced6',{metalness:.55,roughness:.38});mesh(rbox(5.6,8.6,.34,.12),bolsa,[0,-2,-.28],bat);mesh(rbox(5.7,.7,.12,.04),mat('#2b2f36'),[0,2.5,-.3],bat);mesh(rbox(1,1.3,.06,.02),M.cobre,[0,3.1,-.34],bat);
{const et=mesh(new THREE.PlaneGeometry(4.6,7),new THREE.MeshPhysicalMaterial({roughness:.5,map:E.tex(460,700,(g,w,h)=>{g.fillStyle='#22262d';g.fillRect(0,0,w,h);txt(g,'BATERÍA',w/2,150,68);txt(g,'Ion de litio',w/2,225,44,'#b9c3d1','center','500');g.strokeStyle='#ffc53d';g.lineWidth=10;g.strokeRect(w/2-75,320,150,250);g.fillStyle='#ffc53d';g.fillRect(w/2-30,296,60,24);g.beginPath();g.moveTo(w/2+18,350);g.lineTo(w/2-42,455);g.lineTo(w/2-4,455);g.lineTo(w/2-18,540);g.lineTo(w/2+42,432);g.lineTo(w/2+4,432);g.fill()})}),[0,-2.2,-.465],bat,{cast:false});et.rotation.y=Math.PI}
m2.g.rotation.y=Math.PI;
// --- 3. las dos capas y los iones
const capas=E.set();const oxido=mat('#3f6fd0',{roughness:.35,clearcoat:.5}),grafito=mat('#3a3d44',{roughness:.4,metalness:.3}),litio=mat('#ffd25a',{roughness:.25,clearcoat:1,emissive:'#ff9d1e',emissiveIntensity:.35});
const NL=7,hY=i=>-3+i;for(let i=0;i<NL;i++){for(const[s,m]of[[-1,oxido],[1,grafito]])mesh(rbox(2.5,.26,5,.1),m,[s*3.35,hY(i),0],capas)}
mesh(rbox(.28,7.6,5.4,.1),mat('#8fb4ff',{metalness:.7,roughness:.3}),[-4.75,0,0],capas);mesh(rbox(.28,7.6,5.4,.1),M.cobre,[4.75,0,0],capas);
mesh(rbox(.1,7.4,5,.04),mat('#ffffff',{transparent:true,opacity:.2,depthWrite:false,roughness:.6}),[0,0,0],capas,{cast:false});
const iones=[];for(let i=0;i<54;i++){const b=mesh(new THREE.SphereGeometry(.23,24,16),litio,[0,0,0],capas);const l=i%6,c=i/6|0;iones.push({b,y:hY(l)+.5,z:-1.9+(c%3)*1.75+(R()-.5)*.25,d:(c/3|0)*.78,f:R()})}
// n: 0 todos a la izquierda, 1 todos a la derecha
const ponIones=(n,t)=>iones.forEach((o,i)=>{const k=ss(o.f*.55,o.f*.55+.45,n),x=mix(-4.15+o.d,2.55+o.d,k);const q=Math.sin(k*Math.PI);o.b.position.set(x,o.y+q*.35*Math.sin(i*2.1+t*3),o.z+.05*Math.sin(t*9+i)*(n>.98?1:0))});
// --- 4. móvil de pie sobre la mesa, con funda
const pie=E.set();E.mesaMadera(pie);E.pared(pie);E.planta(pie,[-11,0,-12],1);const m4=movil(pie);m4.g.position.set(0,8.3,0);m4.g.rotation.x=-.12;
mesh(rbox(6,.9,5,.3),M.oscuro,[0,.45,-.6],pie);mesh(rbox(5,6,.5,.2),M.oscuro,[0,3.2,-2],pie).rotation.x=-.25;mesh(rbox(5,.9,.4,.15),M.oscuro,[0,1.15,1.2],pie);
const funda=new THREE.Group();m4.g.add(funda);const sil=mat('#d9483b',{roughness:.75});mesh(rbox(7.75,15.5,.3,.14),sil,[0,0,-.62],funda);for(const s of[-1,1]){mesh(rbox(.34,15.5,1.1,.15),sil,[s*3.78,0,-.12],funda);mesh(rbox(7.75,.34,1.1,.15),sil,[0,s*7.62,-.12],funda)}
const ajustes=(on,puls)=>m4.pantalla('a'+on+puls,(g,w,h)=>{g.fillStyle='#eef1f6';g.fillRect(0,0,w,h);txt(g,'Batería',44,170,66,'#111827','left');rr(g,36,220,w-72,190,34,'#fff');txt(g,'80 %',70,338,72,'#12a35d','left');rr(g,290,292,180,44,22,'#d5dbe5');rr(g,290,292,144,44,22,'#2ec27e');
 ['Ahorro de batería','Uso por aplicación'].forEach((s,i)=>{rr(g,36,690+i*150,w-72,126,30,'#fff');txt(g,s,70,766+i*150,34,'#374151','left','500')});
 rr(g,36,440,w-72,220,34,puls?'#e3f7ec':'#fff');txt(g,'Límite de carga',70,528,40,'#111827','left');txt(g,'Parar al 80 %',70,594,34,'#6b7280','left','500');rr(g,390,515,104,60,30,on?'#2ec27e':'#b8c0cc');g.beginPath();g.arc(on?464:420,545,24,0,7);g.fillStyle='#fff';g.fill()});
const NO={cielo:'#1d2947',horizonte:'#33456e',suelo:'#2a2230',luz:1.1,relleno:.5};
const tBat=at(1,'batería'),tV=at(2,'viajan'),t100=at(3,'100%'),tAp=at(3,'aprietan'),tTe=at(3,'tensión'),tCa=at(4,'calor'),tDe=at(4,'desgasta'),t80=at(5,'80%'),tFu=at(5,'quita'),tMe=at(6,'menú'),tHoy=at(7,'hoy');
const planos=[
{hasta:K(1)-.12,set:noche,fondo:NO,f(t){const v=Math.min(100,96+Math.floor(4*ss(.1,1.3,t)));carga(m1,v,'#2ee88a','3:00');const k=ss(-.5,2.4,t);return{p:V(7,13,17).lerp(V(2.5,19,12),k),l:V(0,.5,2.2).lerp(V(0,.5,.6),k),fov:34,ap:.14}}},
{hasta:K(2)-.12,set:abre,fondo:'estudio',f(t){const a=K(1)-.1,k=ss(a,a+.95,t);m2.tapa.position.set(-6*k,1.2*k,-5.5*k);m2.tapa.rotation.y=-.5*k;m2.tapa.visible=k<.97;bat.position.z=-1.5*ss(tBat,tBat+.8,t);m2.g.rotation.y=Math.PI+mix(.5,-.28,ss(a,K(2),t));return{p:V(2,2,31).lerp(V(0,0,27),k),l:V(0,0,0),fov:33,ap:.1,L:[ficha('DENTRO','Batería',C.ambar,eo(tBat+.1,tBat+.35,t))]}}},
{hasta:K(3)-.12,set:capas,fondo:'estudio',f(t){const a=K(2)-.1;ponIones(.5*ss(tV-.1,K(3)+.3,t),t);const d=at(2,'dos');const k=ss(a,K(3),t);return{p:V(10,5,24).lerp(V(-2,3.2,24),k),l:V(0,-.3,0),fov:33,ap:.09,L:[lab(V(-3.35,-3.6,2.5),'CAPA 1',null,{c:C.azul,a:entre(d,tV-.1,t),dy:.06}),lab(V(3.35,-3.6,2.5),'CAPA 2',null,{c:'#ff9a5a',a:entre(d+.2,tV-.1,t),dy:.06}),ficha('LO QUE VIAJA','Iones de litio',C.ambar,eo(tV,tV+.25,t))]}}},
{hasta:tTe-.9,set:capas,fondo:'estudio',f(t){const a=K(3);ponIones(mix(.5,1,ss(a,tAp+.5,t)),t);const k=ss(t100+.3,tAp+1.2,t);return{p:V(-2,3.2,24).lerp(V(7,2.4,13.5),k),l:V(0,-.3,0).lerp(V(3,0,0),k),fov:33,ap:.08,L:[ficha('CARGA',Math.round(mix(50,100,ss(a,t100+.3,t)))+' %',t>t100+.2?C.rojo:C.verde,entre(a,tAp-.1,t)),ficha('UN SOLO LADO','Apretados',C.rojo,eo(tAp,tAp+.25,t))]}}},
{hasta:K(4)-.12,set:abre,fondo:'estudio',f(t){const a=tTe-.9;m2.tapa.visible=false;bat.position.z=-1.5;m2.g.rotation.y=Math.PI+mix(.45,.2,ss(a,K(4),t));const q=ss(a+.2,tTe+.3,t);bat.scale.set(1,1,1);bolsa.emissive.set('#ff3a20');bolsa.emissiveIntensity=.35*q*(1+.25*Math.sin(t*14));return{p:V(5,1,23).lerp(V(2,-1,19),q),l:V(0,-1.4,0),fov:32,ap:.1,L:[ficha('BATERÍA','Más tensión',C.rojo,eo(tTe-.1,tTe+.15,t))]}}},
{hasta:K(5)-.12,set:pie,fondo:'sala',f(t){const a=K(4)-.1;funda.position.set(0,0,0);funda.visible=true;carga(m4,100,'#ff5a4f');const k=ss(a,K(5),t);m4.g.rotation.y=mix(-.75,-.35,k);sil.emissive.set('#ff3010');sil.emissiveIntensity=.5*ss(tCa-.3,tCa+.5,t);return{p:V(5,13,34).lerp(V(2,11,27),k),l:V(0,8,0),fov:33,ap:.14,L:[ficha('CON LA FUNDA','Calor',C.rojo,entre(tCa,tDe-.05,t)),ficha('BATERÍA','Se desgasta antes',C.rojo,eo(tDe,tDe+.2,t))]}}},
{hasta:tFu-.15,set:pie,fondo:'sala',f(t){const a=K(5)-.1;funda.visible=true;funda.position.set(0,0,0);sil.emissiveIntensity=0;const v=Math.round(mix(100,80,ss(t80-.6,t80+.15,t)));carga(m4,v,v<=80?'#2ee88a':'#ffc53d');const k=ss(a,tFu,t);m4.g.rotation.y=mix(.35,.05,k);return{p:V(-4,11,31).lerp(V(0,9.5,25.5),k),l:V(0,8,0),fov:33,ap:.13,L:[ficha('LÍMITE','80 %',C.verde,eo(t80,t80+.2,t))]}}},
{hasta:K(6)-.12,set:pie,fondo:'sala',f(t){const q=ss(tFu,tFu+1.1,t);carga(m4,80,'#2ee88a');funda.visible=q<.98;funda.position.set(-9*q,5*q,-7*q);m4.g.rotation.y=mix(.05,-.5,ss(tFu-.2,K(6),t));return{p:V(3,11,32).lerp(V(5,10,28),ss(tFu,K(6),t)),l:V(0,8,0),fov:34,ap:.14,L:[ficha('SI SE CALIENTA','Sin funda',C.verde,eo(tFu+.2,tFu+.45,t))]}}},
{hasta:K(7)-.1,set:pie,fondo:'sala',f(t){funda.visible=false;const on=t>tMe-.1;ajustes(on?1:0,t>tMe-.35?1:0);const k=ss(K(6)-.2,tMe,t);m4.g.rotation.y=mix(-.3,0,k);return{p:V(3,11,27).lerp(V(0,9.6,19.5),k),l:V(0,8,0).lerp(V(0,8.2,0),k),fov:33,ap:.08,L:[ficha('AJUSTES','Batería',C.ambar,eo(tMe,tMe+.2,t))]}}},
{hasta:DUR,set:pie,fondo:'sala',f(t){funda.visible=false;carga(m4,80,'#2ee88a');const k=ss(K(7)-.1,DUR,t);m4.g.rotation.y=mix(.5,-.2,k);return{p:V(-5,12,33).lerp(V(0,10.5,27),k),l:V(0,8,0),fov:33,ap:.13,L:[ficha('TU BATERÍA','Más años',C.verde,eo(at(7,'más'),at(7,'más')+.2,t))]}}}];
const sfx=[{t:.15,tipo:'nota'},{t:tBat,tipo:'golpe',vol:.6},{t:at(2,'dos'),tipo:'clic'},{t:tV,tipo:'sube'},{t:t100,tipo:'aviso'},{t:tAp,tipo:'golpe'},{t:tTe,tipo:'error'},{t:tCa,tipo:'aviso'},{t:tDe,tipo:'baja'},{t:t80,tipo:'acierto'},{t:tFu+.1,tipo:'rasgar',vol:.5},{t:tMe-.1,tipo:'clic'},{t:tHoy,tipo:'clic'},{t:at(7,'más'),tipo:'acierto'}];
return{planos,sfx}}
