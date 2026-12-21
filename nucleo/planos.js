// Escenas sin IA: elige una maqueta de la biblioteca y un rótulo para cada frase del guion.
// [id, nombre, grupo, peso, expresión]. Cuanto más concreta es la palabra, más peso.
const OBJ=require('./objetos');
const CAT=[
['placa','Placa madre','PC por dentro',6,/placas? (madre|base)|motherboard|tarjeta madre|\bplacas?\b/],
['pc','PC montado','PC por dentro',2,/computadoras?|ordenador(es)?|\bpc\b|\bequipo\b/],
['cpu','Procesador','PC por dentro',5,/procesador(es)?|\bcpu\b|\bchips?\b/],
['zocalo','Zócalo abierto','PC por dentro',8,/zócalo|socket/],
['contactos','Contactos del zócalo, de cerca','PC por dentro',8,/contactos|patitas|\bpines\b/],
['ram','Memoria RAM','PC por dentro',5,/\bram\b|\bmemorias?\b|\bddr\d?\b/],
['canales','Dos módulos, dos canales','PC por dentro',8,/doble canal|\bcanal(es)?\b|módulos?/],
['gpu','Tarjeta gráfica','PC por dentro',6,/gráficas?|\bgpu\b|videojuegos?|\bjuegos?\b|ventilador(es)?/],
['ssd','Disco SSD','PC por dentro',6,/\bssd\b|nvme|\bm\.2\b|\bdiscos?\b|almacena\w*/],
['chipset','Chipset','PC por dentro',8,/chipset/],
['vrm','VRM, la energía del procesador','PC por dentro',8,/\bvrm\b|bobinas?|amperios|voltajes?/],
['fuente','Fuente de alimentación','PC por dentro',6,/fuente|voltios?|vatios|enchuf\w+|electricidad|\bcorriente\b/],
['pcie','Ranura PCI Express','PC por dentro',8,/\bpci\b|express|carril(es)?|\branuras?\b/],
['bios','Chip de la BIOS','PC por dentro',8,/\bbios\b|\buefi\b/],
['pila','Pila de la placa','PC por dentro',7,/\bpilas?\b|en hora/],
['puertos','Puertos traseros','PC por dentro',6,/puertos?|\bhdmi\b|monitor(es)?|conector(es)?/],
['usb','Memoria USB','PC por dentro',7,/\bmemoria usb\b|pendrive|\busb\b/],
['luces','Luces de estado','PC por dentro',5,/lucecitas|luces|\bled\b/],
['arranque','La placa despierta','PC por dentro',6,/arran\w+|despiert\w+|primeros segundos/],
['disco_ram','Del SSD a la RAM','PC por dentro',7,/del disco a la memoria|carga\w* en (la )?memoria|copia\w* .*memoria/],
['escritorio','Pantalla de inicio','PC por dentro',8,/escritorio|\bpantallas?\b|\bmonitor\b|sistema operativo|\bwindows\b/],
['capas','Capas de la placa','PC por dentro',8,/\bcapas?\b|\bvías\b/],
['pistas','Pistas en zigzag','PC por dentro',9,/zigzag|\bpistas?\b|curvas?|misma distancia/],
['celdas','Cuadrícula de memoria','Dentro de los chips',7,/celdas?|cuadrícula|\bfilas?\b|columnas?|\bbits?\b/],
['celda_llena','Condensador que se llena','Dentro de los chips',6,/condensador(es)?|rellen\w+|\brecarga\w*/],
['celda_vacia','Condensador que se vacía','Dentro de los chips',6,/se escapa|\bfugas?\b|se vacían?|olvid\w+|se borra\w*|desaparec\w+|volátil/],
['transistores','Transistores','Dentro de los chips',7,/transistor(es)?|interruptor(es)?/],
['logica','Puerta lógica','Dentro de los chips',8,/puertas? lógicas?/],
['calculo','Cálculos','Dentro de los chips',5,/calcul\w+|\bsuma\w*|operacion(es)?|compar(ar|aciones)|instrucci\w+/],
['nucleos','Núcleos','Dentro de los chips',8,/núcleos?/],
['cache','Memoria caché','Dentro de los chips',9,/caché/],
['senal','Señal de reloj','Dentro de los chips',6,/gigahercios|\bghz\b|\bciclos?\b|frecuencia|señal(es)?|pulsos?/],
['router','Router','Internet',6,/router|\binternet\b|\bredes\b|\bred\b/],
['wifi','Ondas del wifi','Internet',7,/wi-?fi|\bondas?\b|antenas?|inalámbric\w+|bluetooth/],
['cable','Cable de red por dentro','Internet',6,/\bcables?\b|\bcobre\b|\bhilos?\b|ethernet/],
['velocidad','Prueba de velocidad','Internet',5,/megas|\bmbps\b|velocidad de (bajada|subida|internet|tu)|gigas? (por segundo|de fibra|contratad)/],
['fibra','Fibra óptica','Internet',7,/fibra( óptica)?|rayo de luz|\bláser\b|submarin\w+|\bocéanos?\b|fondo del mar/],
['servidor','Servidores','Internet',6,/servidor(es)?|\bnube\b|\bsatélites?\b|centros? de datos/],
['movil','Teléfono','Móvil y batería',6,/teléfonos?|móvil(es)?|celular(es)?|aplicaci\w+|\bapps?\b|\bgps\b|\bmapas?\b/],
['bateria','Batería','Móvil y batería',8,/baterías?|cargador(es)?|\blitio\b/],
['calor','Termómetro','Ideas generales',6,/\bcalor\b|\bcal(ie|e)nt\w+|temperaturas?|\bgrados\b|quemar\w*/],
['candado','Candado','Ideas generales',6,/segur(o|a|idad)\b|contraseñas?|\bvirus\b|hacker\w*|privacidad|protege\w*/],
['engranajes','Engranajes','Ideas generales',3,/funciona\w*|mecanismo|\bproceso\b|trabaj\w+/],
['lupa','Lupa','Ideas generales',3,/\bmira\b|fíjate|de cerca|\bbusca\w*|revis\w+|comprueb\w+|confírm\w+/],
['bombilla','Bombilla','Ideas generales',4,/\bideas?\b|\btrucos?\b|consejos?|recuerda/],
['boton','Botón de encendido','Ideas generales',7,/enc(ie|e)nd\w+|apag\w+|\bbotón\b|\bpulsa\w*/],
['reloj','Cronómetro','Ideas generales',4,/segundos?|minutos?|milisegundos|\btiempo\b|relojes|\breloj\b/],
['bien','Correcto','Ideas generales',3,/correct\w+|solución|\bmejor\b|\blisto\b/],
['mal','Error','Ideas generales',4,/error(es)?|\bfall\w+|problemas?|cortocircuito/],
['archivo','Documento','Ideas generales',5,/archivos?|documentos?|\bfotos?\b|\bguard\w+|\bdatos?\b/],
['dinero','Monedas','Ideas generales',5,/precios?|\bcuestan? (más|menos|mucho|poco|\d|lo)|barat\w+|\bcar(o|a|os|as)\b|dinero|compr(ar|as|es)\b/],
['pasos','Camino de pasos','Ideas generales',4,/\bprimero\b|\bsegundo paso\b|\bpasos?\b|por último/],
['barras','Comparación','Ideas generales',3,/más que|menos que|frente a|en cambio|\bdoble\b|\bmitad\b|duplica/],
...OBJ.map(x=>x.slice(0,5)),
// --- tarjetas gráficas y juegos
['gpu_heroe','Gráfica sola, girando','Tarjetas gráficas',5,null],['gpu_despiece','Gráfica desmontada','Tarjetas gráficas',5,/gráfica.* por dentro|desmont\w+ .*gráfica/],['gpu_cerca','Ventiladores de cerca','Tarjetas gráficas',5,null],['gpu_contraluz','Gráfica a contraluz','Tarjetas gráficas',5,null],
['gpu_chip','Chip y piezas que lo rodean','Tarjetas gráficas',9,/\bvram\b|memoria de vídeo|memoria de la gráfica/],['vram_llena','Memoria de vídeo llena','Tarjetas gráficas',10,/vram .*llen\w+|llen\w+ .*vram/],
['gpu_nucleos','Miles de núcleos','Tarjetas gráficas',9,/miles de núcleos/],['nucleos_rt','Núcleos de rayos','Tarjetas gráficas',10,/núcleos rt/],['nucleos_ia','Núcleos de IA','Tarjetas gráficas',10,/tensor|inteligencia artificial/],
['gpu_familia','Familia por niveles','Tarjetas gráficas',8,/\bgamas?\b|\bnivel(es)?\b/],['gpu_generaciones','Varias generaciones','Tarjetas gráficas',8,/generaci(ón|ones)/],['gpu_duelo','Dos gráficas, frente a frente','Tarjetas gráficas',5,null],
['gpu_medida','Gráfica y regla','Tarjetas gráficas',8,/gráficas? .*centímetros|centímetros .*gráficas?/],['gpu_cable','Cable de corriente de la gráfica','Tarjetas gráficas',5,null],['cuello','Pieza lenta que frena a otra','Objetos y comparaciones',9,/cuello de botella|la frena|esperando al procesador/],
['rayos','Trazado de rayos','Juegos',10,/ray tracing|trazado de rayos|rayos de luz/],['charco','Reflejo en un charco','Juegos',10,/charco|reflej\w+/],['pixeles','Pared de puntos','Juegos',8,/millones de puntos|píxel(es)?|resolución/],['juego','Juego en pantalla','Juegos',6,/\bjuegas?\b|\bfps\b|imágenes por segundo/],['tirones','Juego a tirones','Juegos',9,/tirones/],
['dlss','Imagen borrosa y nítida','Juegos',10,/\bdlss\b|\bfsr\b|\bxess\b/],['fotogramas','Fotogramas reales y de IA','Juegos',10,/generación de imágenes|fotogramas|imágenes inventadas/],['hercios','60 contra 200','Juegos',9,/\bhercios\b|\bhz\b/],
['mesa','Mesa de trabajo','Objetos y comparaciones',8,/mesa de trabajo/],['mesa_llena','Mesa llena','Objetos y comparaciones',8,/\bno caben?\b|se llena/],['almacen','Mesa y almacén','Objetos y comparaciones',9,/almacén/],['portatil','Portátil','Objetos y comparaciones',8,/portátil(es)?/],['portatil_vs','Portátil y gráfica de escritorio','Objetos y comparaciones',5,null],['caja_tienda','Caja de tienda','Objetos y comparaciones',6,null],['estantes','Estantería de tienda','Objetos y comparaciones',6,/\btiendas?\b/],
// --- procesadores
['cpu_heroe','Procesador solo, girando','Procesadores',5,null],['cpu_duelo','Dos procesadores, frente a frente','Procesadores',5,null],['cpu_familia','Procesadores por niveles','Procesadores',5,null],['nucleos_mixtos','Núcleos grandes y pequeños','Procesadores',9,/núcleos (grandes|híbridos|de 2 tipos)/],['nucleos_grandes','Núcleos de rendimiento','Procesadores',10,/núcleos de rendimiento/],['nucleos_chicos','Núcleos eficientes','Procesadores',10,/núcleos (eficientes|pequeños)/],['nucleos_iguales','Núcleos iguales, con 2 tareas','Procesadores',9,/\bhilos? de (ejecución|procesador)/],['cache_piso','Caché en otra planta','Procesadores',11,/v-cache|caché extra|x3d/],['cocina','Cocina con la nevera al lado','Objetos y comparaciones',8,/cociner[oa]|nevera|\bcocina\w*/],['tienda_lejos','La tienda queda lejos','Objetos y comparaciones',9,/tienda de la esquina|salir a la calle/],['render','Una escena 3D, dos velocidades','Procesadores',9,/blender|escena en 3d|renderiz\w+/],['zocalo_anios','Un zócalo, varios procesadores','Procesadores',9,/mismo zócalo|otro zócalo|misma placa/],
// --- cuadros de texto del formato horizontal
...[['c_frase','Frase con palabra clave'],['c_cifra','Cifra que cuenta'],['c_pregunta','Pregunta'],['c_aviso','Aviso'],['c_lista','Lista'],['c_compara','Comparación'],['c_grafico','Gráfico de barras'],['c_desglose','Nombre por trozos'],['c_flujo','Pasos con flechas'],['c_tiempo','Línea de tiempo'],['c_pantallas','Pantallas a escala'],['c_ficha','Ficha con opciones']].map(([i,n])=>[i,n,'Cuadros de texto',0,null]),
['numero','Cifra grande','Texto',1,null],['pregunta','Pregunta','Texto',1,null],['texto','Frase destacada','Texto',0,null]];
// qué escribir en «Elementos» para cada imagen que los usa, y para qué sirve. Todo se puede cambiar: ninguna depende de un tema
const INFO={
c_frase:['Una idea corta. Pon entre *asteriscos* la palabra que va en la caja.'],c_cifra:['Un número que sube hasta su valor. El rótulo pequeño sale debajo.'],c_pregunta:['Una pregunta para el espectador.'],c_aviso:['Una advertencia. El rótulo pequeño cambia la etiqueta «OJO».'],
c_lista:['De 2 a 6 puntos, uno por línea.','Texto | detalle'],c_compara:['De 2 a 4 cosas frente a frente. El rótulo pequeño cambia la etiqueta «VS».','Nombre | dato | detalle. Con + delante, la que gana'],c_grafico:['Barras con valores reales. Pon la fuente en el rótulo pequeño.','Nombre | 87 FPS. Añade | gana para destacarla'],c_desglose:['Explica un nombre o unas siglas por trozos.','Trozo | qué significa'],c_flujo:['Un proceso, paso a paso.','Paso | detalle'],c_tiempo:['Fechas o etapas en orden.','2018 | qué pasó | detalle'],c_pantallas:['Tamaños dibujados a escala.','Nombre | dato | tamaño del 1 al 100'],c_ficha:['Un título y sus opciones, con visto o cruz.','Opción | detalle. Con - delante, una cruz'],
gpu_heroe:['Una gráfica girando. El color cambia el modelo.'],gpu_despiece:['La gráfica se separa por capas.'],gpu_cerca:['Los ventiladores, de cerca.'],gpu_contraluz:['Plano oscuro, para presentar.'],gpu_chip:['Un chip y 8 piezas que le mandan datos.','1.ª línea: chip. 2.ª: piezas'],vram_llena:['Las piezas se llenan hasta ponerse en rojo.','1.ª línea: chip. 2.ª: piezas'],gpu_nucleos:['Cientos de núcleos a la vez.'],nucleos_rt:['Solo se encienden los núcleos de rayos.'],nucleos_ia:['Solo se encienden los núcleos de IA.'],
gpu_familia:['De 2 a 5 gráficas, de menor a mayor.','Un nombre por línea'],gpu_generaciones:['De 2 a 5 gráficas en fila.','Un nombre por línea'],gpu_duelo:['Dos o tres gráficas enfrentadas.','Un nombre por línea'],gpu_medida:['El rótulo grande es la medida.'],gpu_cable:['El conector entra en la tarjeta.'],
cpu_heroe:['Un procesador girando, con su nombre grabado. El color cambia el modelo.','Nombre. Con « / » pasa a otra línea'],cpu_duelo:['Dos o tres procesadores enfrentados.','Nombre, o «Nombre: cartel», uno por línea'],cpu_familia:['De 2 a 4 procesadores, de menor a mayor.','Un nombre por línea'],nucleos_mixtos:['Los 8 grandes y los 16 pequeños, a la vez.'],nucleos_grandes:['Solo trabajan los grandes.'],nucleos_chicos:['Solo trabajan los pequeños.'],nucleos_iguales:['8 iguales, con 2 tareas cada uno.'],cache_piso:['Una capa de memoria entra bajo los núcleos.','1.ª línea: arriba. 2.ª: abajo'],cocina:['Comparación: lo que tienes a mano.','1.ª línea: nevera. 2.ª: tienda'],tienda_lejos:['Comparación: ir a buscar algo lejos.','1.ª línea: nevera. 2.ª: tienda'],render:['La misma imagen, creada a dos ritmos.','Nombre | puntos'],zocalo_anios:['Los procesadores entran por turnos en el zócalo.','Un texto por línea. Con - delante, no encaja'],
cuello:['Algo lento hace esperar a algo rápido.','1.ª línea: pieza lenta. 2.ª: cartel'],rayos:['Rayos de luz que rebotan en objetos.'],charco:['Una calle reflejada en el suelo.','Texto del letrero'],pixeles:['Una imagen que se forma punto a punto.'],juego:['Un juego en el monitor. El rótulo grande son los FPS.'],tirones:['El juego se para a ratos, con su gráfica.','1.ª línea: cifra buena. 2.ª: cifra mala'],dlss:['Antes y después, con una línea que se mueve.','1.ª línea: izquierda. 2.ª: derecha'],fotogramas:['Imágenes en fila. El rótulo grande dice cuántas se añaden, de 1 a 3.','1.ª línea: originales. 2.ª: añadidas'],hercios:['Un punto rápido y otro lento.','1.ª línea: rápido. 2.ª: lento'],
mesa:['Comparación: lo que cabe a mano.','1.ª línea: cartel de la mesa. 2.ª: almacén. Después, las cajas'],mesa_llena:['No cabe más y se cae.','1.ª línea: cartel de la mesa. 2.ª: almacén. Después, las cajas'],almacen:['Ir a buscar algo lejos.','1.ª línea: cartel de la mesa. 2.ª: almacén. Después, las cajas'],portatil:['Un portátil y su chip.','Texto del chip'],portatil_vs:['Portátil frente a ordenador de mesa.','1.ª línea: portátil. 2.ª: escritorio'],caja_tienda:['La caja de un producto.','Nombre, reclamo, pie y las dos cajas de los lados'],estantes:['Una tienda con 9 cajas.','Producto | dato']};
for(const x of OBJ)INFO[x[0]]=[x[5],x[6]];
const CON=new Set(['placa','cpu','ram','gpu','ssd','router','movil','bateria','fuente','chipset']);
const ALT={gpu:['gpu_heroe','gpu','gpu_despiece','gpu_contraluz','gpu_cerca','gpu_duelo'],texto:['texto'],ram:['ram','canales'],router:['router','wifi'],cpu:['cpu','zocalo']};
const MOV=new Set(['bateria','movil']);
const UNI=[['voltios?','V'],['vatios','W'],['amperios','A'],['gigahercios','GHz'],['ghz','GHz'],['mbps','Mbps'],['gbps','Gbps'],['milisegundos','ms'],['segundos?','s'],['minutos?','min'],['horas?','h'],['grados','°C'],['gigabytes','GB'],['megabytes','MB'],['kilómetros','km'],['centímetros','cm'],['metros','m'],['%','%']];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
// cifra principal de una frase: «más de 100 amperios» → «+100 A»
function cifra(f){const dos=f.match(/(\d+) o (\d+) (voltios|vatios|gigas|megas)/i);if(dos)return`${dos[1]} o ${dos[2]} ${{voltios:'V',vatios:'W',gigas:'GB',megas:'Mbps'}[dos[3].toLowerCase()]}`;const m=f.match(/(más de |menos de )?(\d[\d.,]*\d|\d)\s?(%|[a-záéíóúñ]+)?(\s(?:de\s)?(?:millones|veces|ciclos|carriles|capas|contactos|núcleos))?/i);if(!m)return null;let u=m[3]||'',n=m[2];if(+n.replace(/\D/g,'')<3&&!/%/.test(u)&&!UNI.some(([a])=>RegExp(`^${a}$`,'i').test(u)))return null;const q=UNI.find(([a])=>RegExp(`^${a}$`,'i').test(u));if(q)u=q[1];else if(/^(y|o|a|de|en|por|que|se|es|para|con|u|al)$/i.test(u))u='';let s=(m[1]?/más/i.test(m[1])?'+':'−':'')+n+(u?(u==='%'?' %':' '+u):'');return s.length<=17?s:(m[1]?/más/i.test(m[1])?'+':'−':'')+n}
const limpia=s=>s.replace(/[¿?¡!«»".,:;]/g,'').trim();
// trozo más significativo de una frase, para las tarjetas de texto
function titular(f){const t=f.replace(/[¿¡«»"]/g,'').split(/[,:;.?!]/).map(x=>x.trim()).filter(x=>x.length>2);const b=t.filter(x=>x.length<=34).sort((a,b)=>b.length-a.length)[0]||t[0]||f;const p=b.split(/\s+/);let s='';for(const w of p){if((s+' '+w).trim().length>34)break;s=(s+' '+w).trim()}return cap(s.replace(/\s+(y|o|de|la|el|los|las|que|en|a|con|por|para|un|una|se|tu|su|es|al|del)$/i,''))}
function candidatos(f){const l=f.toLowerCase(),r=[];for(const[id,,,peso,re]of CAT){if(!re)continue;const m=l.match(re);if(m)r.push({id,peso,i:m.index,w:m[0]})}return r}
// frases que se entienden mejor en un cuadro: avisos, enumeraciones y barras con dos o más valores
const cuadroDe=f=>{const lim=f.replace(/[¿?¡!«».]/g,'').trim();if(/^(pero |y )?(ojo|cuidado|atención|una advertencia)\b/i.test(lim))return{v:'c_aviso',t:'',d:titular(lim.replace(/^(pero |y )?(ojo|cuidado|atención|una advertencia)[,:]?\s*(que )?/i,'')),c:'ambar'};
 const m=lim.match(/^([^:]{0,60}):\s*(.+)$/),cola=m?m[2]:null;if(cola){const it=cola.split(/,\s*(?:y |e |o |u )?|\s(?:y|e|o|u)\s/).map(x=>x.trim()).filter(Boolean);if(it.length>=3&&it.length<=6&&it.every(x=>x.length<=34&&x.split(' ').length<=5))return{v:'c_lista',t:'',d:cap(m[1].split(',').pop().trim()).slice(0,60),c:'ambar',i:it.map(x=>cap(x)+'@'+x.split(' ').pop())}}return null};
// antes: cuántas veces ha salido ya cada imagen en los capítulos anteriores
// marca con asteriscos la palabra más larga, que saldrá en una caja
const clave=s=>{const p=s.split(' '),m=p.reduce((a,x,i)=>x.length>p[a].length?i:a,0);return p.map((x,i)=>i===m?`*${x}*`:x).join(' ').slice(0,60)};
function sugerir(frases,{antes={},largo=false}={}){const tema={};frases.forEach(f=>candidatos(f).forEach(c=>tema[c.id]=(tema[c.id]||0)+c.peso));const chip=(tema.ram||0)+(tema.celdas||0)+(tema.ssd||0)>=10,onda=(tema.wifi||0)>=12,vidrio=(tema.fibra||0)>=12;const cambia=c=>({...c,id:vidrio&&c.id==='cable'?'fibra':onda&&c.id==='senal'?'wifi':!chip&&c.id==='celda_vacia'?'mal':!chip&&c.id==='celda_llena'?'engranajes':c.id});const esMovil=(tema.bateria||0)+(tema.movil||0)>14;const jefe=Object.entries(tema).filter(([k])=>!['engranajes','lupa','bien','mal','reloj','numero'].includes(k)).sort((a,b)=>b[1]-a[1])[0]?.[0];const usado={...antes},out=[];let ant=null,paso=0;
 frases.forEach((f,k)=>{const cs=candidatos(f).map(cambia).map(c=>({...c,p:c.peso+Math.min(3,(tema[c.id]||0)/8)-(c.id===ant?4.5:0)-(usado[c.id]||0)*1.1-(esMovil&&!MOV.has(c.id)&&['celda_llena','fuente'].includes(c.id)?4:0)})).sort((a,b)=>b.p-a.p);const n=cifra(f);let c=cs[0],id;
  if(k===0&&jefe&&cs.some(x=>x.id===jefe))c=cs.find(x=>x.id===jefe);if(c&&c.p>-.5)id=c.id;else if(n)id='numero';else if(/\?\s*$/.test(f))id='pregunta';else if(cs.length)id=cs[0].id;else id=jefe&&ant!==jefe&&(usado[jefe]||0)<4&&k%2?jefe:'texto';
  if(id==='texto'&&ant==='texto'&&jefe)id=jefe;if(largo&&ALT[id])id=[...ALT[id]].sort((a,b)=>(usado[a]||0)-(usado[b]||0)+(a===ant?9:0)-(b===ant?9:0))[0];if(largo&&(usado[id]||0)>=3&&!/numero|pregunta|texto/.test(id))id=n?'numero':'texto';const pl={v:id,t:'',d:'',c:'ambar'};if(/^(primero|segundo|tercero|después|luego|por último|al final)\b/i.test(f)&&!/^(por eso)/i.test(f)){paso++}
  const mal=/\b(nunca|error|problema|fall\w+|pierd\w+|escapa|quem\w+|borra\w*|mal|olvid\w+|vac[ií]a\w*|desaparec\w+)\b/i.test(f),bien=/\b(correct\w+|solución|mejor|protege\w*|conserva|guarda\w*)\b/i.test(f);pl.c=mal?'rojo':bien?'verde':k%3===1?'azul':'ambar';
  if(largo&&id==='gpu_duelo')pl.i=['Una','Otra'];if(id==='numero'){pl.d=n||'';if(largo)pl.t=titular(f.replace(n||'',''))}else if(largo&&id==='texto')pl.d=clave(titular(f));else if(id==='texto'||id==='pregunta')pl.d=titular(f);else if(n){pl.d=n;pl.t=CON.has(id)?CAT.find(x=>x[0]===id)[1].split(',')[0].toUpperCase().slice(0,24):''}else if(c&&c.id===id&&c.w.length>3&&!['engranajes','lupa','bien','mal','pc','boton','reloj','pasos','bombilla','archivo'].includes(id))pl.d=cap(limpia(c.w)).slice(0,18);
  usado[id]=(usado[id]||0)+1;ant=id;if(largo){const au=cuadroDe(f);if(au&&!(au.v==='c_aviso'&&(usado.c_aviso||0)>=3)){usado[id]--;usado[au.v]=(usado[au.v]||0)+1;ant=au.v;return out.push(au)}}out.push(pl)});return out}
const codigo=plan=>`// Escena de la biblioteca, sin IA. Se cambia en «Planos», dentro de la aplicación.\nexport default E=>E.montar(${JSON.stringify({biblioteca:1,planos:plan},null,1)});\n`;
const leerPlan=js=>{const m=String(js||'').match(/E\.montar\((\{[\s\S]*\})\);?\s*$/);if(!m)return null;try{const p=JSON.parse(m[1]);return Array.isArray(p.planos)?p.planos:null}catch{return null}};
const IDS=new Set(CAT.map(c=>c[0]));
const uno=p=>{const r={v:IDS.has(p.v)?p.v:'texto',t:String(p.t||'').slice(0,80),d:String(p.d||'').slice(0,90),c:['ambar','rojo','verde','azul'].includes(p.c)?p.c:'ambar'};if(Array.isArray(p.i)&&p.i.length)r.i=p.i.slice(0,9).map(x=>String(x).slice(0,90));if(p.sigue)r.sigue=1;if(p.en)r.en=String(p.en).slice(0,30);return r};
const limpiar=(plan,n)=>{const r=(plan||[]).slice(0,n).map(p=>{const q=uno(p);if(Array.isArray(p.mas)&&p.mas.length)q.mas=p.mas.slice(0,7).map(uno);return q});while(r.length<n)r.push({v:'texto',t:'',d:'',c:'ambar'});return r};
// reparto completo: varias imágenes por frase, cuadros de texto y sin repetir
const dirigir=(frases,o)=>require('./director').dirigir(frases,{candidatos,cifra,CAT},o);
module.exports={dirigir,CAT:CAT.map(([id,nombre,grupo])=>({id,nombre,grupo,uso:INFO[id]?.[0]||'',ayuda:INFO[id]?.[1]||''})),sugerir,codigo,leerPlan,limpiar,cifra,titular};
// título, descripción, etiquetas y titular para un guion pegado a mano
module.exports.datosDe=(guion,formato)=>{const ls=guion.split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('#')),f=ls.join(' ').match(/[^.?!]+[.?!]?/g)||[],c=(f[0]||'Vídeo').trim().replace(/[.]$/,'');let ti=c;if(ti.length>70)ti=ti.slice(0,67).replace(/\s+\S*$/,'')+'…';const te={};ls.forEach(l=>candidatos(l).forEach(x=>te[x.id]=(te[x.id]||0)+x.peso));const et=Object.entries(te).sort((a,b)=>b[1]-a[1]).map(([k])=>CAT.find(x=>x[0]===k)).filter(x=>!/generales|Texto/.test(x[2])).slice(0,5).map(x=>x[1].split(',')[0].toLowerCase());
 const p=titular(titular(c).split(' ').slice(0,5).join(' ')).split(' '),m=Math.ceil(p.length/2);return{titulo:ti,descripcion:f.slice(0,2).join('').trim()+(formato==='largo'?'':'\n\n#Shorts #tecnologia #computadoras'),etiquetas:[...new Set([...et,'tecnología','cómo funciona','computadoras'])],fuentes:[],miniatura:(p.slice(0,m).join(' ')+(p.length>m?`\n*${p.slice(m).join(' ')}*`:'')).toUpperCase()}};
