/* =====================================================================
   OKGYM · ÚNICA FUENTE DE DATOS DE LA PÁGINA
   Este es el único archivo que hay que editar. Se carga antes que js/app.js.
   Precios, horario, dirección, zonas y planes se escriben UNA sola vez
   aquí, y la página los repite idénticos en hero, planes, tabla, FAQ,
   footer y datos para Google. No los escribas en el HTML.
   ⚠ Lo marcado EJEMPLO es provisional: reemplázalo por lo real.
     Cuando todo sea real, cambia borrador a false (quita el aviso amarillo).
   ===================================================================== */
const OKGYM = {
  borrador: true,

  distrito: "Los Olivos",                              // EJEMPLO
  ciudad: "Lima",
  direccion: "Av. Ejemplo 1234",                       // EJEMPLO
  referencia: "A una cuadra del parque principal",     // EJEMPLO
  mapa: "",           // Opcional: texto exacto para Google Maps, p. ej. "OK GYM Fitness Club, Los Olivos"
  telefono: "999 999 999",                             // EJEMPLO (tal como se muestra)
  whatsapp: "51999999999",                             // EJEMPLO: 51 + número, sin espacios
  mensajeWhatsApp: "Hola, quiero información sobre los planes de OK GYM",
  urlInscripcion: "", // Si tienes inscripción en línea, pon la URL. Vacío = "Elegir plan" abre WhatsApp con el plan.
  videoHero: "",      // Opcional: video de fondo de la portada, p. ej. "img/hero/hero.mp4" (6–12 s, sin audio, menos de 4 MB). Vacío = solo la foto.

  redes: {                                             // EJEMPLO: pon tus perfiles
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/",
    facebook: "https://www.facebook.com/",
  },
  legal: { terminos: "#", privacidad: "#" },           // PENDIENTE: enlaces a tus páginas legales

  cifras: {                                            // EJEMPLO
    m2: 800,
    maquinas: 60,
    extra: { valor: 1500, prefijo: "+", texto: "socios activos" }, // o { valor: 5, prefijo: "", texto: "años en el distrito" }
  },

  // Barra roja de arriba y cierre de la página. Sin precios.
  promo: { titular: "Inscripciones abiertas", extra: "Te ayudamos a elegir tu plan" }, // EJEMPLO

  // Días: 0 = domingo, 1 = lunes … 6 = sábado. El primer bloque es el del gancho del hero.
  horario: [                                           // EJEMPLO
    { dias: [1, 2, 3, 4, 5], nombre: "Lunes a viernes", abre: "05:00", cierra: "23:00" },
    { dias: [6], nombre: "Sábados", abre: "06:00", cierra: "20:00" },
    { dias: [0], nombre: "Domingos", abre: "07:00", cierra: "14:00" },
  ],
  feriados: { abre: "07:00", cierra: "14:00" },        // EJEMPLO · null si cierran

  // El primer plan es el base. "destacado" lleva el borde rojo y la etiqueta MÁS ELEGIDO. Sin precios.
  planes: [                                            // EJEMPLO
    { id: "fit",   nombre: "OK FIT",   etiqueta: "Plan base",     resumen: "Lo esencial para entrenar fuerte: máquinas, peso libre y cardio." },
    { id: "black", nombre: "OK BLACK", etiqueta: "Plan completo", resumen: "La experiencia completa: todas las zonas, clases grupales y beneficios extra.", destacado: true },
  ],

  // "desde": el plan más barato que incluye la zona. Las zonas, sus etiquetas y la tabla salen de aquí.
  zonas: [                                             // EJEMPLO: confirma tus zonas reales
    { nombre: "La Fábrica", tipo: "Musculación",     desde: "fit",   icono: "machine",    foto: "img/zonas/zona-fabrica.webp", alt: "Fila de máquinas de musculación en La Fábrica de OK GYM", texto: "Máquinas guiadas para trabajar cada músculo con buena técnica." },
    { nombre: "El Hierro",  tipo: "Peso libre",      desde: "fit",   icono: "plate",      foto: "img/zonas/zona-hierro.webp",  alt: "Rack de sentadilla con barra y discos en El Hierro de OK GYM", texto: "Barras, discos y mancuernas para levantar pesado de verdad." },
    { nombre: "El Motor",   tipo: "Cardio",          desde: "fit",   icono: "pulse",      foto: "img/zonas/zona-motor.webp",   alt: "Fila de trotadoras y bicicletas en El Motor de OK GYM", texto: "Trotadoras y bicicletas para subir tu resistencia y quemar más." },
    { nombre: "La Jaula",   tipo: "Funcional",       desde: "black", icono: "kettlebell", foto: "img/zonas/zona-jaula.webp",   alt: "Rig funcional con kettlebells y sogas en La Jaula de OK GYM", texto: "Rig, kettlebells y sogas para fuerza, potencia y agilidad." },
    { nombre: "La Tribu",   tipo: "Clases grupales", desde: "black", icono: "group",      foto: "img/zonas/zona-tribu.webp",   alt: "Clase grupal con coach en La Tribu de OK GYM", texto: "Clases con coach y energía de grupo. Aquí nadie se queda atrás." },
  ],

  // Filas de servicios de la tabla. true = incluido, false = no, o un texto corto.
  beneficios: [                                        // EJEMPLO
    { nombre: "Acceso en todo el horario", fit: true,  black: true },
    { nombre: "Evaluación física inicial", fit: true,  black: true },
    { nombre: "Rutina personalizada",      fit: true,  black: true },
    { nombre: "Reevaluación mensual",      fit: false, black: true },
    { nombre: "Invitados",                 fit: false, black: "2 pases al mes" },
    { nombre: "Congelamiento del plan",    fit: false, black: "hasta 30 días al año", clave: "congelar" },
  ],

  pagos: ["Yape", "Plin", "Tarjetas de débito o crédito", "Efectivo"],  // EJEMPLO

  // {llaves} se reemplazan por datos de arriba, así nunca se desalinean.
  promesas: [                                          // EJEMPLO: confirma que sean verdad
    { icono: "clock",    titulo: "Abierto {horasDia} horas", texto: "{horarioFrase}. Entrenas antes o después del trabajo." },
    { icono: "dumbbell", titulo: "Máquinas de nivel",        texto: "Equipos profesionales y en buen estado. Si algo falla, lo arreglamos rápido." },
    { icono: "unlock",   titulo: "Sin permanencia",          texto: "Pagas mes a mes. Te quedas por los resultados, no por un contrato." },
    { icono: "coach",    titulo: "Asesoría gratis",          texto: "Un coach te evalúa y arma tu primera rutina. Empiezas con un plan, no a ciegas." },
  ],

  faq: [
    { p: "¿Qué incluye cada plan?",                  r: "Tenemos {planesTexto}. {planesDiferencia} Escríbenos por WhatsApp y te ayudamos a elegir." },
    { p: "¿Puedo congelar mi plan?",                 r: "{congelarRespuesta}" },
    { p: "¿Tienen entrenadores?",                    r: "Sí. Hay coaches en sala para corregir tu técnica y resolver tus dudas, y tu evaluación inicial es gratis." }, // EJEMPLO
    { p: "¿Hay estacionamiento?",                    r: "Tenemos espacio para bicicletas y motos en la entrada. Para autos hay estacionamiento público a media cuadra." }, // EJEMPLO
    { p: "¿Puedo ir a probar antes de inscribirme?", r: "Sí. Escríbenos por WhatsApp, coordina tu visita y entrena un día de prueba sin costo." }, // EJEMPLO
    { p: "¿Qué medios de pago aceptan?",             r: "Aceptamos {pagosTexto}." },
    { p: "¿Cuál es el horario?",                     r: "Atendemos {horarioTexto}. {feriadosTexto}" },
  ],

  // SOLO testimonios reales. Formato: { nombre: "Ana R.", tiempo: "Entrena hace 8 meses", texto: "…", foto: "img/testimonios/socio-ana.webp" }
  testimonios: [],

  // Marcas de las máquinas, solo si son reconocidas (p. ej. "Life Fitness"). Vacío = solo galería.
  marcas: [],

  galeria: [                                           // fotos de equipamiento
    { foto: "img/equipamiento/equipo-1.webp", alt: "Racks de potencia con barras olímpicas", texto: "Racks y plataformas" },
    { foto: "img/equipamiento/equipo-2.webp", alt: "Pared de mancuernas ordenadas por peso", texto: "Mancuernas" },
    { foto: "img/equipamiento/equipo-3.webp", alt: "Prensa de piernas cargada con discos", texto: "Prensas y poleas" },
    { foto: "img/equipamiento/equipo-4.webp", alt: "Máquinas de musculación guiadas en fila", texto: "Máquinas guiadas" },
    { foto: "img/equipamiento/equipo-5.webp", alt: "Detalle de discos y barra en el piso de goma", texto: "Peso libre" },
    { foto: "img/equipamiento/equipo-6.webp", alt: "Vista panorámica de la sala de entrenamiento", texto: "La sala completa" },
  ],
};
