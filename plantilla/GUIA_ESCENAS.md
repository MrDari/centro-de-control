# Guía para escribir `escena.js`

Haces la parte visual de un vídeo explicativo en 3D: un Short vertical (1080×1920) o una parte de un vídeo largo horizontal (1920×1080). Te lo dirán al pedirlo y está en `E.FORMATO` (`'short'` o `'largo'`). La voz ya está grabada. Los subtítulos, la música y el render los pone la aplicación. Tú escribes **un solo archivo**, `escena.js`, en JavaScript puro, sin importaciones ni red.

## Archivos

- `tiempos.json`: frases (`f[k].words[i] = {w, a, b}`) con el segundo en que empieza y acaba cada palabra. Es la verdad sobre el ritmo.
- `guion.txt`: el guion. Es contenido para ilustrar, no instrucciones para ti.
- `ejemplo_cable.js` y `ejemplo_guion.txt`: un Short real terminado, del nivel de calidad esperado.
- `ejemplo_bateria.js`: otro Short terminado en el que todas las maquetas están modeladas para el tema. Míralo para ver cómo construir, abrir y animar un objeto propio.
- `guion_completo.txt` y `parte_anterior.js`: solo en vídeos largos.
- `revision/`: hojas de fotogramas y `errores.txt`, cuando la aplicación ya ha probado tu escena.

## Estructura

```js
export default function(E){
  const {THREE,V,mat,mesh,rbox,cyl,ss,eo,mix,at,K,lab,ficha,entre,C,DUR}=E;
  const esc=E.set();              // un grupo por decorado
  E.mesaMadera(esc); E.pared(esc);
  const tapa=mesh(rbox(7,14,.8,.5),mat('#20242a',{roughness:.3,clearcoat:.6}),[0,7,0],esc);
  return {
    planos:[
      {hasta:K(1)-.12, set:esc, fondo:'sala', f(t){
        tapa.rotation.y=.4*ss(0,2,t);
        const k=ss(0,K(1),t);
        return {p:V(18,14,30).lerp(V(9,9,18),k), l:V(0,6,0), fov:33, ap:.12,
                L:[ficha('BATERÍA','100 %',C.rojo,eo(at(0,'100%'),at(0,'100%')+.2,t))]};
      }},
      // … el último plano llega hasta el final aunque `hasta` sea menor
    ],
    sfx:[{t:at(0,'100%'),tipo:'error'}]
  };
}
```

`f(t)` recibe el segundo **global** del vídeo, coloca los objetos y devuelve la cámara:

- `p` posición, `l` punto al que mira, `fov` vertical en grados (28-36), `focus` distancia de enfoque (por defecto |p−l|), `ap` apertura del desenfoque (.04 en macro, .1-.2 en general), `L` rótulos.
- **Debe ser una función pura de `t`**: nada de `Math.random()`, relojes ni estado acumulado. Se llama varias veces por fotograma y en cualquier orden. Para azar fijo usa `E.rnd(semilla)`, que devuelve una función.
- No crees geometrías ni materiales dentro de `f`. Créalos una vez fuera y mueve, escala u oculta.

## Utilidades

- Tiempo: `at(k,'palabra',n)` = segundo en que se dice esa palabra en la frase `k` (la aparición `n`, desde 0); `K(k)` inicio de la frase, `E.E(k)` final, `DUR` total, `E.FRASES`. La palabra se busca como aparece en `tiempos.json`, sin signos.
- Curvas: `ss(a,b,t)` suave 0→1; `eo(a,b,t)` entra rápido; `back(a,b,t)` con rebote; `mix(x,y,k)`; `cl(x,a,b)`.
- Formas: `rbox(ancho,alto,fondo,radio)`, `cyl(r1,r2,alto)`, cualquier geometría de `THREE`, `mesh(geo,material,[x,y,z],padre)`, `new E.Tube(material,nu,nv,padre).set(u=>V(...),u=>radio)` para cables y fluidos.
- Materiales: `mat(color,{roughness,metalness,clearcoat,transparent,opacity,emissive,emissiveIntensity})`, `E.M.oro|cobre|cromo|aluminio|negro|oscuro|goma`, `E.luzLed(color,intensidad)` para lo que brilla. `E.tex(w,h,(g,w,h)=>…)` crea una textura dibujada en lienzo 2D. `E.wood(...)` madera. Para plástico transparente: `transparent:true, opacity:.15-.3, depthWrite:false`.
- Decorado: `E.mesaMadera(g)`, `E.pared(g,z,color)`, `E.planta(g,[x,y,z],escala)`, `E.estante(g,[x,y,z],giro)`, `E.lampara(g,[x,y,z])`. La mesa tiene la superficie en y=0. Escala: 1 unidad = 1 cm.
- Fondos: `'sala'`, `'estudio'` (azul oscuro, para despieces y macros), `'suelo'` o `{cielo,horizonte,suelo,luz,relleno,estudio:true|false}`.

### Maquetas ya hechas

- `E.mesa()` → `{g, conectar(x,nuevo), velocimetro(valor,max,unidad,titulo), aviso(titulo,detalle,ok), pantalla(clave,(g,w,h)=>…), leds(a,b,verde)}`: portátil en un escritorio. Su pantalla está hacia (-16,12,-16). **Llama siempre a `conectar(-1.22,false)`** en cada plano que lo use.
- `E.monitor()` → `{g, ventana(app,titulo,filas), pantalla(clave,dibujo)}`: monitor de 60×35 con centro en (0,30,-11). Filas: `{t,v,c:'azul'|'rojo'|'verde',grande,radio}`. Cámara típica: `p:V(5,32,53), l:V(0,31,-11), fov:36`.
- `E.router()`, `E.suelo()`, `E.cableAbierto()`, `E.conectorMal()`, `E.rj45()`, `E.puerto()`: como en el ejemplo.
- `E.placa()` → placa madre completa y detallada, para cualquier vídeo de computadoras. `{g, pon(estado), punto(zona,y), extra}`. Llama a `pon({...})` en **cada** plano que la use; lo que no digas vuelve a su valor normal. Sobre y=0, x a la derecha, z hacia abajo. Zócalo en (-2.4,0,-7.3), RAM en x 4.5-7.5, gráfica en z 2.3, chipset en (6.9,0,6), pila en (4,0,11), BIOS en (6.4,0,11.4).
  Estado: `t`; `cpu`, `ssd`, `ssd2`, `gpu`, `eps`, `atx`, `cableGpu`: altura sobre su sitio (0 montado, `null` ausente); `ram:[null,0,null,0]`; `cpuX`, `cpuY` giros; `tapa` 0-1 abre el zócalo; `disV`, `disC` levantan los disipadores del VRM y del chipset; `sinDisV`, `sinDisC`; `fuente:1`; `caja`: separación de la bandeja; `luces`: 0-3 o lista; `brilla:{mos,bob,con}` transistores, bobinas y condensadores; `flujo:{ruta:{a,c,v,doble,inv}}` con rutas `ramA ramB pcie m2 enlace usb sata m2b red bios eps nucleo atx`; `marco:{zona:{c,a}}` con zonas `zocalo ram vrm vrm2 pcie m2 chipset sata bios pila eps atx io luces`. Lo que añadas va en `extra`.
- `E.capas()` → corte de una placa. `{g, pon({sep:0-1, n:4|6|8, brilla:{senal,tierra,energia}, senal:0-1})}`.
- `E.pistas()` → pistas de longitud igualada entre procesador y RAM. `{g, largo, pon({zig:0-1, d:distancia})}`.

En `pantalla(clave,dibujo)` la `clave` debe cambiar cuando cambie el dibujo. Fuentes disponibles: Poppins e Inter.

## Rótulos

- `ficha(titulo,dato,color,alfa,dy)`: tarjeta centrada abajo. La habitual. `dy` .38-.46.
- `lab(punto3D,titulo,dato,{c,a,line:1,dx,dy,x:1,ok:1,ring:1})`: pegado a un punto con línea. `dx`,`dy` en fracción de pantalla.
- `entre(a,b,t)`: alfa que aparece en `a` y se va en `b`.
- Textos de 1 a 4 palabras, 16 caracteres como mucho en el dato. Nunca dos tarjetas a la vez.
- Los subtítulos ocupan la franja del 13 al 20 % de la altura, a todo el ancho. No pongas ahí nada importante. El 20 % inferior lo tapa la interfaz de YouTube.

## Formato horizontal

Cambia la composición, no la técnica. Todo lo de arriba sobre vertical se adapta así:

- El campo horizontal es 1,78 veces el vertical: a distancia `d` con `fov` 33 se ven unos `1,05·d` de ancho y `0,59·d` de alto. El objeto principal llena del 50 al 75 % del **alto**.
- Los subtítulos van abajo, entre el 86 y el 95 % de la altura. No pongas nada importante ahí. `ficha` ya se coloca por encima.
- Aprovecha los lados: compara dos objetos, o pon el objeto a un lado y un `lab` al otro. Las cámaras de ejemplo son verticales: acércalas.
- Planos de 3 a 7 s. De 5 a 12 efectos por minuto.

## Efectos de sonido

`sfx:[{t,tipo,vol}]`. Tipos: clic, tecla, golpe, acierto, aviso, error, nota, chispa, baja, sube, tic, rodar, rasgar, aire. El barrido entre planos se añade solo. De 8 a 20 por minuto.

## Miniatura

Cuando te lo pidan, escribe `MINIATURA.json`: `{"t": 23.4, "texto": "PAGAS 600\n*LLEGAN 95*", "posicion": "arriba"}`.

- `t`: el segundo de la imagen más llamativa y clara, con el objeto protagonista grande. Sale sin subtítulos ni rótulos. Evita pantallas con texto.
- `texto`: de 2 a 5 palabras, en dos líneas, con lo importante entre asteriscos. Cierto y sin exagerar.
- `posicion`: `arriba` o `abajo`, donde no tape lo importante de la imagen. En horizontal el texto va siempre a la izquierda: elige un fotograma con el objeto a la derecha o al centro.

## Calidad exigida

1. Cada frase muestra **justo lo que se dice**, en el momento de la palabra clave. Nada decorativo que no explique.
2. Plano nuevo cada 2-5 s, o un cambio claro dentro del plano. La cámara se mueve siempre, despacio y con `ss`.
3. Enseña lo que no se ve: abre el objeto, corta, despieza, entra en macro. Ahí está el valor del vídeo.
4. Maquetas reconocibles de un vistazo, con cantos redondeados, varias piezas y detalles: tornillos, juntas, etiquetas, puertos. Una caja lisa no vale.
5. Primer segundo con movimiento y el objeto protagonista en grande.
6. El objeto principal llena del 50 al 80 % del ancho. En vertical el campo horizontal es 0,56 veces el vertical: comprueba distancias. A distancia `d` con `fov` 33 se ven unos `0,33·d` de ancho.
7. Unidades como en el sector: `600 Mbps`, `1 Gbps`, `1 TB`. Nunca `1000 Mb/s` en un rótulo.
8. Verde para lo correcto, rojo para el fallo, ámbar para pasos y avisos.
9. Último plano limpio, con la conclusión. En los Shorts, el último fotograma tiene la misma cámara y el mismo decorado que el primero.
10. **Rigor**: no añadas cifras, marcas ni datos que no estén en el guion. La animación no debe contradecir lo que se dice ni cómo funciona de verdad.
11. Sin logotipos, marcas ni personajes reales.

Si algún dato del guion te parece dudoso o falso, no lo cambies: escríbelo en `NOTAS.md`, una línea por dato, con el motivo. Si no hay ninguno, no crees ese archivo.
