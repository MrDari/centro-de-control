# Centro de Control

**Estudio de escritorio para crear, publicar y medir vídeos de tecnología en 3D**: Shorts verticales y vídeos largos con voz, música, subtítulos, gráficos animados y miniatura, todo desde una sola aplicación y sin depender de tokens de IA.

Viene **vacía**, lista para tu propio canal: sin ideas, sin guiones y sin cuentas. Lo primero es rellenar la estrategia y tus cuentas en la sección **Canal**.

![Biblioteca](docs/biblioteca.jpg)

---

## Índice

1. [Qué hace](#qué-hace)
2. [Requisitos](#requisitos)
3. [Instalación](#instalación)
4. [Primer arranque](#primer-arranque)
5. [Cómo se trabaja: de la idea al vídeo publicado](#cómo-se-trabaja-de-la-idea-al-vídeo-publicado)
6. [Cómo escribir un guion que la app entienda](#cómo-escribir-un-guion-que-la-app-entienda)
7. [Las secciones, una por una](#las-secciones-una-por-una)
8. [IA opcional: tres formas de que te escriban el guion](#ia-opcional-tres-formas-de-que-te-escriban-el-guion)
9. [Dónde se guarda todo](#dónde-se-guarda-todo)
10. [Para programadores](#para-programadores)
11. [Problemas frecuentes](#problemas-frecuentes)
12. [Licencia](#licencia)

---

## Qué hace

- **Pega un guion y sale un vídeo.** Graba la voz en tu propio PC, elige las imágenes 3D frase a frase, añade subtítulos palabra por palabra, música y efectos, y renderiza en 1080p a 30 o 60 fps.
- **Shorts (9:16) y vídeos largos (16:9)** con capítulos. En los largos, cada capítulo empieza con una línea `# Título`.
- **Biblioteca de más de 200 imágenes y rótulos animados**: piezas de PC por dentro, redes, gráficos de barras, comparativas, líneas de tiempo, listas… Se eligen sin gastar tokens.
- **Revisión de la voz**: un reconocedor de voz escucha cada parte y te avisa de las frases que pudieron pronunciarse mal.
- **Miniaturas**: con un fotograma del vídeo y un titular, o con Gemini (la app prepara el encargo y recoge la imagen).
- **Roadmap y calendario** de lo que vas a publicar en YouTube, TikTok y Facebook.
- **Métricas de las tres redes** actualizadas cada 15 minutos, leyendo las páginas públicas (sin contraseñas). Con YouTube conectado por su API, además ves retención, tiempo medio y suscriptores por vídeo.
- **Producción automática**: los días que elijas, toma la siguiente idea aprobada y la deja renderizada.




---

## Requisitos

| | |
|---|---|
| **Sistema** | Windows 10/11 (es donde se usa a diario). En macOS y Linux arranca, pero no está probado a fondo. |
| **Node.js** | 20 o más reciente → <https://nodejs.org> |
| **ffmpeg** | Para unir las partes y el audio. Ver [Instalación](#instalación). |
| **Tarjeta gráfica** | Recomendada. Las escenas 3D se dibujan con WebGL; con gráfica dedicada se renderiza mucho más rápido. |
| **Disco** | ~650 MB para los modelos de voz que se descargan la primera vez, y espacio para los vídeos (un largo de 10 min ocupa ~1 GB). |
| **Git** | Para clonar el proyecto → <https://git-scm.com> |

---

## Instalación

```bash
git clone https://github.com/TU_USUARIO/centro-de-control.git
cd centro-de-control
npm install
```

**ffmpeg en Windows:** descarga una build «essentials» de <https://www.gyan.dev/ffmpeg/builds/>, descomprímela y copia `bin/ffmpeg.exe` **en la carpeta del proyecto** (junto a `main.js`). Si prefieres tenerlo en otro sitio, indica la ruta con la variable `ESTUDIO_FFMPEG`.

**ffmpeg en macOS / Linux:** instálalo con tu gestor de paquetes (`brew install ffmpeg`, `sudo apt install ffmpeg`); la app usa el que esté en el PATH.

Arranca la app:

```bash
npm start
```

`npm start` compila primero el motor 3D (`motor/motor.bundle.js`) y luego abre la ventana.

---

## Primer arranque

1. **Descarga de modelos.** La primera vez, la app pide descargar dos modelos de [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (~620 MB en total): **la voz** (texto a voz, 129 MB) y **el reconocedor** (revisa la pronunciación, 488 MB). Se verifican con SHA-256 y quedan guardados; no se vuelven a bajar.
2. **Ve a la sección Canal** y rellena:
   - **Estrategia**: nombre del canal, de qué va, para quién, tono y qué evitar. Esto lo leen las IA al proponer ideas y escribir guiones.
   - **Cuentas que se leen**: el código de tu canal de YouTube (empieza por `UC…`), tu usuario de TikTok y tu página de Facebook. Vienen vacías: **pon las tuyas**.
3. **(Opcional) Conecta YouTube** en Canal → *Conexión con YouTube*. Google exige que cada persona cree su propia clave, gratis:
   1. Crea un proyecto en [Google Cloud](https://console.cloud.google.com/projectcreate).
   2. En *Biblioteca de API*, activa **YouTube Data API v3** y **YouTube Analytics API**.
   3. En la *Pantalla de consentimiento*, elige usuario externo y pulsa **Publicar aplicación** (en modo de prueba, la conexión caduca a los 7 días).
   4. En *Credenciales*, crea un **ID de cliente de OAuth** de tipo **App de escritorio** y descarga el JSON.
   5. En la app, pulsa *Elegir archivo de credenciales* → *Conectar*. Google avisará de que la app no está verificada: es la tuya, continúa.

   Las credenciales se guardan solo en tu PC. Nunca las subas a GitHub.

---

## Cómo se trabaja: de la idea al vídeo publicado

```
Idea → Guion → Vista previa → Revisar → Renderizar → Miniatura → Publicar → Medir
```

1. **Idea.** En *Roadmap* añade ideas a mano o pídeselas a una IA. Arrástralas a *Aprobadas* en el orden en que quieras producirlas. Si quieres tener un banco de temas propio, escríbelos en `nucleo/banco.js` (uno por línea: `Título|Ángulo`).
2. **Guion.** En *Crear*, elige *Short vertical* o *Vídeo largo* y pega el guion (ver [cómo escribirlo](#cómo-escribir-un-guion-que-la-app-entienda)).
3. **Vista previa.** Pulsa **Crear vista previa**. Para cada parte: graba la voz, elige las escenas 3D, revisa la pronunciación y mezcla el sonido. Tarda ~1 minuto por parte.
4. **Revisar.** Si aparece *«Escucha bien estas frases»*, escúchalas. Para corregir cómo se dice una palabra, usa *Voz y sonido → Pronunciación*. Para cambiar imágenes o rótulos de una frase, abre *Imágenes y rótulos, sin tokens*.
5. **Renderizar.** **Renderizar vídeo** a 30 fps (o 60). El vídeo queda en `Vídeos\Centro de Control\<título>\<título> 30fps.mp4`.
6. **Miniatura.** En el bloque *Miniatura*: escribe 2-5 palabras (lo que va entre `*asteriscos*` sale en amarillo) y pulsa *Crear con el fotograma*, o *Crear con Gemini*.
7. **Publicar.** Con YouTube conectado, la app sube el vídeo, la miniatura, el título, la descripción y la fecha. Sin conexión, el modo asistido abre YouTube Studio y la carpeta del vídeo, y copia los textos por ti. TikTok y Facebook se suben a mano desde sus webs; apúntalos en el *Calendario* para tenerlo todo en un sitio.
8. **Medir.** *Inicio* y *Análisis* muestran vistas, me gusta, comentarios y seguidores de las tres redes, vídeo a vídeo.

> Si cambias el guion de un vídeo ya creado, la app solo rehace las partes que cambiaron. La voz de las demás se conserva.

---

## Cómo escribir un guion que la app entienda

La guía completa está en [`plantilla/GUIA_GUIONES.md`](plantilla/GUIA_GUIONES.md). Lo esencial:

- **Una frase por línea**, de 6 a 18 palabras. La voz hace las pausas en comas, dos puntos y puntos.
- **Cifras con números**: `100 megas`, `80%`, `5 GHz`. Sin paréntesis, emojis ni acotaciones.
- **Short**: 150-190 palabras (55-75 s), sin títulos.
- **Vídeo largo**: cada capítulo empieza con `# Título del capítulo` (esa línea no se lee en voz alta). Termina con un capítulo `# Suscríbete`.
- **Rigor**: cada dato comprobable necesita una fuente fiable. Si no se puede confirmar, fuera.

Ejemplo de vídeo largo:

```text
# 8 núcleos que ganan a 24
Un procesador de 8 núcleos puede ganarle a uno de 24.
Y no por poco: en una media de 17 juegos, saca un 25% más de imágenes por segundo.

# Qué hace el procesador
El procesador es el que da las órdenes en tu PC.
…
```

**Pronunciación**: las siglas en mayúsculas se deletrean solas (`SSD` → «ese ese de»). Para marcas y palabras raras, añade la regla en *Voz y sonido → Pronunciación* (por ejemplo `Xiaomi = shiaomi`).

---

## Las secciones, una por una

| Sección | Para qué sirve |
|---|---|
| **Inicio** | Resumen de las tres redes, estado de la producción automática y lo próximo que sale. |
| **Crear** | Escribir o pegar el guion, crear la vista previa, ajustar imágenes y voz, renderizar y hacer la miniatura. |
| **Roadmap** | Tablero con *Ideas → Aprobadas → En producción → Por revisar → Programados y publicados*, y metas del canal (requisitos del Programa de Socios de YouTube). |
| **Calendario** | Lo programado en YouTube, TikTok y Facebook, día a día. *Apuntar una publicación* para añadir lo que subas a mano. |
| **Biblioteca** | Las más de 200 imágenes 3D y cuadros de texto disponibles, con un buscador. |
| **Análisis** | Vistas por vídeo y por red. Con YouTube conectado: retención, tiempo medio y suscriptores. Botón *Analizar* para una lectura de tus datos. |
| **Automático** | Días, hora y cuántos Shorts o vídeos largos producir. Quién escribe los guiones que falten (nadie, IA local o Claude). |
| **Canal** | Estrategia, cuentas que se leen, conexión con YouTube y hora habitual de publicación. |

---

## IA opcional: tres formas de que te escriban el guion

La app **no necesita IA** para hacer vídeos: con un guion pegado, todo lo demás (voz, escenas, montaje, revisión) funciona en local y gratis. Si quieres ayuda para escribir:

1. **Copiar encargo** (gratis): copia al portapapeles una petición completa con la guía del canal. Pégala en cualquier chat de IA (ChatGPT, Claude, Gemini…) y pega la respuesta en el cuadro del guion, tal cual.
2. **IA local con [Ollama](https://ollama.com)** (gratis, sin conexión): instala Ollama y la app descarga el modelo `qwen3.5:4b` (~3,4 GB) la primera vez. Más pequeña que las de la nube y no busca en internet.
3. **[Claude Code](https://docs.claude.com/en/docs/claude-code/overview)** (gasta tokens de tu cuenta): investiga en la web, propone ideas, escribe guiones con fuentes y aplica cambios en las escenas. La app lo detecta si está instalado; si no, te deja elegir `claude.exe`.

---

## Dónde se guarda todo

| Qué | Dónde (Windows) |
|---|---|
| Vídeos, voces, miniaturas y proyectos | `Vídeos\Centro de Control\` |
| Datos del canal (estrategia, roadmap, métricas, credenciales de YouTube) | `%APPDATA%\Estudio de Shorts\` |
| Modelos de voz | `%APPDATA%\Estudio de Shorts\modelos\` |

Nada de eso está dentro del repositorio, así que puedes compartir el código sin compartir tus datos.

**Variables de entorno** (opcionales):

| Variable | Para qué |
|---|---|
| `ESTUDIO_FFMPEG` | Ruta de `ffmpeg` si no está junto a `main.js` ni en el PATH. |
| `ESTUDIO_SALIDA` | Carpeta de salida de los vídeos. |
| `ESTUDIO_DATOS` | Carpeta de datos de la app. |
| `ESTUDIO_MODELOS` | Carpeta de los modelos de voz. |
| `ESTUDIO_DESCARGAS` | Carpeta donde buscar las imágenes que bajes de Gemini. |
| `ESTUDIO_OLLAMA` | Dirección de Ollama si no es `http://127.0.0.1:11434`. |
| `ESTUDIO_CLAUDE` | Ruta de `claude.exe`. |

---

## Para programadores

```
main.js          Proceso principal de Electron: ventanas, archivos, voz, render con ffmpeg, IPC.
preload.js       Puente seguro entre la interfaz y main.js.
ui/              Interfaz: index.html, ui.css (tema negro y azul), ui.js y módulos.
motor/           Motor 3D (three.js): escenas, objetos, gráficos, cuadros de texto, subtítulos.
                 Se empaqueta en motor/motor.bundle.js con `npm run motor`.
nucleo/          Lógica: guion y pronunciación, voz (sherpa-onnx), planos (qué imagen va en
                 cada frase), proyectos, redes, YouTube API, IA local y Claude.
plantilla/       Guías para escribir guiones y escenas, y ejemplos de escena para la IA.
                 Los guiones que guardes en plantilla/guiones/guiones.json salen en «Guiones incluidos».
docs/            Capturas para este README.
```

- **Añadir una imagen a la biblioteca:** créala en `motor/objetos.js` (objetos 3D con `N('nombre', …)`) o en `motor/graficas.js` (escenas y pantallas), regístrala en `nucleo/objetos.js` con su nombre, grupo y las palabras que la activan, y ejecuta `npm run motor`.
- **Cambiar el aspecto:** los colores están como variables al principio de `ui/ui.css` (`--f` fondo, `--p` paneles, `--a` acento azul…).
- La interfaz se recarga sola al guardar cambios en `ui/`, `nucleo/` o el motor, si la app está abierta.

---

## Problemas frecuentes

| Síntoma | Solución |
|---|---|
| *«ffmpeg no encontrado»* o falla al renderizar | Comprueba que `ffmpeg.exe` está junto a `main.js` o define `ESTUDIO_FFMPEG`. |
| El botón *Crear vista previa* está apagado | Faltan los modelos de voz: acepta la descarga en la ventana de inicio. |
| La voz dice mal una palabra | *Voz y sonido → Pronunciación*, añade `palabra = como suena` y vuelve a crear la vista previa (solo rehace esas partes). |
| Las métricas de TikTok o Facebook salen vacías | Revisa en *Canal* que el usuario y la página son correctos y públicos. |
| La conexión con YouTube caduca cada semana | Publica la pantalla de consentimiento en Google Cloud (paso 3 de la conexión). |
| El render va muy lento | Comprueba en *Crear* que abajo pone *Tarjeta en uso:* con tu gráfica dedicada. |

---

## Licencia

[MIT](LICENSE) © Dariel Echevarria. Úsalo, modifícalo y compártelo.

Los modelos de voz y reconocimiento son de [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0) y se descargan aparte. Revisa sus licencias si vas a monetizar.
