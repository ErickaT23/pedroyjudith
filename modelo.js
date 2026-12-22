/* Two Design · Datos propios de esta invitación (Boda Judith & Javier · modelo "Antigua en blanco").
   Qué secciones se pueden apagar, los datos de la boda, los íconos del itinerario
   y las partes que no se editan como texto. */
window.T2D_MODELO = {
  nombre: "Antigua en blanco",

  /* Partes que no se editan como texto (las llena el código o son de Two Design) */
  EXCL: "script,style,svg,noscript,#mdl,#tl,.cd,.ph,#gName,#gPass,#gWord,#gateName,#stTxt,#music,footer,[data-t2d-skip]",

  /* Nombre de cada sección para agruparlos en el admin (por id o clase de la sección) */
  SEC_NAMES: {
    gate: "Apertura", inicio: "Portada", bienvenida: "Bienvenida", retrato: "Foto principal",
    cuenta: "Fecha y cuenta regresiva", lugar: "Ceremonia y recepción", itinerario: "Itinerario",
    recomendaciones: "Llegada y abrigo", vestimenta: "Código de vestimenta", galeria: "Galería",
    playlist: "Playlist", regalos: "Mesa de regalos", album: "Álbum digital", ninos: "Noche para adultos", rsvp: "Confirmación", cierre: "Cierre"
  },

  /* Secciones que se pueden encender o apagar */
  SECTIONS: [
    { k: "retrato", sel: "#retrato", name: "Foto principal" },
    { k: "cuenta", sel: "#cuenta", name: "Fecha y cuenta regresiva" },
    { k: "lugar", sel: "#lugar", name: "Ceremonia y recepción" },
    { k: "itinerario", sel: "#itinerario", name: "Itinerario" },
    { k: "recomendaciones", sel: "#recomendaciones", name: "Llegada y abrigo" },
    { k: "vestimenta", sel: "#vestimenta", name: "Código de vestimenta" },
    { k: "galeria", sel: "#galeria", name: "Galería" },
    { k: "playlist", sel: "#playlist", name: "Playlist" },
    { k: "regalos", sel: "#regalos", name: "Mesa de regalos" },
    { k: "album", sel: "#album", name: "Álbum digital" },
    { k: "ninos", sel: "#ninos", name: "Noche para adultos" },
    { k: "rsvp", sel: "#rsvp", name: "Confirmación de asistencia" }
  ],

  /* Funciones del panel que esta boda no usa */
  PANEL_SIN: ["deseos"],

  /* Íconos disponibles para el itinerario (img/icon-NOMBRE.webp) */
  ICONS: ["iglesia", "ruinas", "reloj", "campana", "anillos", "brindis", "cena", "musica", "pastel", "sobre", "chal"],

  /* Datos de la boda (se pueden cambiar desde el admin) */
  DEF_DATOS: {
    novios: "Judith & Javier",
    iniciales: { a: "J", b: "J" },
    fecha: "2027-01-23T15:45",
    fechaLimite: "2027-01-09",
    lugar: "Iglesia Nuestra Señora de La Merced, Antigua Guatemala",
    album: "https://drive.google.com/drive/folders/1Lri2TaowK00t7fYgIwTAD27Z9X54RtsO?usp=drive_link",
    banco: { banco: "Banco Industrial", tipo: "Ahorros", cuenta: "0349730", nombre: "Judith Lemus" },
    itinerario: [
      { hora: "2:30", ampm: "p.m.", titulo: "Llegada a Antigua", detalle: "Hora sugerida", icono: "reloj" },
      { hora: "3:45", ampm: "p.m.", titulo: "Ceremonia", detalle: "Iglesia Nuestra Señora de La Merced", icono: "campana" },
      { hora: "6:00", ampm: "p.m.", titulo: "Recepción", detalle: "Ruinas Claustro Santa Teresa de Jesús", icono: "brindis" }
    ],
    frases: {
      nosVemos: "Nos vemos en Antigua el 23 de enero.",
      graciasNo: "Recibimos tu respuesta. ¡Te llevamos en el corazón!",
      hoyTitulo: "Hoy es el gran día",
      hoyTexto: "Te esperamos a las 3:45 p.m. en la Iglesia Nuestra Señora de La Merced",
      despuesTitulo: "Gracias por celebrar con nosotros",
      despuesTexto: "Tu presencia hizo este día aún más especial"
    }
  },

  /* Nombre de cada frase en el admin */
  FRASE_NAMES: {
    nosVemos: "Al confirmar que sí (después de “Confirmaste X lugares.”)",
    graciasNo: "Al responder que no",
    hoyTitulo: "El día de la boda · título",
    hoyTexto: "El día de la boda · texto",
    despuesTitulo: "Después de la boda · título",
    despuesTexto: "Después de la boda · texto"
  }
};
