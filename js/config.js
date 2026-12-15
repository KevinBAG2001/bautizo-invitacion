/**
 * Configuración central del evento — edita este archivo para cambiar textos, fechas y banderas.
 * @see README.md para fotos, audio, Firebase y privacidad.
 */

export const CONFIG = {
  site: {
    lang: 'es-MX',
    basePath: '/bautizo-invitacion/',
    absoluteUrl: 'https://kevinbag2001.github.io/bautizo-invitacion/',
    title: 'Bautizo y Primer Año — Zoé Dionne',
    description:
      'Con el corazón en la mano, Wendy y Kevin te invitan al Bautizo y Primer Año de Zoé Dionne. Sábado 13 de febrero de 2027.',
  },

  bebe: {
    nombreCompleto: 'Zoé Dionne Austria Ortiz',
    /** Nombre para tipografía manuscrita en el hero */
    nombreDisplay: 'Zoé Dionne',
    celebracion: 'Bautizo y Primer Año',
    inicialSello: 'Z',
  },

  familia: {
    papa: 'Kevin Bryan Austria Galvan',
    mama: 'Wendy Areli Ortiz Bautista',
    /** Cómo firmamos la carta (primeros nombres) */
    firmaCorta: 'Wendy y Kevin',
    padrino: 'Juan José Ortiz Bautista',
  },

  evento: {
    fechaIso: '2027-02-13',
    fechaTexto: 'sábado 13 de febrero de 2027',
    zonaHoraria: 'America/Mexico_City',
    codigoVestimenta: 'Formal (ocasión de bautizo)',
  },

  lugares: {
    misa: {
      etiqueta: 'Santa Misa',
      hora: '11:00',
      horaTexto: '11:00 h',
      mapaUrl: 'https://maps.app.goo.gl/XbTr93fcST8R8TtC9',
      nombre: 'Parroquia y Santuario del Señor de la Divina Misericordia',
      direccion:
        'De Las Cigüeñas 101, Villas de Pachuca, 42083 Pachuca de Soto, Hgo.',
      calendarioTitulo: 'Misa — Bautizo de Zoé Dionne',
    },
    recepcion: {
      etiqueta: 'Recepción',
      hora: '14:30',
      horaTexto: '14:30 h',
      mapaUrl: 'https://maps.app.goo.gl/Z3RAsiXRJtTQq3ry9',
      nombre: 'Ainhara Eventos',
      direccion:
        'Lindero Durazno 218, Santa Matilde, 42083 Pachuca de Soto, Hgo.',
      calendarioTitulo: 'Recepción — Bautizo y Primer Año de Zoé',
    },
  },

  rsvp: {
    fechaLimiteTexto: 'miércoles 13 de enero de 2027',
    pasesDefaultMax: 4,
    pasesAbsolutoMax: 10,
    coleccionFirestore: 'rsvps',
  },

  personalizacion: {
    paramInvitado: 'invitado',
    paramPases: 'pases',
    /** ✏️ EDITABLE: saludo sin nombre en la URL */
    saludoSinNombre: 'Querida familia y amigos,',
    /** ✏️ EDITABLE: con ?invitado= ; {nombre} se reemplaza de forma segura */
    saludoConNombre: 'Querido(a) {nombre},',
    aperturaConNombre: 'Esta carta es para ti, {nombre}',
  },

  regalos: {
    habilitado: false,
    titulo: 'Mesa de regalos',
    texto: 'Tu presencia es nuestro mejor regalo. Si deseas obsequiar algo, aquí encontrarás los detalles.',
    enlaceUrl: '',
    enlaceTexto: 'Ver mesa de regalos',
    notaSobres: '',
  },

  /**
   * ✏️ EDITABLE: textos de la carta (párrafos cortos, tono cálido).
   * Los hitos de la línea del tiempo también están en `lineaTiempo.hitos`.
   */
  carta: {
    introduccion: 'desde nuestro hogar en Pachuca, con el alma contenta:',
    /** Cada string es un párrafo */
    parrafos: [
      'Hace un año llegaste y nos cambiaste la vida por completo. No sabíamos que el mundo podía volverse tan luminoso en tan poco espacio, ni que el cansancio podía sentirse tan liviano cuando te abrazamos.',
      'Has crecido entre caricias, oraciones y muchas risas compartidas. Hoy celebramos tu primer año y, con fe profunda, tu bautismo: el día en que te recibimos en la Iglesia como hijita de Dios, sellada con el amor de Él y de quienes te rodean.',
      'Queremos vivir este momento contigo. Tu presencia en la misa y en la recepción significaría un abrazo más para Zoé y para nosotros.',
    ],
    /** ✏️ EDITABLE */
    padrino:
      'Nuestro padrino, Juan José Ortiz Bautista, camina con nosotros en esta bendición y nos recuerda que en la familia y en la fe nunca estamos solos.',
    citaBiblica: {
      texto: 'Dejen que los niños vengan a mí; no se lo impidan, porque el reino de Dios pertenece a los que son como ellos.',
      referencia: 'Marcos 10, 14 (NTV)',
    },
    despedida: 'Con amor inmenso,',
  },

  lineaTiempo: {
    habilitada: true,
    fotosHabilitadas: false,
    titulo: 'Su primer año',
    subtitulo: 'Tres latidos en el camino de nuestra Zoé',
    /** ✏️ EDITABLE: textos de cada hito */
    hitos: [
      {
        mes: 'El día que llegó',
        texto:
          'Un febrero de milagros: llegó Zoé y el silencio de la casa se llenó de promesas.',
        ilustracion: 'assets/illustrations/hito-nacimiento.svg',
        foto: '',
        fotoAlt: '',
      },
      {
        mes: 'A los seis meses',
        texto:
          'Descubrió el mundo con sus manitas; nosotros descubrimos, otra vez, el valor de lo sencillo.',
        ilustracion: 'assets/illustrations/hito-6meses.svg',
        foto: '',
        fotoAlt: '',
      },
      {
        mes: 'Su primer “1”',
        texto:
          'Un año de gracia. Pronto sellamos su bautismo: fe y fiesta en el mismo abrazo.',
        ilustracion: 'assets/illustrations/hito-primer-ano.svg',
        foto: '',
        fotoAlt: '',
      },
    ],
  },

  audio: {
    src: '',
    etiquetaPlay: 'Música suave',
    etiquetaPausa: 'Silenciar música',
    /** Se activa al abrir el sobre (gesto explícito del invitado) */
    iniciarAlAbrirSobre: true,
  },

  apertura: {
    habilitada: true,
    tituloSobre: 'Una carta para ti',
    textoSobre: 'Toca el sello para abrir',
    botonAbrir: 'Abrir la invitación',
    botonAccesoReduced: 'Entrar a la invitación',
    notaMusica: 'La música ambiente, si la agregamos, comenzará al abrir el sobre.',
  },

  /** Textos menores en secciones */
  frases: {
    cuentaTitulo: 'Nuestro gran día se acerca',
    eventosTitulo: 'Programa del día',
    rsvpIntro:
      'Confírmanos con el corazón tranquilo; así podremos recibirte como mereces.',
    intencionOracion:
      'Si lo deseas, deja una intención de oración en tu mensaje. La leeremos en familia, con gratitud.',
  },
};

export default CONFIG;