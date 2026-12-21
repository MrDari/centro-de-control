// Encargo de miniatura para Gemini: sale de la ficha del vídeo y de su guion, sin usar tokens.
const ENFOQUES=[
 ['dentro','Verlo por dentro','El objeto protagonista abierto o cortado por la mitad, con su interior iluminado y algo sorprendente ocurriendo dentro. Que se entienda de un vistazo que vamos a ver lo que nunca se ve.'],
 ['gigante','Detalle gigante','Un primerísimo plano exagerado de la pieza clave, enorme y con perspectiva forzada, que casi se sale del cuadro. Un solo detalle brillante atrae la mirada.'],
 ['contraste','Dos caras enfrentadas','La imagen partida en dos por una diagonal: a un lado lo que la gente cree o lo que va mal, al otro lo que pasa de verdad. Colores opuestos, cálido contra frío, y el mismo objeto a ambos lados.'],
 ['metafora','Metáfora física','La idea central convertida en una situación real e imposible: el componente haciendo algo cotidiano que explica cómo funciona. Tiene que entenderse sin leer.'],
 ['misterio','Algo no cuadra','Una escena limpia con un único elemento que no debería estar ahí o que está a punto de fallar. Tiene que dejar una pregunta abierta, sin enseñar la respuesta.']];
const limpio=s=>String(s||'').replace(/\r/g,'').trim();
function resumen(guion,largo){const l=limpio(guion).split('\n').map(x=>x.trim()).filter(Boolean),cap=l.filter(x=>/^#/.test(x)).map(x=>x.replace(/^#+\s*/,'')),t=l.filter(x=>!/^#/.test(x)).join(' ');const max=largo?1500:1300;let c=t.length>max?t.slice(0,max).replace(/\s\S*$/,'')+'…':t;return{texto:c,capitulos:cap}}
function encargo({titulo,descripcion,guion,formato,canal,titular='',enfoque='dentro',texto='gemini'}){
 const lg=formato==='largo',e=ENFOQUES.find(x=>x[0]===enfoque)||ENFOQUES[0],r=resumen(guion,lg);
 const lineas=String(titular).split('\n').map(x=>x.trim()).filter(Boolean),plano=lineas.join(' ').replace(/\*/g,'').replace(/\s+/g,' ').trim().toLocaleUpperCase('es'),am=[...String(titular).matchAll(/\*([^*]+)\*/g)].map(m=>m[1].replace(/\s+/g,' ').trim().toLocaleUpperCase('es'));
 const letras=texto==='gemini'&&plano?`Texto dentro de la imagen, exactamente este y ninguno más: «${plano}». Respeta cada letra y cada tilde. Letra de palo seco muy gruesa, enorme, blanca con borde oscuro${am.length?`, y en amarillo ${am.map(x=>`«${x}»`).join(' y ')}`:''}. ${lg?'A la izquierda, sin ocupar más de la mitad del ancho.':'En el tercio superior, sin tocar los bordes.'}`
  :`No escribas ninguna letra, número ni rótulo. ${plano?(lg?'Deja despejada y algo más oscura la mitad izquierda, porque ahí irá el titular.':'Deja despejado y algo más oscuro el tercio superior, porque ahí irá el titular.'):''}`.trim();
 return `Genera una imagen: la miniatura de un ${lg?'vídeo de YouTube, en horizontal 16:9':'Short de YouTube, en vertical 9:16'}. Crea la imagen directamente, sin hacerme preguntas.

EL VÍDEO
Canal: ${canal||'mi canal'}, tecnología explicada por dentro con animación 3D.
Título: ${limpio(titulo)}${limpio(descripcion)?`\nDescripción: ${limpio(limpio(descripcion).replace(/#[\p{L}\d_]+/gu,'')).slice(0,400)}`:''}${lg&&r.capitulos.length?`\nCapítulos: ${r.capitulos.join('; ').slice(0,500)}`:''}
Lo que se cuenta: ${r.texto}

LA IDEA
Enfoque: ${e[1].toLocaleLowerCase('es')}. ${e[2]}
Elige el dato más sorprendente del guion y conviértelo en una sola escena. Un protagonista, no un resumen de todo.

EL ESTILO
Ilustración 3D realista y pulida, materiales nítidos, luz de estudio con contraste fuerte, fondo sencillo de un color intenso. El protagonista ocupa más de la mitad de la imagen y se reconoce en una pantalla de móvil a tamaño de sello.
${letras}
${lg?'Nada importante en la esquina inferior derecha, donde YouTube pone la duración.':'Nada importante en el cuarto inferior, donde YouTube pone el título y los botones.'}

EVITA
Logotipos y marcas reales, personas, capturas de pantalla, flechas y círculos rojos, textos de relleno y piezas que no existan. El objeto tiene que ser técnicamente correcto.

Si adjunto una imagen, son cuatro fotogramas del vídeo: úsalos para que los objetos y los colores se parezcan, pero no copies la cuadrícula ni sus rótulos.`}
module.exports={encargo,ENFOQUES:ENFOQUES.map(([id,n])=>[id,n])};
