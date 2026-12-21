const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));let G=null;
function groups(T){const o=[];for(const f of T.f){let c=[];const fl=()=>{if(c.length)o.push(c);c=[]};for(const w of f.words){const n=c.reduce((s,x)=>s+x.w.length+1,0)+w.w.length;if(c.length&&(n>19||c.length>=4))fl();c.push(w);if(/[,.?:]$/.test(w.w))fl()}fl()}return o.map((g,i)=>({g,a:i?g[0].a-.03:-1,b:o[i+1]?Math.min(o[i+1][0].a-.03,g[g.length-1].b+.5):99}))}
export function reiniciar(){G=null}
export function overlay(g,W,H,t,L,pj,T){G=G||groups(T);const an=W>H,k=W/(an?1920:1080);g.save();g.scale(k,k);const w=an?1920:1080,h=an?1080:1920;
 // etiquetas
 for(const l of L){if(l.cuadro){l.cuadro(g,t);continue}const a=cl(l.a??1);if(a<=.01)continue;let[x,y]=l.fix?[w/2*k,h*(an?.30:.33)*k]:pj(l.p);x/=k;y/=k;g.globalAlpha=a;const s=.8+.2*a;
  if(l.dot){g.save();g.translate(x,y-34);g.scale(s,s);g.fillStyle='rgba(8,14,20,.82)';g.strokeStyle=l.c;g.lineWidth=6;g.beginPath();g.arc(0,0,38,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 40px Poppins';if(l.ok){g.strokeStyle='#2ee88a';g.lineWidth=9;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-15,1);g.lineTo(-4,13);g.lineTo(17,-12);g.stroke()}else g.fillText(l.n||'',0,3);g.restore();continue}
  const px=x,py=y;if(!l.fix){x+=(l.dx||0)*w;y+=(l.dy||0)*h}else{x+=(l.dx||0)*w;y+=(l.dy||0)*h}
  g.font='700 30px Poppins';const w1=g.measureText(l.t).width+(l.x||l.ok?46:0);const f2=l.big?76:62;g.font=`800 ${f2}px Poppins`;let f3=f2;const w2=l.b?g.measureText(l.b).width:0;const bw=Math.max(w1,w2)+60,bh=l.b?f2+(l.t?84:48):76;x=cl(x,bw/2+50,w-bw/2-50);y=cl(y,an?40+bh/2:h*.21+bh/2,h*(an?.82:.79)-bh/2);
  if(l.ring){g.strokeStyle=l.c;g.lineWidth=7;g.beginPath();g.arc(px,py,46+6*Math.sin(t*9),0,7);g.stroke()}
  if(l.line){g.strokeStyle=l.c;g.lineWidth=5;g.lineCap='round';const dx=x-px,dy=y-py,d=Math.hypot(dx,dy)||1,r=l.ring?50:0;g.beginPath();g.moveTo(px+dx/d*r,py+dy/d*r);g.lineTo(px+dx*a,py+dy*a);g.stroke();if(!l.ring){g.fillStyle=l.c;g.beginPath();g.arc(px,py,11,0,7);g.fill()}}
  g.save();g.translate(x,y);g.scale(s,s);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=26;g.shadowOffsetY=8;g.fillStyle='rgba(9,15,21,.9)';g.beginPath();g.roundRect(-bw/2,-bh/2,bw,bh,22);g.fill();g.shadowColor='transparent';g.strokeStyle=l.c;g.lineWidth=5;g.stroke();g.textAlign='center';g.textBaseline='alphabetic';g.font='700 30px Poppins';g.fillStyle=l.b?'#c4d2dc':'#fff';const ic=l.x||l.ok?23:0;const ty=l.b?-bh/2+47:11;g.fillText(l.t,ic,ty);
  if(ic){const ix=-w1/2+14,iy=ty-11;g.strokeStyle=l.c;g.lineWidth=7;g.lineCap=g.lineJoin='round';g.beginPath();if(l.ok){g.moveTo(ix-11,iy);g.lineTo(ix-3,iy+9);g.lineTo(ix+12,iy-10)}else{g.moveTo(ix-10,iy-10);g.lineTo(ix+10,iy+10);g.moveTo(ix+10,iy-10);g.lineTo(ix-10,iy+10)}g.stroke()}
  if(l.b){g.font=`800 ${f2}px Poppins`;g.fillStyle=l.c;g.fillText(l.b,0,bh/2-30)}g.restore()}
 g.globalAlpha=1;
 // subtítulos palabra a palabra
 const cu=L.some(l=>l.cuadro);const c=G.find(x=>t>=x.a&&t<x.b);if(c){let fs=an?66:84;g.textBaseline='alphabetic';g.textAlign='left';const sp=()=>g.measureText(' ').width*1.6;let tw;do{g.font=`800 ${fs}px Poppins`;tw=c.g.reduce((s,x)=>s+g.measureText(x.w).width,0)+sp()*(c.g.length-1);if(tw>w-130)fs-=4}while(tw>w-130);
  let x=(w-tw)/2;const y=an?h*.925:h*.165;const pop=cl((t-c.a)/.1);g.lineJoin='round';for(const q of c.g){const nx=c.g[c.g.indexOf(q)+1];const on=t>=q.a-.03,now=on&&t<(nx?nx.a-.03:q.b+.02);const ww=g.measureText(q.w).width;g.save();g.translate(x+ww/2,y+(1-pop)*14);const z=now?1.06:1;g.scale(z,z);g.globalAlpha=(on||cu?1:.42)*pop;g.strokeStyle='rgba(6,12,18,.88)';g.lineWidth=17;g.strokeText(q.w,-ww/2,0);g.fillStyle=now?'#ffc53d':on||!cu?'#fff':'#8d9ca6';g.fillText(q.w,-ww/2,0);g.restore();x+=ww+sp()}}
 g.restore()}
