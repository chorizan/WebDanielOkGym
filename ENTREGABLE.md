# OK GYM Fitness Club · Landing

## Archivos

```
index.html            Estructura de la página (solo HTML). Ábrelo con doble clic.
css/
  estilos.css         Todo el diseño: colores, tipografías, tamaños y animaciones.
js/
  datos.js            Los datos del gimnasio. Es el único archivo que hay que editar.
  app.js              La lógica que arma la página con esos datos. No se toca.
logo/
  okgym-logo.svg              Logo vectorial para fondos oscuros (3,5 KB).
  okgym-logo-fondo-claro.svg  El mismo logo con "GYM" en negro, para fondos claros.
iconos/
  favicon.svg           Ícono de la pestaña: la pesa con el check.
  apple-touch-icon.png  Ícono al guardar la página en un iPhone.
img/                  Fotos, una carpeta por sección. Van vacías; los nombres están más abajo.
  hero/  zonas/  equipamiento/  testimonios/  cta-final/
  compartir/
    og-image.jpg      Imagen que aparece al compartir el link por WhatsApp o redes (1200×630).
```

Las carpetas van juntas: si mueves `index.html` sin `css/` y `js/`, la página sale sin diseño y sin datos. Al publicarla, sube la carpeta completa.

El dibujo del logo y de los íconos de la página también está dentro de `index.html`. Así se ven al abrir el archivo con doble clic, porque el navegador no carga dibujos de archivos aparte cuando la página se abre desde la computadora.

**El logo:** está redibujado en vectores a partir del PNG original, con las medidas sacadas píxel por píxel. Al superponerlo con el original difiere en menos del 0,4 % de los píxeles, y solo en los bordes suavizados. Se ve nítido a cualquier tamaño. El corte alrededor del check es transparente, así que funciona sobre cualquier fondo.

## Cómo está organizada la página

Para que no sea un solo scroll larguísimo, la página está dividida en cinco páginas y solo se ve una a la vez. Se cambia de una a otra con el menú, sin recargar:

| Página | Se abre con | Qué tiene |
|---|---|---|
| Inicio | El logo | Portada, cifras, promesas, testimonios y cierre "Empieza hoy" |
| Zonas | Menú → Zonas | Las zonas y la galería de equipamiento |
| Planes | Menú → Planes, y todos los botones "Inscríbete" y "Ver planes" | Planes, tabla comparativa, medios de pago y preguntas frecuentes |
| Horario | Menú → Horario | Horario por día con el aviso de abierto o cerrado, y "¿Vienes hoy?" |
| Ubicación | Menú → Ubicación | Dirección, teléfono y mapa |

- Cada página tiene su propio link para compartir: `…/#zonas`, `…/#planes`, `…/#horario`, `…/#ubicacion`. El botón Atrás del navegador vuelve a la página anterior.
- Al final de cada página hay un enlace grande a la siguiente. El de Ubicación vuelve al inicio.
- La barra roja, el menú, el footer y el botón de WhatsApp se ven en todas las páginas.

## La portada (hero)

La portada está animada para llamar la atención en los primeros segundos:

- Las letras de **OK GYM** caen una por una con un pequeño golpe al aterrizar. Cada pocos segundos un brillo rojo las recorre.
- La palabra roja del claim va rotando: *Entrena* **en serio · sin excusas · pesado · a tu hora**. Las palabras se cambian en `index.html`, dentro de `data-rot`. La primera es la que leen Google y los lectores de pantalla.
- Arriba del nombre, un aviso en vivo dice si el gimnasio está **abierto ahora** y a qué hora cierra (hora de Lima). Sale del horario de `js/datos.js`.
- Abajo pasa una franja roja con los nombres de las zonas. También sale de `js/datos.js`.
- De fondo hay un resplandor rojo que se mueve, destellos diagonales y, en computadora, un foco rojo que sigue al mouse. Al bajar, la portada se desvanece con efecto de profundidad.
- Si el visitante tiene activado "reducir movimiento" en su equipo, todo se queda quieto y se ve completo.

## La página de Zonas

- El título entra palabra por palabra: *Cinco zonas.* en blanco y **Cero excusas.** en rojo.
- Cada tarjeta aparece como un bloque rojo que sube, muestra un momento el logo de OK GYM y se retira hacia arriba. Sobre el rojo, el logo va con la pesa "OK" y la franja en negro, y "GYM" y "FITNESS CLUB" en blanco, para que no se pierda. Después entran el número gigante (01, 02…), el ícono, que se dibuja solo en rojo, y los textos.
- En computadora, la tarjeta se inclina y se ilumina siguiendo el mouse: borde y número en rojo, subrayado y flecha roja.
- En celular, la tarjeta que queda al centro del carrusel se resalta sola, y una barra roja abajo muestra cuánto falta deslizar.
- Cuando subas las fotos de las zonas, el ícono queda tapado por la foto. El número, el bloque rojo y la inclinación se siguen viendo.

**Video de fondo de la portada (opcional).** Un video corto rinde todavía más que la foto. Pon un `.mp4` de 6 a 12 segundos, sin audio y de menos de 4 MB en `img/hero/` y escribe su ruta en `videoHero`, dentro de `js/datos.js`. La foto se sigue usando mientras carga el video, y en celulares que ahorran datos.

## Cómo cambiar los datos

Todos los datos están en `js/datos.js`: horario, dirección, zonas, planes, beneficios, medios de pago, FAQ y redes. La página no muestra precios: cada plan se elige por lo que incluye, y "Elegir plan" abre WhatsApp con el nombre del plan. Cada dato se escribe una sola vez y la página lo repite igual en el hero, los planes, la tabla, el FAQ, el footer y los datos para Google. Así ninguna cifra queda distinta entre secciones.

- Lo marcado `// EJEMPLO` es provisional y hay que reemplazarlo.
- Mientras tenga `borrador: true`, la página muestra un aviso amarillo de "datos de ejemplo" y una etiqueta en cada foto que falta. Cuando todo sea real, cámbialo a `false`.
- Las etiquetas del `<head>` se editan a mano, porque WhatsApp y Google las leen sin ejecutar el código: `title`, `description`, `og:*` y `canonical`. Ahí también va el dominio real en lugar de `TU-DOMINIO`.
- Los botones "Elegir plan" abren WhatsApp con el nombre del plan. Si tienes un sistema de inscripción en línea, pon su URL en `urlInscripcion`. Los botones "Inscríbete" sin plan llevan a la página de planes.

## Textos propuestos (para aprobar o cambiar)

**Claim del hero** (en la página va la opción 1, con la palabra final rotando)
1. ENTRENA EN SERIO.
2. AQUÍ NADIE VIENE A POSAR.
3. CERO EXCUSAS. PURO HIERRO.

**Titular del CTA final** (opción 1 en la página)
1. EMPIEZA HOY. NO EL LUNES.
2. TU MOMENTO ES AHORA.
3. EL PRIMER PASO ES ENTRAR.

**Nombres de planes:** OK FIT ("Plan base") · OK BLACK ("Plan completo", "Más elegido")

**Nombres de zonas**

| Zona real | Nombre | Beneficio | Plan |
|---|---|---|---|
| Musculación | LA FÁBRICA | Máquinas guiadas para trabajar cada músculo con buena técnica. | OK FIT |
| Peso libre | EL HIERRO | Barras, discos y mancuernas para levantar pesado de verdad. | OK FIT |
| Cardio | EL MOTOR | Trotadoras y bicicletas para subir tu resistencia y quemar más. | OK FIT |
| Funcional | LA JAULA | Rig, kettlebells y sogas para fuerza, potencia y agilidad. | Solo OK BLACK |
| Clases grupales | LA TRIBU | Clases con coach y energía de grupo. Aquí nadie se queda atrás. | Solo OK BLACK |

**Las 4 promesas** (solo deben quedar las que sean verdad)
1. ABIERTO 18 HORAS: se calcula solo a partir del horario.
2. MÁQUINAS DE NIVEL: "Si algo falla, lo arreglamos rápido."
3. SIN PERMANENCIA: "Pagas mes a mes."
4. ASESORÍA GRATIS: "Un coach te evalúa y arma tu primera rutina."

**Títulos de sección:** Cinco zonas. Cero excusas. · Máquinas que aguantan tu ritmo · Elige tu plan · Lo que te prometemos · Entrena a tu hora · Resultados reales · Estamos en [distrito] · Antes de inscribirte

## Datos pendientes (hoy son de ejemplo)

- Distrito, dirección, referencia, teléfono y número de WhatsApp
- Texto de la barra roja de arriba, que también se repite en el cierre (hoy: "Inscripciones abiertas · Te ayudamos a elegir tu plan")
- Horario por día y de feriados
- Cifras: m², número de máquinas, socios o años
- Qué zonas existen de verdad y qué plan incluye cada una
- Beneficios de cada plan: evaluación, invitados, congelamiento, reevaluación
- Medios de pago
- Respuestas del FAQ sobre entrenadores, estacionamiento y día de prueba
- Testimonios reales. La sección queda oculta hasta que se carguen; no hay reseñas inventadas.
- Marcas de las máquinas, solo si son reconocidas. Si no, se queda solo la galería.
- Perfiles de Instagram, TikTok y Facebook, el dominio y las páginas de términos y privacidad

## Fotos a tomar

**Estilo para todas.** Luz dura y lateral o contraluz, fondo en sombra, alto contraste. Gente entrenando de verdad: concentrada, con sudor, tiza y movimiento, sin mirar a cámara. Evita la luz fluorescente pareja, los espejos con el fotógrafo reflejado y las poses sonriendo.

**Formato y peso.** Expórtalas en WebP con calidad 75–80, de menos de 250 KB cada una (el hero, menos de 350 KB). Pide autorización por escrito a los socios que aparezcan.

| Archivo | Medida | Qué debe aparecer |
|---|---|---|
| `img/hero/hero.webp` | 1920×1280 horizontal | Un socio haciendo sentadilla o peso muerto en el rack. Cámara baja, a la altura de la barra, con luz lateral dura y la sala en sombra. Deja la persona al centro y aire oscuro arriba, porque en el celular se recorta a lo vertical y encima va el texto. |
| `img/zonas/zona-fabrica.webp` | 1200×1500 vertical | Una fila de máquinas guiadas en diagonal, con un socio en primer plano haciendo una repetición. |
| `img/zonas/zona-hierro.webp` | 1200×1500 vertical | Detalle de manos con tiza agarrando una barra cargada, con discos y tiza en el aire. |
| `img/zonas/zona-motor.webp` | 1200×1500 vertical | Trotadoras de perfil y una persona corriendo con algo de desenfoque de movimiento. |
| `img/zonas/zona-jaula.webp` | 1200×1500 vertical | El rig funcional, alguien con sogas de batalla congeladas en el aire y kettlebells en el piso. |
| `img/zonas/zona-tribu.webp` | 1200×1500 vertical | Clase grupal tomada desde detrás del coach, con el grupo en movimiento. |
| `img/equipamiento/equipo-1.webp` | 1600×1200 | Racks y plataformas en plano general. Es la foto más grande de la galería. |
| `img/equipamiento/equipo-2.webp` | 1600×1200 | La pared de mancuernas ordenadas por peso, en perspectiva. |
| `img/equipamiento/equipo-3.webp` | 1600×1200 | Prensa de piernas o poleas cargadas, en detalle. |
| `img/equipamiento/equipo-4.webp` | 1600×1200 | Máquinas guiadas en fila. |
| `img/equipamiento/equipo-5.webp` | 1600×1200 | Detalle de discos y barra sobre el piso de goma. |
| `img/equipamiento/equipo-6.webp` | 2400×800 | Panorámica de toda la sala. En escritorio se ve muy ancha, así que lo importante debe ir al centro. |
| `img/cta-final/cta-final.webp` | 1920×1280 horizontal | Silueta de un socio de espaldas frente a la sala o en el rack, a contraluz. La página la oscurece mucho, así que busca formas claras. |
| `img/testimonios/socio-*.webp` | 400×400 | Retrato de cada socio con testimonio real (con su permiso). |

## Antes de publicar

1. En `js/datos.js`, reemplaza los datos de ejemplo y cambia `borrador` a `false`.
2. Edita el `<head>` (title, description, og y canonical) con el distrito, el horario y el dominio reales.
3. Sube cada foto a su carpeta dentro de `img/`, con el nombre exacto de la tabla.
4. Crea las páginas de términos y privacidad, y enlázalas en `legal`, dentro de `js/datos.js`.
5. Sube la carpeta completa (no solo `index.html`).
6. Prueba el botón de WhatsApp desde un celular y comparte el link en un chat para ver la vista previa.
