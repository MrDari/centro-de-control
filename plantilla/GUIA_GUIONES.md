# Guía de guiones del canal

El canal explica tecnología con animación 3D y voz en off. `canal.json` dice el nicho, el público, el tono y lo que hay que evitar: manda sobre esta guía.

## Rigor

- Investiga antes de escribir. Cada dato comprobable necesita una fuente fiable: documentación oficial, normas, fabricantes, universidades o medios especializados. Contrasta en dos fuentes los datos que sostienen el vídeo.
- Si un dato no se puede confirmar, fuera. Si depende del modelo o del país, dilo.
- No copies frases de las fuentes ni de otros vídeos.

## Cómo se cuenta

1. **Gancho**: la primera frase plantea un problema o una sorpresa que el espectador reconoce. Menos de 12 palabras.
2. **Qué pasa de verdad**: el mecanismo, paso a paso, con cosas que se puedan ver en 3D.
3. **Qué hacer**: la solución o la conclusión práctica, completa. Nunca dejes la explicación a medias.
4. **Cierre**: una frase que remate. En los Shorts, sin «dale like» ni «suscríbete». En los vídeos largos, termina con un capítulo corto «# Suscríbete»: invita a suscribirse si le gusta la tecnología explicada así, di qué más se explica en el canal, pide activar la campanita y lanza una pregunta para los comentarios.

Cada vídeo debe aportar algo propio: una comparación, una prueba, un error común explicado o el aporte del autor. Nada de plantillas: varía el arranque, la estructura y el cierre respecto a otros guiones.

## Cómo suena

- Español latino neutro, de tú. Frases cortas, de 6 a 18 palabras, una idea por frase y una frase por línea.
- Puntuación cuidada: la voz hace las pausas en comas, dos puntos y puntos.
- Cifras con números: 100 megas, 80%, 5 GHz. Sin paréntesis, emojis, asteriscos ni acotaciones.
- Evita palabras que solo se usen en un país.
- Habla como en el sector: a partir de 1000 megas se dice en gigas (1 giga, 2,5 gigas), nunca «1000 megas». Lo mismo con el almacenamiento: 1 tera, no 1000 gigas. Si una pantalla muestra otra cifra, como 1000 Mbps, acláralo una vez.

## Formatos

- **Short**: de 150 a 190 palabras, de 55 a 75 segundos. Sin títulos. Explica cómo funciona una cosa por dentro, con esta estructura:
  1. **Idea sorprendente** (0-5 s): qué es en realidad. «Tu memoria RAM, en realidad, son miles de millones de interruptores diminutos».
  2. **El mapa** (5-13 s): cómo está organizada por dentro.
  3. **La pieza clave, en primer plano** (13-26 s): de qué está hecha y qué significa cada estado, con una comparación cotidiana (una llave, un cubo).
  4. **El proceso, paso a paso** (26-43 s): qué ocurre cuando se usa y qué problema tiene que resolver.
  5. **La consecuencia que el espectador ya conoce** (43-52 s): por eso se borra al apagar, por eso se calienta.
  6. **Conclusión completa** (52-65 s): para qué le sirve saberlo y una frase final que resuma la idea. El guion tiene que entenderse entero y terminar en punto: nunca lo dejes abierto ni acabes en dos puntos para enlazar con el principio. El bucle lo hace la imagen, no el texto.
  Es una estructura, no una plantilla: cambia el gancho, la comparación y la conclusión en cada guion. No dejes cifras sin unidad. Explica siempre el porqué, no solo el dato.
- **Largo**: de 900 a 1500 palabras, en 5 a 8 capítulos. Cada capítulo empieza con una línea `# Título del capítulo`, que no se lee en voz alta y sirve para los capítulos de YouTube. Cada capítulo abre una pregunta y la cierra.

## Miniatura

El titular de la miniatura no repite el título: plantea el contraste o la pregunta que el vídeo resuelve. Debe ser cierto y cumplirse en el vídeo.

## `guion.json`

```json
{
  "titulo": "Título para YouTube, máximo 70 caracteres, concreto y sin exagerar",
  "guion": "Frase 1.\nFrase 2.",
  "descripcion": "Dos o tres frases. En los Shorts termina con #Shorts y dos etiquetas más",
  "etiquetas": ["de 5 a 10"],
  "miniatura": "Titular de 2 a 5 palabras en dos líneas, con lo importante entre asteriscos: PAGAS 600\\n*LLEGAN 95*",
  "fuentes": ["https://… una por línea, solo las que has leído"],
  "dudas": ["lo que el autor debería comprobar, o lista vacía"]
}
```
