// Piezas con más detalle: PC montado, ventiladores, disipadores, disco duro, ratón, mando y objetos del día a día.
// Sustituyen a las versiones sencillas con el mismo nombre y añaden piezas nuevas a la biblioteca.
export function detalle(K,FO){
const{E,THREE,V,mat,mesh,rbox,cyl,ss,eo,back,mix,cl,C,M,AZ,PI,SIN,luz,brillo,suelo,grupo,ins,pon3,plano,D}=K;
const R={},S=Math.sin,Q=Math.cos,T2=PI*2,CO='#ff7a59',AM='#ffc53d',VE='#2ee88a',MO='#c58bff';
const me=c=>typeof c==='string'?mat(c,{roughness:.4,clearcoat:.3}):c;
const box=(g,w,h,d,p,c,r=.15,o)=>mesh(rbox(w,h,d,Math.min(r,w/2.01,h/2.01,d/2.01),3),me(c),p,g,o);
const cil=(g,a,b,h,p,c,o,n=48)=>mesh(cyl(a,b,h,n),me(c),p,g,o);
const bol=(g,r,p,c,o)=>mesh(new THREE.SphereGeometry(r,32,20),me(c),p,g,o);
const aro=(g,r,w,p,c,o,a=T2)=>mesh(new THREE.TorusGeometry(r,w,12,72,a),me(c),p,g,o);
const tubo=(g,ps,r,c,o,n=80)=>{const k=new THREE.CatmullRomCurve3(ps.map(p=>V(...p)));const m=mesh(new THREE.TubeGeometry(k,n,r,12),me(c),null,g,o);m.k=k;return m};
const rr=(w,h,r)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
const hueco=(s,x,y,r)=>{const p=new THREE.Path();p.absarc(x,y,r,0,T2,true);s.holes.push(p);return s};
const ex=(s,d,b=.1,cs=40)=>{const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:cs});g.translate(0,0,-d/2);return g};
const forma=ps=>new THREE.Shape(ps.map(p=>new THREE.Vector2(...p)));
const tx=(q,def)=>{const n=(q.i||[]).map(s=>String(s).split('@')[0].split('|')[0]);return def.map((d,i)=>n[i]||d)};
const lienzo=(W,H)=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return{k:cv.getContext('2d'),t,W,H}};
const lam=(w,h,p,par,dib,res=60,lit=false)=>mesh(new THREE.PlaneGeometry(w,h),lit?mat('#ffffff',{map:E.tex(Math.round(w*res),Math.round(h*res),dib),roughness:.55}):new THREE.MeshBasicMaterial({map:E.tex(Math.round(w*res),Math.round(h*res),dib),transparent:true}),p,par,lit?{}:SIN);
const RGB=()=>new THREE.MeshBasicMaterial(),tinta=(m,h,k=2.6)=>m.color.setHSL(((h%1)+1)%1,.85,.55).multiplyScalar(k);
const azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const N=(id,c,h,az,el,fo,f)=>{R[id]=q=>{const m=D('dt_'+id+(q.i||[]).join(),()=>{const G=E.set();suelo(G,220);return{G,pon:f(G,q)||(()=>{})}});return{set:m.G,fondo:FO[fo],c,h:h.map(x=>x*.85),az,el,f:(t,u,d,q)=>m.pon(t,u,d,q)}}};
const metal=(c,r=.3)=>mat(c,{metalness:.75,roughness:r});
const PEG=()=>D('dt_pegatina',()=>E.tex(160,160,(k,w,h)=>{k.fillStyle='#11151a';k.fillRect(0,0,w,h);k.strokeStyle=AZ;k.lineWidth=7;k.beginPath();k.arc(80,80,52,0,7);k.stroke();k.fillStyle=AZ;k.font='800 54px Poppins';k.textAlign='center';k.textBaseline='middle';k.beginPath();k.arc(80,80,22,0,7);k.fill()}));
// ---------- ventilador de 120 mm, mira hacia +z; devuelve el marco y las aspas
const aspaG=r=>{const s=new THREE.Shape();s.moveTo(r*.3,-r*.1);s.quadraticCurveTo(r*.66,-r*.34,r*.9,-r*.2);s.quadraticCurveTo(r*.98,.02*r,r*.86,r*.22);s.quadraticCurveTo(r*.6,r*.14,r*.3,r*.17);s.lineTo(r*.3,-r*.1);const g=ex(s,r*.03,r*.014,14);g.rotateX(.42);return g};
function ventila(par,l,{rgb=null,marco='#14171c',aspa='#3a424b',tr=false,n=9}={}){const f=grupo(par),r=l/2,d=l*.2;
 const s=rr(l,l,l*.08);hueco(s,0,0,r*.94);for(const a of[-1,1])for(const b of[-1,1])hueco(s,a*r*.84,b*r*.84,l*.035);
 mesh(ex(s,d,l*.012,48),mat(marco,{roughness:.45}),null,f);
 const ba=grupo(f,0,0,-d*.42);cil(ba,r*.34,r*.34,d*.16,null,marco).rotation.x=PI/2;for(let i=0;i<3;i++){const a=i*T2/3+.5,b=box(ba,r*.64,l*.03,d*.1,[Q(a)*r*.62,S(a)*r*.62,0],marco,.01);b.rotation.z=a}
 if(rgb){aro(f,r*.95,l*.014,[0,0,d*.48],rgb,SIN);aro(f,r*.95,l*.014,[0,0,-d*.48],rgb,SIN)}
 const a=grupo(f,0,0,d*.05);cil(a,r*.3,r*.32,d*.62,null,'#1e2329').rotation.x=PI/2;mesh(new THREE.CircleGeometry(r*.25,32),new THREE.MeshBasicMaterial({map:PEG()}),[0,0,d*.32],a,SIN);
 const bg=aspaG(r),bm=tr?mat('#dfe9f2',{transparent:true,opacity:.6,roughness:.2}):mat(aspa,{roughness:.45});for(let i=0;i<n;i++)mesh(bg,bm,null,a).rotation.z=i*T2/n;
 return{f,a,r,d}}
// ---------- PC montado: caja con cristal, placa, disipador de torre, RAM, gráfica, fuente tapada y cables
const placaTex=(k,w,h)=>{const r=azar(11),P=(z,y)=>[(3.6-z)*50,(22-y)*50];k.fillStyle='#202a32';k.fillRect(0,0,w,h);k.lineWidth=2;
 for(let i=0;i<170;i++){let x=r()*w,y=r()*h;k.strokeStyle=`rgba(70,${120+r()*60|0},150,${.12+r()*.14})`;k.beginPath();k.moveTo(x,y);for(let j=0;j<3;j++){if(r()<.5)x+=(r()-.5)*170;else y+=(r()-.5)*170;k.lineTo(x,y)}k.stroke()}
 k.strokeStyle='rgba(220,230,240,.42)';const rect=(z,y,a,b)=>{const[x0,y0]=P(z+a/2,y+b/2);k.strokeRect(x0,y0,a*50,b*50)};rect(-3.4,17.2,4.6,4.6);rect(1.5,17.2,3,6.4);rect(-4.4,11.6,9,.9);rect(-3.2,13.1,6.8,1.4);rect(.6,9.6,3.8,3.6);
 k.fillStyle='rgba(220,230,240,.55)';k.font='600 15px Poppins';[['DIMM_A1',2.9,20.8],['PCIE_X16',-1,10.6],['M.2_1',-5.6,14.2],['CPU_FAN',-6.4,21.4],['SATA',3.2,8.2]].forEach(([s,z,y])=>{const[x,yy]=P(z,y);k.fillText(s,x,yy)});
 for(let i=0;i<60;i++){k.fillStyle=r()<.5?'#2c3339':'#3b2b1c';k.fillRect(r()*w,r()*h,6+r()*10,4+r()*6)}};
function torre(par){const g=grupo(par),neg=mat('#15181d',{roughness:.38,metalness:.55}),rg=[],fans=[];const RG=o=>{const m=RGB();rg.push([m,o]);return m};
 for(const x of[-4.2,4.2])for(const z of[-8.4,8.6])cil(g,.7,.85,.7,[x,.35,z],M.goma,{},20);
 box(g,11.2,1,20.6,[0,1.2,.2],neg,.25);box(g,11.2,.8,20.6,[0,22.6,.2],neg,.25);box(g,11.2,22.2,.5,[0,11.9,-9.95],neg,.2);box(g,.4,22.2,20.6,[-5.4,11.9,.2],neg,.2);
 lam(9.4,16,[0,23.02,.4],g,(k,w,h)=>{k.fillStyle='#1b1f25';k.fillRect(0,0,w,h);k.fillStyle='#07090b';for(let y=8;y<h;y+=14)for(let x=(y/14%2)*7+8;x<w;x+=14){k.beginPath();k.arc(x,y,4.4,0,7);k.fill()}},40,true).rotation.x=-PI/2;
 const fr=grupo(g,0,11.9,10.25);for(const s of[-1,1]){box(fr,11.2,.8,.7,[0,s*10.7,0],neg,.2);box(fr,.8,22.2,.7,[s*5.2,0,0],neg,.2)}mesh(rbox(10.4,21,.12,.05,2),mat('#7fa6c2',{transparent:true,opacity:.16,roughness:.04,metalness:.2,depthWrite:false}),[0,0,.2],fr,{cast:false});box(fr,.35,20,.2,[4.95,0,.42],RG(0),.1,SIN);
 const io=grupo(g,0,23.05,7.6);aro(io,.55,.09,[-2.6,0,0],RG(.3),SIN).rotation.x=PI/2;cil(io,.42,.42,.12,[-2.6,0,0],'#22272e');for(const x of[-.7,.5])box(io,.9,.1,.38,[x,0,0],M.oscuro,.03);cil(io,.18,.18,.12,[1.8,0,0],M.oscuro);
 mesh(rbox(.12,21.4,19.8,.05,2),mat('#a9d7ef',{transparent:true,opacity:.1,roughness:.04,metalness:.1,depthWrite:false}),[5.5,11.9,.1],g,{cast:false});
 for(const s of[-1,1]){box(g,.2,.5,20,[5.55,11.9+s*10.75,.1],'#0b0d10',.08);box(g,.2,21.8,.5,[5.55,11.9,.1+s*9.85],'#0b0d10',.08)}
 // placa base
 box(g,.15,21,19.4,[-5.12,11.9,.1],'#0f1216',.05);box(g,.16,15.2,12.4,[-4.92,14.4,-2.6],'#141a1f',.05);mesh(new THREE.PlaneGeometry(12.4,15.2),mat('#ffffff',{map:E.tex(620,760,placaTex),roughness:.55}),[-4.83,14.4,-2.6],g).rotation.y=PI/2;
 const al=metal('#3a414a',.32);box(g,2.6,6.6,1.8,[-3.6,17.9,-7.85],'#22272e',.3);box(g,.1,5.6,.15,[-2.28,17.9,-6.95],RG(.15),.03,SIN);box(g,1.8,1.5,5,[-3.95,21.1,-4.4],al,.25);box(g,.6,3.2,3.4,[-4.5,9.6,.6],al,.2);box(g,.4,1.1,6.4,[-4.6,13.1,-3.2],al,.1);box(g,.9,3.4,.9,[-4.4,13.6,3.1],'#0c0e11',.08);box(g,.5,.5,8.6,[-4.6,11.6,-4.4],M.cromo,.05);
 // disipador de torre
 box(g,.5,3,3,[-4.5,17.2,-3.4],M.cobre,.08);const fin=ins(new THREE.BoxGeometry(.05,6.6,2.8),M.aluminio,g,26);for(let i=0;i<26;i++)pon3(fin,i,-2.8+i*.17,17.2,-3.4);
 [[16.1,-3.9],[16.8,-2.9],[17.6,-3.9],[18.3,-2.9]].forEach(([y,z])=>{cil(g,.2,.2,6.6,[-1.3,y,z],M.cobre,{},16).rotation.z=PI/2;cil(g,.22,.22,.2,[2.1,y,z],M.cromo,{},16).rotation.z=PI/2});
 box(g,.4,6.8,3,[1.8,17.2,-3.4],'#16191d',.15);aro(g,1.2,.09,[2.03,17.2,-3.4],RG(.5),SIN).rotation.y=PI/2;
 const vc=ventila(g,6.4,{rgb:RG(.55)});vc.f.position.set(-.5,17.2,-1.3);fans.push([vc.a,9]);
 // memorias
 for(let i=0;i<4;i++){const z=.6+i*.62;box(g,.6,6,.42,[-4.55,17.2,z],'#0c0e11',.05);box(g,2.4,5.6,.34,[-3.4,17.2,z],metal('#2a3038',.35),.08);box(g,.5,5.5,.3,[-2,17.2,z],RG(.1+i*.07),.1,SIN)}
 // tarjeta gráfica
 const gp=grupo(g,-1.4,10,-2.35);box(gp,6.4,2.6,13.2,null,'#1a1e24',.35);box(gp,6.5,.16,13.3,[0,1.38,0],metal('#2c323a'),.06);for(let i=0;i<8;i++)box(gp,3,.05,.25,[.8,1.47,-4+i*.75],'#0d0f12',.02);
 box(gp,.1,.45,11,[3.22,.5,0],RG(.2),.05,SIN);plano('NOVA',5,.7,[3.25,-.5,0],gp,{c:'#9fb3c8'}).rotation.y=PI/2;box(gp,6.2,2.6,.15,[-.1,0,-6.75],M.cromo,.03);box(gp,.9,.6,1.6,[2.4,1.55,2.4],'#0c0e11',.05);
 for(const z of[-4.2,0,4.2]){const v=ventila(gp,4,{});v.f.rotation.x=PI/2;v.f.position.set(0,-1.35,z);fans.push([v.a,12])}
 tubo(g,[[1,11.9,.05],[1.8,13.4,1.8],[3.6,10,4.8],[3.2,6.2,6.2],[2.6,5.6,6.4]],.26,'#e9eef3');tubo(g,[[1,11.9,.5],[1.9,13.2,2.2],[3.9,10,5.1],[3.5,6.2,6.5],[2.9,5.6,6.7]],.26,'#e9eef3');
 // tapa de la fuente, cables y ventiladores
 box(g,10.4,4.1,17.6,[.15,3.8,-1],mat('#16191e',{roughness:.4,metalness:.5}),.25);box(g,1.8,.1,2.4,[-3.6,5.86,4.4],'#050608',.3);plano('NOVA',7,1.2,[5.37,4.2,-2.4],g,{c:'#d9ecff'}).rotation.y=PI/2;box(g,.05,.1,8,[5.37,3.2,-2.4],RG(.9),.02,SIN);
 for(const o of[0,.45])tubo(g,[[-3.6,5.8,4+o],[-3.2,8.5,4.7+o],[-3.5,12,4.4+o*.5],[-4.1,13.4,3.3]],.3,'#e9eef3');tubo(g,[[-5,22.2,-8.6],[-4.5,21.9,-7],[-4.4,21.6,-6.2]],.22,'#e9eef3');
 for(const[y,o]of[[6,0],[12.4,.12],[18.8,.24]]){const v=ventila(g,6.2,{rgb:RG(o)});v.f.position.set(-.2,y,9.15);fans.push([v.a,7])}
 const vr=ventila(g,6.2,{rgb:RG(.6)});vr.f.position.set(.2,18.2,-9.2);fans.push([vr.a,7]);box(g,.25,.25,18,[5.05,22.05,.1],RG(.4),.08,SIN);
 for(const[y,z,k]of[[19,0,110],[8.5,2,70]]){const l=new THREE.PointLight('#d6ecff',k,34,1.7);l.position.set(2.6,y,z);g.add(l)}
 const aire=[...Array(26)].map(()=>mesh(new THREE.SphereGeometry(.09,8,6),luz('#9fdcff',2.2),null,g,SIN));
 return{g,pon:t=>{fans.forEach(([a,k])=>a.rotation.z=-t*k);rg.forEach(([m,o])=>tinta(m,t*.07+o));aire.forEach((m,i)=>{const u=(t*.3+i/26)%1;m.position.set(-2+(i*3.1%6.5),4+(i*7.3%17)+S(t*1.3+i)*.4,9-u*18.4);m.scale.setScalar(S(u*PI)+.01)})}}}
N('pc',[0,11.8,.3],[6,11.6,10.6],.62,.16,'azul',G=>torre(G).pon);
// ---------- disipador de torre sobre la placa
N('disipador',[0,7.2,0],[6.8,7.2,6],.55,.2,'azul',G=>{box(G,15,.6,14,[0,.3,0],'#14282c',.1);lam(14.6,13.6,[0,.62,0],G,placaTex,40,true).rotation.x=-PI/2;
 const rm=RGB();for(let i=0;i<2;i++){box(G,.6,.5,11,[6+i*.9,.85,0],'#0c0e11',.05);box(G,.36,4.6,10.4,[6+i*.9,3.2,0],metal('#2a3038',.35),.08);box(G,.3,.4,10.2,[6+i*.9,5.6,0],rm,.06,SIN)}
 box(G,3,2.2,9,[-5.8,1.7,-1],metal('#3a414a'),.3);box(G,5.4,.4,5.4,[0,.85,0],'#2a2f35',.1);box(G,4,.35,4,[0,1.2,0],metal('#c6ced5',.18),.1);box(G,4.4,.55,4.4,[0,1.65,0],M.cobre,.08);box(G,9.6,.3,1,[0,2.05,0],'#16191d',.08);for(const x of[-4.4,4.4])cil(G,.32,.32,.4,[x,2.3,0],M.cromo,{},16);
 [[2.2,-1.6],[1.4,-.55],[2.2,.55],[1.4,1.6]].forEach(([a,z])=>tubo(G,[[-a,13,z],[-a,5,z],[-a*.7,2.4,z],[0,1.95,z],[a*.7,2.4,z],[a,5,z],[a,13,z]],.27,M.cobre,{},60));
 const fin=ins(new THREE.BoxGeometry(10,.06,5.2),M.aluminio,G,34);for(let i=0;i<34;i++)pon3(fin,i,0,4.3+i*.24,0);
 box(G,10.2,.45,5.4,[0,12.6,0],'#16191d',.15);const tapa=RGB();for(const s of[-1,1]){box(G,10.3,.1,.1,[0,12.86,s*2.72],tapa,.03,SIN);box(G,.1,.1,5.4,[s*5.12,12.86,0],tapa,.03,SIN)}for(const x of[-2.2,-1.4,1.4,2.2])cil(G,.3,.3,.2,[x,12.9,x<0===x>-1.8?-1.6:1.6],M.cromo,{},16);
 const v=ventila(G,9.6,{rgb:tapa});v.f.position.set(0,8.4,3.4);const p=[...Array(16)].map(()=>mesh(new THREE.SphereGeometry(.2,10,8),luz('#ff6a3a',3),null,G,SIN));
 return t=>{v.a.rotation.z=-t*8;tinta(tapa,t*.08+.55);tinta(rm,t*.08+.1);p.forEach((x,i)=>{const u=(t*.35+i/16)%1;x.position.set(((i%4)-1.5)*2.2,2+u*10.6,(1-u)*.5-u*(1.5+i%3)-(u>.85?(u-.85)*20:0));x.material.color.set(u<.5?'#ff6a3a':AM).multiplyScalar(3);x.scale.setScalar(1.1-u*.8)})}});
// ---------- refrigeración líquida: radiador con aletas, dos ventiladores, tubos y bomba con pantalla
N('liquida',[0,7.4,1],[11,7.6,5.6],.3,.24,'azul',G=>{const r=grupo(G,0,9.6,-2.6);for(const s of[-1,1])box(r,1.4,9.6,2.2,[s*10.4,0,0],'#1a1e24',.3);for(const s of[-1,1])box(r,19.6,.5,2,[0,s*4.45,0],'#1a1e24',.15);
 const al=ins(new THREE.BoxGeometry(.04,8.4,1.9),M.aluminio,r,120);for(let i=0;i<120;i++)pon3(al,i,-9.5+i*.16,0,0);const tb=ins(new THREE.BoxGeometry(19.4,.22,1.95),metal('#2b3036'),r,9);for(let i=0;i<9;i++)pon3(tb,i,0,-3.8+i*.95,0);
 const rg=RGB(),fs=[-4.8,4.8].map(x=>{const v=ventila(r,8.8,{rgb:rg});v.f.position.set(x,0,1.75);return v.a});
 const b=grupo(G,0,0,5.4);box(b,12,.5,9,[0,.25,0],'#14282c',.1);box(b,4.6,.4,4.6,[0,.7,0],'#2a2f35',.1);cil(b,2.9,3.1,2.2,[0,2,0],'#16191d',{},64);aro(b,2.95,.12,[0,3.05,0],rg,SIN).rotation.x=PI/2;
 const lc=lienzo(320,320);mesh(new THREE.CircleGeometry(2.6,64),new THREE.MeshBasicMaterial({map:lc.t}),[0,3.12,0],b,SIN).rotation.x=-PI/2;
 const fit=(p)=>cil(G,.62,.62,.9,p,M.cromo,{},24);const t1=tubo(G,[[-1.2,4,3.6],[-1.4,5.8,3.3],[-6,5.4,3.8],[-10.2,5.8,2.4],[-10.4,7.2,.3],[-10.4,7.4,-1.3]],.48,'#16191d'),t2=tubo(G,[[1.2,4,3.6],[1.3,6,3.4],[-6,6.6,4.6],[-11.4,7.4,2.6],[-11.2,10.6,1.2],[-10.4,11.9,-.4],[-10.4,11.9,-1.3]],.48,'#16191d');
 for(const p of[[-1.2,3.4,3.6],[1.2,3.4,3.6]])fit(p);fit([-10.4,7.4,-1.6]).rotation.x=PI/2;fit([-10.4,11.9,-1.6]).rotation.x=PI/2;
 const p=[...Array(18)].map(()=>mesh(new THREE.SphereGeometry(.26,10,8),luz(AZ,3),null,G,SIN));let lt=-1;
 return t=>{fs.forEach(a=>a.rotation.z=-t*7);tinta(rg,t*.07+.55);const tc=38+Math.round(2*S(t*.6));if(tc!==lt){lt=tc;const k=lc.k;k.fillStyle='#05080c';k.fillRect(0,0,320,320);k.lineWidth=16;k.strokeStyle='#1b2733';k.beginPath();k.arc(160,160,128,PI*.75,PI*2.25);k.stroke();k.strokeStyle=AZ;k.beginPath();k.arc(160,160,128,PI*.75,PI*(.75+1.5*tc/100));k.stroke();k.fillStyle='#fff';k.textAlign='center';k.font='800 92px Poppins';k.fillText(tc+'°',160,188);k.fillStyle='#8fb4d6';k.font='600 30px Poppins';k.fillText('CPU',160,236);lc.t.needsUpdate=true}
  p.forEach((x,i)=>{const u=(t*.4+(i>>1)/9)%1,c=i%2?t2:t1,a=c.k.getPoint(i%2?1-u:u);x.position.copy(a);x.material.color.set(i%2?AZ:'#ff6a3a').multiplyScalar(3)})}});
// ---------- disco duro abierto
N('disco_duro',[0,2.2,0],[9.6,2.4,12],.45,.72,'azul',G=>{const al=metal('#9aa3ab',.36);box(G,17,.6,23,[0,.3,0],al,.3);for(const[x,z,w,d]of[[0,-11.15,17,.7],[0,11.15,17,.7],[-8.15,0,.7,23],[8.15,0,.7,23]])box(G,w,2.6,d,[x,1.3,z],al,.25);box(G,15.6,.2,21.6,[0,.7,0],'#5d656d',.1);
 for(const[x,z]of[[-7.6,-10.6],[7.6,-10.6],[-7.6,10.6],[7.6,10.6],[0,-10.9],[-7.9,0],[7.9,0],[0,10.9]])cil(G,.3,.3,.2,[x,2.65,z],M.oscuro,{},16);
 const d=grupo(G,0,1.5,-3.2);const esp=mat('#e8eef3',{metalness:1,roughness:.06});for(const y of[0,.7])cil(d,7,7,.16,[0,y,0],esp,{},96);cil(d,1.7,1.7,.4,[0,1.05,0],M.cromo);for(let i=0;i<6;i++)cil(d,.17,.17,.2,[Q(i*1.047)*1.15,1.3,S(i*1.047)*1.15],M.oscuro,{},12);
 const im=grupo(G,6,1.6,9.2);mesh(ex(forma([[-3,0],[-2.2,2.4],[0,3.1],[2.2,2.4],[3,0]]),1,.1),me('#2a2f36'),null,im).rotation.x=-PI/2;box(im,5.6,.2,2.4,[0,.65,-1.3],M.cromo,.05);
 box(G,2.2,1,1.4,[-6.2,1.3,8.8],'#eef1f3',.15);box(G,1.4,.9,1,[6.8,1.3,-1.8],'#20252b',.1);box(G,5,.08,.8,[2.4,1.12,10.2],CO,.02);for(const x of[-3,-.6])box(G,1.8,1,.6,[x,.9,11.65],'#14171b',.08);
 const b=grupo(G,5.6,2.4,7.4);cil(b,1.2,1.2,1.4,null,M.cromo);box(b,3.2,.6,2.2,[0,0,2],'#c4ccd3',.1);const brazo=mesh(ex(forma([[-.9,0],[.9,0],[.3,10.4],[-.3,10.4]]),.18,.06),metal('#b8c1c9',.25),null,b);brazo.rotation.x=-PI/2;box(b,.7,.22,.9,[0,-.2,-10.4],CO,.06);
 const p=[...Array(8)].map(()=>mesh(new THREE.SphereGeometry(.16,10,8),luz(VE,3),null,G,SIN));
 return t=>{d.rotation.y=-t*9;b.rotation.y=.42+.24*S(t*2.6)*S(t*.9);p.forEach((x,i)=>{const u=(t*.8+i/8)%1,a=b.rotation.y;x.position.set(5.6-S(a)*10.4*(1-u),2.9+.2*S(u*PI),7.4-Q(a)*10.4*(1-u))})}});
// ---------- ratón gamer sobre su alfombrilla
N('raton',[0,2.2,-.6],[6.4,2.8,7.6],.6,.42,'lila',G=>{box(G,26,.3,22,[0,.15,0],'#14181e',.12);lam(25.6,21.6,[0,.31,0],G,(k,w,h)=>{k.fillStyle='#141a20';k.fillRect(0,0,w,h);k.strokeStyle='rgba(57,198,255,.08)';k.lineWidth=2;for(let x=0;x<w;x+=40){k.beginPath();k.moveTo(x,0);k.lineTo(x+h*.5,h);k.stroke()}k.setLineDash([14,10]);k.strokeStyle='#3a4450';k.lineWidth=5;k.strokeRect(10,10,w-20,h-20);k.setLineDash([]);},40,true).rotation.x=-PI/2;
 const g=grupo(G),rg=RGB(),cu=mat('#1d2126',{roughness:.62}),rx=3.1,ry=2.25,rz=5.6,cy=.5,sup=(x,z)=>cy+ry*Math.sqrt(Math.max(0,1-(x/rx)**2-(z/rz)**2));
 bol(g,1,[0,cy,0],cu).scale.set(rx,ry,rz);const raya=ps=>tubo(g,ps,.045,'#07090b',SIN,40);raya([...Array(12)].map((_,i)=>{const z=-5.5+i*.42;return[0,sup(0,z)+.02,z]}));raya([...Array(13)].map((_,i)=>{const x=-2.9+i*.48;return[x,sup(x,-.8)+.02,-.8]}));
 const w=grupo(g,0,sup(0,-3)+.05,-3);const rueda=cil(w,.62,.62,.46,null,'#2a2f36');rueda.rotation.z=PI/2;aro(w,.62,.06,[0,0,0],rg,SIN).rotation.y=PI/2;box(g,.36,.18,.7,[0,sup(0,-1.6)+.07,-1.6],'#2a2f36',.06);
 for(const z of[-1.6,-.3]){const b=box(g,.3,.5,1.1,[-2.95,1.55,z],'#2a2f36',.12);b.rotation.z=.3}
 mesh(new THREE.CircleGeometry(.62,40),rg,[0,sup(0,2.6)+.03,2.6],g,SIN).rotation.x=-PI/2+.42;const ba=mesh(new THREE.TorusGeometry(1,.06,8,80),rg,[0,.42,0],g,SIN);ba.rotation.x=PI/2;ba.scale.set(rx*.98,rz*.98,1);
 tubo(g,[[0,.9,-5.6],[0,1,-7.4],[1.4,.5,-10.6],[6,.45,-14],[10,.45,-15]],.18,'#22272e');const p=[...Array(9)].map(()=>box(G,.7,.06,.7,null,luz(AZ,1.6),.05,SIN));
 return t=>{g.position.set(S(t*1.4)*3.4,0,Q(t*1.1)*1.8);g.rotation.y=S(t*.9)*.12;rueda.rotation.x=t*4;tinta(rg,t*.08+.6);p.forEach((x,i)=>{const a=t-i*.12-.5;x.position.set(S(a*1.4)*3.4,.34,Q(a*1.1)*1.8);x.scale.setScalar(1-i/10)})}});
// ---------- mando: cuerpo con relieve, palancas, cruceta, botones y gatillos
function mandoG(par){const g=grupo(par),cu=mat('#20242a',{roughness:.5,clearcoat:.35}),s=new THREE.Shape();s.moveTo(0,3.1);s.bezierCurveTo(2.5,3.3,5.5,3.4,6.6,1.6);s.bezierCurveTo(7.6,0,7.9,-4,6.8,-5.6);s.bezierCurveTo(6,-6.8,4.2,-6.4,3.6,-4.6);s.bezierCurveTo(3.1,-3.1,1.8,-2.6,0,-2.6);s.bezierCurveTo(-1.8,-2.6,-3.1,-3.1,-3.6,-4.6);s.bezierCurveTo(-4.2,-6.4,-6,-6.8,-6.8,-5.6);s.bezierCurveTo(-7.9,-4,-7.6,0,-6.6,1.6);s.bezierCurveTo(-5.5,3.4,-2.5,3.3,0,3.1);
 mesh(ex(s,1.6,.8,48),cu,null,g);const z0=1.62;
 const pal=[[-4.3,.4],[2.2,-1.9]].map(([x,y])=>{cil(g,1.25,1.25,.3,[x,y,z0-.05],'#121519').rotation.x=PI/2;const a=grupo(g,x,y,z0);cil(a,.4,.4,.7,[0,0,.35],'#121519').rotation.x=PI/2;const c=cil(a,.95,1,.42,[0,0,.85],'#2b3037');c.rotation.x=PI/2;aro(a,.86,.1,[0,0,1.07],'#3a414a');cil(a,.7,.7,.06,[0,0,1.04],'#16191d').rotation.x=PI/2;return a});
 const dp=grupo(g,-2.2,-1.9,z0);cil(dp,1.25,1.25,.3,[0,0,-.05],'#121519').rotation.x=PI/2;box(dp,2.1,.7,.5,[0,0,.2],'#2b3037',.12);box(dp,.7,2.1,.5,[0,0,.2],'#2b3037',.12);
 const bt=[[0,.95,AM],[.95,0,'#ff5a4f'],[0,-.95,VE],[-.95,0,AZ]].map(([x,y,c])=>{const b=cil(g,.44,.44,.45,[4.3+x,.4+y,z0+.12],brillo(c,.45),{},32);b.rotation.x=PI/2;return b});
 for(const x of[-1.2,1.2])box(g,.55,.3,.25,[x,1.6,z0+.05],'#121519',.1);const rg=RGB();aro(g,.55,.08,[0,.2,z0+.08],rg,SIN);cil(g,.45,.45,.2,[0,.2,z0],'#121519').rotation.x=PI/2;box(g,4.6,.18,.1,[0,2.75,z0-.2],rg,.04,SIN);
 for(const sx of[-1,1]){box(g,3.4,.7,1.2,[sx*4.6,2.9,.2],'#2b3037',.3).rotation.z=-sx*.18;const tr=box(g,2.2,1,2,[sx*4.8,2.7,-1.6],'#2b3037',.4);tr.rotation.set(-.5,0,-sx*.2)}
 return{g,pon:t=>{pal.forEach((a,i)=>{a.rotation.x=.35*S(t*(2+i)+i);a.rotation.y=.35*Q(t*(2.4-i*.5))});bt.forEach((x,i)=>x.position.z=z0+.12-(Math.floor(t*5)%4===i?.18:0));tinta(rg,t*.08+.55)}}}
N('mando',[0,4.8,0],[8.4,5,5],.3,.38,'lila',G=>{const m=mandoG(G);m.g.position.y=4.8;m.g.rotation.x=-.55;return t=>{m.pon(t);m.g.rotation.y=.22*S(t*.9);m.g.position.y=4.8+.25*S(t*1.8)}});
// ========== nuevas
N('ventilador',[0,7.4,0],[7,7,3],.4,.1,'azul',G=>{const rg=RGB(),v=ventila(G,12,{rgb:rg,tr:true});v.f.position.y=7.4;const p=[...Array(40)].map(()=>mesh(new THREE.SphereGeometry(.12,8,6),luz('#bfe8ff',2.4),null,G,SIN));
 return t=>{v.a.rotation.z=-t*6;tinta(rg,t*.08+.55);p.forEach((x,i)=>{const u=(t*.5+i/40)%1,a=i*2.4+u*3,r=1.6+(i*.37%3.6);x.position.set(Q(a)*r,7.4+S(a)*r,-7+u*15);x.scale.setScalar(S(u*PI)+.01)})}});
N('polvo',[0,7.4,0],[7,7,3],.4,.1,'ambar',G=>{const v=ventila(G,12,{aspa:'#6c7178',marco:'#2a2c2f'});v.f.position.y=7.4;aro(v.f,v.r*.95,.17,[0,0,v.d*.48],'#4a4a48');
 const pm=mat('#a8a29a',{roughness:1}),ge=new THREE.IcosahedronGeometry(1,1),r=azar(5),q=ins(ge,pm,v.a,140);for(let i=0;i<140;i++){const b=i%9,k=r(),a=b*T2/9+.05+k*.12-.06,rad=v.r*(.35+.55*r());pon3(q,i,Q(a)*rad,S(a)*rad,.22+r()*.2,.12+r()*.2)}
 const qm=ins(ge,pm,v.f,90);for(let i=0;i<90;i++){const a=r()*T2,k=i<60?v.r*(.9+r()*.05):0;const[x,y]=i<60?[Q(a)*k,S(a)*k]:[(r()<.5?-1:1)*v.r*(.8+r()*.15),(r()<.5?-1:1)*v.r*(.8+r()*.15)];pon3(qm,i,x,y,v.d*.5,.14+r()*.22)}
 const f=[...Array(36)].map((_,i)=>mesh(new THREE.SphereGeometry(.07+(i%3)*.03,8,6),mat('#e8dccb',{roughness:1,emissive:'#5a4a36'}),null,G,SIN));
 return t=>{v.a.rotation.z=-t*1.6;f.forEach((x,i)=>x.position.set(S(i*1.7+t*.25)*(4+i%5*1.4),3+(i*.53%9)+S(t*.4+i)*.8,2+Q(i*2.3+t*.2)*4))}});
N('tarjeta_sd',[0,5,0],[7.2,5,3],.35,.16,'verde',(G,q)=>{const[cap]=tx(q,['128 GB']),g=grupo(G,-2,5.4,0);g.rotation.set(.12,.3,.06);mesh(ex(forma([[-3,-4],[3,-4],[3,2.9],[1.9,4],[-3,4]]),.45,.08,8),me('#1d2228'),null,g);
 lam(5.6,5.2,[0,-.9,.32],g,(k,w,h)=>{const l=k.createLinearGradient(0,0,w,h);l.addColorStop(0,'#0f8f6a');l.addColorStop(1,'#0b2f4a');k.fillStyle=l;k.fillRect(0,0,w,h);k.fillStyle='#fff';k.textAlign='center';k.font='800 120px Poppins';k.fillText('SD',w/2,h*.45);k.font='800 70px Poppins';k.fillText(cap,w/2,h*.78)},60);box(g,.3,.9,.3,[-3.05,.6,0],'#f2f2f2',.05);
 const m=grupo(G,4.4,.3,1.6);m.rotation.set(-PI/2,0,-.5);mesh(ex(forma([[-1.1,-1.5],[1.1,-1.5],[1.1,1.2],[.6,1.2],[.5,1.5],[-1.1,1.5]]),.12,.03,6),me('#1d2228'),null,m);for(let i=0;i<8;i++)box(m,.18,.6,.04,[-.85+i*.24,1,.1],M.oro,.02);
 const b=[...Array(12)].map((_,i)=>plano(i%2?'1':'0',.9,1,null,G,{c:VE}));return t=>{g.position.y=5.4+.2*S(t*1.4);b.forEach((x,i)=>{const u=(t*.4+i/12)%1;x.position.set(-2+((i*1.7)%5-2.5),11-u*6,.6);x.material.opacity=S(u*PI)})}});
N('cargador',[1.5,3.4,0],[9.6,3.6,5],.35,.38,'ambar',(G,q)=>{const[w]=tx(q,['65 W']),c=grupo(G,-7,3,0);box(c,5,5.6,3.4,null,'#eef1f4',.9);for(const x of[-1,1])cil(c,.3,.3,2,[x*1,0,-2.4],M.cromo,{},20).rotation.x=PI/2;box(c,1.6,.55,.3,[0,1.4,1.72],'#20252b',.25);plano(w,3.2,1.2,[0,-.6,1.72],c,{c:'#20252b'});
 const cab=tubo(G,[[-7,4.4,2.2],[-6.6,4.5,4.4],[-4,.4,5],[2,.4,3.4],[5.6,.45,1.4]],.22,'#eef1f4');box(G,1.2,.5,.6,[-7,4.4,2.1],'#e3e7ea',.2);
 const m=grupo(G,8.6,.5,0);m.rotation.y=-.3;box(m,6.8,.7,13.6,null,metal('#2d333b',.3),.6);const lc=lienzo(340,680),pa=mesh(new THREE.PlaneGeometry(6.2,13),new THREE.MeshBasicMaterial({map:lc.t}),[0,.37,0],m,SIN);pa.rotation.x=-PI/2;
 const p=[...Array(12)].map(()=>mesh(new THREE.SphereGeometry(.24,10,8),luz(AM,3.4),null,G,SIN));let lp=-1;
 return(t,u,d)=>{const n=Math.min(100,Math.round(20+u/(d||5)*80));if(n!==lp){lp=n;const k=lc.k;k.fillStyle='#0c1220';k.fillRect(0,0,340,680);k.fillStyle='#fff';k.textAlign='center';k.font='800 84px Poppins';k.fillText(n+' %',170,470);k.fillStyle=AM;k.beginPath();[[190,170],[130,320],[175,320],[150,420],[215,260],[170,260]].forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.fill();k.fillStyle='#22314a';k.beginPath();k.roundRect(60,540,220,26,13);k.fill();k.fillStyle=VE;k.beginPath();k.roundRect(60,540,220*n/100,26,13);k.fill();lc.t.needsUpdate=true}
  p.forEach((x,i)=>{const v=(t*.5+i/12)%1;x.position.copy(cab.k.getPoint(v)).y+=.15})}});
N('hdmi',[0,4.6,0],[9.6,4.4,4],-.6,.2,'azul',G=>{const pl=grupo(G,6,4.6,0);box(pl,1.2,8.6,10,null,metal('#3a414a',.35),.2);box(pl,.1,1.7,4.1,[-.6,0,0],M.cromo,.08);const sh=forma([[-1.7,.55],[1.7,.55],[1.7,-.15],[1.2,-.6],[-1.2,-.6],[-1.7,-.15]]);const pu=mesh(ex(sh,.3,.04,4),me('#050608'),null,pl);pu.rotation.y=-PI/2;pu.position.x=-.5;box(pl,.1,.6,1.6,[-.62,2.6,0],luz(VE,2),.04,SIN);plano('HDMI',2.6,.8,[-.62,-1.6,0],pl,{c:'#8fa3b8'}).rotation.y=-PI/2;
 const c=grupo(G,0,4.6,0),cu=mesh(ex(forma([[-1.6,.5],[1.6,.5],[1.6,-.13],[1.12,-.55],[-1.12,-.55],[-1.6,-.13]]),2.4,.03,4),metal('#d4dbe1',.2),null,c);cu.rotation.y=-PI/2;cu.position.x=1.3;box(c,4.2,1.8,4,[-2,0,0],'#16191d',.4);for(let i=0;i<5;i++)box(c,.15,1.9,4.1,[-3.4+i*.6,0,0],'#0e1013',.05);plano('HDMI',2.6,.8,[-2,.92,0],c,{c:'#cfd8e0'}).rotation.x=-PI/2;
 const cab=tubo(G,[[-1.2,4.6,0],[-4,4.5,0],[-7.4,2.4,1.4],[-12,.5,2.4]],.5,'#16191d');const p=[...Array(14)].map((_,i)=>mesh(new THREE.SphereGeometry(.22,10,8),luz(['#ff4a4a',VE,AZ][i%3],3),null,G,SIN));
 return(t,u)=>{const k=ss(.05,.5,u);c.position.x=2.9-4.5*(1-k);p.forEach((x,i)=>{const v=(t*.5+i/14)%1;x.visible=k>.98;x.position.copy(cab.k.getPoint(1-v)).y+=.6;if(v>.9)x.position.set(-1.2+(v-.9)*60,4.6,0)})}});
const pant=f=>q=>{const m=E.monitor();return{set:m.g,c:[0,30,-11],h:[30,17.5,1],az:.16,el:.06,propio:/./,f:(t,u,d,q)=>m.pantalla(q.v+Math.round(t*20)+q.k,(g,w,h)=>f(g,w,h,t,u,d,q))}};
R.pantalla_azul=pant((g,w,h,t,u,d,q)=>{const[cod]=tx(q,['MEMORY_MANAGEMENT']);g.fillStyle='#1167b1';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='left';g.font=`300 ${h*.24}px Poppins`;g.fillText(':(',w*.1,h*.3);g.font=`500 ${h*.052}px Poppins`;g.fillText('Tu PC tuvo un problema y necesita reiniciarse.',w*.1,h*.44);g.fillText('Estamos recopilando información del error.',w*.1,h*.51);g.fillText(Math.min(100,Math.round(u/(d||5)*100))+' % completado',w*.1,h*.62);
 const r=azar(9),x0=w*.1,y0=h*.69,s=h*.2;g.fillRect(x0,y0,s,s);g.fillStyle='#1167b1';for(let i=0;i<14;i++)for(let j=0;j<14;j++)if(r()<.45)g.fillRect(x0+s*.07+i*s*.062,y0+s*.07+j*s*.062,s*.062,s*.062);g.fillStyle='#fff';g.font=`500 ${h*.034}px Poppins`;g.fillText('Código de detención: '+cod,w*.26,h*.8)});
R.actualizacion=pant((g,w,h,t,u,d,q)=>{const[s]=tx(q,['Actualizando']),l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#0d3168');l.addColorStop(1,'#071b3b');g.fillStyle=l;g.fillRect(0,0,w,h);for(let i=0;i<6;i++){const a=t*4-i*.45;g.fillStyle=`rgba(255,255,255,${1-i*.15})`;g.beginPath();g.arc(w/2+Q(a)*h*.06,h*.36+S(a)*h*.06,h*.011,0,7);g.fill()}
 g.fillStyle='#fff';g.textAlign='center';g.font=`600 ${h*.06}px Poppins`;g.fillText(s+' '+Math.min(100,Math.round(u/(d||5)*100))+' %',w/2,h*.56);g.font=`400 ${h*.04}px Poppins`;g.fillText('No apagues el equipo.',w/2,h*.64)});
N('setup',[0,13,-2],[17,7.6,8],.25,.14,'lila',G=>{const rg=RGB(),ma=mat('#5b4433',{roughness:.6});box(G,40,1,16,[0,9.5,0],ma,.2);for(const x of[-18.5,18.5])for(const z of[-7,7])box(G,1,9,1,[x,4.5,z],'#1d2126',.2);box(G,60,30,1,[0,15,-9],'#2a2d3a',.1);box(G,44,.4,.3,[0,10.2,-8.4],rg,.1,SIN);
 const t=torre(G);t.g.scale.setScalar(.48);t.g.position.set(13.5,10,-1.5);t.g.rotation.y=-.35;
 const m=grupo(G,-2,10,-4.5);box(m,6,.4,3.4,[0,.2,0],metal('#2d333b'),.2);box(m,1,6,.8,[0,3,-.6],metal('#2d333b'),.2);box(m,20,11.6,.6,[0,10,0],'#0e1013',.3);lam(19.2,10.8,[0,10,.32],m,(k,w,h)=>{const l=k.createLinearGradient(0,0,0,h);l.addColorStop(0,'#2b1f6b');l.addColorStop(.55,'#ff7a59');l.addColorStop(1,'#1c1030');k.fillStyle=l;k.fillRect(0,0,w,h);k.fillStyle='#ffd27a';k.beginPath();k.arc(w*.62,h*.5,h*.14,0,7);k.fill();k.fillStyle='#160d28';k.beginPath();k.moveTo(0,h);[[0,.7],[.18,.5],[.34,.68],[.5,.45],[.7,.66],[.86,.52],[1,.62],[1,1]].forEach(([a,b])=>k.lineTo(a*w,b*h));k.fill();k.fillStyle='rgba(255,255,255,.85)';k.fillRect(w*.04,h*.06,w*.18,h*.03);k.fillStyle=VE;k.fillRect(w*.04,h*.06,w*.13,h*.03)},50);
 const kb=grupo(G,-2,10.2,3.2);box(kb,13,.5,4.2,null,'#16191d',.2);const tk=ins(rbox(.62,.3,.62,.08,2),mat('#2a2f36',{roughness:.5}),kb,5*18);for(let r=0;r<5;r++)for(let c=0;c<18;c++)pon3(tk,r*18+c,-5.8+c*.68,.35,-1.5+r*.72);box(kb,13.2,.08,4.4,[0,-.24,0],rg,.04,SIN);
 box(G,6,.12,5,[8,10.06,3.6],'#14181e',.1);bol(G,1,[8,10.3,3.6],'#1d2126').scale.set(.9,.55,1.5);
 const la=grupo(G,-14,10,-3);cil(la,1.4,1.6,.4,[0,.2,0],'#1d2126');cil(la,.15,.15,6,[0,3.2,0],'#1d2126').rotation.z=.15;const pa=cil(la,.4,1.6,1.6,[1.2,6.2,.6],'#1d2126');pa.rotation.z=-.7;bol(la,.5,[1.7,5.6,.6],luz('#ffe2b0',3));
 return x=>{t.pon(x);tinta(rg,x*.06+.6)}});
N('tablet',[0,5.4,0],[9.4,5.4,5],.2,.3,'lila',G=>{const g=grupo(G,0,4.2,0);g.rotation.x=-1.05;box(g,17,12,.6,null,metal('#3a414a',.35),.7);const lc=lienzo(1000,700);mesh(new THREE.PlaneGeometry(16,11),new THREE.MeshBasicMaterial({map:lc.t}),[0,0,.31],g,SIN);box(G,8,3.2,.6,[0,1.6,-2.6],'#20252b',.3).rotation.x=-.4;
 const lp=grupo(g);const cu=cil(lp,.28,.28,8,[0,4.2,0],'#eef1f4',{},24);cil(lp,.03,.28,.7,[0,-.1,0],'#2b3037',{},24);lp.rotation.x=.5;
 const cur=v=>[.12+v*.76,.62-.3*S(v*T2*1.2)*Math.exp(-v*.4)+(v>.6?(v-.6)*.2:0)];let lv=-1;
 return(t,u,d)=>{const v=Math.min(1,(t*.18)%1.25);const n=Math.round(v*120);if(n!==lv){lv=n;const k=lc.k;k.fillStyle='#f6f4ef';k.fillRect(0,0,1000,700);k.fillStyle='#e8e4dc';k.fillRect(0,0,1000,70);['#ff7a59','#39c6ff','#2ee88a','#ffc53d'].forEach((c,i)=>{k.fillStyle=c;k.beginPath();k.arc(60+i*70,35,22,0,7);k.fill()});k.strokeStyle='#ff7a59';k.lineWidth=14;k.lineCap='round';k.beginPath();for(let i=0;i<=n;i++){const[x,y]=cur(i/120*Math.min(1,v));i?k.lineTo(x*1000,y*700):k.moveTo(x*1000,y*700)}k.stroke();lc.t.needsUpdate=true}
  const[x,y]=cur(Math.min(1,v));lp.position.set((x-.5)*16,(.5-y)*11,.35)}});
N('consola',[0,6.4,1],[10,6.6,6],.4,.18,'azul',G=>{const c=grupo(G,-3.6,0,-1.6);box(c,4,.6,7,[0,.3,0],'#14171b',.2);for(const s of[-1,1])box(c,1.1,13,9.4,[s*1.55,7,0],'#f0f2f5',.9);box(c,2.1,12.4,8.8,[0,7,0],'#121519',.3);box(c,.25,11.4,.1,[0,7,4.42],luz(AZ,2.6),.05,SIN);cil(c,.3,.3,.2,[.8,11.6,4.45],'#2a2f36',{},16).rotation.x=PI/2;
 const m=mandoG(G);m.g.scale.setScalar(.62);m.g.position.set(4.6,.95,4);m.g.rotation.set(-PI/2+.25,0,-.3);return t=>m.pon(t)});
N('regleta',[0,2.4,0],[11,3,6],.45,.55,'ambar',G=>{const b=grupo(G,0,1.2,0);box(b,20,2.4,5.2,null,'#eef1f4',.7);const rs=[-6.6,-2.4,1.8].map(x=>{cil(b,1.75,1.75,.2,[x,1.2,0],'#dfe3e6',{},48);cil(b,1.45,1.45,.3,[x,1.15,0],'#c9ced2',{},48);for(const s of[-1,1])cil(b,.22,.22,.4,[x+s*.75,1.2,0],'#20252b',{},12);return x});
 const sw=grupo(b,7.6,1.2,0);box(sw,2.6,.4,3.2,null,'#2a2f36',.2);const ro=box(sw,2,.5,2.6,[0,.25,0],brillo('#ff3b30',.9),.3);ro.rotation.x=.18;
 tubo(G,[[10,1.2,0],[12,1,0],[14,.5,2],[17,.5,6]],.4,'#eef1f4');const pl=[rs[0],rs[1]].map((x,i)=>{const p=grupo(G,x,2.4,0);cil(p,1.5,1.4,1.6,[0,.8,0],'#20252b');box(p,2.2,1.4,1.2,[0,2.2,0],'#20252b',.4);tubo(G,[[x,6,0],[x,8,0],[x-3,9,-4],[x-6,8,-8]],.3,'#20252b');return p});
 const p=[...Array(16)].map(()=>mesh(new THREE.SphereGeometry(.22,10,8),luz(AM,3.4),null,G,SIN));
 return(t,u)=>{pl.forEach((g,i)=>g.position.y=2.4+3*(1-ss(.05+i*.15,.4+i*.15,u)));p.forEach((x,i)=>{const v=(t*.6+i/16)%1;x.position.set(17-v*20,v<.15?.5:1.4+.3*S(v*9),v<.15?6-v*40:Math.sin(i)*1.4)})}});
N('portatil_dentro',[0,1.4,0],[12.4,2,8.6],.3,.95,'lila',G=>{const g=grupo(G);box(g,25,.5,17,[0,.25,0],metal('#3a414a',.4),.6);for(const[x,z,w,d]of[[0,-8.3,25,.4],[0,8.3,25,.4],[-12.3,0,.4,17],[12.3,0,.4,17]])box(g,w,1.4,d,[x,.9,z],metal('#3a414a',.4),.2);
 box(g,23.6,.2,7.6,[0,.7,-4],'#14302b',.1);lam(23.4,7.4,[0,.81,-4],g,placaTex,30,true).rotation.x=-PI/2;
 for(const x of[-2.8,1.8]){box(g,2.4,.3,2.4,[x,.95,-4.4],'#22272e',.1);box(g,1.4,.1,1.4,[x,1.12,-4.4],metal('#c6ced5',.18),.05)}
 const hp=tubo(g,[[-2.8,1.3,-4.4],[0,1.35,-5.6],[1.8,1.3,-4.4],[6,1.35,-5.4],[8.4,1.3,-6]],.3,M.cobre,{},60);tubo(g,[[-2.8,1.3,-4],[-6,1.35,-5.6],[-8.4,1.3,-6]],.3,M.cobre,{},40);
 const fs=[-8.6,8.6].map(x=>{cil(g,2.6,2.6,.9,[x,1.05,-5.4],'#16191d',{},48);const a=grupo(g,x,1.2,-5.4);for(let i=0;i<24;i++){const b=box(a,.12,.5,1.4,[Q(i/24*T2)*1.6,0,S(i/24*T2)*1.6],'#4a525b',.03);b.rotation.y=-i/24*T2+.5}cil(a,.9,.9,.6,null,'#20252b');return a});
 for(let i=0;i<14;i++)box(g,.2,1,.5,[-11+i*1.7,.9,-8.1],'#0b0d10',.05);box(g,4.2,.3,1.4,[-6,.95,-1.6],'#1c6552',.05);box(g,3.6,.35,1.2,[-6,1.1,-1.6],metal('#2a3038'),.05);box(g,5.2,.3,1.4,[4.6,.95,-1.6],'#14181e',.06);plano('SSD',1.6,.6,[4.6,1.12,-1.6],g,{c:'#9fb3c8'}).rotation.x=-PI/2;
 const ba=grupo(g,0,.8,4.2);box(ba,19,.6,6.2,null,'#1d2126',.3);for(let i=0;i<4;i++)box(ba,4.2,.2,5.4,[-7.2+i*4.8,.38,0],'#2a2f36',.15);plano('BATERÍA',5,1,[0,.5,0],ba,{c:'#ffc53d'}).rotation.x=-PI/2;for(const x of[-10.6,10.6])box(g,1.6,.6,3.4,[x,.85,4.4],'#0e1013',.2);
 const p=[...Array(18)].map(()=>mesh(new THREE.SphereGeometry(.2,10,8),luz('#ff6a3a',3),null,g,SIN));
 return t=>{fs.forEach((a,i)=>a.rotation.y=(i?-1:1)*t*8);p.forEach((x,i)=>{const v=(t*.45+i/18)%1;const a=hp.k.getPoint(v);x.position.set(i%2?-a.x:a.x,a.y+.35,a.z-(v>.9?(v-.9)*30:0));x.material.color.set(v<.5?'#ff6a3a':AM).multiplyScalar(3)})}});
N('smart_tv',[0,11,0],[17,10.6,4],.2,.08,'azul',G=>{const tv=grupo(G,0,11.6,-2);box(tv,33,18.8,.8,null,'#0c0e11',.3);for(const x of[-12,12])box(G,.8,2.4,4,[x,1.2,-2],metal('#2d333b'),.2);
 const lc=lienzo(1600,900);mesh(new THREE.PlaneGeometry(32,18),new THREE.MeshBasicMaterial({map:lc.t}),[0,0,.42],tv,SIN);
 const r=grupo(G,7,.3,6);r.rotation.y=.4;box(r,2.2,.6,8,null,'#16191d',.4);for(let i=0;i<9;i++)cil(r,.26,.26,.2,[(i%3-1)*.6,.35,-1+(i/3|0)*.7],'#2a2f36',{},16);cil(r,.55,.55,.2,[0,.35,-2.6],'#2a2f36',{},24);cil(r,.18,.18,.2,[0,.35,-3.5],brillo('#ff3b30',.8),{},12);
 let lv=-1;return t=>{const s=Math.floor(t*1.2)%6;if(s===lv)return;lv=s;const k=lc.k,W=1600,H=900;k.fillStyle='#0b0f18';k.fillRect(0,0,W,H);const l=k.createLinearGradient(0,0,W,0);l.addColorStop(0,'#3b1a6b');l.addColorStop(1,'#ff7a59');k.fillStyle=l;k.beginPath();k.roundRect(60,60,W-120,380,30);k.fill();k.fillStyle='#fff';k.font='800 88px Poppins';k.fillText('Estreno',120,240);k.font='500 40px Poppins';k.fillText('Nuevo episodio cada viernes',120,310);
  ['Seguir viendo','Tecnología'].forEach((x,j)=>{k.fillStyle='#cfd8e6';k.font='700 36px Poppins';k.fillText(x,60,510+j*200);for(let i=0;i<6;i++){k.fillStyle=['#39c6ff','#2ee88a','#ffc53d','#c58bff','#ff7a59','#5d7bff'][(i+j*2)%6];k.globalAlpha=.85;k.beginPath();k.roundRect(60+i*250,530+j*200,220,124,18);k.fill();k.globalAlpha=1;if(j===0&&i===s){k.strokeStyle='#fff';k.lineWidth=10;k.stroke()}}});lc.t.needsUpdate=true}});
N('webcam',[0,4.2,0],[8,3.6,3],.25,.14,'azul',G=>{box(G,26,4,1.6,[0,2,-.8],'#0e1013',.3);lam(25,3,[0,1.9,.02],G,(k,w,h)=>{const l=k.createLinearGradient(0,0,w,0);l.addColorStop(0,'#2a6fd6');l.addColorStop(1,'#1aa6a0');k.fillStyle=l;k.fillRect(0,0,w,h)},40);
 const c=grupo(G,0,5.4,.4);box(c,2.4,.6,3.2,[0,-.9,-.8],'#16191d',.2);const cu=mesh(new THREE.CapsuleGeometry(1.25,4.4,8,24),mat('#1d2126',{roughness:.45}),null,c);cu.rotation.z=PI/2;
 aro(c,1,.14,[0,0,1.2],M.cromo);cil(c,.9,.9,.2,[0,0,1.15],'#0a0c0f').rotation.x=PI/2;const le=bol(c,.62,[0,0,1.1],mat('#1b3c6b',{metalness:.3,roughness:.05,clearcoat:1}));le.scale.z=.5;
 const led=bol(c,.16,[1.8,.3,1.08],RGB());for(const x of[-2.4,-1.9])cil(c,.07,.07,.1,[x,0,1.2],'#050608',{},8).rotation.x=PI/2;
 const ond=[...Array(3)].map(()=>{const m=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,side:2});return{q:aro(G,1,.03,[0,5.4,1.7],m,SIN),m}});
 return(t,u)=>{const on=u>.4;led.material.color.set(on?'#2ee88a':'#1b2028').multiplyScalar(on?3:1);ond.forEach(({q,m},i)=>{const v=(t*.6+i/3)%1;q.scale.setScalar(1+v*4);m.color.set(AZ).multiplyScalar(1.6);m.opacity=on?S(v*PI)*.7:0})}});
return R}
